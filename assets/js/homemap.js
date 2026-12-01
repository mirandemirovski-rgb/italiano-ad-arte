// The illustrated map on the home page: the real outline of Italy, flat poster-style landmarks,
// and the fifty cities as pins in the colour of their art form.
import { GEO } from './geo.js';
import { CITIES, ARTS } from './cities.js';

const RAD = Math.PI / 180;
const P = (lon, lat) => [GEO.tx + GEO.s * lon * RAD, GEO.ty - GEO.s * Math.log(Math.tan(Math.PI / 4 + lat * RAD / 2))];
const r1 = (n) => Math.round(n * 10) / 10;
const K = { ink: '#141414', red: '#E2402A', sun: '#F3C22F', blue: '#2B57D6', deep: '#1B3A9E', green: '#2F8A5F', leaf: '#8FC49F', stone: '#E8DFCB', stone2: '#D2C3A3', terra: '#C8553A', white: '#FFFFFF', snow: '#F7F9FF', mount: '#9FB3D9' };

// Each landmark is drawn around (0,0) = its base, about 40 units tall.
const LM = {
  arco: `<path fill="${K.stone2}" d="M-16,0V-26H16V0H8V-12A8,8 0 0 0-8,-12V0Z"/><rect fill="${K.stone}" x="-19" y="-31" width="38" height="6"/>`,
  mole: `<path fill="${K.stone}" d="M-12,0V-14H12V0Z"/><path fill="${K.stone2}" d="M-10,-14Q0,-34 10,-14Z"/><path fill="${K.ink}" d="M-2,-28L0,-58L2,-28Z"/><circle cx="0" cy="-59" r="2" fill="${K.sun}"/>`,
  duomo: `<path fill="${K.white}" stroke="${K.ink}" stroke-width="1.2" d="M-20,0V-14L-14,-20V-30L-12,-36L-10,-30V-22L-4,-26V-34L-2,-40L0,-48L2,-40L4,-34V-26L10,-22V-30L12,-36L14,-30V-20L20,-14V0Z"/><circle cx="0" cy="-50" r="1.8" fill="${K.sun}"/><path d="M-8,0V-8A3,3 0 0 1-2,-8V0M2,0V-8A3,3 0 0 1 8,-8V0" fill="none" stroke="${K.ink}" stroke-width="1"/>`,
  arena: `<ellipse cx="0" cy="-8" rx="24" ry="9" fill="${K.terra}"/><path d="M-24,-8V-16A24,9 0 0 1 24,-16V-8A24,9 0 0 0-24,-8Z" fill="#DA7A5C"/><g fill="${K.ink}" opacity=".55">${[-18, -10, -2, 6, 14].map(x => `<path d="M${x},-6v-5a2,2 0 0 1 4,0v5z"/>`).join('')}</g>`,
  gondola: `<path fill="${K.ink}" d="M-26,-4Q0,6 26,-10L28,-14Q24,-8 0,-6Q-20,-6 -28,-12Z"/><path d="M14,-6L20,-30" stroke="${K.ink}" stroke-width="1.6"/><rect x="2" y="-20" width="6" height="12" fill="${K.white}" stroke="${K.ink}" stroke-width=".8"/><path d="M2,-17h6M2,-14h6M2,-11h6" stroke="${K.red}" stroke-width="1.4"/><circle cx="5" cy="-23" r="3" fill="#F2C9A5"/><rect x="1" y="-27" width="8" height="3" fill="${K.ink}"/>`,
  pisa: `<g transform="rotate(5)"><rect x="-7" y="-46" width="14" height="46" fill="${K.white}" stroke="${K.ink}" stroke-width="1.2"/>${[-40, -32, -24, -16, -8].map(y => `<path d="M-7,${y}h14" stroke="${K.ink}" stroke-width=".8"/>`).join('')}<rect x="-5" y="-52" width="10" height="6" fill="${K.white}" stroke="${K.ink}" stroke-width="1.2"/></g>`,
  cupola: `<rect x="-16" y="-10" width="32" height="10" fill="${K.stone}"/><path fill="${K.terra}" d="M-13,-10Q-13,-34 0,-36Q13,-34 13,-10Z"/><path d="M-6,-12Q-6,-30 0,-35M6,-12Q6,-30 0,-35" stroke="${K.white}" stroke-width="1.6" fill="none"/><rect x="-3" y="-42" width="6" height="7" fill="${K.white}" stroke="${K.ink}" stroke-width=".8"/>`,
  colosseo: `<path fill="${K.stone2}" d="M-28,0V-26Q0,-34 28,-30V0Z"/><path fill="${K.stone}" d="M10,0V-30Q20,-31 28,-30V0Z"/><g fill="${K.ink}" opacity=".6">${[-23, -15, -7, 1].flatMap(x => [-6, -15, -23].map(y => `<path d="M${x},${y}v-4a2.5,2.5 0 0 1 5,0v4z"/>`)).join('')}</g>`,
  vesuvio: `<path fill="#7B6A8F" d="M-34,0L-8,-30H8L34,0Z"/><path fill="#5E4F72" d="M-8,-30H8L2,-24H-4Z"/><g fill="#C9C4D6" opacity=".9"><circle cx="0" cy="-38" r="6"/><circle cx="8" cy="-46" r="7"/><circle cx="18" cy="-52" r="5"/></g>`,
  etna: `<path fill="#6E5A7E" d="M-40,0L-10,-36H10L40,0Z"/><path fill="${K.snow}" d="M-10,-36H10L18,-26L10,-28L4,-24L-4,-29L-12,-26Z"/><g fill="${K.red}"><path d="M-3,-36L0,-44L3,-36Z"/></g><g fill="#D9D3E2"><circle cx="2" cy="-48" r="5"/><circle cx="10" cy="-55" r="6"/></g>`,
  olive: `<path d="M0,0V-10" stroke="#6E5A42" stroke-width="2.4"/><ellipse cx="0" cy="-16" rx="12" ry="9" fill="#8FA88A"/><ellipse cx="-5" cy="-19" rx="6" ry="5" fill="#A7BFA0"/>`,
  vines: [-12, -4, 4, 12].map(x => `<path d="M${x},0V-10" stroke="#6E5A42" stroke-width="1.4"/><circle cx="${x}" cy="-12" r="3.6" fill="${K.green}"/><circle cx="${x + 1.5}" cy="-7" r="1.6" fill="#7A3B6E"/>`).join(''),
  trulli: [-14, 0, 14].map((x, i) => `<g transform="translate(${x} 0)"><rect x="-7" y="-12" width="14" height="12" fill="${K.white}" stroke="${K.ink}" stroke-width="1"/><path fill="#6F6A63" d="M-8,-12L0,-${28 + i * 3}L8,-12Z"/><circle cx="0" cy="-${29 + i * 3}" r="1.6" fill="${K.white}"/></g>`).join(''),
  nuraghe: `<path fill="${K.stone2}" d="M-12,0L-8,-30H8L12,0Z"/><path d="M-11,-8H11M-10,-16H10M-9,-24H9" stroke="#B5A37E" stroke-width="1.2"/><path d="M-3,0V-7A3,3 0 0 1 3,-7V0Z" fill="${K.ink}"/>`,
  tempio: `<rect x="-22" y="-6" width="44" height="6" fill="${K.stone}"/>${[-18, -9, 0, 9, 18].map(x => `<rect x="${x - 2.5}" y="-26" width="5" height="20" fill="${K.stone}"/>`).join('')}<path fill="${K.stone2}" d="M-24,-26L0,-36L24,-26Z"/>`,
  lemon: `<path d="M0,0V-14" stroke="#7A5A3A" stroke-width="2.4"/><circle cx="0" cy="-20" r="10" fill="${K.green}"/><circle cx="-4" cy="-22" r="2.4" fill="${K.sun}"/><circle cx="4" cy="-17" r="2.4" fill="${K.sun}"/><circle cx="3" cy="-25" r="2.2" fill="${K.sun}"/>`,
  cypress: `<path d="M0,0V-6" stroke="#5B4632" stroke-width="2"/><path fill="${K.green}" d="M0,-6C-6,-12 -5,-30 0,-38C5,-30 6,-12 0,-6Z"/>`,
  boat: `<path fill="${K.white}" d="M0,-6V-34L16,-8Z"/><path fill="${K.red}" d="M-2,-8V-26L-12,-8Z"/><path fill="${K.ink}" d="M-14,-4H18L13,2H-10Z"/>`,
};
const PLACES = [
  ['arco', 6.95, 45.97, 1.5], ['mole', 7.3, 44.9, 1.45], ['duomo', 8.95, 45.66, 1.4], ['arena', 10.72, 45.2, 1.35],
  ['gondola', 12.95, 44.95, 1.4], ['pisa', 10.12, 43.5, 1.35], ['cupola', 11.78, 43.95, 1.35], ['colosseo', 12.45, 42.38, 1.35],
  ['vesuvio', 14.42, 41.12, 1.2], ['trulli', 16.95, 40.55, 1.2], ['etna', 14.95, 37.62, 1.4], ['nuraghe', 8.75, 40.15, 1.5],
  ['tempio', 13.55, 37.45, 1.25], ['lemon', 16.2, 39.85, 1.2], ['olive', 16.4, 41.3, 1.2], ['olive', 17.85, 40.55, 1.1], ['olive', 15.95, 38.8, 1.1],
  ['cypress', 11.0, 43.35, 1.3], ['cypress', 11.12, 43.25, 1.1], ['cypress', 11.75, 43.05, 1.2], ['cypress', 12.0, 43.6, 1.05], ['cypress', 12.95, 42.6, 1.05],
  ['vines', 8.05, 44.55, 1.2], ['vines', 11.6, 46.25, 1.1], ['vines', 13.25, 46.05, 1.0],
  ['boat', 10.6, 42.25, 1.5], ['boat', 15.3, 43.25, 1.35], ['boat', 18.6, 38.95, 1.35], ['boat', 11.5, 39.7, 1.5], ['boat', 7.7, 43.25, 1.2], ['boat', 12.3, 36.6, 1.2],
];
const HILLS = [[9.6, 44.45], [10.4, 44.2], [11.3, 44.0], [12.2, 43.5], [12.9, 43.0], [13.5, 42.55], [14.2, 42.0], [14.9, 41.5], [15.7, 40.75], [16.2, 39.6], [16.25, 38.6], [9.4, 40.7], [9.0, 39.6], [14.1, 37.95], [13.0, 38.0]];
const ALPS = [[7.25, 45.92], [7.85, 45.98], [8.5, 46.1], [9.3, 46.25], [10.05, 46.35], [10.75, 46.55], [11.5, 46.7], [12.25, 46.55], [12.95, 46.4], [9.75, 46.05], [11.0, 46.25], [8.0, 45.75]];
const SEAS = [['Mar Ligure', 8.5, 43.75], ['Mar Tirreno', 11.3, 40.6], ['Mare Adriatico', 15.2, 42.9], ['Mar Ionio', 17.7, 38.4], ['Canale di Sicilia', 12.0, 36.95]];
const LABELS = ['aosta', 'torino', 'milano', 'venezia', 'bologna', 'firenze', 'roma', 'napoli', 'bari', 'palermo', 'cagliari', 'genova', 'trieste', 'reggio'];

