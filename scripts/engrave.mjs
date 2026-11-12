#!/usr/bin/env node
// Algorithmic line engraving of a portrait (banknote / newspaper hedcut manner).
//
//   node engrave.mjs <input image> <output.png> [key=value ...]
//
// Output: a PNG where ink is opaque black and paper is transparent, so CSS can tint it
// (mask-image) for light and dark themes.
//
// Parameters (all optional):
//   size=1600      output width and height in px
//   pitch=7        distance between engraved lines in px
//   angle=-28      direction of the main line set, degrees
//   relief=10      how far lines bend with the tonal relief, px
//   wave=0         amplitude of a sinusoidal wobble along the line, px
//   cross=0.52     darkness above which a second, crossing line set appears (1 = never)
//   cross2=0.78    darkness above which a third set appears
//   gamma=1.0      tone curve (>1 lightens midtones)
//   contrast=1.25  contrast around mid grey
//   min=0.06       thinnest line as a share of the pitch (keeps highlights alive)
//   max=0.92       thickest line as a share of the pitch
//   vignette=0.78  radius (share of half-size) where the oval fade starts; 0 disables
//   bg=auto        remove flat backdrop: auto | none
//   color=#000000  ink color baked into the PNG
//   zoom=1.0       crop factor around cx, cy
//   cx=0.5 cy=0.46

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) { console.error('usage: node engrave.mjs <input> <output.png> [key=value ...]'); process.exit(2); }
const P = { size: 1600, pitch: 7, angle: -28, relief: 10, wave: 0, cross: 0.52, cross2: 0.78, gamma: 1.0, contrast: 1.25, min: 0.06, max: 0.92, vignette: 0.78, bg: 'auto', zoom: 1.0, cx: 0.5, cy: 0.46 };
for (const kv of rest) { const [k, v] = kv.split('='); P[k] = isNaN(+v) ? v : +v; }
if (/\.webp$/i.test(output)) P.webp = 1;

