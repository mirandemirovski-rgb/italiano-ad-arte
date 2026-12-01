// A scene of the course: seven rooms, exercises, the final test and the passport stamp.
// Progress is saved on this device by main.js (ctx.save). A finished city opens at its end and can be redone freely.
import { speak, canSpeak, hasItalianVoice } from './speech.js';
import { icon, piazzaScene, aostaPhoto, stampSVG } from './art.js';
import { ARTS, CITIES } from './cities.js';
import { cartolinaHTML, wireCartoline, downloadCartolina } from './cartoline.js';
import { NATIONS } from './lessons/aosta.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const plain = (s) => String(s).replace(/\{([^{}|]+)\|[^{}]+\}/g, '$1');
const norm = (s) => String(s).toLowerCase().normalize('NFC').replace(/[’']/g, '’').replace(/\s+/g, ' ').replace(/[.!?;,]+$/, '').trim();
const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };

// {parola|translation} → a word you can hover, focus and hear
export function md(text) {
  return esc(text).replace(/\{([^{}|]+)\|([^{}]+)\}/g, (_, w, t) => `<span class="w" tabindex="0" role="button" data-t="${t}" data-say="${w}">${w}</span>`);
}

export function createCity(root, L, ctx) {
  const S = ctx.session; // session state, kept in memory only
  S.done = S.done || new Set();
  S.zaino = S.zaino || new Map();
  let current = 0;
  let justSealed = false;
  let audioOn = true;

  const fillIn = (t) => t
    .replace(/\{NOME\}/g, S.name || 'Mimì')
    .replace(/\{CITTA\}/g, S.city || 'lontano')
    .replace(/\{BENV\}/g, S.gender === 'f' ? 'Benvenuta' : 'Benvenuto')
    .replace(/\{NAZ_IT\}/g, S.nation ? ` Sono ${S.gender === 'f' ? S.nation[2] : S.nation[1]}.` : '')
    .replace(/\{NAZ_EN\}/g, S.nation ? ` I’m ${S.nation[3]}.` : '');

  root.innerHTML = `
  <div class="cv" role="dialog" aria-modal="true" aria-labelledby="cv-title">
    <header class="cv-head">
      <div class="cv-titles">
        <p class="cv-kicker">${esc(L.kicker)}</p>
        <h2 id="cv-title" data-art="${L.art}"><span class="af">${esc(L.name)}</span></h2>
        <p class="cv-sub"><span class="it">${esc(ARTS[L.art].it)}</span> · ${esc(L.title)}</p>
      </div>
      <div class="cv-tools">
        <button class="pill" data-act="audio" aria-pressed="true" title="Voice">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10Z"/><path class="wave1" d="M16 9a4 4 0 0 1 0 6"/></svg><span>Voce</span>
        </button>
        <button class="pill sapevi-btn" data-act="sapevi" title="Lo sapevi? Art and curiosities"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l2.2 5.6L20 9.3l-4.4 3.8L17 19l-5-3.1L7 19l1.4-5.9L4 9.3l5.8-.7Z"/></svg><span>Lo sapevi?</span></button>
        <button class="pill" data-act="close">Chiudi</button>
      </div>
    </header>
    <nav class="cv-nav" aria-label="Le stanze di ${esc(L.name)}"><ol></ol></nav>
    <main class="cv-main" tabindex="-1"><div class="room"></div>
      <div class="cv-foot"><button class="btn ghost" data-act="prev">Indietro</button><button class="btn" data-act="next">Avanti</button></div>
    </main>
    <div class="cv-modal" hidden></div>
  </div>`;

  const $ = (s) => root.querySelector(s);
  const room = $('.room');
  const nav = $('.cv-nav ol');
  const modal = $('.cv-modal');

  function drawNav() {
    nav.innerHTML = L.rooms.map((r, i) => `<li><button class="${i === current ? 'on' : ''} ${S.done.has(r.id) ? 'done' : ''}" data-room="${i}" aria-current="${i === current ? 'step' : 'false'}"><span class="n">${['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'][i]}</span><span class="t">${esc(r.it)}</span><span class="e">${esc(r.en)}</span></button></li>`).join('');
  }
  function markDone(id) { if (!S.done.has(id)) { S.done.add(id); drawNav(); ctx.save?.(); } }
  let retake = false;

  function go(i) {
    current = Math.max(0, Math.min(L.rooms.length - 1, i));
    drawNav();
    room.innerHTML = '';
    const r = L.rooms[current];
    room.dataset.id = r.id;
    ({ scatto, piazza, panetteria, saluti, grammatica, alfabeto, prova })[r.id]();
    $('[data-act="prev"]').disabled = current === 0;
    $('[data-act="next"]').hidden = current === L.rooms.length - 1;
    $('.cv-main').scrollTo({ top: 0 });
    $('.cv-main').focus({ preventScroll: true });
  }

  { const t = root.querySelector('#cv-title .af'); const fit = () => { t.style.fontSize = ''; let s = 1; if (!t.parentElement.clientWidth) return; while (t.scrollWidth > t.parentElement.clientWidth + 1 && s > .5) { s -= .04; t.style.fontSize = `calc(1em * var(--afs, 1) * ${s.toFixed(2)})`; } }; fit(); document.fonts.ready.then(fit); }
  root.addEventListener('click', (e) => {
    const w = e.target.closest('.w');
    if (w && audioOn) speak(w.dataset.say);
    const b = e.target.closest('[data-act]');
    if (!b) { const rb = e.target.closest('button[data-room]'); if (rb) go(+rb.dataset.room); return; }
    const a = b.dataset.act;
    if (a === 'close') ctx.onClose();
    if (a === 'sapevi') openSapevi();
    if (a === 'prev') go(current - 1);
    if (a === 'next') go(current + 1);
    if (a === 'audio') { audioOn = !audioOn; b.setAttribute('aria-pressed', audioOn); b.classList.toggle('off', !audioOn); if (!audioOn) try { speechSynthesis.cancel(); } catch { /* */ } }
    if (a === 'say' && audioOn) speak(b.dataset.say);
  });
  root.addEventListener('keydown', (e) => {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('w')) { e.preventDefault(); if (audioOn) speak(e.target.dataset.say); }
  });
  const say = (t) => { if (audioOn) speak(plain(t)); };

  // Lo sapevi? — the city's art moment and its curiosities
  let sapFx = null;
  async function openSapevi() {
    const { STORIES } = await import('./artists.js');
    const { artMoment, FX_OF } = await import('./artfx.js');
    const st = STORIES[L.id]; if (!st) return;
    const KIND = { persona: 'Persone', musica: 'Musica', cinema: 'Cinema', storia: 'Storia', arte: 'Arte' };
    const fx = FX_OF(st.art.touch);
    const box = document.createElement('div');
    box.className = 'sapevi'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'true'); box.setAttribute('aria-label', 'Lo sapevi?');
    box.innerHTML = `<div class="sap-sheet">
      <button class="pill sap-x" data-sap-close aria-label="Chiudi">×</button>
      <p class="sap-eyebrow">Lo sapevi?</p>
      <figure class="sap-art"><canvas tabindex="0" aria-label="${esc(st.art.who)}: an art moment with the photo of ${esc(L.name)}. ${esc(FX_HINT[fx].en)}"></canvas>
        <figcaption><span class="sap-hint">${esc(FX_HINT[fx].it)}</span> <span class="en">${esc(FX_HINT[fx].en)}</span></figcaption></figure>
      <div class="sap-text">
        <h3 class="sap-who">${esc(st.art.who)}</h3>
        <p class="it sap-it">${esc(st.art.it)}</p><p class="en">${esc(st.art.en)}</p>
        <ul class="sap-facts">${st.facts.map(f => `<li><span class="sap-k">${KIND[f[0]]}</span><p class="it">${esc(f[1])}</p><p class="en">${esc(f[2])}</p></li>`).join('')}</ul>
      </div></div>`;
    root.appendChild(box);
    requestAnimationFrame(() => box.classList.add('on'));
    const close = () => { sapFx?.destroy(); sapFx = null; box.classList.remove('on'); setTimeout(() => box.remove(), 300); root.querySelector('[data-act="sapevi"]')?.focus(); };
    box.addEventListener('click', (e) => { if (e.target === box || e.target.closest('[data-sap-close]')) close(); });
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    box.querySelector('[data-sap-close]').focus();
    sapFx = await artMoment(box.querySelector('canvas'), fx, `assets/photos/${L.id}.jpg`);
  }
  const FX_HINT = {
    glass: { it: 'Muovi la luce sulla lastra. Tocca per sviluppare.', en: 'Move the light over the glass plate. Tap to develop it.' },
    pop: { it: 'Tocca un quadro per cambiare i colori.', en: 'Tap a panel to change its inks.' },
    cubist: { it: 'Muovi la mano: la città si apre in piani.', en: 'Move your hand: the city opens into planes.' },
    swirl: { it: 'Muovi il cielo. Tieni premuto: urla di più.', en: 'Move the sky. Hold down: it screams louder.' },
    gold: { it: 'Passa il dito: arriva l’oro.', en: 'Run your finger over it: the gold arrives.' },
  };
  const sayBtn = (t, label = 'Ascolta') => `<button class="say" data-act="say" data-say="${esc(plain(t))}" aria-label="${label}: ${esc(plain(t))}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10Z"/><path d="M16 9a4 4 0 0 1 0 6"/></svg></button>`;
  const h = (html) => { room.insertAdjacentHTML('beforeend', html); return room.lastElementChild; };
  const note = (n) => `<aside class="note"><p class="note-t">${esc(n.t)}</p><p>${md(n.txt)}</p></aside>`;

  /* ================= I. Lo scatto ================= */
  function scatto() {
    const P = L.prologue;
    h(`<section class="r-head"><h3>Lo scatto</h3><p class="lede">A photo from Mimì</p></section>`);
    h(`<div class="prose">${P.story.map(p => `<p>${md(p)}</p>`).join('')}</div>`);
    const box = h(`<div class="develop">
      <figure class="print"><img class="photo" src="assets/img/lesson/aosta/darkroom.jpg" alt="The Arch of Augustus in Aosta, photographed by Mario Gabinio"><figcaption class="back">${P.page.map(l => `<p>${md(l.it)}</p>`).join('')}</figcaption></figure>
      <label class="slider"><span>Sviluppa</span><input type="range" min="0" max="100" value="0" step="1" aria-label="Develop the photo"></label>
      <p class="instr">${esc(P.instruction)}</p>
      <p class="print-credit">Photo: Mario Gabinio (1871–1938), Arco d’Augusto · CC BY 3.0 it</p>
    </div>`);
    const input = box.querySelector('input');
    const after = h(`<div class="after" hidden>
      <div class="translation">${P.page.map(l => `<p><span class="it">${md(l.it)}</span>${sayBtn(l.it)}<span class="en">${esc(l.en)}</span></p>`).join('')}</div>
      <div class="notes">${P.notes.map(note).join('')}</div>
      <p class="next-hint">Mimì is waiting for you in <button class="link" data-room="1">La piazza</button>.</p>
    </div>`);
    const set = (v) => {
      box.style.setProperty('--dev', v / 100);
      box.classList.toggle('done', v >= 97);
      if (v >= 97 && after.hidden) { after.hidden = false; markDone('scatto'); say(P.page.map(l => plain(l.it)).join(' ')); }
    };
    input.addEventListener('input', () => set(+input.value));
    if (S.done.has('scatto')) { input.value = 100; set(100); }
  }

  /* ================= II. La piazza ================= */
  function piazza() {
    const P = L.piazza;
    const byId = Object.fromEntries(P.spots.map(s => [s.id, s]));
    S.found = S.found instanceof Set ? S.found : new Set(Array.isArray(S.found) ? S.found : []);   // a saved session brings it back as a list
    h(`<section class="r-head"><h3>La piazza</h3><p class="lede">Aosta at dawn, through the lens</p></section>`);
    h(`<p class="prose">${esc(P.intro)}</p>`);
    const mission = h(`<p class="mission" aria-live="polite"></p>`);
    const CRED = { arco: 'Vinpao, CC BY-SA 4.0', montagna: 'Mario Gabinio, CC BY 3.0 it', neve: 'Mario Gabinio, CC BY 3.0 it', sole: 'Jiří Bubeníček, CC BY-SA 4.0', panetteria: 'Berenice Abbott, public domain', pane: 'Marica Massaro, CC BY-SA 4.0', caffe: 'Italy Chronicles Photos, CC BY 2.0', gatto: 'Андрей Романенко, CC BY-SA 3.0', fontana: 'Bramfab, CC BY-SA 4.0', chiesa: 'DimiTalen, CC0', cartello: 'Druelle Guillaume, CC BY 3.0', macchina: 'Nori Hui, CC BY 3.0' };
    const fig = h(`<figure class="contact">
      <p class="cs-edge" aria-hidden="true"><span>MIMÌ 400</span><span>AOSTA · ALBA</span><span>→ 1</span></p>
      <div class="cs-grid">${P.spots.map((s, i) => `<button class="frame" data-spot="${s.id}" aria-label="${esc(s.it)}"><img src="assets/img/lesson/aosta/${s.id}.jpg" alt="" loading="lazy" decoding="async"><span class="fn">${i + 1}</span><span class="mark" aria-hidden="true"></span></button>`).join('')}
        <button class="frame insc" data-insc hidden aria-label="L’iscrizione"><img src="assets/img/lesson/aosta/arco.jpg" alt=""><span class="carve">VI · XIII · XVIII · XIII</span><span class="fn">${P.spots.length + 1}</span></button></div>
      <p class="cs-edge" aria-hidden="true"><span>Mimì · provini</span><span>${P.spots.length + 1} fotogrammi</span><span>Aosta</span></p>
      <figcaption class="cs-credit">Photos, frame by frame: ${P.spots.map((s, i) => `${i + 1} ${esc(CRED[s.id] || '')}`).join(' · ')}. From Wikimedia Commons.</figcaption>
    </figure>`);
    const card = h(`<div class="spot-card" aria-live="polite"><p class="muted">Hover over or tap a frame on Mimì’s contact sheet.</p></div>`);
    const insc = h(`<aside class="note insc" hidden><p class="note-t">L’iscrizione</p><p>${esc(P.inscriptionNote)}</p></aside>`);
    const svg = fig;   // the sheet takes the place of the old drawing
    fig.querySelectorAll('.frame[data-spot]').forEach(g => { g.classList.add('spot'); g.dataset.spot = g.dataset.spot; });
    const drawMission = () => {
      const left = P.mission.filter(m => !S.found.has(m));
      mission.innerHTML = left.length
        ? `<b>Missione:</b> trova ${P.mission.map(m => `<span class="${S.found.has(m) ? 'got' : ''}">${esc(byId[m].it)}</span>`).join(', ')}.`
        : `<b>Missione compiuta.</b> Look closely under the arch: something is carved in the stone.`;
      fig.querySelectorAll('.frame[data-spot]').forEach(f => f.classList.toggle('found', S.found.has(f.dataset.spot) && P.mission.includes(f.dataset.spot)));
      if (!left.length) { fig.querySelector('[data-insc]').removeAttribute('hidden'); insc.hidden = false; markDone('piazza'); S.inscription = true; }
    };
    const show = (id, hit) => {
      const s = byId[id];
      svg.querySelectorAll('.spot').forEach(g => g.classList.toggle('sel', g.dataset.spot === id));
      const saved = S.zaino.has(id);
      card.innerHTML = `<div class="sc-top"><p class="sc-it">${esc(s.it)}</p>${sayBtn(s.it)}<p class="sc-en">${esc(s.en)}</p>
        <button class="btn small ${saved ? 'saved' : ''}" data-save="${id}">${saved ? 'Nello zaino' : 'Metti nello zaino'}</button></div><p class="sc-txt">${esc(s.txt)}</p>`;
      if (hit) {
        say(s.it);
        if (P.mission.includes(id) && !S.found.has(id)) { S.found.add(id); drawMission(); }
      }
    };
    svg.addEventListener('mouseover', (e) => { const g = e.target.closest('.spot'); if (g) show(g.dataset.spot); });
    svg.addEventListener('click', (e) => { const g = e.target.closest('.spot'); if (g) show(g.dataset.spot, true); });
    svg.addEventListener('keydown', (e) => { const g = e.target.closest('.spot'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); show(g.dataset.spot, true); } });
    card.addEventListener('click', (e) => {
      const b = e.target.closest('[data-save]'); if (!b) return;
      const s = byId[b.dataset.save];
      S.zaino.set(s.id, { it: s.it, en: s.en, txt: s.txt });
      ctx.onZaino();
      show(s.id);
    });
    fig.querySelector('[data-insc]').addEventListener('click', () => insc.scrollIntoView({ behavior: 'smooth', block: 'center' }));
    drawMission();
  }

  /* ================= III. In panetteria ================= */
  function panetteria() {
    const P = L.panetteria;
    h(`<section class="r-head"><h3>In panetteria</h3><p class="lede">Your first conversations</p></section>`);
    if (!S.name) return setup();
    talk(0);

    function setup() {
      const opts = NATIONS.map((n, i) => `<option value="${i}">${esc(n[0])}</option>`).join('');
      const f = h(`<form class="setup" novalidate>
        <p class="prose">${esc(P.setupIntro)}</p>
        <label><span class="lab">Come ti chiami? <i>What’s your name?</i></span><input name="nome" autocomplete="given-name" maxlength="30" placeholder="Giulia"><span class="err" hidden></span></label>
        <label><span class="lab">Di dove sei? <i>Which city are you from?</i></span><input name="citta" maxlength="40" placeholder="Atene"><span class="fhint">If your city has an Italian name, use it: Londra, Parigi, Atene, Lisbona.</span><span class="err" hidden></span></label>
        <label><span class="lab">Nazionalità <i>Nationality (optional)</i></span><select name="nation"><option value="">Preferisco non dirlo</option>${opts}</select></label>
        <fieldset><legend class="lab">In Italian, some words change for men and women. Which form should people use with you?</legend>
          <label class="radio"><input type="radio" name="g" value="m"> <span>Benvenuto! <i>masculine</i></span></label>
          <label class="radio"><input type="radio" name="g" value="f"> <span>Benvenuta! <i>feminine</i></span></label>
          <span class="err" hidden></span></fieldset>
        <button class="btn wax" type="submit">Entra in panetteria</button>
      </form>`);
      const errAt = (el, msg) => { const e = (el.closest('fieldset') || el.closest('label'))?.querySelector('.err'); if (!e) return; e.textContent = msg; e.hidden = !msg; };
      f.addEventListener('input', (e) => { if (e.target.name) errAt(e.target, ''); });
      f.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = f.elements.nome.value.trim(), city = f.elements.citta.value.trim(), g = f.querySelector('[name=g]:checked');
        let ok = true;
        if (!/^[\p{L}][\p{L}\s’'.-]{0,29}$/u.test(name)) { errAt(f.elements.nome, 'Write your name, using letters only.'); ok = false; }
        if (!/^[\p{L}][\p{L}\s’'.-]{0,39}$/u.test(city)) { errAt(f.elements.citta, 'Write the name of your city, using letters only.'); ok = false; }
        if (!g) { errAt(f.querySelector('[name=g]'), 'Choose one of the two forms.'); ok = false; }
        if (!ok) return;
        const cap = (s) => s.replace(/(^|[\s’'-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase());
        S.name = cap(name); S.city = cap(city); S.gender = g.value;
        S.nation = f.elements.nation.value === '' ? null : NATIONS[+f.elements.nation.value];
        ctx.onProfile?.();
        room.innerHTML = '';
        h(`<section class="r-head"><h3>In panetteria</h3><p class="lede">Your first conversations</p></section>`);
        talk(0);
      });
    }

    function talk(di) {
      const D = P.dialogues[di];
      const box = h(`<section class="dialogue"><h4>${esc(D.title)}</h4><p class="d-en">${esc(D.en)}</p><p class="prose small">${md(D.scene)}</p><div class="lines" aria-live="polite"></div><div class="choices"></div></section>`);
      const lines = box.querySelector('.lines'), choices = box.querySelector('.choices');
      let i = 0;
      const line = (who, it, en) => {
        const me = who === 'tu';
        lines.insertAdjacentHTML('beforeend', `<div class="ln ${me ? 'me' : ''}"><span class="who">${me ? esc(S.name) : esc(who)}</span><p class="it">${md(fillIn(it))} ${sayBtn(fillIn(it))}</p><p class="en">${esc(fillIn(en))}</p></div>`);
      };
      const step = () => {
        choices.innerHTML = '';
        if (i >= D.lines.length) return finish();
        const l = D.lines[i];
        if (l.who !== 'tu') { line(l.who, l.it, l.en); say(fillIn(l.it)); i++; setTimeout(step, 450); return; }
        choices.innerHTML = `<p class="ch-q">Choose your answer. <i>${esc(fillIn(l.en))}</i></p>` + shuffle(l.options).map((o, k) => `<button class="choice" data-k="${l.options.indexOf(o)}">${esc(fillIn(plain(o.it)))}</button>`).join('') + '<p class="why" hidden></p>';
      };
      choices.addEventListener('click', (e) => {
        const b = e.target.closest('.choice'); if (!b) return;
        const l = D.lines[i], o = l.options[+b.dataset.k];
        if (o.ok) { line('tu', o.it, l.en); say(fillIn(plain(o.it))); i++; step(); }
        else { b.classList.add('wrong'); b.disabled = true; const w = choices.querySelector('.why'); w.innerHTML = md(fillIn(o.why)); w.hidden = false; }
      });
      const finish = () => {
        if (di + 1 < P.dialogues.length) {
          choices.innerHTML = `<button class="btn" data-next>Continua: ${esc(P.dialogues[di + 1].title)}</button>`;
          choices.querySelector('[data-next]').addEventListener('click', () => { choices.innerHTML = ''; talk(di + 1); }, { once: true });
        } else {
          h(`<section class="compare"><h4>Tu o Lei?</h4><p class="prose small">The same questions, informal and formal.</p>
            <table><thead><tr><th>tu <i>informal</i></th><th>Lei <i>formal</i></th><th></th></tr></thead><tbody>
            ${P.compare.map(r => `<tr><td>${esc(r[0])} ${sayBtn(r[0])}</td><td>${esc(r[1])} ${sayBtn(r[1].split(' / ')[0])}</td><td class="en">${esc(r[2])}</td></tr>`).join('')}
            </tbody></table></section>`);
          markDone('panetteria');
        }
      };
      step();
    }
  }

  /* ================= IV. Saluti e gesti ================= */
  function saluti() {
    const P = L.saluti;
    h(`<section class="r-head"><h3>Saluti e gesti</h3><p class="lede">The right greeting at the right time</p></section>`);
    h(`<p class="prose">${esc(P.intro)}</p>`);
    const dial = h(`<div class="day">
      <svg viewBox="0 0 600 180" class="sky" aria-hidden="true"><rect class="sky-bg" width="600" height="180"/><path class="arc" d="M40,170A260,150 0 0 1 560,170"/><g class="body"><circle r="16"/></g>
      <path d="M0,170L60,140L110,158L170,128L230,160L290,136L350,162L420,132L480,158L540,138L600,160V180H0Z" fill="#3A2716" opacity=".85"/></svg>
      <label class="slider"><span class="clock">9:00</span><input type="range" min="0" max="23" value="9" step="1" aria-label="Time of day"></label>
      <div class="greet"><div><p class="gl">Arrivi <i>you arrive</i></p><p class="gi arrive"></p></div><div><p class="gl">Vai via <i>you leave</i></p><p class="gi leave"></p></div></div>
      <p class="pnote muted"></p></div>`);
    const inp = dial.querySelector('input');
    const setHour = (hr) => {
      const per = P.periods.find(p => p.from <= p.to ? hr >= p.from && hr <= p.to : hr >= p.from || hr <= p.to);
      dial.querySelector('.clock').textContent = `${hr}:00, ${per.name}`;
      dial.querySelector('.arrive').innerHTML = `${esc(per.arrive)} ${sayBtn(per.arrive.split(' / ')[0])}`;
      dial.querySelector('.leave').innerHTML = `${esc(per.leave)} ${sayBtn(per.leave)} <span class="en">${esc(per.leaveEn)}</span>`;
      dial.querySelector('.pnote').textContent = per.note || '';
      const day = hr >= 6 && hr <= 19;
      const t = day ? (hr - 6) / 13 : ((hr + 24 - 20) % 24) / 10;
      const a = Math.PI * (1 - t), x = 300 + Math.cos(a) * 260, y = 170 - Math.sin(a) * 150;
      const body = dial.querySelector('.body');
      body.setAttribute('transform', `translate(${x.toFixed(0)} ${y.toFixed(0)})`);
      body.classList.toggle('moon', !day);
      const sky = [[0, '#1B2438'], [5, '#3B4660'], [6, '#E6B98A'], [8, '#EAD9B0'], [12, '#EFE3C1'], [17, '#E8C995'], [19, '#C98A62'], [20, '#4A4560'], [22, '#1F2840']];
      let c = sky[0][1]; for (const [h0, col] of sky) if (hr >= h0) c = col;
      dial.querySelector('.sky-bg').setAttribute('fill', c);
    };
    inp.addEventListener('input', () => setHour(+inp.value));
    setHour(9);
    h(`<p class="always">${md(P.always)}</p>`);

    // sort: arrival or departure
    const sort = h(`<section class="sorter"><h4>Arrivo o partenza?</h4><p class="prose small">${esc(P.sort.q)}</p><div class="rows"></div><button class="btn" data-check>Controlla</button><p class="err" hidden></p><p class="result" aria-live="polite"></p></section>`);
    const rows = sort.querySelector('.rows');
    P.sort.items.forEach(([t, bin], k) => rows.insertAdjacentHTML('beforeend', `<div class="row" data-k="${k}"><span class="it">${esc(t)} ${sayBtn(t)}</span><span class="opts">${P.sort.bins.map(([id, en]) => `<button class="opt" data-bin="${id}" aria-pressed="false">${esc(en)}</button>`).join('')}</span></div>`));
    rows.addEventListener('click', (e) => {
      const b = e.target.closest('.opt'); if (!b) return;
      b.parentElement.querySelectorAll('.opt').forEach(o => o.setAttribute('aria-pressed', o === b));
      b.closest('.row').classList.remove('ok', 'no');
      sort.querySelector('.err').hidden = true;
    });
    sort.querySelector('[data-check]').addEventListener('click', () => {
      const all = [...rows.querySelectorAll('.row')];
      const missing = all.filter(r => !r.querySelector('[aria-pressed="true"]'));
      if (missing.length) { const e = sort.querySelector('.err'); e.textContent = 'Choose an answer for every expression first.'; e.hidden = false; return; }
      let good = 0;
      all.forEach(r => { const it = P.sort.items[+r.dataset.k]; const ok = r.querySelector('[aria-pressed="true"]').dataset.bin === it[1]; r.classList.toggle('ok', ok); r.classList.toggle('no', !ok); good += ok; });
      sort.querySelector('.result').textContent = good === all.length ? 'Perfetto! All correct.' : `${good} of ${all.length} correct. Change the red ones and check again.`;
      if (good === all.length) { sort.dataset.done = 1; check(); }
    });

    // tu or Lei
    const tl = h(`<section class="tulei"><h4>Tu o Lei?</h4><p class="prose small">Who do you speak to with tu, and who with Lei?</p><ul></ul><p class="result" aria-live="polite"></p></section>`);
    const ul = tl.querySelector('ul');
    P.tuLei.forEach(([who, a], k) => ul.insertAdjacentHTML('beforeend', `<li data-k="${k}"><span>${esc(who)}</span><span class="opts"><button class="opt" data-a="tu">tu</button><button class="opt" data-a="Lei">Lei</button></span><span class="fb"></span></li>`));
    let answered = 0, right = 0;
    ul.addEventListener('click', (e) => {
      const b = e.target.closest('.opt'); if (!b) return;
      const li = b.closest('li'); if (li.dataset.done) return;
      const a = P.tuLei[+li.dataset.k][1], ok = b.dataset.a === a;
      li.dataset.done = 1; answered++; right += ok;
      li.classList.add(ok ? 'ok' : 'no');
      li.querySelector('.fb').textContent = ok ? 'Giusto' : `With them you use ${a}.`;
      li.querySelectorAll('.opt').forEach(o => o.disabled = true);
      if (answered === P.tuLei.length) { tl.querySelector('.result').textContent = `${right} of ${P.tuLei.length} correct.`; tl.dataset.done = 1; check(); }
    });
    h(`<div class="notes">${P.notes.map(note).join('')}</div>`);
    function check() { if (sort.dataset.done && tl.dataset.done) markDone('saluti'); }
  }

  /* ================= V. Grammatica ================= */
  function grammatica() {
    const P = L.grammatica;
    h(`<section class="r-head"><h3>Grammatica</h3><p class="lede">The building blocks of your first sentences</p></section>`);
    h(`<div class="cards">${P.cards.map(c => `<article class="gcard"><h4>${esc(c.t)}</h4><p class="g-en">${esc(c.en)}</p>
      <table>${c.table.map(([a, b]) => `<tr><td class="it">${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table><p class="g-note">${md(c.note)}</p></article>`).join('')}</div>`);
    h(`<section class="practice"><h4>Esercizio</h4><p class="prose small">Fifteen questions. If you make a mistake, the question comes back at the end.</p><div class="drill-host"></div></section>`);
    drill(room.querySelector('.drill-host'), P.drill, { mode: 'practice', onDone: (r) => { S.drill = r; markDone('grammatica'); } });
  }

  /* ================= VI. Alfabeto e numeri ================= */
  function alfabeto() {
    const P = L.alfabeto;
    h(`<section class="r-head"><h3>Alfabeto e numeri</h3><p class="lede">Spell, count, and read the arch</p></section>`);
    h(`<p class="prose">${esc(P.intro)}</p>`);
    h(`<div class="abc">${P.letters.map(([l, n, c]) => `<button class="letter" data-act="say" data-say="${esc(n)}"><b>${l}</b><span>${esc(n)}</span><i>${esc(c)}</i></button>`).join('')}</div>`);
    h(`<p class="prose small">Letters in foreign words:</p><div class="abc foreign">${P.foreign.map(([l, n, c]) => `<button class="letter" data-act="say" data-say="${esc(n)}"><b>${l}</b><span>${esc(n)}</span><i>${esc(c)}</i></button>`).join('')}</div>`);
    h(`<aside class="note"><p class="note-t">Come si scrive?</p><p>${esc(P.spellingNote)}</p></aside>`);
    const sp = h(`<section class="speller"><h4>Il tuo nome, al telefono</h4><label><span class="lab">Write a name</span><input maxlength="24" value="${esc(S.name || 'Mimì')}"></label><p class="spelled"></p><button class="btn small" data-spell>Ascolta</button></section>`);
    const map = Object.fromEntries([...P.letters, ...P.foreign].map(([l, n, c]) => [l, [n, c]]));
    const spell = (word) => [...word.normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase()].filter(ch => map[ch]).map(ch => `${ch} come ${map[ch][1]}`);
    const upd = () => { sp.querySelector('.spelled').textContent = spell(sp.querySelector('input').value).join(', ') || '…'; };
    sp.querySelector('input').addEventListener('input', upd); upd();
    sp.querySelector('[data-spell]').addEventListener('click', () => say(spell(sp.querySelector('input').value).join(', ')));

    h(`<section class="sounds"><h4>La pronuncia</h4><p class="prose small">Italian is read the way it is written, once you know these rules. Click the words to hear them.</p>
      <table>${P.sounds.map(s => `<tr><td class="rule">${esc(s.rule)}</td><td>${esc(s.en)}</td><td class="ex">${s.ex.map(x => `<button class="chip" data-act="say" data-say="${esc(x.replace(' / ', ', '))}">${esc(x)}</button>`).join('')}</td></tr>`).join('')}</table></section>`);
    h(`<section class="nums"><h4>I numeri da 0 a 20</h4><div class="numgrid">${P.numbers.map((n, i) => `<button class="num" data-act="say" data-say="${n}"><b>${i}</b><span>${n}</span></button>`).join('')}</div><p class="prose small">${esc(P.numbersNote)}</p></section>`);
    h(`<section class="practice"><h4>Ascolta e scegli</h4><p class="prose small">Listen to the number and choose it.</p><div class="drill-host"></div></section>`);
    const items = P.listen.map(([n, opts]) => ({ type: 'listen', say: P.numbers[n], q: 'Which number?', options: opts.map(String), a: String(n) }));
    let listenDone = S.done.has('alfabeto');
    drill(room.querySelector('.drill-host'), items, { mode: 'practice', onDone: () => { listenDone = true; maybe(); } });

    const C = P.cipher;
    const ci = h(`<section class="cipher"><h4>La parola dell’arco</h4><p class="prose small">${esc(C.intro)}</p>
      <div class="c-row">${L.piazza.inscription.map((w, k) => `<label class="c-cell"><span>${esc(w)}</span><input inputmode="numeric" maxlength="2" data-k="${k}" aria-label="${esc(w)} in numbers"></label>`).join('')}</div>
      <button class="btn" data-c1>Controlla i numeri</button><p class="err" hidden></p>
      <div class="c2" hidden><p class="prose small">${esc(C.step2)}</p><div class="key">${P.letters.map(([l], k) => `<span><b>${k + 1}</b>${l}</span>`).join('')}</div>
      <label><span class="lab">The hidden word</span><input class="word" maxlength="12" autocomplete="off"></label><button class="btn wax" data-c2>Controlla la parola</button><p class="err e2" hidden></p></div>
      <div class="c3" hidden></div></section>`);
    if (!S.inscription) ci.querySelector('.prose').insertAdjacentHTML('afterend', '<p class="muted small">Tip: first complete the mission in La piazza to find the inscription. You can still try it now.</p>');
    const target = L.piazza.inscription.map(w => P.numbers.indexOf(w));
    ci.querySelector('[data-c1]').addEventListener('click', () => {
      const ins = [...ci.querySelectorAll('.c-cell input')], err = ci.querySelector('.err');
      if (ins.some(i => !i.value.trim())) { err.textContent = 'Write a number in every box.'; err.hidden = false; return; }
      let ok = true;
      ins.forEach((i, k) => { const good = +i.value === target[k]; i.classList.toggle('no', !good); i.classList.toggle('ok', good); ok = ok && good; });
      if (!ok) { err.textContent = 'Some numbers are not right yet. Look at the red boxes.'; err.hidden = false; return; }
      err.hidden = true; ci.querySelector('.c2').hidden = false;
    });
    ci.querySelector('.c-row').addEventListener('input', () => { ci.querySelector('.err').hidden = true; });
    const solve = () => {
      ci.querySelector('.c2').hidden = false;
      ci.querySelector('.c3').hidden = false;
      ci.querySelector('.c3').innerHTML = `<p class="codeword">${C.answer.split('').map(c => `<span>${c}</span>`).join('')}</p><p class="prose">${md(C.reveal)}</p>`;
      S.cipher = true; maybe();
    };
    ci.querySelector('[data-c2]').addEventListener('click', () => {
      const v = ci.querySelector('.word').value.trim().toUpperCase(), e2 = ci.querySelector('.e2');
      if (!v) { e2.textContent = 'Write the word first.'; e2.hidden = false; return; }
      if (v !== C.answer) { e2.textContent = 'Not yet. Count again: A is 1, and remember there is no J or K.'; e2.hidden = false; return; }
      e2.hidden = true; solve(); say('foto');
    });
    ci.querySelector('.word').addEventListener('input', () => { ci.querySelector('.e2').hidden = true; });
    if (S.cipher) { ci.querySelectorAll('.c-cell input').forEach((i, k) => { i.value = target[k]; }); solve(); }
    function maybe() { if (listenDone && S.cipher) markDone('alfabeto'); }
  }

  /* ================= VII. La prova ================= */
  function prova() {
    const P = L.prova;
    h(`<section class="r-head"><h3>La prova</h3><p class="lede">Fifteen questions for the stamp of Aosta</p></section>`);
    h(`<p class="prose">${md(P.intro)}</p>`);
    if (S.test?.passed && !retake) return sealed();
    retake = false;
    const start = h(`<div class="start"><p class="prose small">You need ${P.pass} correct answers out of ${P.items.length}. There are no hints during the test: you will see the corrections at the end.</p><button class="btn wax">Comincia la prova</button></div>`);
    start.querySelector('button').addEventListener('click', () => {
      start.remove();
      const host = h('<div class="drill-host test"></div>');
      drill(host, shuffle(P.items), { mode: 'test', onDone: (r) => results(r, host) });
    });
  }
  function results(r, host) {
    const P = L.prova;
    const passed = r.score >= P.pass;
    S.test = S.test?.passed && S.test.score >= r.score ? S.test : { score: r.score, total: r.total, passed };
    ctx.save?.();
    host.innerHTML = `<div class="results ${passed ? 'pass' : 'fail'}"><p class="score">${r.score} / ${r.total}</p>
      <p class="prose">${passed ? `Ottimo! Mimì smiles: “${S.gender === 'f' ? 'Brava' : 'Bravo'}!”` : `You need ${P.pass} correct answers. Look at the corrections and try again: the questions will be shuffled.`}</p>
      ${r.wrong.length ? `<h4>Le correzioni</h4><ul class="fixes">${r.wrong.map(w => `<li><p class="q">${esc(w.q)}</p><p><span class="no">${esc(w.given || '(no answer)')}</span> <span class="yes">${esc(w.a)}</span></p>${w.why ? `<p class="small muted">${esc(w.why)}</p>` : ''}</li>`).join('')}</ul>` : ''}
      ${passed ? '<button class="btn wax" data-seal>Ricevi il timbro</button>' : '<button class="btn" data-retry>Riprova</button>'}</div>`;
    host.querySelector('[data-retry]')?.addEventListener('click', () => go(current));
    host.querySelector('[data-seal]')?.addEventListener('click', () => { markDone('prova'); ctx.onSeal?.(); justSealed = true; go(current); });
  }
  function sealed() {
    const box = h(`<section class="sealed"><div class="seal-stage">${stampSVG(L)}</div>
      <h4>Il timbro di ${esc(L.name)} è tuo.</h4>
      <p class="prose">${esc(S.name || 'Mimì')}, you passed the test with ${S.test.score} out of ${S.test.total}.${S.cipher ? ' The word of Aosta, <b>FOTO</b>, is printed on your stamp.' : ' The inscription under the arch still waits for you in “Alfabeto e numeri”.'}</p>
      <div class="received">${cartolinaHTML(CITIES.find(x => x.id === L.id), { collected: true, name: S.name, date: S.dates?.[L.id] || new Date().toLocaleDateString('it-IT', { day: 'numeric', month: 'short', year: 'numeric' }) })}
        <p>A postcard from ${esc(L.name)} for your collection. Click it to turn it over. <button class="link" data-card-dl>Scarica la cartolina</button></p></div>
      <p class="prose small">Your notebook holds everything you learned in Aosta: words, expressions, grammar, your conversations and the curiosities you saved. It is yours to keep.</p>
      <div class="sealed-actions"><button class="btn wax" data-pdf>Scarica il quaderno (PDF)</button><button class="btn" data-onward>Prossima scena</button></div>
      <p class="small redo"><button class="link" data-redo>Rifai la lezione dall’inizio</button> &nbsp;·&nbsp; <button class="link" data-retake>Rifai la prova</button></p>
      <p class="err" hidden></p></section>`);
    box.querySelector('[data-pdf]').addEventListener('click', () => pdf(box));
    wireCartoline(box.querySelector('.received'));
    box.querySelector('[data-card-dl]').addEventListener('click', () => downloadCartolina(CITIES.find(x => x.id === L.id)));
    box.querySelector('[data-onward]').addEventListener('click', onward);
    box.querySelector('[data-redo]').addEventListener('click', () => go(0));
    box.querySelector('[data-retake]').addEventListener('click', () => { retake = true; go(current); });
    // the train only comes right after the stamp, and waits while the student looks at the postcard
    if (justSealed) {
      justSealed = false;
      const t = setTimeout(() => { if (room.dataset.id === 'prova' && room.contains(box)) onward(); }, 4200);
      box.addEventListener('pointerdown', () => clearTimeout(t), { once: true });
      box.addEventListener('keydown', () => clearTimeout(t), { once: true });
    }
  }
  async function pdf(box) {
    const b = box.querySelector('[data-pdf]'), err = box.querySelector('.err');
    b.disabled = true; b.textContent = 'Preparo il quaderno…'; err.hidden = true;
    try {
      const m = await import('./pdf.js');
      await m.makeNotebook(L, S);
      b.textContent = 'Quaderno scaricato';
    } catch (e) {
      console.error(e);
      err.textContent = 'The notebook could not be created. Please try again.'; err.hidden = false;
      b.textContent = 'Scarica il quaderno (PDF)';
    }
    b.disabled = false;
  }

  /* ---------- the train to the next scene ---------- */
  let onwardShown = false;
  function onward() {
    if (onwardShown) return; onwardShown = true;
    const nx = ctx.next || { name: L.next, art: 'cinema', roman: 'II' };
    const A = ARTS[nx.art];
    modal.hidden = false;
    modal.innerHTML = `<div class="sheet small train" role="dialog" aria-modal="true" aria-labelledby="tr-t">
      <div class="board" aria-hidden="true"><span>Partenza</span><b>${esc(nx.name)}</b><span>Binario ${nx.n || 2}</span></div>
      <p class="kicker">Scena compiuta</p>
      <h3 id="tr-t">Il treno per ${esc(nx.name)} sta per partire.</h3>
      <p class="lead">Prossima scena: <span class="art-tag" style="--c:${A.bg};--o:${A.fg}">${esc(A.it)}</span>. Vuoi salire?</p>
      <p class="small muted">The train to ${esc(nx.name)} is about to leave. Next scene: ${esc(A.en)}. Do you want to get on?</p>
      <div class="bus-actions"><button class="btn wax" data-yes>Sì</button><button class="btn" data-exit>Esci</button></div>
      <p class="bus-pdf"><button class="link" data-pdf2>Scarica il quaderno di ${esc(L.name)} (PDF)</button></p>
    </div>`;
    modal.querySelector('[data-yes]').focus();
    modal.querySelector('[data-yes]').addEventListener('click', ticket);
    modal.querySelector('[data-exit]').addEventListener('click', () => { modal.hidden = true; ctx.onClose(); });
    modal.querySelector('[data-pdf2]').addEventListener('click', async (e) => { const b = e.currentTarget; b.textContent = 'Preparo il quaderno…'; try { const m = await import('./pdf.js'); await m.makeNotebook(L, S); b.textContent = 'Quaderno scaricato'; } catch (err) { console.error(err); b.textContent = 'Riprova a scaricare il quaderno'; } });
  }
  function ticket() {
    const acts = modal.querySelector('.bus-actions');
    acts.outerHTML = `<form class="ticket" novalidate>
        <label for="tk">Il tuo biglietto <span class="muted">· your ticket, 10 digits</span></label>
        <input id="tk" inputmode="numeric" autocomplete="off" maxlength="14" placeholder="00000 00000">
        <button class="btn wax">Sali</button>
        <p class="fhint" aria-live="polite"></p>
      </form>
      <p class="small"><button class="link" data-write>Non hai un biglietto? Scrivimi</button> &nbsp;·&nbsp; <button class="link" data-exit2>Esci</button></p>`;
    const f = modal.querySelector('.ticket'), inp = f.querySelector('input'), msg = f.querySelector('.fhint');
    inp.focus();
    modal.querySelector('[data-write]').addEventListener('click', contact);
    modal.querySelector('[data-exit2]').addEventListener('click', () => { modal.hidden = true; ctx.onClose(); });
    f.addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = f.querySelector('button'); btn.disabled = true; msg.textContent = 'Controllo il biglietto…';
      const { checkTicket } = await import('./ticket.js');
      const ok = await checkTicket(inp.value).catch(() => false);
      btn.disabled = false;
      if (!ok) { msg.textContent = 'Questo biglietto non è valido: controlla le 10 cifre. · This ticket is not valid: check the 10 digits.'; inp.select(); return; }
      S.ticket = true;
      f.outerHTML = `<div class="ticket-ok"><p class="lead">Biglietto valido. Buon viaggio!</p>
        <p>${esc(L.next)} si sta preparando: il treno partirà presto. Conserva il tuo biglietto.</p>
        <p class="small muted">Valid ticket. ${esc(L.next)} is being prepared: the train will leave soon. Keep your ticket.</p></div>`;
    });
  }
  function contact() {
    const sheet = modal.querySelector('.sheet');
    const addr = 'ti.oohay@iksvorimednarim'.split('').reverse().join(''); // kept scrambled, never shown on the page
    const subject = `Italiano ad arte: voglio continuare dopo ${L.name}`;
    const body = `Ciao!\n\nHo finito la scena di ${L.name}${S.test ? ` (prova: ${S.test.score}/${S.test.total})` : ''}.\nVorrei un biglietto per continuare il corso.\n\n${S.name || ''}`;
    location.href = `mailto:${addr}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    sheet.innerHTML = `<p class="kicker">Il corso continua</p><h3>A presto!</h3>
      <p class="prose small">Your email app should open with a message ready to send. If it does not open, copy the address and write from your usual email.</p>
      <div class="bus-actions"><button class="btn" data-copy>Copia l’indirizzo</button><button class="btn" data-exit>Chiudi</button></div>
      <p class="status" aria-live="polite"></p>`;
    sheet.querySelector('[data-exit]').addEventListener('click', () => { modal.hidden = true; ctx.onClose(); });
    sheet.querySelector('[data-copy]').addEventListener('click', async () => {
      const st = sheet.querySelector('.status');
      try { await navigator.clipboard.writeText(addr); st.textContent = 'Indirizzo copiato.'; }
      catch { st.textContent = 'The address could not be copied. Try again.'; }
    });
  }

  /* ================= exercises ================= */
  function drill(host, items, { mode, onDone }) {
    const queue = items.map((it, k) => ({ ...it, k, retry: false }));
    const firstTry = new Map();
    const wrong = [];
    let pos = 0, total = items.length;
    const render = () => {
      if (pos >= queue.length) {
        const score = [...firstTry.values()].filter(Boolean).length;
        if (mode === 'practice') host.innerHTML = `<div class="drill-end"><p class="score">${score} / ${total}</p><p class="prose small">${score === total ? 'Perfetto: everything right at the first try.' : 'Done. The questions you missed came back, and now you know them.'}</p><button class="btn small" data-again>Ricomincia</button></div>`;
        host.querySelector('[data-again]')?.addEventListener('click', () => drill(host, items, { mode, onDone }));
        onDone({ score, total, wrong });
        return;
      }
      const it = queue[pos];
      const opts = it.options ? (it.type === 'order' ? [] : shuffle(it.options)) : [];
      host.innerHTML = `<div class="q ${it.type}">
        <p class="q-n">${Math.min(pos + 1, queue.length)} / ${queue.length}${it.retry ? ' <span class="again">again</span>' : ''}</p>
        ${it.img ? `<div class="q-img">${icon(it.img)}</div>` : ''}
        ${it.type === 'listen' ? `<button class="btn listen" data-play><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 10v4h4l5 4V6L8 10Z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/></svg> Ascolta</button>` : ''}
        <p class="q-text">${esc(it.q)}</p>
        ${it.type === 'input' ? `<div class="q-input"><input autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="Your answer"><button class="btn" data-ok>Controlla</button></div>` : ''}
        ${it.type === 'order' ? `<p class="built" aria-live="polite"></p><div class="tiles">${shuffle(it.tiles).map(t => `<button class="tile">${esc(t)}</button>`).join('')}</div><div class="q-input"><button class="btn small ghost" data-clear>Cancella</button><button class="btn" data-ok>Controlla</button></div>` : ''}
        ${opts.length ? `<div class="opts">${opts.map(o => `<button class="choice">${esc(o)}</button>`).join('')}</div>` : ''}
        <p class="err" hidden></p><div class="fb" aria-live="polite"></div></div>`;
      const q = host.querySelector('.q');
      if (it.type === 'listen') { say(it.say); q.querySelector('[data-play]').addEventListener('click', () => speak(it.say, .85)); }
      const built = [];
      if (it.type === 'order') {
        q.querySelector('.tiles').addEventListener('click', (e) => { const t = e.target.closest('.tile'); if (!t || t.disabled) return; built.push(t.textContent); t.disabled = true; q.querySelector('.built').textContent = built.join(' '); q.querySelector('.err').hidden = true; });
        q.querySelector('[data-clear]').addEventListener('click', () => { built.length = 0; q.querySelectorAll('.tile').forEach(t => t.disabled = false); q.querySelector('.built').textContent = ''; });
      }
      const answer = (given, btn) => {
        const accepted = (Array.isArray(it.a) ? it.a : [it.a]).map(norm);
        const ok = accepted.includes(norm(given));
        if (!firstTry.has(it.k)) firstTry.set(it.k, ok);
        if (!ok && !wrong.find(w => w.k === it.k)) wrong.push({ k: it.k, q: it.q, given, a: Array.isArray(it.a) ? it.a[0] : it.a, why: it.why });
        if (mode === 'test') { pos++; render(); return; }
        q.querySelectorAll('.choice, .tile, input, [data-ok], [data-clear]').forEach(x => x.disabled = true);
        if (btn) btn.classList.add(ok ? 'right' : 'wrong');
        if (!ok) { q.querySelectorAll('.choice').forEach(c => { if (norm(c.textContent) === accepted[0]) c.classList.add('right'); }); if (!it.retry) queue.push({ ...it, retry: true }); }
        q.querySelector('.fb').innerHTML = `<p class="${ok ? 'yes' : 'no'}">${ok ? 'Giusto!' : `The answer is: <b>${esc(Array.isArray(it.a) ? it.a[0] : it.a)}</b>`}</p>${it.why ? `<p class="small muted">${esc(it.why)}</p>` : ''}<button class="btn small" data-go>Avanti</button>`;
        if (ok && it.type !== 'listen') { const a1 = Array.isArray(it.a) ? it.a[0] : it.a; const itPart = it.q.includes('? ___') ? it.q.split('? ')[1] : it.q; say(itPart.includes('___') ? itPart.replace('___', a1).replace('l’ ', 'l’') : a1); }
        const go2 = q.querySelector('[data-go]'); go2.focus(); go2.addEventListener('click', () => { pos++; render(); });
      };
      q.querySelector('.opts')?.addEventListener('click', (e) => { const b = e.target.closest('.choice'); if (b) answer(b.textContent, b); });
      q.querySelector('[data-ok]')?.addEventListener('click', () => {
        const v = it.type === 'order' ? built.join(' ') : q.querySelector('input').value;
        if (!v.trim()) { const er = q.querySelector('.err'); er.textContent = it.type === 'order' ? 'Tap the words to build the sentence first.' : 'Write an answer first.'; er.hidden = false; return; }
        answer(v);
      });
      q.querySelector('.q-input input')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') q.querySelector('[data-ok]').click(); });
      q.querySelector('.q-input input')?.addEventListener('input', () => { q.querySelector('.err').hidden = true; });
      (q.querySelector('input') || q.querySelector('.choice') || q.querySelector('.tile'))?.focus({ preventScroll: true });
    };
    render();
  }

  if (canSpeak() && !hasItalianVoice()) setTimeout(() => { if (!hasItalianVoice()) $('[data-act="audio"]').title = 'No Italian voice found on this device'; }, 1500);
  drawNav();
  go(S.test?.passed ? L.rooms.length - 1 : 0);
  return { go };
}
