'use strict';
/* Twin Postcards — hand-drawn SVG scenes.
   Each scene(level, altered) draws the same postcard; when `altered` is true the
   seven differences for that city are swapped in. Difference coordinates live in
   LEVELS[i].diffs in the same 640x480 viewBox the click handler maps into. */
const INK = '#33241a';
const S = `stroke="${INK}" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"`;
const ST = `stroke="${INK}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"`;

function cloud(x, y, s = 1, fill = '#ffffff') {
  return `<g transform="translate(${x} ${y}) scale(${s})" opacity=".92">
    <path d="M-42 10 Q-46 -12 -22 -14 Q-14 -30 6 -26 Q26 -32 34 -14 Q52 -10 46 10 Q20 20 -42 10Z"
      fill="${fill}" ${ST}/></g>`;
}
function bird(x, y, s = 1) {
  return `<path d="M${x - 11 * s} ${y} Q${x - 4 * s} ${y - 8 * s} ${x} ${y} Q${x + 4 * s} ${y - 8 * s} ${x + 11 * s} ${y}"
    fill="none" ${ST}/>`;
}
function lamp(x, y, lit) {
  return `<g>
    <path d="M${x} ${y} L${x} ${y - 92}" ${S} fill="none"/>
    <path d="M${x - 14} ${y} L${x + 14} ${y}" ${S}/>
    ${lit ? `<circle cx="${x}" cy="${y - 108}" r="26" fill="#ffe28a" opacity=".55"/>
      <path d="M${x} ${y - 140} l4 10 M${x - 24} ${y - 122} l8 6 M${x + 24} ${y - 122} l-8 6" stroke="#e3a72f" stroke-width="3" stroke-linecap="round"/>` : ''}
    <path d="M${x - 11} ${y - 92} L${x} ${y - 124} L${x + 11} ${y - 92} Z" fill="${lit ? '#ffd968' : '#cfd8dc'}" ${S}/>
    <circle cx="${x}" cy="${y - 104}" r="5" fill="${lit ? '#fff3b0' : '#90a4ae'}" ${ST}/></g>`;
}
function tree(x, y, s = 1, green = '#5d9c59') {
  return `<g transform="translate(${x} ${y}) scale(${s})">
    <path d="M0 0 Q-3 -42 2 -78 M0 -38 Q-20 -56 -30 -76 M1 -48 Q20 -62 28 -82" fill="none" stroke="#6b4a2f" stroke-width="6" stroke-linecap="round"/>
    <circle cx="-30" cy="-92" r="30" fill="${green}" ${ST}/>
    <circle cx="28" cy="-98" r="34" fill="${green}" ${ST}/>
    <circle cx="0" cy="-124" r="38" fill="${green}" ${ST}/>
    <circle cx="-14" cy="-112" r="5" fill="#7fbc74"/><circle cx="20" cy="-128" r="5" fill="#7fbc74"/>
    <circle cx="6" cy="-92" r="4" fill="#7fbc74"/></g>`;
}
function pigeon(x, y, flip = 1, body = '#9db3c8') {
  return `<g transform="translate(${x} ${y}) scale(${flip} 1)">
    <ellipse cx="0" cy="-8" rx="15" ry="10" fill="${body}" ${ST}/>
    <circle cx="13" cy="-17" r="7" fill="${body}" ${ST}/>
    <path d="M19 -17 l8 2 -8 3Z" fill="#e3a72f" ${ST}/>
    <circle cx="15" cy="-19" r="1.8" fill="${INK}"/>
    <path d="M-13 -10 L-26 -16 L-24 -4 L-13 -3Z" fill="#7d97b0" ${ST}/>
    <path d="M-4 -1 l0 6 M5 -1 l0 6" stroke="#c8402e" stroke-width="2.4" stroke-linecap="round"/></g>`;
}
function person(x, y, opts = {}) {
  const { skin = '#f2c49b', hair = '#4a3220', top = '#2e5f8a', bottom = '#5b4a68', hat = null, skirt = false } = opts;
  return `<g transform="translate(${x} ${y})">
    ${skirt
      ? `<path d="M-13 0 L-6 -52 L8 -52 L16 0 Q0 7 -13 0Z" fill="${bottom}" ${S}/>
         <path d="M-6 0 l-2 14 M8 0 l3 14" ${S} fill="none"/>`
      : `<path d="M-8 -50 L-9 12 M8 -50 L10 12" stroke="${bottom}" stroke-width="10" stroke-linecap="round"/>
         <path d="M-14 14 h11 M5 14 h12" ${S}/>`}
    <path d="M-13 -82 Q-24 -58 -20 -34 M13 -82 Q24 -58 20 -34" fill="none" stroke="${top}" stroke-width="9" stroke-linecap="round"/>
    <circle cx="-20" cy="-32" r="5" fill="${skin}" ${ST}/><circle cx="20" cy="-32" r="5" fill="${skin}" ${ST}/>
    <path d="M-14 -50 Q-16 -88 0 -90 Q16 -88 14 -50 Q0 -43 -14 -50Z" fill="${top}" ${S}/>
    <circle cx="0" cy="-104" r="14" fill="${skin}" ${S}/>
    <path d="M-14 -108 Q-12 -124 2 -123 Q15 -121 14 -106 Q6 -116 -4 -114 Q-12 -112 -14 -108Z" fill="${hair}" ${ST}/>
    ${hat === 'beret' ? `<ellipse cx="3" cy="-119" rx="17" ry="6" fill="#c8402e" ${S}/><circle cx="3" cy="-126" r="3" fill="#c8402e" ${ST}/>` : ''}
    ${hat === 'sun' ? `<ellipse cx="0" cy="-116" rx="24" ry="6" fill="#f2d492" ${S}/><path d="M-12 -116 Q-10 -130 0 -130 Q11 -130 12 -116Z" fill="#f2d492" ${S}/>` : ''}
    ${hat === 'cap' ? `<path d="M-14 -112 Q-12 -126 2 -125 Q15 -124 15 -112 L26 -108 Q12 -103 -14 -108Z" fill="#1f7a72" ${S}/>` : ''}
    <circle cx="-5" cy="-103" r="1.7" fill="${INK}"/><circle cx="6" cy="-103" r="1.7" fill="${INK}"/>
    <path d="M-3 -94 Q2 -91 6 -94" fill="none" ${ST}/></g>`;
}
function bike(x, y, color, basket) {
  return `<g transform="translate(${x} ${y})">
    <circle cx="-34" cy="0" r="21" fill="none" ${S}/><circle cx="36" cy="0" r="21" fill="none" ${S}/>
    <path d="M-34 0 L-6 -34 L36 0 L2 0 L-6 -34 M2 0 L10 -38 M-16 -40 h18" fill="none" stroke="${color}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="M28 -40 q12 -6 16 2" fill="none" ${S}/>
    <circle cx="2" cy="0" r="6" fill="#cfd8dc" ${ST}/>
    ${basket ? `<path d="M34 -38 L58 -38 L53 -18 L38 -18Z" fill="#c99a5b" ${S}/>
      <path d="M37 -31 h18 M39 -25 h16" ${ST}/>
      <circle cx="42" cy="-43" r="6" fill="#e5638c" ${ST}/><circle cx="52" cy="-45" r="6" fill="#f2d492" ${ST}/>
      <circle cx="47" cy="-38" r="5" fill="#c8402e" ${ST}/>` : ''}
  </g>`;
}
function cat(x, y, color = '#e8913a') {
  return `<g transform="translate(${x} ${y})">
    <path d="M14 2 Q34 0 32 -20" fill="none" stroke="${color}" stroke-width="7" stroke-linecap="round"/>
    <ellipse cx="0" cy="-4" rx="19" ry="13" fill="${color}" ${S}/>
    <circle cx="-15" cy="-16" r="11" fill="${color}" ${S}/>
    <path d="M-24 -23 l-2 -10 9 5 M-8 -25 l3 -10 7 8" fill="${color}" ${S}/>
    <circle cx="-18" cy="-17" r="1.8" fill="${INK}"/><circle cx="-11" cy="-17" r="1.8" fill="${INK}"/>
    <path d="M-16 -11 q2 2 4 0 M-26 -12 h-7 M-25 -8 l-7 2" fill="none" ${ST}/>
    <path d="M-4 -15 q3 6 0 12 M5 -16 q3 7 0 13" fill="none" stroke="#b96a24" stroke-width="3" stroke-linecap="round"/></g>`;
}
function windowPane(x, y, w, h, fill = '#bfe0ea') {
  return `<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="3" fill="${fill}" ${S}/>
    <path d="M${x + w / 2} ${y} L${x + w / 2} ${y + h} M${x} ${y + h / 2} L${x + w} ${y + h / 2}" ${ST}/>
    <path d="M${x + 5} ${y + h - 7} L${x + w * 0.45} ${y + 6}" stroke="#ffffff" stroke-width="4" opacity=".55" stroke-linecap="round"/></g>`;
}

