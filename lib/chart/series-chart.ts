import { colorOf, seriesColor } from './colors';
import { comparePeriods, normalizePeriod, periodToYear, periodYear } from '@/lib/content/period';
import type { ObservationMark } from '@/lib/content/types';
import type { Series, SeriesBreak, SeriesLine, SeriesPoint, SeriesReading } from '@/lib/content/types';

/**
 * Everything about a series chart that is arithmetic rather than markup:
 * scales, ticks, the split of a line at a definitional break, and the merged
 * table of numbers. Kept out of the component so it can be tested without a
 * renderer, and so the two size variants provably share one set of scales.
 *
 * The chart is server-rendered SVG with no client JavaScript — the pages are
 * statically generated, and a chart that needs a bundle to appear is a chart
 * that is missing when the reader has JavaScript off, when the page prints,
 * and when the panel is read by a screen reader that never runs the script.
 */

/**
 * Two size variants, both rendered, one shown by a CSS media query.
 *
 * An SVG with a `viewBox` scales its *text* along with everything else, so a
 * single chart tuned for a 660px desktop panel arrives at 7px type on a 390px
 * phone, and one tuned for 390px arrives at cartoon size on desktop. Rendering
 * both and letting CSS choose costs two path strings and keeps the labels at a
 * readable size at either end. The hidden one is `display: none`, so it is out
 * of the accessibility tree rather than duplicated in it.
 */
export type ChartVariant = 'narrow' | 'wide';

/**
 * A series can also be drawn at preview size, for a carousel slide or a
 * slideshow card, sized so its type stays readable there rather than
 * shrinking a full-size chart into the space. A preview is drawn at several
 * shapes, from very wide to nearly square, and the page shows whichever best
 * fills the space it has, so the chart is never squeezed into a band.
 */
export type PreviewVariant = 'preview-wide' | 'preview' | 'preview-broad' | 'preview-medium' | 'preview-tall' | 'preview-portrait';
export type SeriesVariant = ChartVariant | PreviewVariant;

/**
 * Where a preview sits decides the shapes it is drawn at, widest first: a
 * carousel slide is wide, and a slideshow card, which on a phone is most of
 * the screen, can be taller than it is wide. Drawing only the shapes a place can use keeps a page of previews
 * light. A data panel's full chart fills the space left around its controls.
 */
export type PreviewFit = 'wide' | 'card' | 'panel';
export const PREVIEW_VARIANTS: Record<PreviewFit, PreviewVariant[]> = {
  wide: ['preview-wide', 'preview'],
  card: ['preview-medium', 'preview-tall', 'preview-portrait'],
  panel: ['preview-wide', 'preview', 'preview-broad'],
};

export type ChartGeometry = {
  width: number;
  height: number;
  /** Plot rectangle inside the viewBox. */
  left: number;
  top: number;
  plotWidth: number;
  plotHeight: number;
  fontSize: number;
  markerRadius: number;
  /** Label every nth value tick — narrow charts cannot fit them all. */
  valueLabelEvery: number;
  /** In a focus window shorter than three years, a tick every this many months. */
  monthTickStep: number;
};

/** A preview's geometry at a given size, with the same insets and type size at every shape. */
const previewGeometry = (width: number, height: number): ChartGeometry => ({
  width,
  height,
  left: 60,
  top: 10,
  plotWidth: width - 60 - 24,
  plotHeight: height - 10 - 26,
  fontSize: 12,
  markerRadius: 4,
  valueLabelEvery: 1,
  monthTickStep: 2,
});

export const CHART_GEOMETRY: Record<SeriesVariant, ChartGeometry> = {
  'preview-wide': previewGeometry(760, 190),
  preview: previewGeometry(600, 190),
  'preview-broad': previewGeometry(750, 300),
  'preview-medium': previewGeometry(600, 338),
  'preview-tall': previewGeometry(520, 390),
  // A phone's width, so its type stays the size of the narrow chart's.
  'preview-portrait': previewGeometry(360, 540),
  narrow: {
    width: 360,
    height: 250,
    left: 44,
    top: 12,
    plotWidth: 360 - 44 - 10,
    plotHeight: 250 - 12 - 30,
    fontSize: 11,
    markerRadius: 4,
    valueLabelEvery: 2,
    monthTickStep: 3,
  },
  wide: {
    width: 720,
    height: 300,
    left: 56,
    top: 14,
    plotWidth: 720 - 56 - 14,
    plotHeight: 300 - 14 - 34,
    fontSize: 13,
    markerRadius: 4.5,
    valueLabelEvery: 1,
      monthTickStep: 1,
  },
};

/**
 * The small strip of the full range drawn above a focus window. Same left
 * inset and plot width as the main plot at each size, so a year on the strip
 * sits over the same column as on the plot below it.
 */
export type ContextGeometry = Pick<ChartGeometry, 'width' | 'height' | 'left' | 'top' | 'plotWidth' | 'plotHeight' | 'fontSize'>;

export const CONTEXT_GEOMETRY: Record<ChartVariant, ContextGeometry> = {
  narrow: { width: 360, height: 56, left: 44, top: 6, plotWidth: 306, plotHeight: 32, fontSize: 10 },
  wide: { width: 720, height: 64, left: 56, top: 6, plotWidth: 650, plotHeight: 38, fontSize: 11 },
};

/* -------------------------------------------------------------------- ticks */

/** The 1-2-2.5-5-10 ladder: a step a reader can do mental arithmetic in. */
function niceStep(raw: number): number {
  const magnitude = 10 ** Math.floor(Math.log10(raw));
  const normalized = raw / magnitude;
  const stepped = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 2.5 ? 2.5 : normalized <= 5 ? 5 : 10;
  return stepped * magnitude;
}

/** Round off the accumulated float error that `lo + i * step` picks up. */
function tidy(value: number): number {
  return Number(value.toPrecision(12));
}

/**
 * Ticks covering `[min, max]` on round numbers, roughly `target` of them. The
 * outermost ticks become the value domain, so the axis always ends on a
 * number the reader can name.
 */
export function niceTicks(min: number, max: number, target = 7): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max)) return [0];
  if (max === min) {
    const step = niceStep(Math.abs(max) || 1);
    return [tidy(min - step), tidy(min), tidy(min + step)];
  }
  const step = niceStep((max - min) / target);
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks: number[] = [];
  for (let value = lo; value <= hi + step / 1e6; value += step) ticks.push(tidy(value));
  return ticks;
}

/**
 * Ticks for a second value axis that sit on the first axis's gridlines: the
 * same number of intervals, on round numbers covering `[min, max]`. Sharing the
 * gridlines keeps the grid honest — two axes with their own grids would look
 * like one, read wrongly against either.
 */
export function alignedTicks(min: number, max: number, intervals: number): number[] {
  if (!Number.isFinite(min) || !Number.isFinite(max) || intervals < 1) return [0];
  let step = niceStep((max - min) / intervals || Math.abs(max) || 1);
  // Widen the step until the intervals, from a round start, reach the top.
  for (let tries = 0; tries < 20; tries++) {
    const lo = Math.floor(min / step) * step;
    if (lo + intervals * step >= max - step / 1e6) return Array.from({ length: intervals + 1 }, (_, i) => tidy(lo + i * step));
    step = niceStep(step * 1.01);
  }
  return niceTicks(min, max);
}

/**
 * Labels on the time axis. Short annual series label each year: using only
 * decade ticks for a 2019–2025 chart silently produces no labels at all.
 * Longer series retain the sparse decade-style ticks, while always naming
 * both ends of the published range.
 */
/** The steps a time axis labels years at, finest first. */
const YEAR_STEPS = [1, 2, 5, 10, 20, 25, 50, 100];
/** Past this many labels an axis reads as a fence rather than a scale. */
const MAX_YEAR_TICKS = 8;

/**
 * How many years apart an axis labels its years: the finest step whose
 * labels fit the plot's width and come to no more than `MAX_YEAR_TICKS`, so
 * a reader can find a year the text names without counting gridlines. A
 * thirteen-year series gets every other year, not just 2010 and 2020.
 */
