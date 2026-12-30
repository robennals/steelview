import type { ReactNode } from 'react';
import { ChartAbout, MarkerCards, MarkerKey, MarkerLane, SourceLine, formatDate, groupMarkers, numberMarkers, type MarkerEvent, type NumberedMarker, type PlacedGroup, type SourceCredit } from '@/components/report';
import { colorOf } from '@/lib/chart/colors';
import { MarkerShape, shapeForSlot } from '@/components/report/marker-shape';
import { ChartViewToggle } from './chart-view-toggle';
import { GlossaryTerm } from './glossary-term';
import type { ChartPreview } from './comparison-chart';
import { FocusSwitch } from './focus-switch';
import { ShowAs } from './show-as';
import { PanelPicker } from './panel-picker';
import { ObservationBar } from './observation-bar';
import { SeriesHighlight } from './series-highlight';
import { aboutThisDataNote } from '@/lib/content/figure-text';
import { comparePeriods } from '@/lib/content/period';
import type { MarkedObservation } from '@/lib/content/walkthrough';
import { lineSourceNumbers } from '@/lib/content/sources';
import { quotedPhrases, sourcePassages } from '@/lib/content/source-passage';
import type { Series, SeriesLine, SeriesPoint, SeriesReading, Source } from '@/lib/content/types';
import {
  alongsideOf,
  bandPath,
  CHART_GEOMETRY,
  drawnLines,
  focusWindow,
  formatValue,
  hasOwnSpans,
  layoutContext,
  layoutReading,
  lineSpan,
  midSentence,
  namesFit,
  pathFor,
  periodWithin,
  plotMark,
  plotReadingId,
  plottedReadings,
  readingRows,
  seriesPanels,
  panelsKey,
  bridgeMarkerAt,
  crossesBreak,
  seriesSlots,
  tickLabelWidth,
  eventRowHeight,
  unmeasuredSpan,
  PREVIEW_VARIANTS,
  type PlottedLine,
  type SeriesVariant,
  type FocusWindow,
  zoneLabelPlacement,
} from '@/lib/chart/series-chart';

/**
 * A fact's time series, drawn server-side as inline SVG.
 *
 * The reason this exists is the owner's:
 *
 * > For facts about numbers, we should ideally show trends over time and a
 * > graph. It's very easy to give a misleading picture by cherry picking
 * > dates. Harder if we require always showing a time series.
 *
 * So the chart's job is not decoration and not summary — it is to put the
 * years an arguer did *not* mention on the same page as the one they did. It
 * follows that every part of it is non-optional: the whole published range
 * (enforced in validate.ts), every reading the series carries, the breaks
 * drawn as breaks, the source quoted, and the numbers themselves one
 * disclosure away so a sceptical reader can check the line rather than
 * eyeball it.
 *
 * No charting library and no client JavaScript: the pages are statically
 * generated, so the chart ships as markup that themes with the page's own
 * tokens, prints, and is there with JavaScript off.
 */

const NBSP_DASH = '–';

/** What a reading's plot shows, by name: the reading, and any reading drawn alongside it. */
function readingName(series: Series, reading: SeriesReading): string {
  const partner = alongsideOf(series, reading);
  return partner ? `${reading.label} and ${midSentence(partner.label)}` : reading.label;
}
const FORECAST_LABEL = 'Forecast';

/** The shape a card's plot takes on a phone, where the narrow plot does not fill the space. */
const PHONE_PREVIEW = 'preview-portrait';

/** A line's colour in the legend, where grey lines could not be told apart: it is kept for lines named at their ends. */
function keyColor(line: SeriesLine, slots: Map<string, number>): string {
  return colorOf(slots.get(line.name) ?? 1, line.color === 'grey' ? undefined : line.color);
}

/** The one line read against an axis, if only one is: its axis then takes the line's colour and name. */
function soleLine(lines: PlottedLine[], axis: PlottedLine['axis']): PlottedLine | undefined {
  const on = lines.filter(line => line.axis === axis);
  return on.length === 1 ? on[0] : undefined;
}

