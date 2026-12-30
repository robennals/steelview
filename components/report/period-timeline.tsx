import { useId, type ReactNode } from 'react';
import { ChartViewToggle } from '@/components/topic/chart-view-toggle';
import { MarkerCards, MarkerKey, MarkerLane, groupMarkers, numberMarkers, type MarkerEvent } from './event-markers';
import { ReportFigure, SourceCredits } from './figure';
import { formatDate, slugify } from './format';
import { MapReadout } from './geo/map-readout';
import { countOutcomes, placeEndLabels, placePeriodLabels } from './period-layout';
import { colorOf } from './scale';
import type { NamedColor } from '@/lib/chart/colors';
import { edgeOf, percentAlong, spanOf, timeTicks, toYear, type TimeSpan } from './time-axis';
import { COMPACT_PREVIEW_ITEMS } from './ranked-columns';
import { DetailRow, RowDetailHint } from './row-detail';
import type { FigurePreview, PartialDate, SourceCredit } from './types';

export type Period = {
  from: PartialDate;
  /** Omit for something still in force: the bar runs to the end of the axis with an open end. */
  to?: PartialDate;
  label?: string;
  /** Joins to `categories[].id` for colour. Name the category in `label` too — colour alone is not enough. */
  category?: string;
  /** A period dated by a source of its own: listed beside it in the table. */
  sources?: SourceCredit[];
};

/**
 * How a row's story ended, for a chart of past cases: "New rulers, 1989".
 * Drawn as a dot in its category's colour where the row's last bar ends
 * (none if that bar is still open), with the label written in full beside
 * it. Rows with outcomes can also be counted by category.
 */
export type PeriodOutcome = {
  /** Written in full beside the row's end, never cut short. */
  label: string;
  /** Joins to `categories[].id`: the dot's colour, and the bar the row is counted in. Omit for a row still going, which is not counted. */
  category?: string;
  sources?: SourceCredit[];
};

export type PeriodRow = {
  label: string;
  /** What came of the row's periods. */
  outcome?: PeriodOutcome;
  /** Drawn strong against the quiet rows, with its name in bold: the one row the text is about. */
  highlight?: boolean;
  /** One line under the label saying what the row's periods add up to: "Found what was hidden, after it lost a war". */
  summary?: string;
  /** Opens under the row on the full figure: what happened in each period and what came of it. Paragraphs split at blank lines. */
  detail?: string;
  periods: Period[];
};

export type PeriodCategory = {
  id: string;
  label: string;
  /** A colour that means something (`red` for a failure, `grey` for an absence), in place of the category's slot colour. */
  color?: NamedColor;
};

export type PeriodTimelineProps = {
  rows: PeriodRow[];
  /** Point events, drawn as numbered markers in a lane under the rows, each opening its own card. */
  events?: MarkerEvent[];
  categories?: PeriodCategory[];
  /** Axis start. Defaults to the start of the earliest year in the data. */
  from?: number | PartialDate;
  /** Axis end, and where open-ended periods stop. Defaults to the start of the year after the latest date. */
  to?: number | PartialDate;
  /**
   * The date the figure is current to (the topic's `lastUpdated`). An open
   * period reads "still in force" only when the axis ends on it; otherwise
   * it reads "no end by <axis end>", since the data says nothing after that.
   */
  asOf?: PartialDate;
  /** Column heading for the rows in the table, e.g. "Route" or "Government". */
  rowLabel?: string;
  /** With row outcomes: names the full figure's second view, which counts the rows by outcome category ("Why they stopped"). */
  countLabel?: string;
  id?: string;
  title?: string;
  /** A short line under the title: the period, cases or source (see ReportFigure). */
  subtitle?: string;
  description?: string;
  sources?: SourceCredit[];
  note?: string;
  headingLevel?: 2 | 3;
  /** Rendered after the source line and before "About this data": the figure's Observations. */
  footer?: ReactNode;
  /** Drawn in a data panel: filling the panel, its description and note folded into one line. */
  panel?: boolean;
  /**
   * Draw the compact preview: the linked title, the category key, every row
   * and period, the event markers and one axis. The event cards, the open-end
   * key and the Table view stay on the full figure.
   */
  preview?: FigurePreview;
};

