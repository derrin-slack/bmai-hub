/* BMAI Hub: Roster > Upload Roster and Change Many (lead facilitator only).
   Uses globals from review.html: app, K, WHO, COS, PP_CO, coNow, rtabs, bindRtabs, rosterView, ppCall, ppEsc. */
var RSUB = 'all', UP = null, CM = null;
function roLead() { return WHO && WHO.role === 'lead' && WHO.personal; }
function roNav(on) {
  RSUB = on; if (!WHO) return '';
  return '<nav class="subnav" aria-label="More in Roster">' + (roLead() ? [['all', 'All Men'], ['ready', 'Ready for Day One'], ['pods', 'Pods'], ['boards', 'Build Boards'], ['up', 'Upload Roster'], ['many', 'Change Many'], ['tasks', 'Team Tasks']] : [['all', 'All Men'], ['ready', 'Ready for Day One'], ['pods', 'Pods'], ['boards', 'Build Boards']]).map(function (x) {
    return '<button type="button" data-rsub="' + x[0] + '"' + (x[0] === on ? ' class="on" aria-current="page"' : '') + '>' + x[1] + '</button>'; }).join('') + '</nav>';
}
function roGo(v) { if (v === 'up') upView(); else if (v === 'many') manyView(); else if (v === 'pods') pdView(); else if (v === 'tasks') tkView(); else if (v === 'ready') rdView(); else if (v === 'boards') bfView(); else rosterView(); }
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-rsub]'); if (b && !b.closest('.busy')) { UP = null; CM = null; roGo(b.getAttribute('data-rsub')); } });
window.addEventListener('beforeunload', function (e) { if (document.querySelector('.robusy')) { e.preventDefault(); e.returnValue = ''; } });
function roMen(n) { return n === 1 ? '1 man' : n + ' men'; }
function roPill(t, c) { var k = { g: ['#d8efe8', '#0b4f41'], y: ['#fff3cc', '#5c4300'], r: ['#f6dcdc', '#4a2023'], n: ['#eeeae3', '#45413c'] }[c]; return '<span class="ropill" style="background:' + k[0] + ';color:' + k[1] + '">' + ppEsc(t) + '</span>'; }

