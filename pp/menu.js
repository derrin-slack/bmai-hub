/* BMAI Hub, facilitator side: the side menu (slim rail on a computer, Menu button on a phone), Certificate Signatures and the Library.
   Uses globals from review.html, fac-eval.js, roster.js and messages.js: app, K, WHO, TAB, RSUB, LIST, PP_CO, render, supNew, mgOk, roLead, evSigCard, evSigBind.
   To add a page to the menu, add one line to navMap(). */
var NAVO = '', NAVPIN = false, NAVT = null, NAVH = '', LIBS = 'fac', LIBD = null;
var NAVI = {
  today: 'M5 6h14v14H5zM5 10h14M9 3v4M15 3v4', learn: 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M16 4.5a3.5 3.5 0 0 1 0 6.5M18 14.5c2.2.8 3.5 2.7 3.5 5.5',
  proof: 'M8 4h8v3H8zM8 5H5v16h14V5h-3M8.5 14l2.5 2.5 4.5-5', rep: 'M4 20h16M7 20v-7M12 20V5M17 20v-10',
  set: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 9.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5zM9 19.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z', lib: 'M4 5h5v15H4zM9 5h5v15H9zM15 6l4-1 3 14-4 1z'
};
function navWaiting() { return (LIST || []).reduce(function (a, m) { return a + ((m.counts && m.counts.submitted) || 0); }, 0); }
/* [where it goes, name, number waiting, web address, opens in a new tab]. A page someone can't open is left out. */
function navMap() {
  var lead = roLead(), me = WHO && WHO.personal, co = PP_CO ? '&co=' + PP_CO : '';
  return [
    ['today', 'Today', [['db', 'Dashboard'], dpOn() && ['dp', 'Day Plan'], ['at', 'Attendance'], ['ch', 'Check-Ins'], ['su', 'Support', supNew()]]],
    ['learn', 'Learners', [['rs:all', 'Roster'], ['rs:ready', 'Ready for Day One'], ['rs:pods', 'Pods'], me && ['', 'Cohort Directory', 0, '/pp/packet.html?v=directory&f=1' + co, true]]],
    ['proof', 'Labs and Proof', [['pp', 'Proof Packets', navWaiting()], ['rs:boards', 'Build Boards'], ['sc', 'Scorecards']]],
    ['rep', 'Reports', [['in', 'Insights'], ['rn', 'Release Notes'], ['cl', 'Change Log'], ['in:funder', 'Funder Report']]],
    ['set', 'Settings', [mgOk() && ['mg', 'Messages'], lead && ['rs:tasks', 'Team Tasks'], lead && ['rs:up', 'Upload Roster'], lead && ['rs:many', 'Change Many'], lead && ['sg', 'Certificate Signatures'], WHO && WHO.role === 'lead' && ['', 'Launch Wizard', 0, '/pp/launch.html']]],
    ['lib', 'Library', [['lib:fac', 'Facilitator Toolkit'], ['lib:men', 'For the Men']]]
  ].map(function (g) { return [g[0], g[1], g[2].filter(Boolean)]; }).filter(function (g) { return g[2].length; });
}
function navCur() { return TAB === 'rs' ? 'rs:' + RSUB : TAB === 'lib' ? 'lib:' + LIBS : TAB; }
function navPhone() { return window.matchMedia('(max-width:760px)').matches; }
function navBadge(n) { return n ? '<span class="rlb" aria-hidden="true">' + n + '</span><span class="vh">, ' + n + ' waiting</span>' : ''; }
function railDraw() {
  var el = document.getElementById('rail'); if (!el || !WHO) return; qlDraw();
  document.body.classList.add('hasrail'); el.inert = !!document.querySelector('.robusy');
  var cur = navCur(), map = navMap(), mine = (map.filter(function (g) { return g[2].some(function (p) { return p[0] === cur; }); })[0] || [''])[0];
  var open = NAVO || (document.body.classList.contains('railopen') ? mine || 'today' : '');
  var h = '<div class="rlhead"><img src="bmai-logo-cream.png?v=tm1" alt="BMAI"><button type="button" id="rlx">Close</button></div><div class="rlg">' + map.map(function (g) {
    var n = g[2].reduce(function (a, p) { return a + (p[2] || 0); }, 0), on = open === g[0];
    return '<button type="button" class="rlt' + (mine === g[0] ? ' mine' : '') + (on ? ' open' : '') + '" data-rlg="' + g[0] + '" aria-expanded="' + on + '" aria-controls="rl_' + g[0] + '"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + NAVI[g[0]] + '"/></svg><span>' + g[1] + '</span>' + navBadge(n) + '</button>' +
      '<div class="rlp" id="rl_' + g[0] + '" role="group" aria-label="' + g[1] + '"' + (on ? '' : ' hidden') + '><div class="rlh" aria-hidden="true">' + g[1] + '</div>' + g[2].map(function (p) {
        var c = p[0] && p[0] === cur, a = ' class="rli' + (c ? ' on' : '') + '"' + (c ? ' aria-current="page"' : '');
        return p[3] ? '<a' + a + ' href="' + p[3] + '"' + (p[4] ? ' target="_blank" rel="noopener"' : '') + '><span>' + p[1] + '</span></a>' : '<button type="button"' + a + ' data-nav="' + p[0] + '"><span>' + p[1] + '</span>' + navBadge(p[2]) + '</button>';
      }).join('') + '</div>';
  }).join('') + '</div><div class="rlfoot"><a href="#" data-lview="1">Learner view</a><a href="#" data-signout="1">Sign out</a></div>';
  if (h !== NAVH || !el.firstChild) { var f = document.activeElement, k = f && el.contains(f) && f.getAttribute('data-rlg'); el.innerHTML = NAVH = h; if (k) { f = el.querySelector('[data-rlg="' + k + '"]'); if (f) f.focus(); } }
}
function navOpen(g, pin) { clearTimeout(NAVT); NAVO = g; NAVPIN = !!pin; railDraw(); }
function navClose() { clearTimeout(NAVT); NAVO = ''; NAVPIN = false; document.body.classList.remove('railopen'); var b = document.getElementById('navbtn'); if (b) b.setAttribute('aria-expanded', 'false'); railDraw(); }
function navDrawer() { document.body.classList.add('railopen'); document.getElementById('navbtn').setAttribute('aria-expanded', 'true'); railDraw(); document.getElementById('rlx').focus(); }
function navGo(to) {
  var a = to.split(':');
  TAB = a[0]; if (a[0] === 'rs') { RSUB = a[1]; UP = null; CM = null; } if (a[0] === 'lib') LIBS = a[1]; if (a[0] === 'in') { INF = false; FDASK = false; INV = a[1] === 'funder' ? 'fund' : a[1] || 'all'; }
  navClose(); window.scrollTo(0, 0); render();
}
/* the tour points at a page inside the menu, so open the group that holds it */
function navShow(sel) { var e = /data-nav/.test(sel) && document.querySelector(sel), p = e && e.closest('.rlp'); if (!p) return navClose(); if (navPhone()) document.body.classList.add('railopen'); navOpen(p.id.slice(3), true); }
(function () {
  document.addEventListener('click', function (e) {
    var t = e.target.closest ? e.target : null; if (!t) return; var b;
    if ((b = t.closest('[data-nav]'))) return navGo(b.getAttribute('data-nav'));
    if ((b = t.closest('[data-rlg]'))) { var g = b.getAttribute('data-rlg'); if (navPhone()) return navOpen(g, true); return NAVO === g && NAVPIN ? navClose() : navOpen(g, true); }
    if (t.closest('#navbtn')) return navDrawer();
    if (t.closest('#rlx') || t.closest('#railbg')) { navClose(); document.getElementById('navbtn').focus(); return; }
    if (t.closest('#rail a')) return setTimeout(navClose, 0);
    if (NAVO && TI < 0 && !t.closest('#rail')) navClose(); /* the tour keeps its group open */
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || (!NAVO && !document.body.classList.contains('railopen')) || document.getElementById('tour')) return;
    var g = NAVO, ph = navPhone(); navClose(); var b = ph ? document.getElementById('navbtn') : document.querySelector('[data-rlg="' + g + '"]'); if (b) b.focus();
  });
  var r = document.getElementById('rail');
  r.addEventListener('pointerover', function (e) { if (e.pointerType !== 'mouse' || navPhone()) return; clearTimeout(NAVT); var b = e.target.closest('[data-rlg]'); if (!b || NAVPIN) return; var g = b.getAttribute('data-rlg'); if (g !== NAVO) NAVT = setTimeout(function () { navOpen(g, false); }, NAVO ? 90 : 60); });
  r.addEventListener('pointerleave', function (e) { if (e.pointerType !== 'mouse' || NAVPIN || navPhone()) return; clearTimeout(NAVT); NAVT = setTimeout(navClose, 260); });
  r.addEventListener('focusout', function (e) { if (NAVO && !navPhone() && !document.getElementById('tour') && e.relatedTarget && !r.contains(e.relatedTarget)) navClose(); });
  window.matchMedia('(max-width:760px)').addEventListener('change', navClose);
})();

