import { esc, url, absUrl, fmtDate, config } from '../lib.mjs';

export function homePage({ cheats, news }) {
  const verified = cheats.cheats.filter((c) => c.status === 'verified').length;
  const money = cheats.cheats.find((c) => c.id === 'money');

  const body = `
<section class="hero">
  <h1>GTA 6 cheats and release trackers you can trust</h1>
  <p class="lede">${esc(config.tagline)} Every claim links to its source, and anything unconfirmed is labelled.</p>
</section>

<div class="cards">
  <a class="card card-feature" href="${url('/cheats/')}">
    <h2>All 61 GTA 6 cheat codes</h2>
    <p>D-pad codes for PS5 and Xbox, how to unlock each one, and a checklist that remembers what you've unlocked. ${verified} codes verified.</p>
    <p class="card-cta">Open the cheat list →</p>
  </a>
  <a class="card" href="${url('/pc-release-date/')}">
    <h2>GTA 6 PC release date</h2>
    <p>Status: <strong>${esc(news.pc.status)}</strong>. Every statement from Rockstar and Take-Two, plus our estimate.</p>
    <p class="card-cta">See the tracker →</p>
  </a>
  <a class="card" href="${url('/online-release-date/')}">
    <h2>GTA 6 Online release date</h2>
    <p>Status: <strong>${esc(news.online.status)}</strong>. The latest reports and what Rockstar's past online launches tell us.</p>
    <p class="card-cta">See the tracker →</p>
  </a>
</div>

<section class="facts">
  <h2>GTA 6 quick facts</h2>
  <dl>
    <div><dt>Release date</dt><dd>${fmtDate(news.game.releaseDate)}</dd></div>
    <div><dt>Platforms</dt><dd>${news.game.platforms.map(esc).join(', ')}</dd></div>
    <div><dt>PC version</dt><dd><a href="${url('/pc-release-date/')}">${esc(news.pc.status)}</a></dd></div>
    <div><dt>Online mode</dt><dd><a href="${url('/online-release-date/')}">${esc(news.online.status)}</a></dd></div>
    <div><dt>Money cheat</dt><dd><a href="${url('/cheats/#money')}">${esc(money.name)}</a>: Up, Right, Down, Left, Up, Left, Down, Right</dd></div>
  </dl>
  <p class="meta">Last checked <time datetime="${news.lastChecked}">${fmtDate(news.lastChecked)}</time></p>
</section>
`;

  return {
    path: '/',
    title: `${config.name}: GTA 6 Cheats, PC & Online Release Trackers`,
    description: `All 61 GTA 6 cheat codes with ${verified} verified, plus daily trackers for the GTA 6 PC and GTA 6 Online release dates. Sources for every claim.`,
    updated: news.lastChecked,
    schema: [{ '@context': 'https://schema.org', '@type': 'WebSite', name: config.name, url: absUrl('/') }],
    body,
  };
}

export function aboutPage({ cheats }) {
  const body = `
<header class="page-head"><h1>About ${esc(config.name)}</h1></header>
<p>${esc(config.name)} is an unofficial fan site for Grand Theft Auto VI. We collect information from published guides and news reports, cross-check it, and label anything that is not yet confirmed.</p>
<h2>How we check information</h2>
<ul>
  <li>Cheat codes are marked <strong>Verified</strong> only when PC Gamer and at least one other guide list the same code.</li>
  <li>News pages only include official statements and reports from established outlets, each with a link.</li>
  <li>Estimates, such as the PC release window, are labelled as our estimates.</li>
</ul>
<h2>Sources</h2>
<ul>${cheats.sources.map((s) => `<li><a href="${esc(s.url)}" rel="nofollow noopener" target="_blank">${esc(s.name)}</a></li>`).join('')}</ul>
<h2>Privacy</h2>
${config.goatcounter ? '<p>We count page views with GoatCounter, which does not use cookies or track you across sites.</p>' : ''}
<p>Your cheat checklist is saved only in your own browser.</p>
<h2>Disclaimer</h2>
<p>Not affiliated with or endorsed by Rockstar Games or Take-Two Interactive. Grand Theft Auto and GTA are trademarks of Take-Two Interactive.</p>
`;
  return {
    path: '/about/',
    title: `About and sources | ${config.name}`,
    description: `How ${config.name} checks GTA 6 information, the sources we use, and our privacy policy.`,
    body,
  };
}

export function notFoundPage() {
  return {
    path: '/404.html',
    title: `Page not found | ${config.name}`,
    description: 'Page not found.',
    noindex: true,
    sitemap: false,
    body: `<header class="page-head"><h1>Page not found</h1></header>
<p>Try the <a href="${url('/cheats/')}">GTA 6 cheat list</a> or go back to the <a href="${url('/')}">home page</a>.</p>`,
  };
}
