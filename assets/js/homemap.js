// The home of the site: a full-screen, interactive illustrated map of Italy.
// The real outline of Italy, flat poster-style landmarks with curiosities, the seas,
// and the fifty cities as pins in the colour of their art form. Drag to move, wheel or pinch to zoom.
import { GEO } from './geo.js';
import { CITIES, ARTS } from './cities.js';

const RAD = Math.PI / 180;
const P = (lon, lat) => [GEO.tx + GEO.s * lon * RAD, GEO.ty - GEO.s * Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2))];
const r1 = (n) => Math.round(n * 10) / 10;
const K = { ink: '#141414', red: '#E2402A', sun: '#F3C22F', blue: '#2B57D6', green: '#2F8A5F', stone: '#E8DFCB', stone2: '#D2C3A3', terra: '#C8553A', white: '#FFFFFF', snow: '#F7F9FF', mount: '#9FB3D9' };

// Each drawing sits on (0,0) = its base, about 40 units tall.
export const LM = {
  arco: `<path fill="${K.stone2}" d="M-16,0V-26H16V0H8V-12A8,8 0 0 0-8,-12V0Z"/><rect fill="${K.stone}" x="-19" y="-31" width="38" height="6"/>`,
  mole: `<path fill="${K.stone}" d="M-12,0V-14H12V0Z"/><path fill="${K.stone2}" d="M-10,-14Q0,-34 10,-14Z"/><path fill="${K.ink}" d="M-2,-28L0,-58L2,-28Z"/><circle cx="0" cy="-59" r="2" fill="${K.sun}"/>`,
  duomo: `<path fill="${K.white}" stroke="${K.ink}" stroke-width="1.2" d="M-20,0V-14L-14,-20V-30L-12,-36L-10,-30V-22L-4,-26V-34L-2,-40L0,-48L2,-40L4,-34V-26L10,-22V-30L12,-36L14,-30V-20L20,-14V0Z"/><circle cx="0" cy="-50" r="1.8" fill="${K.sun}"/><path d="M-8,0V-8A3,3 0 0 1-2,-8V0M2,0V-8A3,3 0 0 1 8,-8V0" fill="none" stroke="${K.ink}" stroke-width="1"/>`,
  arena: `<ellipse cx="0" cy="-8" rx="24" ry="9" fill="${K.terra}"/><path d="M-24,-8V-16A24,9 0 0 1 24,-16V-8A24,9 0 0 0-24,-8Z" fill="#DA7A5C"/><g fill="${K.ink}" opacity=".55">${[-18, -10, -2, 6, 14].map(x => `<path d="M${x},-6v-5a2,2 0 0 1 4,0v5z"/>`).join('')}</g>`,
  gondola: `<path fill="${K.ink}" d="M-26,-4Q0,6 26,-10L28,-14Q24,-8 0,-6Q-20,-6 -28,-12Z"/><path d="M14,-6L20,-30" stroke="${K.ink}" stroke-width="1.6"/><rect x="2" y="-20" width="6" height="12" fill="${K.white}" stroke="${K.ink}" stroke-width=".8"/><path d="M2,-17h6M2,-14h6M2,-11h6" stroke="${K.red}" stroke-width="1.4"/><circle cx="5" cy="-23" r="3" fill="#F2C9A5"/><rect x="1" y="-27" width="8" height="3" fill="${K.ink}"/>`,
  pisa: `<g transform="rotate(5)"><rect x="-7" y="-46" width="14" height="46" fill="${K.white}" stroke="${K.ink}" stroke-width="1.2"/>${[-40, -32, -24, -16, -8].map(y => `<path d="M-7,${y}h14" stroke="${K.ink}" stroke-width=".8"/>`).join('')}<rect x="-5" y="-52" width="10" height="6" fill="${K.white}" stroke="${K.ink}" stroke-width="1.2"/></g>`,
  cupola: `<rect x="-16" y="-10" width="32" height="10" fill="${K.stone}"/><path fill="${K.terra}" d="M-13,-10Q-13,-34 0,-36Q13,-34 13,-10Z"/><path d="M-6,-12Q-6,-30 0,-35M6,-12Q6,-30 0,-35" stroke="${K.white}" stroke-width="1.6" fill="none"/><rect x="-3" y="-42" width="6" height="7" fill="${K.white}" stroke="${K.ink}" stroke-width=".8"/>`,
  colosseo: `<path fill="${K.stone2}" d="M-28,0V-26Q0,-34 28,-30V0Z"/><path fill="${K.stone}" d="M10,0V-30Q20,-31 28,-30V0Z"/><g fill="${K.ink}" opacity=".6">${[-23, -15, -7, 1].flatMap(x => [-6, -15, -23].map(y => `<path d="M${x},${y}v-4a2.5,2.5 0 0 1 5,0v4z"/>`)).join('')}</g>`,
  vesuvio: `<path fill="#7B6A8F" d="M-34,0L-8,-30H8L34,0Z"/><path fill="#5E4F72" d="M-8,-30H8L2,-24H-4Z"/><g fill="#C9C4D6" opacity=".9"><circle cx="0" cy="-38" r="6"/><circle cx="8" cy="-46" r="7"/><circle cx="18" cy="-52" r="5"/></g>`,
  etna: `<path fill="#6E5A7E" d="M-40,0L-10,-36H10L40,0Z"/><path fill="${K.snow}" d="M-10,-36H10L18,-26L10,-28L4,-24L-4,-29L-12,-26Z"/><path fill="${K.red}" d="M-3,-36L0,-44L3,-36Z"/><g fill="#D9D3E2"><circle cx="2" cy="-48" r="5"/><circle cx="10" cy="-55" r="6"/></g>`,
  trulli: [-14, 0, 14].map((x, i) => `<g transform="translate(${x} 0)"><rect x="-7" y="-12" width="14" height="12" fill="${K.white}" stroke="${K.ink}" stroke-width="1"/><path fill="#6F6A63" d="M-8,-12L0,-${28 + i * 3}L8,-12Z"/><circle cx="0" cy="-${29 + i * 3}" r="1.6" fill="${K.white}"/></g>`).join(''),
  nuraghe: `<path fill="${K.stone2}" d="M-12,0L-8,-30H8L12,0Z"/><path d="M-11,-8H11M-10,-16H10M-9,-24H9" stroke="#B5A37E" stroke-width="1.2"/><path d="M-3,0V-7A3,3 0 0 1 3,-7V0Z" fill="${K.ink}"/>`,
  tempio: `<rect x="-22" y="-6" width="44" height="6" fill="${K.stone}"/>${[-18, -9, 0, 9, 18].map(x => `<rect x="${x - 2.5}" y="-26" width="5" height="20" fill="${K.stone}"/>`).join('')}<path fill="${K.stone2}" d="M-24,-26L0,-36L24,-26Z"/>`,
  bergamotto: `<path d="M0,0V-14" stroke="#7A5A3A" stroke-width="2.4"/><circle cx="0" cy="-20" r="10" fill="${K.green}"/><circle cx="-4" cy="-22" r="2.6" fill="#C9D84A"/><circle cx="4" cy="-17" r="2.6" fill="#C9D84A"/><circle cx="3" cy="-25" r="2.4" fill="#C9D84A"/>`,
  olive: `<path d="M0,0V-10" stroke="#6E5A42" stroke-width="2.4"/><ellipse cx="0" cy="-16" rx="12" ry="9" fill="#8FA88A"/><ellipse cx="-5" cy="-19" rx="6" ry="5" fill="#A7BFA0"/>`,
  vines: [-12, -4, 4, 12].map(x => `<path d="M${x},0V-10" stroke="#6E5A42" stroke-width="1.4"/><circle cx="${x}" cy="-12" r="3.6" fill="${K.green}"/><circle cx="${x + 1.5}" cy="-7" r="1.6" fill="#7A3B6E"/>`).join(''),
  cypress: `<path d="M0,0V-6" stroke="#5B4632" stroke-width="2"/><path fill="${K.green}" d="M0,-6C-6,-12 -5,-30 0,-38C5,-30 6,-12 0,-6Z"/>`,
  boat: `<path fill="${K.white}" d="M0,-6V-34L16,-8Z"/><path fill="${K.red}" d="M-2,-8V-26L-12,-8Z"/><path fill="${K.ink}" d="M-14,-4H18L13,2H-10Z"/>`,
};
// Landmarks with a story: [drawing, lon, lat, scale, Italian name, English curiosity]
export const MARKS = [
  ['arco', 6.95, 45.97, 1.5, 'L’Arco di Augusto', 'Aosta was founded by the Romans in 25 BC; its arch still welcomes travellers.'],
  ['mole', 7.3, 44.9, 1.45, 'La Mole Antonelliana', 'Turin’s symbol, 167 metres tall, is home to the National Cinema Museum.'],
  ['duomo', 8.95, 45.66, 1.4, 'Il Duomo di Milano', 'It took almost six centuries to finish, and it bristles with spires and statues.'],
  ['arena', 10.72, 45.2, 1.35, 'L’Arena di Verona', 'A Roman amphitheatre where opera has been staged every summer since 1913.'],
  ['gondola', 12.95, 44.95, 1.4, 'La gondola', 'Venetian gondolas have been painted black for centuries.'],
  ['pisa', 10.12, 43.5, 1.35, 'La Torre di Pisa', 'It started to lean while it was still being built, in the twelfth century.'],
  ['cupola', 11.78, 43.95, 1.35, 'La Cupola del Brunelleschi', 'Florence’s cathedral dome is the largest brick dome ever built.'],
  ['colosseo', 12.45, 42.38, 1.35, 'Il Colosseo', 'Rome’s amphitheatre could hold more than 50,000 spectators.'],
  ['vesuvio', 14.42, 41.12, 1.2, 'Il Vesuvio', 'In 79 AD it buried Pompeii and Herculaneum under ash.'],
  ['trulli', 16.95, 40.55, 1.2, 'I trulli di Alberobello', 'White stone houses with cone roofs, built without mortar. UNESCO World Heritage.'],
  ['etna', 14.95, 37.62, 1.4, 'L’Etna', 'The highest active volcano in Europe.'],
  ['nuraghe', 8.75, 40.15, 1.5, 'Il nuraghe', 'Bronze Age stone towers: thousands of them still stand in Sardinia.'],
  ['tempio', 13.55, 37.45, 1.25, 'La Valle dei Templi', 'Greek temples near Agrigento, built in the fifth century BC.'],
  ['bergamotto', 16.2, 38.55, 1.2, 'Il bergamotto', 'Most of the world’s bergamot grows near Reggio Calabria; it perfumes Earl Grey tea.'],
  ['olive', 16.4, 41.3, 1.2, 'Gli ulivi di Puglia', 'Puglia has tens of millions of olive trees, some of them hundreds of years old.'],
  ['vines', 8.05, 44.55, 1.2, 'Le Langhe', 'The vineyard hills of Piemonte, a UNESCO World Heritage landscape.'],
  ['cypress', 11.0, 43.35, 1.3, 'I cipressi toscani', 'Rows of cypresses along country roads: the most painted view of Tuscany.'],
];
const DECOR = [
  ['olive', 17.85, 40.55, 1.1], ['olive', 15.95, 38.95, 1.0], ['cypress', 11.12, 43.25, 1.1], ['cypress', 11.75, 43.05, 1.2], ['cypress', 12.0, 43.6, 1.05], ['cypress', 12.95, 42.6, 1.05],
  ['vines', 11.6, 46.25, 1.1], ['vines', 13.25, 46.05, 1.0],
  ['boat', 10.6, 42.25, 1.5], ['boat', 15.3, 43.25, 1.35], ['boat', 18.6, 38.95, 1.35], ['boat', 11.5, 39.7, 1.5], ['boat', 7.7, 43.25, 1.2], ['boat', 12.3, 36.6, 1.2],
];
const HILLS = [[9.6, 44.45], [10.4, 44.2], [11.3, 44.0], [12.2, 43.5], [12.9, 43.0], [13.5, 42.55], [14.2, 42.0], [14.9, 41.5], [15.7, 40.75], [16.2, 39.6], [16.25, 38.6], [9.4, 40.7], [9.0, 39.6], [14.1, 37.95], [13.0, 38.0]];
const ALPS = [[7.25, 45.92], [7.85, 45.98], [8.5, 46.1], [9.3, 46.25], [10.05, 46.35], [10.75, 46.55], [11.5, 46.7], [12.25, 46.55], [12.95, 46.4], [9.75, 46.05], [11.0, 46.25], [8.0, 45.75]];
export const SEAS = [
  ['Mar Ligure', 8.5, 43.75, 'Genoa’s sea, between the Riviera and Corsica.'],
  ['Mar Tirreno', 11.3, 40.6, 'The sea of Rome, Naples and Sardinia, named after the Etruscans.'],
  ['Mare Adriatico', 15.2, 42.9, 'Venice’s sea: Italy on one side, Croatia and Albania on the other.'],
  ['Mar Ionio', 17.7, 38.4, 'The sea between Calabria, Sicily and Greece.'],
  ['Canale di Sicilia', 12.0, 36.95, 'Only about 145 km of sea separate Sicily from Tunisia.'],
];
const LABELS = ['aosta', 'torino', 'milano', 'venezia', 'bologna', 'firenze', 'roma', 'napoli', 'bari', 'palermo', 'cagliari', 'genova', 'trieste', 'reggio'];
const ITALY = { x: 360, y: 40, w: 900, h: 1080 };
const MINW = 300; // the closest zoom, in map units across the screen