export function yearTickStep(fromYear: number, toYear: number, geometry: Pick<ChartGeometry, 'plotWidth' | 'fontSize'>): number {
  const fit = Math.floor(geometry.plotWidth / (tickLabelWidth(String(toYear), geometry.fontSize) + 4));
  const most = Math.max(2, Math.min(MAX_YEAR_TICKS, fit));
  return YEAR_STEPS.find(step => Math.floor((toYear - fromYear) / step) + 1 <= most) ?? YEAR_STEPS[YEAR_STEPS.length - 1];
}

export function yearTicks(fromYear: number, toYear: number, step: number): number[] {
  if (toYear - fromYear <= 10) {
    return Array.from({ length: toYear - fromYear + 1 }, (_, i) => fromYear + i);
  }

  const ticks: number[] = [];
  for (let year = Math.ceil(fromYear / step) * step; year <= toYear; year += step) ticks.push(year);
  return [...new Set([fromYear, ...ticks, toYear])].sort((a, b) => a - b);
}

/* ------------------------------------------------------------- formatting */

/** About 0.6em per digit in the sans tick face, plus a gap. */
/**
 * Where a label sits at the top of a zone running to the plot's right edge: at
 * the zone's start, or, in a zone too narrow to hold it, ending at the right
 * edge and reaching back over the plot, so the edge of the chart never cuts it.
 */
export function zoneLabelPlacement(zoneStart: number, right: number, label: string, fontSize: number): { x: number; anchor: 'start' | 'end' } {
  const fits = right - zoneStart >= tickLabelWidth(label, fontSize) + 8;
  return fits ? { x: zoneStart + 4, anchor: 'start' } : { x: right - 4, anchor: 'end' };
}

export function tickLabelWidth(label: string, fontSize: number): number {
  return label.length * fontSize * 0.6 + 6;
}

/** An event named over the plot: where it falls, where its spell ends if it is one, and its name. */
export type EventToLabel = { at: number; until?: number; label: string };

/**
 * Where an event's name is drawn: `row` counts up from the plot's top edge,
 * and the name is centred on `textX`. A `row` of null means no row had room,
 * so only its line or span is drawn.
 */
export type PlacedEventLabel = EventToLabel & { textX: number; row: number | null };

/** The height of one row of event names over the plot, for type of this size. */
export const eventRowHeight = (fontSize: number) => Math.round(fontSize * 1.6);

/**
 * Lay out the names of the events a chart's point rests on, in rows above its
 * plot. A span's name is centred over the span, which a bracket under it
 * marks; a date's name is centred on its leader, or starts or ends at it.
 * Names keep a clear gap from each other, and no leader crosses another name,
 * so each name reads as belonging to one place. A few arrangements are tried
 * (dates and short spans first, or spans first; a date's name centred,
 * starting or ending at its leader by preference) and the one that names
 * most events wins. A name that fits no row is left out: a chart with a few names it can
 * read beats one whose names pile up.
 */
export function placeEventLabels(
  events: EventToLabel[],
  bounds: { left: number; right: number },
  fontSize: number,
  rows: number
): PlacedEventLabel[] {
  const shown = events
    .filter(event => (event.until ?? event.at) >= bounds.left && event.at <= bounds.right)
    .map(event => ({ ...event, at: Math.max(event.at, bounds.left), until: event.until === undefined ? undefined : Math.min(event.until, bounds.right) }));
  const length = (event: EventToLabel) => (event.until ?? event.at) - event.at;
  const shortFirst = [...shown].sort((a, b) => length(a) - length(b) || a.at - b.at);
  const spansFirst = [...shown].sort((a, b) => Number(a.until === undefined) - Number(b.until === undefined) || length(a) - length(b) || a.at - b.at);
  const tries = [shortFirst, spansFirst].flatMap(order => DATE_NAME_PREFERENCES.map(prefer => placeInOrder(order, prefer, bounds, fontSize, rows)));
  const placed = (labels: Map<EventToLabel, PlacedEventLabel>) => [...labels.values()].filter(label => label.row !== null).length;
  const best = tries.reduce((a, b) => (placed(b) > placed(a) ? b : a));
  return [...shown].sort((a, b) => a.at - b.at).map(event => best.get(event) ?? { ...event, textX: event.at, row: null });
}

/** The positions a date's name is tried at, in each arrangement tried: centred on its leader, starting at it, or ending at it, first. */
const DATE_NAME_PREFERENCES = [['centre', 'start', 'end'], ['start', 'centre', 'end'], ['end', 'centre', 'start']] as const;

/** Each event's name placed in the given order, into the lowest row, and the first position in it, where it fits. */
function placeInOrder(
  order: EventToLabel[],
  prefer: (typeof DATE_NAME_PREFERENCES)[number],
  { left, right }: { left: number; right: number },
  fontSize: number,
  rows: number
): Map<EventToLabel, PlacedEventLabel> {
  const gap = fontSize * 1.2;
  const clear = fontSize * 0.3;
  const placed: Array<{ row: number; from: number; to: number; drops: number[] }> = [];
  // A leader passes another name only well clear of it, or down the edge of a span's bracket (two spans that meet share an edge).
  const passes = (x: number, other: { from: number; to: number; drops: number[] }) =>
    x < other.from - clear || x > other.to + clear || (other.drops.length === 2 && other.drops.some(drop => Math.abs(drop - x) <= clear));
  const result = new Map<EventToLabel, PlacedEventLabel>();
  for (const event of order) {
    const width = tickLabelWidth(event.label, fontSize);
    const fit = (from: number) => Math.min(Math.max(from, left), right - width);
    // A span's name is centred over it; a date's may also start or end at its leader.
    const at = { centre: event.at - width / 2, start: event.at - clear, end: event.at + clear - width };
    const starts = event.until === undefined ? prefer.map(position => fit(at[position])) : [fit((event.at + event.until) / 2 - width / 2)];
    const drops = event.until === undefined ? [event.at] : [event.at, event.until];
    let spot: { row: number; from: number; taken: { from: number; to: number; drops: number[] } } | null = null;
    for (let row = 0; row < rows && !spot; row++) {
      for (const from of starts) {
        // A span's bracket runs its whole width, under the name.
        const taken = event.until === undefined
          ? { from, to: from + width, drops }
          : { from: Math.min(from, event.at), to: Math.max(from + width, event.until), drops };
        const fits = placed.every(other =>
          other.row === row ? taken.to + gap <= other.from || taken.from >= other.to + gap
            // Its leaders pass the names below it, and the leaders of names above it pass it.
            : other.row < row ? drops.every(x => passes(x, other)) : other.drops.every(x => passes(x, taken))
        );
        if (fits) { spot = { row, from, taken }; break; }
      }
    }
    if (spot) placed.push({ row: spot.row, ...spot.taken });
    result.set(event, { ...event, textX: spot ? spot.from + width / 2 : event.at, row: spot?.row ?? null });
  }
  return result;
}

/**
 * The geometry with its plot moved right, and narrowed, until the widest value
 * label fits left of it: a unit on every tick ("500 kg") can outgrow the
 * fixed inset. The canvas keeps its size, so the chart's shape is unchanged.
 */
function roomForTicks(geometry: ChartGeometry, labels: string[]): ChartGeometry {
  const needed = Math.ceil(Math.max(0, ...labels.map(label => tickLabelWidth(label, geometry.fontSize))) + 8);
  if (needed <= geometry.left) return geometry;
  return { ...geometry, left: needed, plotWidth: geometry.plotWidth - (needed - geometry.left) };
}

/**
 * The geometry with its plot narrowed until a right-hand axis's widest label
 * fits right of it, as `roomForTicks` makes room on the left.
 */
function roomOnRight(geometry: ChartGeometry, labels: string[]): ChartGeometry {
  const needed = Math.ceil(Math.max(0, ...labels.map(label => tickLabelWidth(label, geometry.fontSize))) + 8);
  const inset = geometry.width - geometry.left - geometry.plotWidth;
  return needed <= inset ? geometry : { ...geometry, plotWidth: geometry.plotWidth - (needed - inset) };
}

