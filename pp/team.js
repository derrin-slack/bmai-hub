/* BMAI Hub: program scorecard (Insights), Roster > Pods, and Roster > Team Tasks.
   Uses globals from review.html, fac-eval.js and roster.js: app, K, WHO, TAB, coNow, rtabs, bindRtabs, roNav, roPill, roLead, evModal, EVS, inRender, ppCall, ppEsc. */
var SCO = null, PD = null, PDD = 0, PDM = 'pods', PDS = null, PDMSG = '', PDQ = Promise.resolve();
function tmSigned(v) { return v == null ? '' : (v > 0 ? '+' + v : String(v)); }

/* ---------- program scorecard ---------- */
/* One list of rows, used on Insights and in the funder report. s: aScore, i: aInsights for the whole program. */
function scoRows(s, i) {
  var c = i.cred || {}, g = s.goals, n = s.enrolled, pct = function (x) { return n ? Math.round(x / n * 100) : null; }, st = function (v, goal) { return v == null ? ['Not yet', 'n'] : v >= goal ? ['Met goal', 'g'] : s.over ? ['Below goal', 'y'] : ['So far', 'n']; };
  var any = s.held > 0, done = any ? pct(s.done) : null, cred = any ? pct(c.earned || 0) : null, up = i.conf.now != null && i.conf.before != null ? Math.round((i.conf.now - i.conf.before) * 10) / 10 : null;
  return [
    { t: 'Finished the program', m: any ? s.done + ' of ' + n + ' came to at least ' + s.need + ' of ' + s.days + ' days' : 'Needs ' + s.need + ' of ' + s.days + ' days', v: done == null ? 'Not yet' : done + '%', bar: done || 0, goal: g.done, gt: g.done + '%', s: st(done, g.done) },
    { t: 'Earned the BMAI credential', m: any ? (c.earned || 0) + ' of ' + n + ' met every requirement' : 'Every requirement met', v: cred == null ? 'Not yet' : cred + '%', bar: cred || 0, goal: g.cred, gt: g.cred + '%', s: st(cred, g.cred) },
    { t: 'AI confidence', m: 'Out of 5, before and after', v: i.conf.now == null ? 'Not yet' : (i.conf.before == null ? '' : i.conf.before + ' to ') + i.conf.now, bar: i.conf.now ? i.conf.now / 5 * 100 : 0, goal: null, gt: 'Not set', s: up == null ? ['Not yet', 'n'] : up > 0 ? ['Up ' + up, 'g'] : ['No change', 'n'] },
    { t: 'Would recommend BMAI', m: i.np.n ? 'Net Promoter Score, ' + i.np.n + ' reviews' : 'Net Promoter Score', v: i.np.nps == null ? 'Not yet' : tmSigned(i.np.nps), bar: Math.max(0, i.np.nps || 0), goal: g.nps, gt: tmSigned(g.nps), s: st(i.np.nps, g.nps) },
    { t: 'Promoted or took on more', m: 'Asked 12 months after graduation', v: 'Due ' + s.promoDue, bar: 0, goal: g.promo, gt: g.promo + '%', s: ['Too early', 'n'], later: 1 }
  ];
}
/* GRANT_OK: turn to true only when the funder approves in writing: the BMAI credential toward the 75%, promotions and added duties, and a count in place of 25% growth.
   Until then both reports use the application's own measures (Julius, Dec 31, 2026). */
