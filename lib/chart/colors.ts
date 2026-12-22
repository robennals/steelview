/**
 * The colours an author can name for a series whose colour means something of
 * its own: US Democrats `blue` and Republicans `red`, and `grey` for a group or
 * a line that is only context.
 */
export const NAMED_COLORS = ['blue', 'red', 'grey'] as const;
export type NamedColor = (typeof NAMED_COLORS)[number];

/** The colour of chart series slot `n` (1-based, wraps after eight). */
export function seriesColor(slot: number): string {
  return `var(--sv-series-${((slot - 1) % 8) + 1})`;
}

/** A series' colour: the one its author named, else its slot's. */
export function colorOf(slot: number, named?: NamedColor): string {
  return named ? `var(--sv-${named})` : seriesColor(slot);
}
