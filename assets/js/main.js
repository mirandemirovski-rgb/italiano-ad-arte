// Italiano ad arte: the home page, the city wall, the passport and the ticket.
// Progress is kept on this device only (finished rooms, stamps, notebook details, saved words).
// Tickets are never kept: whoever has one types it each time.
import { CITIES, ARTS, LEVELS } from './cities.js';
import { AOSTA } from './lessons/aosta.js';
import { aostaPhoto, stampSVG } from './art.js';
import { drawMap, LM } from './homemap.js';
import { ARTWORKS, byCity } from './artworks.js';
import { PHOTOS, photoPage } from './photos.js';
import { cartolinaHTML, wireCartoline, downloadCartolina } from './cartoline.js';

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const LESSONS = { aosta: AOSTA };

/* ---------- saved progress ---------- */
const KEY = 'italiano-ad-arte:v1';
const session = { done: new Set(), zaino: new Map(), seals: [] };
try {
  const d = JSON.parse(localStorage.getItem(KEY) || 'null');
  if (d) Object.assign(session, d, { done: new Set(d.done || []), zaino: new Map(d.zaino || []), seals: d.seals || [] });
} catch { /* storage unavailable: progress lives in memory only */ }
function save() {
  const { ticket, ...keep } = session;
  try { localStorage.setItem(KEY, JSON.stringify({ ...keep, done: [...session.done], zaino: [...session.zaino] })); } catch { /* */ }
}
addEventListener('pagehide', save);
document.addEventListener('visibilitychange', () => { if (document.hidden) save(); });

/* ---------- hero ---------- */
const ROT = ['fotografia', 'cinema', 'pittura', 'opera', 'design', 'musica', 'poesia', 'mosaico'];
const rot = $('.rot'), word = $('.rot-word');
const tinted = [$('.welcome'), $('.collage')];
function setArt(k) { const a = ARTS[k]; tinted.forEach(el => { el?.style.setProperty('--c', a.bg); el?.style.setProperty('--o', a.fg); }); word.textContent = a.it; }
setArt(ROT[0]);
if (!reduced) {
  let i = 0;
  setInterval(() => {
    if (document.hidden) return;
    rot.classList.add('out');
    setTimeout(() => { i = (i + 1) % ROT.length; setArt(ROT[i]); rot.classList.remove('out'); }, 320);
  }, 2600);
}

/* ---------- strip of the arts ---------- */
$('.arts-strip').innerHTML = Object.values(ARTS).map(a => `<li style="--c:${a.bg};--o:${a.fg}"><span class="it">${esc(a.it)}</span></li>`).join('');

/* ---------- the wall of cities ---------- */
let level = 'A1';
function drawTabs() {
  $('.level-tabs').innerHTML = LEVELS.map(l => `<button role="tab" aria-selected="${l.id === level}" data-level="${l.id}"><b>${l.it}</b><span>${esc(l.en)}</span></button>`).join('');
}
function drawWall() {
  const L = LEVELS.find(l => l.id === level);
  $('#wall').innerHTML = CITIES.filter(c => c.n >= L.from && c.n <= L.to).map(c => {
    const a = ARTS[c.art], done = session.seals.includes(c.id);
    const tag = c.open ? (done ? 'Timbrata' : 'Aperta') : 'Biglietto';
    return `<button class="poster ${c.open ? 'open' : 'locked'} ${done ? 'done' : ''}" data-city="${c.id}" style="--c:${a.bg};--o:${a.fg}" aria-label="${esc(c.name)}, ${esc(a.en)}, ${c.open ? 'open' : 'needs a ticket'}">
      <span class="p-top"><span class="p-n">${c.roman}</span><span class="p-tags">${c.test ? `<span class="p-tag test">Prova ${esc(c.test)}</span>` : ''}<span class="p-tag">${tag}</span></span></span>
      <span class="p-photo"><img src="assets/photos/${c.id}.jpg" alt="" loading="lazy" decoding="async"></span>
      <span class="p-city" data-art="${c.art}"><span class="af">${esc(c.name)}</span></span>
      <span class="p-art it">${esc(a.it)}</span>
      <span class="p-why">${esc(c.why)}</span>
    </button>`;
  }).join('');
}
drawTabs(); drawWall();
$('.level-tabs').addEventListener('click', (e) => { const b = e.target.closest('[data-level]'); if (!b) return; level = b.dataset.level; drawTabs(); drawWall(); });
$('#wall').addEventListener('click', (e) => {
  const b = e.target.closest('[data-city]'); if (!b) return;
  const c = CITIES.find(x => x.id === b.dataset.city);
  closePanel(); if (c.open) enterCity(c.id); else ticketDialog(c);
});

