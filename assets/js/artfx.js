// Art moments: the city photo turns into a work of art you can play with.
// Each effect is original code "in the manner of" a movement; no artwork is copied.
//   glass   – a glass-plate negative; your light develops it (photography, Vittorio Sella)
//   pop     – four screen-printed panels; tap one to change its inks (pop art)
//   cubist  – the photo breaks into planes that follow your hand (cubism)
//   swirl   – the sky starts to flow and scream (expressionism)
//   gold    – your finger lays gold tesserae over the city (Klimt in Ravenna)
// Usage: const fx = artMoment(canvas, 'pop', 'assets/photos/napoli.jpg'); fx.destroy();

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const loadImg = (src) => new Promise((res, rej) => { const i = new Image(); i.onload = () => res(i); i.onerror = rej; i.src = src; });
const mk = (w, h) => Object.assign(document.createElement('canvas'), { width: w, height: h });
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

function cover(ctx, img, w, h) {
  const s = Math.max(w / img.width, h / img.height);
  ctx.drawImage(img, (w - img.width * s) / 2, (h - img.height * s) / 2, img.width * s, img.height * s);
}

export async function artMoment(canvas, kind, src) {
  const img = await loadImg(src);
  const dpr = Math.min(2, devicePixelRatio || 1);
  const ctx = canvas.getContext('2d');
  let W, H, raf = 0, alive = true;
  const pointer = { x: .5, y: .5, down: false, moved: false, t: 0 };
  const size = () => { const r = canvas.getBoundingClientRect(); W = Math.round(r.width * dpr); H = Math.round(r.width * dpr * 2 / 3); canvas.width = W; canvas.height = H; };
  size();
  const fx = EFFECTS[kind](ctx, img, () => ({ W, H, dpr }), pointer);
  const loop = (t) => { if (!alive) return; fx.frame(t / 1000); raf = requestAnimationFrame(loop); };
  const pos = (e) => { const r = canvas.getBoundingClientRect(); pointer.x = clamp((e.clientX - r.left) / r.width, 0, 1); pointer.y = clamp((e.clientY - r.top) / r.height, 0, 1); pointer.moved = true; pointer.t = performance.now(); };
  const onMove = (e) => { pos(e); fx.move?.(); };
  const onDown = (e) => { pos(e); pointer.down = true; fx.down?.(); };
  const onUp = () => { pointer.down = false; };
  const onKey = (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); fx.key?.(); } };
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerdown', onDown);
  addEventListener('pointerup', onUp);
  canvas.addEventListener('keydown', onKey);
  const ro = new ResizeObserver(() => { size(); fx.resize?.(); });
  ro.observe(canvas);
  if (reduced()) { fx.still?.(); fx.frame(0); } else raf = requestAnimationFrame(loop);
  return { destroy() { alive = false; cancelAnimationFrame(raf); ro.disconnect(); canvas.removeEventListener('pointermove', onMove); canvas.removeEventListener('pointerdown', onDown); removeEventListener('pointerup', onUp); canvas.removeEventListener('keydown', onKey); }, kind };
}

/* small helpers that work on a low-resolution copy, for per-pixel effects */
function sample(img, w, h) {
  const c = mk(w, h), x = c.getContext('2d', { willReadFrequently: true }); cover(x, img, w, h);
  return x.getImageData(0, 0, w, h);
}
const luma = (d, i) => (d[i] * .299 + d[i + 1] * .587 + d[i + 2] * .114) / 255;

