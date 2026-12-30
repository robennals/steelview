import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Fact } from '@/lib/content/types';
import { ComparisonChart } from './comparison-chart';

type Comparison = NonNullable<Fact['comparisons']>[number];

const source = {
  stance: 'supports' as const,
  quote: 'q',
  title: 't',
  url: 'https://example.org/cases',
  publisher: 'Example publisher',
  date: '2024',
};

const fact: Fact = { id: 'cases', sources: [source], body: 'Body.' };

const chart: Comparison = {
  id: 'methods',
  title: 'Cases by method',
  description: 'Each method, split by whether an ID check would reach it.',
  unit: 'count',
  valueLabel: 'Cases',
  sources: [1],
  groupLabel: 'whether an ID check would reach it',
  groups: ['Would reach it', 'Would not'],
  items: [
    { label: 'Impersonation', value: 10, values: [10, 0] },
    { label: 'Absentee fraud', value: 30, values: [0, 30] },
  ],
};

const render = (c: Comparison) => renderToStaticMarkup(createElement(ComparisonChart, { fact, chart: c, sources: [source] }));

test('the breakdown table heads its item column with itemLabel, never "Country"', () => {
  const html = render({ ...chart, itemLabel: 'Method' });
  assert.match(html, /<th scope="col" data-kind="text">Method<\/th>/);
  assert.doesNotMatch(html, /Country/);
});