/* ---------------- PARIS ---------------- */
function parisScene(v) {
  const awning = v ? '#1f7a72' : '#c8402e';
  let stripes = '';
  for (let i = 0; i < 8; i++) {
    stripes += `<path d="M${182 + i * 35} 240 L${182 + i * 35 + 17} 240 L${176 + i * 35 + 17} 274 Q${182 + i * 35 + 8} 282 ${176 + i * 35} 274Z"
      fill="${i % 2 ? '#fff3dc' : awning}" ${ST}/>`;
  }
  const pots = v ? [196, 252] : [196, 224, 252];
  const flowerBox = pots.map(px => `<g><path d="M${px} 188 h22 l-3 13 h-16Z" fill="#b96a24" ${S}/>
    <circle cx="${px + 5}" cy="182" r="6" fill="#e5638c" ${ST}/><circle cx="${px + 12}" cy="177" r="6" fill="#c8402e" ${ST}/>
    <circle cx="${px + 18}" cy="183" r="5" fill="#f2d492" ${ST}/></g>`).join('');
  const croissants = (v ? [0, 1, 2] : [0, 1]).map(i =>
    `<g transform="translate(${392 + i * 21} 304)"><path d="M-11 4 Q-12 -8 0 -9 Q12 -8 11 4 Q0 10 -11 4Z" fill="#e0a458" ${S}/>
     <path d="M-5 -7 Q-3 0 -5 5 M4 -7 Q6 0 4 5" fill="none" stroke="#b96a24" stroke-width="2.4"/></g>`).join('');
  const clockHands = v
    ? `<path d="M512 118 L512 100 M512 118 L526 126" ${S}/>`
    : `<path d="M512 118 L500 104 M512 118 L525 106" ${S}/>`;
  return `<svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Paris café postcard">
  <defs><linearGradient id="psky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a8d8f0"/><stop offset=".65" stop-color="#dceef5"/><stop offset="1" stop-color="#fdeed3"/>
  </linearGradient></defs>
  <rect width="640" height="480" fill="url(#psky)"/>
  <circle cx="66" cy="58" r="27" fill="#ffd968" ${S}/>
  <path d="M66 18 v-10 M30 34 l-8 -8 M102 34 l8 -8 M24 66 h-12 M108 66 h12" stroke="#e3a72f" stroke-width="4" stroke-linecap="round"/>
  ${cloud(215, 52, .9)}${cloud(548, 34, .62)}
  ${bird(150, 92)}${bird(196, 76, .8)}${bird(392, 88, .9)}
  <!-- Eiffel tower peeking behind rooftops -->
  <g opacity=".92"><path d="M414 178 L438 44 L462 178 M424 118 h28 M419 150 h38 M438 44 V30"
    fill="none" stroke="#7d6a8a" stroke-width="5" stroke-linecap="round"/>
    <path d="M414 178 Q438 138 462 178" fill="none" stroke="#7d6a8a" stroke-width="4"/></g>
  <!-- side buildings -->
  <g><rect x="-6" y="128" width="158" height="268" fill="#f0dcbc" ${S}/>
    <path d="M-10 128 L70 92 L156 128Z" fill="#5b6b8c" ${S}/>
    ${windowPane(24, 152, 34, 48)}${windowPane(88, 152, 34, 48)}
    ${windowPane(24, 228, 34, 48, '#ffe9b8')}${windowPane(88, 228, 34, 48)}
    <path d="M18 206 h46 M82 206 h46 M18 282 h46 M82 282 h46" ${S}/></g>
  <g><rect x="486" y="118" width="160" height="278" fill="#ecd3ae" ${S}/>
    <path d="M482 118 L566 80 L650 118Z" fill="#5b6b8c" ${S}/>
    ${windowPane(584, 146, 36, 50)}${windowPane(584, 226, 36, 50, '#ffe9b8')}
    <path d="M578 202 h48 M578 282 h48" ${S}/></g>
  <!-- clock on the right building -->
  <g><circle cx="512" cy="118" r="27" fill="#fff8e8" ${S}/>
    <circle cx="512" cy="118" r="21" fill="none" ${ST}/>
    <path d="M512 99 v6 M512 131 v6 M493 118 h6 M525 118 h6" ${ST}/>${clockHands}
    <circle cx="512" cy="118" r="3.4" fill="${INK}"/></g>
  <!-- café facade -->
  <g><rect x="156" y="118" width="332" height="278" fill="#f7e8c8" ${S}/>
    <path d="M148 118 L322 76 L496 118Z" fill="#46536e" ${S}/>
    <rect x="196" y="82" width="26" height="30" fill="#c9b18c" ${S}/>
    <rect x="414" y="82" width="26" height="30" fill="#c9b18c" ${S}/>
    ${windowPane(196, 134, 40, 50)}${windowPane(292, 134, 40, 50, '#ffe9b8')}${windowPane(388, 134, 40, 50)}
    ${flowerBox}
    <rect x="176" y="258" width="292" height="138" fill="#f3dfba" ${S}/>
    <path d="M196 396 V292 Q196 272 222 272 Q248 272 248 292 V396Z" fill="#9fd3e0" ${S}/>
    <path d="M396 396 V292 Q396 272 422 272 Q448 272 448 292 V396Z" fill="#9fd3e0" ${S}/>
    <path d="M204 384 L240 292 M404 384 L440 292" stroke="#ffffff" stroke-width="5" opacity=".5" stroke-linecap="round"/>
    <path d="M290 396 V288 Q290 268 322 268 Q354 268 354 288 V396Z" fill="#7a4a2e" ${S}/>
    <path d="M302 396 V300 Q302 284 322 284 Q342 284 342 300 V396Z" fill="#a8d8f0" ${ST}/>
    <circle cx="346" cy="342" r="4" fill="#e3a72f" ${ST}/></g>
  <!-- sign + awning -->
  <g transform="rotate(-1 322 232)">
    <rect x="196" y="204" width="252" height="32" rx="6" fill="#33241a"/>
    <text x="322" y="228" text-anchor="middle" font-family="Georgia,serif" font-size="24"
      letter-spacing="4" fill="#ffd968">CAFÉ LUMIÈRE</text></g>
  ${stripes}
  <path d="M176 274 Q322 292 468 274" fill="none" ${ST}/>
  <!-- ground -->
  <rect x="0" y="396" width="640" height="84" fill="#d9c39a"/>
  <path d="M0 396 H640" ${S}/>
  ${[0, 1, 2, 3].map(r => `<path d="M${-20 + r * 14} ${416 + r * 17} Q320 ${404 + r * 17} 660 ${416 + r * 17}" fill="none" stroke="#b89b6d" stroke-width="2.4"/>`).join('')}
  ${[70, 170, 275, 385, 495, 590].map(x => `<path d="M${x} 398 L${x - 26} 480" stroke="#b89b6d" stroke-width="2.4"/>`).join('')}
  <!-- menu board -->
  <g transform="rotate(-3 76 360)">
    <path d="M44 312 h66 l4 84 h-74Z" fill="#3d4a42" ${S}/>
    <path d="M40 396 l-8 26 M114 396 l8 26" ${S}/>
    <text x="77" y="336" text-anchor="middle" font-family="Georgia,serif" font-size="15" fill="#ffd968">MENU</text>
    <text x="77" y="360" text-anchor="middle" font-family="Georgia,serif" font-size="14" font-weight="bold" fill="#fff8e8">${v ? 'SALADE' : 'SOUPE'}</text>
    <text x="77" y="382" text-anchor="middle" font-family="Georgia,serif" font-size="14" fill="#fff8e8">9 €</text></g>
  <!-- tables, chairs, guests -->
  <g>
    <ellipse cx="222" cy="368" rx="42" ry="11" fill="#fff8e8" ${S}/>
    <path d="M222 378 v26 M202 406 h40" ${S}/>
    <path d="M196 356 h17 l-3 11 h-11Z" fill="#ffffff" ${ST}/><path d="M213 359 q8 1 5 7" fill="none" ${ST}/>
    <path d="M238 352 h15 l-2 10 h-11Z" fill="#c8402e" ${ST}/>
    <path d="M158 404 v-34 M158 380 h26 M184 404 v-24" fill="none" stroke="#1f7a72" stroke-width="5" stroke-linecap="round"/>
    <path d="M262 404 v-34 M262 380 h-26 M236 404 v-24" fill="none" stroke="#1f7a72" stroke-width="5" stroke-linecap="round"/>
  </g>
  ${v ? '' : cat(166, 372)}
  <g><!-- seated guest with coffee -->
    <path d="M268 404 v-40 M268 380 h-24" fill="none" stroke="#1f7a72" stroke-width="5" stroke-linecap="round"/>
    <path d="M250 368 Q246 330 264 326 Q284 330 282 368 Q266 376 250 368Z" fill="#c8402e" ${S}/>
    <path d="M252 368 h32 l6 30 h-44Z" fill="#5b4a68" ${S}/>
    <path d="M262 398 l-4 10 M282 398 l6 10" ${S}/>
    <circle cx="266" cy="310" r="15" fill="#f2c49b" ${S}/>
    <path d="M251 306 Q252 290 267 290 Q282 291 281 306 Q268 297 251 306Z" fill="#2b2118" ${ST}/>
    <ellipse cx="270" cy="291" rx="17" ry="6" fill="#33241a" ${S}/>
    <path d="M252 338 Q238 350 232 360" fill="none" stroke="#c8402e" stroke-width="8" stroke-linecap="round"/>
    <circle cx="258" cy="311" r="1.8" fill="${INK}"/><circle cx="269" cy="311" r="1.8" fill="${INK}"/>
    <path d="M258 319 q5 4 10 0" fill="none" ${ST}/></g>
  <g><!-- waiter with tray -->
    <path d="M404 396 L402 348 M424 396 L422 348" stroke="#33241a" stroke-width="10" stroke-linecap="round"/>
    <path d="M392 350 Q390 306 412 304 Q434 306 432 350 Q412 357 392 350Z" fill="#ffffff" ${S}/>
    <path d="M398 350 h28 l-3 34 h-22Z" fill="#33241a" ${S}/>
    <circle cx="412" cy="288" r="15" fill="#e8b088" ${S}/>
    <path d="M397 284 Q398 268 413 268 Q428 269 427 284 Q414 275 397 284Z" fill="#33241a" ${ST}/>
    <path d="M404 306 l8 6 8 -6 -8 -5Z" fill="#c8402e" ${ST}/>
    <path d="M430 322 Q448 316 452 306" fill="none" stroke="#e8b088" stroke-width="8" stroke-linecap="round"/>
    <ellipse cx="414" cy="312" rx="40" ry="7" fill="#cfd8dc" ${S}/>
    ${croissants}
    <circle cx="406" cy="289" r="1.8" fill="${INK}"/><circle cx="417" cy="289" r="1.8" fill="${INK}"/>
    <path d="M406 297 q6 4 11 0" fill="none" ${ST}/></g>
  ${tree(600, 402, .82)}
  ${lamp(128, 402, false)}
  ${bike(548, 382, '#c8402e', !v)}
  ${pigeon(96, 448, 1)}${pigeon(452, 452, -1, '#b8c9d9')}${pigeon(492, 438, -1)}
  <path d="M330 446 q6 -8 12 0 M356 456 q6 -8 12 0" fill="none" ${ST}/>
  </svg>`;
}

