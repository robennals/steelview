import { test } from 'node:test';
import assert from 'node:assert/strict';
import { citedFactIds, citedQuotes, neededClaims, renderMarkdown } from './markdown';
import type { CitationTarget } from './markdown';

// Citations render as links to the fact's page inside this topic, so every
// call names the topic the body belongs to.
const SLUG = 'example';

test('renders paragraphs', async () => {
  assert.equal(await renderMarkdown('Hello there.', SLUG), '<p>Hello there.</p>');
});

test('renders emphasis and links', async () => {
  const html = await renderMarkdown('An *emphasised* [link](https://example.org).', SLUG);
  assert.match(html, /<em>emphasised<\/em>/);
  assert.match(html, /<a href="https:\/\/example\.org">link<\/a>/);
});

test('renders GFM tables', async () => {
  const html = await renderMarkdown('| a | b |\n| - | - |\n| 1 | 2 |', SLUG);
  assert.match(html, /<table>/);
});

test('empty input renders an empty string', async () => {
  assert.equal(await renderMarkdown('', SLUG), '');
  assert.equal(await renderMarkdown('   \n  ', SLUG), '');
});

test('raw HTML in content is escaped to visible text, not executed or dropped', async () => {
  const html = await renderMarkdown('<script>alert(1)</script>', SLUG);
  assert.doesNotMatch(html, /<script>/);
  assert.match(html, /&#x3C;script>|&lt;script>/);
});

test('angle brackets in prose survive to the page', async () => {
  const html = await renderMarkdown('The report named the <Home Office> directly.', SLUG);
  assert.match(html, /Home Office/);
});

test('a chart citation renders as its plain text, with no link or pop-up behind it', async () => {
  const html = await renderMarkdown(
    'Net migration [reached *944,000*](#chart-net-migration-2024/peak) that year.',
    SLUG
  );
  assert.equal(html, '<p>Net migration reached <em>944,000</em> that year.</p>');
});

test('ordinary links and other in-page anchors are left alone', async () => {
  const html = await renderMarkdown(
    'See [the source](https://example.org) and [a crux](#crux-timing).',
    SLUG
  );
  assert.match(html, /href="#crux-timing"/);
  assert.doesNotMatch(html, /sv-cite/);
});

test('a #needed link renders as its plain text, with no link', async () => {
  const html = await renderMarkdown('Some say [integration succeeds at *different* rates](#needed).', SLUG);
  assert.equal(html, '<p>Some say integration succeeds at <em>different</em> rates.</p>');
});

test('a citation can take a footnote marker, once per finding in a paragraph, after its last citation', async () => {
  const keys = new Map<string, number>();
  const citationMarker = (target: CitationTarget) => {
    if (!('quotes' in target) || target.quotes.includes('none')) return undefined;
    const key = target.quotes.join(',');
    if (!keys.has(key)) keys.set(key, keys.size + 1);
    return { key, label: String(keys.get(key)) };
  };
  const html = await renderMarkdown('[One](#quote-a), [two](#quote-a) and [three](#quote-b,c), but [four](#quote-none).\n\nAgain [five](#quote-a).', SLUG, { citationMarker });
  const marker = (key: string, n: number) => `<a href="#${key}" class="sv-source-marker" data-sources="${key}" aria-label="Source ${n}">${n}</a>`;
  assert.equal(html, `<p>One, two${marker('a', 1)} and three${marker('b,c', 2)}, but four.</p>\n<p>Again five${marker('a', 1)}.</p>`);
});

test('a marker is given what a citation names — its quotes, or a chart\'s observation — and the words it links', async () => {
  const seen: Array<[CitationTarget, string]> = [];
  await renderMarkdown('Arrivals [rose *sharply*](#quote-home-office-arrivals,unhcr-arrivals), then [fell](#chart-arrivals/fall).', SLUG, { citationMarker: (target, phrase) => { seen.push([target, phrase]); return undefined; } });
  assert.deepEqual(seen, [[{ quotes: ['home-office-arrivals', 'unhcr-arrivals'] }, 'rose sharply'], [{ chart: 'arrivals', section: 'fall' }, 'fell']]);
});

test('a citation of a chart\'s observation is marked with a link that opens the chart there', async () => {
  const html = await renderMarkdown('Arrivals [fell](#chart-arrivals/fall).', SLUG, { citationMarker: () => ({ key: 'chart:arrivals--fall', label: '1', href: '#arrivals--fall' }) });
  assert.equal(html, '<p>Arrivals fell<a href="#arrivals--fall" class="sv-source-marker" aria-label="Chart 1">1</a>.</p>');
});

test('citedQuotes lists each quote citation in order, with the quotes it names and its words', () => {
  assert.deepEqual(
    citedQuotes('One [a *claim*](#quote-x,y), a [chart](#chart-c/o), [none](#quote-), and [again](#quote-x).'),
    [{ ids: ['x', 'y'], phrase: 'a claim' }, { ids: ['x'], phrase: 'again' }],
  );
  assert.deepEqual(citedQuotes('Write `#quote-x` to cite it.'), []);
});

test('an in-page anchor and an ordinary link stay links beside a citation\'s text', async () => {
  const html = await renderMarkdown(
    'Arrivals [rose *sharply*](#chart-alpha/peak), as [one](#crux-p) and [two](https://example.com) say.',
    SLUG,
  );
  assert.equal(html, '<p>Arrivals rose <em>sharply</em>, as <a href="#crux-p">one</a> and <a href="https://example.com">two</a> say.</p>');
});

test('without footnotes, source footnotes are left out and the prose kept', async () => {
  const html = await renderMarkdown('Arrivals rose. [2](#source-alpha-2) [1](#source-alpha-1)', SLUG, { footnotes: false });
  assert.equal(html, '<p>Arrivals rose.</p>');
});

test('neededClaims lists marked claims as plain text, in order', () => {
  const md = 'First [a *bold* claim](#needed), then [a fact](#chart-alpha) and [another](#needed).';
  assert.deepEqual(neededClaims(md), ['a bold claim', 'another']);
});

test('"#chart-" with no id is not a citation', async () => {
  const html = await renderMarkdown('[nothing](#chart-)', SLUG);
  assert.doesNotMatch(html, /sv-cite/);
});

test('citedFactIds lists the charts a body cites, in order, with repeats', () => {
  const ids = citedFactIds(
    'One [a](#chart-alpha), two [b](#chart-beta), again [c](#chart-alpha), plus [d](#crux-p) and [e](https://example.org).'
  );
  assert.deepEqual(ids, ['alpha', 'beta', 'alpha']);
});

test('citedFactIds ignores a chart anchor that is not a link', () => {
  assert.deepEqual(citedFactIds('Write `#chart-alpha` to cite it.'), []);
  assert.deepEqual(citedFactIds('The text #chart-alpha on its own.'), []);
  assert.deepEqual(citedFactIds(''), []);
});

test('sections wrap their explanation and keep their ids', async () => {
  const body = await renderMarkdown('### Comparison {#alpha--comparison}\n\nMeasured here. [1](#source-alpha-1)', 'example');
  assert.match(body, /<section id="alpha--comparison"/);
  assert.match(body, /class="sv-footnote"/);
  assert.doesNotMatch(body, /\{#alpha/);
});

test('observations and subtleties collapse details and retain targets', async () => {
  const html = await renderMarkdown('## Observations {#alpha--observations}\n\n### A jump {#alpha--jump}\n\nWhy it jumped. [1](#source-alpha-1)\n\n### Another observation\n\nMore detail.\n\n## Subtleties {#alpha--subtleties}\n\n### Caveat {#alpha--caveat}\n\nStill visible.', 'example');
  assert.match(html, /<details id="alpha--jump" class="sv-observation"><summary>A jump<\/summary><div class="sv-observation__body">/);
  assert.match(html, /Why it jumped\. <a href="#source-alpha-1"/);
  assert.equal((html.match(/<details/g) ?? []).length, 3);
  assert.doesNotMatch(html, /<details[^>]*\sopen/);
  assert.match(html, /<details id="alpha--caveat" class="sv-observation"><summary>Caveat<\/summary>/);
});

test('glossary terms render native popovers with distinct targets', async () => {
  const html = await renderMarkdown('[arrivals](#glossary-gross-arrivals) and [net](#glossary-net-migration)', SLUG);
  assert.match(html, /popover="auto" role="dialog"/);
  const targets = [...html.matchAll(/popovertarget="([^"]+)"/g)].map(match => match[1]);
  assert.equal(new Set(targets).size, 2);
  assert.match(html, /before subtracting anyone leaving/);
  await assert.rejects(renderMarkdown('[oops](#glossary-missing)', SLUG), /Unknown glossary term/);
});

test('a table scrolls inside a focusable region named after the heading before it', async () => {
  const html = await renderMarkdown('## Federal laws\n\nIntro.\n\n| a | b |\n| - | - |\n| 1 | 2 |', SLUG);
  assert.match(html, /<div class="sv-prose-table" role="region" tabindex="0" aria-label="Federal laws"><table>/);
});

test('a table with no heading before it is labelled "Table"', async () => {
  const html = await renderMarkdown('| a | b |\n| - | - |\n| 1 | 2 |', SLUG);
  assert.match(html, /<div class="sv-prose-table" role="region" tabindex="0" aria-label="Table"><table>/);
});

test('a table inside an Observations expando is wrapped and named after its summary', async () => {
  const html = await renderMarkdown('## Observations {#alpha--observations}\n\n### The case table {#alpha--cases}\n\n| a | b |\n| - | - |\n| 1 | 2 |', SLUG);
  assert.match(html, /<details id="alpha--cases" class="sv-observation"><summary>The case table<\/summary><div class="sv-observation__body">\s*<div class="sv-prose-table" role="region" tabindex="0" aria-label="The case table"><table>/);
  assert.equal((html.match(/sv-prose-table/g) ?? []).length, 1);
});
