import { useId, type ReactNode } from 'react';
import { ChartViewToggle } from '@/components/topic/chart-view-toggle';
import { ChartTable } from './chart-table';
import { MarkerCards, MarkerKey, MarkerLane, groupMarkers, numberMarkers, type MarkerEvent } from './event-markers';
import { ReportFigure, SourceCredits } from './figure';
import { formatDate, slugify } from './format';
import { MapReadout } from './geo/map-readout';
import { countRows, placePeriodLabels } from './period-layout';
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

export type PeriodRow = {
  label: string;
  /**
   * What the row's periods add up to: "Found what was hidden, after it lost a
   * war". It opens under the row, first, with the detail; a preview, which
   * cannot open a row, sets it under the row's name and bars.
   */
  summary?: string;
  /** Joins to `categories[].id`: the bar of the count view the row is counted in. A row with none is named under the counts. */
  category?: string;
  /** The sources of the row's summary and detail, listed under the detail. */
  sources?: SourceCredit[];
  /** The one row the text is about: its name set strong, a little apart from the rows above. */
  highlight?: boolean;
  /** Opens under the row on the full figure, after the summary: what happened in each period and what came of it. Paragraphs split at blank lines. */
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
  /** With row categories: the name of the view that counts the rows in each category ("Why they stopped"). */
  countLabel?: string;
  /** Which view comes first, and is drawn in a preview: the timeline (default), or the count, which needs row categories. */
  defaultView?: 'timeline' | 'count';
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
 * row's bars stay one line high. A span under eighteen months gets month ticks.
 *
 * It is also the form for a collection of things that happened over time,
 * each with a line of summary: a row shows its name and bars, and opens to
 * its `summary`, `detail` and `sources`, in the timeline and in the table.
 * Give rows a `category` and a count view counts them by it, the uncounted
 * rows listed with their summaries (`defaultView: 'count'` puts it first, and
 * in the preview).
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
  defaultView = 'timeline',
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
  // Rows counted by category: the key names only the periods' own categories, as the count view names the rows'.
  const counted = rows.some(row => row.category);
  const legend = counted ? categories.filter(c => rows.some(row => row.periods.some(p => p.category === c.id))) : categories;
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
          // Rows counted by category keep their bars quiet, their summaries saying what they add up to:
          // a label that only repeats its category's name in the key is not drawn.
          const repeatsKey = (bar: (typeof bars)[number]) => counted && legend.some(c => c.id === bar.period.category && c.label === bar.label);
          const placements = placePeriodLabels(bars.map(bar => ({ left: bar.left, right: bar.left + bar.width, label: repeatsKey(bar) ? '' : bar.label })));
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
                      style={{ left: `${bar.left}%`, width: `${bar.width}%`, '--sv-period-color': periodColor(bar.period.category) }}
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
              </div>
          );
          const cells = (
            <>
              <p className="sv-periods__label-cell sv-periods__row-label">
                <span className="sv-periods__row-name">{row.label}</span>
              </p>
              {track}
              {/* A card cannot open a row, so its preview keeps each summary under the row. */}
              {preview && row.summary && <span className="sv-periods__row-summary">{row.summary}</span>}
            </>
          );
          const detail = !preview && rowDetail(row);
          return detail ? (
            <li key={`${row.label}-${r}`} data-row={row.label} data-highlight={row.highlight || undefined}>
              <DetailRow rowClass="sv-periods__line sv-periods__row" highlight={row.highlight} summary={cells}>
                {detail}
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
    <div className="sv-periods" data-marker-root="" data-compact={(preview && rows.length > COMPACT_PREVIEW_ITEMS) || undefined}>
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
      {!preview && rows.some(row => row.summary || row.detail) && <RowDetailHint />}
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

  const countView = counted && defaultView === 'count';
  const count = counted && <RowCounts rows={rows} categories={categories} preview={Boolean(preview)} />;

  if (preview) return <ReportFigure id={id} title={title} subtitle={subtitle} preview={preview} className="sv-period-timeline">{countView ? count : graph}</ReportFigure>;

  // One line per period, its row's summary, detail and sources opening under the row's first.
  const table = (
    <ChartTable
      className="sv-chart__table sv-periods__table"
      caption={title ?? 'Periods'}
      columns={[
        { key: 'row', label: rowLabel },
        { key: 'period', label: 'Period', kind: 'text' },
        { key: 'from', label: 'From' },
        { key: 'to', label: 'To' },
      ]}
      rows={[
        ...rows.flatMap((row, r) =>
          row.periods.map((p, i) => ({
            key: `${r}-${i}`,
            name: row.label,
            cells: [
              <>{p.label ?? '—'}{p.sources && <SourceCredits sources={p.sources} />}</>,
              formatDate(p.from),
              p.to ? formatDate(p.to) : stillInForce ? 'Still in force' : `No end by ${axisEnd}`,
            ],
            detail: i === 0 ? rowDetail(row) : undefined,
            props: { 'data-row': row.label, 'data-highlight': row.highlight || undefined },
          })),
        ),
        ...markers.map(({ event, number }) => ({
          key: `event-${number}`,
          name: `Event ${number}`,
          cells: [event.label, formatDate(event.date), '—'],
        })),
      ]}
    />
  );

  return (
    <ReportFigure id={id} title={title} subtitle={subtitle} description={description} sources={sources} note={note} footer={footer} panel={panel} headingLevel={headingLevel} className="sv-period-timeline">
      {!counted
        ? <ChartViewToggle label={title ?? 'Periods'} graph={graph} table={table} />
        : countView
          ? <ChartViewToggle label={title ?? 'Periods'} graphLabel={countLabel} graph={count} alternate={{ label: 'Timeline', graph }} table={table} />
          : <ChartViewToggle label={title ?? 'Periods'} graphLabel="Timeline" graph={graph} alternate={{ label: countLabel, graph: count }} table={table} />}
    </ReportFigure>
  );
}

