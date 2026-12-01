// Italiano ad arte: the home page, the city wall, the passport and the ticket.
// Progress is kept on this device only (finished rooms, stamps, notebook details, saved words).
// Tickets are never kept: whoever has one types it each time.
import { CITIES, ARTS, LEVELS } from './cities.js';
import { AOSTA } from './lessons/aosta.js';
import { aostaPhoto, stampSVG } from './art.js';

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
$('.poster-img').innerHTML = aostaPhoto().replace('<svg class="photo"', '<svg class="photo" preserveAspectRatio="xMidYMid slice"');
const ROT = ['fotografia', 'cinema', 'pittura', 'opera', 'design', 'musica', 'poesia', 'mosaico'];
const rot = $('.rot'), word = $('.rot-word');
function setArt(k) { const a = ARTS[k]; rot.style.setProperty('--c', a.bg); rot.style.setProperty('--o', a.fg); word.textContent = a.it; }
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
      <span class="p-city">${esc(c.name)}</span>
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
  if (c.open) enterCity(c.id); else ticketDialog(c);
});

/* ---------- passport and backpack ---------- */
function drawPassport() {
  document.querySelectorAll('.pass-count').forEach(el => { el.textContent = `${session.seals.length}/50`; });
  $('.pass-name').textContent = session.name || '—';
  $('#stamps').innerHTML = CITIES.map(c => session.seals.includes(c.id) && LESSONS[c.id]
    ? `<div class="stamp-slot got" title="${esc(c.name)}">${stampSVG(LESSONS[c.id], 96)}</div>`
    : `<div class="stamp-slot" style="--c:${ARTS[c.art].bg}" title="${esc(c.name)}"><span>${c.roman}</span></div>`).join('');
  const z = [...session.zaino.values()];
  $('.zaino-empty').hidden = z.length > 0;
  $('.zaino-list').innerHTML = z.map(w => `<li><span class="it">${esc(w.it)}</span><span class="en">${esc(w.en)}</span></li>`).join('');
}
drawPassport();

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
      onSeal: () => { if (!session.seals.includes(id)) session.seals.push(id); save(); drawPassport(); drawWall(); },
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
  drawPassport(); drawWall();
  lastFocus?.focus?.({ preventScroll: true });
}
document.addEventListener('click', (e) => { const o = e.target.closest('[data-open]'); if (o) enterCity(o.dataset.open); });
document.addEventListener('keydown', (e) => {
  if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('.hero-poster')) { e.preventDefault(); enterCity('aosta'); }
  if (e.key === 'Escape') { if (!modal.hidden) closeModal(); else if (!cityRoot.hidden) leaveCity(); }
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
