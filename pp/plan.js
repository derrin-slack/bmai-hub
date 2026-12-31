/* BMAI Hub, facilitator side: Day Plan page and its dashboard card (Dec 30, 2026). Cohort 2 onward.
   The lists and the run of show come from the server (aDay in Lib.gs), because they are facilitator material and this site's code is public.
   Check marks are shared by the whole team (aPlanSet). Uses globals from review.html, pages.js and dash.js. */
var DP = null, DPC = '', DPN = 0, DPV = '', DPT = null, DPR = true;
var DPS = "fill='none' stroke-linecap='round' stroke-linejoin='round' aria-hidden='true' width='84' height='56' viewBox='0 0 84 56'";
var DPA = {
  prep: "<svg " + DPS + "><rect x='6' y='9' width='32' height='41' rx='4' fill='#fff' stroke='#14110f' stroke-width='2.5'/><rect x='14' y='5' width='16' height='8' rx='2.5' fill='#0f6b58' stroke='#14110f' stroke-width='2.5'/><path d='M12 23l3 3 4-5M12 35l3 3 4-5' stroke='#0f6b58' stroke-width='2.8'/><path d='M23 24h10M23 36h10' stroke='#c3bcb1' stroke-width='2.8'/><path d='M48 27h22v13a9 9 0 0 1-9 9h-4a9 9 0 0 1-9-9z' fill='#fff' stroke='#14110f' stroke-width='2.5'/><path d='M70 31h3a5 5 0 0 1 0 10h-3M54 20c-2-3 2-5 0-8M63 20c-2-3 2-5 0-8' stroke='#14110f' stroke-width='2.5'/></svg>",
  run: "<svg " + DPS + "><path d='M4 46h76' stroke='#ffbb00' stroke-width='3'/><rect x='46' y='26' width='14' height='14' rx='3' fill='#ffbb00' stroke='#14110f' stroke-width='2.5'/><rect x='64' y='18' width='14' height='22' rx='3' fill='#fff' stroke='#14110f' stroke-width='2.5'/><circle cx='23' cy='24' r='17' fill='#fff' stroke='#14110f' stroke-width='2.5'/><path d='M23 14v10l7 5' stroke='#14110f' stroke-width='3'/><path d='M23 4V2M19 2h8' stroke='#14110f' stroke-width='2.5'/><circle cx='23' cy='46' r='3.5' fill='#fff'/><circle cx='53' cy='46' r='3.5' fill='#fff'/><circle cx='71' cy='46' r='3.5' fill='#fff'/></svg>",
  wrap: "<svg " + DPS + "><path d='M10 50V8h26v42' fill='#f6dcdc' stroke='#14110f' stroke-width='2.5'/><path d='M36 8l12 6v40l-12-4z' fill='#ffbb00' stroke='#14110f' stroke-width='2.5'/><circle cx='40' cy='32' r='1.8' fill='#14110f'/><path d='M4 50h50' stroke='#fff' stroke-width='2.5'/><path d='M76 26a12 12 0 1 1-13-15 10 10 0 0 0 13 15z' fill='#ffbb00' stroke='#14110f' stroke-width='2.5'/><path d='M60 44h.01M74 40h.01M58 6h.01' stroke='#fff' stroke-width='3.5'/></svg>" };
