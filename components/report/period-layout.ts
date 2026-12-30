/**
 * Where each period's label goes on a PeriodTimeline row, decided on the
 * server from positions alone (percentages of the axis), so the graph needs
 * no measuring and a label never lands on a line of its own.
 *
 * Text widths assume the narrow rendering — a ~300px track, ~6.2px per
 * character at 11px — so a label placed for a phone also fits on a desktop.
 */

/** A bar on one row: its span along the axis, 0–100, and its label ('' for none). */
export type PeriodBar = { left: number; right: number; label: string };

/** `inside` its bar, just `right` of it, `omitted` from the graph for want of room, or `none` to place. */
export type LabelPlacement = 'inside' | 'right' | 'omitted' | 'none';

const TRACK_PX = 300;
const CHAR_PX = 6.2;

/** The share of the axis a label takes: its text plus `padding` pixels. */
function labelWidth(label: string, padding: number) {
  return ((label.length * CHAR_PX + padding) / TRACK_PX) * 100;
}

/**
 * Bars later in the list are drawn over earlier ones — stages such as
 * explore, pursue, acquire on one row overlap by design — so an earlier
 * bar's label can only use the part of it still showing: from its start to
 * the start of the next bar drawn over it. A start that is itself covered
 * leaves no room inside.
 */
function shownWidth(bars: PeriodBar[], i: number) {
  const bar = bars[i];
  const later = bars.slice(i + 1);
  if (later.some(other => other.left <= bar.left && other.right > bar.left)) return 0;
  const coveredFrom = Math.min(bar.right, ...later.filter(other => other.left > bar.left).map(other => other.left));
  return coveredFrom - bar.left;
}

/**
 * Each label goes inside its bar if it fits there; else immediately right
 * of the bar, if the bar's end is not drawn over, that stretch of the row
 * holds no bar and no other label, and it stays on the axis; else it is omitted, and the legend, the readout and
 * the table name the period instead.
 */
export function placePeriodLabels(bars: PeriodBar[]): LabelPlacement[] {
  const placedRight: Array<{ left: number; right: number }> = [];
  return bars.map((bar, i) => {
    if (bar.label === '') return 'none';
    if (shownWidth(bars, i) >= labelWidth(bar.label, 12)) return 'inside';
    const space = { left: bar.right, right: bar.right + labelWidth(bar.label, 8) };
    const overlaps = (other: { left: number; right: number }) => other.left < space.right && other.right > space.left;
    // A label beside a bar whose end is drawn over would sit beside the later bar instead, and name the wrong one.
    const endCovered = bars.slice(i + 1).some(other => other.left < bar.right && other.right >= bar.right);
    if (!endCovered && space.right <= 100 && !bars.some((other, j) => j !== i && overlaps(other)) && !placedRight.some(overlaps)) {
      placedRight.push(space);
      return 'right';
    }
    return 'omitted';
  });
}

/** Where a row's outcome label goes: just `right` of the row's last bar, `inside` that bar's end, `left` of the row's first bar, or `below` the bars on a line of its own. */
export type EndPlacement = 'right' | 'inside' | 'left' | 'below';

/**
 * The track widths, in pixels, an outcome label is placed for. The row
 * carries a placement for each, and the track picks the one for the widest
 * of these it is at least as wide as (a container query), so a label placed
 * for a 200px phone track wraps below while a desktop track keeps it beside
 * the bar. Below the narrowest, the narrowest's placement applies and a
 * label set below may wrap.
 */
export const END_LABEL_TRACKS = [200, 300, 440, 640] as const;

/** ~6.3px a character at the label's 12px semibold (measured nearer 5.9); a preview sets it smaller, so this errs wide. */
const END_CHAR_PX = 6.3;
/** The outcome dot and the gap between it and the label. */
const END_DOT_PX = 14;

/**
 * Where one row's outcome label goes on a track `trackPx` wide, from the
 * row's bars alone (0–100 along the axis). It never overlaps a bar or other
 * text: the row's own period labels are not drawn when rows have outcomes,
 * so the only things on a row are its bars and this label.
 *
 * In order of preference: right of the last bar's end, where the dot is, if
 * the axis has room; inside the last bar, ending at its end, if the bar is
 * long enough and no other bar lies there; left of the first bar's start; and
 * else below the bars.
 */
export function placeEndLabel(bars: Array<{ left: number; right: number }>, label: string, trackPx: number): EndPlacement {
  const width = endLabelWidth(label, trackPx);
  const end = Math.max(...bars.map(b => b.right));
  const start = Math.min(...bars.map(b => b.left));
  if (end + width <= 100) return 'right';
  const last = bars.find(b => b.right === end)!;
  const others = bars.filter(b => b !== last);
  if (last.right - last.left >= width && !others.some(b => b.right > end - width && b.left < end)) return 'inside';
  if (start - width >= 0) return 'left';
  return 'below';
}

/** The share of a `trackPx` track (0–100) an outcome label takes, with its dot and gap. */
export function endLabelWidth(label: string, trackPx: number) {
  return ((label.length * END_CHAR_PX + END_DOT_PX) / trackPx) * 100;
}

/** A row's outcome label placed for each of END_LABEL_TRACKS, narrowest first. */
export function placeEndLabels(bars: Array<{ left: number; right: number }>, label: string): EndPlacement[] {
  return END_LABEL_TRACKS.map(px => placeEndLabel(bars, label, px));
}

/**
 * How many rows ended in each outcome category, for the count view: most
 * first, ties in the categories' order, and only categories some row ended
 * in. Rows whose outcome names no category, or that have none, are not
 * counted, and are returned in `uncounted` so the view can say so.
 */
export function countOutcomes<R extends { label: string; outcome?: { category?: string } }>(
  rows: R[],
  categoryIds: string[],
): { counts: Array<{ category: string; rows: string[] }>; uncounted: R[] } {
  const counts = categoryIds
    .map(category => ({ category, rows: rows.filter(r => r.outcome?.category === category).map(r => r.label) }))
    .filter(c => c.rows.length > 0)
    .sort((a, b) => b.rows.length - a.rows.length);
  return { counts, uncounted: rows.filter(r => !r.outcome?.category) };
}
