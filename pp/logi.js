/* BMAI Hub, facilitator dashboard: Cohort logistics, Heads up for today and Before Day One (Dec 30, 2026). Cohort 2 onward.
   Everything comes from the Launch Wizard, the setup forms and attendance. A blank answer never shows.
   Uses globals from review.html, pages.js, dash.js and team.js: app, K, TAB, DB, PP_CO, roMen, pgBtn, pgChip, ppCall, ppEsc, ppStore, bindRtabs. */
var LG = null, LGJ = null, LGC = '', LGX = false, LGCARE = false;
var LGDO = { onsite: 'Spending, building and weather calls', card: 'Coursera payments', lead: 'The room, the schedule, approvals', support: 'Time, attendance, first read of packets', coord: 'Supplies, food, communications', nav: 'Men who miss a day or need support', caller: 'Friendly calls between weekends', backup: 'Steps in if the lead can\u2019t' };
var LGART = '<svg width="92" height="70" viewBox="0 0 92 70" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="10" width="46" height="54" rx="5" fill="#fff" stroke="#14110f" stroke-width="2.5"/><rect x="21" y="5" width="20" height="10" rx="3" fill="#ffbb00" stroke="#14110f" stroke-width="2.5"/><path d="M17 27l3 3 5-6M17 41l3 3 5-6" stroke="#0f6b58" stroke-width="3"/><path d="M31 28h14M31 42h14M18 55h27" stroke="#c3bcb1" stroke-width="3"/><path d="M69 64c-9-12-14-18-14-26a14 14 0 0 1 28 0c0 8-5 14-14 26z" fill="#0f6b58" stroke="#14110f" stroke-width="2.5"/><circle cx="69" cy="38" r="5.5" fill="#ffbb00" stroke="#14110f" stroke-width="2.5"/></svg>';
function lgLoad() {
  if (LGC !== PP_CO) { LG = LGJ = null; LGC = PP_CO; LGCARE = false; } if (!PP_CO || PP_CO === 'c1') return;
  try { LGX = ppStore('bmaiLogi') === 'all'; } catch (e) {} var co = PP_CO, ok = function () { return TAB === 'db' && PP_CO === co; };
  ppCall('aLogi', [K]).then(function (r) { LG = r; if (ok()) lgFill(); }).catch(function () {});
  ppCall('aJoinList', [K]).then(function (r) { LGJ = r; if (ok()) lgFill(); }).catch(function () {});
}
function lgSec(t, b) { return '<section><h3>' + t + '</h3>' + b + '</section>'; }
function lgPhone(p) { return String(p || '').replace(/\D/g, '').slice(-10); }
function lgWho(L) {
  return '<ul class="lgwho">' + L.map(function (x) { var p = lgPhone(x.p); return '<li><div><b>' + ppEsc(x.n) + '</b><small><b>' + ppEsc(x.role) + '.</b> ' + LGDO[x.k] + '</small></div>' + (p.length === 10 ? '<a class="pgb sm" href="sms:' + p + '" aria-label="Text ' + ppEsc(x.n) + '">Text</a><a class="pgb sm" href="tel:' + p + '" aria-label="Call ' + ppEsc(x.n) + '">Call</a>' : '') + '</li>'; }).join('') + '</ul>';
}
function lgWhere(r) {
  var e = ppEsc, m = [r.parking ? '<b>Parking:</b> ' + e(r.parking) : '', r.quiet ? '<b>Quiet room:</b> ' + e(r.quiet) : ''].filter(Boolean).join('<br>');
  return !(r.venue || r.address) && !m ? '' : lgSec('Where', (r.venue || r.address ? '<p>' + (r.venue ? '<b>' + e(r.venue) + '</b>' : '') + (r.venue && r.address ? '<br>' : '') + (r.address ? e(r.address) : '') + '</p>' : '') + (m ? '<p>' + m + '</p>' : '') +
    (r.address ? '<div class="pgacts"><a class="pgb" target="_blank" rel="noopener" href="https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(r.address) + '">Directions</a>' + pgBtn('Copy Address', 'id="lgcopy"') + '</div>' : ''));
}
var LGT = [['doors', 'Doors'], ['start', 'Start'], ['lunch', 'Lunch'], ['prayer', 'Prayer, about'], ['end', 'End']];
function lgMin(v) { var m = /^(\d+):(\d\d) ([AP])M$/.exec(v || ''); return m ? ((+m[1] % 12) + (m[3] === 'P' ? 12 : 0)) * 60 + +m[2] : null; }
function lgCard(r) {
  var e = ppEsc, today = atToday(), nx = r.days.filter(function (d) { return d.date >= today; })[0], live = !!nx && nx.date === today, now = new Date(), mins = now.getHours() * 60 + now.getMinutes(), all = LGX, h = '', b = '';
  h = '<div class="lgh"><div class="lga">' + LGART + '</div><div class="lgt"><h2>Cohort logistics</h2><p>' + (all ? 'Who, what, when and where for the whole team.' : live ? 'Today first. The rest is one tap away.' : nx ? 'The next day first. The rest is one tap away.' : 'Who to call and where. The rest is one tap away.') + '</p></div><div class="pgacts">' + pgBtn(all ? 'See Less' : 'See All', 'id="lgx" aria-expanded="' + all + '"') + (r.lead ? '<a class="pgb" target="_blank" rel="noopener" href="teamsheet.html?c=' + r.id + '">Print Sheet</a>' + (all ? '<a class="pgb quiet" href="launch.html?c=' + r.id + '">Edit</a>' : '') : '') + '</div></div>';
  if (all) {
    var F = [['What', r.track], ['Who', r.men ? r.men + ' men expected' : ''], ['To earn it', [r.need ? r.need + ' of ' + r.days.length + ' days' : '', r.pieces ? r.pieces + ' Proof Packet pieces' : ''].filter(Boolean).join(', ')], ['Focus', r.focus], ['Graduation speaker', r.speaker], ['Sponsors to thank', r.sponsors]].filter(function (x) { return x[1]; });
    b += '<div class="lgf">' + F.map(function (x) { return '<div' + (String(x[1]).length > 60 ? ' class="wide"' : '') + '><small>' + x[0] + '</small><b>' + e(x[1]) + '</b></div>'; }).join('') + '</div>';
    var cols = LGT.filter(function (c) { return r.days.some(function (d) { return d[c[0]]; }); });
    var when = r.days.length ? lgSec('When', '<table class="lgw"><thead><tr><th scope="col">Day</th>' + cols.map(function (c) { return '<th scope="col">' + c[1] + '</th>'; }).join('') + '</tr></thead><tbody>' + r.days.map(function (d) { return '<tr class="' + (nx && d.n === nx.n ? 'on' : d.date < today ? 'past' : '') + '"><th scope="row"><b>Day ' + d.n + '</b>, ' + e(d.label) + (nx && d.n === nx.n ? ' ' + pgChip(live ? 'Today' : 'Next', 'gold') : '') + '</th>' + cols.map(function (c) { return '<td data-l="' + c[1] + '"' + (d[c[0]] ? '' : ' class="no"') + '>' + e(d[c[0]] || '') + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>') : '';
    b += '<div class="lgtwo"><div>' + when + lgWhere(r) + '</div>' + (r.roles.length ? '<div>' + lgSec('Who to call', lgWho(r.roles)) + '</div>' : '') + '</div>';
  } else {
    if (nx) {
      var T = LGT.filter(function (c) { return nx[c[0]]; }), up = live ? T.filter(function (c) { return lgMin(nx[c[0]]) > mins; })[0] : null;
      if (T.length) b += '<div>' + (live ? '' : '<h3 style="margin-bottom:8px">Day ' + nx.n + ', ' + e(nx.label) + '</h3>') + '<div class="lgf times">' + T.map(function (c) { return '<div' + (up && up[0] === c[0] ? ' class="up"' : '') + '><small>' + c[1] + (up && up[0] === c[0] ? ', next' : '') + '</small><b>' + e(nx[c[0]]) + '</b></div>'; }).join('') + '</div></div>';
    }
    var pick = ['onsite', 'coord', 'support'].map(function (k) { return r.roles.filter(function (x) { return x.k === k; })[0]; }).filter(Boolean); if (!pick.length) pick = r.roles.slice(0, 3);
    var wh = lgWhere(r); b += '<div class="lgtwo">' + (wh ? '<div>' + wh + '</div>' : '') + (pick.length ? '<div>' + lgSec(live ? 'Who to call today' : 'Who to call', lgWho(pick)) + '</div>' : '') + '</div>';
  }
  var on = r.roles.filter(function (x) { return x.k === 'onsite'; })[0], op = on && lgPhone(on.p);
  b += '<div class="lgn"><div class="em"><b>Emergency:</b> call 911 first, then ' + (on ? e(on.n) + (op && op.length === 10 ? ', <a href="tel:' + op + '">(' + op.slice(0, 3) + ')&nbsp;' + op.slice(3, 6) + '-' + op.slice(6) + '</a>' : '') : 'the lead facilitator') + '.</div><div class="we"><b>Weather:</b> decided by 6:30 AM, text sent by 6:45.</div>' + (r.limit ? '<div><b>Spending without a call:</b> up to $' + e(r.limit) + '.</div>' : '') + '</div>';
  var k = r.blank; if (k && (k.roles || k.answers)) b += '<div class="lgb"><span><b>Only you see this:</b> ' + [k.roles ? k.roles + (k.roles === 1 ? ' role' : ' roles') : '', k.answers ? k.answers + (k.answers === 1 ? ' answer' : ' answers') : ''].filter(Boolean).join(' and ') + (k.roles + k.answers === 1 ? ' is' : ' are') + ' still blank, so ' + (k.roles + k.answers === 1 ? 'it is' : 'they are') + ' hidden here.</span><a class="pgb gold" href="launch.html?c=' + r.id + (k.step ? '&step=' + k.step : '') + '">Fill In</a></div>';
  return '<section class="lg" id="lgcard" aria-label="Cohort logistics">' + h + '<div class="lgbody">' + b + '</div></section>';
}
function lgRow(t, s, c) { return '<li><div><b>' + t + '</b>' + (s ? '<small>' + s + '</small>' : '') + '</div>' + (c || '') + '</li>'; }
function lgNames(L) { L = L.map(ppEsc); return L.length < 2 ? L.join('') : L.slice(0, -1).join(', ') + ' and ' + L[L.length - 1]; }
function lgBox(id, t, sub, rows) { return '<section class="dbcard lgl" id="' + id + '"><div><h2 class="dbh2">' + t + '</h2><p class="pgn">' + sub + '</p></div>' + (rows.length ? '<ul>' + rows.join('') + '</ul>' : '<p style="margin:0">Nothing to flag. Go enjoy the room.</p>') + '</section>'; }
/* program days: what the setup forms and attendance say to watch for */
function lgHeads(r, j) {
  var today = atToday(), d = r.days.filter(function (x) { return x.date === today; })[0]; if (!d || !j || !DB) return '';
  var R = [], lap = j.men.filter(function (m) { return m.laptop === 'need'; }), miss = r.days.length - (r.need || 3), edge = (DB.rows || []).filter(function (x) { return x.held > 0 && x.held - x.days === miss; }), form = d.n === 1 ? j.men.filter(function (m) { return !m.form; }) : [];
  if (lap.length) R.push(lgRow(lap.length + (lap.length === 1 ? ' laptop' : ' laptops') + ' to hand out', lgNames(lap.map(function (m) { return m.name; })) + ' asked to borrow one', pgChip('Setup form', '')));
  if (edge.length) R.push(lgRow(roMen(edge.length) + ' can\u2019t miss another day', lgNames(edge.map(function (x) { return x.full; })), pgChip('No room', 'y')));
  if (form.length) R.push(lgRow(roMen(form.length) + (form.length === 1 ? ' still needs' : ' still need') + ' the setup form', 'He scans the code at check-in and does it there', pgBtn('Open List', 'data-nav="rs:ready"', 'sm')));
  if (j.lead && (j.care || []).length) {
    var food = j.care.filter(function (c) { return c.food; }).length, plan = j.care.filter(function (c) { return c.plan || c.room || c.health; }).length;
    R.push(lgRow([food ? food + ' food ' + (food === 1 ? 'note' : 'notes') : '', plan ? plan + ' other ' + (plan === 1 ? 'note' : 'notes') : ''].filter(Boolean).join(', ') || 'Emergency contacts on file', 'Only you see these' + (LGCARE ? '<br>' + j.care.map(function (c) { return '<b>' + ppEsc(c.name) + '</b>: ' + [['Food', c.food], ['Room', c.room], ['Plan around', c.plan], ['Health', c.health], ['Emergency', [c.ecn, c.ecp].filter(Boolean).join(', ')]].filter(function (x) { return x[1]; }).map(function (x) { return x[0] + ', ' + ppEsc(x[1]); }).join('. '); }).join('<br>') : ''), pgBtn(LGCARE ? 'Hide' : 'Show', 'id="lgcare" aria-expanded="' + LGCARE + '"', 'sm')));
  }
  return lgBox('lgheads', 'Heads up for today', 'From the setup forms and attendance.', R);
}
/* until Day 1: one countdown list */
function lgBefore(r, j) {
  var today = atToday(), d = r.days[0]; if (!d || today >= d.date || !j) return '';
  var left = Math.round((new Date(d.date) - new Date(today)) / 864e5), R = [], pr = r.plan['b.print'], co = r.roles.filter(function (x) { return x.k === 'coord'; })[0], n = j.men.length, ok = j.men.filter(function (m) { return m.ready; }).length, f = j.men.filter(function (m) { return !m.form; }).length, s = j.men.filter(function (m) { return m.form && !m.seen; }).length, lap = j.men.filter(function (m) { return m.laptop === 'need'; }).length;
  R.push(lgRow('Send the print packet', pr ? 'Sent. Checked by ' + ppEsc(pr.by) : [co ? ppEsc(co.n) : '', r.printBy ? 'due ' + ppEsc(r.printBy) : ''].filter(Boolean).join(', '), r.personal ? pgBtn(pr ? 'Undo' : 'Mark Sent', 'data-lgmark="b.print" data-on="' + (pr ? 0 : 1) + '"', 'sm' + (pr ? ' quiet' : '')) : pgChip(pr ? 'Done' : 'Open', pr ? 'g' : 'y')));
  R.push(lgRow('Men ready: ' + ok + ' of ' + n, !n ? 'No one is on the roster yet' : ok === n ? 'Everyone finished the setup form and signed in' : [f ? f + (f === 1 ? ' needs' : ' need') + ' the setup form' : '', s ? s + (s === 1 ? ' still has' : ' still have') + ' to sign in' : ''].filter(Boolean).join(', '), n && ok === n ? pgChip('Done', 'g') : pgBtn('Open List', 'data-nav="rs:ready"', 'sm')));
  R.push(lgRow('Laptops to lend: ' + lap, 'Counted from the setup forms', ''));
  var full = r.roles.length >= r.roleCount; R.push(lgRow('Team roles: ' + r.roles.length + ' of ' + r.roleCount, 'Names and phone numbers from the Launch Wizard', full ? pgChip('Done', 'g') : r.lead ? '<a class="pgb sm" href="launch.html?c=' + r.id + '&step=1">Fill In</a>' : pgChip('Open', 'y')));
  var sg = DB && DB.sigs; if (sg && sg.length) { var y = sg.filter(function (x) { return x.signed; }).length; R.push(lgRow('Certificate signatures: ' + y + ' of ' + sg.length, y === sg.length ? 'All set' : 'Credentials stay locked until everyone says yes', y === sg.length ? pgChip('Done', 'g') : pgBtn('Open', 'data-nav="sg"', 'sm'))); }
  return lgBox('lgbefore', 'Before Day One', left + (left === 1 ? ' day' : ' days') + ' to go. Most of these update by themselves.', R);
}
function lgFill() {
  var el = document.getElementById('dclg'); if (!el) return; var r = LG && LGC === PP_CO ? LG : null; if (!r) { el.hidden = true; return; } el.hidden = false;
  el.innerHTML = lgCard(r) + lgHeads(r, LGJ) + lgBefore(r, LGJ); bindRtabs(); var $ = function (i) { return document.getElementById(i); };
  $('lgx').onclick = function () { LGX = !LGX; try { ppStore('bmaiLogi', LGX ? 'all' : ''); } catch (e) {} lgFill(); $('lgx').focus({ preventScroll: true }); };
  if ($('lgcopy')) $('lgcopy').onclick = function () { var b = this, t = [r.venue, r.address].filter(Boolean).join(', '); (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(function () { b.textContent = 'Copied'; setTimeout(function () { b.textContent = 'Copy Address'; }, 1500); }, function () { prompt('Copy this address', t); }); };
  if ($('lgcare')) $('lgcare').onclick = function () { LGCARE = !LGCARE; lgFill(); $('lgcare').focus({ preventScroll: true }); };
  [].forEach.call(el.querySelectorAll('[data-lgmark]'), function (b) { b.onclick = function () { b.disabled = true; ppCall('aPlanSet', [K, b.getAttribute('data-lgmark'), b.getAttribute('data-on') === '1']).then(function (p) { LG.plan = p; lgFill(); }).catch(function (e) { b.disabled = false; b.insertAdjacentHTML('afterend', '<span class="pgbad" role="alert">' + ppEsc(e.message) + '</span>'); }); }; });
}
