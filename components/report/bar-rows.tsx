import { Fragment } from 'react';
import { axisTickLabels, type BarScale, type Span } from './bar-layout';
import { QUALIFICATION_KEY, type Qualification } from './qualified';
import { COMPACT_PREVIEW_ITEMS } from './ranked-columns';
import { DetailRow, RowCases, RowDetailHint, type RowCaseGroup } from './row-detail';
import { seriesColor } from './scale';
import type { ValueFormat } from './types';

/**
 * The rows of a horizontal bar figure, shared by BarChart, PairedBarChart
 * and SliceExplorer so a ranked list, a paired one and a sliced one read
 * identically.
 *
 * Plain HTML, not SVG: each row is a list item whose label and value are
 * real text (read in order by a screen reader, selectable, translatable),
 * and the bar itself is decoration sized in percentages, so the figure
 * reflows from a phone to a desktop column without measuring anything.
 * No hooks, so it renders on the server inside either a server or a client
 * component.
 */

export type BarSegment = Span & {
  /** Fill colour; defaults to the plain bar colour, or the strong or pale one where the chart picks rows out. */
  color?: string;
  /** Spoken name of the segment, for the row's text equivalent. */
  name?: string;
  /**
   * The segment's series slot (1-based) when a row has several: it sets the
   * shape of a dumbbell's dot, and a bar's fill pattern in print and in a
   * high-contrast theme, where colour cannot tell the series apart.
   */
  slot?: number;
  /**
   * How the source qualifies the value the segment ends at: a bound ends in
   * an open arrowhead pointing the way the true value lies, an approximation
   * in a dotted end, a range in a whisker (`whisker`). The row's printed
   * value says the same in words.
   */
  qualification?: Qualification;
  /** A range's span from `low` to `high`, drawn as a whisker beyond the bar. */
  whisker?: Span;
  /** The segment runs left of zero, so its value end is its left edge. */
  negative?: boolean;
  /** Printed inside the segment where it is wide enough: a part's share in a stack. */
  text?: string;
};

/** One measure's figure in a row of several, printed on its own line with its series' mark. */
export type BarRowValue = {
  /** The series it belongs to, said to a screen reader before the figure. */
  name: string;
  slot: number;
  /** Its series' colour, for the mark before a dumbbell's figure. */
  color?: string;
  text: string;
  /** A dumbbell end's own label, such as its year, printed before the figure. */
  label?: string;
};

export type BarRowData = {
  key: string;
  label: string;
  /** A short second line under the label, saying what the row is. */
  subtitle?: string;
  /** The formatted figure, set at the end of the row's bar. Empty where the segments carry their own. */
  valueText: string;
  /** For a row of several measures: one line per measure instead of `valueText`, in series order. */
  values?: BarRowValue[];
  highlight?: boolean;
  segments: BarSegment[];
  /** What the row's one-line label leaves out, behind the row's disclosure. Never drawn in a preview. */
  detail?: string;
  /** The cases the row counts, listed under its detail behind the same disclosure. */
  cases?: RowCaseGroup[];
};

/** A level every row is read against, drawn down the rows and named above them. */
export type BarReference = { value: number; label: string };

export type BarLayout = 'single' | 'stacked' | 'grouped' | 'dumbbell';

