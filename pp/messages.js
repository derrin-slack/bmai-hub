/* Facilitator Hub: Messages. See, edit, pause, schedule and check every email the hub sends. Dec 30, 2026.
   Lead facilitator and program director only (the server checks too).
   Uses globals from review.html, fac-eval.js and roster.js: app, K, WHO, TAB, coNow, rtabs, bindRtabs, roPill, ppCall, ppEsc. */
var MG = null, MGV = 'list', MGF = 'all', MGE = null, MGN = null, MGS = null, MGOPEN = {}, MGMSG = '', MGLAST = null, MGCO = null;
function mgOk() { return !!(WHO && WHO.personal && (WHO.role === 'lead' || WHO.role === 'director')); }
(function () {
  var s = document.createElement('style');
  s.textContent = '.mg h2{margin:0;font-family:Archivo,Arial,sans-serif;font-weight:800;font-size:21px;line-height:27px}.mg p{margin:0}.mg{font-size:16px;line-height:23px}.mg small,.mg .sm{font-size:15px;line-height:21px;color:#45413c}' +
    '.mgtop{display:flex;flex-wrap:wrap;gap:12px 20px;justify-content:space-between;align-items:flex-end}.mgtop>div:first-child{flex:1 1 320px}.mg .btn{min-height:46px;height:auto;padding:8px 18px}' +
    '.mgcard{background:#fff;border:1px solid #d2cabd;border-radius:12px;padding:18px 20px;display:flex;flex-direction:column;gap:14px;min-width:0;box-sizing:border-box}.mgnote{background:#fff3cc;color:#5c4300;border-radius:12px;padding:12px 16px}.mgsoft{background:#f4f1ec;border-radius:8px;padding:11px 14px}' +
    '.mgseg{display:flex;flex-wrap:wrap;gap:8px}.mgseg button{font:inherit;font-weight:700;min-height:46px;padding:8px 14px;border-radius:8px;cursor:pointer;border:2px solid #0f6b58;background:#fff;color:#0f6b58}.mgseg button[aria-pressed=true]{background:#0f6b58;color:#fff}.mgseg button:disabled{opacity:.5;cursor:default}.mgseg.ink button{border-color:#14110f;color:#14110f}.mgseg.ink button[aria-pressed=true]{background:#14110f;color:#ffbb00}.mgseg.chips button{border:1px solid #8d867b;color:#14110f;font-weight:600;min-height:44px}' +
    '.mglist{background:#fff;border:1px solid #d2cabd;border-radius:12px;overflow:hidden}.mgrow{display:grid;grid-template-columns:180px minmax(0,1fr) 120px auto;gap:6px 18px;align-items:center;padding:13px 18px;border-top:1px solid #e3ddd3}.mgrow:first-child{border-top:0}.mgrow.off{background:#f4f1ec}.mgrow>div:not(.mgsoft)>b,.mgrow small{display:block}.mgrow .robtns{flex-wrap:nowrap;justify-content:flex-end;min-width:206px}.mgrow .robtns .btn{padding:8px 14px}' +
    '.mgtwo{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,400px),1fr));gap:18px;align-items:start}.mgcol{display:flex;flex-direction:column;gap:16px;min-width:0}.mg label.mgf{font-size:16px;font-weight:700;display:block}.mg .mgf input,.mg .mgf textarea,.mg .mgf select{display:block;width:100%;box-sizing:border-box;min-height:46px;margin-top:5px;border:1px solid #8d867b;border-radius:8px;padding:10px 12px;font:inherit;font-weight:400;font-size:16px;line-height:23px;background:#fff;color:#14110f}.mg .mgf textarea{resize:vertical}.mgin{display:flex;flex-wrap:wrap;gap:14px}.mgin>*{flex:1 1 170px}' +
    '.mgmail{border:1px solid #d2cabd;border-radius:12px;overflow:hidden;background:#fff}.mgmail .hd{padding:11px 16px;background:#f4f1ec;font-size:15px;overflow-wrap:anywhere}.mgmail img{display:block;width:100%;height:auto}.mgmail .bd{padding:20px 22px;overflow-wrap:anywhere}.mgmail h3{margin:0 0 12px;font-size:21px;line-height:27px}.mgmail p{margin:0 0 12px}.mgmail ul,.mgmail ol{margin:0 0 12px;padding-left:22px}.mgmail .go{display:inline-block;background:#ffbb00;font-weight:700;padding:12px 22px;border-radius:6px}.mgmail .ft{border-top:1px solid #eeeae3;padding:12px 22px;font-size:13px;color:#6b655c}' +
    '.mgpick{display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:4px 14px;max-height:320px;overflow:auto;border:1px solid #d2cabd;border-radius:8px;padding:8px 12px}.mgpick label{display:flex;gap:10px;align-items:center;min-height:44px;font-size:16px;font-weight:600}.mgpick input{width:22px;height:22px;accent-color:#0f6b58;flex:none}.mgck{display:flex!important;gap:10px;align-items:center;min-height:44px;font-size:16px!important}.mgck input{width:22px;height:22px;accent-color:#0f6b58;flex:none}.mgtext{white-space:pre-wrap;overflow-wrap:anywhere}.mg :focus-visible{outline:3px solid #0f6b58;outline-offset:2px}.mg button.lnk{border:0;background:none;padding:10px 0;min-height:44px;font:inherit;font-weight:700;color:#0f6b58;text-decoration:underline;cursor:pointer;align-self:flex-start}' +
    '@media (max-width:760px){.mgrow{grid-template-columns:minmax(0,1fr) auto;padding:14px}.mgrow>div:nth-child(2){grid-column:1/-1}.mgrow>div:nth-child(3){grid-column:2;grid-row:1;justify-self:end}.mgrow .robtns{grid-column:1/-1;justify-content:flex-start;min-width:0}.mgcard{padding:16px}}';
  document.head.appendChild(s);
})();