export function drawMap(host, { done = [], onPick, onOpen, onMark, onHide, onHover, onHoverMove, onView, intro = false, focusPad = () => ({ left: 0, right: 0, top: 0, bottom: 0 }) }) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const B = 3000;
  const alps = ALPS.map(([lo, la], i) => { const [x, y] = P(lo, la); const h = 40 + (i % 3) * 12; return `<g transform="translate(${r1(x)} ${r1(y)})"><path fill="${K.mount}" d="M-${h * .8},0L0,-${h}L${h * .8},0Z"/><path fill="${K.snow}" d="M0,-${h}L-${h * .26},-${h * .66}L-${h * .08},-${h * .72}L0,-${h * .62}L${h * .1},-${h * .72}L${h * .26},-${h * .66}Z"/></g>`; }).join('');
  const hills = HILLS.map(([lo, la], i) => { const [x, y] = P(lo, la); const w = 34 + (i % 3) * 8; return `<path fill="${i % 2 ? '#CFE3C4' : '#BFD9B2'}" d="M${r1(x - w)},${r1(y)}Q${r1(x - w / 2)},${r1(y - 22)} ${r1(x)},${r1(y - 18)}T${r1(x + w)},${r1(y)}Z"/>`; }).join('');
  const deco = DECOR.map(([k, lo, la, sc]) => { const [x, y] = P(lo, la); return `<g transform="translate(${r1(x)} ${r1(y)})"><g class="ms" style="--sc:${sc}">${LM[k]}</g></g>`; }).join('');
  const marks = MARKS.map(([k, lo, la, sc], i) => { const [x, y] = P(lo, la); return `<g class="mark" data-mark="${i}" tabindex="0" role="button" aria-label="${MARKS[i][4]}" transform="translate(${r1(x)} ${r1(y)})"><g class="ms" style="--sc:${sc}">${LM[k]}<rect class="hit" x="-30" y="-50" width="60" height="54" fill="transparent"/></g></g>`; }).join('');
  const seas = SEAS.map(([t, lo, la], i) => { const [x, y] = P(lo, la); return `<g class="sea" data-sea="${i}" transform="translate(${r1(x)} ${r1(y)})"><text class="m-sea" text-anchor="middle">${t}</text></g>`; }).join('');
  const waves = Array.from({ length: 90 }, (_, i) => { const x = -300 + (i * 197) % 2200, y = -250 + (i * 311) % 1700; return `<path class="m-wave" d="M${x},${y}q6,-5 12,0t12,0"/>`; }).join('');
  const pins = CITIES.map((c, i) => {
    const [x, y] = P(c.lon, c.lat), a = ARTS[c.art], got = done.includes(c.id), major = LABELS.includes(c.id);
    return `<g class="pin ${c.open ? 'open' : ''} ${got ? 'got' : ''} ${major ? 'major' : ''}" data-city="${c.id}" tabindex="0" role="button" aria-label="${c.name}, ${a.it}" transform="translate(${r1(x)} ${r1(y)})" style="--i:${i}">
      <g class="pin-s">
      ${c.open ? `<circle class="pulse" r="11" fill="${a.bg}"/>` : ''}
      <circle class="dot" r="${c.open ? 11 : 8}" fill="${a.bg}"/>
      ${got ? `<path d="M-4,0l3,3 5,-6" fill="none" stroke="${a.fg}" stroke-width="2.2" stroke-linecap="round"/>` : ''}
      <circle class="hit" r="17" fill="transparent"/>
      <text class="m-lbl ${major ? '' : 'small'}" x="${major ? 15 : 13}" y="5">${c.name}</text></g></g>`;
  }).join('');
  host.innerHTML = `<svg class="imap intro" role="group" aria-label="Mappa d’Italia con le 50 città del corso" preserveAspectRatio="xMidYMid meet">
    <rect x="-${B}" y="-${B}" width="${B * 3}" height="${B * 3}" fill="#D7E5F7"/>
    ${waves}
    <path d="${GEO.italy}" fill="#B9CDEB" transform="translate(5 7)"/>
    <path class="m-land" d="${GEO.italy}"/>
    ${GEO.sanMarino ? `<path class="m-land" d="${GEO.sanMarino}"/>` : ''}
    ${hills}${alps}${seas}${deco}${marks}
    <g class="pins">${pins}</g>
  </svg>`;
  const svg = host.querySelector('svg');
  svg.addEventListener('pointerleave', () => onHover?.(null));

  /* ---------- view: pan and zoom ---------- */
  const view = { x: 0, y: 0, w: 1000, h: 1000 };
  const box = () => svg.getBoundingClientRect();
  const aspect = () => { const r = box(); return Math.max(1, r.width) / Math.max(1, r.height); };
  // k = map units per screen pixel; pins, names and seas are counter-scaled so they keep their size on screen
  const apply = () => {
    svg.setAttribute('viewBox', `${r1(view.x)} ${r1(view.y)} ${r1(view.w)} ${r1(view.h)}`);
    const k = view.w / Math.max(1, box().width);
    svg.style.setProperty('--ps', Math.min(1.5, Math.max(.32, k / 1.05)).toFixed(3));
    svg.style.setProperty('--ms', Math.min(1.2, Math.max(.45, Math.pow(k / 1.05, .65))).toFixed(3)); // landmarks grow gently when zooming in
    svg.classList.toggle('near', k < .95);
    onView?.(k);
  };
  function clamp(v) {
    const a = aspect();
    const maxW = Math.max(ITALY.w * 1.7, ITALY.h * 1.7 * a), minW = MINW;
    const cx = v.x + v.w / 2, cy = v.y + (v.h || v.w / a) / 2;
    v.w = Math.min(Math.max(v.w, minW), maxW); v.h = v.w / a;
    v.x = cx - v.w / 2; v.y = cy - v.h / 2;
    v.x = Math.min(Math.max(v.x, ITALY.x - v.w * .75), ITALY.x + ITALY.w - v.w * .25);
    v.y = Math.min(Math.max(v.y, ITALY.y - v.h * .75), ITALY.y + ITALY.h - v.h * .25);
    return v;
  }
  // Fit Italy into the part of the screen that floating cards leave free
  function fitItaly() {
    const r = box(), pad = focusPad(), a = aspect();
    const fw = Math.max(220, r.width - pad.left - pad.right), fh = Math.max(220, r.height - pad.top - pad.bottom);
    const k = Math.max(ITALY.w / fw, ITALY.h / fh) * 1.03;
    const w = r.width * k;
    return { x: ITALY.x + ITALY.w / 2 - (pad.left + fw / 2) * k, y: ITALY.y + ITALY.h / 2 - (pad.top + fh / 2) * k, w, h: w / a };
  }
  let anim = null;
  function animateTo(t, dur = 700) {
    cancelAnimationFrame(anim);
    if (reduced) { Object.assign(view, t); apply(); return; }
    const f = { ...view }, t0 = performance.now(), ease = (q) => 1 - Math.pow(1 - q, 3);
    const step = (now) => { const q = ease(Math.min(1, (now - t0) / dur)); for (const k of ['x', 'y', 'w', 'h']) view[k] = f[k] + (t[k] - f[k]) * q; apply(); if (q < 1) anim = requestAnimationFrame(step); };
    anim = requestAnimationFrame(step);
  }
  const toWorld = (cx, cy) => { const r = box(); return [view.x + (cx - r.left) / r.width * view.w, view.y + (cy - r.top) / r.height * view.h]; };
  function zoomAt(cx, cy, f) {
    const [wx, wy] = toWorld(cx, cy), r = box(), a = aspect();
    const nw = Math.min(Math.max(view.w / f, MINW), Math.max(ITALY.w * 1.7, ITALY.h * 1.7 * a));
    const fx = (cx - r.left) / r.width, fy = (cy - r.top) / r.height;
    Object.assign(view, clamp({ x: wx - fx * nw, y: wy - fy * (nw / a), w: nw, h: nw / a })); apply();
  }
  function zoomAnim(cx, cy, f, dur = 420) {
    const [wx, wy] = toWorld(cx, cy), r = box(), a = aspect();
    const nw = Math.min(Math.max(view.w / f, MINW), Math.max(ITALY.w * 1.7, ITALY.h * 1.7 * a));
    const fx = (cx - r.left) / r.width, fy = (cy - r.top) / r.height;
    animateTo(clamp({ x: wx - fx * nw, y: wy - fy * (nw / a), w: nw, h: nw / a }), dur);
  }
  svg.addEventListener('wheel', (e) => { e.preventDefault(); moved = true; cancelAnimationFrame(anim); zoomAt(e.clientX, e.clientY, Math.exp(-e.deltaY * (e.ctrlKey ? .01 : .0016))); }, { passive: false });
  const ptrs = new Map();
  let moved = false, dragged = false, last = null, down = null, startDist = 0, startW = 0, ptr = 'mouse', vel = [0, 0], lastT = 0, lastTap = 0;
  svg.addEventListener('pointerdown', (e) => {
    ptr = e.pointerType; ptrs.set(e.pointerId, [e.clientX, e.clientY]); cancelAnimationFrame(anim);
    dragged = false; down = last = [e.clientX, e.clientY];
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; startDist = Math.hypot(a[0] - b[0], a[1] - b[1]); startW = view.w; }
  });
  svg.addEventListener('pointermove', (e) => {
    if (!ptrs.has(e.pointerId)) { if (e.pointerType === 'mouse') { hover(e.target); onHoverMove?.(e); } return; }
    ptrs.set(e.pointerId, [e.clientX, e.clientY]);
    if (ptrs.size === 2) { const [a, b] = [...ptrs.values()]; const d = Math.hypot(a[0] - b[0], a[1] - b[1]); zoomAt((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, view.w / (startW * startDist / d)); dragged = true; return; }
    if (!dragged && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 6) return;
    if (!svg.hasPointerCapture(e.pointerId)) { try { svg.setPointerCapture(e.pointerId); } catch { /* */ } }
    const r = box(), dx = e.clientX - last[0], dy = e.clientY - last[1], now = performance.now();
    view.x -= dx / r.width * view.w; view.y -= dy / r.height * view.h;
    vel = [dx / Math.max(8, now - lastT), dy / Math.max(8, now - lastT)]; lastT = now;
    clamp(view); apply(); last = [e.clientX, e.clientY];
    if (!dragged) { dragged = true; moved = true; svg.classList.add('dragging'); onHide?.(); }
  });
  const up = (e) => {
    ptrs.delete(e.pointerId); svg.classList.remove('dragging');
    if (ptrs.size === 1) last = [...ptrs.values()][0];
    if (dragged && e.type === 'pointerup' && ptrs.size === 0 && !reduced && performance.now() - lastT < 80) glide();
    if (!dragged && e.type === 'pointerup') {
      const el = document.elementFromPoint(e.clientX, e.clientY), now = performance.now();
      // a double tap or double click on empty map zooms in there
      if (ptr !== 'mouse' && !target(el) && now - lastTap < 320) { zoomAnim(e.clientX, e.clientY, 1.8); lastTap = 0; return; }
      lastTap = now; tap(el, ptr === 'mouse');
    }
  };
  function glide() {
    let [vx, vy] = vel; const r = box();
    const step = () => {
      vx *= .92; vy *= .92;
      view.x -= vx * 16 / r.width * view.w; view.y -= vy * 16 / r.height * view.h;
      clamp(view); apply();
      if (Math.hypot(vx, vy) > .02) anim = requestAnimationFrame(step);
    };
    cancelAnimationFrame(anim); anim = requestAnimationFrame(step);
  }
  svg.addEventListener('dblclick', (e) => { if (!target(e.target)) { e.preventDefault(); zoomAnim(e.clientX, e.clientY, 1.8); } });
  svg.addEventListener('pointerup', up);
  svg.addEventListener('pointercancel', up);
  addEventListener('resize', () => { if (moved) { clamp(view); apply(); } });

  /* ---------- hover, tap and keyboard ---------- */
  let sel = null;
  const select = (g) => { svg.querySelectorAll('.sel').forEach(x => x.classList.remove('sel')); if (g) g.classList.add('sel'); sel = g; };
  function show(g) {
    if (!g) return;
    select(g);
    if (g.matches('.pin')) onPick(CITIES.find(x => x.id === g.dataset.city));
    else if (g.matches('.mark')) onMark(MARKS[+g.dataset.mark], 'mark');
    else if (g.matches('.sea')) onMark(SEAS[+g.dataset.sea], 'sea');
  }
  const target = (el) => el?.closest?.('.pin, .mark, .sea');
  function hover(el) { const g = target(el); onHover?.(g); if (g && g !== sel) show(g); }
  // a mouse click on a city opens it; on touch, the first tap shows the card and the second opens
  function tap(el, mouse) {
    const g = target(el); if (!g) return;
    if (g.matches('.pin') && (mouse || g === sel)) { show(g); onOpen(CITIES.find(x => x.id === g.dataset.city)); return; }
    show(g);
  }
  svg.addEventListener('focusin', (e) => show(target(e.target)));
  svg.addEventListener('keydown', (e) => { const g = target(e.target); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tap(g, true); } });

  host.addEventListener('keydown', (e) => {
    if (e.target !== host && !e.target.closest('.pin, .mark, .sea')) return;
    const r = box(), step = .18;
    const pan = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }[e.key];
    if (pan) { e.preventDefault(); animateTo(clamp({ ...view, x: view.x + pan[0] * view.w, y: view.y + pan[1] * view.h }), 260); }
    else if (e.key === '+' || e.key === '=') { e.preventDefault(); zoomAnim(r.left + r.width / 2, r.top + r.height / 2, 1.5); }
    else if (e.key === '-' || e.key === '_') { e.preventDefault(); zoomAnim(r.left + r.width / 2, r.top + r.height / 2, 1 / 1.5); }
    else if (e.key === '0' || e.key === 'Home') { e.preventDefault(); animateTo(clamp(fitItaly())); }
  });
  Object.assign(view, clamp(fitItaly())); apply();
  if (intro && !reduced) requestAnimationFrame(() => svg.classList.add('go')); else svg.classList.add('go', 'still');
  return {
    home: () => { moved = false; animateTo(clamp(fitItaly())); },
    refitIfStill: () => { if (!moved) { Object.assign(view, clamp(fitItaly())); apply(); } },
    zoomBy: (f) => { const r = box(); zoomAnim(r.left + r.width / 2, r.top + r.height / 2, f); },
    focus: (id) => { const c = CITIES.find(x => x.id === id); if (!c) return; const [x, y] = P(c.lon, c.lat); const a = aspect(), w = 460; animateTo(clamp({ x: x - w / 2, y: y - w / a / 2, w, h: w / a })); show(svg.querySelector(`.pin[data-city="${id}"]`)); },
    refit: () => { Object.assign(view, clamp(fitItaly())); apply(); },
  };
}