/* ---------------- BARCELONA ---------------- */
function barcelonaScene(v) {
  const umbrella = v
    ? `<path d="M52 224 Q130 136 208 224 Q168 206 130 224 Q92 206 52 224Z" fill="#f2d492" ${S}/>
       ${[[88, 202], [122, 188], [156, 196], [104, 214], [146, 214], [178, 210]].map(([x, y]) =>
         `<circle cx="${x}" cy="${y}" r="7" fill="#c8402e" ${ST}/>`).join('')}`
    : `<path d="M52 224 Q130 136 208 224 Q168 206 130 224 Q92 206 52 224Z" fill="#fff3dc" ${S}/>
       ${[0, 1, 2, 3].map(i => `<path d="M130 180 L${62 + i * 39} 218 Q${82 + i * 39} 208 ${101 + i * 39} 218Z" fill="#c8402e" opacity=".92"/>`).join('')}
       <path d="M52 224 Q130 136 208 224 Q168 206 130 224 Q92 206 52 224Z" fill="none" ${S}/>`;
  const mosaicCenter = v
    ? `<circle cx="320" cy="428" r="17" fill="#2e5f8a" ${S}/><circle cx="320" cy="428" r="8" fill="#f2d492" ${ST}/>`
    : `<path d="M320 406 l6 15 16 1 -12 10 4 16 -14 -9 -14 9 4 -16 -12 -10 16 -1Z" fill="#e3a72f" ${S}/>`;
  return `<svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Barcelona Rambla postcard">
  <defs><linearGradient id="bsky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#8fd0f2"/><stop offset=".6" stop-color="#d8f0f7"/><stop offset="1" stop-color="#fff0d0"/>
  </linearGradient></defs>
  <rect width="640" height="480" fill="url(#bsky)"/>
  <circle cx="578" cy="56" r="28" fill="#ffd968" ${S}/>
  <path d="M578 16 v-10 M540 30 l-8 -8 M616 30 l8 -8 M534 62 h-12 M622 62 h12" stroke="#e3a72f" stroke-width="4" stroke-linecap="round"/>
  ${cloud(110, 48, .85)}${cloud(468, 66, .65)}
  ${bird(210, 84)}${bird(428, 96, .8)}
  <!-- Sagrada Família towers -->
  <g>
    ${[[258, 96], [300, 64], [342, 64], [384, 96]].map(([x, top]) => `
      <path d="M${x - 17} 252 L${x - 12} ${top + 34} Q${x} ${top} ${x + 12} ${top + 34} L${x + 17} 252Z" fill="#e8cf9f" ${S}/>
      <circle cx="${x}" cy="${top + 44}" r="7" fill="#fff3dc" ${ST}/>
      <path d="M${x} ${top + 62} v44 M${x} ${top + 122} v40" stroke="#c9a86a" stroke-width="4" stroke-linecap="round"/>
      <circle cx="${x}" cy="${top + 30}" r="5" fill="#c8402e" ${ST}/>`).join('')}
    ${v ? '' : `<path d="M300 34 v30 M291 45 h18" stroke="#8a6a34" stroke-width="5" stroke-linecap="round"/>`}
    <path d="M232 252 Q321 214 410 252 L410 286 L232 286Z" fill="#dec493" ${S}/>
    <path d="M282 286 v-34 q10 -14 20 0 v34 M322 286 v-40 q10 -14 20 0 v40 M362 286 v-34 q10 -14 20 0 v34" fill="#8a6a34" opacity=".55"/>
  </g>
  <!-- side buildings with balconies -->
  <g><rect x="-8" y="150" width="150" height="196" fill="#f2cfa0" ${S}/>
    <path d="M-12 150 H146" stroke="#b96a24" stroke-width="8"/>
    ${windowPane(18, 172, 32, 46)}${windowPane(84, 172, 32, 46, '#ffe9b8')}
    ${windowPane(18, 244, 32, 46, '#ffe9b8')}${windowPane(84, 244, 32, 46)}
    <path d="M12 224 h44 M78 224 h44 M12 296 h44 M78 296 h44" ${S}/></g>
  <g><rect x="498" y="150" width="150" height="196" fill="#efc493" ${S}/>
    <path d="M494 150 H652" stroke="#b96a24" stroke-width="8"/>
    ${windowPane(524, 172, 32, 46, '#ffe9b8')}${windowPane(588, 172, 32, 46)}
    ${windowPane(524, 244, 32, 46)}${windowPane(588, 244, 32, 46, '#ffe9b8')}
    <path d="M518 224 h44 M582 224 h44 M518 296 h44 M582 296 h44" ${S}/></g>
  <!-- promenade -->
  <path d="M0 346 H640 V480 H0Z" fill="#e8d7b4"/>
  <path d="M0 346 H640" ${S}/>
  <path d="M120 480 L268 346 M520 480 L372 346" stroke="#c9ae7e" stroke-width="3"/>
  ${[0, 1, 2, 3].map(r => `<path d="M0 ${374 + r * 26} Q320 ${362 + r * 26} 640 ${374 + r * 26}" fill="none" stroke="#c9ae7e" stroke-width="2.4"/>`).join('')}
  <!-- Miró-style mosaic medallion -->
  <g><circle cx="320" cy="428" r="46" fill="#f7ecd4" ${S}/>
    <circle cx="320" cy="428" r="38" fill="none" stroke="#c8402e" stroke-width="4" stroke-dasharray="7 6"/>
    <circle cx="292" cy="408" r="7" fill="#2e5f8a" ${ST}/><circle cx="350" cy="414" r="6" fill="#1f7a72" ${ST}/>
    <circle cx="298" cy="450" r="6" fill="#e5638c" ${ST}/><circle cx="346" cy="448" r="7" fill="#c8402e" ${ST}/>
    ${mosaicCenter}</g>
  ${tree(196, 352, .95, '#4e8f52')}${tree(452, 352, .95, '#4e8f52')}
  ${lamp(248, 356, false)}${lamp(398, 356, false)}
  <!-- flower kiosk -->
  <g>
    <rect x="66" y="262" width="128" height="88" fill="#7a4a2e" ${S}/>
    <path d="M66 292 h128 M66 322 h128" stroke="#5b3820" stroke-width="4"/>
    ${[[84, '#e5638c'], [110, '#f2d492'], [136, '#c8402e'], [162, '#e8913a']].map(([x, c]) =>
      `<path d="M${x} 292 l4 -22 M${x + 8} 292 l-2 -24" stroke="#4e8f52" stroke-width="3.4" stroke-linecap="round"/>
       <circle cx="${x + 4}" cy="264" r="9" fill="${c}" ${ST}/><circle cx="${x + 13}" cy="270" r="7" fill="${c}" ${ST}/>`).join('')}
    ${[[92, '#c8402e'], [124, '#e5638c'], [156, '#f2d492']].map(([x, c]) =>
      `<circle cx="${x}" cy="312" r="9" fill="${c}" ${ST}/><circle cx="${x + 14}" cy="316" r="7" fill="${c}" ${ST}/>`).join('')}
    <path d="M130 262 V214" ${S}/>
    ${umbrella}
    <rect x="88" y="330" width="84" height="20" rx="4" fill="#fff3dc" ${S}/>
    <text x="130" y="345" text-anchor="middle" font-family="Georgia,serif" font-size="14" letter-spacing="2" fill="${INK}">FLORS</text>
  </g>
  ${v ? '' : `<g transform="translate(204 240) scale(1.3)"><!-- parrot -->
    <path d="M0 0 Q-4 26 4 44 L14 40 Q6 18 12 2Z" fill="#1f9c72" ${S}/>
    <circle cx="8" cy="-8" r="11" fill="#27b083" ${S}/>
    <path d="M17 -10 q12 2 8 11 q-8 2 -11 -4Z" fill="#e3a72f" ${S}/>
    <circle cx="11" cy="-11" r="2" fill="${INK}"/>
    <path d="M2 8 Q-8 24 0 38 Q10 26 10 10Z" fill="#e5638c" ${ST}/>
    <path d="M4 44 q-4 22 -12 34 M10 42 q2 22 -2 36" stroke="#2e5f8a" stroke-width="6" fill="none" stroke-linecap="round"/></g>`}
  <!-- newspaper kiosk -->
  <g>
    <rect x="462" y="256" width="122" height="94" fill="#2e5f8a" ${S}/>
    <path d="M452 256 L523 224 L594 256Z" fill="#c8402e" ${S}/>
    <rect x="478" y="272" width="90" height="52" fill="#fff8e8" ${S}/>
    <text x="523" y="300" text-anchor="middle" font-family="Georgia,serif" font-size="27" font-weight="bold" fill="${INK}">${v ? 'MAR' : 'SOL'}</text>
    <path d="M488 310 h70 M496 318 h54" stroke="#9db3c8" stroke-width="3.4" stroke-linecap="round"/>
    ${[0, 1, 2].map(i => `<rect x="${478 + i * 32}" y="330" width="26" height="16" fill="${['#f2d492', '#e5638c', '#a8d8f0'][i]}" ${ST}/>`).join('')}
  </g>
  <!-- mosaic planters flanking the medallion -->
  ${[228, 386].map(x => `<g><path d="M${x} 392 h52 l-6 24 h-40Z" fill="#2e8f86" ${S}/>
    ${[0, 1, 2].map(i => `<circle cx="${x + 12 + i * 15}" cy="386" r="8" fill="${['#e5638c', '#f2d492', '#c8402e'][i]}" ${ST}/>`).join('')}</g>`).join('')}
  ${person(300, 356, { top: '#e3a72f', bottom: '#2e5f8a', hat: 'cap' })}
  ${person(436, 366, { top: '#e5638c', bottom: '#7a3b5e', skirt: true, hat: 'sun', hair: '#6b3a1e' })}
  ${v ? '' : `<g transform="translate(466 318) rotate(18)"><!-- fan -->
    <path d="M0 0 L-26 -30 Q0 -44 26 -30Z" fill="#c8402e" ${S}/>
    <path d="M0 0 L-14 -34 M0 0 L0 -38 M0 0 L14 -34" stroke="#ffd968" stroke-width="2.6"/></g>`}
  <path d="M448 330 Q462 324 466 316" fill="none" stroke="#f2c49b" stroke-width="8" stroke-linecap="round"/>
  ${person(222, 372, { top: '#1f7a72', bottom: '#f0dcbc', hair: '#1c1c1c' })}
  ${pigeon(150, 428, 1)}${pigeon(186, 442, 1, '#b8c9d9')}${v ? '' : pigeon(122, 446, 1)}
  ${pigeon(540, 436, -1)}${pigeon(576, 450, -1, '#b8c9d9')}
  <g font-family="Georgia,serif"><path d="M320 356 v-34" ${S}/>
    <rect x="262" y="300" width="116" height="23" rx="5" fill="#33241a" transform="rotate(-1 320 311)"/>
    <text x="320" y="316" text-anchor="middle" font-size="14" letter-spacing="3" fill="#ffd968">LA RAMBLA</text></g>
  </svg>`;
}

