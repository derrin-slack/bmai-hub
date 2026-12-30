/* Facilitator Hub: User Reviews QR codes, Release Notes, Insights and credential issuing.
   Loaded by review.html after its own script; uses its globals (app, K, WHO, DB, TAB, rtabs, bindRtabs). */
function evErr(e) { return /unknown/i.test(e.message) ? '<div class="dbcard"><h2 class="dbh2">Almost ready</h2><p style="margin:0">This tab switches on as soon as the one-time Google permission for the hub is finished. Everything else in the hub works as usual.</p></div>' : '<div class="err">' + ppEsc(e.message) + '</div>'; }
var EVS = { rn: null, rnn: null, rnroom: null, rnd: null, rnTimer: null, ins: null, scope: 'all' };

function evQrSvg(url, px) {
  try { var q = qrcode(0, 'M'); q.addData(url); q.make(); return q.createSvgTag({ cellSize: 4, margin: 2, scalable: true }).replace('<svg ', '<svg width="' + px + '" height="' + px + '" role="img" aria-label="QR code" style="flex:none;background:#fff" '); }
  catch (e) { return '<div class="muted">QR code could not be drawn.</div>'; }
}
function evModal(inner, wide) {
  var M = document.getElementById('evm') || document.body.appendChild(Object.assign(document.createElement('div'), { id: 'evm' }));
  M.innerHTML = '<div class="evbg" id="evbg"><div class="evdlg' + (wide ? ' wide' : '') + '" role="dialog" aria-modal="true">' + inner + '</div></div>';
  var close = function () { M.innerHTML = ''; document.removeEventListener('keydown', esc); };
  var esc = function (e) { if (e.key === 'Escape') close(); };
  document.addEventListener('keydown', esc);
  document.getElementById('evbg').onclick = function (e) { if (e.target.id === 'evbg') close(); };
  [].forEach.call(M.querySelectorAll('[data-close]'), function (b) { b.onclick = close; });
  return { el: M, close: close };
}

