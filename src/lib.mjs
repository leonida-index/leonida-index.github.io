import config from '../site.config.mjs';

export { config };

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
export const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ESC[c]);

// Internal link: '/cheats/' -> '/basePath/cheats/'
export const url = (p = '/') => `${config.basePath}${p}`;
// Absolute URL for canonical tags, sitemap and structured data.
export const absUrl = (p = '/') => `${config.origin}${config.basePath}${p}`;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
// Accepts YYYY, YYYY-MM or YYYY-MM-DD.
export function fmtDate(d) {
  const [y, m, day] = d.split('-').map(Number);
  if (!m) return String(y);
  if (!day) return `${MONTHS[m - 1]} ${y}`;
  return `${MONTHS[m - 1]} ${day}, ${y}`;
}

export function monthsBetween(a, b) {
  const [y1, m1, d1] = a.split('-').map(Number);
  const [y2, m2, d2] = b.split('-').map(Number);
  return Math.round(((y2 - y1) * 12 + (m2 - m1) + (d2 - d1) / 30) * 10) / 10;
}

export function addMonths(dateStr, months) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCMonth(d.getUTCMonth() + Math.round(months));
  return `${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, '0')}`;
}

const ARROW = { U: '↑', D: '↓', L: '←', R: '→' };
const WORD = { U: 'Up', D: 'Down', L: 'Left', R: 'Right' };
export const codeKeys = (code) => code.split(' ');
export const codeWords = (code) => codeKeys(code).map((k) => WORD[k]).join(', ');
export const codeArrowsHtml = (code) =>
  `<span class="dpad" aria-hidden="true">${codeKeys(code).map((k) => `<kbd>${ARROW[k]}</kbd>`).join('')}</span>`;

export function sourceLinks(sources) {
  return sources.map((s) => `<a href="${esc(s.url)}" rel="nofollow noopener" target="_blank">${esc(s.name)}</a>`).join(', ');
}

const NAV = [
  ['/cheats/', 'Cheats'],
  ['/pc-release-date/', 'PC release'],
  ['/online-release-date/', 'GTA 6 Online'],
];

/**
 * Wraps page body in the shared HTML shell.
 * page: { path, title, description, body, schema?, updated?, noindex? }
 */
export function layout(page) {
  const canonical = absUrl(page.path);
  const schemas = [].concat(page.schema || []);
  const nav = NAV.map(([p, label]) =>
    `<a href="${url(p)}"${page.path === p ? ' aria-current="page"' : ''}>${label}</a>`).join('');
  const analytics = config.goatcounter
    ? `<script data-goatcounter="https://${esc(config.goatcounter)}.goatcounter.com/count" async src="//gc.zgo.at/count.js"></script>`
    : '';
  const verify = config.googleVerification
    ? `<meta name="google-site-verification" content="${esc(config.googleVerification)}">`
    : '';

  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(page.title)}</title>
<meta name="description" content="${esc(page.description)}">
<link rel="canonical" href="${canonical}">
${page.noindex ? '<meta name="robots" content="noindex">' : ''}
<meta name="theme-color" content="#120d1d">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
${verify}
<link rel="icon" href="${url('/favicon.svg')}" type="image/svg+xml">
<link rel="stylesheet" href="${url('/assets/style.css')}">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n')}
${analytics}
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="site-header">
  <div class="wrap header-row">
    <a class="brand" href="${url('/')}"><span class="brand-mark" aria-hidden="true"></span>${esc(config.name)}</a>
    <nav class="nav" aria-label="Main">${nav}</nav>
  </div>
</header>
<main id="main" class="wrap">
${page.body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <p><strong>${esc(config.name)}</strong> is an unofficial fan site. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto and GTA are trademarks of Take-Two Interactive.</p>
    <p><a href="${url('/about/')}">About and sources</a></p>
  </div>
</footer>
</body>
</html>
`;
}

export const breadcrumb = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({ '@type': 'ListItem', position: i + 1, name, item: absUrl(path) })),
});

export const faqSchema = (faqs) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
});

export const faqHtml = (faqs) =>
  `<section class="faq"><h2>FAQ</h2>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
