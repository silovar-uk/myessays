const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');

test('Library first view stays compact on desktop', () => {
  const css = read('ui-enhancements.css');

  assert.match(css, /Library first-view density/);
  assert.match(css, /\.library-shell\s*\{[\s\S]*?padding-top:\s*30px/);
  assert.match(css, /\.hero\s*\{[\s\S]*?margin-bottom:\s*14px/);
  assert.match(css, /\.reading-launcher\s*\{[\s\S]*?padding:\s*8px/);
  assert.match(css, /\.reading-launcher-label\s*\{[\s\S]*?display:\s*none/);
  assert.match(css, /\.discovery-button\s*\{[\s\S]*?min-height:\s*42px/);
});

test('Mobile discovery actions remain one compact row', () => {
  const css = read('ui-enhancements.css');
  const compactBlock = css.slice(css.lastIndexOf('/* Library first-view density'));

  assert.match(compactBlock, /@media \(max-width:\s*760px\)[\s\S]*?grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(compactBlock, /@media \(max-width:\s*460px\)[\s\S]*?grid-template-columns:\s*repeat\(3,\s*minmax\(0,\s*1fr\)\)/);
  assert.match(compactBlock, /@media \(max-width:\s*460px\)[\s\S]*?\.eyebrow\s*\{[\s\S]*?display:\s*none/);
});

test('Density stylesheet cache token is current', () => {
  const html = read('index.html');
  assert.match(html, /ui-enhancements\.css\?v=20261030-lazy-catalog-1/);
});

const cards = require('../library-cards.js');
const essay = (id, created, updated = created, extra = {}) => ({ id, title: id, created, updated, tags: [], ...extra });
const ids = items => cards.latestEssays(items).map(item => item.id);

test('The newest essay leads and a recent revision keeps one of the four places', () => {
  const items = [
    essay('revised', '2026-09-30', '2026-10-14'),
    essay('a', '2026-10-15'), essay('b', '2026-10-14'),
    essay('c', '2026-10-14'), essay('d', '2026-10-14')
  ];
  assert.equal(ids(items).length, 4);
  assert.equal(ids(items)[0], 'a');
  assert.ok(ids(items).includes('revised'));
  const later = [...items, ...['w', 'x', 'y', 'z'].map(id => essay(id, '2026-10-16'))];
  assert.ok(!ids(later).includes('revised'), 'an old revision returns to the archive');
});

test('A revised essay keeps its reading-version badge', () => {
  const html = cards.latestSection([essay('r', '2026-09-30', '2026-10-14', { versions: ['en-mix'] })]);
  assert.match(html, /改訂 2026\.10\.14/);
  assert.match(html, /EN MIX/);
});

test('Card titles are escaped and only break between phrases', () => {
  assert.equal(cards.titleHtml('野々村真は、なぜスターの「星」か？'), '野々村真は、<wbr>なぜ<wbr>スターの<wbr>「星」か？');
  assert.equal(cards.titleHtml('<b>お金'), '&lt;b&gt;お金');
  const { essays } = JSON.parse(read('data/catalog.json'));
  for (const item of essays) assert.doesNotMatch(cards.titleHtml(item.title), /^<wbr>|<wbr><wbr>|<wbr>$/, item.id);
});

test('index.html ships the same latest essays as the catalog', () => {
  const { essays } = JSON.parse(read('data/catalog.json'));
  const slot = read('index.html').match(/<!-- latest:start -->([\s\S]*?)<!-- latest:end -->/);
  assert.ok(slot, 'index.html needs the latest slot');
  assert.equal(slot[1].trim(), cards.latestSection(cards.latestEssays(essays)).trim());
});

test('Random reading draws from every matching essay, not only rendered cards', () => {
  const ui = read('ui-enhancements.js');
  assert.match(ui, /function candidateEssayIds[\s\S]*?filteredEssays\(\)/);
  assert.doesNotMatch(ui, /visibleEssayIds/);
});
