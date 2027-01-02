import type { ReactNode } from 'react';
import { ChartViewToggle } from '@/components/topic/chart-view-toggle';
import { barScale, orderBars, qualifiedSpan } from './bar-layout';
import { BarQualificationKey, BarRows, type BarReference } from './bar-rows';
import { ChartTable } from './chart-table';
import { ReportFigure } from './figure';
import { formatValue } from './format';
import { extentValues, pointValue, qualificationOf, qualificationsIn, qualifiedLabel, qualifiedText, type FigureNumber } from './qualified';
import { RankedColumns, fitsRankedColumns } from './ranked-columns';
import { RowCases, type RowCaseGroup } from './row-detail';
import type { FigurePreview, SourceCredit, ValueFormat } from './types';

export type BarChartItem = {
  label: string;
  /** A bound ends in an arrowhead, an approximation in a dotted end, a range (`{ low, high }`) in a whisker. */
  value: FigureNumber;
  /** Drawn strong against pale neighbours and set in bold — for the one row the text is about (usually the UK). */
  highlight?: boolean;
  /** What the one-line label leaves out: shown when the row is opened, and in the table. */
  detail?: string;
  /** The cases the row counts, by outcome: listed under the row when it is opened, in the graph and in the table. */
  cases?: RowCaseGroup[];
};

export type BarChartProps = {
  items: BarChartItem[];
  format?: ValueFormat;
  /** What the bars measure, shown above them: "Applicants per 10,000 residents". */
  valueLabel: string;
  /** Header of the label column in the table view. Defaults to "Category". */
  categoryLabel?: string;
  /** 'value' ranks largest first (default); 'none' keeps the given order, for ordered categories such as age bands. */
  sort?: 'value' | 'none';
  /** Extend the axis to at least this value, e.g. 100 for shares, so two charts side by side share a scale. */
  domainMax?: number;
  /** A level every row is read against, drawn as a named line down the rows. */
  reference?: BarReference;
  id?: string;
  title?: string;
  /** A short line under the title: the period, cases or source (see ReportFigure). */
  subtitle?: string;
  description?: ReactNode;
  sources?: SourceCredit[];
  note?: ReactNode;
  /** Rendered after the source line and before "About this data": the figure's Observations. */
  footer?: ReactNode;
  /** Drawn in a data panel: filling the panel, its description and note folded into one line. */
  panel?: boolean;
  /**
   * Draw the compact preview: the linked title and the bars, every item. Over
   * six items the rows are clamped thin; over twelve, with no negatives, no
   * qualified values and at most one highlight, one ranked column per item.
   * Qualified values keep their end marks; their key stays on the full figure.
   */
  preview?: FigurePreview;
};

/**
 * One measure across categories as ranked horizontal bars — the default
 * figure for "how does the UK compare". Bars start at zero (a truncated bar
 * turns a small gap into a large one), negative values extend left of a
 * marked zero line, and every value is printed beside its bar and again in
 * the table view, so nothing has to be read off the axis.
 */
export function BarChart({
  items,
  format,
  valueLabel,
  categoryLabel = 'Category',
  sort = 'value',
  domainMax,
  reference,
  id,
  title,
  subtitle,
  description,
  sources,
  note,
  footer,
  panel,
  preview,
}: BarChartProps) {
  const ordered = orderBars(items, sort);
  const scale = barScale(ordered.flatMap(item => extentValues(item.value)), domainMax, reference);
  const hasDetail = items.some(item => item.detail);
  const rows = ordered.map((item, i) => ({
    key: `${item.label}-${i}`,
    label: item.label,
    valueText: qualifiedLabel(item.value, format),
    highlight: item.highlight,
    segments: [qualifiedSpan(item.value, scale)],
    detail: item.detail,
    cases: item.cases,
  }));

  if (preview) {
    // A column is a bare height, with no end mark: only a chart of exact values may become ranked columns.
    const columns = items.every(item => qualificationOf(item.value) === 'exact') ? items.map(item => ({ ...item, value: pointValue(item.value) })) : [];
    const graph = !reference && fitsRankedColumns(columns)
      ? <RankedColumns items={columns} max={scale.domain[1]} format={value => formatValue(value, format)} />
      : <BarRows rows={rows} scale={scale} format={format} label={valueLabel} reference={reference} preview />;
    return <ReportFigure id={id} title={title} subtitle={subtitle} preview={preview} className="sv-bar-chart">{items.length > 0 && graph}</ReportFigure>;
  }

  return (
    <ReportFigure id={id} title={title} subtitle={subtitle} description={description} measure={valueLabel} sources={sources} note={note} footer={footer} panel={panel} className="sv-bar-chart">
      {items.length === 0 ? (
        <p className="sv-report__empty">No values to show.</p>
      ) : (
        <ChartViewToggle
          label={title ?? valueLabel}
          graph={
            <>
              <BarQualificationKey qualifications={qualificationsIn(items.map(item => item.value))} />
              <BarRows rows={rows} scale={scale} format={format} label={valueLabel} reference={reference} />
            </>
          }
          table={
            <ChartTable
              caption={title ? `${title}: ${valueLabel}` : valueLabel}
              columns={[
                { key: 'category', label: categoryLabel },
                { key: 'value', label: valueLabel },
                ...(hasDetail ? [{ key: 'detail', label: 'Detail', kind: 'text' as const }] : []),
              ]}
              rows={ordered.map((item, i) => ({
                key: `${item.label}-${i}`,
                name: item.label,
                cells: [qualifiedText(item.value, format), ...(hasDetail ? [item.detail ?? '—'] : [])],
                detail: item.cases && <RowCases groups={item.cases} />,
                props: { 'data-highlight': item.highlight || undefined },
              }))}
            />
          }
        />
      )}
    </ReportFigure>
  );
}
