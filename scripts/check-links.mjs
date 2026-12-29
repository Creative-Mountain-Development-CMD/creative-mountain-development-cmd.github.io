// Fails the build when a page links to a file or anchor that isn't in dist/.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { BASE_PATH } from '../site.config.mjs';

const dist = new URL('../dist/', import.meta.url).pathname.replace(/%20/g, ' ');
const base = `/${BASE_PATH.replace(/^\/|\/$/g, '')}/`.replace('//', '/');
const pages = readdirSync(dist, { recursive: true }).map(String).filter((f) => f.endsWith('.html'));
const bad = [];
let checked = 0;

for (const page of pages) {
  const html = readFileSync(join(dist, page), 'utf8');
  const here = new URL(base + page.replace(/index\.html$/, ''), 'http://x');
  for (const [, raw] of html.matchAll(/(?:href|src|srcset|data-sound)="([^"]+)"/g)) {
    if (/^(https?:|mailto:|data:)/.test(raw)) continue;
    checked++;
    const to = new URL(raw.replace(/&amp;/g, '&'), here);
    if (!to.pathname.startsWith(base)) { bad.push(`${page}: ${raw} is outside ${base}`); continue; }
    let file = join(dist, decodeURIComponent(to.pathname.slice(base.length)));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!existsSync(file)) bad.push(`${page}: ${raw} not found`);
    else if (to.hash && !readFileSync(file, 'utf8').includes(`id="${decodeURIComponent(to.hash.slice(1))}"`)) bad.push(`${page}: ${raw} has no such anchor`);
  }
}
if (bad.length) { console.error(`Broken links:\n${bad.join('\n')}`); process.exit(1); }
console.log(`Links OK: ${checked} in ${pages.length} pages`);