/** A preview's track sits beside its row labels in a slide, so it holds fewer ticks than the page's. */
const PREVIEW_TICKS = 5;

/** The axis a period timeline draws: every period and event, unless `from` or `to` fix an end. */
export function periodSpan({ rows, events = [], from, to }: Pick<PeriodTimelineProps, 'rows' | 'events' | 'from' | 'to'>): TimeSpan {
  return spanOf([...rows.flatMap(r => r.periods.flatMap(p => [p.from, ...(p.to ? [p.to] : [])])), ...events.map(e => e.date)], { from, to });
}

/**
 * Spans over a shared time axis, Gantt-style: one row per policy, route or
 * government, each with one or more periods, plus optional point events.
 *
 * Use it when the argument is about overlap and sequence — which routes were
 * open while a number rose, which government was in office when a rule
 * changed. HTML rather than SVG, so labels stay real text at every width.
 * A label sits in its bar if it fits, else just right of it if the row is
 * free there, else not on the graph at all — the legend colour, the
 * hover-and-focus readout and the Table view name every period — so every
 * row stays one line high. A span under eighteen months gets month ticks.
 */
export function PeriodTimeline({
  rows,
  events = [],
  categories = [],
  from,
  to,
  asOf,
  rowLabel = 'Row',
  countLabel = 'Count',
  id,
  title,
  subtitle,
  description,
  sources,
  note,
  footer,
  panel,
  headingLevel,
  preview,
}: PeriodTimelineProps) {
  const reactId = useId();
  const baseId = `sv-periods-${id ?? slugify(title ?? 'periods')}-${reactId.replace(/[^a-zA-Z0-9]/g, '')}`;
  const span = periodSpan({ rows, events, from, to });
  const colorFor = new Map(categories.map((c, i) => [c.id, colorOf(i + 1, c.color)]));
  const periodColor = (category: string | undefined) => colorFor.get(category ?? '') ?? colorOf(1);
  const ticks = timeTicks(span, preview ? PREVIEW_TICKS : undefined);
  const markers = numberMarkers(events);
  // A chart of past cases: each row ends in its outcome, written in full, so
  // the rows' period labels stay off the graph (the readout and the table
  // still name them) and the key names only the periods' own categories.
  const withOutcomes = rows.some(row => row.outcome);
  const legend = withOutcomes ? categories.filter(c => rows.some(row => row.periods.some(p => p.category === c.id))) : categories;
  const markerAt = markers.map(m => percentAlong(toYear(m.event.date), span));
  // A numbered marker is ~1.4rem wide, and each further character of a
  // group's label ~0.4rem: at a 340px track, ~7% and ~2% of the span.
  const markerGroups = groupMarkers(markers, markerAt, { disc: 7, perDigit: 2, within: [0, 100] }).map(({ members, center }) => ({
    members,
    left: center,
    lines: members.map(m => markerAt[markers.indexOf(m)]),
  }));
  const hasOpen = rows.some(r => r.periods.some(p => !p.to));
  const axisEnd = to === undefined ? String(span.to) : typeof to === 'number' ? String(to) : formatDate(to);
  const stillInForce = asOf !== undefined && toYear(asOf) === span.to;
  const periodText = (period: Period) =>
    `${formatDate(period.from)} – ${period.to ? formatDate(period.to) : stillInForce ? 'still in force' : `no end by ${axisEnd}`}`;

  const axis = (
    <div className="sv-periods__line sv-periods__line--axis" aria-hidden="true">
      <span className="sv-periods__label-cell" />
      <div className="sv-periods__axis">
        {ticks.map(tick => (
          <span key={tick.at} className="sv-periods__tick" data-minor={tick.minor || undefined} data-edge={edgeOf(percentAlong(tick.at, span))} style={{ left: `${percentAlong(tick.at, span)}%` }}>
            {tick.label}
          </span>
        ))}
      </div>
    </div>
  );

  const gridlines = ticks.map(tick => (
    <span key={tick.at} className="sv-periods__grid" style={{ left: `${percentAlong(tick.at, span)}%` }} aria-hidden="true" />
  ));

  // Each event's dotted line runs unbroken up through every row from its
  // marker, however tall a row's label makes it, on a layer over the rows.
  const markerLines = markers.length > 0 && (
    <div className="sv-periods__line sv-periods__line--axis sv-periods__marker-lines" aria-hidden="true">
      <span className="sv-periods__label-cell" />
      <div className="sv-periods__marker-layer">
        {markers.map((m, i) => (
          <span key={m.number} className="sv-periods__marker-line" data-kind={m.event.kind} data-marker-line={m.number} style={{ left: `${markerAt[i]}%` }} />
        ))}
      </div>
    </div>
  );

  // The rows, event lane and axis: inside the hover-and-focus readout on the full figure, alone in a preview.
  const plot = (
    <>
      {!preview && axis}
      <div className="sv-periods__body">
      <ol className="sv-periods__rows" aria-label={title ?? 'Periods'}>
        {rows.map((row, r) => {
          const bars = row.periods.map(period => {
            const left = percentAlong(toYear(period.from), span);
            const right = period.to ? percentAlong(toYear(period.to), span) : 100;
            return { period, left, width: Math.max(0.6, right - left), label: period.label ?? '' };
          });
          const placements = placePeriodLabels(bars.map(bar => ({ left: bar.left, right: bar.left + bar.width, label: withOutcomes ? '' : bar.label })));
          const spans = bars.map(bar => ({ left: bar.left, right: bar.left + bar.width }));
          const last = bars.reduce((a, b) => (b.left + b.width >= a.left + a.width ? b : a));
          const end = last.left + last.width;
          const start = Math.min(...bars.map(bar => bar.left));
          const outcome = row.outcome;
          // One label per placement the row needs, each shown on the track widths it was placed for.
          const placed = outcome ? placeEndLabels(spans, outcome.label) : [];
          const endLabels = [...new Set(placed)].map(place => ({ place, tracks: placed.flatMap((p, i) => (p === place ? [i] : [])) }));
          const lastColor = row.highlight ? 'var(--ink)' : periodColor(last.period.category);
          const endLabel = (place: string, tracks: number[]) => (
            <span
              key={place}
              className="sv-periods__end-label"
              data-place={place}
              {...Object.fromEntries(tracks.map(i => [`data-track-${i}`, '']))}
              aria-hidden="true"
              style={{
                '--sv-period-color': lastColor,
                ...(place === 'left' ? { right: `${100 - start}%` } : place === 'below' ? {} : place === 'inside' ? { right: `${100 - end}%` } : { left: `${end}%` }),
              }}
            >
              {place === 'below' ? (
                // On a line of its own the label ends under the row's end; the
                // space after it gives way first, so a label longer than the
                // space before the end starts at the track's start instead.
                <>
                  <span className="sv-periods__end-text">{outcome?.label}</span>
                  <span className="sv-periods__end-space" style={{ flexBasis: `${100 - end}%` }} />
                </>
              ) : outcome?.label}
            </span>
          );
          const track = (
            <div className="sv-periods__track">
                {gridlines}
                {bars.map((bar, i) => {
                  const readout = `${row.label} — ${bar.label ? `${bar.label}: ` : ''}${periodText(bar.period)}`;
                  return (
                    <span
                      key={i}
                      className="sv-periods__bar"
                      role="img"
                      // A preview has no readout and takes no focus stops; each bar still names itself.
                      tabIndex={preview ? undefined : 0}
                      aria-label={readout}
                      data-region={preview ? undefined : `${baseId}-${r}-${i}`}
                      data-readout={preview ? undefined : readout}
                      data-open={bar.period.to ? undefined : 'true'}
                      style={{ left: `${bar.left}%`, width: `${bar.width}%`, '--sv-period-color': row.highlight ? 'var(--ink)' : periodColor(bar.period.category) }}
                    >
                      {placements[i] === 'inside' && <span className="sv-periods__bar-label" aria-hidden="true">{bar.label}</span>}
                    </span>
                  );
                })}
                {bars.map((bar, i) => placements[i] === 'right' && (
                  <span key={`side-${i}`} className="sv-periods__side-label" aria-hidden="true" style={{ left: `${bar.left + bar.width}%` }}>
                    {bar.label}
                  </span>
                ))}
                {outcome && last.period.to && (
                  <span
                    className="sv-periods__end-dot"
                    aria-hidden="true"
                    style={{ left: `${end}%`, '--sv-period-color': outcome.category ? periodColor(outcome.category) : 'var(--ink-3)' }}
                  />
                )}
                {endLabels.filter(l => l.place !== 'below').map(l => endLabel(l.place, l.tracks))}
              </div>
          );
          const cells = (
            <>
              <p className="sv-periods__label-cell sv-periods__row-label">
                <span className="sv-periods__row-name">{row.label}</span>
                {row.summary && <span className="sv-periods__row-summary">{row.summary}</span>}
                {outcome && <span className="sv-visually-hidden">{outcome.label}</span>}
              </p>
              {outcome ? (
                // The lane is the track's width, so the label picks its placement by the track's own width.
                <div className="sv-periods__lane">
                  {track}
                  {endLabels.filter(l => l.place === 'below').map(l => endLabel(l.place, l.tracks))}
                </div>
              ) : track}
            </>
          );
          const credits = uniqueCredits([...(outcome?.sources ?? []), ...row.periods.flatMap(p => p.sources ?? [])]);
          return row.detail && !preview ? (
            <li key={`${row.label}-${r}`} data-row={row.label} data-highlight={row.highlight || undefined}>
              <DetailRow rowClass="sv-periods__line sv-periods__row" highlight={row.highlight} summary={cells}>
                {row.detail.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph.trim()}</p>)}
                {withOutcomes && credits.length > 0 && <p className="sv-periods__detail-sources">{credits.length > 1 ? 'Sources' : 'Source'}: <SourceCredits sources={credits} /></p>}
              </DetailRow>
            </li>
          ) : (
            <li key={`${row.label}-${r}`} className="sv-periods__line sv-periods__row" data-row={row.label} data-highlight={row.highlight || undefined}>{cells}</li>
          );
        })}
      </ol>
      {markerLines}
      </div>
      {markers.length > 0 && (
        <div className="sv-periods__line sv-periods__line--events">
          <p className="sv-periods__label-cell sv-periods__row-label">Events</p>
          <MarkerLane groups={markerGroups} cardsId={`${baseId}-event`} interactive={!preview} />
        </div>
      )}
      {/* The events the chart's point rests on, named under their lane, so a reader needs no click to see what they were. */}
      {markers.some(m => m.event.onCard) && (
        <ul className="sv-periods__event-key">
          {markers.filter(m => m.event.onCard).map(m => (
            <li key={m.number}><span className="sv-periods__event-number" aria-hidden="true">{m.number}</span>{m.event.onCard}</li>
          ))}
        </ul>
      )}
      {axis}
    </>
  );

  const graph = (
    <div className="sv-periods" data-marker-root="" data-outcomes={withOutcomes || undefined} data-compact={(preview && rows.length > COMPACT_PREVIEW_ITEMS) || undefined}>
      {legend.length > 0 && (
        <ul className="sv-chart__legend sv-periods__legend">
          {legend.map(c => (
            <li key={c.id} className="sv-periods__legend-key">
              <i className="sv-periods__swatch" style={{ '--sv-period-color': periodColor(c.id) }} aria-hidden="true" />
              {c.label}
            </li>
          ))}
        </ul>
      )}
      {!preview && rows.some(row => row.detail) && <RowDetailHint />}
      {preview ? plot : <MapReadout hint="Hover over or tab to a bar to read its period and dates.">{plot}</MapReadout>}
      {hasOpen && !preview && (
        <p className="sv-periods__open-key">
          <span className="sv-periods__open-icon" aria-hidden="true" />{' '}
          {stillInForce ? 'Arrowhead: no end date — still in force' : `Arrowhead: no end date by ${axisEnd}, where the axis ends`}
        </p>
      )}
      {!preview && <>
        <MarkerKey markers={markers} />
        <MarkerCards markers={markers} groups={markerGroups.map(g => g.members)} cardsId={`${baseId}-event`} />
      </>}
    </div>
  );

  if (preview) return <ReportFigure id={id} title={title} subtitle={subtitle} preview={preview} className="sv-period-timeline">{graph}</ReportFigure>;

  const table = (
    <div className="sv-chart__table-scroll">
      <table className="sv-chart__table sv-periods__table">
        <caption>{title ?? 'Periods'}</caption>
        <thead>
          <tr>
            <th scope="col">{rowLabel}</th>
            <th scope="col">Period</th>
            <th scope="col">From</th>
            <th scope="col">To</th>
          </tr>
        </thead>
        <tbody>
          {rows.flatMap((row, r) =>
            row.periods.map((p, i) => (
              <tr key={`${r}-${i}`}>
                <th scope="row">
                  {row.label}
                  {i === 0 && row.summary && <span className="sv-periods__table-summary">{row.summary}</span>}
                  {i === 0 && row.outcome && <span className="sv-periods__table-summary">{row.outcome.label}{row.outcome.sources && <SourceCredits sources={row.outcome.sources} />}</span>}
                </th>
                <td>
                  {p.label ?? '—'}
                  {p.sources && <SourceCredits sources={p.sources} />}
                </td>
                <td>{formatDate(p.from)}</td>
                <td>{p.to ? formatDate(p.to) : stillInForce ? 'Still in force' : `No end by ${axisEnd}`}</td>
              </tr>
            )),
          )}
          {markers.map(({ event, number }) => (
            <tr key={`event-${number}`}>
              <th scope="row">Event {number}</th>
              <td>{event.label}</td>
              <td>{formatDate(event.date)}</td>
              <td>—</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <ReportFigure id={id} title={title} subtitle={subtitle} description={description} sources={sources} note={note} footer={footer} panel={panel} headingLevel={headingLevel} className="sv-period-timeline">
      {withOutcomes
        ? <ChartViewToggle label={title ?? 'Periods'} graphLabel="Timeline" graph={graph} alternate={{ label: countLabel, graph: <OutcomeCounts rows={rows} categories={categories} colorOf={periodColor} /> }} table={table} />
        : <ChartViewToggle label={title ?? 'Periods'} graph={graph} table={table} />}
    </ReportFigure>
  );
}

/** Each credit once, in first-cited order: a row's outcome and periods often cite the same source. */
function uniqueCredits(credits: SourceCredit[]): SourceCredit[] {
  const seen = new Set<string>();
  return credits.filter(c => {
    const key = `${c.label}|${c.number ?? ''}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * The second view of a chart of past cases: how many rows ended in each
 * outcome category, as bars with every row named, so "why" reads at a glance
 * where the timeline shows "when". Counted from the rows' own outcomes.
 */
function OutcomeCounts({ rows, categories, colorOf }: { rows: PeriodRow[]; categories: PeriodCategory[]; colorOf: (category: string) => string }) {
  const { counts, uncounted } = countOutcomes(rows, categories.map(c => c.id));
  const most = Math.max(...counts.map(c => c.rows.length));
  return (
    <div className="sv-periods sv-periods__counts">
      <ol className="sv-periods__count-rows">
        {counts.map(({ category, rows: names }) => (
          <li key={category} className="sv-periods__count-row" data-category={category}>
            <span className="sv-periods__count-name">
              <i className="sv-periods__end-dot" style={{ '--sv-period-color': colorOf(category) }} aria-hidden="true" />
              {categories.find(c => c.id === category)?.label}
            </span>
            <span className="sv-periods__count-track" aria-hidden="true">
              <span className="sv-periods__count-bar" style={{ width: `${(names.length / most) * 100}%`, '--sv-period-color': colorOf(category) }} />
            </span>
            <span className="sv-periods__count-value">{names.length}</span>
            <span className="sv-periods__count-rows-named">{names.join(', ')}</span>
          </li>
        ))}
      </ol>
      {uncounted.length > 0 && (
        <p className="sv-periods__count-uncounted">
          Not counted: {uncounted.map(row => (row.outcome ? `${row.label} (${row.outcome.label})` : row.label)).join(', ')}
        </p>
      )}
    </div>
  );
}
