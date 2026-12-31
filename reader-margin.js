(() => {
  'use strict';

  // 余白: 段落ごとの対訳・線・書き込み。
  // 段落の座標は reading-locators.js の locator だけを使い、独自の位置管理は持たない。
  // locator は日本語正本の座標なので、線と書き込みは JA / EN MIX / ES MIX で共有される。

  const PREFIX = 'myessays:margin:v1:';
  const HIGHLIGHT = 'margin-mark';
  const WIDE_QUERY = '(min-width: 1240px)';
  const BLOCKS = ':scope > :is(p, ul, ol, blockquote).reader-locator-block[data-reading-locator]:not(.reader-locator-repeat):not(.reference-block):not(.notes-block)';
  const LANGUAGE_NAMES = { ja: '日本語', 'en-mix': 'English Mix', 'es-mix': 'Español Mix' };
  const SAVE_FAILED = '保存できませんでした。ブラウザの保存領域を確認してください。';

  function safeParse(raw) {
    try {
      const value = JSON.parse(raw || '{}');
      return value && typeof value === 'object' && !Array.isArray(value) ? value : {};
    } catch { return {}; }
  }

  function clean(value) {
    return String(value || '').replace(/\s+/g, ' ').trim();
  }

  // 線も書き込みもなくなった段落は保存しない。
  function withEntry(entries, locator, patch, now) {
    const next = { ...entries };
    const entry = { ...(entries[locator] || {}), ...patch, updatedAt: now };
    if (!entry.mark && !clean(entry.note)) delete next[locator];
    else next[locator] = entry;
    return next;
  }

  function compareLocators(a, b) {
    const [as, ai] = String(a).split('-').map(Number);
    const [bs, bi] = String(b).split('-').map(Number);
    return (as - bs) || (ai - bi);
  }

  function summarize(entries) {
    const values = Object.values(entries || {});
    return {
      marks: values.filter(entry => entry?.mark).length,
      notes: values.filter(entry => clean(entry?.note)).length
    };
  }

  // 章ごとの段落数と種類が一致するときだけ対訳を返す。推測した段落は見せない。
  function counterpartIndex(locator, sourceTypes, targetTypes) {
    const match = String(locator || '').match(/^(\d+)-(\d+)$/);
    if (!match) return null;
    const section = Number(match[1]);
    const index = Number(match[2]) - 1;
    const source = sourceTypes[section];
    const target = targetTypes[section];
    if (!source || !target || source.length !== target.length) return null;
    if (source.some((type, i) => type !== target[i]) || !target[index]) return null;
    return { section, index };
  }

  const core = Object.freeze({ PREFIX, withEntry, compareLocators, summarize, counterpartIndex, safeParse });
  if (typeof module !== 'undefined' && module.exports) module.exports = core;
  if (typeof document === 'undefined') return;

  const content = document.getElementById('readerContent');
  if (!content) return;

  const wide = window.matchMedia(WIDE_QUERY);
  let essayId = '';
  let openLocator = '';
  let excerptTimer = 0;

  const versions = () => window.MyEssaysReaderVersions;
  const locators = () => window.MyEssaysReadingLocators;
  const currentId = () => window.MyEssaysRoute?.parse?.().articleId || '';
  const currentVersion = () => versions()?.currentVersion?.() || 'ja';

  function read(id = essayId) {
    if (!id) return {};
    try { return safeParse(localStorage.getItem(PREFIX + id)); }
    catch { return {}; }
  }

  function write(id, entries) {
    try {
      if (Object.keys(entries).length) localStorage.setItem(PREFIX + id, JSON.stringify(entries));
      else localStorage.removeItem(PREFIX + id);
      return true;
    } catch { return false; }
  }

  function update(locator, patch) {
    const text = clean(locators()?.canonicalText?.(locator, essayId)).slice(0, 160);
    const ok = write(essayId, withEntry(read(), locator, { text, ...patch }, new Date().toISOString()));
    syncSummary();
    if (ok) document.dispatchEvent(new CustomEvent('myessays:margin-changed', { detail: { essayId } }));
    return ok;
  }

  function blocks() {
    return [...content.querySelectorAll(BLOCKS)];
  }

  function element(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function button(className, text, onClick) {
    const node = element('button', className, text);
    node.type = 'button';
    node.addEventListener('click', onClick);
    return node;
  }

  const PEN = '<svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" aria-hidden="true"><path d="M3 17l1-4L14 3l3 3L7 16z"/></svg>';

  /* 線 */

  function paintMarks() {
    const entries = read();
    const marked = blocks().filter(block => entries[block.dataset.readingLocator]?.mark);
    const native = Boolean(window.CSS?.highlights && window.Highlight);
    blocks().forEach(block => block.classList.toggle('is-margin-marked', !native && marked.includes(block)));
    if (!native) return;
    if (!marked.length) { CSS.highlights.delete(HIGHLIGHT); return; }
    CSS.highlights.set(HIGHLIGHT, new Highlight(...marked.map(block => {
      const range = document.createRange();
      range.selectNodeContents(block);
      return range;
    })));
  }

  /* 対訳 */

  async function counterpart(locator) {
    const api = versions();
    const pair = window.MyEssaysPairIdentity;
    const id = essayId;
    const from = currentVersion();
    if (!api?.rootForVersion || !pair?.locatorSections) return null;
    let to = 'ja';
    if (from === 'ja') {
      const available = await api.availableVersions(id);
      to = available.includes('en-mix') ? 'en-mix' : available[0];
      if (!to) return null;
    }
    const [canonical, target] = await Promise.all([api.rootForVersion(id, 'ja'), api.rootForVersion(id, to)]);
    if (!canonical || !target) return { version: to, text: '' };
    const sections = root => pair.locatorSections(root).map(section => section.blocks);
    const types = list => list.map(items => items.map(item => item.tagName));
    const targetSections = sections(target);
    const hit = counterpartIndex(locator, types(sections(canonical)), types(targetSections));
    return { version: to, text: hit ? pair.textOf(targetSections[hit.section][hit.index]) : '' };
  }

  async function fillCounterpart(host, locator) {
    const id = essayId;
    let result = null;
    try { result = await counterpart(locator); } catch { result = null; }
    if (!host.isConnected || id !== essayId) return;
    host.replaceChildren();
    if (!result) { host.hidden = true; return; }
    host.hidden = false;
    host.append(element('strong', '', LANGUAGE_NAMES[result.version] || ''));
    host.append(element('div', 'margin-counterpart__text', result.text || '段落の数が日本語版と違うため、対応する段落を示せません。'));
    layoutWide();
  }

  /* 段落ごとの余白 */

  function buildPanel(locator) {
    const entry = read()[locator] || {};
    const panel = element('div', 'margin-panel');
    panel.setAttribute('role', 'group');
    panel.setAttribute('aria-label', 'この段落の余白');

    const translated = element('div', 'margin-counterpart');
    translated.hidden = true;

    const label = element('label', 'margin-field');
    label.append(element('span', '', '余白に書く'));
    const input = element('textarea', 'margin-input');
    input.rows = 2;
    input.value = entry.note || '';
    label.append(input);
    const status = element('span', 'margin-status');
    status.setAttribute('role', 'status');
    const fit = () => { input.style.height = 'auto'; input.style.height = `${input.scrollHeight + 2}px`; };
    input.addEventListener('input', () => {
      fit();
      status.textContent = update(locator, { note: input.value }) ? '' : SAVE_FAILED;
    });
    input.addEventListener('keydown', event => {
      event.stopPropagation();
      if (event.key === 'Escape') { event.preventDefault(); toggle(locator, { focusButton: true }); }
    });

    const mark = button('margin-mark', '', () => {
      const next = !read()[locator]?.mark;
      status.textContent = update(locator, { mark: next }) ? '' : SAVE_FAILED;
      syncMark();
      paintMarks();
    });
    const syncMark = () => {
      const on = Boolean(read()[locator]?.mark);
      mark.textContent = on ? '線を消す' : '線を引く';
      mark.setAttribute('aria-pressed', String(on));
    };
    syncMark();

    const actions = element('div', 'margin-actions');
    actions.append(mark, button('margin-close', '閉じる', () => toggle(locator, { focusButton: true })));
    panel.append(translated, label, status, actions);
    requestAnimationFrame(() => { fit(); layoutWide(); });
    fillCounterpart(translated, locator);
    return panel;
  }

  function renderSlot(block) {
    const locator = block.dataset.readingLocator;
    const entry = read()[locator] || {};
    const open = openLocator === locator;
    const tool = block.previousElementSibling;
    const slot = block.nextElementSibling;
    const pen = tool.querySelector('.margin-pen');
    pen.setAttribute('aria-expanded', String(open));
    pen.classList.toggle('has-entry', Boolean(entry.mark || clean(entry.note)));
    tool.querySelector('.margin-aside')?.remove();
    slot.replaceChildren();
    const note = clean(entry.note);
    if (!open && !note) return;
    const body = open ? buildPanel(locator) : element('div', 'margin-note', entry.note);
    if (wide.matches) {
      const aside = element('div', `margin-aside${open ? ' is-open' : ''}`);
      aside.append(body);
      tool.append(aside);
    } else {
      slot.append(body);
    }
  }

  // PCでは余白どうしが重ならないよう、上から順に送る。開いているパネルは前面に出す。
  function layoutWide() {
    if (!wide.matches) return;
    let bottom = -Infinity;
    content.querySelectorAll('.margin-aside').forEach(aside => {
      aside.style.top = '0px';
      const rect = aside.getBoundingClientRect();
      const shift = Math.max(0, bottom - rect.top);
      aside.style.top = `${shift}px`;
      if (!aside.classList.contains('is-open')) bottom = rect.top + shift + rect.height + 12;
    });
  }

  function toggle(locator, { focusButton = false } = {}) {
    const previous = openLocator;
    openLocator = previous === locator ? '' : locator;
    blocks()
      .filter(block => [previous, locator].includes(block.dataset.readingLocator))
      .forEach(renderSlot);
    layoutWide();
    if (focusButton) content.querySelector(`[data-margin-for="${locator}"] .margin-pen`)?.focus({ preventScroll: true });
  }

  function mount() {
    const id = currentId();
    if (!id || !content.querySelector('.reader-locator-block')) return;
    if (id !== essayId) { essayId = id; openLocator = ''; }
    blocks().forEach(block => {
      const locator = block.dataset.readingLocator;
      if (block.previousElementSibling?.dataset?.marginFor !== locator) {
        const tool = element('div', 'margin-tool');
        tool.dataset.marginFor = locator;
        const pen = button('margin-pen', '', () => toggle(locator));
        pen.innerHTML = PEN;
        pen.setAttribute('aria-label', '余白をひらく（対訳・線・書き込み）');
        tool.append(pen);
        block.before(tool);
        block.after(element('div', 'margin-slot'));
      }
      renderSlot(block);
    });
    paintMarks();
    layoutWide();
    syncSummary();
  }

  /* この記事に残したもの */

  function jumpTo(locator) {
    dialog().close();
    window.MyEssaysReadingLocation?.scrollToLocator?.(locator, { behavior: 'instant' });
  }

  function dialog() {
    let node = document.getElementById('marginDialog');
    if (node) return node;
    node = element('dialog', 'margin-dialog');
    node.id = 'marginDialog';
    node.setAttribute('aria-labelledby', 'marginDialogTitle');
    const head = element('div', 'margin-dialog__head');
    const title = element('h2', '', 'この記事に残したもの');
    title.id = 'marginDialogTitle';
    head.append(title, button('margin-dialog__close', '閉じる', () => node.close()));
    node.append(head, element('div', 'margin-dialog__list'));
    node.addEventListener('click', event => { if (event.target === node) node.close(); });
    document.body.append(node);
    return node;
  }

  function openSummary() {
    const node = dialog();
    const entries = read();
    node.querySelector('.margin-dialog__list').replaceChildren(
      ...Object.keys(entries).sort(compareLocators).map(locator => {
        const entry = entries[locator];
        const item = button('margin-dialog__item', '', () => jumpTo(locator));
        const quote = element('span', 'margin-dialog__quote', entry.text || '');
        quote.classList.toggle('is-marked', Boolean(entry.mark));
        item.append(quote);
        if (clean(entry.note)) item.append(element('span', 'margin-dialog__note', entry.note));
        return item;
      })
    );
    node.showModal();
  }

  function syncSummary() {
    const inner = document.querySelector('.reader-mode-shell__inner');
    if (!inner) return;
    let node = inner.querySelector('.margin-summary');
    if (!node) {
      node = button('margin-summary', '', openSummary);
      inner.append(node);
    }
    const { marks, notes } = summarize(read());
    node.hidden = marks + notes === 0;
    node.textContent = [marks ? `線${marks}` : '', notes ? `書込${notes}` : ''].filter(Boolean).join(' ');
    node.setAttribute('aria-label', `この記事に残したもの。線${marks}、書き込み${notes}`);
  }

  /* 一覧に出す「止まっている一文」 */

  function rememberExcerpt(event) {
    const { essayId: id, locator } = event.detail || {};
    window.clearTimeout(excerptTimer);
    if (!id || !locator) return;
    excerptTimer = window.setTimeout(() => {
      const text = clean(locators()?.canonicalText?.(locator, id));
      if (!text || id !== currentId()) return;
      const sentence = (text.match(/^.*?[。？！?!]/) || [text])[0].slice(0, 90);
      window.MyEssaysReadingState?.merge?.(id, { lastExcerpt: sentence, lastExcerptLocator: locator });
    }, 900);
  }

  window.MyEssaysMargin = Object.freeze({ entries: read, mount, toggle, openSummary });

  // locator の付け直し直後に同期で差し込む。言語切替後の目線復元より先に高さを確定させる。
  document.addEventListener('myessays:semantic-locators-ready', mount);
  document.addEventListener('myessays:reader-ready', mount);
  document.addEventListener('myessays:reader-mode-shell-ready', syncSummary);
  document.addEventListener('myessays:reading-location-changed', rememberExcerpt);
  wide.addEventListener('change', mount);
  window.addEventListener('resize', layoutWide);
  window.addEventListener('hashchange', () => {
    if (currentId() !== essayId) { openLocator = ''; document.getElementById('marginDialog')?.close(); }
  });
})();
