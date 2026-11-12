#!/usr/bin/env node
// Prepares a portrait for the live engraving shader.
//
//   node tonemap.mjs <input image> <output.webp|.png> [size=768] [contrast=1.2] [gamma=1.3] [zoom=1] [cx=0.5] [cy=0.5] [quality=0.9]
//
// Output texture channels:
//   R = darkness (0 paper .. 1 solid ink) after local-contrast modelling
//   G = relief field (blurred luminance) that bends the engraved lines around the form
//   B = subject mask (1 subject, 0 flat studio backdrop)

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const [input, output, ...rest] = process.argv.slice(2);
if (!input || !output) { console.error('usage: node tonemap.mjs <input> <output.webp> [key=value ...]'); process.exit(2); }
const P = { size: 768, contrast: 1.2, gamma: 1.3, zoom: 1, cx: 0.5, cy: 0.5, quality: 0.9, model: 0.55 };
for (const kv of rest) { const [k, v] = kv.split('='); P[k] = isNaN(+v) ? v : +v; }

const CACHE = path.join(os.homedir(), 'Library/Caches/ms-playwright');
const exe = [...(fs.existsSync(CACHE) ? fs.readdirSync(CACHE).sort().reverse().filter((d) => d.startsWith('chromium-')).map((d) => path.join(CACHE, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing')) : []), '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find((p) => fs.existsSync(p));
const mime = /\.png$/i.test(input) ? 'image/png' : 'image/jpeg';
const dataUrl = `data:${mime};base64,` + fs.readFileSync(input).toString('base64');
const outMime = /\.webp$/i.test(output) ? 'image/webp' : 'image/png';

const browser = await chromium.launch({ executablePath: exe, headless: true });
const page = await browser.newPage();
await page.setContent('<canvas id="c"></canvas>');
const b64 = await page.evaluate(async ({ dataUrl, P, outMime }) => {
  const img = new Image();
  await new Promise((res, rej) => { img.onload = res; img.onerror = rej; img.src = dataUrl; });
  // Work at 2x the output size for cleaner blurs, then downsample.
  const N = P.size * 2;
  const src = document.createElement('canvas'); src.width = N; src.height = N;
  const sg = src.getContext('2d', { willReadFrequently: true });
  const sw = img.width / P.zoom, sh = img.height / P.zoom;
  const sx = Math.max(0, Math.min(img.width - sw, img.width * P.cx - sw / 2));
  const sy = Math.max(0, Math.min(img.height - sh, img.height * P.cy - sh / 2));
  sg.imageSmoothingQuality = 'high';
  sg.drawImage(img, sx, sy, sw, sh, 0, 0, N, N);
  const px = sg.getImageData(0, 0, N, N).data;
  const L = new Float32Array(N * N), R = new Float32Array(N * N), G = new Float32Array(N * N), B = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { R[i] = px[i * 4] / 255; G[i] = px[i * 4 + 1] / 255; B[i] = px[i * 4 + 2] / 255; L[i] = 0.2126 * R[i] + 0.7152 * G[i] + 0.0722 * B[i]; }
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
  // Backdrop colour from the top corners and upper side edges.
  let r = 0, g = 0, b = 0, n = 0;
  const take = (x0, y0, w, h) => { for (let y = y0; y < y0 + h; y++) for (let x = x0; x < x0 + w; x++) { const i = y * N + x; r += R[i]; g += G[i]; b += B[i]; n++; } };
  const k = Math.round(N * 0.07);
  take(4, 4, k, k); take(N - k - 4, 4, k, k); take(4, Math.round(N * 0.3), Math.round(k / 2), k); take(N - Math.round(k / 2) - 4, Math.round(N * 0.3), Math.round(k / 2), k);
  r /= n; g /= n; b /= n;
  const d = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) { const dr = R[i] - r, dg = G[i] - g, db = B[i] - b; d[i] = Math.sqrt(dr * dr + dg * dg + db * db); }
  const ds = blur(d, Math.round(N / 260));
  let mask = new Float32Array(N * N);
  for (let i = 0; i < N * N; i++) mask[i] = Math.max(0, Math.min(1, (ds[i] - 0.085) / 0.07));
  mask = blur(mask, Math.round(N / 320));

  const Lb = blur(L, Math.round(N / 28));
  const Ls = blur(L, Math.max(1, Math.round(N / 520)));
  const relief = blur(L, Math.round(N / 90));
  const im = sg.createImageData(N, N);
  for (let i = 0; i < N * N; i++) {
    let v = Ls[i] + P.model * (Ls[i] - Lb[i]);
    v = (v - 0.5) * P.contrast + 0.5;
    v = Math.max(0, Math.min(1, v));
    v = Math.pow(v, 1 / P.gamma);
    im.data[i * 4] = Math.round((1 - v) * 255);
    im.data[i * 4 + 1] = Math.round(relief[i] * 255);
    im.data[i * 4 + 2] = Math.round(mask[i] * 255);
    im.data[i * 4 + 3] = 255;
  }
  sg.putImageData(im, 0, 0);
  const out = document.getElementById('c'); out.width = P.size; out.height = P.size;
  const og = out.getContext('2d'); og.imageSmoothingQuality = 'high';
  og.drawImage(src, 0, 0, P.size, P.size);
  return out.toDataURL(outMime, P.quality).split(',')[1];
}, { dataUrl, P, outMime });
fs.mkdirSync(path.dirname(path.resolve(output)), { recursive: true });
fs.writeFileSync(output, Buffer.from(b64, 'base64'));
await browser.close();
console.log(JSON.stringify({ output, bytes: fs.statSync(output).size, params: P }));
