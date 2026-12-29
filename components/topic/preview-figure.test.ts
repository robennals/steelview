import { test } from 'node:test';
import assert from 'node:assert/strict';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { figureExamplesFact } from '@/lib/content/__fixtures__/figure-examples';
import { figureContext } from '@/lib/content/figure-props';
import { isComponentFigure, type ComponentFigure, type Fact } from '@/lib/content/types';
import { PreviewFigure } from './fact-figures';

const href = '/topics/example/facts/figure-examples';
const base = figureExamplesFact();

function figure(id: string, of: Fact = base): ComponentFigure {
  const found = of.figures!.find((f): f is ComponentFigure => isComponentFigure(f) && f.id === id);
  assert.ok(found, id);
  return found;
}

function preview(id: string, of: Fact = base): string {
  return renderToStaticMarkup(createElement(PreviewFigure, { figure: figure(id, of), context: figureContext(of, '2026-10-29'), preview: { href } }));
}

/** The fixture with figure `id` replaced by `change(figure)`, for a longer variant of a fixture figure. */
function variant(id: string, change: (f: ComponentFigure) => ComponentFigure): Fact {
  return { ...base, figures: base.figures!.map(f => (isComponentFigure(f) && f.id === id ? change(f) : f)) };
}

/**
 * What every preview is: a figure marked data-preview, its title as an h3
 * linking to the full figure, and the graph — no description, Graph/Table
 * switch, source line, Observations or About this data.
 */
function assertCompact(html: string, id: string, title: string) {
  assert.match(html, new RegExp(`^<figure class="sv-chart sv-report[^"]*" id="figure-examples--chart-${id}" data-preview="true">`));
  assert.ok(html.includes(`<h3 class="sv-graph-heading"><a href="${href}">${title}</a></h3>`), html.slice(0, 400));
  assert.doesNotMatch(html, /sv-chart__desc|sv-chart__view-controls|sv-chart__credit|sv-chart__methodology|About this data|<noscript/);
}

test('a figure preview draws its subtitle under the title', () => {
  const html = preview('wa-by-race', variant('wa-by-race', f => ({ ...f, subtitle: 'Washington, 2020' })));
  assert.match(html, /<\/h3><p class="sv-chart__subtitle">Washington, 2020<\/p>/);
});

test('a bar chart preview is its title and every bar, with no axis', () => {
  const html = preview('wa-by-race');
  assertCompact(html, 'wa-by-race', 'Mail ballots rejected in Washington, by race, 2020');
  assert.equal(html.match(/class="sv-bars__row"/g)?.length, 5);
  assert.doesNotMatch(html, /sv-bars__axis|sv-chart__axis-label/);
  assert.doesNotMatch(html, /data-compact/);
});

test('a long bar chart preview clamps its rows, and past twelve becomes ranked columns stating the highlight\'s rank', () => {
  const nine = preview('wa-by-race', variant('wa-by-race', f => (f.kind === 'barChart' ? { ...f, items: Array.from({ length: 9 }, (_, i) => ({ label: `Group ${i}`, value: i + 1 })) } : f)));
  assert.match(nine, /class="sv-bars"[^>]*data-compact="true"/);
  assert.equal(nine.match(/class="sv-bars__row"/g)?.length, 9);
  const items = Array.from({ length: 32 }, (_, i) => ({ label: i === 16 ? 'United Kingdom' : `Country ${i}`, value: 40 - i, highlight: i === 16 || undefined }));
  const dense = preview('wa-by-race', variant('wa-by-race', f => (f.kind === 'barChart' ? { ...f, format: { unit: 'number' }, items } : f)));
  assert.equal(dense.match(/class="sv-comparison__column"/g)?.length, 32);
  assert.match(dense, /United Kingdom: 24 — 17th of 32/);
});

test('a qualified bar chart preview keeps each bar\'s end mark and printed qualifier, but not their key', () => {
  const html = preview('deaths-by-region');
  for (const qualification of ['lower-bound', 'upper-bound', 'approximate', 'range']) assert.match(html, new RegExp(`data-qualification="${qualification}"`));
  assert.match(html, /class="sv-bars__whisker"/);
  assert.match(html, /at least 159/);
  assert.doesNotMatch(html, /sv-bars__qualification-key/);
});