export function drawMap(host, { done = [], onPick, onOpen }) {
  const vb = [330, 10, 960, 1100];
  const alps = ALPS.map(([lo, la], i) => { const [x, y] = P(lo, la); const h = 40 + (i % 3) * 12; return `<g transform="translate(${r1(x)} ${r1(y)})"><path fill="${K.mount}" d="M-${h * .8},0L0,-${h}L${h * .8},0Z"/><path fill="${K.snow}" d="M0,-${h}L-${h * .26},-${h * .66}L-${h * .08},-${h * .72}L0,-${h * .62}L${h * .1},-${h * .72}L${h * .26},-${h * .66}Z"/></g>`; }).join('');
  const hills = HILLS.map(([lo, la], i) => { const [x, y] = P(lo, la); const w = 34 + (i % 3) * 8; return `<path fill="${i % 2 ? '#CFE3C4' : '#BFD9B2'}" d="M${r1(x - w)},${r1(y)}Q${r1(x - w / 2)},${r1(y - 22)} ${r1(x)},${r1(y - 18)}T${r1(x + w)},${r1(y)}Z"/>`; }).join('');
  const marks = PLACES.map(([k, lo, la, sc]) => { const [x, y] = P(lo, la); return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${sc})">${LM[k]}</g>`; }).join('');
  const seas = SEAS.map(([t, lo, la]) => { const [x, y] = P(lo, la); return `<text class="m-sea" x="${r1(x)}" y="${r1(y)}" text-anchor="middle">${t}</text>`; }).join('');
  const waves = Array.from({ length: 46 }, (_, i) => { const x = vb[0] + 30 + (i * 137) % (vb[2] - 60), y = vb[1] + 40 + (i * 251) % (vb[3] - 80); return `<path class="m-wave" d="M${x},${y}q6,-5 12,0t12,0"/>`; }).join('');
  const pins = CITIES.map(c => {
    const [x, y] = P(c.lon, c.lat), a = ARTS[c.art], got = done.includes(c.id);
    const lab = LABELS.includes(c.id) ? `<text class="m-lbl" x="${r1(x + 12)}" y="${r1(y + 5)}">${c.name}</text>` : '';
    return `<g class="pin ${c.open ? 'open' : ''} ${got ? 'got' : ''}" data-city="${c.id}" tabindex="0" role="button" aria-label="${c.name}, ${a.en}">
      ${c.open ? `<circle class="pulse" cx="${r1(x)}" cy="${r1(y)}" r="11" fill="${a.bg}"/>` : ''}
      <circle class="dot" cx="${r1(x)}" cy="${r1(y)}" r="${c.open ? 11 : 8.5}" fill="${a.bg}"/>
      ${got ? `<path d="M${r1(x - 4)},${r1(y)}l3,3 5,-6" fill="none" stroke="${a.fg}" stroke-width="2.2" stroke-linecap="round"/>` : ''}
      <circle class="hit" cx="${r1(x)}" cy="${r1(y)}" r="16" fill="transparent"/>${lab}</g>`;
  }).join('');
  host.innerHTML = `<svg class="imap" viewBox="${vb.join(' ')}" role="group" aria-label="Mappa d’Italia con le 50 città del corso">
    <rect x="${vb[0] - 400}" y="${vb[1] - 400}" width="${vb[2] + 800}" height="${vb[3] + 800}" fill="#D7E5F7"/>
    ${waves}
    <path d="${GEO.italy}" fill="#B9CDEB" transform="translate(5 7)"/>
    <path class="m-land" d="${GEO.italy}"/>
    ${GEO.sanMarino ? `<path class="m-land" d="${GEO.sanMarino}"/>` : ''}
    ${hills}${alps}${seas}${marks}
    <g class="pins">${pins}</g>
  </svg>`;
  const svg = host.querySelector('svg');
  const pick = (g, open) => {
    if (!g) return;
    svg.querySelectorAll('.pin.sel').forEach(p => p.classList.remove('sel'));
    g.classList.add('sel');
    const c = CITIES.find(x => x.id === g.dataset.city);
    open ? onOpen(c) : onPick(c);
  };
  svg.addEventListener('mouseover', (e) => { const g = e.target.closest('.pin'); if (g) pick(g); });
  svg.addEventListener('focusin', (e) => pick(e.target.closest('.pin')));
  let ptr = 'mouse';
  svg.addEventListener('pointerdown', (e) => { ptr = e.pointerType; });
  // a tap first shows the city card; a second tap (or a mouse click) opens it
  svg.addEventListener('click', (e) => { const g = e.target.closest('.pin'); if (!g) return; pick(g, ptr === 'mouse' || g.classList.contains('sel')); });
  svg.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.closest('.pin')) { e.preventDefault(); pick(e.target.closest('.pin'), true); } });
  return { select: (id) => pick(svg.querySelector(`.pin[data-city="${id}"]`)) };
}
