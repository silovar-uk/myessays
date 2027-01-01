// 一覧のカードを描く純粋な関数。ブラウザ（app.js）と scripts/build-library-data.mjs が同じものを使い、
// index.html に書き込んだ新着と、読み込み後の新着を同じ見た目にする。
(root => {
  'use strict';

  const VERSION_BADGES = {
    'en-mix': { label: 'English Mix', badge: 'EN MIX' },
    'es-mix': { label: 'Español Mix', badge: 'ES MIX' }
  };
  const LATEST_COUNT = 4;

  const escapeHtml = (value = '') => String(value ?? '').replace(/[&<>'"]/g, c =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', "'": '&#39;', '"': '&quot;' }[c]));
  const formatDate = (value = '') => String(value || '').split('-').join('.');
  const isRevised = essay => Boolean(essay.updated && essay.created && String(essay.updated) > String(essay.created));
  const essayHref = id => `#/essay/${encodeURIComponent(id)}`;
  const tagsHtml = (tags, limit) => (tags || []).slice(0, limit).map(tag => `<span>#${escapeHtml(tag)}</span>`).join('');

  function latestEssays(essays) {
    const newest = [...essays].sort((a, b) =>
      String(b.created || '').localeCompare(String(a.created || ''))
        || String(b.updated || '').localeCompare(String(a.updated || '')));
    // 改訂記事は、4番目に新しい記事より古くならない間だけ新着に1本入れる。
    const threshold = String((newest[LATEST_COUNT - 1] || newest[newest.length - 1])?.created || '');
    const revised = essays.filter(isRevised).sort((a, b) =>
      String(b.updated).localeCompare(String(a.updated))
        || String(b.created).localeCompare(String(a.created)))[0];
    const picked = newest.slice(0, LATEST_COUNT);
    if (revised && String(revised.updated) >= threshold && !picked.includes(revised)) picked[picked.length - 1] = revised;
    const shownDate = essay => String(isRevised(essay) ? essay.updated : essay.created || '');
    return picked.sort((a, b) => shownDate(b).localeCompare(shownDate(a)));
  }

  // 長い題名を特大のまま置くと画面を占領するため、字数で3段階に分ける。半角は0.5字と数える。
  function titleSize(title = '') {
    const length = [...String(title)].reduce((sum, c) => sum + (/[\x20-\x7e]/.test(c) ? .5 : 1), 0);
    return length <= 24 ? 'short' : length <= 36 ? 'medium' : 'long';
  }

  // 大きな題名が「な／ぜ」のように割れないよう、折ってよい位置を <wbr> で示す（CSS側は keep-all）。
  // 句読点や閉じかっこの後と、ひらがなから漢字・カタカナ・開きかっこへ変わる所を文節の切れ目とみなす。
  function titleHtml(title = '') {
    return String(title)
      .split(/(?<=[、。？！：―])(?![、。？！：―」』）])|(?<=[ぁ-ん」』）])(?<!(?:^|[^ぁ-ん])[おご])(?=[^ぁ-ん、。？！：―ー」』）\s])/u)
      .map(escapeHtml).join('<wbr>');
  }

  function versionBadges(versions = []) {
    const badges = versions.filter(key => VERSION_BADGES[key]).map(key => {
      const { label, badge } = VERSION_BADGES[key];
      return `<span class="reading-version-badge" aria-label="${label}版あり" title="${label}版あり">${badge}</span>`;
    }).join('');
    return badges && `<span class="reading-version-badges">${badges}</span>`;
  }

  function featuredCard(essay, { lead = false, versions = essay.versions } = {}) {
    return `
      <a class="featured-card${lead ? ' is-lead' : ''}" href="${essayHref(essay.id)}" data-id="${escapeHtml(essay.id)}" data-title-size="${titleSize(essay.title)}">
        <div class="featured-meta"><span class="featured-date">${isRevised(essay) ? `改訂 ${formatDate(essay.updated)}` : formatDate(essay.created)}</span><span class="featured-type">${escapeHtml(essay.type || 'Essay')}</span>${versionBadges(versions)}</div>
        <h2>${titleHtml(essay.title)}</h2>
        <p class="featured-abstract">${escapeHtml(essay.abstract || '')}</p>
        <div class="featured-footer"><div class="mini-tags">${tagsHtml(essay.tags, 3)}</div></div>
      </a>`;
  }

  function latestSection(essays, { versionsOf = essay => essay.versions } = {}) {
    if (!essays.length) return '';
    return `
    <section class="library-section latest-section">
      <div class="section-heading"><strong>新着</strong><span>最近追加・改訂した記事</span></div>
      <div class="featured-grid">${essays.map((essay, index) => featuredCard(essay, { lead: index === 0, versions: versionsOf(essay) })).join('')}
      </div>
    </section>`;
  }

  function archiveRow(essay, { dateKey = 'created' } = {}) {
    return `
      <a class="archive-row" href="${essayHref(essay.id)}" data-id="${escapeHtml(essay.id)}">
        <div class="archive-main"><h2>${escapeHtml(essay.title)}</h2></div>
        <div class="archive-meta"><span class="archive-date">${formatDate(essay[dateKey] || essay.created)}</span><div class="mini-tags">${tagsHtml(essay.tags, 2)}</div></div>
      </a>`;
  }

  // dateKey が null のとき（タイトル順）は月で区切らない。
  function archiveRows(essays, { dateKey = 'created' } = {}) {
    if (!dateKey) return essays.map(essay => archiveRow(essay)).join('');
    const groups = [];
    for (const essay of essays) {
      const month = String(essay[dateKey] || essay.created || '').slice(0, 7);
      if (groups.at(-1)?.month !== month) groups.push({ month, essays: [] });
      groups.at(-1).essays.push(essay);
    }
    return groups.map(group => {
      const [year, month] = group.month.split('-');
      const label = month ? `${year}年${Number(month)}月` : '日付なし';
      return `<div class="archive-month"><p class="archive-month-label">${label}</p>${group.essays.map(essay => archiveRow(essay, { dateKey })).join('')}</div>`;
    }).join('');
  }

  const api = { VERSION_BADGES, latestEssays, titleSize, titleHtml, latestSection, archiveRows };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.MyEssaysLibraryCards = api;
})(typeof window !== 'undefined' ? window : globalThis);