/* ---------- the gallery of masterpieces ---------- */
$('#gallery').innerHTML = ARTWORKS.map(w => { const a = ARTS[w.art]; return `<li style="--c:${a.bg};--o:${a.fg}"><figure><div class="g-img"><img src="assets/img/${w.id}.jpg" alt="${esc(w.it)}, ${esc(w.who)}" loading="lazy"></div>
  <figcaption><span class="g-t it">${esc(w.it)}</span><span class="g-w">${esc(w.who)}</span><span class="g-p">${esc(w.where)}</span></figcaption></figure></li>`; }).join('');
$('#credits').innerHTML = ARTWORKS.map(w => `<li><span class="it">${esc(w.it)}</span>, ${esc(w.who)}. ${esc(w.lic)}. <a href="${w.page}" target="_blank" rel="noopener">Source</a></li>`).join('');
$('#photo-credits').innerHTML = CITIES.map(c => { const p = PHOTOS[c.id]; return `<li><b>${esc(c.name)}</b>: photo by ${esc(p.by)}, ${esc(p.lic)}, cropped. <a href="${photoPage(p)}" target="_blank" rel="noopener">Source</a></li>`; }).join('');

/* ---------- the illustrated map ---------- */
const mapCard = $('.map-card');
const welcome = $('.welcome');
// shrink an art-font city name until it fits its box
export function fitName(el) {
  if (!el) return;
  const go = () => { el.style.fontSize = ''; let s = 1; const box = el.parentElement.clientWidth; if (!box) return; while (el.scrollWidth > box + 1 && s > .5) { s -= .04; el.style.fontSize = `calc(1em * var(--afs, 1) * ${s.toFixed(2)})`; } };
  go(); document.fonts.ready.then(go);
}
function showCard(c, quiet) {
  if (!quiet) { mapCard.hidden = false; if (innerWidth < 900) welcome.hidden = true; }
  const a = ARTS[c.art], done = session.seals.includes(c.id);
  mapCard.style.setProperty('--c', a.bg); mapCard.style.setProperty('--o', a.fg);
  mapCard.innerHTML = `<p class="mc-top"><span>Scena ${c.roman}</span><span>Livello ${c.level}${c.test ? ` · prova ${esc(c.test)}` : ''}</span></p>
    <figure class="mc-img"><img src="assets/photos/${c.id}.jpg" alt="${esc(c.name)}" decoding="async"><figcaption>Foto: ${esc(PHOTOS[c.id].by)} · ${esc(PHOTOS[c.id].lic)}</figcaption></figure>
    <p class="mc-city" data-art="${c.art}"><span class="af">${esc(c.name)}</span></p><p class="mc-art it">${esc(a.it)}</p><p class="mc-why">${esc(c.why)}</p>
    <button class="btn ${c.open ? 'primary' : ''}" data-mc="${c.id}">${c.open ? (done ? 'Rientra' : 'Entra ad ' + esc(c.name)) : 'Biglietto richiesto'}</button>`;
  fitName(mapCard.querySelector('.mc-city .af'));
}
function openFromMap(c) { if (c.open) enterCity(c.id); else ticketDialog(c); }
let map = null;
function showMark(m, kind) {
  mapCard.hidden = false; if (innerWidth < 900) welcome.hidden = true;
  mapCard.style.setProperty('--c', '#FFFDF8'); mapCard.style.setProperty('--o', '#141414');
  mapCard.innerHTML = kind === 'sea'
    ? `<p class="mc-top"><span>Il mare</span></p><p class="mc-city it sea">${esc(m[0])}</p><p class="mc-why">${esc(m[3])}</p>`
    : `<p class="mc-top"><span>Curiosità</span></p><svg class="mc-draw" viewBox="-45 -62 90 66" aria-hidden="true">${LM[m[0]]}</svg><p class="mc-city it sea">${esc(m[4])}</p><p class="mc-why">${esc(m[5])}</p>`;
}
// the free part of the screen, measured from the real cards, so Italy is never covered
const pad = () => {
  const top = $('.top').getBoundingClientRect().bottom + 14, w = welcome.hidden ? null : welcome.getBoundingClientRect();
  if (innerWidth < 900) return { left: 8, right: 58, top, bottom: w ? innerHeight - w.top + 10 : 24 };
  const c = mapCard.hidden ? null : mapCard.getBoundingClientRect();
  return { left: w ? w.right + 16 : 24, right: c ? innerWidth - c.left + 16 : 80, top, bottom: 30 };
};
/* the little label that follows the pointer over cities and landmarks */
const tip = $('.tip');
let firstDraw = true;
function onHover(g) {
  if (!g) { tip.hidden = true; return; }
  if (g.matches('.pin')) { const c = CITIES.find(x => x.id === g.dataset.city), a = ARTS[c.art]; tip.innerHTML = `<b>${esc(c.name)}</b> <span class="it" style="--c:${a.bg};--o:${a.fg}">${esc(a.it)}</span>${c.open ? '' : ' <i>biglietto</i>'}`; }
  else if (g.matches('.mark')) tip.innerHTML = `<b>${esc(g.getAttribute('aria-label'))}</b>`;
  else tip.innerHTML = `<b class="it">${esc(g.textContent.trim())}</b>`;
  tip.hidden = false;
}
const onHoverMove = (e) => { if (!tip.hidden) tip.style.transform = `translate(${e.clientX + 16}px, ${e.clientY + 18}px)`; };
function drawMapNow() {
  map = drawMap($('#imap'), { done: session.seals, intro: firstDraw, onPick: showCard, onMark: showMark, onHover, onHoverMove, onHide: () => { tip.hidden = true; }, onOpen: (c) => { tip.hidden = true; showCard(c); openFromMap(c); }, focusPad: pad });
  firstDraw = false;
}
drawMapNow(); showCard(CITIES[0], true);
mapCard.addEventListener('click', (e) => { const b = e.target.closest('[data-mc]'); if (b) openFromMap(CITIES.find(x => x.id === b.dataset.mc)); });
document.querySelectorAll('[data-welcome-close]').forEach(b => b.addEventListener('click', () => { welcome.hidden = true; map.home(); }));
addEventListener('resize', () => map.refitIfStill());
document.querySelector('.zoom').addEventListener('click', (e) => { const z = e.target.closest('[data-zoom]')?.dataset.zoom; if (z === 'in') map.zoomBy(1.5); if (z === 'out') map.zoomBy(1 / 1.5); if (z === 'home') map.home(); });