test('a long qualified bar chart preview stays as rows, since a column cannot carry an end mark', () => {
  const items = Array.from({ length: 14 }, (_, i) => ({ label: `Region ${i}`, value: i === 3 ? { value: 20, qualifier: 'at least' as const } : 30 - i }));
  const html = preview('deaths-by-region', variant('deaths-by-region', f => (f.kind === 'barChart' ? { ...f, items } : f)));
  assert.doesNotMatch(html, /sv-comparison__column/);
  assert.equal(html.match(/class="sv-bars__row"/g)?.length, 14);
  assert.match(html, /data-qualification="lower-bound"/);
});

test('a paired bar chart preview keeps its series key and every measure of every row, but no axis or qualification key', () => {
  const html = preview('hours-to-count');
  assertCompact(html, 'hours-to-count', 'Hours to count 95% of the presidential vote, four states, 2020 and 2024');
  assert.equal(html.match(/class="sv-chart__key sv-bars__key"/g)?.length, 2);
  assert.equal(html.match(/class="sv-bars__row"/g)?.length, 4);
  assert.equal(html.match(/class="sv-bars__bar"/g)?.length, 8);
  assert.match(html, /data-qualification="lower-bound"/);
  assert.doesNotMatch(html, /sv-bars__axis|sv-bars__qualification-key/);
});

test('paired bars turn compact by how many bars they draw, not how many rows', () => {
  assert.match(preview('hours-to-count'), /class="sv-bars" data-layout="grouped"[^>]*data-compact="true"/);
});

test('a dumbbell preview draws two dots a row and each end\'s own label', () => {
  const html = preview('pre-vra-registration');
  assert.match(html, /class="sv-bars" data-layout="dumbbell"/);
  assert.equal(html.match(/class="sv-bars__row"/g)?.length, 3);
  assert.match(html, /1958/);
});

test('a slice explorer preview draws its opening cut with the status line that says what it is, and no controls', () => {
  const html = preview('war-powers-votes');
  assertCompact(html, 'war-powers-votes', 'Votes on resolutions to end the Iran war, by party, September 2026');
  assert.match(html, /class="sv-control__status">Showing 2 of 3 parties[^<]*Roll call: House, 15 Sep 2026/);
  assert.equal(html.match(/class="sv-chart__key sv-bars__key"/g)?.length, 2);
  assert.equal(html.match(/class="sv-bars__row"/g)?.length, 2);
  assert.doesNotMatch(html, /sv-slice__controls|sv-slice__all-rows|<select|<fieldset/);
});

test('a small multiples preview draws every panel with its name and latest value, its scale and range said once', () => {
  const html = preview('chokepoint-traffic');
  assertCompact(html, 'chokepoint-traffic', 'Ships a day through five chokepoints, June–September 2026');
  assert.equal(html.match(/class="sv-multiples__panel"/g)?.length, 5);
  assert.match(html, /all panels share one scale · Jun 2026–Sep 2026/);
  assert.doesNotMatch(html, /sv-multiples__tick-label|sv-multiples__range|sv-item-credit/);
});

test('a composition preview keeps its key and every part, but not the row sources', () => {
  const html = preview('deaths-by-counter');
  assertCompact(html, 'deaths-by-counter', 'Iranian deaths in the war, by counter and category, early April 2026');
  assert.equal(html.match(/class="sv-chart__key sv-bars__key"/g)?.length, 4);
  assert.equal(html.match(/class="sv-composition__row"/g)?.length, 2);
  assert.doesNotMatch(html, /sv-item-credit/);
});

