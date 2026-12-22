/* BMAI Proof Packet: shared settings and helpers */
var PP_API = 'https://script.google.com/macros/s/AKfycbw6P8x4tDr6NBC34pXgy-E64o-nuPpNptV7XxCzabeIgaeL9UXkw-1ILmgoF2gSCzwE3Q/exec';
var PP_SITE_ROOT = 'https://bmai.knowmark.io';
var PP_TOOLS = ['ChatGPT', 'Claude', 'Gemini', 'Copilot', 'Muse', 'Perplexity', 'NotebookLM', 'Grok', 'Canva AI', 'Google AI Studio', 'Lovable', 'Replit'];
var PP_PIECES = [
  { k: 'build', name: 'My strongest build', hint: 'What it is and the problem it solves, in one line.',
    proof: 'Proof (optional): a screenshot, document or short video of it working',
    help: 'Pick the one thing you made in BMAI you would show a hiring manager first. Name it, then say who it helps and how.',
    fields: [['title', 'What is it called?', 'text'], ['problem', 'What problem does it solve, and for whom? One line.', 'area'], ['link', 'Link to it (optional)', 'url']] },
  { k: 'workflow', name: 'A workflow I automated', hint: 'What it took before, and what it takes now.',
    proof: 'Proof (optional): before and after screenshots, or the template itself',
    help: 'Choose a task you do every week. Write how long it took before AI, then how long it takes now and what the AI does.',
    fields: [['before', 'Before: what did this task take? Time, steps, hassle.', 'area'], ['after', 'Now: what does it take with AI?', 'area'], ['link', 'Link to the template or prompt (optional)', 'url']] },
  { k: 'judgment', name: 'A judgment call', hint: 'Something AI got wrong that you caught, and how.',
    proof: 'Proof: a screenshot of what AI said, next to the source that showed it was wrong',
    help: 'Your proof is the catch itself: a screenshot of the AI answer and the source you checked it against (or a share link to the chat). Lab 2.4 is a great place to find one.',
    links: [['Lab 2.4: Put the characters on trial', '?v=lab24']],
    fields: [['wrong', 'What did AI get wrong?', 'area'], ['caught', 'How did you catch it? Which VERIFY step?', 'area'], ['chat', 'Share link to the AI chat (optional)', 'url']] },
  { k: 'rules', name: 'My five rules for AI', hint: 'Your rules from page 16 of your workbook, sharpened after Saturday.',
    help: 'Open your workbook to page 16. Rewrite each rule so a new coworker could follow it without asking you.',
    fields: [['r1', 'What I will never paste', 'text'], ['r2', 'What I always check', 'text'], ['r3', 'What I always disclose', 'text'], ['r4', 'When I stop and ask a human', 'text'], ['r5', 'What I do when AI gets it wrong', 'text']] },
  { k: 'builds', name: 'What I built, and what I learned', hint: 'Apps, sites or tools you made during the program, each with a short reflection.', custom: 'builds',
    help: 'Add each build in its own box. Pick every AI tool you used, so we can see which tools BMAI men use most.',
    fields: [['n1','Build 1: what is it called?','text'], ['l1','Build 1: link','url'], ['w1','Build 1: what does it do, and for whom?','area'], ['u1','Build 1: which AI tool(s)?','text'], ['o1','Build 1: other tool','text'], ['d1','Build 1: what would you do differently?','text'], ['k1','Build 1: my own work, no private information','text'], ['n2','Build 2: what is it called?','text'], ['l2','Build 2: link','url'], ['w2','Build 2: what does it do, and for whom?','area'], ['u2','Build 2: which AI tool(s)?','text'], ['o2','Build 2: other tool','text'], ['d2','Build 2: what would you do differently?','text'], ['k2','Build 2: my own work, no private information','text'], ['n3','Build 3: what is it called?','text'], ['l3','Build 3: link','url'], ['w3','Build 3: what does it do, and for whom?','area'], ['u3','Build 3: which AI tool(s)?','text'], ['o3','Build 3: other tool','text'], ['d3','Build 3: what would you do differently?','text'], ['k3','Build 3: my own work, no private information','text'], ['n4','Build 4: what is it called?','text'], ['l4','Build 4: link','url'], ['w4','Build 4: what does it do, and for whom?','area'], ['u4','Build 4: which AI tool(s)?','text'], ['o4','Build 4: other tool','text'], ['d4','Build 4: what would you do differently?','text'], ['k4','Build 4: my own work, no private information','text'], ['n5','Build 5: what is it called?','text'], ['l5','Build 5: link','url'], ['w5','Build 5: what does it do, and for whom?','area'], ['u5','Build 5: which AI tool(s)?','text'], ['o5','Build 5: other tool','text'], ['d5','Build 5: what would you do differently?','text'], ['k5','Build 5: my own work, no private information','text']] },
  { k: 'pitch', name: 'My AI elevator pitch', hint: 'Sixty seconds on who you are and how you use AI with intention.',
    proof: 'Video (optional): record yourself on your phone and upload it here',
    help: 'Write it, say it out loud three times, then record it. Julius and Raymond score this one live on Saturday, Dec 19.',
    fields: [['pitch', 'Your 60-second pitch, written out (about 150 words)', 'area'], ['video', 'Video link (optional, or upload a short video below)', 'url']] },
  { k: 'counts', name: 'Why it counts', hint: 'Your badge link and your Google certificate progress.',
    proof: 'Optional: a screenshot of your Coursera progress, only if you have no certificate link yet',
    help: 'Your links are your proof. No upload is required for this piece.',
    links: [['Google AI Professional Certificate on Coursera', 'https://www.coursera.org/professional-certificates/google-ai'], ['Find your certificate links', 'https://www.coursera.org/accomplishments']],
    fields: [['google', 'Google AI Professional Certificate: courses finished so far (0 to 8)', 'text'], ['cert', 'Google certificate link (when you earn it)', 'url'], ['badge', 'BMAI badge link (added at graduation)', 'url']] },
  { k: 'cast', name: 'My cast', hint: 'Which tool plays each role for you, and why you chose it.', custom: 'cast',
    help: 'Finish Lab 2.4 and your cast fills in here for you. You can still change it before you submit.',
    links: [['Lab 2.3: Meet the characters', '?v=lab23'], ['Lab 2.4: Put the characters on trial', '?v=lab24']],
    fields: [['t1', 'The All-Rounder: my tool', 'text'], ['w1', 'The All-Rounder: why', 'text'], ['t2', 'The Editor: my tool', 'text'], ['w2', 'The Editor: why', 'text'], ['t3', 'The Researcher: my tool', 'text'], ['w3', 'The Researcher: why', 'text'], ['t4', 'The Office Assistant: my tool', 'text'], ['w4', 'The Office Assistant: why', 'text']] }
];
var PP_STATUS = {
  todo: ['To do', '#eeeae3', '#545455', '#eeeae3', '#545455'],
  draft: ['Draft', '#eeeae3', '#3a3530', '#c9c2b6', '#14110f'],
  submitted: ['In review', '#fff3cc', '#5c4300', '#ffbb00', '#14110f'],
  changes: ['Changes asked', '#f6dcdc', '#4a2023', '#4a2023', '#ffffff'],
  approved: ['Approved', '#d8efe8', '#0b4f41', '#0f6b58', '#ffffff']
};
/* Which cohort a facilitator is working in. A link with ?co= wins, then the last one picked on this device. Empty means the current cohort.
   Learner pages only use it when the link itself carries ?co= (a facilitator's learner view). */
