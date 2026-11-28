/* ─────────────────────────────────────────────────────────────────────────
   PORTFOLIO CONTENT — edit this file only. No design changes needed.
   Add a project: copy a block inside `projects` and change the text.
   Add a case study: give a `heroProjects` entry a `caseStudy` block.
   Add a field note: copy a block inside `notes`.
   Everything below drives index.html, case.html and blog.html.
   See MAINTAINING.md for the how-to.
   ───────────────────────────────────────────────────────────────────────── */
window.PORTFOLIO_DATA = {

  profile: {
    name: "Himanshu Kumar Jha",
    // sheet: "SHEET 01 / REV 2026.08",
    kicker: ["Software engineer", "New Delhi, India"],
    headline: "I turn models and data into products that ship",
    // The closing word(s) of the headline, set in the pixel face. Must match
    // the end of `headline` exactly; leave blank for a plain headline.
    headlineAccent: "ship",
    // One line under the headline: who you do it for. Recruiters and clients
    // read this before anything else on the page.
    pitch: "I take models and messy data the rest of the way — into services that run in production, with the pipelines, storage and observability around them.",
    summary: "Backend, computer vision and cloud infrastructure. Currently architecting a model-agnostic CV platform at Cognecto — FastAPI over PostgreSQL, GPU-served inference, ten-plus containerised services in one real-time pipeline.",
    resumeUrl: "https://drive.google.com/file/d/18DzcaRl_boqqJVZBP1j8kMtow-h729LU/view?usp=drive_link",
    email: "himanshukrjha004@gmail.com",
    // phone: "+91 85951 91981",
    linkedin: "https://linkedin.com/in/himanshu-kumar-jha-software-engineer",
    github: "https://github.com/himanshu-kr-jha",
    githubUser: "himanshu-kr-jha",
    // Where the site is served. Share previews and the sitemap are built
    // from it (tools/build-pages.mjs); no trailing slash.
    siteUrl: "https://himanshukumarjha.netlify.app"
  },

  // The four figures in the strip under the headline. `small` trails the
  // value in a lighter weight; `accent` trails it in the accent colour.
  stats: [
    { value: "8.8", small: " / 10", label: "CGPA, B.Tech Software Engineering, DTU" },
    { value: "10+", label: "containerised services in one real-time CV pipeline" },
    { value: "95%", label: "precision classifying excavator activity from video" },
    { value: "ICDAM", accent: "’26", label: "Paper accepted · Springer LNNS · top 20%" }
  ],

  // Where the run starts: checkpoint 00 in Experience and the first point on
  // the loss curve. `started` places it on the curve.
  education: {
    degree: "B.Tech Software Engineering",
    school: "Delhi Technological University",
    logo: "assets/logos/dtu.png",
    short: "B.Tech SE, DTU",
    started: "2022.08",
    period: "2022 — 2026",
    place: "New Delhi",
    summary: "CGPA 8.8 / 10. Before that, Rashtra Shakti Vidyalaya — XII 94%, X 95.6%."
  },

  // Facts the on-page assistant reads (Current post, Qualification, Publication).
  titleBlocks: [
    { label: "Current post", title: "AI Engineer · Cognecto", meta: "2026.08 — Present · On-site" },
    { label: "Qualification", title: "B.Tech SE · DTU", meta: "2022 — 2026 · CGPA 8.8 / 10" }
  ],
  publication: {
    label: "Publication",
    title: "Minimizing False Alarms in Real-Time Surveillance via Hierarchical Multimodal Fusion",
    meta: "Springer LNNS · ICDAM-2026 · top 20%"
  },

  // THE DESK — everything the home page's layout needs beyond the facts above.
  // Text here may use **bold** and `code`. Covers, tile icons and toolbox
  // icons are drawings named from assets/art.js (see MAINTAINING.md).
  desk: {
    // The line under the headline.
    lede: "AI engineer at **Cognecto**, New Delhi. Backend, computer vision and geospatial pipelines, carried all the way into production.",

    // The strip across the very top, and the badge above the headline.
    announcement: { text: "TeamUp now runs Cognecto's working day", label: "See the project →", href: "case-teamup.html" },
    badge: { text: "TeamUp is in daily use", label: "Read the case study →", href: "case-teamup.html" },

    // The paper cards around the headline. The first two sit in front, the
    // last two are faded into the background. Desktop only.
    papers: [
      { kicker: "Field note · 014", title: "Nine out of nine", body: "The new pass counter matched every run in the site notebook, distance within 1%.", foot: "Next: a second, independent manual test.", note: "Nine out of nine" },
      { kicker: "Research note · area", title: "A pothole that grew 43×", body: "Same pothole, far vs near: 0.26 m² to 11.25 m². Now one area from any distance.", note: "Why a pothole grew" },
      { tag: "ICDAM", title: "Minimizing False Alarms in Real-Time Surveillance", body: "Springer LNNS · 2026" },
      { kicker: "Perf review · 09", title: "28% → 88% of live frames", body: "Same GPU, nine pull requests.", note: "From 28% to 88%" }
    ],
    // The dark pill on the right of the hero.
    meter: { label: "TeamUp load test", value: "500 users · 70 ms" },

    // The strip under the hero: where the work has run, then the stack.
    marks: [
      { name: "Cognecto", style: "dot", color: "#2e7bd6" },
      { name: "> accenture", style: "brand", color: "#7a1fd6" },
      { name: "Delhi Technological University", style: "serif" },
      { name: "Springer LNNS", style: "mono" },
      { name: "ICDAM 2026", style: "ring", color: "#e5484d" }
    ],
    stack: ["FastAPI", "PostgreSQL", "Go", "React", "NVIDIA Triton", "TensorRT", "YOLOv8", "OpenCV", "GeoPandas", "Shapely", "AWS Timestream", "LiveKit", "Docker", "Prometheus", "ZeroMQ", "React Native"],

    // "Choose where to start": one folder per project. `href` is a page or
    // URL; `note` opens the writing note whose title starts with it.
    // `project` names an entry in `projects` so it is not listed twice.
    folders: [
      { cover: "teamup", color: "sage", status: "Live at Cognecto", title: "TeamUp workspace",
        bullets: ["Chat, calls, tasks, stand-ups", "Attendance taken from the call", "One Go binary, self-hosted"],
        meta: "**57** staff · **260** calls · **70 ms** p50", href: "case-teamup.html" },
      { cover: "roller", color: "sun", status: "Shadow testing", title: "Compaction-pass detection",
        bullets: ["Passes from 1 Hz GPS tracks", "Checked run by run by hand", "Per lane, per section, per day"],
        meta: "**9 / 9** runs · distance **±1%**", href: "case-compaction-pass-detection.html" },
      { cover: "defect", color: "pink", status: "Research", title: "Distance-independent area",
        bullets: ["Camera height, GPS, horizon", "Median of views 3–8 m away", "Fixes finished surveys too"],
        meta: "spread **34.7% → 1.6%**", note: "Why a pothole grew" },
      { cover: "voter", color: "sky", status: "Client work", title: "Voter segmentation",
        bullets: ["Deterministic geospatial engine", "Households never split", "Field app for verification"],
        meta: "**100%** households · **4** constituencies", href: "case-voter-segmentation.html" },
      { cover: "facelock", color: "teal", status: "Open source", title: "Face Lock for GNOME",
        bullets: ["Locks when a stranger sits down", "YuNet + SFace, fully offline", "No sudo, no face images kept"],
        meta: "~**20 ms** CPU per frame", href: "https://github.com/himanshu-kr-jha/face-lock", linkLabel: "GitHub", project: "Face Lock" },
      { cover: "insomnia", color: "lilac", status: "Open source", title: "Insomnia for Linux",
        bullets: ["Stay awake, lid closed", "logind + GNOME inhibitors", "Battery-aware power saver"],
        meta: "**0** holds left after a crash", href: "https://github.com/himanshu-kr-jha/insomnia-linux", linkLabel: "GitHub", project: "Insomnia for Linux" },
      { cover: "excavator", color: "peach", status: "2024", title: "Excavator monitoring",
        bullets: ["Activity from site video", "ECS, Lambda, Timestream", "Continuous utilisation"],
        meta: "**95%** precision", href: "https://github.com/himanshu-kr-jha/Automated-Excavator-Monitoring-Service", linkLabel: "GitHub", project: "Excavator Monitoring System" },
      { cover: "archive", color: "stone", status: "Archive", title: "ETA Predict, FormerPose & more",
        bullets: ["R² 0.81 delivery-time model", "6D pose, 0.0667 m ADD", "Strength MMA, 34% organic"],
        meta: "every other project", href: "#archive" }
    ],

    // The About block: paragraphs on the left, the toolbox on the right.
    about: {
      paras: [
        "I work where models meet real cameras, real GPS and real users: the services, pipelines and checks that make a model useful in production.",
        "At Cognecto that means a computer-vision platform watching live site cameras, a pass counter for road rollers, and defect surveys from a phone on a motorbike.",
        "On my own time I built TeamUp, which the company now runs its day on, and small Linux tools I use myself.",
        "I write up what I measure: how a pass counter compared with a field notebook, why a pothole's area changed with distance, and how a vision pipeline went from 28% to 88% of live frames."
      ],
      signature: "@ hkjha · New Delhi",
      toolbox: [
        { title: "Backends", sub: "FastAPI, Go, Postgres", icon: "lines", color: "#ffe14d" },
        { title: "Vision", sub: "YOLO, Triton, TensorRT", icon: "frame", color: "#d4f03c" },
        { title: "Geospatial", sub: "GPS, chainage, PostGIS", icon: "track", color: "#ffffff" },
        { title: "Infra", sub: "Docker, AWS, Prometheus", icon: "stack", color: "#6aa8ff" },
        { title: "Writing", sub: "field and research notes", icon: "page", color: "#ff8fa3" }
      ]
    },

    // "Everything else": numbered tiles. `note` opens a writing note by the
    // start of its title; `href` goes anywhere else.
    tiles: [
      { kind: "Field note", title: "Nine out of nine", sub: "Pass counter vs notebook", icon: "doc", color: "#f2b4ac", note: "Nine out of nine" },
      { kind: "Research note", title: "The 43× pothole", sub: "Area from any distance", icon: "cone", color: "#e8832f", note: "Why a pothole grew" },
      { kind: "Perf note", title: "28% → 88%", sub: "A vision pipeline that keeps up", icon: "bars", color: "paper", note: "From 28% to 88%" },
      { kind: "Paper notes", title: "ICDAM 2026", sub: "The threshold that was 7× off", icon: "map", color: "#5bc68e", note: "The threshold that was wrong" },
      { kind: "Field note", title: "Model-agnostic", sub: "Config, not code, knows the model", icon: "nodes", color: "#c0b4ec", note: "Making an inference platform" },
      { kind: "Field note", title: "Two pipelines", sub: "One Compose file", icon: "case", color: "#63b9e3", note: "Two pipelines" },
      { kind: "Timeline", title: "Experience", sub: "Cognecto, Accenture, DTU", icon: "chat", color: "#efcf80", href: "#experience" },
      { kind: "Assistant", title: "Ask about me", sub: "Answers from this page", icon: "ask", color: "ink", href: "#ask" }
    ],

    // Short answers to what people ask before they write.
    faq: [
      { q: "What do you work on day to day?", a: "Backend services and pipelines around computer-vision models at Cognecto: inference serving, real-time video, GPS telemetry for road rollers, and road-defect surveys." },
      { q: "Can I see TeamUp?", a: "It runs Cognecto's working day. The code is private, so I give a live walkthrough on request." },
      { q: "Which projects are open source?", a: "Face Lock and Insomnia for Linux are on GitHub, along with the excavator monitor, FormerPose, LogDaily and Code Ledger." },
      { q: "Do you take freelance work?", a: "Select freelance work alongside the full-time role: backend, computer vision, cloud infrastructure, or a model that needs turning into a product." }
    ]
  },

  // 01 · SELECTED WORK — the deep case studies.
  //
  // `slug` gives the entry its own page at case-<slug>.html, written by
  // tools/build-pages.mjs (case.html?p=<slug> keeps working too).
  // `caseStudy` is optional: an entry without one simply shows no link, so you
  // can add depth one project at a time. Sections render in the order written;
  // each is { label, paras[], bullets[] } and every field is optional.
  heroProjects: [
    {
      slug: "teamup",
      art: "team",
      kicker: "Own product · in daily use at Cognecto",
      title: "TeamUp: a self-hosted workspace for chat, calls and tasks",
      paras: [
        "A self-hosted alternative to Slack and Microsoft Teams that a company runs on its own server: channels, DMs and threads, video calls with screen share and guests, tasks and a scrum table, files, leave and holidays, stand-ups with attendance taken from the call, and AI meeting minutes. One Go binary with the React app built in.",
        "Cognecto runs on it every day. In its first two weeks, 57 staff accounts held 260 calls, 55 people joined at least one, and the largest call had 43 people. It runs morning stand-ups, calls and chat, HR exports attendance from it, and engineering tasks move by themselves as pull requests land in the company's GitHub and Bitbucket repos."
      ],
      tags: ["Go", "React", "TypeScript", "PostgreSQL", "Redis", "LiveKit", "S3", "AWS"],
      metrics: [
        { value: "57", label: "Cognecto staff on it, 51 in calls in the last week" },
        { value: "260", label: "calls in its first two weeks, up to 43 people" },
        { value: "500", label: "busy users at p50 70 ms on one 2-vCPU box (load test)" }
      ],
      note: "Proprietary · code private · demo on request",
      linkHref: "https://himanshu-kr-jha.github.io/teamup-site/",
      linkLabel: "Visit the TeamUp site ↗",
      caseStudy: {
        role: "Sole author: product, backend, web and Android apps, infrastructure and deployment",
        summary: "A company's whole working day, chat, calls, stand-ups, tasks and attendance, on one server it owns, without paying per seat for five different tools.",
        sections: [
          {
            label: "Context",
            paras: [
              "Cognecto was spread across several tools: one for chat, another for calls, spreadsheets for attendance and leave, and a separate board for tasks. Stand-ups happened on a call, and what came out of them had to be copied somewhere by hand.",
              "TeamUp started in August 2026 as one place for all of it, and went live as the company's workspace in November 2026. Every staff member was imported in one go, the company's holidays and roles (HR, team lead, meeting admin) were set up, and it became where the day starts."
            ]
          },
          {
            label: "Constraints",
            bullets: [
              "Self-hosted on a small cloud server, so it has to be cheap to run and simple to operate: one binary, one Compose file.",
              "Calls and file uploads are the heavy traffic, and they must not pass through the app server.",
              "It is used all day, so a deploy must never drop someone out of a meeting.",
              "Attendance and leave feed HR, so the numbers have to be right, not approximately right."
            ]
          },
          {
            label: "Approach",
            paras: [
              "A Go service (gin plus a WebSocket hub) with the React and TypeScript app embedded in the binary, over PostgreSQL and Redis. Search is full-text and fuzzy, inside Postgres, rather than a separate search cluster.",
              "Media bytes never touch the app. The browser talks to LiveKit for calls and to S3 for files directly, with resumable multipart uploads, and TeamUp only signs the tokens. That is what lets one small instance carry a company's calls.",
              "Stand-ups are standing meetings for chosen teams or people; joining the call is the attendance record, and leave, holidays and field-work check-ins (photo plus location) complete the picture HR exports to Excel. After a meeting, speech-to-text and an LLM write the minutes. Task keys in branch names and PRs link code to tasks, so a task moves when its PR is merged.",
              "It runs on AWS in Mumbai with files in a private bucket and nightly database backups. Deploys go only from main, only outside working hours, and wait until nobody is in a call."
            ]
          },
          {
            label: "Decisions worth naming",
            bullets: [
              "Sign, don't proxy. Keeping call and file bytes off the app server is the single decision that makes the cost work.",
              "Attendance from the call itself rather than a check-in button: the record is what actually happened.",
              "Postgres for search instead of another service to run and keep in sync.",
              "Load-test before inviting the company: the first test broke at 500 users, and the fixes it found shipped before go-live."
            ]
          },
          {
            label: "Outcome",
            paras: [
              "On one 2-vCPU, 8 GB machine it holds about 500 simulated busy users at a median of 70 ms, after fixes that took the same load down from 404 ms. About 60 people in calls at once ran cleanly, and 16 meetings recorded in parallel produced minutes with no cross-meeting leaks.",
              "Live at Cognecto since 14 November 2026. By 28 November it had 57 staff accounts, all of them signed in, and 55 people had joined a call. They held 260 calls, about 370 person-hours, the largest with 43 people; posted 884 messages; and got 58 sets of AI meeting minutes. In the last of those weeks, 51 people joined a call.",
              "Built in four months: 441 commits, 86 merged pull requests, 59 database migrations, 87 browser test files, plus an Android app and an installable web app."
            ]
          }
        ]
      }
    },
    {
      slug: "voter-segmentation",
      // The drawing beside the project: "segments", "passes" or "site" (see
      // assets/art.js). Leave it out and the project shows its numbers only.
      art: "segments",
      kicker: "Election Commission of India",
      title: "Voter Segmentation & Field-Verification Platform",
      paras: [
        "A deterministic, grid-based geospatial engine that partitions electoral rolls into balanced segments while treating each family as an indivisible atomic unit — zero split households, every time.",
        "A companion web app lets field administrators and Booth Level Officers reach and digitally verify voters against GPS data. Validated across four assembly constituencies in Uttar Pradesh on public electoral-roll data."
      ],
      tags: ["TypeScript", "Node.js", "PostgreSQL", "Turf.js", "Next.js", "Docker"],
      metrics: [
        { value: "100%", label: "household integrity" },
        { value: "04", label: "constituencies validated" }
      ],
      note: "Client work — walkthrough on request",
      linkHref: "",
      linkLabel: "",
      caseStudy: {
        role: "Backend and geospatial engine, plus the field-verification web app",
        summary: "Electoral rolls have to be split into workable rounds for the officers who walk them — without ever cutting a household in half.",
        sections: [
          {
            label: "Context",
            paras: [
              "Booth Level Officers verify voters door to door. To plan that work, a constituency's roll has to be divided into segments small enough for one officer to cover and even enough that no one is handed twice the workload of their neighbour.",
              "The catch is that a roll is a list of people, while the work is done at doorsteps. Split a family across two segments and two officers walk to the same door — or worse, neither does."
            ]
          },
          {
            label: "Constraints",
            bullets: [
              "A household is atomic. Segment balance can never be bought by splitting a family.",
              "The partition has to be deterministic: the same roll must always produce the same segments, so results are reproducible and auditable rather than a fresh guess each run.",
              "Public electoral-roll data only — no private records anywhere in the pipeline.",
              "Officers work in the field on phones, against GPS, often with poor connectivity."
            ]
          },
          {
            label: "Approach",
            paras: [
              "Voters are grouped into households first, and the household — not the voter — becomes the unit the partitioner moves. Everything downstream operates on those units, so splitting a family is not a case that has to be guarded against; it is not representable.",
              "Households are then placed on a geographic grid and grouped into balanced segments with Turf.js handling the geometry, so a segment is contiguous ground an officer can actually walk rather than a set of rows that happen to sum correctly.",
              "The roll, the households and the resulting segments live in PostgreSQL. A Next.js app sits on top for administrators to review and assign segments, and for Booth Level Officers to record verification against GPS position. The whole stack ships in Docker so a constituency can be re-run from scratch."
            ]
          },
          {
            label: "Decisions worth naming",
            bullets: [
              "Deterministic over adaptive. A partitioner that optimises harder but differently on each run is unusable for something that has to be checked and defended.",
              "Family-atomic before balanced. Household integrity is a hard constraint; balance is the thing that gets optimised inside it.",
              "Grid-based over clustering. A grid gives contiguous, explainable segments — an officer can see why their patch is their patch."
            ]
          },
          {
            label: "Outcome",
            paras: [
              "Zero split households across every run — the guarantee holds by construction, not by validation after the fact. Validated across four assembly constituencies in Uttar Pradesh on public electoral-roll data."
            ]
          }
        ]
      }
    },
    {
      slug: "compaction-pass-detection",
      art: "passes",
      kicker: "Private client · road telemetry",
      title: "Roller Compaction-Pass Detection",
      paras: [
        "The pass-detection algorithm that computes how many compaction passes a road roller has made per section, straight from raw multi-source telemetry — 1 Hz GPS position fused with roughly two-minute sensor feeds.",
        "Paired with an interactive AG-Grid dashboard surfacing thirteen per-pass metrics — direction, lane, chainage, duration, distance, speed — with daily totals per asset across left, centre and right lanes."
      ],
      tags: ["Python", "GeoPandas", "Shapely", "SciPy", "AWS Timestream", "AG-Grid"],
      metrics: [
        { value: "9 / 9", label: "manual test runs matched, distance within 1%" },
        { value: "13", label: "per-pass metrics per section" },
        { value: "1 Hz", label: "GPS + ~2-min sensor feeds" }
      ],
      note: "Private client — walkthrough on request",
      linkHref: "",
      linkLabel: "",
      caseStudy: {
        role: "Pass-detection algorithm and the metrics behind the dashboard",
        summary: "Road compaction is specified in passes. The machines report position and sensor readings — nobody reports passes.",
        sections: [
          {
            label: "Context",
            paras: [
              "A road roller has to cover each section of road a specified number of times before the surface is signed off. What arrives from the machines is telemetry: a position stream and a set of sensor feeds. The count everyone actually cares about has to be derived.",
              "The question is deceptively simple and gets hard immediately: a roller reverses over ground it has already covered, drifts between lanes, idles, and works the same chainage across multiple days."
            ]
          },
          {
            label: "Constraints",
            bullets: [
              "The feeds do not agree on time. Position arrives at 1 Hz; sensor readings roughly every two minutes. Anything computed per pass has to bridge that gap without inventing readings.",
              "Resolution is per lane — left, centre and right are separate work, not one averaged road.",
              "The output is a compliance artefact, so a number has to be traceable back to the telemetry that produced it.",
              "Raw feeds, with the gaps, noise and duplicate points that implies."
            ]
          },
          {
            label: "Approach",
            paras: [
              "Positions are projected onto the road's centreline, which converts a wandering GPS track into chainage — distance along the road — and turns a two-dimensional problem into a one-dimensional one. Lane assignment comes from offset against that same centreline.",
              "The road is cut into sections, and a pass becomes a contiguous run of travel through a section in one direction. Direction changes and idling split runs, so reversing over the same ground counts as the second pass it actually is rather than one long one.",
              "The slower sensor feeds are aligned to those runs on time rather than resampled up, so a pass carries the readings that genuinely overlap it. GeoPandas and Shapely handle the geometry, SciPy the signal work, and the results land in AWS Timestream, which is built for exactly this shape of data.",
              "An AG-Grid dashboard exposes thirteen metrics per pass — direction, lane, chainage, duration, distance, speed among them — with daily totals per asset across the three lanes."
            ]
          },
          {
            label: "Decisions worth naming",
            bullets: [
              "Chainage as the primary coordinate. Almost every hard case gets easier once the road is a line rather than a map.",
              "Align the slow feeds to passes rather than interpolating them to 1 Hz. Interpolation would have produced smooth, confident, invented numbers.",
              "A time-series store for time-series data, instead of forcing the shape into a relational schema."
            ]
          },
          {
            label: "Outcome",
            paras: [
              "Thirteen metrics per pass per section, and daily per-asset totals split across left, centre and right lanes — derived end to end from raw 1 Hz GPS and roughly two-minute sensor feeds."
            ]
          }
        ]
      }
    }
  ],

  // 02 · MORE PROJECTS — the expandable rows. Numbers are assigned automatically.
  projects: [
    {
      title: "Strength MMA",
      icon: "globe",
      stack: "Next.js · React · SEO · Vercel",
      detail: "A responsive Next.js site built and launched for a combat-sports academy, with on-page SEO carried through semantic markup, per-page meta tags and optimised imagery, deployed on Vercel so hosting stays effectively free.",
      metric: "34% of traffic from organic search, first 3 months",
      link: "https://strengthmma.com/",
      linkLabel: "Live site"
    },
    {
      title: "Face Lock",
      icon: "facelock",
      stack: "Python · OpenCV (YuNet + SFace) · NumPy · systemd · GNOME",
      detail: "An offline service that locks a GNOME laptop when a stranger sits at it, and never while its owner is in view. Every 3 seconds it samples the webcam; YuNet finds faces and SFace matches them against the enrolled owner. Two stranger sightings in a row, the owner gone 15 s and a face close enough to be at the keyboard trigger a lock, so passers-by never do. No sudo, no face images kept.",
      metric: "~20 ms CPU per frame",
      link: "https://github.com/himanshu-kr-jha/face-lock",
      linkLabel: "GitHub"
    },
    {
      title: "Insomnia for Linux",
      icon: "eye",
      stack: "Python · GTK 3 · AppIndicator · systemd-logind D-Bus · UPower",
      detail: "A top-bar app and CLI that keeps a Linux laptop awake for a set time, even with the lid closed, then hands sleep back by itself. A Linux rewrite of a macOS utility: instead of sudo pmset, it holds systemd-logind and GNOME inhibitors owned by its own process, so a crash or kill -9 releases everything at once. Drops to power saver below 40% battery and stops below 10%.",
      metric: "No sudo · nothing held after a crash",
      link: "https://github.com/himanshu-kr-jha/insomnia-linux",
      linkLabel: "GitHub"
    },
    {
      title: "Excavator Monitoring System",
      // One of: excavator, clock, cube, moon, pin, sheet, car, facelock, eye, globe (assets/art.js).
      icon: "excavator",
      stack: "Docker · AWS ECS · Lambda · S3 · Timestream",
      detail: "A resilient, cloud-native AWS workflow that classifies excavator activity from video streams with 95% precision, via a data-ingestion pipeline that segments large-scale surveillance footage into 60-second intervals for continuous utilisation analytics.",
      metric: "95% classification precision",
      link: "https://github.com/himanshu-kr-jha/Automated-Excavator-Monitoring-Service",
      linkLabel: "GitHub"
    },
    {
      title: "ETA Predict",
      icon: "clock",
      stack: "Python · Gradient Boosting · GCP · Docker",
      detail: "Delivery-time estimates from a Gradient Boosting model (R² 0.81, MAE 6.6 min) behind a serverless MLOps pipeline that drops redeployment from weeks to under seven minutes at under ₹170/month — and swaps in any other model without touching the pipeline.",
      metric: "R² 0.81 · MAE 6.6 min",
      link: "https://etapredict.onrender.com",
      linkLabel: "Live demo"
    },
    {
      title: "FormerPose — 6D pose estimation",
      icon: "cube",
      stack: "PyTorch · OpenCV · Point clouds · Transformers",
      detail: "A reproduction of the FormerPose (2024) research model for RGB-D 6D object pose estimation, reaching 0.0667 m mean ADD on LINEMOD with multi-scale transformers, point-cloud fusion and ICP refinement.",
      metric: "0.0667 m mean ADD",
      link: "https://github.com/himanshu-kr-jha/formerPose_implementation",
      linkLabel: "GitHub"
    },
    {
      title: "LogDaily — habit & sleep tracking",
      icon: "moon",
      stack: "React · Node.js · MongoDB Atlas · Google OAuth",
      detail: "A full-stack habit and sleep tracker with Google OAuth, cloud-synced data and a responsive analytics dashboard — trends, streaks and insights charted from JWT-authenticated MongoDB Atlas data.",
      metric: "Auth to analytics, full stack",
      link: "https://logdaily.netlify.app",
      linkLabel: "Live site"
    },
    {
      title: "Destinate It",
      icon: "pin",
      stack: "Node.js · Express · MongoDB · Bootstrap",
      detail: "A platform for adding and exploring local and famous places, with authentication, role-based access, place tagging, nearby search and filtering — a 10% lift in user engagement after launch.",
      metric: "+10% user engagement",
      link: "https://destinateit.onrender.com",
      linkLabel: "Live site"
    },
    {
      title: "Code Ledger",
      icon: "sheet",
      stack: "JavaScript · Chrome Extension · Google Sheets API",
      detail: "A Chrome extension that logs solved coding problems straight to Google Sheets — title, URL, status and remarks in a single click, so practice history keeps itself.",
      metric: "One-click problem logging",
      link: "https://github.com/himanshu-kr-jha/CodeLedger",
      linkLabel: "GitHub"
    },
    {
      title: "Automobile Failure Detection",
      icon: "car",
      stack: "Scikit-learn · TensorFlow · Pandas · NumPy",
      detail: "A comparative analysis of ML algorithms for predicting automobile failures, lifting predictive accuracy by 25% through advanced preprocessing so maintenance can be scheduled before a breakdown.",
      metric: "+25% predictive accuracy",
      link: "https://github.com/himanshu-kr-jha/automobile-predictive-failure",
      linkLabel: "GitHub"
    }
  ],

  // 03 · EXPERIENCE
  experience: [
    // Several posts at one company go in `roles` rather than as separate
    // entries — the block then reads as one continuous stint with a promotion
    // in it, which is what actually happened. An entry with no `roles` keeps
    // the flat shape and renders exactly as it always has.
    {
      org: "Cognecto",
      // A square mark shown beside the post, from assets/logos/.
      logo: "assets/logos/cognecto.png",
      period: "2026.01 — present",
      place: "Bengaluru, India",
      roles: [
        {
          role: "AI Engineer",
          type: "Full-time",
          period: "2026.08 — present",
          place: "On-site",
          bullets: [
            "Architected the backend of a model-agnostic computer-vision platform so a new detector or classifier plugs in without code changes — async FastAPI over PostgreSQL with async SQLAlchemy and Alembic, cutting new-model onboarding from days to a config step.",
            "Engineered a real-time video-processing pipeline orchestrating 10+ containerised services across ingest, inference and observability, with dual JWT / API-key auth and metrics at every stage.",
            "Rebuilt roller compaction-pass detection on the GPS track itself and verified it against manually recorded runs: 9 of 9 passes and directions, distance within about 1%, against 12 passes and a third of the distance lost by the production version.",
            "Made road-defect areas from survey video independent of viewing distance: the spread of one patch's area fell from 34.7% to 1.6%, and a finished survey's 396 stored defects were corrected after the fact.",
            "Built TeamUp, the self-hosted chat, calls and tasks workspace the whole company now runs its day on."
          ],
          tags: ["FastAPI", "PostgreSQL", "Model serving", "Docker Compose"]
        },
        {
          role: "AI Engineer",
          type: "Internship",
          period: "2026.01 — 2026.07",
          place: "Remote",
          bullets: [
            "Independently delivered a cross-platform field app for geo-tagged video capture — resumable uploads, offline queueing and managed auth."
          ],
          tags: ["React Native", "Mobile"]
        }
      ]
    },
    {
      org: "Accenture",
      logo: "assets/logos/accenture.png",
      period: "2025.06 — 2025.07",
      place: "On-site · Bengaluru",
      role: "Advanced Application Engineer, Intern",
      bullets: [
        "Developed a delivery-ETA prediction service around a Gradient Boosting model (R² 0.81, MAE 6.6 min), deployed through an automated, model-agnostic serverless MLOps pipeline on GCP.",
        "Cut redeployment from weeks to under seven minutes and operating cost to under ₹170/month — roughly 4% of the standard approach."
      ],
      tags: ["GCP", "Python", "MLOps", "Docker"]
    },
    {
      org: "Cognecto",
      logo: "assets/logos/cognecto.png",
      period: "2024.05 — 2024.07",
      place: "Remote · Delhi",
      role: "Machine Learning Engineer, Intern",
      bullets: [
        "Built an excavator-monitoring service on YOLO and OpenCV, classifying machine activity from surveillance video at 95% precision for continuous utilisation analytics."
      ],
      tags: []
    }
  ],

  // 04 · SKILLS. The "Education" row feeds the assistant; the page shows
  // education as checkpoint 00 instead, from `education` above.
  specs: [
    { label: "Languages", value: "Python · Java · JavaScript · TypeScript · SQL · C" },
    { label: "Backend", value: "FastAPI · Node.js · Express · REST APIs · WebSockets / WebRTC · async SQLAlchemy · Microservices" },
    { label: "Databases", value: "PostgreSQL · MySQL · MongoDB · Supabase · Alembic migrations" },
    { label: "Cloud & DevOps", value: "AWS (ECS, Lambda, S3, ECR, CloudWatch) · GCP · Docker · CI/CD · Git · Prometheus / Grafana" },
    { label: "Fundamentals", value: "DSA · OOP · Operating Systems · DBMS · Computer Networks · System Design" },
    { label: "Certifications", value: "NPTEL Elite + Gold · Supervised Machine Learning (DeepLearning.AI & Stanford)" },
    { label: "Education", value: "B.Tech Software Engineering, DTU (2022—2026, CGPA 8.8) · Rashtra Shakti Vidyalaya, XII 94% / X 95.6%" }
  ],

  // 05 · WRITING — each opens blog.html?note=<index>. Point `href` at another
  // page if a note ever needs its own hand-built layout.
  notes: [
    {
      status: "Field note",
      slug: "nine-out-of-nine",
      title: "Nine out of nine: checking a pass counter against the field notebook",
      summary: "Road rollers report GPS, not passes. How the pass-detection algorithm was rebuilt, tested against manually recorded runs, and what still has to happen before it ships.",
      href: "blog.html",
      tags: ["Geospatial", "Verification", "Telemetry"],
      body: [
        "A road is signed off when every stretch of it has been rolled a set number of times. The rollers on our sites send GPS fixes and sensor readings to a time-series store, and the platform turns that telemetry into a count of **passes per stretch of road, per day**. Contractors and the road agency both read that count, so it has to agree with what people on the ground actually saw.",
        "This note is about how we checked that, what the check found, and why the new version is still running in shadow mode rather than in production.",
        {
          h: "Four versions of one algorithm"
        },
        {
          table: {
            head: ["Version", "Idea", "What went wrong"],
            rows: [
              ["v1", "One straight centreline through the geofence; moving means chainage changes by more than 2 m between fixes", "On 1-second GPS the steps are tiny, so a whole day looked like one pass"],
              ["v2", "Centreline along the middle of the drawn polygon, 15 s smoothing, speed-based movement, a 60 s stop ends a pass", "Better, but counted driving through as rolling"],
              ["v3 (production)", "A pass needs a return run over the same stretch; above 6 km/h is driving, not rolling; GPS jumps filtered; days with fixes sparser than 30 s flagged `GPS_TOO_SPARSE`", "Still measures everything along a centreline, which is wrong on bends"],
              ["v4 (shadow)", "Track-based: cut the GPS path at stops and reversals, measure length along the path itself, use chainage only for where and which way", "Needs fixes at least every 10-12 s; falls back to v3 otherwise"]
            ]
          }
        },
        "The turning point was realising that the geofence is only there to decide whether the roller is on the right road. It is not a good model of the road's shape. The thing to trust is the GPS track.",
        {
          h: "The ground truth"
        },
        "A roller was driven through **9 test runs, 1,054 m in total**, and each one was written down by hand: forward or reverse, distance, start and end coordinates. No timestamps, no chainage. That notebook is the only manual ground truth we have, so it was worth getting the comparison exactly right.",
        "The first surprise was that the test had been logged against the wrong machine: the tracker named in the notes sent 13 parked points all afternoon. Matching the sequence of written-down coordinates against every tracker on the site found the roller that actually did it, with all 10 waypoints in order inside a 17-minute window and a fix every 5 seconds.",
        "Each run was then compared one by one: number of passes, direction, length, and start and end position, both along the driven path and along the stored road chainage.",
        {
          h: "What the comparison showed"
        },
        {
          table: {
            head: ["Measure", "Manual", "v3 (production)", "v4 (track-based)"],
            rows: [
              ["Passes", "9", "12 (two runs split, one false reversal)", "9 of 9"],
              ["Directions correct", "9", "no", "9 of 9"],
              ["Total distance", "1,054 m", "~672 m", "1,043-1,046 m (about 1% short)"],
              ["Mean error per pass", "-", "-", "4.6 m"],
              ["Start and end position vs notebook", "-", "lengths wrong on bends", "3.7 m mean, 9.4 m worst"]
            ]
          }
        },
        "The production version lost a third of the distance for one reason. The geofence on this site is about 1.3 km wide, so its centreline cuts straight across an S-bend. A 200 m run along the bend became 26 m of centreline, and the curve looked like a reversal. The raw GPS path, measured on its own, was within about 10% of the notebook.",
        "The new version gets the count and direction right on every run. Its remaining errors are small and explainable: smoothing trims a few metres off the ends of very short runs, and from the fifth run on there is a steady 4-9 m offset that is most likely between the phone that recorded the notebook and the roller's tracker.",
        {
          h: "Being honest about the result"
        },
        "Nine out of nine sounds better than it is. v4 was tuned on this same test, so it is not independent proof. Two more checks put it in context:",
        {
          list: [
            "**Thinning the GPS.** Re-running the same test with fixes every 10 s still gave 9 of 9. At 15 s it found 6-7, at 30 s and 60 s only 4-6. The method needs dense GPS.",
            "**Four real roads, two weeks, 40 roller-days, no notebook.** On a narrow 36 m geofence both versions nearly agree (764 vs 723 passes; on one day 80 of 89 passes identical and total distance within 3 m). On wide geofences v4 finds 29-40% more passes, and many of the extras run across the centreline rather than along it. Those extras are unverified.",
            "**The fleet.** Of 33 rollers that worked over the same two weeks, 17 report every 10 s or faster, but they account for only 34% of rolling hours. The rest report every 60-120 s, which is too slow for any version to count passes reliably."
          ]
        },
        {
          h: "What happens next"
        },
        {
          list: [
            "A second, independent manual test during normal work, on a different road with a different roller on a 1-second tracker, with start and end times logged for each run and the hard cases on purpose: 5-15 m runs, back-to-back runs with no stop, a reversal on a bend, a run longer than 300 m, idling and driving through.",
            "Redraw wide geofences as road outlines, or attach a surveyed alignment line, so position along the road stops depending on a polygon's shape.",
            "Agree the business rule for when a stop ends a pass: 10 s or 60 s changes the count.",
            "Run both versions side by side for about a week, switch production to the track-based method with one setting only if the second manual test agrees, then backfill history.",
            "Ask the operators to set slow trackers to report every 5-10 s, because no algorithm can count passes that the GPS never saw."
          ],
          ordered: true
        },
        "The lesson I keep coming back to: the algorithm was never the biggest source of error. The geofence's shape and the GPS rate were. Checking against a notebook found both, and neither shows up if you only compare one version of the code with another."
      ]
    },
    {
      status: "Research note",
      slug: "distance-independent-defect-area",
      title: "Why a pothole grew 43 times, and how to keep its area still",
      summary: "A detector box grows as the bike gets closer. A per-box ground-area coefficient from camera height, GPS and the horizon makes defect area independent of distance.",
      href: "blog.html",
      tags: ["Computer vision", "Geometry", "Road survey"],
      body: [
        "Road agencies survey rural roads with a phone mounted on a motorbike. The phone records 1080p video and a GPS track, and a detector draws a box around every defect it sees. Maintenance budgets are written in square metres of patching and sealing, so each box has to become an area.",
        "The pipeline did that with one fixed pixels-per-metre scale. The problem is simple to state: the box keeps growing as the bike gets closer to the pothole, but the pothole does not. One pothole on a city road was detected in 53 frames, and depending on which frame was saved, its area was anything from **0.26 m² to 11.25 m²**, a 43x range.",
        {
          table: {
            head: ["Result", "Before", "After"],
            rows: [
              ["Spread of one road patch's area, 4-12 m away", "34.7%", "1.6%"],
              ["Spread on detector boxes (two city clips)", "49-64%", "19-25%"],
              ["One pothole's area", "0.26-11.25 m²", "2.27 m² (19 views, 4.6% spread)"],
              ["Defects of a finished 8.6-minute survey given a corrected area", "-", "341 of 396"]
            ]
          }
        },
        {
          h: "The geometry"
        },
        "For a camera at height H above a flat road, a road point that appears y - v0 rows below the horizon row v0 is at distance fH / (y - v0). One pixel there covers a ground area of:",
        {
          code: "a(y) = fH * H / (y - v0)^3\n\n# ground area of one pixel, in m²"
        },
        "The cube is what cancels the growth: both sides of the box get bigger as the defect comes closer, and both are shrunk back by the falling distance. In practice the road is a slightly tilted plane, so the code integrates over every row and column of the box instead of using one row.",
        "Three inputs are needed, and every survey already has them or can get them once:",
        {
          list: [
            "**H, the camera height**, measured once with a tape from the lens to the road with the rider seated (1.15-1.24 m on our bikes).",
            "**fH, focal length times height**, read from the motion of the road itself. Between two frames a road point slides down the picture by an amount set by fH and the distance the bike moved, which the GPS track gives. The median over a clip gave 1,922 and 1,940 pixel-metres on the two city clips.",
            "**v0, the horizon**, which moves as the bike pitches. Corner points on the road are tracked with Lucas-Kanade optical flow, a RANSAC homography of the road plane gives its normal, and that gives the horizon and the camera roll about ten times a second. A fixed horizon left 34% spread; tracking it brought that to 26% before the other fixes."
          ]
        },
        {
          h: "One area per defect"
        },
        "Each defect is tracked across frames, and its area is the **median of its corrected areas while it is 3-8 m away**. Farther than 8 m, a box a few pixels too tall is magnified by the cube. Nearer than 3 m, the defect starts leaving the bottom of the frame. Boxes cut by the frame edge are dropped, and each defect gets a confidence: high when at least four views agree within 25%.",
        {
          h: "Fixing a survey that was already done"
        },
        "Old surveys stored only a class, an area and an evidence photo per defect: no box, no frame number. To correct them without adding or removing a single row:",
        {
          list: [
            "Find where joined recordings meet, from jumps in a 64x36 thumbnail difference.",
            "Match each recording to its GPS segment by correlating the camera's own speed (from road motion) with GPS speed. The two recordings matched at 0.95 and 0.94, and each got its own fH.",
            "Match every evidence photo back to its video frame by appearance. The stored frame numbers were off by hundreds to thousands of frames in the joined file, so they could not be trusted.",
            "Re-run the detector on the photo, and pick the box whose pixel count reproduces the stored area."
          ],
          ordered: true
        },
        "On a finished 1.8 km rural survey that gave 341 of 396 defects a corrected area (292 tracked, 49 from a single view). Total defect area went from 372 to 488 m². It did not move evenly: ravelling, usually seen far away, grew by a median of 1.77x, while long thin cracks shrank to about a third. A fixed scale was not just noisy, it was biased by class. Results on a GPU server and on a laptop were identical.",
        {
          h: "What it is not yet"
        },
        "This makes the area **independent of distance**. It does not yet make it **accurate**: nothing has been compared with a tape measure. The remaining spread on detector boxes comes from the box outline itself, which a segmentation mask would fix better than any more geometry.",
        "Next is a tape test: 8-10 marked defects and a chalked 1x1 m square, ridden past at survey speed, with a target of 20-25% from the tape. After that, segmentation masks for the classes where a box is a poor outline, like long cracks."
      ]
    },
    {
      "status": "Field note",
      "slug": "vision-pipeline-28-to-88",
      "title": "From 28% to 88%: making a real-time vision pipeline keep up",
      "summary": "Nine changes, one GPU box, no new hardware: how a CCTV analytics pipeline went from two-minute-old frames to near real time.",
      "href": "blog.html",
      "tags": [
        "Performance",
        "Inference",
        "Computer vision"
      ],
      "body": [
        "Our computer-vision platform watches live CCTV streams from industrial sites and raises safety alerts (missing PPE, people gathering, fire, lone workers, vehicles crossing a gate line). A week ago it analysed **7.7 frames per second out of 26.9 sent (28.5%)**, and the frames it did analyse were on average **121 seconds old**. Alerts arrived two minutes after the event.",
        "Nine pull requests later, on the same single GPU machine, it analyses **about 20 frames per second, roughly 88% of what live cameras send**, always picks the **newest** frame, and the host has **about 30% CPU to spare**. The gate cameras that count vehicles went from **one analysed frame every 2.8 seconds to about 2.8 frames per second**, an 8x improvement.",
        "No new hardware. No model retraining. Just profiling, finding the single biggest bottleneck, removing it, and measuring again.",
        {
          "table": {
            "head": [
              "Metric",
              "Before",
              "After"
            ],
            "rows": [
              [
                "Frames analysed per second (whole system)",
                "7.7",
                "~20"
              ],
              [
                "Share of live frames analysed",
                "28.5%",
                "~88%"
              ],
              [
                "Age of an analysed frame",
                "121 s",
                "under 2 s (frames older than 2 s are skipped)"
              ],
              [
                "Gate camera analysis rate",
                "~0.35 fps",
                "~2.8 fps"
              ],
              [
                "Worker time per frame",
                "~0.5 s",
                "~0.05-0.07 s"
              ],
              [
                "GPU time per model inference",
                "~27-30 ms (FP32)",
                "~5-15 ms (FP16 TensorRT)"
              ],
              [
                "Triton server CPU",
                "~98% of a core, saturated",
                "~60%"
              ],
              [
                "Host CPU idle",
                "3-6%",
                "26-33%"
              ]
            ]
          }
        },
        {
          "h": "The system"
        },
        "The hardware is one AWS `g4dn.2xlarge`: 8 vCPUs, 32 GB RAM and one NVIDIA T4 (16 GB, capped at 70 W).",
        "The pipeline:",
        {
          "code": "IP cameras (RTSP)\n   -> MediaMTX (RTSP relay)\n   -> ingest (OpenCV decode, frame skip, JPEG encode)\n   -> ZeroMQ PUB/SUB\n   -> 2 inference workers (sharded by camera)\n        -> preprocess -> NVIDIA Triton Inference Server (ONNX Runtime backend, T4)\n        -> decode (YOLOv8) -> tracking (OC-SORT / ByteTrack) -> alert rules\n   -> FastAPI platform (alerts, evidence in S3, dashboard)"
        },
        "Each camera has several models assigned. The two gate cameras run seven models each on every frame (PPE, worker gathering, fire, vehicle logbook and more). Most models are YOLOv8 detectors exported to ONNX, with a 640x640 RGB input.",
        "Workers are Python. That matters for almost everything that follows: the GIL, NumPy's thread pools, and how much CPU each copy of a 4.9 MB tensor costs.",
        {
          "h": "The method"
        },
        "Every step followed the same loop:",
        {
          "list": [
            "**Profile production, not a laptop.** We used `py-spy` (Python-level sampling, including `--gil` to see who holds the GIL), `perf` (native and kernel time, per thread), `nvidia-smi` and Prometheus metrics from Triton and the workers.",
            "**Find the one thing on top.**",
            "**Reproduce it in isolation** with the real code, so the fix can be measured, not assumed.",
            "**Fix only that,** with tests that compare against the old behaviour.",
            "**Deploy and measure again.** The bottleneck moves every time, and the next fix depends on where it moved."
          ],
          "ordered": true
        },
        "The bottleneck moved from Python CPU work, to waiting on the GPU, to the GPU itself, to network serialisation, back to host CPU, and finally to a thread pool nobody knew was there.",
        {
          "h": "Step 1: an image-quality metric eating half the worker (#105)"
        },
        "**Symptom.** Each worker processed about 0.9 frames per second at 96% busy. Gate cameras got one analysed frame every 5 to 13 seconds, and frames waited about 9 minutes in the ZeroMQ queue.",
        "**Profile.** A 60 second `py-spy` profile of a worker put **54% of the frame loop in BRISQUE**, a no-reference image quality score, computed with SciPy's `convolve2d` on the CPU.",
        "**Cause.** BRISQUE ran on every frame of every camera that had an image-quality model, once per such model. Cameras with two image-quality models paid twice, although one of them only needed two cheap statistics (intensity variance and Laplacian variance).",
        "**Fix.**",
        {
          "list": [
            "Image-quality metrics are computed once per frame and shared by every image-quality model on that camera.",
            "BRISQUE runs only when an enabled rule actually uses it.",
            "Live cameras rescore BRISQUE at most every 15 seconds and reuse the cached score in between."
          ]
        },
        "**Result.** Image-quality work dropped from about **451 ms to 29 ms per frame** on a 1280x720 frame.",
        {
          "h": "Step 2: models waiting in line (#106)"
        },
        "**Profile after Step 1.**",
        {
          "table": {
            "head": [
              "Share of frame loop",
              "What"
            ],
            "rows": [
              [
                "45%",
                "blocked waiting for Triton gRPC replies"
              ],
              [
                "15%",
                "preprocessing, repeated per model"
              ],
              [
                "10%",
                "tensor serialisation for gRPC"
              ]
            ]
          }
        },
        "Meanwhile the T4 was about **70% idle**.",
        "**Cause.** Each frame sent its models to Triton one after another, so a frame cost the *sum* of all its models. A gate camera frame paid for seven round trips in series.",
        "**Fix.** The frame loop resolves every model's adapter up front and submits every Triton-backed model to a thread pool, then consumes results in the original order. This works in Python because OpenCV and NumPy release the GIL during heavy work, and the `tritonclient` gRPC client is thread-safe. A new `INFERENCE_CONCURRENCY` setting (default 8) bounds requests in flight; setting it to 1 restores the old behaviour.",
        "**Result.** Worker time per frame went from about **0.50 s to 0.36 s**. A frame now costs its slowest model rather than the sum of all of them.",
        {
          "h": "Step 3: preparing the same image seven times (#107)"
        },
        "**Profile after Step 2.** The host CPU became the limit (load about 16 on 8 cores) while the GPU stayed 63% idle. 46% of inference-thread time was CPU work repeated for every model:",
        {
          "table": {
            "head": [
              "Share",
              "What"
            ],
            "rows": [
              [
                "23%",
                "normalising (`astype`, mean, std)"
              ],
              [
                "13%",
                "`set_data_from_numpy`, serialising a 4.9 MB float tensor"
              ],
              [
                "10%",
                "letterbox resize"
              ]
            ]
          }
        },
        "**Cause.** The seven gate-camera models all take the identical input (640x640, RGB, scaled by 1/255). Six of the seven preparations were redundant.",
        "**Fix.** A per-frame `FramePreprocessCache` shared by that frame's model threads. The first model to ask prepares the Triton input; the others wait for the same object. The cache key is a `preprocess_signature`: input tensor name, input size, layout, colour order, scale, mean and std. Models that differ in any of those still get their own input.",
        "**Result.** One preprocess-and-serialise pass of a 1280x720 frame costs about 45 ms of CPU, so a seven-model frame dropped from about **316 ms to 45 ms** of preprocessing.",
        {
          "h": "Step 4: a two-minute backlog nobody could see (#108)"
        },
        "**Measurement.**",
        {
          "table": {
            "head": [
              "Production, 10 minutes",
              ""
            ],
            "rows": [
              [
                "Frames sent by ingest",
                "26.85/s"
              ],
              [
                "Frames analysed",
                "7.66/s (28.5%)"
              ],
              [
                "Frames dropped silently by ZeroMQ",
                "71.5%"
              ],
              [
                "Mean age of an analysed frame",
                "**121 s**"
              ]
            ]
          }
        },
        "**Cause.** The worker read frames straight from its ZeroMQ SUB socket inside the frame loop. With 27 frames/s arriving and 7.7 frames/s of capacity, the socket's queue stayed permanently full. The worker always took the *oldest* waiting frame, ZeroMQ silently dropped new ones at the high-water mark, and everything ran two minutes behind. Alerts were two minutes late, and tracker timing (grace periods, dwell time) drifted with the backlog.",
        "**Fix.** A dedicated `frame-receiver` thread drains the socket as fast as frames arrive into a `FrameScheduler`:",
        {
          "list": [
            "**Live cameras get a one-slot mailbox.** A newer frame replaces the one waiting, so the loop always analyses the freshest frame."
          ]
        },
        "The number of frames analysed is the same; only *which* frames changes.",
        {
          "list": [
            "**Weighted fair share.** The next camera is picked by smooth weighted round-robin."
          ]
        },
        "`CAMERA_WEIGHTS=\"STREAM:WEIGHT,...\"` gives important cameras a bigger share (we gave the two gate cameras weight 2). A camera that goes quiet does not come back with saved-up turns.",
        {
          "list": [
            "**Age limit.** Live frames older than 2 seconds are skipped and counted rather than analysed late.",
            "**Uploaded test videos keep every frame** in an ordered, bounded queue, because there the point is to analyse the whole video."
          ]
        },
        "**Result.** Latency went from **121 seconds to near real time**. This did not add capacity, but it made every later capacity gain go to fresh frames.",
        {
          "h": "Step 5: deleting a metric nobody used (#110)"
        },
        "Even rescored once every 15 seconds, BRISQUE still took **11.6%** of the frame loop, more than any step except waiting on inference.",
        "Its only production user was a \"Visibility\" rule assigned to 10 cameras. It raised about **700 alerts a day** (14,077 over 30 days), and **not one was ever opened**.",
        "We removed BRISQUE from the worker and the image. Image-quality rules now use Laplacian variance or intensity variance, which cost almost nothing. Old adapters that still mention BRISQUE load fine; the worker logs one warning and skips that rule.",
        "The cheapest computation is the one you delete.",
        {
          "h": "Step 6: five passes over every image (#112)"
        },
        "**Profile.** The worker's main loop spent 86% of its time waiting on inference, and about 40% of inference-thread time went on preparing the input image.",
        "**Cause.** Preparation took five separate NumPy passes: colour swap, letterbox, float cast and scale, mean/std, and the NCHW transpose. The transpose produced a strided view, so serialising it for Triton made yet another full copy.",
        "**Fix.** For NCHW models (all 20 production adapters), `cv2.dnn.blobFromImage` does the colour swap, cast, mean subtraction, scaling and transpose in one optimised pass and returns a contiguous tensor. The letterbox now pads with `cv2.copyMakeBorder` instead of filling a canvas and copying the resized image into it. A test keeps the original implementation as a reference and checks the new one matches it within float rounding (`atol 1e-5`) across normalisation schemes, BGR and RGB models, NHWC, and odd frame sizes.",
        "**Result.**",
        {
          "table": {
            "head": [
              "",
              "Median",
              "p95"
            ],
            "rows": [
              [
                "Before",
                "39 ms",
                "56-62 ms"
              ],
              [
                "After",
                "**7.8 ms**",
                "11-16 ms"
              ]
            ]
          }
        },
        "After Steps 1 to 6 the system analysed about **9-10 frames per second** with about 0.2 s of worker time per frame. The GPU now spent about **27 ms per model inference**, and became the next target.",
        {
          "h": "Step 7: FP16 TensorRT engines on the T4 (#114)"
        },
        "**Why.** The T4's Tensor Cores are built for FP16. ONNX Runtime inside Triton can hand a model to its TensorRT execution provider, which compiles an FP16 engine for this exact GPU.",
        "**First, by hand.** Adding a TensorRT `optimization` block to each model's Triton `config.pbtxt` cut GPU time per model from about **27-30 ms to 10-15 ms** (person detection to about 5 ms).",
        "But the surprise was that throughput did not move: **10.25 fps before, 10.25 fps after**. GPU utilisation simply fell from about 60% to 31%. The GPU was no longer the bottleneck, so making it faster changed nothing (see Step 8).",
        "**Making it permanent.** The hand edits were fragile. The platform rewrites each model's live `config.pbtxt` on every upload, rule edit and rollback, so the next edit would silently drop a model back to FP32. PR #114 made precision a first-class, per-model platform setting:",
        {
          "list": [
            "`ai_models.precision` is `fp32` (default) or `fp16`."
          ]
        },
        "It belongs to the model, not a version, so uploads, rule edits and rollbacks keep it.",
        {
          "list": [
            "A single renderer produces the live config: the uploaded config, plus a pinned version, plus a marked TensorRT section for FP16 models."
          ]
        },
        "Every write path goes through it.",
        {
          "list": [
            "**Engine cache design**, each choice learned the hard way:"
          ]
        },
        "- Keyed by a **SHA-256 digest of the weight file**, because ONNX Runtime names engines after the graph *structure* only. Two different weight files with the same architecture produce the same engine file name, so a cache keyed by model name would serve the old weights after a re-upload. - **Flat folders** (`/trt_cache/<model>-<digest>`), because ONNX Runtime creates only the last directory level of the cache path. - **Outside Triton's polled model repository**, because writing a multi-megabyte engine file there would itself trigger a model reload.",
        {
          "list": [
            "FP16 is refused with a clear reason when it cannot work: non-ONNX models, CPU-only instances, configs with their own optimisation block, and dynamic-size inputs with no declared input size."
          ]
        },
        "The last one matters because each new input resolution forces a new engine build mid-serving. Dynamic inputs with a declared size get an optimisation profile from 32x32 up to 1088x1920, optimised for the model's real size.",
        {
          "list": [
            "Building an engine takes **10-45 minutes per model** on a T4."
          ]
        },
        "We verified on the production GPU, with an isolated Triton in poll mode, that Triton **keeps serving the old version for the whole build** and swaps only when the new one is ready: all **809 inference probes during an 8-minute build succeeded**, and a failed build left the old version serving.",
        {
          "h": "Step 8: shared memory instead of gRPC for tensors (#113)"
        },
        "**The puzzle.** After FP16, GPU time per model fell 2-3x but throughput stayed at 10.25 fps.",
        "**Profile.**",
        {
          "list": [
            "Every request sent a **4.9 MB FP32 input tensor inline in gRPC**, and the **2.8 MB YOLOv8 output** came back the same way.",
            "The worker held the GIL 50% of the time, and half of that was **protobuf serialisation** of these tensors.",
            "Triton then parsed them again, and its process sat near **100% CPU**.",
            "A request with 20 ms of server-side time took **50-76 ms** end to end."
          ]
        },
        "**Fix.** Triton supports *system shared memory*: the client writes the tensor into a `/dev/shm` region, registers it once, and requests just reference it. `SharedMemoryInference` in `triton_shm.py` does this:",
        {
          "list": [
            "Each inference thread owns its own input and output region, so no locking is needed and concurrent requests never share a buffer.",
            "Regions grow on demand, aligned to 1 MiB.",
            "Dynamic output shapes are learned from one inline response.",
            "The files are mapped with `mmap` directly.",
            "A 1 GB tmpfs Docker volume is mounted at `/dev/shm` in Triton and both workers, so they see the same files."
          ]
        },
        "It is designed so shared memory is only ever an optimisation, never a new failure mode:",
        {
          "list": [
            "If Triton cannot open a region, requests fall back to gRPC and registration is retried after 60 seconds.",
            "If Triton restarts and forgets the registrations, the failed request is retried over gRPC and the next one re-registers.",
            "Regions left behind by a crashed worker are removed at startup.",
            "A Prometheus counter `savant_triton_requests_total{transport=\"shm|grpc\"}` shows which path is used."
          ]
        },
        "**Result.**",
        {
          "table": {
            "head": [
              "",
              "Before",
              "After"
            ],
            "rows": [
              [
                "Per-frame inference (isolated test, 3 models)",
                "98 ms median",
                "44 ms median"
              ],
              [
                "System throughput",
                "10.25 fps",
                "**17.2 fps**"
              ],
              [
                "Worker time per frame",
                "0.17-0.20 s",
                "0.11 s"
              ],
              [
                "Triton CPU",
                "98%",
                "59%"
              ]
            ]
          }
        },
        "Identical detections over gRPC and shared memory for 60 real frames x 3 models.",
        {
          "h": "Step 9: the thread pool nobody asked for (#115)"
        },
        "**Symptom.** At about 20 fps the host was CPU-bound again: **3-6% idle**, load average 15-18 on 8 vCPUs, about **30% of CPU time in the kernel** and about **228,000 context switches per second**.",
        "**Profile.** `py-spy` showed nothing obviously wrong in Python. `top -H` showed three threads per worker using about 30% of a core each, and `py-spy dump` could not see them, so they were native threads. `perf record -a` across the whole host showed the answer:",
        {
          "code": "37.9%  libc.so.6         __sched_yield\n26.1%  [kernel]          __schedule\n12.6%  [kernel]          do_syscall_64\n 2.7%  libopenblas64_p   blas_thread_server"
        },
        "These were **OpenBLAS worker threads busy-waiting in `sched_yield`**. Nine of them (three in each inference worker and three in the activity worker) were burning **about 2 of the 8 cores** doing nothing.",
        "**Cause.** The call stacks led to the **OC-SORT tracker's Kalman filter**, which calls `np.linalg.inv` and `np.dot` on tiny (7x7, 4x4) float64 matrices for every track on every frame. OpenBLAS defaults to one thread per core. Each call wakes its thread pool, and after the work is done those threads spin on `sched_yield` for a while waiting for more. With several inference threads per process calling the tracker many times a second, the spinners never went to sleep.",
        "**Reproduction.** Six threads running the real tracker inside the real worker image, for 15 seconds:",
        {
          "table": {
            "head": [
              "",
              "CPU"
            ],
            "rows": [
              [
                "`OPENBLAS_NUM_THREADS=8` (the default on this host)",
                "**373%** (user 125%, sys 248%)"
              ],
              [
                "`OPENBLAS_NUM_THREADS=1`",
                "**66%** (user 53%, sys 14%)"
              ]
            ]
          }
        },
        "**Fix.** One line in the worker Dockerfile:",
        {
          "code": "ENV OPENBLAS_NUM_THREADS=1"
        },
        "Matrices this small are fastest single-threaded anyway, and the workers already get their parallelism from their own inference threads. It is set in the image rather than in Compose, so every container built from it gets it.",
        "**Result.**",
        {
          "table": {
            "head": [
              "",
              "Before",
              "After"
            ],
            "rows": [
              [
                "Worker 0 CPU",
                "1.4-1.7 cores",
                "0.5-0.8"
              ],
              [
                "Worker 1 CPU",
                "1.3-2.1 cores",
                "0.5-0.6"
              ],
              [
                "Host idle",
                "3-6%",
                "26-33%"
              ],
              [
                "Kernel share of CPU",
                "~30%",
                "~16%"
              ],
              [
                "Context switches per second",
                "~228,000",
                "~90,000"
              ],
              [
                "Worker time per frame",
                "0.09 s",
                "0.05-0.07 s"
              ],
              [
                "Live cameras' analysed rate (of 3.0 sent)",
                "1.6-2.0 fps",
                "2.6-2.9 fps"
              ]
            ]
          }
        },
        {
          "h": "The whole journey in one table"
        },
        {
          "table": {
            "head": [
              "Stage",
              "Bottleneck",
              "Fix",
              "Throughput"
            ],
            "rows": [
              [
                "Start",
                "BRISQUE on the CPU, sequential models",
                "",
                "7.7 fps, 121 s old"
              ],
              [
                "#105",
                "BRISQUE 54% of loop",
                "Compute once, only when needed",
                ""
              ],
              [
                "#106",
                "Models run in series",
                "Concurrent Triton requests",
                "0.50 -> 0.36 s/frame"
              ],
              [
                "#107",
                "Same input prepared 7 times",
                "Per-frame preprocessing cache",
                ""
              ],
              [
                "#108",
                "2-minute ZeroMQ backlog",
                "Newest-frame mailbox, weighted round-robin",
                "Real time"
              ],
              [
                "#110",
                "BRISQUE still 11.6%",
                "Removed it",
                ""
              ],
              [
                "#112",
                "5-pass preprocessing",
                "`cv2.dnn.blobFromImage`, one pass",
                "~9-10 fps"
              ],
              [
                "FP16",
                "GPU 27 ms per model",
                "TensorRT FP16 engines",
                "10.25 fps (GPU no longer the limit)"
              ],
              [
                "#113",
                "gRPC tensor serialisation",
                "Triton system shared memory",
                "17.2 fps"
              ],
              [
                "#114",
                "FP16 was a fragile hand edit",
                "Per-model precision in the platform",
                "Kept permanently"
              ],
              [
                "#115",
                "OpenBLAS spin-waiting, ~2 cores",
                "`OPENBLAS_NUM_THREADS=1`",
                "~20 fps, 88% of live frames, 30% CPU free"
              ]
            ]
          }
        },
        {
          "h": "What we learned"
        },
        {
          "list": [
            "**The bottleneck always moves.** Making the GPU 2-3x faster changed throughput by exactly zero, because the GPU had stopped being the limit. Measure after every change, or you will optimise the wrong thing next.",
            "**Profile production.** The OpenBLAS spinning only shows up with real camera load, several inference threads and an 8-core host. On a developer machine with a different core count and no concurrency it was invisible.",
            "**Use the right profiler for the layer.** `py-spy` found the Python hotspots (BRISQUE, preprocessing, serialisation). It could not see native thread pools at all. `perf` and `top -H` found the OpenBLAS spinners in minutes.",
            "**Freshness beats volume.** Step 4 did not analyse a single extra frame, but it turned two-minute-old alerts into real-time ones. For a live safety system, which frame you analyse matters as much as how many.",
            "**Delete before you optimise.** The most effective CPU fix was removing a metric whose 14,000 alerts nobody had ever opened.",
            "**Copies are expensive.** Three of the nine steps (#107, #112, #113) were about not copying or re-serialising a 4.9 MB tensor. At 20 frames per second with seven models per frame, every extra copy is hundreds of megabytes per second of memory traffic.",
            "**Make optimisations survive the next deploy.** A hand-edited config that the platform silently overwrites is a regression waiting to happen. FP16 only became a real gain once it was a platform setting with a correct cache design.",
            "**Every fast path needs a safe fallback.** Shared memory falls back to gRPC, TensorRT builds keep the old version serving, and every concurrency change has a switch to turn it off."
          ],
          "ordered": true
        },
        {
          "h": "What is next"
        },
        {
          "list": [
            "The FastAPI platform still uses about 0.75 cores on background jobs: a recordings sync that re-walks the whole recordings folder each pass, an archive sync that compiles a database insert per row, and S3/HTTP clients created per call.",
            "Ingest decodes and colour-converts every frame, including the ones it then skips.",
            "With CPU headroom and the GPU about 35% busy, there is room to raise frame rates or add cameras on the same hardware."
          ]
        }
      ]
    },
    {
      status: "Field note",
      slug: "model-agnostic-inference",
      title: "Making an inference platform model-agnostic",
      summary: "Why the config layer, not the code, should know which model is running.",
      href: "blog.html",
      tags: ["Backend", "Inference", "Model serving"],
      // `body` is what the on-page assistant reads. Write the post here in
      // paragraphs — one string per paragraph — and the assistant can answer from it.
      body: [
        "The third time someone asked for a new detector, I stopped adding branches and started reading the request differently: the platform shouldn't know which model is running. The code path for a segmentation net and a YOLO detector is the same path; only the tensor shapes, the decoder and the labels differ.",
        "So the model contract moved out of the code and into a file that sits next to the weights. It declares the input layout and size, the normalisation, which decoder reads the output tensor, the ordered label list, and the rules that turn detections into alerts. The service resolves it at load time against the inference server's model repository, and re-reads it when the file changes — so adjusting a confidence threshold lands within a frame cycle instead of a deploy.",
        "The thing that took longest to see is that the weights, the shape of the output, and the rules read off that output are one object rather than three. Adding a label changes all three at once. Until they version together, \"roll back the model\" doesn't actually mean anything; once they do, onboarding a new model is a config entry rather than a pull request.",
        "The cost is that config becomes something you have to validate as strictly as code. A bad label map doesn't crash — it mislabels quietly and confidently, which is worse. Schema validation at startup is not optional."
      ]
    },
    {
      status: "Field note",
      slug: "two-pipelines-one-compose-file",
      title: "Two pipelines, one Compose file",
      summary: "Real-time and batch inference in the same stack, sharing almost nothing but storage.",
      href: "blog.html",
      tags: ["Infrastructure", "Docker", "Observability"],
      body: [
        "The stack runs two independent inference pipelines that happen to share an inference server, object storage and Postgres. One is real-time: camera streams come in over RTSP, frames move between services on ZMQ, and alerts go out sub-second. The other is batch: someone uploads a survey video, a worker claims it minutes later, and writes back an annotated video plus a per-second CSV of what it saw and where.",
        "On a diagram they look like the same pipeline drawn twice. In practice they share almost no properties. The real-time side talks to the inference server over gRPC and holds tracker and dwell state in memory; the batch worker talks to the same server over HTTP and is stateless per job, because the job row in Postgres is the state. Real-time scales by sharding cameras across workers on a hash of the stream key; batch scales by adding workers that claim the next pending job. Trying to make one abstraction cover both was the wrong instinct — keeping them separate and letting them share only the stores is what made either of them tractable.",
        "The first thing to break was never inference. It was startup ordering: the orchestrator would come up before the inference server had finished loading models, mark the backend unhealthy, and give up. Readiness probes that actually ask whether the models are loaded fixed more than any tuning did.",
        "The second was observability paying for itself. Two dozen services in one Compose file is a lot of places for time to disappear, and once every stage emitted metrics the bottleneck turned out to be frame decode rather than the GPU. Skipping frames and downscaling before encode bought more headroom than a bigger card would have."
      ]
    },
    {
      status: "Paper notes",
      slug: "threshold-wrong-by-seven-times",
      title: "The threshold that was wrong by seven times",
      summary: "One inherited number was holding back a whole branch of the model. Recalibrating it doubled its F1.",
      href: "blog.html",
      tags: ["Computer vision", "Research", "Evaluation"],
      body: [
        "Gait-YOLO runs three detectors over the same footage — a weapons detector, an action recogniser, and an autoencoder that scores how unusual someone's walk is — and fuses their outputs. The premise is that real incidents tend to show up in more than one channel, while false alarms are usually a single detector misfiring: a phone read as a pistol, a shoelace tied read as a struggle.",
        "The gait branch was the weak one at F1 0.397, and for a while I assumed the model was the problem. It wasn't. Its anomaly threshold had been inherited from a simulation, and on real CASIA-B sequences the reconstruction errors lived on a completely different scale — the calibrated value came out at 0.0642 against the simulated 0.4521, off by roughly seven times. Same architecture, same weights, same test split, and F1 moved to 0.792.",
        "Nothing about the model changed. A number was wrong, and it was wrong because it had been fitted to data that didn't exist. The lesson I'd keep: calibrate on the distribution you will actually see, and treat any threshold you inherited from a simulation as unmeasured until you've checked it against real inputs.",
        "The rest of the work is fusion discipline. A rule cascade produces an urgency level you can read and audit; a small learned head runs alongside it; and the two are combined so the learned head can only escalate a severity, never relax one — which keeps the cascade as a floor you can reason about. On UCF-Crime the full system reaches recall 1.000 at F1 0.956, staged false-positive analysis takes the weapon-detector baseline FPR from 0.20 to 0.028, and it holds 18–22 FPS on a single T4. The paper was accepted at ICDAM-2026; it's joint work with Rahul and Ketan Anand at DTU."
      ]
    }
  ],

  // 06 · CONTACT
  contact: {
    // Access key from web3forms.com (free, no account needed — they email you
    // a key). With a key the contact form POSTs and delivers on its own; with
    // it blank the form falls back to opening the visitor's mail app, which
    // silently does nothing for anyone who has no mail app set up.
    // Get one at https://web3forms.com — paste it here and you're done.
    formKey: "e8c1b277-83a7-4e30-ab01-7120561395ed",

    // Short status line rendered as a tag above the heading. Keep it current —
    // it's the first thing someone deciding whether to write to you will read.
    availability: "Full-time at Cognecto · Open to select freelance",
    heading: "Let's build something that ships",
    headingAccent: "ships",
    body: "Working full-time on computer-vision infrastructure at Cognecto, and taking on select freelance work alongside it. Backend, computer vision, cloud infrastructure — or anything that needs a model turned into a product.",

    // Drafts for the "Talk about work like this" and "Reply by email" buttons.
    // The visitor's mail app opens with this already written, so they are not
    // staring at an empty message — which is most of why people don't send one.
    // {project} and {note} are filled in with whatever page they came from.
    // Written in their voice, not yours. Keep the prompts few; every extra
    // blank line is another thing someone has to answer before they send.
    enquiry: {
      subject: "About your {project} work",
      body: [
        "Hi Himanshu,",
        "",
        "I just read your {project} case study, and I'd like to talk about something similar.",
        "",
        "What we're working on:",
        "",
        "",
        "Best way and time to reach me:",
        "",
        ""
      ].join("\n")
    },
    noteReply: {
      subject: "Re: {note}",
      body: [
        "Hi Himanshu,",
        "",
        "I just read \"{note}\" — ",
        "",
        ""
      ].join("\n")
    }
  }
};
