import { test } from 'node:test';
import assert from 'node:assert/strict';
import type { Series, SeriesPoint } from '@/lib/content/types';
import {
  alignedTicks,
  drawnLines,
  plotMark,
  plotReadingId,
  plottedReadings,
  CHART_GEOMETRY,
  formatTick,
  formatValue,
  hasOwnSpans,
  layoutReading,
  midSentence,
  niceTicks,
  pathFor,
  placeEventLabels,
  readingRows,
  seriesSlots,
  bridgeMarkerAt,
  crossesBreak,
  DOT_LIMIT,
  seriesTable,
  splitRuns,
  yearTicks,
  yearTickStep,
  dropCrowdedTicks,
  tickLabelWidth,
  zoneLabelPlacement,
  decimate,
  layoutContext,
  bandPath,
  stackFloors,
  namesFit,
  wrapLabel,
  panelGeometry,
  panelGap,
  panelsKey,
  stackPanels,
  seriesPanels,
} from './series-chart';

const source = {
  stance: 'supports' as const,
  quote: 'q',
  title: 't',
  url: 'https://example.org/data.xlsx',
  publisher: 'p',
  date: '2024',
};

/** Four years, one break in the middle, two readings of the same data. */
function series(): Series {
  return {
    title: 'Migration',
    description: 'What it shows.',
    periodLabel: 'Year',
    coverage: { from: '1990', to: '1993' },
    breaks: [{ period: '1992', label: 'method change', note: 'the source changed basis' }],
    events: [],
    source,
    readings: [
      {
        id: 'people',
        label: 'In people',
        unit: 'count',
        valueLabel: 'People a year',
        lines: [
          {
            name: 'Immigration',
            points: [
              { period: '1990', value: 100 },
              { period: '1991', value: 200 },
              { period: '1992', value: 300 },
              { period: '1993', value: 400 },
            ],
          },
          {
            name: 'Net migration',
            points: [
              { period: '1990', value: -50 },
              { period: '1991', value: 0 },
              { period: '1992', value: 50 },
              { period: '1993', value: 100 },
            ],
          },
        ],
      },
      {
        id: 'share',
        label: 'As a share of the population',
        unit: 'percent',
        valueLabel: 'Percentage of the population',
        lines: [
          {
            name: 'Immigration',
            points: [
              { period: '1990', value: 0.1 },
              { period: '1991', value: 0.2 },
              { period: '1992', value: 0.3 },
              { period: '1993', value: 0.4 },
            ],
          },
        ],
      },
    ],
  };
}

test('niceTicks lands on round numbers that span the data', () => {
  const ticks = niceTicks(-87000, 1441000);
  assert.ok(ticks[0] <= -87000, `${ticks[0]}`);
  assert.ok(ticks[ticks.length - 1] >= 1441000, `${ticks[ticks.length - 1]}`);
  assert.ok(ticks.includes(0), ticks.join(','));
  const step = ticks[1] - ticks[0];
  for (let i = 1; i < ticks.length; i += 1) {
    assert.equal(Number((ticks[i] - ticks[i - 1]).toPrecision(12)), step);
  }
});

test('niceTicks does not degenerate on a flat series', () => {
  assert.deepEqual(niceTicks(5, 5), [0, 5, 10]);
  assert.deepEqual(niceTicks(0, 0), [-1, 0, 1]);
});

test('yearTickStep labels as finely as the plot has room for, up to eight labels', () => {
  // Thirteen financial years on a phone: every other year, so 2014 has a label, not just 2010 and 2020.
  assert.equal(yearTickStep(2008, 2020, CHART_GEOMETRY['preview-portrait']), 2);
  assert.equal(yearTickStep(2008, 2020, CHART_GEOMETRY.narrow), 2);
  // A long series keeps its decades.
  assert.equal(yearTickStep(1964, 2025, CHART_GEOMETRY.wide), 10);
  // A short one labels every year.
  assert.equal(yearTickStep(2019, 2025, CHART_GEOMETRY.narrow), 1);
});

test('yearTicks labels every year for short series and names both ends of longer ones', () => {
  assert.deepEqual(yearTicks(2021, 2025, 20), [2021, 2022, 2023, 2024, 2025]);
  assert.deepEqual(yearTicks(1964, 2025, 10), [1964, 1970, 1980, 1990, 2000, 2010, 2020, 2025]);
  assert.deepEqual(yearTicks(1964, 2025, 20), [1964, 1980, 2000, 2020, 2025]);
});

test('formatValue is the exact number, formatTick the compact one above 100,000', () => {
  assert.equal(formatValue(1441000, 'count'), '1,441,000');
  assert.equal(formatValue(-60000, 'count'), '−60,000');
  assert.equal(formatValue(2.1, 'percent'), '2.10%');
  assert.equal(formatValue(-0.11, 'percent'), '−0.11%');
  assert.equal(formatTick(1500000, 'count'), '1.5m');
  assert.equal(formatTick(-250000, 'count'), '−250k');
  assert.equal(formatTick(10000, 'count'), '10,000');
  assert.equal(formatTick(1600, 'count'), '1,600');
  assert.equal(formatTick(0, 'count'), '0');
  assert.equal(formatTick(0, 'percent'), '0%');
  assert.equal(formatTick(2.5, 'percent'), '2.5%');
});

test('a line keeps its colour slot across every reading it appears in', () => {
  const slots = seriesSlots(series());
  assert.deepEqual([...slots], [
    ['Immigration', 1],
    ['Net migration', 2],
  ]);
});

test('a substantive four-way breakdown receives a fourth stable colour slot', () => {
  const s = series();
  s.readings[0].lines.push({
    name: 'Third group',
    points: [
      { period: '1990', value: 1 },
      { period: '1991', value: 1 },
      { period: '1992', value: 1 },
      { period: '1993', value: 1 },
    ],
  });
  assert.equal(seriesSlots(s).get('Third group'), 3);
  s.readings[0].lines.push({
    name: 'Fourth group',
    points: [
      { period: '1990', value: 1 },
      { period: '1991', value: 1 },
      { period: '1992', value: 1 },
      { period: '1993', value: 1 },
    ],
  });
  assert.equal(seriesSlots(s).get('Fourth group'), 4);
});

