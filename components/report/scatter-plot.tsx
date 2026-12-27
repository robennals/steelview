import { useId, type ReactNode } from 'react';
import { ChartViewToggle } from '@/components/topic/chart-view-toggle';
import { layoutScatter, type ScatterLayout } from '@/lib/chart/scatter';
import { PREVIEW_VARIANTS, type SeriesVariant } from '@/lib/chart/series-chart';
import { ReportFigure } from './figure';
import { countOf, formatValue, slugify } from './format';
import { MapReadout } from './geo/map-readout';
import { MarkerIcon, MarkerShape, shapeForSlot } from './marker-shape';
import { pointValue, qualifiedText, type QualifiedPoint } from './qualified';
import type { FigurePreview, SourceCredit, ValueFormat } from './types';

export type ScatterPoint = {
  id: string;
  /** Printed beside the point, one to four characters: "AZ". */
  label: string;
  /** Full name for the readout and the table: "Arizona". */
  name: string;
  /**
   * A coordinate the source qualifies ("about 14") keeps its words in the
   * readout and the table. No ranges: a dot at a range's midpoint would claim
   * a figure the source never gave.
   */
  x: number | QualifiedPoint;
  y: number | QualifiedPoint;
  /** A `groups` id. Groups differ by shape as well as colour. */
  group?: string;
  note?: string;
};

export type ScatterAxis = {
  label: string;
  format?: ValueFormat;
  /** Fix the axis ends exactly, e.g. to share a scale with another chart. */
  domain?: [number, number];
  /** Defaults to true. */
  includeZero?: boolean;
};

export type ScatterGroup = { id: string; label: string };

export type ScatterPlotProps = {
  points: ScatterPoint[];
  x: ScatterAxis;
  y: ScatterAxis;
  /** In legend order; each takes the next series colour and marker shape. */
  groups?: ScatterGroup[];
  /** Point ids to outline and label in bold; never recoloured. */
  highlight?: string[];
  /** `highlight` prints only the highlighted points' full names; the rest are named in the readout and table. */
  labels?: 'all' | 'highlight';
  /** Table heading for the points: "State". */
  pointLabel: string;
  id?: string;
  title?: string;
  /** A short line under the title: the period, cases or source (see ReportFigure). */
  subtitle?: string;
  description?: ReactNode;
  sources?: SourceCredit[];
  note?: ReactNode;
  /** Rendered after the source line: the figure's Observations. */
  footer?: ReactNode;
  /** Drawn in a data panel: filling the panel, its description and note folded into one line. */
  panel?: boolean;
  headingLevel?: 2 | 3;
  /**
   * Draw the compact preview: the linked title, the group key, both axis
   * labels — a scatter cannot be read without them — and every point, at the
   * shapes of its `fit` (the narrow one on a phone). No readout or Table view.
   */
  preview?: FigurePreview;
};

/** Points whose group is missing or unknown, when the plot has groups. */
const OTHER_GROUP: ScatterGroup = { id: '', label: 'Other' };

function range(values: number[], format?: ValueFormat): string {
  return `${formatValue(Math.min(...values), format)} to ${formatValue(Math.max(...values), format)}`;
}