/* ---------- reading a file ---------- */
function roCsv(t) {
  t = String(t).replace(/^\uFEFF/, ''); var first = t.split(/\r?\n/)[0] || '', sep = first.indexOf('\t') >= 0 ? '\t' : first.split(';').length > first.split(',').length ? ';' : ',', rows = [], row = [], c = '', q = false;
  for (var i = 0; i < t.length; i++) { var ch = t[i];
    if (q) { if (ch === '"') { if (t[i + 1] === '"') { c += '"'; i++; } else q = false; } else c += ch; }
    else if (ch === '"' && !c) q = true; else if (ch === sep) { row.push(c); c = ''; } else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(c); rows.push(row); row = []; c = ''; } else c += ch; }
  row.push(c); rows.push(row); return rows;
}
function roUnzip(buf) {
  var v = new DataView(buf), u = new Uint8Array(buf), e = -1, dec = new TextDecoder();
  for (var i = u.length - 22; i >= 0 && i > u.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
  if (e < 0) throw new Error('That file did not open. Save it as .xlsx or .csv and try again.');
  var n = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true), map = {};
  for (var k = 0; k < n; k++) { var nl = v.getUint16(p + 28, true), name = dec.decode(u.subarray(p + 46, p + 46 + nl)); map[name] = { m: v.getUint16(p + 10, true), s: v.getUint32(p + 20, true), o: v.getUint32(p + 42, true) }; p += 46 + nl + v.getUint16(p + 30, true) + v.getUint16(p + 32, true); }
  return function (name) {
    var f = map[name]; if (!f) return Promise.resolve(''); var st = f.o + 30 + v.getUint16(f.o + 26, true) + v.getUint16(f.o + 28, true), raw = u.subarray(st, st + f.s);
    if (f.m === 0) return Promise.resolve(dec.decode(raw));
    if (typeof DecompressionStream === 'undefined') return Promise.reject(new Error('This browser can\u2019t open Excel files. Save it as .csv, or paste the rows below.'));
    return new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
  };
}
function roXlsx(buf) {
  var get = roUnzip(buf), X = function (t) { return new DOMParser().parseFromString(t || '<x/>', 'application/xml'); }, all = function (n, t) { return [].slice.call(n.getElementsByTagNameNS('*', t)); };
  return Promise.all([get('xl/workbook.xml'), get('xl/_rels/workbook.xml.rels'), get('xl/sharedStrings.xml')]).then(function (r) {
    var sh = all(X(r[0]), 'sheet').filter(function (s) { return !s.getAttribute('state') || s.getAttribute('state') === 'visible'; })[0]; if (!sh) throw new Error('No sheet was found in that file.');
    var rid = sh.getAttribute('r:id') || sh.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id'), rel = all(X(r[1]), 'Relationship').filter(function (x) { return x.getAttribute('Id') === rid; })[0];
    var tg = rel ? rel.getAttribute('Target') : 'worksheets/sheet1.xml', path = tg.charAt(0) === '/' ? tg.slice(1) : 'xl/' + tg;
    var txt = function (n) { return all(n, 't').filter(function (x) { return x.parentNode.localName !== 'rPh'; }).map(function (x) { return x.textContent; }).join(''); }, ss = all(X(r[2]), 'si').map(txt);
    return get(path).then(function (s) {
      return all(X(s), 'row').map(function (w) { var out = []; all(w, 'c').forEach(function (c, i) {
        var ref = (c.getAttribute('r') || '').replace(/\d/g, ''), at = ref ? ref.split('').reduce(function (a, l) { return a * 26 + l.charCodeAt(0) - 64; }, 0) - 1 : i, t = c.getAttribute('t'), v = all(c, 'v')[0], x = t === 'inlineStr' ? txt(c) : v ? v.textContent : '';
        if (t === 's') x = ss[+x] || ''; else if (!t && /e\+?\d+$/i.test(x)) x = String(Number(x)); out[at] = x; });
        for (var j = 0; j < out.length; j++) if (out[j] === undefined) out[j] = ''; return out; });
    });
  });
}
/* Finds the name, email and phone columns, with or without a header row. */
function roRows(raw) {
  var g = raw.map(function (r) { return r.map(function (c) { return String(c == null ? '' : c).trim(); }); }).filter(function (r) { return r.some(Boolean); }), M = { first: -1, last: -1, name: -1, email: -1, phone: -1 }, h = -1;
  for (var i = 0; i < Math.min(8, g.length) && h < 0; i++) if (!g[i].some(function (c) { return /@/.test(c); }) && g[i].some(function (c) { return /e-?mail/i.test(c); })) h = i;
  if (h >= 0) g[h].forEach(function (c, j) { var k = /e-?mail/i.test(c) ? 'email' : /phone|cell|mobile/i.test(c) ? 'phone' : /first|given/i.test(c) ? 'first' : /last|surname|family/i.test(c) ? 'last' : /name|participant/i.test(c) ? 'name' : ''; if (k && M[k] < 0) M[k] = j; });
  else {
    var W = Math.max.apply(null, g.map(function (r) { return r.length; }).concat(0)), score = function (j, re) { return g.filter(function (r) { return re.test(r[j] || ''); }).length; }, left = [];
    for (var j = 0; j < W; j++) { if (M.email < 0 && score(j, /@/) > 0) M.email = j; else if (M.phone < 0 && score(j, /^[\d\s().+-]{10,}$/) > g.length / 3) M.phone = j; else if (score(j, /[a-z]/i) > g.length / 2) left.push(j); }
    if (left.length > 1) { M.first = left[0]; M.last = left[1]; } else if (left.length) M.name = left[0];
  }
  if (M.first >= 0 && M.last < 0 && M.name < 0) { M.name = M.first; M.first = -1; }
  return g.slice(h + 1).map(function (r) {
    var c = function (k) { return M[k] >= 0 ? r[M[k]] || '' : ''; }, f = c('first'), l = c('last');
    if (!f && !l && c('name')) { var nm = c('name').replace(/\s+/g, ' '); if (nm.indexOf(',') > 0) { l = nm.split(',')[0].trim(); f = nm.split(',').slice(1).join(' ').trim(); } else { f = nm.split(' ')[0]; l = nm.split(' ').slice(1).join(' '); } }
    return { first: f, last: l, email: c('email').replace(/^mailto:/i, ''), phone: c('phone') };
  }).filter(function (x) { return x.first || x.last || x.email; });
}

