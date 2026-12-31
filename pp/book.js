/* Designed funder report. Same records as funder.html (aInsights, aScore, aCoList) plus the AI Tools list already on Insights.
   Nothing is guessed: a number with no record behind it reads "Not tracked yet" or its block is left out. Claims number their sources in the order they appear. */
(function () {
  var K = ppStore('ppK'), out = document.getElementById('book'), nav = document.getElementById('bknav'), todo = document.getElementById('todo');
  if (!K) { out.innerHTML = '<div class="err">Sign in to the Facilitator Hub first, then open the report from Insights.</div>'; return; }
  var ed = document.getElementById('bkedit'); if (PP_CO) ed.href += '&co=' + encodeURIComponent(PP_CO);
  var saved = function () { try { return JSON.parse(ppStore(ppCoKey('bmaiFunderEdits')) || '{}'); } catch (e) { return {}; } }, NT = 'Not tracked yet', AT = 0, NAMES = ['Cover', 'At a Glance', 'Proof', 'What’s Next'];
  var sg = function (v) { return v > 0 ? '+' + v : String(v); }, e = ppEsc, pl = function (n, a, b) { return n + ' ' + (n === 1 ? a : b); };
  Promise.all([ppCall('aInsights', [K, 'all']), ppCall('aCoList', [K]), ppCall('aScore', [K]).catch(function () { return null; }), ppCall('aTools', [K]).catch(function () { return null; })]).then(function (res) { paint(res[0], res[1], res[2], res[3]); }).catch(function (x) { out.innerHTML = '<div class="err">' + e(x.message) + '</div>'; });

  function paint(r, cl, S, T) {
    var co = cl.list.filter(function (c) { return c.id === (PP_CO || cl.current); })[0], ct = ppCoText(co), D = saved(), val = function (k) { var x = String(D[k] || '').trim(); return x && !/^\[/.test(x) ? x : ''; };
    var c = r.cred || {}, days = (c.attendance || {}).perDay || [], held = days.filter(function (d) { return d.marked; }), any = held.length > 0, men = S ? S.enrolled : c.men, im = r.impact || {}, open = !any || !S || !S.over;
    var need = S ? S.need : 3, tot = S ? S.days : 4, short = function (l) { return String(l).split(' | ')[0]; }, date = function (l) { return String(l).split(' | ')[1] || ''; };
    var today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), rev = r.n > 0, left = [];

    /* numbered source notes, only for claims that are on the page */
    var SRC = {
      fin: ['Finished.', 'BMAI Hub attendance: men who came to at least ' + need + ' of ' + tot + ' days, out of everyone enrolled.'],
      att: ['Attendance.', 'BMAI Hub attendance, marked for each man at each session. Late and left early count as attended.'],
      hrs: ['Contact hours.', 'Hours each session ran, times the men who came that day.'],
      cred: ['BMAI credential.', 'Men who met every requirement: ' + need + ' of ' + tot + ' days, all 8 Proof Packet pieces approved and a released scorecard.'],
      nps: ['Net Promoter Score.', pl(r.n, 'User Review', 'User Reviews') + '. The share who scored 9 or 10, minus the share who scored 0 to 6.'],
      conf: ['Confidence.', 'The same User Reviews. Each man rated himself before that day and right now, so this is his own view, not a skills test.'],
      labs: ['Lab builds.', 'Labs the men finished on the BMAI Hub.'],
      pp: ['Proof Packets.', 'Pieces a facilitator reviewed and approved, out of 8 for each man.'],
      goog: ['Google certificate.', 'Google AI Professional Certificates the men finished and reported on the hub.'],
      tools: ['Tools.', 'What each man picked for “Which AI tool did you use?” in his Proof Packet. One build can use several.'],
      quote: ['Quotes.', 'User Reviews, only from men who said yes to sharing. Names are left out.'],
      later: ['Promotions.', 'The program asks each man 12 months after graduation.']
    }, used = [], n = function (k) { var i = used.indexOf(k); if (i < 0) i = used.push(k) - 1; return '<sup><a href="#s' + (i + 1) + '" data-src="' + (i + 1) + '" aria-label="Source note ' + (i + 1) + '">' + (i + 1) + '</a></sup>'; };
    var foot = function (p, by) { return '<div class="ft">' + (by ? '<span class="by">Powered by <img src="../knowmark-lockup.png?v=2" alt="knowmark by Know More"></span>' : '<span>Black Men in AI | ' + e(ct.full) + '</span>') + '<b>' + p + '</b></div>'; };
    var stat = function (ok, v, k, t) { return '<div class="st">' + (ok ? '<b>' + v + n(k) + '</b>' : '<b class="nt">' + NT + '</b>') + '<span>' + t + '</span></div>'; };

    /* 1. cover, and how it was built */
    var forr = val('funder'), prog = ((co || {}).track || 'Track B');
    if (!forr) left.push('the funder’s name');
    var p1 = '<section class="pg cov"><svg class="rg" viewBox="0 0 560 560" fill="none" aria-hidden="true"><circle cx="280" cy="280" r="150" stroke="#ffbb00" stroke-width="2"/><circle cx="280" cy="280" r="196" stroke="#0f6b58" stroke-width="22"/><circle cx="280" cy="280" r="246" stroke="#ffbb00" stroke-opacity=".5" stroke-width="2"/><circle cx="280" cy="280" r="274" stroke="#45c4a8" stroke-opacity=".35" stroke-width="2"/></svg><img class="lg" src="bmai-logo-cream.png?v=tm1" alt="Black Men in AI">' +
      '<div><span class="k">Cohort impact report | ' + e(ct.full) + '</span><h1>Proof of practice, not just attendance.</h1><p>Black Men in AI ' + e(prog) + ' is a four-day, in-person program where men learn AI, build with it and show their work.' + (forr ? ' Prepared for ' + e(forr) + '.' : '') + '</p></div>' +
      '<div class="cb"><span>A program of Mumineen Community<br>Development Corporation<br>Dates covered: ' + e(ct.span) + '</span><b>Intelligence with Intention</b></div></section>';
    var p2 = '<section class="pg"><span class="k">How this report was built</span><h2>Every number traces back to a record from the cohort.</h2><ol class="how">' +
      [['Attendance', 'was marked on the BMAI Hub for each man at every session.'], ['Labs and Proof Packets', 'were turned in on the hub. A facilitator reviewed each Proof Packet piece before it counted.'], ['Confidence and ratings', 'came from User Reviews, a short form at the end of each session.' + (rev ? ' The men sent ' + r.n + (r.rate == null ? '' : ', or ' + r.rate + '% of the reviews possible') + '.' : ' None are in yet.')], ['Quotes', 'appear only where a man said yes to sharing. Names are left out.']].map(function (x, i) { return '<li><b>' + (i + 1) + '</b><span><b>' + x[0] + '</b> ' + x[1] + '</span></li>'; }).join('') + '</ol>' +
      (men ? '<p><b>Who is counted.</b> Rates count all ' + pl(men, 'man', 'men') + ' who enrolled, not only those who finished.</p>' : '') +
      '<div class="box">Small numbers beside a result point to the <b>source notes</b> on page 8, which name the record behind it. Anything without a record says “' + NT + '.”</div><p class="mut">Numbers as of ' + today + (!any ? '. This cohort has not met yet.' : open ? '. This cohort is still under way.' : '.') + '</p>' + foot(2) + '</section>';

    /* 2. at a glance */
    var done = S && any, fin = done ? Math.round(S.done / men * 100) : null, cp = c.attendance || {}, f = held[0], l = held[held.length - 1], h2;
    if (!any) h2 = 'Results fill in once the first session is held.';
    else if (done && S.over) h2 = S.done + ' of ' + men + ' men finished, and ' + (c.earned || 0) + ' earned the BMAI credential.';
    else h2 = pl(im.trained, 'man has', 'men have') + ' trained so far, across ' + pl(held.length, 'session', 'sessions') + '.';
    var p3 = '<section class="pg"><span class="k">At a glance</span><h2>' + h2 + '</h2><div class="four">' +
      stat(done && (S.over || S.done > 0), fin + '%', 'fin', 'finished the program' + (done ? ' (' + S.done + ' of ' + men + ')' : '') + ', at least ' + need + ' of ' + tot + ' days') +
      stat(cp.rate != null, cp.rate + '%', 'att', 'average attendance across ' + (any ? pl(held.length, 'session', 'sessions') : 'all sessions')) +
      stat(any && im.contactHours > 0, im.contactHours, 'hrs', 'contact hours of in-person training') +
      stat(any && (S && S.over || c.earned > 0), c.earned, 'cred', 'earned the BMAI credential' + (any && men ? ' (of ' + men + ')' : '')) + '</div>' +
      '<div class="dark">' + (r.np && r.np.nps != null ? '<b>' + sg(r.np.nps) + n('nps') + '</b><p>Net Promoter Score, on a scale from -100 to +100. It shows how likely the men are to recommend the program.</p>' : '<p><span class="nt">' + NT + '.</span> Net Promoter Score comes from the first User Reviews.</p>') + '</div>' + (any ? '<p class="mut">' + im.trained + ' of ' + men + ' men came to at least one day.</p>' : '') + foot(3) + '</section>';
    var ah = !any ? 'Attendance by session' : held.length === 1 ? 'Attendance was ' + f.pct + '% on ' + short(f.label) : f.pct === l.pct ? 'Attendance held at ' + l.pct + '% from ' + short(f.label) + ' to ' + short(l.label) : 'Attendance went from ' + f.pct + '% on ' + short(f.label) + ' to ' + l.pct + '% on ' + short(l.label);
    var cf = r.conf || {}, both = cf.now != null && cf.before != null, ch = !both ? 'Confidence, before and after' : 'Confidence ' + (cf.now > cf.before ? 'rose' : cf.now < cf.before ? 'went' : 'stayed') + (cf.now === cf.before ? ' at ' + cf.now : ' from ' + cf.before + ' to ' + cf.now) + ' out of 5';
    var hb = function (t, v, cls) { return '<span>' + t + '</span><i><u class="' + cls + '" style="width:' + v / 5 * 100 + '%"></u></i><b>' + v + '</b>'; };
    var p4 = '<section class="pg"><span class="k">Showing up</span><h3>' + ah + (any ? n('att') : '') + '</h3><div class="vb" role="img" aria-label="' + e(days.map(function (d) { return short(d.label) + ': ' + (d.marked ? d.pct + ' percent' : NT); }).join(', ')) + '">' + days.map(function (d) { return d.marked ? '<div><span>' + d.pct + '%</span><i style="height:' + Math.round(d.pct * 2.3) + 'px"></i></div>' : '<div><span class="no">' + NT + '</span></div>'; }).join('') + '</div><div class="vl">' + days.map(function (d) { return '<span><b>' + e(short(d.label)) + '</b>' + e(date(d.label)) + '</span>'; }).join('') + '</div>' +
      '<h3 style="margin-top:12px">' + ch + (both ? n('conf') : '') + '</h3>' + (both ? '<div class="hb">' + hb('Before', cf.before, 'bf') + hb('Right now', cf.now, '') + '</div><p class="mut">The question: “How confident are you using AI tools for real work?” Averages from ' + pl(r.n, 'User Review', 'User Reviews') + '.</p>' : '<p class="nt">' + NT + '. It comes from the User Reviews.</p>') + foot(4) + '</section>';

    /* 3. proof of progress */
    var row = function (t, ok, v, k) { return '<tr><th scope="row">' + t + '</th><td' + (ok ? '' : ' class="nt"') + '>' + (ok ? v : NT) + '</td><td>' + (ok || k === 'later' ? n(k) : '') + '</td></tr>'; };
    var p5 = '<section class="pg"><span class="k">Practice and proof</span><h2>' + (c.proof > 0 ? 'The men didn’t just attend. They built things a facilitator signed off on.' : 'What the men build, and what a facilitator signs off on.') + '</h2><table><thead><tr><th scope="col">Outcome</th><th scope="col">Result</th><th scope="col">Source</th></tr></thead><tbody>' +
      row('Lab builds finished', c.labs > 0, c.labs, 'labs') + row('Proof Packet pieces approved', c.proof > 0, c.proof + ' of ' + c.proofTotal, 'pp') + row('BMAI credential earned', any && (S && S.over || c.earned > 0), c.earned + ' of ' + men, 'cred') + row('Google AI Professional Certificate earned', c.cert > 0, c.cert + ' of ' + men, 'goog') + row('Promoted or took on more at work' + (S && S.promoDue ? ' (we ask in ' + e(S.promoDue) + ')' : ''), false, '', 'later') + '</tbody></table>' +
      '<h3 style="margin-top:6px">What they built with</h3>' + (T && T.builds ? '<p>' + pl(T.men, 'man', 'men') + ' saved ' + pl(T.builds, 'build', 'builds') + ' from their own work.' + n('tools') + ' The tools they used most, and how many builds used each:</p><ul class="chips">' + T.tools.slice(0, 5).map(function (x) { return '<li>' + e(x.tool) + ' <b>' + x.n + '</b></li>'; }).join('') + '</ul>' : '<p class="nt">' + NT + '. This fills in as the men save their builds.</p>') + foot(5) + '</section>';
    var Q = (r.quotes || []).filter(function (x) { return x.q.length >= 25 && x.q.length < 170; }), rank = Q.map(function (x, i) { return i; }).sort(function (a, b) { var w = function (i) { return Math.abs(Q[i].q.length - 95); }; return w(a) - w(b); });
    var pick = [], qk = ppCoKey('bmaiBookQuotes'); try { pick = JSON.parse(ppStore(qk) || '[]').map(function (t) { for (var i = 0; i < Q.length; i++) if (Q[i].q === t) return i; return -1; }).filter(function (i) { return i >= 0; }); } catch (x) {}
    rank.forEach(function (i) { if (pick.length < 2 && pick.indexOf(i) < 0 && (!pick.length || Q[pick[0]].day !== Q[i].day)) pick.push(i); }); rank.forEach(function (i) { if (pick.length < 2 && pick.indexOf(i) < 0) pick.push(i); });
    var note = val('words'), more = val('more'); if (!note) left.push('what the numbers mean');
    var qf = function (i, s) { return '<figure class="qt"><blockquote>“' + e(Q[i].q) + '”</blockquote><figcaption><span>Participant, Day ' + Q[i].day + ' | shared with permission' + n('quote') + '</span>' + (Q.length > 2 ? '<button type="button" class="swap" data-sw="' + s + '">Next Quote</button>' : '') + '</figcaption></figure>'; };
    var p6 = '<section class="pg"><span class="k">In their words</span>' + (pick.length ? '<p class="mut">We asked: what would you tell another man thinking about joining?</p>' + pick.map(qf).join('') : '<p class="nt">No quotes yet. They appear once men send reviews and say yes to sharing.</p>') +
      (note || more ? '<div class="fn" style="margin-top:auto"><span class="k">Facilitator note</span>' + (note ? '<span>' + e(note) + '</span>' : '') + (more ? '<span>' + e(more) + '</span>' : '') + '</div>' : '') + foot(6).replace('class="ft"', 'class="ft"' + (note || more ? ' style="margin-top:0"' : '')) + '</section>';

    /* 4. next steps and sources */
    var keep = function (x) { x = String(x.t || '').trim(); return x.length >= 12 && !/^(n\/?a|none|nothing|not sure|no|great|good|we.?re good|everything)\b/i.test(x); }, said = (r.changes || []).filter(keep).slice(0, 2), recs = [];
    said.forEach(function (x, i) { var a = val('chg' + i); if (a) recs.push('<b>' + e(a) + '</b><small>The men said: “' + e(fdCut(x.t)) + '”</small>'); else left.push(i ? 'the second change' : 'the first change'); });
    if (S && S.promoDue) recs.push('<b>Follow up 12 months after graduation.</b><small>In ' + e(S.promoDue) + ', the program asks each man if he was promoted or took on more.' + n('later') + '</small>');
    var W = ['', 'One step', 'Two steps', 'Three steps'], nw = /^([A-Z][a-z]{2})[a-z]* (\d{4})$/.exec(val('nextwhen')), nx = nw && val('dates').indexOf(nw[1]) >= 0 ? val('dates') + (val('dates').indexOf(nw[2]) < 0 ? ', ' + nw[2] : '') : [val('nextwhen'), val('dates')].filter(Boolean).join(', '), seats = val('seats'), who = val('contact'), mail = val('email');
    var p7 = '<section class="pg"><span class="k">What’s next</span><h2>' + (recs.length ? W[recs.length] + ' we recommend from here' : 'Next steps come from the men’s reviews') + '</h2>' + (recs.length ? '<ol class="rec">' + recs.map(function (x, i) { return '<li><b>' + (i + 1) + '</b><span>' + x + '</span></li>'; }).join('') + '</ol>' : '<p class="nt">' + NT + '. Recommendations fill in after the first User Reviews.</p>') +
      (nx ? '<div class="box"><b>Next cohort:</b> ' + e(nx) + (seats ? '. ' + e(seats) + ' open ' + (seats === '1' ? 'seat' : 'seats') : '') + '.</div>' : '') + (who || mail ? '<div class="fn" style="margin-top:auto"><span>Questions about this report? Contact ' + e([who, mail].filter(Boolean).join(', ')) + '.</span></div>' : '') + foot(7).replace('class="ft"', 'class="ft"' + (who || mail ? ' style="margin-top:0"' : '')) + '</section>';
    var p8 = '<section class="pg"><span class="k">Source notes</span><h3>Where each number came from</h3>' + (used.length ? '<ol class="src">' + used.map(function (k, i) { return '<li id="s' + (i + 1) + '"><i>' + (i + 1) + '</i><span><b>' + SRC[k][0] + '</b> ' + SRC[k][1] + '</span></li>'; }).join('') + '</ol>' : '<p class="nt">No results yet, so there are no sources to list.</p>') + '<p class="mut" style="font-size:13.33px;line-height:19px">Participant names are left out of this report. Numbers as of ' + today + '.</p>' + foot(8, 1) + '</section>';

    out.innerHTML = [[p1, p2], [p3, p4], [p5, p6], [p7, p8]].map(function (x, i) { return '<div class="sp" data-i="' + i + '" role="group" aria-label="' + NAMES[i] + '">' + x.join('') + '</div>'; }).join('');
    todo.hidden = !left.length && any; todo.innerHTML = (any ? '' : '<b>' + e((co || {}).name || 'This cohort') + ' has not met yet</b> Most of this report says “' + NT + '” until attendance is taken on Day 1.') + (left.length && any ? '<b>Before you send it</b> Add ' + left.join(', ').replace(/, ([^,]*)$/, left.length > 2 ? ', and $1' : ' and $1') + ' in Edit Details. Blank parts are left out of the report.' : '');
    [].forEach.call(out.querySelectorAll('[data-sw]'), function (b) { b.onclick = function () { var s = +b.getAttribute('data-sw'), i = pick[s]; do { i = (i + 1) % Q.length; } while (pick.indexOf(i) >= 0); pick[s] = i; ppStore(qk, JSON.stringify(pick.map(function (j) { return Q[j].q; }))); paint(r, cl, S, T); var again = out.querySelector('[data-sw="' + s + '"]'); if (again) again.focus(); }; });
    [].forEach.call(out.querySelectorAll('[data-src]'), function (a) { a.onclick = function () { go(3); }; });
    go(AT); fit();
  }

  function go(i) {
    AT = Math.max(0, Math.min(3, i)); [].forEach.call(out.querySelectorAll('.sp'), function (s, j) { s.classList.toggle('on', j === AT); });
    nav.hidden = false; nav.innerHTML = '<button type="button" data-go="' + (AT - 1) + '"' + (AT ? '' : ' disabled') + '>Previous</button>' + NAMES.map(function (t, j) { return '<button type="button" data-go="' + j + '"' + (j === AT ? ' aria-current="page"' : '') + '>' + t + '</button>'; }).join('') + '<button type="button" data-go="' + (AT + 1) + '"' + (AT < 3 ? '' : ' disabled') + '>Next</button>';
    [].forEach.call(nav.querySelectorAll('[data-go]'), function (b) { b.onclick = function () { var t = b.textContent; go(+b.getAttribute('data-go')); [].forEach.call(nav.querySelectorAll('button'), function (x) { if (x.textContent === t && !x.disabled) x.focus(); }); }; });
    size();
  }
  function size() { var ph = innerWidth <= 900; document.body.classList.toggle('ph', ph); if (ph) { out.style.zoom = ''; return; } out.style.zoom = Math.max(.8, Math.min(1.3, (innerWidth - 60) / 1056, (innerHeight - 170) / 816)); }
  /* measured with every spread laid out at print size, so the screen never decides what fits on paper */
  function fit() {
    document.body.classList.remove('ph'); [].forEach.call(out.querySelectorAll('.pg'), function (p) { p.classList.remove('tight', 'tighter'); var sp = p.parentNode, was = sp.classList.contains('on'); sp.classList.add('on'); var over = function () { return p.scrollHeight > p.clientHeight + 1; }; if (over()) p.classList.add('tight'); if (over()) p.classList.add('tighter'); if (!was) sp.classList.remove('on'); }); size();
  }
  addEventListener('resize', size); if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { if (out.querySelector('.pg')) fit(); });
  addEventListener('keydown', function (ev) { if (ev.target.closest && ev.target.closest('input,textarea,select')) return; if (ev.key === 'ArrowRight') go(AT + 1); if (ev.key === 'ArrowLeft') go(AT - 1); });
  document.getElementById('bkpdf').onclick = function () { window.print(); };
  /* Booklet: eight pages on two sheets, in the order that reads correctly once folded. The cover sits on the right, so it lands on the front. */
  var dlg = document.getElementById('folddlg'), fold = document.getElementById('fold');
  document.getElementById('bkfold').onclick = function () { if (out.querySelector('.pg')) dlg.showModal(); };
  document.getElementById('foldno').onclick = function () { dlg.close(); };
  document.getElementById('foldgo').onclick = function () {
    dlg.close(); fit(); var P = out.querySelectorAll('.pg'); fold.innerHTML = '';
    [[8, 1], [2, 7], [6, 3], [4, 5]].forEach(function (pair) { var s = document.createElement('div'); s.className = 'sp on'; pair.forEach(function (n) { var c = P[n - 1].cloneNode(true); [].forEach.call(c.querySelectorAll('[id]'), function (x) { x.removeAttribute('id'); }); s.appendChild(c); }); fold.appendChild(s); });
    document.body.classList.add('folding'); window.print();
  };
  addEventListener('afterprint', function () { document.body.classList.remove('folding'); fold.innerHTML = ''; });
})();
