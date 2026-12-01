// "Il quaderno di viaggio": a PDF with everything learned in a city, made in the browser.
import { aostaPhoto } from './art.js';

const INK = '#141414', WAX = '#2B57D6', SOFT = '#57534C', PAPER = '#FFFFFF', LINE = '#D6D2C8';
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const plain = (s) => String(s).replace(/\{([^{}|]+)\|[^{}]+\}/g, '$1');

function loadScript(src) {
  return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
}
async function b64(url) {
  const buf = new Uint8Array(await (await fetch(url)).arrayBuffer());
  let s = '';
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode.apply(null, buf.subarray(i, i + 0x8000));
  return btoa(s);
}
function svgToPng(svg, w, h) {
  return new Promise((res, rej) => {
    const img = new Image();
    const url = URL.createObjectURL(new Blob([svg], { type: 'image/svg+xml' }));
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = w; c.height = h;
      c.getContext('2d').drawImage(img, 0, 0, w, h);
      URL.revokeObjectURL(url); res(c.toDataURL('image/png'));
    };
    img.onerror = rej; img.src = url;
  });
}
const coverArt = () => aostaPhoto().replace('<svg class="photo"', '<svg xmlns="http://www.w3.org/2000/svg"');

export async function makeNotebook(L, S) {
  if (!window.jspdf) await loadScript('assets/vendor/jspdf.umd.min.js');
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
  // 'Fell' = display headings and Italian serif accents, 'Garamond' = English text (sans) and Italian forms (serif, as 'bold')
  const fonts = [['display.ttf', 'Fell', 'normal'], ['serif-italic.ttf', 'Fell', 'italic'], ['sans.ttf', 'Garamond', 'normal'], ['sans.ttf', 'Garamond', 'italic'], ['serif.ttf', 'Garamond', 'bold']];
  const data = await Promise.all(fonts.map(([f]) => b64('assets/fonts/pdf/' + f)));
  fonts.forEach(([f, n, st], i) => { doc.addFileToVFS(f, data[i]); doc.addFont(f, n, st); });
  const cover = await svgToPng(coverArt(), 1600, 1120);

  const W = 210, H = 297, M = 24, CW = W - 2 * M, BOTTOM = H - 26;
  const nome = S.name || '';
  const now = new Date();
  const data_it = `${now.getDate()} ${MESI[now.getMonth()]} ${now.getFullYear()}`;
  let y = 0;

  const paper = () => {
    doc.setFillColor(PAPER); doc.rect(0, 0, W, H, 'F');
    doc.setFillColor(WAX); doc.rect(0, 0, W, 4, 'F');
  };
  const newPage = () => { doc.addPage(); paper(); y = M + 6; };
  const need = (h) => { if (y + h > BOTTOM) newPage(); };
  // Instrument Serif runs small next to Bricolage: Italian text gets a larger size so both read alike.
  const font = (f, st, size, color = INK) => { doc.setFont(f, st); doc.setFontSize(size * (st === 'bold' ? 1.24 : f === 'Fell' && st === 'italic' ? 1.12 : 1)); doc.setTextColor(color); };
  const lh = (size, k = 1.38) => size * .3528 * k;

  const h1 = (t, sub) => {
    need(30);
    font('Fell', 'normal', 24); doc.text(t, M, y); y += 7;
    if (sub) { font('Garamond', 'italic', 12, SOFT); doc.text(sub, M, y); y += 4; }
    doc.setDrawColor(WAX); doc.setLineWidth(.6); doc.line(M, y + 1, M + 28, y + 1); y += 10;
  };
  const h2 = (t, sub) => {
    need(18);
    font('Fell', 'normal', 15); doc.text(t, M, y);
    if (sub) { const w = doc.getTextWidth(t); font('Garamond', 'italic', 11, SOFT); doc.text(sub, M + w + 3, y); }
    y += 6.5;
  };
  const para = (t, { size = 11.5, style = 'normal', color = INK, indent = 0, after = 3 } = {}) => {
    font('Garamond', style, size, color);
    const lines = doc.splitTextToSize(plain(t), CW - indent);
    for (const ln of lines) { need(lh(size)); doc.text(ln, M + indent, y); y += lh(size); }
    y += after;
  };
  // rows: [[left, right], ...]; left in Garamond bold-ish (Italian), right italic (English)
  const table = (rows, { col = .46, size = 11, head } = {}) => {
    const c1 = CW * col, pad = 2.2;
    if (head) {
      need(9);
      font('Fell', 'italic', 10.5, SOFT);
      doc.text(head[0], M + pad, y); doc.text(head[1], M + c1 + pad, y);
      y += 2.5; doc.setDrawColor(INK); doc.setLineWidth(.3); doc.line(M, y, M + CW, y); y += 4.6;
    }
    for (const [a, b] of rows) {
      font('Garamond', 'bold', size);
      const la = doc.splitTextToSize(plain(a), c1 - 2 * pad);
      font('Garamond', 'italic', size, SOFT);
      const lb = doc.splitTextToSize(plain(b), CW - c1 - 2 * pad);
      const rh = Math.max(la.length, lb.length) * lh(size) + 2.2;
      need(rh + 1);
      font('Garamond', 'bold', size); la.forEach((t, i) => doc.text(t, M + pad, y + i * lh(size)));
      font('Garamond', 'italic', size, SOFT); lb.forEach((t, i) => doc.text(t, M + c1 + pad, y + i * lh(size)));
      y += rh;
      doc.setDrawColor(LINE); doc.setLineWidth(.2); doc.line(M, y - lh(size) + .6, M + CW, y - lh(size) + .6);
    }
    y += 4;
  };
  const box = (title, lines, { color = WAX } = {}) => {
    font('Garamond', 'normal', 11);
    const wrapped = lines.flatMap(l => doc.splitTextToSize(plain(l), CW - 12));
    const hgt = 10 + wrapped.length * lh(11) + 4;
    need(hgt + 2);
    doc.setDrawColor(color); doc.setLineWidth(.4); doc.rect(M, y - 4, CW, hgt);
    font('Fell', 'italic', 12, color); doc.text(title, M + 6, y + 2.5);
    font('Garamond', 'normal', 11);
    let yy = y + 9;
    wrapped.forEach(t => { doc.text(t, M + 6, yy); yy += lh(11); });
    y += hgt + 4;
  };
  const stamp = (cx, cy, r) => {
    doc.setDrawColor(WAX); doc.setLineWidth(1.1); doc.circle(cx, cy, r);
    doc.setLineWidth(.5); doc.circle(cx, cy, r * .72);
    font('Fell', 'normal', r * 1.05, WAX); doc.text(L.name.toUpperCase(), cx, cy - r * .12, { align: 'center' });
    font('Fell', 'italic', r * 1.1, WAX); doc.text('foto', cx, cy + r * .42, { align: 'center' });
  };

  /* ---------- cover ---------- */
  paper();
  const ih = W * 560 / 800;
  doc.addImage(cover, 'PNG', 0, 4, W, ih);
  let cy = ih + 24;
  font('Fell', 'normal', 30); doc.text('Italiano', M, cy);
  const wm = doc.getTextWidth('Italiano ');
  font('Fell', 'italic', 30); doc.text('ad arte', M + wm, cy);
  font('Garamond', 'normal', 12, SOFT); doc.text('Il quaderno di', M, cy + 16);
  font('Fell', 'normal', 40); doc.text(nome || 'Aosta', M, cy + 31);
  font('Fell', 'normal', 17); doc.text(`Scena ${L.roman} · ${L.name}`, M, cy + 46);
  font('Fell', 'italic', 17, WAX); doc.text('la fotografia', M, cy + 54);
  font('Garamond', 'normal', 11.5, SOFT); doc.text(`${L.title} · livello ${L.level}`, M, cy + 61);
  if (S.test?.passed) stamp(W - M - 16, cy + 44, 16);
  font('Garamond', 'normal', 10.5, SOFT);
  doc.text(data_it + (S.test ? `   ·   Prova: ${S.test.score} su ${S.test.total}` : ''), M, H - 30);
  font('Garamond', 'normal', 10.5, INK); doc.text('Concept and Web Design by Miran Demirovski', M, H - 22);

  /* ---------- 1. what you can do now ---------- */
  newPage();
  h1('Ora sai…', 'What you can do now');
  L.goals.forEach(([it, en]) => {
    need(14);
    doc.setFillColor(WAX); doc.rect(M + .6, y - 2.4, 2.2, 2.2, 'F');
    font('Garamond', 'bold', 12); doc.text(it, M + 6, y); y += lh(12);
    font('Garamond', 'italic', 11, SOFT); doc.text(en, M + 6, y); y += lh(11) + 2.4;
  });
  y += 4;
  h2('Lo scatto', 'a photo from Elena');
  L.prologue.page.forEach(l => { need(12); font('Fell', 'italic', 13); doc.text(plain(l.it), M + 4, y); y += lh(13); font('Garamond', 'normal', 10.5, SOFT); doc.text(l.en, M + 4, y); y += lh(10.5) + 1.6; });
  y += 3;
  box('La parola dell’arco', S.cipher
    ? ['Under the arch: VI · XIII · XVIII · XIII. In Italian words: sei, tredici, diciotto, tredici. With the 21-letter Italian alphabet (A = 1, B = 2…) they become: F O T O.', 'La foto, the photo: the word of Aosta, printed on your first passport stamp.']
    : ['The inscription under the arch is still waiting for you. Go back to Aosta, to “Alfabeto e numeri”, and read it.']);

  /* ---------- 2. vocabulary ---------- */
  newPage();
  h1('Il vocabolario', 'The words of Aosta');
  L.vocab.forEach(g => { h2(g.t, g.en); table(g.words); });
  const saved = [...(S.zaino?.values?.() || [])];
  h2(saved.length ? `Lo zaino di ${nome}` : 'Le curiosità di Aosta', saved.length ? 'the curiosities you saved' : 'curiosities from the square');
  (saved.length ? saved : L.piazza.spots).forEach(s => {
    need(16);
    font('Garamond', 'bold', 11.5); doc.text(s.it, M, y);
    const w = doc.getTextWidth(s.it); font('Garamond', 'italic', 11, SOFT); doc.text(s.en, M + w + 2.5, y); y += lh(11.5);
    para(s.txt, { size: 10.5, after: 2.4 });
  });

  /* ---------- 3. expressions ---------- */
  newPage();
  h1('Le espressioni', 'What to say, and when');
  L.expressions.forEach(g => { h2(g.t, g.en); table(g.rows); });
  h2('Tu o Lei?', 'informal or formal');
  table(L.panetteria.compare.map(r => [`${r[0]}   /   ${r[1]}`, r[2]]), { col: .62, head: ['tu   /   Lei', 'English'] });
  h2('Salutare durante il giorno', 'greetings through the day');
  table(L.saluti.periods.map(p => [`${p.name}: ${p.arrive}`, `when you leave: ${p.leave}`]), { col: .5 });
  L.saluti.notes.forEach(n => para(`${n.t}. ${n.txt}`, { size: 10.5, after: 1.8 }));

  /* ---------- 4. grammar ---------- */
  newPage();
  h1('La grammatica', 'The building blocks');
  L.grammatica.cards.forEach(c => { h2(c.t, c.en); table(c.table, { col: .4, size: 10.5 }); para(c.note, { size: 10.5, style: 'italic', color: SOFT, after: 5 }); });

  /* ---------- 5. dialogues ---------- */
  if (S.name) {
    newPage();
    h1('I tuoi dialoghi', 'Your conversations in Aosta');
    const fill = (t) => plain(t)
      .replace(/\{NOME\}/g, S.name).replace(/\{CITTA\}/g, S.city || '')
      .replace(/\{BENV\}/g, S.gender === 'f' ? 'Benvenuta' : 'Benvenuto')
      .replace(/\{NAZ_IT\}/g, S.nation ? ` Sono ${S.gender === 'f' ? S.nation[2] : S.nation[1]}.` : '')
      .replace(/\{NAZ_EN\}/g, S.nation ? ` I’m ${S.nation[3]}.` : '');
    L.panetteria.dialogues.forEach(D => {
      h2(D.title, D.register === 'Lei' ? 'formal, with Lei' : 'informal, with tu');
      D.lines.forEach(l => {
        const it = l.who === 'tu' ? l.options.find(o => o.ok).it : l.it;
        const who = l.who === 'tu' ? S.name : l.who;
        need(13);
        font('Fell', 'italic', 10.5, l.who === 'tu' ? WAX : SOFT); doc.text(who, M, y);
        font('Garamond', 'bold', 11.5);
        const lines = doc.splitTextToSize(fill(it), CW - 26); lines.forEach((t, i) => doc.text(t, M + 24, y + i * lh(11.5)));
        y += lines.length * lh(11.5);
        font('Garamond', 'italic', 10.5, SOFT); doc.text(fill(l.en), M + 24, y); y += lh(10.5) + 2;
      });
      y += 4;
    });
  }

  /* ---------- 6. alphabet, sounds, numbers ---------- */
  newPage();
  h1('Alfabeto, pronuncia, numeri', 'Spelling, sounds and counting');
  const A = L.alfabeto;
  h2('L’alfabeto', '21 letters, and five for foreign words');
  const cells = [...A.letters, ...A.foreign];
  const cols = 3, cw = CW / cols, rh = 6.6;
  need(Math.ceil(cells.length / cols) * rh + 4);
  cells.forEach(([l, n, c], i) => {
    const cx = M + (i % cols) * cw, yy = y + Math.floor(i / cols) * rh;
    font('Fell', 'normal', 13, i >= A.letters.length ? SOFT : INK); doc.text(l, cx, yy);
    font('Garamond', 'bold', 10.5); doc.text(n, cx + 7, yy);
    font('Garamond', 'italic', 10, SOFT); doc.text(`come ${c}`, cx + 7 + doc.getTextWidth(n) + 2, yy);
  });
  y += Math.ceil(cells.length / cols) * rh + 4;
  para(A.spellingNote, { size: 10.5, style: 'italic', color: SOFT, after: 5 });
  h2('La pronuncia', 'how Italian sounds');
  table(A.sounds.map(s => [`${s.rule}: ${s.ex.join(', ')}`, s.en]), { col: .52, size: 10.5 });
  h2('I numeri da 0 a 20');
  const ncols = 3, nrh = 6.2;
  need(Math.ceil(A.numbers.length / ncols) * nrh + 4);
  A.numbers.forEach((n, i) => {
    const col = Math.floor(i / 7), row = i % 7;
    const cx = M + col * (CW / ncols), yy = y + row * nrh;
    font('Fell', 'normal', 12, WAX); doc.text(String(i), cx + 6, yy, { align: 'right' });
    font('Garamond', 'normal', 11.5); doc.text(n, cx + 10, yy);
  });
  y += 7 * nrh + 3;
  para(A.numbersNote, { size: 10.5, style: 'italic', color: SOFT });

  /* ---------- closing ---------- */
  need(70);
  y += 6;
  doc.setDrawColor(INK); doc.setLineWidth(.3); doc.line(M, y, M + CW, y); y += 10;
  font('Fell', 'normal', 18); doc.text('Prossima scena', M, y); y += 7;
  para(`Il treno per ${L.next} sta per partire: la prossima scena è il cinema. The train to ${L.next} is about to leave, and the next scene is cinema.`, { size: 11.5, style: 'italic', color: SOFT });
  para('The lessons of Italiano ad arte follow the CEFR levels of the Council of Europe, the reference syllabi of the Italian certification bodies (CILS, CELI, PLIDA, CERT.IT) and the progression of the major coursebooks for Italian as a foreign language. All texts are original.', { size: 9.5, color: SOFT });
  font('Garamond', 'normal', 11); doc.text('Concept and Web Design by Miran Demirovski', M, y + 4);

  /* ---------- footers ---------- */
  const pages = doc.internal.getNumberOfPages();
  for (let p = 2; p <= pages; p++) {
    doc.setPage(p);
    font('Fell', 'italic', 9, SOFT);
    doc.text(`Italiano ad arte · Scena ${L.roman}: ${L.name}`, M, H - 15);
    doc.text(`${p - 1}`, W - M, H - 15, { align: 'right' });
    if (nome) doc.text(`Il quaderno di ${nome}`, W / 2, H - 15, { align: 'center' });
  }

  const safe = (nome || 'quaderno').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '-');
  doc.save(`Italiano-ad-arte-${L.name}-${safe}.pdf`);
  return doc;
}
