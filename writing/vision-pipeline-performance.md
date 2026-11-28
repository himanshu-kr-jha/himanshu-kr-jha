# From 28% to 88%: making a real-time video analytics pipeline keep up, one bottleneck at a time

> Blog source material.
> Every number below was measured on the production host, under live camera load, before and after each change.

## TL;DR

Our computer-vision platform watches live CCTV streams from industrial sites and raises safety alerts (missing PPE, people gathering, fire, lone workers, vehicles crossing a gate line).
A week ago it analysed **7.7 frames per second out of 26.9 sent (28.5%)**, and the frames it did analyse were on average **121 seconds old**.
Alerts arrived two minutes after the event.

Nine pull requests later, on the same single GPU machine, it analyses **about 20 frames per second, roughly 88% of what live cameras send**, always picks the **newest** frame, and the host has **about 30% CPU to spare**.
The gate cameras that count vehicles went from **one analysed frame every 2.8 seconds to about 2.8 frames per second**, an 8x improvement.

No new hardware.
No model retraining.
Just profiling, finding the single biggest bottleneck, removing it, and measuring again.

| Metric | Before | After |
|---|---|---|
| Frames analysed per second (whole system) | 7.7 | ~20 |
| Share of live frames analysed | 28.5% | ~88% |
| Age of an analysed frame | 121 s | under 2 s (frames older than 2 s are skipped) |
| Gate camera analysis rate | ~0.35 fps | ~2.8 fps |
| Worker time per frame | ~0.5 s | ~0.05-0.07 s |
| GPU time per model inference | ~27-30 ms (FP32) | ~5-15 ms (FP16 TensorRT) |
| Triton server CPU | ~98% of a core, saturated | ~60% |
| Host CPU idle | 3-6% | 26-33% |

## The system

The hardware is one AWS `g4dn.2xlarge`: 8 vCPUs, 32 GB RAM and one NVIDIA T4 (16 GB, capped at 70 W).

The pipeline:

```
IP cameras (RTSP)
   -> MediaMTX (RTSP relay)
   -> ingest (OpenCV decode, frame skip, JPEG encode)
   -> ZeroMQ PUB/SUB
   -> 2 inference workers (sharded by camera)
        -> preprocess -> NVIDIA Triton Inference Server (ONNX Runtime backend, T4)
        -> decode (YOLOv8) -> tracking (OC-SORT / ByteTrack) -> alert rules
   -> FastAPI platform (alerts, evidence in S3, dashboard)
```

Each camera has several models assigned.
The two gate cameras run seven models each on every frame (PPE, worker gathering, fire, vehicle logbook and more).
Most models are YOLOv8 detectors exported to ONNX, with a 640x640 RGB input.

Workers are Python.
That matters for almost everything that follows: the GIL, NumPy's thread pools, and how much CPU each copy of a 4.9 MB tensor costs.

## The method

Every step followed the same loop:

1. **Profile production, not a laptop.**
   We used `py-spy` (Python-level sampling, including `--gil` to see who holds the GIL), `perf` (native and kernel time, per thread), `nvidia-smi` and Prometheus metrics from Triton and the workers.
2. **Find the one thing on top.**
3. **Reproduce it in isolation** with the real code, so the fix can be measured, not assumed.
4. **Fix only that,** with tests that compare against the old behaviour.
5. **Deploy and measure again.**
   The bottleneck moves every time, and the next fix depends on where it moved.

The bottleneck moved from Python CPU work, to waiting on the GPU, to the GPU itself, to network serialisation, back to host CPU, and finally to a thread pool nobody knew was there.

## Step 1: an image-quality metric eating half the worker (#105)

**Symptom.**
Each worker processed about 0.9 frames per second at 96% busy.
Gate cameras got one analysed frame every 5 to 13 seconds, and frames waited about 9 minutes in the ZeroMQ queue.

**Profile.**
A 60 second `py-spy` profile of a worker put **54% of the frame loop in BRISQUE**, a no-reference image quality score, computed with SciPy's `convolve2d` on the CPU.

