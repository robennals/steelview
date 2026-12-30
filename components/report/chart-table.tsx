'use client';

import { Fragment, useId, useLayoutEffect, useRef, useState, type HTMLAttributes, type MouseEvent, type ReactNode, type TableHTMLAttributes, type TdHTMLAttributes, type ThHTMLAttributes } from 'react';

type DataAttributes = { [key: `data-${string}`]: string | number | boolean | undefined };

export type ChartTableColumn = {
  key: string;
  /** The column's name: its heading, and the term beside a cell it lists when the column does not fit. */
  label: ReactNode;
  /** What the heading cell shows, when it is more than the name (a sort button). Defaults to `label`. */
  header?: ReactNode;
  /**
   * 'text' cells are cut to one line with an ellipsis and take the width the
   * numbers leave; 'number' cells (the default) keep their natural width and
   * are never cut. The column that names each row is always text.
   */
  kind?: 'text' | 'number';
  /** Attributes of the heading cell, such as `aria-sort`. */
  headerProps?: ThHTMLAttributes<HTMLTableCellElement> & DataAttributes;
};

export type ChartTableCellProps = TdHTMLAttributes<HTMLTableCellElement> & DataAttributes;

export type ChartTableRow = {
  /** Unique within the table, and stable across sorting: an open row stays open. */
  key: string;
  /** The row's name, in its header cell. */
  name: ReactNode;
  /**
   * The row's source links, under it once it is open. A row with them always
   * opens: on its one line they would be cut short with the name.
   */
  nameExtra?: ReactNode;
  /** One cell per column but the name's, in order. A row with fewer runs its last cell across the rest, as text. */
  cells: ReactNode[];
  /** Attributes of the cells, by the same index as `cells`. */
  cellProps?: (ChartTableCellProps | undefined)[];
  /** More than the cells hold (a summary, notes, sources): shown under the row when it is open. */
  detail?: ReactNode;
  /** Attributes of the row, such as `data-highlight`. */
  props?: HTMLAttributes<HTMLTableRowElement> & DataAttributes;
};

export type ChartTableProps = {
  caption: ReactNode;
  columns: ChartTableColumn[];
  rows: ChartTableRow[];
  /** The table's classes. Defaults to a chart's table view. */
  className?: string;
  /** The classes of the box the table sits in. */
  frameClassName?: string;
  /** Further attributes of the table, such as `aria-describedby`. */
  tableProps?: TableHTMLAttributes<HTMLTableElement> & DataAttributes;
  bodyId?: string;
  /** Which column names each row, its cells the row headers: the first unless said. */
  nameColumn?: number;
};

/**
 * Every chart's table: as wide as its box and never wider, so it never
 * scrolls sideways. Numbers keep their natural width; text takes what is
 * left and is cut to one line with an ellipsis. A row with anything cut short
 * (or a `detail`) opens, by a click anywhere on it or by the button that is its
 * name, to show its cells in full and its detail under it.
 *
 * When even the numbers do not fit (a series with many lines on a phone), the
 * last columns are left out until they do; a line above the table says how
 * many, and every row opens to list them. Without JavaScript nothing is
 * measured: every column is drawn, cut short where it must be, and the box
 * scrolls rather than lose a number.
 */