export function BarRows({
  rows,
  scale,
  format,
  layout = 'single',
  label,
  reference,
  preview = false,
}: {
  rows: BarRowData[];
  scale: BarScale;
  /** Used for the axis tick labels. */
  format?: ValueFormat;
  /**
   * 'grouped' draws each segment as its own thin bar from zero, one under
   * another; 'dumbbell' draws each segment's value end as a dot, the dots
   * joined by a line.
   */
  layout?: BarLayout;
  /** Accessible name of the list, e.g. the measure. */
  label: string;
  reference?: BarReference;
  /**
   * A compact preview: rows spread to fill the slide, clamped to one-line
   * labels and thin bars when there are many, and no axis — every value is
   * printed on its row.
   */
  preview?: boolean;
}) {
  // The value column is sized to the longest figure in characters, so values
  // line up on their last digit without reserving room for numbers that
  // never appear.
  const measureWidth = (v: BarRowValue) => v.text.length + (v.label ? v.label.length + 1 : 0) + (layout === 'dumbbell' ? 3.5 : 0);
  // A dumbbell's figures sit side by side, a column to each measure; a paired row's one under another.
  const columns = layout === 'dumbbell' ? Math.max(1, ...rows.map(row => row.values?.length ?? 1)) : 1;
  const columnWidth = Math.max(3, ...rows.map(row => (row.values ? Math.max(...row.values.map(measureWidth)) : row.valueText.length))) + 1;
  // Every row's figure is inside its bars, so there is no column for one.
  const valueWidth = rows.every(row => !row.values && row.valueText === '') ? 0 : columnWidth * columns;
  // The label column likewise shrinks to fit short labels ("2019") and caps
  // at 34% for long ones, which wrap rather than squeeze the bars.
  const labelWidth = Math.max(4, ...rows.map(row => Math.max(row.label.length, row.subtitle?.length ?? 0) + (opens(row) ? 2 : 0))) + 1;
  const style = { '--sv-bars-value': `${valueWidth}ch`, '--sv-bars-value-each': `${columnWidth}ch`, '--sv-bars-label': `minmax(0, min(34%, ${labelWidth}ch))`, '--sv-row-count': rows.length };
  const referenceAt = reference && scale.x(reference.value);
  // A row of paired bars takes the height of one bar per value.
  const bars = rows.reduce((sum, row) => sum + (row.values?.length ?? 1), 0);
  const dense = rows.length > 12;

  return (
    <div className="sv-bars" data-layout={layout} data-dense={dense || undefined} data-preview={preview || undefined} data-compact={(preview && bars > COMPACT_PREVIEW_ITEMS) || undefined} style={style}>
      {!preview && rows.some(opens) && <RowDetailHint />}
      {reference && referenceAt !== undefined && (
        <p className="sv-bars__axis sv-bars__reference-head">
          <span className="sv-bars__ticks">
            <span className="sv-bars__reference-label" data-edge={referenceAt > 75 ? 'end' : referenceAt < 25 ? 'start' : undefined} style={{ left: `${referenceAt}%` }}>{reference.label}</span>
          </span>
        </p>
      )}
      <div className="sv-bars__plot">
        {referenceAt !== undefined && (
          <div className="sv-bars__axis sv-bars__reference-line" aria-hidden="true">
            <span className="sv-bars__reference-track"><span className="sv-bars__reference" style={{ left: `${referenceAt}%` }} /></span>
          </div>
        )}
        <ol className="sv-bars__rows" aria-label={label}>
          {rows.map(row => {
            const cells = <BarRowCells row={row} scale={scale} layout={layout} preview={preview} referenceAt={referenceAt} />;
            return opens(row) && !preview
              ? <li key={row.key} data-row={row.label}><DetailRow rowClass="sv-bars__row" highlight={row.highlight} summary={cells}>{row.detail}{row.cases && <RowCases groups={row.cases} />}</DetailRow></li>
              : <li key={row.key} className="sv-bars__row" data-row={row.label} data-highlight={row.highlight || undefined}>{cells}</li>;
          })}
        </ol>
      </div>
      {!preview && <div className="sv-bars__axis" aria-hidden="true">
        <span className="sv-bars__ticks">
          {axisTickLabels(scale.ticks, format, { dense: dense || columns > 1 }).map((tick, i, all) =>
            tick.label === null ? null : (
              <span
                key={tick.value}
                className="sv-bars__tick"
                data-minor={tick.minor || undefined}
                data-edge={i === 0 ? 'start' : i === all.length - 1 ? 'end' : undefined}
                style={{ left: `${scale.x(tick.value)}%` }}
              >
                {tick.label}
              </span>
            ),
          )}
        </span>
      </div>}
    </div>
  );
}

/** Whether a row has more to show than its line. */
function opens(row: BarRowData): boolean {
  return Boolean(row.detail || row.cases);
}

