'use client';

import { useId, useRef, useState, type ReactNode } from 'react';
import { ChartTable } from './chart-table';
import { ReportFigure } from './figure';
import { cellText, cellValue, comparisonFor, sortRows, type CitedCell, type SortDirection, type TableCell } from './table-sort';
import type { SourceCredit, ValueFormat } from './types';

export type DataTableColumn = {
  key: string;
  label: string;
  /**
   * A ValueFormat for numbers; 'text' (the default for string cells) prints
   * the cell as given; 'date' takes "2026", "2026-06" or "2026-06-12", prints
   * "2026", "Jun 2026", "12 Jun 2026" and sorts by date.
   */
  format?: ValueFormat | 'text' | 'date';
  /** Defaults to right for numbers, left for text. */
  align?: 'left' | 'right';
  /** Mark the column that names each row (usually the first); its cells become row headers. */
  rowHeader?: boolean;
  /** Defaults to true. */
  sortable?: boolean;
};

export type { CitedCell, TableCell } from './table-sort';

export type DataTableRow = Record<string, TableCell>;

export type DataTableProps = {
  columns: DataTableColumn[];
  rows: DataTableRow[];
  /** Said above the table and read first by a screen reader: what one row is. */
  caption: string;
  /** Values of the row-header column to set in bold with an accent rule, e.g. ["United Kingdom"]. */
  highlight?: string[];
  defaultSort?: { key: string; direction: SortDirection };
  /**
   * 'wide' lets the table run past the text column to the page width on a
   * wide screen. Defaults to 'wide' for more than three columns.
   */
  width?: 'text' | 'wide';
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
};

/** Up to this many rows a table shows in full; longer ones show a preview. */
const FULL_TABLE_ROWS = 15;
/** The rows a long table shows before "Show all N rows". */
const PREVIEW_ROWS = 10;

/**
 * For when the table is the figure: many columns a reader will want to look
 * up rather than see as a shape. Headers sort (with `aria-sort`, so a
 * screen-reader user hears the current order), and numbers are formatted the
 * same way as in every chart. Like every chart's table (ChartTable) it fits
 * its width and never scrolls sideways: words are cut to one line, and a row
 * opens to show them whole, with any columns a phone has no room for.
 *
 * Nothing is hidden without saying so. Up to fifteen rows render in full;
 * a longer table shows its first ten, fading out, above a "Show all N rows"
 * button. Every row is still in the markup: CSS hides the rest only when
 * scripting is on, so with JavaScript off the table is simply complete.
 *
 * The server renders the default order; sorting is a client enhancement.
 */