test('a break naming some lines dashes only those lines', () => {
  const s = series();
  s.breaks = [{ period: '1992', label: 'method change', note: 'n', lines: ['Net migration'] }];
  const layout = layoutReading(s, s.readings[0], 'wide');
  assert.deepEqual(layout.lines.map(line => line.bridges.length), [0, 1]);
  assert.deepEqual(layout.lines.map(line => line.runs.length), [1, 2]);
  assert.equal(crossesBreak(s, s.readings[0].lines[0]), false);
  assert.equal(crossesBreak(s, s.readings[0].lines[1]), true);
  // A break naming no line applies to every line.
  assert.equal(crossesBreak(series(), series().readings[0].lines[0]), true);
});

test('each bridge records the break it crosses, and its marker sits just short of its end', () => {
  const s = series();
  const bridge = layoutReading(s, s.readings[0], 'wide').lines[0].bridges[0];
  assert.equal(bridge.period, '1992');
  const at = bridgeMarkerAt(bridge, 10);
  const length = Math.hypot(bridge.to.x - bridge.from.x, bridge.to.y - bridge.from.y);
  assert.ok(Math.abs(Math.hypot(bridge.to.x - at.x, bridge.to.y - at.y) - 10) < 1e-6);
  // Too short to clear the end: the middle.
  const short = { ...bridge, to: { ...bridge.to, x: bridge.from.x + 5, y: bridge.from.y } };
  assert.deepEqual(bridgeMarkerAt(short, 10), { x: bridge.from.x + 2.5, y: bridge.from.y });
  assert.ok(length > 30);
});

test('a sparse line has a dot on every measured value; a dense one has none', () => {
  const s = series();
  assert.deepEqual(layoutReading(s, s.readings[0], 'wide').lines[0].dots.map(p => p.point.period), ['1990', '1991', '1992', '1993']);
  const dense = series();
  dense.breaks = [];
  dense.coverage = { from: '1900', to: '1950' };
  dense.readings = [{ ...dense.readings[0], lines: [{ name: 'Long', points: Array.from({ length: DOT_LIMIT + 21 }, (_, i) => ({ period: String(1900 + i), value: i })) }] }];
  assert.equal(layoutReading(dense, dense.readings[0], 'wide').lines[0].dots.length, 0);
});

test('splitRuns cuts the line at a break and bridges the gap', () => {
  const points = ['1990', '1991', '1992', '1993'].map((period, i) => ({
    x: i,
    y: 0,
    point: { period, value: i },
  }));
  const { runs, bridges } = splitRuns(points, ['1992']);
  assert.deepEqual(
    runs.map((run) => run.points.map((p) => p.point.period)),
    [
      ['1990', '1991'],
      ['1992', '1993'],
    ]
  );
  assert.equal(bridges.length, 1);
  assert.deepEqual(
    [bridges[0].from.point.period, bridges[0].to.point.period, bridges[0].period],
    ['1991', '1992', '1992']
  );
});

test('a series with no breaks is one unbroken run', () => {
  const points = ['1990', '1991'].map((period, i) => ({ x: i, y: 0, point: { period, value: i } }));
  const { runs, bridges } = splitRuns(points, []);
  assert.equal(runs.length, 1);
  assert.equal(bridges.length, 0);
});

test('layout puts the coverage ends at the plot edges and marks zero', () => {
  const s = series();
  const g = CHART_GEOMETRY.wide;
  const layout = layoutReading(s, s.readings[0], 'wide');

  const first = layout.lines[0].runs[0].points[0];
  const last = layout.lines[0].last;
  assert.equal(Number(first.x.toFixed(4)), g.left);
  assert.equal(Number(last.x.toFixed(4)), g.left + g.plotWidth);

  // The shared time-series renderer never leaves the x-axis as anonymous
  // positions: it labels the calendar years represented by the source dates.
  assert.deepEqual(layout.timeTicks.map((tick) => tick.label), ['1990', '1991', '1992', '1993']);

  assert.ok(layout.zeroY !== null);
  assert.ok(layout.zeroY! > g.top && layout.zeroY! < g.top + g.plotHeight);
  assert.equal(layout.breaks.length, 1);
  assert.ok(layout.lines[0].bridges.length === 1);
});

test('both size variants use the same value scale', () => {
  const s = series();
  const narrow = layoutReading(s, s.readings[0], 'narrow');
  const wide = layoutReading(s, s.readings[0], 'wide');
  assert.deepEqual(
    narrow.valueTicks.map((t) => t.value),
    wide.valueTicks.map((t) => t.value)
  );
});

test('the narrow variant drops tick labels but never the zero one', () => {
  const s = series();
  const narrow = layoutReading(s, s.readings[0], 'narrow');
  const zero = narrow.valueTicks.find((t) => t.value === 0);
  assert.equal(zero?.label, '0');
  assert.ok(narrow.valueTicks.some((t) => t.label === null));
});

test('a tick unit is written on every labelled value, and the plot moves right only as far as it needs to fit', () => {
  const s = series();
  const plain = layoutReading(s, s.readings[0], 'narrow');
  const withUnit = { ...s.readings[0], tickUnit: 'kg' };
  const narrow = layoutReading(s, withUnit, 'narrow');
  assert.ok(narrow.valueTicks.every(t => t.label === null || t.label.endsWith(' kg')));
  assert.ok(narrow.geometry.left > plain.geometry.left);
  // The canvas keeps its width: the plot narrows by what the inset grew.
  assert.equal(narrow.geometry.left + narrow.geometry.plotWidth, plain.geometry.left + plain.geometry.plotWidth);
  // Labels that already fit leave the plot where it was.
  assert.equal(layoutReading(s, s.readings[0], 'wide').geometry.left, CHART_GEOMETRY.wide.left);
});

