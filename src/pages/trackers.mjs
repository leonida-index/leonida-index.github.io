import { esc, url, absUrl, fmtDate, monthsBetween, addMonths, sourceLinks, hero, breadcrumb, faqSchema, faqHtml, config } from '../lib.mjs';

function timelineHtml(items) {
  return `<ol class="timeline">${items.map((e) => `
  <li>
    <time datetime="${e.date}">${fmtDate(e.date)}</time>
    <h3>${esc(e.title)}</h3>
    <p>${esc(e.text)}</p>
    <p class="src">Source: ${sourceLinks(e.sources)}</p>
  </li>`).join('')}</ol>`;
}

function statusCard(label, status, detail, lastChecked, callout) {
  return `<section class="status-card">
  <div class="status-main">
    <p class="status-label"><span class="live-dot" aria-hidden="true"></span>${esc(label)}</p>
    <p class="status-value">${esc(status)}</p>
    <p>${esc(detail)}</p>
    <p class="meta">Checked daily · Last checked <time datetime="${lastChecked}">${fmtDate(lastChecked)}</time></p>
  </div>
  <div class="status-callout">
    <p class="status-label">${esc(callout.label)}</p>
    <p class="callout-value">${callout.value}</p>
    <p class="meta">${esc(callout.note)}</p>
  </div>
</section>`;
}

function article(path, headline, lastChecked) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline,
    dateModified: lastChecked,
    mainEntityOfPage: absUrl(path),
    publisher: { '@type': 'Organization', name: config.name },
  };
}

const crumbs = (label) => `<a href="${url('/')}">Home</a><span aria-hidden="true">/</span><span>${label}</span>`;

export function pcPage({ news }) {
  const { pc, game, lastChecked } = news;
  const rows = pc.history.map((h) => ({ ...h, gap: monthsBetween(h.console, h.pc) }));
  const minGap = Math.min(...rows.map((r) => r.gap));
  const maxGap = Math.max(...rows.map((r) => r.gap));
  const early = fmtDate(addMonths(game.releaseDate, minGap));
  const late = fmtDate(addMonths(game.releaseDate, maxGap));
  const short = (s) => s.replace(/^(\w{3})\w*/, '$1');

  const faqs = [
    ['Is GTA 6 out on PC?', `No. GTA 6 came out on ${fmtDate(game.releaseDate)} for PS5 and Xbox Series X|S only. Rockstar has not announced a PC release date.`],
    ['Is GTA 6 coming to PC?', 'Very likely. Take-Two has said its big games reach every platform over time, and its December 2026 takedown notices reportedly mention a planned commercial PC release. Rockstar has not confirmed it with a date.'],
    ['When will GTA 6 come to PC?', `Nobody outside Rockstar knows. Based on how long past Rockstar games took to reach PC (${minGap} to ${maxGap} months), a release between ${early} and ${late} would fit the pattern. That is an estimate, not an announcement.`],
    ['What are the GTA 6 PC system requirements?', 'Rockstar has not published any. Lists of GTA 6 PC requirements online are guesses.'],
    ['Can I download GTA 6 on PC now?', 'No. Any site offering a GTA 6 PC download, crack or port right now is fake and may contain malware. Take-Two has been taking unofficial port projects down.'],
  ];

  const body = `
${hero({ crumbs: crumbs('PC release date'), eyebrow: 'Daily tracker · Sources for every claim', title: 'GTA 6 PC release date', lede: 'Is GTA 6 coming to PC, and when? Every official statement and credible report, with sources, checked daily.' })}
${statusCard('PC version status', pc.status, pc.statusDetail, lastChecked, {
    label: 'Our estimate',
    value: `${short(early)} – ${short(late)}`,
    note: `Based on Rockstar's last three console-to-PC gaps (${minGap} to ${maxGap} months). Not an announcement.`,
  })}