/** The gap between two value axes stacked on the left, so their columns of numbers read as two. */
const STACKED_AXIS_GAP = 16;

/**
 * The geometry with its plot moved right, and narrowed, until two columns of
 * value labels fit left of it: the reading's own beside the plot, and the one
 * drawn alongside further out. Also returns where that outer column ends.
 */
function roomForStackedTicks(geometry: ChartGeometry, own: string[], outer: string[]): { geometry: ChartGeometry; outerX: number } {
  const widest = (labels: string[]) => Math.max(0, ...labels.map(label => tickLabelWidth(label, geometry.fontSize)));
  const ownColumn = widest(own);
  const needed = Math.ceil(8 + ownColumn + STACKED_AXIS_GAP + widest(outer));
  const fitted = needed <= geometry.left ? geometry : { ...geometry, left: needed, plotWidth: geometry.plotWidth - (needed - geometry.left) };
  return { geometry: fitted, outerX: fitted.left - 8 - ownColumn - STACKED_AXIS_GAP };
}

/**
 * Drop interior ticks too close to a neighbour to fit their labels, working
 * from the left so the kept ones stay evenly spread. The ends are always kept:
 * they name the published range. A 1950–2026 axis at 390px otherwise prints
 * "2020" over "2026", and a yearly 2017–2026 axis runs its years together.
 */
export function dropCrowdedTicks<T extends { x: number; label: string }>(ticks: T[], fontSize: number): T[] {
  if (ticks.length <= 2) return ticks;
  const first = ticks[0];
  const last = ticks[ticks.length - 1];
  const fits = (a: T, b: T) =>
    Math.abs(a.x - b.x) >= (tickLabelWidth(a.label, fontSize) + tickLabelWidth(b.label, fontSize)) / 2;
  const kept = [first];
  for (const tick of ticks.slice(1, -1)) {
    if (fits(tick, kept[kept.length - 1]) && fits(tick, last)) kept.push(tick);
  }
  return [...kept, last];
}

const MONTH_NAMES = new Set([
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
]);

/**
 * Lower-case only the first letter, so a label can follow "by" mid-sentence:
 * "Year of NCSL count" → "year of NCSL count". Leaves the label as written
 * when its first word is an acronym (two or more capitals: "EAVS cycle") or
 * a month ("November general election").
 */
export function midSentence(label: string): string {
  const firstWord = label.split(/\s/, 1)[0];
  if ((firstWord.match(/[A-Z]/g) ?? []).length >= 2 || MONTH_NAMES.has(firstWord)) return label;
  return label.charAt(0).toLowerCase() + label.slice(1);
}

export type SeriesUnit = SeriesReading['unit'];

const MINUS = '−';

function withSign(magnitude: string, negative: boolean): string {
  return negative ? `${MINUS}${magnitude}` : magnitude;
}

/** The exact value, for the data table: `1,441,000` · `2.10%`. */
export function formatValue(value: number, unit: SeriesUnit): string {
  if (unit === 'percent') return withSign(`${Math.abs(value).toFixed(2)}%`, value < 0);
  return withSign(Math.abs(value).toLocaleString('en-GB'), value < 0);
}

/**
 * The value for an axis tick: `1.5m` · `250k` · `10,000` · `0` · `2.5%`.
 * Below 100,000 it is written in full: beside a unit such as kg, readers
 * take "10k" to be 10 kg and miss the thousand.
 */
export function formatTick(value: number, unit: SeriesUnit): string {
  if (unit === 'percent') {
    if (value === 0) return '0%';
    return withSign(`${tidy(Math.abs(value))}%`, value < 0);
  }
  const magnitude = Math.abs(value);
  if (magnitude === 0) return '0';
  if (magnitude >= 1_000_000) return withSign(`${tidy(magnitude / 1_000_000)}m`, value < 0);
  if (magnitude >= 100_000) return withSign(`${tidy(magnitude / 1000)}k`, value < 0);
  return withSign(magnitude.toLocaleString('en-GB'), value < 0);
}

/* ------------------------------------------------------------------ colour */

/**
 * Colour follows the entity, not its position in a list: a line called
 * "Immigration" gets the same slot in the absolute chart and the
 * share-of-population chart, so a reader learns the key once. Slots are
 * assigned in first-appearance order across the whole series and never
 * recycled. The shared palette carries eight slots, enough for substantive
 * breakdowns while keeping a line's colour stable across every reading.
 */
export function seriesSlots(series: Series): Map<string, number> {
  const slots = new Map<string, number>();
  for (const reading of series.readings) {
    for (const line of reading.lines) {
      if (!slots.has(line.name)) slots.set(line.name, slots.size + 1);
    }
  }
  return slots;
}

/** The breaks a line crosses: those naming it, and those naming no line, which apply to every line. */
export function breaksFor(breaks: SeriesBreak[], lineName: string): SeriesBreak[] {
  return breaks.filter(gap => !gap.lines || gap.lines.includes(lineName));
}

/* ------------------------------------------------------------------ layout */

export type PlottedPoint = { x: number; y: number; point: SeriesPoint };

/**
 * How a stretch of line is drawn. `estimate` covers estimates and
 * provisional values alike — both are dotted; only the table tells them apart.
 */
export type RunKind = 'measured' | 'estimate' | 'forecast';

export type PlottedRun = { kind: RunKind; points: PlottedPoint[] };

/** The dashed step between the last point before a break and the first after it. */
export type Bridge = { from: PlottedPoint; to: PlottedPoint; period: string };

export type PlottedLine = {
  name: string;
  slot: number;
  /** Its colour: the one its author named, else its slot's. A context line is grey only where it is named at its end. */
  color: string;
  /** Drawn thin and grey behind the others: a line there only for context. */
  context: boolean;
  /** The value axis the line is read against: the reading's own on the left, or the one drawn alongside it on the right. */
  axis: 'left' | 'right';
  /** Contiguous stretches of the line, split at breaks and wherever the drawing changes kind. */
  runs: PlottedRun[];
  /** The segments that step across a break — drawn dashed, never as smooth line, each ending in its break's marker. */
  bridges: Bridge[];
  /** Estimate and provisional points, drawn as hollow markers when the reading is sparse enough to mark points. */
  hollow: PlottedPoint[];
  /** Measured points, each drawn as a dot when the line is sparse enough for dots to stay apart (`DOT_LIMIT`). */
  dots: PlottedPoint[];
  last: PlottedPoint;
  /** In a stacked reading, the band the line fills: its own points along the top, and the total of the lines below along the floor. */
  band?: { top: PlottedPoint[]; floor: PlottedPoint[] };
};

export type ValueTick = { value: number; y: number; label: string | null; /** The top of a panel's axis: its maximum, set apart so a reader sees each panel's own scale. */ max?: boolean };
export type TimeTick = { year: number; x: number; label: string };
export type BreakMark = { period: string; label: string; note: string; x: number };

/** A line's name, set at the line's right end in place of a legend key. */
export type EndLabel = { name: string; color: string; /** A grey line, there to be compared with. */ context: boolean; lines: string[]; x: number; y: number; /** Where the line itself ends, which the label is joined to. */ from: { x: number; y: number } };

/** A level the lines are read against: a legal limit, a threshold, a tie. */
export type ReferenceMark = { label: string; y: number; /** Where its label sits: over the stretch of the line with most room around it. */ labelX: number; labelY: number; anchor: 'start' | 'middle' | 'end' };

