(() => {
  'use strict';

  // 一覧の並び: ふだんは最近追加した記事が先頭。
  // 検索・絞り込み・状態タブを使っている間は、操作欄を先頭に戻して結果をその下に続ける。

  function latestFirst({ searching, filtered, status }) {
    return !searching && !filtered && status === 'all';
  }

  if (typeof module !== 'undefined' && module.exports) module.exports = { latestFirst };
  if (typeof document === 'undefined') return;

  const shell = document.getElementById('libraryView');
  const search = document.getElementById('searchControl');
  const clear = document.getElementById('clearFilters');
  const input = document.getElementById('searchInput');
  if (!shell || !search || !clear || !input) return;

  function current() {
    return latestFirst({
      searching: search.classList.contains('is-open') || Boolean(input.value.trim()),
      filtered: !clear.hidden,
      status: shell.querySelector('.reading-status-tab.is-active')?.dataset.readingFilter || 'all'
    });
  }

  function sync() {
    const next = current();
    if (next === shell.classList.contains('is-latest-first')) return;
    // 並べ替えても、いま触っている操作欄が指の下から動かないようにする。
    const before = search.getBoundingClientRect().top;
    shell.classList.toggle('is-latest-first', next);
    const delta = search.getBoundingClientRect().top - before;
    if (!shell.hidden && window.scrollY > 0 && delta) window.scrollBy({ top: delta, behavior: 'instant' });
  }

  const observer = new MutationObserver(sync);
  observer.observe(shell, { subtree: true, attributes: true, attributeFilter: ['class', 'hidden'] });
  input.addEventListener('input', sync);
  sync();
})();