PGA.plan = ['#e0f4ef', LGART.replace('width="92" height="70"', 'width="126" height="96"')];
function dpOn() { return !!PP_CO && PP_CO !== 'c1'; }
function dpClock(m) { return ((Math.floor(m / 60) + 11) % 12 + 1) + ':' + ('0' + m % 60).slice(-2); }
function dpNow() { var p = new Date().toLocaleTimeString('en-GB', { timeZone: 'America/Indiana/Indianapolis', hour: '2-digit', minute: '2-digit' }).split(':'); return (+p[0] % 24) * 60 + +p[1]; }
function dpEnd(d) { var r = d.run[d.run.length - 1]; return r.at + r.m; }
function dpDone(x) { return x.auto ? x.done : DP.plan[x.k]; }
function dpList(d, w) { return w === 'wrap' ? d.wrap : d.before.concat(d.doors, d.ready); }
function dpCount(L) { return L.filter(dpDone).length; }
/* which day and which part matter right now */
function dpWhere() {
  var today = atToday(), now = dpNow(), D = DP.days, i, d;
  for (i = 0; i < D.length; i++) { d = D[i]; if (d.date === today) { if (now < d.start) return [d, 'prep']; if (now < dpEnd(d)) return [d, 'run']; if (dpCount(d.wrap) < d.wrap.length || i === D.length - 1) return [d, 'wrap']; } if (d.date > today) break; }
  var next = D.filter(function (x) { return x.date > today; })[0], last = D.filter(function (x) { return x.date < today; }).pop();
  if (last && dpCount(last.wrap) < last.wrap.length && new Date(today) - new Date(last.date) <= 2 * 864e5 && (!next || new Date(next.date) - new Date(today) > 864e5)) return [last, 'wrap'];
  return next ? [next, 'prep'] : last ? [last, 'wrap'] : null;
}
function dpGo(d) { var t = dpNow(); return d.date !== atToday() ? null : d.run.filter(function (r) { return t >= r.at && t < r.at + r.m; })[0] || null; }
function dpPages(p) { return !p ? '' : (/^\d+$|^T\d$/.test(p) ? 'page ' : 'pages ') + p; }
function dpStrip(k, t, n) { return '<div class="dps ' + (k === 'wrap' ? 'wup' : k) + '">' + DPA[k] + '<h2>' + t + '</h2>' + (n || '') + '</div>'; }
function dpLoad(then, fail) {
  var co = PP_CO; if (DPC !== co) { DP = null; DPC = co; DPN = 0; DPV = ''; } if (!dpOn()) return;
  ppCall('aDay', [K]).then(function (r) { if (PP_CO !== co) return; DP = r; then(); }).catch(fail || function () {});
}
/* ---------- the page ---------- */
function dpView() {
  if (!dpOn()) { pgPage(pgHead('plan', 'Day Plan', 'Prep, run of show and wrap up.') + '<section class="pgcard"><p>Day Plan starts with Cohort 2. Pick it at the top of the page.</p></section>'); return; }
  pgLoad('plan', 'Day Plan', 'Prep, run of show and wrap up. The whole team shares one list.'); try { DPR = ppStore('bmaiRun') !== 'shut'; } catch (e) {}
  dpLoad(function () { if (TAB === 'dp') { if (!DPN) { var w = dpWhere(); DPN = w ? w[0].n : 1; DPV = w ? w[1] : 'prep'; } dpDraw(); } }, pgFail);
}
function dpItems(L) {
  return '<ul class="dpl">' + L.map(function (x) {
    var v = dpDone(x), by = v ? ppEsc(v.by) + ', ' + new Date(v.at).toLocaleString([], { weekday: 'short', hour: 'numeric', minute: '2-digit' }) : x.auto ? 'The hub checks this' : '', t = (x.at != null ? '<b>' + dpClock(x.at) + '</b> ' : '') + ppEsc(x.t);
    return '<li>' + (x.auto && !v ? '<button type="button" class="dpi" data-nav="rn"' : '<button type="button" class="dpi" role="checkbox" aria-checked="' + !!v + '"' + (x.auto || !DP.personal ? ' aria-disabled="true"' : ' data-dpk="' + x.k + '"')) + '><i aria-hidden="true">' + (v ? '\u2713' : '') + '</i><span>' + t + (by ? '<small>' + by + '</small>' : '') + '</span></button></li>'; }).join('') + '</ul>';
}
function dpRun(d) {
  var cur = dpGo(d), t = dpNow(), past = d.date < atToday(), lun = d.run.filter(function (r) { return /^Lunch/.test(r.t); })[0], h = '';
  if (lun && d.lunch != null && d.lunch !== lun.at) h += '<div class="notice" style="margin:0;font-size:15px;line-height:21px">The Launch Wizard says lunch is at ' + dpClock(d.lunch) + '. This plan has it at ' + dpClock(lun.at) + '. Agree on one before the day starts.</div>';
  return h + '<ol class="dpr">' + d.run.map(function (r) {
    var on = r === cur, br = /^(Break|Lunch)/.test(r.t), m = [r.m + ' min', dpPages(r.p)].filter(Boolean).join(', ') + (r === lun && d.prayer ? ', prayer about ' + ppEsc(d.prayer) : '');
    return '<li class="' + (on ? 'on' : br ? 'br' : '') + (!on && (past || (d.date === atToday() && t >= r.at + r.m)) ? ' past' : '') + '"' + (on ? ' aria-current="time" id="dpcur"' : '') + '><b class="tm">' + dpClock(r.at) + '</b><div><b>' + ppEsc(r.t) + '</b>' + (on ? ' ' + pgChip('Now, ' + (r.at + r.m - t) + ' min left', 'gold') : '') + '<small>' + m + (r.late ? (br ? '. ' + ppEsc(r.late) : '<br><b>If you are late:</b> ' + ppEsc(r.late)) : '') + '</small></div></li>'; }).join('') + '</ol>';
}
function dpDraw(msg) {
  var d = DP.days.filter(function (x) { return x.n === DPN; })[0] || DP.days[0]; if (!d) { pgPage(pgHead('plan', 'Day Plan', 'Prep, run of show and wrap up.') + '<section class="pgcard"><p>Add the cohort\u2019s dates in the Launch Wizard, and each day shows up here.</p></section>'); return; }
  var P = dpList(d, 'prep'), n = function (L) { return '<b class="n">' + dpCount(L) + ' of ' + L.length + ' done</b>'; }, sub = function (t, L) { return '<div><h3>' + t + '</h3>' + dpItems(L) + '</div>'; };
  var h = pgHead('plan', 'Day Plan', 'Day ' + d.n + ': ' + ppEsc(d.t) + '. The whole team shares one list.', null, (DP.lead ? '<a class="pgb gold" target="_blank" rel="noopener" href="present.html?day=' + d.n + '">Day ' + d.n + ' Screens</a>' : '') + pgBtn('Print', 'id="dpprint"'));
  h += '<div class="intabs dpd" role="group" aria-label="Day">' + DP.days.map(function (x) { return '<button type="button" data-dpd="' + x.n + '" aria-pressed="' + (x.n === d.n) + '">Day ' + x.n + ', ' + ppEsc(x.label) + '</button>'; }).join('') + '</div>';
  h += '<div class="dpt" role="group" aria-label="Part of the day">' + ['prep', 'run', 'wrap'].map(function (k) { return '<button type="button" data-dpv="' + k + '" aria-pressed="' + (DPV === k) + '">' + (k === 'run' ? 'Run of Show' : k === 'wrap' ? 'Wrap Up' : 'Prep') + '</button>'; }).join('') + '</div><div id="dpm" role="status">' + (msg ? '<span class="pgbad">' + msg + '</span>' : !DP.personal ? '<span class="pgn">To check things off, sign in with your own facilitator key.</span>' : '') + '</div>';
  h += '<div class="dpg v-' + DPV + '"><section class="pgcard dpp prep">' + dpStrip('prep', 'Prep', n(P)) + sub('The day before', d.before) + sub('Before the doors open', d.doors) + sub('Have ready for Day ' + d.n, d.ready) + '</section>' +
    '<section class="pgcard dpp run' + (DPR ? '' : ' shut') + '">' + dpStrip('run', 'Run of show', '<b class="n">' + dpClock(d.start) + ' to ' + dpClock(dpEnd(d)) + '</b><button type="button" id="dpfold" aria-expanded="' + DPR + '">' + (DPR ? 'Hide' : 'Show') + '</button>') + '<div class="dprb">' + dpRun(d) + '</div></section>' +
    '<div class="dpp wup"><section class="pgcard">' + dpStrip('wrap', 'Wrap up', n(d.wrap)) + sub('Tonight', d.wrap) + '<p class="pgn dpn">Ideas for next time go in the <button type="button" class="dbmore" data-nav="cl">Change Log</button>.</p></section><section class="pgcard dpq"><div class="y"><b>Question of the day</b><br>' + ppEsc(d.q) + '</div><div class="g"><b>' + ppEsc(d.tip[0]) + '</b><br>' + ppEsc(d.tip[1]) + '</div></section></div></div>';
  var y = scrollY; pgPage(h); scrollTo(0, y);
  pgEach('[data-dpd]', function (b) { b.onclick = function () { DPN = +b.getAttribute('data-dpd'); dpDraw(); app.querySelector('[data-dpd="' + DPN + '"]').focus({ preventScroll: true }); }; });
  pgEach('[data-dpv]', function (b) { b.onclick = function () { DPV = b.getAttribute('data-dpv'); dpDraw(); app.querySelector('[data-dpv="' + DPV + '"]').focus({ preventScroll: true }); }; });
  document.getElementById('dpfold').onclick = function () { DPR = !DPR; try { ppStore('bmaiRun', DPR ? 'open' : 'shut'); } catch (e) {} dpDraw(); document.getElementById('dpfold').focus({ preventScroll: true }); };
  document.getElementById('dpprint').onclick = function () { window.print(); };
  pgEach('[data-dpk]', function (b) { b.onclick = function () {
    var k = b.getAttribute('data-dpk'), was = DP.plan[k]; if (was) delete DP.plan[k]; else DP.plan[k] = { by: WHO.first, at: Date.now() }; dpDraw(); var f = app.querySelector('[data-dpk="' + k + '"]'); if (f) f.focus({ preventScroll: true });
    ppCall('aPlanSet', [K, k, !was]).catch(function (e) { if (was) DP.plan[k] = was; else delete DP.plan[k]; if (TAB === 'dp') dpDraw('That didn\u2019t save. ' + ppEsc(e.message)); }); }; });
  dpTick();
}
/* keep "Now" moving while the page is open */
function dpTick() { clearTimeout(DPT); DPT = setTimeout(function () { var a = document.activeElement; if (TAB === 'dp' && DP && document.querySelector('.dpr')) { var b = document.querySelector('.dprb'), d = DP.days.filter(function (x) { return x.n === DPN; })[0]; if (b && d && !(a && b.contains(a))) b.innerHTML = dpRun(d); dpTick(); } else if (TAB === 'db') { dpFill(); } }, 60000 - Date.now() % 60000 + 400); }
/* ---------- the dashboard card ---------- */
function dpCard() {
  var w = dpWhere(); if (!w) return ''; var d = w[0], k = w[1], e = ppEsc, L, n, b = '', t, btn;
  if (k === 'run') {
    var c = dpGo(d), nx = d.run.filter(function (r) { return r.at > dpNow(); })[0];
    t = c ? 'Now: ' + e(c.t) : 'Day ' + d.n + ' is under way'; b = '<p>' + (c ? '<b>' + (c.at + c.m - dpNow()) + ' minutes left.</b> ' : '') + (nx ? 'Next at ' + dpClock(nx.at) + ': ' + e(nx.t) + (nx.p ? ', ' + dpPages(nx.p) : '') + '.' : 'This is the last one today.') + '</p>'; btn = 'Run of Show';
  } else {
    L = dpList(d, k); n = dpCount(L); var left = L.filter(function (x) { return !dpDone(x); }); t = k === 'prep' ? 'Prep for Day ' + d.n : 'Wrap up Day ' + d.n; btn = k === 'prep' ? 'Open Prep' : 'Finish Up';
    b = '<p><b>' + n + ' of ' + L.length + ' done.</b> ' + (left.length ? 'Next: ' + e(left[0].t) + '.' : 'All set. Nice work.') + '</p><div class="dpbar"><i style="width:' + n / L.length * 100 + '%"></i></div>';
  }
  return '<section class="dpc" id="dpcard" aria-label="Day Plan">' + dpStrip(k, t) + '<div class="b"><div>' + b + '</div>' + pgBtn(btn, 'data-nav="dp"', 'gold') + '</div></section>';
}
function dpFill() { var el = document.getElementById('dcdp'); if (!el) return; var h = DP && DPC === PP_CO ? dpCard() : ''; el.hidden = !h; el.innerHTML = h; if (h) { bindRtabs(); var b = el.querySelector('[data-nav="dp"]'), go = b.onclick; b.onclick = function (ev) { DPN = 0; if (go) go.call(b, ev); }; } dpTick(); }
