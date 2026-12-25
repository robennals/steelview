import { orderBars } from '@/components/report/bar-layout';
import { pointValue, qualificationOf } from '@/components/report/qualified';
import { fitsRankedColumns } from '@/components/report/ranked-columns';
import type { ComponentFigure, Fact } from './types';

type Comparison = NonNullable<Fact['comparisons']>[number];

/** The most rows a slideshow card draws; the full version, a click away, has them all. */
export const CARD_ROWS = 8;
/** The most when each row is more than one line tall: a pair of bars, or a name above a divided bar. */
export const CARD_TALL_ROWS = 6;

/** A chart as a card draws it: how many of its rows are drawn, when that is not all of them. */
export type CardRows<T> = { chart: T; rows?: { shown: number; total: number } };

/** `count` of `items`, evenly spaced and including both ends, in their order. */
function spread<T>(items: T[], count: number): T[] {
  if (items.length <= count) return items;
  if (count === 1) return items.slice(0, 1);
  return Array.from({ length: Math.max(0, count) }, (_, i) => items[Math.round((i * (items.length - 1)) / (count - 1))]);
}

/**
 * At most `max` of a chart's rows, in their order: those `isKey` says its point
 * is about, then others evenly spaced from the first to the last. Spacing them
 * keeps a ranking's shape and both its ends, where its first few rows alone
 * would show the reader only one side of it.
 */
export function fewerRows<T>(rows: T[], isKey: (row: T) => boolean, max: number): T[] {
  if (rows.length <= max) return rows;
  const key = spread(rows.filter(isKey), max);
  const kept = new Set([...key, ...spread(rows.filter(row => !isKey(row)), max - key.length)]);
  return rows.filter(row => kept.has(row));
}

type NamedRow = { label: string; highlight?: boolean };

/** `chart` with at most `max` of its rows, keeping those highlighted or picked. */
function cut<T, R extends NamedRow>(chart: T, rows: R[], picked: string[], max: number, withRows: (rows: R[]) => T): CardRows<T> {
  const kept = fewerRows(rows, row => row.highlight === true || picked.includes(row.label), max);
  return kept.length === rows.length ? { chart } : { chart: withRows(kept), rows: { shown: kept.length, total: rows.length } };
}

/** A comparison with the rows a card draws. One drawn as ranked columns is short already. */
export function cardComparison(chart: Comparison, picked: string[] = []): CardRows<Comparison> {
  // Its groups each rank the rows their own way, so no one set of rows suits them all.
  if (chart.groups || (!chart.reference && fitsRankedColumns(chart.items))) return { chart };
  return cut(chart, chart.items, picked, CARD_ROWS, items => ({ ...chart, items }));
}

/** A figure with the rows a card draws. A kind whose height does not grow with its data is returned as it is. */
export function cardFigure(figure: ComponentFigure, picked: string[] = []): CardRows<ComponentFigure> {
  switch (figure.kind) {
    case 'barChart': {
      const { series } = figure;
      if (series) {
        const rank = (item: (typeof figure.items)[number]) => {
          const value = item.values?.[series[0].key];
          return value == null ? -Infinity : pointValue(value);
        };
        const ordered = figure.sort === 'value' ? [...figure.items].sort((a, b) => rank(b) - rank(a)) : figure.items;
        return cut(figure, ordered, picked, figure.style === 'dumbbell' ? CARD_ROWS : CARD_TALL_ROWS, items => ({ ...figure, items }));
      }
      const bars = figure.items.flatMap(item => (item.value === undefined ? [] : [{ ...item, value: item.value }]));
      const exact = bars.every(item => qualificationOf(item.value) === 'exact');
      if (!figure.reference && exact && fitsRankedColumns(bars.map(item => ({ ...item, value: pointValue(item.value) })))) return { chart: figure };
      return cut(figure, orderBars(bars, figure.sort), picked, CARD_ROWS, items => ({ ...figure, items }));
    }
    case 'compositionBar':
      return cut(figure, figure.rows, picked, CARD_TALL_ROWS, rows => ({ ...figure, rows }));
    case 'periodTimeline':
      return cut(figure, figure.rows, picked, CARD_ROWS, rows => ({ ...figure, rows }));
    case 'estimateRange': {
      // A card draws one group of a chart that switches between them.
      const group = figure.switchGroups ? figure.defaultGroup ?? figure.estimates[0].group : undefined;
      const estimates = figure.switchGroups ? figure.estimates.filter(e => e.group === group) : figure.estimates;
      return cut(figure, estimates, picked, CARD_ROWS, kept => ({ ...figure, estimates: kept }));
    }
    default:
      return { chart: figure };
  }
}
