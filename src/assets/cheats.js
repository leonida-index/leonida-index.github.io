(() => {
  const KEY = 'gta6-cheats-unlocked';
  const PLATFORM_KEY = 'gta6-platform';
  const cards = [...document.querySelectorAll('.cheat')];
  const sections = [...document.querySelectorAll('[data-cat-section]')];
  const q = document.getElementById('q');
  const onlyVerified = document.getElementById('only-verified');
  const tabs = [...document.querySelectorAll('.tab')];
  const empty = document.getElementById('empty');
  const bar = document.querySelector('#progress .bar i');
  const progressText = document.querySelector('#progress .txt');
  let cat = 'all';

  const load = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };

  // Unlocked checklist, stored on this device only.
  const ids = new Set(cards.map((c) => c.id));
  const got = new Set(load(KEY, []).filter((id) => ids.has(id)));
  const updateProgress = () => {
    bar.style.width = `${(got.size / cards.length) * 100}%`;
    progressText.textContent = `${got.size}/${cards.length} unlocked`;
  };
  document.querySelectorAll('[data-got]').forEach((box) => {
    const id = box.dataset.got;
    const card = box.closest('.cheat');
    box.checked = got.has(id);
    card.classList.toggle('is-got', box.checked);
    box.addEventListener('change', () => {
      if (box.checked) got.add(id); else got.delete(id);
      card.classList.toggle('is-got', box.checked);
      save(KEY, [...got]);
      updateProgress();
    });
  });
  updateProgress();

  // Search, category tabs and the verified-only switch.
  const apply = () => {
    const term = q.value.trim().toLowerCase();
    let shown = 0;
    for (const card of cards) {
      const ok = (cat === 'all' || card.dataset.cat === cat)
        && (!onlyVerified.checked || card.dataset.status === 'verified')
        && (!term || card.dataset.search.includes(term));
      card.hidden = !ok;
      if (ok) shown++;
    }
    for (const s of sections) s.hidden = !s.querySelector('.cheat:not([hidden])');
    empty.hidden = shown > 0;
  };
  q.addEventListener('input', apply);
  onlyVerified.addEventListener('change', apply);
  tabs.forEach((tab) => tab.addEventListener('click', () => {
    cat = tab.dataset.filter;
    tabs.forEach((t) => t.setAttribute('aria-pressed', String(t === tab)));
    apply();
  }));

  // Copy the code as words, e.g. "Up, Right, Down".
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    let ok = true;
    try { await navigator.clipboard.writeText(btn.dataset.copy); } catch { ok = false; }
    btn.textContent = ok ? 'Copied' : 'Failed';
    btn.classList.toggle('done', ok);
    clearTimeout(btn._t);
    btn._t = setTimeout(() => { btn.textContent = 'Copy'; btn.classList.remove('done'); }, 1400);
  });

  // PS5 / Xbox button labels in the how-to steps.
  const platformTabs = [...document.querySelectorAll('[data-platform]')];
  const setPlatform = (p) => {
    platformTabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.platform === p)));
    document.querySelectorAll('[data-ps]').forEach((k) => { k.textContent = k.dataset[p]; });
    save(PLATFORM_KEY, p);
  };
  platformTabs.forEach((t) => t.addEventListener('click', () => setPlatform(t.dataset.platform)));
  setPlatform(load(PLATFORM_KEY, 'ps') === 'xb' ? 'xb' : 'ps');
})();