var PP_CO = (function () {
  var q = '', learner = /packet\.html$/.test(location.pathname);
  try { var u = new URLSearchParams(location.search); q = u.get('co') || ''; if (!q && !learner && (u.get('m') || u.get('tab'))) q = 'c1'; } catch (e) {}
  if (!/^c\d{1,3}$/.test(q)) q = '';
  try { if (learner) { if (q) sessionStorage.setItem('ppCoL', q); else q = sessionStorage.getItem('ppCoL') || ''; } } catch (e) {}
  return q || (learner ? '' : ppStore('ppCo') || '');
})();
function ppBody(fn, args) {
  var b = { fn: fn, args: args || [] }, learner = /packet\.html$/.test(location.pathname);
  if (PP_CO && (learner || (/^sig(Info|Save)$/.test(fn) && /[?&]co=c\d/.test(location.search)) || /^(a[A-Z]|hdA[A-Z])/.test(fn) || (fn === 'sendLink' && /review\.html$/.test(location.pathname)))) b.co = PP_CO;
  return JSON.stringify(b);
}
/* Dates and labels for the cohort on screen. c is one entry from aCoList; Cohort 1 keeps its own wording. */
function ppCoText(c) {
  var t = { cohort: 'December cohort', full: 'December 2026 cohort', span: 'Dec 12 to Dec 20, 2026', r1End: Date.UTC(2026, 11, 20, 14, 30), r1: 'Sun, Dec 20', closes: 'Sat, Jan 16', selfOpen: true, selfOpens: 'Fri, Dec 18' };
  if (!c || c.id === 'c1' || !c.days || !c.days.length) return t;
  var at = function (d, n) { var x = new Date(d + 'T14:30:00Z'); x.setUTCDate(x.getUTCDate() + (n || 0)); return x; };
  var f = function (x, o) { o.timeZone = 'UTC'; return x.toLocaleDateString('en-US', o); }, s = { weekday: 'short', month: 'short', day: 'numeric' }, m = { month: 'short', day: 'numeric' };
  var D = c.days, last = D[D.length - 1], open = at(last);
  return { cohort: c.name, full: c.name + ', ' + f(at(D[0]), { month: 'long', year: 'numeric' }), span: f(at(D[0]), m) + ' to ' + f(at(last), m) + ', ' + last.slice(0, 4), r1End: at(last).getTime(), r1: f(at(last), s),
    closes: f(at(last, 14), s), selfOpen: Date.now() >= new Date(open.toISOString().slice(0, 10) + 'T05:00:00Z').getTime(), selfOpens: f(open, s) };
}
function ppCoKey(k) { return PP_CO && PP_CO !== 'c1' ? k + ':' + PP_CO : k; }
function ppCall(fn, args) {
  return fetch(PP_API, { method: 'POST', credentials: 'omit', body: ppBody(fn, args) })
    .then(function (r) { return r.json(); })
    .then(function (j) { if (!j.ok) throw new Error(j.e || 'Something went wrong'); return j.r; });
}
function ppEsc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
function ppStore(k, v) { try { if (v === undefined) return localStorage.getItem(k); if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v); } catch (e) { return null; } }
function ppDownload(f) {
  var bin = atob(f.b64), u8 = new Uint8Array(bin.length);
  for (var i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
  var url = URL.createObjectURL(new Blob([u8], { type: f.mime }));
  var a = document.createElement('a'); a.href = url; a.target = '_blank'; a.rel = 'noopener';
  if (!/^image\/|pdf$/.test(f.mime)) a.download = f.name;
  document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(url); }, 60000);
}
/* Google certificate progress for packets, decks and prompts: 0 or blank reads as in progress. */
function ppGoogleLine(v) { var n = parseInt(v, 10); return n >= 8 ? 'all 8 courses finished' : n > 0 ? n + ' of 8 courses finished' : 'in progress'; }
