/* BMAI Hub, facilitator side: the page layouts that go with the side menu (Dec 30, 2026).
   Shared pieces (illustrated header, quick-link cards) and the pages Attendance, Proof Packets, Check-Ins and Scorecards.
   Support is in support.js, Roster and Ready for Day One in pages2.js, Insights in fac-eval.js.
   Uses globals from review.html and menu.js: app, K, WHO, DB, LIST, SEL, MAN, DIRTY, TAB, STD, COMPS, PNAME, PP_PIECES, PP_STATUS, flush, navMap, navCur, navGo, coNow, ppCoText, ppCall, ppEsc. */
var PGA = {"packet": ["#fff4d6", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"30\" y=\"12\" width=\"66\" height=\"76\" rx=\"6\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M42 30h30M42 44h42M42 58h42\" stroke=\"#c3bcb1\" stroke-width=\"4\"/><circle cx=\"102\" cy=\"62\" r=\"20\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M93 62l6 6 12-13\" stroke=\"#14110f\" stroke-width=\"3.5\"/></svg>"], "check": ["#e0f4ef", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"28\" y=\"16\" width=\"78\" height=\"70\" rx=\"7\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M28 36h78\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M46 8v14M88 8v14\" stroke=\"#14110f\" stroke-width=\"4\"/><rect x=\"40\" y=\"46\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#0f6b58\"/><rect x=\"60\" y=\"46\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#0f6b58\"/><rect x=\"80\" y=\"46\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#ffbb00\"/><rect x=\"40\" y=\"65\" width=\"14\" height=\"12\" rx=\"2\" fill=\"#e3ddd3\"/><path d=\"M112 48l8 8 16-18\" stroke=\"#0f6b58\" stroke-width=\"5\"/></svg>"], "help": ["#e0f4ef", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M18 14h70v44H46L32 72V58H18z\" fill=\"#0f6b58\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M32 30h42M32 43h28\" stroke=\"#fff\" stroke-width=\"4\"/><path d=\"M134 36H76v38h36l14 14V74h8z\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M90 55h30\" stroke=\"#14110f\" stroke-width=\"4\"/></svg>"], "score": ["#fff4d6", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"22\" y=\"12\" width=\"106\" height=\"74\" rx=\"6\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M36 30h22M36 49h22M36 68h22\" stroke=\"#c3bcb1\" stroke-width=\"4\"/><path d=\"M70 30h44M70 49h44M70 68h44\" stroke=\"#e3ddd3\" stroke-width=\"8\"/><path d=\"M70 30h36M70 49h24M70 68h40\" stroke=\"#0f6b58\" stroke-width=\"8\"/><circle cx=\"106\" cy=\"30\" r=\"7\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"94\" cy=\"49\" r=\"7\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"110\" cy=\"68\" r=\"7\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/></svg>"], "room": ["#e0f4ef", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"38\" y=\"8\" width=\"74\" height=\"24\" rx=\"4\" fill=\"#14110f\"/><path d=\"M50 20h34\" stroke=\"#ffbb00\" stroke-width=\"4\"/><circle cx=\"30\" cy=\"50\" r=\"8\" fill=\"#45c4a8\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M17 82c0-12 6-18 13-18s13 6 13 18z\" fill=\"#45c4a8\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"60\" cy=\"50\" r=\"8\" fill=\"#0f6b58\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M47 82c0-12 6-18 13-18s13 6 13 18z\" fill=\"#0f6b58\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"90\" cy=\"50\" r=\"8\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M77 82c0-12 6-18 13-18s13 6 13 18z\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"120\" cy=\"50\" r=\"8\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M107 82c0-12 6-18 13-18s13 6 13 18z\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/></svg>"], "men": ["#fff4d6", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"46\" cy=\"36\" r=\"13\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M22 84c0-20 10-29 24-29s24 9 24 29z\" fill=\"#45c4a8\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"104\" cy=\"36\" r=\"13\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M80 84c0-20 10-29 24-29s24 9 24 29z\" fill=\"#0f6b58\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"75\" cy=\"42\" r=\"15\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M47 92c0-22 12-32 28-32s28 10 28 32z\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/></svg>"], "ready": ["#e0f4ef", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M24 84V30l30-16v70M54 84h72V34H54\" fill=\"#fff\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M54 14v70l-30 0V30z\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><circle cx=\"46\" cy=\"54\" r=\"3\" fill=\"#14110f\"/><path d=\"M72 50l5 5 9-10M72 68l5 5 9-10\" stroke=\"#0f6b58\" stroke-width=\"4\"/><path d=\"M96 52h18M96 70h18\" stroke=\"#c3bcb1\" stroke-width=\"4\"/></svg>"], "chart": ["#fff4d6", "<svg width=\"150\" height=\"96\" viewBox=\"0 0 150 96\" fill=\"none\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 86h112\" stroke=\"#14110f\" stroke-width=\"2.5\"/><rect x=\"30\" y=\"54\" width=\"18\" height=\"32\" fill=\"#45c4a8\" stroke=\"#14110f\" stroke-width=\"2.5\"/><rect x=\"58\" y=\"38\" width=\"18\" height=\"48\" fill=\"#ffbb00\" stroke=\"#14110f\" stroke-width=\"2.5\"/><rect x=\"86\" y=\"22\" width=\"18\" height=\"64\" fill=\"#0f6b58\" stroke=\"#14110f\" stroke-width=\"2.5\"/><path d=\"M28 38l34-20 20 6 40-18\" stroke=\"#4a2023\" stroke-width=\"3.5\"/><circle cx=\"122\" cy=\"6\" r=\"5\" fill=\"#4a2023\"/></svg>"]};
var PGQ = {
  'Dashboard': ['Back to the start', { w: 'M10 8h52v40H10z', n: 'M16 14h18v12H16z', y: 'M38 14h18v12H38z', g: 'M17 33h38M17 40h24' }],
  'Day Plan': ['Prep, run of show, wrap up', { w: 'M14 8h32v42H14z', y: 'M22 4h16v8H22z', n: 'M42 38a11 11 0 1 0 22 0a11 11 0 1 0-22 0z', l: 'M20 22l3 3 5-5M20 34l3 3 5-5', g: 'M33 23h8' }],
  'Attendance': ['Who is in the room', { w: 'M14 9h44v40H14z', n: 'M14 9h44v9H14z', l: 'M22 27l3 3 5-5M22 39l3 3 5-5', g: 'M36 28h14M36 40h14' }],
  'Check-Ins': ['Daily progress to verify', { w: 'M12 11h44v36H12z', n: 'M19 27h7v7h-7zM31 27h7v7h-7z', y: 'M43 27h7v7h-7z', k: 'M12 20h44M23 6v9M45 6v9', g: 'M20 41h12' }],
  'Support': ['Questions from the men', { n: 'M8 8h36v22H24l-8 8v-8H8z', y: 'M64 22H34v19h16l7 7v-7h7z', k: 'M42 31h14' }],
  'Roster': ['Every man and his status', { w: 'M16 19a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM44 19a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM29 22a7 7 0 1 0 14 0a7 7 0 1 0-14 0z', n: 'M10 46c0-11 5-16 12-16s12 5 12 16zM38 46c0-11 5-16 12-16s12 5 12 16z', y: 'M22 51c0-12 6-18 14-18s14 6 14 18z' }],
  'Ready for Day One': ['Who still needs a nudge', { w: 'M12 48V10h48v38z', y: 'M12 10l16 5v38l-16-5z', g: 'M52 22h3M52 36h3', l: 'M35 22l4 4 7-8M35 36l4 4 7-8', k: 'M23 31v3' }],
  'Pods': ['Small groups and partners', { w: 'M30 9a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM30 47a6 6 0 1 0 12 0a6 6 0 1 0-12 0z', n: 'M11 28a6 6 0 1 0 12 0a6 6 0 1 0-12 0zM49 28a6 6 0 1 0 12 0a6 6 0 1 0-12 0z', y: 'M26 28a10 10 0 1 0 20 0a10 10 0 1 0-20 0z' }],
  'Cohort Directory': ['How to reach each man', { w: 'M16 6h40v44H16z', y: 'M30 19a6 6 0 1 0 12 0a6 6 0 1 0-12 0z', n: 'M24 42c0-8 5-12 12-12s12 4 12 12z', k: 'M12 16h8M12 28h8M12 40h8' }],
  'Proof Packets': ['Pieces waiting for review', { w: 'M18 5h34v46H18z', y: 'M40 40a10 10 0 1 0 20 0a10 10 0 1 0-20 0z', g: 'M25 15h14M25 23h20M25 31h11', k: 'M45 40l4 4 6-7' }],
  'Build Boards': ['What each team is building', { w: 'M10 7h52v33H10z', n: 'M31 14h11v10H31z', y: 'M16 14h11v10H16zM46 14h10v10H46z', g: 'M17 32h26', k: 'M24 40l-6 12M48 40l6 12' }],
  'Scorecards': ['Score each man’s six skills', { w: 'M10 6h52v44H10z', y: 'M40 17a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM30 28a4 4 0 1 0 8 0a4 4 0 1 0-8 0zM44 39a4 4 0 1 0 8 0a4 4 0 1 0-8 0z', g: 'M52 17h2M42 28h12', l: 'M18 17h19M18 28h9M18 39h23' }],
  'Insights': ['Results and what the men said', { w: 'M14 34h10v16H14z', y: 'M30 27h10v23H30z', n: 'M46 18h10v32H46z', l: 'M13 23l13-9 9 4 17-12', k: 'M8 50h56' }],
  'Release Notes': ['Your notes after each day', { w: 'M16 8h34v42H16z', y: 'M41 43l14-17 7 5-14 17-8 3z', g: 'M23 20h20M23 28h16M23 36h10', k: 'M24 5v6M33 5v6M42 5v6' }],
  'Change Log': ['Ideas for the next cohort', { w: 'M10 6h36v44H10z', y: 'M39 38a11 11 0 1 0 22 0a11 11 0 1 0-22 0z', g: 'M29 17h10M29 28h7M17 39h15', l: 'M16 17l3 3 5-5M16 28l3 3 5-5', k: 'M50 31v7l5 3' }],
  'Funder Report': ['The report you share', { w: 'M17 5h38v46H17z', n: 'M24 33h6v11h-6zM42 21h6v23h-6z', y: 'M33 27h6v17h-6z', g: 'M25 13h15' }],
  'Messages': ['Emails, dates and replies', { w: 'M10 15h46v31H10z', y: 'M49 14a7 7 0 1 0 14 0a7 7 0 1 0-14 0z', k: 'M11 17l22 16 17-12' }],
  'Team Tasks': ['Who owns what', { w: 'M16 8h40v42H16z', y: 'M28 4h16v8H28z', g: 'M37 23h11M37 36h11', l: 'M23 22l3 3 5-5M23 35l3 3 5-5' }],
  'Upload Roster': ['Add men from a file', { w: 'M12 30h48v20H12z', y: 'M36 5l12 13h-7v18H31V18h-7z', g: 'M20 43h32' }],
  'Change Many': ['Update several men at once', { w: 'M8 10h38v14H8zM8 32h38v14H8z', n: 'M13 14h6v6h-6zM13 36h6v6h-6z', y: 'M46 37l10-17 7 4-10 17-7 4z', g: 'M26 17h13M26 39h11' }],
  'Certificate Signatures': ['Who signs the certificate', { w: 'M8 7h56v37H8z', n: 'M48 41v11l5-3 5 3V41z', y: 'M46 37a7 7 0 1 0 14 0a7 7 0 1 0-14 0z', g: 'M20 16h32M25 24h22', k: 'M16 36c4-7 7-6 6 0s6 2 10-2' }],
  'Launch Wizard': ['Set up the next cohort', { n: 'M28 24l-10 11v9l11-7zM44 24l10 11v9l-11-7z', w: 'M36 4c9 7 11 18 9 33H27C25 22 27 11 36 4z', y: 'M31 38h10l-5 14z', l: 'M33 20a3 3 0 1 0 6 0a3 3 0 1 0-6 0z' }],
  'Facilitator Toolkit': ['Guides, slides and runs of show', { w: 'M10 18h52v31H10z', n: 'M10 18h52v11H10z', y: 'M31 24h10v10H31z', k: 'M27 17v-7h18v7' }],
  'For the Men': ['Every file the men can open', { w: 'M40 13l11-3 10 37-11 3z', n: 'M12 9h12v41H12z', y: 'M24 14h12v36H24z', g: 'M48 20l4-1', k: 'M28 22h4M28 27h4' }]
};