const CACHE = path.join(os.homedir(), 'Library/Caches/ms-playwright');
const exe = [...(fs.existsSync(CACHE) ? fs.readdirSync(CACHE).sort().reverse().filter((d) => d.startsWith('chromium-')).map((d) => path.join(CACHE, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')) : []), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const mime = /\.png$/i.test(input) ? 'image/png' : 'image/jpeg';
const dataUrl = `data:${mime};base64,` + fs.readFileSync(input).toString('base64');

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage();
await page.setContent('<canvas id="c"></canvas>');
const png = await page.evaluate(async ({ dataUrl, P }) => {
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = dataUrl; });
  const N = P.size;
  // 1. Source luminance at output resolution (with crop/zoom).
  const src = document.createElement('canvas'); src.width = N; src.height = N;
  const sg = src.getContext('2d', { willReadFrequently: true });
  const sw = img.width / P.zoom, sh = img.height / P.zoom;
  const sx = Math.max(0, Math.min(img.width - sw, img.width * P.cx - sw / 2));
  const sy = Math.max(0, Math.min(img.height - sh, img.height * P.cy - sh / 2));
  sg.imageSmoothingQuality = 'high';
  sg.drawImage(img, sx, sy, sw, sh, 0, 0, N, N);
  const px = sg.getImageData(0, 0, N, N).data;
  const L = new Float32Array(N * N);
  const R = new Float32Array(N * N), G = new Float32Array(N * N), B = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { R[i] = px[i * 4] / 255; G[i] = px[i * 4 + 1] / 255; B[i] = px[i * 4 + 2] / 255; L[i] = 0.2126 * R[i] + 0.7152 * G[i] + 0.0722 * B[i]; }

  // Separable box blur helper (3 passes approximate a gaussian).
  const blur = (a, r) => {
    const out = new Float32Array(a.length), tmp = new Float32Array(a.length);
    let cur = a;
    for (let pass = 0; pass < 3; pass++) {
      for (let y = 0; y < N; y++) { let s = 0; const row = y * N; for (let x = -r; x <= r; x++) s += cur[row + Math.min(N - 1, Math.max(0, x))]; for (let x = 0; x < N; x++) { tmp[row + x] = s / (2 * r + 1); s += cur[row + Math.min(N - 1, x + r + 1)] - cur[row + Math.max(0, x - r)]; } }
      for (let x = 0; x < N; x++) { let s = 0; for (let y = -r; y <= r; y++) s += tmp[Math.min(N - 1, Math.max(0, y)) * N + x]; for (let y = 0; y < N; y++) { out[y * N + x] = s / (2 * r + 1); s += tmp[Math.min(N - 1, y + r + 1) * N + x] - tmp[Math.max(0, y - r) * N + x]; } }
      cur = Float32Array.from(out);
    }
    return cur;
  };

  // 2. Backdrop mask: the studio backdrop is a flat grey seen at the top corners.
  let mask = new Float32Array(N * N).fill(1);
  if (P.bg === 'auto') {
    let r = 0, g = 0, b = 0, n = 0;
    const take = (x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const i = y * N + x; r += R[i]; g += G[i]; b += B[i]; n++; } };
    const k = Math.round(N * 0.07);
    take(4, 4, k, k); take(N - k - 4, 4, k, k); take(4, Math.round(N * 0.3), Math.round(k / 2), k); take(N - Math.round(k / 2) - 4, Math.round(N * 0.3), Math.round(k / 2), k);
    r /= n; g /= n; b /= n;
    const d = new Float32Array(N * N);
    for (let i = 0; i < N * N; i++) { const dr = R[i] - r, dg = G[i] - g, db = B[i] - b; d[i] = Math.sqrt(dr * dr + dg * dg + db * db); }
    const ds = blur(d, Math.round(N / 260));
    for (let i = 0; i < N * N; i++) { const t = (ds[i] - 0.085) / 0.07; mask[i] = Math.max(0, Math.min(1, t)); }
    mask = blur(mask, Math.round(N / 320));
  }

  // 3. Tone: local contrast boost so the face keeps modelling, then curve.
  const Lb = blur(L, Math.round(N / 28));
  const Ls = blur(L, Math.max(1, Math.round(N / 500)));
  const tone = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) {
    let v = Ls[i] + 0.55 * (Ls[i] - Lb[i]);            // unsharp at large radius = modelling
    v = (v - 0.5) * P.contrast + 0.5;
    v = Math.max(0, Math.min(1, v));
    v = Math.pow(v, 1 / P.gamma);
    tone[i] = 1 - v;                                   // darkness 0..1
  }
  const relief = blur(L, Math.round(N / 90));          // smooth field that bends the lines

  // 4. Procedural line sets.
  const out = document.getElementById('c'); out.width = N; out.height = N;
  const og = out.getContext('2d');
  const im = og.createImageData(N, N);
  const sets = [
    { ang: P.angle * Math.PI / 180, from: 0, pitch: P.pitch, bend: P.relief },
    { ang: (P.angle + 58) * Math.PI / 180, from: P.cross, pitch: P.pitch * 1.06, bend: P.relief * 0.6 },
    { ang: (P.angle - 47) * Math.PI / 180, from: P.cross2, pitch: P.pitch * 1.12, bend: P.relief * 0.4 },
  ];
  const half = N / 2;
  const hex = String(P.color || '#000000').replace('#', '');
  const INK = [parseInt(hex.slice(0, 2), 16), parseInt(hex.slice(2, 4), 16), parseInt(hex.slice(4, 6), 16)];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      const i = y * N + x;
      let dk = tone[i];
      // Oval vignette: fade the engraving out toward the edge, as on banknote portraits.
      let fade = 1;
      if (P.vignette > 0) {
        const nx = (x - half) / half, ny = (y - half * 0.98) / (half * 1.06);
        const rr = Math.sqrt(nx * nx + ny * ny);
        fade = 1 - Math.max(0, Math.min(1, (rr - P.vignette) / (1.0 - P.vignette)));
        fade = fade * fade * (3 - 2 * fade);
      }
      const m = mask[i];
      // Backdrop becomes a very light, even tone that dissolves with the vignette.
      dk = dk * m + 0.05 * (1 - m);
      let ink = 0;
      for (let s = 0; s < sets.length; s++) {
        const S = sets[s];
        if (S.from >= 1) continue;
        let a = s === 0 ? dk : (dk - S.from) / (1 - S.from);
        if (a <= 0) continue;
        const ca = Math.cos(S.ang), sa = Math.sin(S.ang);
        const u = x * ca + y * sa;
        let v = -x * sa + y * ca;
        v += S.bend * (relief[i] - 0.5) * 2;
        if (P.wave) v += P.wave * Math.sin(u / (S.pitch * 3.1));
        const ph = ((v % S.pitch) + S.pitch) % S.pitch;
        const dist = Math.abs(ph - S.pitch / 2);
        const share = s === 0 ? P.min + (P.max - P.min) * Math.pow(a, 0.9) : (P.max * 0.7) * Math.pow(a, 1.1);
        const w = 0.5 * S.pitch * share * (0.35 + 0.65 * fade);
        const aa = 0.75;
        const cov = Math.max(0, Math.min(1, (w - dist) / aa + 0.5));
        ink = ink + cov - ink * cov;
      }
      ink *= fade;
      im.data[i * 4] = INK[0]; im.data[i * 4 + 1] = INK[1]; im.data[i * 4 + 2] = INK[2]; im.data[i * 4 + 3] = Math.round(ink * 255);
    }
  }
  og.putImageData(im, 0, 0);
  const png = out.toDataURL(P.webp ? 'image/webp' : 'image/png', P.webp ? (P.quality || 0.86) : undefined).split(',')[1];
  // Preview: the mask tinted with ink on paper, so it can be judged by eye.
  const pv = document.createElement('canvas'); pv.width = N; pv.height = N;
  const pg = pv.getContext('2d');
  pg.fillStyle = P.paper || '#f4f1ea'; pg.fillRect(0, 0, N, N);
  const tint = document.createElement('canvas'); tint.width = N; tint.height = N;
  const tg = tint.getContext('2d');
  tg.drawImage(out, 0, 0); tg.globalCompositeOperation = 'source-in'; tg.fillStyle = P.ink || '#14171a'; tg.fillRect(0, 0, N, N);
  pg.drawImage(tint, 0, 0);
  return { png, preview: pv.toDataURL('image/jpeg', 0.9).split(',')[1] };
}, { dataUrl, P });
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
fs.writeFileSync(output, Buffer.from(png.png, 'base64'));
if (!P.nopreview) fs.writeFileSync(output.replace(/\.(png|webp)$/i, '') + '.preview.jpg', Buffer.from(png.preview, 'base64'));
await browser.close();
console.log(JSON.stringify({ output, bytes: fs.statSync(output).size, params: P }));