export type ReadingLayout = {
  /** The variant's geometry, its plot narrowed to make room for a right-hand axis when there is one, and lowered under the rows of event names. */
  geometry: ChartGeometry;
  lines: PlottedLine[];
  valueTicks: ValueTick[];
  /** The ticks of the reading drawn alongside, on the same gridlines, when there is one. */
  secondTicks: ValueTick[];
  /**
   * Where that second axis's labels sit: right of the plot, starting at `x`,
   * or left of the reading's own axis, ending at `x`.
   */
  secondAxis: { side: 'left' | 'right'; x: number } | null;
  timeTicks: TimeTick[];
  /** Each line's name at its end, when asked for and there is room for all of them; else null, and the chart needs its legend. */
  endLabels: EndLabel[] | null;
  reference: ReferenceMark | null;
  breaks: BreakMark[];
  /** The y of value 0, when zero is inside the domain — the line a net series crosses. */
  zeroY: number | null;
  /** Where the forecast zone starts: the first forecast period on any line. It runs to the plot's right edge. */
  forecastX: number | null;
  /** The "not measured since" band, from the last point to where the band ends. */
  unmeasured: { x0: number; x1: number } | null;
  /** The names of the events the chart's point rests on, in rows above the plot. */
  eventLabels: PlacedEventLabel[];
  /**
   * A reading drawn as panels: each panel's place, title and value axis, top
   * to bottom. The reading's own `valueTicks` are then empty, as each panel
   * has its own. Null for an ordinary plot.
   */
  panels: PanelLayout[] | null;
  /** Where a period falls on the plot, for drawing over it. */
  x: (period: string) => number;
  /** Where a value falls on the plot, for drawing over it. */
  y: (value: number) => number;
  /** Where a value of the reading drawn alongside falls on the plot. */
  y2: (value: number) => number;
};

/** The reading `reading` draws on its plot against a right-hand axis, if it names one. */
export function alongsideOf(series: Pick<Series, 'readings'>, reading: SeriesReading): SeriesReading | undefined {
  return reading.alongside ? series.readings.find(r => r.id === reading.alongside) : undefined;
}

/** The readings that have a plot of their own: every one not drawn alongside another. */
export function plottedReadings(series: Pick<Series, 'readings'>): SeriesReading[] {
  return series.readings.filter(reading => !series.readings.some(other => other.alongside === reading.id));
}

/** The id of the reading whose plot draws reading `id`: the one drawing it alongside, else itself. */
export function plotReadingId(series: Pick<Series, 'readings'>, id: string): string {
  return series.readings.find(reading => reading.alongside === id)?.id ?? id;
}

/** One line of a plot, with the unit and axis it is read against. */
export type DrawnLine = { line: SeriesLine; unit: SeriesUnit; axis: 'left' | 'right' };

/** Every line a reading's plot draws: its own, against the left axis, then any drawn alongside, against the right. */
export function drawnLines(series: Pick<Series, 'readings'>, reading: SeriesReading): DrawnLine[] {
  const partner = alongsideOf(series, reading);
  return [
    ...reading.lines.map(line => ({ line, unit: reading.unit, axis: 'left' as const })),
    ...(partner?.lines.map(line => ({ line, unit: partner.unit, axis: 'right' as const })) ?? []),
  ];
}

/** Hollow markers are drawn only when a reading is sparse enough that points read as points. */
export const HOLLOW_MARKER_LIMIT = 120;

/**
 * A line with at most this many points in view has a dot on every measured
 * point, so a reader can see which periods were measured and that the line
 * between them is drawn, not data. Thirty stay apart on a phone's plot.
 */
export const DOT_LIMIT = 30;

export function runKind(point: SeriesPoint): RunKind {
  if (point.status === 'forecast') return 'forecast';
  return point.status ? 'estimate' : 'measured';
}

const KIND_RANK: Record<RunKind, number> = { measured: 0, estimate: 1, forecast: 2 };

/**
 * Cut a line into runs, at definitional breaks and wherever its drawing
 * changes.
 *
 * At a break the two points either side are still drawn, and still joined —
 * but by a dashed bridge rather than by the same solid stroke as the rest, so
 * the reader can see that the two ends of it were not measured the same way.
 * Smoothing over a definitional break is how a chart lies without any number
 * being wrong.
 *
 * Within a stretch, a segment takes the weaker of its two ends' kinds — a
 * segment touching an estimate is dotted, one touching a forecast is a
 * forecast — so runs of different kinds share their joining point and the
 * line stays unbroken.
 */
export function splitRuns(
  points: PlottedPoint[],
  breakPeriods: string[]
): { runs: PlottedRun[]; bridges: Bridge[] } {
  const runs: PlottedRun[] = [];
  const bridges: Bridge[] = [];
  let run: PlottedRun | null = null;

  for (const plotted of points) {
    if (run === null) {
      run = { kind: runKind(plotted.point), points: [plotted] };
      continue;
    }
    const previous: PlottedPoint = run.points[run.points.length - 1];
    const crossed = breakPeriods.find(
      (period) =>
        comparePeriods(previous.point.period, period) < 0 &&
        comparePeriods(period, plotted.point.period) <= 0
    );
    if (crossed !== undefined) {
      bridges.push({ from: previous, to: plotted, period: crossed });
      runs.push(run);
      run = { kind: runKind(plotted.point), points: [plotted] };
      continue;
    }
    const a = runKind(previous.point);
    const b = runKind(plotted.point);
    const kind = KIND_RANK[a] >= KIND_RANK[b] ? a : b;
    // A run's first segment decides its kind.
    if (run.points.length === 1) run.kind = kind;
    if (run.kind === kind) {
      run.points.push(plotted);
    } else {
      runs.push(run);
      run = { kind, points: [previous, plotted] };
    }
  }
  if (run !== null) runs.push(run);
  return { runs, bridges };
}

/**
 * Where the time axis ends: the series coverage, or the end of a "not
 * measured since" band. The loader fills the band's `until` from the topic's
 * `lastUpdated` when the author leaves it out.
 */
export function axisEnd(series: Series): string {
  const until = series.notMeasuredSince?.until;
  return until !== undefined && comparePeriods(until, series.coverage.to) > 0 ? until : series.coverage.to;
}

export type UnmeasuredSpan = { from: string; until: string; label: string; note: string; source: number };

/** The "not measured since" band as dates, or undefined when the series has none (or it has no length). */
export function unmeasuredSpan(series: Series): UnmeasuredSpan | undefined {
  const band = series.notMeasuredSince;
  const until = axisEnd(series);
  if (!band || until === series.coverage.to) return undefined;
  return { from: series.coverage.to, until, label: band.label, note: band.note, source: band.source };
}

/* ------------------------------------------------------------ focus window */

export type FocusWindow = { from: string; to: string };

/** The period a series' `focus` draws at readable scale, or null when it has none. */
export function focusWindow(series: Series): FocusWindow | null {
  return series.focus ? { from: series.focus.from, to: series.focus.to ?? series.coverage.to } : null;
}

/** Whether `period` falls inside `[from, to]`, with a year- or month-precision end running to its own end. */
export function periodWithin(period: string, { from, to }: FocusWindow): boolean {
  return comparePeriods(period, from) >= 0 && (comparePeriods(period, to) <= 0 || period.startsWith(to));
}

/**
 * The points of a line inside the window, plus the nearest point either
 * side, so the line runs in from the plot's edges (clipped there) rather
 * than starting at the first in-window value as if nothing came before.
 */
export function pointsAround(points: SeriesPoint[], window: FocusWindow): SeriesPoint[] {
  const first = points.findIndex((p) => comparePeriods(p.period, window.from) >= 0);
  if (first < 0) return points.slice(-1);
  let last = first;
  while (last + 1 < points.length && periodWithin(points[last + 1].period, window)) last += 1;
  return points.slice(Math.max(0, first - 1), Math.min(points.length, last + 2));
}

/**
 * Thin a dense line to what a plot `columns` pixels wide can show: the first
 * and last points, and the lowest and highest point in each pixel column, in
 * order. Keeping both extremes of every column is what lets a one-day spike
 * survive; an average or every-nth sample would sand it off.
 */
export function decimate(points: SeriesPoint[], columns: number): SeriesPoint[] {
  if (points.length <= 2 || columns < 1) return points;
  const t0 = periodToYear(points[0].period);
  const span = periodToYear(points[points.length - 1].period) - t0 || 1;
  const keep = new Set<number>([0, points.length - 1]);
  let column = -1;
  let low = 0;
  let high = 0;
  points.forEach((point, index) => {
    const c = Math.min(columns - 1, Math.floor(((periodToYear(point.period) - t0) / span) * columns));
    if (c !== column) {
      if (column >= 0) keep.add(low).add(high);
      column = c;
      low = index;
      high = index;
      return;
    }
    if (point.value < points[low].value) low = index;
    if (point.value > points[high].value) high = index;
  });
  keep.add(low).add(high);
  return [...keep].sort((a, b) => a - b).map((index) => points[index]);
}