function Plot({
  layout,
  variant,
  points,
  slotOf,
  highlight,
  readouts,
  printedLabel,
  label,
  descriptionId,
  interactive,
}: {
  layout: ScatterLayout;
  variant: SeriesVariant;
  points: ScatterPoint[];
  slotOf: (point: ScatterPoint) => number;
  highlight: Set<string>;
  readouts: Map<string, string>;
  /** The text drawn beside a point, or null for none. */
  printedLabel: (point: ScatterPoint) => string | null;
  label: string;
  descriptionId: string;
  /** Points take focus and name themselves; off in a preview, whose full figure is a click away. */
  interactive: boolean;
}) {
  const g = layout.geometry;
  const right = g.left + g.plotWidth;
  const bottom = g.top + g.plotHeight;
  const byId = new Map(points.map(point => [point.id, point]));
  return (
    <svg
      className="sv-chart__svg sv-chart__variant sv-scatter__svg"
      data-variant={variant}
      viewBox={`0 0 ${g.width} ${g.height}`}
      role="group"
      aria-label={label}
      aria-describedby={descriptionId}
      preserveAspectRatio="xMidYMid meet"
    >
      {layout.yTicks.map(tick => (
        <line key={`gy-${tick.value}`} className="sv-chart__grid" x1={g.left} x2={right} y1={tick.y} y2={tick.y} vectorEffect="non-scaling-stroke" />
      ))}
      {layout.xTicks.map(tick => (
        <line key={`gx-${tick.value}`} className="sv-chart__grid" x1={tick.x} x2={tick.x} y1={g.top} y2={bottom} vectorEffect="non-scaling-stroke" />
      ))}
      {layout.yZero !== null && <line className="sv-chart__zero" x1={g.left} x2={right} y1={layout.yZero} y2={layout.yZero} vectorEffect="non-scaling-stroke" />}
      {layout.xZero !== null && <line className="sv-chart__zero" x1={layout.xZero} x2={layout.xZero} y1={g.top} y2={bottom} vectorEffect="non-scaling-stroke" />}
      <line className="sv-chart__axis" x1={g.left} x2={right} y1={bottom} y2={bottom} vectorEffect="non-scaling-stroke" />
      <line className="sv-chart__axis" x1={g.left} x2={g.left} y1={g.top} y2={bottom} vectorEffect="non-scaling-stroke" />

      {layout.yTicks.map(tick =>
        tick.label === null ? null : (
          <text key={`ly-${tick.value}`} className="sv-chart__tick" x={g.left - 8} y={tick.y} fontSize={g.fontSize} textAnchor="end" dominantBaseline="middle">
            {tick.label}
          </text>
        ),
      )}
      {layout.xTicks.map(tick =>
        tick.label === null ? null : (
          <text key={`lx-${tick.value}`} className="sv-chart__tick" x={tick.x} y={bottom + g.fontSize + 8} fontSize={g.fontSize} textAnchor="middle">
            {tick.label}
          </text>
        ),
      )}

      <g className="sv-scatter__points">
        {layout.points.map(placed => {
          const point = byId.get(placed.id);
          if (!point) return null;
          const slot = slotOf(point);
          const text = readouts.get(point.id);
          return (
            <g
              key={point.id}
              className="sv-scatter__point"
              style={{ color: `var(--sv-series-${slot})` }}
              data-region={point.id}
              data-readout={text}
              data-highlight={highlight.has(point.id) ? 'true' : undefined}
              {...(interactive ? { tabIndex: 0, role: 'img', 'aria-label': text } : null)}
            >
              {highlight.has(point.id) && <circle className="sv-scatter__ring" cx={placed.cx} cy={placed.cy} r={g.pointRadius + 3} />}
              <MarkerShape className="sv-scatter__mark" shape={shapeForSlot(slot)} cx={placed.cx} cy={placed.cy} r={g.pointRadius} />
            </g>
          );
        })}
      </g>

      {/* Labels after every point, so no point is drawn over a label. Named by
          the point's aria-label, so hidden from assistive technology here. */}
      <g className="sv-scatter__labels" aria-hidden="true">
        {layout.points.map(placed => {
          const point = byId.get(placed.id);
          if (!point || !placed.label) return null;
          return (
            <text
              key={placed.id}
              className="sv-scatter__label"
              data-region={placed.id}
              data-highlight={highlight.has(placed.id) ? 'true' : undefined}
              data-crowded={placed.label.crowded ? 'true' : undefined}
              x={placed.label.x}
              y={placed.label.y}
              fontSize={g.labelSize}
              textAnchor={placed.label.anchor}
              dominantBaseline="central"
            >
              {printedLabel(point)}
            </text>
          );
        })}
      </g>
    </svg>
  );
}

/**
 * Two measures per area plotted against each other, every point labelled (or,
 * with `labels="highlight"`, only the highlighted ones, by full name), so
 * the reader sees a relationship — or its absence — instead of hunting for it
 * in a table. Groups differ by marker shape as well as colour; highlighted
 * points get an ink ring and a bold label, never a different colour.
 *
 * There is deliberately no trend line or correlation figure: a fitted line
 * invites a causal reading the chart cannot support. A sourced correlation
 * belongs in the figure's Observations.
 */
