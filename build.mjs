// Static site build: node build.mjs -> dist/
import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { layout, absUrl, config } from './src/lib.mjs';
import cheatsPage from './src/pages/cheats.mjs';
import { pcPage, onlinePage } from './src/pages/trackers.mjs';
import { homePage, aboutPage, notFoundPage } from './src/pages/home.mjs';

const OUT = 'dist';
const readJson = (f) => JSON.parse(readFileSync(f, 'utf8'));
const data = {
  cheats: readJson('src/data/cheats.json'),
  news: readJson('src/data/news.json'),
};

validate(data);

const pages = [homePage, cheatsPage, pcPage, onlinePage, aboutPage, notFoundPage].map((fn) => fn(data));

rmSync(OUT, { recursive: true, force: true });
cpSync('src/assets', join(OUT, 'assets'), { recursive: true });
cpSync('src/static', OUT, { recursive: true });

for (const page of pages) {
  const file = page.path.endsWith('.html') ? join(OUT, page.path) : join(OUT, page.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, layout(page));
}

const indexed = pages.filter((p) => p.sitemap !== false && !p.noindex);
writeFileSync(join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${indexed.map((p) => `  <url><loc>${absUrl(p.path)}</loc>${p.updated ? `<lastmod>${p.updated}</lastmod>` : ''}</url>`).join('\n')}
</urlset>
`);
writeFileSync(join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${absUrl('/sitemap.xml')}\n`);
writeFileSync(join(OUT, '.nojekyll'), '');

console.log(`Built ${pages.length} pages for ${config.origin}${config.basePath || '/'}`);

// Fail the build on data mistakes instead of publishing them.
function validate({ cheats }) {
  const errors = [];
  const cats = new Set(cheats.categories.map((c) => c.id));
  const ids = new Set();
  const codes = new Map();
  for (const c of cheats.cheats) {
    if (ids.has(c.id)) errors.push(`duplicate id ${c.id}`);
    ids.add(c.id);
    if (!cats.has(c.cat)) errors.push(`${c.id}: unknown category ${c.cat}`);
    if (!['verified', 'unconfirmed'].includes(c.status)) errors.push(`${c.id}: bad status ${c.status}`);
    if (!/^[UDLR]( [UDLR])*$/.test(c.code)) errors.push(`${c.id}: bad code "${c.code}"`);
    if (codes.has(c.code)) errors.push(`${c.id}: same code as ${codes.get(c.code)}`);
    codes.set(c.code, c.id);
  }
  if (cheats.cheats.length !== 61) errors.push(`expected 61 cheats, found ${cheats.cheats.length}`);
  if (errors.length) {
    console.error(`Data validation failed:\n  ${errors.join('\n  ')}`);
    process.exit(1);
  }
}
