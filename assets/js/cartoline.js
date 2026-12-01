// Le cartoline: one postcard per city, collected when the city is finished.
// Front: "Saluti da" and the city name in large letters filled with a real photo, on the colour of the city's art.
// Back: a short message in Italian (with the English), a postmark and the stamp. Locked cities lie face down.
import { ARTS } from './cities.js';

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

// The message on the back, written with the language of each city's lesson
export const MESSAGES = {
  aosta: { it: 'Ciao! Sono ad Aosta. La città non è grande, ma è bellissima: ci sono le montagne, l’arco e la piazza. A presto!', en: 'Hi! I am in Aosta. The city is not big, but it is very beautiful: there are the mountains, the arch and the square. See you soon!' },
};

export const photoOf = (c) => `assets/photos/${c.id}.jpg`;
// "Saluti da Aosta", but "dalle Cinque Terre" and "dall’Aquila"
export const daCity = (c) => c.id === 'cinqueterre' ? ['dalle', 'Cinque Terre'] : c.id === 'laquila' ? ['dall’', 'Aquila'] : ['da', c.name];
const fit = (name) => name.length > 11 ? 'xl' : name.length > 7 ? 'l' : name.length > 5 ? '' : 's';

export function cartolinaHTML(c, { collected = false, name = '', date = '' } = {}) {
  const a = ARTS[c.art];
  const style = `--c:${a.bg};--o:${a.fg}`;
  const bg = `background-image:url('${photoOf(c)}')`;
  if (!collected) {
    return `<div class="cartolina locked" style="${style}" role="img" aria-label="Cartolina di ${esc(c.name)}: non ancora tua">
      <div class="cl-face back"><span class="cl-q">?</span><span class="cl-meta">Scena ${c.roman} · ${esc(c.name)}</span><span class="cl-hint">Finish the city to collect this postcard</span></div></div>`;
  }
  const msg = MESSAGES[c.id] || { it: `Saluti da ${c.name}!`, en: `Greetings from ${c.name}!` };
  return `<div class="cartolina" style="${style}" tabindex="0" role="button" aria-label="Cartolina di ${esc(c.name)}. Premi per girarla.">
    <div class="cl-inner">
      <div class="cl-face front">
        <img class="cl-bg" src="${photoOf(c)}" alt="" loading="lazy" decoding="async">
        <span class="cl-saluti it">Saluti ${daCity(c)[0]}</span>
        <span class="cl-city ${fit(daCity(c)[1])}" style="${bg}">${esc(daCity(c)[1])}</span>
        <span class="cl-art it">${esc(a.it)}</span>
        <span class="cl-stamp" aria-hidden="true"><b>${c.roman}</b><i>Italia</i></span>
      </div>
      <div class="cl-face back">
        <div class="cl-msg"><p class="it">${esc(msg.it)}</p><p class="en">${esc(msg.en)}</p><p class="sig it">${esc(name || '')}</p></div>
        <div class="cl-addr"><span class="cl-stamp small" aria-hidden="true"><b>${c.roman}</b><i>Italia</i></span>
          <span class="postmark" aria-hidden="true">${esc(c.name.toUpperCase())}<br>${esc(date)}</span>
          <span class="line"></span><span class="line"></span><span class="line"></span></div>
      </div>
    </div>
  </div>`;
}

// Turn a postcard over on click or Enter
export function wireCartoline(root) {
  root.addEventListener('click', (e) => { const k = e.target.closest('.cartolina:not(.locked)'); if (k && !e.target.closest('button')) k.classList.toggle('flip'); });
  root.addEventListener('keydown', (e) => { const k = e.target.closest?.('.cartolina:not(.locked)'); if (k && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); k.classList.toggle('flip'); } });
}