test('a dollar tick unit goes before its number', () => {
  const s = series();
  const narrow = layoutReading(s, { ...s.readings[0], tickUnit: '$' }, 'narrow');
  const labels = narrow.valueTicks.flatMap(t => t.label ?? []);
  assert.ok(labels.length > 0);
  assert.ok(labels.every(label => /^\$[\d.,]+[km]?$/.test(label)), labels.join(' | '));
});

test('crowded year ticks are thinned between themselves, not only beside the ends', () => {
  const ticks = Array.from({ length: 10 }, (_, i) => ({ x: i * 25, label: String(2017 + i) }));
  const kept = dropCrowdedTicks(ticks, 11);
  assert.equal(kept[0].label, '2017');
  assert.equal(kept[kept.length - 1].label, '2026');
  const gaps = kept.slice(1).map((tick, i) => tick.x - kept[i].x);
  assert.ok(gaps.every(gap => gap >= tickLabelWidth('2017', 11)), JSON.stringify(kept));
  assert.ok(kept.length > 2);
});

test('pathFor emits plain segments, never a smoothing curve', () => {
  const d = pathFor([
    { x: 0, y: 1, point: { period: '1990', value: 1 } },
    { x: 2, y: 3, point: { period: '1991', value: 2 } },
  ]);
  assert.equal(d, 'M0.00 1.00 L2.00 3.00');
  assert.ok(!/[CSQTA]/.test(d));
});

test('the data table carries every point of every reading, keyed on period', () => {
  const { columns, rows } = seriesTable(series());
  assert.deepEqual(
    columns.map((c) => `${c.readingId}:${c.name}`),
    ['people:Immigration', 'people:Net migration', 'share:Immigration']
  );
  assert.deepEqual(
    rows.map((r) => r.period),
    ['1990', '1991', '1992', '1993']
  );
  assert.deepEqual(rows[0].cells, ['100', '−50', '0.10%']);
});

test('a period a reading does not cover leaves an empty cell rather than a wrong one', () => {
  const s = series();
  s.readings[1].lines[0].points = s.readings[1].lines[0].points.slice(2);
  const { rows } = seriesTable(s);
  assert.equal(rows[0].cells[2], null);
  assert.equal(rows[2].cells[2], '0.30%');
});

/** A one-line annual series over `[from, to]`, for time-axis tests. */
function span(from: number, to: number): Series {
  const s = series();
  return {
    ...s,
    coverage: { from: String(from), to: String(to) },
    breaks: [],
    readings: [{ ...s.readings[0], lines: [{ name: 'Immigration', points: [{ period: String(from), value: 1 }, { period: String(to), value: 2 }] }] }],
  };
}

test('a zone label starts inside a zone that holds it, and ends at the right edge of one that does not', () => {
  assert.deepEqual(zoneLabelPlacement(500, 700, 'Forecast', 12), { x: 504, anchor: 'start' });
  // The real crude price series: a forecast of 15 months on a 50-year axis.
  assert.deepEqual(zoneLabelPlacement(680, 700, 'Forecast', 12), { x: 696, anchor: 'end' });
});

test('tickLabelWidth allows 0.6em per character plus a gap', () => {
  assert.equal(tickLabelWidth('2020', 10), 30);
});

test('dropCrowdedTicks drops interior ticks that would print over an end tick, never the ends', () => {
  const ticks = [{ x: 0, label: '1950' }, { x: 100, label: '2000' }, { x: 180, label: '2020' }, { x: 200, label: '2026' }];
  assert.deepEqual(dropCrowdedTicks(ticks, 11).map((t) => t.label), ['1950', '2000', '2026']);
  assert.deepEqual(dropCrowdedTicks(ticks.slice(2), 11).map((t) => t.label), ['2020', '2026']);
});

test('a 1950–2026 axis labels its decades, dropping 2020 beside 2026 at narrow width and keeping it at wide width', () => {
  const s = span(1950, 2026);
  assert.deepEqual(layoutReading(s, s.readings[0], 'narrow').timeTicks.map((t) => t.label), ['1950', '1960', '1970', '1980', '1990', '2000', '2010', '2026']);
  assert.deepEqual(
    layoutReading(s, s.readings[0], 'wide').timeTicks.map((t) => t.label),
    ['1950', '1960', '1970', '1980', '1990', '2000', '2010', '2020', '2026']
  );
});

test('midSentence lower-cases only a first letter that is not an acronym or a month', () => {
  assert.equal(midSentence('Year'), 'year');
  assert.equal(midSentence('Year of NCSL count'), 'year of NCSL count');
  assert.equal(midSentence('November general election'), 'November general election');
  assert.equal(midSentence('EAVS cycle'), 'EAVS cycle');
  assert.equal(midSentence('Survey fieldwork month'), 'survey fieldwork month');
});

/** Two lines on one axis, the second from a source that starts in 1992. */
function perLine(): Series {
  const s = series();
  s.readings = [{
    ...s.readings[0],
    lines: [
      s.readings[0].lines[0],
      { name: 'Later source', coverage: { from: '1992', to: '1993' }, points: [{ period: '1992', value: 5 }, { period: '1993', value: 6 }] },
    ],
  }];
  return s;
}

test('a reading table has a row for every period of any line, and marks periods outside a line’s own range', () => {
  const s = perLine();
  // The later line first, so rows taken from the first line alone would drop 1990–1991.
  s.readings[0].lines.reverse();
  const rows = readingRows(s, s.readings[0]);
  assert.deepEqual(rows.map(r => r.period), ['1990', '1991', '1992', '1993']);
  assert.deepEqual(rows[0].cells, ['outside', { period: '1990', value: 100 }]);
  assert.deepEqual(rows[3].cells.map(c => typeof c === 'object' && c !== null ? c.value : c), [6, 400]);
  assert.equal(hasOwnSpans(s), true);
  assert.equal(hasOwnSpans(series()), false);
});

test('a line with its own range starts where its range does and ends on its own last point', () => {
  const s = perLine();
  const g = CHART_GEOMETRY.wide;
  const layout = layoutReading(s, s.readings[0], 'wide');
  const later = layout.lines[1];
  assert.ok(later.runs[0].points[0].x > g.left);
  assert.equal(Number(later.last.x.toFixed(4)), g.left + g.plotWidth);
});

