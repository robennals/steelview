'use client';
import { useState, type ReactNode } from 'react';
import { aboutThisDataNote } from '@/lib/content/figure-text';
import type { Fact, Source } from '@/lib/content/types';
import { barScale, barSpan, stackSpans } from '@/components/report/bar-layout';
import { BarLegend, BarRows, type BarSegment } from '@/components/report/bar-rows';
import { ReportFigure } from '@/components/report/figure';
import { formatValue } from '@/components/report/format';
import { RankedColumns, fitsRankedColumns } from '@/components/report/ranked-columns';
import { seriesColor } from '@/components/report/scale';
import type { FigurePreview, ValueFormat } from '@/components/report/types';
import { ChartViewToggle } from './chart-view-toggle';

type Comparison = NonNullable<Fact['comparisons']>[number];

/** How a compact preview is drawn, and where its title leads. */
export type ChartPreview = FigurePreview & {
  /** For a series, the one reading to draw (default: the first), with any reading drawn alongside it. */
  reading?: string;
};

const AXIS_FORMAT: Record<Comparison['unit'], ValueFormat> = {
  count: { unit: 'count' },
  percent: { unit: 'percent' },
  pounds: { unit: 'currency', currency: 'GBP' },
};

/**
 * One measure across items as horizontal bars, drawn by the same `BarRows` as
 * BarChart. What it adds is `groups`: each bar split into named parts, with
 * buttons that show one part at a time or all of them stacked.
 *
 * Only the fact's id is used. Passing just that keeps a fact's body and other
 * charts out of the payload sent to the browser for this client component.
 */