<section class="glass">
  <h2 class="title">How long Rockstar's PC ports took</h2>
  <div class="table-wrap"><table>
    <thead><tr><th>Game</th><th>Console</th><th>PC</th><th>Wait</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td data-label="Game">${esc(r.game)}</td><td data-label="Console">${fmtDate(r.console)}</td><td data-label="PC">${fmtDate(r.pc)}</td><td data-label="Wait"><span class="tag">${r.gap} months</span></td></tr>`).join('')}
    <tr class="row-now"><td data-label="Game">GTA 6</td><td data-label="Console">${fmtDate(game.releaseDate)}</td><td data-label="PC">Not announced</td><td data-label="Wait"><span class="tag tag-hot">?</span></td></tr></tbody>
  </table></div>
</section>

<section>
  <h2 class="title">Timeline: what Rockstar and Take-Two have said</h2>
  ${timelineHtml(pc.timeline)}
</section>

<p class="warn"><strong>Watch out for fakes.</strong> There is no GTA 6 PC download, crack or keyboard cheat list. Sites that offer them are scams.</p>
<div class="next-links">
  <a class="next" href="${url('/cheats/')}"><span>While you wait</span>All 61 GTA 6 cheat codes →</a>
  <a class="next" href="${url('/online-release-date/')}"><span>Also tracking</span>GTA 6 Online release date →</a>
</div>
${faqHtml(faqs)}
`;

  return {
    path: '/pc-release-date/',
    title: 'GTA 6 PC Release Date: Is It Coming? (Daily Tracker)',
    description: `Is GTA 6 coming to PC? Status: ${pc.status.toLowerCase()} as of ${fmtDate(lastChecked)}. Every official statement with sources, plus an estimate based on Rockstar's past PC releases.`,
    updated: lastChecked,
    schema: [breadcrumb([['Home', '/'], ['PC release date', '/pc-release-date/']]), article('/pc-release-date/', 'GTA 6 PC release date tracker', lastChecked), faqSchema(faqs)],
    body,
  };
}

export function onlinePage({ news }) {
  const { online, game, lastChecked } = news;
  const rows = online.history.map((h) => ({ ...h, gap: Math.round((new Date(h.online) - new Date(h.base)) / 86400000) }));

  const faqs = [
    ['Is GTA 6 Online out?', `No. GTA 6 launched on ${fmtDate(game.releaseDate)} as a single-player game. Rockstar has not announced an online mode or a date.`],
    ['When does GTA 6 Online come out?', 'Rockstar has not said. A December 2026 Kotaku report, citing multiple sources, says it will not arrive before summer 2027 at the earliest.'],
    ['Will GTA 6 have online multiplayer?', 'Almost certainly, but it is not officially announced. Reports say an online mode is in development and may start as a beta, like Red Dead Online did.'],
    ['Is GTA Online shutting down because of GTA 6?', 'No. Take-Two has said the current GTA Online will keep getting support after GTA 6.'],
    ['Is the GTA 6 Online release in December 2026?', 'No. The December 2026 Kotaku report dismissed rumors of a late-December launch.'],
  ];

  const body = `
${hero({ crumbs: crumbs('GTA 6 Online release date'), eyebrow: 'Daily tracker · Sources for every claim', title: 'GTA 6 Online release date', lede: 'When does GTA 6 Online come out? Official news and credible reports only, with sources, checked daily.' })}
${statusCard('GTA 6 Online status', online.status, online.statusDetail, lastChecked, {
    label: 'Latest report',
    value: 'Summer 2027+',
    note: "Kotaku's sources, December 9, 2026. Rockstar has not confirmed it.",
  })}

<section class="glass">
  <h2 class="title">How long Rockstar's online modes took</h2>
  <div class="table-wrap"><table>
    <thead><tr><th>Game</th><th>Game release</th><th>Online launch</th><th>Wait</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td data-label="Game">${esc(r.game)}</td><td data-label="Game release">${fmtDate(r.base)}</td><td data-label="Online launch">${fmtDate(r.online)}</td><td data-label="Wait"><span class="tag">${r.gap} days</span></td></tr>`).join('')}
    <tr class="row-now"><td data-label="Game">GTA 6</td><td data-label="Game release">${fmtDate(game.releaseDate)}</td><td data-label="Online launch">Not announced</td><td data-label="Wait"><span class="tag tag-hot">?</span></td></tr></tbody>
  </table></div>
  <p>GTA 6 has already waited longer than both. If the Kotaku report is right, the gap will be more than 6 months.</p>
</section>

<section>
  <h2 class="title">Timeline: news and reports</h2>
  ${timelineHtml(online.timeline)}
</section>

<div class="next-links">
  <a class="next" href="${url('/cheats/')}"><span>Playing story mode?</span>All 61 GTA 6 cheat codes →</a>
  <a class="next" href="${url('/pc-release-date/')}"><span>Also tracking</span>GTA 6 PC release date →</a>
</div>
${faqHtml(faqs)}
`;

  return {
    path: '/online-release-date/',
    title: 'GTA 6 Online Release Date: When Is It Coming? (Daily Tracker)',
    description: `When does GTA 6 Online come out? Status: ${online.status.toLowerCase()} as of ${fmtDate(lastChecked)}. Latest reports point to summer 2027 at the earliest. Sources for every claim.`,
    updated: lastChecked,
    schema: [breadcrumb([['Home', '/'], ['GTA 6 Online release date', '/online-release-date/']]), article('/online-release-date/', 'GTA 6 Online release date tracker', lastChecked), faqSchema(faqs)],
    body,
  };
}