const plotted = (statuses: Array<SeriesPoint['status']>) =>
  statuses.map((status, i) => ({ x: i, y: 0, point: { period: String(1990 + i), value: i, ...(status ? { status } : {}) } }));

test('splitRuns splits at status changes, and a segment touching an estimate is an estimate', () => {
  const { runs, bridges } = splitRuns(plotted([undefined, undefined, 'estimate', undefined, 'forecast', 'forecast']), []);
  assert.deepEqual(
    runs.map((run) => [run.kind, run.points.map((p) => p.point.period)]),
    [
      ['measured', ['1990', '1991']],
      ['estimate', ['1991', '1992', '1993']],
      ['forecast', ['1993', '1994', '1995']],
    ]
  );
  assert.equal(bridges.length, 0);
});

test('the forecast zone starts at the first forecast and estimates get hollow markers', () => {
  const s = series();
  const line = s.readings[0].lines[0];
  line.points = line.points.map((p, i) => ({ ...p, status: i === 1 ? 'estimate' : i >= 2 ? 'forecast' : undefined }));
  const layout = layoutReading(s, s.readings[0], 'wide');
  const forecast = layout.lines[0].runs.find((run) => run.kind === 'forecast');
  assert.equal(layout.forecastX, layout.lines[0].runs.flatMap((run) => run.points).find((p) => p.point.period === '1992')!.x);
  assert.ok(forecast);
  assert.deepEqual(layout.lines[0].hollow.map((p) => p.point.period), ['1991']);
  assert.equal(layoutReading(series(), series().readings[0], 'wide').forecastX, null);
});

test('a "not measured since" band runs from the last point to the plot’s right edge', () => {
  const s = series();
  s.notMeasuredSince = { label: 'Not measured', note: 'Stopped.', until: '1995', source: 1 };
  const g = CHART_GEOMETRY.wide;
  const layout = layoutReading(s, s.readings[0], 'wide');
  assert.ok(layout.unmeasured);
  assert.equal(layout.unmeasured.x0, layout.lines[0].last.x);
  assert.equal(Number(layout.unmeasured.x1.toFixed(4)), g.left + g.plotWidth);
  assert.equal(layout.timeTicks.at(-1)?.label, '1995');
  assert.equal(layoutReading(series(), series().readings[0], 'wide').unmeasured, null);
});

/** Monthly, January 2020 to October 2026, rising by one a month, with a spike of 1,000 in June 2021. */
function monthly(): Series {
  const s = series();
  const points: SeriesPoint[] = [];
  for (let i = 0; i < 82; i += 1) {
    const period = `${2020 + Math.floor(i / 12)}-${String((i % 12) + 1).padStart(2, '0')}`;
    points.push({ period, value: period === '2021-06' ? 1000 : i });
  }
  return { ...s, breaks: [], coverage: { from: '2020-01', to: '2026-10' }, readings: [{ ...s.readings[0], lines: [{ name: 'Immigration', points }] }] };
}

const LAST_YEAR = { from: '2025-10', to: '2026-10' };

test('a window layout puts the window ends at the plot edges and fits its y domain to the window', () => {
  const s = monthly();
  const g = CHART_GEOMETRY.wide;
  const layout = layoutReading(s, s.readings[0], 'wide', LAST_YEAR);
  const plotted = layout.lines[0].runs.flatMap((run) => run.points);
  const at = (period: string) => plotted.find((p) => p.point.period === period)!.x;
  assert.equal(Number(at('2025-10').toFixed(4)), g.left);
  assert.equal(Number(at('2026-10').toFixed(4)), g.left + g.plotWidth);
  // The nearest point outside the window is drawn too, off the plot's left edge, to be clipped.
  assert.ok(at('2025-09') < g.left);
  assert.ok(!plotted.some((p) => p.point.period === '2021-06'));
  assert.ok(layout.valueTicks.at(-1)!.value < 1000);
  assert.ok(layoutReading(s, s.readings[0], 'wide').valueTicks.at(-1)!.value >= 1000);
});

test('the value axis starts at zero unless the reading opts out', () => {
  const s = series();
  const high = { ...s.readings[0], lines: [{ name: 'Immigration', points: [{ period: '1990', value: 52 }, { period: '1993', value: 58 }] }] };
  assert.equal(layoutReading(s, high, 'wide').valueTicks[0].value, 0);
  assert.equal(layoutReading(s, high, 'wide', { from: '1991', to: '1993' }).valueTicks[0].value, 0);
  // The context strip has no value labels, so check its lowest point sits well clear of the floor.
  const context = layoutContext(s, high, 'wide', { from: '1991', to: '1993' });
  const floor = context.geometry.top + context.geometry.plotHeight;
  assert.ok(context.lines[0].points[0].y < floor - context.geometry.plotHeight / 2);
  assert.ok(layoutReading(s, { ...high, zeroBased: false }, 'wide').valueTicks[0].value >= 50);
});

