# Maintaining this portfolio

Almost everything you'll ever change lives in one file:
**`assets/portfolio-data.js`**. Edit it, run `node tools/build-pages.mjs --images`,
commit, push. Netlify serves the site at himanshukumarjha.netlify.app and
publishes a push to the branch it watches (on 28 Nov 2026 that was
`seo/profile-and-portfolio`; check the Netlify dashboard if a push does not
show up). Nothing to install beyond Node and Chrome.

```
index.html          the portfolio page
case.html           case studies      → case.html?p=<slug>
blog.html           writing           → blog.html?note=<n>
case-<slug>.html    one built page per case study   (tools/build-pages.mjs)
note-<slug>.html    one built page per note         (tools/build-pages.mjs)
index-legacy.html   your previous dark-theme portfolio, kept for reference

assets/
  portfolio-data.js   ← ALL CONTENT LIVES HERE
  site.css            the "Desk" design: light + dark tokens, layout, phone + tablet
  fonts/              self-hosted Hanken Grotesk, JetBrains Mono and VT323
  theme.js            light/dark toggle, remembered per visitor
  art.js              drawings: folder covers, case-study figures, icons
  logos/              square company marks shown beside each post
  dom.js              tiny element builder shared by every page
  portfolio.js        draws index.html
  case.js             draws case.html
  blog.js             draws blog.html
  ask.js              the offline assistant
  ask-remote.js       optional bridge to a real LLM
  ask-config.js       the switch — empty means offline

worker/             optional LLM backend, inert until you deploy it
tools/              build-pages.mjs (share pages, pictures, sitemap),
                    og-card.html (the share picture), build-dossier.mjs
```

## How the home page is put together

The home page is the **Desk**: a centred headline with paper cards around it,
pastel project folders, an archive list, an About block with a kraft
"toolbox", numbered tiles, experience, the assistant, an FAQ and contact.

Facts (profile, projects, experience, notes, stats) live at the top of the
data file as before. Everything that belongs only to this layout lives in the
`desk` block: the top strip and badge, the paper cards, the strip of places
and the stack, the folders, the About text and toolbox, the tiles and the FAQ.
Text in `desk` may use `**bold**` and `` `code` ``.

A card can point at a note with `note: "Start of the note's title"` instead of
an `href`, so reordering `notes` never sends a card to the wrong page.

## Add a project folder

Add a block to `desk.folders`. `cover` names a drawing in `COVERS` in
`assets/art.js` (`teamup`, `roller`, `defect`, `voter`, `facelock`,
`insomnia`, `excavator`, `archive`); a new project needs its own cover there.
`color` is one of `sage`, `sun`, `pink`, `sky`, `teal`, `lilac`, `peach`,
`stone`. Set `project` to the title of its entry in `projects` so the archive
does not list it twice.

```js
{ cover: "teamup", color: "sage", status: "Live at Cognecto", title: "TeamUp workspace",
  bullets: ["…", "…", "…"], meta: "**500** users · **70 ms** p50",
  href: "case.html?p=teamup" }
```

Eight folders fill two rows of four. Keep it to a multiple of four.

## Add a project to the archive

Copy any block inside `projects` in `assets/portfolio-data.js` and change the
text. Every project without a folder is listed in "Every other project".

```js
{
  title: "Thing I built",
  icon: "cube",
  stack: "Python · Postgres · Docker",
  detail: "One paragraph. What it does and why it was hard.",
  metric: "The number that matters",
  link: "https://github.com/…",
  linkLabel: "GitHub"
}
```

`icon` is one of `excavator`, `clock`, `cube`, `moon`, `pin`, `sheet`, `car`, `facelock`, `eye`, `globe`.
Leave it out and the row simply has no icon. To add a new one, add a 24 × 24
line drawing to `ICONS` in `assets/art.js`.

## Give a project a case study page