/* ---------------- AMSTERDAM ---------------- */
function amsterdamScene(v) {
  const houses = [
    [18, 96, 86, '#8a4a3a', 'step'], [106, 76, 80, '#5b4a68', 'point'], [188, 104, 84, '#a8642e', 'bell'],
    [274, 70, 78, '#3f5e5a', 'step'], [354, 98, 84, '#7a3b3b', 'point'], [440, 80, 80, '#4a5e7a', 'bell'],
    [522, 100, 100, '#96603a', 'step'],
  ];
  const houseSvg = houses.map(([x, top, w, color, gable], hi) => {
    const g = gable === 'step'
      ? `M${x} ${top + 34} h${w * .22} v-12 h${w * .2} v-12 h${w * .16} v12 h${w * .2} v12 h${w * .22}`
      : gable === 'point'
        ? `M${x} ${top + 34} L${x + w / 2} ${top} L${x + w} ${top + 34}`
        : `M${x} ${top + 34} Q${x + 6} ${top + 2} ${x + w / 2} ${top + 4} Q${x + w - 6} ${top + 2} ${x + w} ${top + 34}`;
    let wins = '';
    for (let r = 0; r < 3; r++) for (let c = 0; c < 2; c++) {
      const wx = x + 13 + c * (w - 40), wy = top + 52 + r * 52;
      const lit = (hi + r + c) % 3 === 0;
      wins += windowPane(wx, wy, 26, 38, lit ? '#ffe9b8' : '#cfe6ef');
    }
    return `<g><path d="M${x} 322 V${top + 34} ${g} V322Z" fill="${color}" ${S}/>
      <path d="M${x} ${top + 34} H${x + w}" stroke="#fff3dc" stroke-width="4"/>
      ${wins}
      <path d="M${x + w / 2 - 13} 322 v-34 q13 -10 26 0 v34Z" fill="#33241a" ${ST}/></g>`;
  }).join('');
  const tulips = (v ? [0, 1, 2, 3] : [0, 1, 2, 3, 4]).map(i => {
    const x = 552 + i * 15;
    return `<path d="M${x} 396 q-2 -18 2 -30" stroke="#4e8f52" stroke-width="3.4" fill="none"/>
      <path d="M${x - 6} 352 q0 14 8 14 q8 0 7 -14 l-4 5 -3 -6 -3 6Z" fill="${i % 2 ? '#e5638c' : '#c8402e'}" ${ST}/>`;
  }).join('');
  return `<svg viewBox="0 0 640 480" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Amsterdam canal postcard">
  <defs><linearGradient id="asky" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#a5cfe8"/><stop offset=".6" stop-color="#e3eef2"/><stop offset="1" stop-color="#fdeed3"/>
  </linearGradient>
  <linearGradient id="awater" x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" stop-color="#5e97a8"/><stop offset="1" stop-color="#2e5f73"/>
  </linearGradient></defs>
  <rect width="640" height="480" fill="url(#asky)"/>
  ${cloud(96, 44, .8)}${cloud(330, 34, .65)}${cloud(548, 48, .75)}
  ${bird(210, 66)}${bird(452, 58, .85)}
  <!-- church tower -->
  <g opacity=".85"><rect x="596" y="96" width="34" height="150" fill="#7d6a5a" ${S}/>
    <path d="M592 96 L613 52 L634 96Z" fill="#46536e" ${S}/>
    <circle cx="613" cy="126" r="10" fill="#fff8e8" ${ST}/></g>
  ${houseSvg}
  ${v ? '' : cat(150, 196, '#5b4a68')}
  ${v ? '' : `<g transform="translate(478 66)"><!-- weathervane rooster -->
    <path d="M0 14 V-6" ${S}/>
    <path d="M-12 2 Q-20 -12 -8 -14 Q-4 -22 4 -18 L14 -22 L10 -12 Q18 -6 10 0 Q0 6 -12 2Z" fill="#e3a72f" ${S}/>
    <path d="M14 -20 l9 3 -9 4Z" fill="#c8402e" ${ST}/><circle cx="8" cy="-15" r="1.8" fill="${INK}"/></g>`}
  <!-- quay + bridge -->
  <rect x="0" y="322" width="640" height="26" fill="#b89b6d"/>
  <path d="M0 322 H640" ${S}/>
  <path d="M-10 392 Q320 322 650 392 L650 420 Q320 352 -10 420Z" fill="#9a6a4a" ${S}/>
  <path d="M-10 392 Q320 322 650 392" fill="none" stroke="#7a4a2e" stroke-width="7"/>
  ${[60, 140, 220, 300, 380, 460, 540].map(x => {
    const y = 392 - Math.sin((x / 640) * Math.PI) * 44;
    return `<path d="M${x} ${y} v26" stroke="#7a4a2e" stroke-width="5" stroke-linecap="round"/>`;
  }).join('')}
  ${lamp(84, 372, !v)}
  ${lamp(566, 372, true)}
  ${bike(492, 362, '#2e5f8a', !v)}
  ${bike(150, 366, '#c8402e', true)}
  ${person(330, 340, { top: '#e3a72f', bottom: '#2e5f8a', hat: 'cap' })}
  ${person(384, 344, { top: '#1f7a72', bottom: '#5b4a68', skirt: true, hair: '#c9a86a' })}
  <!-- tulip planter -->
  <g><path d="M540 396 h86 l-7 26 h-72Z" fill="#7a4a2e" ${S}/>${tulips}</g>
  <g><path d="M22 400 h70 l-6 22 h-58Z" fill="#7a4a2e" ${S}/>
    ${[0, 1, 2, 3].map(i => { const x = 34 + i * 15; return `<path d="M${x} 400 q-2 -14 2 -24" stroke="#4e8f52" stroke-width="3.2" fill="none"/>
      <path d="M${x - 5} 362 q0 12 7 12 q7 0 6 -12 l-3 4 -3 -5 -3 5Z" fill="${i % 2 ? '#f2d492' : '#e5638c'}" ${ST}/>`; }).join('')}</g>
  <!-- canal -->
  <path d="M0 420 H640 V480 H0Z" fill="url(#awater)"/>
  ${[436, 452, 468].map((y, r) => `<path d="M${20 + r * 40} ${y} q22 -7 44 0 q22 7 44 0 M${330 + r * 30} ${y + 3} q22 -7 44 0 q22 7 44 0 M${520 - r * 24} ${y} q20 -6 40 0"
    fill="none" stroke="#cfe6ef" stroke-width="3" opacity=".65" stroke-linecap="round"/>`).join('')}
  <!-- boat -->
  <g>
    <path d="M212 448 L428 448 L404 474 L238 474Z" fill="#7a3b2e" ${S}/>
    <path d="M212 448 H428" stroke="#ffd968" stroke-width="5"/>
    <path d="M252 448 v-26 q68 -20 136 0 v26Z" fill="#f7ecd4" ${S}/>
    ${[276, 310, 344].map(x => windowPane(x, 424, 24, 20, '#a8d8f0')).join('')}
    <path d="M320 404 v-30" ${S}/>
    <path d="M320 374 h34 l-7 9 7 9 h-34Z" fill="#c8402e" ${S}/>
    <path d="M320 374 h12 v18 h-12Z" fill="#ffffff"/><path d="M320 386 h34" stroke="#2e5f8a" stroke-width="5"/>
    <text x="320" y="467" text-anchor="middle" font-family="Georgia,serif" font-size="17" font-weight="bold"
      letter-spacing="4" fill="#fff8e8">${v ? 'EMMA' : 'ANNA'}</text>
    <path d="M238 478 q80 8 164 0" fill="none" stroke="#cfe6ef" stroke-width="3" opacity=".6"/>
  </g>
  <!-- ducks -->
  <g transform="translate(112 452)">
    <ellipse cx="0" cy="0" rx="20" ry="12" fill="#f7f3e8" ${S}/>
    <circle cx="17" cy="-11" r="9" fill="#f7f3e8" ${S}/>
    <path d="M25 -11 l12 3 -12 5Z" fill="#e8913a" ${ST}/><circle cx="19" cy="-13" r="1.9" fill="${INK}"/>
    <path d="M-18 -4 L-30 -12 L-27 2Z" fill="#e8e0cc" ${ST}/></g>
  ${[0, 1, 2].slice(0, v ? 2 : 3).map(i => `<g transform="translate(${152 + i * 30} 460)">
    <ellipse cx="0" cy="0" rx="12" ry="8" fill="#f2d492" ${ST}/>
    <circle cx="10" cy="-7" r="6" fill="#f2d492" ${ST}/>
    <path d="M15 -7 l8 2 -8 3Z" fill="#e8913a" ${ST}/></g>`).join('')}
  <g font-family="Georgia,serif" transform="rotate(-7 168 392)"><rect x="92" y="380" width="152" height="23" rx="5" fill="#33241a"/>
    <text x="168" y="396" text-anchor="middle" font-size="13" letter-spacing="2" fill="#ffd968">HERENGRACHT</text></g>
  </svg>`;
}