/**
 * What opens under a row, in the timeline and in the table: its summary, its
 * detail's paragraphs, then the sources of both. Nothing for a row with
 * neither summary nor detail.
 */
function rowDetail(row: PeriodRow): ReactNode {
  if (!row.summary && !row.detail) return undefined;
  const credits = uniqueCredits([...(row.sources ?? []), ...row.periods.flatMap(p => p.sources ?? [])]);
  return (
    <>
      {row.summary && <p className="sv-periods__detail-summary">{row.summary}</p>}
      {row.detail?.split(/\n\s*\n/).map((paragraph, i) => <p key={i}>{paragraph.trim()}</p>)}
      {credits.length > 0 && <p className="sv-periods__detail-sources">{credits.length > 1 ? 'Sources' : 'Source'}: <SourceCredits sources={credits} /></p>}
    </>
  );
}

/** Each credit once, in first-cited order: a row and its periods often cite the same source. */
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
 * A period timeline's count view: how many rows are in each category, as
 * bars, with every row named, counted from the rows' own categories. Rows in
 * no category, such as a case still going, follow the counts with their
 * summaries, so the case the chart is about is not lost below them.
 */
function RowCounts({ rows, categories, preview }: { rows: PeriodRow[]; categories: PeriodCategory[]; preview: boolean }) {
  const { counts, uncounted } = countRows(rows, categories.map(c => c.id));
  const most = Math.max(...counts.map(c => c.rows.length));
  return (
    <div className="sv-periods-count" data-preview={preview || undefined}>
      <ol className="sv-periods-count__rows">
        {counts.map(({ category, rows: names }) => (
          <li key={category} className="sv-periods-count__row" data-category={category}>
            <p className="sv-periods-count__name">
              {categories.find(c => c.id === category)?.label}
              <span className="sv-periods-count__members">{names.join(', ')}</span>
            </p>
            <p className="sv-periods-count__bar-cell">
              <span className="sv-periods-count__bar" style={{ width: `calc((100% - 2rem) * ${names.length / most})` }} aria-hidden="true" />
              <span className="sv-periods-count__value">{names.length}</span>
            </p>
          </li>
        ))}
      </ol>
      {uncounted.length > 0 && (
        <ul className="sv-periods-count__others">
          {uncounted.map(row => (
            <li key={row.label} className="sv-periods-count__other" data-row={row.label} data-highlight={row.highlight || undefined}>
              <strong className="sv-periods-count__other-name">{row.label}</strong>
              <span className="sv-periods-count__other-summary">{row.summary ?? 'Not counted'}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
