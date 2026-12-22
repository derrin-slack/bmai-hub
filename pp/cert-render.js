/* BMAI certificates: one renderer for the printable Certificate of Completion and the Certifier backgrounds.
   certHTML(kind, o): kind 'comp' (Certificate of Completion, ink panel) or 'cred' (Credential Certificate, teal panel).
   o = { name, date, id, sigs: [{ name, title, img }], blank, logo, badge }. blank leaves name, date and ID empty for Certifier. */
function certEsc(s) { return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
/* Partner logos, left to right as on Julius's mockup. base: folder or data URIs keyed by name. */
var CERT_LOGOS = [{ k: 'mcdc', alt: 'Mumineen Community Development Corporation', h: 46 }, { k: 'knowmore', alt: 'Know More', h: 40 }, { k: 'iaaqli', alt: 'IAAQLI', h: 38 }, { k: 'indyfdn', alt: 'The Indianapolis Foundation', h: 58 }];
function certLogos(src) {
  if (!src) return '';
  return '<div style="display:flex;align-items:center;justify-content:space-between;gap:16px;margin-top:20px;padding-top:18px;border-top:1px solid #d9d3c9">' + CERT_LOGOS.map(function (l) {
    var u = typeof src === 'string' ? src + l.k + '.png' : src[l.k];
    return u ? '<img src="' + certEsc(u) + '" alt="' + certEsc(l.alt) + '" style="height:' + l.h + 'px;width:auto;display:block">' : '';
  }).join('') + '</div>';
}
function certHTML(kind, o) {
  var comp = kind === 'comp', panel = comp ? '#14110f' : '#0f6b58', accent = comp ? '#0f6b58' : '#8a6100', topRule = comp ? '#0f6b58' : '#ffbb00';
  var rings = ''; for (var r = comp ? 150 : 140; r <= 470; r += comp ? 40 : 30) rings += '<circle cx="165" cy="436" r="' + r + '"/>';
  var ringStyle = comp ? 'stroke-opacity="0.15" stroke-width="1.5"' : 'stroke-opacity="0.07" stroke-width="1.2"';
  var mid = comp
    ? '<div style="width:236px;box-sizing:border-box;border:1px solid rgba(255,255,255,.28);border-radius:4px;padding:30px 24px 26px;display:flex;flex-direction:column;align-items:center;text-align:center;background:#171512">' +
      '<div style="font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#5fc7ab">Boot camp complete</div>' +
      '<div style="font-family:Archivo,\'Arial Narrow\',Arial,sans-serif;font-size:112px;line-height:1;font-weight:800;color:#f7f5f1;margin-top:14px">4</div>' +
      '<div style="font-family:Archivo,\'Arial Narrow\',Arial,sans-serif;font-size:20px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#f7f5f1;margin-top:2px">Days</div>' +
      '<svg width="168" height="18" viewBox="0 0 168 18" style="display:block;margin-top:20px"><line x1="9" y1="9" x2="159" y2="9" stroke="#5fc7ab" stroke-width="2"/><circle cx="9" cy="9" r="7" fill="#5fc7ab"/><circle cx="59" cy="9" r="7" fill="#5fc7ab"/><circle cx="109" cy="9" r="7" fill="#5fc7ab"/><circle cx="159" cy="9" r="7" fill="#5fc7ab"/></svg>' +
      '<div style="font-size:11px;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:#a8a29a;margin-top:18px;line-height:17px">CRAFT &#183; VERIFY &#183; ETHICS</div></div>'
    : '<img src="' + certEsc(o.badge) + '" alt="BMAI Pathway badge" style="width:240px;height:240px;display:block">';
  var body = comp
    ? '<div style="font-size:16px;line-height:25px;color:#3a3530;margin-top:18px;max-width:490px">completed the Black Men in AI program in</div>' +
      '<div style="font-family:Archivo,\'Arial Narrow\',Arial,sans-serif;font-size:36px;line-height:1.1;font-weight:700;margin-top:8px">Artificial Intelligence Fluency</div>' +
      '<div style="font-size:14px;line-height:22px;color:#545455;margin-top:14px;max-width:530px">A four-day intensive in the responsible, practical and intentional use of artificial intelligence, built on CRAFT, VERIFY and ETHICS.</div>'
    : '<div style="font-size:16px;line-height:25px;color:#3a3530;margin-top:18px;width:490px;height:60px">completed the Black Men in AI program in Artificial Intelligence Fluency and earned the credential</div>' +
      '<div style="font-family:Archivo,\'Arial Narrow\',Arial,sans-serif;font-size:36px;line-height:1.1;font-weight:700;margin-top:12px">AI-Ready Professional</div>' +
      '<div style="font-size:14px;line-height:22px;color:#545455;margin-top:14px;width:490px;height:48px">Four days of hands-on artificial intelligence training in CRAFT, VERIFY and ETHICS, with a Proof Packet of real work reviewed by a live facilitator.</div>';
  var sigs = (o.sigs || []).map(function (s) {
    return '<div><div style="height:42px;position:relative">' + (s.img ? '<img src="' + certEsc(s.img) + '" alt="" style="position:absolute;left:0;bottom:-4px;max-width:100%;height:50px;object-fit:contain;object-position:left bottom">' : '') + '</div>' +
      '<div style="border-top:1px solid #423d36;padding-top:6px;font-size:11px;line-height:15px;color:#545455"><b style="color:#14110f;font-size:12px">' + certEsc(s.name) + '</b><br>' + certEsc(s.title) + '</div></div>';
  }).join('');
  var val = function (v) { return '<div style="font-size:15px;font-weight:600;height:22px;color:#14110f">' + (o.blank ? '' : certEsc(v)) + '</div>'; };
  return '<div class="cert" style="width:1056px;height:816px;box-sizing:border-box;background:#f5f3ef;display:flex;font-family:\'Public Sans\',Calibri,sans-serif;color:#14110f;overflow:hidden">' +
    '<div style="width:330px;flex:none;background:' + panel + ';box-sizing:border-box;padding:56px 40px 46px;display:flex;flex-direction:column;align-items:center;justify-content:space-between;position:relative;isolation:isolate;overflow:hidden">' +
    '<svg width="330" height="816" viewBox="0 0 330 816" style="position:absolute;inset:0;z-index:-1"><rect width="330" height="816" fill="' + panel + '"/><defs><pattern id="cd' + kind + '" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#fff" fill-opacity=".07"/></pattern></defs><rect width="330" height="816" fill="url(#cd' + kind + ')"/><g fill="none" stroke="#fff" ' + ringStyle + '>' + rings + '</g></svg>' +
    '<div style="align-self:flex-start;display:flex;flex-direction:column;gap:9px"><img src="' + certEsc(o.logo) + '" alt="BMAI" style="width:208px;height:46px;display:block"><div style="font-size:11px;font-weight:600;letter-spacing:.055em;color:#f7f5f1">Black Men in AI</div></div>' + mid +
    '<div style="align-self:stretch;border-top:1px solid rgba(255,255,255,.3);padding-top:14px;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#fff">Track B | Career Advance</div></div>' +
    '<div style="flex:1;min-width:0;box-sizing:border-box;padding:52px 56px 46px;display:flex;flex-direction:column;position:relative;isolation:isolate;overflow:hidden">' +
    '<svg width="726" height="816" viewBox="0 0 726 816" style="position:absolute;inset:0;z-index:-1"><rect width="726" height="816" fill="#f5f3ef"/><rect width="726" height="10" fill="' + topRule + '"/><defs><pattern id="cg' + kind + '" width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0 L0 0 0 24" fill="none" stroke="#0f6b58" stroke-opacity=".2" stroke-width="1"/></pattern><radialGradient id="cf' + kind + '" cx="1" cy="0" r="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient><mask id="cm' + kind + '"><rect x="346" width="380" height="380" fill="url(#cf' + kind + ')"/></mask></defs><rect x="346" y="10" width="380" height="370" fill="url(#cg' + kind + ')" mask="url(#cm' + kind + ')"/></svg>' +
    '<div style="font-size:13px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:' + accent + '">' + (comp ? 'Certificate of Completion' : 'Credential Certificate') + '</div>' +
    '<div style="font-size:16px;color:#545455;margin-top:18px">This certifies that</div>' +
    '<div style="font-family:Archivo,\'Arial Narrow\',Arial,sans-serif;font-size:' + (String(o.name || '').length > 22 ? 46 : 54) + 'px;line-height:1.05;font-weight:800;letter-spacing:-.015em;margin-top:12px;height:57px;white-space:nowrap">' + (o.blank ? '' : certEsc(o.name)) + '</div>' + body +
    '<div style="display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:18px;align-items:start;margin-top:' + (comp ? 76 : 52) + 'px">' + sigs + '</div>' +
    '<div style="display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:28px;align-items:end;margin-top:16px">' +
    '<div>' + val(o.date) + '<div style="border-top:1px solid #423d36;margin-top:6px;padding-top:6px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#545455">' + (comp ? 'Date of completion' : 'Date issued') + '</div></div>' +
    '<div>' + val(o.id) + '<div style="border-top:1px solid #423d36;margin-top:6px;padding-top:6px;font-size:11px;letter-spacing:.1em;text-transform:uppercase;color:#545455">' + (comp ? 'Certificate ID' : 'Credential ID') + '</div></div></div>' +
    '<div style="flex:1"></div>' + certLogos(o.logos) +
    '</div></div>';
}