**Cause.**
BRISQUE ran on every frame of every camera that had an image-quality model, once per such model.
Cameras with two image-quality models paid twice, although one of them only needed two cheap statistics (intensity variance and Laplacian variance).

**Fix.**
- Image-quality metrics are computed once per frame and shared by every image-quality model on that camera.
- BRISQUE runs only when an enabled rule actually uses it.
- Live cameras rescore BRISQUE at most every 15 seconds and reuse the cached score in between.

**Result.**
Image-quality work dropped from about **451 ms to 29 ms per frame** on a 1280x720 frame.

## Step 2: models waiting in line (#106)

**Profile after Step 1.**

| Share of frame loop | What |
|---|---|
| 45% | blocked waiting for Triton gRPC replies |
| 15% | preprocessing, repeated per model |
| 10% | tensor serialisation for gRPC |

Meanwhile the T4 was about **70% idle**.

**Cause.**
Each frame sent its models to Triton one after another, so a frame cost the *sum* of all its models.
A gate camera frame paid for seven round trips in series.

**Fix.**
The frame loop resolves every model's adapter up front and submits every Triton-backed model to a thread pool, then consumes results in the original order.
This works in Python because OpenCV and NumPy release the GIL during heavy work, and the `tritonclient` gRPC client is thread-safe.
A new `INFERENCE_CONCURRENCY` setting (default 8) bounds requests in flight; setting it to 1 restores the old behaviour.

**Result.**
Worker time per frame went from about **0.50 s to 0.36 s**.
A frame now costs its slowest model rather than the sum of all of them.

## Step 3: preparing the same image seven times (#107)

**Profile after Step 2.**
The host CPU became the limit (load about 16 on 8 cores) while the GPU stayed 63% idle.
46% of inference-thread time was CPU work repeated for every model:

| Share | What |
|---|---|
| 23% | normalising (`astype`, mean, std) |
| 13% | `set_data_from_numpy`, serialising a 4.9 MB float tensor |
| 10% | letterbox resize |

**Cause.**
The seven gate-camera models all take the identical input (640x640, RGB, scaled by 1/255).
Six of the seven preparations were redundant.

**Fix.**
A per-frame `FramePreprocessCache` shared by that frame's model threads.
The first model to ask prepares the Triton input; the others wait for the same object.
The cache key is a `preprocess_signature`: input tensor name, input size, layout, colour order, scale, mean and std.
Models that differ in any of those still get their own input.

**Result.**
One preprocess-and-serialise pass of a 1280x720 frame costs about 45 ms of CPU, so a seven-model frame dropped from about **316 ms to 45 ms** of preprocessing.

## Step 4: a two-minute backlog nobody could see (#108)

**Measurement.**

| Production, 10 minutes | |
|---|---|
| Frames sent by ingest | 26.85/s |
| Frames analysed | 7.66/s (28.5%) |
| Frames dropped silently by ZeroMQ | 71.5% |
| Mean age of an analysed frame | **121 s** |

**Cause.**
The worker read frames straight from its ZeroMQ SUB socket inside the frame loop.
With 27 frames/s arriving and 7.7 frames/s of capacity, the socket's queue stayed permanently full.
The worker always took the *oldest* waiting frame, ZeroMQ silently dropped new ones at the high-water mark, and everything ran two minutes behind.
Alerts were two minutes late, and tracker timing (grace periods, dwell time) drifted with the backlog.

**Fix.**
A dedicated `frame-receiver` thread drains the socket as fast as frames arrive into a `FrameScheduler`:
- **Live cameras get a one-slot mailbox.** A newer frame replaces the one waiting, so the loop always analyses the freshest frame.
  The number of frames analysed is the same; only *which* frames changes.
- **Weighted fair share.** The next camera is picked by smooth weighted round-robin.
  `CAMERA_WEIGHTS="STREAM:WEIGHT,..."` gives important cameras a bigger share (we gave the two gate cameras weight 2).
  A camera that goes quiet does not come back with saved-up turns.
