/* Drawings. Every picture on the site is drawn here as SVG in the site's own
   tokens, so it follows the light/dark theme and weighs next to nothing.

   PortfolioArt.figure(name)  a project illustration — `art` in portfolio-data.js
   PortfolioArt.icon(name)    a 24px line icon — `icon` in portfolio-data.js

   Each returns an SVG element, or null for a name it doesn't know, so a
   project with no drawing simply shows none. The markup below is static —
   nothing from the data file is ever parsed as SVG. */
(function (window, document) {
  "use strict";

  var NS = "http://www.w3.org/2000/svg";
  var uid = 0;

  function parse(markup, attrs) {
    var holder = document.createElementNS(NS, "svg");
    holder.innerHTML = markup;
    var node = holder.firstElementChild;
    Object.keys(attrs || {}).forEach(function (k) { node.setAttribute(k, attrs[k]); });
    return node;
  }

  function seeded(seed) {
    return function () {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
  }

  function f(n) { return Math.round(n * 10) / 10; }

  /* ── Voter segmentation: households on a grid, cut into segments ──────── */

  function segments() {
    var COLS = 12, ROWS = 8, S = 32, X0 = 48, Y0 = 64;
    var seeds = [[1.5, 1.5], [6.5, 0.8], [10.5, 2.5], [9.5, 6.5], [3.5, 6], [5.5, 3.8]];
    var tint = ["t1", "t2", "t3", "v1", "t2", "v2"];
    var owner = [];
    for (var r = 0; r < ROWS; r++) {
      owner.push([]);
      for (var c = 0; c < COLS; c++) {
        var best = 0, bestD = Infinity;
        seeds.forEach(function (s, k) {
          var d = Math.pow(c + 0.5 - s[0], 2) + Math.pow(r + 0.5 - s[1], 2) * 1.2;
          if (d < bestD) { bestD = d; best = k; }
        });
        owner[r].push(best);
      }
    }

    var cells = "", edges = "", homes = "", centres = [];
    var rand = seeded(4242);
    for (r = 0; r < ROWS; r++) {
      for (c = 0; c < COLS; c++) {
        var x = X0 + c * S, y = Y0 + r * S, k = owner[r][c];
        cells += '<rect class="' + tint[k] + '" x="' + x + '" y="' + y + '" width="' + S + '" height="' + S + '"/>';
        if (c < COLS - 1 && owner[r][c + 1] !== k) edges += "M" + (x + S) + " " + y + "v" + S;
        if (r < ROWS - 1 && owner[r + 1][c] !== k) edges += "M" + x + " " + (y + S) + "h" + S;
        /* A household is a cluster of voters that always moves together. */
        var n = Math.floor(rand() * 3);
        for (var h = 0; h < n; h++) {
          var hx = x + 8 + rand() * 16, hy = y + 8 + rand() * 16;
          var members = 2 + Math.floor(rand() * 3);
          centres.push([hx, hy]);
          for (var m = 0; m < members; m++) {
            var a = m / members * Math.PI * 2 + rand();
            homes += '<circle cx="' + f(hx + Math.cos(a) * 3.2) + '" cy="' + f(hy + Math.sin(a) * 3.2) + '" r="1.7"/>';
          }
        }
      }
    }
    /* Ring the household nearest the middle of the map. */
    var mid = [X0 + 7.5 * S, Y0 + 3.5 * S];
    var pick = centres.reduce(function (best, c) {
      var d = Math.pow(c[0] - mid[0], 2) + Math.pow(c[1] - mid[1], 2);
      return d < best.d ? { c: c, d: d } : best;
    }, { c: mid, d: Infinity }).c;
    var fx = f(pick[0]), fy = f(pick[1]);

    return parse(
      '<svg viewBox="0 0 480 360" role="img" aria-label="Households on a grid, partitioned into six contiguous segments with no household split">' +
      '<text class="a-cap" x="48" y="40">segments 06 · split households 00</text>' +
      '<g class="a-cells">' + cells + '</g>' +
      '<g class="a-grid">' + Array.apply(null, Array(COLS + 1)).map(function (_, i) {
        return '<path d="M' + (X0 + i * S) + ' ' + Y0 + 'v' + ROWS * S + '"/>';
      }).join("") + Array.apply(null, Array(ROWS + 1)).map(function (_, i) {
        return '<path d="M' + X0 + ' ' + (Y0 + i * S) + 'h' + COLS * S + '"/>';
      }).join("") + '</g>' +
      '<g class="a-dots">' + homes + '</g>' +
      '<path class="a-edge" d="' + edges + '"/>' +
      '<rect class="a-frame" x="' + X0 + '" y="' + Y0 + '" width="' + COLS * S + '" height="' + ROWS * S + '"/>' +
      '<circle class="a-ring" cx="' + fx + '" cy="' + fy + '" r="10"/>' +
      '<path class="a-lead" d="M' + fx + ' ' + (fy - 11) + 'V' + 52 + 'H' + 432 + '"/>' +
      '<text class="a-note" x="432" y="46" text-anchor="end">1 family = 1 unit</text>' +
      '</svg>');
  }

  /* ── Compaction passes: three lanes, chainage sections, a GPS trace ───── */

  function passes() {
    var X0 = 64, X1 = 448, Y0 = 84, LANE = 64, SECTIONS = 6;
    var W = (X1 - X0) / SECTIONS;
    var counts = [[4, 6, 7, 8, 6, 5], [8, 8, 9, 8, 7, 6], [3, 5, 6, 7, 7, 4]];
    var lanes = ["L", "C", "R"];
    var heat = "", nums = "", labels = "", ticks = "";

    counts.forEach(function (row, l) {
      var y = Y0 + l * LANE;
      labels += '<text class="a-cap" x="36" y="' + (y + LANE / 2 + 4) + '">' + lanes[l] + '</text>';
      row.forEach(function (n, s) {
        var x = X0 + s * W;
        heat += '<rect x="' + f(x) + '" y="' + y + '" width="' + f(W) + '" height="' + LANE + '" style="fill-opacity:' + f(n / 9 * 0.34) + '"/>';
        nums += '<text x="' + f(x + W - 8) + '" y="' + (y + 16) + '" text-anchor="end">' + n + '</text>';
      });
    });
    for (var s = 0; s <= SECTIONS; s++) {
      var x = X0 + s * W;
      ticks += '<path d="M' + f(x) + ' ' + (Y0 - 6) + 'V' + (Y0 + 3 * LANE + 6) + '"/>';
      labels += '<text class="a-cap" x="' + f(x) + '" y="' + (Y0 + 3 * LANE + 24) + '" text-anchor="middle">0+' + String(s * 100).padStart(3, "0") + '</text>';
    }

    /* Out along the centre lane, back again, out once more: three passes. */
    var yc = Y0 + LANE + LANE / 2;
    var legs = [[X0 + 10, X1 - 14, yc - 4], [X1 - 14, X0 + 70, yc + 8], [X0 + 70, X1 - 60, yc + 20]];
    var trace = "", fixes = "", sensors = "";
    legs.forEach(function (leg, i) {
      trace += (i ? "L" : "M") + leg[0] + " " + leg[2] + "L" + leg[1] + " " + leg[2];
      var dir = leg[1] > leg[0] ? 1 : -1;
      for (var p = leg[0]; dir > 0 ? p <= leg[1] : p >= leg[1]; p += dir * 13) {
        fixes += '<circle cx="' + p + '" cy="' + leg[2] + '" r="1.9"/>';
      }
      for (var q = leg[0] + dir * 40; dir > 0 ? q <= leg[1] : q >= leg[1]; q += dir * 118) {
        sensors += '<path d="M' + q + ' ' + (leg[2] - 5) + 'l5 5-5 5-5-5z"/>';
      }
    });
    var end = legs[2];

    return parse(
      '<svg viewBox="0 0 480 360" role="img" aria-label="A road in three lanes cut into chainage sections, shaded by how many compaction passes each received, with a GPS trace of a roller making three passes">' +
      '<text class="a-cap" x="36" y="44">passes / section / lane</text>' +
      '<g class="a-legend"><circle cx="300" cy="40" r="2.4" class="a-fix"/><text class="a-cap" x="308" y="44">1 Hz GPS</text>' +
      '<path class="a-sensor" d="M388 35l5 5-5 5-5-5z"/><text class="a-cap" x="398" y="44">~2 min</text></g>' +
      '<g class="a-heat">' + heat + '</g>' +
      '<g class="a-grid">' + ticks +
      '<path d="M' + X0 + ' ' + (Y0 + LANE) + 'H' + X1 + 'M' + X0 + ' ' + (Y0 + 2 * LANE) + 'H' + X1 + '" class="a-lane"/></g>' +
      '<rect class="a-frame" x="' + X0 + '" y="' + Y0 + '" width="' + (X1 - X0) + '" height="' + 3 * LANE + '"/>' +
      '<g class="a-num">' + nums + '</g>' +
      '<path class="a-trace" d="' + trace + '"/>' +
      '<g class="a-fix">' + fixes + '</g>' +
      '<g class="a-sensor">' + sensors + '</g>' +
      '<g transform="translate(' + (end[1] + 4) + ' ' + (end[2] - 11) + ')" class="a-roller">' +
      '<rect x="0" y="0" width="30" height="22" rx="4"/><rect class="a-drum" x="26" y="-3" width="9" height="28" rx="3"/></g>' +
      labels +
      '</svg>');
  }

  /* ── Strength MMA: the site in a browser window, and what search did ──── */

  function site() {
    var id = "stripes-" + (++uid);
    return parse(
      '<svg viewBox="0 0 480 360" role="img" aria-label="The Strength MMA website in a browser window, with 34% of traffic from organic search">' +
      '<defs><pattern id="' + id + '" width="10" height="10" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">' +
      '<rect width="4" height="10" class="a-stripe"/></pattern></defs>' +
      '<rect class="a-window" x="32" y="36" width="392" height="280" rx="8"/>' +
      '<path class="a-rule" d="M32 64H424"/>' +
      '<circle class="a-dot" cx="50" cy="50" r="4"/><circle class="a-dot" cx="63" cy="50" r="4"/><circle class="a-dot" cx="76" cy="50" r="4"/>' +
      '<rect class="a-url" x="150" y="42" width="160" height="16" rx="8"/>' +
      '<text class="a-cap" x="230" y="54" text-anchor="middle">strengthmma.com</text>' +
      '<rect class="a-hero" x="48" y="80" width="360" height="124" rx="4"/>' +
      '<rect x="48" y="80" width="360" height="124" rx="4" fill="url(#' + id + ')"/>' +
      '<text class="a-display" x="68" y="140">STRENGTH</text>' +
      '<text class="a-display a-display-acc" x="68" y="178">MMA</text>' +
      '<rect class="a-cta" x="300" y="164" width="92" height="24" rx="3"/>' +
      '<text class="a-cta-t" x="346" y="180" text-anchor="middle">Book a trial</text>' +
      '<g class="a-cards">' +
      '<rect x="48" y="220" width="112" height="80" rx="4"/><rect x="172" y="220" width="112" height="80" rx="4"/><rect x="296" y="220" width="112" height="80" rx="4"/></g>' +
      '<g class="a-bars">' +
      '<rect x="60" y="264" width="72" height="6" rx="3"/><rect x="60" y="278" width="52" height="6" rx="3"/>' +
      '<rect x="184" y="264" width="80" height="6" rx="3"/><rect x="184" y="278" width="48" height="6" rx="3"/>' +
      '<rect x="308" y="264" width="64" height="6" rx="3"/><rect x="308" y="278" width="76" height="6" rx="3"/></g>' +
      '<g class="a-bars a-bars-acc"><rect x="60" y="234" width="26" height="18" rx="3"/><rect x="184" y="234" width="26" height="18" rx="3"/><rect x="308" y="234" width="26" height="18" rx="3"/></g>' +
      '<g transform="translate(404 262)">' +
      '<circle class="a-donut-bg" r="50"/><circle class="a-donut-track" r="36"/>' +
      '<circle class="a-donut" r="36" pathLength="100" stroke-dasharray="34 66" transform="rotate(-90)"/>' +
      '<text class="a-donut-v" y="6" text-anchor="middle">34%</text>' +
      '<text class="a-cap" y="22" text-anchor="middle">organic</text></g>' +
      '</svg>');
  }

  /* ── TeamUp: the workspace, a call in progress, and the load test ─────── */

  function team() {
    var rand = seeded(777);
    var tiles = "", heads = "";
    for (var r = 0; r < 2; r++) {
      for (var c = 0; c < 3; c++) {
        var x = 196 + c * 72, y = 92 + r * 58;
        tiles += '<rect x="' + x + '" y="' + y + '" width="64" height="50" rx="4"/>';
        heads += '<circle cx="' + (x + 32) + '" cy="' + (y + 20) + '" r="8"/>' +
          '<path d="M' + (x + 18) + ' ' + (y + 44) + 'a14 12 0 0 1 28 0"/>';
      }
    }
    /* Median latency against simulated users, after the fixes. */
    var pts = [], X0 = 196, X1 = 404, YB = 302, YT = 236;
    for (var i = 0; i <= 10; i++) {
      var u = i / 10, lat = 0.18 + 0.1 * u + (u > 0.55 ? Math.pow((u - 0.55) / 0.45, 3) * 0.7 : 0) + rand() * 0.03;
      pts.push(f(X0 + u * (X1 - X0)) + " " + f(YB - Math.min(lat, 0.8) * (YB - YT)));
    }
    var mark = X0 + 0.5 * (X1 - X0);
    return parse(
      '<svg viewBox="0 0 480 360" role="img" aria-label="The TeamUp workspace with channels, a six-person call and a load-test curve holding 500 users at 70 milliseconds">' +
      '<rect class="a-window" x="32" y="36" width="416" height="288" rx="8"/>' +
      '<path class="a-rule" d="M32 64H448M172 64V324"/>' +
      '<circle class="a-dot" cx="50" cy="50" r="4"/><circle class="a-dot" cx="63" cy="50" r="4"/><circle class="a-dot" cx="76" cy="50" r="4"/>' +
      '<rect class="a-url" x="170" y="42" width="140" height="16" rx="8"/>' +
      '<text class="a-cap" x="240" y="54" text-anchor="middle">teamup</text>' +
      '<text class="a-cap" x="48" y="88"># standup</text><text class="a-cap" x="48" y="110"># engineering</text>' +
      '<text class="a-cap" x="48" y="132"># field-work</text><text class="a-cap" x="48" y="154">tasks · scrum</text>' +
      '<text class="a-cap" x="48" y="176">attendance</text>' +
      '<rect class="a-cta" x="38" y="77" width="3" height="15" rx="1.5"/>' +
      '<g class="a-bars"><rect x="48" y="214" width="96" height="6" rx="3"/><rect x="48" y="228" width="72" height="6" rx="3"/>' +
      '<rect x="48" y="252" width="88" height="6" rx="3"/><rect x="48" y="266" width="60" height="6" rx="3"/></g>' +
      '<text class="a-cap" x="196" y="84">stand-up · 6 in call</text>' +
      '<g class="a-cards">' + tiles + '</g>' +
      '<g class="a-team">' + heads + '</g>' +
      '<rect class="a-frame a-speaking" x="268" y="150" width="64" height="50" rx="4"/>' +
      '<g class="a-grid"><path d="M' + X0 + ' ' + YB + 'H' + X1 + 'M' + X0 + ' ' + YT + 'V' + YB + '"/></g>' +
      '<path class="a-trace a-trace-acc" d="M' + pts.join("L") + '"/>' +
      '<path class="a-lead" d="M' + mark + ' ' + (YB + 2) + 'V' + (YT - 4) + '"/>' +
      '<text class="a-cap" x="' + X0 + '" y="' + (YB + 16) + '">users →</text>' +
      '<text class="a-note" x="' + (mark + 6) + '" y="' + (YT - 6) + '">500 users · 70 ms</text>' +
      '</svg>');
  }

  var FIGURES = { team: team, segments: segments, passes: passes, site: site };

  /* ── Icons: 24 × 24, 1.6 stroke, round caps ───────────────────────────── */

  var ICONS = {
    excavator: '<rect x="1.8" y="16.3" width="13.6" height="4.6" rx="2.3"/><circle cx="4.6" cy="18.6" r=".7"/><circle cx="12.6" cy="18.6" r=".7"/><path d="M3.2 16.3V9.8h4.9l2.6 3.4v3.1"/><path d="M5.4 9.8V7.4"/><path d="M9.6 11.8L15.2 3.8l6.4 5.4"/><path d="M21.6 9.2v4.6l-3.8 1.4"/>',
    clock: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/><path d="M3.5 5l2-2M20.5 5l-2-2"/>',
    cube: '<path d="M12 2.8l8 4.6v9.2l-8 4.6-8-4.6V7.4z"/><path d="M4 7.4l8 4.6 8-4.6M12 12v9.2"/>',
    moon: '<path d="M19.5 14.2A7.5 7.5 0 0 1 9.8 4.5a7.5 7.5 0 1 0 9.7 9.7z"/><path d="M16 3.5v3M14.5 5h3"/>',
    pin: '<path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 0 1 13 0c0 5.3-6.5 11-6.5 11z"/><circle cx="12" cy="10" r="2.4"/>',
    sheet: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M4 8.5h16M9 8.5V21"/><path d="M12 14.8l1.8 1.8 3.4-4"/>',
    facelock: '<path d="M3.5 8V5.5a2 2 0 0 1 2-2H8M16 3.5h2.5a2 2 0 0 1 2 2V8M20.5 16v2.5a2 2 0 0 1-2 2H16M8 20.5H5.5a2 2 0 0 1-2-2V16"/><circle cx="12" cy="10" r="3"/><path d="M7.5 17.5a4.5 4.5 0 0 1 9 0"/>',
    eye: '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6z"/><circle cx="12" cy="12" r="2.6"/><path d="M12 2.5v1.8M5.2 4.6l1.1 1.4M18.8 4.6l-1.1 1.4"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 3.8 5.2 3.8 8.5s-1.2 6.1-3.8 8.5c-2.6-2.4-3.8-5.2-3.8-8.5s1.2-6.1 3.8-8.5z"/>',
    car: '<path d="M3.5 16.5v-3.2l2-4.8A1.8 1.8 0 0 1 7.2 7.3h9.6a1.8 1.8 0 0 1 1.7 1.2l2 4.8v3.2"/><path d="M3.5 13.3h17"/><circle cx="7.5" cy="16.8" r="1.8"/><circle cx="16.5" cy="16.8" r="1.8"/><path d="M9.3 16.8h5.4"/>'
  };

  /* ── Folder covers: the face of each project card on the desk ─────────── */

  var COVERS = {
    teamup: ['#5f6f52',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#c9d6b8" stroke-width=".8" opacity=".8"><rect x="12" y="44" width="22" height="18" rx="2"/><rect x="39" y="44" width="22" height="18" rx="2"/><rect x="66" y="44" width="22" height="18" rx="2"/><rect x="12" y="66" width="22" height="18" rx="2"/><rect x="39" y="66" width="22" height="18" rx="2" stroke="#f3df9a" stroke-width="1.6"/><rect x="66" y="66" width="22" height="18" rx="2"/></g><g fill="#c9d6b8" opacity=".8"><circle cx="23" cy="51" r="3"/><circle cx="50" cy="51" r="3"/><circle cx="77" cy="51" r="3"/><circle cx="23" cy="73" r="3"/><circle cx="50" cy="73" r="3" fill="#f3df9a"/><circle cx="77" cy="73" r="3"/></g></svg>',
      '<div class="ttl" style="color:#f4f7ee;font:700 28px/0.95 var(--sans);letter-spacing:-.04em">Team<span class="pix" style="font-size:1.15em;color:#f3df9a">Up</span></div><div class="mk" style="color:#e7eedd">hkjha</div>'],
    roller: ['#f6d75c',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g stroke="#2b2b2b" stroke-width=".5" opacity=".35"><path d="M0 60H100M0 75H100M0 90H100"/><path d="M16 55V95M33 55V95M50 55V95M67 55V95M84 55V95"/></g><path d="M4 70 C30 66 50 62 96 64" stroke="#c2410c" stroke-width="1.6" fill="none"/><path d="M96 70 C60 72 40 74 8 76" stroke="#c2410c" stroke-width="1.6" fill="none" stroke-dasharray="3 2"/><path d="M8 82 C40 80 70 82 92 80" stroke="#c2410c" stroke-width="1.6" fill="none"/></svg>',
      '<div class="ttl" style="color:#2b2b2b;font:400 26px/0.95 Georgia,serif">Roller<br><i>passes</i></div><div class="mk" style="color:#2b2b2b">0+000 → 0+600</div>'],
    defect: ['#d9685a',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 30 L5 100 H95 Z" fill="#b84d40" opacity=".6"/><g fill="none" stroke="#ffe9e3" stroke-width="1"><rect x="44" y="40" width="8" height="5"/><rect x="40" y="52" width="16" height="9"/><rect x="33" y="68" width="30" height="16"/></g><text x="66" y="80" font-family="JetBrains Mono, monospace" font-size="5" fill="#ffe9e3">2.27 m²</text></svg>',
      '<div class="ttl" style="color:#fff3ef;font:800 24px/0.95 var(--sans);letter-spacing:-.03em">Defect<br><span class="pix" style="font-size:1.2em">area</span></div><div class="mk" style="color:#ffe9e3">far = near</div>'],
    voter: ['#3c66b0',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#cfe0ff" stroke-width=".7" opacity=".9"><path d="M0 40H100M0 60H100M0 80H100M25 20V100M50 20V100M75 20V100"/></g><path d="M25 40H50V60H75V100" fill="none" stroke="#fff" stroke-width="1.6"/><g fill="#cfe0ff"><circle cx="35" cy="50" r="2"/><circle cx="38" cy="53" r="2"/><circle cx="62" cy="70" r="2"/><circle cx="65" cy="73" r="2"/><circle cx="60" cy="74" r="2"/><circle cx="15" cy="88" r="2"/><circle cx="85" cy="48" r="2"/></g></svg>',
      '<div class="ttl" style="color:#fff;font:700 22px/0.95 var(--mono);letter-spacing:-.04em">VOTER<br>SEGMENTS</div><div class="mk" style="color:#cfe0ff">1 family = 1 unit</div>'],
    facelock: ['#1f8a8a',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#d9fbfb" stroke-width="1.4"><path d="M30 52V44h8M70 44h8v8M78 82v8h-8M38 90h-8v-8"/><circle cx="54" cy="63" r="9"/><path d="M38 90c2-10 30-10 32 0"/></g></svg>',
      '<div class="ttl" style="color:#eaffff;font:700 26px/0.92 var(--sans);letter-spacing:-.04em">FACE<br>LOCK</div><div class="mk" style="color:#d9fbfb">offline</div>'],
    insomnia: ['#2c2340',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="#c7b6ff"><circle cx="20" cy="70" r=".8"/><circle cx="80" cy="56" r=".8"/><circle cx="64" cy="86" r=".8"/><circle cx="34" cy="90" r=".8"/></g><path d="M62 52a14 14 0 1 0 14 18 11 11 0 1 1-14-18z" fill="#f3df9a"/></svg>',
      '<div class="ttl pix" style="color:#e6dcff;font-size:34px;line-height:.85">INSOM<br>NIA</div><div class="mk" style="color:#c7b6ff">lid closed</div>'],
    excavator: ['#e8742c',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="#fff0e2" stroke-width="1.3"><rect x="18" y="74" width="40" height="10" rx="5"/><path d="M24 74V60h14l6 8v6M44 66L62 42l18 14v12l-10 4"/></g><g fill="none" stroke="#2b2b2b" stroke-width=".8" stroke-dasharray="2 2"><rect x="12" y="38" width="76" height="52"/></g><text x="12" y="35" font-family="JetBrains Mono, monospace" font-size="5" fill="#2b2b2b">digging 0.95</text></svg>',
      '<div class="ttl" style="color:#fff4ea;font:800 21px/0.95 var(--sans);letter-spacing:-.03em">Excavator<br>monitor</div><div class="mk" style="color:#fff0e2">60 s clips</div>'],
    archive: ['#2a2a2c',
      '<svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke-width="1.2"><path d="M50 95L10 20" stroke="#e5484d"/><path d="M50 95L30 15" stroke="#f3df9a"/><path d="M50 95L55 15" stroke="#93d2d2"/><path d="M50 95L80 20" stroke="#d6c3ec"/><path d="M50 95L95 45" stroke="#f2b48a"/></g></svg>',
      '<div class="ttl" style="color:#fff;font:400 22px/0.95 Georgia,serif"><i>more</i><br><span style="font:800 22px var(--sans);letter-spacing:-.03em">PROJECTS</span></div><div class="mk" style="color:#cfcfd3">archive</div>']
  };

  function cover(name) {
    var c = COVERS[name];
    if (!c) return null;
    var face = document.createElement("div");
    face.className = "face";
    face.style.background = c[0];
    face.innerHTML = c[1] + c[2];
    return face;
  }

  /* ── Toolbox notes (20 px) and desk tiles (72 × 60), line drawings ────── */

  var NOTE_ICONS = {
    lines: '<svg viewBox="0 0 24 24" fill="none" stroke="#3b2a00" stroke-width="1.6"><path d="M4 7h16M4 12h10M4 17h13"/></svg>',
    frame: '<svg viewBox="0 0 24 24" fill="none" stroke="#2a3300" stroke-width="1.6"><rect x="4" y="5" width="10" height="9"/><path d="M16 17h4M18 15v4"/></svg>',
    track: '<svg viewBox="0 0 24 24" fill="none" stroke="#1d8fe0" stroke-width="1.8"><path d="M3 18c4-1 5-9 9-9s5 6 9 5"/><circle cx="12" cy="9" r="1.6" fill="#1d8fe0"/></svg>',
    stack: '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="1.6"><rect x="4" y="5" width="16" height="5" rx="1"/><rect x="4" y="13" width="16" height="5" rx="1"/></svg>',
    page: '<svg viewBox="0 0 24 24" fill="none" stroke="#5a0016" stroke-width="1.6"><path d="M6 4h9l3 3v13H6z"/><path d="M9 11h6M9 15h6"/></svg>'
  };

  var TILE_ICONS = {
    doc: '<path d="M8 6h42l10 10v38H8z"/><path d="M16 22h30M16 30h34M16 38h24"/>',
    cone: '<path d="M6 50L36 6l30 44z"/><rect x="28" y="30" width="16" height="10"/><rect x="31" y="20" width="10" height="6"/>',
    bars: '<path d="M6 52h60M10 52V40M22 52V30M34 52V22M46 52V12M58 52V8"/>',
    map: '<path d="M8 10l18-4 20 6 18-4v42l-18 4-20-6-18 4z"/><path d="M26 6v42M46 12v42"/><path d="M14 40c8-4 16 4 24-6s14-4 20-10" stroke-dasharray="3 3"/>',
    nodes: '<circle cx="16" cy="40" r="7"/><circle cx="36" cy="18" r="7"/><circle cx="56" cy="38" r="7"/><path d="M21 35l10-12M41 23l10 10"/>',
    case: '<rect x="10" y="20" width="52" height="34" rx="3"/><path d="M24 20v-8h24v8"/><path d="M10 34h52"/>',
    chat: '<path d="M6 30h60" stroke-width="4"/><path d="M14 30V12M36 30V18M58 30V8"/><circle cx="14" cy="12" r="3"/><circle cx="36" cy="18" r="3"/><circle cx="58" cy="8" r="3"/>',
    ask: '<path d="M8 8h40v28H26l-10 10V36H8z"/><path d="M52 20h12v24h-6v8l-8-8H36v-4"/>'
  };

  function noteIcon(name) {
    return NOTE_ICONS[name] ? parse(NOTE_ICONS[name].replace("<svg ", '<svg aria-hidden="true" ')) : null;
  }

  function tileIcon(name) {
    if (!TILE_ICONS[name]) return null;
    return parse('<svg viewBox="0 0 72 60" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + TILE_ICONS[name] + '</svg>');
  }

  function icon(name) {
    if (!ICONS[name]) return null;
    return parse('<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + ICONS[name] + '</svg>');
  }

  window.PortfolioArt = {
    figure: function (name) { return FIGURES[name] ? FIGURES[name]() : null; },
    icon: icon,
    cover: cover,
    noteIcon: noteIcon,
    tileIcon: tileIcon
  };
})(window, document);
