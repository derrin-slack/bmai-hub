/* BMAI Hub, facilitator side: Roster (men and facilitators) in the side-menu layout. Dec 30, 2026.
   Uses globals from review.html, pages.js and roster.js: app, K, TAB, RSUB, roNav, pgHead, pgBtn, pgChip, pgPage, pgLoad, pgFail, pgSure, pgEach, navGo, ppCall, ppEsc. */
var FMSG = '', FJUMP = false, ROQ = '', ROADD = false, ROFAC = false, ROMORE = '';
function rosterView(msg) {
  roNav('all'); if (location.hash === '#facs') { ROFAC = true; FJUMP = true; }
  pgLoad('men', 'Roster', 'Men who have not signed in are listed first.');
  ppCall('aRoster', [K]).then(function (r) { if (TAB === 'rs' && RSUB === 'all') rosterDraw(r, msg); }).catch(pgFail);
}
function rosterDraw(r, msg) {
  var men = r.rows.filter(function (x) { return x.active && !x.test; }), live = men.length, ed = r.canEdit, now = Date.now(), DAY = 864e5, e = ppEsc, $ = function (i) { return document.getElementById(i); };
  var ago = function (t) { return t ? pgAgo(t) + ' ago' : 'Never'; }, state = function (x) { return !x.active ? 3 : x.test ? 4 : !x.started ? 0 : now - x.lastSeen > 2 * DAY ? 1 : 2; };
  var never = men.filter(function (x) { return !x.started; }).length, quiet = men.filter(function (x) { return x.started && now - x.lastSeen > 2 * DAY; }).length;
  r.rows.sort(function (a, b) { return state(a) - state(b) || (a.first + a.last).localeCompare(b.first + b.last); });
  var h = pgHead('men', 'Roster', 'Men who have not signed in are listed first.', [[live - never + ' of ' + live, 'signed in', 'g'], [never, 'never signed in', never ? 'r' : ''], [quiet, 'quiet 2+ days', '']], ed && never ? pgBtn('Email Links', 'id="poke"', 'gold') : '') + '<div id="romsg" role="status">' + (msg || '') + '</div>';
  h += '<section class="pgcard"><div class="rotop"><label><span class="vh">Find a man</span><input id="roq" type="search" placeholder="Find a man" autocomplete="off" value="' + e(ROQ) + '"></label>' + (ed ? '<div class="pgacts">' + pgBtn('Add a Man', 'id="roadd" aria-expanded="' + ROADD + '"') + pgBtn('Upload Roster', 'data-nav="rs:up"') + '</div>' : '') + '</div>' +
    (ed ? '<form id="raf" class="roform"' + (ROADD ? '' : ' hidden') + '><div><label for="rf">First name</label><input id="rf" type="text" required></div><div><label for="rl">Last name</label><input id="rl" type="text"></div><div><label for="re">Email</label><input id="re" type="email" required></div><button class="pgb gold" type="submit">Add and Email</button><p class="pgn">He gets his personal link by email right away.</p></form>' : '') + '<div id="rohost"></div>' +
    '<div class="pgscroll"><table class="rot"><thead><tr><th scope="col">Name</th><th scope="col">Contact</th><th scope="col">Status</th><th scope="col">Last active</th><th scope="col">Progress</th>' + (ed || r.canMan ? '<th scope="col">Actions</th>' : '') + '</tr></thead><tbody>' +
    r.rows.map(function (x, i) {
      var k = state(x), nm = e((x.first + ' ' + x.last).trim()), st = [pgChip('Never signed in', 'r'), pgChip('Quiet 2+ days', 'y'), pgChip('Active', 'g'), pgChip(x.toCo ? 'Moved to ' + e(x.toCo) : x.mistake ? 'Added by mistake' : x.days ? 'Did not finish' : 'Never started', 'n') + (x.mistake ? '' : '<small>Still counted' + (x.days ? ', came ' + x.days + (x.days === 1 ? ' day' : ' days') : '') + '</small>'), pgChip('Test account', 'n')][k];
      var more = !ed || !x.active ? '' : ROMORE === x.email ? '<div class="romore">' + pgBtn('Left Program', 'data-rm="' + i + '"', 'ox sm') + (x.days || x.started ? '' : pgBtn('Mistake', 'data-rx="' + i + '"', 'sm')) + '</div>' : '';
      return '<tr class="' + (x.active ? '' : 'off') + '" data-find="' + (nm + ' ' + e(x.email)).toLowerCase() + '"><th scope="row">' + nm + '</th><td>' + e(x.email) + '<small>' + (x.phone ? e(x.phone) : 'No phone') + '</small></td><td>' + st + '</td><td data-l="Last active">' + (x.started ? ago(x.lastSeen) : x.poked ? 'Link sent ' + ago(x.poked) : 'Never') + '</td><td>' + (x.started ? x.approved + ' of 8 approved<small>' + x.checkins + (x.checkins === 1 ? ' check-in' : ' check-ins') + '</small>' : 'Not started') + '</td>' +
        (ed || r.canMan ? '<td><div class="roacts">' + (r.canMan && x.active ? pgBtn('Edit', 'data-re="' + i + '" aria-label="Edit ' + nm + '"', 'sm') : '') + (!ed ? '' : x.active ? pgBtn('Email Link', 'data-rl="' + i + '" aria-label="Email ' + nm + ' his link"', 'sm') + pgBtn(more ? 'Less' : 'More', 'data-ro="' + e(x.email) + '" aria-expanded="' + !!more + '" aria-label="' + (more ? 'Fewer' : 'More') + ' choices for ' + nm + '"', 'sm quiet') : x.toCo ? '' : pgBtn('Restore', 'data-rr="' + i + '"', 'sm')) + '</div>' + more + '</td>' : '') + '</tr>';
    }).join('') + '</tbody></table></div><p class="pgn" id="ronone" hidden>No one matches that.</p><p class="pgn">' + (ed ? 'If a man leaves, tap More, then Left Program. His emails stop and he can\u2019t sign in, but he still counts as enrolled in every report. Restore brings him back.' : 'Only the lead facilitator can add or remove men.') + (r.canMan && !ed ? ' You can fix a name, email or phone with Edit.' : '') + '</p>' +
    (r.rlog && r.rlog.length ? '<details><summary>Recent roster changes</summary><ul class="rolog">' + r.rlog.map(function (c) { return '<li><b>' + e(c.by) + '</b>, ' + e(new Date(c.at).toLocaleString([], { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' })) + ': ' + e(c.what) + '</li>'; }).join('') + '</ul></details>' : '') + '</section>';
  var FROLE = { lead: 'Lead facilitator', director: 'Program director', pitch: 'Program lead', '': 'Facilitator' };
  h += '<section class="pgcard" id="facs"><div class="rotop"><h2>Facilitators</h2><p>' + (r.facs.length === 1 ? 'One person' : r.facs.length + ' people') + ' can sign in to this side.</p>' + pgBtn(ROFAC ? 'Close' : ed ? 'Manage' : 'See All', 'id="rofac" aria-expanded="' + ROFAC + '" aria-controls="facbox"') + '</div>' + FMSG + '<div id="facbox"' + (ROFAC ? '' : ' hidden') + '>' +
    '<p class="pgn">' + (ed ? 'A new facilitator gets a personal key by email right away. Program leads also score the AI elevator pitch. Know More Academy access is set up separately.' : 'Only the lead facilitator can add or remove facilitators.') + '</p>' +
    (ed ? '<form id="faf" class="roform"><div><label for="ff">First name</label><input id="ff" type="text" required></div><div><label for="fl">Last name</label><input id="fl" type="text"></div><div><label for="fe">Email</label><input id="fe" type="email" required></div><div><label for="fr">Role</label><select id="fr"><option value="">Facilitator</option><option value="pitch">Program lead</option><option value="director">Program director</option></select></div><button class="pgb gold" type="submit">Add and Email</button></form>' : '') +
    '<div class="pgscroll"><table class="rot fac"><thead><tr><th scope="col">Name</th><th scope="col">Email</th><th scope="col">Role</th><th scope="col">Last signed in</th>' + (ed ? '<th scope="col">Actions</th>' : '') + '</tr></thead><tbody>' + r.facs.map(function (x, i) {
      var lock = x.role === 'lead' || x.me;
      return '<tr><th scope="row">' + e(x.name) + '</th><td>' + e(x.email || '') + '</td><td>' + pgChip(FROLE[x.role || ''], x.role === 'lead' ? 'dark' : x.role === 'pitch' ? 'g' : 'n') + '</td><td data-l="Last active">' + (x.lastSeen ? ago(x.lastSeen) : 'Not yet') + '</td>' + (ed ? '<td><div class="roacts">' + (lock ? (x.me ? pgBtn('Email My Key', 'data-fk="' + i + '"', 'sm') : '') : pgBtn('Email Key', 'data-fk="' + i + '"', 'sm') + pgBtn('Remove', 'data-fm="' + i + '"', 'ox sm')) + '</div></td>' : '') + '</tr>';
    }).join('') + '</tbody></table></div></div></section>';
  FMSG = ''; pgPage(h);
  /* find */
  var find = function () { var q = ROQ.trim().toLowerCase(), n = 0; pgEach('[data-find]', function (t) { var on = !q || t.getAttribute('data-find').indexOf(q) >= 0; t.hidden = !on; if (on) n++; }); $('ronone').hidden = !!n; };
  $('roq').oninput = function () { ROQ = this.value; find(); }; find();
  var again = function (sel) { var y = scrollY; rosterDraw(r); scrollTo(0, y); var f = app.querySelector(sel); if (f) f.focus({ preventScroll: true }); };
  var ok = function (t) { return '<div class="ok" style="margin:0">' + t + '</div>'; }, no = function (x) { return '<div class="err" role="alert" style="margin:0">' + e(x.message) + '</div>'; };
  if (ed) { $('roadd').onclick = function () { ROADD = !ROADD; $('raf').hidden = !ROADD; this.setAttribute('aria-expanded', ROADD); if (ROADD) $('rf').focus(); }; }
  $('rofac').onclick = function () { ROFAC = !ROFAC; again('#rofac'); };
  pgEach('[data-ro]', function (b) { b.onclick = function () { var m = b.getAttribute('data-ro'); ROMORE = ROMORE === m ? '' : m; again('[data-ro="' + m + '"]'); }; });
  /* facilitators */
  var frun = function (op, x, done) { FJUMP = true; ppCall('aFacSave', [K, op, x.first || '', x.last || '', x.email, x.role || '']).then(function () { FMSG = ok(done); rosterView(); }).catch(function (x) { FMSG = no(x); rosterView(); }); };
  var ff = $('faf'); if (ff) ff.onsubmit = function (ev) { ev.preventDefault(); var bt = ff.querySelector('button'); bt.disabled = true; bt.textContent = 'Adding...'; var x = { first: $('ff').value.trim(), last: $('fl').value.trim(), email: $('fe').value.trim(), role: $('fr').value }; frun('add', x, e(x.first) + ' is now a facilitator. The personal key is on its way to ' + e(x.email) + '.'); };
  pgEach('[data-fk]', function (b) { b.onclick = function () { var x = r.facs[+b.getAttribute('data-fk')]; b.disabled = true; ppCall('aFacSave', [K, 'key', x.first, x.last, x.email, x.role]).then(function () { b.textContent = 'Sent'; }).catch(function () { b.textContent = 'Try Again'; b.disabled = false; }); }; });
  pgEach('[data-fm]', function (b) { pgSure(b, 'Tap to confirm', function () { var x = r.facs[+b.getAttribute('data-fm')]; frun('remove', x, e(x.first) + ' is no longer a facilitator, and the key stops working. Add them again anytime.'); }); });
  if (FJUMP) { FJUMP = false; if (!ROFAC) { ROFAC = true; return rosterDraw(r, msg); } $('facs').scrollIntoView(); }
  /* the men */
  var run = function (op, x, first, last, done) { ppCall('aRosterSave', [K, op, first, last, x.email]).then(function () { ROMORE = ''; rosterView(ok(done)); }).catch(function (x) { rosterView(no(x)); }); };
  var pk = $('poke'); if (pk) pgSure(pk, 'Email ' + never + ' now?', function () { pk.disabled = true; pk.textContent = 'Sending...'; ppCall('aPokeUnseen', [K]).then(function (l) { rosterView(ok(l.length ? 'Sent a sign-in reminder to ' + l.map(e).join(', ') + '.' : 'No one to send to right now. Each man gets at most one reminder every 12 hours.')); }).catch(function (x) { rosterView(no(x)); }); });
  var f = $('raf'); if (f) f.onsubmit = function (ev) { ev.preventDefault(); var em = $('re').value.trim(), bt = f.querySelector('button'); bt.disabled = true; bt.textContent = 'Adding...'; ROADD = false; run('add', { email: em }, $('rf').value, $('rl').value, 'Added. His personal link is on its way to ' + e(em) + '.'); };
  pgEach('[data-re]', function (b) { b.onclick = function () { rmEdit(r.rows[+b.getAttribute('data-re')]); }; });
  pgEach('[data-rl]', function (b) { b.onclick = function () { var x = r.rows[+b.getAttribute('data-rl')]; b.disabled = true; ppCall('sendLink', [x.email]).then(function () { b.textContent = 'Sent'; }).catch(function () { b.textContent = 'Try Again'; b.disabled = false; }); }; });
  var sure = function (attr, go) { pgEach('[' + attr + ']', function (b) { pgSure(b, 'Tap to confirm', function () { go(r.rows[+b.getAttribute(attr)]); }); }); };
  sure('data-rm', function (x) { run('remove', x, x.first, x.last, e(x.first) + ' is marked as left. He still counts as enrolled. Restore brings him back.'); });
  sure('data-rx', function (x) { run('mistake', x, x.first, x.last, e(x.first) + ' was added by mistake and is out of the count.'); });
  pgEach('[data-rr]', function (b) { b.onclick = function () { var x = r.rows[+b.getAttribute('data-rr')]; b.disabled = true; run('restore', x, x.first, x.last, e(x.first) + ' is back on the roster.'); }; });
}
/* edit a man's name, email or phone (any facilitator with a personal key) */
function rmEdit(x) {
  var host = document.getElementById('rohost'), $ = function (i) { return document.getElementById(i); }, e = ppEsc;
  host.innerHTML = '<section id="medit" class="roedit"><h2>Edit ' + e((x.first + ' ' + x.last).trim()) + '</h2><form id="mef" class="roform"><div><label for="mf">First name</label><input id="mf" type="text" required value="' + e(x.first) + '"></div><div><label for="ml">Last name</label><input id="ml" type="text" value="' + e(x.last) + '"></div><div><label for="me">Email</label><input id="me" type="email" required value="' + e(x.email) + '"></div><div><label for="mp">Phone</label><input id="mp" type="text" inputmode="tel" autocomplete="off" placeholder="317.555.0123" value="' + e(x.fphone || x.phone || '') + '"></div></form>' +
    '<p class="pgn">Phone is for facilitators only (Watch List and roster). It does not change his Cohort Directory listing.</p><div id="mwarn" class="err" style="display:none;margin:0">Changing his email moves all of his work, points and attendance to the new address and emails him a new personal link. His old link stops working.</div><div id="mmsg"></div><div class="pgacts">' + pgBtn('Save', 'id="msave"', 'gold') + pgBtn('Cancel', 'id="mcan"') + '</div></section>';
  $('medit').scrollIntoView({ block: 'center' }); $('mf').focus({ preventScroll: true });
  var em = $('me'), sv = $('msave'), chk = function () { var mv = em.value.trim().toLowerCase() !== x.email; $('mwarn').style.display = mv ? 'block' : 'none'; sv.textContent = mv ? 'Save and Send' : 'Save'; };
  em.oninput = chk; $('mcan').onclick = function () { host.innerHTML = ''; };
  var save = function () {
    var f = $('mf').value.trim(); if (!f) { $('mmsg').innerHTML = '<div class="err" style="margin:0">Add his first name.</div>'; return; }
    sv.disabled = true; sv.textContent = 'Saving...';
    ppCall('aManSave', [K, x.email, f, $('ml').value.trim(), $('mp').value.trim(), em.value.trim()]).then(function (res) { rosterView('<div class="ok" style="margin:0">' + (res.changed.length ? 'Saved: ' + e(res.changed.join('; ')) + '.' + (res.moved ? ' His new personal link is on its way.' : '') : 'No changes to save.') + '</div>'); })
      .catch(function (er) { sv.disabled = false; chk(); $('mmsg').innerHTML = '<div class="err" style="margin:0">' + e(er.message) + '</div>'; });
  };
  sv.onclick = save; $('mef').onsubmit = function (ev) { ev.preventDefault(); save(); };
}
