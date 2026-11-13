#!/usr/bin/env node
// Draws the share images (1200 x 630) and the icons into public/.
// Run it after changing a title:  npm run images
//
// It needs a local Chrome or the Chromium that Playwright caches. It is a development tool and is not part of the site build.

import { chromium } from 'playwright-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { pathToFileURL, fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const file = (p) => pathToFileURL(path.join(root, p)).href;

const cache = path.join(os.homedir(), 'Library/Caches/ms-playwright');
const exe = [
  ...(fs.existsSync(cache)
    ? fs
        .readdirSync(cache)
        .sort()
        .reverse()
        .filter((d) => d.startsWith('chromium-'))
        .map((d) => path.join(cache, d, 'chrome-mac-arm64/Google Chrome for Testing.app/Contents/MacOS/Google Chrome for Testing'))
    : []),
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
].find((p) => fs.existsSync(p));

const css = `
  @font-face { font-family: Inter; font-weight: 100 900; font-style: normal; src: url(${file('src/assets/fonts/inter-latin-wght-normal.woff2')}); }
  @font-face { font-family: Mono; font-weight: 100 800; src: url(${file('src/assets/fonts/jetbrains-mono-latin-wght-normal.woff2')}); }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; }
  body { background: #ffffff; color: #09090b; font-family: Inter; -webkit-font-smoothing: antialiased; padding: 68px 76px 60px; display: grid; }
  .label { font: 500 18px/1 Mono; letter-spacing: .08em; text-transform: uppercase; color: #71717a; }
  .muted { color: #52525b; }
  .foot { padding-top: 22px; border-top: 2px solid #18181b; display: flex; justify-content: space-between; align-items: baseline; font-size: 25px; font-weight: 600; letter-spacing: -.015em; }
  .foot span { font: 400 17px/1 Mono; letter-spacing: .02em; color: #71717a; }
`;

const home = `
  <style>${css}
    body { grid-template-columns: 264px 1fr; column-gap: 60px; grid-template-rows: 1fr auto; align-items: center; }
    img { width: 264px; height: 264px; object-fit: cover; border-radius: 12px; border: 1px solid #e4e4e7; }
    h1 { font-size: 78px; font-weight: 500; letter-spacing: -0.04em; line-height: 1.02; margin-top: 20px; }
    .desc { font-size: 31px; line-height: 1.35; margin-top: 26px; max-width: 20em; letter-spacing: -.01em; }
    .foot { grid-column: 1 / -1; }
  </style>
  <img src="${file('src/assets/portrait/photo.jpg')}" alt="">
  <div>
    <p class="label">Economist · Machine learning</p>
    <h1>Nick Lertmethaphat</h1>
    <p class="desc muted">Economist who builds machine learning for economic measurement.</p>
  </div>
  <p class="foot">Case studies, research and a short bio<span>nickylab.github.io</span></p>
`;

const study = (no, title, deck) => `
  <style>${css}
    body { grid-template-rows: auto 1fr auto; }
    h1 { font-size: 66px; font-weight: 600; letter-spacing: -0.035em; line-height: 1.06; max-width: 15em; text-wrap: balance; }
    .deck { font-size: 29px; line-height: 1.4; max-width: 30em; margin-top: 26px; letter-spacing: -.005em; }
    .nw { white-space: nowrap; }
  </style>
  <p class="label">Case study ${no}</p>
  <div style="align-self:center"><h1>${title}</h1><p class="deck muted">${deck}</p></div>
  <p class="foot">Nick Lertmethaphat<span>nickylab.github.io</span></p>
`;

// The mark: a white N on near-black. The small icons have rounded corners, and the Apple icon fills its square.
const icon = (size, round) => `
  <style>
    @font-face { font-family: Inter; font-weight: 100 900; src: url(${file('src/assets/fonts/inter-latin-wght-normal.woff2')}); }
    * { box-sizing: border-box; margin: 0; }
    html, body { width: ${size}px; height: ${size}px; background: transparent; }
    div { width: 100%; height: 100%; display: grid; place-items: center; background: #09090b; border-radius: ${round ? Math.round(size * 0.22) : 0}px; }
    p { font: 700 ${Math.round(size * 0.66)}px/1 Inter; color: #ffffff; letter-spacing: -0.04em; transform: translateY(-${(size * 0.01).toFixed(1)}px); }
  </style>
  <div><p>N</p></div>
`;

const nw = (s) => `<span class="nw">${s}</span>`;
const jobs = [
  ['public/og/default.png', home, 1200, 630, false],
  ['public/og/job-title-classifier.png', study('01', 'Sorting Thai job titles into occupation codes', `A classifier turns hand-written Thai and English job titles into ${nw('ISCO-08')} occupation codes.`), 1200, 630, false],
  ['public/og/beveridge-curve.png', study('02', 'Building Thailand’s Beveridge curve from 2 data sources', 'How a Beveridge curve can be built from job-center records and online job platforms.'), 1200, 630, false],
  ['public/og/half-half-payments.png', study('03', `Informal micro-entrepreneurs seen through the ${nw('Half-Half')} program`, `What payment records show about the merchants of Thailand’s ${nw('Half-Half')} program.`), 1200, 630, false],
  ['public/favicon-32.png', icon(32, true), 32, 32, true],
  ['public/favicon-192.png', icon(192, true), 192, 192, true],
  ['public/apple-touch-icon.png', icon(180, false), 180, 180, false],
];

const browser = await chromium.launch({ executablePath: exe, headless: true });
const tmp = path.join(root, '.astro', 'og-tmp.html');
fs.mkdirSync(path.dirname(tmp), { recursive: true });
for (const [out, html, w, h, clear] of jobs) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8">${html}`);
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  await p.screenshot({ path: path.join(root, out), type: 'png', omitBackground: clear });
  await ctx.close();
  console.log('wrote', out);
}
await browser.close();
fs.rmSync(tmp, { force: true });
fs.copyFileSync(path.join(root, 'src/assets/portrait/photo.jpg'), path.join(root, 'public/og/portrait.jpg'));
console.log('wrote public/og/portrait.jpg');

// favicon.ico: the 32 px PNG inside an ICO container, for browsers and crawlers that ask for /favicon.ico.
const png = fs.readFileSync(path.join(root, 'public/favicon-32.png'));
const head = Buffer.alloc(22);
head.writeUInt16LE(0, 0); // reserved
head.writeUInt16LE(1, 2); // type: icon
head.writeUInt16LE(1, 4); // 1 image
head.writeUInt8(32, 6); // width
head.writeUInt8(32, 7); // height
head.writeUInt8(0, 8); // colors
head.writeUInt8(0, 9); // reserved
head.writeUInt16LE(1, 10); // planes
head.writeUInt16LE(32, 12); // bits per pixel
head.writeUInt32LE(png.length, 14); // size of the image data
head.writeUInt32LE(22, 18); // offset of the image data
fs.writeFileSync(path.join(root, 'public/favicon.ico'), Buffer.concat([head, png]));
console.log('wrote public/favicon.ico');