/* ---------- shared pieces ---------- */
function pgEach(sel, fn, root) { [].forEach.call((root || app).querySelectorAll(sel), fn); }
function pgBtn(t, attr, look) { return '<button type="button" class="pgb' + (look ? ' ' + look : '') + '" ' + (attr || '') + '>' + t + '</button>'; }
function pgChip(t, look) { return '<span class="pgc ' + (look || '') + '">' + t + '</span>'; }
/* figs: [number, label, tone]. tone g is on track, r needs attention. */
function pgHead(art, t, sub, figs, acts) {
  var a = PGA[art];
  return '<header class="pgh"><div class="pga" style="background:' + a[0] + '">' + a[1] + '</div><div class="pgt"><h1>' + t + '</h1><p>' + sub + '</p></div>' +
    ((figs && figs.length) || acts ? '<div class="pgx">' + (figs || []).map(function (f) { return '<div class="pgf ' + (f[2] || '') + '"><b>' + f[0] + '</b><span>' + f[1] + '</span></div>'; }).join('') + (acts || '') + '</div>' : '') + '</header>';
}
function pgPage(h) { app.innerHTML = '<div class="pgw">' + h + '</div>'; bindRtabs(); }
function pgLoad(art, t, sub) { pgPage(pgHead(art, t, sub) + '<section class="pgcard pgload"><div><span class="spin"></span> Loading...</div></section>'); }
function pgFail(e) { var c = app.querySelector('.pgload'); if (c) c.innerHTML = '<div class="err" role="alert" style="margin:0">' + ppEsc(e.message || e) + '</div>'; }
function pgBox(t, x) { return '<div class="pgq">' + (t ? '<b>' + t + '</b>' : '') + x + '</div>'; }
function pgAgo(t) { if (!t) return ''; var m = Math.max(1, Math.round((Date.now() - t) / 6e4)); if (m < 60) return m + ' min'; var h = Math.round(m / 60); if (h < 24) return h + (h === 1 ? ' hour' : ' hours'); h = Math.round(h / 24); return h + (h === 1 ? ' day' : ' days'); }
/* two taps for anything that emails a man or can't be taken back */
function pgSure(b, ask, go) { b.onclick = function () { if (!b.dataset.sure) { var was = b.textContent; b.dataset.sure = 1; b.textContent = ask; setTimeout(function () { if (b.dataset.sure) { b.dataset.sure = ''; b.textContent = was; } }, 5000); return; } b.dataset.sure = ''; go(b); }; }
function pgRow(x) { return '<button type="button" class="pgli' + (x.on ? ' on' : '') + '" ' + x.attr + (x.on ? ' aria-current="true"' : '') + '><span><b>' + ppEsc(x.t) + '</b><small>' + x.s + '</small></span>' + x.c + '</button>'; }
/* on a phone the list sits on top, so bring the chosen man into view */
function pgShow(id) { if (window.matchMedia('(max-width:760px)').matches) { var e = document.getElementById(id); if (e) e.scrollIntoView({ block: 'start' }); } }