- **Age limit.** Live frames older than 2 seconds are skipped and counted rather than analysed late.
- **Uploaded test videos keep every frame** in an ordered, bounded queue, because there the point is to analyse the whole video.

**Result.**
Latency went from **121 seconds to near real time**.
This did not add capacity, but it made every later capacity gain go to fresh frames.

## Step 5: deleting a metric nobody used (#110)

Even rescored once every 15 seconds, BRISQUE still took **11.6%** of the frame loop, more than any step except waiting on inference.

Its only production user was a "Visibility" rule assigned to 10 cameras.
It raised about **700 alerts a day** (14,077 over 30 days), and **not one was ever opened**.

We removed BRISQUE from the worker and the image.
Image-quality rules now use Laplacian variance or intensity variance, which cost almost nothing.
Old adapters that still mention BRISQUE load fine; the worker logs one warning and skips that rule.

The cheapest computation is the one you delete.

## Step 6: five passes over every image (#112)

**Profile.**
The worker's main loop spent 86% of its time waiting on inference, and about 40% of inference-thread time went on preparing the input image.

**Cause.**
Preparation took five separate NumPy passes: colour swap, letterbox, float cast and scale, mean/std, and the NCHW transpose.
The transpose produced a strided view, so serialising it for Triton made yet another full copy.

**Fix.**
For NCHW models (all 20 production adapters), `cv2.dnn.blobFromImage` does the colour swap, cast, mean subtraction, scaling and transpose in one optimised pass and returns a contiguous tensor.
The letterbox now pads with `cv2.copyMakeBorder` instead of filling a canvas and copying the resized image into it.
A test keeps the original implementation as a reference and checks the new one matches it within float rounding (`atol 1e-5`) across normalisation schemes, BGR and RGB models, NHWC, and odd frame sizes.

**Result.**

| | Median | p95 |
|---|---|---|
| Before | 39 ms | 56-62 ms |
| After | **7.8 ms** | 11-16 ms |

After Steps 1 to 6 the system analysed about **9-10 frames per second** with about 0.2 s of worker time per frame.
The GPU now spent about **27 ms per model inference**, and became the next target.

## Step 7: FP16 TensorRT engines on the T4 (#114)

**Why.**
The T4's Tensor Cores are built for FP16.
ONNX Runtime inside Triton can hand a model to its TensorRT execution provider, which compiles an FP16 engine for this exact GPU.

**First, by hand.**
Adding a TensorRT `optimization` block to each model's Triton `config.pbtxt` cut GPU time per model from about **27-30 ms to 10-15 ms** (person detection to about 5 ms).

But the surprise was that throughput did not move: **10.25 fps before, 10.25 fps after**.
GPU utilisation simply fell from about 60% to 31%.
The GPU was no longer the bottleneck, so making it faster changed nothing (see Step 8).

**Making it permanent.**
The hand edits were fragile.
The platform rewrites each model's live `config.pbtxt` on every upload, rule edit and rollback, so the next edit would silently drop a model back to FP32.
PR #114 made precision a first-class, per-model platform setting:
- `ai_models.precision` is `fp32` (default) or `fp16`.
  It belongs to the model, not a version, so uploads, rule edits and rollbacks keep it.
- A single renderer produces the live config: the uploaded config, plus a pinned version, plus a marked TensorRT section for FP16 models.
  Every write path goes through it.
- **Engine cache design**, each choice learned the hard way:
  - Keyed by a **SHA-256 digest of the weight file**, because ONNX Runtime names engines after the graph *structure* only.
    Two different weight files with the same architecture produce the same engine file name, so a cache keyed by model name would serve the old weights after a re-upload.
  - **Flat folders** (`/trt_cache/<model>-<digest>`), because ONNX Runtime creates only the last directory level of the cache path.
  - **Outside Triton's polled model repository**, because writing a multi-megabyte engine file there would itself trigger a model reload.
- FP16 is refused with a clear reason when it cannot work: non-ONNX models, CPU-only instances, configs with their own optimisation block, and dynamic-size inputs with no declared input size.
  The last one matters because each new input resolution forces a new engine build mid-serving.
  Dynamic inputs with a declared size get an optimisation profile from 32x32 up to 1088x1920, optimised for the model's real size.
