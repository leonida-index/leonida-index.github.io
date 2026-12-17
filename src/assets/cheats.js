(() => {
  const KEY = 'gta6-cheats-unlocked';
  const PLATFORM_KEY = 'gta6-platform';
  const cards = [...document.querySelectorAll('.cheat')];
  const sections = [...document.querySelectorAll('[data-cat-section]')];
  const q = document.getElementById('q');
  const onlyVerified = document.getElementById('only-verified');
  const chips = [...document.querySelectorAll('.chip')];
  const empty = document.getElementById('empty');
  const progress = document.getElementById('progress');
  let cat = 'all';

  const load = (k, fallback) => {
    try { return JSON.parse(localStorage.getItem(k)) ?? fallback; } catch { return fallback; }
  };
  const save = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage blocked */ } };

  // Unlocked checklist
  const got = new Set(load(KEY, []));
  const updateProgress = () => {
    progress.textContent = got.size ? `You've unlocked ${got.size} of ${cards.length} cheats (saved on this device).` : '';
  };
  document.querySelectorAll('[data-got]').forEach((box) => {
    const id = box.dataset.got;
    const card = box.closest('.cheat');
    box.checked = got.has(id);
    card.classList.toggle('is-got', box.checked);
    box.addEventListener('change', () => {
      box.checked ? got.add(id) : got.delete(id);
      card.classList.toggle('is-got', box.checked);
      save(KEY, [...got]);
      updateProgress();
    });
  });
  updateProgress();

  // Search and filters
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
  chips.forEach((chip) => chip.addEventListener('click', () => {
    cat = chip.dataset.filter;
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    apply();
  }));

  // Copy code as text
  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('[data-copy]');
    if (!btn) return;
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
      btn.textContent = 'Copied';
    } catch {
      btn.textContent = 'Copy failed';
    }
    setTimeout(() => { btn.textContent = 'Copy code'; }, 1500);
  });

  // PS5 / Xbox button labels
  const tabs = [...document.querySelectorAll('[data-platform]')];
  const setPlatform = (p) => {
    tabs.forEach((t) => t.setAttribute('aria-selected', String(t.dataset.platform === p)));
    document.querySelectorAll('[data-ps]').forEach((k) => { k.textContent = k.dataset[p]; });
    save(PLATFORM_KEY, p);
  };
  tabs.forEach((t) => t.addEventListener('click', () => setPlatform(t.dataset.platform)));
  setPlatform(load(PLATFORM_KEY, 'ps'));
})();
