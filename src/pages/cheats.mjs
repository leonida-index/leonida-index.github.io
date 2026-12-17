import { esc, url, absUrl, fmtDate, codeArrowsHtml, codeWords, sourceLinks, breadcrumb, faqSchema, faqHtml, config } from '../lib.mjs';

export default function cheatsPage({ cheats: data }) {
  const { cheats, categories, sources, lastChecked } = data;
  const verified = cheats.filter((c) => c.status === 'verified').length;
  const updated = fmtDate(lastChecked);

  const card = (c) => `
<article class="cheat" id="${c.id}" data-cat="${c.cat}" data-status="${c.status}" data-search="${esc(`${c.name} ${c.effect} ${c.unlock}`.toLowerCase())}">
  <div class="cheat-head">
    <h3>${esc(c.name)}</h3>
    <span class="badge badge-${c.status}" title="${esc(data.statusRules[c.status])}">${c.status === 'verified' ? 'Verified' : 'Unconfirmed'}</span>
  </div>
  <p class="effect">${esc(c.effect)}</p>
  <div class="code">${codeArrowsHtml(c.code)}<span class="code-words">${codeWords(c.code)}</span></div>
  <p class="unlock"><span>Unlock:</span> ${esc(c.unlock)}</p>
  ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
  <div class="cheat-actions">
    <label class="got"><input type="checkbox" data-got="${c.id}"> Unlocked</label>
    <button type="button" class="copy" data-copy="${esc(codeWords(c.code))}">Copy code</button>
  </div>
</article>`;

  const sections = categories.map((cat) => {
    const list = cheats.filter((c) => c.cat === cat.id);
    return `
<section class="cat" id="${cat.id}" data-cat-section="${cat.id}">
  <h2>GTA 6 ${esc(cat.name.toLowerCase())} <small>(${list.length})</small></h2>
  ${cat.id === 'vehicle' ? '<p class="hint">Every vehicle code starts with ← ↑ → ↓ ←. Only the last 3 presses change.</p>' : ''}
  ${cat.id === 'filter' ? '<p class="hint">Every filter code starts with ↓ ↓ ↑ → → ↑ ← ←. Only the last 2 presses change. Filters still count as cheats and still turn off saving and trophies.</p>' : ''}
  <div class="cheat-grid">${list.map(card).join('')}</div>
</section>`;
  }).join('');

  const faqs = [
    ['How do you enter cheats in GTA 6?', 'Press Up on the D-pad to take out the phone. On PS5, hold L1 and press R1. On Xbox Series X|S, hold LB and press RB. Then enter the D-pad sequence. A notification confirms the cheat worked.'],
    ['When can you use cheats in GTA 6?', 'Only after you finish the main story. A Cheats tab then appears in the pause menu under Progress, on the far right. Each cheat unlocks by completing its own challenge, and progress you made during the story counts.'],
    ['Do cheats disable trophies and saving in GTA 6?', 'Yes. While a cheat is active, trophies and achievements stop unlocking and saving is turned off. Make a manual save before you use cheats, then reload that save to play normally again.'],
    ['Is there a GTA 6 money cheat?', 'Yes. The $250,000 cheat is Up, Right, Down, Left, Up, Left, Down, Right. Most players have it unlocked when the story ends.'],
    ['Are there GTA 6 cheat phone numbers?', 'No. GTA 6 does not use phone numbers to dial cheats like GTA IV and GTA V did. Dialling old numbers does nothing. Codes are entered with the D-pad while holding the shoulder buttons.'],
    ['Are there GTA 6 cheats for PC?', 'No. GTA 6 is only out on PS5 and Xbox Series X|S, so lists of PC keyboard cheats are fake. Downloads that claim to be GTA 6 for PC are not real either.'],
    ['Is there an invincibility cheat in GTA 6?', 'No. The Cheats tab has no invincibility or lower wanted level cheat. Body Armor and No Fall Damage are the closest options.'],
    ['Why does a GTA 6 cheat code do nothing?', 'Either the cheat is not unlocked yet, or the code is one of the unconfirmed ones on this page. Check the cheat in Progress > Cheats: once it is unlocked, the game shows the correct code there.'],
  ];

  const body = `
<nav class="crumbs" aria-label="Breadcrumb"><a href="${url('/')}">Home</a> / <span>Cheats</span></nav>
<header class="page-head">
  <h1>All 61 GTA 6 cheat codes for PS5 and Xbox</h1>
  <p class="lede">Every cheat in Grand Theft Auto VI with its D-pad code and how to unlock it. ${verified} codes are verified by multiple guides. The rest are marked unconfirmed so you know which ones might not work.</p>
  <p class="meta">Last checked <time datetime="${lastChecked}">${updated}</time> · Codes are the same on PS5 and Xbox Series X|S</p>
</header>

<section class="howto" aria-labelledby="howto-h">
  <h2 id="howto-h">How to enter cheats</h2>
  <div class="platform-toggle" role="tablist" aria-label="Platform">
    <button type="button" role="tab" aria-selected="true" data-platform="ps">PS5</button>
    <button type="button" role="tab" aria-selected="false" data-platform="xb">Xbox</button>
  </div>
  <ol class="steps">
    <li>Finish the story. Cheats only open up after the credits.</li>
    <li>Press <kbd>↑</kbd> on the D-pad to take out your phone.</li>
    <li>Hold <kbd class="btn-l" data-ps="L1" data-xb="LB">L1</kbd> and press <kbd class="btn-r" data-ps="R1" data-xb="RB">R1</kbd>.</li>
    <li>Keep holding and enter the D-pad code. A notification confirms it worked.</li>
  </ol>
  <p class="warn"><strong>Save first.</strong> Using any cheat turns off saving and trophies or achievements until you reload.</p>
</section>

<div class="toolbar" role="search">
  <input type="search" id="q" placeholder="Search cheats, e.g. tank, ammo, money" aria-label="Search cheats" autocomplete="off">
  <div class="chips" role="group" aria-label="Category">
    <button type="button" class="chip" aria-pressed="true" data-filter="all">All</button>
    ${categories.map((c) => `<button type="button" class="chip" aria-pressed="false" data-filter="${c.id}">${esc(c.short)}</button>`).join('')}
  </div>
  <label class="only-verified"><input type="checkbox" id="only-verified"> Verified only</label>
  <p class="progress" id="progress" aria-live="polite"></p>
</div>
<p class="empty" id="empty" hidden>No cheats match that search.</p>

${sections}

<section class="legend">
  <h2>What "Verified" and "Unconfirmed" mean</h2>
  <p><span class="badge badge-verified">Verified</span> ${esc(data.statusRules.verified)}</p>
  <p><span class="badge badge-unconfirmed">Unconfirmed</span> ${esc(data.statusRules.unconfirmed)}</p>
  <p>Sources checked: ${sourceLinks(sources)}. Unlock conditions come from the same guides. Where they disagree, the cheat has a note. The game's Progress &gt; Cheats tab always shows the correct code once a cheat is unlocked.</p>
</section>

${faqHtml(faqs)}
<script src="${url('/assets/cheats.js')}" defer></script>
`;

  return {
    path: '/cheats/',
    title: 'GTA 6 Cheats: All 61 Codes for PS5 & Xbox (Verified List)',
    description: `All 61 GTA 6 cheat codes for PS5 and Xbox with D-pad inputs and unlock challenges. ${verified} verified codes, money cheat, vehicle spawns and filters. Updated ${updated}.`,
    updated: lastChecked,
    schema: [
      breadcrumb([['Home', '/'], ['Cheats', '/cheats/']]),
      {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: 'All 61 GTA 6 cheat codes for PS5 and Xbox',
        dateModified: lastChecked,
        mainEntityOfPage: absUrl('/cheats/'),
        publisher: { '@type': 'Organization', name: config.name },
      },
      faqSchema(faqs),
    ],
    body,
  };
}
