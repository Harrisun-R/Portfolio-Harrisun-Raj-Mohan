(function () {
  "use strict";
  var D = window.PORTFOLIO, P = D.projects, TAU = Math.PI * 2;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); };
  var clamp = function (x, a, b) { a = a === undefined ? 0 : a; b = b === undefined ? 1 : b; return Math.max(a, Math.min(b, x)); };
  var ease = function (t) { return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; };
  var lerp = function (a, b, u) { return a + (b - a) * u; };
  var by = function (slug) { return P.filter(function (p) { return p.slug === slug; })[0]; };

  /* ---------- Colours (the first four match styles.css) ---------- */
  var rgb = function (h) { return [1, 3, 5].map(function (i) { return parseInt(h.slice(i, i + 2), 16); }); };
  var css = function (c) { return "rgb(" + c[0] + "," + c[1] + "," + c[2] + ")"; };
  var mix = function (a, b, u) { return u <= 0 || a === b ? a : u >= 1 ? b : [0, 1, 2].map(function (i) { return Math.round(lerp(a[i], b[i], u)); }); };
  var C = { camel: rgb("#CDB08A"), mid: rgb("#172033"), ox: rgb("#6E1A28"), shirt: rgb("#F8F6F1"), tan: rgb("#A9834F"), rose: rgb("#D9606F"), slate: rgb("#5F6D8C"), dusk: rgb("#33405C"), blush: rgb("#A34C59") };

  /* ---------- The slips: one per week since the first job began ---------- */
  var MON = "JanFebMarAprMayJunJulAugSepOctNovDec", now = new Date();
  var month = function (s) { var m = s.match(/([A-Z][a-z]{2}) (\d{4})/); return m ? m[2] * 12 + MON.indexOf(m[1]) / 3 : now.getFullYear() * 12 + now.getMonth(); };
  var jobs = D.timeline.map(function (t) { var a = t.when.split("–"); return { role: t.role, org: t.org.split(" · ")[0], a: month(a[0]), b: month(a[1]) + 1 }; }).reverse();
  var first = jobs[0].a, months = jobs[jobs.length - 1].b - first, edge = 0;
  // Where two jobs overlap, the overlapping weeks stay with the earlier one.
  jobs.forEach(function (j) { j.a = Math.max(j.a - first, edge); j.b -= first; edge = j.b; });
  var N = Math.max(200, Math.floor((now - new Date(Math.floor(first / 12), first % 12, 1)) / 6048e5));
  jobs.forEach(function (j) { j.i0 = Math.ceil(j.a / months * N); });
  $("#weeks").textContent = N;

  var seed = 41, rnd = function () { return (seed = seed * 16807 % 2147483647) / 2147483647; };
  var R = [], bad = [], i;
  for (i = 0; i < N; i++) R.push([rnd(), rnd(), rnd(), rnd(), rnd(), rnd(), rnd()]);
  R.map(function (r, n) { return [r[6], n]; }).sort(function (a, b) { return a[0] - b[0]; }).slice(0, Math.round(N * .2)).forEach(function (x, n) { bad[x[1]] = n + 1; });

  /* ---------- Page content from data.js ---------- */
  var MAIN = [];
  $$("[data-slug]").forEach(function (s) {
    var p = by(s.dataset.slug); MAIN.push(p.slug);
    $(".copy", s).insertAdjacentHTML("beforeend", '<span class="fig"><s>' + esc(p.from) + "</s> " + esc(p.to) + '</span><p class="acts"><a class="btn" href="#/work/' + p.slug + '">How it was built<span class="sr">: ' + esc(p.title) + "</span></a></p>");
  });
  var rest = P.filter(function (p) { return MAIN.indexOf(p.slug) < 0; });
  $("#moreH").textContent = (rest.length === 14 ? "Fourteen" : rest.length) + " more off the pile";
  $("#cards").innerHTML = rest.map(function (p) {
    return '<a class="card" href="#/work/' + p.slug + '"><h3>' + esc(p.title) + "</h3><p>" + esc(p.blurb) + "</p><span>" + esc(p.to ? p.from + " → " + p.to : p.when) + "</span></a>";
  }).join("");
  $("#quote").textContent = D.quotes[0].text;
  $("#cite").innerHTML = "<b>" + esc(D.quotes[0].name) + "</b>, " + esc(D.quotes[0].title);
  $("#year").textContent = now.getFullYear();
  // Assembled here so the address isn't sitting in the HTML for scrapers.
  $$("[data-mail]").forEach(function (a) { a.href = "mailto:" + ["harrydavidson4", "hotmail.com"].join("@"); });

  /* ---------- Scene data ---------- */
  var GROUPS = [["Roofing", .14, .13], ["Carpentry", .48, .13], ["Bakery", .84, .13], ["Electrical work", .16, .46], ["Truck driving", .5, .46], ["Restaurant", .84, .46], ["Home nursing", .14, .79], ["Hospital staff", .48, .79], ["Office clerks", .84, .79]];
  var NODES = [["Territory", .1, .08], ["Class rate", .1, .34], ["Payroll", .45, .08], ["Manual premium", .42, .36], ["Experience mod", .84, .2], ["Modified premium", .72, .48], ["Schedule credit", .12, .64], ["Standard premium", .46, .68], ["Minimum premium", .86, .74], ["Final premium", .5, .93], ["Taxes and fees", .12, .93]];
  var EDGES = [[0, 1], [1, 3], [2, 3], [3, 5], [4, 5], [5, 7], [6, 7], [7, 8], [7, 9], [8, 9], [10, 9]];
  var src = 0, pulse = -1, depth = [];
  function trace(n) { var q = [n]; depth = []; depth[n] = 0; while (q.length) { var a = q.shift(); EDGES.forEach(function (e) { if (e[0] === a && depth[e[1]] === undefined) { depth[e[1]] = depth[a] + 1; q.push(e[1]); } }); } }
  trace(0);
  var lit = function (n, t) { return depth[n] !== undefined && (still || (t - pulse) * 3 >= depth[n]); };

  var BINS = 33, stack = {}, cases = R.map(function (r) {
    var c = Math.pow(r[0], .55), b = Math.min(BINS - 1, Math.floor(c * BINS)); stack[b] = (stack[b] || 0) + 1;
    return { b: b, n: stack[b], c: c, bad: r[1] < Math.pow(1 - c, 1.5) * .62 + .008 };
  }), tall = Math.max.apply(null, Object.keys(stack).map(function (k) { return stack[k]; })), cut = .62;

  var cards = [], glyph = [];
  // Sample points inside a quotation mark for the endorsements scene.
  function sampleGlyph() {
    var c = document.createElement("canvas"), S = 260; c.width = c.height = S;
    var x = c.getContext("2d", { willReadFrequently: true }), pts = [], step, a, b;
    x.font = "800 420px 'Funnel Display', Georgia, serif"; x.textAlign = "center";
    var m = x.measureText("“"), k = Math.min(1, (S - 10) / (m.actualBoundingBoxLeft + m.actualBoundingBoxRight));
    x.font = "800 " + 420 * k + "px 'Funnel Display', Georgia, serif"; m = x.measureText("“");
    x.fillText("“", S / 2 - (m.actualBoundingBoxRight - m.actualBoundingBoxLeft) / 2, S / 2 + (m.actualBoundingBoxAscent - m.actualBoundingBoxDescent) / 2);
    var d = x.getImageData(0, 0, S, S).data;
    for (step = 14; step > 1.5 && pts.length < N; step -= .25) {
      pts = [];
      for (b = 0; b < S; b += step) for (a = 0; a < S; a += step) if (d[(Math.floor(b) * S + Math.floor(a)) * 4 + 3] > 128) pts.push([a / S - .5, b / S - .5]);
    }
    glyph = pts.length ? R.map(function (r, n) { return pts[Math.floor(n * pts.length / N)]; }) : R.map(function (r) { return [r[0] - .5, r[1] - .5]; });
    glyph.size = (step + .25) / S;
  }

  /* Each scene says where slip i belongs: x, y, rotation, width, height, colour.
     A is the area the slips play in, u is roughly the size of one slip. */
  var SCENES = {
    pile: { bg: C.camel, ink: C.mid, at: function (i, t, A, u) {
      var r = R[i], z = (r[0] + r[1] + r[2] - 1.5) / 1.5, q = Math.exp(-Math.pow(z * 1.45, 2));
      return [A.x + A.w * (.5 + z * .56), A.y + A.h * (1 - Math.pow(r[3], .85) * q * .92), (r[4] - .5) * 3, u * .86, u * 1.16, bad[i] ? C.ox : C.shirt];
    } },
    gate: { bg: C.shirt, ink: C.mid, at: function (i, t, A) {
      var lane = i % 9, per = Math.ceil(N / 9), q = ((Math.floor(i / 9) + .5) / per + t * .028) % 1, b = bad[i] - 1, v = bad[i] ? ease(clamp((q - .5) / .07)) : 0, e = clamp(Math.min(q, 1 - q) * 22);
      return [lerp(A.x + A.w * q, A.x + A.w * (.52 + (b % 17 || 0) / 17 * .44), v), lerp(A.y + A.h * (.09 + lane * .069), A.y + A.h * (.83 + Math.floor((b || 0) / 17) * .031), v), v * 1.57, A.w / per * .74 * e, A.h * .05 * e, bad[i] ? C.ox : q > .5 ? C.mid : C.camel];
    }, over: function (A) {
      rule(A.x + A.w * .5, A.y + A.h * .04, A.x + A.w * .5, A.y + A.h * .72, 3);
      say("Coming in", A.x, A.y); say("Sent", A.x + A.w, A.y, "right"); say("Held back", A.x + A.w * .48, A.y + A.h * .9, "right");
    } },
    groups: { bg: C.camel, ink: C.mid, at: function (i, t, A, u) {
      var g = GROUPS[i % 9], k = Math.floor(i / 9), a = k * 2.4 + t * .05, r = Math.sqrt(k) * u * .36;
      return [A.x + A.w * g[1] + Math.cos(a) * r, A.y + A.h * g[2] + Math.sin(a) * r, a, u * .4, u * .54, k < 1 ? C.mid : C.shirt];
    }, over: function (A, u) { GROUPS.forEach(function (g) { say(g[0], A.x + A.w * g[1], A.y + A.h * g[2] + u * 3.1 + 8, "center"); }); } },
    rules: { bg: C.ox, ink: C.shirt, at: function (i, t, A, u) {
      var n = NODES[i % 11], k = Math.floor(i / 11), s = u * .37;
      return [A.x + A.w * n[1] + (k % 9 - 4) * s, A.y + A.h * n[2] + (Math.floor(k / 9) - 2) * s * .78, 0, s * .8, s * .58, lit(i % 11, t) ? (i % 11 === src ? C.camel : C.shirt) : C.blush];
    }, over: function (A, u, t) {
      EDGES.forEach(function (e) { var a = NODES[e[0]], b = NODES[e[1]], on = depth[e[0]] !== undefined && lit(e[1], t); rule(A.x + A.w * a[1], A.y + A.h * a[2], A.x + A.w * b[1], A.y + A.h * b[2], on ? 3 : 1, on ? 1 : .4); });
      if (A.w > 470) NODES.forEach(function (n) { say(n[0], A.x + A.w * n[1], A.y + A.h * n[2] + u * .95 + 9, "center", C.ox); });
    } },
    night: { bg: C.mid, ink: C.shirt, at: function (i, t, A) {
      var w = A.w / 33, rows = Math.ceil(N / 33), h = Math.min(A.h / rows, w * 1.75), x = i % 33, y = Math.floor(i / 33), d = (still ? .62 : t * .16 % 1.35) * N - (x * rows + y), fail = R[i][5] < .07 && d > 0 && d < 80;
      return [A.x + w * (x + .5), A.y + (A.h - h * rows) / 2 + h * (y + .5), fail ? .35 : 0, w * .66, h * .68, d < 0 ? C.dusk : fail ? C.rose : C.camel];
    } },
    judge: { bg: C.mid, ink: C.shirt, at: function (i, t, A) {
      var h = cases[i], v = A.h * .8 / tall;
      return [A.x + A.w * (h.b + .5) / BINS, A.y + A.h * .88 - v * (h.n - .5), 0, A.w / BINS * .7, v * .72, h.bad ? C.rose : h.c >= cut ? C.camel : C.slate];
    }, over: function (A) {
      var x = A.x + A.w * cut, y = A.y + A.h * .88;
      rule(x, A.y, x, y + 14, 4); rule(A.x, y + 2, A.x + A.w, y + 2, 1);
      if (A.w * cut > 112) say("Ask a person", x - 12, A.y + 4, "right");
      if (A.w * (1 - cut) > 84) say("Go ahead", x + 12, A.y + 4);
    } },
    cards: { bg: C.camel, ink: C.mid, at: function (i, t, A, u, y0) {
      var c = cards[i % cards.length], k = Math.floor(i / cards.length), rows = Math.ceil(Math.ceil(N / cards.length) / 6), w = c.w / 6, h = c.h / rows;
      return [c.x + w * (k % 6 + .5), c.y - y0 + h * (Math.floor(k / 6) + .5), 0, w + .5, h + .5, C.shirt];
    } },
    career: { bg: C.shirt, ink: C.mid, at: function (i, t, A) {
      for (var j = jobs.length - 1; j > 0 && i < jobs[j].i0; j--);
      var k = i - jobs[j].i0, w = A.w / Math.ceil(N / 5), row = 1 / jobs.length, h = Math.min(A.h * row * .12, 16);
      return [A.x + A.w * jobs[j].a / months + w * (Math.floor(k / 5) + .5), A.y + A.h * row * (j + .38) + (k % 5) * h, 0, w * .74, h * .8, j === jobs.length - 1 ? C.ox : /WeSure/.test(jobs[j].org) ? C.mid : C.tan];
    }, over: function (A) {
      jobs.forEach(function (j, n) {
        var left = (j.a + j.b) / 2 < months / 2, narrow = A.w < 470, name = narrow ? j.org : j.role + ", " + j.org;
        say(name, A.x + A.w * (left ? j.a : j.b) / months, A.y + A.h / jobs.length * (n + .17), left ? "left" : "right");
      });
    } },
    quote: { bg: C.ox, ink: C.shirt, at: function (i, t, A) {
      var g = glyph[i], S = Math.min(A.w, A.h) * 1.08, s = glyph.size * S, w = Math.sin(t * .9 + g[0] * 6) * 5;
      return [A.x + A.w / 2 + g[0] * S, A.y + A.h / 2 + g[1] * S + w, 0, s * .8, s * .8, C.camel];
    } },
    end: { bg: C.camel, ink: C.mid, at: function (i, t, A, u) {
      if (i === N - 1) { var b = blankBox(A, u); return [b.x, b.y, .105, b.w, b.h, C.ox]; }
      var rows = Math.ceil((N - 1) / 38), w = A.w / 38, h = A.h * .36 / rows;
      return [A.x + w * (i % 38 + .5), A.y + A.h * .62 + h * Math.floor(i / 38), 0, w * .8, h * .76, C.shirt];
    } }
  };
  function blankBox(A, u) { var h = Math.min(u * 6.4, A.h * .5), w = h * .78; return { x: A.x + A.w * .74, y: A.y + A.h * .25, w: w, h: h }; }

  /* ---------- Drawing ---------- */
  var cv = $("#film"), c = cv.getContext("2d"), nav = $("#nav"), W, H, VH, K, A, U, ink = C.mid, alpha = 1;
  function rule(x, y, X, Y, w, a) { c.globalAlpha = alpha * (a || 1); c.strokeStyle = css(ink); c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(X, Y); c.stroke(); c.globalAlpha = 1; }
  function say(s, x, y, al, patch) {
    c.globalAlpha = alpha; c.font = "600 15px 'Funnel Sans', Arial, sans-serif"; c.textAlign = al || "left"; c.textBaseline = "middle";
    if (patch) { var w = c.measureText(s).width + 10; c.fillStyle = css(patch); c.fillRect(x - w / 2, y - 11, w, 22); }
    c.fillStyle = css(ink); c.fillText(s, x, y); c.globalAlpha = 1;
  }

  var secs = $$(".scene").map(function (el) { return { el: el, copy: $(".copy", el), pin: $(".pin", el), s: SCENES[el.dataset.scene] }; });
  var mouse = { x: -999, y: -999 }, hot = $("#hot"), cutBox = $("#cutBox"), blank = $("#blank");
  hot.innerHTML = NODES.map(function (n, k) { return '<button type="button" data-n="' + k + '" aria-label="' + n[0] + '"></button>'; }).join("");

  function layout() {
    K = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight;
    cv.width = Math.round(W * K); cv.height = Math.round(H * K);
    // Measured from the layout, because innerHeight can be stale during a resize and changes with phone toolbars.
    var h = VH = secs[0].pin.offsetHeight;
    A = W > 860 ? { x: W * .46, y: Math.max(h * .15, 78), w: W * .49, h: Math.min(h * .75, h - 100) } : { x: W * .07, y: h * .53, w: W * .86, h: h * .4 };
    U = Math.sqrt(A.w * A.h / N);
    secs.forEach(function (s) { s.top = s.el.offsetTop; s.h = s.el.offsetHeight; });
    cards = $$(".card").map(function (el) { var x = 0, y = 0, e = el; while (e) { x += e.offsetLeft; y += e.offsetTop; e = e.offsetParent; } return { x: x, y: y, w: el.offsetWidth, h: el.offsetHeight }; });
    $$("button", hot).forEach(function (b, k) { var n = NODES[k], w = Math.max(44, U * 3.7), ht = Math.max(44, U * 2.6); b.style.cssText = "left:" + (A.x + A.w * n[1] - w / 2) + "px;top:" + (A.y + A.h * n[2] - ht / 2 + (W > 860 ? U * .35 : 0)) + "px;width:" + w + "px;height:" + ht + "px"; });
    cutBox.style.cssText = "left:" + (A.x - 22) + "px;width:" + (A.w + 44) + "px;top:" + (A.y + A.h * .88 + 8) + "px";
    var bx = blankBox(A, U);
    blank.style.cssText = "left:" + (bx.x - bx.w / 2) + "px;top:" + (bx.y - bx.h / 2) + "px;width:" + bx.w + "px;height:" + bx.h + "px";
  }

  // Which scene are we in? Each one holds, then hands over during its last screenful.
  function position() {
    var y = scrollY + 1, vh = VH, n = secs.length, k = 0;
    while (k < n - 1 && y >= secs[k + 1].top) k++;
    if (k === n - 1) return k;
    var f = clamp((y - (secs[k + 1].top - vh * .92)) / (vh * .92));
    return still ? k + (f > .5 ? 1 : 0) : k + f;
  }

  var clock = 4, lastPos = -1;
  function draw() {
    var pos = position(), t = clock, a = Math.floor(pos), b = Math.min(secs.length - 1, a + 1), f = pos - a, s = secs[a].s, n = secs[b].s, y0 = scrollY;
    var bg = mix(s.bg, n.bg, ease(clamp(f * 1.6 - .3))), near = Math.round(pos);
    c.setTransform(K, 0, 0, K, 0, 0); c.fillStyle = css(bg); c.fillRect(0, 0, W, H);
    if (s.over && f < .2) { ink = s.ink; alpha = 1 - f * 5; s.over(A, U, t); }
    if (n.over && f > .8) { ink = n.ink; alpha = f * 5 - 4; n.over(A, U, t); }
    alpha = 1;
    for (var i = 0; i < N; i++) {
      var p = s.at(i, t, A, U, y0);
      if (f > 0) {
        var q = n.at(i, t, A, U, y0), v = ease(clamp(f * 1.55 - R[i][5] * .55)), l = Math.sin(Math.PI * v);
        p = [lerp(p[0], q[0], v) + l * (R[i][1] - .5) * A.w * .16, lerp(p[1], q[1], v) - l * A.h * (.05 + R[i][2] * .24), lerp(p[2], q[2], v) + l * (R[i][3] - .5) * 4, lerp(p[3], q[3], v) * (1 - .75 * l * Math.abs(Math.sin(v * 7 + R[i][4] * 6))), lerp(p[4], q[4], v), mix(p[5], q[5], v)];
      }
      if (p[1] < -60 || p[1] > H + 60) continue;
      if (!still) { var dx = p[0] - mouse.x, dy = p[1] - mouse.y, d = Math.sqrt(dx * dx + dy * dy); if (d < 90 && d > 0) { var e = Math.pow(1 - d / 90, 2) * 34; p[0] += dx / d * e; p[1] += dy / d * e; p[2] += e * .02; } }
      var cs = Math.cos(p[2]) * K, sn = Math.sin(p[2]) * K, w = p[3], h = p[4];
      c.setTransform(cs, sn, -sn, cs, p[0] * K, p[1] * K);
      if (s !== SCENES.cards || f > 0) { c.fillStyle = "rgba(12,16,28,.2)"; c.fillRect(-w / 2 + w * .09, -h / 2 + h * .09, w, h); }
      c.fillStyle = css(p[5]); c.fillRect(-w / 2, -h / 2, w, h);
    }
    if (pos !== lastPos) {
      if (pos % 1 === 0 && lastPos % 1 !== 0 && secs[pos].s === SCENES.rules) pulse = t;
      lastPos = pos;
      nav.style.background = css(bg); nav.style.color = css(secs[near].s.ink);
      secs.forEach(function (x, k) {
        var o = still ? (k === pos ? 1 : 0) : clamp(1.15 - Math.abs(pos - k) * 2.7);
        var el = x.pin || x.copy; el.style.opacity = o; el.style.pointerEvents = o < .5 ? "none" : "";
        if (x.s === SCENES.cards) el.style.setProperty("--in", clamp(1 - Math.abs(pos - k) * 9));
      });
    }
  }

  /* ---------- Motion: follows the system setting until the visitor uses the switch ---------- */
  var sys = matchMedia("(prefers-reduced-motion: reduce)"), choice = null, still = false, last = 0;
  try { choice = localStorage.getItem("motion"); } catch (e) {}
  function readMotion() {
    still = choice ? choice === "off" : sys.matches;
    document.documentElement.classList.toggle("still", still);
    $("#motion").textContent = still ? "Motion off" : "Motion on";
    $("#motion").setAttribute("aria-label", still ? "Motion is off. Turn it on" : "Motion is on. Turn it off");
    $("#wake").hidden = !still;
  }
  function setMotion(v) { choice = v; try { localStorage.setItem("motion", v); } catch (e) {} readMotion(); lastPos = -1; last = 0; if (still) draw(); else requestAnimationFrame(frame); }
  function frame(ts) {
    if (still) return;
    if (last) clock += Math.min(.1, (ts - last) / 1000);
    last = ts;
    if (!dlg.open) draw();
    requestAnimationFrame(frame);
  }
  $("#motion").addEventListener("click", function () { setMotion(still ? "on" : "off"); });
  $("#wake").addEventListener("click", function () { setMotion("on"); });
  sys.addEventListener("change", function () { var was = still; readMotion(); lastPos = -1; if (was && !still) { last = 0; requestAnimationFrame(frame); } else draw(); });
  addEventListener("scroll", function () { if (still) requestAnimationFrame(draw); }, { passive: true });
  addEventListener("pointermove", function (e) { if (e.pointerType === "mouse") { mouse.x = e.clientX; mouse.y = e.clientY; } }, { passive: true });
  document.documentElement.addEventListener("pointerleave", function () { mouse.x = mouse.y = -999; });

  /* ---------- Things visitors can operate ---------- */
  hot.addEventListener("click", function (e) {
    var b = e.target.closest("[data-n]"); if (!b) return;
    src = +b.dataset.n; trace(src); pulse = clock;
    var n = depth.filter(function (d) { return d > 0; }).length, name = NODES[src][0];
    $("#ruleSay").textContent = n ? name + " moves " + n + " other " + (n === 1 ? "rule." : "rules.") : "Nothing depends on " + name.toLowerCase() + ". Everything ends there.";
    if (still) draw();
  });
  function judge() {
    cut = $("#cut").value / 100;
    var go = cases.filter(function (x) { return x.c >= cut; }), miss = go.filter(function (x) { return x.bad; }).length, share = Math.round(go.length / N * 100);
    var verdict = miss > N * .05 ? "Quick, and customers find the mistakes for you." : miss > N * .012 ? "Fine for a first draft. Risky for a signed policy." : miss > 0 ? "People see only the doubtful cases. Add a second check for the few that slip by." : "Nothing wrong gets out, and your team reads almost everything again.";
    $("#cost").textContent = share + "% go ahead, " + (100 - share) + "% wait for a person, " + miss + (miss === 1 ? " mistake gets out. " : " mistakes get out. ") + verdict;
    $("#cut").setAttribute("aria-valuetext", share + "% go ahead, " + miss + " mistakes");
    if (still && A) draw();
  }
  $("#cut").addEventListener("input", judge);

  /* ---------- Case studies and other pages ---------- */
  var list = function (a) { return "<ul>" + a.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ul>"; };
  var part = function (h, b) { return '<section class="part"><h3>' + h + "</h3><div>" + b + "</div></section>"; };
  var title = function (t, lead) { return '<h2 id="sTitle">' + esc(t) + '</h2><p class="lead">' + esc(lead) + "</p>"; };
  var order = MAIN.concat(rest.map(function (p) { return p.slug; }));
  function project(slug) {
    var p = by(slug); if (!p) return null;
    var h = title(p.title, p.overview);
    if (p.to) h += '<div class="ba"><div>Before<b>' + esc(p.from) + "</b></div><div>After<b>" + esc(p.to) + "</b></div></div>";
    if (p.impact) h += part(p.to ? "What changed" : "What it does", list(p.impact));
    if (p.pattern) h += part("How it works<small>From my Enterprise AI series</small>", "<ol>" + p.pattern.map(function (x) { return "<li>" + esc(x) + "</li>"; }).join("") + "</ol>");
    h += part("Built with", esc(p.stack.join(", "))) + part("My part", esc(p.role) + ". " + esc(p.context) + (p.when ? ", " + esc(p.when) : "") + ".");
    return { crumb: order.indexOf(slug) + 1 + " of " + order.length, html: h, slug: slug, front: "<small>" + esc(p.title) + "</small>" + esc(p.to || p.when) };
  }
  var views = {
    experience: function () {
      return { crumb: "Experience", html: title("Experience", "Aerospace engineering, then product consulting, then AI products.") + D.experience.map(function (x) {
        return part(esc(x.org) + "<small>" + esc(x.sub) + "</small>", x.roles.map(function (r) {
          return '<div class="role"><h4>' + esc(r.title) + "</h4><time>" + esc(r.when) + "</time>" + (r.groups || []).map(function (g) { return '<p class="grp">' + esc(g.name) + "</p>" + list(g.items); }).join("") + (r.items && r.items.length ? list(r.items) : "") + "</div>";
        }).join(""));
      }).join("") };
    },
    certifications: function () {
      var g = {}, names = [];
      D.certs.forEach(function (x) { if (!g[x[1]]) { g[x[1]] = []; names.push(x[1]); } g[x[1]].push(x[0] + ", " + x[2]); });
      return { crumb: "Certifications", html: title("Certifications", D.certs.length + " in total, grouped by issuer.") + names.map(function (n) { return part(esc(n), list(g[n])); }).join("") };
    },
    background: function () {
      return { crumb: "Background", html: title("Education and toolkit", "What I've studied and what I work with.") + D.education.map(function (e) { return part(esc(e.when), "<h4>" + esc(e.name) + "</h4>" + esc(e.org) + "<small>" + esc(e.grade) + "</small>"); }).join("") +
        part("Focus", esc(D.focus.join(", "))) + part("Product practice", esc(D.pm.join(", "))) + part("Builds with", esc(D.tech.join(", "))) + part("Awards", list(D.awards.map(function (a) { return a.name + ", " + a.when + ". " + a.text; }))) };
    },
    recommendations: function () {
      return { crumb: "Endorsements", html: title("Endorsements", "Written on LinkedIn by people I've worked with, reported to or studied alongside.") + D.recs.map(function (r) {
        return part(esc(r.name) + "<small>" + esc(r.title) + "</small><small>" + esc(r.meta) + "</small>", r.paras.map(function (x) { return "<p>" + esc(x) + "</p>"; }).join(""));
      }).join("") };
    },
    series: function () {
      return { crumb: "Writing", html: title("Enterprise AI & System Architecture", "Frontier models push the ceiling. Architecture sets the floor.") + D.series.map(function (s) { return part(esc(s[0]), "<h4>" + esc(s[1]) + "</h4>" + esc(s[2])); }).join("") +
        '<p class="after"><a class="btn" href="' + D.linkedin + '/recent-activity/all/" target="_blank" rel="noopener">Read the posts on LinkedIn</a></p>' };
    },
    publication: function () { var p = D.publication; return { crumb: "Paper", html: title(p.title, p.venue) + part("Abstract", esc(p.text)) }; }
  };

  /* ---------- Overlay: the slip lifts off, grows and turns over ---------- */
  var dlg = $("#sheet"), slip = $("#slip"), body = $("#sBody"), prev = $("#sPrev"), next = $("#sNext");
  var inApp = false, trigger = null, slug = null, anim = null, closing = false;
  function fromTrigger() {
    var s = slip.getBoundingClientRect(), r = trigger ? trigger.getBoundingClientRect() : { left: innerWidth / 2 - 40, top: innerHeight * .8, width: 80, height: 100 };
    return "translate(" + (r.left + r.width / 2 - s.left - s.width / 2) + "px," + (r.top + r.height / 2 - s.top - s.height / 2) + "px) scale(" + Math.max(.04, r.width / s.width) + "," + Math.max(.04, r.height / s.height) + ") rotateY(-180deg)";
  }
  function fly(open, done) {
    if (anim) { anim.onfinish = null; anim.cancel(); anim = null; }
    slip.classList.remove("flat");
    if (still || !slip.animate) { slip.classList.add("flat"); done(); return; }
    var far = fromTrigger(), flat = "translate(0,0) scale(1,1) rotateY(0deg)";
    anim = slip.animate([{ transform: open ? far : flat }, { transform: open ? flat : far }], { duration: open ? 850 : 480, easing: open ? "cubic-bezier(.3,.85,.2,1)" : "cubic-bezier(.6,0,.8,.3)", fill: "both" });
    anim.onfinish = function () { if (open) slip.classList.add("flat"); done(); anim.cancel(); anim = null; };
  }
  function finish() {
    closing = false; dlg.classList.remove("closing"); if (dlg.open) dlg.close();
    document.documentElement.classList.remove("locked"); last = 0;
    if (trigger) trigger.focus({ preventScroll: true }); trigger = null;
  }
  function sync() {
    var m = location.hash.match(/^#\/(work\/)?([\w-]+)$/), v = m && (m[1] ? project(m[2]) : views.hasOwnProperty(m[2]) ? views[m[2]]() : null);
    if (!v) { inApp = false; if (dlg.open && !closing) { closing = true; dlg.classList.add("closing"); fly(false, finish); } return; }
    slug = v.slug || null; $("#sCrumb").textContent = v.crumb; prev.hidden = next.hidden = !slug;
    $("#front").innerHTML = v.front || "<small>Harrisun Raj Mohan</small>" + esc(v.crumb);
    body.innerHTML = v.html;
    if (!dlg.open || closing) {
      closing = false; dlg.classList.remove("closing");
      document.documentElement.classList.add("locked"); if (!dlg.open) dlg.showModal();
      fly(true, function () {});
    }
    body.scrollTop = 0; body.focus({ preventScroll: true });
  }
  function close() { if (inApp) { inApp = false; history.back(); } else { history.replaceState(null, "", location.pathname + location.search); sync(); } }
  function step(d) { if (!slug) return; history.replaceState(null, "", "#/work/" + order[(order.indexOf(slug) + d + order.length) % order.length]); sync(); }
  document.addEventListener("click", function (e) { var a = e.target.closest('a[href^="#/"]'); if (a && !dlg.open) { trigger = a; inApp = true; } });
  $("#sClose").addEventListener("click", close);
  prev.addEventListener("click", function () { step(-1); }); next.addEventListener("click", function () { step(1); });
  dlg.addEventListener("cancel", function (e) { e.preventDefault(); close(); });
  dlg.addEventListener("click", function (e) { if (e.target === dlg) close(); });
  dlg.addEventListener("keydown", function (e) { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  addEventListener("hashchange", sync);

  /* ---------- Start ---------- */
  readMotion(); sampleGlyph(); layout(); judge(); draw();
  if (!still) requestAnimationFrame(frame);
  var relayout = function () { layout(); lastPos = -1; draw(); };
  if (window.ResizeObserver) { var ro = new ResizeObserver(relayout); ro.observe(cv); ro.observe(secs[0].pin); ro.observe($("#cards")); }
  else addEventListener("resize", relayout);
  // Tabbing to a control brings its scene fully into view.
  $("#main").addEventListener("focusin", function (e) {
    var k = secs.findIndex(function (x) { return x.pin && x.pin.contains(e.target); });
    if (k >= 0 && Math.abs(position() - k) > .05 && e.target.matches(":focus-visible")) scrollTo({ top: secs[k].top, behavior: "instant" });
  });
  if (document.fonts && document.fonts.load) Promise.all([document.fonts.load("800 40px 'Funnel Display'", "“"), document.fonts.ready]).then(function () { sampleGlyph(); relayout(); }, relayout);
  sync();
})();