export function ScatterPlot({
  points,
  x,
  y,
  groups,
  highlight = [],
  labels = 'all',
  pointLabel,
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
}: ScatterPlotProps) {
  const reactId = useId();
  const label = title ?? `${y.label} against ${x.label}`;
  const descriptionId = `sv-scatter-${id ?? slugify(label)}-${reactId.replace(/[^a-zA-Z0-9]/g, '')}-desc`;
  const highlighted = new Set(highlight);

  // Group slots follow the `groups` order; points outside every group share
  // one more slot, listed last as "Other".
  const groupList = groups ?? [];
  const groupIndex = new Map(groupList.map((group, i) => [group.id, i + 1]));
  const groupOf = (point: ScatterPoint) => (point.group === undefined ? undefined : groupList.find(group => group.id === point.group));
  const hasOther = groupList.length > 0 && points.some(point => !groupOf(point));
  const slotOf = (point: ScatterPoint) => (groupList.length === 0 ? 1 : groupIndex.get(point.group ?? '') ?? groupList.length + 1);
  const legendGroups = hasOther ? [...groupList, OTHER_GROUP] : groupList;

  const fx = (value: number | QualifiedPoint) => qualifiedText(value, x.format);
  const fy = (value: number | QualifiedPoint) => qualifiedText(value, y.format);
  const readouts = new Map(
    points.map(point => {
      const group = groupList.length > 0 ? ` (${(groupOf(point) ?? OTHER_GROUP).label})` : '';
      // "Arizona (Mostly mail). Days before …: 14. Hours to count …: 147. {note}"
      const noteText = point.note ? ` ${point.note}` : '';
      return [point.id, `${point.name}${group}. ${x.label}: ${fx(point.x)}. ${y.label}: ${fy(point.y)}.${noteText}`];
    }),
  );

  const printedLabel = (point: ScatterPoint) => (labels === 'all' ? point.label : highlighted.has(point.id) ? point.name : null);
  const axes = { x: { ...x, format: fx }, y: { ...y, format: fy } };
  const input = points.map(point => ({ id: point.id, label: printedLabel(point), x: pointValue(point.x), y: pointValue(point.y), highlight: highlighted.has(point.id) }));
  const variants: SeriesVariant[] = preview ? [...PREVIEW_VARIANTS[preview.fit ?? 'wide'], 'narrow'] : panel ? [...PREVIEW_VARIANTS.panel, 'narrow'] : ['narrow', 'wide'];

  const summary = [
    points.length > 0
      ? `${countOf(points.length, pointLabel)}. ${x.label} from ${range(points.map(point => pointValue(point.x)), x.format)}; ${y.label} from ${range(points.map(point => pointValue(point.y)), y.format)}.`
      : null,
    legendGroups.length > 0 ? `Grouped as ${legendGroups.map(group => group.label).join(', ')}, told apart by marker shape.` : null,
    typeof description === 'string' ? description : null,
    preview ? 'Every value is in the table on the full figure.' : 'Use the Table switch to see every value.',
  ].filter(Boolean).join(' ');

  const rows = [...points].sort((a, b) => a.name.localeCompare(b.name));
  const hasNotes = points.some(point => point.note);

  const plots = (
    <div className="sv-chart__plot">
      {variants.map(variant => (
        <Plot
          key={variant}
          layout={layoutScatter(input, axes, variant)}
          variant={variant}
          points={points}
          slotOf={slotOf}
          highlight={highlighted}
          readouts={readouts}
          printedLabel={printedLabel}
          label={label}
          descriptionId={descriptionId}
          interactive={!preview}
        />
      ))}
    </div>
  );

  const graph = (
    <>
      {legendGroups.length > 0 && (
        <ul className="sv-scatter__key">
          {legendGroups.map((group, i) => (
            <li key={group.id || 'other'} style={{ color: `var(--sv-series-${i + 1})` }}>
              <MarkerIcon shape={shapeForSlot(i + 1)} className="sv-scatter__key-icon" />
              <span className="sv-scatter__key-name">{group.label}</span>
            </li>
          ))}
        </ul>
      )}
      <p className="sv-chart__axis-label">{y.label}</p>
      <p className="sv-visually-hidden" id={descriptionId}>{summary}</p>
      {preview ? (
        <>
          {plots}
          <p className="sv-chart__axis-label sv-scatter__x-label">{x.label}</p>
        </>
      ) : (
        <MapReadout hint="Hover over or tab to a point to read its values.">
          {plots}
          <p className="sv-chart__axis-label sv-scatter__x-label">{x.label}</p>
        </MapReadout>
      )}
    </>
  );

  if (preview) {
    return <ReportFigure id={id} title={title} subtitle={subtitle} preview={preview} className="sv-scatter">{points.length > 0 && graph}</ReportFigure>;
  }

  const table = (
    <div className="sv-chart__table-scroll">
      <table className="sv-chart__table">
        <caption>{label}</caption>
        <thead>
          <tr>
            <th scope="col" className="sv-data__th-text">{pointLabel}</th>
            <th scope="col">{x.label}</th>
            <th scope="col">{y.label}</th>
            {groupList.length > 0 && <th scope="col" className="sv-data__th-text">Group</th>}
            {hasNotes && <th scope="col" className="sv-data__th-text">Note</th>}
          </tr>
        </thead>
        <tbody>
          {rows.map(point => (
            <tr key={point.id} data-highlight={highlighted.has(point.id) || undefined}>
              <th scope="row">{point.name}</th>
              <td>{fx(point.x)}</td>
              <td>{fy(point.y)}</td>
              {groupList.length > 0 && <td className="sv-data__td-text">{(groupOf(point) ?? OTHER_GROUP).label}</td>}
              {hasNotes && <td className="sv-data__td-text sv-scatter__note">{point.note ?? ''}</td>}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );

  return (
    <ReportFigure id={id} title={title} subtitle={subtitle} description={description} sources={sources} note={note} footer={footer} panel={panel} headingLevel={headingLevel} className="sv-scatter">
      {points.length === 0 ? <p className="sv-report__empty">No values to show.</p> : <ChartViewToggle label={label} graph={graph} table={table} />}
    </ReportFigure>
  );
}