- Building an engine takes **10-45 minutes per model** on a T4.
  We verified on the production GPU, with an isolated Triton in poll mode, that Triton **keeps serving the old version for the whole build** and swaps only when the new one is ready: all **809 inference probes during an 8-minute build succeeded**, and a failed build left the old version serving.

## Step 8: shared memory instead of gRPC for tensors (#113)

**The puzzle.**
After FP16, GPU time per model fell 2-3x but throughput stayed at 10.25 fps.

**Profile.**
- Every request sent a **4.9 MB FP32 input tensor inline in gRPC**, and the **2.8 MB YOLOv8 output** came back the same way.
- The worker held the GIL 50% of the time, and half of that was **protobuf serialisation** of these tensors.
- Triton then parsed them again, and its process sat near **100% CPU**.
- A request with 20 ms of server-side time took **50-76 ms** end to end.

**Fix.**
Triton supports *system shared memory*: the client writes the tensor into a `/dev/shm` region, registers it once, and requests just reference it.
`SharedMemoryInference` in `triton_shm.py` does this:
- Each inference thread owns its own input and output region, so no locking is needed and concurrent requests never share a buffer.
- Regions grow on demand, aligned to 1 MiB.
- Dynamic output shapes are learned from one inline response.
- The files are mapped with `mmap` directly.
- A 1 GB tmpfs Docker volume is mounted at `/dev/shm` in Triton and both workers, so they see the same files.

It is designed so shared memory is only ever an optimisation, never a new failure mode:
- If Triton cannot open a region, requests fall back to gRPC and registration is retried after 60 seconds.
- If Triton restarts and forgets the registrations, the failed request is retried over gRPC and the next one re-registers.
- Regions left behind by a crashed worker are removed at startup.
- A Prometheus counter `savant_triton_requests_total{transport="shm|grpc"}` shows which path is used.

**Result.**

| | Before | After |
|---|---|---|
| Per-frame inference (isolated test, 3 models) | 98 ms median | 44 ms median |
| System throughput | 10.25 fps | **17.2 fps** |
| Worker time per frame | 0.17-0.20 s | 0.11 s |
| Triton CPU | 98% | 59% |

Identical detections over gRPC and shared memory for 60 real frames x 3 models.

## Step 9: the thread pool nobody asked for (#115)

**Symptom.**
At about 20 fps the host was CPU-bound again: **3-6% idle**, load average 15-18 on 8 vCPUs, about **30% of CPU time in the kernel** and about **228,000 context switches per second**.

**Profile.**
`py-spy` showed nothing obviously wrong in Python.
`top -H` showed three threads per worker using about 30% of a core each, and `py-spy dump` could not see them, so they were native threads.
`perf record -a` across the whole host showed the answer:

```
37.9%  libc.so.6         __sched_yield
26.1%  [kernel]          __schedule
12.6%  [kernel]          do_syscall_64
 2.7%  libopenblas64_p   blas_thread_server
```

These were **OpenBLAS worker threads busy-waiting in `sched_yield`**.
Nine of them (three in each inference worker and three in the activity worker) were burning **about 2 of the 8 cores** doing nothing.

**Cause.**
The call stacks led to the **OC-SORT tracker's Kalman filter**, which calls `np.linalg.inv` and `np.dot` on tiny (7x7, 4x4) float64 matrices for every track on every frame.
OpenBLAS defaults to one thread per core.
Each call wakes its thread pool, and after the work is done those threads spin on `sched_yield` for a while waiting for more.
With several inference threads per process calling the tracker many times a second, the spinners never went to sleep.

**Reproduction.**
Six threads running the real tracker inside the real worker image, for 15 seconds:

| | CPU |
|---|---|
| `OPENBLAS_NUM_THREADS=8` (the default on this host) | **373%** (user 125%, sys 248%) |
| `OPENBLAS_NUM_THREADS=1` | **66%** (user 53%, sys 14%) |

