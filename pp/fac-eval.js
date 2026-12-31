/* Facilitator Hub: User Reviews QR codes, Release Notes, Insights and credential issuing.
   Loaded by review.html after its own script; uses its globals (app, K, WHO, DB, TAB, rtabs, bindRtabs). */
function evErr(e) { return /unknown/i.test(e.message) ? '<div class="dbcard"><h2 class="dbh2">Almost ready</h2><p style="margin:0">This page switches on as soon as the one-time Google permission for the hub is finished. Everything else in the hub works as usual.</p></div>' : '<div class="err">' + ppEsc(e.message) + '</div>'; }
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
function evQrBind(ev) {
  [].forEach.call(app.querySelectorAll('[data-qrshow]'), function (b) {
    b.onclick = function () {
      var q = ev.qr[+b.getAttribute('data-qrshow')], px = Math.min(520, Math.floor(Math.min(innerWidth, innerHeight) * 0.68));
      evModal('<div style="padding:26px;text-align:center;display:flex;flex-direction:column;align-items:center;gap:12px"><div class="k" style="font-size:12px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#0f6b58">User Reviews | about 3 minutes</div><h2 style="margin:0;font-family:Archivo,Arial,sans-serif;font-size:30px">' + ppEsc(q.dayLabel) + ' | ' + ppEsc(q.room) + '</h2><p style="margin:0;font-size:17px">Open your phone camera and point it here.</p>' + evQrSvg(q.link, px) + '<button class="evb" data-close="1">Close</button></div>', true);
    };
  });
  [].forEach.call(app.querySelectorAll('[data-qrcopy]'), function (b) {
    b.onclick = function () { var q = ev.qr[+b.getAttribute('data-qrcopy')]; var done = function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy Link'; }, 1600); }; try { navigator.clipboard.writeText(q.link).then(done, function () { prompt('Copy this link', q.link); }); } catch (e) { prompt('Copy this link', q.link); } };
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
  h += '<section class="dbhero"><div style="flex:1 1 380px"><div class="k">Release Notes | about 4 minutes | due within 2 days of the session</div><h1>How did your room go?</h1><div class="s">Your read sits next to the men\'s User Reviews in Insights, statement by statement. Co-facilitators each file their own.</div></div></section>';
  h += '<div class="atdays" role="tablist" aria-label="Sessions">' + L.days.map(function (x) { var s = STC[x.status]; return '<button class="atday' + (x.n === g.n ? ' on' : '') + '" data-rnn="' + x.n + '">' + ppEsc(x.label) + '<small style="color:' + (x.n === g.n ? '#ffbb00' : s[1]) + '">' + s[0] + '</small></button>'; }).join('') + '</div>';
  if (msg) h += msg;
  if (WHO && !WHO.personal) h += '<div class="err">Filing Release Notes needs your personal facilitator key.</div>';
  var sec = function (t, inner, sub) { return '<section class="dbcard"><h2 class="dbh2">' + t + '</h2>' + (sub ? '<p class="muted" style="margin:0;font-size:13px">' + sub + '</p>' : '') + inner + '</section>'; };
  h += sec('Session', '<div class="rngrid"><div><div class="rnl">Your room</div>' + rnOne('room', L.rooms.map(function (r) { return r.name; }), (L.rooms.filter(function (r) { return r.c === g.room; })[0] || {}).name) + '</div>' +
    '<div><div class="rnl">Facilitator</div><div>' + ppEsc(L.me.first + ' ' + L.me.last) + ' (from your key) | ' + (L.me.role === 'lead' ? 'Lead' : 'Co-facilitator') + '</div></div>' +
    '<div><div class="rnl">Attendance (whole cohort)</div><div class="one1">' + (g.att.marked ? g.att.attended + ' of ' + g.att.registered + ' came, ' + g.att.stayed + ' stayed all day' : 'Not entered yet') + '</div></div></div>' +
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
      s.textContent = file ? 'Filed. Thank you. It is in Insights now.' : 'Draft saved ' + new Date(r.savedAt).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }) + '.';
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
function inSigned(v) { return v == null ? 'n/a' : (v > 0 ? '+' + v : String(v)); }
function inList(items, empty, max) { items = (items || []).slice(0, max || 8); return items.length ? '<ul class="inl">' + items.map(function (x) { return '<li><span>' + ppEsc(x.k) + '</span><b>' + x.n + '</b></li>'; }).join('') + '</ul>' : '<p class="muted" style="margin:0">' + empty + '</p>'; }
var INSX = {};
function inMore(key, items, n, row, wrap, empty) {
  items = items || []; if (!items.length) return '<p class="muted" style="margin:0">' + empty + '</p>';
  var open = !!INSX[key], shown = open ? items : items.slice(0, n);
  return wrap[0] + shown.map(row).join('') + wrap[1] + (items.length > n ? '<button class="dbmore" data-insx="' + key + '">' + (open ? 'Show less' : 'See ' + (items.length - n) + ' more') + '</button>' : '');
}
function inQ(x) { return '<div class="inq">' + ppEsc(x.t) + '<small>' + (x.day ? 'Day ' + x.day : '') + (x.by ? ' | ' + ppEsc(x.by) : '') + '</small></div>'; }
var INQW = ['<div style="display:flex;flex-direction:column;gap:8px">', '</div>'];
function inWhen(t) { var d = new Date(t); return d.toLocaleDateString([], { month: 'short', day: 'numeric' }) + ', ' + d.toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); }
var INSEC = {"score": ["Scorecard", "The key numbers against the goals.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><circle cx=\"25\" cy=\"24\" r=\"17\" fill=\"#fff\"/><circle cx=\"25\" cy=\"24\" r=\"10\" fill=\"#45c4a8\"/><circle cx=\"25\" cy=\"24\" r=\"3.5\" fill=\"#ffbb00\"/><path d=\"M26 23L48 5M41 5h7v7\" stroke=\"#4a2023\" stroke-width=\"3\"/></svg>"], "tools": ["AI Tools", "Which tools the men build with.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M22 8V3M34 8V3M22 41v-5M34 41v-5M14 16H9M14 28H9M47 16h-5M47 28h-5\"/><rect x=\"14\" y=\"8\" width=\"28\" height=\"28\" rx=\"4\" fill=\"#45c4a8\"/><path d=\"M28 13l2.500 6.500 6.500 2.500-6.500 2.500-2.500 6.500-2.500-6.500-6.500-2.500 6.500-2.500z\" fill=\"#ffbb00\"/></svg>"], "fund": ["Funder Report", "What to send, and one line to share.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M20 4h24v34H20z\" fill=\"#45c4a8\"/><path d=\"M12 8h24v34H12z\" fill=\"#fff\"/><path d=\"M17 15h14M17 21h9\"/><path d=\"M18 36v-6M24 36V26M30 36V29\" stroke=\"#0f6b58\" stroke-width=\"4\" stroke-linecap=\"butt\"/></svg>"], "qr": ["Review QR", "One code for each day\u2019s User Review.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><rect x=\"16\" y=\"2\" width=\"24\" height=\"40\" rx=\"4\" fill=\"#fff\"/><rect x=\"21\" y=\"10\" width=\"5\" height=\"5\" fill=\"#ffbb00\"/><rect x=\"30\" y=\"10\" width=\"5\" height=\"5\" fill=\"#45c4a8\"/><rect x=\"21\" y=\"19\" width=\"5\" height=\"5\" fill=\"#0f6b58\"/><path d=\"M30 20h5M30 25h5M26 36h4\"/></svg>"], "said": ["What They Said", "The men\u2019s reviews, next to the facilitators\u2019 Release Notes.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M4 4h32v20H18l-7 7v-7H4z\" fill=\"#ffbb00\"/><path d=\"M24 18h28v17h-6v6l-7-6H24z\" fill=\"#45c4a8\"/><path d=\"M30 26h16M11 12h16\"/></svg>"], "follow": ["Follow-Up", "The Watch List, support requests and who reached out.", "<svg width=\"56\" height=\"44\" viewBox=\"0 0 56 44\" fill=\"none\" stroke=\"#14110f\" stroke-width=\"2.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\" aria-hidden=\"true\"><path d=\"M6 41c0-10 6-15 15-15s15 5 15 15z\" fill=\"#0f6b58\"/><circle cx=\"21\" cy=\"14\" r=\"9\" fill=\"#ffbb00\"/><circle cx=\"42\" cy=\"15\" r=\"10\" fill=\"#45c4a8\"/><path d=\"M37.5 15l3.500 3.500 6-7\"/></svg>"]};
/* Insights in views: everything on one page, or one part at a time. INV: the view on screen. INF: the funder report form is open. */
var INV = 'all', INF = false, FDASK = false;
var INVS = [['all', 'Show All'], ['over', 'Overview'], ['score', 'Scorecard'], ['tools', 'AI Tools'], ['fund', 'Funder Report'], ['qr', 'Review QR'], ['said', 'What They Said'], ['follow', 'Follow-Up']];
function inView() {
  pgLoad('chart', 'Insights', 'What the men said, and what the numbers show.');
  if (EVS.scope === 'all' || SCO === null) scoLoad();
  var draw = function () { if (TAB === 'in' && EVS.ins && !INF) inRender(); };
  ppCall('aInsights', [K, EVS.scope]).then(function (r) { EVS.ins = r; if (r.scope === 'all') EVS.whole = r; if (TAB === 'in') inRender(); }).catch(function (e) { var c = app.querySelector('.pgload'); if (c) c.innerHTML = evErr(e); });
  ppCall('aQrAll', [K]).catch(function () { return ppCall('aDash', [K]).then(function (d) { DB = d; return d.ev || {}; }); }).then(function (q) { EVS.qr = q; draw(); }).catch(function () { EVS.qr = { setup: false, qr: [] }; draw(); });
  ppCall('aTools', [K]).then(function (t) { EVS.tools = t; draw(); }).catch(function () { EVS.tools = { builds: 0, men: 0, tools: [] }; draw(); });
}
function inSec(k, body, right) { var s = INSEC[k]; return '<section class="insec" aria-label="' + s[0] + '"><div class="insh"><span>' + s[2] + '</span><div><h2>' + s[0] + '</h2><p>' + s[1] + '</p></div>' + (right || '') + '</div>' + body + '</section>'; }
function inCard(t, body, cls) { return '<section class="pgcard ' + (cls || '') + '">' + (t ? '<h3>' + t + '</h3>' : '') + body + '</section>'; }
function inCols() { return '<div class="incols">' + [].slice.call(arguments).join('') + '</div>'; }
function inTile(t, v, s, tone) { return '<div class="intile"><span>' + t + '</span><b class="' + (tone || '') + '">' + v + '</b><small>' + s + '</small></div>'; }
function inScore(full) {
  if (SCO === null) return '<section class="pgcard"><div><span class="spin"></span> Loading the scorecard...</div></section>';
  var r = EVS.ins, w = EVS.whole;
  if (!SCO || !w) return '<div class="intiles">' + inTile('AI confidence', r.conf.now == null ? 'Not yet' : (r.conf.before == null ? '' : r.conf.before + ' to ') + r.conf.now, 'Out of 5', 'g') + inTile('Would recommend', inSigned(r.np.nps), r.np.n + ' answers', 'g') + '</div>';
  var R = scoRows(SCO, w), P = R[4];
  return '<div class="intiles">' + R.slice(0, 4).map(function (x) { return inTile(x.t.replace(' the program', '').replace(' BMAI credential', ' credential').replace(' BMAI', ''), x.v, (x.goal == null ? '' : 'Goal ' + x.gt + ' ') + pgChip(x.s[0], x.s[1]) + (full ? '<em>' + x.m + '</em>' : ''), /^Not/.test(x.v) ? 'w' : x.s[1] === 'y' ? 'y' : x.s[1] === 'g' ? 'g' : ''); }).join('') + '</div>' +
    (full ? inCols(inCard('Time spent building with AI', '<div class="rnl">The men</div>' + inList(r.build.men, 'No answers yet.') + '<div class="rnl">Facilitators</div>' + inList(r.build.fac, 'No Release Notes yet.') + '<p class="pgn">' + r.verify.yes + ' of ' + r.verify.asked + ' said they checked or questioned an AI answer. Facilitators rate that practice ' + (r.verify.fac == null ? 'n/a' : r.verify.fac + ' of 5') + '.</p>'), inCard('What moved the credential', inList(r.moved, 'No answers yet.') + '<p class="pgn">Readiness for both credentials: ' + (r.ready == null ? 'n/a' : r.ready + ' of 5') + '.</p>')) + '<div class="inline1"><b>' + P.t + ':</b> asked 12 months after graduation. ' + P.v + '. Goal ' + P.gt + '.</div>' : '');
}
function inTools() {
  var t = EVS.tools; if (!t) return '<section class="pgcard"><div><span class="spin"></span> Loading AI Tools...</div></section>'; var max = t.tools.length ? t.tools[0].n : 1;
  return inCard('Builds with each tool', t.tools.length ? '<p class="pgn">' + t.builds + (t.builds === 1 ? ' build' : ' builds') + ' from ' + roMen(t.men) + '. One build can use several tools. It counts what each man picked for \u201cWhich AI tool did you use?\u201d in Proof Packet piece 5.</p><div class="inbars">' + t.tools.map(function (x) { return '<div><span>' + ppEsc(x.tool) + '</span><i><u style="width:' + (x.n / max * 100) + '%"></u></i><b>' + x.n + '</b></div>'; }).join('') + '</div>' : '<p>No builds saved yet. This fills in as the men save Proof Packet piece 5.</p>');
}
/* the two funder reports: same records, same saved details */
var FDW = { pdf: ['PDF Report', 'funder.html?v=5'], book: ['Designed Report', 'book.html?v=3'] }, FDPICK = 'pdf';
function fdWay(k, t) { return '<a data-fdopen="' + k + '" href="' + FDW[k][1] + '" target="_blank" rel="noopener"><b>' + FDW[k][0] + '</b><span>' + t + '</span></a>'; }
function inFund(r) {
  var im = r.impact;
  return inCols('<section class="pgcard indark"><h3>Funder impact line</h3><p>' + ppEsc(im.line) + '</p>' + (im.attendanceIn ? '' : '<small>Enter attendance and the numbers fill in.</small>') + '<div class="pgacts">' + pgBtn('Copy Line', 'id="incopy"', 'gold') + '</div></section>',
    '<section class="pgcard" id="fdcard"><h3>Two ways to send it</h3><p>Both use the same numbers and the same details. Add what the numbers mean first, then pick one and save it as a PDF.</p><div class="fdway">' + fdWay('pdf', 'Two pages. Quick to read and print.') + fdWay('book', 'Eight pages, laid out like a book, with a source note for each number.') + '</div><p class="pgn" id="fdstat"></p><div class="pgacts">' + pgBtn('Add Report Details', 'data-fdform="1"', 'gold') + '</div></section>');
}
function inQr() {
  var ev = EVS.qr; if (!ev) return '<section class="pgcard"><div><span class="spin"></span> Loading the codes...</div></section>';
  if (!ev.setup) return inCard('', '<p>The codes show up here once the User Reviews form is set up.</p>'); var L = ev.qr || [], rooms = inRooms();
  return '<div class="intiles">' + L.map(function (q, i) { var p = q.dayLabel.split(' | '); return '<section class="pgcard inqr"><div>' + (q.link ? evQrSvg(q.link, 84) : '') + '<div><h3>' + ppEsc(p[0]) + '</h3><p>' + ppEsc(p[1] || '') + (rooms ? '<br>' + ppEsc(q.room) + ', ' + ppEsc(q.fac) : '') + '<br>' + q.count + (q.count === 1 ? ' review' : ' reviews') + '</p></div></div><div class="pgacts">' + pgBtn('Show QR', 'data-qrshow="' + i + '"' + (q.link ? '' : ' disabled') + ' aria-label="Show QR for ' + ppEsc(p[0]) + '"', 'dark') + pgBtn('Copy Link', 'data-qrcopy="' + i + '"' + (q.link ? '' : ' disabled') + ' aria-label="Copy link for ' + ppEsc(p[0]) + '"') + '</div></section>'; }).join('') + '</div>';
}
/* more than one room on the same day? Only then do room choices show. */
function inRooms() { var n = {}, L = (EVS.qr && EVS.qr.qr) || []; return PP_CO === 'c1' || !PP_CO || L.some(function (q) { n[q.dayLabel] = (n[q.dayLabel] || 0) + 1; return n[q.dayLabel] > 1; }); }
function inTop(r) {
  var q = r.quotes.slice(0, 2), c = r.changes.slice(0, 2);
  return inCols(inCard('What worked', q.length ? q.map(function (x) { return pgBox('', '\u201c' + ppEsc(x.q) + '\u201d'); }).join('') : '<p>No shareable quotes yet.</p>'), inCard('What to change', c.length ? c.map(function (x) { return pgBox('', '\u201c' + ppEsc(x.t) + '\u201d'); }).join('') : '<p>No suggestions yet.</p>'));
}
function inSaid(r) {
  var h = inTop(r), big = null; r.gap.forEach(function (g) { if (g.gap != null && Math.abs(g.gap) >= 0.5 && (!big || Math.abs(g.gap) > Math.abs(big.gap))) big = g; });
  var bar = function (v, c) { return v == null ? '<span class="pgn">n/a</span>' : '<div class="inb"><i><u style="width:' + v / 5 * 100 + '%;background:' + c + '"></u></i><b>' + v.toFixed(1) + '</b></div>'; };
  h += '<div class="intiles">' + inTile('User Reviews', r.n, r.rate == null ? 'Enter attendance for a rate' : r.rate + '% of the men who came') + inTile('Program NPS', inSigned(r.np.nps), r.np.n + ' answers') + inTile('Facilitator NPS', inSigned(r.nf.nps), r.nf.n + ' answers') + inTile('Release Notes', r.rn, 'Filed by facilitators') + '</div>';
  h += inCard('How the days landed', '<p class="pgn">Average out of 5. Gaps of 0.5 or more are flagged.</p><div class="pgscroll"><table class="inland"><thead><tr><th scope="col">Statement</th><th scope="col">The men</th><th scope="col">Facilitators</th><th scope="col">Gap</th></tr></thead><tbody>' + r.gap.map(function (g) {
    var fl = g.gap != null && Math.abs(g.gap) >= 0.5; return '<tr><th scope="row">' + ppEsc(g.label) + '<small>' + ppEsc(g.men) + '</small></th><td data-l="The men">' + bar(g.m, '#45c4a8') + '</td><td data-l="Facilitators">' + bar(g.f, '#14110f') + '</td><td data-l="Gap">' + (g.gap == null ? pgChip('Waiting', 'n') : !fl ? pgChip('Aligned', 'n') : pgChip('Men ' + (g.gap > 0 ? 'higher' : 'lower') + ' by ' + Math.abs(g.gap), g.gap > 0 ? 'y' : 'r')) + '</td></tr>'; }).join('') + '</tbody></table></div>' +
    (big ? '<p><b>Talk about first:</b> on ' + ppEsc(big.label.toLowerCase()) + ', the men rated the day ' + (big.gap < 0 ? 'lower' : 'higher') + ' than the facilitators did.</p>' : '') + '<p class="pgn">Predicted and actual, 0 to 10: program ' + [r.predicted.program, r.predicted.actualProgram].map(function (x) { return x == null ? 'n/a' : x; }).join(' and ') + ', facilitator ' + [r.predicted.facilitator, r.predicted.actualFacilitator].map(function (x) { return x == null ? 'n/a' : x; }).join(' and ') + '.</p>');
  h += inCols(inCard('What helped most', inList(r.helped, 'No answers yet.', 6) + '<div class="rnl">Facilitators: landed</div>' + inList(r.landed, 'No Release Notes yet.', 5)), inCard('What got in the way', inList(r.barriersMen, 'No answers yet.', 6) + '<div class="rnl">Facilitators</div>' + inList(r.barriersFac, 'No Release Notes yet.', 5) + '<div class="rnl">Needs adjusting</div>' + inList(r.adjust, 'None flagged.', 5)), inCard('Stages that ran as designed', inList(r.arc, 'No Release Notes yet.', 4) + (r.lecture.length ? '<div class="rnl">Where lecture ran long</div>' + inMore('lecture', r.lecture, 2, inQ, INQW, '') : '')));
  h += inCols(inCard('Quotes wall', '<p class="pgn">Only from men who said yes to sharing. A first name only when he chose that.</p>' + inMore('quotes', r.quotes, 4, function (q) { return '<div class="inq">\u201c' + ppEsc(q.q) + '\u201d<small>' + (q.who ? ppEsc(q.who) + ', ' : '') + 'Day ' + q.day + '</small></div>'; }, INQW, 'No shareable quotes yet.')), inCard('What they want changed', inMore('changes', r.changes, 4, inQ, INQW, 'No suggestions yet.')));
  h += inCols(inCard('What they will do differently', inMore('takeaways', r.takeaways, 4, inQ, INQW, 'No answers yet.')), inCard('From the Release Notes', '<div class="rnl">Doing differently next time</div>' + inMore('facdiff', r.facDiff, 3, inQ, INQW, 'No Release Notes yet.') + '<div class="rnl">For the next facilitator</div>' + inMore('nextfac', r.nextFac, 3, inQ, INQW, 'Nothing yet.')));
  if (inRooms()) h += inCard('By room', '<div class="pgscroll"><table class="inland"><thead><tr><th scope="col">Room</th><th scope="col">Reviews</th><th scope="col">Program NPS</th><th scope="col">Facilitator NPS</th></tr></thead><tbody>' + r.byRoom.map(function (b) { return '<tr><th scope="row">' + ppEsc(b.name) + '<small>' + ppEsc(b.fac) + '</small></th><td data-l="Reviews">' + b.n + '</td><td data-l="Program NPS">' + inSigned(b.np) + '</td><td data-l="Facilitator NPS">' + inSigned(b.nf) + '</td></tr>'; }).join('') + '</tbody></table></div>' + (PP_CO === 'c1' || !PP_CO ? '<p class="pgn">Days 1 and 2 are matched to the facilitator each man named on the Daily Evaluation.</p>' : ''));
  return h;
}
function inFollow(w) {
  if (!w) return inCard('', '<p>The follow-up numbers are not ready yet.</p>');
  var hrs = w.medianHrs == null ? 'n/a' : w.medianHrs < 1 ? 'Under 1 hr' : w.medianHrs < 48 ? Math.round(w.medianHrs) + ' hrs' : Math.round(w.medianHrs / 24) + ' days';
  return '<div class="intiles">' + inTile('Open now', w.open, 'On the Watch List today', w.open ? 'y' : 'g') + inTile('Requests closed', w.closed + ' of ' + w.requests, w.openReq + ' still open' + (w.aged ? ', ' + w.aged + ' aged off after 14 days' : ''), w.openReq ? 'y' : 'g') + inTile('Time to close', hrs, 'Median, start to finish', 'g') + inTile('Men reached', w.menReached, w.outreach + ' texts, calls and emails', 'g') + '</div>' +
    inCols(inCard('Open now, by reason', inList(w.openBy, 'Nothing open. Nice work.', 6)), inCard('How we reached out', inList(w.how, 'No outreach logged yet.', 3)), inCard('Who reached out', w.byWho.length ? '<table class="inland"><thead><tr><th scope="col">Name</th><th scope="col">Closed</th><th scope="col">Reached</th></tr></thead><tbody>' + w.byWho.map(function (x) { return '<tr><th scope="row">' + ppEsc(x.k) + '</th><td data-l="Closed">' + x.closed + '</td><td data-l="Reached">' + x.reached + '</td></tr>'; }).join('') + '</tbody></table>' : '<p>No one has closed or reached out yet.</p>')) +
    inCard('Recently closed', inMore('wrec', w.recent, 4, function (x) { return '<li><span>' + ppEsc(x.name) + '</span><span>' + ppEsc(x.by) + ', ' + inWhen(x.at) + '</span></li>'; }, ['<ul class="inl">', '</ul>'], 'Nothing closed yet.') + '<p class="pgn">Whole program. Counts every Mark Handled and every Text, Call or Email tapped on the Watch List' + (PP_CO === 'c1' || !PP_CO ? '. Each tap is logged from Dec 17 on; before that only the latest one per man was kept' : '') + '.</p>');
}
function inRender() {
  var r = EVS.ins, v = INV, has = function (k) { return v === 'all' || v === k; }, scopes = [['all', 'Whole program'], ['d1', 'Day 1'], ['d2', 'Day 2'], ['d3', 'Day 3'], ['d4', 'Day 4']].concat(inRooms() ? [['R1', 'Room 1'], ['R2', 'Room 2']] : []);
  var h = pgHead('chart', 'Insights', 'What the men said, and what the numbers show.', [[r.n, r.n === 1 ? 'review' : 'reviews'], [r.rn, 'Release Notes']], '<a class="pgb gold" data-fdopen="pdf" href="' + FDW.pdf[1] + '" target="_blank" rel="noopener">PDF Report</a><a class="pgb" data-fdopen="book" href="' + FDW.book[1] + '" target="_blank" rel="noopener">Designed Report</a>' + (INF ? pgBtn('Back to Results', 'id="fdback"') : pgBtn('Add Report Details', 'data-fdform="1"')));
  h += '<nav class="intabs" aria-label="Choose what to show">' + INVS.map(function (x) { var on = !INF && v === x[0]; return '<button type="button" data-inv="' + x[0] + '" aria-pressed="' + on + '">' + x[1] + '</button>'; }).join('') + '</nav>';
  if (INF) h += fdForm(r); else {
    if (v === 'all' || v === 'over' || v === 'said') h += '<label class="inpick">Reviews from<select id="inscope">' + scopes.map(function (s) { return '<option value="' + s[0] + '"' + (r.scope === s[0] ? ' selected' : '') + '>' + s[1] + '</option>'; }).join('') + '</select></label>';
    if (v === 'over') h += '<h2 class="vh">Overview</h2>' + inScore(false) + inTop(r);
    if (has('score')) h += inSec('score', inScore(true), roLead() && SCO ? pgBtn('Edit Goals', 'id="scoed"') : '');
    if (has('tools')) h += inSec('tools', inTools());
    if (has('fund')) h += inSec('fund', inFund(r));
    if (has('qr')) h += inSec('qr', inQr());
    if (has('said')) h += inSec('said', inSaid(r));
    if (has('follow')) h += inSec('follow', inFollow(r.watch));
  }
  var y = scrollY; pgPage(h); scrollTo(0, y);
  pgEach('[data-inv]', function (b) { b.onclick = function () { INV = b.getAttribute('data-inv'); INF = false; FDASK = false; inRender(); var f = app.querySelector('[data-inv="' + INV + '"]'); if (f) f.focus({ preventScroll: true }); }; });
  var s = document.getElementById('inscope'); if (s) s.onchange = function () { EVS.scope = s.value; INSX = {}; s.disabled = true; ppCall('aInsights', [K, EVS.scope]).then(function (x) { EVS.ins = x; if (x.scope === 'all') EVS.whole = x; if (TAB === 'in') { inRender(); document.getElementById('inscope').focus({ preventScroll: true }); } }).catch(function () { s.disabled = false; }); };
  pgEach('[data-insx]', function (b) { b.onclick = function () { var k = b.getAttribute('data-insx'); INSX[k] = !INSX[k]; inRender(); }; });
  if (EVS.qr) evQrBind(EVS.qr); fdBind(r); scoBind();
  var c = document.getElementById('incopy'); if (c) c.onclick = function () { try { navigator.clipboard.writeText(r.impact.line).then(function () { c.textContent = 'Copied'; setTimeout(function () { c.textContent = 'Copy Line'; }, 1600); }); } catch (e) { prompt('Copy this line', r.impact.line); } };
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

/* ---------- Funder report: fill in the details before opening it ---------- */
function fdKeep(t) { t = String(t || '').trim(); return t.length >= 12 && !/^(n\/?a|none|nothing|not sure|no|great|good|we.?re good|everything)\b/i.test(t) && !/^(nothing|not sure|n\/a)/i.test(t); }
function fdSaved() { try { return JSON.parse(ppStore(ppCoKey('bmaiFunderEdits')) || '{}'); } catch (e) { return {}; } }
function fdStatus() {
  var el = document.getElementById('fdstat'); if (!el) return;
  var s = fdSaved(), need = ['words', 'funder', 'dates', 'seats', 'email'].filter(function (k) { return !s[k] || /^\[/.test(s[k]); });
  el.textContent = !fdWords() ? 'Before it opens, add two sentences on what the numbers mean.' : need.length ? 'A few details are still blank.' : 'Details are saved for ' + s.funder + '.';
}
/* The report opens once "What the numbers mean" is written. The form comes up first when it is blank. */
function fdWords() { var w = String(fdSaved().words || '').trim(); return w.length >= 12 && !/^\[/.test(w); }
var FDK = ['words', 'more', 'themes', 'funder', 'by', 'nextwhen', 'dates', 'seats', 'contact', 'email'];
function fdForm(r) {
  var s = fdSaved(), who = WHO || {}, e = ppEsc, C = coNow(), chg = ((EVS.whole || r).changes || []).filter(function (x) { return fdKeep(x.t); }).slice(0, 2);
  var v = function (k, d) { var x = s[k]; return e(x && !/^\[/.test(x) ? x : (d || '')); };
  var f = function (id, label, val, ph, cls) { return '<div class="' + (cls || '') + '"><label for="fd_' + id + '">' + label + '</label><input id="fd_' + id + '" type="' + (id === 'email' ? 'email' : 'text') + '" value="' + val + '" placeholder="' + ph + '"></div>'; };
  return '<div class="fdtwo"><form id="fdf" class="pgcard" novalidate><div><h2>Add to the funder report</h2><p>These fill the report before it opens. You can still type over anything on the report itself.</p></div>' +
    '<div' + (FDASK ? ' class="notice"' : '') + '><label for="fd_words" class="pgl">What the numbers mean</label><textarea id="fd_words" class="pgta" rows="4" maxlength="420" aria-describedby="fdleft" placeholder="Two sentences: what the results tell us, and what changes next">' + v('words') + '</textarea><small id="fdleft"></small></div>' +
    (chg.length ? '<fieldset><legend>What we heard, and what we are changing</legend>' + chg.map(function (x, i) { return '<div><label for="fd_chg' + i + '">They said: \u201c' + e(fdCut(x.t)) + '\u201d</label><input id="fd_chg' + i + '" type="text" maxlength="140" value="' + v('chg' + i) + '" placeholder="One line on what changes for the next cohort"></div>'; }).join('') + '</fieldset>' : '') +
    '<div><label for="fd_more" class="pgl">Anything else to include</label><textarea id="fd_more" class="pgta" rows="2" maxlength="280" aria-describedby="fdmleft" placeholder="Optional: a win, a partner to thank, or a need">' + v('more') + '</textarea><small id="fdmleft"></small></div>' +
    f('themes', 'Three themes in what the men built', e(fdThemes(PP_CO || 'c1', s.themes)), 'For example, saving time at work, serving the community, and finding a job', '') +
    '<div class="fdg">' + f('funder', 'Funder name', v('funder'), 'For example, IAAQLI') + f('by', 'Prepared by', v('by', (who.first || '') + ' ' + (who.last || '') + (who.role === 'lead' ? ', lead facilitator' : '')), 'Your name and role') + '</div><div class="fdg three">' + f('nextwhen', 'Next cohort', v('nextwhen', PP_CO === 'c1' || !PP_CO ? 'January 2027' : ''), 'Month and year') + f('dates', 'Next cohort dates', v('dates'), 'For example, Jan 16 to 17 and Jan 23 to 24', 'wide') + f('seats', 'Open seats', v('seats'), '15') + '</div><div class="fdg">' + f('contact', 'Questions go to', v('contact', 'Mumineen CDC'), 'Name or organization') + f('email', 'Contact email', v('email', 'connect@mumineencdc.org'), 'name@example.org') + '</div></form>' +
    '<aside class="pgcard fdprev" aria-label="How it prints"><h2>How it prints</h2><div id="fdprev" aria-live="polite"></div><div class="pgacts">' + pgBtn('PDF Report', 'data-fdgo="pdf"', 'gold') + pgBtn('Designed Report', 'data-fdgo="book"') + pgBtn('Save Only', 'id="fdsave"') + (FDASK ? pgBtn('Open Anyway', 'id="fdany"') : '') + '</div><p id="fdm" role="status" class="pgn"></p></aside></div>';
}
function fdBind(r) {
  fdStatus();
  pgEach('[data-fdform]', function (b) { b.onclick = function () { INF = true; inRender(); scrollTo(0, 0); var w = document.getElementById(fdWords() ? 'fd_funder' : 'fd_words'); if (w) w.focus({ preventScroll: true }); }; });
  var $ = function (i) { return document.getElementById(i); }, F = $('fdf');
  var save = function () {
    var o = fdSaved(); FDK.concat(['chg0', 'chg1']).forEach(function (k) { var el = $('fd_' + k); if (el) { var t = el.value.trim(); if (t) o[k] = t; else delete o[k]; } });
    if (o.funder) o.funder2 = o.funder; else delete o.funder2; try { ppStore(ppCoKey('bmaiFunderEdits'), JSON.stringify(o)); } catch (e) {} return o;
  };
  var open = function () { window.open(FDW[FDPICK][1], '_blank', 'noopener'); };
  pgEach('[data-fdopen]', function (a) { a.onclick = function (ev) { FDPICK = a.getAttribute('data-fdopen'); if (F) save(); if (fdWords()) return; ev.preventDefault(); FDASK = true; INF = true; inRender(); scrollTo(0, 0); $('fd_words').focus({ preventScroll: true }); $('fdm').textContent = 'Start with what the numbers mean. The funder reads it right beside the scorecard, so the report waits for it.'; }; });
  if (!F) return;
  var val = function (k) { var el = $('fd_' + k); return el ? ppEsc(el.value.trim()) : ''; }, paint = function () {
    var w = val('words'), chg = [0, 1].filter(function (i) { return $('fd_chg' + i); });
    $('fdleft').textContent = 420 - $('fd_words').value.length + ' characters left. Needed before the report opens.'; $('fdmleft').textContent = 280 - $('fd_more').value.length + ' characters left. The PDF report stays at two pages.';
    $('fdprev').innerHTML = '<div class="' + (w ? '' : 'blank') + '"><b>What the numbers mean:</b> ' + (w || 'Still blank. Add two sentences.') + '</div>' + (val('more') ? '<div><b>Also:</b> ' + val('more') + '</div>' : '') + (chg.length ? '<div><b>What we heard</b>' + chg.map(function (i) { return '<p>' + ppEsc(document.querySelector('label[for=fd_chg' + i + ']').textContent.replace(/^They said: /, '')) + '<br><b class="' + (val('chg' + i) ? 'g' : 'y') + '">' + (val('chg' + i) || 'Add what changes.') + '</b></p>'; }).join('') + '</div>' : '') +
      '<div class="next"><b>Next cohort:</b> ' + (val('nextwhen') || 'Add a month') + '<br>' + (val('dates') || 'Add dates') + ', ' + (val('seats') || 'add') + ' open seats<br>' + val('contact') + (val('email') ? ', ' + val('email') : '') + '</div>';
  };
  F.oninput = paint; paint(); F.onsubmit = function (e) { e.preventDefault(); };
  $('fdback').onclick = function () { save(); INF = false; FDASK = false; inRender(); };
  $('fdsave').onclick = function () { save(); $('fdm').textContent = 'Saved on this computer.'; };
  pgEach('[data-fdgo]', function (b) { b.onclick = function () { FDPICK = b.getAttribute('data-fdgo'); save(); if (!fdWords()) { $('fdm').innerHTML = '<span class="pgbad">Saved. Add what the numbers mean, and the report opens.</span>'; $('fd_words').focus(); return; } open(); }; });
  if ($('fdany')) $('fdany').onclick = function () { save(); open(); };
}
