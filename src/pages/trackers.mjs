import { esc, url, absUrl, fmtDate, monthsBetween, addMonths, sourceLinks, breadcrumb, faqSchema, faqHtml, config } from '../lib.mjs';

function timelineHtml(items) {
  return `<ol class="timeline">${items.map((e) => `
  <li>
    <time datetime="${e.date}">${fmtDate(e.date)}</time>
    <h3>${esc(e.title)}</h3>
    <p>${esc(e.text)}</p>
    <p class="src">Source: ${sourceLinks(e.sources)}</p>
  </li>`).join('')}</ol>`;
}

function statusBox(status, detail, lastChecked) {
  return `<div class="status-box">
  <p class="status-label">Status</p>
  <p class="status-value">${esc(status)}</p>
  <p>${esc(detail)}</p>
  <p class="meta">Checked daily · Last checked <time datetime="${lastChecked}">${fmtDate(lastChecked)}</time></p>
</div>`;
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

export function pcPage({ news }) {
  const { pc, game, lastChecked } = news;
  const rows = pc.history.map((h) => ({ ...h, gap: monthsBetween(h.console, h.pc) }));
  const minGap = Math.min(...rows.map((r) => r.gap));
  const maxGap = Math.max(...rows.map((r) => r.gap));
  const early = fmtDate(addMonths(game.releaseDate, minGap));
  const late = fmtDate(addMonths(game.releaseDate, maxGap));

  const faqs = [
    ['Is GTA 6 out on PC?', `No. GTA 6 came out on ${fmtDate(game.releaseDate)} for PS5 and Xbox Series X|S only. Rockstar has not announced a PC release date.`],
    ['Is GTA 6 coming to PC?', 'Very likely. Take-Two has said its big games reach every platform over time, and its December 2026 takedown notices reportedly mention a planned commercial PC release. Rockstar has not confirmed it with a date.'],
    ['When will GTA 6 come to PC?', `Nobody outside Rockstar knows. Based on how long past Rockstar games took to reach PC (${minGap} to ${maxGap} months), a release between ${early} and ${late} would fit the pattern. That is an estimate, not an announcement.`],
    ['What are the GTA 6 PC system requirements?', 'Rockstar has not published any. Lists of GTA 6 PC requirements online are guesses.'],
    ['Can I download GTA 6 on PC now?', 'No. Any site offering a GTA 6 PC download, crack or port right now is fake and may contain malware. Take-Two has been taking unofficial port projects down.'],
  ];

  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('/')}">Home</a> / <span>PC release date</span></nav>
<header class="page-head">
  <h1>GTA 6 PC release date tracker</h1>
  <p class="lede">Is GTA 6 coming to PC, and when? Every official statement and credible report, with sources, checked daily.</p>
</header>
${statusBox(pc.status, pc.statusDetail, lastChecked)}

<section>
  <h2>Our estimate, based on Rockstar's history</h2>
  <p>Rockstar has released its last big games on console first, then on PC later. If GTA 6 follows the same pattern, the PC version would land between <strong>${early}</strong> and <strong>${late}</strong>. This is our estimate, not news.</p>
  <div class="table-wrap"><table>
    <thead><tr><th>Game</th><th>Console</th><th>PC</th><th>Wait</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${esc(r.game)}</td><td>${fmtDate(r.console)}</td><td>${fmtDate(r.pc)}</td><td>${r.gap} months</td></tr>`).join('')}
    <tr><td>GTA 6</td><td>${fmtDate(game.releaseDate)}</td><td>Not announced</td><td>?</td></tr></tbody>
  </table></div>
</section>

<section>
  <h2>Timeline: what Rockstar and Take-Two have said</h2>
  ${timelineHtml(pc.timeline)}
</section>

<p class="warn"><strong>Watch out for fakes.</strong> There is no GTA 6 PC download, crack or keyboard cheat list. Sites that offer them are scams.</p>
<p>While you wait: <a href="${url('/cheats/')}">all 61 GTA 6 cheat codes for PS5 and Xbox</a> and the <a href="${url('/online-release-date/')}">GTA 6 Online release date tracker</a>.</p>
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
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('/')}">Home</a> / <span>GTA 6 Online release date</span></nav>
<header class="page-head">
  <h1>GTA 6 Online release date tracker</h1>
  <p class="lede">When does GTA 6 Online come out? Official news and credible reports only, with sources, checked daily.</p>
</header>
${statusBox(online.status, online.statusDetail, lastChecked)}

<section>
  <h2>How long Rockstar's online modes took before</h2>
  <div class="table-wrap"><table>
    <thead><tr><th>Game</th><th>Game release</th><th>Online launch</th><th>Wait</th></tr></thead>
    <tbody>${rows.map((r) => `<tr><td>${esc(r.game)}</td><td>${fmtDate(r.base)}</td><td>${fmtDate(r.online)}</td><td>${r.gap} days</td></tr>`).join('')}
    <tr><td>GTA 6</td><td>${fmtDate(game.releaseDate)}</td><td>Not announced</td><td>?</td></tr></tbody>
  </table></div>
  <p>GTA 6 has already waited longer than both. If the Kotaku report is right, the gap will be more than 6 months.</p>
</section>

<section>
  <h2>Timeline: news and reports</h2>
  ${timelineHtml(online.timeline)}
</section>

<p>Playing story mode in the meantime? See <a href="${url('/cheats/')}">all GTA 6 cheat codes</a> and the <a href="${url('/pc-release-date/')}">GTA 6 PC release date tracker</a>.</p>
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
