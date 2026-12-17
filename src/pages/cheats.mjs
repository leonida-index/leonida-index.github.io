import { esc, url, absUrl, fmtDate, codeArrowsHtml, codeWords, sharedPrefix, sourceLinks, hero, breadcrumb, faqSchema, faqHtml, config } from '../lib.mjs';

export default function cheatsPage({ cheats: data }) {
  const { cheats, categories, sources, lastChecked } = data;
  const verified = cheats.filter((c) => c.status === 'verified').length;
  const updated = fmtDate(lastChecked);

  const card = (c, prefix) => `
<article class="cheat" id="${c.id}" data-cat="${c.cat}" data-status="${c.status}" data-search="${esc(`${c.name} ${c.effect} ${c.unlock}`.toLowerCase())}">
  <div class="c-top">
    <h3>${esc(c.name)}</h3>
    <span class="st st-${c.status}" title="${esc(data.statusRules[c.status])}">${c.status === 'verified' ? 'Verified' : 'Unconfirmed'}</span>
  </div>
  <p class="c-eff">${esc(c.effect)}</p>
  ${codeArrowsHtml(c.code, prefix)}
  <div class="c-bot">
    <div class="c-unlock">
      <span class="lbl">How to unlock</span>
      <p>${esc(c.unlock)}</p>
      ${c.note ? `<p class="note">${esc(c.note)}</p>` : ''}
    </div>
    <div class="c-act">
      <button type="button" class="copy" data-copy="${esc(codeWords(c.code))}" aria-label="Copy ${esc(c.name)} code">Copy</button>
      <label class="tick" title="Mark as unlocked"><input type="checkbox" data-got="${c.id}" aria-label="${esc(c.name)} unlocked"><svg><use href="#i-check"/></svg></label>
    </div>
  </div>
</article>`;

  const sections = categories.map((cat) => {
    const list = cheats.filter((c) => c.cat === cat.id);
    const prefix = sharedPrefix(list.map((c) => c.code));
    return `
<section class="cat" id="${cat.id}" data-cat-section="${cat.id}">
  <h2 class="cat-h">GTA 6 ${esc(cat.name.toLowerCase())} <span>${list.length} codes</span></h2>
  ${prefix ? `<p class="cat-note">All ${list.length} codes start with the same ${prefix} presses (dimmed). Only the bright keys change.${cat.id === 'filter' ? ' Filters still count as cheats, so they also turn off saving and trophies.' : ''}</p>` : ''}
  <div class="grid">${list.map((c) => card(c, prefix)).join('')}</div>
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
${hero({
    size: 'lg',
    crumbs: `<a href="${url('/')}">Home</a><span aria-hidden="true">/</span><span>Cheats</span>`,
    eyebrow: 'Grand Theft Auto VI · PS5 &amp; Xbox',
    title: 'All 61 GTA 6 cheat codes',
    lede: 'Every cheat with its D-pad code and unlock challenge. Codes we could not confirm across guides are marked, so you know which ones might not work.',
    extra: `<ul class="chips">
    <li><b>61</b> cheats</li>
    <li><b>${verified}</b> verified</li>
    <li>Checked <b><time datetime="${lastChecked}">${updated.replace(/, \d{4}$/, '')}</time></b></li>
  </ul>`,
  })}

<section class="howto" aria-labelledby="howto-h">
  <h2 id="howto-h" class="eyebrow">How to enter a cheat</h2>
  <ol class="steps">
    <li><b>Finish the story</b>Cheats open after the credits.</li>
    <li><b>Take out your phone</b>Press Up on the D-pad.</li>
    <li><b>Hold <span data-ps="L1" data-xb="LB">L1</span>, press <span data-ps="R1" data-xb="RB">R1</span></b>Keep holding the button.</li>
    <li><b>Enter the code</b>A notification confirms it.</li>
  </ol>
  <div class="seg" role="tablist" aria-label="Platform">
    <button type="button" role="tab" aria-selected="true" data-platform="ps">PS5</button>
    <button type="button" role="tab" aria-selected="false" data-platform="xb">Xbox</button>
  </div>
  <p class="howto-warn"><b>Save first.</b> Any active cheat turns off saving and trophies or achievements until you reload.</p>
</section>

<div class="toolbar" id="list" role="search">
  <label class="search"><svg><use href="#i-search"/></svg><input type="search" id="q" placeholder="Search: tank, ammo, money…" aria-label="Search cheats" autocomplete="off"></label>
  <div class="tabs" role="group" aria-label="Category">
    <button type="button" class="tab" aria-pressed="true" data-filter="all">All</button>
    ${categories.map((c) => `<button type="button" class="tab" aria-pressed="false" data-filter="${c.id}">${esc(c.short)}</button>`).join('')}
  </div>
  <div class="tool-row">
    <label class="switch"><input type="checkbox" id="only-verified"><span class="track" aria-hidden="true"></span>Verified only</label>
    <div class="progress" id="progress" aria-live="polite"><span class="bar"><i></i></span><span class="txt">0/${cheats.length} unlocked</span></div>
  </div>
</div>
<p class="empty" id="empty" hidden>No cheats match that search.</p>

${sections}

<section class="legend">
  <h2 class="title">Verified vs unconfirmed</h2>
  <div class="legend-grid">
    <p><span class="st st-verified">Verified</span>${esc(data.statusRules.verified)}</p>
    <p><span class="st st-unconfirmed">Unconfirmed</span>${esc(data.statusRules.unconfirmed)}</p>
  </div>
  <p class="meta">Sources checked: ${sourceLinks(sources)}. Unlock conditions come from the same guides; where they disagree, the cheat has a note. Once a cheat is unlocked, the game's Progress &gt; Cheats tab shows its correct code.</p>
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