/** Decimate only when a line has more than twice as many points as the plot is wide. */
function thinned(points: SeriesPoint[], plotWidth: number): SeriesPoint[] {
  return points.length > 2 * plotWidth ? decimate(points, Math.round(plotWidth)) : points;
}

const MONTH_ABBREVIATIONS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Time ticks for a focus window: whole years when it spans three years or
 * more; otherwise the first of every `monthTickStep`th month (every month
 * wide, Jan/Apr/Jul/Oct narrow), naming the year on the first tick and on
 * every January.
 */
export function windowTicks(
  window: FocusWindow,
  geometry: ChartGeometry,
  x: (period: string) => number
): TimeTick[] {
  const from = periodToYear(window.from);
  const to = periodToYear(window.to);
  if (to - from >= 3) {
    return yearTicks(Math.ceil(from), Math.floor(to), yearTickStep(Math.ceil(from), Math.floor(to), geometry)).map((year) => ({ year, x: x(String(year)), label: String(year) }));
  }
  const ticks: TimeTick[] = [];
  const [startYear, startMonth] = normalizePeriod(window.from).split('-').map(Number);
  for (let index = startYear * 12 + startMonth - 1; ; index += 1) {
    const year = Math.floor(index / 12);
    const month = index % 12;
    const period = `${year}-${String(month + 1).padStart(2, '0')}`;
    if (periodToYear(period) < from) continue;
    if (periodToYear(period) > to) break;
    if (month % geometry.monthTickStep !== 0) continue;
    const named = ticks.length === 0 || month === 0;
    ticks.push({ year: periodToYear(period), x: x(period), label: named ? `${MONTH_ABBREVIATIONS[month]} ${year}` : MONTH_ABBREVIATIONS[month] });
  }
  return ticks;
}

/**
 * The span a value axis covers: the values, and zero when `fromZero`. An axis
 * reaches zero unless its reading sets `zeroBased: false`, as a line from 22
 * to 58 on an axis starting at 20 reads as nearly tripling when it did not.
 */
function valueSpan(values: number[], fromZero: boolean): [number, number] {
  return fromZero ? [Math.min(0, ...values), Math.max(0, ...values)] : [Math.min(...values), Math.max(...values)];
}

/** The width of one character of a line's name, as a share of the type size: proportional text, so narrower than an axis number. */
const LABEL_CHAR = 0.56;
/** The most of the drawing's width that names at the lines' ends may take. */
const END_LABEL_SHARE = 0.26;
/** The space between a line's end and its name. */
const END_LABEL_GAP = 16;
const LABEL_LINE_HEIGHT = 1.15;

/** A name broken at its spaces into at most two lines of `max` characters, or null when it will not go. */
export function wrapLabel(name: string, max: number): string[] | null {
  if (name.length <= max) return [name];
  const words = name.split(' ');
  for (let i = words.length - 1; i > 0; i--) {
    const [first, second] = [words.slice(0, i).join(' '), words.slice(i).join(' ')];
    if (first.length <= max) return second.length <= max ? [first, second] : null;
  }
  return null;
}

/**
 * Each line's name just right of its end, moved up or down only as far as
 * keeps names off each other. Null when a line stops short of the plot's
 * edge, or a name would have to sit too far from its line to be read with it.
 */
function placeEndLabels(lines: PlottedLine[], wrapped: Array<string[] | null>, geometry: ChartGeometry): EndLabel[] | null {
  const { left, top, plotWidth, plotHeight, fontSize, markerRadius } = geometry;
  const right = left + plotWidth;
  const height = fontSize * LABEL_LINE_HEIGHT;
  if (lines.some(line => line.last.x < right - plotWidth * 0.03)) return null;
  const labels = lines.map((line, i) => {
    // A stacked line's name belongs to its band, so it sits at the middle of it.
    const floor = line.band?.floor[line.band.floor.length - 1].y;
    const y = floor === undefined ? line.last.y : (line.last.y + floor) / 2;
    return { name: line.name, color: line.color, context: line.context, lines: wrapped[i] ?? [line.name], x: right + END_LABEL_GAP, y, from: { x: line.last.x + markerRadius, y } };
  }).sort((a, b) => a.y - b.y);
  const half = (label: EndLabel) => (label.lines.length * height) / 2;
  // Down the list each name clears the one above it; back up it, the foot of the plot pushes the last ones up.
  labels.forEach((label, i) => { label.y = Math.max(label.y, i > 0 ? labels[i - 1].y + half(labels[i - 1]) + half(label) : top - markerRadius + half(label)); });
  for (let i = labels.length - 1; i >= 0; i--) {
    const floor = i === labels.length - 1 ? top + plotHeight + height / 2 : labels[i + 1].y - half(labels[i + 1]);
    labels[i].y = Math.min(labels[i].y, floor - half(labels[i]));
  }
  const fits = labels.every(label => label.y - half(label) >= 0 && Math.abs(label.y - label.from.y) <= fontSize * 4);
  return fits ? labels : null;
}

/** Whether every line can be named at its end at every one of `variants`, so the legend can go. */
export function namesFit(series: Series, reading: SeriesReading, variants: SeriesVariant[], windows: Array<FocusWindow | undefined>): boolean {
  // The legend also carries a line's own published range and its definition, which a name at its end cannot.
  if (hasOwnSpans(series) || reading.lines.some(line => line.glossary)) return false;
  return variants.every(variant => windows.every(window => layoutReading(series, reading, variant, window, { names: true }).endLabels !== null));
}

/** The reference line's label, over whichever third of the line the data stays furthest from. */
function placeReference({ label }: { label: string }, y: number, lines: PlottedLine[], geometry: ChartGeometry): ReferenceMark {
  const { left, plotWidth, top, plotHeight, fontSize } = geometry;
  const width = label.length * fontSize * LABEL_CHAR;
  const spots = [
    { labelX: left + 6, anchor: 'start' as const, from: left, to: left + width + 6 },
    { labelX: left + plotWidth / 2, anchor: 'middle' as const, from: left + (plotWidth - width) / 2, to: left + (plotWidth + width) / 2 },
    { labelX: left + plotWidth - 6, anchor: 'end' as const, from: left + plotWidth - width - 6, to: left + plotWidth },
  ].flatMap(spot => [y - fontSize * 0.45, y + fontSize * 1.1].map(labelY => ({ ...spot, labelY })));
  const points = lines.flatMap(line => line.runs.flatMap(run => run.points));
  const clearance = (spot: (typeof spots)[number]) => {
    const middle = spot.labelY - fontSize * 0.35;
    if (middle < top || middle > top + plotHeight - fontSize / 2) return -1;
    return Math.min(plotHeight, ...points.filter(p => p.x >= spot.from - 8 && p.x <= spot.to + 8).map(p => Math.abs(p.y - middle)));
  };
  const best = spots.reduce((a, b) => (clearance(b) > clearance(a) + 1 ? b : a));
  return { label, y, labelX: best.labelX, labelY: best.labelY, anchor: best.anchor };
}

/** A time tick's label kept whole inside the drawing: the last year is nudged in rather than cut at the edge. */
function insideFrame(tick: TimeTick, geometry: Pick<ChartGeometry, 'width' | 'fontSize'>): number {
  const half = (tick.label.length * geometry.fontSize * 0.6) / 2;
  return Math.min(tick.x, geometry.width - half);
}

/* ------------------------------------------------------------------ panels */

/** A panel of a reading drawn as panels: its title and the lines drawn in it. */
export type SeriesPanel = { title: string; lines: string[] };

/**
 * The panels a reading is drawn as, top to bottom, in the order their first
 * line comes: lines naming the same `panel` share one, and a line naming none
 * has its own, titled with its name.
 */