/* ---------- panels: the cities, the art, the passport, the method ---------- */
let openPanel = null;
function showPanel(id) {
  closePanel();
  const p = document.getElementById(id); if (!p) return;
  lastFocus = document.activeElement; p.hidden = false; openPanel = p;
  document.querySelectorAll('[data-panel]').forEach(b => b.setAttribute('aria-pressed', b.dataset.panel === id));
  requestAnimationFrame(() => p.classList.add('open'));
  p.querySelector('[data-close]').focus({ preventScroll: true });
}
function closePanel() {
  if (!openPanel) return;
  openPanel.classList.remove('open'); openPanel.hidden = true; openPanel = null;
  document.querySelectorAll('[data-panel]').forEach(b => b.setAttribute('aria-pressed', 'false'));
}
document.querySelectorAll('[data-panel]').forEach(b => b.addEventListener('click', () => (openPanel?.id === b.dataset.panel ? closePanel() : showPanel(b.dataset.panel))));
document.querySelectorAll('.panel').forEach(p => p.addEventListener('click', (e) => { if (e.target === p || e.target.closest('[data-close]')) closePanel(); }));
$('[data-home]').addEventListener('click', (e) => { e.preventDefault(); closePanel(); welcome.hidden = false; requestAnimationFrame(() => map.home()); });

