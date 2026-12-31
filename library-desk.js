(() => {
  'use strict';

  // 一覧の先頭: 新着より先に、自分が残した跡（読みかけ・残った記事）を出す。

  const READING_PREFIX = 'myessays:reading-state:';
  const MARGIN_PREFIX = 'myessays:margin:v1:';
  const KEPT_MINIMUM = 4;
  const KEPT_LIMIT = 3;

  // 読みかけ = 未読了で、読み始めていて、最後に見た時刻が最も新しいもの。
  function pickResume(records) {
    return records
      .filter(({ state }) => !state.completedAt && state.lastLocator && Number(state.lastProgressRatio || 0) >= 0.03)
      .sort((a, b) => String(b.state.lastSeenAt || '').localeCompare(String(a.state.lastSeenAt || '')))[0] || null;
  }

  function pickKept(records) {
    return records
      .filter(({ state }) => Number(state.resonance?.value || 0) >= KEPT_MINIMUM)
      .sort((a, b) => String(b.state.resonance.updatedAt || '').localeCompare(String(a.state.resonance.updatedAt || '')))
      .slice(0, KEPT_LIMIT);
  }

  function remainingMinutes(minutes, ratio) {
    const left = Number(minutes || 0) * (1 - Math.min(1, Math.max(0, Number(ratio || 0))));
    return Math.max(1, Math.round(left));
  }

  function excerptFor(state) {
    return state.lastExcerpt && state.lastExcerptLocator === state.lastLocator ? state.lastExcerpt : '';
  }

  function latestNote(margin, locator) {
    if (locator) return String(margin[locator]?.note || '').trim();
    return Object.values(margin)
      .filter(entry => String(entry?.note || '').trim())
      .sort((a, b) => String(b.updatedAt || '').localeCompare(String(a.updatedAt || '')))[0]?.note?.trim() || '';
  }

  const core = Object.freeze({ pickResume, pickKept, remainingMinutes, excerptFor, latestNote });
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  const host = document.getElementById('libraryDesk');
  const grid = document.getElementById('essayGrid');
  if (!host || !grid) return;

  let pendingResume = null;

  function parse(key) {
    try {
      const value = JSON.parse(localStorage.getItem(key) || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  }

  function records() {
    let essays = [];
    try { essays = state.essays; } catch { return []; }
    return essays.map(essay => ({ essay, state: parse(READING_PREFIX + essay.id) }));
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function link(className, id, onOpen) {
    const node = element('a', className);
    node.href = `#/essay/${encodeURIComponent(id)}`;
    node.addEventListener('click', event => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.button) return;
      event.preventDefault();
      onOpen?.();
      window.MyEssaysRoute.navigateEssay(id);
    });
    return node;
  }

  function resumeCard({ essay, state: reading }) {
    const excerpt = excerptFor(reading);
    const card = link('desk-resume', essay.id, () => { pendingResume = { id: essay.id, locator: reading.lastLocator }; });
    card.append(element('span', 'desk-resume__label', excerpt ? 'ここを読んでいました' : '続きから読む'));
    const quote = element('strong', 'desk-resume__quote');
    quote.append(element('mark', '', excerpt || reading.lastSectionTitle || essay.title));
    card.append(quote);
    const note = latestNote(parse(MARGIN_PREFIX + essay.id), reading.lastLocator);
    if (note) card.append(element('span', 'desk-note', note));
    card.append(element('span', 'desk-resume__title', `${essay.title}　残り${remainingMinutes(essay.metrics?.minutes, reading.lastProgressRatio)}分`));
    return card;
  }

  function keptRow({ essay, state: reading }) {
    const row = link('desk-kept__row', essay.id);
    row.append(element('strong', '', essay.title));
    const value = element('span', 'desk-kept__value', String(reading.resonance.value));
    value.setAttribute('aria-label', `残った度${reading.resonance.value}`);
    row.append(value);
    const note = latestNote(parse(MARGIN_PREFIX + essay.id));
    if (note) row.append(element('span', 'desk-note', note));
    return row;
  }

  function render() {
    const rows = records();
    if (!rows.length) return;
    const resume = pickResume(rows);
    const kept = pickKept(rows);
    host.replaceChildren();
    if (resume) host.append(resumeCard(resume));
    if (kept.length) {
      const section = element('section', 'desk-kept');
      section.append(element('h2', '', '残った記事'), ...kept.map(keptRow));
      host.append(section);
    }
    host.hidden = !resume && !kept.length;
  }

  // 読みかけのカードから開いたときだけ、止まっていた段落まで進める。
  document.addEventListener('myessays:reader-ready', event => {
    const target = pendingResume;
    if (!target || event.detail?.essayId !== target.id) return;
    pendingResume = null;
    window.setTimeout(() => {
      if (window.MyEssaysRoute?.parse?.().articleId !== target.id) return;
      if (window.MyEssaysReadingLocation?.scrollToLocator?.(target.locator, { behavior: 'instant' })) {
        document.querySelector('.reader-v2-resume')?.remove();
      }
    }, 260);
  });

  // 一覧の読み込み完了は aria-busy の変化で分かる。検索や絞り込みでは描き直さない。
  new MutationObserver(render).observe(grid, { attributes: true, attributeFilter: ['aria-busy'] });
  window.addEventListener('hashchange', () => { if (!window.MyEssaysRoute?.parse?.().articleId) window.setTimeout(render, 0); });
  window.addEventListener('pageshow', render);
  render();
})();
