/* BMAI Hub: My requests (Get Help) and Request reopen on Proof Packet pieces. Dec 20, 2026.
   Uses globals from packet.html: app, T, ME, CUR, VIEW, go, tabbar, bindShell, ppCall, ppEsc, ago. */
var HD = null, HDTAB = 'open', HELPQ = '';
var HD_TOPICS = ['Coursera or the Google certificate', 'The Study Challenge or my check-in', 'A lab', 'My Proof Packet', 'My self-check', 'Tech trouble or signing in', 'Something else'];
function hdLoad(then) { return ppCall('hdMine', [T]).then(function (r) { HD = r || []; if (then) then(); return HD; }).catch(function () { HD = HD || []; if (then) then(); }); }
function hdSeenKey() { return 'hdSeen:' + T; }
function hdLastReply(x) { var th = x.thread || []; return th.length ? th[th.length - 1].at : 0; }
function hdUnread() { var seen = 0; try { seen = +(localStorage.getItem(hdSeenKey()) || 0); } catch (e) {} return (HD || []).filter(function (x) { return hdLastReply(x) > seen; }); }
function hdMarkSeen() { var mx = (HD || []).reduce(function (a, x) { return Math.max(a, hdLastReply(x)); }, 0); try { if (mx > +(localStorage.getItem(hdSeenKey()) || 0)) localStorage.setItem(hdSeenKey(), String(mx)); } catch (e) {} }
function hdChip(x) {
  var st = x.kind === 'reopen' && x.reopened ? ['Reopened', '#d8efe8', '#0b4f41'] : x.status === 'new' ? ['Waiting', '#fff3cc', '#5c4300'] : x.status === 'replied' ? ['Answered', '#d8efe8', '#0b4f41'] : ['Closed', '#e8e4dc', '#14110f'];
  return '<span class="tag" style="background:' + st[1] + ';color:' + st[2] + '">' + st[0] + '</span>';
}
function hdCard(x) {
  var th = (x.thread || []).map(function (r) { return '<div style="background:#eaf6f2;border-radius:8px;padding:10px 12px;margin-top:8px;font-size:14px;white-space:pre-wrap"><b>' + ppEsc(r.by) + ':</b> ' + ppEsc(r.text) + ' <span class="muted" style="font-size:12px">' + ago(r.at) + '</span></div>'; }).join('');
  return '<article class="box" style="margin:0 0 12px"><div class="row" style="justify-content:space-between;align-items:flex-start"><div style="flex:1 1 260px"><b style="font-size:16px">' + ppEsc(x.topic) + '</b><div class="muted" style="font-size:13px">' + (x.kind === 'reopen' ? 'Reopen request' : 'Question') + ' | ' + ago(x.at) + '</div></div>' + hdChip(x) + '</div>' +
    '<div style="background:#f4f1ec;border-radius:8px;padding:10px 12px;margin-top:10px;font-size:14px;white-space:pre-wrap"><b>You:</b> ' + ppEsc(x.msg) + '</div>' + th + '</article>';
}
function helpView() {
  var page = { db: 'Dashboard', ch: 'Study Challenge', ck: 'Daily Check-In', lb: 'Labs', sc: 'Self-Check', pp: 'Proof Packet', my: 'Make It Yours', dir: 'Cohort Directory', lib: 'Library' }[hdFrom] || 'Get Help';
  var form = '<section class="box" style="flex:1 1 320px;align-self:flex-start"><div class="eyebrow">Get Help</div><h1 style="font-size:28px;margin-top:4px">Ask a facilitator</h1><p class="sub">Your question goes to your BMAI facilitators. Someone answers, usually the same day, by email and right here.</p>' +
    '<form id="sf" style="display:flex;flex-direction:column;gap:12px;margin-top:12px"><div><label for="stp">What is it about?</label><select id="stp">' + HD_TOPICS.map(function (t) { return '<option>' + t + '</option>'; }).join('') + '</select></div>' +
    '<div><label for="smg">Your question</label><textarea id="smg" required placeholder="Tell us what is going on, and what you have tried.">' + ppEsc(HELPQ) + '</textarea></div>' +
    '<div><label for="sph">Phone (optional, if a call or text is easier)</label><input id="sph" type="text" inputmode="tel" autocomplete="tel"></div>' +
    '<div class="row"><button class="btn gold" type="submit" id="ssb">Send</button><span id="smsg" class="muted"></span></div></form>' +
    '<p class="muted" style="font-size:13px;margin-top:12px">Need a Proof Packet piece reopened? Open the piece and click <b>Request reopen</b>.</p></section>';
  var list = '<section style="flex:999 1 520px;min-width:0"><h2 style="font-size:22px;margin:0 0 10px">My requests</h2><div class="row" role="tablist" aria-label="Request status" style="margin-bottom:12px">' +
    [['open', 'Open'], ['closed', 'Closed'], ['all', 'All']].map(function (x) { return '<button type="button" role="tab" class="btn ' + (HDTAB === x[0] ? 'teal' : 'line') + '" data-hdt="' + x[0] + '" aria-selected="' + (HDTAB === x[0]) + '" style="min-height:40px;padding:0 14px">' + x[1] + '</button>'; }).join('') + '</div><div id="hdl"><div class="box"><span class="spin"></span> Loading...</div></div></section>';
  app.innerHTML = tabbar() + '<main style="display:flex;flex-wrap:wrap;gap:20px;align-items:flex-start">' + form + list + '</main>'; bindShell();
  HELPQ = '';
  var paint = function () {
    var rows = (HD || []).filter(function (x) { return HDTAB === 'all' || (HDTAB === 'open' ? x.status !== 'closed' : x.status === 'closed'); });
    document.getElementById('hdl').innerHTML = rows.length ? rows.map(hdCard).join('') : '<div class="box muted">' + (HDTAB === 'open' ? 'No open requests. Ask anything on the left.' : 'Nothing here yet.') + '</div>';
    hdMarkSeen();
  };
  [].forEach.call(app.querySelectorAll('[data-hdt]'), function (b) { b.onclick = function () { HDTAB = b.getAttribute('data-hdt'); helpView(); }; });
  if (HD) paint(); hdLoad(paint);
  document.getElementById('sf').onsubmit = function (e) {
    e.preventDefault(); var b = document.getElementById('ssb'), msg = document.getElementById('smsg');
    b.disabled = true; msg.innerHTML = '<span class="spin"></span> Sending...';
    ppCall('hdAsk', [T, document.getElementById('stp').value, document.getElementById('smg').value, document.getElementById('sph').value, page]).then(function (r) {
      HD = r; HDTAB = 'open'; helpView(); var m = document.getElementById('smsg'); if (m) m.innerHTML = '<span style="color:#0b4f41;font-weight:700">Sent. We emailed you a copy.</span>';
    }).catch(function (er) { b.disabled = false; msg.innerHTML = '<span style="color:#4a2023">' + ppEsc(er.message) + '</span>'; });
  };
}
var hdFrom = 'db';
function supportOpen(q) { hdFrom = VIEW === 'help' ? hdFrom : VIEW; HELPQ = q || ''; go('help'); }
/* dashboard: a card when a facilitator has answered since his last visit to My requests */
function hdNudge() {
  if (VIEW !== 'db' || !HD) return; var un = hdUnread(), hero = document.getElementById('dbHero'); if (!un.length || !hero || document.getElementById('hdNudge')) return;
  var d = document.createElement('section'); d.id = 'hdNudge'; d.className = 'box'; d.style.cssText = 'display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;border:2px solid #0f6b58;margin-bottom:16px';
  d.innerHTML = '<div><b style="font-size:16px">You have ' + (un.length === 1 ? 'a reply' : un.length + ' replies') + ' from a facilitator</b><div class="muted" style="font-size:14px">' + ppEsc(un[0].topic) + '</div></div><button class="btn teal" type="button" id="hdGo">See reply</button>';
  hero.parentNode.insertBefore(d, hero); document.getElementById('hdGo').onclick = function () { supportOpen(''); };
}
/* Proof Packet: Request reopen on a submitted or approved piece */
function hdPieceBox() {
  var d = ME.pieces[CUR], panel = document.getElementById('panel'); if (!d || !panel || (d.status !== 'approved' && d.status !== 'submitted')) return;
  var box = document.createElement('div'); box.id = 'rqbox'; box.className = 'sec'; panel.appendChild(box);
  var paint = function () {
    var pend = (HD || []).filter(function (x) { return x.kind === 'reopen' && x.piece === CUR && x.status !== 'closed' && !x.reopened; })[0];
    box.innerHTML = pend ? '<div style="background:#fff3cc;border:1px solid #e9cf7a;border-radius:10px;padding:10px 12px;font-size:14px"><b>Reopen requested ' + ago(pend.at) + '.</b> We will email you when it is open. <a href="#" id="rqsee">See request</a></div>'
      : '<div class="row" style="align-items:center"><button class="btn line" type="button" id="rqb">Request reopen</button><span class="muted" style="font-size:13px">Want to change this piece? Ask and a facilitator opens it back up.</span></div>';
    var s = document.getElementById('rqsee'); if (s) s.onclick = function (e) { e.preventDefault(); supportOpen(''); };
    var b = document.getElementById('rqb'); if (b) b.onclick = hdAskReopen;
  };
  if (HD) paint(); else box.innerHTML = '<span class="muted" style="font-size:13px">Loading...</span>';
  hdLoad(paint);
}
function hdAskReopen() {
  var M = document.getElementById('modal'), P = PP_PIECES.filter(function (p) { return p.k === CUR; })[0], i = PP_PIECES.indexOf(P);
  M.innerHTML = '<div class="modal" id="mbg"><div class="dlg" role="dialog" aria-modal="true" aria-labelledby="rqh"><div class="banner"><div class="k">Request reopen</div><h2 id="rqh">Piece ' + (i + 1) + ': ' + P.name + '</h2><p>Your saved work stays put while you wait.</p><button class="x" id="mx" aria-label="Close">&times;</button></div>' +
    '<form id="rqf" style="padding:20px 24px 24px;display:flex;flex-direction:column;gap:12px"><div><label for="rqw">What do you want to change?</label><textarea id="rqw" required placeholder="One or two sentences is plenty."></textarea></div>' +
    '<div class="row"><button class="btn gold" type="submit" id="rqs">Send request</button><button class="btn line" type="button" id="rqc">Cancel</button><span id="rqm" class="muted"></span></div></form></div></div>';
  var close = function () { M.innerHTML = ''; };
  document.getElementById('mx').onclick = close; document.getElementById('rqc').onclick = close;
  document.getElementById('mbg').onclick = function (e) { if (e.target.id === 'mbg') close(); };
  document.getElementById('rqw').focus();
  document.getElementById('rqf').onsubmit = function (e) {
    e.preventDefault(); var b = document.getElementById('rqs'), m = document.getElementById('rqm'); b.disabled = true; m.innerHTML = '<span class="spin"></span> Sending...';
    ppCall('hdReopen', [T, CUR, document.getElementById('rqw').value]).then(function (r) { HD = r; close(); var old = document.getElementById('rqbox'); if (old) old.remove(); hdPieceBox(); })
      .catch(function (er) { b.disabled = false; m.innerHTML = '<span style="color:#4a2023">' + ppEsc(er.message) + '</span>'; });
  };
}