export function ComparisonChart({ fact, chart, sources, observations, preview, panel }: {
  fact: Pick<Fact, 'id'>;
  chart: Comparison;
  sources: Source[];
  observations?: ReactNode;
  preview?: ChartPreview;
  /** Drawn in a data panel, with its sources row in place of the source credit. */
  panel?: boolean;
}) {
  const [selected, setSelected] = useState(chart.defaultGroup ?? -1);
  const { groups, unit } = chart;
  const groupLabel = chart.groupLabel ?? 'group';
  const allGroupsLabel = chart.allGroupsLabel ?? 'All groups';
  const items = groups ? chart.items.map(item => ({ ...item, value: selected < 0 ? item.value : item.values![selected] })).sort((a, b) => b.value - a.value) : chart.items;
  const stacked = groups !== undefined && selected < 0;
  // A slideshow card's graph is the argument's evidence, so its groups can be switched there too.
  const switchGroups = groups && (!preview || preview.fit === 'card') ? groups : undefined;
  const scale = barScale(items.map(item => item.value), chart.domainMax, chart.reference);

  const exact = (value: number) => value > 0 && value < .01 ? `<0.01${unit === 'percent' ? '%' : ''}` : `${value < 0 ? '−' : ''}${unit === 'pounds' ? '£' : ''}${Math.abs(value).toLocaleString('en-GB', { maximumFractionDigits: 2 })}${unit === 'percent' ? '%' : ''}`;
  // Beside a bar, a figure of a million or more is written as prose writes it, £290m; the table keeps every digit.
  const format = (value: number) => unit !== 'percent' && Math.abs(value) >= 1e6 ? formatValue(value, { ...AXIS_FORMAT[unit], compact: true }) : exact(value);
  const share = (value: number) => chart.shareTotal ? `${(value / chart.shareTotal * 100).toLocaleString('en-GB', { maximumFractionDigits: 1 })}%` : undefined;
  // Bars that all add up to 100% say nothing by their length, so only their parts are labelled.
  const wholes = stacked && unit === 'percent' && items.every(item => item.value === 100);

  const rows = items.map((item, index) => {
    const parts = item.values ?? [];
    const segments: BarSegment[] = stacked
      ? stackSpans(parts, scale).map((span, i) => ({ ...(span ?? { left: scale.zero, width: 0 }), color: seriesColor(i + 1), slot: i + 1, text: exact(parts[i]) }))
      : [{ ...barSpan(item.value, scale), ...(item.value < 0 ? { negative: true } : null), ...(groups ? { color: seriesColor(selected + 1) } : null) }];
    return {
      key: `${chart.id}-${index}`,
      label: item.label,
      subtitle: item.subtitle,
      valueText: wholes ? '' : [format(item.value), share(item.value)].filter(Boolean).join(' · '),
      highlight: item.highlight,
      segments,
      detail: item.detail,
    };
  });

  // A long preview becomes one thin column per item, ranked from highest,
  // unless it has something more to show (see fitsRankedColumns).
  const columns = Boolean(preview) && !groups && !chart.reference && fitsRankedColumns(items);
  const controls = switchGroups && <fieldset className="sv-comparison-controls"><legend>Compare by {groupLabel}</legend>
    {[...switchGroups, allGroupsLabel].map((label, index) => { const value = index === switchGroups.length ? -1 : index; return <button type="button" key={label} aria-pressed={selected === value} onClick={() => setSelected(value)}>{label}</button>; })}
  </fieldset>;
  const graph = <>
    {controls}
    {stacked && <BarLegend items={groups.map((label, i) => ({ key: label, label, color: seriesColor(i + 1), slot: i + 1 }))} />}
    {columns
      ? <RankedColumns items={items} max={scale.domain[1]} format={format} />
      : <BarRows rows={rows} scale={scale} format={AXIS_FORMAT[unit]} layout={stacked ? 'stacked' : 'single'} label={chart.valueLabel} reference={chart.reference} preview={Boolean(preview)} />}
  </>;

  const frame = { id: `${fact.id}--chart-${chart.id}`, title: chart.title, subtitle: chart.subtitle, className: 'sv-comparison' };
  if (preview) return <ReportFigure {...frame} preview={preview}>{graph}</ReportFigure>;

  const hasDetail = chart.items.some(item => item.detail);
  const table = (
    <div className="sv-chart__table-scroll">
      <table className="sv-chart__table">
        <caption>{groups ? `${chart.title}, by ${groupLabel}` : `${chart.title}: ${chart.valueLabel}`}</caption>
        <thead>
          <tr>
            <th scope="col" className="sv-data__th-text">{chart.itemLabel ?? 'Category'}</th>
            {groups?.map(group => <th key={group} scope="col">{group}</th>)}
            <th scope="col">{groups ? 'Total' : chart.valueLabel}</th>
            {chart.shareTotal && <th scope="col">Share</th>}
            {hasDetail && <th scope="col" className="sv-data__th-text">Detail</th>}
          </tr>
        </thead>
        <tbody>
          {chart.items.map(item => (
            <tr key={item.label} data-highlight={item.highlight || undefined}>
              <th scope="row">{[item.label, item.subtitle].filter(Boolean).join(', ')}</th>
              {groups && item.values?.map((value, i) => <td key={groups[i]}>{exact(value)}</td>)}
              <td>{exact(item.value)}</td>
              {chart.shareTotal && <td>{share(item.value)}</td>}
              {hasDetail && <td className="sv-data__td-text sv-data__td-long">{item.detail ?? '—'}</td>}
            </tr>
          ))}
          {chart.reference && (
            <tr>
              <th scope="row">{chart.reference.label}</th>
              {groups?.map(group => <td key={group}>—</td>)}
              <td>{exact(chart.reference.value)}</td>
              {chart.shareTotal && <td>{share(chart.reference.value)}</td>}
              {hasDetail && <td className="sv-data__td-text">—</td>}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <ReportFigure
      {...frame}
      description={chart.description}
      measure={chart.valueLabel}
      sources={panel ? undefined : chart.sources.map(n => ({ label: sources[n - 1].publisher, href: `#source-${fact.id}-${n}`, number: n }))}
      note={aboutThisDataNote(chart)}
      footer={observations}
      panel={panel}
    >
      <ChartViewToggle label={chart.title} graph={graph} table={table} />
    </ReportFigure>
  );
}