/* ---------- passport and backpack ---------- */
function drawPassport() {
  document.querySelectorAll('.pass-count').forEach(el => { el.textContent = `${session.seals.length}/50`; });
  $('.pass-name').textContent = session.name || '—';
  $('#stamps').innerHTML = CITIES.map(c => session.seals.includes(c.id) && LESSONS[c.id]
    ? `<div class="stamp-slot got" title="${esc(c.name)}">${stampSVG(LESSONS[c.id], 96)}</div>`
    : `<div class="stamp-slot" style="--c:${ARTS[c.art].bg}" title="${esc(c.name)}"><span>${c.roman}</span></div>`).join('');
  const got = (id) => session.seals.includes(id);
  $('.cart-count').textContent = session.seals.length;
  $('#cartoline').innerHTML = CITIES.map(c => `<figure>${cartolinaHTML(c, { collected: got(c.id), name: session.name, date: session.dates?.[c.id] || '' })}
    <figcaption><span>${c.roman} · ${esc(c.name)}</span>${got(c.id) ? `<button class="link" data-dl="${c.id}">Scarica</button>` : ''}</figcaption></figure>`).join('');
  const z = [...session.zaino.values()];
  $('.zaino-empty').hidden = z.length > 0;
  $('.zaino-list').innerHTML = z.map(w => `<li><span class="it">${esc(w.it)}</span><span class="en">${esc(w.en)}</span></li>`).join('');
}
drawPassport();
wireCartoline($('#cartoline'));
document.addEventListener('click', (e) => {
  if (!e.target.closest('[data-contact]')) return;
  const addr = 'ti.oohay@iksvorimednarim'.split('').reverse().join(''); // kept scrambled, never shown on the page
  location.href = `mailto:${addr}?subject=${encodeURIComponent('Italiano ad arte')}&body=${encodeURIComponent('Ciao Miran,\n\n')}`;
});
$('#cartoline').addEventListener('click', (e) => { const b = e.target.closest('[data-dl]'); if (b) downloadCartolina(CITIES.find(x => x.id === b.dataset.dl)); });

/* ---------- entering a city ---------- */
const cityRoot = $('#city');
let city = null, cityId = null, lastFocus = null;
async function enterCity(id) {
  const L = LESSONS[id]; if (!L) return;
  lastFocus = document.activeElement;
  if (!city || cityId !== id) {
    const { createCity } = await import('./city.js');
    const c = CITIES.find(x => x.id === id), nx = CITIES[c.n];
    cityRoot.style.setProperty('--c', ARTS[c.art].bg);
    cityRoot.style.setProperty('--o', ARTS[c.art].fg);
    city = createCity(cityRoot, L, {
      session, save,
      next: nx ? { name: nx.name, art: nx.art, n: nx.n } : null,
      onClose: leaveCity,
      onZaino: () => { save(); drawPassport(); },
      onProfile: () => { save(); drawPassport(); },
      onSeal: () => { if (!session.seals.includes(id)) session.seals.push(id); session.dates = { ...(session.dates || {}), [id]: new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }) }; save(); drawPassport(); drawWall(); },
    });
    cityId = id;
  }
  cityRoot.hidden = false;
  document.body.classList.add('in-city');
  requestAnimationFrame(() => cityRoot.classList.add('open'));
  cityRoot.querySelector('.cv-main')?.focus({ preventScroll: true });
}
function leaveCity() {
  save();
  cityRoot.classList.remove('open');
  document.body.classList.remove('in-city');
  setTimeout(() => { cityRoot.hidden = true; }, reduced ? 0 : 350);
  drawPassport(); drawWall(); drawMapNow(); showCard(CITIES.find(x => x.id === cityId) || CITIES[0], true);
  lastFocus?.focus?.({ preventScroll: true });
}
document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) { closePanel(); enterCity(o.dataset.open); } });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!cityRoot.hidden) leaveCity(); else closePanel(); }
});

