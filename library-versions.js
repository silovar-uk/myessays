(() => {
  'use strict';

  const INDEX_URL = 'data/versions-index.json';
  const VERSION_DEFINITIONS = window.MyEssaysLibraryCards.VERSION_BADGES;

  const filters = document.querySelector('#filterPanel .filters');
  if (!filters || document.getElementById('readingVersionFilter')) return;

  filters.insertAdjacentHTML('beforeend', `
    <label class="reading-version-filter-label">読める版
      <select id="readingVersionFilter" aria-label="派生版で絞り込む" disabled>
        <option value="">すべて</option>
      </select>
    </label>`);

  const versionFilter = document.getElementById('readingVersionFilter');
  const originalFilteredEssays = filteredEssays;
  const originalActiveFilterCount = activeFilterCount;

  state.readingVersions = {};

  const articleVersions = essay => state.readingVersions[String(essay?.id || '')] || {};
  const hasVersion = (essay, version) => Boolean(articleVersions(essay)[version]);

  let versionsLoaded = false;
  const originalVersionKeys = essayVersionKeys;
  essayVersionKeys = function loadedEssayVersionKeys(essay) {
    return versionsLoaded ? Object.keys(articleVersions(essay)) : originalVersionKeys(essay);
  };

  filteredEssays = function filteredEssaysWithReadingVersions() {
    const rows = originalFilteredEssays();
    const version = versionFilter.value;
    return version ? rows.filter(essay => hasVersion(essay, version)) : rows;
  };

  activeFilterCount = function activeFilterCountWithReadingVersions() {
    return originalActiveFilterCount() + Number(Boolean(versionFilter.value));
  };

  versionFilter.addEventListener('change', renderLibrary);
  els.clearFilters.addEventListener('click', () => {
    if (!versionFilter.value) return;
    versionFilter.value = '';
    renderLibrary();
  });

  fetch(INDEX_URL, { cache: 'no-cache' })
    .then(response => {
      if (!response.ok) throw new Error(`versions-index.json: ${response.status}`);
      return response.json();
    })
    .then(data => {
      state.readingVersions = data?.articles && typeof data.articles === 'object' ? data.articles : {};
      versionsLoaded = true;
      versionFilter.insertAdjacentHTML('beforeend', Object.entries(VERSION_DEFINITIONS)
        .map(([key, definition]) => `<option value="${key}">${definition.label}</option>`)
        .join(''));
      versionFilter.disabled = false;
      versionFilter.removeAttribute('title');
      renderLibrary();
    })
    .catch(error => {
      console.warn('Reading versions index could not be loaded. Library remains available without version badges.', error);
      state.readingVersions = {};
      versionFilter.value = '';
      versionFilter.disabled = true;
      versionFilter.title = '派生版情報を読み込めませんでした';
      renderLibrary();
    });
})();
