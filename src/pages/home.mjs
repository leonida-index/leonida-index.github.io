import { esc, url, absUrl, fmtDate, codeArrowsHtml, hero, config } from '../lib.mjs';

export function homePage({ cheats, news }) {
  const verified = cheats.cheats.filter((c) => c.status === 'verified').length;
  const money = cheats.cheats.find((c) => c.id === 'money');

  const body = `
${hero({
    size: 'xl',
    eyebrow: 'Unofficial Grand Theft Auto VI guide',
    title: 'GTA 6 cheats &amp; trackers',
    lede: 'Every GTA 6 cheat code, plus daily trackers for the PC and Online release dates. Every claim links to its source, and anything unconfirmed is labelled.',
    extra: `<div class="cta-row">
    <a class="pill pill-lg" href="${url('/cheats/')}">See all 61 cheats</a>
    <a class="ghost" href="${url('/pc-release-date/')}">GTA 6 PC release date</a>
  </div>`,
  })}

<div class="cards">
  <a class="card card-feature" href="${url('/cheats/')}">
    <p class="eyebrow">Cheat codes</p>
    <p class="big">61 cheats</p>
    <p>PS5 and Xbox D-pad codes, how to unlock each one, and a checklist that remembers what you've unlocked. ${verified} codes verified.</p>
    <span class="more">Open the cheat list →</span>
  </a>
  <a class="card" href="${url('/pc-release-date/')}">
    <p class="eyebrow">PC version</p>
    <p class="big">${esc(news.pc.status)}</p>
    <p>Every statement from Rockstar and Take-Two, plus our estimate from Rockstar's past PC ports.</p>
    <span class="more">See the tracker →</span>
  </a>
  <a class="card" href="${url('/online-release-date/')}">
    <p class="eyebrow">Online mode</p>
    <p class="big">${esc(news.online.status)}</p>
    <p>The latest reports, and how long Rockstar's past online modes took to arrive.</p>
    <span class="more">See the tracker →</span>
  </a>
</div>

<section class="glass money">
  <div>
    <p class="eyebrow">Most searched cheat</p>
    <h2 class="title">Money cheat: ${esc(money.name)}</h2>
    <p>Enter it on your phone after you finish the story. <a href="${url('/cheats/')}">How to enter cheats →</a></p>
  </div>
  ${codeArrowsHtml(money.code)}
</section>

<section class="facts">
  <h2 class="title">GTA 6 quick facts</h2>
  <dl>
    <div><dt>Release date</dt><dd>${fmtDate(news.game.releaseDate)}</dd></div>
    <div><dt>Platforms</dt><dd>${news.game.platforms.map(esc).join(', ')}</dd></div>
    <div><dt>PC version</dt><dd><a href="${url('/pc-release-date/')}">${esc(news.pc.status)}</a></dd></div>
    <div><dt>Online mode</dt><dd><a href="${url('/online-release-date/')}">${esc(news.online.status)}</a></dd></div>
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
${hero({ size: 'sm', eyebrow: 'About', title: `About ${esc(config.name)}` })}
<div class="prose glass">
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
<p class="meta">Fonts: Antonio and DM Sans, licensed under the SIL Open Font License (<a href="${url('/fonts/OFL-Antonio.txt')}">Antonio</a>, <a href="${url('/fonts/OFL-DMSans.txt')}">DM Sans</a>).</p>
</div>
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
    body: `${hero({ size: 'sm', eyebrow: 'Error 404', title: 'Wasted', lede: `This page doesn't exist. Try the <a href="${url('/cheats/')}">GTA 6 cheat list</a> or go back to the <a href="${url('/')}">home page</a>.` })}`,
  };
}