/* ---------- the ticket, from the home page ---------- */
const modal = $('.home-modal');
function closeModal() { modal.hidden = true; modal.innerHTML = ''; lastFocus?.focus?.({ preventScroll: true }); }
function ticketDialog(c) {
  lastFocus = document.activeElement;
  const a = c ? ARTS[c.art] : null;
  modal.hidden = false;
  modal.innerHTML = `<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="tk-t" ${a ? `style="--c:${a.bg};--o:${a.fg}"` : ''}>
    <button class="x" data-x aria-label="Chiudi">×</button>
    ${c ? `<p class="kicker">Scena ${c.roman} · ${esc(c.level)}</p><h3 id="tk-t">${esc(c.name)} <span class="it">${esc(a.it)}</span></h3><p>${esc(c.why)}</p>` : '<p class="kicker">Il biglietto</p><h3 id="tk-t">Hai un biglietto?</h3>'}
    <p class="muted">${c ? 'This city opens with your personal ticket. ' : ''}Your ticket is a 10-digit code. Aosta is always free.</p>
    <form class="ticket" novalidate>
      <label for="tk-home">Il tuo biglietto</label>
      <input id="tk-home" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="00000 00000">
      <button class="btn primary">Convalida</button>
      <p class="fhint" aria-live="polite"></p>
    </form>
    <p class="small"><button class="link" data-write>Non hai un biglietto? Scrivimi</button></p>
  </div>`;
  const f = $('.ticket', modal), inp = $('input', f), msg = $('.fhint', f);
  inp.focus();
  modal.querySelector('[data-x]').addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => { if (e.target === modal) closeModal(); }, { once: true });
  modal.querySelector('[data-write]').addEventListener('click', () => {
    const addr = 'ti.oohay@iksvorimednarim'.split('').reverse().join(''); // kept scrambled, never shown on the page
    location.href = `mailto:${addr}?subject=${encodeURIComponent('Italiano ad arte: vorrei un biglietto')}&body=${encodeURIComponent('Ciao!\n\nVorrei un biglietto per continuare il corso dopo Aosta.\n\n' + (session.name || ''))}`;
  });
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!inp.value.replace(/\D/g, '')) { msg.textContent = 'Write the 10 digits of your ticket first.'; return; }
    const btn = $('button', f); btn.disabled = true; msg.textContent = 'Controllo il biglietto…';
    const { checkTicket } = await import('./ticket.js');
    const ok = await checkTicket(inp.value).catch(() => false);
    btn.disabled = false;
    if (!ok) { msg.textContent = 'This ticket is not valid. Check the 10 digits.'; inp.select(); return; }
    session.ticket = true;
    f.outerHTML = `<div class="ticket-ok"><p class="lead">Biglietto valido. Buon viaggio!</p><p class="muted">Valid ticket. The next cities are being prepared and will open soon. Keep your ticket.</p></div>`;
  });
}
document.querySelector('[data-ticket]').addEventListener('click', () => ticketDialog(null));
