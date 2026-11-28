/* The portfolio page: the "Desk" design. Draws index.html from
   window.PORTFOLIO_DATA. Facts come from the top of the data file; the
   layout's own content (covers, tiles, toolbox, FAQ) from its `desk` block. */
(function (window, document) {
  "use strict";

  var el = window.DOM.el;
  var pad = window.DOM.pad;
  var mount = window.DOM.mount;
  var inline = window.DOM.inline;
  var duration = window.DOM.duration;
  var ART = window.PortfolioArt;

  var DATA = window.PORTFOLIO_DATA || {};
  var PROFILE = DATA.profile || {};
  var DESK = DATA.desk || {};

  var SUGGESTIONS = [
    "What is he building at Cognecto?",
    "How does TeamUp work?",
    "Is he available for freelance work?",
    "What has he written about lately?"
  ];

  var ASK_NOTE_OFFLINE = "";
  var ASK_NOTE_REMOTE = "Answers come from an assistant that reads only this page. It won't answer anything else.";
  var ASK_EMPTY = "Ask anything about my work, experience or projects: what I built at Cognecto, how TeamUp "
    + "holds 500 users, how the roller-pass check worked. I only answer from what's on this page.";

  /* Pastel names used by folders. Text on them is always dark, in both themes. */
  var PASTEL = { sage: 1, sun: 1, pink: 1, sky: 1, teal: 1, lilac: 1, peach: 1, stone: 1 };

  function set(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text || "";
    return node;
  }

  function isExternal(url) { return /^https?:/i.test(url || ""); }

  /* A link into the writing: by the start of a note's title, so reordering
     the notes never points a card at the wrong one. */
  function noteLink(prefix) {
    var notes = DATA.notes || [];
    for (var i = 0; i < notes.length; i++) {
      if (String(notes[i].title || "").indexOf(prefix) === 0) return (notes[i].href || "blog.html") + "?note=" + i;
    }
    return "#more";
  }

  function target(item) {
    return item.note ? noteLink(item.note) : (item.href || "#");
  }

  function linkAttrs(url, attrs) {
    attrs = attrs || {};
    attrs.href = url;
    if (isExternal(url)) { attrs.target = "_blank"; attrs.rel = "noopener"; }
    return attrs;
  }

  /* ── Experience, flattened: every post is its own card, newest first ─── */

  function postPlace(place, orgPlace) {
    if (!place) return orgPlace || "";
    if (/remote/i.test(place) || !orgPlace) return place;
    return place + " · " + String(orgPlace).split(",")[0].trim();
  }

  function flatPosts() {
    var out = [];
    (DATA.experience || []).forEach(function (e) {
      if (e.roles && e.roles.length) {
        e.roles.forEach(function (r) {
          out.push({ role: r.role, type: r.type || "", org: e.org, logo: e.logo, period: r.period,
            place: postPlace(r.place, e.place), bullets: r.bullets || [], tags: r.tags || [] });
        });
      } else {
        var intern = /intern$/i.test(e.role || "");
        out.push({ role: String(e.role || "").replace(/,?\s*intern$/i, ""), type: intern ? "Internship" : "",
          org: e.org, logo: e.logo, period: e.period, place: e.place, bullets: e.bullets || [], tags: e.tags || [] });
      }
    });
    return out;
  }

  /* ── the strip across the top, and the bar ────────────────────────────── */

  function renderAnnounce() {
    var a = DESK.announcement;
    var bar = document.getElementById("announce");
    if (!bar || !a) return;
    mount(bar, el("div", { class: "wrap" }, [
      el("span", { class: "live", text: "LIVE" }),
      el("a", linkAttrs(a.href, {}), [a.text, el("span", { class: "dim", text: a.label })])
    ]));
    bar.removeAttribute("hidden");
  }

  function renderTopbar() {
    var name = document.getElementById("brand-name");
    if (name) {
      mount(name, [
        el("span", { class: "full", text: PROFILE.name }),
        el("span", { class: "short", text: window.DOM.shortName(PROFILE.name) })
      ]);
    }
    ["top-resume", "hero-resume"].forEach(function (id) {
      var node = document.getElementById(id);
      if (node && PROFILE.resumeUrl) node.setAttribute("href", PROFILE.resumeUrl);
    });
  }

  /* ── hero ─────────────────────────────────────────────────────────────── */

  function renderHero() {
    var b = DESK.badge;
    var badge = document.getElementById("hero-badge");
    if (badge && b) {
      badge.setAttribute("href", b.href);
      mount(badge, [el("span", { class: "live", text: "LIVE" }), el("span", { text: b.text }), el("b", { text: b.label })]);
      badge.removeAttribute("hidden");
    }

    var title = window.DOM.accentTail(PROFILE.headline, PROFILE.headlineAccent);
    if (title.length === 2) title[1].className = "pix";
    mount("hero-title", title);
    mount("hero-lede", inline(DESK.lede || PROFILE.pitch));

    var papers = (DESK.papers || []).map(function (p, i) {
      var Tag = p.note || p.href ? "a" : "div";
      var attrs = { class: "paper p" + (i + 1), tabindex: "-1" };
      if (Tag === "a") attrs.href = target(p);
      return el(Tag, attrs, [
        p.tag ? el("span", { class: "paper-tag", text: p.tag }) : el("div", { class: "eyebrow", text: p.kicker }),
        el("h4", { text: p.title }),
        el("p", { text: p.body }),
        p.foot ? el("p", { class: "paper-foot", text: p.foot }) : null
      ]);
    });
    var m = DESK.meter;
    if (m) {
      papers.push(el("div", { class: "meter" }, [
        el("span", { class: "k", text: m.label }),
        el("span", { class: "bars" }, [0, 1, 2, 3, 4, 5, 6].map(function (n) { return el("i", { class: n > 4 ? "o" : null }); })),
        el("b", { text: m.value })
      ]));
    }
    mount("hero-papers", papers);
  }

  /* ── the strip of places and the stack ────────────────────────────────── */

  function renderStrip() {
    mount("marks", (DESK.marks || []).map(function (m) {
      var mark = m.style === "dot" ? el("i", { class: "dot", style: "background:" + m.color })
        : m.style === "ring" ? el("i", { class: "dot round", style: "background:" + m.color }) : null;
      return el("span", { class: "mark mark-" + (m.style || "plain"), style: m.style === "brand" ? "color:" + m.color : null },
        [mark, m.name]);
    }));
    var stack = DESK.stack || [];
    /* Written twice so the loop is seamless. */
    mount("stack-track", stack.concat(stack).map(function (t) { return el("span", { text: t }); }));
  }

  /* ── project folders ──────────────────────────────────────────────────── */

  function renderFolders() {
    mount("folders", (DESK.folders || []).map(function (f) {
      var url = target(f);
      var ext = isExternal(url);
      return el("a", linkAttrs(url, { class: "fcard" + (PASTEL[f.color] ? " c-" + f.color : "") }), [
        el("div", { class: "cover" }, [el("div", { class: "tab" }), ART ? ART.cover(f.cover) : null]),
        f.status ? el("span", { class: "soon", text: f.status }) : null,
        el("h3", { text: f.title }),
        el("ul", null, (f.bullets || []).map(function (b) { return el("li", { text: b }); })),
        f.meta ? el("span", { class: "meta" }, inline(f.meta)) : null,
        el("span", { class: "open" }, [f.linkLabel || "Open", el("span", { text: ext ? "↗" : "→" })])
      ]);
    }));
  }

  /* Every project not already on a folder, as quiet rows. */
  function renderArchive() {
    var shown = {};
    (DESK.folders || []).forEach(function (f) { if (f.project) shown[f.project] = true; });
    var rows = (DATA.projects || []).filter(function (p) { return !shown[p.title]; });
    if (!rows.length) {
      var section = document.getElementById("archive");
      if (section) section.remove();
      return;
    }
    mount("project-rows", rows.map(function (p) {
      var icon = ART && ART.icon(p.icon);
      return el(p.link ? "a" : "div", p.link ? linkAttrs(p.link, { class: "arow" }) : { class: "arow" }, [
        el("span", { class: "icon-tile" }, icon),
        el("span", { class: "arow-main" }, [
          el("span", { class: "arow-title", text: p.title }),
          el("span", { class: "arow-detail", text: p.detail })
        ]),
        el("span", { class: "arow-stack", text: p.stack }),
        el("span", { class: "arow-result", text: p.metric }),
        el("span", { class: "arow-go", text: p.link ? (p.linkLabel || "Open") + " ↗" : "" })
      ]);
    }));
  }

  /* ── about and the toolbox ────────────────────────────────────────────── */

  var NOTE_SPOTS = [[17, 22], [56, 17], [22, 47], [52, 57], [24, 71]];

  function renderAbout() {
    var about = DESK.about || {};
    mount("about-paras", (about.paras || []).map(function (p) { return el("p", null, inline(p)); }));
    set("about-sig", about.signature);

    var specs = (DATA.specs || []).filter(function (s) { return !/^education$/i.test(s.label); });
    mount("specs-list", specs.map(function (s) {
      return el("div", { class: "spec" }, [el("dt", { text: s.label }), el("dd", { text: s.value })]);
    }));

    var tools = about.toolbox || [];
    mount("toolbox", [
      el("div", { class: "box-back" }), el("div", { class: "box-sheet" }), el("div", { class: "box-front" }),
      tools.slice(0, NOTE_SPOTS.length).map(function (t, i) {
        return el("div", { class: "box-note", style: "left:" + NOTE_SPOTS[i][0] + "%;top:" + NOTE_SPOTS[i][1] + "%" }, [
          el("div", { class: "st", style: "background:" + t.color }, ART ? ART.noteIcon(t.icon) : null),
          el("b", { text: pad(i + 1) }),
          el("span", { text: t.title }),
          el("small", { text: t.sub })
        ]);
      }),
      el("div", { class: "box-label" }, ["Contents of", el("br"), "the toolbox"])
    ]);
  }

  /* ── numbered tiles ───────────────────────────────────────────────────── */

  function renderTiles() {
    mount("tiles", (DESK.tiles || []).map(function (t, i) {
      var tone = t.color === "paper" ? " is-paper" : t.color === "ink" ? " is-ink" : "";
      var attrs = linkAttrs(target(t), { class: "tile" + tone });
      if (!tone) attrs.style = "background:" + t.color;
      return el("a", attrs, [
        ART ? ART.tileIcon(t.icon) : null,
        el("div", { class: "no" }, [pad(i + 1), el("small", { text: t.kind })]),
        el("div", { class: "bt" }, [
          el("div", null, [el("h3", { text: t.title }), el("div", { class: "sub", text: t.sub })]),
          el("span", { class: "go", text: "→" })
        ])
      ]);
    }));
  }

  /* ── experience ───────────────────────────────────────────────────────── */

  function renderStats() {
    mount("stats", (DATA.stats || []).map(function (s) {
      return el("div", { class: "proof-item" }, [
        el("b", null, [s.value, s.small ? el("small", { text: s.small }) : null, s.accent || ""]),
        el("span", { text: s.label })
      ]);
    }));
  }

  function logoTile(src, org) {
    if (!src) return null;
    return el("span", { class: "logo-tile" }, el("img", { src: src, alt: org + " logo", width: 36, height: 36, loading: "lazy" }));
  }

  function renderExperience() {
    var cards = flatPosts().map(function (p) {
      var live = /present|now|current/i.test(p.period || "");
      var span = duration(p.period);
      return el("article", { class: "job" + (live ? " is-now" : "") }, [
        live ? el("span", { class: "flag", text: "CURRENT" }) : null,
        el("div", { class: "job-head" }, [
          logoTile(p.logo, p.org),
          el("div", null, [
            el("div", { class: "eyebrow", text: p.org + (p.type ? " · " + p.type : "") }),
            el("h3", { text: p.role })
          ])
        ]),
        el("div", { class: "job-when", text: p.period + (span ? " · " + span : "") + (p.place ? " · " + p.place : "") }),
        el("ul", null, p.bullets.map(function (b) { return el("li", { text: b }); })),
        p.tags.length ? el("div", { class: "job-tags" }, p.tags.map(function (t) { return el("span", { text: t }); })) : null
      ]);
    });
    var edu = DATA.education;
    if (edu) {
      cards.push(el("article", { class: "job is-edu" }, [
        el("div", { class: "job-head" }, [
          logoTile(edu.logo, edu.school),
          el("div", null, [el("div", { class: "eyebrow", text: edu.school }), el("h3", { text: edu.degree })])
        ]),
        el("div", { class: "job-when", text: edu.period + (edu.place ? " · " + edu.place : "") }),
        edu.summary ? el("p", { text: edu.summary }) : null
      ]));
    }
    mount("exp-list", cards);
  }

  /* ── FAQ ──────────────────────────────────────────────────────────────── */

  function renderFaq() {
    var faq = DESK.faq || [];
    if (!faq.length) {
      var section = document.getElementById("faq");
      if (section) section.remove();
      return;
    }
    mount("faq-list", faq.map(function (f, i) {
      return el("details", i === 0 ? { open: "" } : null, [el("summary", { text: f.q }), el("p", null, inline(f.a))]);
    }));
  }

  /* ── ask about me ─────────────────────────────────────────────────────── */

  function renderAsk() {
    var offline = window.PortfolioAsk.create(DATA);
    /* With no endpoint configured — the shipped default, a fork, or a file://
       open — this collapses to the offline engine and nothing else runs. */
    var assistant = (window.PortfolioAskRemote && window.ASK_ENDPOINT)
      ? window.PortfolioAskRemote.create({ endpoint: window.ASK_ENDPOINT, offline: offline })
      : {
        answer: function (q) { return Promise.resolve(offline.answer(q)); },
        source: function () { return "offline"; }
      };
    var log = document.getElementById("ask-log");
    var form = document.getElementById("ask-form");
    var input = document.getElementById("ask-input");
    var send = document.getElementById("ask-send");
    var note = document.getElementById("ask-note");
    var messages = [];
    var busy = false;

    if (!log || !form) return;
    note.textContent = ASK_NOTE_OFFLINE;

    function draw(thinking) {
      var children = [];
      if (!messages.length) children.push(el("div", { class: "ask-empty", text: ASK_EMPTY }));
      messages.forEach(function (m) {
        children.push(el("div", { class: "msg " + (m.role === "user" ? "is-user" : "is-bot") }, [
          el("span", { class: "msg-who", text: m.role === "user" ? "you" : "me" }),
          el("div", { class: "msg-body", text: m.text })
        ]));
      });
      if (thinking) children.push(el("div", { class: "ask-thinking", text: "running inference…" }));
      mount(log, children);
      log.scrollTop = log.scrollHeight;
    }

    function ask(question) {
      var q = String(question || "").trim();
      if (!q || busy) return;
      busy = true;
      send.disabled = true;
      messages.push({ role: "user", text: q });
      input.value = "";
      draw(true);

      /* 420ms is a floor, not a delay. An offline answer is already in hand and
         landing it instantly reads as canned; a remote one may take longer and
         keeps the thinking line up for as long as it needs. */
      var started = new Date().getTime();
      assistant.answer(q).then(function (text) {
        var wait = Math.max(0, 420 - (new Date().getTime() - started));
        window.setTimeout(function () {
          messages.push({ role: "assistant", text: text });
          busy = false;
          send.disabled = false;
          note.textContent = assistant.source() === "remote" ? ASK_NOTE_REMOTE : ASK_NOTE_OFFLINE;
          draw(false);
        }, wait);
      });
    }

    mount("ask-chips", SUGGESTIONS.map(function (label) {
      return el("button", {
        type: "button", class: "chip", text: label,
        onclick: function () { ask(label); }
      });
    }));

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      ask(input.value);
    });

    draw(false);
  }

  /* ── contact ──────────────────────────────────────────────────────────── */

  function renderContact() {
    var contact = DATA.contact || {};
    var heading = window.DOM.accentTail(contact.heading, contact.headingAccent);
    if (heading.length === 2) heading[1].className = "pix";
    mount("contact-heading", heading);
    set("contact-body", contact.body);

    var availability = document.getElementById("contact-availability");
    if (availability) {
      if (contact.availability) availability.textContent = contact.availability;
      else availability.remove();
    }

    set("contact-email", PROFILE.email);
    var copy = document.getElementById("copy-email");
    if (copy) {
      copy.addEventListener("click", function () {
        var done = function () {
          copy.textContent = "Copied ✓";
          window.setTimeout(function () { copy.textContent = "Copy email"; }, 1600);
        };
        var select = function () {
          var range = document.createRange();
          range.selectNodeContents(document.getElementById("contact-email"));
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
          copy.textContent = "Selected, press Ctrl+C";
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(PROFILE.email || "").then(done, select);
        } else {
          select();
        }
      });
    }

    var user = PROFILE.githubUser || String(PROFILE.github || "").split("/").filter(Boolean).pop();
    mount("contact-links", [
      PROFILE.github ? el("a", { href: PROFILE.github, target: "_blank", rel: "noopener", text: "github.com/" + user + " ↗" }) : null,
      PROFILE.linkedin ? el("a", { href: PROFILE.linkedin, target: "_blank", rel: "noopener", text: "LinkedIn ↗" }) : null,
      PROFILE.resumeUrl ? el("a", { href: PROFILE.resumeUrl, target: "_blank", rel: "noopener", text: "Resume ↗" }) : null
    ]);

    var form = document.getElementById("contact-form");
    var formNote = document.getElementById("form-note");
    var submit = document.getElementById("contact-submit");
    var fallback = document.getElementById("form-fallback");
    if (!form) return;

    var key = contact.formKey;

    /* Without a key there is no delivery service, so the form can only hand
       off to the visitor's mail app — say so plainly rather than implying the
       message reaches him directly. */
    function idleNote() {
      return key
        ? "Sent straight to " + (PROFILE.email || "") + "."
        : "Opens your mail app with the message ready to send.";
    }
    formNote.textContent = idleNote();

    function mailtoFor(f) {
      return "mailto:" + (PROFILE.email || "")
        + "?subject=" + encodeURIComponent("Portfolio enquiry from " + (f.get("name") || ""))
        + "&body=" + encodeURIComponent((f.get("message") || "") + "\n\n— " + (f.get("name") || "")
          + " (" + (f.get("email") || "") + ")");
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var f = new FormData(form);
      if (f.get("botcheck")) return; // honeypot tripped

      if (!key) {
        window.location.href = mailtoFor(f);
        formNote.textContent = "Opening your mail app. If nothing happened, write to "
          + (PROFILE.email || "") + " directly.";
        return;
      }

      submit.disabled = true;
      fallback.setAttribute("hidden", "");
      formNote.textContent = "Sending…";

      window.fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: key,
          subject: "Portfolio enquiry from " + (f.get("name") || ""),
          from_name: f.get("name") || "",
          name: f.get("name") || "",
          email: f.get("email") || "",
          message: f.get("message") || ""
        })
      }).then(function (res) {
        return res.json();
      }).then(function (data) {
        if (!data || data.success !== true) throw new Error("rejected");
        form.reset();
        formNote.textContent = "Thanks — that's with me. I'll reply to "
          + (f.get("email") || "you") + ".";
      }).catch(function () {
        /* Never strand a written message. The mail-app route becomes the
           offered alternative, with the address stated in full so it can be
           copied by hand if that fails too. */
        formNote.textContent = "That didn't send — the form service may be down. "
          + "Use the button below, or write to " + (PROFILE.email || "") + " directly.";
        fallback.setAttribute("href", mailtoFor(f));
        fallback.removeAttribute("hidden");
      }).then(function () {
        submit.disabled = false;
      });
    });
  }

  function renderFooter() {
    var notes = (DATA.notes || []).slice(0, 4);
    var work = (DESK.folders || []).filter(function (f) { return !isExternal(f.href) && f.href !== "#archive"; }).slice(0, 4);
    function col(label, links) {
      return el("div", null, [el("div", { class: "eyebrow", text: label }), links]);
    }
    mount("foot-cols", [
      el("div", { class: "foot-brand" }, [
        el("b", { text: PROFILE.name }),
        el("p", { text: PROFILE.summary })
      ]),
      col("Work", work.map(function (f) { return el("a", { href: target(f), text: f.title }); })),
      col("Writing", notes.map(function (n, i) { return el("a", { href: (n.href || "blog.html") + "?note=" + i, text: n.title }); })),
      col("Elsewhere", [
        PROFILE.github ? el("a", { href: PROFILE.github, target: "_blank", rel: "noopener", text: "GitHub" }) : null,
        PROFILE.linkedin ? el("a", { href: PROFILE.linkedin, target: "_blank", rel: "noopener", text: "LinkedIn" }) : null,
        PROFILE.resumeUrl ? el("a", { href: PROFILE.resumeUrl, target: "_blank", rel: "noopener", text: "Resume" }) : null,
        PROFILE.email ? el("a", { href: "mailto:" + PROFILE.email, text: "Email" }) : null
      ])
    ]);
    var place = (PROFILE.kicker || []).slice(-1)[0];
    set("foot-credit", "© " + new Date().getFullYear() + " " + (PROFILE.name || "") + (place ? " · " + place : ""));
  }

  /* ── the top bar marks where you are ──────────────────────────────────── */

  function trackSections() {
    var links = Array.prototype.slice.call(document.querySelectorAll("#topnav a"));
    var sections = links.map(function (a) { return document.querySelector(a.getAttribute("href")); });
    var ticking = false;
    var MARKER = 160;

    function update() {
      ticking = false;
      var index = -1;
      sections.forEach(function (section, i) {
        if (section && section.getBoundingClientRect().top <= MARKER) index = i;
      });
      /* The last section can never scroll its top to the marker. */
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        index = sections.length - 1;
      }
      links.forEach(function (a, i) {
        a.classList.toggle("is-current", i === index);
        if (i === index) a.setAttribute("aria-current", "true");
        else a.removeAttribute("aria-current");
      });
    }

    window.addEventListener("scroll", function () {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function revealSections() {
    window.DOM.reveal([
      ".hero-copy > *",
      ".marks",
      ".sec-head",
      ".fcard",
      ".arow",
      ".about-copy", ".toolbox",
      ".tile",
      ".proof", ".job",
      ".ask",
      ".faq > *",
      ".closing"
    ]);
  }

  renderAnnounce();
  renderTopbar();
  renderHero();
  renderStrip();
  renderFolders();
  renderArchive();
  renderAbout();
  renderTiles();
  renderStats();
  renderExperience();
  renderFaq();
  renderAsk();
  renderContact();
  renderFooter();
  trackSections();
  revealSections();
})(window, document);
