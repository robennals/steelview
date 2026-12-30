import { extentValues, pointValue, type FigureNumber } from '@/components/report/qualified';
import { appliedFilters, slice } from '@/components/report/slice';
import { observationTargets } from './chart-observations';
import { citedFactTargets, citedQuotes, neededClaims } from './markdown';
import { QUOTES_CHART } from './quotes';
import { findPassage } from './quote-highlight';
import { backedRoughly, figuresIn, quoteCorpus } from './quoted-figures';
import { citationKey } from './viewpoint-links';
import { mapAreaIds, mapAreas } from './map-presets';
import { PARTIAL_DATE, comparePeriods, datePlacement } from './period';
import { PREVIEW_FIGURE_KINDS, factSlides, isPreviewable, previewTarget, slideGroups } from './preview';
import { factSources, figureCitations } from './sources';
import { componentFigure, isComponentFigure } from './types';
import type { ComponentFigure, Crux, Fact, Figure, FigureOf, ObservationMark, Series, SeriesLine, Topic } from './types';
import { featuredSlides, observationGroups } from './walkthrough';
import { normaliseWithOffsets } from './source-passage';
import { seriesPanels } from '@/lib/chart/series-chart';

/** A crux states a tension and stops: these keep it to that. */
const MAX_TENSION_WORDS = 45;
const MAX_HOLDS_WORDS = 25;

const wordCount = (text: string) => text.trim().split(/\s+/).length;

/** A crux names the conflict and leaves it open: short, with no evidence argued. */
function tensionErrors(crux: Crux): string[] {
  const errors: string[] = [];
  if (crux.body) errors.push(`crux ${crux.id}: a crux has no body`);
  if (wordCount(crux.tension) > MAX_TENSION_WORDS) errors.push(`crux ${crux.id}: tension is over ${MAX_TENSION_WORDS} words`);
  if (/\d|\]\(/.test(crux.tension)) errors.push(`crux ${crux.id}: tension may not contain figures or links`);
  for (const p of crux.positions) {
    if (wordCount(p.holds) > MAX_HOLDS_WORDS) errors.push(`crux ${crux.id}: position for "${p.viewpoint}" is over ${MAX_HOLDS_WORDS} words`);
  }
  return errors;
}

/**
 * Check the cross-reference graph of an already-shape-valid topic. Returns one
 * message per violation rather than throwing, so a single run reports every
 * problem in a topic instead of only the first — an author fixing content
 * wants the whole list.
 */
export function validateTopic(topic: Topic): string[] {
  const errors: string[] = [];
  const factById = new Map(topic.facts.map((f) => [f.id, f]));
  const viewpointIds = new Set(topic.viewpoints.map((v) => v.id));

  const extraIds = new Set((topic.extraCharts ?? []).map(f => f.id));
  for (const f of topic.facts) {
    if (extraIds.has(f.id)) errors.push(`chart ${f.id}: is in both charts/ and extra-charts/`);
  }
  // The loader adds the topic's chart of quotes under this id.
  if ([...topic.facts, ...(topic.extraCharts ?? [])].filter(f => f.id === QUOTES_CHART).length > 1) errors.push(`chart ${QUOTES_CHART}: the id is the topic's chart of quotes; rename the file`);
  for (const f of [...topic.facts, ...(topic.extraCharts ?? [])]) errors.push(...chartErrors(f, topic));

  for (const c of topic.cruxes) {
    errors.push(...tensionErrors(c));
    const positioned = new Set(c.positions.map((p) => p.viewpoint));
    for (const id of c.divides) {
      if (!viewpointIds.has(id)) {
        errors.push(`crux ${c.id}: divides references unknown viewpoint "${id}"`);
        continue;
      }
      if (!positioned.has(id)) {
        errors.push(`crux ${c.id}: no position given for viewpoint "${id}"`);
      }
    }
    for (const p of c.positions) {
      if (!viewpointIds.has(p.viewpoint)) {
        errors.push(`crux ${c.id}: position references unknown viewpoint "${p.viewpoint}"`);
      } else if (!c.divides.includes(p.viewpoint)) {
        errors.push(`crux ${c.id}: gives a position for "${p.viewpoint}", which it does not list in divides`);
      }
    }
  }

  // A page showing "all sides" needs at least a chart to found itself
  // on and two sides to show; catches a mistyped directory name (`crux/`
  // instead of `cruxes/`) that would otherwise ship a silently empty section.
  if (topic.facts.length < 1) {
    errors.push('topic: needs at least 1 chart — add one under charts/');
  }
  if (topic.viewpoints.length < 2) {
    errors.push('topic: needs at least 2 viewpoints — add another viewpoint under viewpoints/');
  }

  errors.push(...citationErrors(topic, factById));
  errors.push(...researchNeededErrors(topic));
  errors.push(...previewChartErrors(topic, factById));

  return errors;
}

/**
 * What one chart file must satisfy on its own, whether in `charts/` or
 * `extra-charts/`: an extra chart is kept ready to use, so it is held to the
 * same rules as one on a card.
 */
