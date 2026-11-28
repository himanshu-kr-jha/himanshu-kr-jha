/* ─────────────────────────────────────────────────────────────────────────
   Builds one page per case study and per note, so a shared link shows that
   page's own title, summary and picture.

   Run:  node tools/build-pages.mjs            pages, sitemap, home tags
         node tools/build-pages.mjs --images   the same, plus the pictures

   Why this exists: link previews (WhatsApp, LinkedIn, X, Slack, Discord) read
   the raw HTML and never run JavaScript. case.html?p=… and blog.html?note=…
   fill their titles in with JavaScript, so every share looked the same and
   had no picture. Each built page is a copy of case.html or blog.html with
   its share tags written in, and it draws exactly as before.

   Writes, all committed like any other file:
     case-<slug>.html, note-<slug>.html   one per case study and note
     assets/og/*.png                      1200 × 630 pictures (--images)
     sitemap.xml                          every page, today's date
     index.html                           its og:image / twitter:image tags

   --images serves the repo on localhost and screenshots tools/og-card.html
   once per page with headless Chrome or Chromium. Set CHROME=/path/to/browser
   if neither is found. Pages and tags build without a browser.

   Edit case.html or blog.html (or the data), then re-run: built pages are
   overwritten, and built pages for removed entries are deleted.
   ───────────────────────────────────────────────────────────────────────── */