/** A row's label, value and track, in a list item or a disclosure's summary alike. */
function BarRowCells({ row, scale, layout, preview, referenceAt }: { row: BarRowData; scale: BarScale; layout: BarLayout; preview: boolean; referenceAt?: number }) {
  return (
    <>
      <span className="sv-bars__label" title={preview ? [row.label, row.subtitle].filter(Boolean).join(': ') : undefined}>
        {row.subtitle ? <><span className="sv-bars__name">{row.label}</span><span className="sv-bars__subtitle">{row.subtitle}</span></> : row.label}
      </span>
      {row.values
        ? <StackedValues values={row.values} layout={layout} ends={layout === 'grouped' ? row.segments.map(segment => rightEnd(segment, scale)) : undefined} />
        : row.valueText !== '' && <span className="sv-bars__value" style={{ '--sv-bar-end': Math.max(scale.zero, ...row.segments.map(segment => rightEnd(segment, scale))) / 100 }}>{row.valueText}</span>}
      <span
        className="sv-bars__track"
        aria-hidden="true"
        style={layout === 'grouped' ? { '--sv-bars-count': row.segments.length } : undefined}
      >
        {layout === 'dumbbell' ? <Dumbbell segments={row.segments} /> : row.segments.map((segment, i) => (
          <Fragment key={i}>
            {/* A zero-width bar still carries its end mark: "fewer than 1" must not vanish. */}
            {(segment.width > 0 || (segment.qualification && segment.qualification !== 'exact')) && (
              <span
                className="sv-bars__bar"
                data-qualification={segment.qualification === 'exact' ? undefined : segment.qualification}
                data-negative={segment.negative || undefined}
                data-slot={segment.slot}
                style={{
                  left: `${segment.left}%`,
                  width: `${segment.width}%`,
                  ...(segment.color ? { '--sv-bar-fill': segment.color } : null),
                  ...(layout === 'grouped' ? { top: `${(i / row.segments.length) * 100}%`, height: `${100 / row.segments.length}%` } : null),
                }}
              >
                {segment.text !== undefined && segment.width >= 9 && <span className="sv-bars__bar-text">{segment.text}</span>}
              </span>
            )}
            {segment.whisker && <span className="sv-bars__whisker" style={{ left: `${segment.whisker.left}%`, width: `${segment.whisker.width}%` }} />}
          </Fragment>
        ))}
        <span className="sv-bars__zero" style={{ left: `${scale.zero}%` }} />
        {referenceAt !== undefined && <span className="sv-bars__reference" data-in="row" style={{ left: `${referenceAt}%` }} />}
      </span>
    </>
  );
}

/** Where a segment stops on the right, for its figure to follow: its bar's end or its range's, or zero for a bar that runs left of it. */
function rightEnd(segment: BarSegment, scale: BarScale): number {
  if (segment.negative) return scale.zero;
  return segment.whisker ? segment.whisker.left + segment.whisker.width : segment.left + segment.width;
}

/** Where a segment's value lies on the track: its right edge, or its left edge when it runs left of zero. */
function valueEnd(segment: BarSegment): number {
  return segment.negative ? segment.left : segment.left + segment.width;
}

/**
 * A dumbbell row: a dot at each segment's value, joined by a line. A range
 * is a capsule from low to high rather than a dot, since a dot at its
 * midpoint would claim a figure the source never gave; a bound or an
 * approximation marks its dot as a bar marks its end. A measure with no
 * figure has no segment, so the row shows one dot and no line.
 */
function Dumbbell({ segments }: { segments: BarSegment[] }) {
  const ends = segments.flatMap(segment => (segment.whisker ? [segment.whisker.left, segment.whisker.left + segment.whisker.width] : [valueEnd(segment)]));
  const from = Math.min(...ends);
  const to = Math.max(...ends);
  return (
    <>
      {ends.length > 1 && <span className="sv-bars__link" style={{ left: `${from}%`, width: `${to - from}%` }} />}
      {segments.map((segment, i) => (
        <span
          key={i}
          className="sv-bars__dot"
          data-slot={segment.slot}
          data-qualification={segment.qualification === 'exact' ? undefined : segment.qualification}
          data-negative={segment.negative || undefined}
          style={{
            left: `${segment.whisker ? segment.whisker.left : valueEnd(segment)}%`,
            ...(segment.whisker ? { width: `${segment.whisker.width}%` } : null),
            ...(segment.color ? { '--sv-bar-fill': segment.color } : null),
          }}
        />
      ))}
    </>
  );
}