`heroProjects` holds the projects that have their own page. Give an entry
`kicker`, `paras`, `tags` and `metrics`; the metrics become the facts row at
the top of its case study, the first one in the accent colour. Point a folder
at it with `href: "case.html?p=<slug>"`.

`art` picks the drawing at the top of its case study: `team`, `segments`,
`passes` or `site`. A new project needs its own drawing in `FIGURES` in
`assets/art.js`; until then, leave `art` out.

## Add a case study

Give a `heroProjects` entry a `slug` and a `caseStudy` block. The "Read the
case study" button appears on its own, and the page is live at
`case.html?p=<slug>`. **A project without a `caseStudy` simply shows no
button** — you can add depth one project at a time.

```js
slug: "my-project",
caseStudy: {
  role: "What you personally did",
  summary: "One line, the tension the project resolved.",
  sections: [
    { label: "Context",     paras: ["…", "…"] },
    { label: "Constraints", bullets: ["…", "…"] },
    { label: "Approach",    paras: ["…"] },
    { label: "Outcome",     paras: ["…"] }
  ]
}
```

Sections render in the order you write them and are numbered automatically.
`paras` and `bullets` are both optional — use either or both.

Keep the shape **Context → Constraints → Approach → Outcome**. That structure
is doing real work: constraints are what make a decision look considered rather
than arbitrary, and it's the part most portfolios leave out.

## Add a writing note

Copy a block inside `notes`. `body` is an array of paragraphs — one string per
paragraph. The assistant reads `body`, so a note makes the assistant smarter
about how you think, not just what you built.

## Add a job — and a promotion

A job is a block in `experience`, newest first:

```js
{
  org: "Company",
  period: "2025.06 — 2025.07",
  place: "On-site · Bengaluru",
  role: "What you were called",
  bullets: ["…", "…"],
  tags: ["Python", "Docker"]
}
```

**Several posts at one company** — a promotion, or an internship you converted
from — go in a `roles` array on a single block rather than as two blocks. The
company is named once and the posts hang off a shared spine, so the section
reads as one continuous stint with a step in it. Put `bullets` and `tags` on
each post, and keep the posts newest first; the first one gets the accent
marker as the current post.

```js
{
  org: "Company",
  period: "2026.01 — present",   // the whole stint
  duration: "9 mos",             // optional
  place: "Bengaluru, India",
  roles: [
    {
      role: "AI Engineer", type: "Full-time",
      period: "2026.08 — present", duration: "2 mos", place: "On-site",
      bullets: ["…"], tags: ["FastAPI"]
    },
    {
      role: "AI Engineer", type: "Internship",
      period: "2026.01 — 2026.07", duration: "7 mos", place: "Remote",
      bullets: ["…"], tags: ["React Native"]
    }
  ]
}
```

Give each block a `logo` (a square PNG in `assets/logos/`, drawn for a white
background) and it appears beside every post at that company. `education`
takes one too.

Only group posts that were actually back to back. Two separate stints at the
same company, years apart, are two blocks — grouping them would claim a
continuity that didn't happen.

## The hero, tiles and experience

- `profile.headlineAccent` is the closing word of the headline, set in the
  pixel face. `contact.headingAccent` does the same for the contact heading.
  Both must match the end of their heading exactly, or are ignored.
- `desk.papers` are the cards around the headline: the first two sit in
  front, the last two are faded. `desk.meter` is the dark pill. They show on
  wide screens only.
- `desk.tiles` are the numbered tiles. `icon` is one of `doc`, `cone`, `bars`,
  `map`, `nodes`, `case`, `chat`, `ask` (`TILE_ICONS` in `assets/art.js`);
  `color` is any colour, or `paper` / `ink` for the plain and inverted tiles.
- `desk.about.toolbox` holds up to five notes; `icon` is one of `lines`,
  `frame`, `track`, `stack`, `page`.
- `stats` is the four-figure row at the top of Experience.
- Every post in `experience` is its own card, newest first, and the one with
  "present" in its period is marked CURRENT. `education` is the last card.

## Share previews: run the page builder after every content change