test('a row with detail opens under itself; its neighbours, and every preview, stay plain', () => {
  const withDetail: Comparison = { ...chart, items: [{ ...chart.items[0], detail: 'Counted by court record' }, chart.items[1]] };
  const html = render({ ...withDetail, groups: undefined, groupLabel: undefined, items: withDetail.items.map(item => ({ ...item, values: undefined })) });
  assert.match(html, /<li data-row="Impersonation"><details class="sv-row-detail"><summary class="sv-bars__row"><span class="sv-bars__label">Impersonation<\/span>/);
  assert.match(html, /<div class="sv-row-detail__body">Counted by court record<\/div>/);
  assert.match(html, /<li class="sv-bars__row" data-row="[^"]+">/);
  assert.equal(html.match(/Select a row for its details/g)?.length, 1);
  const preview = renderToStaticMarkup(createElement(ComparisonChart, { fact, chart: withDetail, sources: [source], preview: { href: '#x' } }));
  assert.doesNotMatch(preview, /<details class="sv-row-detail|sv-row-detail|Counted by court record/);
});

test('the breakdown table prints every detail, and only if a row has one', () => {
  const html = render({ ...chart, items: [{ ...chart.items[0], detail: 'Counted by court record' }, chart.items[1]] });
  assert.match(html, /<th scope="col" data-kind="text">Detail<\/th>/);
  assert.match(html, /<td data-kind="text">Counted by court record<\/td>/);
  assert.doesNotMatch(render(chart), />Detail<\/th>/);
});

test('without itemLabel the item column reads "Category"', () => {
  assert.match(render(chart), /<th scope="col" data-kind="text">Category<\/th>/);
});

test('the breakdown table caption names the grouping', () => {
  assert.match(render(chart), /<caption>Cases by method, by whether an ID check would reach it<\/caption>/);
});

const preview = { href: '/topics/example/facts/cases' };
const renderPreview = (c: Comparison) => renderToStaticMarkup(createElement(ComparisonChart, { fact, chart: c, sources: [source], preview }));

test('a preview drops the group controls, the breakdown table and the note, which stay on the full chart', () => {
  const html = renderPreview({ ...chart, note: 'Shares do not sum to 100%.' });
  assert.doesNotMatch(html, /sv-comparison-controls/);
  assert.doesNotMatch(html, /<table/);
  assert.doesNotMatch(html, /Shares do not sum/);
});

test('a preview is its title and bars: the value label and credit stay on the full chart', () => {
  const html = renderPreview(chart);
  assert.match(html, /href="\/topics\/example\/facts\/cases">Cases by method</);
  assert.doesNotMatch(html, /sv-chart__axis-label/);
  assert.doesNotMatch(html, /sv-chart__credit/);
});

test('a row subtitle is drawn under its label, in the full chart and the preview alike', () => {
  const withSubtitle = { ...chart, items: chart.items.map((item, i) => i === 0 ? { ...item, subtitle: 'Iraq, 2003–2010' } : item) };
  for (const html of [render(withSubtitle), renderPreview(withSubtitle)]) {
    assert.match(html, new RegExp(`<span class="sv-bars__name">${chart.items[0].label}</span><span class="sv-bars__subtitle">Iraq, 2003–2010</span>`));
  }
});

test('a chart subtitle is drawn under the title, in the full chart and the preview alike', () => {
  for (const html of [render({ ...chart, subtitle: 'Since 2001' }), renderPreview({ ...chart, subtitle: 'Since 2001' })]) {
    assert.match(html, /<\/h[23]><p class="sv-chart__subtitle">Since 2001<\/p>/);
  }
});

test('a dense preview keeps every item and states the highlighted one\'s rank', () => {
  const items = Array.from({ length: 32 }, (_, i) => ({ label: i === 16 ? 'United Kingdom' : `Country ${i}`, value: 40 - i, highlight: i === 16 || undefined }));
  const html = renderPreview({ id: 'per-person', title: 'Per person', description: 'd', unit: 'count', valueLabel: 'Per 10,000', sources: [1], items });
  assert.equal(html.match(/class="sv-comparison__column"/g)?.length, 32);
  assert.match(html, /United Kingdom: 24 — 17th of 32/);
});

test('a dense preview names its true highest and lowest items, whatever the authored order', () => {
  const items = Array.from({ length: 14 }, (_, i) => ({ label: `Item ${i}`, value: [73, 147, 20, 159, 3, 6, 50, 40, 30, 25, 60, 70, 80, 90][i] }));
  const html = renderPreview({ id: 'unsorted', title: 'Unsorted', description: 'd', unit: 'count', valueLabel: 'Hours', sources: [1], items });
  // Sorted from highest, so the first column is the largest value.
  assert.match(html, /<li class="sv-comparison__column"><span class="sv-visually-hidden">Item 3: 159<\/span>/);
  assert.doesNotMatch(html, /Highest:/);
});

test('a dense preview with several highlighted items, or negative values, falls back to clamped rows', () => {
  const several = Array.from({ length: 14 }, (_, i) => ({ label: `Item ${i}`, value: i + 1, highlight: i % 2 === 0 || undefined }));
  const negative = Array.from({ length: 14 }, (_, i) => ({ label: `Item ${i}`, value: i - 5 }));
  for (const list of [several, negative]) {
    const html = renderPreview({ id: 'x', title: 'X', description: 'd', unit: 'count', valueLabel: 'v', sources: [1], items: list });
    assert.doesNotMatch(html, /sv-comparison__columns/);
    assert.match(html, /data-compact="true"/);
    assert.doesNotMatch(html, / of 14/);
  }
});

test('About this data names the table the values come from, with or without a note', () => {
  const about = (c: Comparison) => render(c).match(/<details class="sv-chart__methodology">[\s\S]*?<\/details>/)?.[0] ?? '';
  assert.match(about({ ...chart, valuesFrom: 'FBI table 4' }), /<p>Values from FBI table 4\.<\/p>/);
  assert.match(about({ ...chart, note: 'Counts to 2024.', valuesFrom: 'FBI table 4' }), /<p>Counts to 2024\. Values from FBI table 4\.<\/p>/);
});

test('a figure of a million or more is written as prose writes it beside its bar, and in full in the breakdown table', () => {
  const html = render({ ...chart, unit: 'pounds', items: [
    { label: 'Payments', value: 290_000_000, values: [290_000_000, 0] },
    { label: 'Flights', value: 950_000, values: [0, 950_000] },
  ] });
  assert.match(html, />£290m</);
  assert.match(html, />£950,000</);
  assert.match(html, /<td data-kind="number">£290,000,000<\/td>/);
});

test('a reference level is a named line across the rows and a row of the table, never a bar', () => {
  const html = render({ ...chart, groups: undefined, groupLabel: undefined, items: chart.items.map(item => ({ ...item, values: undefined })), reference: { value: 60, label: '60 needed' } });
  assert.match(html, /<span class="sv-bars__reference-label"[^>]*>60 needed<\/span>/);
  assert.equal(html.match(/class="sv-bars__bar"/g)?.length, 2);
  assert.match(html, /<th scope="row" data-kind="text">60 needed<\/th><td data-kind="number">60<\/td>/);
});

test('bars that all make 100% label their parts, not their totals', () => {
  const html = render({ ...chart, unit: 'percent', items: [{ label: 'All', value: 100, values: [40, 60] }, { label: 'Some', value: 100, values: [70, 30] }] });
  assert.doesNotMatch(html, /class="sv-bars__value"/);
  assert.match(html, /<span class="sv-bars__bar-text">40%<\/span>/);
});
