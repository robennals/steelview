import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { ChartTable, countWords, fitColumns, type ChartTableProps } from './chart-table';

const render = (props: Partial<ChartTableProps>) =>
  renderToStaticMarkup(createElement(ChartTable, {
    caption: 'Cases',
    columns: [{ key: 'name', label: 'State' }, { key: 'what', label: 'What', kind: 'text' }, { key: 'year', label: 'Year' }],
    rows: [{ key: 'a', name: 'Libya', cells: ['Gave up its program', '2003'] }],
    ...props,
  }));

test('a column drops while the table is wider than its box, down to the name and one more', () => {
  assert.equal(fitColumns({ tableWidth: 500, boxWidth: 358, shown: 5 }), 4);
  assert.equal(fitColumns({ tableWidth: 359, boxWidth: 358, shown: 5 }), 5, 'a pixel of rounding is not overflow');
  assert.equal(fitColumns({ tableWidth: 358, boxWidth: 358, shown: 5 }), 5);
  assert.equal(fitColumns({ tableWidth: 900, boxWidth: 358, shown: 2 }), 2);
});

test('a count that starts a sentence is a word up to nine', () => {
  assert.equal(countWords(1), 'One');
  assert.equal(countWords(9), 'Nine');
  assert.equal(countWords(12), '12');
});

test('text cells are marked to be cut and numbers to keep their width; the name is a row header', () => {
  const html = render({});
  assert.match(html, /<th scope="col" data-kind="text">State<\/th><th scope="col" data-kind="text">What<\/th><th scope="col" data-kind="number">Year<\/th>/);
  assert.match(html, /<tr data-table-row="a"><th scope="row" data-kind="text">Libya<\/th><td data-kind="text">Gave up its program<\/td><td data-kind="number">2003<\/td><\/tr>/);
  // Nothing is measured on the server, so no row opens and no hint is shown.
  assert.doesNotMatch(html, /sv-fit-table__toggle|sv-row-detail__hint/);
});

test('a row with a detail is a button from the start, closed, and the hint says rows open', () => {
  const html = render({ rows: [{ key: 'a', name: 'Libya', cells: ['Gave up', '2003'], detail: 'Sanctions, then a deal.' }] });
  assert.match(html, /<button type="button" class="sv-fit-table__toggle" aria-expanded="false">Libya<\/button>/);
  assert.match(html, /<p class="sv-row-detail__hint" id="[^"]+">Select a row to read it in full<\/p>/);
  assert.match(html, /<table class="sv-chart__table sv-fit-table" aria-describedby="[^"]+-hint" data-rows-open="true">/);
  assert.doesNotMatch(html, /Sanctions, then a deal/);
});

test('the naming column may sit anywhere, and a short row runs its last cell across the rest', () => {
  const html = render({
    nameColumn: 1,
    columns: [{ key: 'year', label: 'Year' }, { key: 'name', label: 'State' }, { key: 'a', label: 'A' }, { key: 'b', label: 'B' }],
    rows: [{ key: 'a', name: 'Libya', cells: ['2003', 'Not measured'] }],
  });
  assert.match(html, /<td data-kind="number">2003<\/td><th scope="row" data-kind="text">Libya<\/th><td data-kind="text" colSpan="2">Not measured<\/td>/);
});

test('a row keeps its own attributes, and a cell its own', () => {
  const html = render({ rows: [{ key: 'a', name: 'Libya', cells: ['x', '2003'], props: { 'data-highlight': true }, cellProps: [undefined, { 'data-missing': 'true' }] }] });
  assert.match(html, /<tr data-highlight="true" data-table-row="a">/);
  assert.match(html, /<td data-kind="number" data-missing="true">2003<\/td>/);
});