// Save a postcard as a PNG sized for stories (1080 × 1920): the front of the card on its city's colour
export async function downloadCartolina(c, { preview = false } = {}) {
  const a = ARTS[c.art];
  await document.fonts.ready;
  const img = await new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = photoOf(c); });
  const cover = (ctx, w, h) => { const s = Math.max(w / img.width, h / img.height); ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s); };
  const round = (ctx, x, y, w, h, r) => { ctx.beginPath(); ctx.roundRect(x, y, w, h, r); };

  // 1. the front of the postcard, 1500 × 1000
  const W = 1500, H = 1000, [da, nm] = daCity(c);
  const card = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = card.getContext('2d');
  x.fillStyle = a.bg; x.fillRect(0, 0, W, H);
  x.save(); x.globalAlpha = .3; x.filter = 'grayscale(1) contrast(1.1)'; x.globalCompositeOperation = 'multiply'; cover(x, W, H); x.restore();
  const t = Object.assign(document.createElement('canvas'), { width: W, height: H }), tx = t.getContext('2d');
  let size = nm.length > 11 ? 260 : nm.length > 7 ? 330 : 420;
  tx.textAlign = 'center';
  const font = () => { tx.font = `800 condensed ${size}px Bricolage`; };
  font(); while (tx.measureText(nm).width > W - 180 && size > 100) { size -= 8; font(); }
  const base = H * .5 + size * .36;
  tx.fillText(nm, W / 2, base);
  tx.globalCompositeOperation = 'source-in'; cover(tx, W, H);
  x.save(); x.font = `800 condensed ${size}px Bricolage`; x.textAlign = 'center';
  x.lineJoin = 'round'; x.lineWidth = size * .05; x.strokeStyle = a.fg;
  x.shadowColor = 'rgba(0,0,0,.25)'; x.shadowOffsetY = size * .025; x.strokeText(nm, W / 2, base); x.restore();
  x.drawImage(t, 0, 0);
  x.fillStyle = a.fg; x.textAlign = 'left'; x.font = 'italic 104px Instrument'; x.fillText(`Saluti ${da}`, 90, 175);
  x.textAlign = 'center'; x.font = 'italic 84px Instrument'; x.fillText(a.it, W / 2, base + 120);
  x.save(); x.translate(W - 250, 70); x.rotate(.08);                       // the stamp
  x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, 160, 190); x.strokeStyle = a.bg; x.lineWidth = 7; x.strokeRect(14, 14, 132, 162);
  x.fillStyle = a.bg; x.textAlign = 'center'; x.font = `800 condensed ${c.roman.length > 3 ? 56 : 74}px Bricolage`; x.fillText(c.roman, 80, 108); x.font = '700 24px Bricolage'; x.fillText('Italia', 80, 150);
  x.restore();

  // 2. the story, 1080 × 1920
  const SW = 1080, SH = 1920;
  const s = Object.assign(document.createElement('canvas'), { width: SW, height: SH }), y = s.getContext('2d');
  y.fillStyle = a.bg; y.fillRect(0, 0, SW, SH);
  y.save(); y.globalAlpha = .18; y.filter = 'grayscale(1) blur(2px)'; y.globalCompositeOperation = 'multiply'; cover(y, SW, SH); y.restore();
  y.fillStyle = a.fg; y.textAlign = 'center';
  y.font = 'italic 92px Instrument'; y.fillText('Una cartolina', SW / 2, 380); y.fillText(`${da}${da.endsWith('’') ? '' : ' '}${nm}`, SW / 2, 480);
  const cw = 960, ch = 640;
  y.save(); y.translate(SW / 2, 1000); y.rotate(-.045);
  y.shadowColor = 'rgba(0,0,0,.35)'; y.shadowBlur = 60; y.shadowOffsetY = 30;
  y.fillStyle = '#FFFFFF'; round(y, -cw / 2 - 18, -ch / 2 - 18, cw + 36, ch + 36, 18); y.fill();
  y.shadowColor = 'transparent';
  y.save(); round(y, -cw / 2, -ch / 2, cw, ch, 8); y.clip(); y.drawImage(card, -cw / 2, -ch / 2, cw, ch); y.restore();
  y.restore();
  y.fillStyle = a.fg; y.font = '600 40px Bricolage'; y.fillText(`Scena ${c.roman} · ${a.it}`, SW / 2, 1470);
  y.font = '800 condensed 84px Bricolage';
  const w1 = y.measureText('Italiano ').width; y.font = 'italic 84px Instrument'; const w2 = y.measureText('ad arte').width;
  const x0 = SW / 2 - (w1 + w2) / 2; y.textAlign = 'left';
  y.font = '800 condensed 84px Bricolage'; y.fillText('Italiano ', x0, 1700); y.font = 'italic 84px Instrument'; y.fillText('ad arte', x0 + w1, 1700);
  y.textAlign = 'center'; y.font = '500 32px Bricolage'; y.fillText('mirandemirovski-rgb.github.io/italiano-ad-arte', SW / 2, 1770);
  if (preview) return s;
  const blob = await new Promise(r => s.toBlob(r, 'image/png'));
  const url = URL.createObjectURL(blob);
  Object.assign(document.createElement('a'), { href: url, download: `Cartolina-${c.name.replace(/[^A-Za-z]+/g, '-')}.png` }).click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}
