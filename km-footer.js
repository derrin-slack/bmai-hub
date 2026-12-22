/* knowmark footer: every BMAI Hub page shows that the platform is a Know More product.
   Navy lockup on light pages, cream lockup on dark pages. */
(function () {
  function dark() {
    var c = (getComputedStyle(document.body).backgroundColor.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
    if (c.length > 3 && c[3] === 0) c = (getComputedStyle(document.documentElement).backgroundColor.match(/[\d.]+/g) || [255, 255, 255]).map(Number);
    if (c.length > 3 && c[3] === 0) return false;
    return (c[0] * 299 + c[1] * 587 + c[2] * 114) / 1000 < 128;
  }
  function add() {
    if (document.getElementById('kmfoot')) return;
    var y = new Date().getFullYear(), dk = dark();
    var f = document.createElement('footer');
    f.id = 'kmfoot';
    f.setAttribute('role', 'contentinfo');
    f.innerHTML =
      '<style>#kmfoot{margin:40px auto 0;padding:22px 20px 30px;border-top:1px solid ' + (dk ? 'rgba(245,237,224,.14)' : 'rgba(20,17,15,.12)') + ';display:flex;flex-direction:column;align-items:center;gap:12px;text-align:center;font-family:"Public Sans",Arial,sans-serif;color:' + (dk ? '#a39d93' : '#545455') + ';font-size:12.5px;line-height:19px;background:transparent}' +
      '#kmfoot .kmcap{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:' + (dk ? '#9a9387' : '#7a746b') + '}' +
      '#kmfoot img{height:36px;width:auto;max-width:86vw;display:block}#kmfoot a{color:inherit}' +
      '@media print{#kmfoot{margin-top:16px;padding:10px 0 0}}</style>' +
      '<span class="kmcap">Built and powered by</span>' +
      '<a href="https://www.knowmoretraining.com" target="_blank" rel="noopener" aria-label="knowmark by Know More"><img src="/knowmark-lockup' + (dk ? '-light' : '') + '.png?v=2" alt="knowmark™ by Know More"></a>' +
      '<div>&copy; ' + y + ' Know More LLC. All rights reserved. The knowmark™ platform and its tools are the property of Know More LLC.<br>Black Men in AI&trade; is a program of Mumineen Community Development Corporation.</div>';
    document.body.appendChild(f);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', add); else add();
})();