Link previews (WhatsApp, LinkedIn, X, Slack, Discord) read the raw HTML and
never run JavaScript, so each case study and note has its own built page with
its title, summary and a 1200 × 630 picture written in:

```
node tools/build-pages.mjs --images
```

It writes `case-<slug>.html` and `note-<slug>.html` from `case.html` and
`blog.html`, draws the pictures into `assets/og/` from `tools/og-card.html`
with headless Chrome, points the home page at `assets/og/home.png`, and
rewrites `sitemap.xml`. Commit what it writes. Without `--images` it skips the
pictures and needs no browser.

- Every note needs a `slug`; it becomes its address, so don't change it once
  the page has been shared.
- Change the shared layout in `case.html` or `blog.html`, never in a built
  page: the builder overwrites them, and deletes built pages whose entry is gone.
- To see a picture before building, serve the repo and open
  `tools/og-card.html?kind=case&key=teamup` (or `kind=note`, `kind=home`).
- Old `case.html?p=…` and `blog.html?note=…` links keep working.
- Platforms cache previews. To refresh one after a change, paste the URL into
  LinkedIn's Post Inspector or Facebook's Sharing Debugger.

## Update the résumé

Replace `Himanshu-Kumar-Jha-Resume.pdf` at the repo root, keeping the filename.
Both buttons point at it via `profile.resumeUrl`.

## Turn on contact-form delivery

**Do this before you share the site.** With `contact.formKey` blank, the form
can only hand the message to the visitor's mail app — and for anyone who reads
mail in a browser tab with no mail app configured, that silently does nothing.
They see "opening your mail app", you never get the enquiry.

1. Go to [web3forms.com](https://web3forms.com), enter your email, and they
   send you an access key. Free, no account.
2. Paste it into `contact.formKey` in `assets/portfolio-data.js`.

That's it. The form then POSTs directly and mail lands in your inbox regardless
of the visitor's setup. If the service is ever down, the form says so and
offers the mail-app route as a fallback rather than losing what they wrote.

The key is not a secret — it only permits sending mail to *you*, and it has to
ship in the page to work.

## Keep availability current

`contact.availability` renders as the tag beside the contact heading. It is the
first thing someone deciding whether to write to you reads — a stale one costs
more than no tag at all.

## The assistant

It answers **offline, in the browser**, from `portfolio-data.js` alone. No key,
no backend, no cost, and it works on any static host. New content is indexed
automatically the moment you add it.

It refuses anything it can't answer from the page, with a fixed sentence, by
design. If it refuses something it should have answered, the usual cause is
vocabulary: the question used a word the data doesn't contain. Either add the
word to the relevant entry, or add a synonym to `EXPANSIONS` near the top of
`assets/ask.js`.

To swap in a real LLM later, see [`worker/README.md`](worker/README.md). One
config line switches it over, and the offline engine stays as the fallback.

## Analytics

Off by default. `index.html` has a commented-out Cloudflare Web Analytics tag
near the bottom — no cookies, no consent banner. Paste a token to switch it on,
or delete the block to be rid of it.

## Checking your work locally

Double-clicking `index.html` works — every page, including the `?p=` and
`?note=` ones, runs fine straight off the filesystem, because nothing here
fetches anything.

If you'd rather serve it the way GitHub Pages will:

```
python3 -m http.server 8777
```
Then open <http://localhost:8777/>.

## Design source

The visual language is the **Desk** design: a calm grey desk, paper cards,
pastel folders, tactile buttons with a pressed bottom edge, small monospace
labels and one pixel-font word. `assets/site.css` carries its tokens at the
top. Retune the `:root` block and its dark twin (written twice: once for the
system setting, once for the toggle) to reskin the whole site, and don't
hard-code a colour or font that a token already covers.

The pastel folders and tiles keep dark text in both themes and are dimmed a
little in dark mode by `--pastel-filter`.

Light or dark follows the visitor's system until they press the toggle; the
choice is then remembered in their browser.