test('a long composition preview puts each row on one line, and past twelve drops the shares a thin bar cannot hold', () => {
  const long = (length: number) => preview('deaths-by-counter', variant('deaths-by-counter', f => (f.kind === 'compositionBar' ? { ...f, rows: Array.from({ length }, (_, i) => ({ ...f.rows[0], label: `Group ${i}` })) } : f)));
  assert.doesNotMatch(preview('deaths-by-counter'), /sv-composition__rows"[^>]*data-compact/);
  const eight = long(8);
  assert.match(eight, /class="sv-composition__rows" data-compact="true" style="--sv-composition-total:6ch"/);
  assert.doesNotMatch(eight, /sv-composition__rows"[^>]*data-dense/);
  assert.equal(eight.match(/class="sv-composition__row"/g)?.length, 8);
  // The word stays in the markup, for the full figure and for a reader of the row's text.
  assert.match(eight, /class="sv-composition__total">3,636<span class="sv-composition__total-word"> total<\/span>/);
  const sixteen = long(16);
  assert.match(sixteen, /class="sv-composition__rows" data-compact="true" data-dense="true"/);
  assert.equal(sixteen.match(/class="sv-composition__row"/g)?.length, 16);
});

test('an estimate range preview draws every estimate and the axis, but not the method key or sources', () => {
  const html = preview('cost-estimates');
  assertCompact(html, 'cost-estimates', 'Estimated cost of the war to the US, by estimator, 2026');
  assert.equal(html.match(/class="sv-estimates__row"/g)?.length, 4);
  assert.match(html, /sv-estimates__axis/);
  assert.doesNotMatch(html, /sv-estimates__key|sv-item-credit/);
});

test('an estimate range preview draws a lone bound as an open tail, and a value past a fixed axis as clipped, as the full figure does', () => {
  const html = preview('cost-estimates', variant('cost-estimates', f => (f.kind === 'estimateRange'
    ? { ...f, domain: [0, 30] as [number, number], estimates: [{ label: 'Upper bound only', high: 20, sources: [14] }, { label: 'Past the axis', low: 25, high: 45, sources: [15] }] }
    : f)));
  assert.match(html, /class="sv-estimates__whisker" data-start="open"/);
  assert.match(html, /class="sv-estimates__whisker"[^>]*data-end="clipped"/);
});

test('a long estimate range preview draws the picked rows and the first ones, up to eight, on the full chart\'s axis, and says how many it shows', () => {
  const estimates = Array.from({ length: 12 }, (_, i) => ({ label: `Row ${i}`, estimate: i === 11 ? -40 : 12 - i, annotation: `${i + 1}th of 12`, sources: [14] }));
  const long = variant('cost-estimates', f => (f.kind === 'estimateRange' ? { ...f, estimates } : f));
  const html = renderToStaticMarkup(createElement(PreviewFigure, { figure: figure('cost-estimates', long), context: figureContext(long, '2026-10-29'), preview: { href }, picked: ['Row 10'] }));
  const rows = [...html.matchAll(/data-row="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(rows, ['Row 0', 'Row 1', 'Row 2', 'Row 3', 'Row 4', 'Row 5', 'Row 6', 'Row 10']);
  assert.match(html, /8 of 12 shown · <span class="sv-estimates__all">See all<\/span>/);
  // The axis still reaches the last row's value, which the preview leaves out, as the full chart's does.
  assert.match(html, /class="sv-bars__tick" data-edge="start"[^>]*>[^<]*40</);
  assert.match(html, /data-compact="true" data-annotated="true"/);
  assert.match(html, /11th of 12/);
});

test('a scatter preview draws every point at its fit\'s shapes and the narrow plot, with both axis labels and no focus stops', () => {
  const html = preview('count-speed');
  assertCompact(html, 'count-speed', 'When mail processing may begin and how long the count took, 2024');
  assert.match(html, /data-variant="preview"/);
  assert.match(html, /data-variant="narrow"/);
  assert.doesNotMatch(html, /data-variant="wide"/);
  // Five points, drawn once in each of the three plots.
  assert.equal(html.match(/class="sv-scatter__point"/g)?.length, 15);
  assert.doesNotMatch(html, /tabindex/);
  assert.match(html, /Days before Election Day processing may begin/);
  assert.match(html, /Hours to count 95% of the vote/);
  const card = renderToStaticMarkup(createElement(PreviewFigure, { figure: figure('count-speed'), context: figureContext(base), preview: { href: '/x', fit: 'card' } }));
  assert.match(card, /data-variant="preview-medium"/);
  assert.match(card, /data-variant="preview-tall"/);
  assert.doesNotMatch(card, /data-variant="preview"/);
});

test('a tile map preview draws every tile with its code, sized to fit, and no focus stops', () => {
  const html = preview('rejection-by-state');
  assertCompact(html, 'rejection-by-state', 'Mail ballots rejected, by state, 2024');
  assert.match(html, /class="sv-tile-map__fit"/);
  assert.equal(html.match(/class="sv-tile-map__tile/g)?.length, 51);
  assert.doesNotMatch(html, /tabindex|sv-tile-map__value/);
  assert.match(html, /sv-map-legend/);
  assert.match(html, /Every value is in the table on the full figure\./);
});

test('a geo map preview draws every region but not its insets, with no focus stops', () => {
  const html = preview('postal-voting');
  assertCompact(html, 'postal-voting', 'Who may vote by post from inside the country, 2025');
  assert.doesNotMatch(html, /sv-geo-map__inset/);
  assert.match(html, /preserveAspectRatio="xMidYMid meet"/);
  assert.doesNotMatch(html, /tabindex/);
});

test('a map preview draws its default view alone, with its key and no Map / Tiles switch', () => {
  const tiles = preview('asylum-per-head');
  assert.match(tiles, /class="sv-tile-map__fit"/);
  assert.match(tiles, /sv-map-legend/);
  assert.doesNotMatch(tiles, /sv-geo-map__svg|sv-chart__view-controls|<button/);
  const shapes = preview('postal-voting');
  assert.match(shapes, /sv-geo-map__svg/);
  assert.doesNotMatch(shapes, /sv-tile-map__grid|<button/);
});

test('a timeline preview draws every event on its axis and cards for the major ones', () => {
  const html = preview('court-record');
  assertCompact(html, 'court-record', 'Court findings, convictions and designations, 1984–2026');
  assert.equal(html.match(/class="sv-timeline__pin"/g)?.length, 5);
  // The one major event gets the card; the rest are counted.
  assert.equal(html.match(/<li class="sv-timeline__item"/g)?.length, 1);
  assert.match(html, /Assadi convicted in Antwerp/);
  assert.match(html, /and 4 more events on the time line/);
  // A decade is read out as written, not as a machine-readable date.
  assert.match(html, /<li>1980s: Fixture: an event its source dates only to the decade/);
  // The empty years between 1984 and 2021 are cut out of the axis.
  assert.equal(html.match(/class="sv-timeline__break"/g)?.length, 1);
  assert.doesNotMatch(html, /sv-control__status|sv-bar/);
});

test('a timeline preview on a slideshow card gives its cards to the events the card\'s claim picks out', () => {
  const ctx = figureContext(base);
  const html = renderToStaticMarkup(createElement(PreviewFigure, { figure: figure('court-record'), context: ctx, preview: { href }, picked: ['Shakeri charged in New York'] }));
  assert.equal(html.match(/<li class="sv-timeline__item"/g)?.length, 1);
  assert.match(html, /<span class="sv-timeline__title">Shakeri charged in New York<\/span>/);
});

test('a period timeline preview draws every period and event marker, but no event cards or open-end key', () => {
  const html = preview('war-periods');
  assertCompact(html, 'war-periods', 'Ceasefire, blockade, memorandum and strike-pause periods, 2026');
  assert.equal(html.match(/class="sv-periods__bar"/g)?.length, 5);
  assert.match(html, /<span class="sv-markers__marker"[^>]*role="img"/);
  assert.doesNotMatch(html, /sv-marker-card|sv-marker-key|sv-periods__open-key|<button[^>]*sv-markers__marker/);
  // Labels stay on their row, as on the full figure; a bar takes no focus and feeds no readout.
  assert.match(html, /class="sv-periods__bar-label"[^>]*>Ceasefire</);
  assert.match(html, /class="sv-periods__side-label"[^>]*>MoU</);
  // A span under eighteen months counts months on its one axis.
  assert.match(html, /class="sv-periods__tick"[^>]*>Mar 2026</);
  assert.doesNotMatch(html, /tabindex|data-readout/);
});

test('a period timeline preview draws fewer ticks than the full figure, in the narrower track beside its row labels', () => {
  const long = variant('war-periods', f => (f.kind === 'periodTimeline' ? { ...f, from: '1939', to: '2017' } : f));
  assert.equal(preview('war-periods', long).match(/class="sv-periods__tick"/g)?.length, 4);
});

test('a key figures preview keeps every number, its label and period, but not its source mark', () => {
  const html = preview('audit-recheck');
  assertCompact(html, 'audit-recheck', 'How the State Auditor checked counties&#x27; signature decisions, 2020');
  assert.equal(html.match(/class="sv-key-figures__item"/g)?.length, 2);
  assert.doesNotMatch(html, /sv-key-figures__source/);
});

test('a kind without a preview presentation draws its linked title alone', () => {
  const html = preview('federal-laws');
  assertCompact(html, 'federal-laws', 'Federal voting laws and bills on registration and ID, 1965–2026');
  assert.doesNotMatch(html, /<table|sv-chart__preview/);
});