/* ---------- Upload Roster ---------- */
function upShell(h) { app.innerHTML = rtabs() + roNav('up') + '<div class="row0">' + h + '</div>'; bindRtabs(); }
function upView(msg) {
  var c = coNow() || { name: 'this cohort' };
  upShell('<h1 class="roh">Upload the roster for ' + ppEsc(c.name).replace(' ', '&nbsp;') + '</h1><p class="rop">Use the spreadsheet you already have. It needs a name and an email for each man. Phone is optional. You check every row before anything is saved.</p>' + (msg ? '<div class="err" role="alert">' + ppEsc(msg) + '</div>' : '') +
    '<div class="rocols"><section class="rocard" id="drop" style="flex:1 1 380px"><h2>Choose a file</h2><p>Excel (.xlsx) or .csv. In Google Sheets, use File, then Download.</p><div class="robtns"><button class="btn gold" id="upb" type="button">Choose File</button><button class="btn line" id="upt" type="button">Get Template</button></div><input type="file" id="upf" accept=".xlsx,.csv,.tsv,.txt" aria-label="Roster file" hidden></section>' +
    '<section class="rocard" style="flex:1 1 380px"><h2><label for="upp" style="font:inherit;margin:0">Or paste the rows</label></h2><textarea id="upp" rows="6" placeholder="Marcus Reed, marcus@example.com, 317-555-0100" style="min-height:140px"></textarea><div class="robtns"><button class="btn gold" id="upgo" type="button">Check Rows</button></div></section></div>');
  var f = document.getElementById('upf'), d = document.getElementById('drop');
  document.getElementById('upb').onclick = function () { f.click(); };
  f.onchange = function () { if (f.files[0]) upRead(f.files[0]); };
  ['dragover', 'dragleave', 'drop'].forEach(function (n) { d.addEventListener(n, function (e) { e.preventDefault(); d.classList.toggle('over', n === 'dragover'); if (n === 'drop' && e.dataTransfer.files[0]) upRead(e.dataTransfer.files[0]); }); });
  document.getElementById('upgo').onclick = function () { var t = document.getElementById('upp').value; if (t.trim()) upStart(roCsv(t), 'the rows you pasted'); else document.getElementById('upp').focus(); };
  document.getElementById('upt').onclick = function () { ppDownload({ b64: btoa('First name,Last name,Email,Phone\r\n'), mime: 'text/csv', name: 'BMAI-Roster-Template.csv' }); };
}
function upRead(f) {
  if (f.size > 5e6) return upView('That file is too large. A roster should be under 5 MB.');
  if (/\.(xls|numbers|pdf|docx?)$/i.test(f.name)) return upView('That kind of file can\u2019t be read here. Save it as .xlsx or .csv and try again.');
  (/\.xlsx$/i.test(f.name) ? f.arrayBuffer().then(roXlsx) : f.text().then(roCsv)).then(function (r) { upStart(r, f.name); }).catch(function (e) { upView(e.message || 'That file did not open.'); });
}
function upStart(raw, from) {
  var rows = roRows(raw); if (!rows.length) return upView('No names were found. Check that the sheet has a name column and an email column.');
  UP = { from: from, rows: rows }; upCheck();
}
function upCheck() {
  upShell('<div class="rocard"><span class="spin"></span> Checking ' + UP.rows.length + (UP.rows.length === 1 ? ' row' : ' rows') + '...</div>');
  ppCall('aRosterMany', [K, UP.rows, true]).then(function (r) { UP.chk = r.rows; upShow(); }).catch(function (e) { upView(e.message); });
}
function upReady() { return UP.chk.filter(function (x, i) { return x.status === 'ready' || ((x.status === 'returning' || x.status === 'left') && UP.rows[i].back); }).length; }
function upShow(msg) {
  var L = { ready: ['Ready', 'g'], noemail: ['Needs an email', 'y'], bademail: ['Check the email', 'y'], noname: ['Needs a name', 'y'], twice: ['Listed twice', 'r'], here: ['Already on it', 'n'], facilitator: ['A facilitator', 'n'], left: ['Left before', 'y'] }, n = upReady(), c = coNow() || {}, open = c.status === 'open', fix = [];
  var body = UP.chk.map(function (x, i) {
    var nm = (x.first + ' ' + x.last).trim() || 'Row ' + (i + 1), on = UP.rows[i].back, p = x.status === 'returning' ? (on ? ['Returning', 'g'] : ['In ' + x.cohort, 'y']) : x.status === 'left' && on ? ['Coming back', 'g'] : L[x.status], line = '';
    if (x.status === 'noemail' || x.status === 'bademail') line = '<label for="fx' + i + '">' + ppEsc(nm) + '\u2019s email</label><input id="fx' + i + '" data-fx="email" data-i="' + i + '" type="email" autocomplete="off" value="' + ppEsc(x.email) + '" placeholder="Type it here">';
    else if (x.status === 'noname') line = '<label for="fx' + i + '">First name for ' + ppEsc(x.email || nm) + '</label><input id="fx' + i + '" data-fx="first" data-i="' + i + '" type="text" autocomplete="off">';
    else if (x.status === 'twice') line = '<b>' + ppEsc(nm) + ' is listed twice</b><br>This row is skipped.';
    else if (x.status === 'here') line = '<b>' + ppEsc(nm) + ' is already on this roster</b><br>This row is skipped.';
    else if (x.status === 'facilitator') line = '<b>' + ppEsc(nm) + ' is a facilitator</b><br>This row is skipped.';
    else if (x.status === 'returning') line = '<b>' + ppEsc(nm) + ' was in ' + ppEsc(x.cohort) + '</b><br>' + (on ? 'He will be added as a returning man.' : 'Add him as a returning man. His Proof Packet comes with him. Attendance, check-ins, labs and scorecards start fresh.');
    else if (x.status === 'left') line = '<b>' + ppEsc(nm) + ' left this cohort earlier</b><br>' + (on ? 'He will be back on the roster.' : 'You can bring him back with his work.');
    if (x.status === 'returning' || x.status === 'left') line += '<div style="margin-top:10px"><button type="button" class="btn line" data-back="' + i + '">' + (on ? 'Leave Out' : 'Add Him') + '</button></div>';
    if (x.badPhone && x.status !== 'twice') line += (line ? '<br>' : '<b>' + ppEsc(nm) + '</b><br>') + 'His phone number is too short, so it is left blank.';
    if (line) fix.push('<div class="rofix">' + line + '</div>');
    return '<tr><td><b>' + ppEsc(nm) + '</b></td><td>' + (x.email ? ppEsc(x.email) : '<b>Missing</b>') + '</td><td>' + (x.phone || '<span class="muted">None</span>') + '</td><td>' + roPill(p[0], p[1]) + '</td></tr>'; }).join('');
  var need = UP.chk.some(function (x) { return ['noemail', 'bademail', 'noname'].indexOf(x.status) >= 0; });
  upShell('<h1 class="roh">' + n + ' of ' + UP.chk.length + (UP.chk.length === 1 ? ' row is' : ' rows are') + ' ready to add</h1><p class="rop">From ' + ppEsc(UP.from) + ', for ' + ppEsc(c.name || 'this cohort') + '. Nothing is saved yet.</p>' + (msg || '') +
    '<div class="rocols"><div class="rotbl" style="flex:999 1 620px"><table class="sct" style="width:100%;border-collapse:collapse"><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Check</th></tr></thead><tbody>' + body + '</tbody></table></div>' +
    '<section class="rocard" style="flex:1 1 320px"><h2>' + (fix.length ? fix.length + (fix.length === 1 ? ' row needs a look' : ' rows need a look') : 'Every row looks good') + '</h2>' + fix.join('') + (need ? '<button class="btn line" type="button" id="upre">Check Again</button>' : '') +
    (open ? '<label class="rochk"><input type="checkbox" id="upm"> Email each man his hub link now</label>' : '<p class="rofix">No email goes out. ' + ppEsc(c.name || 'This cohort') + ' isn\u2019t open yet. After it opens, send their links from Change Many.</p>') +
    '<div class="robtns"><button class="btn gold" type="button" id="upadd"' + (n ? '' : ' disabled') + '>Add ' + (n === 1 ? '1 Man' : n + ' Men') + '</button><button class="btn line" type="button" id="upno">Start Over</button></div></section></div>');
  var keep = function () { [].forEach.call(document.querySelectorAll('[data-fx]'), function (b) { if (b.value.trim()) UP.rows[+b.getAttribute('data-i')][b.getAttribute('data-fx')] = b.value.trim(); }); };
  [].forEach.call(document.querySelectorAll('[data-back]'), function (b) { b.onclick = function () { var i = +b.getAttribute('data-back'); UP.rows[i].back = !UP.rows[i].back; keep(); upShow(); }; });
  if (need) document.getElementById('upre').onclick = function () { keep(); upCheck(); };
  document.getElementById('upno').onclick = function () { UP = null; upView(); };
  document.getElementById('upadd').onclick = function () {
    var b = this, mail = open && document.getElementById('upm').checked; b.disabled = true; b.textContent = 'Adding...';
    ppCall('aRosterMany', [K, UP.rows, false]).then(function (r) {
      var done = '<div class="ok" role="status">Added ' + roMen(r.added) + ' to ' + ppEsc(c.name) + '.' + (mail ? '' : ' No email was sent.') + '</div>'; ppCall('aList', [K]).then(function (l) { LIST = l; }).catch(function () {}); UP = null;
      if (!mail) return rosterView(done); roRun('Emailing hub links', r.men, function (m) { return ppCall('sendLink', [m.email]).then(function () { return 'Sent'; }); }, function (ok, bad) { rosterView('<div class="ok" role="status">Added ' + roMen(r.added) + ' and emailed ' + roMen(ok.length) + '.</div>' + (bad.length ? '<div class="err">Not emailed: ' + bad.map(function (x) { return ppEsc(x.name); }).join(', ') + '. Try Email Link on his row.</div>' : '')); });
    }).catch(function (e) { upShow('<div class="err" role="alert">' + ppEsc(e.message) + '</div>'); });
  };
}

