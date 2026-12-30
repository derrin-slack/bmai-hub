/* Facilitator Hub: Support desk. Get Help questions and Proof Packet reopen requests from the men. Dec 20, 2026.
   Uses globals from review.html: app, K, WHO, TAB, rtabs, bindRtabs, ppCall, ppEsc. */
var SUP = null, SUPF = 'open', SUPSEL = null;
function supNew() { return (SUP || []).filter(function (x) { return x.status === 'new'; }).length; }
function supLoad() { return ppCall('hdAList', [K]).then(function (r) { SUP = r || []; return SUP; }).catch(function () { SUP = SUP || []; return SUP; }); }
function supAgo(t) { if (!t) return ''; var m = Math.round((Date.now() - t) / 60000); if (m < 60) return Math.max(1, m) + 'm ago'; var h = Math.round(m / 60); if (h < 24) return h + 'h ago'; return Math.round(h / 24) + 'd ago'; }
/* Replies sent before, from every cohort, so an answer never has to be typed twice. SUPX holds the first cohort's desk. */
var SUPX = null;
function supPast() { if (SUPX || !PP_CO || PP_CO === 'c1') return; SUPX = []; fetch(PP_API, { method: 'POST', credentials: 'omit', body: JSON.stringify({ fn: 'hdAList', args: [K], co: 'c1' }) }).then(function (r) { return r.json(); }).then(function (j) { SUPX = (j.ok && j.r) || []; if (TAB === 'su' && SUPX.length) supSaved(); }).catch(function () {}); }
function supAnswers(x) {
  var w = function (t) { return String(t || '').toLowerCase().match(/[a-z]{4,}/g) || []; }, mine = w(x.topic + ' ' + x.msg), seen = {}, out = [];
  (SUP || []).concat(SUPX || []).forEach(function (y) { if (y.id === x.id) return; (y.thread || []).forEach(function (r) { var t = String(r.text || '').trim(), k = t.toLowerCase().slice(0, 80); if (t.length < 25 || seen[k]) return; seen[k] = 1; var n = {}; w(y.topic + ' ' + y.msg).forEach(function (z) { n[z] = 1; }); out.push({ t: t, topic: y.topic, first: String(y.name || '').split(' ')[0], at: r.at || 0, s: (y.topic === x.topic ? 3 : 0) + mine.filter(function (z) { return n[z]; }).length }); }); });
  return out.sort(function (a, b) { return b.s - a.s || b.at - a.at; }).slice(0, 3);
}
function supSaved() {
  var box = document.getElementById('susave'), x = (SUP || []).filter(function (y) { return y.id === SUPSEL; })[0], T = document.getElementById('suT'); if (!box || !x) return;
  var L = supAnswers(x), first = String(x.name).split(' ')[0]; box.hidden = !L.length;
  box.innerHTML = '<div class="pgl">Start from an answer you\u2019ve sent before</div><div class="susv">' + L.map(function (a, i) { return '<button type="button" data-sv="' + i + '"><b>' + ppEsc(a.topic) + '</b><span>' + ppEsc(a.t.replace(/\s+/g, ' ').slice(0, 90)) + (a.t.length > 90 ? '...' : '') + '</span></button>'; }).join('') + '</div>';
  pgEach('[data-sv]', function (b) { b.onclick = function () { var a = L[+b.getAttribute('data-sv')], t = a.t; if (a.first.length > 1) t = t.replace(new RegExp('\\b' + a.first.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '\\b', 'g'), function () { return first; }); T.value = t; T.focus(); document.getElementById('suM').textContent = 'Read it over and make it his before you send.'; }; }, box);
}
function suView() {
  pgLoad('help', 'Support', 'Answer within 24 hours. He gets your reply by email.');
  supLoad().then(function () { if (TAB === 'su') suRender(); }); supPast();
}
function suRender() {
  var all = SUP || [], f = SUPF, is = function (x, k) { return k === 'all' || (k === 'open' ? x.status !== 'closed' : x.status === k); }, rows = all.filter(function (x) { return is(x, f); });
  if (!rows.some(function (x) { return x.id === SUPSEL; })) SUPSEL = rows[0] ? (rows.filter(function (x) { return x.status === 'new'; }).pop() || rows[0]).id : null;
  var wait = all.filter(function (x) { return x.status === 'new'; }), old = wait.reduce(function (m, x) { return Math.min(m, x.at); }, Infinity), done = all.filter(function (x) { return (x.thread || []).length; }).length;
  var h = pgHead('help', 'Support', 'Answer within 24 hours. He gets your reply by email.', [[wait.length, 'waiting', wait.length ? '' : 'g']].concat(wait.length ? [[pgAgo(old), 'oldest', Date.now() - old >= 864e5 ? 'r' : '']] : []).concat([[done, 'answered', 'g']])) +
    '<div class="pg3"><div class="pglist"><label class="pgpick"><span class="vh">Show</span><select id="sufil">' + [['open', 'Open'], ['new', 'New'], ['replied', 'Replied'], ['closed', 'Closed'], ['all', 'All']].map(function (k) { return '<option value="' + k[0] + '"' + (k[0] === f ? ' selected' : '') + '>' + k[1] + ' (' + all.filter(function (x) { return is(x, k[0]); }).length + ')</option>'; }).join('') + '</select></label><nav aria-label="Questions">' +
    rows.map(function (x) { var late = x.status === 'new' && Date.now() - x.at >= 864e5; return pgRow({ on: x.id === SUPSEL, attr: 'data-st="' + x.id + '"', t: x.name, s: ppEsc(x.topic) + (x.claim ? '<br>' + ppEsc(x.claim) + ' has it' : ''), c: x.status === 'new' ? pgChip(pgAgo(x.at), late ? 'r' : 'gold') : pgChip(x.status === 'replied' ? 'Replied' : 'Closed', x.status === 'replied' ? 'g' : 'n') }); }).join('') + (rows.length ? '' : '<p class="pgempty">Nothing here right now.</p>') + '</nav></div><section class="pgcard pgmain" id="sud"></section><aside class="pgcard pgside" id="suside"></aside></div>';
  var y = scrollY; pgPage(h); scrollTo(0, y);
  document.getElementById('sufil').onchange = function () { SUPF = this.value; SUPSEL = null; suRender(); document.getElementById('sufil').focus(); };
  pgEach('[data-st]', function (b) { b.onclick = function () { SUPSEL = b.getAttribute('data-st'); suRender(); pgShow('sud'); }; });
  suDetail();
}
function suDetail() {
  var D = document.getElementById('sud'), S = document.getElementById('suside'), e = ppEsc, x = (SUP || []).filter(function (y) { return y.id === SUPSEL; })[0];
  if (!x) { D.innerHTML = '<h2>All caught up</h2><p style="margin:0">Every Get Help question and reopen request from the men lands here.</p>'; S.remove(); return; }
  var first = String(x.name).split(' ')[0];
  D.innerHTML = '<div class="pkh"><h2>' + e(x.topic) + '</h2>' + (x.kind === 'reopen' ? pgChip('Reopen request', 'y') : '') + '</div><div class="sumsg"><small>' + e(first) + ', ' + supAgo(x.at) + '</small>' + e(x.msg) + '</div>' +
    (x.thread || []).map(function (r) { return '<div class="sumsg me"><small>' + e(r.by) + ', ' + supAgo(r.at) + '</small>' + e(r.text) + '</div>'; }).join('') +
    (x.kind === 'reopen' ? '<div class="notice" style="font-size:15px;line-height:22px"><b>' + e(x.pieceName) + '</b><br>' + (x.reopened ? 'Reopened ' + supAgo(x.reopened) + '. He can edit it now.' : 'Status now: ' + e((PP_STATUS[x.pieceStatus] || [x.pieceStatus || 'unknown'])[0]) + '. Reopening sets it back to draft, keeps his work and emails him.<div class="pgacts" style="margin-top:10px">' + pgBtn('Reopen Piece', 'id="suRo"', 'gold') + '</div>') + '</div>' : '') +
    '<div id="susave" hidden></div><form id="suF"><label for="suT" class="pgl">Your reply</label><textarea id="suT" class="pgta" placeholder="Short and specific"></textarea><div class="pgacts" style="margin-top:14px"><button class="pgb gold" type="submit" id="suS">Send Reply</button><span id="suM" role="status"></span></div></form>';
  var ph = wDigits(x.phone);
  S.innerHTML = '<h2>Reach him</h2><p><b>' + e(x.name) + '</b></p><div class="pgacts">' + (ph ? '<a class="pgb" href="sms:' + e(ph) + '">Text</a><a class="pgb" href="tel:' + e(ph) + '">Call</a>' : '') + '<a class="pgb" href="mailto:' + e(x.email) + '">Email</a></div><p class="pgn">' + (ph ? '' : 'No phone number with this question. ') + 'Sent from ' + e(x.page || 'the hub') + '.</p>' +
    '<div class="pgsec"><h2>This question</h2><p>' + (x.claim ? e(x.claim) + ' has it.' : 'No one has claimed it.') + '</p><div class="pgacts">' + (!x.claim && x.status !== 'closed' ? pgBtn('Claim', 'id="suCm"') : '') + (x.status === 'closed' ? pgBtn('Open Again', 'id="suOp"') : pgBtn('Close', 'id="suCl"')) + '</div></div>';
  var M = document.getElementById('suM');
  var act = function (fn, args, busy, btn) {
    if (btn) btn.disabled = true; M.innerHTML = '<span class="spin"></span> ' + busy;
    ppCall(fn, [K].concat(args)).then(function (r) { SUP = r; if (TAB === 'su') suRender(); else railDraw(); }).catch(function (er) { if (btn) btn.disabled = false; M.innerHTML = '<span class="pgbad">' + e(er.message) + '</span>'; });
  };
  document.getElementById('suF').onsubmit = function (ev) { ev.preventDefault(); var T = document.getElementById('suT'); if (!T.value.trim()) { T.focus(); M.innerHTML = '<span class="pgbad">Write a reply first.</span>'; return; } act('hdAReply', [x.id, T.value], 'Sending...', document.getElementById('suS')); };
  var b;
  if ((b = document.getElementById('suCl'))) b.onclick = function () { act('hdAClose', [x.id], 'Closing...', this); };
  if ((b = document.getElementById('suOp'))) b.onclick = function () { act('hdAOpen', [x.id], 'Opening...', this); };
  if ((b = document.getElementById('suCm'))) b.onclick = function () { act('hdAClaim', [x.id], 'Claiming...', this); };
  if ((b = document.getElementById('suRo'))) b.onclick = function () { act('hdAReopen', [x.id], 'Reopening ' + x.pieceName + '...', this); };
  supSaved();
}
