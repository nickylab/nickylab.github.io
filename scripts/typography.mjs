#!/usr/bin/env node
// A last pass over the built pages: short hyphenated terms stay on 1 line.
// "Half-Half", "5-fold", "4-digit", "ISCO-08", "Phi-3" and "top-1" would otherwise break at the hyphen on a narrow screen.
// It also puts each table of an English edition into a scroll box.
// It runs after `astro build` (see package.json) and touches only visible text in the body of each page.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');

// Whole blocks that are left alone.
const OPAQUE = /<(script|style|svg|pre|code|textarea|title)\b[^>]*>[\s\S]*?<\/\1>/gi;
// Names that stay together, then any hyphenated term with a side of 1 or 2 characters or a number.
const TERM = /\b(?:Half-Half|[Gg]rowth-at-[Rr]isk|[A-Za-z0-9]{1,2}-[A-Za-z]{2,}|[A-Za-z]{2,}-[0-9]{1,2})\b/g;

const wrapText = (text) => text.replace(TERM, (m) => `<span class="nw">${m}</span>`);
const wrapChunk = (chunk) =>
  chunk
    .split(/(<[^>]*>)/)
    .map((part) => (part.startsWith('<') ? part : wrapText(part)))
    .join('');

function walk(dir) {
  const out = [];
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) out.push(...walk(p));
    else if (e.name.endsWith('.html')) out.push(p);
  }
  return out;
}

// In the English editions, every table gets a scroll box that the keyboard can reach.
const wrapTables = (html) => {
  let n = 0;
  return html.replace(/<table[\s\S]*?<\/table>/g, (table) => `<div class="table-scroll" tabindex="0" role="region" aria-label="Table ${++n}">${table}</div>`);
};

let pages = 0;
let terms = 0;
for (const file of walk(dist)) {
  const html = fs.readFileSync(file, 'utf8');
  const at = html.search(/<body[\s>]/i);
  if (at < 0) continue;
  const head = html.slice(0, at);
  const body = html.slice(at);
  let last = 0;
  let next = '';
  for (const m of body.matchAll(OPAQUE)) {
    next += wrapChunk(body.slice(last, m.index)) + m[0];
    last = m.index + m[0].length;
  }
  next += wrapChunk(body.slice(last));
  if (file.includes('-english-edition')) next = wrapTables(next);
  if (next !== body) {
    terms += (next.match(/<span class="nw">/g) || []).length;
    fs.writeFileSync(file, head + next);
    pages++;
  }
}
console.log(`typography: ${terms} terms kept on 1 line in ${pages} pages`);