export function seriesPanels(reading: Pick<SeriesReading, 'lines'>): SeriesPanel[] {
  const panels: SeriesPanel[] = [];
  for (const line of reading.lines) {
    const title = line.panel ?? line.name;
    const found = panels.find(panel => panel.title === title);
    if (found) found.lines.push(line.name);
    else panels.push({ title, lines: [line.name] });
  }
  return panels;
}

/** The key of a drawing of some of a reading's panels: their indices, in order, joined by commas. */
export function panelsKey(indices: readonly number[]): string {
  return [...indices].sort((a, b) => a - b).join(',');
}

/** One panel as laid out: where it is drawn, its title's baseline, and its own value axis. */
export type PanelLayout = SeriesPanel & {
  top: number;
  height: number;
  titleY: number;
  valueTicks: ValueTick[];
  /** The y of its zero, when zero is inside its domain. */
  zeroY: number | null;
  y: (value: number) => number;
};

/**
 * Each further panel makes the drawing this much taller, as a share of the
 * variant's plot height, so a panel keeps room for its line. The shapes a
 * slideshow card is drawn at keep their size: the card has a fixed shape,
 * which the drawing must fill.
 */
const PANEL_GROWTH = 0.4;
const CARD_SHAPES: ReadonlySet<SeriesVariant> = new Set(['preview-medium', 'preview-tall', 'preview-portrait']);

/** A variant's geometry made taller for `count` stacked panels, except at a card's own shapes. */
export function panelGeometry(base: ChartGeometry, variant: SeriesVariant, count: number): ChartGeometry {
  if (count < 2 || CARD_SHAPES.has(variant)) return base;
  const extra = Math.round(base.plotHeight * PANEL_GROWTH * (count - 1));
  return { ...base, height: base.height + extra, plotHeight: base.plotHeight + extra };
}

/** The room over each panel for its title, for type of this size. */
export const panelTitleHeight = (fontSize: number) => Math.round(fontSize * 1.5);
/**
 * The empty space between one panel's baseline and the next panel's title:
 * wide enough that each panel reads as a chart of its own, with its own
 * scale, rather than as one plot running on.
 */
export const panelGap = (fontSize: number) => Math.round(fontSize * 2.2);
/** A panel at least this many type sizes tall has room to label every tick; a shorter one labels only its zero and its maximum. */
const PANEL_ALL_LABELS = 9;

/**
 * The panels stacked down the plot area, each with a title row over it and a
 * gap under it, sharing the height equally. Each panel's value axis is fitted
 * to its own lines, from zero unless the reading says otherwise, with fewer
 * ticks than a full plot, as a panel is short. Its maximum is always
 * labelled, and marked as the maximum, so the reader sees that each panel has
 * its own scale; a short panel labels only that and its zero.
 */
export function stackPanels(
  panels: Array<SeriesPanel & { values: number[] }>,
  geometry: Pick<ChartGeometry, 'top' | 'plotHeight' | 'fontSize'>,
  fromZero: boolean,
  label: (value: number) => string
): PanelLayout[] {
  const title = panelTitleHeight(geometry.fontSize);
  const gap = panelGap(geometry.fontSize);
  const height = Math.max(1, (geometry.plotHeight - panels.length * title - (panels.length - 1) * gap) / panels.length);
  return panels.map(({ values, ...panel }, i) => {
    const top = geometry.top + i * (title + height + gap) + title;
    const ticks = niceTicks(...valueSpan(values, fromZero), height < geometry.fontSize * 6 ? 2 : 4);
    const [min, max] = [ticks[0], ticks[ticks.length - 1]];
    const y = (value: number) => top + height - ((value - min) / (max - min || 1)) * height;
    return {
      ...panel,
      top,
      height,
      titleY: top - geometry.fontSize * 0.45,
      valueTicks: ticks.map((value, j) => {
        const end = j === 0 || j === ticks.length - 1;
        return { value, y: y(value), label: end || height >= geometry.fontSize * PANEL_ALL_LABELS ? label(value) : null, ...(j === ticks.length - 1 ? { max: true } : {}) };
      }),
      zeroY: min <= 0 && max >= 0 ? y(0) : null,
      y,
    };
  });
}

/**
 * Lay out one reading's plot. With a `window`, the x domain is the window and
 * the y domain is fitted to the values inside it (plus the nearest point
 * either side, and zero — see `valueSpan`); the caller clips the lines
 * at the plot edges. Without one, the domain is the full published range and
 * a dense line is decimated.
 */
