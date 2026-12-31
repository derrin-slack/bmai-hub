/* Designed funder report. Same records as funder.html (aInsights, aScore, aCoList) plus the AI Tools list and the grant record (aBook).
   Nothing is guessed: a number with no record behind it reads "Not tracked yet" or its block is left out. Claims number their sources in the order they appear. */
(function () {
  var K = ppStore('ppK'), out = document.getElementById('book'), nav = document.getElementById('bknav'), todo = document.getElementById('todo');
  if (!K) { out.innerHTML = '<div class="err">Sign in to the Facilitator Hub first, then open the report from Insights.</div>'; return; }
  var ed = document.getElementById('bkedit'); if (PP_CO) ed.href += '&co=' + encodeURIComponent(PP_CO);
  var saved = function () { try { return JSON.parse(ppStore(ppCoKey('bmaiFunderEdits')) || '{}'); } catch (e) { return {}; } }, NT = 'Not tracked yet', AT = 0, NAMES = ['Cover', 'At a Glance', 'Proof', 'What’s Next'];
  var sg = function (v) { return v > 0 ? '+' + v : String(v); }, e = ppEsc, pl = function (n, a, b) { return n + ' ' + (n === 1 ? a : b); };
  Promise.all([ppCall('aInsights', [K, 'all']), ppCall('aCoList', [K]), ppCall('aScore', [K]).catch(function () { return null; }), ppCall('aTools', [K]).catch(function () { return null; }), ppCall('aBook', [K]).catch(function () { return null; })]).then(function (res) { paint(res[0], res[1], res[2], res[3], res[4]); }).catch(function (x) { out.innerHTML = '<div class="err">' + e(x.message) + '</div>'; });

  function paint(r, cl, S, T, B) {
    var co = cl.list.filter(function (c) { return c.id === (PP_CO || cl.current); })[0], ct = (fdHome((co || {}).id, B), ppCoText(co)), D = saved(), val = function (k) { var x = String(D[k] || '').trim(); return x && !/^\[/.test(x) ? x : ''; };
    var c = r.cred || {}, days = (c.attendance || {}).perDay || [], held = days.filter(function (d) { return d.marked; }), any = held.length > 0, men = S ? S.enrolled : c.men, im = r.impact || {}, open = !any || !S || !S.over;
    var need = S ? S.need : 3, tot = S ? S.days : 4, short = function (l) { return String(l).split(' | ')[0]; }, date = function (l) { return String(l).split(' | ')[1] || ''; };
    var today = new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }), rev = r.n > 0, left = [];

    /* numbered source notes, only for claims that are on the page */
    var SRC = {
      fin: ['Finished.', 'Men marked present at least ' + need + ' of ' + tot + ' days, out of everyone enrolled.'],
      att: ['Attendance.', 'Marked on the BMAI Hub at each session. Late and left early count.'],
      hrs: ['Contact hours.', 'Session hours times the men who came.'],
      cred: ['BMAI credential.', need + ' of ' + tot + ' days, all 8 Proof Packet pieces approved and a scorecard.'],
      nps: ['Net Promoter Score.', pl(r.n, 'User Review', 'User Reviews') + '. Share scoring 9 or 10, minus share scoring 0 to 6.'],
      conf: ['Confidence.', 'Same reviews. Each man rated himself, before and now. It is not a skills test.'],
      labs: ['Lab builds.', 'Labs finished on the BMAI Hub.'],
      pp: ['Proof Packets.', 'Pieces a facilitator approved, out of 8 a man.'],
      goog: ['Google certificate.', 'Google AI Professional, with a certificate link or an approved check-in.'],
      tools: ['Projects and tools.', 'What each man saved in his Proof Packet. One project can use several tools; a facilitator named the themes.'],
      quote: ['Quotes.', 'User Reviews, only where a man said yes to sharing.'],
      later: ['Work outcomes.', 'Men report these at 3, 6 and 12 months' + (B ? '; the first check-in is due ' + e(B.first) : '') + '.'],
      men: ['Enrolled.', 'Everyone on the hub roster for each open or finished cohort, by ' + e(B ? B.grant.by : '') + '.'],
      held: ['Counted credentials.', 'BMAI and Google AI Professional. AWS, Microsoft and Google AI Essentials count too, but the hub does not record them yet.'],
      ind: ['Industry credential.', 'Google AI Professional. The hub does not record AWS, Microsoft or Google AI Essentials yet.'],
      county: ['Where men live.', B && B.home ? 'Home counties reported by ' + e(B.home) + '.' : 'What each man gave in his profile. ZIP codes with one or two men show no count. Map: U.S. Census Bureau.'],
      grant: ['Grant targets.', B ? 'For the whole grant through ' + e(B.grant.by) + ', from ' + e(fdGrantNote(B)) : ''],
      built: ['Builds.', 'Described only where a man said yes.']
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
    var geo = B && B.known && !B.home, cty = geo ? B.county : {}, WHERE = function () { return ''; }, cs = geo ? Math.round(cty.marion / B.known * 100) : 0;
    if (geo) {
      var ZN = {}; B.zips.forEach(function (z) { ZN[z.z] = z.n || 1; }); var tone = function (v) { return !v ? '#f1ede5' : v < 3 ? '#bfe6dc' : v < 5 ? '#45c4a8' : '#0f6b58'; }, off = B.zips.filter(function (z) { return !ZMAP.z[z.z]; }).length, big = B.zips.filter(function (z) { return z.n; }), on = B.zips.length - off;
      WHERE = function () { return '<div class="geo"><svg viewBox="-2 -2 ' + (ZMAP.w + 4) + ' ' + (ZMAP.h + 4) + '" role="img" aria-label="Map of Marion County by ZIP code. ' + e(big.length ? big.map(function (z) { return z.z + ': ' + z.n + ' men'; }).join(', ') : 'No ZIP code has three or more men') + '">' + Object.keys(ZMAP.z).map(function (z) { return '<path d="' + ZMAP.z[z][2] + '" fill="' + tone(ZN[z]) + '" stroke="#8d857a" stroke-width=".8" stroke-linejoin="round"/>'; }).join('') + big.filter(function (z) { return ZMAP.z[z.z]; }).map(function (z) { var m = ZMAP.z[z.z]; return '<text x="' + m[0] + '" y="' + (m[1] + 6) + '" text-anchor="middle" font-size="18" font-weight="700" fill="' + (z.n > 4 ? '#fff' : '#14110f') + '">' + z.n + '</text>'; }).join('') + '</svg>' +
        '<div><h3>Where the men live</h3><p><b class="bigp">' + cs + '%' + n('county') + '</b> live in Marion County (' + cty.marion + ' of ' + (B.known < B.men ? 'the ' : '') + pl(B.known, 'man', 'men') + (B.known < B.men ? ' who told us' : '') + '). <b>Grant target: ' + B.grant.county + '%</b></p>' + (fdFrom(B) ? '<p>' + e(fdFrom(B)) + '</p>' : on ? '<p class="mut">They come from ' + pl(on, 'ZIP code', 'ZIP codes') + ' on this map.</p>' : '') + '<ul class="key"><li><i style="background:' + tone(1) + '"></i>1 or 2 men</li>' + (big.length ? '<li><i style="background:' + tone(3) + '"></i>3 or 4</li><li><i style="background:' + tone(5) + '"></i>5 or more</li>' : '') + '</ul></div></div>'; };
    } else if (B && B.home) WHERE = function () { return '<p class="mut"><b>Where the men live:</b> ' + Math.round(B.county.marion / B.known * 100) + '%' + n('county') + ' live in Marion County (' + B.county.marion + ' of ' + B.known + '). Grant target: ' + B.grant.county + '%.</p>'; };
    else if (B) WHERE = function () { return '<p class="mut"><b>Where the men live:</b> ' + NT + '. ' + ((co || {}).id === 'c1' ? 'Men give their city, state, county and ZIP code at sign-up starting with the next cohort.' : 'It fills in as men set up their profiles.') + '</p>'; };
    var p3 = '<section class="pg' + (geo ? ' hasgeo' : '') + '"><span class="k">At a glance</span><h2>' + h2 + '</h2><div class="four">' +
      stat(done && (S.over || S.done > 0), fin + '%', 'fin', 'finished the program' + (done ? ' (' + S.done + ' of ' + men + ')' : '') + ', at least ' + need + ' of ' + tot + ' days' + (B ? '. <b>Grant target: ' + B.grant.done + '%</b>' : '')) +
      stat(cp.rate != null, cp.rate + '%', 'att', 'average attendance across ' + (any ? pl(held.length, 'session', 'sessions') : 'all sessions')) +
      stat(any && im.contactHours > 0, im.contactHours, 'hrs', 'contact hours of in-person training') +
      stat(any && (S && S.over || c.earned > 0), c.earned, 'cred', 'earned the BMAI credential' + (any && men ? ' (of ' + men + ')' : '')) + '</div>' +
      '<div class="dark">' + (r.np && r.np.nps != null ? '<b>' + sg(r.np.nps) + n('nps') + '</b><p>Net Promoter Score, on a scale from -100 to +100. It shows how likely the men are to recommend the program.</p>' : '<p><span class="nt">' + NT + '.</span> Net Promoter Score comes from the first User Reviews.</p>') + '</div>' + (any && !geo ? '<p class="mut">' + im.trained + ' of ' + men + ' men came to at least one day.</p>' : '') + WHERE() + foot(3) + '</section>';
    var ah = !any ? 'Attendance by session' : held.length === 1 ? 'Attendance was ' + f.pct + '% on ' + short(f.label) : f.pct === l.pct ? 'Attendance held at ' + l.pct + '% from ' + short(f.label) + ' to ' + short(l.label) : 'Attendance went from ' + f.pct + '% on ' + short(f.label) + ' to ' + l.pct + '% on ' + short(l.label);
    var cf = r.conf || {}, both = cf.now != null && cf.before != null, ch = !both ? 'Confidence, before and after' : 'Confidence ' + (cf.now > cf.before ? 'rose' : cf.now < cf.before ? 'went' : 'stayed') + (cf.now === cf.before ? ' at ' + cf.now : ' from ' + cf.before + ' to ' + cf.now) + ' out of 5';
    var hb = function (t, v, cls) { return '<span>' + t + '</span><i><u class="' + cls + '" style="width:' + v / 5 * 100 + '%"></u></i><b>' + v + '</b>'; };
    var p4 = '<section class="pg"><span class="k">Showing up</span><h3>' + ah + (any ? n('att') : '') + '</h3><div class="vb" role="img" aria-label="' + e(days.map(function (d) { return short(d.label) + ': ' + (d.marked ? d.pct + ' percent' : NT); }).join(', ')) + '">' + days.map(function (d) { return d.marked ? '<div><span>' + d.pct + '%</span><i style="height:' + Math.round(d.pct * 2.3) + 'px"></i></div>' : '<div><span class="no">' + NT + '</span></div>'; }).join('') + '</div><div class="vl">' + days.map(function (d) { return '<span><b>' + e(short(d.label)) + '</b>' + e(date(d.label)) + '</span>'; }).join('') + '</div>' +
      '<h3 style="margin-top:12px">' + ch + (both ? n('conf') : '') + '</h3>' + (both ? '<div class="hb">' + hb('Before', cf.before, 'bf') + hb('Right now', cf.now, '') + '</div><p class="mut">The question: “How confident are you using AI tools for real work?” Averages from ' + pl(r.n, 'User Review', 'User Reviews') + '.</p>' : '<p class="nt">' + NT + '. It comes from the User Reviews.</p>') + foot(4) + '</section>';

    /* 3. proof of progress */
    var g3 = [[c.labs > 0, c.labs, 'labs', 'lab builds finished'], [c.proof > 0, c.proof + '<small> of ' + c.proofTotal + '</small>', 'pp', 'Proof Packet pieces approved'], [c.cert > 0, c.cert, 'goog', 'Google AI ' + (c.cert === 1 ? 'certificate' : 'certificates') + ' earned']], bl = B ? B.builds : [];
    var rows = B && S ? grantRows(B, r, S) : [], p5 = '<section class="pg"><span class="k">Practice and proof</span><h2>' + (c.proof > 0 ? 'They built it, and a facilitator signed off.' : 'What the men build and earn') + '</h2><div class="three">' + g3.map(function (x) { return '<div>' + (x[0] ? '<b>' + x[1] + n(x[2]) + '</b>' : '<b class="nt">' + NT + '</b>') + '<span>' + x[3] + '</span></div>'; }).join('') + '</div>' +
      (rows.length ? '<table><thead><tr><th scope="col">Grant outcome</th><th scope="col">Result</th><th scope="col">Target' + n('grant') + '</th></tr></thead><tbody>' + rows.map(function (x, i) { return (x.m && !rows[i - 1].m ? '<tr class="grp"><th colspan="3" scope="colgroup">Within 12 months of graduation</th></tr>' : '') + '<tr><th scope="row">' + x.t + (x.v || x.k === 'later' ? n(x.k) : '') + '</th><td' + (x.v ? '' : ' class="nt"') + '>' + (x.v ? x.v.replace(/ (\(.*)/, ' <small>$1</small>') : NT) + '</td><td class="tg">' + x.gt + '</td></tr>'; }).join('') + '</tbody></table>' : '') +
      '<h3>What they built' + (bl.length ? '' : ' with') + '</h3>' + (bl.length ? '<ul class="blt">' + bl.slice(0, 2).map(function (x) { return '<li><b>' + e(x.n) + '.</b> ' + e(fdCut(x.w)) + n('built') + '</li>'; }).join('') + '</ul>' : '') + (T && T.builds ? '<p class="tl">' + e(fdBuilt(T, bl.length ? '' : fdThemes((co || {}).id, D.themes))) + n('tools') + ' Tools used most: ' + T.tools.slice(0, 5).map(function (x) { return '<b>' + e(x.tool) + '</b>&nbsp;' + x.n; }).join(', ') + '.</p>' : '<p class="nt">' + NT + '. This fills in as the men save their builds.</p>') + foot(5) + '</section>';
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
    if (S && S.promoDue) recs.push('<b>Check in with each man at 3, 6 and 12 months.</b><small>Ask about jobs, raises, added duties and AI training.' + (B ? ' The first check-in is due ' + e(B.first) + '.' : '') + n('later') + '</small>');
    var W = ['', 'One step', 'Two steps', 'Three steps'], nw = /^([A-Z][a-z]{2})[a-z]* (\d{4})$/.exec(val('nextwhen')), nx = nw && val('dates').indexOf(nw[1]) >= 0 ? val('dates') + (val('dates').indexOf(nw[2]) < 0 ? ', ' + nw[2] : '') : [val('nextwhen'), val('dates')].filter(Boolean).join(', '), seats = val('seats'), who = val('contact'), mail = val('email');
    var p7 = '<section class="pg"><span class="k">What’s next</span><h2>' + (recs.length ? W[recs.length] + ' we recommend from here' : 'Next steps come from the men’s reviews') + '</h2>' + (recs.length ? '<ol class="rec">' + recs.map(function (x, i) { return '<li><b>' + (i + 1) + '</b><span>' + x + '</span></li>'; }).join('') + '</ol>' : '<p class="nt">' + NT + '. Recommendations fill in after the first User Reviews.</p>') +
      (nx ? '<div class="box"><b>Next cohort:</b> ' + e(nx) + (seats ? '. ' + e(seats) + ' open ' + (seats === '1' ? 'seat' : 'seats') : '') + '.</div>' : '') + (who || mail ? '<div class="fn" style="margin-top:auto"><span>Questions about this report? Contact ' + e([who, mail].filter(Boolean).join(', ')) + '.</span></div>' : '') + foot(7).replace('class="ft"', 'class="ft"' + (who || mail ? ' style="margin-top:0"' : '')) + '</section>';
    var p8 = '<section class="pg"><span class="k">Source notes</span><h3>Where each number came from</h3>' + (used.length ? '<ol class="src">' + used.map(function (k, i) { return '<li id="s' + (i + 1) + '"><i>' + (i + 1) + '</i><span><b>' + SRC[k][0] + '</b> ' + SRC[k][1] + '</span></li>'; }).join('') + '</ol>' : '<p class="nt">No results yet, so there are no sources to list.</p>') + '<p class="mut" style="font-size:13.33px;line-height:19px">Participant names are left out of this report. Numbers as of ' + today + '.</p>' + foot(8, 1) + '</section>';

    out.innerHTML = [[p1, p2], [p3, p4], [p5, p6], [p7, p8]].map(function (x, i) { return '<div class="sp" data-i="' + i + '" role="group" aria-label="' + NAMES[i] + '">' + x.join('') + '</div>'; }).join('');
    todo.hidden = !left.length && any; todo.innerHTML = (any ? '' : '<b>' + e((co || {}).name || 'This cohort') + ' has not met yet</b> Most of this report says “' + NT + '” until attendance is taken on Day 1.') + (left.length && any ? '<b>Before you send it</b> Add ' + left.join(', ').replace(/, ([^,]*)$/, left.length > 2 ? ', and $1' : ' and $1') + ' in Edit Details. Blank parts are left out of the report.' : '');
    [].forEach.call(out.querySelectorAll('[data-sw]'), function (b) { b.onclick = function () { var s = +b.getAttribute('data-sw'), i = pick[s]; do { i = (i + 1) % Q.length; } while (pick.indexOf(i) >= 0); pick[s] = i; ppStore(qk, JSON.stringify(pick.map(function (j) { return Q[j].q; }))); paint(r, cl, S, T, B); var again = out.querySelector('[data-sw="' + s + '"]'); if (again) again.focus(); }; });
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
