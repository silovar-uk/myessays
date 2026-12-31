const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const margin = require('../reader-margin.js');
const desk = require('../library-desk.js');
const read = file => fs.readFileSync(path.join(__dirname, '..', file), 'utf8');

test('線も書き込みもない段落は保存に残さない', () => {
  const marked = margin.withEntry({}, '1-2', { mark: true, text: '本文' }, 't1');
  assert.deepEqual(marked['1-2'], { mark: true, text: '本文', updatedAt: 't1' });
  assert.deepEqual(margin.withEntry(marked, '1-2', { mark: false }, 't2'), {});
  const noted = margin.withEntry(marked, '1-2', { note: '気づき' }, 't2');
  assert.equal(margin.withEntry(noted, '1-2', { mark: false }, 't3')['1-2'].note, '気づき');
});

test('件数と並び順は段落の位置で決まる', () => {
  assert.deepEqual(margin.summarize({ '1-1': { mark: true, note: 'a' }, '2-1': { mark: true, note: ' ' } }), { marks: 2, notes: 1 });
  assert.deepEqual(['10-1', '2-10', '2-9'].sort(margin.compareLocators), ['2-9', '2-10', '10-1']);
});

test('構造が一致しない章では対訳を推測しない', () => {
  const same = [[], ['P', 'UL', 'P']];
  assert.deepEqual(margin.counterpartIndex('1-2', same, same), { section: 1, index: 1 });
  assert.equal(margin.counterpartIndex('1-2', same, [[], ['P', 'P']]), null);
  assert.equal(margin.counterpartIndex('1-2', same, [[], ['P', 'P', 'P']]), null);
  assert.equal(margin.counterpartIndex('bad', same, same), null);
});

test('読みかけは未読了で最後に見た記事、残った記事は4以上', () => {
  const rows = [
    { essay: { id: 'a' }, state: { lastLocator: '1-1', lastProgressRatio: .4, lastSeenAt: '2026-01-01' } },
    { essay: { id: 'b' }, state: { lastLocator: '1-1', lastProgressRatio: .4, lastSeenAt: '2026-01-03', completedAt: 'x', resonance: { value: 4, updatedAt: '1' } } },
    { essay: { id: 'c' }, state: { lastLocator: '1-1', lastProgressRatio: .01, lastSeenAt: '2026-01-04', resonance: { value: 3, updatedAt: '2' } } }
  ];
  assert.equal(desk.pickResume(rows).essay.id, 'a');
  assert.deepEqual(desk.pickKept(rows).map(row => row.essay.id), ['b']);
  assert.equal(desk.remainingMinutes(12, .5), 6);
  assert.equal(desk.excerptFor({ lastLocator: '2-1', lastExcerpt: '古い文', lastExcerptLocator: '1-1' }), '');
});

test('余白は既存のlocatorを使い、テーマは最後に読み込む', () => {
  const html = read('index.html');
  const source = read('reader-margin.js');
  assert.match(source, /data-reading-locator/);
  assert.doesNotMatch(source, /innerHTML = (?!PEN)/);
  assert.ok(html.indexOf('margin-theme.css') > html.indexOf('aozora-books.css'));
  assert.ok(html.indexOf('reader-margin.js') > html.indexOf('reading-locators.js'));
});