export function layoutReading(
  series: Series,
  reading: SeriesReading,
  variant: SeriesVariant,
  window?: FocusWindow,
  /** Name each line at its end, if every name fits (`namesFit`). */
  { names = false }: { names?: boolean } = {}
): ReadingLayout {
  const panelled = reading.panels ? seriesPanels(reading) : null;
  const base = panelled ? panelGeometry(CHART_GEOMETRY[variant], variant, panelled.length) : CHART_GEOMETRY[variant];
  const partner = alongsideOf(series, reading);
  const slots = seriesSlots(series);

  const drawn = drawnLines(series, reading);
  // A stacked reading is never thinned: thinning keeps each line's own
  // extremes, which would leave the bands' periods out of step.
  const shown = drawn.map(({ line }) =>
    window ? pointsAround(line.points, window) : reading.stacked ? line.points : thinned(line.points, base.plotWidth)
  );
  // Each stacked line sits on the total of the lines before it, so its top
  // edge is that running total and the top line's is the whole.
  const floors = reading.stacked ? stackFloors(shown) : null;
  const floorOf = (line: number, point: number) => floors?.[line][point] ?? 0;
  const valuesOn = (axis: DrawnLine['axis']) => shown.flatMap((points, i) => (drawn[i].axis === axis ? points.map((p, j) => p.value + floorOf(i, j)) : []));
  const values = [...valuesOn('left'), ...(reading.reference ? [reading.reference.value] : [])];
  // Two axes are compared by their slopes, which only mean the same on both if
  // both start at zero, so a plot with a reading alongside always does.
  const fromZero = reading.zeroBased !== false || partner !== undefined;
  const ticks = niceTicks(...valueSpan(values, fromZero));
  const valueMin = ticks[0];
  const valueMax = ticks[ticks.length - 1];
  const tickText = (value: number, on: SeriesReading = reading) => {
    const number = formatTick(value, on.unit);
    if (!on.tickUnit) return number;
    // A dollar sign goes before its number: "$40,000", not "40,000 $".
    return on.tickUnit === '$' ? `$${number}` : `${number} ${on.tickUnit}`;
  };
  const rightValues = valuesOn('right');
  const secondTicks = partner ? alignedTicks(...valueSpan(rightValues, true), ticks.length - 1) : [];
  // Panels each fit their own axis, so the left inset must hold the widest label of any of them.
  const panelValues = panelled?.map(panel => ({ ...panel, values: shown.flatMap((points, i) => (panel.lines.includes(drawn[i].line.name) ? points.map(p => p.value) : [])) }));
  const panelLabels = panelValues?.flatMap(panel => niceTicks(...valueSpan(panel.values, fromZero), 4).map(value => tickText(value))) ?? [];
  const ownLabels = panelled ? panelLabels : ticks.map(value => tickText(value));
  const secondLabels = partner ? secondTicks.map(value => tickText(value, partner)) : [];
  const stacked = partner && reading.alongsideAxis === 'left' ? roomForStackedTicks(base, ownLabels, secondLabels) : null;
  const leftFitted = roomForTicks(base, ownLabels);
  const wrapped = names ? drawn.map(({ line }) => wrapLabel(line.name, Math.floor((base.width * END_LABEL_SHARE) / (base.fontSize * LABEL_CHAR)))) : [];
  const nameable = names && !partner && !panelled && drawn.length > 1 && wrapped.every(lines => lines !== null);
  const nameRoom = nameable ? Math.max(...wrapped.flatMap(lines => lines ?? []).map(text => text.length)) * base.fontSize * LABEL_CHAR + END_LABEL_GAP + base.markerRadius : 0;
  const fitted = stacked ? stacked.geometry : partner ? roomOnRight(leftFitted, secondLabels)
    : nameable ? { ...leftFitted, plotWidth: Math.min(leftFitted.plotWidth, base.width - leftFitted.left - Math.ceil(nameRoom)) } : leftFitted;
  const secondAxis = !partner ? null : stacked ? { side: 'left' as const, x: stacked.outerX } : { side: 'right' as const, x: fitted.left + fitted.plotWidth + 8 };

  // The declared coverage, not the data, sets the time domain: the two are
  // equal by rule 14, and saying so here means the axis is drawn from the
  // promise the series makes about its source. A "not measured since" band
  // extends it to the band's end, so the gap has room to be seen.
  const end = window ? window.to : axisEnd(series);
  // A monthly series under three years long gets month ticks too: year ticks
  // would label a one-year series "2026" and nothing else.
  const shortMonthly = !window && series.coverage.from.includes('-') && periodToYear(end) - periodToYear(series.coverage.from) < 3;
  const start = window ? window.from : series.coverage.from;
  const fromYear = periodToYear(start);
  const toYear = periodToYear(end);

  const x = (period: string) =>
    fitted.left +
    ((periodToYear(period) - fromYear) / (toYear - fromYear || 1)) * fitted.plotWidth;

  // The events the chart's point rests on, named in rows above the plot,
  // which gives up as much height as the rows it uses. A phone's drawing has
  // room for fewer rows than a desktop's.
  const eventLabels = placeEventLabels(
    series.events.flatMap(event => event.onCard ? [{ at: x(event.period), until: event.until ? x(event.until) : undefined, label: event.onCard }] : []),
    { left: fitted.left, right: fitted.left + fitted.plotWidth },
    fitted.fontSize,
    variant === 'narrow' || variant === 'preview-portrait' ? 2 : 3
  );
  const rowsUsed = Math.max(0, ...eventLabels.map(label => (label.row ?? -1) + 1));
  const band = rowsUsed * eventRowHeight(fitted.fontSize);
  const geometry = { ...fitted, top: fitted.top + band, plotHeight: fitted.plotHeight - band };
  const scale = (domain: number[]) => (value: number) =>
    geometry.top +
    geometry.plotHeight -
    ((value - domain[0]) / (domain[domain.length - 1] - domain[0] || 1)) * geometry.plotHeight;
  const y = scale(ticks);
  const y2 = scale(secondTicks);
  const panels = panelValues ? stackPanels(panelValues, geometry, fromZero, value => tickText(value)) : null;
  // In a panel, every line takes the colour and marker of the panel's first
  // line: the panel's title names what is drawn, and the gap between two of
  // its lines, where the source changed, speaks for itself, so no key is needed.
  const slotOf = (name: string) => slots.get(panels?.find(panel => panel.lines.includes(name))?.lines[0] ?? name) ?? 1;
  const panelY = (name: string) => panels?.find(panel => panel.lines.includes(name))?.y;

  const markPoints = shown.reduce((n, points) => n + points.length, 0) <= HOLLOW_MARKER_LIMIT;

  const lines: PlottedLine[] = drawn.map(({ line, axis }, index) => {
    const yOf = panelY(line.name) ?? (axis === 'right' ? y2 : y);
    const plotted = shown[index].map((point, j) => ({ x: x(point.period), y: yOf(point.value + floorOf(index, j)), point }));
    const { runs, bridges } = splitRuns(plotted, breaksFor(series.breaks, line.name).map((b) => b.period));
    return {
      name: line.name,
      slot: slotOf(line.name),
      color: line.color === 'grey' && !names ? seriesColor(slotOf(line.name)) : colorOf(slotOf(line.name), line.color),
      context: names && line.color === 'grey',
      axis,
      runs,
      bridges,
      hollow: markPoints || plotted.length <= DOT_LIMIT ? plotted.filter((p) => runKind(p.point) === 'estimate') : [],
      dots: plotted.length <= DOT_LIMIT ? plotted.filter((p) => runKind(p.point) !== 'estimate') : [],
      last: plotted[plotted.length - 1],
      ...(floors ? { band: { top: plotted, floor: shown[index].map((point, j) => ({ x: x(point.period), y: yOf(floorOf(index, j)), point })) } } : {}),
    };
  });

  const forecastXs = lines.flatMap((line) => {
    const first = line.runs.flatMap((run) => run.points).find((p) => p.point.status === 'forecast');
    return first ? [first.x] : [];
  });

  const endLabels = nameable ? placeEndLabels(lines, wrapped, geometry) : null;
  const reference = reading.reference ? placeReference(reading.reference, y(reading.reference.value), lines, geometry) : null;

  const zeroIndex = ticks.indexOf(0);
  // Keep zero labelled whichever ticks the narrow variant drops: it is the
  // line a net-migration series crosses, and an unlabelled one is a chart
  // that hides its own sign change.
  const labelOffset = zeroIndex >= 0 ? zeroIndex % geometry.valueLabelEvery : 0;

  return {
    geometry,
    eventLabels,
    panels,
    lines,
    valueTicks: panels ? [] : ticks.map((value, index) => ({
      value,
      y: y(value),
      label:
        index % geometry.valueLabelEvery === labelOffset ? tickText(value) : null,
    })),
    secondTicks: partner
      ? secondTicks.map((value, index) => ({
        value,
        y: y2(value),
        label: index % geometry.valueLabelEvery === labelOffset ? tickText(value, partner) : null,
      }))
      : [],
    secondAxis,
    timeTicks: dropCrowdedTicks(
      window || shortMonthly
        ? windowTicks(window ?? { from: series.coverage.from, to: end }, geometry, x)
        : yearTicks(periodYear(series.coverage.from), periodYear(end), yearTickStep(periodYear(series.coverage.from), periodYear(end), geometry)).map(
            // A series that starts in autumn has its first year's label at the plot's edge, not at a January left of it.
            (year) => ({ year, x: Math.max(geometry.left, x(String(year))), label: String(year) })
          ),
      geometry.fontSize
    ).map((tick) => ({ ...tick, x: insideFrame(tick, geometry) })),
    endLabels,
    reference,
    breaks: series.breaks
      .filter((gap) => !window || periodWithin(gap.period, window))
      .map((gap) => ({ ...gap, x: x(gap.period) })),
    zeroY: !panels && valueMin <= 0 && valueMax >= 0 ? y(0) : null,
    // A forecast that starts before the window starts at the window's edge.
    forecastX: forecastXs.length > 0 ? Math.max(geometry.left, Math.min(...forecastXs)) : null,
    // The window lies inside the coverage, so a band past it is only drawn on the full range.
    unmeasured: window || end === series.coverage.to ? null : { x0: x(series.coverage.to), x1: x(end) },
    x,
    y,
    y2,
  };
}

/**
 * For each line of a stack, the total of the lines before it at each point.
 * The lines give the same periods (validate.ts checks), so points line up by
 * position.
 */
export function stackFloors(lines: SeriesPoint[][]): number[][] {
  let running = lines[0]?.map(() => 0) ?? [];
  return lines.map(points => {
    const floor = running;
    running = points.map((point, j) => (floor[j] ?? 0) + point.value);
    return floor;
  });
}

/** An observation's mark as drawn on a plot: veils over what it is not about, and dots on what it is. */
export type PlottedMark = {
  veils: Array<{ x0: number; x1: number }>;
  points: Array<{ x: number; y: number; slot: number; color: string; label: string }>;
};

/**
 * Where an observation's mark falls on a reading's plot. A region veils the
 * plot either side of it rather than tinting it, so the lines inside keep their
 * colours; a point is a dot carrying its value, on each line the mark names.
 */