test('a one-year window has month ticks: every month wide, every third narrow, the year on the first and on January', () => {
  const s = monthly();
  const window = { from: '2025-10-20', to: '2026-10-20' };
  assert.deepEqual(
    layoutReading(s, s.readings[0], 'wide', window).timeTicks.map((t) => t.label),
    ['Nov 2025', 'Dec', 'Jan 2026', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct']
  );
  assert.deepEqual(layoutReading(s, s.readings[0], 'narrow', window).timeTicks.map((t) => t.label), ['Jan 2026', 'Apr', 'Jul', 'Oct']);
  assert.deepEqual(layoutReading(s, s.readings[0], 'wide', { from: '2020-01', to: '2026-10' }).timeTicks.map((t) => t.label).slice(0, 2), ['2020', '2021']);
});

test('decimate keeps both ends and the extremes of every column, so a spike survives', () => {
  // A thousand consecutive days from 1 January 2000.
  const points: SeriesPoint[] = Array.from({ length: 1000 }, (_, i) => ({
    period: new Date(Date.UTC(2000, 0, 1 + i)).toISOString().slice(0, 10),
    value: i === 500 ? 999 : i === 700 ? -999 : Math.sin(i),
  }));
  const thinned = decimate(points, 50);
  assert.ok(thinned.length <= 2 * 50 + 2, `${thinned.length}`);
  assert.equal(thinned[0], points[0]);
  assert.equal(thinned.at(-1), points.at(-1));
  assert.ok(thinned.some((p) => p.value === 999));
  assert.ok(thinned.some((p) => p.value === -999));
});

test('the context strip spans the full range and outlines the window', () => {
  const s = monthly();
  const strip = layoutContext(s, s.readings[0], 'wide', LAST_YEAR);
  assert.equal(strip.geometry.left, CHART_GEOMETRY.wide.left);
  assert.equal(strip.geometry.plotWidth, CHART_GEOMETRY.wide.plotWidth);
  assert.equal(Number(strip.lines[0].points[0].x.toFixed(4)), strip.geometry.left);
  assert.equal(Number(strip.window.x1.toFixed(4)), strip.geometry.left + strip.geometry.plotWidth);
  assert.ok(strip.window.x0 > strip.geometry.left);
});

test('a monthly series under three years long gets month ticks, not one year label', () => {
  const s = series();
  const months = ['2026-01', '2026-04', '2026-07', '2026-10', '2026-12'];
  const monthly: Series = {
    ...s,
    coverage: { from: '2026-01', to: '2026-12' },
    breaks: [],
    readings: [{ ...s.readings[0], lines: [{ name: 'Immigration', points: months.map((period, i) => ({ period, value: i })) }] }],
  };
  assert.deepEqual(layoutReading(monthly, monthly.readings[0], 'narrow').timeTicks.map((t) => t.label), ['Jan 2026', 'Apr', 'Jul', 'Oct']);
});

test('a region veils the plot either side of it, and a point carries its value', () => {
  const data = series();
  const reading = data.readings[0];
  const layout = layoutReading(data, reading, 'wide');
  const drawn = drawnLines(data, reading);
  const { left, plotWidth } = layout.geometry;
  const region = plotMark(layout, drawn, { from: '1991', to: '1992' });
  assert.deepEqual(region.veils, [{ x0: left, x1: layout.x('1991') }, { x0: layout.x('1992'), x1: left + plotWidth }]);
  assert.deepEqual(region.points, []);
  assert.deepEqual(plotMark(layout, drawn, { from: '1991' }).veils, [{ x0: left, x1: layout.x('1991') }]);
  const point = plotMark(layout, drawn, { lines: ['Net migration'], at: '1992' });
  assert.deepEqual(point.veils, []);
  assert.deepEqual(point.points.map(p => p.label), ['50']);
  assert.deepEqual(plotMark(layout, drawn, { at: '1992' }).points.map(p => p.label), ['300', '50']);
  assert.deepEqual(plotMark(layout, drawn, { lines: ['Immigration'] }), { veils: [], points: [] });
});

/** The fixture with its share reading drawn alongside its people reading. */
function together(): Series {
  const data = series();
  const share = data.readings[1];
  return { ...data, readings: [{ ...data.readings[0], alongside: 'share' }, { ...share, lines: [{ ...share.lines[0], name: 'Immigration share' }] }] };
}

test('ticks for a second axis sit on the first axis\'s gridlines, on round numbers', () => {
  const ticks = alignedTicks(0.3, 1.2, 4);
  assert.equal(ticks.length, 5);
  assert.ok(ticks[0] <= 0.3 && ticks[4] >= 1.2);
  // Evenly spaced, on a step from the 1-2-2.5-5 ladder.
  assert.deepEqual(ticks, [0.25, 0.5, 0.75, 1, 1.25]);
  assert.deepEqual(alignedTicks(10, 90, 4), [0, 25, 50, 75, 100]);
});

test('a reading drawn alongside another is on its plot, against a right-hand axis on the same gridlines', () => {
  const data = together();
  const [people, share] = data.readings;
  assert.deepEqual(plottedReadings(data).map(r => r.id), ['people']);
  assert.equal(plotReadingId(data, 'share'), 'people');
  assert.equal(plotReadingId(data, 'people'), 'people');

  const layout = layoutReading(data, people, 'wide');
  const alone = layoutReading(series(), series().readings[0], 'wide');
  // Room is made on the right for the second axis's labels.
  assert.ok(layout.geometry.plotWidth < alone.geometry.plotWidth);
  assert.deepEqual(layout.lines.map(l => [l.name, l.axis]), [['Immigration', 'left'], ['Net migration', 'left'], ['Immigration share', 'right']]);
  assert.equal(layout.secondTicks.length, layout.valueTicks.length);
  layout.secondTicks.forEach((tick, i) => assert.ok(Math.abs(tick.y - layout.valueTicks[i].y) < 1e-9));
  assert.ok(layout.secondTicks.some(tick => tick.label?.endsWith('%')));
  // Both axes start at zero when nothing goes below it, so their slopes compare.
  assert.equal(layoutReading({ ...data, readings: [{ ...people, lines: [people.lines[0]] }, share] }, { ...people, lines: [people.lines[0]] }, 'wide').valueTicks[0].value, 0);
  assert.equal(layout.secondTicks[0].value, 0);
  // A right-axis point is placed on the right-axis scale.
  const top = share.lines[0].points.at(-1)!;
  assert.ok(Math.abs(layout.lines[2].last.y - layout.y2(top.value)) < 1e-9);

  // An observation about the reading drawn alongside marks its line, in its unit.
  const mark = plotMark(layout, drawnLines(data, people), { lines: ['Immigration', 'Immigration share'], at: '1993' });
  assert.deepEqual(mark.points.map(p => p.label), ['400', formatValue(top.value, 'percent')]);
});

test('a second axis can stand left of the first, further out, keeping the plot\'s right edge', () => {
  const data = together();
  const people = { ...data.readings[0], alongsideAxis: 'left' as const };
  const stacked = layoutReading({ ...data, readings: [people, data.readings[1]] }, people, 'wide');
  const right = layoutReading(data, data.readings[0], 'wide');
  const alone = layoutReading(series(), series().readings[0], 'wide');
  assert.equal(right.secondAxis?.side, 'right');
  assert.equal(stacked.secondAxis?.side, 'left');
  // The plot moves right to fit both columns of numbers, and its right edge stays where a one-axis plot's is.
  assert.ok(stacked.geometry.left > alone.geometry.left);
  assert.equal(stacked.geometry.left + stacked.geometry.plotWidth, alone.geometry.left + alone.geometry.plotWidth);
  // The outer column ends clear of the inner one, which ends 8 short of the plot.
  const inner = Math.max(...stacked.valueTicks.flatMap(t => (t.label ? [tickLabelWidth(t.label, stacked.geometry.fontSize)] : [])));
  assert.ok(stacked.secondAxis!.x <= stacked.geometry.left - 8 - inner);
  // The scales are the same wherever the axis is drawn.
  assert.deepEqual(stacked.secondTicks.map(t => t.value), right.secondTicks.map(t => t.value));
});

test('a plot with a reading alongside tables both readings\' lines', () => {
  const data = together();
  const rows = readingRows(data, data.readings[0]);
  assert.equal(rows[0].cells.length, 3);
  assert.deepEqual(drawnLines(data, data.readings[0]).map(d => [d.line.name, d.unit, d.axis]), [
    ['Immigration', 'count', 'left'], ['Net migration', 'count', 'left'], ['Immigration share', 'percent', 'right'],
  ]);
});

test('a stacked reading draws each line on the total of the lines before it; marks keep the line\'s own value', () => {
  const s = series();
  const people = s.readings[0];
  const lines = [
    { name: 'Granted', points: [{ period: '1990', value: 10 }, { period: '1991', value: 20 }, { period: '1992', value: 30 }, { period: '1993', value: 40 }] },
    { name: 'Refused', points: [{ period: '1990', value: 5 }, { period: '1991', value: 5 }, { period: '1992', value: 10 }, { period: '1993', value: 60 }] },
  ];
  s.breaks = [];
  s.readings = [{ ...people, stacked: true, lines }];
  const layout = layoutReading(s, s.readings[0], 'wide');
  const [granted, refused] = layout.lines;
  // The first band sits on zero, the second on the first; the top edge is the total.
  assert.deepEqual(granted.band!.floor.map(p => p.y), lines[0].points.map(() => layout.y(0)));
  assert.deepEqual(refused.band!.floor.map(p => p.y), granted.band!.top.map(p => p.y));
  assert.deepEqual(refused.band!.top.map(p => p.y), [15, 25, 40, 100].map(layout.y));
  // The axis reaches the largest total, not the largest single value.
  assert.ok(layout.valueTicks[layout.valueTicks.length - 1].value >= 100);
  assert.match(bandPath(refused.band!), /^M.* Z$/);
  const mark = plotMark(layout, drawnLines(s, s.readings[0]), { lines: ['Refused'], at: '1993' });
  assert.deepEqual(mark.points.map(p => [p.y, p.label]), [[layout.y(100), formatValue(60, 'count')]]);
});

test('stack floors are the running totals of the lines before each', () => {
  const at = (values: number[]) => values.map((value, i) => ({ period: String(2000 + i), value }));
  assert.deepEqual(stackFloors([at([1, 2]), at([3, 4]), at([5, 6])]), [[0, 0], [1, 2], [4, 6]]);
  assert.deepEqual(stackFloors([]), []);
});

test('an unstacked reading has no bands', () => {
  const s = series();
  assert.ok(layoutReading(s, s.readings[0], 'wide').lines.every(line => line.band === undefined));
});

test('a line takes the colour its author names; a grey one is context only where lines are named at their ends', () => {
  const s = series();
  s.readings[0].lines[0].color = 'red';
  s.readings[0].lines[1].color = 'grey';
  const named = layoutReading(s, s.readings[0], 'wide', undefined, { names: true });
  assert.deepEqual(named.lines.map(line => [line.color, line.context]), [['var(--sv-red)', false], ['var(--sv-grey)', true]]);
  // Beside a legend two greys could not be told apart, so a line falls back to its slot's colour.
  const legend = layoutReading(s, s.readings[0], 'wide');
  assert.deepEqual(legend.lines.map(line => [line.color, line.context]), [['var(--sv-red)', false], ['var(--sv-series-2)', false]]);
});

test('end labels sit in the order the lines end, clear of each other, however close the ends', () => {
  const s = series();
  s.readings[0].lines[1].points = s.readings[0].lines[0].points.map(p => ({ ...p, value: p.value - 2 }));
  const { endLabels, geometry } = layoutReading(s, s.readings[0], 'wide', undefined, { names: true });
  assert.deepEqual(endLabels?.map(label => label.name), ['Immigration', 'Net migration']);
  assert.ok(endLabels![1].y - endLabels![0].y >= geometry.fontSize);
  assert.ok(namesFit(s, s.readings[0], ['wide'], [undefined]));
});

test('a line that ends early, has its own range or a definition keeps the legend', () => {
  const early = series();
  early.readings[0].lines[1].points.pop();
  assert.equal(layoutReading(early, early.readings[0], 'wide', undefined, { names: true }).endLabels, null);
  const defined = series();
  defined.readings[0].lines[0].glossary = 'net-migration';
  assert.equal(namesFit(defined, defined.readings[0], ['wide'], [undefined]), false);
});

test('wrapLabel breaks a long name between words onto two lines, or gives up', () => {
  assert.deepEqual(wrapLabel('Germany', 10), ['Germany']);
  assert.deepEqual(wrapLabel('Democratic candidate supporters', 20), ['Democratic candidate', 'supporters']);
  assert.equal(wrapLabel('An extremely long name that needs three lines', 12), null);
});

test('a reference line sits at its value, and stretches the scale to hold it', () => {
  const s = series();
  s.readings[0].reference = { value: 900, label: 'Target' };
  const { reference, valueTicks, geometry } = layoutReading(s, s.readings[0], 'wide');
  assert.equal(reference?.label, 'Target');
  assert.ok(reference!.y >= geometry.top && reference!.y <= geometry.top + geometry.plotHeight);
  assert.ok(valueTicks.some(tick => tick.value >= 900));
});

test('placeEventLabels centres names far apart over their dates, on the first row', () => {
  const placed = placeEventLabels([{ at: 200, label: 'Deal' }, { at: 400, label: 'War' }], { left: 50, right: 600 }, 12, 2);
  assert.deepEqual(placed.map(p => p.row), [0, 0]);
  assert.deepEqual(placed.map(p => p.textX), [200, 400]);
});

test('placeEventLabels centres a span\'s name over the span', () => {
  const [placed] = placeEventLabels([{ at: 200, until: 400, label: 'Blockade' }], { left: 50, right: 600 }, 12, 2);
  assert.equal(placed.textX, 300);
});

test('placeEventLabels keeps a name inside the plot\'s width', () => {
  const [placed] = placeEventLabels([{ at: 595, label: 'War begins' }], { left: 50, right: 600 }, 12, 2);
  assert.equal(placed.textX, 600 - tickLabelWidth('War begins', 12) / 2);
});

test('placeEventLabels keeps a clear gap between names in a row', () => {
  // "Ceasefire" ends about 36px right of 300; "Talks", at 345, is too close whether centred, starting or ending there.
  const placed = placeEventLabels([{ at: 300, label: 'Ceasefire' }, { at: 345, label: 'Talks' }], { left: 50, right: 600 }, 12, 2);
  assert.deepEqual(placed.map(p => p.row), [0, 1]);
});

test('placeEventLabels lifts a crowded name a row only if its leader misses the name below, and else drops it', () => {
  // The second date falls under the first name, so the second's leader would cross it.
  const placed = placeEventLabels([{ at: 100, label: 'US leaves deal' }, { at: 120, label: 'Natanz hit' }], { left: 50, right: 600 }, 12, 3);
  assert.deepEqual(placed.map(p => p.row), [0, null]);
});

test('placeEventLabels lifts a long span over the dates and short spans inside it', () => {
  const placed = placeEventLabels(
    [{ at: 100, until: 400, label: 'Sanctions' }, { at: 250, until: 330, label: 'Interim deal' }, { at: 400, until: 480, label: 'Deal' }],
    { left: 50, right: 600 }, 12, 3
  );
  // The deal meets the sanctions' end, so the sanctions' leader runs down the deal's edge.
  assert.deepEqual(placed.map(p => p.row), [1, 0, 0]);
});

test('placeEventLabels lifts a date where a span ends, its leader running down the span\'s edge', () => {
  const placed = placeEventLabels(
    [{ at: 200, until: 300, label: 'Deal' }, { at: 300, label: 'US leaves deal' }],
    { left: 50, right: 600 }, 12, 3
  );
  assert.deepEqual(placed.map(p => p.row), [0, 1]);
});

test('placeEventLabels starts a date\'s name at its leader when centring it would crowd a span', () => {
  // Centred on 407, "Natanz sabotage" would run into the deal's name; started at its leader, both fit on row 0.
  const placed = placeEventLabels(
    [{ at: 290, until: 351, label: '2015 deal' }, { at: 407, label: 'Natanz sabotage' }],
    { left: 50, right: 600 }, 12, 3
  );
  assert.deepEqual(placed.map(p => p.row), [0, 0]);
  assert.ok(placed[1].textX > 407);
});

test('placeEventLabels leaves out a name rather than let a leader cut through another', () => {
  // The blockade's edge at 400 runs through Charlie's name wherever it sits, so one of the two is left out.
  const placed = placeEventLabels(
    [{ at: 100, label: 'Alpha' }, { at: 125, until: 400, label: 'Blockade' }, { at: 395, label: 'Charlie' }],
    { left: 50, right: 600 }, 12, 3
  );
  assert.equal(placed.filter(p => p.row === null).length, 1);
  assert.equal(placed[0].row, 0);
});

test('placeEventLabels ends one date\'s name at its leader so the next date\'s name fits beside it', () => {
  // Centred, "January protests" would cover the war's date; ended at its own leader, it leaves room.
  const placed = placeEventLabels([{ at: 228, label: 'January protests' }, { at: 265, label: 'War begins' }], { left: 50, right: 600 }, 12, 2);
  assert.deepEqual(placed.map(p => p.row), [0, 0]);
  assert.ok(placed[0].textX < 228 && placed[1].textX > 265);
});

test('placeEventLabels skips an event outside the plot', () => {
  assert.deepEqual(placeEventLabels([{ at: 20, label: 'Before' }], { left: 50, right: 600 }, 12, 2), []);
});

/** A total in tonnes beside two parts of it in tens of kilograms: lines no one axis can show together. */
function panelled(): Series {
  const base = series();
  const points = (values: number[]) => values.map((value, i) => ({ period: String(1990 + i), value }));
  return {
    ...base,
    breaks: [],
    events: [{ period: '1991', label: 'Attack', onCard: 'Attack', sources: [] }],
    readings: [{
      id: 'levels',
      label: 'By level',
      unit: 'count',
      valueLabel: 'kg',
      tickUnit: 'kg',
      panels: true,
      lines: [
        { name: 'Total', panel: 'All levels', points: points([4000, 6000, 8000, 10000]) },
        { name: 'Twenty', panel: 'Higher levels', points: points([0, 20, 60, 80]) },
        { name: 'Sixty', panel: 'Higher levels', points: points([0, 0, 10, 40]) },
        { name: 'Ninety', points: points([0, 0, 0, 1]) },
      ],
    }],
  };
}

test('seriesPanels groups lines by the panel they name, in order, and gives a line naming none its own', () => {
  assert.deepEqual(seriesPanels(panelled().readings[0]), [
    { title: 'All levels', lines: ['Total'] },
    { title: 'Higher levels', lines: ['Twenty', 'Sixty'] },
    { title: 'Ninety', lines: ['Ninety'] },
  ]);
});

test('layoutReading stacks panels one under another, each fitted to its own lines', () => {
  const s = panelled();
  const layout = layoutReading(s, s.readings[0], 'wide');
  const panels = layout.panels ?? [];
  assert.equal(panels.length, 3);
  assert.deepEqual(layout.valueTicks, [], 'the panels carry the value axes');
  for (let i = 1; i < panels.length; i++) {
    assert.ok(panels[i].top > panels[i - 1].top + panels[i - 1].height, `panel ${i} starts below panel ${i - 1}`);
  }
  const last = panels[panels.length - 1];
  assert.ok(Math.abs(last.top + last.height - (layout.geometry.top + layout.geometry.plotHeight)) < 0.01, 'the last panel ends on the time axis');
  // Each line is drawn inside its own panel, its top value near the panel's top: the 80 kg line fills its panel as the 10 tonnes fills the first.
  for (const line of layout.lines) {
    const panel = panels.find(p => p.lines.includes(line.name));
    assert.ok(panel);
    for (const point of line.runs.flatMap(run => run.points)) {
      assert.ok(point.y >= panel.top - 0.01 && point.y <= panel.top + panel.height + 0.01, `${line.name} ${point.point.period} inside its panel`);
    }
  }
  const higher = panels[1];
  assert.equal(higher.valueTicks[higher.valueTicks.length - 1].value < 1000, true, higher.valueTicks.map(t => t.value).join());
  assert.ok(higher.valueTicks.every(t => t.label === null || t.label.endsWith(' kg')));
  // Every panel shares one time axis: a period falls at the same x in each.
  const xs = layout.lines.map(line => line.runs.flatMap(run => run.points).find(p => p.point.period === '1993')?.x);
  assert.equal(new Set(xs).size, 1);
});

test('layoutReading names the events once, above the top panel', () => {
  const s = panelled();
  const layout = layoutReading(s, s.readings[0], 'wide');
  const placed = layout.eventLabels.filter(label => label.row !== null);
  assert.equal(placed.length, 1);
  assert.ok((layout.panels?.[0].titleY ?? 0) > layout.geometry.top - 1, 'the first panel title sits under the names');
});

test('panelGeometry makes a drawing of panels taller, except at the shapes a card fills', () => {
  const wide = panelGeometry(CHART_GEOMETRY.wide, 'wide', 3);
  assert.ok(wide.height > CHART_GEOMETRY.wide.height);
  assert.equal(wide.height - CHART_GEOMETRY.wide.height, wide.plotHeight - CHART_GEOMETRY.wide.plotHeight);
  assert.deepEqual(panelGeometry(CHART_GEOMETRY['preview-medium'], 'preview-medium', 3), CHART_GEOMETRY['preview-medium']);
  assert.deepEqual(panelGeometry(CHART_GEOMETRY.wide, 'wide', 1), CHART_GEOMETRY.wide);
});

test('a drawing of only some panels lays out those panels alone', () => {
  const s = panelled();
  const reading = { ...s.readings[0], lines: s.readings[0].lines.filter(line => line.name !== 'Total') };
  const layout = layoutReading(s, reading, 'wide');
  assert.deepEqual(layout.panels?.map(p => p.title), ['Higher levels', 'Ninety']);
  assert.equal(panelsKey([2, 0]), '0,2');
});

test('plotMark puts a point on a panelled line at that line\'s own scale', () => {
  const s = panelled();
  const layout = layoutReading(s, s.readings[0], 'wide');
  const { points } = plotMark(layout, drawnLines(s, s.readings[0]), { lines: ['Twenty'], at: '1993' });
  const drawnTwenty = layout.lines.find(line => line.name === 'Twenty')?.last;
  assert.equal(points.length, 1);
  assert.equal(points[0].y, drawnTwenty?.y);
});

test('panels stand apart: a clear gap between one panel\'s baseline and the next panel\'s title', () => {
  const s = panelled();
  const layout = layoutReading(s, s.readings[0], 'preview-medium');
  const panels = layout.panels ?? [];
  for (let i = 1; i < panels.length; i++) {
    const above = panels[i - 1];
    assert.ok(panels[i].titleY - layout.geometry.fontSize - (above.top + above.height) >= panelGap(layout.geometry.fontSize) - layout.geometry.fontSize, `gap over panel ${i}`);
    // A title sits with its own panel: nearer its top than the baseline above.
    assert.ok(panels[i].top - panels[i].titleY < panels[i].titleY - (above.top + above.height));
  }
});

test('each panel labels its maximum, marked as the maximum, and a short panel only that and its zero', () => {
  const label = (v: number) => `${v} kg`;
  const [short] = stackPanels([{ title: 'Total', lines: ['Total'], values: [0, 9875] }], { top: 0, plotHeight: 80, fontSize: 12 }, true, label);
  const labelled = short.valueTicks.filter(t => t.label !== null);
  assert.deepEqual(labelled.map(t => t.value), [0, short.valueTicks[short.valueTicks.length - 1].value]);
  assert.equal(short.valueTicks.filter(t => t.max).length, 1);
  assert.ok(short.valueTicks[short.valueTicks.length - 1].max);
  assert.ok(short.valueTicks[short.valueTicks.length - 1].value >= 9875);
  const [tall] = stackPanels([{ title: 'Total', lines: ['Total'], values: [0, 9875] }], { top: 0, plotHeight: 400, fontSize: 12 }, true, label);
  assert.ok(tall.valueTicks.every(t => t.label !== null), 'a tall panel labels every tick');
});

test('every line in a panel takes the colour and marker of the panel\'s first line', () => {
  const s = panelled();
  const layout = layoutReading(s, s.readings[0], 'wide');
  const twenty = layout.lines.find(line => line.name === 'Twenty');
  const sixty = layout.lines.find(line => line.name === 'Sixty');
  assert.equal(sixty?.color, twenty?.color);
  assert.equal(sixty?.slot, twenty?.slot);
  assert.notEqual(layout.lines.find(line => line.name === 'Total')?.color, twenty?.color);
});
