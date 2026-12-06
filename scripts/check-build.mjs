import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname } from 'node:path';
import { gzipSync } from 'node:zlib';

const root = resolve('dist');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
const base = `/${(process.env.SITE_BASE || '/').split('/').filter(Boolean).join('/')}`.replace(/\/$/, '') + '/';
assert.match(html, /Kirpal Singh/);
assert.equal((html.match(/<h1\b/g) || []).length, 1, 'One primary heading');
assert.doesNotMatch(html, /Lorem ipsum|your-email@example|yourprofile|6280742158/);
const ids = new Set([...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]));
for (const match of html.matchAll(/\bhref="([^"]+)"/g)) {
  const href = match[1];
  if (href.startsWith('#')) assert(ids.has(href.slice(1)), `Missing section: ${href}`);
  else if (href.startsWith('/')) {
    assert(href.startsWith(base), `Asset respects the deployment base: ${href}`);
    const path = resolve(root, decodeURIComponent(href.split(/[?#]/)[0]).slice(base.length));
    assert(path.startsWith(root), 'Links stay in the build directory');
    assert((await stat(path)).isFile(), `Missing linked asset: ${href}`);
    if (extname(path) === '.pdf') assert((await readFile(path)).subarray(0, 5).toString() === '%PDF-');
  }
}
for (const match of html.matchAll(/\b(?:src|href)="([^"]*\/_astro\/[^"?#]+)"/g)) {
  assert(match[1].startsWith(base), 'Generated assets respect the deployment base');
  assert((await stat(resolve(root, match[1].slice(base.length)))).isFile(), `Missing generated asset: ${match[1]}`);
}
if (process.env.SITE_URL) {
  const canonical = new URL(base, process.env.SITE_URL).href;
  assert(html.includes(`rel="canonical" href="${canonical}"`), 'Canonical URL matches hosting');
  assert(html.includes(new URL(`${base}social-card.png`, process.env.SITE_URL).href), 'Social preview matches hosting');
}
for (const id of ['folio', 'guidant', 'wiseexit', 'conjunctiscan'])
  assert(html.includes(`id="case-${id}"`), `Case study available: ${id}`);
assert(html.includes('https://www.linkedin.com/in/kirpal-singh22/'));
assert(html.includes('mailto:kirpalsingh2252002@gmail.com'));
console.log(`Build verified: local links, resume PDF, four case studies, contact links, and content checks. HTML gzip: ${(gzipSync(html).length / 1024).toFixed(1)} KB.`);