/* small illustrated cards at the bottom of every page except the dashboard: back to the dashboard, then the other pages in this section */
function qlDraw() {
  var el = document.getElementById('qlinks'); if (!el || !WHO) return;
  var cur = navCur(), map = navMap(), g = map.filter(function (g) { return g[2].some(function (p) { return p[0] === cur; }); })[0], h = '';
  if (g && cur !== 'db') {
    var list = [map[0][2][0]].concat(g[2].filter(function (p) { return p[0] !== cur && p[0] !== 'db'; }));
    h = '<h2>' + (list.length > 1 ? 'More in ' + g[1] : 'Keep going') + '</h2><div class="qlg">' + list.map(function (p, i) {
      var q = PGQ[p[1]] || ['', {}], a = q[1], pth = function (d, f, s, w) { return d ? '<path d="' + d + '"' + (f ? ' fill="' + f + '"' : '') + ' stroke="' + s + '" stroke-width="' + w + '"/>' : ''; };
      var inner = '<span class="qla" style="background:' + (i % 2 ? '#e0f4ef' : '#fff4d6') + '"><svg width="72" height="56" viewBox="0 0 72 56" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + pth(a.w, '#fff', '#14110f', 2) + pth(a.n, '#0f6b58', '#14110f', 2) + pth(a.y, '#ffbb00', '#14110f', 2) + pth(a.g, '', '#c3bcb1', 3) + pth(a.l, '', '#0f6b58', 3) + pth(a.k, '', '#14110f', 2) + '</svg></span><span class="qlt"><b>' + p[1] + '</b><small>' + q[0] + '</small></span>';
      return p[3] ? '<a class="qlc" href="' + p[3] + '"' + (p[4] ? ' target="_blank" rel="noopener"' : '') + '>' + inner + '</a>' : '<button type="button" class="qlc" data-nav="' + p[0] + '">' + inner + '</button>';
    }).join('') + '</div>';
  }
  if (el.dataset.h !== h) { el.innerHTML = h; el.dataset.h = h; } el.hidden = !h;
}

