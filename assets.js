/* ============================================================
   Приложение Е. Экспортированные ассеты: 4 схемы авто + 10 иконок
   Все SVG самодостаточны (стили внутри), оптимизированы, 0.19–4.0 КБ
   ============================================================ */
const SVG = (() => {

const STYLE = '<style>'
+ '.tire{fill:#2a2a2a;stroke:#444;stroke-width:2}.rim{fill:#e6eaef;stroke:#c9d2dc;stroke-width:2}'
+ '.spoke{stroke:#b6c0cb;stroke-width:3;stroke-linecap:round}.hub{fill:#9aa5b1}'
+ '.body{fill:#dfe6ee;stroke:#b9c4d0;stroke-width:2}.glass{fill:#cfe0f2;stroke:#a9c4e0;stroke-width:2}'
+ '.line{stroke:#c3ccd6;stroke-width:2;fill:none}.shadow{fill:rgba(0,0,0,.07)}'
+ '.axle-glow{fill:none;stroke:#428ADA;stroke-width:5;opacity:0}.axle-hit{fill:transparent;cursor:pointer}'
+ '.axle-label-bg{fill:#fff;stroke:#e9ecef;stroke-width:2}'
+ '.axle-name{font:600 13px Ubuntu,Arial,sans-serif;fill:#1a1a1a;text-anchor:middle}'
+ '.axle-spec{font:400 11px Ubuntu,Arial,sans-serif;fill:#888;text-anchor:middle}'
+ '.axle-leader{stroke:#c3ccd6;stroke-width:2;fill:none}'
+ '.axle-band{fill:transparent;stroke:#c3ccd6;stroke-width:2;stroke-dasharray:6 6}'
+ '.dir{font:600 11px Ubuntu,Arial,sans-serif;fill:#888;text-anchor:middle;letter-spacing:.3px}'
+ '</style>';

/* колесо: шина + диск + 5 спиц + ступица */
function wheel(cx, cy, r){
  const rim = +(r*0.62).toFixed(1), hub = +(r*0.16).toFixed(1);
  const spokes = [0,72,144,216,288].map(a =>
    `<path class="spoke" d="M${cx} ${cy}L${cx} ${cy-rim+3}" transform="rotate(${a} ${cx} ${cy})"/>`).join('');
  return `<circle class="tire" cx="${cx}" cy="${cy}" r="${r}"/>`
       + `<circle class="rim" cx="${cx}" cy="${cy}" r="${rim}"/>`
       + `<g class="spokes">${spokes}</g>`
       + `<circle class="hub" cx="${cx}" cy="${cy}" r="${hub}"/>`;
}
/* лейбл оси: 140×40, размещён ПОД колесом (не пересекает кузов) */
function label(cx, name, spec, y, w=140, h=40){
  return `<g class="axle-label"><path class="axle-leader" d="M${cx} ${y-8}L${cx} ${y}"/>`
    + `<rect class="axle-label-bg" x="${cx-w/2}" y="${y}" width="${w}" height="${h}" rx="12"/>`
    + `<text class="axle-name" x="${cx}" y="${y+18}">${name}</text>`
    + `<text class="axle-spec" x="${cx}" y="${y+33}">${spec}</text></g>`;
}
/* интерактивная ось: glow r+8, hit-zone r=56 (≥48px touch, WCAG 2.1) */
function axle(key, cx, cy, r, name, spec, ly){
  return `<g class="axle" id="axle-${key}" data-axle="${key}" role="button" tabindex="0" aria-label="${name}, ${spec}">`
    + `<circle class="axle-glow" cx="${cx}" cy="${cy}" r="${r+8}"/>`
    + wheel(cx,cy,r) + label(cx,name,spec,ly)
    + `<circle class="axle-hit" cx="${cx}" cy="${cy}" r="56"/></g>`;
}
const head = (vb,w,h,body,view) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${vb}" width="${w}" height="${h}" class="car-svg" data-body="${body}" data-view="${view}">`;

/* ---------- 1. Седан, вид сбоку (desktop/tablet) ---------- */
const sedanSide = () => head('0 0 800 360',800,360,'sedan','side') + STYLE
+ '<ellipse class="shadow" cx="400" cy="312" rx="330" ry="8"/>'
+ '<path class="body" d="M92 272C92 244 106 226 140 220L248 212L302 156C326 136 358 128 420 128C484 128 526 138 550 158L598 206L668 216C694 222 708 238 708 266L708 286L638 286A48 48 0 0 0 546 286L258 286A48 48 0 0 0 166 286L104 286C97 286 92 280 92 272Z"/>'
+ '<path class="glass" d="M272 206L316 160C336 146 360 140 402 139L402 206Z"/>'
+ '<path class="glass" d="M414 139C468 140 506 148 528 162L566 206L414 206Z"/>'
+ '<path class="line" d="M408 139L408 280"/>'
+ '<rect x="348" y="216" width="26" height="6" rx="3" fill="#b9c4d0"/>'
+ '<rect x="452" y="216" width="26" height="6" rx="3" fill="#b9c4d0"/>'
+ '<path d="M118 234L150 222L154 238L122 248Z" fill="#ffd27a"/>'
+ '<path d="M702 250L674 236L672 252L702 260Z" fill="#f93030" opacity=".75"/>'
+ '<path class="line" d="M268 200L252 196L252 206L268 208Z"/>'
+ axle('front',212,272,38,'Передняя ось','PCD 5×114.3 · ET 45',316)
+ axle('rear', 592,272,38,'Задняя ось','PCD 5×114.3 · ET 45',316)
+ '</svg>';

/* ---------- 2. Внедорожник, вид сбоку ---------- */
const suvSide = () => head('0 0 800 380',800,380,'suv','side') + STYLE
+ '<ellipse class="shadow" cx="400" cy="332" rx="336" ry="8"/>'
+ '<path class="body" d="M88 282C88 250 100 232 132 226L236 218L286 140C310 118 344 110 412 110C486 110 528 120 552 142L604 214L672 224C698 230 712 246 712 274L712 300L648 300A54 54 0 0 0 544 300L260 300A54 54 0 0 0 156 300L100 300C93 300 88 294 88 282Z"/>'
+ '<path d="M336 114C380 106 470 106 524 118" stroke="#b9c4d0" stroke-width="6" fill="none" stroke-linecap="round"/>'
+ '<path class="glass" d="M262 212L300 148C320 132 348 126 400 125L400 212Z"/>'
+ '<path class="glass" d="M412 125C470 126 508 134 530 150L570 212L412 212Z"/>'
+ '<path class="line" d="M406 125L406 294"/><path class="line" d="M540 150L540 292"/>'
+ '<rect x="344" y="224" width="26" height="6" rx="3" fill="#b9c4d0"/>'
+ '<rect x="452" y="224" width="26" height="6" rx="3" fill="#b9c4d0"/>'
+ '<path d="M112 244L146 228L150 246L118 258Z" fill="#ffd27a"/>'
+ '<path d="M704 254L678 238L676 254L704 262Z" fill="#f93030" opacity=".75"/>'
+ axle('front',208,286,44,'Передняя ось','PCD 5×120 · ET 46',336)
+ axle('rear', 596,286,44,'Задняя ось','PCD 5×120 · ET 46',336)
+ '</svg>';

/* ---------- 3–4. Виды сверху (mobile): оси = полосы, лейблы снаружи ---------- */
function topView(body, vb, w, h, parts){
  const band = (key,y,hh,x,ww) =>
    `<g class="axle" id="axle-${key}" data-axle="${key}" role="button" tabindex="0" aria-label="${key==='front'?'Передняя':'Задняя'} ось">`
    + `<rect class="axle-band" x="${x}" y="${y}" width="${ww}" height="${hh}" rx="18"/>`
    + `<rect class="axle-hit" x="${x}" y="${y}" width="${ww}" height="${hh}" rx="18"/></g>`;
  return head(vb,w,h,body,'top') + STYLE + parts.body + parts.glass + parts.wheels
    + band('front',parts.fy,parts.fh,parts.bx,parts.bw)
    + band('rear', parts.ry,parts.rh,parts.bx,parts.bw)
    + '<text class="dir" x="300" y="14">▲ ПЕРЕД АВТОМОБИЛЯ</text></svg>';
}
const sedanTop = () => topView('sedan','0 0 600 400',600,400,{
  body:'<path class="body" d="M300 22C348 22 380 40 388 78L402 160L406 260L400 336C396 364 356 380 300 380C244 380 204 364 200 336L194 260L198 160L212 78C220 40 252 22 300 22Z"/>',
  glass:'<path class="glass" d="M234 122C252 106 348 106 366 122L356 158L244 158Z"/>'
      + '<rect class="glass" x="240" y="164" width="120" height="106" rx="14"/>'
      + '<path class="glass" d="M244 276L356 276L366 312C340 326 260 326 234 312Z"/>',
  wheels:'<g><rect class="tire" x="160" y="96" width="30" height="68" rx="10"/><rect class="tire" x="410" y="96" width="30" height="68" rx="10"/>'
       + '<rect class="tire" x="160" y="268" width="30" height="68" rx="10"/><rect class="tire" x="410" y="268" width="30" height="68" rx="10"/></g>',
  fy:84, fh:92, ry:256, rh:92, bx:146, bw:308});

const suvTop = () => topView('suv','0 0 600 420',600,420,{
  body:'<path class="body" d="M300 20C352 20 388 38 396 78L412 168L416 272L410 350C406 380 360 398 300 398C240 398 194 380 190 350L184 272L188 168L204 78C212 38 248 20 300 20Z"/>',
  glass:'<path class="glass" d="M228 124C248 106 352 106 372 124L360 162L240 162Z"/>'
      + '<rect class="glass" x="234" y="168" width="132" height="118" rx="14"/>'
      + '<path class="glass" d="M240 292L360 292L370 330C342 344 258 344 230 330Z"/>',
  wheels:'<g><rect class="tire" x="150" y="98" width="34" height="76" rx="11"/><rect class="tire" x="416" y="98" width="34" height="76" rx="11"/>'
       + '<rect class="tire" x="150" y="282" width="34" height="76" rx="11"/><rect class="tire" x="416" y="282" width="34" height="76" rx="11"/></g>',
  fy:86, fh:100, ry:270, rh:100, bx:136, bw:328});

/* ---------- 10 иконок (24×24, currentColor) ---------- */
const PATHS = {
  car:'<path d="M5 11l1.8-4.2A2 2 0 0 1 8.6 5.5h6.8a2 2 0 0 1 1.8 1.3L19 11h1a1 1 0 0 1 1 1v4a1 1 0 0 1-1 1h-1v1.5a1.5 1.5 0 0 1-3 0V17H8v1.5a1.5 1.5 0 0 1-3 0V17H4a1 1 0 0 1-1-1v-4a1 1 0 0 1 1-1h1Zm2.2 0h9.6l-1.3-3.2a.6.6 0 0 0-.6-.4H9.1a.6.6 0 0 0-.6.4L7.2 11ZM6.5 14.8a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Zm11 0a1.3 1.3 0 1 0 0-2.6 1.3 1.3 0 0 0 0 2.6Z"/>',
  'axle-front':'<path d="M12 3l6 6-1.4 1.4L13 6.8V21h-2V6.8L7.4 10.4 6 9l6-6Z"/>',
  'axle-rear':'<path d="M12 21l-6-6 1.4-1.4L11 17.2V3h2v14.2l3.6-3.6L18 15l-6 6Z"/>',
  cart:'<path d="M7 18.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5Zm10 0a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5ZM3 2h2.2l.9 2h14.4a1 1 0 0 1 .9 1.5l-3.6 6.6a2 2 0 0 1-1.8 1H8.3l-.9 1.7h12.1v2H6.6a1.6 1.6 0 0 1-1.4-2.4l1.4-2.5L3.9 4H3V2Z"/>',
  check:'<path d="M9.6 16.2 5.4 12l-1.4 1.4 5.6 5.6L20.4 8.2 19 6.8 9.6 16.2Z"/>',
  warning:'<path d="M12 2 1.5 21h21L12 2Zm1 14h-2v2h2v-2Zm0-7h-2v5h2V9Z"/>',
  cross:'<path d="M18.3 5.7 17 4.3 12 9.3 7 4.3 5.7 5.7 10.7 10.7 5.7 15.7 7 17 12 12 17 17 18.3 15.7 13.3 10.7 18.3 5.7Z"/>',
  search:'<path d="M15.5 14h-.8l-.3-.3a6.5 6.5 0 1 0-.7.7l.3.3v.8l5 5 1.5-1.5-5-5Zm-6 0A4.5 4.5 0 1 1 14 9.5 4.5 4.5 0 0 1 9.5 14Z"/>',
  expand:'<path d="M4 9V4h5v2H6v3H4Zm11-5h5v5h-2V6h-3V4ZM4 15h2v3h3v2H4v-5Zm14 0h2v5h-5v-2h3v-3Z"/>',
  close:'<path d="M19 6.4 17.6 5 12 10.6 6.4 5 5 6.4 10.6 12 5 17.6 6.4 19 12 13.4 17.6 19 19 17.6 13.4 12 19 6.4Z"/>'
};
const icon = n => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">${PATHS[n]}</svg>`;

/* ---------- превью товаров (замена фото в прототипе) ---------- */
const tireThumb = () => '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">'
+ '<circle cx="32" cy="32" r="29" fill="#2a2a2a"/><circle cx="32" cy="32" r="19" fill="#e6eaef" stroke="#c9d2dc" stroke-width="2"/>'
+ '<circle cx="32" cy="32" r="5" fill="#9aa5b1"/>'
+ [0,72,144,216,288].map(a=>`<path d="M32 32L32 16" stroke="#b6c0cb" stroke-width="4" stroke-linecap="round" transform="rotate(${a} 32 32)"/>`).join('')
+ [0,30,60,90,120,150,180,210,240,270,300,330].map(a=>`<rect x="30.5" y="2" width="3" height="9" rx="1.5" fill="#4a4a4a" transform="rotate(${a} 32 32)"/>`).join('')
+ '</svg>';
const diskThumb = hex => '<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">'
+ `<circle cx="32" cy="32" r="29" fill="${hex}" stroke="#c9d2dc" stroke-width="2"/>`
+ '<circle cx="32" cy="32" r="9" fill="#e6eaef"/>'
+ [0,72,144,216,288].map(a=>`<path d="M32 32L32 8" stroke="#e6eaef" stroke-width="7" stroke-linecap="round" opacity=".85" transform="rotate(${a} 32 32)"/>`).join('')
+ '<circle cx="32" cy="32" r="4" fill="#9aa5b1"/></svg>';

const CARS_SVG = {'car-sedan-side.svg':sedanSide,'car-sedan-top.svg':sedanTop,
                  'car-suv-side.svg':suvSide,'car-suv-top.svg':suvTop};
const ICONS_SVG = Object.fromEntries(Object.keys(PATHS).map(k=>['icon-'+k+'.svg',()=>icon(k)]));

return {
  STYLE, wheel, label, axle, icon, tireThumb, diskThumb,
  car:(body,view)=> (body==='suv' ? (view==='top'?suvTop():suvSide())
                                  : (view==='top'?sedanTop():sedanSide())),
  files:{...CARS_SVG, ...ICONS_SVG}   // 14 файлов для экспорта
};
})();