/* Runs one step per man, in order, and shows how far along it is. */
function roRun(title, men, step, then) {
  app.innerHTML = rtabs() + roNav(RSUB) + '<div class="row0 robusy"><section class="rocard"><h2 id="rrt" role="status">' + ppEsc(title) + ': 0 of ' + men.length + '</h2><p>Keep this page open until it finishes.</p><ul class="rolist">' + men.map(function (m, i) { return '<li><b>' + ppEsc(m.name) + '</b><span id="rr' + i + '">Waiting</span></li>'; }).join('') + '</ul></section></div>'; bindRtabs();
  [].forEach.call(document.querySelectorAll('.tabwrap button,.subnav button'), function (b) { b.disabled = true; }); var cs = document.getElementById('cosel'); if (cs) cs.disabled = true;
  var ok = [], bad = [], i = 0;
  (function next() {
    if (i >= men.length) { if (cs) cs.disabled = false; document.querySelector('.robusy').classList.remove('robusy'); return then(ok, bad); }
    var m = men[i], s = document.getElementById('rr' + i); s.innerHTML = '<span class="spin"></span>';
    step(m).then(function (t) { ok.push(m); s.innerHTML = roPill(t || 'Done', 'g'); }, function (e) { m.err = e.message; bad.push(m); s.innerHTML = roPill('Not done', 'r') + '<small>' + ppEsc(e.message) + '</small>'; }).then(function () { i++; document.getElementById('rrt').textContent = title + ': ' + i + ' of ' + men.length; next(); });
  })();
}