function mgNav() {
  return '<nav class="subnav" aria-label="More in Messages">' + [['list', 'Schedule'], ['auto', 'Automatic'], ['sent', 'Sent']].map(function (x) {
    return '<button type="button" data-mgv="' + x[0] + '"' + (MGV === x[0] ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</button>'; }).join('') + '</nav>';
}
function mgFrame(h, sub) {
  app.innerHTML = rtabs() + (sub === false ? '' : mgNav()) + '<div class="row0 mg">' + h + '</div>'; bindRtabs(); var on = document.querySelector('.tabs .tab.on'); if (on) on.parentNode.scrollLeft = Math.max(0, on.offsetLeft - 60);
  [].forEach.call(app.querySelectorAll('[data-mgv]'), function (b) { b.onclick = function () { MGV = b.getAttribute('data-mgv'); MGMSG = ''; mgDraw(); window.scrollTo(0, 0); }; });
}
function mgView() {
  MGE = MGN = null; MGMSG = ''; if (!mgOk()) { TAB = 'db'; return render(); }
  mgFrame('<div class="center"><span class="spin"></span> Loading the messages...</div>');
  ppCall('aMsgList', [K]).then(function (r) { MG = r; if (TAB === 'mg') mgDraw(); }).catch(function (e) { if (TAB === 'mg') mgFrame('<div class="err" role="alert">' + ppEsc(e.message) + '</div>'); });
}
function mgDraw() { if (MGE) return mgEditDraw(); if (MGN) return mgNewDraw(); if (MGV === 'auto') return mgAutoDraw(); if (MGV === 'sent') return mgSentDraw(); mgListDraw(); }
function mgSay() { var h = MGMSG; MGMSG = ''; return h ? '<div class="' + (h.bad ? 'err' : 'ok') + '" style="margin:0" role="' + (h.bad ? 'alert' : 'status') + '">' + ppEsc(h.t) + '</div>' : ''; }
function mgFil() { return '<div class="mgseg ink" role="group" aria-label="Show">' + [['all', 'All'], ['men', 'To the Men'], ['team', 'To the Team']].map(function (x) { return '<button type="button" data-mgf="' + x[0] + '" aria-pressed="' + (MGF === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div>'; }
function mgKeep(men) { return MGF === 'all' || (MGF === 'men') === !!men; }
function mgFilBind() { [].forEach.call(app.querySelectorAll('[data-mgf]'), function (b) { b.onclick = function () { var y = window.scrollY; MGF = b.getAttribute('data-mgf'); mgDraw(); window.scrollTo(0, y); }; }); }
function mgDay(t, o) { return new Date(t).toLocaleString('en-US', Object.assign({ timeZone: 'America/Indiana/Indianapolis' }, o)); }
function mgWhen(t) { return mgDay(t, { weekday: 'short', month: 'short', day: 'numeric' }) + ' at ' + mgDay(t, { hour: 'numeric', minute: '2-digit' }); }
function mgTop(d, btn) { return '<div class="mgtop"><div><h1 class="roh">Messages</h1><p>' + d + '</p></div>' + (btn ? '<button type="button" class="btn gold" id="mgnew">New Message</button>' : '') + '</div>'; }
function mgTopBind() { var b = document.getElementById('mgnew'); if (b) b.onclick = function () { mgStart(null); }; }

/* ---------- Schedule ---------- */
function mgListDraw() {
  var c = MG.co, R = MG.rows.filter(function (r) { return mgKeep(r.men); }), next = MG.rows.filter(function (r) { return r.next && !r.off && r.warn !== 'Needs a name'; }).sort(function (a, b) { return a.next - b.next; })[0], G = ['Didn\u2019t go out', 'Before Day One', 'During the program', 'After graduation'];
  var h = mgTop('Every dated email for ' + ppEsc(c.name) + ': what it says, who gets it and when.', true) + mgSay() +
    (c.status === 'draft' ? '<div class="mgnote" role="status"><b>' + ppEsc(c.name) + ' is still a draft, so nothing goes to the men yet.</b> These start when you open the cohort. Edit anything before then.</div>' : c.status === 'closed' ? '<div class="mgnote" role="status"><b>' + ppEsc(c.name) + ' is closed.</b> Nothing on this page goes out.</div>' : '') +
    '<div class="mgcard" style="flex-flow:row wrap;justify-content:space-between;align-items:center"><div style="flex:1 1 320px"><b style="color:#0b4f41">' + (c.status === 'open' ? 'Next up' : 'First one after you open it') + '</b>' + (next ? '<h2>' + mgWhen(next.next) + '</h2><p>\u201c' + ppEsc(next.name) + '\u201d | ' + ppEsc(next.who) + '</p>' : '<h2>Nothing is scheduled</h2>') + '</div>' + mgFil() + '</div>';
  G.forEach(function (g) {
    var L = R.filter(function (r) { return r.g === g; }); if (!L.length) return;
    h += '<section style="display:flex;flex-direction:column;gap:10px"><h2>' + g + '</h2><div class="mglist">' + L.map(function (r) {
      var it = MG.items[r.k], pill = r.off ? ['Paused', 'n'] : r.warn ? [r.warn, r.late ? 'r' : 'y'] : it && it.changed ? ['Edited', 'g'] : ['Scheduled', 'g'], can = r.mine ? !r.late : it && it.on === 'switch';
      return '<div class="mgrow' + (r.off ? ' off' : '') + '"><div><b>' + ppEsc(r.d) + '</b><small>' + ppEsc(r.t) + '</small></div><div><b>' + ppEsc(r.name) + '</b><small>' + ppEsc(r.who) + (r.sub ? '. ' + ppEsc(r.sub) : '') + '</small></div><div>' + roPill(pill[0], pill[1]) + '</div><div class="robtns"><button type="button" class="btn line" data-mge="' + r.k + '" aria-label="Edit ' + ppEsc(r.name) + '">Edit</button>' +
        (can ? '<button type="button" class="btn line" data-mgo="' + r.k + '" data-to="' + (r.off ? 0 : 1) + '" aria-label="' + (r.off ? 'Turn on ' : 'Pause ') + ppEsc(r.name) + '">' + (r.off ? 'Turn On' : 'Pause') + '</button>' : '') + '</div></div>';
    }).join('') + '</div></section>';
  });
  if (!R.length) h += '<div class="mgcard"><p>Nothing here. Choose All to see the rest.</p></div>';
  h += '<section class="mgcard"><h2>Good to know</h2><p>The lead facilitator and the program director can change messages. Nobody else sees this page.</p><p>Emails leave within 30 minutes of the time shown. Daily emails can take up to an hour.</p>' + (MG.rows.some(function (r) { return r.warn === 'Needs a name'; }) ? '<p>\u201cNeeds a name\u201d means nobody has that role in the Launch Wizard. The email goes to the coordinator or the lead instead, and it doesn\u2019t go at all until at least one role has a name and email.</p>' : '') + '<p>Emails you or Claude send from Gmail are not listed here.</p></section>';
  mgFrame(h); mgTopBind(); mgFilBind(); mgRowBind();
}
function mgRowBind() {
  [].forEach.call(app.querySelectorAll('[data-mge]'), function (b) { b.onclick = function () { mgStart(b.getAttribute('data-mge')); }; });
  [].forEach.call(app.querySelectorAll('[data-mgo]'), function (b) {
    b.onclick = function () {
      var k = b.getAttribute('data-mgo'), off = b.getAttribute('data-to') === '1', y = window.scrollY, row = MG.rows.filter(function (r) { return r.k === k; })[0], nm = row ? row.name : MG.items[k].name; b.disabled = true; b.textContent = 'Saving...';
      ppCall('aMsgOff', [K, k, off]).then(function (r) { MG = r; MGMSG = { t: '\u201c' + nm + '\u201d is ' + (off ? 'paused. It stays off until you turn it on.' : 'on.') }; }).catch(function (e) { MGMSG = { t: e.message, bad: 1 }; }).then(function () { if (TAB === 'mg' && !MGE && !MGN) { mgDraw(); window.scrollTo(0, y); } });
    };
  });
}

/* ---------- Automatic ---------- */
function mgAutoDraw() {
  var h = mgTop('These go out by themselves when something happens. They have no date.') + mgSay() + '<div class="mgtop">' + mgFil() + '<p class="sm" style="flex:1 1 300px">\u201cAlways on\u201d protects sign-in and calls for help. \u201cBy you\u201d goes only when a facilitator taps a button.</p></div><div class="mglist">';
  Object.keys(MG.items).forEach(function (k) {
    var x = MG.items[k]; if (x.dated || !mgKeep(x.to === 'men')) return; var pill = x.off ? ['Off', 'n'] : x.on === 'always' ? ['Always on', 'n'] : x.on === 'manual' ? ['By you', 'n'] : x.changed ? ['On, edited', 'g'] : ['On', 'g'];
    h += '<div class="mgrow' + (x.off ? ' off' : '') + '" style="grid-template-columns:minmax(0,1fr) minmax(0,1.1fr) 120px auto"><div><small>When</small><b>' + ppEsc(x.when) + '</b></div><div><small>' + (x.to === 'men' ? 'He gets' : ppEsc(x.who || 'The team') + ' gets') + '</small>\u201c' + ppEsc(x.name) + '\u201d</div><div>' + roPill(pill[0], pill[1]) + '</div><div class="robtns">' +
      (x.kind === 'fixed' ? '<small>The words are set</small>' : '<button type="button" class="btn line" data-mge="' + k + '" aria-label="Edit ' + ppEsc(x.name) + '">Edit</button>') + (x.on === 'switch' ? '<button type="button" class="btn line" data-mgo="' + k + '" data-to="' + (x.off ? 0 : 1) + '" aria-label="' + (x.off ? 'Turn on ' : 'Turn off ') + ppEsc(x.name) + '">' + (x.off ? 'Turn On' : 'Turn Off') + '</button>' : '') + '</div></div>';
  });
  mgFrame(h + '</div>'); mgFilBind(); mgRowBind();
  if (window.innerWidth <= 760) [].forEach.call(app.querySelectorAll('.mgrow'), function (r) { r.style.gridTemplateColumns = ''; });
}

/* ---------- Sent ---------- */
function mgSentDraw() {
  if (!MGS || MGS.co !== MG.co.id) {
    mgFrame(mgTop('What the hub sent, newest first.') + '<div class="center"><span class="spin"></span> Loading what went out...</div>');
    ppCall('aMsgSent', [K]).then(function (r) { MGS = r; MGS.co = MG.co.id; if (TAB === 'mg' && MGV === 'sent' && !MGE && !MGN) mgSentDraw(); }).catch(function (e) { if (TAB === 'mg' && MGV === 'sent') mgFrame('<div class="err" role="alert">' + ppEsc(e.message) + '</div>'); }); return;
  }
  var L = MGS.list.filter(function (x) { return mgKeep(x.men); }), h = mgTop('What the hub sent, newest first.') + mgSay() + '<div class="mgtop">' + mgFil() + '<button type="button" class="btn line" id="mgrf">Refresh</button></div>';
  h += L.length ? '<div class="mglist">' + L.map(function (x) {
    var id = x.at + x.k + (x.id || ''), o = MGOPEN[id], n = x.to.length, w = x.men ? (n === 1 ? '1 man' : n + ' men') : n === 1 ? '1 person' : n + ' people', pill = x.bad.length ? [x.bad.length + ' to fix', 'y'] : n ? ['Sent', 'g'] : ['Not needed', 'n'];
    return '<div class="mgrow"><div><b>' + mgDay(x.at, { weekday: 'short', month: 'short', day: 'numeric' }) + '</b><small>' + mgDay(x.at, { hour: 'numeric', minute: '2-digit' }) + '</small></div><div><b>' + ppEsc(x.s) + '</b><small>' + (n || x.bad.length ? (n === 1 && !x.bad.length ? ppEsc(x.to[0]) : w) : 'Nobody was on the list') + (x.by ? '. Written by ' + ppEsc(x.by) + '.' : '') + '</small></div><div>' + roPill(pill[0], pill[1]) + '</div><div class="robtns"><button type="button" class="btn line" data-mgs="' + ppEsc(id) + '" aria-expanded="' + !!o + '">' + (o ? 'Close' : 'Open') + '</button></div>' +
      (o ? '<div class="mgsoft" style="grid-column:1/-1;display:flex;flex-direction:column;gap:10px">' + (x.bad.length ? '<p><b>Didn\u2019t go:</b> ' + ppEsc(x.bad.join(', ')) + '. Check the email address, then send a new message.</p>' : '') + (n ? '<p><b>Went to:</b> ' + ppEsc(x.to.join(', ')) + '</p>' : '') +
        (x.x ? (x.one && n > 1 ? '<p><b>' + ppEsc(x.one) + '\u2019s copy:</b></p>' : '') + '<div class="mgtext">' + ppEsc(x.x) + '</div>' : '<p>The words aren\u2019t kept here, because they hold sign-in details or a private question.</p>') + (x.k === 'x' ? '<div><button type="button" class="btn line" data-mgu="' + ppEsc(id) + '">Use Again</button></div>' : '') + '</div>' : '') + '</div>';
  }).join('') + '</div>' : '<div class="mgcard"><p>Nothing yet. This list started on December 30, 2026.</p></div>';
  h += '<p class="sm">\u201cSent\u201d means the hub handed it to Gmail. It doesn\u2019t show who opened it. The list started December 30, 2026.</p>';
  mgFrame(h); mgFilBind();
  document.getElementById('mgrf').onclick = function () { MGS = null; mgSentDraw(); };
  [].forEach.call(app.querySelectorAll('[data-mgs]'), function (b) { b.onclick = function () { var y = window.scrollY, i = b.getAttribute('data-mgs'); MGOPEN[i] = !MGOPEN[i]; mgSentDraw(); window.scrollTo(0, y); }; });
  [].forEach.call(app.querySelectorAll('[data-mgu]'), function (b) { b.onclick = function () { var x = MGS.list.filter(function (y) { return y.at + y.k + (y.id || '') === b.getAttribute('data-mgu'); })[0]; mgStart(null, { s: x.s, b: x.x, who: x.men ? 'all' : 'team' }); }; });
}

/* ---------- words to a picture of the email (same rules as the server) ---------- */
function mgVars(ex) { var v = Object.assign({}, MG.common, ex || {}); v['first name'] = 'Marcus'; return v; }
function mgFill(t, v, html) { return String(t || '').split(/(\[[^\[\]]{1,60}\])/).map(function (p) { var k = p.slice(1, -1), x = /^\[.+\]$/.test(p) && Object.prototype.hasOwnProperty.call(v, k) ? v[k] : p; return html ? ppEsc(x) : x; }).join(''); }
function mgBody(t, v) {
  var f = function (y) { return mgFill(y, v, true).replace(/\*\*([\s\S]+?)\*\*/g, '<b>$1</b>').replace(/\bhttps?:\/\/[^\s<]+[^\s<.,;:!?)]/g, '<span style="color:#0f6b58;font-weight:700;text-decoration:underline">$&</span>'); };
  return String(t || '').split(/\n[ \t]*\n+/).map(function (p) {
    p = p.trim(); if (!p) return ''; var L = p.split('\n'); if (/^\[[^\[\]]+\]$/.test(p)) return '<p>' + mgFill(p, v, true).replace(/\n/g, '<br>') + '</p>';
    if (L.every(function (y) { return /^- /.test(y); })) return '<ul>' + L.map(function (y) { return '<li>' + f(y.slice(2)) + '</li>'; }).join('') + '</ul>';
    if (L.length > 1 && L.every(function (y) { return /^\d+\. /.test(y); })) return '<ol>' + L.map(function (y) { return '<li>' + f(y.replace(/^\d+\. /, '')) + '</li>'; }).join('') + '</ol>';
    return '<p>' + L.map(f).join('<br>') + '</p>';
  }).join('');
}
function mgMail(s, t, body, btn, after) { return '<div class="mgmail"><div class="hd"><b>From:</b> Black Men in AI<br><b>Subject:</b> ' + ppEsc(s) + '</div><img src="email-header.png" alt="Black Men in AI"><div class="bd"><h3>' + ppEsc(t) + '</h3>' + body + (btn ? '<span class="go">' + ppEsc(btn) + '</span>' : '') + (after ? '<div style="margin-top:18px">' + after + '</div>' : '') + '</div><div class="ft">Black Men in AI | Intelligence with Intention</div></div>'; }
function mgTimes(a, b, cur) { var o = [], seen = false; for (var m = a; m <= b; m += 30) { var h = Math.floor(m / 60), x = (h % 12 || 12) + ':' + (m % 60 ? '30' : '00') + (h < 12 ? ' AM' : ' PM'); if (x === cur) seen = true; o.push(x); } if (!seen && cur) o.unshift(cur); return o.map(function (x) { return '<option' + (x === cur ? ' selected' : '') + '>' + x + '</option>'; }).join(''); }
/* The Add a Detail buttons put the detail where the cursor was. */
function mgChips(list) { return list.length ? '<div><b>Add a detail</b><div class="mgseg chips" style="margin-top:6px">' + list.map(function (x) { return '<button type="button" data-mgc="' + ppEsc(x) + '">' + ppEsc(x.charAt(0).toUpperCase() + x.slice(1)) + '</button>'; }).join('') + '</div></div>' : ''; }
function mgFields(set) {
  MGLAST = document.getElementById('mg-b') || document.getElementById('mg-n');
  [].forEach.call(app.querySelectorAll('[id^="mg-"]'), function (el) { var txt = /^(TEXTAREA|INPUT)$/.test(el.tagName) && !/date|checkbox/.test(el.type); if (txt) el.onfocus = function () { MGLAST = el; }; el.oninput = el.onchange = function () { set(el.id.slice(3), el.type === 'checkbox' ? el.checked : el.value); }; });
  [].forEach.call(app.querySelectorAll('[data-mgc]'), function (b) { b.onmousedown = function (e) { e.preventDefault(); }; b.onclick = function () { var el = MGLAST, t = '[' + b.getAttribute('data-mgc') + ']', a = el.selectionStart, z = el.selectionEnd; if (a == null) a = z = el.value.length; el.value = el.value.slice(0, a) + t + el.value.slice(z); el.focus(); try { el.setSelectionRange(a + t.length, a + t.length); } catch (e) {} el.oninput(); }; });
}
function mgF(id, label, v, rows) { return '<label class="mgf">' + label + (rows ? '<textarea id="mg-' + id + '" rows="' + rows + '">' + ppEsc(v) + '</textarea>' : '<input type="text" id="mg-' + id + '" value="' + ppEsc(v) + '">') + '</label>'; }
var MG_HINT = '<p class="sm">Leave a blank line between paragraphs. Start lines with \u201c- \u201d for a list. Put ** on both sides of a word to make it bold.</p>';
function mgBack(dirty) { var b = document.getElementById('mgbk'); b.onclick = function () { if (dirty() && !b.sure) { b.sure = 1; b.textContent = 'Leave without saving?'; return; } MGE = MGN = null; mgDraw(); window.scrollTo(0, 0); }; }

/* ---------- edit one of the hub's messages ---------- */
function mgStart(k, from) {
  var m = k && /^x/.test(k) && !MG.items[k] ? MG.mine.filter(function (x) { return 'x' + x.id === k; })[0] : null; MGMSG = '';
  if (k && !m) { var it = MG.items[k]; MGE = { k: k, o: JSON.parse(JSON.stringify(it.cur)), dirty: false, msg: '' }; if (it.time) MGE.o.time = it.time; if (it.days) MGE.o.skip = it.days.filter(function (d) { return d.skip; }).map(function (d) { return d.d; }); if ('end' in it) { MGE.o.end = it.end; MGE.o.every = it.every; } if ('date' in it) MGE.o.date = it.date; }
  else {
    var d = new Date(Date.parse(MG.today + 'T12:00:00Z') + 864e5).toISOString().slice(0, 10), T = MG.starts[0];
    MGN = m ? { id: m.id, who: m.who, ids: m.ids || [], s: m.s, t: m.t, b: m.b, g: m.g, btn: !!m.btn, now: false, date: m.date, time: m.time } : { id: '', who: 'all', ids: [], s: T.s, t: 'Hi, [first name].', b: T.b, g: MG.sign, btn: true, now: false, date: d, time: '5:00 PM', from: from ? -1 : 0 };
    if (from) Object.assign(MGN, from); MGN.step = 0; MGN.dirty = false;
  }
  mgDraw(); window.scrollTo(0, 0);
}
function mgEditDraw() {
  var E = MGE, x = MG.items[E.k], o = E.o, r = MG.rows.filter(function (y) { return y.k === E.k; })[0], F = { s: 'Subject', t: x.kind === 'task' ? 'Task' : 'First line', b: x.kind === 'part' ? 'Your note' : x.kind === 'task' ? 'What to do' : 'Message', h: 'Help line', g: 'Signed', btn: 'Button', n: x.dated && x.k && /^k-/.test(x.k) ? 'Add a line to the note (optional)' : 'Add a line at the top (optional)' };
  var h = '<button type="button" class="lnk" id="mgbk">' + (MGV === 'auto' ? 'Back to Automatic' : 'Back to Schedule') + '</button><div><h1 class="roh">' + ppEsc(x.name) + '</h1><p>' + ppEsc(r ? r.d + ', ' + r.t + '. ' + r.who + '.' : x.when + '.') + (x.off ? ' <b>This one is ' + (x.dated ? 'paused' : 'off') + '.</b>' : '') + '</p></div><div class="mgtwo"><div class="mgcol"><section class="mgcard"><h2>What it says</h2>';
  if (x.kind === 'add') h += '<div class="mgsoft"><b>The hub writes this one</b><div>' + ppEsc(x.mid) + '</div></div>';
  ['s', 't', 'b', 'h', 'g', 'btn', 'n'].forEach(function (f) { if (!(f in x.def)) return; if (f === 'b' && x.kind === 'part') h += '<div class="mgsoft"><b>Filled in for each man</b><div>' + ppEsc(x.mid) + ' The hub writes these, so they can\u2019t be typed over.</div></div>'; h += mgF(f, F[f], o[f], f === 'b' ? (x.kind === 'task' ? 4 : 9) : f === 'h' || f === 'n' ? 3 : f === 'g' ? 2 : 0); });
  var chips = x.kind === 'add' ? [] : (x.to === 'men' ? MG.offer : []).concat(Object.keys(x.ex)); h += mgChips(chips) + (x.kind === 'full' || x.kind === 'part' ? MG_HINT : '') + (x.keep.length ? '<p class="sm">Keep [' + x.keep.map(ppEsc).join('] and [') + '] in the message.</p>' : '') + '</section>';
  if (x.dated) {
    h += '<section class="mgcard"><h2>When it goes</h2>';
    if (x.days) h += '<div class="mgseg" role="group" aria-label="Days">' + x.days.map(function (d) { var on = o.skip.indexOf(d.d) < 0; return '<button type="button" data-mgd="' + d.d + '" aria-pressed="' + on + '"' + (d.past ? ' disabled' : '') + '>' + ppEsc(d.n) + '</button>'; }).join('') + '</div><p class="sm" id="mgdn"></p>';
    if ('date' in x || x.time || 'end' in x) h += '<div class="mgin">' + ('date' in x ? '<label class="mgf">Date<input type="date" id="mg-date" min="' + MG.today + '" value="' + o.date + '"></label>' : '') + (x.time ? '<label class="mgf">Time<select id="mg-time">' + mgTimes(E.k === 'nudge' ? 720 : 360, E.k === 'nudge' ? 1170 : 1260, o.time) + '</select></label>' : '') +
      ('end' in x ? '<label class="mgf">Every<select id="mg-every">' + [3, 5, 7].map(function (n) { return '<option value="' + n + '"' + (+o.every === n ? ' selected' : '') + '>' + n + ' days</option>'; }).join('') + '</select></label><label class="mgf">Last day<input type="date" id="mg-end" value="' + o.end + '"></label>' : '') + '</div>' + ('end' in x ? '<p class="sm">It goes at 8:00 PM. Leave the last day blank for no end date.</p>' : 'date' in x ? '<p class="sm">This date is the same one as in the Launch Wizard. It also moves the note to the coordinator.</p>' : '');
    else if (!x.days) h += '<p>' + ppEsc(r ? r.d + ', ' + r.t + '.' : 'It follows the program dates.') + ' ' + (E.k === 'setup2' ? 'Change the date and time in \u201cYour BMAI setup form.\u201d' : E.k === 'digest' ? 'It goes every day through graduation, then on Mondays.' : 'This one follows the dates in the Launch Wizard.') + '</p>';
    h += '</section>';
  }
  h += '</div><div class="mgcol"><h2>' + (x.to === 'men' ? 'What he sees' : 'What they see') + '</h2><div id="mgpv"></div><p class="sm">' + (x.to === 'men' ? 'Marcus is made up. Every man gets his own name and numbers.' : 'The names and numbers fill in when it goes.') + '</p></div></div>' +
    '<div class="mgcard" style="flex-flow:row wrap;justify-content:space-between;align-items:center"><b id="mgst" role="status" style="flex:1 1 260px"></b><div class="robtns"><button type="button" class="btn line" id="mgrs">Reset</button><button type="button" class="btn line" id="mgme">Email Me</button><button type="button" class="btn gold" id="mgsv">Save</button></div></div>';
  mgFrame(h, false);
  var st = document.getElementById('mgst'), say = function (t, bad) { st.textContent = t; st.style.color = bad ? '#9c2b2b' : ''; }, B = ['mgrs', 'mgme', 'mgsv'].map(function (i) { return document.getElementById(i); }), lock = function (v) { B.forEach(function (b) { b.disabled = v; }); };
  var pv = function () {
    var v = mgVars(x.ex), w = x.kind; document.getElementById('mgpv').innerHTML = w === 'add' ? mgMail(x.name, x.name, mgBody(o.n, v) + '<div class="mgsoft">' + ppEsc(x.mid) + '</div>') : w === 'task' ? mgMail('BMAI ' + MG.co.name + ': ' + mgFill(o.t, v), 'One thing needs you.', '<p><b>' + mgFill(o.t, v, true) + '</b><br>' + mgFill(o.b, v, true) + '</p>', 'Open Task')
      : mgMail(mgFill(o.s, v), mgFill(o.t, v), (w === 'part' ? '<div class="mgsoft" style="margin-bottom:12px"><b>' + ppEsc(x.mid) + '</b></div>' : '') + mgBody(o.b, v), w === 'part' ? (E.k === 'nudge' ? 'Check in now' : 'Open my BMAI hub') : mgFill(o.btn, v), w === 'part' ? mgBody(o.h, v) + mgBody(o.g, v) : '');
    if (x.days) { var n = x.days.filter(function (d) { return !d.past && o.skip.indexOf(d.d) < 0; }).length; document.getElementById('mgdn').textContent = n ? n + (n === 1 ? ' email' : ' emails') + ' left for each man. Tap a day to skip it.' : 'No days are picked, so this won\u2019t go out.'; }
  };
  mgFields(function (f, v) { o[f] = v; E.dirty = true; say('Not saved yet.'); pv(); });
  [].forEach.call(app.querySelectorAll('[data-mgd]'), function (b) { b.onclick = function () { var d = b.getAttribute('data-mgd'), i = o.skip.indexOf(d); if (i < 0) o.skip.push(d); else o.skip.splice(i, 1); b.setAttribute('aria-pressed', i >= 0); E.dirty = true; say('Not saved yet.'); pv(); }; });
  pv(); mgBack(function () { return E.dirty; }); say(E.msg || (x.changed || x.at ? 'Last changed by ' + (x.by || 'a facilitator') + ', ' + mgDay(x.at, { month: 'short', day: 'numeric' }) + '.' : 'Changes apply to ' + MG.co.name + ' only.'));
  var go = function (fn, a, busy, done) { lock(true); say(busy); ppCall(fn, a).then(done).catch(function (e) { lock(false); say(e.message, 1); }); };
  B[0].onclick = function () { if (!B[0].sure) { B[0].sure = 1; B[0].textContent = 'Yes, Reset'; say('This brings back the original words, days and time.'); return; } go('aMsgReset', [K, E.k], 'Resetting...', function (r) { MG = r; mgStart(E.k); document.getElementById('mgst').textContent = 'Back to the original.'; }); };
  B[1].onclick = function () { go('aMsgMe', [K, E.k, o], 'Sending you a sample...', function (r) { lock(false); say('A sample is on its way to ' + r.to + '. Nobody else got it.' + (E.dirty ? ' Your changes aren\u2019t saved yet.' : '')); }); };
  B[2].onclick = function () { go('aMsgSave', [K, E.k, o], 'Saving...', function (r) { MG = r; MGE = null; MGMSG = { t: 'Saved \u201c' + x.name + '\u201d for ' + MG.co.name + '.' }; mgDraw(); window.scrollTo(0, 0); }); };
}

/* ---------- write a new one ---------- */
function mgCount(N) { return N.who === 'team' ? MG.team.length : MG.men.filter(function (m) { return N.who === 'all' || (N.who === 'unseen' ? m.unseen : N.who === 'pieces' ? m.left > 0 : N.ids.indexOf(m.id) >= 0); }).length; }
function mgNewDraw() {
  var N = MGN, W = [['all', 'All Men'], ['unseen', 'Not Signed In'], ['pieces', 'Missing Pieces'], ['pick', 'Pick Men'], ['team', 'Team']], hold = MG.co.status !== 'open';
  var h = '<button type="button" class="lnk" id="mgbk">' + (MGV === 'sent' ? 'Back to Sent' : 'Back to Schedule') + '</button><div><h1 class="roh">' + (N.id ? 'Edit your message' : 'New message') + '</h1><p>Write it once. The hub sends each person a separate copy, so nobody sees the list.</p></div><div class="mgtwo"><div class="mgcol">' +
    '<section class="mgcard"><h2>1. Who gets it?</h2><div class="mgseg" role="group" aria-label="Who gets it">' + W.map(function (w) { return '<button type="button" data-mgw="' + w[0] + '" aria-pressed="' + (N.who === w[0]) + '">' + w[1] + '</button>'; }).join('') + '</div>' +
    (N.who === 'pick' ? '<div class="mgpick">' + (MG.men.length ? MG.men.slice().sort(function (a, b) { return a.n.localeCompare(b.n); }).map(function (m) { return '<label><input type="checkbox" data-mgp="' + m.id + '"' + (N.ids.indexOf(m.id) >= 0 ? ' checked' : '') + '>' + ppEsc(m.n) + '</label>'; }).join('') : 'No men are on this roster yet.') + '</div>' : '') + '<p class="sm" id="mgwn"></p></section>' +
    '<section class="mgcard"><h2>2. What does it say?</h2>' + (N.id ? '' : '<div><b>Start from</b><div class="mgseg" role="group" aria-label="Start from" style="margin-top:6px">' + MG.starts.map(function (s, i) { return '<button type="button" data-mgt="' + i + '" aria-pressed="' + (N.from === i) + '">' + ppEsc(s.n) + '</button>'; }).join('') + '</div></div>') +
    mgF('s', 'Subject', N.s) + mgF('t', 'First line', N.t) + mgF('b', 'Message', N.b, 9) + mgF('g', 'Signed', N.g, 2) + mgChips(MG.offer) + MG_HINT + '<label class="mgck"><input type="checkbox" id="mg-btn"' + (N.btn ? ' checked' : '') + '> Add a button that opens the hub</label></section>' +
    '<section class="mgcard"><h2>3. When does it go?</h2><div class="mgseg" role="group" aria-label="When"><button type="button" data-mgn="1" aria-pressed="' + N.now + '">Now</button><button type="button" data-mgn="0" aria-pressed="' + !N.now + '">Pick a Time</button></div>' + (N.now ? '' : '<div class="mgin"><label class="mgf">Date<input type="date" id="mg-date" min="' + MG.today + '" value="' + N.date + '"></label><label class="mgf">Time<select id="mg-time">' + mgTimes(360, 1260, N.time) + '</select></label></div>') + '</section></div>' +
    '<div class="mgcol"><h2>What ' + (N.who === 'team' ? 'they see' : 'he sees') + '</h2><div id="mgpv"></div><section class="mgcard"><h2>Check it</h2><p style="font-size:18px;line-height:26px"><b id="mgsum"></b></p><p id="mgst" role="status"></p><div class="robtns"><button type="button" class="btn line" id="mgme">Email Me</button>' + (N.id ? '<button type="button" class="btn ox" id="mgdl">Delete</button>' : '') + '<button type="button" class="btn gold" id="mgsv"></button></div></section></div></div>';
  mgFrame(h, false);
  var st = document.getElementById('mgst'), sv = document.getElementById('mgsv'), me = document.getElementById('mgme'), dl = document.getElementById('mgdl'), say = function (t, bad) { st.textContent = t; st.style.color = bad ? '#9c2b2b' : '#45413c'; }, lock = function (v) { [sv, me, dl].forEach(function (b) { if (b) b.disabled = v; }); };
  var pack = function () { return { who: N.who, ids: N.ids, s: N.s, t: N.t, b: N.b, g: N.g, btn: N.btn ? (N.who === 'team' ? 'Open the Hub' : 'Open My Hub') : '', now: N.now, date: N.date, time: N.time }; };
  var who = function () { var n = mgCount(N); return N.who === 'team' ? (n === 1 ? MG.team[0] : n + ' people on the team') : n === 1 ? '1 man' : n + ' men'; };
  var pv = function () {
    var v = mgVars(), n = mgCount(N), day = N.date ? new Date(N.date + 'T12:00:00Z').toLocaleDateString('en-US', { timeZone: 'UTC', weekday: 'long', month: 'long', day: 'numeric' }) : 'the day you pick'; if (N.who === 'team') v['first name'] = MG.me;
    document.getElementById('mgpv').innerHTML = mgMail(mgFill(N.s, v) || 'Your subject', mgFill(N.t, v) || 'Hi, Marcus.', mgBody(N.b || 'Your message shows here.', v) + mgBody(N.g, v), N.btn ? (N.who === 'team' ? 'Open the Hub' : 'Open My Hub') : '');
    document.getElementById('mgwn').textContent = N.who === 'team' ? MG.team.join(', ') : N.who === 'pick' ? who() + ' picked' : who() + ' today' + (N.now || N.who === 'all' ? '' : '. The hub checks again when it goes.');
    document.getElementById('mgsum').textContent = 'Goes to ' + who() + (N.now ? ' right now.' : ' on ' + day + ' at ' + N.time + '.'); N.step = 0; sv.textContent = N.now ? 'Send' : N.id ? 'Save' : 'Schedule'; sv.disabled = false;
    if (N.who !== 'team' && MG.co.status === 'draft') say(N.now ? MG.co.name + ' is still a draft, so nothing can go to the men now.' : MG.co.name + ' is still a draft. This goes only if you open the cohort before then.', N.now); else if (N.who !== 'team' && hold) say(MG.co.name + ' is closed, so this won\u2019t go to the men.', 1); else say('Email yourself a sample first. It takes two taps to ' + (N.now ? 'send.' : 'schedule.'));
    if (N.now && N.who !== 'team' && hold) sv.disabled = true;
  };
  mgFields(function (f, v) { N[f] = v; if (f === 's' || f === 'b') N.from = -1; N.dirty = true; pv(); });
  var pick = function (sel, f) { [].forEach.call(app.querySelectorAll(sel), function (b) { b.onclick = function () { var y = window.scrollY; f(b); N.dirty = true; mgNewDraw(); window.scrollTo(0, y); }; }); };
  pick('[data-mgw]', function (b) { N.who = b.getAttribute('data-mgw'); }); pick('[data-mgn]', function (b) { N.now = b.getAttribute('data-mgn') === '1'; });
  pick('[data-mgt]', function (b) { var i = +b.getAttribute('data-mgt'), s = MG.starts[i]; N.from = i; N.s = s.s; N.b = s.b; });
  [].forEach.call(app.querySelectorAll('[data-mgp]'), function (c) { c.onchange = function () { var id = c.getAttribute('data-mgp'); N.ids = N.ids.filter(function (x) { return x !== id; }); if (c.checked) N.ids.push(id); N.dirty = true; pv(); }; });
  pv(); mgBack(function () { return N.dirty && (N.s || N.b); });
  me.onclick = function () { lock(true); say('Sending you a sample...'); ppCall('aMsgMe', [K, 'x', pack()]).then(function (r) { lock(false); say('A sample is on its way to ' + r.to + '. Nobody else got it.'); }).catch(function (e) { lock(false); say(e.message, 1); }); };
  sv.onclick = function () {
    if (!N.step) { N.step = 1; sv.textContent = N.now ? 'Yes, Send' : N.id ? 'Yes, Save' : 'Yes, Schedule'; say(N.now ? 'This can\u2019t be taken back once it goes. Tap again to send it to ' + who() + '.' : 'Tap again to ' + (N.id ? 'save' : 'schedule') + ' it.'); return; }
    lock(true); say(N.now ? 'Sending. Keep this page open...' : 'Saving...');
    ppCall('aMsgNew', [K, N.id, pack()]).then(function (r) { MG = r; MGS = null; MGN = null; MGV = r.now ? 'sent' : 'list'; MGMSG = { t: r.now ? 'Sent to ' + r.sent + (r.sent === 1 ? ' person.' : ' people.') : 'It\u2019s on the schedule. You can edit or pause it until it goes.' }; mgDraw(); window.scrollTo(0, 0); })
      .catch(function (e) { lock(false); N.step = 0; sv.textContent = N.now ? 'Send' : 'Schedule'; say(/fetch|network|load/i.test(e.message) && N.now ? 'The connection dropped. Check Sent before you try again, because it may have gone out.' : e.message, 1); });
  };
  if (dl) dl.onclick = function () { if (!dl.sure) { dl.sure = 1; dl.textContent = 'Yes, Delete'; say('This removes it for good. It won\u2019t go out.'); return; } lock(true); ppCall('aMsgDel', [K, N.id]).then(function (r) { MG = r; MGN = null; MGMSG = { t: 'Deleted. It won\u2019t go out.' }; mgDraw(); window.scrollTo(0, 0); }).catch(function (e) { lock(false); say(e.message, 1); }); };
}