const LEVELS = [
  {
    id: 'paris', city: 'Paris', country: 'France', scene: parisScene,
    capA: 'Paris, morning', capB: 'Paris, a moment later…',
    desc: 'A café terrace, a cat, and croissants that multiply.',
    diffs: [
      { x: 322, y: 256, r: 50, label: 'The awning changed colour' },
      { x: 166, y: 364, r: 34, label: 'The café cat vanished' },
      { x: 512, y: 118, r: 34, label: 'The clock tells a different time' },
      { x: 414, y: 306, r: 36, label: 'An extra croissant on the tray' },
      { x: 230, y: 186, r: 38, label: 'A flower pot went missing' },
      { x: 548, y: 356, r: 46, label: 'The bicycle lost its basket of flowers' },
      { x: 77, y: 356, r: 42, label: 'Soup became salad on the menu' },
    ],
  },
  {
    id: 'barcelona', city: 'Barcelona', country: 'Spain', scene: barcelonaScene,
    capA: 'Barcelona, midday', capB: 'Barcelona, siesta o’clock…',
    desc: 'La Rambla in full sun — parrots, mosaics and headlines.',
    diffs: [
      { x: 130, y: 202, r: 52, label: 'Stripes turned to polka dots' },
      { x: 210, y: 256, r: 40, label: 'The parrot flew away' },
      { x: 300, y: 46, r: 32, label: 'The tower cross is gone' },
      { x: 320, y: 428, r: 40, label: 'The mosaic star became a circle' },
      { x: 523, y: 296, r: 44, label: 'The headline changed: SOL → MAR' },
      { x: 466, y: 306, r: 36, label: 'Her fan disappeared' },
      { x: 150, y: 438, r: 44, label: 'One pigeon fewer on the promenade' },
    ],
  },
  {
    id: 'amsterdam', city: 'Amsterdam', country: 'Netherlands', scene: amsterdamScene,
    capA: 'Amsterdam, golden hour', capB: 'Amsterdam, lights coming on…',
    desc: 'Canal houses, a named boat, and ducklings in a row.',
    diffs: [
      { x: 320, y: 460, r: 52, label: 'The boat was renamed ANNA → EMMA' },
      { x: 150, y: 188, r: 36, label: 'The window cat slipped away' },
      { x: 492, y: 344, r: 48, label: 'The bicycle basket lost its tulips' },
      { x: 84, y: 288, r: 40, label: 'The bridge lamp went dark' },
      { x: 584, y: 378, r: 44, label: 'One tulip fewer in the planter' },
      { x: 478, y: 58, r: 36, label: 'The rooster weathervane vanished' },
      { x: 182, y: 458, r: 48, label: 'A duckling fell behind' },
    ],
  },
];