/* ---------- Change Many ---------- */
var CMA = [['move', 'Move Cohort'], ['status', 'Set Status'], ['keys', 'Resend Keys'], ['cred', 'Issue Credentials']];
function manyView(msg) {
  app.innerHTML = rtabs() + roNav('many') + '<div class="row0"><div class="rocard"><span class="spin"></span> Loading the roster...</div></div>'; bindRtabs();
  Promise.all([ppCall('aRoster', [K]), ppCall('aDash', [K])]).then(function (r) {
    var by = {}; r[1].rows.forEach(function (x) { by[x.full.toLowerCase()] = by[x.full.toLowerCase()] ? 'dup' : x; });
    var men = r[0].rows.filter(function (x) { return !x.test && !x.mistake && !x.toCo; }).map(function (x) { var nm = (x.first + ' ' + x.last).trim(), d = x.active ? by[nm.toLowerCase()] : null; return { name: nm, first: x.first, last: x.last, email: x.email, active: x.active, started: x.started, days: x.days || 0, pcs: x.approved || 0, dash: d && d !== 'dup' ? d : null }; }).sort(function (a, b) { return (b.active - a.active) || a.name.localeCompare(b.name); });
    CM = { men: men, sel: {}, act: 'keys', cert: !!(r[1].me && r[1].me.certifier), st: 'remove', to: '' }; manyShow(msg);
  }).catch(function (e) { app.querySelector('.row0').innerHTML = '<div class="err" role="alert">' + ppEsc(e.message) + '</div>'; });
}
/* What will happen to one picked man: [can it run, note]. */
function manyPlan(m) {
  if (CM.act === 'keys') return m.active ? [true, m.started ? 'Signed in before' : 'Never signed in'] : [false, 'Skipped: not active'];
  if (CM.act === 'move') return m.active ? (m.dash && m.dash.issued ? [false, 'Skipped: has his credential'] : [true, m.days ? 'Stays counted here' : 'Leaves this count']) : [false, 'Skipped: not active'];
  if (CM.act === 'status') return CM.st === 'remove' ? (m.active ? [true, 'Will be Did not finish'] : [false, 'Already set']) : (m.active ? [false, 'Already active'] : [true, 'Will be active']);
  if (!m.dash) return [false, 'Skipped: not active']; if (m.dash.issued) return [false, 'Has it already']; return m.dash.status === 'ready' ? [true, 'Qualifies'] : [false, 'Skipped: not ready'];
}
function manyShow(msg) {
  var c = coNow() || {}, open = c.status === 'open', others = COS.filter(function (x) { return x.id !== PP_CO && x.status !== 'closed'; }), pick = CM.men.filter(function (m) { return CM.sel[m.email]; }), run = pick.filter(function (m) { return manyPlan(m)[0]; }), stop = '';
  if (!CM.to && others.length) CM.to = others[0].id;
  if (CM.act === 'keys' && !open) stop = c.name + ' isn\u2019t open yet, so no email can go to these men.';
  if (CM.act === 'move' && !others.length) stop = 'There is no other cohort to move them to yet.';
  if (CM.act === 'cred' && PP_CO !== 'c1' && !c.cf) stop = c.name + '\u2019s credential isn\u2019t set up in Certifier yet.'; else if (CM.act === 'cred' && !CM.cert) stop = 'Connect Certifier first.';
  var note = { keys: 'Each man gets one email with his link and sign-in code.', move: 'His Proof Packet, labs and self-check go with him. If he attended a day here, he still counts here.', status: 'Did not finish: he stops getting emails and can\u2019t sign in, but he still counts as enrolled. Active brings him back.', cred: 'Only men who qualify get one: 3 of 4 days, all 8 pieces and a released scorecard. Certifier emails each man.' }[CM.act];
  var verb = { keys: 'Email ', move: 'Move ', status: 'Update ', cred: 'Issue to ' }[CM.act];
  app.innerHTML = rtabs() + roNav('many') + '<div class="row0"><h1 class="roh">Change many at once</h1><p class="rop">Check the men you want, then choose one action.</p>' + (msg || '') +
    '<div class="robar"><b role="status">' + pick.length + ' selected</b><div role="group" aria-label="Action">' + CMA.map(function (a) { return '<button type="button" data-act="' + a[0] + '" aria-pressed="' + (CM.act === a[0]) + '">' + a[1] + '</button>'; }).join('') + '</div></div>' +
    '<div class="rocols"><div class="rotbl" style="flex:999 1 600px"><div class="roq"><button type="button" data-q="all">' + (pick.length === CM.men.length && pick.length ? 'Clear All' : 'Select All') + '</button><button type="button" data-q="never">Never Signed In</button></div>' + (CM.men.length ? '<ul class="romen">' + CM.men.map(function (m, i) {
      return '<li><label><input type="checkbox" data-m="' + i + '"' + (CM.sel[m.email] ? ' checked' : '') + '><b>' + ppEsc(m.name) + '</b><span>' + m.days + ' of 4 days</span><span>' + m.pcs + ' of 8 pieces</span>' + (m.dash && m.dash.issued ? roPill('Credentialed', 'g') : m.active ? roPill(m.started ? 'Active' : 'Never signed in', m.started ? 'g' : 'y') : roPill('Did not finish', 'n')) + '</label></li>'; }).join('') + '</ul>' : '<p style="padding:18px">No one is on this roster yet.</p>') + '</div>' +
    '<section class="rocard" style="flex:1 1 320px"><h2>' + CMA.filter(function (a) { return a[0] === CM.act; })[0][1] + '</h2><p>' + note + '</p>' +
    (CM.act === 'move' && others.length ? '<label for="cmto">Move to</label><select id="cmto">' + others.map(function (x) { return '<option value="' + x.id + '"' + (x.id === CM.to ? ' selected' : '') + '>' + ppEsc(x.name) + (x.status === 'draft' ? ' (draft)' : '') + '</option>'; }).join('') + '</select>' : '') +
    (CM.act === 'status' ? '<label for="cmst">New status</label><select id="cmst"><option value="remove"' + (CM.st === 'remove' ? ' selected' : '') + '>Did not finish</option><option value="restore"' + (CM.st === 'restore' ? ' selected' : '') + '>Active</option></select>' : '') +
    (stop ? '<div class="err" style="margin:0">' + ppEsc(stop) + '</div>' : !pick.length ? '<p class="rofix">Check at least one man.</p>' : '<ul class="rolist">' + pick.map(function (m) { var p = manyPlan(m); return '<li><b>' + ppEsc(m.name) + '</b><span style="color:' + (p[0] ? '#0b4f41' : '#6b655d') + '">' + p[1] + '</span></li>'; }).join('') + '</ul>') +
    '<div class="robtns"><button type="button" class="btn gold" id="cmgo"' + (stop || !run.length ? ' disabled' : '') + '>' + verb + roMen(run.length).replace('m', 'M') + '</button></div><p class="muted" style="margin:0">' + (CM.act === 'keys' || CM.act === 'cred' ? 'Emails and credentials can\u2019t be undone once sent.' : 'You can undo this right after.') + '</p></section></div></div>'; bindRtabs();
  var y = function (f) { return function () { f.call(this); var s = window.scrollY, id = this.getAttribute && (this.getAttribute('data-m') !== null ? '[data-m="' + this.getAttribute('data-m') + '"]' : this.getAttribute('data-act') ? '[data-act="' + this.getAttribute('data-act') + '"]' : ''); manyShow(); window.scrollTo(0, s); if (id) { var e = document.querySelector(id); if (e) e.focus({ preventScroll: true }); } }; };
  [].forEach.call(app.querySelectorAll('[data-m]'), function (b) { b.onchange = y(function () { var m = CM.men[+this.getAttribute('data-m')]; if (this.checked) CM.sel[m.email] = 1; else delete CM.sel[m.email]; }); });
  [].forEach.call(app.querySelectorAll('[data-act]'), function (b) { b.onclick = y(function () { CM.act = this.getAttribute('data-act'); }); });
  [].forEach.call(app.querySelectorAll('[data-q]'), function (b) { b.onclick = y(function () { var q = this.getAttribute('data-q'), all = pick.length === CM.men.length; CM.sel = {}; if (q === 'never' || !all) CM.men.forEach(function (m) { if (q === 'all' || (m.active && !m.started)) CM.sel[m.email] = 1; }); }); });
  var t = document.getElementById('cmto'), s = document.getElementById('cmst'); if (t) t.onchange = function () { CM.to = t.value; }; if (s) s.onchange = function () { CM.st = s.value; manyShow(); };
  var go = document.getElementById('cmgo'), on = false, label = go.textContent;
  go.onclick = function () { if (!on) { on = true; go.textContent = 'Tap to confirm'; setTimeout(function () { on = false; go.textContent = label; }, 4000); return; } go.disabled = true; manyRun(run, others); };
}
function manyRun(run, others) {
  var act = CM.act, st = CM.st, fin = function (ok, bad, text, undo) {
    manyView((ok.length ? '<div class="ok" role="status">' + text + (undo ? ' <button type="button" class="btn line" id="cmun" style="height:38px;margin-left:8px">Undo</button>' : '') + '</div>' : '') + (bad.length ? '<div class="err" role="alert">Not done: ' + bad.map(function (x) { return '<b>' + ppEsc(x.name) + '</b> (' + ppEsc(x.err || x.why) + ')'; }).join(', ') + '</div>' : ''));
    if (undo) { var w = setInterval(function () { var b = document.getElementById('cmun'); if (b) { clearInterval(w); b.onclick = undo; } }, 150); setTimeout(function () { clearInterval(w); }, 30000); }
  };
  if (act === 'keys') return roRun('Emailing hub links', run, function (m) { return ppCall('sendLink', [m.email]).then(function () { return 'Sent'; }); }, function (ok, bad) { fin(ok, bad, 'Emailed ' + roMen(ok.length) + '.'); });
  if (act === 'cred') return roRun('Issuing credentials', run, function (m) { return ppCall('aIssue', [K, m.dash.id]).then(function () { return 'Issued'; }); }, function (ok, bad) { fin(ok, bad, 'Issued ' + ok.length + (ok.length === 1 ? ' credential.' : ' credentials.')); });
  var set = function (op, men, text, undo) { roRun('Updating status', men, function (m) { return ppCall('aRosterSave', [K, op, m.first, m.last, m.email]).then(function () { return 'Updated'; }); }, function (ok, bad) { fin(ok, bad, text(ok.length), undo && ok.length ? function () { undo(ok); } : null); }); };
  if (act === 'status') { var back = st === 'remove' ? 'restore' : 'remove', say = function (o) { return function (n) { return o === 'remove' ? roMen(n) + ' marked as Did not finish.' : roMen(n) + ' active again.'; }; }; return set(st, run, say(st), function (ok) { set(back, ok, say(back)); }); }
  var to = others.filter(function (x) { return x.id === CM.to; })[0], from = PP_CO, em = run.map(function (m) { return m.email; });
  app.querySelector('.row0').innerHTML = '<div class="rocard"><span class="spin"></span> Moving ' + roMen(run.length) + ' to ' + ppEsc(to.name) + '...</div>';
  ppCall('aRosterMove', [K, em, to.id]).then(function (r) { fin(r.moved, r.skipped.map(function (x) { return { name: x.name || x.email, why: x.why }; }), 'Moved ' + roMen(r.moved.length) + ' to ' + ppEsc(r.to) + '.', r.moved.length ? function () {
    this.disabled = true; var here = PP_CO; PP_CO = to.id; var p = ppCall('aRosterMove', [K, r.moved.map(function (x) { return x.email; }), from]); PP_CO = here;
    p.then(function (u) { manyView('<div class="ok" role="status">Moved ' + roMen(u.moved.length) + ' back.</div>'); }).catch(function (e) { manyView('<div class="err" role="alert">' + ppEsc(e.message) + '</div>'); }); } : null); }).catch(function (e) { manyView('<div class="err" role="alert">' + ppEsc(e.message) + '</div>'); });
}