export function DataTable({
  columns,
  rows,
  caption,
  highlight = [],
  defaultSort,
  width = columns.length > 3 ? 'wide' : 'text',
  id,
  title,
  subtitle,
  description,
  sources,
  note,
  footer,
  panel,
}: DataTableProps) {
  const [sort, setSort] = useState(defaultSort);
  const [expanded, setExpanded] = useState(false);
  const more = useRef<HTMLButtonElement>(null);
  const bodyId = `${useId()}-rows`;
  const sorted = sort ? sortRows(rows, sort.key, sort.direction, comparisonFor(columns, sort.key)) : rows;
  const long = rows.length > FULL_TABLE_ROWS;
  const collapsed = long && !expanded;
  const header = columns.find(c => c.rowHeader) ?? columns[0];
  const headerKey = header.key;
  const rest = columns.filter(c => c !== header);
  const highlighted = new Set(highlight);

  const isNumeric = (column: DataTableColumn) =>
    column.format !== 'text' && column.format !== 'date' && (column.format !== undefined || rows.some(row => typeof cellValue(row[column.key]) === 'number'));
  const alignOf = (column: DataTableColumn) => column.align ?? (isNumeric(column) ? 'right' : 'left');

  const onSort = (column: DataTableColumn) => {
    // Numbers start largest-first, which is the question a reader sorting
    // them usually has; text starts A–Z and dates earliest first.
    const first: SortDirection = isNumeric(column) ? 'descending' : 'ascending';
    setSort(current =>
      current?.key === column.key ? { key: column.key, direction: current.direction === 'ascending' ? 'descending' : 'ascending' } : { key: column.key, direction: first },
    );
  };

  const onToggleRows = () => {
    setExpanded(!expanded);
    // Collapsing pulls the button up past the reader's view; keep it in sight.
    if (expanded) requestAnimationFrame(() => more.current?.scrollIntoView({ block: 'nearest' }));
  };

  return (
    <ReportFigure id={id} title={title} subtitle={subtitle} description={description} sources={sources} note={note} footer={footer} panel={panel} className={width === 'wide' ? 'sv-data sv-data--wide' : 'sv-data'}>
      <div className="sv-data__frame" data-collapsed={collapsed || undefined}>
        <ChartTable
          className="sv-data__table"
          frameClassName=""
          bodyId={bodyId}
          nameColumn={columns.indexOf(header)}
          caption={<>
            {caption}
            {collapsed && <span className="sv-data__shown sv-visually-hidden">, first {PREVIEW_ROWS} of {rows.length} rows shown</span>}
          </>}
          columns={columns.map(column => {
            const active = sort?.key === column.key;
            const sortable = column.sortable !== false;
            return {
              key: column.key,
              label: column.label,
              kind: isNumeric(column) || column.format === 'date' ? 'number' : 'text',
              headerProps: { 'data-align': alignOf(column), 'aria-sort': active ? sort.direction : sortable ? 'none' : undefined },
              header: sortable ? (
                <button type="button" className="sv-data__sort" onClick={() => onSort(column)}>
                  {column.label}
                  <span className="sv-data__sort-mark" aria-hidden="true" data-active={active || undefined}>
                    {active ? (sort.direction === 'ascending' ? '↑' : '↓') : '↕'}
                  </span>
                </button>
              ) : undefined,
            };
          })}
          rows={sorted.map((row, i) => {
            const name = String(cellValue(row[headerKey]));
            const footnotes = (cell: TableCell) => hasSources(cell) && <Footnotes sources={cell.sources} />;
            const cell = (column: DataTableColumn) => <>{cellText(row[column.key], column.format)}{footnotes(row[column.key])}</>;
            return {
              key: `${name}-${rows.indexOf(row)}`,
              name: cellText(row[headerKey], header.format),
              nameExtra: hasSources(row[headerKey]) && <>{row[headerKey].sources.length > 1 ? 'Sources' : 'Source'}:{footnotes(row[headerKey])}</>,
              cells: rest.map(cell),
              cellProps: rest.map(column => ({ 'data-align': alignOf(column) })),
              props: {
                'data-row': name,
                'data-highlight': highlighted.has(name) || undefined,
                'data-beyond-preview': (long && i >= PREVIEW_ROWS) || undefined,
              },
            };
          })}
        />
      </div>
      {long && (
        <button type="button" className="sv-data__more" ref={more} aria-expanded={expanded} aria-controls={bodyId} onClick={onToggleRows}>
          {expanded ? `Show the first ${PREVIEW_ROWS} rows` : `Show all ${rows.length} rows`}
        </button>
      )}
      {rows.length === 0 && <p className="sv-report__empty">No rows to show.</p>}
    </ReportFigure>
  );
}

/** Whether a cell carries footnotes. */
function hasSources(cell: TableCell): cell is CitedCell & { sources: SourceCredit[] } {
  return cell !== null && typeof cell === 'object' && Boolean(cell.sources);
}

/** A cited cell's " [n]" links, one per source, each to its quoted reference. */
export function Footnotes({ sources }: { sources: SourceCredit[] }) {
  return sources.map((source, i) => {
    const text = source.number ? `[${source.number}]` : source.label;
    return (
      <span key={`${source.label}-${i}`}>
        {' '}
        {source.href ? (
          <a className="sv-footnote" href={source.href} aria-label={`Source: ${source.label}${source.number ? ` [${source.number}]` : ''}`}>
            {text}
          </a>
        ) : (
          <span className="sv-footnote">{text}</span>
        )}
      </span>
    );
  });
}
