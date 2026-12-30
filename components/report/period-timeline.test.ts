import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { PeriodTimeline, type PeriodRow } from './period-timeline';

const render = (props: Partial<Parameters<typeof PeriodTimeline>[0]> & { rows: PeriodRow[] }) =>
  renderToStaticMarkup(createElement(PeriodTimeline, { title: 'Periods', rowLabel: 'State', ...props }));

const stages: PeriodRow[] = [
  { label: 'United States', periods: [{ from: '1939', label: 'Explore' }, { from: '1942', label: 'Pursue' }, { from: '1945', label: 'Acquire' }] },
  { label: 'South Africa', periods: [{ from: '1969', to: '1991', label: 'Explore' }] },
];

test('an open period runs to the axis end and says so, unless the axis ends on the as-of date', () => {
  const stale = render({ rows: stages, from: '1939', to: '2017-06', asOf: '2026-10-29' });
  assert.match(stale, /<td data-kind="number">No end by Jun 2017<\/td>/);
  assert.match(stale, /Arrowhead: no end date by Jun 2017, where the axis ends/);
  assert.doesNotMatch(stale, /still in force|Ongoing/i);
  const current = render({ rows: stages, from: '1939', to: '2026-10-29', asOf: '2026-10-29' });
  assert.match(current, /<td data-kind="number">Still in force<\/td>/);
  assert.match(current, /Arrowhead: no end date — still in force/);
});

test('every bar reads out its row, label and dates on hover or focus', () => {
  const html = render({ rows: stages, from: '1939', to: '2017-06' });
  assert.match(html, /role="img" tabindex="0" aria-label="United States — Explore: 1939 – no end by Jun 2017" data-region="[^"]+" data-readout="United States — Explore: 1939 – no end by Jun 2017"/);
  assert.match(html, /aria-label="South Africa — Explore: 1969 – 1991"/);
  assert.match(html, /Hover over or tab to a bar/);
});

test('a label is inside its bar, beside it, or left to the legend, readout and table — never on a line of its own', () => {
  const html = render({
    rows: [
      { label: 'Fits', periods: [{ from: '2000', to: '2020', label: 'Long enough' }] },
      { label: 'Beside', periods: [{ from: '2000', to: '2001', label: 'Short' }] },
      { label: 'Hemmed in', periods: [{ from: '2000', to: '2001', label: 'Short' }, { from: '2001', to: '2024', label: 'Next' }] },
    ],
    from: 2000,
    to: 2024,
  });
  assert.doesNotMatch(html, /outside-label/);
  assert.equal(html.match(/class="sv-periods__bar-label"/g)?.length, 2);
  assert.equal(html.match(/class="sv-periods__side-label"/g)?.length, 1);
  // The hemmed-in label is not drawn, but its table row and readout name it.
  assert.match(html, /aria-label="Hemmed in — Short: 2000 – 2001"/);
  assert.match(html, /<th scope="row" data-kind="text">Hemmed in<\/th><td data-kind="text">Short<\/td>/);
});

test('a span under eighteen months gets month ticks', () => {
  const html = render({ rows: [{ label: 'Ceasefire', periods: [{ from: '2026-04-08', to: '2026-07-07', label: 'Ceasefire' }] }], from: '2026-02-28', to: '2026-10-29' });
  assert.match(html, />Mar 2026<\/span>/);
  assert.match(html, />Jul<\/span>/);
});

test('a row\'s summary opens under it with its detail, in the timeline and the table, and only a preview sets it under the row', () => {
  const rows: PeriodRow[] = [
    { label: 'Libya', summary: 'Gave up its program in 2003.', detail: 'Sanctions, then a deal.', periods: [{ from: '1970', to: '2003' }] },
    { label: 'Sweden', summary: 'Joined the treaty.', periods: [{ from: '1945', to: '1968' }, { from: '1970', to: '1972' }] },
  ];
  const html = render({ rows, from: '1945', to: '2010' });
  assert.doesNotMatch(html, /sv-periods__row-summary|sv-periods__table-summary/);
  // A row with only a summary opens too.
  assert.equal(html.match(/<details class="sv-row-detail">/g)?.length, 2);
  assert.match(html, /<div class="sv-row-detail__body"><p class="sv-periods__detail-summary">Gave up its program in 2003\.<\/p><p>Sanctions, then a deal\.<\/p><\/div>/);
  assert.match(html, /Select a row for its details/);
  // The table is one line a period: its rows open to the same words, so they start as buttons.
  assert.match(html, /<th scope="row" data-kind="text"><button type="button" class="sv-fit-table__toggle" aria-expanded="false">Libya<\/button><\/th>/);
  assert.match(html, /<th scope="row" data-kind="text">Sweden<\/th><td data-kind="text">—<\/td><td data-kind="number">1970<\/td>/);

  const preview = render({ rows, from: '1945', to: '2010', preview: { href: '#chart' } });
  assert.match(preview, /<span class="sv-periods__row-summary">Gave up its program in 2003\.<\/span>/);
});