function Plot({
  series,
  reading,
  variant,
  descriptionId,
  window,
  marks = [],
  markers,
  names = false,
  view,
}: {
  series: Series;
  reading: SeriesReading;
  variant: SeriesVariant;
  descriptionId: string;
  /** Which of several drawings of this reading this is, so each drawing's patterns and clips have ids of their own. */
  view?: string;
  /** Draw only this period, at readable scale, with the lines clipped at the plot edges. */
  window?: FocusWindow;
  /** The observations on this reading, each of which picks out its part of the plot when shown. */
  marks?: MarkedObservation[];
  /** The chart's events and measurement changes, grouped for this drawing, with their cards. A preview has neither. */
  markers?: { groups: PlacedGroup[]; cardsId: string };
  /** Each line named at its end, in place of the legend. */
  names?: boolean;
}) {
  const layout = layoutReading(series, reading, variant, window, { names });
  // The layout's own geometry: its plot may sit further right, to fit the value labels.
  const g = layout.geometry;
  const partner = alongsideOf(series, reading);
  const drawingId = `${descriptionId}-${variant}${view ? `-${view}` : ''}`;
  const hatchId = `${drawingId}-hatch`;
  const clipId = `${drawingId}-clip`;
  const right = g.left + g.plotWidth;
  const forecastLabel = layout.forecastX !== null ? zoneLabelPlacement(layout.forecastX, right, FORECAST_LABEL, g.fontSize) : null;
  const bottom = g.top + g.plotHeight;
  const placed = markers?.groups;
  // A measurement change's number, by its date, for the marker that ends each bridge across it.
  const breakSize = g.markerRadius * 2.6;
  const drawnBreaks: Array<{ period: string; x: number; y: number }> = [];
  const breakNumbers = new Map((placed ?? []).flatMap(group => group.members).filter(m => m.event.kind === 'method').map(m => [m.event.date, m.number]));
  const secondAxis = layout.secondAxis;
  // The events the chart's point rests on, named in rows above the plot. A
  // spell too short to see as a band, such as a strike lasting days, is drawn
  // as a single date.
  const isSpan = <E extends { at: number; until?: number }>(event: E): event is E & { until: number } => event.until !== undefined && event.until - event.at >= 4;
  // Only an event whose name found room is drawn, so no band or line goes unexplained; the full chart's numbered markers show them all.
  const namedEvents = layout.eventLabels.filter((event): event is typeof event & { row: number } => event.row !== null);
  const rowHeight = eventRowHeight(g.fontSize);
  const rowBottom = (row: number) => g.top - 3 - row * rowHeight;
  const ownAxisLine = partner ? soleLine(layout.lines, 'left') : undefined;
  // A reading drawn as panels has a value axis for each panel, and no axis of its own.
  const valueTicks = [...layout.valueTicks, ...(layout.panels?.flatMap(panel => panel.valueTicks) ?? [])];
  // The bands of height the data is drawn in: each panel, else the whole plot.
  // Shading, hatching and event lines run down through every panel but not
  // across the gaps between them, so each panel reads as a chart of its own.
  const bands = layout.panels?.map(panel => ({ top: panel.top, height: panel.height })) ?? [{ top: g.top, height: g.plotHeight }];
  const plotTop = bands[0].top;
  const down = (key: string, draw: (band: { top: number; height: number }) => ReactNode) => bands.map((band, i) => <g key={`${key}-${i}`}>{draw(band)}</g>);
  const secondAxisLine = partner ? soleLine(layout.lines, 'right') : undefined;
  const drawing = (
    <svg
      className={placed ? 'sv-chart__svg' : 'sv-chart__svg sv-chart__variant'}
      data-variant={variant}
      data-window={window ? '' : undefined}
      viewBox={`0 0 ${g.width} ${g.height}`}
      role="img"
      /*
       * The name and the description are an attribute and a real paragraph
       * beside the plot, not SVG <title>/<desc>: React 19 treats <title> as
       * document metadata and hoists it into <head>, which would leave the
       * chart nameless. The description element is shared by both size
       * variants, since only ever one of them is displayed.
       */
      aria-label={`${series.title} ${NBSP_DASH} ${readingName(series, reading)}`}
      aria-describedby={descriptionId}
      preserveAspectRatio="xMidYMid meet"
    >
      {/* A forecast is a shaded zone to the right edge, named in text: the
          dotted line alone would not say which values nobody has measured. */}
      {layout.forecastX !== null && (
        <g className="sv-chart__forecast">
          {down('forecast', band => <rect className="sv-chart__forecast-zone" x={layout.forecastX ?? 0} y={band.top} width={right - (layout.forecastX ?? 0)} height={band.height} />)}
          <text className="sv-chart__zone-label" x={forecastLabel?.x} y={plotTop + g.fontSize} fontSize={g.fontSize} textAnchor={forecastLabel?.anchor}>{FORECAST_LABEL}</text>
        </g>
      )}

      {/* Not measured since: the same ink-4 hatching the maps use for "No
          data", so hatching means "not measured" everywhere on the site. */}
      {layout.unmeasured !== null && series.notMeasuredSince && (
        <g className="sv-chart__unmeasured">
          <defs>
            <pattern id={hatchId} patternUnits="userSpaceOnUse" width="5" height="5" patternTransform="rotate(45)">
              <rect className="sv-chart__hatch-ground" width="5" height="5" />
              <line className="sv-chart__hatch-line" x1="0" y1="0" x2="0" y2="5" />
            </pattern>
          </defs>
          {down('unmeasured', band => layout.unmeasured && <rect x={layout.unmeasured.x0} y={band.top} width={layout.unmeasured.x1 - layout.unmeasured.x0} height={band.height} fill={`url(#${hatchId})`} />)}
          {/* Inside the band only when it fits; the key line under the plot always carries it. */}
          {layout.unmeasured.x1 - layout.unmeasured.x0 >= tickLabelWidth(series.notMeasuredSince.label, g.fontSize) + 8 && (
            <text className="sv-chart__zone-label" x={layout.unmeasured.x0 + 4} y={plotTop + g.fontSize} fontSize={g.fontSize}>
              {series.notMeasuredSince.label}
            </text>
          )}
        </g>
      )}

      {/* A spell the chart's point rests on (a deal in force, a blockade), shaded behind the data. */}
      {/* Every other spell a shade darker, so two that meet (sanctions, then a deal) read as two. */}
      {namedEvents.filter(isSpan).map((event, i) => (
        <g key={`span-${event.at}`}>{down('span', band => <rect className="sv-chart__event-span" data-alternate={i % 2 === 1 || undefined} x={event.at} y={band.top} width={Math.max(event.until - event.at, 1)} height={band.height} />)}</g>
      ))}

      {/* Gridlines first: recessive hairlines the data is drawn over. */}
      {valueTicks.map((tick) => (
        <line
          key={`grid-${tick.y}`}
          className="sv-chart__grid"
          x1={g.left}
          x2={right}
          y1={tick.y}
          y2={tick.y}
          vectorEffect="non-scaling-stroke"
        />
      ))}

      {/* Zero, when the series crosses it. A net-migration line that goes
          negative for fifteen years is the whole point of this chart, and it
          is unreadable without a marked zero. */}
      {layout.zeroY !== null && (
        <line
          className="sv-chart__zero"
          x1={g.left}
          x2={right}
          y1={layout.zeroY}
          y2={layout.zeroY}
          vectorEffect="non-scaling-stroke"
        />
      )}

      <line
        className="sv-chart__axis"
        x1={g.left}
        x2={right}
        y1={bottom}
        y2={bottom}
        vectorEffect="non-scaling-stroke"
      />

      {/* Stacked panels: each has its own baseline, and its title over its top left. The last one's baseline is the time axis. */}
      {layout.panels?.map(panel => (
        <g key={`panel-${panel.title}`} className="sv-chart__panel" data-panel={panel.title}>
          {/* Each panel is framed as a chart of its own: a baseline and a value axis down its left. */}
          {panel.top + panel.height < bottom - 1 && (
            <line className="sv-chart__axis" x1={g.left} x2={right} y1={panel.top + panel.height} y2={panel.top + panel.height} vectorEffect="non-scaling-stroke" />
          )}
          <line className="sv-chart__axis" x1={g.left} x2={g.left} y1={panel.top} y2={panel.top + panel.height} vectorEffect="non-scaling-stroke" />
          {panel.zeroY !== null && Math.abs(panel.zeroY - (panel.top + panel.height)) > 1 && (
            <line className="sv-chart__zero" x1={g.left} x2={right} y1={panel.zeroY} y2={panel.zeroY} vectorEffect="non-scaling-stroke" />
          )}
        </g>
      ))}

      {!placed && layout.breaks.map(gap => <line
        key={`break-${gap.period}`}
        className="sv-chart__break"
        x1={gap.x} x2={gap.x} y1={plotTop} y2={bottom}
        vectorEffect="non-scaling-stroke"
      />)}

      {/* Each marker's dotted line, from the top of the plot down past the
          axis labels to its number under the chart. */}
      {placed?.flatMap(({ members, lines }) => members.map(({ event, number }, i) => {
        const x = (lines[i] / 100) * g.width;
        // Down through each panel, not across the gaps between them, then on to its number under the chart.
        const spans = bands.length === 1
          ? [[g.top, g.height]]
          : [...bands.map(band => [band.top, band.top + band.height]), [bottom, g.height]];
        return <g key={`marker-${number}`}>{spans.map(([y1, y2], j) => <line
          key={j}
          className="sv-chart__marker-line"
          data-kind={event.kind}
          data-marker-line={number}
          x1={x} x2={x} y1={y1} y2={y2}
          vectorEffect="non-scaling-stroke"
        />)}</g>;
      }))}

      {/* A window's lines run in from the nearest point outside it; clip them at the plot edges. */}
      {window && (
        <defs>
          <clipPath id={clipId}>
            {/* Room on the right for an end marker sitting on the edge. */}
            <rect x={g.left} y={g.top - g.markerRadius} width={g.plotWidth + g.markerRadius} height={g.plotHeight + 2 * g.markerRadius} />
          </clipPath>
        </defs>
      )}

      {/* A level the lines are read against: a legal limit, a tie. Solid ink, so it is not taken for a line of data. */}
      {layout.reference && (
        <g className="sv-chart__reference">
          <line x1={g.left} x2={right} y1={layout.reference.y} y2={layout.reference.y} vectorEffect="non-scaling-stroke" />
          <text x={layout.reference.labelX} y={layout.reference.labelY} fontSize={g.fontSize} textAnchor={layout.reference.anchor}>{layout.reference.label}</text>
        </g>
      )}

      {/* Context lines first, so the ones the chart is about are drawn over them. */}
      {[...layout.lines].sort((a, b) => Number(b.context) - Number(a.context)).map((line) => (
        <g key={line.name} data-series={line.name} data-context={line.context || undefined} style={{ color: line.color }} clipPath={window ? `url(#${clipId})` : undefined}>
          {/* A stacked line fills its band down to the lines below it. */}
          {line.band && <path className="sv-chart__band" d={bandPath(line.band)} />}
          {/* A bridge is the step across a break: same colour, dashed and
              faded, so the eye reads "these two ends are not the same
              measurement" instead of one continuous trend. */}
          {line.bridges.map(({ from, to }, i) => (
            <line
              key={`bridge-${i}`}
              className="sv-chart__bridge"
              x1={from.x}
              y1={from.y}
              x2={to.x}
              y2={to.y}
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {/* Estimates and forecasts are dotted; only a bridge is dashed. */}
          {line.runs.map((run, i) => (
            <g key={`run-${i}`}>
              <path
                className="sv-chart__line"
                data-kind={run.kind === 'measured' ? undefined : run.kind}
                d={pathFor(run.points)}
                strokeDasharray={run.kind === 'measured' ? undefined : '1 3'}
                vectorEffect="non-scaling-stroke"
              />
              <path
                className="sv-chart__line-hit"
                d={pathFor(run.points)}
                vectorEffect="non-scaling-stroke"
              />
            </g>
          ))}
          {/* A line's markers take its slot's shape, its cue beside colour; a
              dash never tells lines apart, as it means a measurement change. */}
          {/* A sparse line has a dot on every measured value, so the reader
              sees where the data is and that the line between is only drawn. */}
          {line.dots.filter(p => p !== line.last).map(p => (
            <MarkerShape key={`dot-${p.point.period}`} className="sv-chart__dot" shape={shapeForSlot(line.slot)} cx={p.x} cy={p.y} r={line.context ? 2 : g.markerRadius - 0.5} />
          ))}
          {line.hollow.filter(p => p !== line.last).map(p => (
            <MarkerShape key={`hollow-${p.point.period}`} className="sv-chart__hollow" shape={shapeForSlot(line.slot)} cx={p.x} cy={p.y} r={g.markerRadius - 1} />
          ))}
          <MarkerShape
            className="sv-chart__end"
            status={line.last.point.status}
            shape={shapeForSlot(line.slot)}
            cx={line.last.x}
            cy={line.last.y}
            r={line.context ? g.markerRadius - 1 : g.markerRadius}
          />
        </g>
      ))}

      {/* Each line's name at its end, joined to it by a short stroke in its colour. */}
      {layout.endLabels?.map(label => (
        <g key={`name-${label.name}`} className="sv-chart__name" data-series={label.name} data-context={label.context || undefined} style={{ color: label.color }}>
          <line x1={label.from.x + 1} y1={label.from.y} x2={label.x - 3} y2={label.y} vectorEffect="non-scaling-stroke" />
          <text x={label.x} y={label.y - ((label.lines.length - 1) * g.fontSize * 1.15) / 2} fontSize={g.fontSize} dominantBaseline="central">
            {label.lines.map((text, i) => <tspan key={i} x={label.x} dy={i === 0 ? 0 : g.fontSize * 1.15}>{text}</tspan>)}
          </text>
        </g>
      ))}

      {/* Every dash ends in its measurement change's marker, numbered as in
          the row under the chart, so no dashed stretch goes unexplained. */}
      {layout.lines.flatMap(line => line.bridges.map(bridge => {
        const number = breakNumbers.get(bridge.period);
        const { x, y } = bridgeMarkerAt(bridge, g.markerRadius + breakSize / 2 + 1);
        // Lines that meet where they cross the same change share one square.
        if (drawnBreaks.some(other => other.period === bridge.period && Math.hypot(other.x - x, other.y - y) < breakSize)) return [];
        drawnBreaks.push({ period: bridge.period, x, y });
        return (
          <g key={`break-${line.name}-${bridge.period}`} className="sv-chart__break-marker" aria-hidden="true">
            <rect x={x - breakSize / 2} y={y - breakSize / 2} width={breakSize} height={breakSize} rx={1.5} />
            {number !== undefined && <text x={x} y={y} fontSize={breakSize * 0.72} textAnchor="middle" dominantBaseline="central">{number}</text>}
          </g>
        );
      }))}

      {/* Each observation's part of the plot, of which only the shown one is drawn. */}
      {marks.map(({ id, mark }) => {
        const { veils, points } = plotMark(layout, drawnLines(series, reading), mark);
        return (
          <g key={id} className="sv-chart__mark" data-mark={id}>
            {veils.map(veil => <g key={veil.x0}>{down('veil', band => <rect className="sv-chart__mark-veil" x={veil.x0} y={band.top} width={veil.x1 - veil.x0} height={band.height} />)}</g>)}
            {points.map(point => (
              <g key={point.slot} style={{ color: point.color }}>
                <circle className="sv-chart__mark-point" cx={point.x} cy={point.y} r={g.markerRadius + 2} vectorEffect="non-scaling-stroke" />
                <text className="sv-chart__mark-label" x={point.x + (point.x > g.left + g.plotWidth / 2 ? -10 : 10)} y={point.y - 10} fontSize={g.fontSize} textAnchor={point.x > g.left + g.plotWidth / 2 ? 'end' : 'start'}>{point.label}</text>
              </g>
            ))}
          </g>
        );
      })}

      {/* A named event's dashed line through the plot (the full chart's numbered marker already draws one). */}
      {!placed && namedEvents.filter(event => !isSpan(event)).map(event => (
        <g key={`event-${event.at}`}>{down('event', band => <line className="sv-chart__event-line" x1={event.at} x2={event.at} y1={band.top} y2={band.top + band.height} vectorEffect="non-scaling-stroke" />)}</g>
      ))}
      {/* Each name above the plot, joined to its date by a leader, or to its span by a bracket over the span's width. */}
      {namedEvents.map(event => (
        <g key={`event-label-${event.at}-${event.label}`} className="sv-chart__event-name">
          {isSpan(event)
            ? <path className="sv-chart__event-leader" d={`M${event.at},${plotTop} V${rowBottom(event.row) - g.fontSize * 0.15} H${event.until} V${plotTop}`} />
            : <line className="sv-chart__event-leader" x1={event.at} x2={event.at} y1={rowBottom(event.row) - g.fontSize * 0.15} y2={plotTop} />}
          <text className="sv-chart__event-label" x={event.textX} y={rowBottom(event.row) - g.fontSize * 0.45} fontSize={g.fontSize} textAnchor="middle">{event.label}</text>
        </g>
      ))}

      {/* Each panel's title, just over its own top left, drawn over the event leaders that pass it. */}
      {layout.panels?.map(panel => (
        <text key={`panel-title-${panel.title}`} className="sv-chart__panel-title" x={g.left + 2} y={panel.titleY} fontSize={g.fontSize}>{panel.title}</text>
      ))}

      {/* With a second axis, each axis read by one line takes that line's
          colour and name, so hovering the line lights up its axis too. */}
      <g className="sv-chart__axis-ticks" data-series={ownAxisLine?.name} style={ownAxisLine ? { color: ownAxisLine.color } : undefined}>
        {valueTicks.map((tick) =>
          tick.label === null ? null : (
            <text
              key={`vlabel-${tick.y}`}
              className="sv-chart__tick"
              data-max={tick.max || undefined}
              x={g.left - 8}
              y={tick.y}
              fontSize={g.fontSize}
              textAnchor="end"
              dominantBaseline="middle"
            >
              {tick.label}
            </text>
          )
        )}
      </g>
      {secondAxis && (
        <g className="sv-chart__axis-ticks" data-series={secondAxisLine?.name} style={secondAxisLine ? { color: secondAxisLine.color } : undefined}>
          {layout.secondTicks.map((tick) =>
            tick.label === null ? null : (
              <text
                key={`rlabel-${tick.value}`}
                className="sv-chart__tick"
                data-axis={secondAxis.side}
                x={secondAxis.x}
                y={tick.y}
                fontSize={g.fontSize}
                textAnchor={secondAxis.side === 'left' ? 'end' : 'start'}
                dominantBaseline="middle"
              >
                {tick.label}
              </text>
            )
          )}
        </g>
      )}

      {layout.timeTicks.map((tick) => (
        <text
          key={`tlabel-${tick.year}`}
          className="sv-chart__tick"
          x={tick.x}
          y={bottom + g.fontSize + 8}
          fontSize={g.fontSize}
          textAnchor="middle"
        >
          {tick.label}
        </text>
      ))}
    </svg>
  );
  if (!placed || !markers) return drawing;
  return (
    <div className="sv-chart__frame sv-chart__variant" data-variant={variant} style={{ '--sv-frame-ratio': g.width / g.height, '--sv-lane-levels': placed.length > 0 ? 1 : 0 }}>
      {drawing}
      {placed.length > 0 && <MarkerLane groups={placed} cardsId={markers.cardsId} />}
    </div>
  );
}

/**
 * A marker's disc is about 1.4rem across, and each further character of a
 * group's label ("2–3") adds about 0.4rem: about this many viewBox units at
 * every size a chart is drawn.
 */
const MARKER_SIZE = { disc: 24, perDigit: 7 };

/**
 * Lay markers out on one drawing of a chart, grouping those that would
 * collide. Positions come from the drawing's own scale, as a fraction of its
 * whole width, so each sits exactly under its date at whatever shape and size
 * the drawing is shown — which is why each drawing groups for itself.
 */
function placeMarkers(series: Series, reading: SeriesReading, variant: SeriesVariant, window: FocusWindow | undefined, markers: NumberedMarker[], names: boolean): PlacedGroup[] {
  const { x } = layoutReading(series, reading, variant, window, { names });
  const { width } = CHART_GEOMETRY[variant];
  const at = (period: string) => (x(period) / width) * 100;
  return groupMarkers(markers, markers.map(m => x(m.event.date)), { ...MARKER_SIZE, within: [0, width] }).map(({ members, center }) => ({
    members,
    left: (center / width) * 100,
    lines: members.map(m => at(m.event.date)),
  }));
}

/** Every choice of at least one of `count` panels, each as the panels' indices in order: all of them first, then larger choices before smaller. */
function subsets(count: number): number[][] {
  const all: number[][] = [];
  for (let mask = 1; mask < 1 << count; mask++) all.push([...Array(count).keys()].filter(i => mask & (1 << i)));
  return all.sort((a, b) => b.length - a.length || a.join().localeCompare(b.join()));
}

function spanText(span: { from: string; to: string }): string {
  return `${formatDate(span.from)}${NBSP_DASH}${formatDate(span.to)}`;
}

/** "WTI, 1986–2026" for every distinct line in the series, in first-appearance order. */
function lineSpans(series: Series): string[] {
  const seen = new Map<string, string>();
  for (const line of series.readings.flatMap(reading => reading.lines)) {
    if (!seen.has(line.name)) seen.set(line.name, `${line.name}, ${spanText(lineSpan(series, line))}`);
  }
  return [...seen.values()];
}

/** Each distinct line's own coverage note — why its source's range differs — in first-appearance order. */
function lineCoverageNotes(series: Series): { name: string; note: string }[] {
  const seen = new Map<string, string>();
  for (const line of series.readings.flatMap(reading => reading.lines)) {
    if (line.coverage?.note && !seen.has(line.name)) seen.set(line.name, line.coverage.note);
  }
  return [...seen].map(([name, note]) => ({ name, note }));
}

/** "(from 1986)" after a line whose source publishes a different range from the series; else nothing. */
function spanSuffix(series: Series, line: SeriesLine): string {
  const span = lineSpan(series, line);
  const fromDiffers = comparePeriods(span.from, series.coverage.from) !== 0;
  const toDiffers = comparePeriods(span.to, series.coverage.to) !== 0;
  if (fromDiffers && toDiffers) return ` (${spanText(span)})`;
  if (fromDiffers) return ` (from ${formatDate(span.from)})`;
  if (toDiffers) return ` (to ${formatDate(span.to)})`;
  return '';
}

const STATUS_ABBREVIATION: Record<NonNullable<SeriesPoint['status']>, string> = {
  estimate: 'est.',
  provisional: 'prov.',
  forecast: 'forecast',
};

/** "May 1987 – Oct 2026": a range at month precision at most, for naming a long span in passing. */
function monthSpanText(span: { from: string; to: string }): string {
  return spanText({ from: span.from.slice(0, 7), to: span.to.slice(0, 7) });
}

const FREQUENCY: Record<number, string> = { 4: 'annual', 7: 'monthly', 10: 'daily' };

/**
 * The context strip above a focus window: the full range, small, with the
 * window outlined. It is decoration for a sighted reader finding their place
 * — the main plot and the table carry the data — so it is hidden from
 * assistive technology, and the line under it says the same in words.
 */
function ContextStrip({ series, reading, window }: { series: Series; reading: SeriesReading; window: FocusWindow }) {
  return (
    <div className="sv-chart__context" aria-hidden="true">
      {(['narrow', 'wide'] as const).map(variant => {
        const layout = layoutContext(series, reading, variant, window);
        const g = layout.geometry;
        const bottom = g.top + g.plotHeight;
        return (
          <svg key={variant} className="sv-chart__svg sv-chart__variant sv-chart__context-svg" data-variant={variant} viewBox={`0 0 ${g.width} ${g.height}`} preserveAspectRatio="xMidYMid meet" focusable="false">
            <rect className="sv-chart__window" x={layout.window.x0} y={g.top} width={layout.window.x1 - layout.window.x0} height={g.plotHeight} vectorEffect="non-scaling-stroke" />
            <line className="sv-chart__axis" x1={g.left} x2={g.left + g.plotWidth} y1={bottom} y2={bottom} vectorEffect="non-scaling-stroke" />
            {layout.breaks.map(x => <line key={`break-${x}`} className="sv-chart__break" x1={x} x2={x} y1={bottom - 6} y2={bottom} vectorEffect="non-scaling-stroke" />)}
            {layout.lines.map(line => (
              <path key={line.name} className="sv-chart__context-line" style={{ color: line.color }} d={pathFor(line.points)} vectorEffect="non-scaling-stroke" />
            ))}
            {layout.timeTicks.map(tick => (
              <text key={tick.year} className="sv-chart__tick" x={tick.x} y={bottom + g.fontSize + 4} fontSize={g.fontSize} textAnchor="middle">{tick.label}</text>
            ))}
          </svg>
        );
      })}
    </div>
  );
}

function ReadingTable({ series, reading }: { series: Series; reading: SeriesReading }) {
  const rows = readingRows(series, reading);
  const columns = drawnLines(series, reading);
  const unmeasured = unmeasuredSpan(series);
  const window = focusWindow(series);
  const frequency = FREQUENCY[rows[0]?.period.length ?? 0] ?? '';
  return (
    <div className="sv-chart__table-scroll">
      <table className="sv-chart__table">
        <caption>
          {series.title} {NBSP_DASH} {readingName(series, reading)}
          {window && `. All ${rows.length.toLocaleString('en-GB')} ${frequency ? `${frequency} ` : ''}values, ${spanText(series.coverage)}. The graph shows ${spanText(window)}`}
          {hasOwnSpans(series) && '. — : outside this source’s published range'}
        </caption>
        <thead>
          <tr>
            <th scope="col">{series.periodLabel}</th>
            {columns.map(({ line, axis }) => <th key={`${axis}-${line.name}`} scope="col">{line.name}</th>)}
          </tr>
        </thead>
        <tbody>
          {rows.map(({ period, cells }) => (
            <tr key={period}>
              <th scope="row">{period}</th>
              {cells.map((cell, index) => (
                <td key={`${columns[index].axis}-${columns[index].line.name}`} data-outside={cell === 'outside' || undefined}>
                  {cell === null || cell === 'outside' ? '—' : formatValue(cell.value, columns[index].unit)}
                  {cell !== null && cell !== 'outside' && cell.status && (
                    <> (<abbr title={cell.status}>{STATUS_ABBREVIATION[cell.status]}</abbr>)</>
                  )}
                </td>
              ))}
            </tr>
          ))}
          {unmeasured && series.notMeasuredSince && (
            <tr data-unmeasured="">
              <th scope="row">{spanText({ from: unmeasured.from, to: unmeasured.until })}</th>
              <td colSpan={columns.length}>Not measured: {series.notMeasuredSince.label}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The reading whose panel carries the series' Method Changes — its
 * not-measured band, which belongs to the series, not to one reading — so it
 * is listed once, right after the first panel to draw it.
 */
export function methodChangesReadingId(series: Pick<Series, 'readings'>): string {
  return series.readings[0].id;
}

function Reading({
  series,
  reading,
  factId,
  credits,
  observations,
  intro,
  markers,
  preview,
  panel,
  marks,
  switched,
}: {
  series: Series;
  reading: SeriesReading;
  factId: string;
  /** The reading's source, then the sources of any of its lines that have their own. */
  credits: SourceCredit[];
  observations?: ReactNode;
  intro?: string;
  /** The series' events and measurement changes, numbered together. */
  markers: NumberedMarker[];
  /** Compact form for the home page: graph only, links pointing at the fact page. */
  preview?: ChartPreview;
  /** Drawn in a data panel, with its sources row in place of the source credit. */
  panel?: boolean;
  marks?: MarkedObservation[];
  /** One of several views behind a "Show as" switch, which draws the description, observation bar and sources row once for all of them. */
  switched?: boolean;
}) {
  const at = (hash: string) => `${preview?.href ?? ''}#${hash}`;
  const methodsHost = methodChangesReadingId(series);
  const slots = seriesSlots(series);
  const descriptionId = `sv-chart-${factId}-${reading.id}-desc`;
  const partner = alongsideOf(series, reading);
  const drawn = drawnLines(series, reading);
  const points = drawn.flatMap(({ line }) => line.points);
  const estimates = points.filter(point => point.status === 'estimate' || point.status === 'provisional').length;
  const forecasts = points.filter(point => point.status === 'forecast');
  const firstForecast = forecasts.map(point => point.period).sort(comparePeriods)[0];
  const unmeasured = unmeasuredSpan(series);
  const window = focusWindow(series);
  const bridged = drawn.filter(({ line }) => crossesBreak(series, line));
  // Every shape a reader with room may be shown is named the same way, and a phone's is decided on its own.
  const views = window && !preview ? [window, undefined] : [undefined];
  const roomy: SeriesVariant[] = preview ? PREVIEW_VARIANTS[preview.fit ?? 'wide'].filter(v => v !== PHONE_PREVIEW) : panel ? PREVIEW_VARIANTS.panel : ['wide'];
  const named = {
    roomy: namesFit(series, reading, roomy, views),
    phone: namesFit(series, reading, preview?.fit === 'card' ? ['narrow', PHONE_PREVIEW] : ['narrow'], views),
  };
  const namesOn = (variant: SeriesVariant) => (variant === 'narrow' || variant === PHONE_PREVIEW ? named.phone : named.roomy);
  const statusSentence = [
    estimates > 0 ? `${estimates} value${estimates === 1 ? ' is an estimate or provisional' : 's are estimates or provisional'}` : null,
    forecasts.length > 0 ? `${forecasts.length} ${forecasts.length === 1 ? 'is a forecast' : 'are forecasts'} from ${formatDate(firstForecast)}` : null,
  ].filter(Boolean).join(' and ');
  const description = [
    series.description,
    `Read as ${midSentence(reading.label)}: ${reading.valueLabel}.`,
    drawn.length > 1 ? `Lines: ${drawn.map(({ line }) => line.name).join(', ')}.` : null,
    reading.panels ? `Drawn as panels stacked one above another, each on its own scale, under one time axis: ${seriesPanels(reading).map(panel => panel.title).join('; ')}.` : null,
    reading.reference ? `A level line marks ${midSentence(reading.reference.label)}, at ${formatValue(reading.reference.value, reading.unit)}.` : null,
    partner ? `Drawn with it, against ${reading.alongsideAxis === 'left' ? 'a second axis left of the first' : 'the right-hand axis'}: ${midSentence(partner.label)}, ${midSentence(partner.valueLabel)}.` : null,
    window && !preview
      ? `The graph shows ${spanText(window)}; a strip above it shows the full published range ${spanText(series.coverage)}.`
      : null,
    hasOwnSpans(series)
      ? `Each line runs its own source's published range: ${drawn.map(({ line }) => `${line.name}, ${spanText(lineSpan(series, line))}`).join('; ')}.`
      : null,
    bridged.length > 0
      ? `A dashed stretch of ${bridged.length === drawn.length ? 'the line' : bridged.map(({ line }) => line.name).join(', ')} crosses a measurement change, so its two ends were not measured the same way.`
      : null,
    markers.length > 0 && !preview
      ? `${markers.length} dated ${markers.length === 1 ? 'event or measurement change is' : 'events and measurement changes are'} numbered under the graph, and each number opens its details.`
      : null,
    statusSentence ? `${statusSentence.charAt(0).toUpperCase()}${statusSentence.slice(1)}.` : null,
    unmeasured && series.notMeasuredSince ? `No values after ${formatDate(unmeasured.from)}: ${series.notMeasuredSince.label}.` : null,
    preview ? 'Every value is in the table on the full chart.' : 'Use the Table switch to see every value.',
  ]
    .filter(Boolean)
    .join(' ');

  // The legend is part of the graph, not its data table: it identifies the
  // rendered lines without repeating a dated value beside each name.
  const legend = (lines: ReturnType<typeof drawnLines>) => (
    !(named.roomy && named.phone) && <ul className="sv-chart__legend" data-only={named.roomy ? 'phone' : named.phone ? 'roomy' : undefined}>
      {lines.map(({ line, axis }) => (
              <li
                key={`${axis}-${line.name}`}
                className="sv-chart__key"
                data-series={line.name}
                tabIndex={0}
                style={{ color: keyColor(line, slots) }}
              >
                <svg className="sv-chart__swatch" viewBox="0 0 20 8" aria-hidden="true" focusable="false">
                  <line x1="1" y1="4" x2="19" y2="4" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
                  <MarkerShape shape={shapeForSlot(slots.get(line.name) ?? 1)} cx={10} cy={4} r={3} className="sv-chart__swatch-mark" />
                </svg>
                <span className="sv-chart__key-name">{line.glossary ? <GlossaryTerm term={line.glossary}>{line.name}</GlossaryTerm> : line.name}{spanSuffix(series, line)}{axis === 'right' && reading.alongsideAxis !== 'left' && ' (right axis)'}</span>
              </li>
            ))}
          </ul>
  );


  // Each view has its own cards: both are in the markup, one of them hidden.
  const plots = (shown?: FocusWindow, view = 'all', drawnReading: SeriesReading = reading) => {
    const inView = shown ? markers.filter(m => periodWithin(m.event.date, shown)) : markers;
    const cardsId = `sv-marker-${factId}-${reading.id}-${view}`;
    const beyond = markers.length - inView.length;
    // A preview is drawn at each shape its place can use, of which the page
    // shows the one that best fills the space, and at the narrow size for a phone.
    const variants: SeriesVariant[] = preview ? [...PREVIEW_VARIANTS[preview.fit ?? 'wide'], 'narrow'] : panel ? [...PREVIEW_VARIANTS.panel, 'narrow'] : ['narrow', 'wide'];
    const groups = new Map(variants.map(variant => [variant, preview ? [] : placeMarkers(series, drawnReading, variant, shown, inView, namesOn(variant))]));
    return <>
      {/* Whether a row of event numbers sits under the graph, so a pop-up can leave room for it. */}
      <div className="sv-chart__plot" style={{ '--sv-lane-levels': [...groups.values()].some(placed => placed.length > 0) ? 1 : 0 }}>
        {variants.map(variant => (
          <Plot key={variant} series={series} reading={drawnReading} variant={variant} descriptionId={descriptionId} view={drawnReading === reading ? undefined : view} window={preview ? undefined : shown} names={namesOn(variant)} marks={panel ? marks : undefined} markers={preview ? undefined : { groups: groups.get(variant) ?? [], cardsId }} />
        ))}
      </div>
      {!preview && <>
        <MarkerCards markers={inView} groups={[...groups.values()].flatMap(placed => placed.map(g => g.members))} cardsId={cardsId} />
        {/* No event silently drops out of a focus window. */}
        {beyond > 0 && <p className="sv-chart__annotation-key">{beyond} more marked outside this period, shown under Full range.</p>}
      </>}
    </>;
  };

  // A reading drawn as panels can show any of its panels: each choice is a
  // drawing of its own, with only the lines in those panels, so the panels
  // shown share the whole height.
  const panelChoices = reading.panels && !preview ? seriesPanels(reading) : null;
  const panelViews = panelChoices?.length ? subsets(panelChoices.length).map(indices => {
    const titles = indices.map(i => panelChoices[i].title);
    const shownReading = indices.length === panelChoices.length ? reading : { ...reading, lines: reading.lines.filter(line => titles.includes(line.panel ?? line.name)) };
    const key = panelsKey(indices);
    return { key, node: <>{plots(undefined, `panels-${key.replace(/,/g, '-')}`, shownReading)}</> };
  }) : null;

  return (
    <section className="sv-chart__reading" id={`${factId}--chart-${reading.id}`} data-marker-root="">
      {intro && !preview && !panel && <p className="sv-chart__desc">{intro}</p>}
      {/* One reading is the chart itself, so its label would only repeat the title in fewer words. */}
      {!preview && plottedReadings(series).length > 1 && <h3 className={switched ? 'sv-visually-hidden' : 'sv-chart__reading-head'}>{reading.label}</h3>}
      {panel && !switched && <ObservationBar />}
      {/* Charts carry no unit line, except where two axes need telling apart; ticks that carry both units need none. */}
      {partner && !(reading.tickUnit && partner.tickUnit) && (
        reading.alongsideAxis === 'left'
          // Both axes are on the left, so each unit is named by its line, in the line's colour.
          ? <p className="sv-chart__axis-label">{[reading, partner].map((r, i) => {
            const name = r.lines.length === 1 ? r.lines[0].name : undefined;
            return <span key={r.id}>{i > 0 && ' '}{name
              ? <span data-series={name} style={{ color: keyColor(r.lines[0], slots) }}>{name}</span>
              : r.label}: {midSentence(r.valueLabel)}{i === 0 ? ' (inner axis).' : ' (outer axis).'}</span>;
          })}</p>
          : <p className="sv-chart__axis-label">Left: {reading.valueLabel}. Right: {midSentence(partner.valueLabel)}</p>
      )}

      <p className="sv-visually-hidden" id={descriptionId}>
        {description}
      </p>

      {(graph => preview
        ? graph
        : <ChartViewToggle label={reading.label} graph={graph} table={<ReadingTable series={series} reading={reading} />} />)(panelChoices && panelViews ? (
          <PanelPicker label="Panels" titles={panelChoices.map(panel => panel.title)} views={panelViews} />
        ) : <>
          {/* Panels are titled with what they draw, so they need no key. */}
          {!reading.panels && legend(drawn)}
          {/* A preview always draws the full published range, with no event markers. */}
          {window && !preview ? (
            <>
              <ContextStrip series={series} reading={reading} window={window} />
              <p className="sv-chart__focus-note">
                Below: {spanText(window)}, of the full range {monthSpanText(series.coverage)}
              </p>
              <FocusSwitch
                label={`${reading.label} ${NBSP_DASH} period shown`}
                windowLabel={series.focus?.label ?? 'Window'}
                windowView={plots(window, 'window')}
                fullView={plots()}
              />
            </>
          ) : (
            plots()
          )}
        </>)}

      {/* Each line style used is named in a key, so a dash or a dot never has to be guessed at. */}
      {!preview && <MarkerKey markers={markers} dashed={bridged.length > 0} />}
      {!preview && (estimates > 0 || forecasts.length > 0) && (
        <p className="sv-chart__annotation-key">
          {estimates > 0 && 'Dotted: estimates or provisional values. '}
          {forecasts.length > 0 && `Shaded: forecasts${series.coverage.note ? ` (${series.coverage.note})` : ''}.`}
        </p>
      )}
      {!preview && unmeasured && series.notMeasuredSince && (
        <p className="sv-chart__annotation-key">
          Hatched: {series.notMeasuredSince.label}, {formatDate(unmeasured.from)} {NBSP_DASH} {formatDate(unmeasured.until)}.{' '}
          <a data-evidence-link="true" href={at(`${factId}--${methodsHost}-not-measured`)}>Why</a>
        </p>
      )}

      {!panel && !preview && <SourceLine sources={credits} />}

      {observations}
    </section>
  );
}

/**
 * The source line under one reading: the reading's own source (else the
 * series'), then each line's own source, each linked to its numbered
 * reference. Numbers follow `factSources`.
 */
export function readingCredits(series: Series, readingIndex: number, sourceOffset: number, factId: string): SourceCredit[] {
  const reading = series.readings[readingIndex];
  const own = reading.source ? series.readings.slice(0, readingIndex + 1).filter(r => r.source).length : 0;
  const credit = (source: Source, number: number): SourceCredit =>
    ({ label: source.publisher, href: `#source-${factId}-${number}`, number });
  const lineNumbers = lineSourceNumbers(series, sourceOffset, readingIndex);
  const lines = reading.lines.flatMap((line, i) => {
    const number = lineNumbers[i];
    return line.source && number !== undefined ? [credit(line.source, number)] : [];
  });
  return [credit(reading.source ?? series.source, sourceOffset + 1 + own), ...lines];
}

/** One numbered fact citation as a credit: to the source itself where there is no list to link to. */
function citation(n: number, factId: string, sources: Source[], directSources: boolean): SourceCredit {
  const cited = sources[n - 1];
  return { label: cited?.publisher ?? `Source ${n}`, href: directSources && cited ? cited.url : `#source-${factId}-${n}`, number: n };
}

/** A series' events as markers, each crediting the fact citation that dates it. */
export function eventMarkers(series: Pick<Series, 'events'>, factId: string, sources: Source[], directSources = false): MarkerEvent[] {
  return series.events.map(event => ({
    date: event.period,
    label: event.label,
    description: event.note,
    onCard: event.onCard,
    sources: event.sources.map(n => citation(n, factId, sources, directSources)),
    passages: sourcePassages(quotedPhrases(event.label, event.note), event.sources, sources, n => citation(n, factId, sources, directSources)),
  }));
}

/** A series' measurement changes as markers, each crediting the series' own source, which reports the change. */
function methodMarkers(series: Pick<Series, 'breaks'>, sourceNumber: number, factId: string, sources: Source[], directSources = false): MarkerEvent[] {
  return series.breaks.map(gap => ({
    kind: 'method',
    date: gap.period,
    label: gap.label,
    description: gap.note,
    sources: [citation(sourceNumber, factId, sources, directSources)],
  }));
}

export function SeriesChart({ factId, chartId = 'series', series, sourceOffset = 0, observations = {}, sources = [], preview, panel, notes, marks }: {
  factId: string;
  chartId?: string;
  series: Series;
  sourceOffset?: number;
  observations?: Record<string, ReactNode>;
  sources?: Source[];
  preview?: ChartPreview;
  /** Drawn in a data panel: filling its height, with its sources row. */
  panel?: boolean;
  /** Further notes for a data panel to keep with its description. */
  notes?: ReactNode;
  /** The observations a data panel shows on this chart, by reading, with the part of it each picks out. */
  marks?: Record<string, MarkedObservation[]>;
}) {
  const markers = numberMarkers([...eventMarkers(series, factId, sources, panel), ...methodMarkers(series, sourceOffset + 1, factId, sources, panel)]);
  // Each reading with a plot of its own is a view: a reading drawn alongside
  // another is on that one's plot. A panel shows every view behind a "Show as"
  // switch; a preview, which is clicked as a whole, draws the one plot it names.
  const plotted = plottedReadings(series);
  const switched = plotted.length > 1 && panel === true;
  const first = preview?.reading && plotReadingId(series, preview.reading);
  const readings = preview ? [plotted.find(r => r.id === first) ?? plotted[0]] : plotted;
  const about = <>
    <p className="sv-chart__range">
      <strong>Full published range:</strong> {series.coverage.from}
      {NBSP_DASH}
      {series.coverage.to}.{' '}
      {hasOwnSpans(series)
        ? `Each line runs the whole of its own source's range: ${lineSpans(series).join('; ')}`
        : 'Every plotted line runs the whole of it'}{' '}
      {series.coverage.note ? `${NBSP_DASH} ${series.coverage.note}` : ''}
    </p>
    {lineCoverageNotes(series).map(({ name, note }) => (
      <p key={name} className="sv-chart__note"><strong>{name}:</strong> {note}</p>
    ))}
    {series.readings.filter(reading => aboutThisDataNote(reading)).map(reading => (
      <section key={reading.id} className="sv-chart__method-note">
        <h3 className="sv-chart__reading-head">{reading.label}</h3>
        <p className="sv-chart__note">{aboutThisDataNote(reading)}</p>
      </section>
    ))}
    {notes}
  </>;
  const readingSections = readings.map((reading, i) => (
    <Reading intro={i === 0 && !switched ? series.description : undefined} observations={preview ? undefined : observations[reading.id]} markers={markers} preview={preview} panel={panel} marks={[reading, alongsideOf(series, reading)].flatMap(r => (r && marks?.[r.id]) ?? [])} switched={switched} key={reading.id} series={series} reading={reading} factId={factId} credits={[reading, alongsideOf(series, reading)].flatMap(r => (r ? readingCredits(series, series.readings.indexOf(r), sourceOffset, factId) : []))} />
  ));
  return (
    <figure className="sv-chart" id={`${factId}--chart-${chartId}`} data-preview={preview ? true : undefined} data-panel-chart={panel ? true : undefined}>
      <figcaption className="sv-chart__caption">
        {preview
          ? <h3 className="sv-graph-heading">{preview.href ? <a href={preview.href}>{series.title}</a> : series.title}</h3>
          : <h2 className="sv-graph-heading">{series.title}</h2>}
        {/* A data panel puts the subtitle in its More line, under the title as every chart's is. */}
        {panel
          ? <ChartAbout subtitle={series.subtitle} description={series.description} measure={switched ? undefined : readings[0].valueLabel}>{about}</ChartAbout>
          : series.subtitle && <p className="sv-chart__subtitle">{series.subtitle}</p>}
      </figcaption>

      <SeriesHighlight>
        {switched
          ? <>
            {!panel && !preview && <p className="sv-chart__desc">{series.description}</p>}
            <ShowAs views={readings.map(r => ({ id: r.id, label: readingName(series, r) }))} bar={panel ? <ObservationBar /> : undefined}>{readingSections}</ShowAs>
          </>
          : readingSections}
      </SeriesHighlight>

      {!preview && !panel && <details className="sv-chart__methodology" id={`${factId}--chart-${chartId}-methodology`}>
        <summary className="sv-chart__data-summary">About this data</summary>
        {about}
      </details>}
    </figure>
  );
}
