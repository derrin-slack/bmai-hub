/* BMAI Hub, learner side, Cohort 2 onward: six tabs in place of eight, and the Library. Cohort 1 keeps its own tabs.
   Uses globals from packet.html, help.js and libart.js: app, T, ME, CW, VIEW, ICON, ROADMAP, CHECKLIST, GUIDE, counts, bindShell, tabbar, supCard, ppCall, ppEsc, LBA. */
/* [first page, name, short name for phones, icon, pages inside] */
var MNT = [
  ['db', 'Dashboard', 'Dashboard', 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6'],
  ['ck', 'Check-In', 'Check-In', 'M5 5h14v15H5zM5 10h14M9 3v4M15 3v4M9 15l2 2 4-4', [['ck', 'Daily Check-In'], ['ch', 'Study Challenge']]],
  ['lb', 'Labs', 'Labs', 'M9 3h6M10 3v6l-5 10h14l-5-10V3'],
  ['pp', 'Proof Packet', 'Packet', 'M8 4h8v3H8zM8 5H5v16h14V5h-3M9 12h6M9 16h6', [['pp', 'My Packet'], ['sc', 'Self-Check'], ['my', 'Make It Yours']]],
  ['dir', 'Cohort', 'Cohort', 'M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6M17 5a3 3 0 0 1 0 6M18 14c2 1 3.5 3 3.5 6'],
  ['lib', 'Library', 'Library', 'M4 5h5v15H4zM9 5h5v15H9zM15 6l4-1 3 14-4 1z']
];
function mnTabs() {
  document.body.classList.add('mn');
  var locked = !ME.built && counts() < 8, cur = VIEW.indexOf('lab') === 0 || VIEW === 'pt' || VIEW === 'bb' ? 'lb' : VIEW, sub = null;
  var h = '<div class="tabwrap" id="tabwrap"><div class="tabbar"><nav class="tabs" id="tabs" aria-label="Hub sections">' + MNT.map(function (g) {
    var on = g[0] === cur || (g[4] || []).some(function (p) { return p[0] === cur; }); if (on && g[4]) sub = g[4];
    return '<button class="tab' + (on ? ' on' : '') + '" data-tab="' + g[0] + '"' + (on ? ' aria-current="' + (g[4] ? 'true' : 'page') + '"' : '') + '><svg class="mni" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + g[3] + '"/></svg><span class="mnl">' + g[1] + '</span><span class="mns" aria-hidden="true">' + g[2] + '</span></button>';
  }).join('') + '</nav><div class="res"><button class="rbtn help" data-help="1">' + ICON.help + 'Get Help</button></div></div></div>';
  if (sub) h += '<nav class="mnsub" id="mnsub" aria-label="In this section">' + sub.map(function (p) { return '<button type="button" data-tab="' + p[0] + '"' + (p[0] === cur ? ' class="on" aria-current="page"' : '') + '>' + (p[0] === 'my' && locked ? ICON.lock : '') + p[1] + '</button>'; }).join('') + '</nav>';
  return h;
}
/* on a phone the tabs sit at the bottom, so Get Help moves into the header */
function mnMeta() { return CW ? '<button type="button" class="mhelp" data-help="1">Get Help</button>' : ''; }

/* ---------- Library ---------- */
function libMine() {
  var card = function (art, t, p, type, open) { return '<article class="lbc ill"><div class="lba" style="background:' + LBA[art][0] + '">' + LBA[art][1] + '</div><h3>' + t + '</h3><p>' + p + '</p><div class="lbf"><span>' + type + '</span><div>' + open + '</div></div></article>'; };
  var link = function (h, t) { return '<a class="lbo" href="' + h + '" target="_blank" rel="noopener" aria-label="Open ' + t + '">Open</a>'; }, get = function (id, t) { return '<button type="button" class="lbo" data-lib="' + id + '" aria-label="Open ' + t + '">Open</button>'; };
  app.innerHTML = tabbar() + '<div class="wrap"><div><h1 style="font-size:30px;margin:0 0 4px">Library</h1><p style="margin:0">Everything you need, always the latest version.</p></div><div id="lbm" role="status"></div><div class="lbg">' +
    (CW ? card('book', 'Participant Workbook', 'Your pages for all four days. You can type in it.', 'Fillable PDF', get('pw', 'Participant Workbook')) : '') +
    card('map', 'Where Do I Go?', CW ? 'The workbook, the hub and Coursera, in one place.' : 'The hub and Know More Academy, in one place.', 'PDF', link(GUIDE, 'Where Do I Go?')) +
    card('list', 'Credential Checklist', 'What it takes to earn it, ready to tick off.', 'PDF', link(CHECKLIST, 'Credential Checklist')) +
    card('road', 'Credential Road Map', 'Every step from Day 1 to the credential.', 'PDF', link(ROADMAP, 'Credential Road Map')) +
    card('cast', 'Meet the Characters', CW ? 'Workbook pages 20 and 22, for Labs 2.3 and 2.4.' : 'Workbook page 16, for Labs 2.3 and 2.4.', 'PDF', link(CW ? '/pp/BMAI-Workbook-Pages-20-and-22.pdf' : '/pp/BMAI-Meet-the-Characters-Workbook-p16.pdf', 'Meet the Characters')) +
    '</div><h2 class="lbh">Show an employer</h2><div class="lbg">' +
    card('cert', 'Credential Guide', 'What AI-Ready Professional means and how to check it.', 'PDF', get('g1', 'Credential Guide')) + card('grad', 'Completion Guide', 'What the Certificate of Completion means and how to check it.', 'PDF', get('g2', 'Completion Guide')) + '</div>' + supCard() + '</div>';
  bindShell(); [].forEach.call(app.querySelectorAll('[data-lib]'), function (b) { b.onclick = function () { libOpen(b, 'libGet', [T, b.getAttribute('data-lib')]); }; });
}