const EFFECTS = {
  /* ---------- photography: the glass plate ---------- */
  glass(ctx, img, dims, p) {
    let neg, pos, lw = 0, auto = 0, fixed = 0;
    const build = () => {
      const { W, H } = dims();
      pos = mk(W, H); neg = mk(W, H);
      const a = pos.getContext('2d'); a.filter = 'grayscale(1) sepia(.35) contrast(1.1) brightness(1.02)'; cover(a, img, W, H); a.filter = 'none';
      const b = neg.getContext('2d'); b.filter = 'grayscale(1) invert(1) contrast(1.15)'; cover(b, img, W, H); b.filter = 'none';
      b.globalCompositeOperation = 'multiply'; b.fillStyle = '#9FC4C2'; b.fillRect(0, 0, W, H); b.globalCompositeOperation = 'source-over';
      // chipped edges and emulsion marks
      b.fillStyle = 'rgba(20,24,26,.9)';
      for (let i = 0; i < 60; i++) { const e = Math.random() * 4 | 0, t = Math.random(); const x = e === 0 ? t * W : e === 1 ? W : e === 2 ? t * W : 0, y = e === 0 ? 0 : e === 1 ? t * H : e === 2 ? H : t * H; b.beginPath(); b.arc(x, y, 2 + Math.random() * W * .012, 0, 7); b.fill(); }
      b.strokeStyle = 'rgba(255,255,255,.12)'; b.lineWidth = 1;
      for (let i = 0; i < 26; i++) { b.beginPath(); const x = Math.random() * W, y = Math.random() * H; b.moveTo(x, y); b.lineTo(x + (Math.random() - .5) * W * .3, y + (Math.random() - .5) * H * .1); b.stroke(); }
    };
    build();
    return {
      resize: build,
      down() { fixed = Math.min(1, fixed + .34); },
      key() { fixed = Math.min(1, fixed + .34); },
      still() { fixed = 1; },
      frame(t) {
        const { W, H } = dims();
        const idle = performance.now() - p.t > 2500;
        auto = idle ? (Math.sin(t * .6) * .5 + .5) : p.x;
        lw += ((fixed >= 1 ? 2 : .2 + fixed * .5) - lw) * .06;
        ctx.drawImage(neg, 0, 0);
        // the light: a soft vertical beam develops the positive
        const cx = auto * W, bw = W * lw;
        const m = mk(W, H), mx = m.getContext('2d');
        const g = mx.createLinearGradient(cx - bw, 0, cx + bw, 0);
        g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(.5, 'rgba(0,0,0,1)'); g.addColorStop(1, 'rgba(0,0,0,0)');
        mx.fillStyle = g; mx.fillRect(0, 0, W, H);
        mx.globalCompositeOperation = 'source-in'; mx.drawImage(pos, 0, 0);
        ctx.drawImage(m, 0, 0);
        // reflection on the glass
        const r = ctx.createLinearGradient(0, 0, W, H);
        r.addColorStop(clamp(auto - .25, 0, 1), 'rgba(255,255,255,0)'); r.addColorStop(clamp(auto - .05, 0, 1), 'rgba(255,255,255,.18)'); r.addColorStop(clamp(auto + .1, 0, 1), 'rgba(255,255,255,0)');
        ctx.fillStyle = r; ctx.fillRect(0, 0, W, H);
      },
    };
  },

  /* ---------- pop art: four screen-printed panels ---------- */
  pop(ctx, img, dims, p) {
    const INKS = [
      ['#FF5DA2', '#FFD23F', '#3BCEAC', '#141414'], ['#2EC4F1', '#FF8C42', '#F7F7F2', '#141414'], ['#FFE74C', '#FF3C38', '#6A4C93', '#141414'],
      ['#8AC926', '#FF70A6', '#FFFFFF', '#1D1D3A'], ['#FF9F1C', '#2EC4B6', '#E71D36', '#011627'], ['#C77DFF', '#7BF1A8', '#FFEE93', '#22223B'],
    ];
    let lv, sw, sh, pal = [0, 1, 2, 3], born = performance.now(), flash = [0, 0, 0, 0];
    const build = () => {
      const { W, H } = dims(); sw = Math.round(W / 2 / 1.4); sh = Math.round(H / 2 / 1.4);
      const zc = mk(sw, sh), zx = zc.getContext('2d', { willReadFrequently: true }); const z = 1.35, s0 = Math.max(sw / img.width, sh / img.height) * z;
      zx.drawImage(img, (sw - img.width * s0) / 2, (sh - img.height * s0) * .62, img.width * s0, img.height * s0);
      const d = zx.getImageData(0, 0, sw, sh).data, L = new Float32Array(sw * sh), sorted = [];
      for (let i = 0; i < sw * sh; i++) { L[i] = luma(d, i * 4); sorted.push(L[i]); }
      sorted.sort((a, b) => a - b); const q = (f) => sorted[Math.floor(f * (sorted.length - 1))];
      const t1 = q(.25), t2 = q(.55), t3 = q(.8);
      lv = new Uint8Array(sw * sh); for (let i = 0; i < L.length; i++) lv[i] = L[i] > t3 ? 0 : L[i] > t2 ? 1 : L[i] > t1 ? 2 : 3;
    };
    build();
    const hex = (h) => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
    const panel = (k, off) => {
      const ink = INKS[pal[k] % INKS.length].map(hex), c = mk(sw, sh), x = c.getContext('2d'), id = x.createImageData(sw, sh), o = id.data;
      for (let i = 0; i < lv.length; i++) { const v = lv[i]; let col = ink[v === 3 ? 0 : v === 0 ? 2 : v === 1 ? 1 : 0]; if (v === 2) { const x0 = i % sw, y0 = (i / sw) | 0; if (((x0 >> 1) + (y0 >> 1)) % 3 === 0) col = ink[1]; } o[i * 4] = col[0]; o[i * 4 + 1] = col[1]; o[i * 4 + 2] = col[2]; o[i * 4 + 3] = 255; }
      x.putImageData(id, 0, 0);
      // the black screen, printed a little off register
      const k2 = mk(sw, sh), y = k2.getContext('2d'), id2 = y.createImageData(sw, sh), o2 = id2.data, dk = ink[3];
      for (let i = 0; i < lv.length; i++) if (lv[i] === 3) { o2[i * 4] = dk[0]; o2[i * 4 + 1] = dk[1]; o2[i * 4 + 2] = dk[2]; o2[i * 4 + 3] = 255; }
      y.putImageData(id2, 0, 0); x.drawImage(k2, off, off * .6);
      return c;
    };
    const cache = new Map();
    const hit = () => (p.x < .5 ? 0 : 1) + (p.y < .5 ? 0 : 2);
    const next = (k) => { pal[k] += 4 + (Math.random() * 2 | 0); flash[k] = 1; cache.clear(); };
    return {
      resize() { build(); cache.clear(); },
      down() { next(hit()); },
      key() { next(Math.random() * 4 | 0); },
      still() { born = -1e9; },
      frame(t) {
        const { W, H } = dims(), age = (performance.now() - born) / 1000;
        ctx.fillStyle = '#F4F2ED'; ctx.fillRect(0, 0, W, H);
        ctx.imageSmoothingEnabled = true;
        const gap = Math.max(4, W * .008), pw = (W - gap * 3) / 2, ph = (H - gap * 3) / 2;
        for (let k = 0; k < 4; k++) {
          const show = clamp((age - k * .35) / .5, 0, 1); if (show <= 0) continue;
          const off = Math.round(clamp(6 - age * 2, 1, 6) + (k === hit() && p.moved ? 2 : 0));
          const key = k + ':' + pal[k] + ':' + off; if (!cache.has(key)) cache.set(key, panel(k, off));
          const x = gap + (k % 2) * (pw + gap), y = gap + (k >> 1) * (ph + gap);
          ctx.globalAlpha = show; ctx.drawImage(cache.get(key), x, y + (1 - show) * 20, pw, ph); ctx.globalAlpha = 1;
          if (flash[k] > 0) { ctx.fillStyle = `rgba(255,255,255,${flash[k] * .6})`; ctx.fillRect(x, y, pw, ph); flash[k] *= .85; if (flash[k] < .02) flash[k] = 0; }
        }
        ctx.imageSmoothingEnabled = true;
      },
    };
  },

  /* ---------- cubism: the city in planes ---------- */
  cubist(ctx, img, dims, p) {
    let sw, sh, src, idx, planes, oc, out, shade;
    const PAL = [[.98, .86, .62], [.62, .68, .70], [.86, .70, .52], [.74, .80, .76], [.92, .80, .70], [.55, .52, .50]];
    const build = () => {
      const { W } = dims(); sw = Math.min(520, Math.round(W / 2)); sh = Math.round(sw * 2 / 3);
      src = sample(img, sw, sh).data;
      // 7 straight cuts across the picture: every side of every cut is a plane
      const cuts = []; for (let i = 0; i < 7; i++) { const a = Math.random() * Math.PI, x = sw * (.15 + Math.random() * .7), y = sh * (.15 + Math.random() * .7); cuts.push([Math.cos(a), Math.sin(a), -(Math.cos(a) * x + Math.sin(a) * y)]); }
      const ids = new Map(); idx = new Uint8Array(sw * sh); shade = new Float32Array(sw * sh); planes = [];
      for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
        let key = 0, near = 1e9; for (let i = 0; i < cuts.length; i++) { const d = cuts[i][0] * x + cuts[i][1] * y + cuts[i][2]; if (d > 0) key |= 1 << i; near = Math.min(near, Math.abs(d)); }
        if (!ids.has(key)) { ids.set(key, planes.length); planes.push({ cx: x, cy: y, n: 0, ox: 0, oy: 0, tx: (Math.random() - .5) * sw * .09, ty: (Math.random() - .5) * sh * .09, s: 1, ts: .88 + Math.random() * .3, col: PAL[planes.length % PAL.length], depth: .3 + Math.random(), lx: Math.random() - .5, ly: Math.random() - .5 }); }
        const k = ids.get(key), pl = planes[k]; pl.cx += x; pl.cy += y; pl.n++;
        idx[y * sw + x] = k; shade[y * sw + x] = near < .8 ? -1 : 0;
      }
      for (const pl of planes) { pl.cx /= pl.n + 1; pl.cy /= pl.n + 1; }
      oc = mk(sw, sh); out = oc.getContext('2d').createImageData(sw, sh);
    };
    build();
    return {
      resize: build,
      down() { for (const s of planes) { s.ts = .92 + Math.random() * .28; s.tx = (Math.random() - .5) * sw * .1; s.ty = (Math.random() - .5) * sh * .1; } },
      key() { this.down(); },
      frame(t) {
        const { W, H } = dims();
        const idle = performance.now() - p.t > 2500;
        const px = idle ? Math.sin(t * .5) * .5 : p.x - .5, py = idle ? Math.cos(t * .4) * .35 : p.y - .5;
        for (const s of planes) {
          s.ox += (s.tx + px * sw * .07 * s.depth - s.ox) * .08; s.oy += (s.ty + py * sh * .07 * s.depth - s.oy) * .08; s.s += (s.ts - s.s) * .06;
          }
        const o = out.data;
        for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
          const i = y * sw + x, s = planes[idx[i]], q = i * 4;
          if (shade[i] < 0) { o[q] = 46; o[q + 1] = 40; o[q + 2] = 36; o[q + 3] = 255; continue; }
          let sx = Math.round((x - s.cx) / s.s + s.cx - s.ox), sy = Math.round((y - s.cy) / s.s + s.cy - s.oy);
          sx = sx < 0 ? 0 : sx >= sw ? sw - 1 : sx; sy = sy < 0 ? 0 : sy >= sh ? sh - 1 : sy;
          const j = (sy * sw + sx) * 4, l = luma(src, j);
          // each plane is lit from its own side, and its colours fold into a cubist palette
          const lit = .74 + .9 * (((x - s.cx) * s.lx + (y - s.cy) * s.ly) / (sw * .5));
          const c = s.col, m = .72;
          o[q] = clamp((src[j] * (1 - m) + l * 255 * c[0] * m) * lit, 0, 255);
          o[q + 1] = clamp((src[j + 1] * (1 - m) + l * 255 * c[1] * m) * lit, 0, 255);
          o[q + 2] = clamp((src[j + 2] * (1 - m) + l * 255 * c[2] * m) * lit, 0, 255);
          o[q + 3] = 255;
        }
        oc.getContext('2d').putImageData(out, 0, 0);
        ctx.drawImage(oc, 0, 0, W, H);
      },
    };
  },

  /* ---------- expressionism: the sky flows ---------- */
  swirl(ctx, img, dims, p) {
    let sw, sh, src, oc, out, sky;
    const SKY = [[232, 98, 42], [242, 179, 61], [214, 70, 36], [70, 98, 160], [238, 140, 60]];
    const build = () => {
      const { W } = dims(); sw = Math.min(480, Math.round(W / 2)); sh = Math.round(sw * 2 / 3); src = sample(img, sw, sh).data; oc = mk(sw, sh); out = oc.getContext('2d').createImageData(sw, sh);
      // find the sky: bluish or pale pixels connected to the top edge
      const isSky = (i) => { const R = src[i * 4], G = src[i * 4 + 1], B = src[i * 4 + 2], mx = Math.max(R, G, B), mn = Math.min(R, G, B); return (B > R + 8 && B > 110) || (mx > 175 && mx - mn < 45); };
      const m = new Uint8Array(sw * sh), q = []; for (let x = 0; x < sw; x++) if (isSky(x)) { m[x] = 1; q.push(x); }
      while (q.length) { const i = q.pop(), x = i % sw, y = (i / sw) | 0; for (const j of [x > 0 ? i - 1 : -1, x < sw - 1 ? i + 1 : -1, y > 0 ? i - sw : -1, y < sh - 1 ? i + sw : -1]) if (j >= 0 && !m[j] && isSky(j)) { m[j] = 1; q.push(j); } }
      // soften the edge
      sky = new Float32Array(sw * sh); for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) { let n = 0, c = 0; for (let v = -2; v <= 2; v++) for (let u = -2; u <= 2; u++) { const X = x + u, Y = y + v; if (X >= 0 && X < sw && Y >= 0 && Y < sh) { n++; c += m[Y * sw + X]; } } sky[y * sw + x] = c / n; }
    };
    build();
    let amp = 0;
    const mix = (a, b, k) => a + (b - a) * k;
    return {
      resize: build,
      still() { amp = 1; },
      frame(t) {
        const { W, H } = dims();
        amp += ((p.down ? 1.6 : 1) - amp) * .04;
        const idle = performance.now() - p.t > 2500;
        const cx = (idle ? .5 + Math.sin(t * .3) * .25 : p.x) * sw, cy = (idle ? .2 : p.y) * sh;
        const o = out.data;
        for (let y = 0; y < sh; y++) for (let x = 0; x < sw; x++) {
          const k = y * sw + x, i = k * 4, dx = x - cx, dy = y - cy, r = Math.sqrt(dx * dx + dy * dy) + 1;
          const whirl = amp * 2.2 * Math.sin(r * .05 - t * 1.2) * Math.exp(-r / (sw * .4));
          const f = y * .055 + 1.3 * Math.sin(x * .013 + t * .6) + .7 * Math.sin(x * .031 - y * .02 + t * .9) + whirl;
          const fl = Math.floor(f), fr = f - fl, c0 = SKY[((fl % 5) + 5) % 5], c1 = SKY[(((fl + 1) % 5) + 5) % 5];
          const e = fr * fr * (3 - 2 * fr), tex = .92 + .08 * Math.sin(x * .9 + y * .3 + fl * 2);
          const w = sky[k];
          // the land moves a little with the sky, warm and dark like oil paint
          let sx = Math.round(x + whirl * 2 * (1 - w)), sy = y; sx = sx < 0 ? 0 : sx >= sw ? sw - 1 : sx;
          const j = (sy * sw + sx) * 4;
          const R = src[j] * 1.04, G = src[j + 1] * .9, B = src[j + 2] * .82;
          o[i] = clamp(mix(R, mix(c0[0], c1[0], e) * tex, w), 0, 255);
          o[i + 1] = clamp(mix(G, mix(c0[1], c1[1], e) * tex, w), 0, 255);
          o[i + 2] = clamp(mix(B, mix(c0[2], c1[2], e) * tex, w), 0, 255);
          o[i + 3] = 255;
        }
        oc.getContext('2d').putImageData(out, 0, 0);
        ctx.filter = 'contrast(1.08)'; ctx.drawImage(oc, 0, 0, W, H); ctx.filter = 'none';
      },
    };
  },

  /* ---------- gold: tesserae under your finger ---------- */
  gold(ctx, img, dims, p) {
    let base, goldL, mask, mx, L, lw, lh, autoA = 0;
    const build = () => {
      const { W, H } = dims();
      base = mk(W, H); const b = base.getContext('2d'); b.filter = 'saturate(.75) sepia(.2) contrast(1.05)'; cover(b, img, W, H); b.filter = 'none';
      lw = 160; lh = Math.round(lw * H / W); const d = sample(img, lw, lh).data; L = new Float32Array(lw * lh); for (let i = 0; i < L.length; i++) L[i] = luma(d, i * 4);
      goldL = mk(W, H); const g = goldL.getContext('2d');
      const u = Math.max(5, W / 150);
      for (let y = 0; y < H; y += u) for (let x = 0; x < W; x += u) {
        const l = L[Math.min(lh - 1, (y / H * lh) | 0) * lw + Math.min(lw - 1, (x / W * lw) | 0)];
        if (l < .38 && Math.random() > .25) continue;               // gold where the picture is light; the city stays
        const t = .75 + Math.random() * .4;
        g.fillStyle = `rgb(${226 * t | 0},${178 * t | 0},${72 * t | 0})`;
        g.fillRect(x + .6, y + .6, u - 1.2, u - 1.2);
      }
      g.lineWidth = Math.max(1.2, u * .22);
      for (let i = 0; i < W * H / (u * u * 26); i++) {                // spirals, eyes and squares
        const x = Math.random() * W, y = Math.random() * H, l = L[Math.min(lh - 1, (y / H * lh) | 0) * lw + Math.min(lw - 1, (x / W * lw) | 0)];
        if (l < .45) continue;
        const r = u * (1.2 + Math.random() * 2.2), kind = Math.random();
        g.strokeStyle = kind < .5 ? 'rgba(90,58,20,.85)' : 'rgba(30,30,30,.7)';
        g.beginPath();
        if (kind < .45) { for (let a = 0; a < 12; a += .3) { const rr = r * a / 12; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } }
        else if (kind < .7) { g.ellipse(x, y, r, r * .55, 0, 0, 7); g.moveTo(x + r * .3, y); g.arc(x, y, r * .3, 0, 7); }
        else { g.rect(x - r * .6, y - r * .6, r * 1.2, r * 1.2); }
        g.stroke();
      }
      mask = mk(W, H); mx = mask.getContext('2d');
    };
    build();
    const brush = (x, y, r) => { const g = mx.createRadialGradient(x, y, 0, x, y, r); g.addColorStop(0, 'rgba(0,0,0,.55)'); g.addColorStop(1, 'rgba(0,0,0,0)'); mx.fillStyle = g; mx.fillRect(x - r, y - r, r * 2, r * 2); };
    return {
      resize: build,
      move() { const { W, H } = dims(); brush(p.x * W, p.y * H, W * (p.down ? .12 : .08)); },
      down() { const { W, H } = dims(); brush(p.x * W, p.y * H, W * .2); },
      key() { const { W, H } = dims(); for (let i = 0; i < 12; i++) brush(Math.random() * W, Math.random() * H, W * .15); },
      still() { const { W, H } = dims(); mx.fillStyle = 'rgba(0,0,0,.85)'; mx.fillRect(0, 0, W, H); },
      frame(t) {
        const { W, H } = dims();
        if (performance.now() - p.t > 2500 && autoA < 1) {          // when nobody plays, the gold arrives by itself
          autoA += .004; const a = t * .9; brush(W * (.5 + Math.cos(a) * .38), H * (.45 + Math.sin(a * 1.3) * .32), W * .09);
        }
        ctx.drawImage(base, 0, 0);
        const c = mk(W, H), x = c.getContext('2d'); x.drawImage(mask, 0, 0); x.globalCompositeOperation = 'source-in'; x.drawImage(goldL, 0, 0);
        ctx.drawImage(c, 0, 0);
        // a slow shimmer across the gold
        const s = ctx.createLinearGradient(0, 0, W, H), m = (t * .12) % 1.4 - .2;
        s.addColorStop(clamp(m - .1, 0, 1), 'rgba(255,240,200,0)'); s.addColorStop(clamp(m, 0, 1), 'rgba(255,240,200,.16)'); s.addColorStop(clamp(m + .1, 0, 1), 'rgba(255,240,200,0)');
        ctx.globalCompositeOperation = 'overlay'; ctx.fillStyle = s; ctx.fillRect(0, 0, W, H); ctx.globalCompositeOperation = 'source-over';
      },
    };
  },
};

export const ART_KINDS = Object.keys(EFFECTS);
// which moment each city's artist gets (the rest arrive with their lessons)
const BY_TOUCH = { sella: 'glass', ghirri: 'glass', warhol: 'pop', klimt: 'gold', cimabue: 'gold', lorenzetti: 'gold', zimbalo: 'gold', stradivari: 'gold',
  futurismo: 'cubist', santelia: 'cubist', dechirico: 'cubist', piero: 'cubist', penone: 'cubist', nivola: 'cubist', escher: 'cubist', haring: 'pop', dali: 'swirl',
  lear: 'swirl', turner: 'swirl', monet: 'swirl', fini: 'swirl', caravaggio: 'glass', fellini: 'glass', pasolini: 'glass', cabiria: 'glass' };
export const FX_OF = (touch) => BY_TOUCH[touch] || 'gold';
