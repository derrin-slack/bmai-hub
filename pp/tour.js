/* BMAI Hub, facilitator tour. Runs once by itself on the dashboard, and again from "Take the tour".
   Uses globals from review.html and menu.js: WHO, TAB, PP_CO, ppStore, render, roLead, mgOk, navPhone, navShow, navClose.
   To change the tour, edit tourSteps(). A step is skipped when the part it points at is not on this person's screen. */
var TOUR = [], TI = -1;
function tourSteps() {
  var lead = roLead(), ph = navPhone(), go = function (k) { return '#rail [data-nav="' + k + '"]'; };
  return [
    { t: ph ? '#navbtn' : '#rail', h: 'Your new menu', p: (ph ? 'Tap Menu to see every page, sorted into six groups.' : 'Every page lives here, in six groups. Point at a group, or tap it, to see its pages.') + ' A gold number means something is waiting for you. Cards at the bottom of each page take you back to the dashboard or on to the rest of that group.' },
    { t: '.cohsw', h: 'Check the cohort first', p: 'Everything on the page follows the cohort picked here. Make sure it is right before you approve, score or take attendance.' },
    { t: '#dcneeds', h: 'Start with what is waiting', p: 'Gold boxes need you. Tap one to go straight to that work. White boxes are caught up.' },
    { t: '#dpcard', h: 'Prep, teach, wrap up', p: 'This card changes with the clock: prep before the day, what is happening now while you teach, then wrap up. It opens the Day Plan, one list the whole team shares.' },
    { t: '#lgcard .lgh', h: 'Who, what, when and where', p: 'The next session\u2019s times, the place and who to call. See All opens the full sheet. It fills itself in from the Launch Wizard.' },
    { t: '#dcroom', h: 'In the room', p: 'On a program day, the tools you need in the room move to the top.' },
    { t: '#dcmen', h: 'Your men at a glance', p: 'See each man\u2019s days, Proof Packet and labs, or switch to the Leaderboard.' + (lead ? ' See All opens every column, with the certificate buttons.' : ' See All opens every column.') },
    { t: '#dcwatch', h: 'Who needs a call', p: 'Men who missed a day, went quiet or asked for help show up here. Text, Call and Email start a message for you.' },
    { t: '#dcscreens', h: lead ? 'Your presenter screens' : 'Session tools', p: lead ? 'One card for each day, always the newest version. The next session is marked.' : 'Your Release Notes and the review code for the men.' },
    { t: go('at'), h: 'Take attendance early', p: 'All four days are in one view. Mark everyone within the first 15 minutes, so someone can reach out to a man who is missing the same day.' },
    { t: go('pp'), h: 'Review Proof Packets daily', p: 'The oldest piece opens first. Approve it, or request a change with a short note, and the next one opens. The credential depends on all eight, so try to clear these before 8 PM.' },
    { t: go('su'), h: 'Answer questions', p: 'Every Get Help question lands here. Try to answer within 24 hours. Start from an answer you have sent before. Your reply goes to his email and shows in his hub.' },
    { t: go('rn'), h: 'Learn from every session', p: 'File your Release Notes within two days. Insights, just above, shows them beside what the men said. Show All puts it on one page.' },
    { t: go('mg'), h: 'See every email', p: 'Messages shows what the hub sends, who gets it and when. Edit, pause or write a new one here. Certificate signatures are in this group too.' },
    { t: go('lib:fac'), h: 'Find any file', p: 'The Library holds the workbooks, slides and print files, always the current version. Files open right here, with no Google account.' }
  ].filter(function (s) { return document.querySelector(s.t); }).map(function (s, i, all) { if (i === all.length - 1) s.x = 'Want this again? Tap <b>Take the tour</b> at the bottom of any page.'; return s; });
}
function tourKey() { return 'bmaiFacTour4:' + (PP_CO || 'c1') + ':' + (WHO ? (WHO.first + WHO.last) : ''); }
/* The dashboard loads in a moment, so wait for it, then start. Gives up quietly after about 20 seconds. */
function tourWhen(force, n) { if (TI >= 0 || TAB !== 'db' || (!force && ppStore(tourKey()))) return; if (document.getElementById('dcneeds') && (!PP_CO || PP_CO === 'c1' || document.getElementById('lgcard') || n > 12)) return tourGo(); if (n < 40) setTimeout(function () { tourWhen(force, n + 1); }, 500); }
function tourMaybe() { if (TI < 0 && WHO && TAB === 'db' && !ppStore(tourKey())) setTimeout(function () { tourWhen(false, 0); }, 600); }
function tourStart() { if (TI >= 0) return; if (TAB !== 'db') { TAB = 'db'; render(); } tourWhen(true, 0); }
function tourGo() { TOUR = tourSteps(); TI = 0; tourShow(); window.addEventListener('resize', tourPlace); window.addEventListener('scroll', tourPlace, { passive: true }); document.addEventListener('keydown', tourKeys); }
function tourEnd() { ppStore(tourKey(), String(Date.now())); TI = -1; var o = document.getElementById('tour'); if (o) o.remove(); navClose(); window.removeEventListener('resize', tourPlace); window.removeEventListener('scroll', tourPlace); document.removeEventListener('keydown', tourKeys); window.scrollTo(0, 0); }
function tourKeys(e) { if (e.key === 'Escape') tourEnd(); }
function tourShow() {
  var s = TOUR[TI], n = TI + 1, last = n === TOUR.length, o = document.getElementById('tour'); if (!o) { o = document.createElement('div'); o.id = 'tour'; document.body.appendChild(o); }
  o.innerHTML = '<div class="tspot" id="tspot"></div><div class="tcard" id="tcard" role="dialog" aria-modal="true" aria-labelledby="tth" aria-describedby="ttp"><div class="tcaret" id="tcaret"></div>' +
    '<div class="thead"><span class="tk" style="color:#0f6b58">Facilitator tour | ' + n + ' of ' + TOUR.length + '</span><span class="tdots">' + TOUR.map(function (_, i) { return '<span class="' + (i === TI ? 'on' : '') + '"></span>'; }).join('') + '</span></div>' +
    '<h2 id="tth">' + s.h + '</h2><p id="ttp">' + s.p + '</p>' + (s.x ? '<p class="tx">' + s.x + '</p>' : '') +
    '<div class="tbtns">' + (last ? '<span></span>' : '<button type="button" class="tskip" id="tskip">Skip tour</button>') + '<div class="tr">' + (TI > 0 ? '<button type="button" class="tback" id="tback">Back</button>' : '') + '<button type="button" class="tnext" id="tnext">' + (last ? 'Finish tour' : 'Next') + '</button></div></div></div>';
  document.getElementById('tnext').onclick = function () { if (last) tourEnd(); else { TI++; tourShow(); } };
  var bk = document.getElementById('tback'), sk = document.getElementById('tskip'); if (bk) bk.onclick = function () { TI--; tourShow(); }; if (sk) sk.onclick = tourEnd;
  navShow(s.t); var el = document.querySelector(s.t), inApp = el && el.closest('#app'), hh = document.querySelector('.hdr').offsetHeight;
  window.scrollTo(0, inApp ? Math.max(0, el.getBoundingClientRect().top + scrollY - hh - 20) : 0);
  tourPlace(); document.getElementById('tnext').focus({ preventScroll: true });
}
function tourPlace() {
  if (TI < 0) return; var el = document.querySelector(TOUR[TI].t), sp = document.getElementById('tspot'), c = document.getElementById('tcard'), ca = document.getElementById('tcaret'); if (!el || !sp) return;
  var r = el.getBoundingClientRect(), pad = 6, W = window.innerWidth, H = window.innerHeight, ph = W < 640, rail = !!el.closest('#rail') && !navPhone(), hh = document.querySelector('.hdr').offsetHeight;
  var L = Math.max(rail ? 2 : 4, r.left - pad), R = Math.min(W - 4, r.right + pad), T = Math.max(rail || el.closest('.hdr') ? 2 : hh + 4, r.top - pad), B = Math.min(H - 4, r.bottom + pad);
  sp.style.left = L + 'px'; sp.style.top = T + 'px'; sp.style.width = (R - L) + 'px'; sp.style.height = Math.max(0, B - T) + 'px';
  c.classList.toggle('sheet', ph); if (ph) { c.style.left = ''; c.style.top = ''; ca.style.display = 'none'; return; }
  var cw = Math.min(380, W - 28), ch, x, y; c.style.width = cw + 'px'; ch = c.offsetHeight || 240;
  if (rail) { x = (el.id === 'rail' ? r.right : el.closest('.rlp').getBoundingClientRect().right) + 22; y = Math.max(14, Math.min(el.id === 'rail' ? hh + 60 : r.top - 20, H - ch - 14)); ca.style.display = 'none'; }
  else { x = Math.max(14, Math.min(r.left - pad, W - cw - 14)); y = B + 18; var inside = y + ch > H - 10; if (inside) { y = H - ch - 24; x = W - cw - 24; } ca.style.display = inside ? 'none' : ''; ca.style.left = Math.max(18, r.left - x + 18) + 'px'; }
  c.style.left = x + 'px'; c.style.top = y + 'px';
}