export function ChartTable({ caption, columns, rows, className = 'sv-chart__table', frameClassName = 'sv-chart__table-scroll', tableProps, bodyId, nameColumn = 0 }: ChartTableProps) {
  const frame = useRef<HTMLDivElement>(null);
  const table = useRef<HTMLTableElement>(null);
  const hintId = `${useId()}-hint`;
  const [shown, setShown] = useState(columns.length);
  const [cropped, setCropped] = useState<ReadonlySet<string>>(new Set());
  const [open, setOpen] = useState<ReadonlySet<string>>(new Set());
  // What the last render drew, for the observer below, which outlives renders.
  const latest = useRef({ shown, cropped, open, columns: columns.length });
  useLayoutEffect(() => {
    latest.current = { shown, cropped, open, columns: columns.length };
  });

  // Whenever the box or the table changes size (a new width, a column
  // dropped, a row opened), before it is painted: drop a column while the
  // table is wider than its box, then note which rows have text cut short.
  // The box is 0 wide while the table view is hidden, and nothing is measured.
  useLayoutEffect(() => {
    const box = frame.current;
    const element = table.current;
    if (!box || !element) return;
    const measured = { width: -1, columns: -1 };
    const measure = () => {
      if (box.clientWidth === 0) return;
      const { shown, cropped, open, columns } = latest.current;
      // A new width, or new columns, starts again from every column.
      if (measured.width !== box.clientWidth || measured.columns !== columns) {
        measured.width = box.clientWidth;
        measured.columns = columns;
        if (shown !== columns) {
          setShown(columns);
          return;
        }
      }
      const next = fitColumns({ tableWidth: element.offsetWidth, boxWidth: box.clientWidth, shown });
      if (next !== shown) {
        setShown(next);
        return;
      }
      const now = new Set<string>();
      for (const row of element.querySelectorAll<HTMLTableRowElement>('tbody tr[data-table-row]')) {
        const key = row.dataset.tableRow!;
        // An open row is not cut short while it is open; it keeps what it was, so its button stays.
        if (open.has(key) ? cropped.has(key) : [...row.querySelectorAll<HTMLElement>('[data-kind="text"]')].some(isCut)) now.add(key);
      }
      if (!sameSet(now, cropped)) setCropped(now);
    };
    const observer = new ResizeObserver(measure);
    observer.observe(box);
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  // The name column always shows; the others drop from the end.
  const others = columns.filter((_, i) => i !== nameColumn);
  const visible = others.slice(0, Math.max(1, shown - 1));
  const hidden = others.slice(visible.length);
  const drawn = columns.filter(column => !hidden.includes(column));
  const opens = (row: ChartTableRow) => hidden.length > 0 || row.detail !== undefined || hasExtra(row) || cropped.has(row.key) || open.has(row.key);
  const toggle = (key: string) =>
    setOpen(current => {
      const next = new Set(current);
      if (!next.delete(key)) next.add(key);
      return next;
    });
  const onRowClick = (row: ChartTableRow) => (event: MouseEvent<HTMLTableRowElement>) => {
    // A link in the row goes where it points; anywhere else opens the row.
    if (!opens(row) || (event.target instanceof Element && event.target.closest('a, input, select'))) return;
    toggle(row.key);
  };
  const anyOpens = rows.some(opens);
  const describedBy = [tableProps?.['aria-describedby'], anyOpens ? hintId : undefined].filter(Boolean).join(' ') || undefined;

  return (
    <>
      {anyOpens && (
        <p className="sv-row-detail__hint" id={hintId}>
          {hidden.length > 0 ? `${countWords(hidden.length)} more ${hidden.length === 1 ? 'column' : 'columns'} at this width: select a row to see ${hidden.length === 1 ? 'it' : 'them'}` : 'Select a row to read it in full'}
        </p>
      )}
      <div className={[frameClassName, 'sv-fit-table__frame'].filter(Boolean).join(' ')} ref={frame}>
        <table {...tableProps} className={`${className} sv-fit-table`} ref={table} aria-describedby={describedBy} data-rows-open={anyOpens || undefined}>
          <caption>{caption}</caption>
          <thead>
            <tr>
              {drawn.map(column => (
                <th key={column.key} scope="col" data-kind={column === columns[nameColumn] ? 'text' : column.kind ?? 'number'} {...column.headerProps}>
                  {column.header ?? column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody id={bodyId}>
            {rows.map((row, r) => {
              const isOpen = open.has(row.key);
              const detailId = `${hintId}-row-${r}`;
              // A row with fewer cells than columns runs its last across the rest.
              const last = Math.min(row.cells.length, visible.length) - 1;
              const span = visible.length - last;
              const extra = hidden.map((column, i) => ({ column, cell: row.cells[visible.length + i] })).filter(({ cell }) => cell !== undefined);
              const hasDetail = row.detail !== undefined || extra.length > 0 || hasExtra(row);
              const cellAt = (i: number) => {
                const spans = i === last && span > 1;
                return (
                  <td key={visible[i].key} data-kind={spans ? 'text' : visible[i].kind ?? 'number'} colSpan={spans ? span : undefined} {...row.cellProps?.[i]}>
                    {row.cells[i]}
                  </td>
                );
              };
              const nameCell = (
                <th key="name" scope="row" data-kind="text">
                  {opens(row) ? (
                    <button type="button" className="sv-fit-table__toggle" aria-expanded={isOpen} aria-controls={isOpen && hasDetail ? detailId : undefined}>
                      {row.name}
                    </button>
                  ) : (
                    row.name
                  )}
                </th>
              );
              return (
                <Fragment key={row.key}>
                  <tr {...row.props} data-table-row={row.key} data-open={isOpen || undefined} data-opens={opens(row) || undefined} onClick={onRowClick(row)}>
                    {visible.slice(0, nameColumn).map((_, i) => i <= last && cellAt(i))}
                    {nameCell}
                    {visible.slice(nameColumn).map((_, j) => nameColumn + j <= last && cellAt(nameColumn + j))}
                  </tr>
                  {isOpen && hasDetail && (
                    <tr className="sv-fit-table__detail" id={detailId}>
                      <td colSpan={drawn.length}>
                        <div className="sv-row-detail__body">
                          {extra.length > 0 && (
                            <dl className="sv-row-detail__facts">
                              {extra.map(({ column, cell }) => <Fragment key={column.key}><dt>{column.label}</dt><dd>{cell}</dd></Fragment>)}
                            </dl>
                          )}
                          {row.detail}
                          {hasExtra(row) && <p className="sv-fit-table__sources">{row.nameExtra}</p>}
                        </div>
                      </td>
                    </tr>
                  )}
                </Fragment>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}

/** The fewest columns a table narrows to: the row's name and one more. */
const MIN_COLUMNS = 2;

/**
 * How many columns to draw next: one fewer while the table is wider than its
 * box, never fewer than the row's name and one more.
 */
export function fitColumns({ tableWidth, boxWidth, shown }: { tableWidth: number; boxWidth: number; shown: number }): number {
  return tableWidth > boxWidth + 1 && shown > MIN_COLUMNS ? shown - 1 : shown;
}

/** Whether a row has source links to show once open (`false` or `null` is none). */
function hasExtra(row: ChartTableRow): boolean {
  return row.nameExtra !== undefined && row.nameExtra !== null && row.nameExtra !== false;
}

/** Whether a cell's text runs past its edge, cut by its ellipsis. */
function isCut(cell: HTMLElement): boolean {
  return cell.scrollWidth > cell.clientWidth + 1 || [...cell.querySelectorAll<HTMLElement>('.sv-fit-table__toggle')].some(button => button.scrollWidth > button.clientWidth + 1);
}

function sameSet(a: ReadonlySet<string>, b: ReadonlySet<string>): boolean {
  return a.size === b.size && [...a].every(key => b.has(key));
}

const WORDS = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];

/** "Two", or "12": a count that starts a sentence. */
export function countWords(n: number): string {
  return WORDS[n] ?? String(n);
}