/**
 * A row's figures for several measures, in series order, each after its series
 * name for a screen reader. A paired row's sit one under another, each at the
 * end of its own bar; a dumbbell's side by side, each after its own dot.
 */
function StackedValues({ values, layout, ends }: { values: BarRowValue[]; layout: BarLayout; /** Where each paired bar stops, as a percentage of the track. */ ends?: number[] }) {
  return (
    <span className="sv-bars__value" data-stacked>
      {values.map((value, i) => (
        <span key={value.slot} className="sv-bars__value-line" style={ends ? { '--sv-bar-end': ends[i] / 100 } : undefined}>
          {layout === 'dumbbell' && <SeriesMark slot={value.slot} mark="dot" color={value.color} />}
          <span className="sv-visually-hidden">{value.name}: </span>
          {value.label && <span className="sv-bars__value-label">{value.label} </span>}
          {value.text}
        </span>
      ))}
    </span>
  );
}

/** A series' mark as a small icon: its bar swatch (fill and pattern) or its dumbbell dot, drawn with the rows' own classes. */
function SeriesMark({ slot, mark, color }: { slot: number; mark: 'swatch' | 'dot'; color?: string }) {
  const style = { '--sv-bar-fill': color ?? seriesColor(slot) };
  return mark === 'dot'
    ? <i className="sv-bars__dot sv-bars__dot-icon" data-slot={slot} style={style} aria-hidden="true" />
    : <i className="sv-bars__swatch" data-slot={slot} style={{ ...style, background: 'var(--sv-bar-fill)' }} aria-hidden="true" />;
}

/**
 * The key to the end marks a qualified bar can carry — only those that
 * appear — each drawn as a small bar with the same classes as the rows, so
 * the key and the chart cannot disagree.
 */
export function BarQualificationKey({ qualifications, layout = 'single' }: { qualifications: Array<Exclude<Qualification, 'exact'>>; layout?: BarLayout }) {
  if (qualifications.length === 0) return null;
  return (
    <ul className="sv-bars__qualification-key">
      {qualifications.map(qualification => (
        <li key={qualification}>
          {layout === 'dumbbell' ? (
            <span className="sv-bars__key-track" aria-hidden="true">
              <span className="sv-bars__dot" data-qualification={qualification} style={qualification === 'range' ? { left: '20%', width: '50%' } : { left: '40%' }} />
            </span>
          ) : (
            <span className="sv-bars__key-track" aria-hidden="true">
              <span className="sv-bars__bar" data-qualification={qualification} style={{ left: 0, width: qualification === 'range' ? '45%' : '70%' }} />
              {qualification === 'range' && <span className="sv-bars__whisker" style={{ left: '45%', width: '40%' }} />}
            </span>
          )}
          {sentenceCase(QUALIFICATION_KEY[qualification])}
        </li>
      ))}
    </ul>
  );
}

function sentenceCase(text: string): string {
  return text.charAt(0).toUpperCase() + text.slice(1);
}

/**
 * Mark + name for each series or split value: the bar swatch, or the
 * dumbbell dot, whose shape differs by series. The table view names every
 * cell, and in print and high contrast a swatch carries its slot's pattern.
 */
export function BarLegend({ items, mark = 'swatch' }: { items: Array<{ key: string; label: string; color: string; slot: number }>; mark?: 'swatch' | 'dot' }) {
  return (
    <ul className="sv-chart__legend sv-data__legend">
      {items.map(item => (
        <li key={item.key} className="sv-chart__key sv-bars__key">
          <SeriesMark slot={item.slot} mark={mark} color={item.color} />
          <span className="sv-chart__key-name">{item.label}</span>
        </li>
      ))}
    </ul>
  );
}