**Fix.**
One line in the worker Dockerfile:

```dockerfile
ENV OPENBLAS_NUM_THREADS=1
```

Matrices this small are fastest single-threaded anyway, and the workers already get their parallelism from their own inference threads.
It is set in the image rather than in Compose, so every container built from it gets it.

**Result.**

| | Before | After |
|---|---|---|
| Worker 0 CPU | 1.4-1.7 cores | 0.5-0.8 |
| Worker 1 CPU | 1.3-2.1 cores | 0.5-0.6 |
| Host idle | 3-6% | 26-33% |
| Kernel share of CPU | ~30% | ~16% |
| Context switches per second | ~228,000 | ~90,000 |
| Worker time per frame | 0.09 s | 0.05-0.07 s |
| Live cameras' analysed rate (of 3.0 sent) | 1.6-2.0 fps | 2.6-2.9 fps |

## The whole journey in one table

| Stage | Bottleneck | Fix | Throughput |
|---|---|---|---|
| Start | BRISQUE on the CPU, sequential models | | 7.7 fps, 121 s old |
| #105 | BRISQUE 54% of loop | Compute once, only when needed | |
| #106 | Models run in series | Concurrent Triton requests | 0.50 -> 0.36 s/frame |
| #107 | Same input prepared 7 times | Per-frame preprocessing cache | |
| #108 | 2-minute ZeroMQ backlog | Newest-frame mailbox, weighted round-robin | Real time |
| #110 | BRISQUE still 11.6% | Removed it | |
| #112 | 5-pass preprocessing | `cv2.dnn.blobFromImage`, one pass | ~9-10 fps |
| FP16 | GPU 27 ms per model | TensorRT FP16 engines | 10.25 fps (GPU no longer the limit) |
| #113 | gRPC tensor serialisation | Triton system shared memory | 17.2 fps |
| #114 | FP16 was a fragile hand edit | Per-model precision in the platform | Kept permanently |
| #115 | OpenBLAS spin-waiting, ~2 cores | `OPENBLAS_NUM_THREADS=1` | ~20 fps, 88% of live frames, 30% CPU free |

## What we learned

1. **The bottleneck always moves.**
   Making the GPU 2-3x faster changed throughput by exactly zero, because the GPU had stopped being the limit.
   Measure after every change, or you will optimise the wrong thing next.
2. **Profile production.**
   The OpenBLAS spinning only shows up with real camera load, several inference threads and an 8-core host.
   On a developer machine with a different core count and no concurrency it was invisible.
3. **Use the right profiler for the layer.**
   `py-spy` found the Python hotspots (BRISQUE, preprocessing, serialisation).
   It could not see native thread pools at all.
   `perf` and `top -H` found the OpenBLAS spinners in minutes.
4. **Freshness beats volume.**
   Step 4 did not analyse a single extra frame, but it turned two-minute-old alerts into real-time ones.
   For a live safety system, which frame you analyse matters as much as how many.
5. **Delete before you optimise.**
   The most effective CPU fix was removing a metric whose 14,000 alerts nobody had ever opened.
6. **Copies are expensive.**
   Three of the nine steps (#107, #112, #113) were about not copying or re-serialising a 4.9 MB tensor.
   At 20 frames per second with seven models per frame, every extra copy is hundreds of megabytes per second of memory traffic.
7. **Make optimisations survive the next deploy.**
   A hand-edited config that the platform silently overwrites is a regression waiting to happen.
   FP16 only became a real gain once it was a platform setting with a correct cache design.
8. **Every fast path needs a safe fallback.**
   Shared memory falls back to gRPC, TensorRT builds keep the old version serving, and every concurrency change has a switch to turn it off.

## What is next

- The FastAPI platform still uses about 0.75 cores on background jobs: a recordings sync that re-walks the whole recordings folder each pass, an archive sync that compiles a database insert per row, and S3/HTTP clients created per call.
- Ingest decodes and colour-converts every frame, including the ones it then skips.
- With CPU headroom and the GPU about 35% busy, there is room to raise frame rates or add cameras on the same hardware.
