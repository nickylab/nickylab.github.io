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
  @font-face { font-family: Fraunces; font-weight: 100 900; font-style: normal; src: url(${file('src/assets/fonts/fraunces-latin-opsz-normal.woff2')}); }
  @font-face { font-family: Fraunces; font-weight: 100 900; font-style: italic; src: url(${file('src/assets/fonts/fraunces-latin-opsz-italic.woff2')}); }
  @font-face { font-family: Sans; font-weight: 400 700; src: url(${file('src/assets/fonts/instrument-sans-latin-wght-normal.woff2')}); }
  @font-face { font-family: Mono; font-weight: 100 900; src: url(${file('src/assets/fonts/geist-mono-latin-wght-normal.woff2')}); }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1200px; height: 630px; }
  body { background: #f4f1e9; color: #15191b; font-family: Sans; -webkit-font-smoothing: antialiased; padding: 64px 72px; display: grid; }
  .label { font: 500 20px/1 Mono; letter-spacing: .07em; text-transform: uppercase; color: #454b50; display: flex; align-items: center; gap: 18px; }
  .label i { width: 44px; height: 1px; background: #454b50; display: block; }
  .label b { color: #a4401f; font-weight: 500; }
  .serif { font-family: Fraunces; font-weight: 300; letter-spacing: -0.034em; line-height: .98; font-variation-settings: 'opsz' 144; }
  .green { color: #1b5644; font-style: italic; }
  .muted { color: #454b50; }
  .rule { border-top: 1px solid #15191b; }
`;

const home = `
  <style>${css}
    body { grid-template-columns: 1fr 300px; column-gap: 56px; grid-template-rows: auto 1fr auto; }
    .label { grid-column: 1 / -1; }
    h1 { font-size: 86px; align-self: center; }
    img { width: 300px; height: 375px; object-fit: cover; object-position: 50% 22%; border-radius: 3px; align-self: center; filter: saturate(.9); }
    .foot { grid-column: 1 / -1; padding-top: 22px; font-size: 23.5px; white-space: nowrap; font-weight: 520; letter-spacing: -.01em; display: flex; justify-content: space-between; align-items: baseline; }
    .foot span { font: 400 18px/1 Mono; letter-spacing: .05em; color: #686d71; }
  </style>
  <p class="label"><i></i>Economist · AI and machine learning</p>
  <h1 class="serif">Nick Lertmethaphat <span class="green">turns new data into economic&nbsp;indicators.</span></h1>
  <img src="${file('src/assets/portrait/photo.jpg')}" alt="">
  <p class="foot rule">Economist who builds machine learning for economic measurement.<span>nickylab.github.io</span></p>
`;

const study = (no, title, deck) => `
  <style>${css}
    body { grid-template-rows: auto 1fr auto; }
    h1 { font-size: 78px; align-self: center; max-width: 13.5em; text-wrap: balance; }
    .deck { font-size: 27px; line-height: 1.35; max-width: 31em; margin-top: 26px; }
    .foot { padding-top: 22px; font-size: 26px; font-weight: 520; display: flex; justify-content: space-between; align-items: baseline; }
    .foot span { font: 400 18px/1 Mono; letter-spacing: .05em; color: #686d71; }
  </style>
  <p class="label"><i></i>Case study <b>No. ${no}</b></p>
  <div style="align-self:center"><h1 class="serif">${title}</h1><p class="deck muted">${deck}</p></div>
  <p class="foot rule">Nick Lertmethaphat<span>nickylab.github.io</span></p>
`;

const page = (title) => `
  <style>${css}
    body { grid-template-rows: auto 1fr auto; }
    h1 { font-size: 150px; align-self: center; }
    .foot { padding-top: 22px; font-size: 26px; font-weight: 520; display: flex; justify-content: space-between; align-items: baseline; }
    .foot span { font: 400 18px/1 Mono; letter-spacing: .05em; color: #686d71; }
  </style>
  <p class="label"><i></i>Nick Lertmethaphat</p>
  <h1 class="serif">${title}</h1>
  <p class="foot rule">Economist who builds machine learning for economic measurement.<span>nickylab.github.io</span></p>
`;

const icon = (size) => `
  <style>${css}
    html, body { width: ${size}px; height: ${size}px; }
    body { padding: 0; place-items: center; background: #15191b; }
    p { font-family: Fraunces; font-weight: 400; font-size: ${Math.round(size * 0.72)}px; line-height: 1; color: #f4f1e9; font-variation-settings: 'opsz' 144; letter-spacing: -0.04em; transform: translateY(-${(size * 0.035).toFixed(1)}px); }
    p i { font-style: normal; color: #7fd1b0; }
  </style>
  <p>N<i>.</i></p>
`;

const jobs = [
  ['public/og/default.png', home, 1200, 630],
  ['public/og/job-title-classifier.png', study('01', 'Sorting Thai job titles into occupation codes', 'A classifier turns hand-written Thai and English job titles into ISCO-08 occupation codes.'), 1200, 630],
  ['public/og/beveridge-curve.png', study('02', 'Building Thailand’s Beveridge curve from 2 data sources', 'How a Beveridge curve can be built from job-center records and online job portals.'), 1200, 630],
  ['public/og/half-half-payments.png', study('03', 'Informal micro-entrepreneurs seen through the Half-Half program', 'What payment records show about the merchants of Thailand’s Half-Half program.'), 1200, 630],
  ['public/favicon-32.png', icon(32), 32, 32],
  ['public/favicon-192.png', icon(192), 192, 192],
  ['public/apple-touch-icon.png', icon(180), 180, 180],
];

const browser = await chromium.launch({ executablePath: exe, headless: true });
const tmp = path.join(root, '.astro', 'og-tmp.html');
fs.mkdirSync(path.dirname(tmp), { recursive: true });
for (const [out, html, w, h] of jobs) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
  const p = await ctx.newPage();
  fs.writeFileSync(tmp, `<!doctype html><meta charset="utf-8">${html}`);
  await p.goto(pathToFileURL(tmp).href);
  await p.evaluate(() => document.fonts.ready);
  fs.mkdirSync(path.dirname(path.join(root, out)), { recursive: true });
  await p.screenshot({ path: path.join(root, out), type: 'png' });
  await ctx.close();
  console.log('wrote', out);
}
await browser.close();
fs.rmSync(tmp, { force: true });
fs.copyFileSync(path.join(root, 'src/assets/portrait/photo.jpg'), path.join(root, 'public/og/portrait.jpg'));
console.log('wrote public/og/portrait.jpg');
