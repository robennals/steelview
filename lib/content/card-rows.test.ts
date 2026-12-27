import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardComparison, cardFigure, fewerRows } from './card-rows';
import type { ComponentFigure, Fact, FigureOf } from './types';

type Comparison = NonNullable<Fact['comparisons']>[number];

const numbered = (n: number) => Array.from({ length: n }, (_, i) => ({ label: `Row ${i + 1}`, value: n - i }));
const labels = (rows: Array<{ label: string }>) => rows.map(row => row.label);
type BarChart = FigureOf<'barChart'>;
const bars = (extra: Pick<BarChart, 'items' | 'series' | 'style' | 'sort' | 'reference'>): BarChart => ({ kind: 'barChart', id: 'bars', title: 'Bars', description: 'Bars.', sources: [1], valueLabel: 'Value', ...extra });
const itemsOf = (figure: ComponentFigure) => (figure.kind === 'barChart' ? figure.items : []);

test('a long list keeps its key rows and both its ends, in order', () => {
  const kept = fewerRows([1, 2, 3, 4, 5, 6, 7, 8, 9, 10], n => n === 4 || n === 9, 5);
  assert.equal(kept.length, 5);
  for (const n of [1, 4, 9, 10]) assert.ok(kept.includes(n), `${n} is kept`);
  assert.deepEqual(kept, [...kept].sort((a, b) => a - b));
});

test('more key rows than there is room for are themselves spread out, and a short list is untouched', () => {
  assert.deepEqual(fewerRows([1, 2, 3, 4, 5, 6, 7], () => true, 4), [1, 3, 5, 7]);
  assert.deepEqual(fewerRows([1, 2, 3], () => false, 3), [1, 2, 3]);
});

test('a card draws eight bars of a ranking, the picked one among them, and says how many there are', () => {
  const { chart, rows } = cardFigure(bars({ items: numbered(30).reverse(), reference: { value: 5, label: 'Level' } }), ['Row 17']);
  assert.deepEqual(rows, { shown: 8, total: 30 });
  const shown = labels(itemsOf(chart));
  // Ranked before it is cut, so its ends are the largest and the smallest.
  assert.equal(shown[0], 'Row 1');
  assert.equal(shown.at(-1), 'Row 30');
  assert.ok(shown.includes('Row 17'));
});

test('paired bars, which are taller, keep six rows and rank by the first measure', () => {
  const items = numbered(10).reverse().map(({ label, value }) => ({ label, values: { a: value, b: 1 } }));
  const series = [{ key: 'a', label: 'A' }, { key: 'b', label: 'B' }];
  const paired = cardFigure(bars({ items, series, sort: 'value' }));
  assert.deepEqual(paired.rows, { shown: 6, total: 10 });
  assert.equal(itemsOf(paired.chart)[0].label, 'Row 1');
  assert.deepEqual(cardFigure(bars({ items, series, style: 'dumbbell' })).rows, { shown: 8, total: 10 });
});

test('a chart that a card draws as ranked columns, or that is short, keeps every row', () => {
  const chart: Comparison = { id: 'c', title: 'C', description: 'C.', unit: 'count', valueLabel: 'Value', sources: [1], items: numbered(30) };
  assert.equal(cardComparison(chart).chart, chart);
  assert.equal(cardComparison({ ...chart, reference: { value: 5, label: 'Level' } }).rows?.shown, 8);
  assert.equal(cardFigure(bars({ items: numbered(30) })).rows, undefined);
  assert.equal(cardFigure(bars({ items: numbered(5) })).rows, undefined);
});

test('a chart that switches between groups is cut within the group its card shows', () => {
  const estimates = ['x', 'y'].flatMap(group => numbered(group === 'x' ? 3 : 12).map(({ label, value }) => ({ label, estimate: value, group, sources: [1] })));
  const { chart, rows } = cardFigure({ kind: 'estimateRange', id: 'e', title: 'E', description: 'E.', sources: [1], valueLabel: 'V', switchGroups: true, defaultGroup: 'y', estimates });
  assert.deepEqual(rows, { shown: 8, total: 12 });
  assert.ok(chart.kind === 'estimateRange' && chart.estimates.every(e => e.group === 'y'));
});