var GRANT_OK = false;
/* Home counties a partner gave us for a cohort that was never asked on the hub. */
var FD_HOME = { c1: { marion: 17, other: 0, out: 1, by: 'Mumineen CDC' } };
function fdHome(id, b) { var h = FD_HOME[id]; if (b && !b.known && h) { b.county = { marion: h.marion, other: h.other, out: h.out }; b.known = h.marion + h.other + h.out; b.home = h.by; } return b; }
function fdGrantNote(b) {
  return 'the ' + b.grant.name + '. ' + (GRANT_OK ? 'The funder approved counting the BMAI and Google AI Professional credentials, promotions and added duties.' : 'The industry credential is the Google AI Professional Certificate. The BMAI credential does not count toward the 75% unless the funder approves it.');
}
/* Grant rows for both funder reports. b: aBook, i: aInsights, s: aScore. Insights keeps the program's own goals (scoRows). */
function grantRows(b, i, s) {
  var g = b.grant, any = s.held > 0, NT = 'Not tracked yet', P = function (x, y) { return y ? Math.round(x / y * 100) : null; }, st = function (v, t) { return v == null ? NT : v >= t ? 'Met target' : s.over ? 'Below target' : 'So far'; };
  var seen = any && (s.over || s.done > 0), d = seen ? P(s.done, s.enrolled) : null, h = seen && b.fin ? P(b.held, b.fin) : null, all = seen && b.fin ? P(b.held, s.enrolled) : null, c = b.known ? P(b.county.marion, b.known) : null, pc = function (v, x, y) { return v == null ? null : v + '% (' + x + ' of ' + y + ')'; };
  if (!GRANT_OK) {
    var q = seen && b.fin && b.ind != null ? P(b.ind, b.fin) : null, w = seen && b.fin && b.bmai != null ? P(b.bmai, b.fin) : null;
    return [
      { k: 'men', t: 'Men enrolled, all cohorts', v: String(b.enrolled), gt: String(g.men), s: b.enrolled >= g.men ? 'Met target' : 'So far' },
      { k: 'fin', t: 'Finished the program', v: pc(d, s.done, s.enrolled), gt: g.done + '%', s: st(d, g.done) },
      { k: 'ind', t: 'Industry credential, of finishers', v: pc(q, b.ind, b.fin), gt: g.cred + '%', s: st(q, g.cred) },
      { k: 'cred', t: 'BMAI credential, of finishers', v: pc(w, b.bmai, b.fin), gt: 'None', s: 'Approval requested' },
      { k: 'county', t: 'Live in Marion County', v: pc(c, b.county.marion, b.known), gt: g.county + '%', s: st(c, g.county) },
      { k: 'grow', ask: 1, t: 'Growth in local Black men in AI and STEM', v: null, gt: '25%', s: 'Change requested' },
      { k: 'later', m: 1, t: 'Working, or using AI at work', v: null, gt: g.work + '%', s: NT },
      { k: 'later', m: 1, t: 'Employed men with a wage increase', v: null, gt: g.rise + '%', s: NT }
    ];
  }
  return [
    { k: 'men', t: 'Men enrolled, all cohorts', v: String(b.enrolled), gt: String(g.men), s: b.enrolled >= g.men ? 'Met target' : 'So far' },
    { k: 'fin', t: 'Finished the program', v: pc(d, s.done, s.enrolled), gt: g.done + '%', s: st(d, g.done) },
    { k: 'held', t: 'Credential, of finishers', v: pc(h, b.held, b.fin), gt: g.cred + '%', s: st(h, g.cred) },
    { k: 'held', t: 'Credential, of all enrolled', v: pc(all, b.held, s.enrolled), gt: 'None', s: all == null ? NT : 'For context' },
    { k: 'county', t: 'Live in Marion County', v: pc(c, b.county.marion, b.known), gt: g.county + '%', s: st(c, g.county) },
    { k: 'later', m: 1, t: 'Working, or using AI at work', v: null, gt: g.work + '%', s: NT },
    { k: 'later', m: 1, t: 'Employed men with a raise, promotion or more duties', v: null, gt: g.rise + '%', s: NT },
    { k: 'later', m: 1, t: 'Moved into AI roles or training', v: null, gt: 'Count', s: NT }
  ];
}
/* Themes in what the men built: typed in the report form, or written here for a cohort whose builds have been read. */
var FD_THEMES = { c1: 'saving time at work, serving the community, and building a career or business' };
function fdThemes(id, saved) { return String(saved || FD_THEMES[id] || '').trim().replace(/[.\s]+$/, ''); }
function fdNum(n, a, b) { return n + ' ' + (n === 1 ? a : b); }
function fdBuilt(T, th) { return fdNum(T.men, 'man', 'men') + ' built ' + fdNum(T.builds, 'project', 'projects') + (th ? ', in ' + (th.split(/, | and /).length > 2 ? 'three themes' : 'these themes') + ': ' + th : ' from their own work') + '.'; }
function fdFrom(b) { var t = b.towns || [], o = b.county.other + b.county.out; return !o ? '' : fdNum(o, 'man', 'men') + ' came from outside Marion County' + (t.length ? ': ' + (t.length > 1 ? t.slice(0, -1).slice(0, 5).join('; ') + (t.length > 6 ? '; and others' : '; and ' + t[t.length - 1]) : t[0]) : '') + '.'; }
/* Shorten a man's words at the end of a word, for the funder report and its form. */
function fdCut(t) { t = String(t || '').trim(); return t.length <= 140 ? t : t.slice(0, 137).replace(/[\s,.;:]+\S*$/, '') + '...'; }
function scoLoad() { SCO = null; ppCall('aScore', [K]).then(function (s) { SCO = s; }, function (e) { console.error(e); SCO = false; }).then(function () { if (TAB === 'in' && EVS.ins && !INF) inRender(); }); }
function scoBind() {
  var b = document.getElementById('scoed'); if (!b) return;
  b.onclick = function () {
    var F = [['done', 'Finish the program (%)'], ['cred', 'Earn the BMAI credential (%)'], ['nps', 'Net Promoter Score'], ['promo', 'Promoted or took on more (%)']];
    var m = evModal('<div class="evhead"><div class="k">Program scorecard</div><h2>Goals for this cohort</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><form id="scof" style="padding:22px 24px;display:flex;flex-direction:column;gap:14px">' + F.map(function (f) { return '<label style="font-weight:700">' + f[1] + '<input type="number" min="0" max="100" required id="sg-' + f[0] + '" value="' + SCO.goals[f[0]] + '" style="margin-top:5px"></label>'; }).join('') + '<div id="scom" role="status"></div><div><button class="btn gold">Save Goals</button></div></form>');
    document.getElementById('scof').onsubmit = function (e) {
      e.preventDefault(); var g = {}, t = this.querySelector('button'); F.forEach(function (f) { g[f[0]] = document.getElementById('sg-' + f[0]).value; }); t.disabled = true;
      ppCall('aScoreSave', [K, g]).then(function (s) { SCO = s; m.close(); inRender(); }).catch(function (x) { t.disabled = false; document.getElementById('scom').innerHTML = '<div class="err">' + ppEsc(x.message) + '</div>'; });
    };
  };
}

