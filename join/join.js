/* BMAI setup form. One page for every cohort: the address says which one (/join/cohort-2). */
(function () {
  var main = document.getElementById('m'), q = new URLSearchParams(location.search), slug = (/\/join\/(cohort-\d{1,3})/.exec(location.pathname) || [])[1] || q.get('c') || '', I = null, N = 0, SENT = false;
  var KEY = 'bmaiJoin:' + slug, D = { reach: 'Text', r: {}, care: {}, ec: {} }, E = ppEsc;
  try { Object.assign(D, JSON.parse(sessionStorage.getItem(KEY) || '{}')); } catch (e) {}
  var keep = function () { try { var c = JSON.parse(JSON.stringify(D)); delete c.care; delete c.ec; delete c.commit; delete c.cant; delete c.why; sessionStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {} };
  var val = function (p) { return p.split('.').reduce(function (o, k) { return o ? o[k] : undefined; }, D); };
  var put = function (p, v) { var a = p.split('.'), k = a.pop(), o = a.reduce(function (x, y) { return x[y] = x[y] || {}; }, D); o[k] = v; keep(); };
  var inp = function (id, label, type, more, note) { return '<div><label for="' + id + '">' + label + (note ? ' <span>' + note + '</span>' : '') + '</label><input id="' + id + '" data-k="' + id + '" type="' + (type || 'text') + '" value="' + E(val(id) || '') + '" ' + (more || '') + '></div>'; };
  var area = function (id, label, ph, max) { return '<div><label for="' + id + '">' + label + '</label><textarea id="' + id + '" data-k="' + id + '" maxlength="' + max + '" placeholder="' + E(ph || '') + '">' + E(val(id) || '') + '</textarea></div>'; };
  var pick = function (id, title, opts, cols, note) { var cur = val(id); return '<fieldset><legend>' + title + (note ? ' <span>' + note + '</span>' : '') + '</legend><div class="opts" style="grid-template-columns:repeat(' + (cols || opts.length) + ',1fr)">' + opts.map(function (o) { return '<label><input type="radio" name="' + id + '" data-k="' + id + '" value="' + o[0] + '"' + (String(cur) === String(o[0]) ? ' checked' : '') + '><b>' + o[1] + '</b></label>'; }).join('') + '</div></fieldset>'; };
  var check = function (id, text) { return '<label class="ck"><input type="checkbox" data-k="' + id + '"' + (val(id) ? ' checked' : '') + '><b>' + text + '</b></label>'; };
  /* Sample certificates from the Day 4 slides, with his own name on them. */
  var full = function () { return ((D.first || '') + ' ' + (D.last || '')).trim() || 'Your Name Here'; };
  var samp = function (k) {
    var n = full(), z = function (big, wide) { return Math.min(big, wide / (n.length * .6)).toFixed(2) + 'cqw'; };
    return k === 'goog' ? '<div class="mk gm" aria-hidden="true"><small>Professional Certificate</small><strong>Google AI Professional Certificate</strong><em>Awarded to</em><b style="font-size:' + z(6.6, 88) + '">' + E(n) + '</b><span>8 courses completed<br>Issued on Coursera</span><i>\u2713</i></div>' :
      '<div class="mk"><img src="/join/cert-' + k + '.jpg" width="792" height="612" alt="Sample ' + (k === 'comp' ? 'Certificate of Completion' : 'BMAI credential certificate with the AI-Ready Professional badge') + '"><b style="font-size:' + z(5.1, 57) + '" aria-hidden="true">' + E(n) + '</b></div>';
  };
  var got = function (k, t, h) { return '<div class="card got">' + samp(k) + '<div><b>' + t + '</b>' + h + '</div></div>'; };
  var QK = [1, 2, 3, 4, 6];
  var STEPS = [
    { n: 'You', h: function () { return '<h1 tabindex="-1">Welcome, brother. Let\u2019s get you ready.</h1><p>About six minutes. Have your phone number and shirt size ready.</p><div class="two">' + inp('first', 'First name', 'text', 'autocomplete="given-name" maxlength="40"') + inp('last', 'Last name', 'text', 'autocomplete="family-name" maxlength="40"') + '</div><div class="cert"><small>Your certificate will read</small><strong id="cert"></strong><small>AI-Ready Professional</small></div>' + inp('call', 'What should we call you?', 'text', 'autocomplete="nickname" maxlength="40"', '(optional)') + '<div class="hp" aria-hidden="true"><label for="website">Website</label><input id="website" data-k="website" type="text" tabindex="-1" autocomplete="off"></div>'; },
      c: function () { return !D.first || !D.last ? 'Add your first and last name.' : ''; } },
    { n: 'Reach you', h: function () { return '<h1 tabindex="-1">How do we reach you?</h1>' + inp('email', 'Email', 'email', 'autocomplete="email" maxlength="120"') + '<p class="soft">Your hub link comes to this address, so use one you check.</p>' + inp('phone', 'Mobile phone', 'tel', 'autocomplete="tel" maxlength="24"') + pick('reach', 'Best way to reach you', [['Text', 'Text'], ['Call', 'Call'], ['Email', 'Email']]) + '<div class="card" style="display:flex;flex-direction:column;gap:12px"><b>Who should we call in an emergency? <span style="font-weight:400;color:#45413c">(optional)</span></b>' + inp('ec.n', 'Name', 'text', 'maxlength="60" autocomplete="off"') + inp('ec.p', 'Phone', 'tel', 'maxlength="24" autocomplete="off"') + '</div>'; },
      c: function () { var p = function (v) { return String(v || '').replace(/\D/g, '').length; }; return !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(D.email || '') ? 'Check your email address.' : p(D.phone) < 10 ? 'Your phone number needs 10 digits.' : D.ec.p && p(D.ec.p) < 10 ? 'Your emergency contact\u2019s phone needs 10 digits.' : ''; } },
    { n: 'Day One', h: function () { return '<h1 tabindex="-1">What should we have ready?</h1>' + pick('shirt', 'Shirt size', I.shirts.map(function (s) { return [s, s]; }), 4) + pick('laptop', 'A laptop for all ' + I.total + ' days', [['own', 'I\u2019ll bring mine'], ['need', 'I need one']]) + pick('comfort', 'Are you comfortable on a laptop?', [['yes', 'Yes'], ['some', 'Somewhat'], ['no', 'Not yet']]); },
      c: function () { return !D.shirt ? 'Pick a shirt size.' : !D.laptop ? 'Tell us about a laptop.' : !D.comfort ? 'Tell us how comfortable you are on a laptop.' : ''; } },
    { n: 'Taking care of you', h: function () { return '<h1 tabindex="-1">Help us take care of you.</h1><p>Skip anything you don\u2019t want to share. Only the lead facilitator can open these answers in the hub. They pass on just what the team needs to feed you and keep you safe. They\u2019re deleted 30 days after the program.</p>' + inp('care.food', 'Food needs or allergies', 'text', 'maxlength="300" autocomplete="off"') + inp('care.room', 'Anything that would make the room easier for you?', 'text', 'maxlength="300" autocomplete="off"') + inp('care.plan', 'Is there anything we should plan around during the day?', 'text', 'maxlength="300" autocomplete="off" placeholder="For example, a time you need to step away"') + inp('care.health', 'Anything about your health we should know to keep you safe?', 'text', 'maxlength="300" autocomplete="off"'); }, c: function () { return ''; } },
    { n: 'Where you are today', h: function () { return '<h1 tabindex="-1">Where are you today?</h1><p>There\u2019s no wrong answer. We use this to pair you well. On Day ' + I.total + ' you\u2019ll see how far you\u2019ve come.</p><p style="font-size:14px;color:#45413c">1 Not yet | 2 Getting there | 3 Solid | 4 Strong</p>' + QK.map(function (k) { return '<div class="card">' + pick('r.' + k, I.q[k], [[1, '1'], [2, '2'], [3, '3'], [4, '4']]) + '</div>'; }).join(''); },
      c: function () { return QK.some(function (k) { return !D.r[k]; }) ? 'Answer all five. A 1 is a fine answer.' : ''; } },
    { n: 'One prompt', h: function () { return '<h1 tabindex="-1">Try one now</h1>' + area('prompt', 'Write a prompt you could use at work this week', 'Type it just like you\u2019d type it into an AI tool', 1500) + '<p class="soft"><b>Why we ask:</b> it shows us where you\u2019re starting, so we can pair you well. On Day ' + I.total + ' you\u2019ll look back and see how far you\u2019ve come. Never used AI? Write what you\u2019d want it to do. Please leave out private information.</p>'; },
      c: function () { return String(D.prompt || '').trim().length < 5 ? 'Write one prompt before you go on. A short one is fine.' : ''; } },
    { n: 'Your goal', h: function () { return '<h1 tabindex="-1">What do you want to walk out with?</h1>' + area('goal', 'Name one thing', 'One or two sentences is plenty.', 400) + pick('photo', 'May we use photos and video of you?', [['yes', 'Yes'], ['group', 'Group shots only'], ['no', 'No']]) + check('dir', '<span><strong>List me in the Cohort Directory</strong><br>Your name, phone and email, so the brothers can reach you. You can turn this off any time.</span>'); },
      c: function () { return !String(D.goal || '').trim() ? 'Name one thing you want to walk out with.' : !D.photo ? 'Answer the photo question.' : ''; } },
    { n: 'What it takes', h: function () { return '<h1 tabindex="-1">What it takes</h1><p>Three certificates you can earn. These are samples with your name on them.</p>' +
        got('comp', '1. Certificate of Completion', '<p>Be here at least ' + I.need + ' of ' + I.total + ' days: ' + I.days.map(E).join('; ') + '.</p>') +
        got('cred', '2. BMAI credential and badge', '<ul><li>Earn your Certificate of Completion</li><li>Get all 8 Proof Packet pieces approved</li><li>Finish your self-check on Day ' + I.total + ', so a facilitator can score it</li></ul>') +
        got('goog', '3. Google AI Professional Certificate', '<p>This one is separate. We enroll together on Day 2. Finish all eight courses by ' + E(I.google) + '. Don\u2019t start a trial or enter a card before Day 2.</p>') + '<p>None of these promises a job.</p>' + check('commit', 'I\u2019m in for all ' + I.total + ' days and the week between') + check('cant', 'I may not be able to meet all of these') +
        '<div id="whybox"' + (D.cant ? '' : ' hidden') + '>' + area('why', 'What might get in the way?', 'For example, a day you\u2019ll miss or have to leave early', 400) + '<p class="soft">Required. Only the lead facilitator sees this. It helps us plan with you.</p></div>'; },
      c: function () { return D.cant ? (String(D.why || '').trim().length < 5 ? 'Tell us what might get in the way.' : '') : !D.commit ? 'Check one of the two boxes.' : ''; } }
  ];
  function draw(focus, msg) {
    var s = STEPS[N], last = N === STEPS.length - 1;
    main.innerHTML = (I.preview ? '<div class="pv">Preview for the lead facilitator. Nothing you type is saved.</div>' : '') + '<div><div class="st"><span>' + s.n + '</span><span>' + (N + 1) + ' of ' + STEPS.length + '</span></div><div class="bar" style="margin-top:6px"><i style="width:' + ((N + 1) / STEPS.length * 100) + '%"></i></div></div><form id="f" novalidate style="display:flex;flex-direction:column;gap:16px">' + s.h() + '<div id="e" role="alert">' + (msg ? '<div class="err">' + E(msg) + '</div>' : '') + '</div><div class="nav">' + (N ? '<button class="b" type="button" id="bk">Back</button>' : '') + '<button type="submit" id="nx">' + (last ? 'Finish' : 'Next') + '</button></div></form>';
    var cert = function () { var c = document.getElementById('cert'); if (c) c.textContent = ((D.first || '') + ' ' + (D.last || '')).trim() || 'Your name here'; }; cert();
    main.oninput = main.onchange = function (e) { var k = e.target.getAttribute && e.target.getAttribute('data-k'); if (!k) return; put(k, e.target.type === 'checkbox' ? e.target.checked : e.target.value.trim ? (e.target.tagName === 'TEXTAREA' ? e.target.value : e.target.value.replace(/^\s+/, '')) : e.target.value); if (N === 0) cert(); };
    /* The two answers on the last step can't both be true. */
    [['commit', 'cant'], ['cant', 'commit']].forEach(function (p) { var a = main.querySelector('[data-k=' + p[0] + ']'), o = main.querySelector('[data-k=' + p[1] + ']'), w = document.getElementById('whybox'); if (a) a.addEventListener('change', function () { if (a.checked) { o.checked = false; put(p[1], false); } w.hidden = !main.querySelector('[data-k=cant]').checked; if (p[0] === 'cant' && a.checked) document.getElementById('why').focus(); }); });
    var b = document.getElementById('bk'); if (b) b.onclick = function () { N--; draw(1); };
    document.getElementById('f').onsubmit = function (e) {
      e.preventDefault(); var m = s.c(); if (m) { document.getElementById('e').innerHTML = '<div class="err">' + E(m) + '</div>'; return; }
      if (!last) { N++; return draw(1); } if (SENT) return;
      if (I.preview) return finish();
      SENT = true; var n = document.getElementById('nx'); n.disabled = true; n.textContent = 'Sending...';
      ppCall('jnSend', [slug, D]).then(finish, function (x) { SENT = false; n.disabled = false; n.textContent = 'Finish'; document.getElementById('e').innerHTML = '<div class="err">' + E(x.message === 'Failed to fetch' ? 'You\u2019re offline. Your answers are still here, so try again in a minute.' : x.message) + '</div>'; });
    };
    if (focus) { scrollTo(0, 0); var h = main.querySelector('h1'); if (h) h.focus({ preventScroll: true }); }
  }
  function finish() {
    try { sessionStorage.removeItem(KEY); } catch (e) {}
    var c = E(D.call || D.first || 'brother'); D = { r: {}, care: {}, ec: {} };
    main.innerHTML = (I.preview ? '<div class="pv">Preview: nothing was saved or sent.</div>' : '') + '<div class="ok"><h1 tabindex="-1">We have it, ' + c + '.</h1><p>Watch your email. Once the lead facilitator approves you, your personal hub link arrives there. Check your spam folder too.</p></div><div class="card"><b>' + E(I.first) + '</b><p>' + (I.doors ? 'Doors open at ' + E(I.doors) + '. ' : '') + (I.start ? 'We start at ' + E(I.start) + '. ' : '') + (I.venue ? E(I.venue) + (I.address ? ', ' + E(I.address) : '') + '. ' : '') + 'Bring your laptop if you have one, and your charger.</p></div><p>Sent one before? We keep your first form. To change an answer, tell your facilitator.</p>';
    scrollTo(0, 0); main.querySelector('h1').focus({ preventScroll: true });
  }
  function note(t, p) { main.innerHTML = '<h1>' + E(t) + '</h1><p>' + E(p) + '</p>'; }
  if (!slug) return note('This link isn\u2019t complete.', 'Ask the person who sent it for the full link.');
  ppCall('jnInfo', [slug, ppStore('ppK') || '']).then(function (r) {
    I = r; document.getElementById('tag').textContent = r.name;
    if (r.state === 'open' || r.preview) return draw(0);
    if (r.state === 'over') return note('This cohort has already met.', 'Ask the person who sent the link about the next one.');
    note('You\u2019re early.', r.opens ? 'This form opens ' + r.opens + '. Come back to this same link then.' : 'This form isn\u2019t open yet. Come back to this same link soon.');
  }).catch(function (e) { note('We couldn\u2019t open your form.', e.message === 'Failed to fetch' ? 'Check your connection, then reload the page.' : e.message); });
})();
