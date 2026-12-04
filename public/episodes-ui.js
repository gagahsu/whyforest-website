(() => {
  const PLATFORMS = [
    { key: 'soundon', label: 'SoundOn', title: 'SoundOn', icon: 'assets/icon-soundon.png', cls: 'icon-soundon' },
    { key: 'spotify', label: 'Spotify', title: 'Spotify', icon: 'assets/icon-spotify.svg', cls: 'icon-spotify' },
    { key: 'youtube', label: 'YouTube', title: 'YouTube', icon: 'assets/icon-youtube.png', cls: 'icon-youtube' },
    { key: 'apple', label: 'Apple', title: 'Apple Podcasts', icon: 'assets/icon-apple-podcasts.png', cls: 'icon-apple' }
  ];

  const escapeHtml = (value) => String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');

  const grid = document.getElementById('episode-grid');
  if (!grid || !Array.isArray(window.WHY_FOREST_EPISODES)) {
    return;
  }

  const allEpisodes = window.WHY_FOREST_EPISODES;
  const tabs = Array.from(document.querySelectorAll('[data-lang]'));
  const allLink = document.getElementById('all-episodes-link');
  const limitAttr = Number.parseInt(grid.dataset.limit || '', 10);
  const limit = Number.isFinite(limitAttr) && limitAttr > 0 ? limitAttr : null;

  const renderCard = (ep) => {
    const platformLinks = PLATFORMS
      .filter((p) => ep.links && ep.links[p.key])
      .map((p) => (
        `<a class="platform-link" href="${escapeHtml(ep.links[p.key])}" target="_blank" rel="noopener" aria-label="${escapeHtml(p.title)}" title="${escapeHtml(p.title)}">` +
          `<span class="platform-icon"><img class="${p.cls}" src="${p.icon}" alt=""></span>` +
          `${p.label}` +
        `</a>`
      ))
      .join('');

    const langLabel = ep.language === 'en' ? 'English' : '中文';
    const metaText = `${langLabel}｜第 ${ep.season} 季｜${ep.publish_date}`;

    return (
      `<article class="card">` +
        `<img class="card-media" src="${escapeHtml(ep.cover_image)}" alt="${escapeHtml(ep.title)}" loading="lazy">` +
        `<div class="episode-meta">${escapeHtml(metaText)}</div>` +
        `<h3 class="card-title">${escapeHtml(ep.title)}</h3>` +
        `<p class="card-desc">${escapeHtml(ep.description)}</p>` +
        `<div class="platforms card-platforms">${platformLinks}</div>` +
      `</article>`
    );
  };

  const render = (lang) => {
    const filtered = lang === 'all'
      ? allEpisodes
      : allEpisodes.filter((ep) => ep.language === lang);

    const visible = limit ? filtered.slice(0, limit) : filtered;
    grid.innerHTML = visible.map(renderCard).join('');

    tabs.forEach((tab) => {
      const active = tab.dataset.lang === lang;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });

    if (allLink) {
      allLink.href = lang === 'en' ? 'episodes.html?lang=en' : 'episodes.html?lang=zh-TW';
    }
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const lang = tab.dataset.lang || 'zh-TW';
      render(lang);
    });
  });

  const params = new URLSearchParams(window.location.search);
  const paramLang = params.get('lang');
  const validLangs = new Set(tabs.map((t) => t.dataset.lang));
  const initialLang = validLangs.has(paramLang) ? paramLang : (grid.dataset.defaultLang || 'zh-TW');

  render(initialLang);
})();