/* ---------- pods and partners ---------- */
function pdView() {
  app.innerHTML = rtabs() + roNav('pods') + '<div class="row0"><div class="center"><span class="spin"></span> Loading the pods...</div></div>'; bindRtabs(); PDS = null; PDMSG = '';
  ppCall('aPods', [K]).then(function (r) { PD = r; var t = r.days.filter(function (d) { return d.today; })[0] || r.days.filter(function (d) { return !d.past; })[0] || r.days[r.days.length - 1]; if (!PDD || !r.days.some(function (d) { return d.n === PDD; })) PDD = t ? t.n : 1; if (RSUB === 'pods' && TAB === 'rs') pdDraw(); })
    .catch(function (e) { if (RSUB === 'pods' && TAB === 'rs') app.querySelector('.row0').innerHTML = '<div class="err">' + ppEsc(e.message) + '</div>'; });
}
function pdOut(id) { var m = (PD.marks[PDD] || {})[id]; return m ? m === 'A' : (PD.out[PDD] || []).indexOf(id) >= 0; }
/* Strongest and newest get mixed: sort by self-check, then deal back and forth across the tables. Men without a self-check are dealt in evenly after that. */
function pdDeal(n, ids) {
  var by = {}, at = {}; PD.men.forEach(function (m) { by[m.id] = m; });
  ids.slice().sort(function (a, b) { return (by[b].self == null ? -1 : by[b].self) - (by[a].self == null ? -1 : by[a].self) || by[a].name.localeCompare(by[b].name); }).forEach(function (id, j) { var r = Math.floor(j / n), c = j % n; at[id] = r % 2 ? n - 1 - c : c; });
  return at;
}
function pdCount(k) { return PDM === 'pairs' ? Math.max(1, Math.ceil(k / 2)) : Math.max(1, Math.ceil(k / 5)); }
/* This day's groups. A new day starts from the last day that was set. */
function pdNow() {
  for (var n = PDD; n > 0; n--) { var s = (PD.saved[n] || {})[PDM]; if (s) { s = { at: Object.assign({}, s.at), n: s.n, from: n }; break; } s = null; }
  if (!s) { var all = PD.men.map(function (m) { return m.id; }), c = pdCount(all.length); s = { at: pdDeal(c, all), n: c, from: 0 }; }
  PD.men.forEach(function (m) { if (s.at[m.id] == null) { var cnt = []; for (var i = 0; i < s.n; i++) cnt.push(Object.keys(s.at).filter(function (x) { return s.at[x] === i; }).length); s.at[m.id] = cnt.indexOf(Math.min.apply(null, cnt)); } });
  return s;
}
function pdSave(s, msg) {
  (PD.saved[PDD] = PD.saved[PDD] || {})[PDM] = { at: s.at, n: s.n }; PDS = null; PDMSG = msg; pdDraw(); var a = [K, PDD, PDM, s.at, s.n];
  PDQ = PDQ.then(function () { return ppCall('aPodsSave', a); }).catch(function (e) { PDMSG = 'That move did not save: ' + e.message; pdDraw(1); });
}
function pdDraw(bad) {
  var s = pdNow(), pods = PDM === 'pods', W = pods ? 'Pod ' : 'Pair ', min = pods ? 3 : 2, by = {}, y = window.scrollY, can = WHO && WHO.personal; PD.men.forEach(function (m) { by[m.id] = m; });
  var G = []; for (var i = 0; i < s.n; i++) G.push({ k: i, men: PD.men.filter(function (m) { return s.at[m.id] === i; }) });
  G.forEach(function (g) { g.here = g.men.filter(function (m) { return !pdOut(m.id); }); g.low = g.men.length && g.here.length && g.here.length < min; });
  var low = G.filter(function (g) { return g.low; }), day = PD.days.filter(function (d) { return d.n === PDD; })[0], noSelf = PD.men.filter(function (m) { return m.self == null; }).length, P = PDS && by[PDS];
  var msg = P ? P.name + ' is picked. Choose Move Here, or mark him ' + (pdOut(PDS) ? 'here.' : 'absent.') : bad ? PDMSG : (PDMSG ? PDMSG + ' ' : '') + (low.length ? low.map(function (g) { return W + (g.k + 1); }).join(' and ') + (low.length > 1 ? ' need' : ' needs') + ' another man.' : PDMSG ? '' : s.from === PDD ? 'All set for this day.' : s.from ? 'Same as Day ' + s.from + '. Change anything and it saves for this day.' : 'A starting mix. Move anyone, or tap Balance to save it.');
  var top = '<div class="pdtop"><div><h1 class="roh">' + (pods ? 'Pods' : 'Partners') + '</h1><p class="rop">Tap a man to move him or mark him absent. Changes save as you go.</p></div>' + (PD.men.length ? '<div class="robtns"><button class="btn gold" type="button" id="pdbal"' + (can ? '' : ' disabled') + '>Balance</button><button class="btn line" type="button" id="pdprint">Print Cards</button></div>' : '') + '</div>' +
    '<div class="pdbar"><div class="atdays" role="group" aria-label="Day">' + PD.days.map(function (d) { return '<button class="atday' + (d.n === PDD ? ' on' : '') + '" type="button" data-pdd="' + d.n + '" aria-pressed="' + (d.n === PDD) + '">' + ppEsc(d.label) + (d.today ? '<small>Today</small>' : '') + '</button>'; }).join('') + '</div><div class="pdmode" role="group" aria-label="View">' + [['pods', 'Pods'], ['pairs', 'Partners']].map(function (x) { return '<button type="button" data-pdm="' + x[0] + '" aria-pressed="' + (PDM === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></div>';
  if (!PD.men.length) { app.querySelector('.row0').innerHTML = top + '<div class="rocard"><h2>No men yet</h2><p>Pods fill in as soon as this cohort has a roster.</p></div>'; return pdBind(s); }
  app.querySelector('.row0').innerHTML = top + '<div class="pdmsg' + (P || low.length || bad ? ' y' : '') + '" role="status"><b>' + ppEsc(msg.trim()) + '</b>' + (P ? '<span class="robtns"><button class="btn line" type="button" id="pdabs">' + (pdOut(PDS) ? 'Mark Here' : 'Mark Absent') + '</button><button class="btn line" type="button" id="pdno">Cancel</button></span>' : '') + '</div>' +
    '<div class="pdg' + (pods ? '' : ' two') + '">' + G.map(function (g) {
      var sc = g.here.filter(function (m) { return m.self != null; }), avg = sc.length ? Math.round(sc.reduce(function (a, m) { return a + m.self; }, 0) / sc.length) : null;
      return '<section class="pdc"><div class="pdh"><h2>' + W + (g.k + 1) + '</h2><span>' + (g.low ? 'Needs a man' : g.here.length + ' here' + (pods && avg != null ? ', average ' + avg : '')) + '</span></div>' + g.men.map(function (m) {
        var o = pdOut(m.id); return '<button type="button" class="pdm' + (o ? ' out' : '') + '" data-pdp="' + m.id + '" aria-pressed="' + (PDS === m.id) + '"' + (can ? '' : ' disabled') + '><b>' + ppEsc(m.name) + '</b><span>' + (o ? 'Absent' : m.self == null ? '' : m.self + ' of ' + PD.max) + '</span></button>'; }).join('') + (P && s.at[PDS] !== g.k ? '<button class="btn teal" type="button" data-pdto="' + g.k + '">Move Here</button>' : '') + '</section>';
    }).join('') + '</div><p class="lwnote">' + (noSelf ? (noSelf === PD.men.length ? 'No self-checks are in yet, so men are spread by name. ' : noSelf + (noSelf === 1 ? ' man has' : ' men have') + ' no self-check yet. ') : '') + 'Self-check totals run from 5 to ' + PD.max + '. Only facilitators see them, and they never print. ' + (day && (day.today || day.past) ? 'Marking a man absent also updates Attendance for this day.' : 'Marking a man absent ahead of time only changes this page.') + '</p>';
  pdBind(s); window.scrollTo(0, y);
}
function pdBind(s) {
  var all = function (q, f) { [].forEach.call(app.querySelectorAll(q), function (b) { b.onclick = function () { f(b); }; }); }, el = function (i) { return document.getElementById(i); }, by = {}; PD.men.forEach(function (m) { by[m.id] = m; });
  all('[data-pdd]', function (b) { PDD = +b.getAttribute('data-pdd'); PDS = null; PDMSG = ''; pdDraw(); });
  all('[data-pdm]', function (b) { PDM = b.getAttribute('data-pdm'); PDS = null; PDMSG = ''; pdDraw(); });
  all('[data-pdp]', function (b) { var id = b.getAttribute('data-pdp'); PDS = PDS === id ? null : id; PDMSG = ''; pdDraw(); var q = app.querySelector('[data-pdp="' + id + '"]'); if (q) q.focus({ preventScroll: true }); });
  all('[data-pdto]', function (b) { var k = +b.getAttribute('data-pdto'), n = by[PDS].name; s.at[PDS] = k; pdSave(s, n + ' moved to ' + (PDM === 'pods' ? 'Pod ' : 'Pair ') + (k + 1) + '.'); });
  if (el('pdno')) el('pdno').onclick = function () { PDS = null; pdDraw(); };
  if (el('pdbal')) el('pdbal').onclick = function () {
    var here = PD.men.filter(function (m) { return !pdOut(m.id); }).map(function (m) { return m.id; }), n = pdCount(here.length), at = pdDeal(n, here); PD.men.forEach(function (m) { if (at[m.id] == null) at[m.id] = Math.min(n - 1, s.at[m.id]); });
    pdSave({ at: at, n: n }, 'Balanced with the ' + here.length + ' men who are here.');
  };
  if (el('pdabs')) el('pdabs').onclick = function () {
    var id = PDS, out = !pdOut(id), d = PDD; this.disabled = true;
    ppCall('aPodsOut', [K, d, id, out]).then(function (r) { if (r.mark) (PD.marks[d] = PD.marks[d] || {})[id] = r.mark; else PD.out[d] = (PD.out[d] || []).filter(function (x) { return x !== id; }).concat(out ? [id] : []); PDS = null; PDMSG = by[id].name + (out ? ' is marked absent.' : ' is here.'); pdDraw(); })
      .catch(function (e) { PDS = null; PDMSG = e.message; pdDraw(1); });
  };
  if (el('pdprint')) el('pdprint').onclick = function () { pdPrint(s); };
}
/* One card a table, names only. */
function pdPrint(s) {
  var w = window.open('', '_blank'); if (!w) { PDMSG = 'Your browser blocked the print page. Allow pop-ups for this site and try again.'; return pdDraw(1); }
  var pods = PDM === 'pods', c = coNow(), day = PD.days.filter(function (d) { return d.n === PDD; })[0], h = '';
  for (var i = 0; i < s.n; i++) { var men = PD.men.filter(function (m) { return s.at[m.id] === i && !pdOut(m.id); }); if (men.length) h += '<section><p>' + ppEsc((c ? c.name + ' | ' : '') + day.label) + '</p><h1>' + (pods ? 'Pod ' : 'Pair ') + (i + 1) + '</h1><ul>' + men.map(function (m) { return '<li>' + ppEsc(m.name) + '</li>'; }).join('') + '</ul></section>'; }
  w.document.write('<!doctype html><html lang="en"><head><meta charset="utf-8"><title>' + (pods ? 'Pod' : 'Partner') + ' cards</title><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wght@700;800&family=Public+Sans:wght@400;700&display=swap"><style>@page{size:letter;margin:.6in}body{margin:0;font-family:"Public Sans",Arial,sans-serif;color:#14110f;display:grid;grid-template-columns:1fr 1fr;gap:.25in}section{border:3px solid #14110f;border-radius:14px;padding:.25in .3in;break-inside:avoid;min-height:' + (pods ? '4in' : '1.9in') + ';box-sizing:border-box}h1{font-family:Archivo,Arial,sans-serif;font-weight:800;font-size:' + (pods ? '54px' : '34px') + ';line-height:1.05;margin:4px 0 14px}p{margin:0;font-weight:700;font-size:14px;color:#0f6b58}ul{list-style:none;margin:0;padding:0;font-size:22px;line-height:34px}</style></head><body>' + h + '</body></html>');
  w.document.close(); w.focus(); setTimeout(function () { w.print(); }, 600);
}

/* ---------- team tasks (lead facilitator) ---------- */
function tkView() {
  app.innerHTML = rtabs() + roNav('tasks') + '<div class="row0"><div class="center"><span class="spin"></span> Loading team tasks...</div></div>'; bindRtabs();
  ppCall('aTasks', [K]).then(tkDraw).catch(function (e) { if (RSUB === 'tasks' && TAB === 'rs') app.querySelector('.row0').innerHTML = '<div class="err">' + ppEsc(e.message) + '</div>'; });
}
function tkDraw(r) {
  if (RSUB !== 'tasks' || TAB !== 'rs') return; var open = r.list.filter(function (t) { return t.open; }), shut = r.list.filter(function (t) { return !t.open; }).slice(0, 20), c = coNow() || { id: '', name: 'This cohort' };
  var when = function (t) { return new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }); };
  var row = function (t) { return '<li><div><b>' + ppEsc(t.title) + '</b><span>' + ppEsc(t.role) + (t.who ? ', ' + ppEsc(t.who) : t.open ? ', nobody named' : '') + ' | ' + (t.open ? 'since ' + when(t.made) : (t.how || 'Done') + ', ' + when(t.closed)) + '</span></div>' + (t.open ? (t.late ? roPill('Past ' + r.after + ' hours', 'y') : t.how ? roPill(t.how, 'n') : '') + '<button class="btn line" type="button" data-tkd="' + t.id + '">Mark Done</button>' : '') + '</li>'; };
  var state = r.first ? '<div class="rocard"><h2>Role reminders start with Cohort 2</h2><p>Cohort 1 finished before team roles were set up, so nothing is sent for it.</p></div>' :
    (r.status !== 'open' ? '<div class="pdmsg y"><b>' + ppEsc(c.name) + ' isn\u2019t open yet, so no reminders go out.</b></div>' : '') + (r.named < r.total ? '<div class="rocard"><h2>' + r.named + ' of ' + r.total + ' roles have an email</h2><p>A task for an empty role goes to the coordinator, then to you.</p><div class="robtns"><a class="btn gold" style="display:inline-flex;align-items:center;text-decoration:none" href="launch.html?c=' + c.id + '&step=1">Add Names</a></div></div>' : '');
  app.querySelector('.row0').innerHTML = '<h1 class="roh">Team tasks</h1><p class="rop">Each person gets an email with one task to open, no sign-in. You hear about it after ' + r.after + ' hours if it is still open. Program-day absences reach you the same day.</p>' + state +
    (r.first ? '' : '<section class="rocard"><h2>Open now</h2>' + (open.length ? '<ul class="tkl">' + open.map(row).join('') + '</ul>' : '<p>Nothing is open.</p>') + '</section>' + (shut.length ? '<section class="rocard"><h2>Finished</h2><ul class="tkl">' + shut.map(row).join('') + '</ul></section>' : ''));
  [].forEach.call(app.querySelectorAll('[data-tkd]'), function (b) { b.onclick = function () { b.disabled = true; b.textContent = 'Saving...'; ppCall('aTaskDone', [K, b.getAttribute('data-tkd')]).then(tkDraw).catch(function (e) { b.disabled = false; b.textContent = e.message; }); }; });
}