import { readFileSync, writeFileSync, mkdirSync, readdirSync, unlinkSync, existsSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { execFileSync } from "node:child_process";
import { dirname, resolve, extname, join } from "node:path";
import { fileURLToPath } from "node:url";
import vm from "node:vm";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DATA_FILE = resolve(ROOT, "assets/portfolio-data.js");
const OG_DIR = resolve(ROOT, "assets/og");
const BUILT_MARK = "<!-- built by tools/build-pages.mjs";
const SHARE_BLOCK = /  <!-- share:[^\n]*-->\n[\s\S]*?  <!-- \/share -->\n/;

function loadData() {
  const sandbox = { window: {} };
  vm.createContext(sandbox);
  vm.runInContext(readFileSync(DATA_FILE, "utf8"), sandbox, { filename: DATA_FILE });
  const data = sandbox.window.PORTFOLIO_DATA;
  if (!data || !data.profile) throw new Error("portfolio-data.js did not set window.PORTFOLIO_DATA");
  if (!data.profile.siteUrl) throw new Error("profile.siteUrl is missing from portfolio-data.js");
  return data;
}

function attr(text) {
  return String(text || "")
    .replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

/* Notes and case studies may use **bold** and `code`; a preview shows plain text. */
function plain(text) {
  return String(text || "").replace(/\*\*([^*]+)\*\*/g, "$1").replace(/`([^`]+)`/g, "$1").replace(/\s+/g, " ").trim();
}

/* Previews cut long descriptions anyway; cut at a word, not mid-word. */
function clip(text, max) {
  const t = plain(text);
  if (t.length <= max) return t;
  return t.slice(0, t.lastIndexOf(" ", max - 1)).replace(/[,;:.\s]+$/, "") + "…";
}

function shareBlock({ title, description, url, image, imageAlt, key, type, name }) {
  return [
    "  <!-- share: tools/build-pages.mjs rewrites this block on every built page -->",
    `  <title>${attr(title)}</title>`,
    `  <meta name="description" content="${attr(description)}">`,
    `  <meta name="author" content="${attr(name)}">`,
    `  <meta name="robots" content="index, follow, max-image-preview:large">`,
    key ? `  <meta name="page-key" content="${attr(key)}">` : null,
    `  <link rel="canonical" href="${attr(url)}">`,
    `  <meta property="og:type" content="${type}">`,
    `  <meta property="og:site_name" content="${attr(name)}">`,
    `  <meta property="og:title" content="${attr(title)}">`,
    `  <meta property="og:description" content="${attr(description)}">`,
    `  <meta property="og:url" content="${attr(url)}">`,
    `  <meta property="og:image" content="${attr(image)}">`,
    `  <meta property="og:image:width" content="1200">`,
    `  <meta property="og:image:height" content="630">`,
    `  <meta property="og:image:alt" content="${attr(imageAlt)}">`,
    `  <meta name="twitter:card" content="summary_large_image">`,
    `  <meta name="twitter:creator" content="@himanshukrjhaa">`,
    `  <meta name="twitter:title" content="${attr(title)}">`,
    `  <meta name="twitter:description" content="${attr(description)}">`,
    `  <meta name="twitter:image" content="${attr(image)}">`,
    "  <!-- /share -->",
    ""
  ].filter((l) => l !== null).join("\n");
}

function fromTemplate(template, block, source) {
  if (!SHARE_BLOCK.test(template)) throw new Error(`${source} has no <!-- share --> … <!-- /share --> block`);
  return template
    .replace(SHARE_BLOCK, block)
    .replace("<head>\n", `<head>\n  ${BUILT_MARK} from ${source}; edit that file or the data, then re-run. -->\n`);
}

/* Every page the site shares, with what its preview says. */
function pagesFrom(data) {
  const site = data.profile.siteUrl.replace(/\/$/, "");
  const name = data.profile.name;
  const pages = [];

  (data.heroProjects || []).filter((p) => p.slug && p.caseStudy).forEach((p) => {
    const file = `case-${p.slug}.html`;
    pages.push({
      file, template: "case.html", kind: "case", key: p.slug, image: `case-${p.slug}.png`,
      title: `${p.title} | ${name}`,
      description: clip(p.caseStudy.summary || (p.paras || [])[0], 200),
      imageAlt: `${p.title}: case study by ${name}`,
      url: `${site}/${file}`, type: "article", name
    });
  });

  (data.notes || []).forEach((n, i) => {
    if (!n.slug) {
      console.warn(`note ${i} ("${n.title}") has no slug, so it has no page of its own`);
      return;
    }
    const file = `note-${n.slug}.html`;
    pages.push({
      file, template: "blog.html", kind: "note", key: n.slug, image: `note-${n.slug}.png`,
      title: `${n.title} | ${name}`,
      description: clip(n.summary, 200),
      imageAlt: `${n.title}: a note by ${name}`,
      url: `${site}/${file}`, type: "article", name
    });
  });
  return { site, pages };
}

function writePages(site, pages) {
  const templates = {};
  const keep = new Set(pages.map((p) => p.file));
  pages.forEach((p) => {
    templates[p.template] = templates[p.template] || readFileSync(resolve(ROOT, p.template), "utf8");
    const block = shareBlock({ ...p, image: `${site}/assets/og/${p.image}` });
    writeFileSync(resolve(ROOT, p.file), fromTemplate(templates[p.template], block, p.template));
  });

  /* A built page for an entry that no longer exists is removed. Only files
     this script wrote (they carry its mark) are ever deleted. */
  readdirSync(ROOT).filter((f) => /^(case|note)-.+\.html$/.test(f) && !keep.has(f)).forEach((f) => {
    const path = resolve(ROOT, f);
    if (readFileSync(path, "utf8").includes(BUILT_MARK)) {
      unlinkSync(path);
      console.log(`removed ${f}`);
    }
  });

  /* The shared pages and the home page point at real pictures too. */
  ["case.html", "blog.html"].forEach((file) => {
    const path = resolve(ROOT, file);
    const html = readFileSync(path, "utf8");
    const block = html.match(SHARE_BLOCK)[0];
    const pick = (re) => (block.match(re) || [])[1] || "";
    const refreshed = shareBlock({
      title: pick(/<title>([^<]*)<\/title>/).replace(/&amp;/g, "&"),
      description: pick(/name="description" content="([^"]*)"/).replace(/&amp;/g, "&"),
      url: `${site}/${file}`, image: `${site}/assets/og/home.png`,
      imageAlt: "Himanshu Kumar Jha - AI Engineer portfolio", type: "article",
      name: pick(/name="author" content="([^"]*)"/) || "Himanshu Kumar Jha"
    });
    writeFileSync(path, html.replace(SHARE_BLOCK, refreshed));
  });

  const indexPath = resolve(ROOT, "index.html");
  let index = readFileSync(indexPath, "utf8");
  const home = `${site}/assets/og/home.png`;
  index = index
    .replace(/(<meta property="og:image"\s+content=")[^"]*(")/, `$1${home}$2`)
    .replace(/(<meta name="twitter:image"\s+content=")[^"]*(")/, `$1${home}$2`);
  if (!index.includes('property="og:image:width"')) {
    index = index.replace(/(\s*<meta property="og:image:alt")/,
      '\n  <meta property="og:image:width" content="1200">\n  <meta property="og:image:height" content="630">$1');
  }
  writeFileSync(indexPath, index);
}

function writeSitemap(site, pages) {
  const today = new Date().toISOString().slice(0, 10);
  const url = (loc, freq, prio) =>
    `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>${freq}</changefreq>\n    <priority>${prio}</priority>\n  </url>`;
  const body = [url(`${site}/`, "monthly", "1.0")]
    .concat(pages.map((p) => url(p.url, p.kind === "case" ? "yearly" : "monthly", p.kind === "case" ? "0.8" : "0.6")));
  writeFileSync(resolve(ROOT, "sitemap.xml"),
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body.join("\n")}\n</urlset>\n`);
}