/* ---------- dashboard pieces ---------- */
function evDbTop(r) {
  var ev = r.ev || {}, due = ev.rnDue || [], lead = typeof WHO !== 'undefined' && WHO && (WHO.role === 'lead' || WHO.role === 'pitch');
  var art = {
    rn: '<svg viewBox="0 0 160 96" width="100%" height="96" aria-hidden="true"><rect x="46" y="12" width="58" height="74" rx="6" fill="#fff" stroke="#8a6100" stroke-width="3"/><path d="M58 32h34M58 44h34M58 56h22" stroke="#8a6100" stroke-width="3" stroke-linecap="round"/><path d="M98 70l26-26 8 8-26 26-11 3z" fill="#ffbb00" stroke="#14110f" stroke-width="2.5" stroke-linejoin="round"/></svg>',
    qr: '<svg viewBox="0 0 160 96" width="100%" height="96" aria-hidden="true"><rect x="54" y="8" width="52" height="82" rx="9" fill="#14110f"/><rect x="60" y="18" width="40" height="58" rx="3" fill="#fff"/><g fill="#0f6b58"><rect x="64" y="22" width="12" height="12"/><rect x="84" y="22" width="12" height="12"/><rect x="64" y="42" width="12" height="12"/><rect x="82" y="42" width="5" height="5"/><rect x="90" y="48" width="6" height="6"/><rect x="82" y="56" width="6" height="6"/><rect x="64" y="60" width="32" height="5"/></g></svg>',
    pr: '<svg viewBox="0 0 160 96" width="100%" height="96" aria-hidden="true"><rect x="30" y="12" width="100" height="58" rx="5" fill="#f5f3ef"/><rect x="40" y="22" width="44" height="8" rx="2" fill="#14110f"/><rect x="40" y="38" width="24" height="22" rx="3" fill="#0f6b58"/><rect x="68" y="38" width="24" height="22" rx="3" fill="#ffbb00"/><rect x="96" y="38" width="24" height="22" rx="3" fill="#8c2f36"/><path d="M80 70v10M62 88l18-10 18 10" stroke="#ffbb00" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    sc: '<svg viewBox="0 0 160 96" width="100%" height="96" aria-hidden="true"><path d="M80 4 L40 88 H120 Z" fill="#ffbb00" opacity=".25"/><rect x="34" y="14" width="92" height="52" rx="5" fill="#14110f" stroke="#ffbb00" stroke-width="3"/><path d="M48 54l16-16 12 10 18-20 18 14" fill="none" stroke="#45c4a8" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/><circle cx="80" cy="84" r="8" fill="#ffbb00"/><path d="M68 92c2-6 22-6 24 0" stroke="#ffbb00" stroke-width="3" fill="none"/></svg>'
  };
  var card = function (bg, ink, artHtml, kicker, title, text, btn, dark) {
    return '<section class="dbcard" style="padding:0;overflow:hidden;gap:0;' + (dark ? 'background:#4a2023;border-color:#4a2023;color:#fff' : '') + '"><div style="background:' + bg + ';padding:10px 16px 6px">' + artHtml + '</div><div style="padding:14px 18px 18px;display:flex;flex-direction:column;gap:8px;flex:1"><div style="font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:' + ink + '">' + kicker + '</div><h2 class="dbh2" style="margin:0' + (dark ? ';color:#fff' : '') + '">' + title + '</h2><div style="font-size:14px;line-height:1.4;flex:1;color:' + (dark ? '#f0dfe0' : '#545455') + '">' + text + '</div><div>' + btn + '</div></div></section>';
  };
  var h = '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:16px">';
  h += card('#fff3cc', '#8a6100', art.rn, due.length ? due.length + ' due' : 'All caught up', 'Release Notes', due.length ? due.map(function (x) { return ppEsc(x.label) + (x.late ? ' (past the two-day window)' : ''); }).join(' | ') : 'Every session has its Release Notes filed.', '<button class="dbgo" data-rt="rn" style="border-color:#14110f">' + (due.length ? 'File them now' : 'Open notes') + '</button>');
  h += card('#e7f4f0', '#0f6b58', art.qr, 'For the men', 'User Reviews QR codes', 'Show the QR for today\'s room, next to what the men are telling us.', '<button class="dbgo" data-rt="in" style="border-color:#14110f">Open QR codes</button>');
  if (lead) h += card('#2d1517', '#ffbb00', art.sc, 'Day 4 | Leaders only', 'Build Showcase', 'Each man\'s pitch, then his Lab 3.2 build, one per screen with a timer.', '<a class="dbgo" href="showcase.html" target="_blank" rel="noopener" style="background:#ffbb00;border-color:#ffbb00;color:#14110f;text-decoration:none;display:inline-block">Open showcase</a>', true);
  if (typeof WHO !== 'undefined' && WHO && WHO.role === 'lead' && WHO.personal) {
    /* one wide card under the others, so the row above stays at three */
    setTimeout(evPrDates, 0);
    return h + '</div><section class="dbcard evwide"><div class="evwa">' + art.pr + '</div><div class="evwt"><div style="font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;color:#4a2023">Lead facilitator only</div><h2 class="dbh2" style="margin:0">Presenter screens</h2><div id="evprd" style="font-size:14px;line-height:1.4;color:#545455">Track B, for the big screen. These buttons always open the newest version.</div></div><div class="evwb">' + [1, 2, 3, 4].map(function (n) { return '<a class="dbgo" href="present.html?day=' + n + '" target="_blank" rel="noopener" style="border-color:#14110f">Day ' + n + '</a>'; }).join('') + '</div></section>' +
      '<style>.evwide{padding:0!important;gap:0!important;overflow:hidden;flex-direction:row!important;flex-wrap:wrap;align-items:stretch}.evwa{background:#4a2023;flex:0 0 200px;display:flex;align-items:center;padding:12px 16px}.evwt{flex:1 1 300px;display:flex;flex-direction:column;justify-content:center;gap:6px;padding:18px 22px}.evwb{flex:0 1 auto;display:flex;flex-wrap:wrap;align-items:center;gap:10px;padding:18px 22px 18px 0}@media(max-width:860px){.evwa{flex:1 1 100%;justify-content:center}.evwb{padding:0 18px 18px;flex:1 1 100%}.evwb .dbgo{flex:1 1 40%;text-align:center}}</style>';
  }
  return h + '</div>';
}
/* the date the newest presenter was saved, so the lead knows which version he is opening */
var EV_PR = null;
function evPrDates() {
  var put = function () { var e = document.getElementById('evprd'), at = EV_PR ? Math.max.apply(null, EV_PR.map(function (x) { return x.at; })) : 0; if (e && at) e.textContent = 'Track B, for the big screen. These buttons always open the newest version. Last updated ' + new Date(at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) + '.'; };
  if (EV_PR) return put(); ppCall('aPrList', [ppStore('ppK')]).then(function (r) { EV_PR = r; put(); }).catch(function () {});
}
function evQrSection(ev) {
  var h = '<section style="display:flex;flex-direction:column;gap:10px"><h2 class="dbh2">User Reviews QR codes for ' + ppEsc((ev.qrDay || '').split(' | ')[0] || 'the next session') + '</h2>';
  if (!ev.setup) h += '<div class="dbcard"><p style="margin:0">The QR codes appear here once the one-time User Reviews setup is done.</p></div>';
  else h += '<div class="evqrs">' + (ev.qr || []).map(function (q, i) {
    return '<div class="dbcard evqr">' + (q.link ? evQrSvg(q.link, 96) : '') + '<div style="display:flex;flex-direction:column;gap:6px;flex:1;min-width:0"><b style="font-size:16px">' + ppEsc(q.room) + ' | ' + ppEsc(q.fac) + '</b><span class="muted" style="font-size:13px">User Reviews for ' + ppEsc(q.dayLabel.split(' | ')[0]) + ' | session ' + ppEsc(q.sid) + '</span><span class="muted" style="font-size:13px">' + q.count + (q.count === 1 ? ' review' : ' reviews') + ' so far</span>' +
      '<div style="display:flex;gap:8px;flex-wrap:wrap"><button class="evb dark" data-qrshow="' + i + '"' + (q.link ? '' : ' disabled') + '>Show QR</button><button class="evb" data-qrcopy="' + i + '"' + (q.link ? '' : ' disabled') + '>Copy link</button></div></div></div>';
  }).join('') + '</div>';
  return h + '</section>';
}
function evQrBind(ev) {
  [].forEach.call(app.querySelectorAll('[data-qrshow]'), function (b) {
    b.onclick = function () {
      var q = ev.qr[+b.getAttribute('data-qrshow')], px = Math.min(520, Math.floor(Math.min(innerWidth, innerHeight) * 0.68));
      evModal('<div style="padding:26px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px"><div class="k" style="font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#0f6b58">User Reviews | about 3 minutes</div><h2 style="margin:0;font-family:Archivo,Arial,sans-serif;font-size:30px">' + ppEsc(q.dayLabel) + ' | ' + ppEsc(q.room) + '</h2><p style="margin:0;font-size:17px">Open your phone camera and point it here.</p>' + evQrSvg(q.link, px) + '<button class="evb" data-close="1">Close</button></div>', true);
    };
  });
  [].forEach.call(app.querySelectorAll('[data-qrcopy]'), function (b) {
    b.onclick = function () { var q = ev.qr[+b.getAttribute('data-qrcopy')]; var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy link'; }, 1600); }; try { navigator.clipboard.writeText(q.link).then(done, function () { prompt('Copy this link', q.link); }); } catch (e) { prompt('Copy this link', q.link); } };
  });
}
function evDbBind(r) {
  var ev = r.ev || {};
  evSigBind(r);
  [].forEach.call(app.querySelectorAll('[data-lab]'), function (b) { b.onclick = function () { evLabOpen(b.getAttribute('data-lab'), b.getAttribute('data-nm')); }; });
  [].forEach.call(app.querySelectorAll('[data-icomp]'), function (b) {
    b.onclick = function () {
      var x = r.rows.filter(function (y) { return y.id === b.getAttribute('data-icomp'); })[0]; if (!x) return;
      var m = evModal('<div class="evhead"><div class="k">Certificate of Completion | Certifier</div><h2>Issue ' + ppEsc(x.full) + '\'s Certificate of Completion?</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><div style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:12px">' +
        '<p style="margin:0">He attended ' + x.att + ' of 4 days. Every man with at least 3 days gets this certificate, and men who earn the AI-Ready Professional credential get it too.</p><p style="margin:0">Certifier creates the Certificate of Completion in the name <b>' + ppEsc(x.full) + '</b>, issues it today and emails it to him. This cannot be undone from the hub.</p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="dbgo" id="evgo" style="border-color:#14110f">Issue Completion</button><button class="evb" data-close="1">Cancel</button><span id="evmsg" class="muted"></span></div></div>');
      document.getElementById('evgo').onclick = function () {
        var g = document.getElementById('evgo'), msg = document.getElementById('evmsg'); g.disabled = true; msg.textContent = 'Issuing through Certifier...';
        ppCall('aIssueComp', [K, x.id]).then(function (res) {
          x.comp = { ok: true, at: res.issued.at, url: res.issued.url };
          m.el.querySelector('.evdlg').innerHTML = '<div class="evhead"><div class="k">Issued</div><h2>' + ppEsc(res.name) + ' has his Certificate of Completion</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><div style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:12px"><p style="margin:0">Certifier emailed it to him just now.' + (res.issued.url ? ' <a href="' + ppEsc(res.issued.url) + '" target="_blank" rel="noopener">See it</a>' : '') + '</p><div><button class="evb" data-close="1">Done</button></div></div>';
          [].forEach.call(m.el.querySelectorAll('[data-close]'), function (c) { c.onclick = function () { m.close(); dbRender(); }; });
        }).catch(function (e) { g.disabled = false; msg.innerHTML = '<span style="color:#9c2b2b;font-weight:600">' + ppEsc(e.message) + '</span>'; });
      };
    };
  });
  [].forEach.call(app.querySelectorAll('[data-issue]'), function (b) {
    b.onclick = function () {
      var x = r.rows.filter(function (y) { return y.id === b.getAttribute('data-issue'); })[0]; if (!x) return;
      var m = evModal('<div class="evhead"><div class="k">BMAI credential | Certifier</div><h2>Issue ' + ppEsc(x.full) + '\'s credential?</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><div style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:12px">' +
        '<p style="margin:0">He has met every requirement: ' + x.att + ' of 4 days, ' + x.approved + ' of 8 Proof Packet pieces approved and a released scorecard.</p><p style="margin:0">Certifier creates the BMAI AI-Ready Professional credential in the name <b>' + ppEsc(x.full) + '</b>, issues it today and emails it to him. This cannot be undone from the hub.</p>' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;align-items:center"><button class="dbgo" id="evgo" style="border-color:#14110f">Issue credential</button><button class="evb" data-close="1">Cancel</button><span id="evmsg" class="muted"></span></div></div>');
      document.getElementById('evgo').onclick = function () {
        var g = document.getElementById('evgo'), msg = document.getElementById('evmsg'); g.disabled = true; msg.textContent = 'Issuing through Certifier...';
        ppCall('aIssue', [K, x.id]).then(function (res) {
          x.issued = res.issued;
          m.el.querySelector('.evdlg').innerHTML = '<div class="evhead"><div class="k">Issued</div><h2>' + ppEsc(res.name) + ' has his credential</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><div style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:12px"><p style="margin:0">Certifier emailed it to him just now.' + (res.issued.url ? ' <a href="' + ppEsc(res.issued.url) + '" target="_blank" rel="noopener">See his credential</a>' : '') + '</p><div><button class="evb" data-close="1">Done</button></div></div>';
          [].forEach.call(m.el.querySelectorAll('[data-close]'), function (c) { c.onclick = function () { m.close(); dbRender(); }; });
        }).catch(function (e) { g.disabled = false; msg.innerHTML = '<span style="color:#9c2b2b;font-weight:600">' + ppEsc(e.message) + '</span>'; });
      };
    };
  });
}
function evCompCell(r, x) {
  var c = x.comp; if (!c || (!c.ok && !c.at)) return '';
  if (c.at) return '<div style="margin-top:6px;font-size:12.5px">' + (c.url ? '<a href="' + ppEsc(c.url) + '" target="_blank" rel="noopener" style="font-weight:700">Completion issued</a>' : '<b style="color:#0f6b58">Completion issued</b>') + ' | <a href="certprint.html?id=' + encodeURIComponent(x.id) + '" target="_blank" rel="noopener">Print</a></div>';
  if (!r.me || !r.me.canIssue) return '<div class="muted" style="margin-top:6px;font-size:12.5px">Completion ready</div>';
  var ok = r.me.compReady && r.me.certifier;
  return '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px"><button class="evb" data-icomp="' + ppEsc(x.id) + '"' + (ok ? '' : ' disabled title="Set up the Certificate of Completion in Certifier first. You can print it now."') + '>Issue Completion</button><a class="evb" style="text-decoration:none;display:inline-flex;align-items:center" href="certprint.html?id=' + encodeURIComponent(x.id) + '" target="_blank" rel="noopener">Print</a></div>';
}
function evIssueCell(r, x) {
  return evIssueCell0(r, x) + evCompCell(r, x);
}
function evIssueCell0(r, x) {
  if (x.issued) return x.issued.url ? '<a href="' + ppEsc(x.issued.url) + '" target="_blank" rel="noopener" style="font-weight:700">Issued ' + new Date(x.issued.at).toLocaleDateString([], { month: 'short', day: 'numeric' }) + '</a>' : '<b style="color:#0f6b58">Issued</b>';
  if (!r.me || !r.me.canIssue) return '<span class="muted">' + (x.status === 'ready' ? 'Ready to issue' : 'Not yet') + '</span>';
  var ok = x.status === 'ready' && r.me.certifier;
  var why = x.status !== 'ready' ? 'Unlocks when he has 3 of 4 days, all 8 pieces approved and a released scorecard' : (!r.me.certifier ? 'Connect Certifier first' : 'Issue his BMAI credential');
  return '<button class="evb' + (ok ? ' gold' : '') + '" data-issue="' + ppEsc(x.id) + '" title="' + why + '"' + (ok ? '' : ' disabled') + '>Issue credential</button>';
}

/* ---------- Release Notes ---------- */
function rnView() {
  app.innerHTML = rtabs() + inNav('rn') + '<div class="dbw"><div class="center"><span class="spin"></span> Loading Release Notes...</div></div>'; bindRtabs();
  ppCall('aRnList', [K]).then(function (l) {
    EVS.rn = l;
    if (!EVS.rnn) { var due = l.days.filter(function (d) { return d.status === 'due' || d.status === 'late' || d.status === 'draft'; })[0] || l.days.filter(function (d) { return d.status === 'optional'; }).slice(-1)[0], held = l.days.filter(function (d) { return d.held; }); EVS.rnn = (due || held[held.length - 1] || l.days[0]).n; }
    if (!EVS.rnroom) EVS.rnroom = l.myRoom;
    rnLoad();
  }).catch(function (e) { app.querySelector('.dbw').innerHTML = evErr(e); });
}
function rnLoad() {
  ppCall('aRnGet', [K, EVS.rnn, EVS.rnroom]).then(function (g) {
    EVS.rng = g; var n = g.notes || {};
    EVS.rnd = { hours: n.hours == null ? '' : n.hours, timing: n.timing || '', attended: n.attended == null ? (g.room === 'ALL' && g.att.marked ? g.att.attended : '') : n.attended, stayed: n.stayed == null ? (g.room === 'ALL' && g.att.marked ? g.att.stayed : '') : n.stayed,
      s: n.s || {}, pp: n.pp == null ? '' : n.pp, pf: n.pf == null ? '' : n.pf, arc: n.arc || [], lecture: n.lecture || '', build: n.build || '', verify: n.verify == null ? '' : n.verify, landed: n.landed || [], adjust: n.adjust || [],
      barriers: n.barriers || [], eRoom: n.eRoom == null ? '' : n.eRoom, eOwn: n.eOwn == null ? '' : n.eOwn, themes: n.themes || [], themeOther: n.themeOther || '', follow: n.follow || [], followOther: n.followOther || '', access: n.access || [],
      checkOn: n.checkOn || '', moment: n.moment || '', diff: n.diff || '', nextFac: n.nextFac || '', change: n.change || '', changeCat: n.changeCat || '' };
    rnRender();
  }).catch(function (e) { app.querySelector('.dbw').innerHTML = evErr(e); });
}
function rnScale(key, lo, hi, cur, lab) {
  var h = '<div class="rnscale" role="group" aria-label="' + ppEsc(lab || key) + '">';
  for (var i = lo; i <= hi; i++) h += '<button type="button" class="rnd' + (String(cur) === String(i) ? ' on' : '') + '" data-one="' + key + '|' + i + '" aria-pressed="' + (String(cur) === String(i)) + '">' + i + '</button>';
  return h + '</div>';
}
function rnMulti(key, opts, cur) { return '<div class="rnchips">' + opts.map(function (o) { var on = cur.indexOf(o) >= 0; return '<button type="button" class="rnc' + (on ? ' on' : '') + '" data-many="' + key + '|' + ppEsc(o) + '" aria-pressed="' + on + '">' + ppEsc(o) + '</button>'; }).join('') + '</div>'; }
function rnOne(key, opts, cur) { return '<div class="rnchips">' + opts.map(function (o) { var on = cur === o; return '<button type="button" class="rnc' + (on ? ' on' : '') + '" data-pick="' + key + '|' + ppEsc(o) + '" aria-pressed="' + on + '">' + ppEsc(o) + '</button>'; }).join('') + '</div>'; }
function rnRender(msg) {
  var L = EVS.rn, g = EVS.rng, d = EVS.rnd, n = g.notes || {}, h = '';
  var STC = { filed: ['Filed', '#0f6b58', '#e0f4ef'], draft: ['Draft saved', '#8a6100', '#fff4d6'], due: ['Due', '#9c2b2b', '#fbeceb'], late: ['Past two days', '#9c2b2b', '#fbeceb'], upcoming: ['Upcoming', '#545455', '#ece7df'], optional: ['Optional', '#545455', '#ece7df'] };
  h += '<section class="dbhero"><div style="flex:1 1 380px"><div class="k">Release Notes | about 4 minutes | due within 2 days of the session</div><h1>How did your room go?</h1><div class="s">Your read sits next to the men\'s User Reviews on the Insights tab, statement by statement. Co-facilitators each file their own.</div></div></section>';
  h += '<div class="atdays" role="tablist" aria-label="Sessions">' + L.days.map(function (x) { var s = STC[x.status]; return '<button class="atday' + (x.n === g.n ? ' on' : '') + '" data-rnn="' + x.n + '">' + ppEsc(x.label) + '<small style="color:' + (x.n === g.n ? '#ffbb00' : s[1]) + '">' + s[0] + '</small></button>'; }).join('') + '</div>';
  if (msg) h += msg;
  if (WHO && !WHO.personal) h += '<div class="err">Filing Release Notes needs your personal facilitator key.</div>';
  var sec = function (t, inner, sub) { return '<section class="dbcard"><h2 class="dbh2">' + t + '</h2>' + (sub ? '<p class="muted" style="margin:0;font-size:13px">' + sub + '</p>' : '') + inner + '</section>'; };
  h += sec('Session', '<div class="rngrid"><div><div class="rnl">Your room</div>' + rnOne('room', L.rooms.map(function (r) { return r.name; }), (L.rooms.filter(function (r) { return r.c === g.room; })[0] || {}).name) + '</div>' +
    '<div><div class="rnl">Facilitator</div><div>' + ppEsc(L.me.first + ' ' + L.me.last) + ' (from your key) | ' + (L.me.role === 'lead' ? 'Lead' : 'Co-facilitator') + '</div></div>' +
    '<div><div class="rnl">Attendance</div><div>' + (g.att.marked ? g.att.attended + ' of ' + g.att.registered + ' attended, ' + g.att.stayed + ' stayed the whole day (whole cohort, from the Attendance tab)' : 'Not entered on the Attendance tab yet') + '</div></div></div>' +
    '<div class="rngrid"><div><label class="rnl" for="rnatt">Attended ' + (g.room === 'ALL' ? '' : 'in your room') + '</label><input id="rnatt" class="rni" inputmode="numeric" data-txt="attended" value="' + ppEsc(d.attended) + '"></div><div><label class="rnl" for="rnst">Stayed the whole session</label><input id="rnst" class="rni" inputmode="numeric" data-txt="stayed" value="' + ppEsc(d.stayed) + '"></div><div><label class="rnl" for="rnh">Delivery hours</label><input id="rnh" class="rni" inputmode="decimal" data-txt="hours" placeholder="' + g.hours + ' (standard day)" value="' + ppEsc(d.hours) + '"></div></div>' +
    '<div><div class="rnl">Timing</div>' + rnOne('timing', L.lists.timing, d.timing) + '</div>' + (g.others.length ? '<p class="muted" style="margin:0;font-size:13px">Also filed for this session: ' + g.others.map(ppEsc).join(', ') + '</p>' : ''));
  h += sec('Your read', L.dims.map(function (x) { return '<div class="rnrow"><div style="flex:1 1 300px"><b>' + ppEsc(x.fac) + '</b><div style="font-size:13px;color:#0f6b58;margin-top:2px">User Reviews: ' + ppEsc(x.men) + '</div></div>' + rnScale('s.' + x.k, 1, 5, d.s[x.k], x.label) + '</div>'; }).join(''), '1 = strongly disagree, 5 = strongly agree. Each statement is matched to one the men answer.') ;
  h += sec('Your predictions', '<div><div class="rnl">What score do you expect the men to give the program? (0 to 10)</div>' + rnScale('pp', 0, 10, d.pp) + '</div><div><div class="rnl">What score do you expect the men to give you as facilitator? (0 to 10)</div>' + rnScale('pf', 0, 10, d.pf) + '</div>');
  h += sec('The Learning Arc', '<div><div class="rnl">Which stages ran as designed?</div>' + rnMulti('arc', L.lists.arc, d.arc) + '</div><div><label class="rnl" for="rnlec">Where did lecture run long?</label><input id="rnlec" class="rni" data-txt="lecture" value="' + ppEsc(d.lecture) + '"></div>' +
    '<div><div class="rnl">About how much of the session were the men building with AI themselves?</div>' + rnOne('build', L.lists.build, d.build) + '</div><div><div class="rnl">The men practiced VERIFY or ETHICS on a real AI answer today. (1 to 5)</div>' + rnScale('verify', 1, 5, d.verify) + '</div>');
  h += sec('Activities', '<div><div class="rnl">Which activities landed?</div>' + rnMulti('landed', g.acts, d.landed) + '</div><div><div class="rnl">Which need adjusting?</div>' + rnMulti('adjust', g.acts, d.adjust) + '</div><div><div class="rnl">What got in the way?</div>' + rnMulti('barriers', L.lists.barriers, d.barriers) + '</div>');
  h += sec('The room', '<div class="rngrid"><div><div class="rnl">The room\'s energy (1 low, 5 high)</div>' + rnScale('eRoom', 1, 5, d.eRoom) + '</div><div><div class="rnl">Your own energy</div>' + rnScale('eOwn', 1, 5, d.eOwn) + '</div></div>' +
    '<div><div class="rnl">Key themes that came up</div>' + rnMulti('themes', L.lists.themes, d.themes) + '<input class="rni" style="margin-top:8px" data-txt="themeOther" placeholder="Other theme (optional)" value="' + ppEsc(d.themeOther) + '"></div>');
  h += sec('Follow-up', '<div><div class="rnl">Follow-ups you owe</div>' + rnMulti('follow', L.lists.follow, d.follow) + '<input class="rni" style="margin-top:8px" data-txt="followOther" placeholder="Other follow-up (optional)" value="' + ppEsc(d.followOther) + '"></div>' +
    '<div><div class="rnl">Accessibility requested or provided</div>' + rnMulti('access', L.lists.access, d.access) + '</div><div><label class="rnl" for="rnchk">Anyone the team should check on? <span class="muted" style="font-weight:400">Facilitators only. Goes to the watch list.</span></label><textarea id="rnchk" class="rni" data-txt="checkOn">' + ppEsc(d.checkOn) + '</textarea></div>');
  h += sec('Close', '<div><label class="rnl" for="rndf">The one thing I\'ll do differently next time, and why <span style="color:#9c2b2b">*</span></label><textarea id="rndf" class="rni" data-txt="diff">' + ppEsc(d.diff) + '</textarea></div>' +
    '<div><label class="rnl" for="rnmo">A moment or quote worth keeping (no names)</label><textarea id="rnmo" class="rni" data-txt="moment">' + ppEsc(d.moment) + '</textarea></div><div><label class="rnl" for="rnnx">What the next facilitator should know about this group</label><textarea id="rnnx" class="rni" data-txt="nextFac">' + ppEsc(d.nextFac) + '</textarea></div>' +
    '<div><label class="rnl" for="rnch">What should we change for the next cohort? <span class="muted" style="font-weight:400">One change per line. Each goes to the Change Log when you file.</span></label><textarea id="rnch" class="rni" data-txt="change">' + ppEsc(d.change) + '</textarea><div style="margin-top:8px">' + rnOne('changeCat', ['Schedule', 'Materials', 'Hub', 'Room', 'People'], d.changeCat) + '</div></div>');
  h += '<section class="dbcard" style="flex-direction:row;flex-wrap:wrap;align-items:center;gap:12px"><button class="dbgo" id="rnfile" style="border-color:#14110f">' + (n.filedAt ? 'Update filed notes' : 'File Release Notes') + '</button><span id="rnsave" class="muted" style="font-size:14px">' + (n.filedAt ? 'Filed ' + new Date(n.filedAt).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) + '. ' : '') + 'Your draft saves as you go, so you can finish it later.</span></section>';
  app.querySelector('.dbw').innerHTML = h;
  var save = function (file) {
    clearTimeout(EVS.rnTimer); var s = document.getElementById('rnsave');
    if (!WHO || !WHO.personal) return;
    s.textContent = file ? 'Filing...' : 'Saving...';
    return ppCall('aRnSave', [K, g.n, g.room, EVS.rnd, !!file]).then(function (r) {
      g.notes = g.notes || {}; if (r.filedAt) g.notes.filedAt = r.filedAt;
      s.textContent = file ? 'Filed. Thank you. It is on the Insights tab now.' : 'Draft saved ' + new Date(r.savedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.';
      if (file) { document.getElementById('rnfile').textContent = 'Update filed notes'; var day = EVS.rn.days.filter(function (x) { return x.n === g.n; })[0]; if (day) day.status = 'filed'; }
    }).catch(function (e) { s.innerHTML = '<span style="color:#9c2b2b;font-weight:600">' + ppEsc(e.message) + '</span>'; });
  };
  var later = function () { clearTimeout(EVS.rnTimer); var s = document.getElementById('rnsave'); if (s) s.textContent = 'Unsaved changes...'; EVS.rnTimer = setTimeout(function () { save(false); }, 1500); };
  [].forEach.call(app.querySelectorAll('[data-rnn]'), function (b) { b.onclick = function () { clearTimeout(EVS.rnTimer); EVS.rnn = +b.getAttribute('data-rnn'); rnLoad(); }; });
  [].forEach.call(app.querySelectorAll('[data-one]'), function (b) {
    b.onclick = function () {
      var a = b.getAttribute('data-one').split('|'), k = a[0], v = +a[1], cur;
      if (k.indexOf('s.') === 0) { cur = d.s[k.slice(2)]; d.s[k.slice(2)] = String(cur) === String(v) ? null : v; } else { cur = d[k]; d[k] = String(cur) === String(v) ? '' : v; }
      [].forEach.call(b.parentNode.children, function (c) { var on = c === b && String(cur) !== String(v); c.className = 'rnd' + (on ? ' on' : ''); c.setAttribute('aria-pressed', on); });
      later();
    };
  });
  [].forEach.call(app.querySelectorAll('[data-many]'), function (b) {
    b.onclick = function () { var a = b.getAttribute('data-many'), i = a.indexOf('|'), k = a.slice(0, i), v = b.textContent, arr = d[k], at = arr.indexOf(v); if (at >= 0) arr.splice(at, 1); else arr.push(v); var on = at < 0; b.className = 'rnc' + (on ? ' on' : ''); b.setAttribute('aria-pressed', on); later(); };
  });
  [].forEach.call(app.querySelectorAll('[data-pick]'), function (b) {
    b.onclick = function () {
      var a = b.getAttribute('data-pick'), i = a.indexOf('|'), k = a.slice(0, i), v = b.textContent;
      if (k === 'room') { var rm = EVS.rn.rooms.filter(function (r) { return r.name === v; })[0]; if (rm && rm.c !== g.room) { clearTimeout(EVS.rnTimer); EVS.rnroom = rm.c; rnLoad(); } return; }
      d[k] = d[k] === v ? '' : v; [].forEach.call(b.parentNode.children, function (c) { var on = c.textContent === d[k]; c.className = 'rnc' + (on ? ' on' : ''); c.setAttribute('aria-pressed', on); }); later();
    };
  });
  [].forEach.call(app.querySelectorAll('[data-txt]'), function (el) { el.oninput = function () { d[el.getAttribute('data-txt')] = el.value; later(); }; });
  document.getElementById('rnfile').onclick = function () { if (!String(d.diff || '').trim()) { document.getElementById('rndf').focus(); document.getElementById('rnsave').innerHTML = '<span style="color:#9c2b2b;font-weight:600">Add the one thing you will do differently next time, then file.</span>'; return; } save(true); };
}

/* ---------- Insights ---------- */
function inView() {
  app.innerHTML = rtabs() + inNav('in') + '<div class="dbw"><div class="center"><span class="spin"></span> Loading insights...</div></div>'; bindRtabs();
  if (EVS.scope === 'all' || SCO === null) scoLoad();
  ppCall('aInsights', [K, EVS.scope]).then(function (r) { EVS.ins = r; if (r.scope === 'all') EVS.whole = r; inRender(); }).catch(function (e) { app.querySelector('.dbw').innerHTML = evErr(e); });
  ppCall('aDash', [K]).then(function (d) { DB = d; EVS.qr = d.ev || {}; if (EVS.ins && TAB === 'in') inRender(); }).catch(function () { EVS.qr = { setup: false, qr: [] }; if (EVS.ins && TAB === 'in') inRender(); });
}
function inSigned(v) { return v == null ? 'n/a' : (v > 0 ? '+' + v : String(v)); }
function inList(items, empty, max) { items = (items || []).slice(0, max || 8); return items.length ? '<ul class="inl">' + items.map(function (x) { return '<li><span>' + ppEsc(x.k) + '</span><b>' + x.n + '</b></li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:0">' + empty + '</p>'; }
function inTexts(items, empty, max) { items = (items || []).slice(0, max || 6); return items.length ? '<div style="display:flex;flex-direction:column;gap:8px">' + items.map(function (x) { return '<div class="inq">' + ppEsc(x.t) + '<small>' + (x.day ? 'Day ' + x.day : '') + (x.by ? ' | ' + ppEsc(x.by) : '') + '</small></div>'; }).join('') + '</div>' : '<p class="muted" style="margin:0">' + empty + '</p>'; }
var INSX = {};
function inMore(key, items, n, row, wrap, empty) {
  items = items || []; if (!items.length) return '<p class="muted" style="margin:0">' + empty + '</p>';
  var open = !!INSX[key], shown = open ? items : items.slice(0, n);
  return wrap[0] + shown.map(row).join('') + wrap[1] + (items.length > n ? '<button class="dbmore" data-insx="' + key + '">' + (open ? 'Show less' : 'See ' + (items.length - n) + ' more') + '</button>' : '');
}
function inQ(x) { return '<div class="inq">' + ppEsc(x.t) + '<small>' + (x.day ? 'Day ' + x.day : '') + (x.by ? ' | ' + ppEsc(x.by) : '') + '</small></div>'; }
var INQW = ['<div style="display:flex;flex-direction:column;gap:8px">', '</div>'];
function inGroup(t, s) { return '<div class="ingh"><h2>' + t + '</h2>' + (s ? '<span>' + s + '</span>' : '') + '</div>'; }
function inWhen(t) { var d = new Date(t); return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
function inWatch(w) {
  if (!w) return '';
  var stat = function (v, t, m) { return '<div class="inst"><b>' + v + '</b><span class="t">' + t + '</span><span class="m">' + m + '</span></div>'; };
  var hrs = w.medianHrs == null ? 'n/a' : w.medianHrs < 1 ? 'Under 1 hr' : w.medianHrs < 48 ? Math.round(w.medianHrs) + ' hrs' : Math.round(w.medianHrs / 24) + ' days';
  var h = '<section class="dbcard"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:8px"><h2 class="dbh2">Watch List and support</h2><span class="muted" style="font-size:13px">Whole program | not filtered by day or room</span></div>' +
    '<div class="insts">' + stat(w.open, 'Open now', 'Men on the Watch List today') + stat(w.closed + ' of ' + w.requests, 'Support requests closed', w.openReq + ' still open' + (w.aged ? ' | ' + w.aged + ' aged off after 14 days' : '')) +
    stat(hrs, 'Median time to close', 'From his request to Mark Handled') + stat(w.menReached, 'Men reached', w.outreach + ' texts, calls and emails logged') + '</div>' +
    '<div class="ineq"><div><div class="rnl">Open now, by reason</div>' + inList(w.openBy, 'Nothing open. Nice work.', 6) + '<div class="rnl" style="margin-top:14px">How we reached out</div>' + inList(w.how, 'No outreach logged yet.', 3) + '</div>' +
    '<div><div class="rnl">By facilitator</div>' + (w.byWho.length ? '<div style="overflow-x:auto"><table class="dbtbl" style="min-width:0;width:100%"><thead><tr><th>Facilitator</th><th>Closed</th><th>Reached out</th></tr></thead><tbody>' + w.byWho.map(function (x) { return '<tr><td><b>' + ppEsc(x.k) + '</b></td><td>' + x.closed + '</td><td>' + x.reached + '</td></tr>'; }).join('') + '</tbody></table></div>' : '<p class="muted" style="margin:0">No one has closed or reached out yet.</p>') +
    '<div class="rnl" style="margin-top:14px">Recently closed</div>' + inMore('wrec', w.recent, 4, function (x) { return '<li><span>' + ppEsc(x.name) + '</span><span class="muted" style="font-size:13px;white-space:nowrap">' + ppEsc(x.by) + ' | ' + inWhen(x.at) + '</span></li>'; }, ['<ul class="inl">', '</ul>'], 'Nothing closed yet.') + '</div></div>' +
    '<p class="muted" style="margin:0;font-size:12.5px">Counts every Mark Handled and every Text, Call or Email tapped on the Watch List. Each tap is logged from Dec 17 on; before that only the latest one per man was kept.</p></section>';
  return h;
}
function inRender() {
  var r = EVS.ins, h = '', scopes = [['all', 'Whole program'], ['d1', 'Day 1'], ['d2', 'Day 2'], ['d3', 'Day 3'], ['d4', 'Day 4'], ['R1', 'Room 1'], ['R2', 'Room 2']];
  if (PP_CO && PP_CO !== 'c1' && !(((EVS.qr || {}).qr || []).length > 1)) scopes = scopes.filter(function (x) { return !/^R\d$/.test(x[0]); }); /* one room: no room choices */
  h += scoCard();
  h += '<section class="dbhero"><div style="flex:1 1 380px"><div class="k">Insights | User Reviews and Release Notes</div><h1>What the men are telling us</h1><div class="s">' + r.n + ' User Reviews' + (r.rate != null ? ' (' + r.rate + '% of attendance)' : '') + ' | ' + r.rn + ' Release Notes | ' + (r.setup ? 'Days 1 and 2 come from the Daily Evaluation' : 'User Reviews setup is not finished yet') + '</div></div></section>';
  /* For funders, first so program leads see the headline and the report link right away */
  h += inGroup('For funders', '');
  h += '<div class="ineq"><section class="dbcard" style="background:#14110f;color:#f7f5f1;border-color:#14110f"><h2 class="dbh2" style="color:#f7f5f1">Funder impact line</h2><p style="margin:0;font-size:17px;line-height:26px" id="inline">' + ppEsc(r.impact.line) + '</p>' + (r.impact.attendanceIn ? '' : '<p style="margin:0;font-size:13px;color:#d8d2c8">Enter attendance on the Attendance tab and the numbers fill in.</p>') + '<div><button class="dbgo" id="incopy">Copy line</button></div></section>' +
    '<section class="dbcard"><h2 class="dbh2">Funder report</h2><p style="margin:0">Two pages: the impact line, the scorecard, attendance, the men\'s ratings, quotes and credential progress. Write what the numbers mean first, then add the funder\'s name and next-cohort details. Save the report as a PDF once it is open.</p><div style="display:flex;flex-wrap:wrap;gap:10px"><button type="button" class="dbgo" id="fdfill" style="border-color:#14110f;background:#ffbb00">Fill in details</button><a class="dbgo" id="fdopen" href="funder.html?v=2" target="_blank" rel="noopener" style="border-color:#14110f;background:#ffffff">Open the report</a></div><p class="muted" style="margin:0;font-size:13px" id="fdstat"></p></section></div>';
  h += EVS.qr ? evQrSection(EVS.qr) : '<section class="dbcard"><div class="center"><span class="spin"></span> Loading QR codes...</div></section>';
  h += '<div class="dbfrow">' + scopes.map(function (s) { return '<button class="dbf' + (r.scope === s[0] ? ' on' : '') + '" data-scope="' + s[0] + '">' + s[1] + '</button>'; }).join('') + '</div>';
  var tile = function (v, t, s) { return '<div class="dbneed" style="cursor:default;border-top:4px solid #ffbb00"><b class="n">' + v + '</b><span class="t">' + t + '</span><span class="m">' + s + '</span></div>'; };
  h += '<div class="dbneeds">' + tile(inSigned(r.np.nps), 'Program NPS', r.np.n + ' answers | would recommend BMAI') + tile(inSigned(r.nf.nps), 'Facilitator NPS', r.nf.n + ' answers') +
    tile((r.conf.before == null ? 'n/a' : r.conf.before) + ' to ' + (r.conf.now == null ? 'n/a' : r.conf.now), 'AI confidence', 'Before vs. after, out of 5') + tile(r.rate == null ? r.n : r.rate + '%', r.rate == null ? 'User Reviews' : 'Response rate', r.rate == null ? 'Enter attendance for a rate' : r.n + ' reviews | ' + r.att + ' attended') + '</div>';
  /* 1. How the days landed */
  h += inGroup('How the days landed', 'The men\'s ratings next to the facilitators\' read');
  var big = null; r.gap.forEach(function (g) { if (g.gap != null && Math.abs(g.gap) >= 0.5 && (!big || Math.abs(g.gap) > Math.abs(big.gap))) big = g; });
  h += '<section class="dbcard"><h2 class="dbh2">User Reviews vs. Release Notes</h2><p class="muted" style="margin:0;font-size:13px">Average out of 5 | gaps of 0.5 or more are flagged</p><div style="overflow-x:auto"><table class="dbtbl" style="min-width:640px"><thead><tr><th>Statement</th><th>The men</th><th>Facilitators</th><th>Gap</th></tr></thead><tbody>' +
    r.gap.map(function (g) { var fl = g.gap != null && Math.abs(g.gap) >= 0.5, bg = fl ? (g.gap > 0 ? '#e0f4ef' : '#fbeceb') : '#e9e5de', fg = fl ? (g.gap > 0 ? '#0f6b58' : '#9c2b2b') : '#14110f';
      var bar = function (v, c) { return v == null ? '<span class="muted">n/a</span>' : '<div style="display:flex;align-items:center;gap:8px"><div style="width:110px;height:8px;background:#ece7df;border-radius:4px"><div style="width:' + (v / 5 * 100) + '%;height:8px;background:' + c + ';border-radius:4px"></div></div><b>' + v.toFixed(1) + '</b></div>'; };
      return '<tr><td style="white-space:normal;min-width:220px"><b>' + ppEsc(g.label) + '</b><div class="muted" style="font-size:12px">' + ppEsc(g.men) + '</div></td><td>' + bar(g.m, '#45c4a8') + '</td><td>' + bar(g.f, '#14110f') + '</td><td><span class="dbpill" style="background:' + bg + ';color:' + fg + '">' + (g.gap == null ? 'Waiting' : fl ? (g.gap > 0 ? 'Men higher by ' + g.gap : 'Men lower by ' + Math.abs(g.gap)) : 'Aligned') + '</span></td></tr>'; }).join('') + '</tbody></table></div>' +
    (big ? '<p style="margin:0;font-size:14px"><b>Read it this way:</b> on ' + ppEsc(big.label.toLowerCase()) + ', the men rated the day ' + (big.gap < 0 ? 'lower' : 'higher') + ' than facilitators did. That is the one to talk about before the next session.</p>' : '') +
    '<p class="muted" style="margin:0;font-size:13px">Predicted vs. actual (0 to 10): program ' + (r.predicted.program == null ? 'n/a' : r.predicted.program) + ' predicted, ' + (r.predicted.actualProgram == null ? 'n/a' : r.predicted.actualProgram) + ' actual | facilitator ' + (r.predicted.facilitator == null ? 'n/a' : r.predicted.facilitator) + ' predicted, ' + (r.predicted.actualFacilitator == null ? 'n/a' : r.predicted.actualFacilitator) + ' actual.</p></section>';
  h += '<div class="ineq"><section class="dbcard"><h2 class="dbh2">What helped most</h2>' + inList(r.helped, 'No answers yet.', 6) + '<div class="rnl">Facilitators: landed</div>' + inList(r.landed, 'No Release Notes yet.', 5) + '<div class="rnl">Facilitators: needs adjusting</div>' + inList(r.adjust, 'None flagged.', 5) + '</section>' +
    '<section class="dbcard"><h2 class="dbh2">What got in the way</h2><div class="rnl">The men</div>' + inList(r.barriersMen, 'No answers yet.', 6) + '<div class="rnl">Facilitators</div>' + inList(r.barriersFac, 'No Release Notes yet.', 6) + '</section></div>';
  h += '<div class="ineq"><section class="dbcard"><h2 class="dbh2">Building and judgment</h2><div class="rnl">Time spent building with AI (the men)</div>' + inList(r.build.men, 'No answers yet.') + '<div class="rnl">Same question (facilitators)</div>' + inList(r.build.fac, 'No Release Notes yet.') +
    '<p style="margin:0;font-size:14px">' + r.verify.yes + ' of ' + r.verify.asked + ' men said they checked or questioned an AI answer with VERIFY or ETHICS. Facilitators rate that practice ' + (r.verify.fac == null ? 'n/a' : r.verify.fac + ' of 5') + '.</p></section>' +
    '<section class="dbcard"><h2 class="dbh2">Credential momentum</h2><div class="rnl">What the day moved forward</div>' + inList(r.moved, 'No answers yet.') + '<p style="margin:0;font-size:14px">Readiness for both credentials: <b>' + (r.ready == null ? 'n/a' : r.ready + ' of 5') + '</b></p></section></div>';
  /* 2. In their words */
  h += inGroup('In their words', 'Newest first');
  h += '<section class="dbcard"><h2 class="dbh2">Quotes wall</h2><p class="muted" style="margin:0;font-size:13px">Only from men who said yes to sharing. A first name only when he chose that.</p>' +
    inMore('quotes', r.quotes, 4, function (q) { return '<blockquote class="inpost">&ldquo;' + ppEsc(q.q) + '&rdquo;<small>' + (q.who ? ppEsc(q.who) + ', ' : '') + 'Track B, Day ' + q.day + '</small></blockquote>'; }, ['<div class="inposts">', '</div>'], 'No shareable quotes yet.') + '</section>';
  h += '<div class="ineq"><section class="dbcard"><h2 class="dbh2">What they want changed</h2>' + inMore('changes', r.changes, 4, inQ, INQW, 'No suggestions yet.') + '</section>' +
    '<section class="dbcard"><h2 class="dbh2">One thing they will do differently</h2>' + inMore('takeaways', r.takeaways, 4, inQ, INQW, 'No answers yet.') + '</section></div>';
  h += '<section class="dbcard"><h2 class="dbh2">From the Release Notes</h2><div class="ineq"><div><div class="rnl">Doing differently next time</div>' + inMore('facdiff', r.facDiff, 3, inQ, INQW, 'No Release Notes yet.') + '<div class="rnl" style="margin-top:14px">For the next facilitator</div>' + inMore('nextfac', r.nextFac, 3, inQ, INQW, 'Nothing yet.') + '</div>' +
    '<div><div class="rnl">Learning Arc stages that ran as designed</div>' + inList(r.arc.map(function (a) { return { k: a.k, n: a.n }; }), '', 4) + (r.lecture.length ? '<div class="rnl" style="margin-top:14px">Where lecture ran long</div>' + inMore('lecture', r.lecture, 3, inQ, INQW, '') : '') + '</div></div></section>';
  /* 3. Support and follow-up */
  h += inGroup('Support and follow-up', '');
  h += inWatch(r.watch);
  h += '<section class="dbcard"><h2 class="dbh2">By room</h2><p class="muted" style="margin:0;font-size:13px">Days 1 and 2 are matched to the facilitator each man named on the Daily Evaluation.</p><div style="overflow-x:auto"><table class="dbtbl" style="min-width:460px"><thead><tr><th>Room</th><th>Reviews</th><th>Program NPS</th><th>Facilitator NPS</th></tr></thead><tbody>' + r.byRoom.map(function (b) { return '<tr><td><b>' + ppEsc(b.name) + '</b> | ' + ppEsc(b.fac) + '</td><td>' + b.n + '</td><td>' + inSigned(b.np) + '</td><td>' + inSigned(b.nf) + '</td></tr>'; }).join('') + '</tbody></table></div></section>';
  app.querySelector('.dbw').innerHTML = h;
  if (EVS.qr) evQrBind(EVS.qr);
  [].forEach.call(app.querySelectorAll('[data-scope]'), function (b) { b.onclick = function () { EVS.scope = b.getAttribute('data-scope'); INSX = {}; inView(); }; });
  [].forEach.call(app.querySelectorAll('[data-insx]'), function (b) { b.onclick = function () { var k = b.getAttribute('data-insx'), y = scrollY; INSX[k] = !INSX[k]; inRender(); scrollTo(0, y); }; });
  fdBind(); scoBind();
  document.getElementById('incopy').onclick = function () { var b = this; try { navigator.clipboard.writeText(r.impact.line).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy line'; }, 1600); }); } catch (e) { prompt('Copy this line', r.impact.line); } };
}

/* ---------- Labs 2.3 and 2.4: view a man's lab, take the points back, restore them ---------- */
var LAB_F = {
  '23': [['job', 'The work task he does most'], ['predict', 'His prediction'], ['why', 'Why he thinks it fits'], ['prompt', 'His CRAFT prompt'], ['tool2', 'The other tool he tried'], ['verdict', 'His verdict'], ['link', 'Proof link']],
  '24': [['prompt', 'His CRAFT prompt'], ['__tools', ''], ['__cast', ''], ['learn', 'What surprised him'], ['link', 'Proof link']],
  '32': [['__pair', ''], ['what', 'What he is building'], ['who', 'Who it is for, and the problem it solves'], ['cut', 'What he can finish tonight'], ['link', 'Link to it'], ['shared', 'Showed his partner'], ['gap', 'The one thing still missing']],
  '33': [['__map', '']],
  '34': [['__post', ''], ['summary', 'His summary line'], ['bullet', 'His project bullet'], ['aloud', 'Read it aloud']],
  '36': [['aname', 'His assistant'], ['job', 'The job'], ['md', 'His rules file'], ['tool', 'Tool he put it in'], ['normal', 'Normal request followed his format and tone'], ['trap', 'Trap he sent'], ['held', 'Did the rules hold?'], ['said', 'What it said'], ['v11', 'Version 1.1 of the rule'], ['earned', 'The rule that earned its place']]
};
var LAB_N = ['23', '24', '32', '33', '34', '36'];
var LAB_T = { '23': 'Lab 2.3 | Meet the characters', '24': 'Lab 2.4 | Put the characters on trial', '32': 'Lab 3.2 | My portfolio project', '33': 'Lab 3.3 | My delegation map', '34': 'Lab 3.4 | Two lines and a bullet', '36': 'Bonus lab | Give It Rules' };
var LAB_COLN = { me: 'Do it myself', draft: 'Let it draft, I check', run: 'Let it run' };
var LAB_ROLES = ['The All-Rounder', 'The Editor', 'The Researcher', 'The Office Assistant'];
function evLabCell(x) {
  var st = x.lst || [], back = st.filter(function (s) { return s === 'b'; }).length, dot = function (s, n) { var c = s === 'd' ? '#0f6b58' : s === 'b' ? '#9c2b2b' : s === 'p' ? '#d9a400' : '#d6d0c6'; return '<span title="Lab ' + n + '" style="display:inline-block;width:9px;height:9px;border-radius:50%;background:' + c + '"></span>'; };
  return '<button class="lbv" data-lab="' + ppEsc(x.id) + '" data-nm="' + ppEsc(x.full || x.name) + '">' + LAB_N.map(function (n, i) { return dot(st[i], n === '36' ? 'bonus' : n.charAt(0) + '.' + n.charAt(1)); }).join('') + '<span>' + x.labs + ' of ' + LAB_N.length + (back ? ', ' + back + ' sent back' : '') + '</span><u>View</u></button>';
}
function evLabOpen(id, nm) {
  var m = evModal('<div class="evhead"><div class="k">Labs</div><h2>' + ppEsc(nm) + '</h2><button class="x" data-close="1" aria-label="Close">&times;</button></div><div style="padding:22px 24px"><span class="spin"></span> Loading his labs...</div>', true);
  var body = function () { return m.el.querySelector('.evdlg > div:last-child'); };
  var load = function (msg) {
    ppCall('aLab', [K, id]).then(function (r) {
      var h = (msg || '') + '<p class="muted" style="margin:0;font-size:13px">Each finished lab adds 40 points right away. If a lab is empty, off-topic or copied, take the points back with a short note. He gets an email with your note, and the points return when he fixes it and clicks Finish again. <a href="room.html" target="_blank" rel="noopener" style="font-weight:700">Open the Lab 3.3 room view</a></p>';
      EVPAIRS = r.pairs || [];
      LAB_N.slice().reverse().forEach(function (n) { h += evLabBlock(n, r['l' + n]); });
      body().innerHTML = h; body().style.cssText = 'padding:20px 24px 24px;display:flex;flex-direction:column;gap:16px';
      var pa = body().querySelector('#evpair'); if (pa) pa.onclick = function () { var sel = body().querySelector('#evpsel'), er = body().querySelector('#evperr'); pa.disabled = true; pa.textContent = 'Saving...'; ppCall('aPair', [K, id, sel.value]).then(function () { load('<div class="ok">' + (sel.value ? 'Partners set. Both men see each other on Lab 3.2.' : 'Partner cleared.') + '</div>'); }).catch(function (e) { pa.disabled = false; pa.textContent = 'Set Partner'; er.textContent = e.message; }); };
      [].forEach.call(body().querySelectorAll('[data-lfo]'), function (b) { b.onclick = function () { b.textContent = 'Opening...'; ppCall('aLabFile', [K, id, b.getAttribute('data-lfo')]).then(function (f) { ppDownload(f); b.textContent = 'Open'; }).catch(function (e) { b.textContent = e.message; }); }; });
      [].forEach.call(body().querySelectorAll('[data-lset]'), function (b) {
        b.onclick = function () {
          var a = b.getAttribute('data-lset').split(':'), note = body().querySelector('#ln' + a[1]);
          b.disabled = true; b.textContent = 'Saving...';
          ppCall('aLabSet', [K, id, a[1], a[0], note ? note.value : '']).then(function (res) {
            load('<div class="ok">' + (a[0] === 'back' ? 'Lab ' + a[1].charAt(0) + '.' + a[1].charAt(1) + ' was sent back and its 40 points came off. He has your note by email.' : 'Lab ' + a[1].charAt(0) + '.' + a[1].charAt(1) + ' points are restored.') + ' His total is now ' + res.points + ' points.</div>');
            if (TAB === 'db' && typeof render === 'function') render();
          }).catch(function (e) { b.disabled = false; b.textContent = a[0] === 'back' ? 'Take Back Points' : 'Restore Points'; var er = body().querySelector('#le' + a[1]); if (er) er.textContent = e.message; });
        };
      });
    }).catch(function (e) { body().innerHTML = '<div class="err">' + ppEsc(e.message) + '</div>'; });
  };
  load();
}
function evLabBlock(n, l) {
  var title = LAB_T[n], when = function (t) { return t ? new Date(t).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : ''; };
  var pill = !l ? ['Not started', '#eeeae3', '#545455'] : l.done ? ['Finished | +40 points', '#d8efe8', '#0b4f41'] : l.back ? ['Sent back | 0 points', '#fbeceb', '#9c2b2b'] : ['In progress', '#fff3cc', '#5c4300'];
  var h = '<section style="border:1px solid #e3ded5;border-radius:12px;padding:16px;display:flex;flex-direction:column;gap:10px"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;gap:8px;align-items:center"><b style="font-family:Archivo,Arial,sans-serif;font-size:17px">' + title + '</b><span class="dbpill" style="background:' + pill[1] + ';color:' + pill[2] + '">' + pill[0] + '</span></div>';
  if (!l) return h + '<p class="muted" style="margin:0">He has not opened this lab yet.</p>' + (n === '32' ? evPairPick(null) : '') + '</section>';
  h += '<div class="muted" style="font-size:13px">' + (l.doneAt ? 'Finished ' + when(l.doneAt) + ' | ' : '') + 'Last saved ' + when(l.at) + '</div>';
  var f = l.f || {}, row = function (lbl, val, pre) { return '<div><div style="font-size:12px;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#545455">' + lbl + '</div><div style="font-size:15px;line-height:22px' + (pre ? ';white-space:pre-wrap' : '') + '">' + (val ? val : '<span class="muted">Blank</span>') + '</div></div>'; };
  LAB_F[n].forEach(function (x) {
    if (x[0] === '__tools') { h += [1, 2, 3].map(function (i) { return row('Tool ' + i + (f['tool' + i] ? ': ' + ppEsc(f['tool' + i]) : '') + (f['score' + i] ? ' | Score ' + ppEsc(f['score' + i]) + ' of 3' : ''), ppEsc(f['fact' + i] || '')); }).join(''); return; }
    if (x[0] === '__pair') { h += row('Partner', l.partner ? ppEsc(l.partner.name) + (l.ok ? ' | <b style="color:#0b4f41">signed off his scope</b>' : ' | not signed off yet') : '<span class="muted">No partner yet</span>') + (l.fb ? row('Partner feedback', '<b>Strength:</b> ' + ppEsc(l.fb.strength) + '<br><b>What was hard?</b> ' + ppEsc(l.fb.hard)) : '') + evPairPick(l.partner); return; }
    if (x[0] === '__map') { var mv = parseInt(f.move, 10); h += row('His map', [1, 2, 3, 4, 5, 6, 7, 8].map(function (i) { return '<b>' + i + '.</b> ' + (f['t' + i] ? ppEsc(f['t' + i]) : '<span class="muted">blank</span>') + ' | ' + (LAB_COLN[f['c' + i]] || '<span class="muted">no column</span>') + (mv === i ? ' <b style="color:#0f6b58">(moving right this week)</b>' : ''); }).join('<br>')); return; }
    if (x[0] === '__post') { h += row('Job posting', f.post === 'own' ? 'His own posting:<br>' + ppEsc(f.ownpost || '') : f.post ? 'Sample posting ' + ppEsc(String(f.post).toUpperCase()) : ''); return; }
    if (x[0] === 'shared' || x[0] === 'aloud') { h += row(x[1], f[x[0]] ? 'Yes' : ''); return; }
    if (x[0] === '__cast') { h += row('His cast', LAB_ROLES.map(function (r, i) { var t = f['t' + (i + 1)], w = f['w' + (i + 1)]; return '<b>' + r + ':</b> ' + (t ? ppEsc(t) : '<span class="muted">blank</span>') + (w ? ' | ' + ppEsc(w) : ''); }).join('<br>')); return; }
    if (x[0] === 'link') { if (f.link) h += row(x[1], '<a href="' + ppEsc(f.link) + '" target="_blank" rel="noopener">' + ppEsc(f.link) + '</a>'); return; }
    h += row(x[1], ppEsc(f[x[0]] || ''), x[0] === 'prompt' || x[0] === 'md' || x[0] === 'said');
  });
  if ((l.files || []).length) h += row('Files', l.files.map(function (x) { return '<span style="display:inline-flex;gap:8px;align-items:center;margin:4px 10px 0 0">' + ppEsc(x.name) + ' <button class="evb" data-lfo="' + ppEsc(x.id) + '" style="padding:5px 10px">Open</button></span>'; }).join(''));
  var mine = WHO && WHO.personal;
  if (l.back) h += '<div style="border-left:5px solid #9c2b2b;background:#fbeceb;border-radius:8px;padding:10px 12px;font-size:14px"><b>Sent back by ' + ppEsc(l.back.by) + ' on ' + when(l.back.at) + ':</b> ' + ppEsc(l.back.note) + '</div>' + (mine ? '<div><button class="evb" data-lset="restore:' + n + '">Restore Points</button> <span id="le' + n + '" style="color:#9c2b2b;font-size:13px;font-weight:600"></span></div>' : '');
  else if (l.done && mine) h += '<details><summary style="cursor:pointer;font-weight:700;font-size:14px;color:#9c2b2b">Take the 40 points back</summary><div style="display:flex;flex-direction:column;gap:8px;margin-top:10px"><label for="ln' + n + '" style="font-size:13px;font-weight:700">Note to him (he sees this in his email)</label><textarea id="ln' + n + '" style="min-height:70px;font:inherit;font-size:14px;padding:10px;border:1px solid #c3bcb1;border-radius:8px" placeholder="Example: Step 6 is blank. Tell us which tool won for your job and why, then finish again."></textarea><div><button class="evb" data-lset="back:' + n + '" style="border-color:#9c2b2b;color:#9c2b2b">Take Back Points</button> <span id="le' + n + '" style="color:#9c2b2b;font-size:13px;font-weight:600"></span></div></div></details>';
  return h + '</section>';
}

var EVPAIRS = [];
function evPairPick(cur) {
  if (!(WHO && WHO.personal)) return '';
  return '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding-top:4px"><label for="evpsel" style="font-size:13px;font-weight:700">Assign a partner</label><select id="evpsel" style="font:inherit;font-size:14px;padding:7px 10px;border:1px solid #c3bcb1;border-radius:8px"><option value="">No partner</option>' + EVPAIRS.map(function (p) { return '<option value="' + ppEsc(p.id) + '"' + (cur && cur.id === p.id ? ' selected' : '') + '>' + ppEsc(p.name) + '</option>'; }).join('') + '</select><button class="evb" id="evpair">Set Partner</button><span id="evperr" style="color:#9c2b2b;font-size:13px;font-weight:600"></span></div>';
}

/* ---------- certificate signatures (lead facilitator only) ---------- */
function evSigCard(r) {
  if (!r.sigs) return '';
  var n = r.sigs.filter(function (s) { return s.signed; }).length;
  return '<section class="dbcard" id="sigcard"><div style="display:flex;flex-wrap:wrap;justify-content:space-between;align-items:baseline;gap:10px"><h2 class="dbh2">Certificate signatures</h2><span class="dbpill" style="background:' + (n === r.sigs.length ? '#d8efe8;color:#0b4f41' : '#fff3cc;color:#5c4300') + '">' + n + ' of ' + r.sigs.length + ' signed</span></div>' +
    '<p class="muted" style="margin:0;font-size:13px">Each signer has a private link. Email Link sends it in a BMAI email; Copy Link puts it on your clipboard for a text. ' + (PP_CO && PP_CO !== 'c1' ? 'The certificate already carries the Cohort 1 signatures. Ask each person first, then tap Use Cohort 1\'s, or have him or her sign again. Credentials stay locked until all four are in.' : 'When all four are in, the signatures go onto the certificate in Certifier.') + '</p>' +
    '<div style="display:flex;flex-direction:column">' + r.sigs.map(function (s, i) {
      return '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:10px;padding:10px 0;border-top:1px solid #e3ded5"><div style="flex:1 1 220px;min-width:0"><b style="font-size:15px">' + ppEsc(s.name) + '</b><div class="muted" style="font-size:12.5px">' + ppEsc(s.title) + '</div></div>' +
        '<span class="dbpill" style="background:' + (s.signed ? '#d8efe8;color:#0b4f41' : '#eeeae3;color:#545455') + '">' + (s.signed ? 'Signed ' + new Date(s.signed).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' }) : 'Not signed yet') + '</span>' +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' + (s.can ? '<button class="evb gold" data-siguse="' + i + '">Use Cohort 1\'s</button>' : '') + '<button class="evb" data-sigcopy="' + i + '">Copy Link</button><button class="evb' + (s.signed || s.can ? '' : ' gold') + '" data-sigsend="' + i + '">Email Link</button></div></div>';
    }).join('') + '</div></section>';
}
function evSigBind(r) {
  if (!r.sigs) return;
  [].forEach.call(app.querySelectorAll('[data-siguse]'), function (b) { b.onclick = function () {
    var s = r.sigs[+b.getAttribute('data-siguse')]; if (!b.sure) { b.sure = 1; b.textContent = 'He or she said yes'.replace('He or she', s.name.replace(/^Dr\. /, '').split(' ')[0]); return; }
    b.disabled = true; b.textContent = 'Saving...'; ppCall('aSigUse', [K, s.email]).then(function (l) { r.sigs = l; var c = document.getElementById('sigcard'); c.outerHTML = evSigCard(r); evSigBind(r); }).catch(function (e) { b.disabled = false; b.sure = 0; b.textContent = 'Try again'; b.title = e.message; });
  }; });
  [].forEach.call(app.querySelectorAll('[data-sigcopy]'), function (b) { b.onclick = function () { var s = r.sigs[+b.getAttribute('data-sigcopy')]; (navigator.clipboard ? navigator.clipboard.writeText(s.link) : Promise.reject()).then(function () { b.textContent = 'Copied'; }).catch(function () { prompt('Copy this link', s.link); }); }; });
  [].forEach.call(app.querySelectorAll('[data-sigsend]'), function (b) { b.onclick = function () { var s = r.sigs[+b.getAttribute('data-sigsend')]; b.disabled = true; b.textContent = 'Sending...'; ppCall('aSigSend', [K, s.email]).then(function () { b.textContent = 'Sent'; }).catch(function (e) { b.disabled = false; b.textContent = 'Try again'; b.title = e.message; }); }; });
}

/* ---------- Funder report: fill in the details before opening it (Dec 20, 2026) ---------- */
function fdKeep(t) { t = String(t || '').trim(); return t.length >= 12 && !/^(n\/?a|none|nothing|not sure|no|great|good|we.?re good|everything)\b/i.test(t) && !/^(nothing|not sure|n\/a)/i.test(t); }
var FDASK = false;
function fdSaved() { try { return JSON.parse(ppStore(ppCoKey('bmaiFunderEdits')) || '{}'); } catch (e) { return {}; } }
function fdStatus() {
  var el = document.getElementById('fdstat'); if (!el) return;
  var s = fdSaved(), need = ['words', 'funder', 'dates', 'seats', 'email'].filter(function (k) { return !s[k] || /^\[/.test(s[k]); });
  el.textContent = need.length ? !fdWords() ? 'Before it opens, add two sentences on what the numbers mean.' : 'Finish Fill in details so the report opens complete.' : 'Details saved for ' + (s.funder || 'this report') + '. Open the report to save it as a PDF.';
}
/* The report opens once "What the numbers mean" is written. The form comes up first when it is blank. */
function fdWords() { var w = String(fdSaved().words || '').trim(); return w.length >= 12 && !/^\[/.test(w); }
function fdBind() {
  var b = document.getElementById('fdfill'); if (!b) return; fdStatus();
  var op = document.getElementById('fdopen'); if (op) op.onclick = function (e) { if (fdWords()) return; e.preventDefault(); FDASK = true; b.click(); };
  b.onclick = function () {
    b.disabled = true; b.textContent = 'Loading...';
    ppCall('aInsights', [K, 'all']).then(function (r) { b.disabled = false; b.textContent = 'Fill in details'; fdForm(r); })
      .catch(function (e) { b.disabled = false; b.textContent = 'Fill in details'; alert(e.message); });
  };
}
function fdForm(r) {
  var ask = FDASK; FDASK = false;
  var s = fdSaved(), who = WHO || {}, chg = (r.changes || []).filter(function (x) { return fdKeep(x.t); }).slice(0, 2);
  var v = function (k, d) { var x = s[k]; return ppEsc(x && !/^\[/.test(x) ? x : (d || '')); };
  var f = function (id, label, val, ph, hint) { return '<div><label for="fd_' + id + '">' + label + '</label><input id="fd_' + id + '" type="text" value="' + val + '" placeholder="' + ph + '"' + (hint ? ' aria-describedby="fdh_' + id + '"' : '') + '>' + (hint ? '<div class="muted" id="fdh_' + id + '" style="font-size:12px;margin-top:4px">' + hint + '</div>' : '') + '</div>'; };
  var h = '<div class="modal" id="fdbg"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="fdh" style="max-width:620px"><div class="banner" style="background:#14110f"><div class="k">Funder report</div><h2 id="fdh">Fill in the details</h2><p>These fill the highlighted spots, so the report opens complete. You can still change anything on the report itself.</p><button class="x" id="fdx" aria-label="Close">&times;</button></div>' +
    '<form id="fdf" style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:14px">' +
    f('funder', 'Funder name', v('funder'), 'For example, IAAQLI', 'Shows in the header and the Prepared for line.') +
    f('by', 'Prepared by', v('by', (who.first || '') + ' ' + (who.last || '') + (who.role === 'lead' ? ', lead facilitator' : '')), 'Your name and role, or the program team', '') +
    '<div style="order:-1' + (ask ? ';background:#fff3cc;border-left:5px solid #ffbb00;border-radius:8px;padding:12px 14px' : '') + '"><label for="fd_words">What the numbers mean</label>' + (ask ? '<p style="margin:0 0 8px;font-size:14px" id="fdwhy">Start here. The funder sees this right beside the scorecard, so the report waits for it.</p>' : '') + '<textarea id="fd_words" rows="3" maxlength="420" placeholder="Two sentences: what the results tell us, and what changes next" style="min-height:84px">' + v('words') + '</textarea></div>' +
    (chg.length ? '<fieldset style="border:1px solid #e3ded5;border-radius:10px;padding:12px 14px;margin:0;display:flex;flex-direction:column;gap:12px"><legend style="font-weight:700;padding:0 6px">What we heard, and what we are changing</legend>' + chg.map(function (x, i) {
      return '<div><label for="fd_chg' + i + '">They said: <span style="font-weight:400">' + ppEsc(x.t.slice(0, 140)) + '</span></label><input id="fd_chg' + i + '" type="text" value="' + v('chg' + i) + '" placeholder="One line on what changes for the next cohort"></div>';
    }).join('') + '</fieldset>' : '') +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">' + f('nextwhen', 'Next cohort (month)', v('nextwhen', 'January 2027'), 'January 2027', '') + f('seats', 'Open seats', v('seats'), 'For example, 20', '') + '</div>' +
    f('dates', 'Next cohort dates', v('dates'), 'For example, Jan 16 to 17 and Jan 23 to 24', '') +
    '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:12px">' + f('contact', 'Questions go to', v('contact', 'Mumineen CDC'), 'Name or organization', '') + f('email', 'Contact email', v('email', 'connect@mumineencdc.org'), 'name@example.org', '') + '</div>' +
    '<div class="row" style="display:flex;flex-wrap:wrap;gap:10px;align-items:center"><button class="btn gold" type="submit">Save and open the report</button><button class="btn line" type="button" id="fdsave">Save only</button>' + (ask ? '<button class="btn line" type="button" id="fdany">Open Anyway</button>' : '') + '<span id="fdm" class="muted" style="font-size:13px"></span></div></form></div></div>';
  var M = document.createElement('div'); M.id = 'fdwrap'; M.innerHTML = h; document.body.appendChild(M);
  var close = function () { M.remove(); fdStatus(); var b = document.getElementById('fdfill'); if (b) b.focus(); };
  document.getElementById('fdx').onclick = close;
  document.getElementById('fdbg').onclick = function (e) { if (e.target.id === 'fdbg') close(); };
  M.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });
  document.getElementById(fdWords() ? 'fd_funder' : 'fd_words').focus();
  var save = function () {
    var o = fdSaved();
    ['funder', 'by', 'words', 'nextwhen', 'seats', 'dates', 'contact', 'email'].forEach(function (k) { var el = document.getElementById('fd_' + k); if (el) { var t = el.value.trim(); if (t) o[k] = t; else delete o[k]; } });
    chg.forEach(function (x, i) { var t = document.getElementById('fd_chg' + i).value.trim(); if (t) o['chg' + i] = t; else delete o['chg' + i]; });
    if (o.funder) o.funder2 = o.funder; else delete o.funder2;
    try { ppStore(ppCoKey('bmaiFunderEdits'), JSON.stringify(o)); } catch (e) {}
    return o;
  };
  document.getElementById('fdsave').onclick = function () { save(); document.getElementById('fdm').textContent = 'Saved.'; };
  document.getElementById('fdf').onsubmit = function (e) { e.preventDefault(); save(); if (!fdWords()) { var m = document.getElementById('fdm'), w = document.getElementById('fd_words'); m.style.color = '#9c2b2b'; m.textContent = 'Saved. Add what the numbers mean, and the report opens.'; w.focus(); return; } window.open('funder.html?v=2', '_blank', 'noopener'); close(); };
  var any = document.getElementById('fdany'); if (any) any.onclick = function () { save(); window.open('funder.html?v=2', '_blank', 'noopener'); close(); };
}
