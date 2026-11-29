/* One note page. A built page (note-<slug>.html) names its note in
   <meta name="page-key">; the shared blog.html takes ?note=<index>. */
(function (window, document) {
  "use strict";

  var el = window.DOM.el;
  var pad = window.DOM.pad;
  var mount = window.DOM.mount;

  var DATA = window.PORTFOLIO_DATA || {};
  var PROFILE = DATA.profile || {};
  var NOTES = DATA.notes || [];

  function set(id, text) {
    var node = document.getElementById(id);
    if (node) node.textContent = text || "";
    return node;
  }

  function currentIndex() {
    var key = window.DOM.pageKey();
    for (var k = 0; key && k < NOTES.length; k++) {
      if (NOTES[k].slug === key) return k;
    }
    try {
      var q = parseInt(new URLSearchParams(window.location.search).get("note"), 10);
      if (!isNaN(q) && q >= 0 && q < NOTES.length) return q;
    } catch (e) { /* no URLSearchParams, or no query — fall through to 0 */ }
    return 0;
  }

  var i = currentIndex();
  var note = NOTES[i] || {};
  var body = note.body || [];
  var inline = window.DOM.inline;
  var words = body.map(window.DOM.blockText).join(" ").split(/\s+/).filter(Boolean).length;

  document.title = (note.title || "Writing") + " | " + (PROFILE.name || "");
  var description = document.querySelector('meta[name="description"]');
  if (description && note.summary) description.setAttribute("content", note.summary);

  /* Per-note SEO: canonical and Open Graph reflect the selected field note. */
  (function updateSeo() {
    var url = (PROFILE.siteUrl || "") + "/" + window.DOM.noteUrl(note, i);
    var title = (note.title || "Writing") + " | " + (PROFILE.name || "");
    function metaSet(selector, value) {
      var el = document.querySelector(selector);
      if (el && value) el.setAttribute("content", value);
    }
    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", url);
    metaSet('meta[property="og:url"]', url);
    metaSet('meta[property="og:title"]', title);
    metaSet('meta[property="og:description"]', note.summary);
  })();

  set("brand-name", PROFILE.name);
  set("note-code", "log " + pad(i + 1) + " · " + String(note.status || "Note").toLowerCase());
  set("note-tags", (note.tags || []).join(" · "));
  set("note-title", note.title || "Untitled note");
  var lede = set("note-lede", note.summary);
  if (lede && !note.summary) lede.remove();
  set("note-by", "By " + (PROFILE.name || ""));
  set("note-read", words ? "~" + Math.max(1, Math.round(words / 200)) + " min read" : "");

  /* A block is a paragraph string, or { h }, { list, ordered }, { table: { head, rows } }
     or { code }. Tables scroll sideways inside their own box on a phone. */
  function block(b) {
    if (typeof b === "string") return el("p", null, inline(b));
    if (b.h) return el("h2", null, inline(b.h));
    if (b.list) {
      return el(b.ordered ? "ol" : "ul", null, b.list.map(function (item) {
        return el("li", null, inline(item));
      }));
    }
    if (b.table) {
      return el("div", { class: "note-table", role: "region", tabindex: "0", "aria-label": "Table" }, [
        el("table", null, [
          b.table.head ? el("thead", null, el("tr", null, b.table.head.map(function (c) {
            return el("th", { scope: "col" }, inline(c));
          }))) : null,
          el("tbody", null, (b.table.rows || []).map(function (row) {
            return el("tr", null, row.map(function (c) { return el("td", null, inline(c)); }));
          }))
        ])
      ]);
    }
    if (b.code) return el("pre", { tabindex: "0" }, el("code", { text: b.code }));
    return null;
  }

  mount("note-paragraphs", body.map(block));

  /* Every other note, in order, starting after this one. */
  var others = [];
  for (var k = 1; k < NOTES.length; k++) others.push((i + k) % NOTES.length);
  var index = document.getElementById("note-index");
  if (index) {
    if (others.length) {
      mount(index, [el("span", { class: "k", text: "More notes" })].concat(others.map(function (n) {
        return el("a", { href: window.DOM.noteUrl(NOTES[n], n) }, [
          el("span", { class: "t", text: NOTES[n].title }),
          el("span", { class: "arrow", "aria-hidden": "true", text: "→" })
        ]);
      })));
    } else {
      index.remove();
    }
  }

  var reply = document.getElementById("note-reply");
  if (reply) {
    reply.setAttribute("href", window.DOM.mailtoDraft(
      PROFILE.email, (DATA.contact || {}).noteReply, { note: note.title || "your note" }
    ));
  }
  var replyNote = document.getElementById("note-reply-note");
  if (replyNote && PROFILE.email) {
    mount(replyNote, ["Or write to ", el("a", { href: "mailto:" + PROFILE.email, text: PROFILE.email }), " directly."]);
  }

  set("foot-credit", "© " + new Date().getFullYear() + " " + (PROFILE.name || ""));

  window.DOM.reveal([
    ".note-meta", ".note-title", ".note-lede", ".byline",
    ".note-body > *", ".reply", ".more-notes a"
  ]);
})(window, document);