/* ================= Attendance: all four days in one view ================= */
var AT_LBL = { P: ['Present', '#0f6b58', '#fff'], L: ['Late', '#ffbb00', '#14110f'], E: ['Left early', '#545455', '#fff'], A: ['Absent', '#9c2b2b', '#fff'] };
var ATG = {}, ATMSG = '';
function atToday() { return new Date().toLocaleDateString('en-CA', { timeZone: 'America/Indiana/Indianapolis' }); }
function atView() {
  pgLoad('room', 'Attendance', 'All four days in one view. Tap once and it saves.'); ATG = {}; ATMSG = '';
  var ds = (coNow() || {}).days || [], t = atToday();
  if (!ATD) { var i = ds.findIndex(function (x) { return x >= t; }); ATD = i >= 0 ? i + 1 : ds.length || 4; }
  var get = function (n) { return ppCall('aAttGet', [K, n]).then(function (r) { ATG[n] = r; if (TAB === 'at' && ATG[ATD]) atDraw(); return r; }); };
  get(ATD).then(function (r) { r.days.forEach(function (x) { if (x.n !== ATD) get(x.n).catch(function () { ATG[x.n] = { bad: true }; atDraw(); }); }); }).catch(pgFail);
}
function atDraw() {
  var r = ATG[ATD], c = r.counts, left = r.total - c.P - c.L - c.E - c.A, ds = (coNow() || {}).days || [], today = ds.indexOf(atToday()) + 1, need = 3, me = WHO && WHO.personal;
  var short = function (l) { return String(l).split(' | ')[0]; }, date = function (l) { return String(l).split(' | ')[1] || ''; }, all = r.days.every(function (d) { return ATG[d.n]; });
  var mark = function (n, i, m) { var g = ATG[n]; if (!g || g.bad) return null; var x = g.men[i] && g.men[i].email === m.email ? g.men[i] : g.men.filter(function (y) { return y.email === m.email; })[0]; return x || null; };
  var h = pgHead('room', 'Attendance', 'All four days in one view. Tap once and it saves.', [[c.P + c.L + (today === ATD ? 0 : c.E) + ' of ' + r.total, today === ATD ? 'here now' : 'came ' + short(r.label), 'g'], [left, 'not marked', '']], left && me ? pgBtn('Mark All Present', 'id="atall"', 'gold') : '');
  if (ATMSG) h += ATMSG; ATMSG = '';
  if (!me) h += '<div class="err" style="margin:0">Taking attendance needs your personal facilitator key.</div>';
  h += '<section class="pgcard"><div class="pgscroll"><table class="att"><thead><tr><th scope="col">Participant</th>' + r.days.map(function (d) {
    return '<th scope="col" class="' + (d.n === ATD ? 'now' : 'oth') + '">' + (d.n === ATD ? '<span aria-current="true">' + short(d.label) + (d.n === today ? ', today' : '') + '</span>' : '<button type="button" data-atd="' + d.n + '" aria-label="Mark ' + short(d.label) + '">' + short(d.label) + '</button>') + '<small>' + ppEsc(date(d.label)) + '</small></th>'; }).join('') + '<th scope="col">Can reach ' + need + ' of 4</th></tr></thead><tbody>' +
    r.men.map(function (m, i) {
      var abs = 0, marks = r.days.map(function (d) { var x = mark(d.n, i, m); if (x && x.mark === 'A') abs++; return x; }); if (!all) abs = m.abs;
      return '<tr><th scope="row">' + ppEsc(m.name) + (m.mark && m.by ? '<small>Marked by ' + ppEsc(m.by) + '</small>' : '') + '</th>' + r.days.map(function (d, j) {
        var x = marks[j], k = x && x.mark, L = AT_LBL[k];
        if (d.n !== ATD) return '<td class="oth" data-l="' + short(d.label) + '">' + (!ATG[d.n] ? '<span class="spin" style="width:16px;height:16px"></span>' : ATG[d.n].bad ? 'Try again' : L ? '<span class="atk" style="background:' + L[1] + ';color:' + L[2] + '">' + L[0] + '</span>' : '<span class="atk none">Not marked</span>') + '</td>';
        return '<td class="now"><div class="atb" role="group" aria-label="' + ppEsc(m.name) + ', ' + short(d.label) + '">' + ['P', 'L', 'E', 'A'].map(function (q) { var on = k === q, Q = AT_LBL[q]; return '<button type="button" data-atm="' + i + '|' + q + '" aria-pressed="' + on + '"' + (on ? ' style="background:' + Q[1] + ';border-color:' + Q[1] + ';color:' + Q[2] + '"' : '') + '>' + Q[0] + '</button>'; }).join('') + '</div></td>';
      }).join('') + '<td data-l="Can reach ' + need + ' of 4">' + (abs > 4 - need ? pgChip('Can\u2019t reach ' + need, 'r') : abs === 4 - need ? pgChip('No room to miss', 'y') : pgChip('On track', 'g')) + '</td></tr>';
    }).join('') + '</tbody></table></div><p class="pgn">Tap a day at the top to mark that day. Tap a chosen mark again to clear it. Late and Left early count as attended.' + (r.enrolled > r.total ? ' This list shows the ' + r.total + ' men still active. Reports divide by all ' + r.enrolled + ' enrolled.' : '') + (r.last && r.last.by && r.last.at ? ' Last saved by ' + ppEsc(r.last.by) + ' at ' + new Date(r.last.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.' : '') + '</p></section>';
  var f = document.activeElement, keep = f && f.getAttribute && f.getAttribute('data-atm'), y = scrollY; pgPage(h); scrollTo(0, y); if (keep) { f = app.querySelector('[data-atm="' + keep + '"]'); if (f) f.focus({ preventScroll: true }); }
  pgEach('[data-atd]', function (b) { b.onclick = function () { ATD = +b.getAttribute('data-atd'); if (ATG[ATD] && !ATG[ATD].bad) atDraw(); else atView(); }; });
  var bad = function (e) { ATMSG = '<div class="err" role="alert" style="margin:0">' + ppEsc(e.message) + '</div>'; if (TAB === 'at') atDraw(); };
  var ab = document.getElementById('atall'); if (ab) ab.onclick = function () { ab.disabled = true; ab.textContent = 'Marking...'; ppCall('aAttAll', [K, r.n]).then(function () { return ppCall('aAttGet', [K, r.n]); }).then(function (x) { ATG[r.n] = x; if (TAB === 'at') atDraw(); }).catch(bad); };
  pgEach('[data-atm]', function (b) { b.onclick = function () {
    var a = b.getAttribute('data-atm').split('|'), m = r.men[+a[0]], prev = m.mark, was = m.by, k = prev === a[1] ? '' : a[1];
    var set = function (from, to) { if (from) r.counts[from]--; if (to) r.counts[to]++; m.mark = to; if (from === 'A') m.abs--; if (to === 'A') m.abs++; };
    set(prev, k); m.by = WHO ? WHO.first : ''; atDraw();
    ppCall('aAttSet', [K, r.n, m.email, k]).then(function () { r.last = { by: WHO ? WHO.first : '', at: Date.now() }; }).catch(function (e) { set(k, prev); m.by = was; bad(e); });
  }; });
}

/* ================= Proof Packets: list, his piece, what to look for ================= */
/* PKW: pieces waiting, oldest first ({ id, k, at }). PKP: the piece on screen. */
var PKW = null, PKP = null, PKSEQ = 0, PKMSG = '';
function pkMen() { return LIST.filter(function (m) { return !/\(test\)/i.test(m.name); }); }
function pkQueue() { return PKW || LIST.reduce(function (a, m) { for (var i = 0; i < m.counts.submitted; i++) a.push({ id: m.id, k: null, at: 0 }); return a; }, []); }
function pkView() {
  pgLoad('packet', 'Proof Packets', 'Oldest first. Approve one and the next one opens.');
  Promise.all([ppCall('aPkWait', [K]).catch(function () { return null; }), ppCall('aList', [K])]).then(function (r) {
    PKW = r[0]; LIST = r[1]; if (TAB !== 'pp') return;
    if (!SEL || !LIST.some(function (m) { return m.id === SEL; })) { var q = pkQueue()[0]; SEL = q ? q.id : (pkMen()[0] || LIST[0] || {}).id || null; PKP = q ? q.k : null; } else PKP = (pkQueue().filter(function (q) { return q.id === SEL; })[0] || {}).k || null;
    pkDraw(); pkOpen();
  }).catch(pgFail);
}
function pkDraw() {
  var Q = pkQueue(), first = {}, men = pkMen(), ok = men.reduce(function (a, m) { return a + m.counts.approved; }, 0); Q.forEach(function (q, i) { if (!first[q.id]) first[q.id] = { q: q, i: i }; });
  var L = LIST.slice().sort(function (a, b) { var x = first[a.id], y = first[b.id]; return x && y ? x.i - y.i : x ? -1 : y ? 1 : a.name.localeCompare(b.name); });
  var h = pgHead('packet', 'Proof Packets', 'Oldest first. Approve one and the next one opens.', [[Q.length, 'waiting', Q.length ? '' : 'g'], [ok + ' of ' + men.length * PP_PIECES.length, 'approved', 'g']], Q.length ? pgBtn('Next Piece', 'id="pknext"', 'gold') : '') +
    '<div class="pg3"><nav class="pglist" aria-label="Participants">' + L.map(function (m) { var f = first[m.id], n = m.counts.submitted; return pgRow({ on: m.id === SEL, attr: 'data-pk="' + m.id + '"', t: m.name, s: f ? (f.q.k ? ppEsc(PNAME[f.q.k]) + ', ' + pgAgo(f.q.at) : n + ' waiting') : m.counts.changes ? m.counts.changes + ' sent back' : m.built ? 'Packet built' : 'Nothing waiting', c: n ? pgChip(n, 'gold') : pgChip(m.counts.approved + ' of ' + PP_PIECES.length, m.counts.approved === PP_PIECES.length ? 'g' : 'n') }); }).join('') + '</nav>' +
    '<section class="pgcard pgmain" id="panel" aria-live="polite"><div><span class="spin"></span> Loading...</div></section><aside class="pgcard pgside" id="pkside"></aside></div>';
  var y = scrollY, n = app.querySelector('.pglist'), ls = n ? n.scrollTop : 0; pgPage(h); scrollTo(0, y); app.querySelector('.pglist').scrollTop = ls;
  pgEach('[data-pk]', function (b) { b.onclick = function () { pkGo(b.getAttribute('data-pk'), null); }; });
  var nx = document.getElementById('pknext'); if (nx) nx.onclick = function () { pkNext(true); };
}
function pkGo(id, k) { PKMSG = ''; if (id !== SEL) flush(SEL); var same = id === SEL && MAN && MAN.pk === id; SEL = id; PKP = k || (pkQueue().filter(function (q) { return q.id === id; })[0] || {}).k || null; pkDraw(); if (same) pkMan(); else pkOpen(); pgShow('panel'); }
/* the next piece waiting after the one on screen */
function pkNext(skip) {
  var Q = pkQueue(), i = -1; Q.forEach(function (q, j) { if (q.id === SEL && q.k === PKP) i = j; });
  var q = Q[skip ? (i + 1) % Q.length : 0]; if (!q) return false; pkGo(q.id, q.k); return true;
}
function pkOpen() {
  var P = document.getElementById('panel'), n = ++PKSEQ; if (!SEL) { P.innerHTML = '<p>No one is on this roster yet.</p>'; document.getElementById('pkside').remove(); return; }
  ppCall('aGet', [K, SEL]).then(function (m) { if (n !== PKSEQ || TAB !== 'pp') return; MAN = m; MAN.pk = SEL; pkMan(); }).catch(function (e) { if (n === PKSEQ && document.getElementById('panel')) document.getElementById('panel').innerHTML = '<div class="err" style="margin:0">' + ppEsc(e.message) + '</div>'; });
}
function pkMan() {
  var P = document.getElementById('panel'), S = document.getElementById('pkside'), m = MAN, st = function (k) { return (m.pieces[k] || {}).status || 'todo'; }, all = PP_PIECES.every(function (p) { return st(p.k) === 'approved'; });
  if (!PKP) PKP = (PP_PIECES.filter(function (p) { return st(p.k) === 'submitted'; })[0] || PP_PIECES.filter(function (p) { return st(p.k) !== 'todo'; })[0] || PP_PIECES[0]).k;
  var p = PP_PIECES.filter(function (x) { return x.k === PKP; })[0], d = m.pieces[p.k] || { f: {}, files: [], status: 'todo', note: '' }, s = PP_STATUS[d.status];
  var h = '<div class="pkh"><h2>' + ppEsc((m.first + ' ' + m.last).trim()) + ': ' + p.name + '</h2><span class="tag" style="background:' + s[1] + ';color:' + s[2] + '">' + s[0] + '</span></div><div class="pks" role="group" aria-label="His eight pieces">' +
    PP_PIECES.map(function (x, i) { var t = PP_STATUS[st(x.k)]; return '<button type="button" data-pkp="' + x.k + '" class="s-' + st(x.k) + '" aria-pressed="' + (x.k === p.k) + '" title="' + x.name + ': ' + t[0] + '"><span class="vh">' + x.name + ', ' + t[0] + '</span><span aria-hidden="true">' + (i + 1) + '</span></button>'; }).join('') + '</div>' + PKMSG;
  if (d.status === 'todo') h += '<p style="margin:0">Not started yet.</p>';
  else {
    h += p.fields.map(function (f) { var v = (d.f || {})[f[0]]; return v ? pgBox(ppEsc(f[1]), f[2] === 'url' ? '<a href="' + ppEsc(v) + '" target="_blank" rel="noopener">' + ppEsc(v) + '</a>' : ppEsc(v)) : ''; }).join('');
    if (d.files.length) h += '<div class="pgfiles">' + d.files.map(function (f) { return '<div><span>' + ppEsc(f.name) + '</span>' + pgBtn('Open', 'data-open="' + f.id + '" aria-label="Open ' + ppEsc(f.name) + '"') + '</div>'; }).join('') + '</div>';
    h += '<div><label for="pkn" class="pgl">Your note</label><textarea id="pkn" class="pgta" placeholder="Short and specific. Needed when you request changes.">' + ppEsc(d.note || '') + '</textarea></div><div class="pgacts">' +
      (d.status === 'approved' ? pgBtn('Reopen', 'data-rv="reopen"') : pgBtn('Approve', 'data-rv="approve"', 'gold') + pgBtn('Request Changes', 'data-rv="changes"')) + '<span id="pkm" role="status"></span></div>';
  }
  P.innerHTML = h;
  S.innerHTML = '<h2>What to look for</h2><ul class="pgck">' + STD[p.k].map(function (x, i) { return '<li><label><input type="checkbox"><span>' + x + '</span></label></li>'; }).join('') + '</ul><div class="pgsec"><h2>His packet</h2><p>' + (m.built ? 'Built ' + new Date(m.built.at).toLocaleDateString([], { month: 'short', day: 'numeric' }) + '.' : all ? 'All eight are approved. Build it now.' : 'Builds when all eight are approved.') + '</p><div class="pgacts">' +
    (all ? pgBtn(m.built ? 'Rebuild' : 'Build Packet', 'id="bd"', m.built ? '' : 'gold') : '') + (DIRTY[SEL] ? pgBtn('Email Update', 'id="nt"') : '') + pgBtn('Reset', 'id="rs"', 'ox') + '</div><div id="bmsg" role="status"></div></div>';
  pgEach('[data-pkp]', function (b) { b.onclick = function () { PKMSG = ''; PKP = b.getAttribute('data-pkp'); pkMan(); var f = app.querySelector('[data-pkp="' + PKP + '"]'); if (f) f.focus(); }; });
  pgEach('[data-open]', function (b) { b.onclick = function () { b.textContent = 'Opening...'; ppCall('aFile', [K, SEL, b.getAttribute('data-open')]).then(function (f) { ppDownload(f); b.textContent = 'Open'; }).catch(function () { b.textContent = 'Try Again'; }); }; }, P);
  pgEach('[data-rv]', function (b) { b.onclick = function () { pkReview(b, p, b.getAttribute('data-rv')); }; }, P);
  var nt = document.getElementById('nt'); if (nt) nt.onclick = function () { flush(SEL); nt.textContent = 'Sent'; nt.disabled = true; };
  pgSure(document.getElementById('rs'), 'Tap to erase', function (b) { b.disabled = true; ppCall('aReset', [K, SEL]).then(function () { delete DIRTY[SEL]; pkView(); }).catch(function (e) { b.disabled = false; document.getElementById('bmsg').textContent = e.message; }); });
  var bd = document.getElementById('bd'); if (bd) bd.onclick = function () {
    var g = document.getElementById('bmsg'); bd.disabled = true; g.innerHTML = '<span class="spin"></span> Building PDFs and posts, about 20 seconds...';
    ppCall('aBuild', [K, SEL]).then(function (x) { MAN.built = x; pkCount(); pkDraw(); pkMan(); }).catch(function (e) { g.innerHTML = '<span class="pgbad">' + ppEsc(e.message) + '</span>'; bd.disabled = false; });
  };
}
/* keep the list and the menu number right without asking the server again */
function pkCount() {
  var c = { todo: 0, draft: 0, submitted: 0, approved: 0, changes: 0 }; PP_PIECES.forEach(function (p) { c[(MAN.pieces[p.k] || {}).status || 'todo']++; });
  LIST.forEach(function (m) { if (m.id === MAN.pk) { m.counts = c; m.built = !!MAN.built; } });
}
function pkReview(b, p, dec) {
  var n = document.getElementById('pkn'), note = n.value.trim(), g = document.getElementById('pkm'), id = SEL;
  if (dec === 'changes' && !note) { n.focus(); n.classList.add('bad'); g.innerHTML = '<span class="pgbad">Add a short note first.</span>'; return; }
  var last = dec === 'approve' && PP_PIECES.filter(function (x) { return (MAN.pieces[x.k] || {}).status !== 'approved'; }).length === 1, who = MAN;
  pgEach('[data-rv]', function (x) { x.disabled = true; }); g.innerHTML = '<span class="spin"></span> ' + (last ? 'Approving and building his packet...' : 'Saving...');
  ppCall('aReview', [K, id, p.k, dec, note]).then(function (r) {
    who.pieces[p.k] = r; if (dec === 'approve') DIRTY[id] = true; if (last) delete DIRTY[id];
    if (PKW) PKW = PKW.filter(function (q) { return !(q.id === id && q.k === p.k); });
    if (TAB !== 'pp' || MAN !== who) return; pkCount(); railDraw();
    var ok = '<div class="ok" role="status" style="margin:0">' + ppEsc(who.first) + '\u2019s \u201c' + p.name + '\u201d is ' + (dec === 'approve' ? 'approved.' : dec === 'changes' ? 'back with him, with your note.' : 'open again.') + '</div>';
    if (dec === 'reopen' || !pkQueue().length) { if (last) { MAN = null; } PKMSG = ok; pkDraw(); if (MAN) pkMan(); else pkOpen(); return; }
    var q = pkQueue()[0]; if (q.id !== id) flush(id); if (last) MAN = null; SEL = q.id; PKP = q.k; PKMSG = ok; pkDraw(); if (MAN && MAN.pk === SEL) pkMan(); else pkOpen(); pgShow('panel');
  }).catch(function (e) { pgEach('[data-rv]', function (x) { x.disabled = false; }); g.innerHTML = '<span class="pgbad">' + ppEsc(e.message) + '</span>'; });
}

/* ================= Check-Ins: list, his check-in with the screenshot, his week ================= */
var QSEL = null, QIMG = {}, QMSG = '', QDONE = 0;
function qKey(x) { return x.id + '|' + x.day; }
function qDay(x) { return new Date(x.day + 'T12:00:00Z').toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric', timeZone: 'UTC' }); }
function qView() {
  pgLoad('check', 'Check-Ins', 'Verify before the 8 PM board update.'); QMSG = ''; QDONE = 0;
  ppCall('aQueue', [K]).then(function (q) { QUEUE = q; if (TAB !== 'ch') return; if (!q.some(function (x) { return qKey(x) === QSEL; })) QSEL = q[0] ? qKey(q[0]) : null; qDraw(); }).catch(pgFail);
  ppCall('aDash', [K]).then(function (d) { DB = d; if (TAB === 'ch') qWeek(); }).catch(function () {});
}
function qDraw() {
  var clean = QUEUE.filter(function (x) { return !x.flags.length; });
  var h = pgHead('check', 'Check-Ins', 'Verify before the 8 PM board update.', [[QUEUE.length, 'to verify', QUEUE.length ? '' : 'g'], [clean.length, 'with no flags', 'g']], clean.length ? pgBtn('Verify Clean', 'id="vall"', 'gold') : '') + '<div id="vmsg" role="status">' + QMSG + '</div>';
  h += QUEUE.length ? '<div class="pg3"><nav class="pglist" aria-label="Check-ins to verify">' + QUEUE.map(function (x) { return pgRow({ on: qKey(x) === QSEL, attr: 'data-q="' + ppEsc(qKey(x)) + '"', t: x.name, s: qDay(x).replace(/^\w+, /, '') + ', ' + new Date(x.c.at).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }), c: x.flags.length ? pgChip('Look', 'gold') : pgChip('Clean', 'g') }); }).join('') + '</nav><section class="pgcard pgmain" id="qmain"></section><aside class="pgcard pgside" id="qside"></aside></div>' : '<section class="pgcard"><h2>All caught up</h2><p style="margin:0">Nothing to verify right now. New check-ins show up here as the men send them.</p></section>';
  var y = scrollY; pgPage(h); scrollTo(0, y); QMSG = '';
  pgEach('[data-q]', function (b) { b.onclick = function () { QSEL = b.getAttribute('data-q'); qDraw(); pgShow('qmain'); }; });
  var va = document.getElementById('vall'); if (va) va.onclick = function () {
    va.disabled = true; var list = clean.slice(), n = 0, g = document.getElementById('vmsg'), next = function () { if (!list.length) { QMSG = '<div class="ok" style="margin:0">Verified ' + n + '.</div>'; if (TAB === 'ch') { QSEL = QUEUE[0] ? qKey(QUEUE[0]) : null; qDraw(); } return; } var x = list.shift(); g.innerHTML = '<div class="notice"><span class="spin"></span> Verifying ' + (n + 1) + ' of ' + clean.length + '...</div>'; ppCall('aVerify', [K, x.id, x.day, 'verify', '']).then(function () { n++; QUEUE = QUEUE.filter(function (y) { return y !== x; }); next(); }).catch(function (e) { va.disabled = false; g.innerHTML = '<div class="err" style="margin:0">Verified ' + n + ', then stopped: ' + ppEsc(e.message) + '</div>'; }); }; next();
  };
  if (QUEUE.length) { qShow(); qWeek(); }
}
function qShow() {
  var x = QUEUE.filter(function (y) { return qKey(y) === QSEL; })[0], c = x.c, M = document.getElementById('qmain'), did = [], e = ppEsc;
  if (c.rest) did.push('Rest day'); else {
    did.push((c.modules || 0) + ' module' + (c.modules == 1 ? '' : 's')); (c.courses || []).forEach(function (k) { did.push('Finished course: ' + e(k)); });
    if (c.lab23) did.push('Lab 2.3'); if (c.lab24) did.push('Lab 2.4'); if (c.gemini) did.push('Gemini lab'); if (c.asst) did.push('Own assistant (optional lab)'); if (c.helped) did.push('Helped ' + e(c.helped)); if (c.cert) did.push('Google certificate' + (c.certLink ? ': <a href="' + e(c.certLink) + '" target="_blank" rel="noopener">link</a>' : ''));
  }
  var pic = (c.files || []).filter(function (f) { return /\.(png|jpe?g|gif|webp|heic)$/i.test(f.name) || /^image\//.test(f.mime || ''); })[0], rest = (c.files || []).filter(function (f) { return f !== pic; });
  var txt = pgBox('Finished', did.join('<br>')) + (c.takeaway ? pgBox('Takeaway', e(c.takeaway)) : '') + (c.stuck ? pgBox('Stuck', e(c.stuck)) : '') + (c.link ? pgBox('Proof link', '<a href="' + e(c.link) + '" target="_blank" rel="noopener">' + e(c.link) + '</a>') : '');
  M.innerHTML = '<div class="pkh"><h2>' + e(x.name) + ', ' + qDay(x) + '</h2>' + pgChip('+' + (c.points || 0) + ' points', 'n') + '</div>' + (x.flags.length ? '<div class="err" style="margin:0"><b>Check:</b> ' + x.flags.map(e).join('; ') + '</div>' : '') +
    (pic ? '<div class="qtwo"><button type="button" class="qpic" id="qpic" aria-label="Open his screenshot, ' + e(pic.name) + '"><span class="spin"></span></button><div>' + txt + '</div></div>' : txt) +
    (rest.length ? '<div class="pgfiles">' + rest.map(function (f) { return '<div><span>' + e(f.name) + '</span>' + pgBtn('Open', 'data-qf="' + f.id + '" aria-label="Open ' + e(f.name) + '"') + '</div>'; }).join('') + '</div>' : '') +
    '<div><label for="qn" class="pgl">Your note</label><textarea id="qn" class="pgta" placeholder="Short and specific. Needed when you send it back."></textarea></div><div class="pgacts">' + pgBtn('Verify', 'data-qv="verify"', 'gold') + pgBtn('Send Back', 'data-qv="fix"') + '<span id="qm" role="status"></span></div>';
  pgEach('[data-qf]', function (b) { b.onclick = function () { b.textContent = 'Opening...'; ppCall('aChFile', [K, x.id, b.getAttribute('data-qf')]).then(function (f) { ppDownload(f); b.textContent = 'Open'; }).catch(function () { b.textContent = 'Try Again'; }); }; }, M);
  if (pic) {
    var B = document.getElementById('qpic'), put = function (f) { if (QSEL !== qKey(x) || !document.body.contains(B)) return; B.innerHTML = /^image\/(png|jpe?g|gif|webp)$/.test(f.mime) ? '<img alt="" src="data:' + f.mime + ';base64,' + f.b64 + '">' : '<span>Open ' + e(f.name) + '</span>'; B.onclick = function () { ppDownload(f); }; };
    if (QIMG[pic.id]) put(QIMG[pic.id]); else ppCall('aChFile', [K, x.id, pic.id]).then(function (f) { QIMG[pic.id] = f; put(f); }).catch(function () { B.innerHTML = '<span>The screenshot did not load. Tap to try again.</span>'; B.onclick = qShow; });
  }
  pgEach('[data-qv]', function (b) { b.onclick = function () {
    var v = b.getAttribute('data-qv'), n = document.getElementById('qn'), note = n.value.trim(), g = document.getElementById('qm');
    if (v === 'fix' && !note) { n.focus(); n.classList.add('bad'); g.innerHTML = '<span class="pgbad">Add a short note first.</span>'; return; }
    pgEach('[data-qv]', function (y) { y.disabled = true; }); g.innerHTML = '<span class="spin"></span> Saving...';
    ppCall('aVerify', [K, x.id, x.day, v, note]).then(function () { var i = QUEUE.indexOf(x); QUEUE.splice(i, 1); if (TAB !== 'ch') return; if (QSEL === qKey(x)) { var nx = QUEUE[i] || QUEUE[0]; QSEL = nx ? qKey(nx) : null; } QMSG = '<div class="ok" style="margin:0">' + ppEsc(x.name) + '\u2019s check-in is ' + (v === 'verify' ? 'verified.' : 'back with him, with your note.') + '</div>'; qDraw(); pgShow('qmain'); })
      .catch(function (er) { pgEach('[data-qv]', function (y) { y.disabled = false; }); g.innerHTML = '<span class="pgbad">' + ppEsc(er.message) + '</span>'; });
  }; }, M);
}
function qWeek() {
  var S = document.getElementById('qside'), x = QUEUE.filter(function (y) { return qKey(y) === QSEL; })[0]; if (!S || !x) return;
  var b = DB && (DB.board || []).filter(function (y) { return y.name === x.name; })[0], m = LIST.filter(function (y) { return y.id === x.id; })[0], more = QUEUE.filter(function (y) { return y.id === x.id; }).length;
  var li = function (t, v) { return '<li><span>' + t + '</span><b>' + v + '</b></li>'; };
  S.innerHTML = '<h2>His progress</h2><ul class="pgkv">' + (b ? li('Streak', b.streak + (b.streak === 1 ? ' day' : ' days')) + li('Points', b.points) + li('Google courses', b.courses + ' of ' + (DB.courseTotal || 8)) : DB ? '' : '<li><span class="spin"></span></li>') + (m ? li('Proof Packet', m.counts.approved + ' of ' + PP_PIECES.length) : '') + li('Waiting', more) + '</ul>';
}

/* ================= Scorecards: list, his ratings, his proof ================= */
var SCN = { 1: 'Picks the right tool', 2: 'Writes a clear prompt', 3: 'Checks AI\u2019s answer', 4: 'Builds something useful', 5: 'Uses AI responsibly', 6: 'Explains his work' };
function scSub() { return ppCoText(coNow()).selfOpen ? 'Score each man against the proof he named.' : 'Self-checks open ' + ppCoText(coNow()).selfOpens + '.'; }
function scList() {
  pgLoad('score', 'Scorecards', scSub());
  ppCall('aScList', [K]).then(function (l) { SCL = l; if (TAB !== 'sc') return; if (!SCS || !l.some(function (m) { return m.id === SCS; })) SCS = (l.filter(function (m) { return m.self && !m.mine && !m.released && !m.cleared; })[0] || l.filter(function (m) { return !m.cleared && !/\(test\)/i.test(m.name); })[0] || l[0] || {}).id || null; scNav(); }).catch(pgFail);
}
function scNav() {
  var men = SCL.filter(function (m) { return !/\(test\)/i.test(m.name) && !m.cleared; }), rel = men.filter(function (m) { return m.released; }).length;
  var rank = function (m) { return m.cleared ? 5 : m.released ? 4 : m.mine ? 2 : m.self ? 0 : 3; }, L = SCL.slice().sort(function (a, b) { return rank(a) - rank(b) || a.name.localeCompare(b.name); });
  pgPage(pgHead('score', 'Scorecards', scSub(), [[men.length - rel, 'to finish', men.length - rel ? '' : 'g'], [rel, 'released', 'g']], '<span id="scact"></span>') + '<div class="pg3"><nav class="pglist" aria-label="Participants">' + L.map(function (m) {
    var t = m.cleared ? ['Cleared', 'r'] : m.released ? ['Released', 'g'] : m.mine ? ['You scored', 'n'] : m.self ? ['Ready', 'gold'] : ['Waiting', 'n'];
    return pgRow({ on: m.id === SCS, attr: 'data-sc="' + m.id + '"', t: m.name, s: (m.cleared ? 'No self-check' : m.self ? 'Self-check is in' : 'No self-check yet') + ', ' + m.scorers + (m.scorers === 1 ? ' scorer' : ' scorers'), c: pgChip(t[0], t[1]) }); }).join('') + '</nav><section class="pgcard pgmain" id="panel" aria-live="polite"></section><aside class="pgcard pgside" id="scside"></aside></div>');
  pgEach('[data-sc]', function (b) { b.onclick = function () { SCS = b.getAttribute('data-sc'); pgEach('[data-sc]', function (x) { var on = x === b; x.classList.toggle('on', on); if (on) x.setAttribute('aria-current', 'true'); else x.removeAttribute('aria-current'); }); scOpen(); pgShow('panel'); }; });
  if (SCS) scOpen(); else document.getElementById('panel').innerHTML = '<p>No one is on this roster yet.</p>';
}
function scOpen() {
  var P = document.getElementById('panel'), id = SCS; P.innerHTML = '<div><span class="spin"></span> Loading...</div>'; document.getElementById('scact').innerHTML = ''; document.getElementById('scside').innerHTML = '';
  ppCall('aScGet', [K, id]).then(function (m) { if (id !== SCS || TAB !== 'sc') return; SCM = m; scCard(); }).catch(function (e) { if (id === SCS && TAB === 'sc') P.innerHTML = '<div class="err" style="margin:0">' + ppEsc(e.message) + '</div>'; });
}
function scCard() {
  var m = SCM, me = m.me, self = m.self || { r: {}, proof: {}, why: {} }, R = m.results, mine = (me.email && m.scores[me.email] && m.scores[me.email].s) || {}, e = ppEsc, P = document.getElementById('panel'), S = document.getElementById('scside'), A = document.getElementById('scact');
  var others = Object.keys(m.scores).filter(function (x) { return x !== me.email; }).map(function (x) { return m.scores[x]; }), full = e((m.first + ' ' + m.last).trim());
  var bad = function (g) { return function (x) { g.innerHTML = '<span class="pgbad">' + e(x.message) + '</span>'; }; };
  if (m.cleared) {
    S.innerHTML = '<h2>His proof</h2><button type="button" class="dbmore" id="scpp">Open Proof Packet</button>';
    P.innerHTML = '<div class="pkh"><h2>' + full + '</h2>' + pgChip('Cleared', 'r') + '</div><p style="margin:0">Cleared ' + new Date(m.cleared.at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + (m.cleared.by ? ' by ' + e(m.cleared.by) : '') + '. He did not do his self-check, so he is off the scoring list. If he submits it later, he comes back on his own.</p><div class="pgacts">' + pgBtn('Restore Scorecard', 'id="scrst"' + (me.personal ? '' : ' disabled')) + '<span id="scmsg" role="status"></span></div>';
    document.getElementById('scrst').onclick = function () { var g = document.getElementById('scmsg'); g.innerHTML = '<span class="spin"></span> Restoring...'; ppCall('aScClear', [K, SCS, false]).then(scList).catch(bad(g)); };
    scPacket(); return;
  }
  var rate = function (c, cur, dis) { return '<div class="scb" role="group" aria-label="' + SCN[c] + '">' + [1, 2, 3, 4].map(function (x) { return '<button type="button" data-s="' + c + ':' + x + '" aria-pressed="' + (+cur === x) + '"' + (dis ? ' disabled' : '') + '>' + x + '</button>'; }).join('') + '</div>'; };
  var h = '<div class="pkh"><h2>' + full + '</h2>' + (m.released ? pgChip('Released', 'g') : mine && Object.keys(mine).length ? pgChip('You scored', 'n') : '') + '</div>';
  if (!me.personal) h += '<div class="err" style="margin:0">You are signed in with the shared key. Sign out and use your personal key to score.</div>';
  if (!m.self || !m.self.submitted) h += '<div class="notice" style="font-size:15px" id="sccw">He has not submitted his self-check yet' + (m.self ? ' (a draft is saved)' : '') + '. You can still score against his Proof Packet.' + (me.personal && !m.released ? ' <button type="button" class="dbmore" id="scclr">Clear Scorecard</button> if he will not do one.' : '') + '</div>';
  h += '<div class="scrows">' + COMPS.map(function (c) {
    var n = c[0], a = R.avg[n], gap = a != null && self.r[n] ? Math.round((a - self.r[n]) * 10) / 10 : null, why = self.why && self.why[n] ? '<small>He said: \u201c' + e(self.why[n]) + '\u201d</small>' : '', oth = '', cell, said = self.r[n] ? 'He said ' + self.r[n] : n === 5 ? '' : 'Not rated';
    if (n === 5) { cell = '<div class="scb two" role="group" aria-label="' + SCN[5] + '"><button type="button" data-e="pass" aria-pressed="' + (mine.c5 === 'pass') + '">Pass</button><button type="button" data-e="notyet" aria-pressed="' + (mine.c5 === 'notyet') + '">Not yet</button></div>'; oth = others.filter(function (o) { return o.s.c5; }).map(function (o) { return e(o.name) + ': ' + (o.s.c5 === 'pass' ? 'Pass' : 'Not yet'); }).join(', '); }
    else if (n === 6) {
      if (me.role === 'pitch') cell = rate(6, mine.c6);
      else if (me.role === 'lead' && me.personal) cell = '<div class="scp">' + m.facs.filter(function (x) { return x.role === 'pitch'; }).map(function (x) { var cur = (m.scores[x.email] && m.scores[x.email].s.c6) || ''; return '<div><span>' + e(x.name) + '</span><div class="scb" role="group" aria-label="' + e(x.name) + '\u2019s pitch score">' + [1, 2, 3, 4].map(function (v) { return '<button type="button" data-pj="' + e(x.email) + '" data-pv="' + v + '" aria-pressed="' + (+cur === v) + '">' + v + '</button>'; }).join('') + '</div></div>'; }).join('') + '<small id="pjmsg" role="status">Enter these from the paper sheet.</small></div>';
      else cell = '<small>Scored by Julius and Raymond</small>';
      oth = me.role === 'lead' ? '' : others.filter(function (o) { return o.role === 'pitch' && o.s.c6; }).map(function (o) { return e(o.name) + ': ' + o.s.c6; }).join(', ');
    } else { cell = rate(n, mine['c' + n], !me.personal); oth = others.filter(function (o) { return o.s['c' + n]; }).map(function (o) { return e(o.name) + ': ' + o.s['c' + n]; }).join(', '); }
    var avg = n === 5 ? (R.ethics === 'passed' ? 'Passed' : R.ethics === 'notyet' ? 'Not yet' : '') : a != null ? a.toFixed(1) : '';
    return '<div class="scrow"><div><b>' + SCN[n] + '</b><small>' + c[1] + '</small>' + why + '</div><div class="scr">' + (said ? '<span class="scsaid">' + said + '</span>' : '') + cell + (oth || avg || n === 6 ? '<small class="scavg">' + (oth ? oth + '. ' : '') + '<span' + (n === 6 ? ' id="pjavg"' : '') + '>' + (avg ? (n === 5 ? 'Gate: ' : 'Average ') + avg : '') + '</span>' + (gap != null && Math.abs(gap) >= 1 ? ' ' + pgChip((gap > 0 ? '+' : '') + gap + ' vs. his', 'r') : '') + '</small>' : '') + '</div></div>'; }).join('') + '</div>' +
    '<div><label for="scn" class="pgl">Note to him, shown with his results</label><textarea id="scn" class="pgta" placeholder="Short and specific. If you and he are a point or more apart, say why.">' + e(m.note) + '</textarea></div><div class="pgacts">' + pgBtn('Save My Scores', 'id="scsv"' + (me.personal ? '' : ' disabled')) + '<span id="scmsg" role="status"></span></div>';
  P.innerHTML = h;
  A.innerHTML = pgBtn(m.released ? 'Hide Results' : 'Release', 'id="screl"' + (me.personal ? '' : ' disabled'), m.released ? '' : 'gold');
  var seen = {}, proof = COMPS.map(function (c) { return c[0] === 5 ? 'rules' : self.proof[c[0]]; }).filter(function (k) { return k && !seen[k] && (seen[k] = 1); });
  S.innerHTML = '<h2>His proof</h2>' + (proof.length > 1 || (m.self && m.self.submitted) ? proof.map(function (k) { return pgBox('', '<b>' + PNAME[k] + '</b>' + (m.status[k] === 'approved' ? 'Approved' : (PP_STATUS[m.status[k]] || ['Not started'])[0])); }).join('') : '<p>He has not picked his proof yet.</p>') + '<button type="button" class="dbmore" id="scpp">Open Proof Packet</button>' +
    '<div class="pgsec"><h2>Results</h2><ul class="pgkv"><li><span>Overall</span><b>' + (R.overall != null ? R.overall.toFixed(1) : 'Not yet') + '</b></li><li><span>Responsible use</span><b>' + (R.ethics === 'passed' ? 'Passed' : R.ethics === 'notyet' ? 'Not yet' : 'Pending') + '</b></li></ul><p>' + (m.released ? 'Released. He can see his results.' : 'Release saves your scores and emails him that his results are ready.') + '</p></div>';
  scPacket();
  pgEach('[data-s]', function (b) { b.onclick = function () { var c = b.getAttribute('data-s').split(':')[0]; pgEach('[data-s^="' + c + ':"]', function (x) { x.setAttribute('aria-pressed', x === b); }); }; }, P);
  pgEach('[data-e]', function (b) { b.onclick = function () { pgEach('[data-e]', function (x) { x.setAttribute('aria-pressed', x === b); }); }; }, P);
  pgEach('[data-pj]', function (b) { b.onclick = function () {
    var em = b.getAttribute('data-pj'), on = b.getAttribute('aria-pressed') === 'true', v = on ? 0 : +b.getAttribute('data-pv'), pm = document.getElementById('pjmsg'); pm.innerHTML = '<span class="spin"></span> Saving...';
    ppCall('aScPitch', [K, SCS, em, v]).then(function (R2) { pgEach('[data-pj="' + em + '"]', function (x) { x.setAttribute('aria-pressed', !on && x === b); }); var av = document.getElementById('pjavg'); if (av) av.textContent = R2.avg[6] != null ? 'Average ' + R2.avg[6].toFixed(1) : ''; if (m.scores[em]) m.scores[em].s.c6 = v || ''; pm.textContent = 'Saved.'; }).catch(bad(pm));
  }; }, P);
  var got = function () { var o = {}; [1, 2, 3, 4, 6].forEach(function (c) { var b = P.querySelector('[data-s^="' + c + ':"][aria-pressed=true]'); if (b) o['c' + c] = +b.getAttribute('data-s').split(':')[1]; }); var x = P.querySelector('[data-e][aria-pressed=true]'); if (x) o.c5 = x.getAttribute('data-e'); return o; };
  var g = document.getElementById('scmsg'), save = function () { return ppCall('aScSave', [K, SCS, got(), document.getElementById('scn').value]); };
  document.getElementById('scsv').onclick = function () { var id = SCS; g.innerHTML = '<span class="spin"></span> Saving...'; save().then(function () { return ppCall('aScList', [K]); }).then(function (l) { SCL = l; if (TAB === 'sc' && SCS === id) { var y = scrollY; scNav(); scrollTo(0, y); } }).catch(bad(g)); };
  var rel = function (on) { g.innerHTML = '<span class="spin"></span> ' + (on ? 'Releasing...' : 'Hiding...'); document.getElementById('screl').disabled = true; save().then(function () { return ppCall('aRelease', [K, SCS, on]); }).then(scList).catch(function (x) { document.getElementById('screl').disabled = false; bad(g)(x); }); };
  if (m.released) document.getElementById('screl').onclick = function () { rel(false); }; else pgSure(document.getElementById('screl'), 'Email ' + m.first + '?', function () { rel(true); });
  var cb = document.getElementById('scclr'); if (cb) cb.onclick = function () {
    var w = document.getElementById('sccw'); w.innerHTML = '<b>Clear ' + e(m.first) + '\u2019s scorecard?</b> He comes off the scoring list. Nothing is deleted, and you can restore him anytime.<div class="pgacts" style="margin-top:10px">' + pgBtn('Yes, Clear', 'id="scyes"', 'ox') + pgBtn('Cancel', 'id="scno"') + '</div>';
    document.getElementById('scno').onclick = scCard; document.getElementById('scyes').onclick = function () { w.innerHTML = '<span class="spin"></span> Clearing...'; ppCall('aScClear', [K, SCS, true]).then(scList).catch(bad(w)); };
  };
}
function scPacket() { var b = document.getElementById('scpp'); if (b) b.onclick = function () { SEL = SCS; navGo('pp'); }; }
