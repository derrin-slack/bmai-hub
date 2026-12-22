/* Facilitator Hub: Support desk. Get Help questions and Proof Packet reopen requests from the men. Dec 20, 2026.
   Uses globals from review.html: app, K, WHO, TAB, rtabs, bindRtabs, ppCall, ppEsc. */
var SUP = null, SUPF = 'open', SUPSEL = null;
function supNew() { return (SUP || []).filter(function (x) { return x.status === 'new'; }).length; }
function supLoad() { return ppCall('hdAList', [K]).then(function (r) { SUP = r || []; return SUP; }).catch(function () { SUP = SUP || []; return SUP; }); }
function supAgo(t) { if (!t) return ''; var m = Math.round((Date.now() - t) / 60000); if (m < 60) return Math.max(1, m) + 'm ago'; var h = Math.round(m / 60); if (h < 24) return h + 'h ago'; return Math.round(h / 24) + 'd ago'; }
function supChip(x) {
  var s = x.status === 'new' ? ['New', '#fff3cc', '#5c4300'] : x.status === 'replied' ? ['Replied', '#d8efe8', '#0b4f41'] : ['Closed', '#e8e4dc', '#14110f'];
  var late = x.status === 'new' && Date.now() - x.at >= 864e5;
  return (late ? '<span class="chip" style="background:#fbeceb;color:#9c2b2b;margin-left:auto">Past 24 hours</span>' : '') + '<span class="chip" style="background:' + s[1] + ';color:' + s[2] + '">' + s[0] + '</span>';
}
function suView() {
  app.innerHTML = rtabs() + '<main><section class="panel" style="flex:1 1 100%"><span class="spin"></span> Loading the support desk...</section></main>'; bindRtabs();
  supLoad().then(suRender);
}
function suRender() {
  var all = SUP || [], f = SUPF;
  var rows = all.filter(function (x) { return f === 'all' || (f === 'open' ? x.status !== 'closed' : x.status === f); });
  var n = { open: all.filter(function (x) { return x.status !== 'closed'; }).length, 'new': supNew(), replied: all.filter(function (x) { return x.status === 'replied'; }).length, closed: all.filter(function (x) { return x.status === 'closed'; }).length, all: all.length };
  if (!SUPSEL || !all.some(function (x) { return x.id === SUPSEL; })) SUPSEL = rows[0] ? rows[0].id : null;
  var list = '<div class="eyebrow">Support desk</div><h1>Questions and reopen requests</h1><p class="sub">Every Get Help question and Request reopen from the men lands here. Replies email him and show under Get Help in his hub. Try to answer within 24 hours.</p>' +
    '<div class="row" role="tablist" aria-label="Filter tickets" style="margin:12px 0">' + [['open', 'Open'], ['new', 'New'], ['replied', 'Replied'], ['closed', 'Closed'], ['all', 'All']].map(function (x) {
      return '<button type="button" role="tab" class="btn ' + (f === x[0] ? 'teal' : 'line') + '" data-sf="' + x[0] + '" aria-selected="' + (f === x[0]) + '" style="min-height:34px;padding:0 10px;font-size:14px">' + x[1] + ' (' + n[x[0]] + ')</button>';
    }).join('') + '</div>' +
    (rows.length ? rows.map(function (x) {
      var on = x.id === SUPSEL;
      return '<button type="button" class="sut" data-st="' + x.id + '" style="display:block;width:100%;text-align:left;background:' + (on ? '#eaf6f2' : '#fff') + ';border:' + (on ? '2px solid #0f6b58' : '1px solid #e3ded5') + ';border-radius:10px;padding:10px 12px;margin-bottom:8px;cursor:pointer;font:inherit;color:inherit">' +
        '<div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><b>' + ppEsc(x.name) + '</b>' + supChip(x) + '</div>' +
        '<div style="font-size:14px;margin-top:2px">' + ppEsc(x.topic) + '</div>' +
        '<div class="muted" style="font-size:12px;margin-top:2px">' + supAgo(x.at) + (x.claim ? ' | ' + ppEsc(x.claim) + ' has it' : ' | unclaimed') + '</div></button>';
    }).join('') : '<div class="muted" style="padding:12px 0">Nothing here. Nice.</div>');
  app.innerHTML = rtabs() + '<main style="display:flex;flex-wrap:wrap;gap:18px;align-items:flex-start"><section class="panel" style="flex:1 1 340px">' + list + '</section><section class="panel" id="sud" style="flex:2 1 460px"></section></main>'; bindRtabs();
  [].forEach.call(app.querySelectorAll('[data-sf]'), function (b) { b.onclick = function () { SUPF = b.getAttribute('data-sf'); SUPSEL = null; suRender(); }; });
  [].forEach.call(app.querySelectorAll('[data-st]'), function (b) { b.onclick = function () { SUPSEL = b.getAttribute('data-st'); suRender(); }; });
  suDetail();
}
function suDetail() {
  var D = document.getElementById('sud'), x = (SUP || []).filter(function (y) { return y.id === SUPSEL; })[0];
  if (!x) { D.innerHTML = '<p class="muted">Pick a ticket on the left.</p>'; return; }
  var th = (x.thread || []).map(function (r) { return '<div style="background:#eaf6f2;border-radius:8px;padding:10px 12px;margin-top:8px;white-space:pre-wrap"><b>' + ppEsc(r.by) + '</b> <span class="muted" style="font-size:12px">' + supAgo(r.at) + '</span><br>' + ppEsc(r.text) + '</div>'; }).join('');
  var reopenBox = x.kind === 'reopen' ? '<div style="background:#fff3cc;border:1px solid #e9cf7a;border-radius:10px;padding:12px 14px;margin-top:12px"><b>Reopen request: ' + ppEsc(x.pieceName) + '</b><div style="font-size:14px">' +
    (x.reopened ? 'Reopened ' + supAgo(x.reopened) + '. He can edit it now.' : 'Piece status now: ' + ppEsc(x.pieceStatus || 'unknown') + '. Reopening sets it back to draft, keeps his work and emails him.') + '</div>' +
    (x.reopened ? '' : '<button class="btn gold" type="button" id="suRo" style="margin-top:10px">Reopen piece</button>') + '</div>' : '';
  D.innerHTML = '<div class="row" style="justify-content:space-between;align-items:flex-start"><div><div class="eyebrow">' + (x.kind === 'reopen' ? 'Reopen request' : 'Question') + ' | ' + ppEsc(x.page || 'Hub') + '</div><h2 style="margin:4px 0 0;font-size:22px">' + ppEsc(x.topic) + '</h2>' +
    '<div class="muted" style="font-size:14px">' + ppEsc(x.name) + ' | <a href="mailto:' + ppEsc(x.email) + '">' + ppEsc(x.email) + '</a>' + (x.phone ? ' | ' + ppEsc(x.phone) : '') + ' | ' + supAgo(x.at) + '</div></div>' + supChip(x) + '</div>' +
    '<div style="background:#f4f1ec;border-radius:8px;padding:10px 12px;margin-top:12px;white-space:pre-wrap"><b>' + ppEsc(x.name.split(' ')[0]) + '</b><br>' + ppEsc(x.msg) + '</div>' + th + reopenBox +
    '<form id="suF" style="margin-top:14px"><label for="suT">Reply to ' + ppEsc(x.name.split(' ')[0]) + '</label><textarea id="suT" rows="4" placeholder="He gets this by email and in his hub."></textarea>' +
    '<div class="row" style="margin-top:10px"><button class="btn teal" type="submit" id="suS">Send reply</button>' +
    (x.status === 'closed' ? '<button class="btn line" type="button" id="suOp">Reopen ticket</button>' : '<button class="btn line" type="button" id="suCl">Close ticket</button>') +
    (!x.claim && x.status !== 'closed' ? '<button class="btn line" type="button" id="suCm">Claim</button>' : '') + '<span id="suM" class="muted"></span></div></form>';
  var M = document.getElementById('suM');
  var act = function (fn, args, busy, btn) {
    if (btn) btn.disabled = true; M.innerHTML = '<span class="spin"></span> ' + busy;
    ppCall(fn, [K].concat(args)).then(function (r) { SUP = r; suRender(); }).catch(function (er) { if (btn) btn.disabled = false; M.innerHTML = '<span style="color:#4a2023">' + ppEsc(er.message) + '</span>'; });
  };
  document.getElementById('suF').onsubmit = function (e) { e.preventDefault(); act('hdAReply', [x.id, document.getElementById('suT').value], 'Sending...', document.getElementById('suS')); };
  var b;
  if ((b = document.getElementById('suCl'))) b.onclick = function () { act('hdAClose', [x.id], 'Closing...', this); };
  if ((b = document.getElementById('suOp'))) b.onclick = function () { act('hdAOpen', [x.id], 'Reopening...', this); };
  if ((b = document.getElementById('suCm'))) b.onclick = function () { act('hdAClaim', [x.id], 'Claiming...', this); };
  if ((b = document.getElementById('suRo'))) b.onclick = function () { act('hdAReopen', [x.id], 'Reopening ' + x.pieceName + '...', this); };
}