function chartErrors(f: Fact, topic: Topic): string[] {
  const errors: string[] = [];
  // Nothing is presented on this page without a quoted source behind it.
  const sourceCount = factSources(f).length;
  if (sourceCount === 0) errors.push(`chart ${f.id}: every chart needs at least one source`);
  const datasets = [...(f.series ? [f.series] : []), ...(f.additionalSeries ?? [])];
  for (const series of datasets) errors.push(...seriesErrors(f.id, series, topic.lastUpdated, sourceCount));
  const artifactIds = ['series', ...(f.additionalSeries ?? []).map(s => s.id), ...datasets.flatMap(s => s.readings.map(r => r.id)), ...(f.comparisons ?? []).map(c => c.id)];
  if (new Set(artifactIds).size !== artifactIds.length) errors.push(`chart ${f.id}: chart IDs must be unique`);
  errors.push(...chartTitleErrors(f));
  const chartIds = new Set<string>();
  for (const chart of f.comparisons ?? []) {
    if (chartIds.has(chart.id)) errors.push(`chart ${f.id}: duplicate comparison chart id ${chart.id}`);
    chartIds.add(chart.id);
    errors.push(...rowLabelErrors(chart.items, `chart ${f.id}: comparison ${chart.id}`));
    errors.push(...datedRowsErrors(chart.items, chart.notATimeSeries, `chart ${f.id}: comparison ${chart.id}`));
    if (chart.domainMax !== undefined && chart.items.some(item => item.value > chart.domainMax!)) {
      errors.push(`chart ${f.id}: comparison domainMax must be at least every item value`);
    }
    if (chart.unit === 'percent' && chart.shareTotal === 100) errors.push(`chart ${f.id}: comparison ${chart.id} is already in percent of the whole, so \`shareTotal\` would print every value twice`);
    if (chart.groups) {
      if (chart.defaultGroup !== undefined && chart.defaultGroup >= chart.groups.length) errors.push(`chart ${f.id}: invalid default comparison group`);
      if (new Set(chart.groups).size !== chart.groups.length) errors.push(`chart ${f.id}: duplicate comparison group`);
      for (const item of chart.items) {
        if (!item.values || item.values.length !== chart.groups.length || Math.abs(item.values.reduce((a, b) => a + b, 0) - item.value) > 1e-8) errors.push(`chart ${f.id}: comparison components must match groups and sum to the total for ${item.label}`);
      }
    } else if (chart.defaultGroup !== undefined || chart.items.some(item => item.values)) errors.push(`chart ${f.id}: comparison breakdown requires group labels`);

    for (const n of chart.sources) {
      if (n > sourceCount) errors.push(`chart ${f.id}: unknown comparison source ${n}`);
    }
  }
  const anchors = [...f.body.matchAll(/\{#([a-z0-9-]+)\}/g)].map(m => m[1]);
  if (new Set(anchors).size !== anchors.length) errors.push(`chart ${f.id}: duplicate section id`);
  for (const match of f.body.matchAll(/\]\(#source-([a-z0-9-]+)-(\d+)\)/g)) {
    if (match[1] !== f.id || Number(match[2]) > sourceCount || Number(match[2]) < 1) errors.push(`chart ${f.id}: unknown source reference ${match[1]}-${match[2]}`);
  }
  errors.push(...figureErrors(f, topic));
  errors.push(...observationMarkErrors(f));
  errors.push(...bodyPlacementErrors(f));
  return errors;
}

/** The charts and quotes a viewpoint's cards name in its links file: `#chart-<id>/…` or `#quote-<id>,…`. */
function namedVisuals(topic: Topic): { charts: string[]; quotes: string[] } {
  const cites = topic.viewpoints.flatMap(v => [...(v.visuals?.values() ?? [])].map(visual => visual.cite));
  return {
    charts: cites.flatMap(cite => cite.match(/^#chart-([a-z0-9-]+)\//)?.[1] ?? []),
    quotes: cites.flatMap(cite => cite.match(/^#quote-([a-z0-9,-]+)$/)?.[1].split(',') ?? []),
  };
}

/**
 * The ids of the charts the topic uses: those its home page previews and its
 * viewpoints' cards are made with. These, and only these, belong in `charts/`.
 */
export function usedChartIds(topic: Topic): Set<string> {
  return new Set([...(topic.previewCharts ?? []).map(p => p.chart), ...namedVisuals(topic).charts]);
}

/**
 * The ids of the quotes the topic uses: those its viewpoints cite, its cards
 * show, and its charts in `charts/` draw on. These, and only these, belong in
 * `quotes/`.
 */
export function usedQuoteIds(topic: Topic): Set<string> {
  const cited = [topic.intro, ...topic.viewpoints.flatMap(v => [v.summary ?? '', v.body]), ...topic.cruxes.flatMap(c => [c.body, ...c.positions.map(p => p.holds)])]
    .flatMap(text => citedQuotes(text).flatMap(({ ids }) => ids));
  const drawn = topic.facts.filter(f => f.id !== QUOTES_CHART).flatMap(f => factSources(f).flatMap(source => source.id ?? []));
  return new Set([...cited, ...namedVisuals(topic).quotes, ...drawn]);
}

/**
 * `charts/` and `quotes/` hold what the topic uses, and `extra-charts/` and
 * `extra-quotes/` the rest, so an agent choosing evidence for a viewpoint can
 * see what is already on the page and what is held in reserve.
 */
function placementErrors(topic: Topic): string[] {
  const charts = usedChartIds(topic);
  const extraCharts = new Set((topic.extraCharts ?? []).map(f => f.id));
  const quotes = usedQuoteIds(topic);
  const extraQuotes = new Set((topic.extraQuotes ?? []).map(q => q.id));
  return [
    ...topic.facts.filter(f => f.id !== QUOTES_CHART && !charts.has(f.id)).map(f => `chart ${f.id}: no preview or card shows it — move it to extra-charts/`),
    ...[...charts].filter(id => extraCharts.has(id)).map(id => `chart ${id}: a preview or card shows it, but it is in extra-charts/ — move it to charts/`),
    ...(topic.quotes ?? []).filter(q => !quotes.has(q.id)).map(q => `quote ${q.id}: no citation, card or chart in charts/ uses it — move it to extra-quotes/`),
    ...[...quotes].filter(id => extraQuotes.has(id)).map(id => `quote ${id}: the topic uses it, but it is in extra-quotes/ — move it to quotes/`),
  ];
}

/**
 * A topic's home-page preview charts resolve, appear once each, are each on a
 * viewpoint's card, and between them represent every viewpoint: each viewpoint
 * must show one of them on a card, or cite a quote one of them draws on. Whether that chart is among the viewpoint's
 * *strongest* evidence stays an editorial judgement (AUTHORING.md).
 */
function previewChartErrors(topic: Topic, factById: Map<string, Fact>): string[] {
  const previews = topic.previewCharts ?? [];
  if (previews.length === 0) return [];
  const errors: string[] = [];
  const seen = new Set<string>();
  const featured = featuredSlides(topic);
  for (const { chart: key, reading } of previews) {
    const owner = factById.get(key);
    const target = owner && previewTarget(owner, key);
    // A slide opens its chart over the topic page, which shows only the charts the viewpoints' cards are made with.
    if (owner && !featured.get(key)?.some(slide => slide.chart === key)) errors.push(`topic: preview chart ${key} is not on any viewpoint's card, and only those charts are on the topic page — preview one a card is made with`);
    if (!target) errors.push(`topic: preview chart ${key} is not a chart in charts/`);
    else if (target.kind === 'figure' && !isPreviewable(target)) {
      errors.push(`topic: preview chart ${key} is a ${target.figure.kind} figure, which has no graph to preview — choose a series, a comparison or a figure of kind ${PREVIEW_FIGURE_KINDS.join(', ')}`);
    } else if (reading !== undefined) {
      if (target.kind !== 'series') errors.push(`topic: preview chart ${key} is not a series, so it cannot name a reading`);
      else if (!target.series.readings.some(r => r.id === reading)) errors.push(`topic: preview chart ${key} has no reading "${reading}"`);
    }
    if (seen.has(key)) errors.push(`topic: preview chart ${key} is listed twice`);
    seen.add(key);
  }
  const previewed = new Set(previews.map(p => p.chart));
  // A viewpoint is represented by a preview chart it shows on a card, or rests on: one drawn from a quote it cites.
  const previewQuotes = new Set(previews.flatMap(p => (factById.get(p.chart) ? factSources(factById.get(p.chart)!).flatMap(s => s.id ?? []) : [])));
  for (const v of topic.viewpoints) {
    const shows = [...(v.visuals?.values() ?? [])].some(({ cite }) => previewed.has(cite.match(/^#chart-([a-z0-9-]+)\//)?.[1] ?? ''));
    const restsOn = citedQuotes(v.body).some(({ ids }) => ids.some(id => previewQuotes.has(id)));
    if (!shows && !restsOn) {
      errors.push(`topic: viewpoint ${v.id} neither shows a preview chart on a card nor cites a quote one draws on — add a chart it relies on to previewCharts`);
    }
  }
  return errors;
}

/**
 * A fact's time series.
 *
 * The shape is already guaranteed by the schema: a title, a description, a
 * period label, a declared coverage, at least one reading, each with a unit,
 * a value-axis label and at least one line of at least two points, and a
 * complete quoted source. What the schema cannot see is whether the data
 * *keeps the promise the coverage makes*, and that is the whole feature:
 *
 * > It's very easy to give a misleading picture by cherry picking dates.
 * > Harder if we require always showing a time series.
 *
 * A series that declares 1964–2025 and supplies 1990–2025 is exactly the
 * cherry-pick the chart exists to expose, dressed up as the fix for it. So the
 * coverage is not a caption: every line must begin at `coverage.from` and end
 * at `coverage.to`, or the build fails. Trimming a line to a flattering window
 * is then impossible without also editing the claim about what the source
 * publishes — which is a lie a reader can check against the cited workbook,
 * rather than an omission they cannot see.
 *
 * The remaining rules keep the drawing honest: points strictly ascending (an
 * unordered or duplicated period draws a line that doubles back on itself),
 * and every annotated break inside the range it is annotating.
 */
function seriesErrors(factId: string, series: Series, lastUpdated: string, sourceCount: number): string[] {
  const errors: string[] = [];
  const where = `chart ${factId}: series`;

  if (comparePeriods(series.coverage.from, series.coverage.to) > 0) {
    errors.push(
      `${where} coverage runs backwards — from "${series.coverage.from}" to "${series.coverage.to}"`
    );
  }

  // A reading drawn alongside another shares its plot: it names another reading
  // of this series, one that is not itself drawn alongside, nor drawing one.
  for (const reading of series.readings) {
    if (reading.alongside === undefined) {
      if (reading.alongsideAxis !== undefined) errors.push(`${where} reading "${reading.id}" places the axis of a reading drawn alongside, but draws none`);
      continue;
    }
    const partner = series.readings.find(r => r.id === reading.alongside);
    if (!partner || partner === reading) errors.push(`${where} reading "${reading.id}" is drawn alongside "${reading.alongside}", which is not another reading of this series`);
    else if (partner.alongside !== undefined) errors.push(`${where} reading "${reading.id}" is drawn alongside "${partner.id}", which draws another reading itself`);
    else if (series.readings.some(r => r !== reading && r.alongside === partner.id)) errors.push(`${where} reading "${partner.id}" is drawn alongside two readings`);
    else if (series.readings.some(r => r.alongside === reading.id)) errors.push(`${where} reading "${reading.id}" both draws a reading alongside and is drawn alongside one`);
    // A plot's lines are told apart by name: their colour, legend key and highlight follow it.
    const shared = partner?.lines.filter(line => reading.lines.some(own => own.name === line.name)) ?? [];
    for (const line of shared) errors.push(`${where} readings "${reading.id}" and "${reading.alongside}" share a plot and both have a line "${line.name}"; give one a name of its own`);
    if (series.focus) errors.push(`${where} draws a reading alongside another and has a focus window, whose context strip draws one axis only`);
  }

  // A stacked reading's bands sit on one another, so they must line up period
  // for period, add up (counts, none negative) and own their plot.
  for (const reading of series.readings.filter(r => r.stacked)) {
    if (reading.unit !== 'count') errors.push(`${where} reading "${reading.id}" is stacked, so its unit must be count: shares and rates do not add up`);
    if (reading.lines.length < 2) errors.push(`${where} reading "${reading.id}" is stacked but has one line; a stack needs two or more parts`);
    if (reading.alongside !== undefined || series.readings.some(r => r.alongside === reading.id)) errors.push(`${where} reading "${reading.id}" is stacked, so no reading can share its plot`);
    if (series.focus) errors.push(`${where} has a stacked reading and a focus window, whose context strip draws lines, not a stack`);
    const periods = (line: SeriesLine) => line.points.map(p => p.period).join(',');
    for (const line of reading.lines.slice(1)) {
      if (periods(line) !== periods(reading.lines[0])) errors.push(`${where} reading "${reading.id}" is stacked, but line "${line.name}" has different periods from "${reading.lines[0].name}"`);
    }
    for (const line of reading.lines) {
      if (line.points.some(p => p.value < 0)) errors.push(`${where} reading "${reading.id}" is stacked, but line "${line.name}" has a negative value`);
    }
  }

  // A reading drawn as panels gives each panel its own value axis, so it owns
  // its plot, has more than one panel, and draws no single level across them.
  for (const reading of series.readings) {
    if (!reading.panels) {
      for (const line of reading.lines.filter(l => l.panel)) errors.push(`${where} reading "${reading.id}" line "${line.name}" names panel "${line.panel}", but the reading is not drawn as panels`);
      continue;
    }
    if (seriesPanels(reading).length < 2) errors.push(`${where} reading "${reading.id}" is drawn as panels but has one panel; draw it as an ordinary plot`);
    if (reading.stacked) errors.push(`${where} reading "${reading.id}" is drawn as panels and stacked; choose one`);
    if (reading.reference) errors.push(`${where} reading "${reading.id}" is drawn as panels, so its reference line would have no one axis to be read against`);
    if (reading.alongside !== undefined || series.readings.some(r => r.alongside === reading.id)) errors.push(`${where} reading "${reading.id}" is drawn as panels, so no reading can share its plot`);
    if (series.focus) errors.push(`${where} has a reading drawn as panels and a focus window, whose context strip draws one axis only`);
  }

  const seenReadings = new Set<string>();
  for (const reading of series.readings) {
    if (seenReadings.has(reading.id)) {
      errors.push(`${where} has two readings with id "${reading.id}"`);
    }
    seenReadings.add(reading.id);

    for (const line of reading.lines) {
      const at = `${where} reading "${reading.id}" line "${line.name}"`;

      let ordered = true;
      for (let i = 1; i < line.points.length; i += 1) {
        const previous = line.points[i - 1].period;
        const period = line.points[i].period;
        if (comparePeriods(previous, period) >= 0) {
          errors.push(
            `${at}: point "${period}" does not come after "${previous}" — points must be in ascending order with no repeats`
          );
          ordered = false;
          break;
        }
      }
      if (!ordered) continue;

      // A line whose source publishes a different range declares its own
      // span; the full-range rule then holds against that span instead.
      const span = line.coverage ?? series.coverage;
      const says = line.coverage ? 'the line says its source publishes' : 'the series says the source publishes';
      const first = line.points[0].period;
      const last = line.points[line.points.length - 1].period;
      if (comparePeriods(first, span.from) !== 0) {
        errors.push(
          `${at}: starts at "${first}" but ${says} from "${span.from}" — show the whole published range, or the chart is the cherry-pick it is meant to prevent`
        );
      }
      if (comparePeriods(last, span.to) !== 0) {
        errors.push(
          `${at}: ends at "${last}" but ${says} to "${span.to}" — show the whole published range, or the chart is the cherry-pick it is meant to prevent`
        );
      }
      if (line.coverage && (comparePeriods(span.from, series.coverage.from) < 0 || comparePeriods(span.to, series.coverage.to) > 0)) {
        errors.push(
          `${at}: its own coverage ${span.from}–${span.to} runs outside the series coverage ${series.coverage.from}–${series.coverage.to}`
        );
      }
    }
  }

  // With per-line coverage the series declares the union of the lines'
  // spans, exactly: wider would stretch the axis past every line's data.
  const spans = series.readings.flatMap(reading => reading.lines.map(line => line.coverage ?? series.coverage));
  if (series.readings.some(reading => reading.lines.some(line => line.coverage))) {
    const earliest = spans.map(s => s.from).sort(comparePeriods)[0];
    const latest = spans.map(s => s.to).sort(comparePeriods).at(-1)!;
    if (comparePeriods(series.coverage.from, earliest) !== 0 || comparePeriods(series.coverage.to, latest) !== 0) {
      errors.push(
        `${where} coverage ${series.coverage.from}–${series.coverage.to} must be the union of its lines' ranges, ${earliest}–${latest}`
      );
    }
  }

  for (const gap of series.breaks) {
    if (
      comparePeriods(gap.period, series.coverage.from) < 0 ||
      comparePeriods(gap.period, series.coverage.to) > 0
    ) {
      errors.push(
        `${where} annotates a break at "${gap.period}", which is outside the declared coverage ${series.coverage.from}–${series.coverage.to}`
      );
    }
    const names = new Set(series.readings.flatMap(reading => reading.lines.map(line => line.name)));
    for (const name of gap.lines ?? []) {
      if (!names.has(name)) errors.push(`${where} break "${gap.label}" names line "${name}", which no reading draws`);
    }
  }

  // A "not measured since" band runs from the last point (coverage.to, by
  // the rule above) to `until`, which defaults to the date the report was
  // last checked and may not claim past it.
  const band = series.notMeasuredSince;
  const until = band ? band.until ?? lastUpdated : undefined;
  if (band && until !== undefined) {
    if (comparePeriods(until, series.coverage.to) <= 0) {
      errors.push(`${where} is "not measured since" ${series.coverage.to} until "${until}", which is not after the last point`);
    }
    if (comparePeriods(until, lastUpdated) > 0) {
      errors.push(`${where} is "not measured since" until "${until}", after the topic was last updated (${lastUpdated})`);
    }
    if (band.source > sourceCount) {
      errors.push(`${where} cites unknown source ${band.source} for its "not measured since" note`);
    }
  }
  for (const event of series.events) {
    for (const n of event.sources) if (n > sourceCount) errors.push(`${where} event "${event.label}" cites unknown source ${n}`);
  }

  // A coverage end of "2026" runs to the end of 2026, so an event dated
  // "2026-03" is inside it; compare against the end's own precision. Events
  // may fall inside a "not measured since" band — what stopped the
  // measurement is often one of them.
  const eventsEnd = until !== undefined && comparePeriods(until, series.coverage.to) > 0 ? until : series.coverage.to;
  for (const event of series.events) {
    if (
      comparePeriods(event.period, series.coverage.from) < 0 ||
      (comparePeriods(event.period, eventsEnd) > 0 && !event.period.startsWith(eventsEnd))
    ) {
      errors.push(
        `${where} marks an event at "${event.period}", which is outside the declared coverage ${series.coverage.from}–${eventsEnd} — it would sit off the end of the chart`
      );
    }
  }

  // A focus window magnifies part of the published range; it may not reach
  // outside it, and it must hold enough data to draw a line.
  if (series.focus) {
    const from = series.focus.from;
    const to = series.focus.to ?? series.coverage.to;
    if (comparePeriods(from, series.coverage.from) < 0 || comparePeriods(to, series.coverage.to) > 0) {
      errors.push(`${where} focus ${from}–${to} runs outside the declared coverage ${series.coverage.from}–${series.coverage.to}`);
    }
    if (comparePeriods(from, to) >= 0) {
      errors.push(`${where} focus starts at "${from}", which is not before its end "${to}"`);
    }
    const inside = (period: string) => comparePeriods(period, from) >= 0 && (comparePeriods(period, to) <= 0 || period.startsWith(to));
    if (!series.readings.some(reading => reading.lines.some(line => line.points.filter(point => inside(point.period)).length >= 2))) {
      errors.push(`${where} focus ${from}–${to} holds fewer than two points of every line — there is nothing to draw at readable scale`);
    }
  }

  // Forecasts are the line's tail: a measured value after a forecast would
  // put history inside the shaded zone. Their vintage goes in coverage.note.
  let forecasts = false;
  for (const reading of series.readings) {
    for (const line of reading.lines) {
      const first = line.points.findIndex(point => point.status === 'forecast');
      if (first < 0) continue;
      forecasts = true;
      const after = line.points.slice(first).find(point => point.status !== 'forecast');
      if (after) {
        errors.push(`${where} reading "${reading.id}" line "${line.name}": point "${after.period}" is not a forecast but follows one — forecasts must be the line's last points`);
      }
    }
  }
  if (forecasts && !series.coverage.note) {
    errors.push(`${where} has forecast points but no coverage.note — name the forecast's vintage there`);
  }

  return errors;
}

/**
 * Everything in a body sits on a chart, as the slides are how a report is read:
 * an `## Observations`, `## Subtleties` or `## More` group addressed
 * `{#<fact>--<kind>-<id>}` to a series reading, comparison, figure or placed
 * section (`observationTargets`), or a body section placed by a `section`
 * entry. Text before the first group, or a group that attaches to nothing, is
 * shown on no slide, and one whose id looks like a slip says what it meant.
 */
function bodyPlacementErrors(f: Fact): string[] {
  const targets = observationTargets(f);
  const placed = new Set((f.figures ?? []).flatMap(figure => (figure.kind === 'section' ? [`${f.id}--${figure.id}`] : [])));
  const notTargets = ['series', ...(f.additionalSeries ?? []).map(s => s.id)];
  const errors: string[] = [];
  if (/^## /m.test(f.body) && f.body.split(/^## /m)[0].trim()) errors.push(`chart ${f.id}: the body has text before its first "##" group, which no slide shows — put it in a chart's "## More {#${f.id}--more-<id>}"`);
  for (const [, heading] of f.body.matchAll(/^## (.*)$/gm)) {
    const anchor = heading.match(/\{#([a-z0-9-]+)\}\s*$/)?.[1] ?? '';
    const id = anchor.match(new RegExp(`^${f.id}--(?:observations|subtleties|more)-([a-z0-9-]+)$`))?.[1];
    if ((id && targets.includes(id)) || placed.has(anchor)) continue;
    const meant = id && !notTargets.includes(id) ? targets.find(target => looksLikeSlipFor(id, target)) : undefined;
    errors.push(`chart ${f.id}: "## ${heading}" sits on no chart, so no slide shows it — address it to a series reading, comparison, figure or placed section of this fact${meant ? `; did you mean "${meant}"?` : ''}`);
  }
  for (const [anchor, chart] of Object.entries(f.movedAnchors ?? {})) {
    if (!targets.includes(chart)) errors.push(`chart ${f.id}: moved anchor "${anchor}" names "${chart}", which is not a series reading, comparison or figure of this fact`);
  }
  return errors;
}

/** `id` is `target` with a hyphenated part added or dropped at either end, or within two single-letter edits of it. */
function looksLikeSlipFor(id: string, target: string): boolean {
  const [shorter, longer] = id.length < target.length ? [id, target] : [target, id];
  if (longer.startsWith(`${shorter}-`) || longer.endsWith(`-${shorter}`)) return true;
  return editDistance(id, target) <= 2;
}

/** The Levenshtein distance between two short strings. */
function editDistance(a: string, b: string): number {
  let previous = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(previous[j] + 1, current[j - 1] + 1, previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}

/** Whether `#chart-<id>/<section>` names something of the chart: its finding, a chart or figure, or a body anchor. */
function knownSection(fact: Fact, section: string): boolean {
  return section === 'finding' ||
    (section === 'chart-series' && fact.series !== undefined) ||
    fact.series?.readings.some(reading => section === `chart-${reading.id}`) === true ||
    fact.additionalSeries?.some(s => section === `chart-${s.id}` || s.readings.some(r => section === `chart-${r.id}`)) === true ||
    fact.comparisons?.some(chart => section === `chart-${chart.id}`) === true ||
    fact.figures?.some(figure => isComponentFigure(figure) && (section === `chart-${figure.id}` || figure.replaces?.includes(section) === true)) === true ||
    fact.movedAnchors?.[section] !== undefined ||
    fact.body.includes(`{#${fact.id}--${section}}`);
}

/**
 * A fact's `figures` (rules F1–F12 of the visualization spec). The schema
 * has already checked each figure's shape; these are the rules that need the
 * rest of the fact — its sources, charts and body — or the topic.
 */
/**
 * M1 — a mark must land on its observation's chart, since a reader takes what
 * it picks out as what the observation is about. Line charts take a region, a
 * point and lines; most other charts take rows (see `figureRows`). `whole` says
 * an observation is about the entire chart.
 */
const CANNOT_SHOW_MARKS = 'is on a chart that cannot show marks yet';

function observationMarkErrors(f: Fact): string[] {
  const groups = observationGroups(f);
  return Object.entries(f.observationMarks ?? {}).flatMap(([id, mark]) => {
    const where = `chart ${f.id}: observation mark "${id}"`;
    const key = groups.get(id);
    if (key === undefined) return [`${where} is not an observation or subtlety of a chart`];
    return markErrors(f, key, mark).map(error => `${where} ${error}`);
  });
}

function markErrors(f: Fact, key: string, mark: ObservationMark): string[] {
  const series = [f.series, ...(f.additionalSeries ?? [])].find(s => s?.readings.some(r => r.id === key));
  const reading = series?.readings.find(r => r.id === key);
  if (series && reading) {
    const names = reading.lines.map(line => line.name);
    const picked = reading.lines.filter(line => !mark.lines || mark.lines.includes(line.name));
    const outside = (period: string) => comparePeriods(period, series.coverage.from) < 0 || comparePeriods(period, series.coverage.to) > 0;
    return [
      ...(mark.rows ? ['names rows, but its chart is a line chart'] : []),
      ...(mark.lines ?? []).filter(name => !names.includes(name)).map(name => `names "${name}", which is not a line of ${key}`),
      ...[mark.from, mark.to].flatMap(period => (period && outside(period) ? [`period ${period} is outside the series`] : [])),
      ...(mark.from && mark.to && comparePeriods(mark.from, mark.to) >= 0 ? ['must have from before to'] : []),
      ...(mark.at && !picked.some(line => line.points.some(p => p.period === mark.at)) ? [`at ${mark.at} is not a point on the lines it picks out`] : []),
    ];
  }
  const figure = componentFigure(f, key);
  const rows = f.comparisons?.find(c => c.id === key)?.items.map(item => item.label) ?? (figure && figureRows(figure));
  if (!rows) return [CANNOT_SHOW_MARKS];
  return [
    ...(mark.from || mark.to || mark.at || mark.lines ? ['names periods or lines, but its chart has rows'] : []),
    ...(mark.rows ?? []).filter(row => !rows.includes(row)).map(row => `names "${row}", which is not a row of ${key}`),
  ];
}

/** What a mark can name on a figure, or undefined for a kind that cannot show marks yet. */
function figureRows(figure: ComponentFigure): string[] | undefined {
  switch (figure.kind) {
    case 'dataTable': return tableRowHeaders(figure);
    case 'barChart': return figure.items.map(item => item.label);
    case 'compositionBar': return figure.rows.map(row => row.label);
    case 'estimateRange': return figure.estimates.map(estimate => estimate.label);
    case 'smallMultiples': return figure.panels.map(panel => panel.name);
    case 'timeline': return figure.events.map(event => event.title);
    case 'periodTimeline': return figure.rows.map(row => row.label);
    case 'quotes': return figure.quotes.map(quote => quote.speaker);
    case 'map': return Object.keys(figure.areas ?? figure.data ?? {});
    default: return undefined;
  }
}

/** Each row's label in a data table: what its `highlight` and marks name it by. */
function tableRowHeaders(figure: FigureOf<'dataTable'>): string[] {
  const header = figure.columns.find(column => column.rowHeader)?.key ?? figure.columns[0].key;
  return figure.rows.map(row => {
    const cell = row[header];
    return String(cell !== null && typeof cell === 'object' ? cell.value : cell);
  });
}

export function figureErrors(f: Fact, topic: Topic): string[] {
  const figures = f.figures;
  if (!figures) return [];
  const errors: string[] = [];
  const sources = factSources(f);
  const label = (figure: Figure, i: number) => ('id' in figure && figure.id) || (figure.kind === 'featured' ? figure.fact : String(i));
  const at = (figure: Figure, i: number) => `chart ${f.id}: figure ${label(figure, i)}:`;

  // F1 — a figure's id is its DOM id and its Observations' key, so it may
  // not repeat, or collide with a series, reading or comparison.
  const taken = new Set(['series', ...(f.additionalSeries ?? []).map(s => s.id), ...[...(f.series ? [f.series] : []), ...(f.additionalSeries ?? [])].flatMap(s => s.readings.map(r => r.id)), ...(f.comparisons ?? []).map(c => c.id)]);
  figures.forEach((figure, i) => {
    if (!isComponentFigure(figure) && figure.kind !== 'section') return;
    if (taken.has(figure.id)) errors.push(`${at(figure, i)} id "${figure.id}" is already used by another chart, reading or figure`);
    taken.add(figure.id);
  });
  // A replaced anchor becomes an element id on the page too, so it may not
  // still be in the body, name a chart, or be replaced twice.
  const chartAnchors = new Set([...taken].map(id => `chart-${id}`));
  const replaced = new Set<string>();
  figures.forEach((figure, i) => {
    if (!isComponentFigure(figure)) return;
    for (const anchor of figure.replaces ?? []) {
      if (replaced.has(anchor)) errors.push(`${at(figure, i)} replaces "${anchor}", which another figure already replaces`);
      else if (chartAnchors.has(anchor)) errors.push(`${at(figure, i)} replaces "${anchor}", which is the id of a chart or figure`);
      else if (f.body.includes(`{#${f.id}--${anchor}}`)) errors.push(`${at(figure, i)} replaces "${anchor}", which is still an anchor in the body`);
      replaced.add(anchor);
    }
  });

  // F3 — once present, `figures` is the whole reading order: every chart
  // the fact has is placed exactly once, so none silently drops to the end.
  const count = (key: string) => figures.filter(figure => refKey(figure) === key).length;
  const expected = [
    ...(f.series ? ['series:'] : []),
    ...(f.additionalSeries ?? []).map(s => `series:${s.id}`),
    ...(f.comparisons ?? []).map(c => `comparison:${c.id}`),
  ];
  for (const key of expected) {
    const n = count(key);
    if (n !== 1) errors.push(`chart ${f.id}: figures must place ${describeRef(key)} exactly once (found ${n})`);
  }
  figures.forEach((figure, i) => {
    const key = refKey(figure);
    if (key && !expected.includes(key)) errors.push(`${at(figure, i)} references ${describeRef(key)}, which this chart does not have`);
  });

  figures.forEach((figure, i) => {
    const where = at(figure, i);

    // F4
    if (figure.kind === 'section') {
      const error = sectionHeadingError(f.body, `${f.id}--${figure.id}`);
      if (error) errors.push(`${where} ${error}`);
    }
    if (!isComponentFigure(figure)) return;

    // F2
    for (const n of figureCitations(figure)) {
      if (n < 1 || n > sources.length) errors.push(`${where} cites source ${n}, but the fact has ${sources.length}`);
    }
    // F5 — a caveat list is exempt: it records what is missing.
    if (figure.kind !== 'caveatList' && figureCitations(figure).length === 0) {
      errors.push(`${where} cites no source — give \`sources\` or a source on each item`);
    }

    errors.push(...kindErrors(figure, where, f, topic));
  });

  return errors;
}

/** F6–F12: the rules particular to one kind. */
function kindErrors(figure: ComponentFigure, where: string, f: Fact, topic: Topic): string[] {
  const errors: string[] = [];
  switch (figure.kind) {
    case 'dataTable': {
      const keys = figure.columns.map(c => c.key);
      if (new Set(keys).size !== keys.length) errors.push(`${where} column keys must be unique`);
      if (figure.columns.filter(c => c.rowHeader).length > 1) errors.push(`${where} at most one column may be the row header`);
      const header = (figure.columns.find(c => c.rowHeader) ?? figure.columns[0]).key;
      figure.rows.forEach((row, r) => {
        for (const key of Object.keys(row)) if (!keys.includes(key)) errors.push(`${where} row ${r + 1} has key "${key}", which is not a column`);
        for (const column of figure.columns) {
          const cell = row[column.key];
          const value = cell !== null && typeof cell === 'object' ? cell.value : cell;
          if (typeof column.format === 'object' && value !== undefined && value !== null && typeof value !== 'number') {
            errors.push(`${where} row ${r + 1} column "${column.key}" has a numeric format, so its cells must be numbers or null`);
          }
          if (column.format === 'date' && value !== undefined && value !== null && !PARTIAL_DATE.test(String(value))) {
            errors.push(`${where} row ${r + 1} column "${column.key}" is a date column, so "${String(value)}" must be YYYY, YYYY-MM or YYYY-MM-DD`);
          }
        }
      });
      if (figure.defaultSort && !keys.includes(figure.defaultSort.key)) errors.push(`${where} defaultSort key "${figure.defaultSort.key}" is not a column`);
      for (const [name, key] of [['leadColumn', figure.leadColumn], ['dateColumn', figure.dateColumn]]) {
        if (key === undefined) continue;
        if (!figure.layout) errors.push(`${where} ${name} needs a layout`);
        if (!keys.includes(key)) errors.push(`${where} ${name} "${key}" is not a column`);
        if (key === header) errors.push(`${where} ${name} "${key}" is the row header, which is already the card's title`);
      }
      if (figure.leadColumn && figure.leadColumn === figure.dateColumn) errors.push(`${where} leadColumn and dateColumn must differ`);
      const headers = tableRowHeaders(figure);
      for (const value of figure.highlight) if (!headers.includes(value)) errors.push(`${where} highlight "${value}" is not in the row-header column`);
      break;
    }
    case 'timeline': {
      const ids = figure.categories.map(c => c.id);
      if (new Set(ids).size !== ids.length) errors.push(`${where} category ids must be unique`);
      for (const event of figure.events) {
        if (!ids.includes(event.category)) errors.push(`${where} event "${event.title}" has unknown category "${event.category}"`);
        if (event.endDate && comparePeriods(event.endDate, datePlacement(event.date)) < 0) errors.push(`${where} event "${event.title}" ends before it starts`);
      }
      break;
    }
    case 'periodTimeline': {
      const ids = figure.categories.map(c => c.id);
      for (const row of figure.rows) {
        for (const period of row.periods) {
          if (period.to && comparePeriods(period.to, period.from) < 0) errors.push(`${where} row "${row.label}" has a period that ends before it starts`);
          if (period.category && !ids.includes(period.category)) errors.push(`${where} row "${row.label}" has unknown category "${period.category}"`);
        }
        if (row.category && !ids.includes(row.category)) errors.push(`${where} row "${row.label}" has unknown category "${row.category}"`);
      }
      if (figure.defaultView === 'count' && !figure.rows.some(row => row.category)) errors.push(`${where} is shown first as a count, but no row has a category to count`);
      for (const event of figure.events) {
        // An axis end of "2026" runs to the end of 2026, as for series coverage.
        if ((figure.from && comparePeriods(event.period, figure.from) < 0) || (figure.to && comparePeriods(event.period, figure.to) > 0 && !event.period.startsWith(figure.to))) {
          errors.push(`${where} event "${event.label}" at "${event.period}" is outside the axis`);
        }
      }
      break;
    }
    case 'keyFigures':
      if (figure.figures.length > 6) errors.push(`${where} at most six key figures`);
      for (const kf of figure.figures) {
        if (kf.change && !Number.isFinite(kf.change.value)) errors.push(`${where} "${kf.label}" has a change that is not a finite number`);
        // The older sibling `qualifier`/`asPublished` and a qualified `value` say the same thing; two places can disagree.
        if (typeof kf.value === 'object' && (kf.qualifier !== undefined || kf.asPublished !== undefined)) {
          errors.push(`${where} "${kf.label}" gives its qualifier or wording beside a qualified value — put them in \`value\` only`);
        }
      }
      break;
    case 'map': {
      const shown = mapAreas(figure).tiles.map(tile => tile.id);
      errors.push(...mapErrors(figure, mapAreaIds(figure.preset), shown, figure.preset, where));
      for (const inset of figure.insets ?? []) {
        for (const id of inset.regionIds) if (!shown.includes(id)) errors.push(`${where} inset area "${id}" is not an area of ${figure.preset}`);
      }
      break;
    }
    case 'scatterPlot': {
      const ids = figure.points.map(p => p.id);
      if (new Set(ids).size !== ids.length) errors.push(`${where} point ids must be unique`);
      const groups = (figure.groups ?? []).map(g => g.id);
      if (new Set(groups).size !== groups.length) errors.push(`${where} group ids must be unique`);
      for (const p of figure.points) if (p.group !== undefined && !groups.includes(p.group)) errors.push(`${where} point "${p.id}" has unknown group "${p.group}"`);
      for (const id of figure.highlight) if (!ids.includes(id)) errors.push(`${where} highlight "${id}" is not a point`);
      for (const axis of ['x', 'y'] as const) {
        const domain = figure[axis].domain;
        if (!domain) continue;
        if (!(domain[0] < domain[1])) errors.push(`${where} ${axis} domain must run from low to high`);
        for (const p of figure.points) if (pointValue(p[axis]) < domain[0] || pointValue(p[axis]) > domain[1]) errors.push(`${where} point "${p.id}" falls outside the ${axis} domain`);
      }
      break;
    }
    case 'barChart': {
      const { domainMax, series } = figure;
      errors.push(...rowLabelErrors(figure.items, where));
      errors.push(...datedRowsErrors(figure.items, figure.notATimeSeries, where));
      const drawn = figure.items.flatMap(item => [item.value, ...Object.values(item.values ?? {})].filter((v): v is FigureNumber => v !== undefined && v !== null));
      if (domainMax !== undefined && drawn.some(value => extentValues(value).some(v => v > domainMax))) errors.push(`${where} domainMax must be at least every value, a range's high end included`);
      if (series) errors.push(...pairedBarErrors(figure, series, where));
      break;
    }
    case 'sliceExplorer':
      errors.push(...sliceErrors(figure, where));
      break;
    case 'smallMultiples':
      errors.push(...smallMultiplesErrors(figure, where));
      break;
    case 'compositionBar': {
      const keys = figure.categories.map(c => c.key);
      if (new Set(keys).size !== keys.length) errors.push(`${where} category keys must be unique`);
      errors.push(...datedRowsErrors(figure.rows, figure.notATimeSeries, where));
      for (const row of figure.rows) {
        for (const key of Object.keys(row.values)) if (!keys.includes(key)) errors.push(`${where} row "${row.label}" has unknown category "${key}"`);
        const parts = Object.values(row.values);
        if (parts.some(part => extentValues(part).some(v => v < 0))) errors.push(`${where} row "${row.label}" has a negative part — a composition's parts are sizes`);
        if (!(parts.reduce<number>((sum, part) => sum + pointValue(part), 0) > 0)) errors.push(`${where} row "${row.label}" totals zero`);
        const sumError = compositionSumError(parts, row.total ?? (figure.unit === 'percent' ? 100 : undefined));
        if (sumError) errors.push(`${where} row "${row.label}" ${sumError}`);
      }
      break;
    }
    case 'estimateRange': {
      const { domain } = figure;
      errors.push(...rowLabelErrors(figure.estimates, where));
      for (const e of figure.estimates) {
        const present = [e.low, e.estimate === undefined ? undefined : pointValue(e.estimate), e.high].filter((v): v is number => v !== undefined);
        if (present.length === 0) errors.push(`${where} "${e.label}" needs an estimate, a low or a high`);
        if (present.some((v, i) => i > 0 && v < present[i - 1])) errors.push(`${where} "${e.label}" must have low ≤ estimate ≤ high`);
        if (domain && present.some(v => v < domain[0] || v > domain[1])) errors.push(`${where} "${e.label}" falls outside the domain`);
      }
      break;
    }
    case 'quotes': {
      for (const quote of figure.quotes) errors.push(...verbatimErrors(where, quote.text, quote.sources, f));
      // A stance names a category; a category no quote takes would be an empty filter.
      const ids = (figure.categories ?? []).map(c => c.id);
      if (new Set(ids).size !== ids.length) errors.push(`${where} category ids must be unique`);
      for (const quote of figure.quotes) {
        if (quote.stance === undefined) continue;
        if (!figure.categories) errors.push(`${where} quote by "${quote.speaker}" has stance "${quote.stance}", but the figure has no \`categories\``);
        else if (!ids.includes(quote.stance)) errors.push(`${where} quote by "${quote.speaker}" has unknown stance "${quote.stance}"`);
      }
      for (const id of ids) if (!figure.quotes.some(quote => quote.stance === id)) errors.push(`${where} category "${id}" has no quote`);
      break;
    }
    case 'pullQuote':
      errors.push(...verbatimErrors(where, figure.quote.text, figure.quote.sources, f));
      break;
    case 'claimCheck': {
      errors.push(...verbatimErrors(where, figure.claim, [figure.claimSource], f));
      const { evidence } = figure;
      if (evidence) {
        const target = topic.facts.find(fact => fact.id === evidence.fact);
        if (!target) errors.push(`${where} evidence names "${evidence.fact}", which is not a fact in this topic`);
        else if (evidence.section && !knownSection(target, evidence.section)) errors.push(`${where} unknown section "${evidence.section}" in fact "${target.id}"`);
      }
      break;
    }
    case 'caveatList':
      break;
  }
  return errors;
}

/**
 * F10, for a bar chart with `series`: the series keys are distinct, every
 * row gives every series (`null` where the source has no figure, so a gap
 * is a decision, not an omission) and at least one value, a dumbbell has
 * two or three series, and only a dumbbell labels its ends, by series key.
 */
/** Past this a row label wraps into a block beside its bar; AUTHORING asks for about 40. */
const MAX_ROW_LABEL = 60;

/** Each chart in a report has its own title, so a reader can tell any two apart by title alone. */
function chartTitleErrors(f: Fact): string[] {
  const titles = [
    ...(f.series ? [f.series.title] : []),
    ...(f.additionalSeries ?? []).map(s => s.title),
    ...(f.comparisons ?? []).map(c => c.title),
    ...(f.figures ?? []).flatMap(figure => isComponentFigure(figure) && 'title' in figure && figure.title ? [figure.title] : []),
  ];
  const repeated = new Set(titles.filter((title, i) => titles.indexOf(title) !== i));
  return [...repeated].map(title => `chart ${f.id}: two charts are titled "${title}" — give each chart in a report its own title`);
}

/** A chart row is one short title; what else it has to say goes behind the row (`detail`, or an estimate's `note`). */
const MONTH = '(?:Jan(?:uary)?|Feb(?:ruary)?|Mar(?:ch)?|Apr(?:il)?|May|June?|July?|Aug(?:ust)?|Sep(?:t(?:ember)?)?|Oct(?:ober)?|Nov(?:ember)?|Dec(?:ember)?)';
const YEAR = `(?:${MONTH} )?(?:1[89]|20)\\d\\d`;
/**
 * A row label that is a date or a period, with at most a short qualifier
 * after it: "2024", "March 2026", "2022-23", "FY2024", "Year to June 2025",
 * "April 2007 to March 2009", "2026-27 (plan)", "1898, new constitution".
 */
export const DATED_LABEL = new RegExp(`^(?:(?:Year (?:to|ending) )|FY ?)?${YEAR}(?:(?:[-–/]\\d\\d(?!\\d))|(?:(?:[-–/]| to )${YEAR}))?(?:$|[,( ])`);

/**
 * Rows that are all dates are one measure changing over time, which a line
 * chart draws (AUTHORING.md, "Pick the form by the chart's job"): as bars,
 * the gaps between the dates vanish and the time order reads as a ranking.
 */
export function datedRowsErrors(rows: Array<{ label: string }>, notATimeSeries: string | undefined, where: string): string[] {
  if (notATimeSeries || rows.length < 2 || !rows.every(row => DATED_LABEL.test(row.label))) return [];
  return [`${where.replace(/:$/, '')}: every row is a date (${rows.map(row => `"${row.label}"`).join(', ')}), so it is change over time: draw it as a \`series\` line chart, or say in \`notATimeSeries\` why these dates are not points on one timeline`];
}

function rowLabelErrors(rows: Array<{ label: string }>, where: string): string[] {
  return rows.filter(row => row.label.length > MAX_ROW_LABEL).map(row => `${where} row label "${row.label}" is over ${MAX_ROW_LABEL} characters: give the row a short title and put the rest in \`detail\` (\`note\` on an estimate)`);
}

function pairedBarErrors(figure: FigureOf<'barChart'>, series: Array<{ key: string }>, where: string): string[] {
  const errors: string[] = [];
  const keys = series.map(s => s.key);
  if (new Set(keys).size !== keys.length) errors.push(`${where} series keys must be unique`);
  const dumbbell = figure.style === 'dumbbell';
  if (dumbbell && keys.length > 3) errors.push(`${where} a dumbbell joins two or three measures, but the chart has ${keys.length} series`);
  for (const item of figure.items) {
    const values = item.values ?? {};
    for (const key of Object.keys(values)) if (!keys.includes(key)) errors.push(`${where} row "${item.label}" has a value for "${key}", which is not a series`);
    const missing = keys.filter(key => !(key in values));
    if (missing.length > 0) errors.push(`${where} row "${item.label}" has no value for ${missing.map(key => `"${key}"`).join(', ')} — give \`null\` where the source publishes none`);
    if (keys.every(key => values[key] === null)) errors.push(`${where} row "${item.label}" has no values`);
    if (item.labels && !dumbbell) errors.push(`${where} row "${item.label}" labels its ends, which only a dumbbell has`);
    for (const key of Object.keys(item.labels ?? {})) if (!keys.includes(key)) errors.push(`${where} row "${item.label}" labels "${key}", which is not a series`);
  }
  return errors;
}

/**
 * A slice explorer's dimensions, measures, rows and defaults agree. Every
 * row names a value of every dimension (one of its `values` when they are
 * listed) and no combination twice — a repeated row would be added in
 * twice — and measures hold numbers. The defaults name what exists, never
 * split by a dimension that may not be combined, and draw at least one bar,
 * so the server-rendered chart is never empty.
 */
function sliceErrors(figure: FigureOf<'sliceExplorer'>, where: string): string[] {
  const errors: string[] = [];
  const dimensionKeys = figure.dimensions.map(d => d.key);
  const measureKeys = figure.measures.map(m => m.key);
  const keys = [...dimensionKeys, ...measureKeys];
  if (new Set(keys).size !== keys.length) errors.push(`${where} dimension and measure keys must all be distinct`);
  const seen = new Set<string>();
  figure.rows.forEach((row, r) => {
    for (const key of Object.keys(row)) if (!keys.includes(key)) errors.push(`${where} row ${r + 1} has key "${key}", which is not a dimension or measure`);
    for (const d of figure.dimensions) {
      const cell = row[d.key];
      if (cell === undefined) errors.push(`${where} row ${r + 1} has no "${d.key}"`);
      else if (d.values && !d.values.includes(String(cell))) errors.push(`${where} row ${r + 1} has ${d.key} "${cell}", which is not one of its values`);
    }
    for (const m of measureKeys) if (row[m] !== undefined && typeof row[m] !== 'number') errors.push(`${where} row ${r + 1} measure "${m}" must be a number`);
    const combination = JSON.stringify(dimensionKeys.map(key => String(row[key])));
    if (seen.has(combination)) errors.push(`${where} row ${r + 1} repeats the combination ${dimensionKeys.map(key => `${key} "${row[key]}"`).join(', ')}, so it would be counted twice`);
    seen.add(combination);
  });
  for (const d of figure.dimensions) {
    const used = new Set(figure.rows.map(row => String(row[d.key])));
    for (const value of d.values ?? []) if (!used.has(value)) errors.push(`${where} dimension "${d.key}" lists "${value}", which no row has`);
    for (const value of d.last ?? []) if (!used.has(value)) errors.push(`${where} dimension "${d.key}" keeps "${value}" last, but no row has it`);
  }
  const dimension = (key: string | undefined, what: string) => {
    if (key === undefined) return undefined;
    const found = figure.dimensions.find(d => d.key === key);
    if (!found) errors.push(`${where} ${what} "${key}" is not a dimension`);
    return found;
  };
  const breakdown = dimension(figure.defaultBreakdown, 'defaultBreakdown') ?? figure.dimensions[0];
  const split = dimension(figure.defaultSplit, 'defaultSplit');
  if (split && split.key === breakdown.key) errors.push(`${where} defaultSplit "${split.key}" is also the breakdown`);
  if (split?.combinable === false) errors.push(`${where} defaultSplit "${split.key}" may not be combined, so it cannot split a bar`);
  if (figure.defaultMeasure !== undefined && !measureKeys.includes(figure.defaultMeasure)) errors.push(`${where} defaultMeasure "${figure.defaultMeasure}" is not a measure`);
  for (const [key, values] of Object.entries(figure.defaultFilters ?? {})) {
    const d = dimension(key, 'defaultFilters key');
    if (!d) continue;
    const used = new Set(figure.rows.map(row => String(row[key])));
    for (const value of values) if (!used.has(value)) errors.push(`${where} defaultFilters ${key} "${value}" is not a value any row has`);
    if (d.combinable === false && values.length > 1) errors.push(`${where} defaultFilters ${key} picks ${values.length} values of a dimension that may not be combined — pick one`);
  }
  if (errors.length === 0) {
    const measure = figure.measures.find(m => m.key === figure.defaultMeasure) ?? figure.measures[0];
    const filters = appliedFilters(figure.rows, figure.dimensions, breakdown, figure.defaultFilters ?? {}, {});
    const shown = slice({ rows: figure.rows, breakdown, split, measure: measure.key, aggregation: measure.aggregation, filters });
    if (shown.groups.length === 0) errors.push(`${where} its default view draws no bars — change defaultFilters`);
  }
  return errors;
}

/**
 * Small multiples are series: panel names are distinct; each panel's points
 * run strictly forwards and from end to end of the published range — the
 * figure's `coverage`, or the panel's own inside it — so no panel shows only
 * the stretch that suits the text; and with per-panel coverage the figure's
 * is their union, exactly.
 */
function smallMultiplesErrors(figure: FigureOf<'smallMultiples'>, where: string): string[] {
  const errors: string[] = [];
  const names = figure.panels.map(p => p.name);
  if (new Set(names).size !== names.length) errors.push(`${where} panel names must be unique`);
  const { coverage } = figure;
  if (comparePeriods(coverage.to, coverage.from) < 0) errors.push(`${where} coverage ends before it starts`);
  for (const panel of figure.panels) {
    const at = `${where} panel "${panel.name}"`;
    if (panel.points.some((point, i) => i > 0 && comparePeriods(point.period, panel.points[i - 1].period) <= 0)) errors.push(`${at}: points must run forwards in time, with no repeats`);
    const span = panel.coverage ?? coverage;
    const says = panel.coverage ? 'its own coverage runs' : 'the coverage runs';
    const first = panel.points[0].period;
    const last = panel.points[panel.points.length - 1].period;
    if (comparePeriods(first, span.from) !== 0) errors.push(`${at}: starts at "${first}" but ${says} from "${span.from}" — show the whole published range`);
    if (comparePeriods(last, span.to) !== 0) errors.push(`${at}: ends at "${last}" but ${says} to "${span.to}" — show the whole published range`);
    if (panel.coverage && (comparePeriods(panel.coverage.from, coverage.from) < 0 || comparePeriods(panel.coverage.to, coverage.to) > 0)) {
      errors.push(`${at}: its own coverage ${panel.coverage.from}–${panel.coverage.to} runs outside the figure's ${coverage.from}–${coverage.to}`);
    }
  }
  if (figure.panels.some(p => p.coverage)) {
    const spans = figure.panels.map(p => p.coverage ?? coverage);
    const earliest = spans.map(s => s.from).sort(comparePeriods)[0];
    const latest = spans.map(s => s.to).sort(comparePeriods).at(-1)!;
    if (comparePeriods(coverage.from, earliest) !== 0 || comparePeriods(coverage.to, latest) !== 0) {
      errors.push(`${where} coverage ${coverage.from}–${coverage.to} must be the union of its panels' ranges, ${earliest}–${latest}`);
    }
  }
  return errors;
}

/**
 * F10 — a composition's parts add up. Against the row's stated `total`, or
 * 100 for percentages without one, the parts may miss by what rounding can
 * explain: half a unit in each part's last published place (three parts
 * published to one decimal may miss by 0.15). Anything more means a
 * part is missing, double-counted or mistyped — and the bar, which always
 * fills its width, would hide it. Undefined when the row adds up.
 */
export function compositionSumError(parts: FigureNumber[], expected: number | undefined): string | undefined {
  if (expected === undefined) return undefined;
  // Each part may be off by half a unit in its own last place; a range by its coarser end's.
  const placesOf = (part: FigureNumber) => Math.min(...extentValues(part).map(decimalPlaces));
  const tolerance = parts.reduce<number>((total, part) => total + 0.5 * 10 ** -placesOf(part), 0);
  const sum = parts.reduce<number>((total, part) => total + pointValue(part), 0);
  if (Math.abs(sum - expected) <= tolerance + 1e-9) return undefined;
  const places = Math.max(0, ...parts.map(placesOf));
  const shown = (n: number) => String(Number(n.toFixed(places + 2)));
  return `sums to ${shown(sum)}, not ${shown(expected)} — more than rounding (±${shown(tolerance)}) can explain`;
}

/** Decimal places a number is written with: 2 for 33.25, 0 for 120. */
function decimalPlaces(n: number): number {
  return /\.(\d+)$/.exec(String(n))?.[1].length ?? 0;
}

/**
 * F9, for every map (and its older spellings, tile and geo maps): every area id belongs to the preset,
 * an arrow that starts at an area starts at a shaded one, a crop and a numeric scale run upwards,
 * categories are distinct and every assignment names one, and any area drawn
 * without a value or category is explained.
 * `areas` is every id the preset knows; `shown` the ones this figure draws —
 * fewer when an optional row, such as the US territories, is left out.
 */
function mapErrors(figure: FigureOf<'map'>, areas: string[], shown: string[], preset: string, where: string): string[] {
  const errors: string[] = [];
  const keyed = figure.categories ? figure.areas ?? {} : figure.data ?? {};
  for (const key of Object.keys(keyed)) if (!areas.includes(key)) errors.push(`${where} "${key}" is not an area of ${preset}`);
  for (const id of figure.highlight) if (!areas.includes(id)) errors.push(`${where} highlight "${id}" is not an area of ${preset}`);
  // An arrow starts at an area, which the map must draw, shaded, so its thickness and its readout have a value.
  for (const id of figure.flows?.from.filter(start => typeof start === 'string') ?? []) {
    if (!areas.includes(id)) errors.push(`${where} flow from "${id}" is not an area of ${preset}`);
    else if (!(id in keyed)) errors.push(`${where} flow from "${id}" has no datum`);
  }
  const { crop } = figure;
  if (crop && !(crop.minLon < crop.maxLon && crop.minLat < crop.maxLat)) errors.push(`${where} crop must run from low to high`);
  const { breaks, domain, categories } = figure;
  if (breaks?.some((b, i) => i > 0 && b <= breaks[i - 1])) errors.push(`${where} breaks must be strictly ascending`);
  if (domain && !(domain[0] < domain[1])) errors.push(`${where} domain must run from low to high`);
  if (categories) {
    const ids = categories.map(c => c.id);
    if (new Set(ids).size !== ids.length) errors.push(`${where} category ids must be unique`);
    const marks = categories.map(c => c.mark);
    if (new Set(marks).size !== marks.length) errors.push(`${where} category marks must be unique`);
    for (const [area, assignment] of Object.entries(figure.areas ?? {})) {
      const category = typeof assignment === 'string' ? assignment : assignment.category;
      if (!ids.includes(category)) errors.push(`${where} "${area}" has unknown category "${category}"`);
    }
  }
  // A missing area reads "No data"; unexplained, a gap looks like a selection.
  const missing = shown.filter(id => !(id in keyed));
  if (missing.length > 0 && !figure.note) {
    const shown = missing.length > 12 ? `${missing.slice(0, 12).join(', ')} and ${missing.length - 12} more` : missing.join(', ');
    errors.push(`${where} has no data for ${shown} — say why in \`note\``);
  }
  return errors;
}

/** `series:` / `series:<id>` / `comparison:<id>` / `featured:<fact>` for a reference figure; undefined otherwise. */
function refKey(figure: Figure): string | undefined {
  switch (figure.kind) {
    case 'series': return `series:${figure.id ?? ''}`;
    case 'comparison': return `comparison:${figure.id}`;
    case 'featured': return `featured:${figure.fact}`;
    default: return undefined;
  }
}

function describeRef(key: string): string {
  const [kind, id] = key.split(':');
  if (kind === 'series') return id ? `additional series "${id}"` : 'the series';
  if (kind === 'comparison') return `comparison "${id}"`;
  return `featured chart "${id}"`;
}

/**
 * Why a `section` figure cannot move the body heading `{#<anchor>}`, or
 * undefined if it can: it must head a `##` or `###` section, and a `###`
 * under Observations or Subtleties is a disclosure item, not a section
 * (markdown.ts, rehypeEvidenceSections).
 */
function sectionHeadingError(body: string, anchor: string): string | undefined {
  const lines = body.split('\n');
  const at = lines.findIndex(line => new RegExp(`^#{2,3}\\s.*\\{#${escapeRegExp(anchor)}\\}\\s*$`).test(line));
  if (at === -1) return `no body section headed "## … {#${anchor}}" or "### … {#${anchor}}"`;
  if (lines[at].startsWith('## ')) return undefined;
  const parent = lines.slice(0, at).findLast(line => line.startsWith('## '));
  const parentId = parent?.match(/\{#([a-z0-9-]+)\}\s*$/)?.[1] ?? '';
  const parentText = parent?.replace(/^##\s+/, '').replace(/\s*\{#[a-z0-9-]+\}\s*$/, '').trim().toLowerCase();
  if (/--(observations|subtleties)$/.test(parentId) || parentText === 'observations' || parentText === 'subtleties') {
    return `"{#${anchor}}" heads an item under Observations or Subtleties, which stays in its disclosure`;
  }
  return undefined;
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

/**
 * Unicode NFC, straight quotes, collapsed whitespace, lower case: what F11
 * compares. A source quote's layout (`QuoteText`: a bullet's `- `, a table's
 * ` | `) is not its words, so it is read as a space (`normaliseWithOffsets`).
 */
export function normaliseQuote(text: string): string {
  return normaliseWithOffsets(text.normalize('NFC')).text;
}

/**
 * F11 — a quote on the page is the source's words. Each fragment between
 * omission marks ("…" or "...") must appear in the quote of one of the
 * sources it cites; fragments under four characters are too short to mean
 * anything.
 */
function verbatimErrors(where: string, text: string, citations: number[], f: Fact): string[] {
  const sources = factSources(f);
  const quotes = citations.flatMap(n => (sources[n - 1] ? [normaliseQuote(sources[n - 1].quote)] : []));
  if (quotes.length === 0) return []; // F2 reports the bad citation
  const cited = citations.length === 1 ? `source ${citations[0]}` : `any of sources ${citations.join(', ')}`;
  return text
    .split(/…|\.\.\./)
    .map(fragment => normaliseQuote(fragment))
    .filter(fragment => fragment.length >= 4 && !quotes.some(quote => quote.includes(fragment)))
    .map(fragment => `${where} "${fragment}" is not in the quote of ${cited} — quotes must be verbatim`);
}

/**
 * Inline data citations in prose.
 *
 * A body may cite a fact by linking to its anchor:
 * `[net migration reached 944,000](#chart-net-migration/peak)`. That link is
 * the page's honesty signal at the point of use, so it gets the same
 * treatment as every other cross-reference on the page:
 *
 * 1. it must resolve to real data in this topic — a dead citation is a
 *     claim that looks sourced and is not, which is worse than an unlinked
 *     one;
 * Links in viewpoints are the complete, reader-visible record of the data
 * their argument relies on. There is no second structured list to maintain.
 */
function citationErrors(topic: Topic, factById: Map<string, Fact>): string[] {
  const errors: string[] = [];

  // A chart's own text may point to a chart held in reserve; what a reader
  // is shown may not, since an extra chart is on no page.
  const extraById = new Map((topic.extraCharts ?? []).map(f => [f.id, f]));
  const check = (what: string, body: string, charts: Map<string, Fact>) => {
    for (const { id, section } of citedFactTargets(body)) {
      const fact = charts.get(id);
      if (fact && section && !knownSection(fact, section)) {
        errors.push(`${what}: unknown section "${section}" in chart "${id}"`);
      }
      if (!fact) {
        errors.push(extraById.has(id)
          ? `${what}: links to "#chart-${id}", which is in extra-charts/ — move it to charts/ to use it`
          : `${what}: links to "#chart-${id}", which is not a chart in this topic`);
      }
    }
    // Principles are not linked items: a viewpoint states its values in its
    // own words, and cruxes weigh them against each other.
    for (const match of body.matchAll(/\]\(#principle-([a-z0-9-]+)\)/g)) {
      errors.push(`${what}: body links to "#principle-${match[1]}"; principles are not linked — state the value in plain prose, and name the tension in a crux`);
    }
  };

  const anyChart = new Map([...factById, ...extraById]);
  for (const f of [...topic.facts, ...(topic.extraCharts ?? [])]) check(`chart ${f.id}`, f.body, anyChart);

  // What a reader is shown cites quotes, which must be in quotes/; a card names its chart in its links file.
  const quotes = new Set((topic.quotes ?? []).map(q => q.id));
  const extraQuotes = new Set((topic.extraQuotes ?? []).map(q => q.id));
  const readerFacing: Array<[string, string]> = [['topic intro', topic.intro], ...topic.viewpoints.map((v): [string, string] => [`viewpoint ${v.id}`, v.body])];
  for (const [what, body] of readerFacing) {
    check(what, body, factById);
    // A claim about data a card's chart draws may open that chart, at the observation that shows it.
    const shown = usedChartIds(topic);
    for (const { id, section } of citedFactTargets(body)) {
      const fact = factById.get(id);
      if (!shown.has(id)) errors.push(`${what}: cites "#chart-${id}", which no card shows — cite the quotes that back the claim`);
      else if (!fact || !section || !observationGroups(fact).has(section)) errors.push(`${what}: cites "#chart-${id}/${section ?? ''}", which is not an observation of that chart`);
    }
    for (const id of citedQuotes(body).flatMap(({ ids }) => ids)) {
      if (quotes.has(id)) continue;
      errors.push(extraQuotes.has(id)
        ? `${what}: cites quote "${id}", which is in extra-quotes/ — move it to quotes/ to use it`
        : `${what}: cites quote "${id}", which is not a quote in this topic`);
    }
  }

  return errors;
}

/**
 * What a published topic must also satisfy, for a reader to see each fact it
 * links to. Separate from `validateTopic`, whose fixtures exercise other rules
 * with citations of bare reports.
 */
/**
 * A quote citation shows the reader the words it rests on, so it must say
 * which: every quote it names has a passage picked out, each passage is the
 * quote's own words, and between them they hold every figure the claim states.
 */
function highlightErrors(topic: Topic): string[] {
  const quotes = new Map((topic.quotes ?? []).map(q => [q.id, q]));
  const onVisuals = topic.viewpoints.flatMap(v => [...(v.visuals ?? [])].flatMap(([heading, { cite, highlights = {} }]) => {
    const where = `viewpoint ${v.id}: "${heading}"'s visual`;
    const shown = cite.startsWith('#quote-') ? cite.slice('#quote-'.length).split(',') : [];
    return Object.entries(highlights).flatMap(([id, passages]) => {
      const quote = quotes.get(id);
      if (!quote || !shown.includes(id)) return [`${where} highlights quote ${id}, which it does not show`];
      return [passages].flat().filter(passage => !findPassage(quote.quote, passage)).map(passage => `${where} highlights "${passage}", which is not in quote ${id}`);
    });
  }));
  const onCitations = topic.viewpoints.flatMap(v => citedQuotes(v.body).flatMap(({ ids, phrase }) => {
    const chosen = v.highlights?.get(citationKey(ids, phrase));
    const where = `viewpoint ${v.id}: "${phrase}"`;
    const errors: string[] = [];
    const passages: string[] = [];
    for (const id of ids) {
      const quote = quotes.get(id);
      const picked = chosen?.get(id) ?? [];
      if (!quote) continue; // citationErrors reports it
      if (picked.length === 0) errors.push(`${where} names quote ${id} with no highlight — give the words of it the claim rests on`);
      for (const passage of picked) {
        if (findPassage(quote.quote, passage)) passages.push(passage);
        else errors.push(`${where} highlights "${passage}", which is not in quote ${id}`);
      }
    }
    if (passages.length > 0) {
      const corpus = quoteCorpus(passages);
      for (const figure of figuresIn(phrase)) {
        const before = phrase.slice(0, phrase.indexOf(figure));
        if (!backedRoughly(figure, before, corpus)) errors.push(`${where} states ${figure}, which none of its highlights holds, even rounded`);
      }
    }
    return errors;
  }));
  return [...onVisuals, ...onCitations];
}

export function evidenceErrors(topic: Topic): string[] {
  return [
    ...highlightErrors(topic),
    ...citationTargetErrors(topic, new Map(topic.facts.map(fact => [fact.id, fact]))),
    ...[...topic.facts, ...(topic.extraCharts ?? [])].flatMap(unmarkedObservationErrors),
    ...placementErrors(topic),
  ];
}

/**
 * M3 — a card's chart opens at the observations its links file names, which
 * pick out what the card's point rests on: so each must be an observation of
 * the chart.
 */
function citationTargetErrors(topic: Topic, factById: Map<string, Fact>): string[] {
  return topic.viewpoints.flatMap(v => [...(v.visuals ?? [])].flatMap(([heading, { cite }]) => {
    const [, id, sections] = cite.match(/^#chart-([a-z0-9-]+)\/([a-z0-9,-]+)$/) ?? [];
    const fact = id ? factById.get(id) : undefined;
    if (!fact) return [];
    return sections.split(',').flatMap(section => {
      const what = `viewpoint ${v.id}: "${heading}"'s visual`;
      const link = `#chart-${id}/${section}`;
      const key = observationGroups(fact).get(section);
      // Whether it says what it picks out is M2's to report, for every observation.
      return key && factSlides(topic.slug, fact).some(slide => slideGroups(fact, slide).includes(key)) ? [] : [`${what} ${link} is not an observation of a chart`];
    });
  }));
}

/**
 * M2 — a data panel selects each observation in turn, and a claim in a viewpoint
 * opens the one it cites, so each must say what it picks out on any chart that
 * can show it. An observation with nothing narrower to pick out says `whole`.
 */
function unmarkedObservationErrors(f: Fact): string[] {
  const groups = observationGroups(f);
  return [...groups].flatMap(([id, key]) => f.observationMarks?.[id] || markErrors(f, key, {}).includes(CANNOT_SHOW_MARKS)
    ? []
    : [`chart ${f.id}: "${id}" has no entry in observationMarks`]);
}

/**
 * A viewpoint's `researchNeeded` list and the `#needed` marks in its prose
 * must name the same claims. The marks are invisible to readers, so a mark
 * missing from the list would drop out of the research queue unseen, and a
 * listed claim with no mark would be queued against text that no longer
 * exists.
 */
function researchNeededErrors(topic: Topic): string[] {
  const errors: string[] = [];
  for (const v of topic.viewpoints) {
    const marked = new Set(neededClaims(v.body));
    const listed = new Set(v.researchNeeded ?? []);
    for (const claim of marked) {
      if (!listed.has(claim)) errors.push(`viewpoint ${v.id}: "${claim}" is marked #needed but missing from researchNeeded`);
    }
    for (const claim of listed) {
      if (!marked.has(claim)) errors.push(`viewpoint ${v.id}: researchNeeded lists "${claim}", which no #needed link in the body marks`);
    }
  }
  return errors;
}
