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

const WORD = { U: 'Up', D: 'Down', L: 'Left', R: 'Right' };
export const codeKeys = (code) => code.split(' ');
export const codeWords = (code) => codeKeys(code).map((k) => WORD[k]).join(', ');
// Round D-pad keys. prefixLen: leading presses shared by the whole category, drawn dimmed.
export const codeArrowsHtml = (code, prefixLen = 0) =>
  `<span class="keys" role="img" aria-label="${codeWords(code)}">${codeKeys(code)
    .map((k, i) => `<span class="k k-${k}${i < prefixLen ? ' k-pre' : ''}"><svg><use href="#i-arrow"/></svg></span>`).join('')}</span>`;

// Shared SVG symbols, included once per page.
const SPRITE = `<svg width="0" height="0" style="position:absolute" aria-hidden="true">
<symbol id="i-arrow" viewBox="0 0 24 24"><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-check" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/></symbol>
<symbol id="i-search" viewBox="0 0 24 24"><circle cx="10.5" cy="10.5" r="6.5" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="M15.5 15.5L20 20" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></symbol>
<symbol id="i-palm" viewBox="0 0 200 420"><path d="M104 420C100 320 92 230 110 122" stroke="currentColor" stroke-width="9" fill="none" stroke-linecap="round"/><g fill="currentColor"><path d="M110 120C80 100 40 105 8 142C45 116 80 116 110 126Z"/><path d="M110 120C140 95 182 100 198 138C170 113 140 113 110 128Z"/><path d="M110 118C95 80 60 58 28 62C64 72 92 94 108 126Z"/><path d="M110 118C125 80 160 60 192 70C156 78 128 98 112 126Z"/><path d="M110 116C110 84 121 54 142 38C126 64 118 90 113 124Z"/><path d="M110 122C84 126 54 152 44 190C64 157 88 140 110 130Z"/><path d="M110 122C136 128 161 156 168 194C150 162 130 142 110 130Z"/></g></symbol>
</svg>`;

// Length of the code prefix every code in the list shares (0 if under 3 presses).
export function sharedPrefix(codes) {
  const keys = codes.map(codeKeys);
  const min = Math.min(...keys.map((k) => k.length));
  let n = 0;
  while (n < min - 1 && keys.every((k) => k[n] === keys[0][n])) n++;
  return codes.length > 1 && n >= 3 ? n : 0;
}

const palm = (cls) => `<svg class="palm ${cls}"><use href="#i-palm"/></svg>`;

/** Sunset scene at the top of every page. title and lede are trusted HTML. */
export function hero({ crumbs = '', eyebrow = '', title, lede = '', extra = '', size = 'md' }) {
  return `<section class="scene scene-${size}">
  <div class="sky" aria-hidden="true"></div><div class="sun" aria-hidden="true"></div><div class="sea" aria-hidden="true"></div>
  <div aria-hidden="true">${palm('p-l')}${palm('p-l2')}${palm('p-r')}</div>
  ${crumbs ? `<nav class="crumbs" aria-label="Breadcrumb">${crumbs}</nav>` : ''}
  <div class="scene-copy">
    ${eyebrow ? `<p class="eyebrow">${eyebrow}</p>` : ''}
    <h1>${title}</h1>
    ${lede ? `<p class="sub">${lede}</p>` : ''}
    ${extra}
  </div>
</section>`;
}

export function sourceLinks(sources) {
  return sources.map((s) => `<a href="${esc(s.url)}" rel="nofollow noopener" target="_blank">${esc(s.name)}</a>`).join(', ');
}

// [path, label, short label for phones]
const NAV = [
  ['/cheats/', 'Cheats', 'Cheats'],
  ['/pc-release-date/', 'PC release', 'PC'],
  ['/online-release-date/', 'GTA 6 Online', 'Online'],
];

/**
 * Wraps page body in the shared HTML shell.
 * page: { path, title, description, body, schema?, updated?, noindex? }
 */
export function layout(page) {
  const canonical = absUrl(page.path);
  const schemas = [].concat(page.schema || []);
  const current = (p) => (page.path === p ? ' aria-current="page"' : '');
  const nav = NAV.map(([p, label, short]) =>
    `<a href="${url(p)}"${current(p)}><span class="nl">${label}</span><span class="ns">${short}</span></a>`).join('');
  const footerNav = NAV.map(([p, label]) => `<a href="${url(p)}">${label}</a>`).join('');
  const onCheats = page.path === '/cheats/';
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
<meta name="theme-color" content="#0c0d1b">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(config.name)}">
<meta property="og:title" content="${esc(page.title)}">
<meta property="og:description" content="${esc(page.description)}">
<meta property="og:url" content="${canonical}">
<meta name="twitter:card" content="summary">
${verify}
<link rel="icon" href="${url('/favicon.svg')}" type="image/svg+xml">
<link rel="preload" href="${url('/fonts/antonio-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${url('/fonts/dmsans-latin.woff2')}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${url('/assets/style.css')}">
${schemas.map((s) => `<script type="application/ld+json">${JSON.stringify(s).replace(/</g, '\\u003c')}</script>`).join('\n')}
${analytics}
</head>
<body>
${SPRITE}
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap top-row">
    <a class="logo" href="${url('/')}">LEONIDA<span>INDEX</span></a>
    <nav class="nav" aria-label="Main">${nav}</nav>
    <a class="pill top-cta" href="${onCheats ? '#list' : url('/cheats/')}">${onCheats ? 'Jump to list' : 'All 61 cheats'}</a>
  </div>
</header>
<main id="main" class="wrap">
${page.body}
</main>
<footer class="site-footer">
  <div class="wrap">
    <a class="logo" href="${url('/')}">LEONIDA<span>INDEX</span></a>
    <nav class="footer-nav" aria-label="Footer">${footerNav}<a href="${url('/about/')}">About and sources</a></nav>
    <p>An unofficial fan site. It is not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto and GTA are trademarks of Take-Two Interactive.</p>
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
  `<section class="faq"><h2 class="title">Questions</h2>${faqs.map(([q, a]) => `<details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('')}</section>`;