/* ── pictures ───────────────────────────────────────────────────────────── */

const TYPES = { ".html": "text/html", ".js": "text/javascript", ".css": "text/css", ".woff2": "font/woff2",
  ".png": "image/png", ".svg": "image/svg+xml", ".json": "application/json" };

function serve() {
  const server = createServer((req, res) => {
    const path = resolve(ROOT, "." + decodeURIComponent(new URL(req.url, "http://x").pathname));
    if (!path.startsWith(ROOT) || !existsSync(path) || statSync(path).isDirectory()) {
      res.writeHead(404); res.end(); return;
    }
    res.writeHead(200, { "Content-Type": TYPES[extname(path)] || "application/octet-stream" });
    res.end(readFileSync(path));
  });
  return new Promise((ok) => server.listen(0, "127.0.0.1", () => ok(server)));
}

function findBrowser() {
  const candidates = [process.env.CHROME, "google-chrome", "google-chrome-stable", "chromium", "chromium-browser"].filter(Boolean);
  for (const c of candidates) {
    try { execFileSync(c, ["--version"], { stdio: "ignore" }); return c; } catch (e) { /* next */ }
  }
  throw new Error("No Chrome or Chromium found. Install one, or set CHROME=/path/to/browser.");
}

async function writeImages(pages) {
  const browser = findBrowser();
  mkdirSync(OG_DIR, { recursive: true });
  const server = await serve();
  const base = `http://127.0.0.1:${server.address().port}/tools/og-card.html`;
  const jobs = [{ image: "home.png", query: "kind=home" }]
    .concat(pages.map((p) => ({ image: p.image, query: `kind=${p.kind}&key=${encodeURIComponent(p.key)}` })));
  try {
    for (const job of jobs) {
      const out = join(OG_DIR, job.image);
      /* execFileSync would block the event loop the server needs, so spawn
         through a promise instead. */
      await new Promise((ok, fail) => {
        import("node:child_process").then(({ execFile }) => {
          execFile(browser, [
            "--headless=new", "--disable-gpu", "--hide-scrollbars", "--no-first-run",
            "--force-device-scale-factor=1", "--window-size=1200,630",
            "--virtual-time-budget=5000", `--screenshot=${out}`, `${base}?${job.query}`
          ], { timeout: 60000 }, (err) => (err ? fail(err) : ok()));
        });
      });
      console.log(`assets/og/${job.image}`);
    }
  } finally {
    server.close();
  }
}

const data = loadData();
const { site, pages } = pagesFrom(data);
writePages(site, pages);
writeSitemap(site, pages);
console.log(`${pages.length} pages: ${pages.map((p) => p.file).join(", ")}`);
if (process.argv.includes("--images")) await writeImages(pages);