export function plotMark(layout: ReadingLayout, drawn: DrawnLine[], mark: ObservationMark): PlottedMark {
  const { left, plotWidth } = layout.geometry;
  const right = left + plotWidth;
  const clamp = (x: number) => Math.min(right, Math.max(left, x));
  const x0 = mark.from ? clamp(layout.x(mark.from)) : left;
  const x1 = mark.to ? clamp(layout.x(mark.to)) : right;
  const veils = (mark.from || mark.to ? [{ x0: left, x1: x0 }, { x0: x1, x1: right }] : []).filter(veil => veil.x1 > veil.x0);
  const plotted = mark.at === undefined ? [] : layout.lines.filter(line => !mark.lines || mark.lines.includes(line.name));
  const points = plotted.flatMap(line => {
    const source = drawn.find(d => d.line.name === line.name && d.axis === line.axis);
    const point = source?.line.points.find(p => p.period === mark.at);
    const y = layout.panels?.find(panel => panel.lines.includes(line.name))?.y ?? (line.axis === 'right' ? layout.y2 : layout.y);
    // On a stack the dot sits on the line's band, at the running total; its label is still the line's own value.
    const stackedY = line.band?.top.find(p => p.point.period === mark.at)?.y;
    return source && point ? [{ x: layout.x(point.period), y: stackedY ?? y(point.value), slot: line.slot, color: line.color, label: formatValue(point.value, source.unit) }] : [];
  });
  return { veils, points };
}

export type ContextLayout = {
  geometry: ContextGeometry;
  lines: Array<{ name: string; color: string; points: PlottedPoint[] }>;
  timeTicks: TimeTick[];
  /** Breaks, drawn as short ticks on the strip's baseline. */
  breaks: number[];
  /** The focus window, outlined on the strip. */
  window: { x0: number; x1: number };
};

/**
 * The context strip above a focus window: every line over the full range,
 * decimated, with year ticks and the window marked. No value labels — the
 * strip says where the window sits, the plot below says what it shows.
 */
export function layoutContext(
  series: Series,
  reading: SeriesReading,
  variant: ChartVariant,
  window: FocusWindow
): ContextLayout {
  const geometry = CONTEXT_GEOMETRY[variant];
  const slots = seriesSlots(series);
  const shown = reading.lines.map((line) => thinned(line.points, geometry.plotWidth));
  const ticks = niceTicks(...valueSpan(shown.flatMap((points) => points.map((p) => p.value)), reading.zeroBased !== false));
  const end = axisEnd(series);
  const fromYear = periodToYear(series.coverage.from);
  const toYear = periodToYear(end);
  const x = (period: string) =>
    geometry.left + ((periodToYear(period) - fromYear) / (toYear - fromYear || 1)) * geometry.plotWidth;
  const y = (value: number) =>
    geometry.top + geometry.plotHeight - ((value - ticks[0]) / (ticks[ticks.length - 1] - ticks[0] || 1)) * geometry.plotHeight;
  return {
    geometry,
    lines: reading.lines.map((line, index) => ({
      name: line.name,
      color: colorOf(slots.get(line.name) ?? 1, line.color),
      points: shown[index].map((point) => ({ x: x(point.period), y: y(point.value), point })),
    })),
    timeTicks: dropCrowdedTicks(
      yearTicks(periodYear(series.coverage.from), periodYear(end), yearTickStep(periodYear(series.coverage.from), periodYear(end), geometry)).map(
        (year) => ({ year, x: Math.max(geometry.left, x(String(year))), label: String(year) })
      ),
      geometry.fontSize
    ).map((tick) => ({ ...tick, x: insideFrame(tick, geometry) })),
    breaks: series.breaks.map((gap) => x(gap.period)),
    window: { x0: x(window.from), x1: x(window.to) },
  };
}

/** An SVG `d` for a stacked line's band: along its top, then back along its floor. */
export function bandPath(band: { top: PlottedPoint[]; floor: PlottedPoint[] }): string {
  return `${pathFor([...band.top, ...[...band.floor].reverse()])} Z`;
}

/** An SVG `d` for a run of points — plain line segments, never a smoothing curve. */
export function pathFor(run: PlottedPoint[]): string {
  return run
    .map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(2)} ${p.y.toFixed(2)}`)
    .join(' ');
}

/* --------------------------------------------------------- per-line range */

/** The range a line's source publishes: its own coverage, else the series'. */
export function lineSpan(series: Series, line: SeriesLine): { from: string; to: string } {
  return line.coverage ?? series.coverage;
}

/** Whether any line in the series declares a range of its own that differs from the series. */
export function hasOwnSpans(series: Series): boolean {
  return series.readings.some(reading => reading.lines.some(line => {
    const span = lineSpan(series, line);
    return comparePeriods(span.from, series.coverage.from) !== 0 || comparePeriods(span.to, series.coverage.to) !== 0;
  }));
}

/* ------------------------------------------------------------------- table */

/** A table cell: the point, a period outside the line's own range, or no value published. */
export type ReadingCell = SeriesPoint | 'outside' | null;

/**
 * One reading's table, with any reading drawn alongside it: a row for every period any line has, in order. Lines
 * that start or end at different dates would lose the earlier years if the
 * rows came from one line only; outside a line's own range the cell says so,
 * rather than looking like a value the source left out.
 */
export function readingRows(series: Series, reading: SeriesReading): Array<{ period: string; cells: ReadingCell[] }> {
  const lines = drawnLines(series, reading).map(({ line }) => line);
  const periods = [...new Set(lines.flatMap(line => line.points.map(point => point.period)))].sort(comparePeriods);
  const byLine = lines.map(line => new Map(line.points.map(point => [point.period, point])));
  return periods.map(period => ({
    period,
    cells: lines.map((line, index) => {
      const span = lineSpan(series, line);
      if (comparePeriods(period, span.from) < 0 || comparePeriods(period, span.to) > 0) return 'outside';
      return byLine[index].get(period) ?? null;
    }),
  }));
}

export type TableColumn = { readingId: string; readingLabel: string; name: string; unit: SeriesUnit };
export type TableRow = { period: string; cells: Array<string | null> };

/**
 * The chart's numbers as one table, keyed on period, with a column per line
 * per reading. It is both the screen-reader alternative and the thing a
 * sceptical reader checks the line against — which is why it carries every
 * point, not a sample.
 */
export function seriesTable(series: Series): { columns: TableColumn[]; rows: TableRow[] } {
  const columns: TableColumn[] = series.readings.flatMap((reading) =>
    reading.lines.map((line) => ({
      readingId: reading.id,
      readingLabel: reading.label,
      name: line.name,
      unit: reading.unit,
    }))
  );

  const byPeriod = new Map<string, Array<string | null>>();
  const blank = () => columns.map(() => null);
  columns.forEach((column, index) => {
    const reading = series.readings.find((r) => r.id === column.readingId);
    const line = reading?.lines.find((l) => l.name === column.name);
    for (const point of line?.points ?? []) {
      const cells = byPeriod.get(point.period) ?? blank();
      cells[index] = formatValue(point.value, column.unit);
      byPeriod.set(point.period, cells);
    }
  });

  const rows = [...byPeriod.entries()]
    .sort(([a], [b]) => comparePeriods(a, b))
    .map(([period, cells]) => ({ period, cells }));

  return { columns, rows };
}

/**
 * Whether a line is drawn dashed anywhere: it crosses a break that applies to
 * it, with a point on each side. Then the chart's key says what a dash means.
 */
export function crossesBreak(series: Pick<Series, 'breaks'>, line: SeriesLine): boolean {
  return breaksFor(series.breaks, line.name).some(gap =>
    line.points.some(p => comparePeriods(p.period, gap.period) < 0) &&
    line.points.some(p => comparePeriods(p.period, gap.period) >= 0));
}

/**
 * Where a bridge's break marker sits on it: just short of the bridge's end,
 * clear of the dot there, so the dash visibly ends in the marker; or at its
 * middle when the bridge is too short for that.
 */
export function bridgeMarkerAt(bridge: Bridge, clearance: number): { x: number; y: number } {
  const dx = bridge.to.x - bridge.from.x;
  const dy = bridge.to.y - bridge.from.y;
  const length = Math.hypot(dx, dy);
  const t = length > 3 * clearance ? 1 - clearance / length : 0.5;
  return { x: bridge.from.x + dx * t, y: bridge.from.y + dy * t };
}