/* ---------- Settings > Certificate Signatures (moved from the Dashboard) ---------- */
function sgView() {
  app.innerHTML = '<div class="row0"><h1 class="roh">Certificate Signatures</h1><div id="sgb"><span class="spin"></span> Loading...</div></div>'; bindRtabs();
  ppCall('aDash', [K]).then(function (r) { DB = r; if (TAB !== 'sg') return; document.getElementById('sgb').innerHTML = r.sigs ? evSigCard(r) : '<section class="rocard"><p>Only the lead facilitator can open the signature links.</p></section>'; evSigBind(r); })
    .catch(function (e) { var b = document.getElementById('sgb'); if (b) b.innerHTML = '<div class="err">' + ppEsc(e.message) + '</div>'; });
}

/* ---------- Library ----------
   Files come from the BMAI Drive folder through the hub, so nobody needs a Google account. Replace a file in Drive under the same name and the Library opens the new one.
   A card is [id or web address, name, what it is for, type]. Ids are matched to file names in Lib.gs. */
var LIB2 = {
  fac: [
    ['Run the sessions', [['fw', 'Facilitator Workbook', 'The men\u2019s pages on the left, your notes on the right. The toolkit is pages T1 to T7.', 'Fillable PDF'], ['present.html?day=', 'Presenter Screens', 'The big-screen version, with live demos and clocks. Always the newest.', 'days'],
      ['slides', 'Backup Slides', 'The same screens as editable PowerPoint, with notes.', 'slides'], ['toolkit', 'Cohort 1 Toolkit', 'December\u2019s run of show, guide and slides, in Know More Academy.', 'Web page']]],
    ['Print and hand out', [['fwp', 'Facilitator Workbook, Print', 'For the print shop. Color, bound.', 'PDF'], ['pwp', 'Participant Workbook, Print', 'For the print shop. Color, bound.', 'PDF'], ['pk', 'Print Packet', 'Build briefs, twist cards, job postings and signs. The same for every cohort.', 'PDF'], ['gp', 'Graduation Program', 'Type in the names, then print. Holds 16.', 'Fillable PDF']]]
  ],
  men: [
    ['What the men use', [['pw', 'Participant Workbook', 'His pages for all four days. He can type in it.', 'Fillable PDF'], ['BMAI-Where-Do-I-Go-Track-B.pdf', 'Where Do I Go?', 'The workbook, the hub and Coursera, in one place.', 'PDF', 'wd'], ['BMAI-Checklist-Track-B.pdf', 'Credential Checklist', 'What it takes to earn it, ready to tick off.', 'PDF', 'cl'], ['BMAI-Road-Map-Track-B.pdf', 'Credential Road Map', 'Every step from Day 1 to the credential.', 'PDF', 'rm'], ['BMAI-Workbook-Pages-20-and-22.pdf', 'Meet the Characters', 'Workbook pages 20 and 22, for Labs 2.3 and 2.4.', 'PDF']]],
    ['What he can show an employer', [['g1', 'Credential Guide', 'What AI-Ready Professional means and how to check it.', 'PDF'], ['g2', 'Completion Guide', 'What the Certificate of Completion means and how to check it.', 'PDF']]]
  ]
};
var LIB1 = {
  fac: [['Run the sessions', [['toolkit', 'Facilitator Toolkit', 'Run of show, facilitator guide, slides and session materials, in Know More Academy.', 'Web page']]]],
  men: [['What the men use', [['BMAI-Where-Do-I-Go-Learner-Guide.pdf', 'Where Do I Go?', 'The hub and Know More Academy, for the men.', 'PDF'], ['BMAI-Credential-Checklist.pdf', 'Credential Checklist', 'Each credential requirement, ready to tick off.', 'PDF'], ['BMAI-Credential-Road-Map.pdf', 'Credential Road Map', 'Every step from Day 1 to the BMAI credential.', 'PDF'], ['BMAI-Meet-the-Characters-Workbook-p16.pdf', 'Meet the Characters', 'Workbook page 16, for Labs 2.3 and 2.4.', 'PDF']]], LIB2.men[1]]
};
var LBK = { 'Facilitator Workbook': 'notes', 'Presenter Screens': 'screen', 'Backup Slides': 'slides', 'Cohort 1 Toolkit': 'tools', 'Facilitator Toolkit': 'tools', 'Facilitator Workbook, Print': 'print', 'Participant Workbook, Print': 'print', 'Print Packet': 'cards', 'Graduation Program': 'grad', 'Where Do I Go?': 'map', 'Credential Checklist': 'list', 'Credential Road Map': 'road', 'Meet the Characters': 'cast', 'Credential Guide': 'cert', 'Completion Guide': 'grad' };
var LIBTK = 'https://www.knowmoretraining.com/path-player?courseid=bmai-facilitator-toolkit-track-b&unit=6b1c92a3e6682e8722093ce9Unit';
function libView() {
  var L = (PP_CO && PP_CO !== 'c1' ? LIB2 : LIB1)[LIBS], me = roLead();
  var when = function (id) { var x = LIBD && LIBD[id]; return x ? ' | ' + new Date(x).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : ''; };
  var open = function (href, t, label) { return '<a class="lbo" href="' + ppEsc(href) + '" target="_blank" rel="noopener" aria-label="' + ppEsc(label || 'Open ' + t) + '">'; };
  app.innerHTML = '<div class="row0"><h1 class="roh">Library</h1><p class="rop">Only the current version shows. Files open right here, with no Google account.</p>' +
    '<div class="pdmode" role="group" aria-label="Library shelf" style="align-self:flex-start">' + [['fac', 'Facilitator Toolkit'], ['men', 'For the Men']].map(function (s) { return '<button type="button" data-nav="lib:' + s[0] + '" aria-pressed="' + (LIBS === s[0]) + '">' + s[1] + '</button>'; }).join('') + '</div><div id="lbm" role="status"></div>' +
    L.map(function (g) {
      return '<h2 class="lbh">' + g[0] + '</h2><div class="lbg">' + g[1].filter(function (c) { return c[3] !== 'days' || me; }).map(function (c) {
        var b, t = c[3], id = c[4] || c[0];
        if (t === 'days') { t = 'Lead only'; b = [1, 2, 3, 4].map(function (n) { return open(c[0] + n, c[1], 'Open the Day ' + n + ' presenter') + 'Day ' + n + '</a>'; }).join(''); }
        else if (t === 'slides') { t = 'PowerPoint'; b = [1, 2, 3, 4].map(function (n) { return '<button type="button" class="lbo" data-lib="s' + n + '" aria-label="Get the Day ' + n + ' backup slides">Day ' + n + '</button>'; }).join(''); }
        else if (c[0] === 'toolkit') b = open(LIBTK, c[1]) + 'Open</a>';
        else if (/\.pdf$/.test(c[0])) b = open(c[0], c[1]) + 'Open</a>';
        else b = '<button type="button" class="lbo" data-lib="' + c[0] + '" aria-label="Open ' + ppEsc(c[1]) + '">Open</button>';
        var A = LBA[LBK[c[1]] || 'book'];
        return '<article class="lbc ill"><div class="lba" style="background:' + A[0] + '">' + A[1] + '</div><h3>' + c[1] + '</h3><p>' + c[2] + '</p><div class="lbf"><span>' + t + when(id) + '</span><div>' + b + '</div></div></article>';
      }).join('') + '</div>';
    }).join('') + '</div>'; bindRtabs();
  [].forEach.call(app.querySelectorAll('[data-lib]'), function (b) { b.onclick = function () { var id = b.getAttribute('data-lib'); libOpen(b, 'aLibGet', [K, id], /^s\d$/.test(id)); }; });
  if (!LIBD) { LIBD = {}; ppCall('aLibList', [K]).then(function (r) { LIBD = r || {}; if (TAB === 'lib' && !app.querySelector('.lbo[disabled]')) libView(); }).catch(function () { LIBD = null; }); }
}
