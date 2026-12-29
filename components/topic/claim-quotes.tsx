'use client';

import { useContext, useMemo, useState, type ReactNode } from 'react';
import { ControlBar, type BarItem } from '@/components/report/control-bar';
import { ChoiceGroup } from '@/components/report/controls';
import { ReportFigure } from '@/components/report/figure';
import { QuoteAttribution, quoteAnchor, type Quote } from '@/components/report/quote-attribution';
import { HighlightedQuotes } from '@/components/report/quote-browser';
import { focusedClaims } from '@/lib/content/claim-focus';
import { nestMarks } from '@/components/report/quoted-text';
import type { SourceCredit } from '@/components/report/types';
import type { QuotePart } from '@/lib/content/quote-highlight';
import { QuoteText } from './quote-text';

/** One statement a viewpoint makes and the quotes it rests on, each with the words it rests on picked out (`quoteClaims`). */
export type ClaimQuotesGroup = {
  viewpoint: string;
  heading: string;
  claim: string;
  /** What names the statement where a reader opens the list from it (`QuoteClaim.keys`). */
  keys: string[];
  quotes: Array<{ id: string; parts: QuotePart[] }>;
};

export type ClaimQuotesProps = {
  id?: string;
  title?: string;
  description?: ReactNode;
  sources?: SourceCredit[];
  footer?: ReactNode;
  panel?: boolean;
  /** The statements, in the viewpoints' own order, card by card. */
  claims: ClaimQuotesGroup[];
  /** Every quote on the topic: who said each, where and when, and the quotes no statement cites. */
  quotes: Quote[];
};

/** What the list shows: the statement it was opened from, one viewpoint's statements (`vp:` and its name), or all. */
type Show = 'statement' | 'all' | `vp:${string}`;

/** The group of quotes no statement cites, in the list's set of open groups. */
const REST = -1;

/**
 * Every quote on a topic, grouped under the statement it supports, and the
 * statements under the viewpoint that makes them. Each viewpoint is a line a
 * reader can open, its name and how many statements it backs with quotes;
 * each statement in it is a line a reader can open, the sentence and how
 * many quotes back it; and each quote, opened, has the words it rests on
 * picked out, with its source. A quote that backs two statements is shown
 * under both, since the words it is cited for differ; it is addressable at the
 * first. Quotes no statement cites come last, whole.
 *
 * Opened from a statement — a card of quotes, or a footnote's "See all
 * quotes" (HighlightedQuotes, `claimFocus`) — the list shows that statement
 * alone, open, in its viewpoint, open. One control widens it to a viewpoint's statements or to every
 * viewpoint's, and a line under the controls says what is hidden and shows it
 * all. Viewpoints are listed in the topic's order, which the page shuffles,
 * not ranked by the editor.
 */
export function ClaimQuotes({ id, title, description, sources, footer, panel, claims, quotes }: ClaimQuotesProps) {
  const anchors = useContext(HighlightedQuotes);
  const byId = useMemo(() => new Map(quotes.map(q => [q.id, q])), [quotes]);
  const cited = useMemo(() => new Set(claims.flatMap(c => c.quotes.map(q => q.id))), [claims]);
  const rest = useMemo(() => quotes.filter(q => q.id === undefined || !cited.has(q.id)), [quotes, cited]);

  // The statement the list was opened from: named by its key, or else by the quotes clicked.
  const keys = new Set(focusedClaims(anchors));
  const named = claims.flatMap((claim, i) => (claim.keys.some(key => keys.has(key)) ? [i] : []));
  const focus = new Set(named.length > 0 ? named : claims.flatMap((claim, i) => (claim.quotes.some(q => anchors.includes(`quote-${q.id}`)) ? [i] : [])));
  const focusKey = [...focus].join(',');
  const focusViewpoint = [...focus].map(i => claims[i].viewpoint)[0];

  const [show, setShow] = useState<Show>(focus.size > 0 ? 'statement' : 'all');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<ReadonlySet<number>>(focus);
  const [openViewpoints, setOpenViewpoints] = useState<ReadonlySet<string>>(new Set(focusViewpoint === undefined ? [] : [focusViewpoint]));
  // Opened again from another statement, the list starts over at it.
  const [openedAt, setOpenedAt] = useState(focusKey);
  if (openedAt !== focusKey) {
    setOpenedAt(focusKey);
    setShow(focus.size > 0 ? 'statement' : 'all');
    setQuery('');
    setOpen(focus);
    setOpenViewpoints(new Set(focusViewpoint === undefined ? [] : [focusViewpoint]));
  }
  const toggle = (i: number, isOpen: boolean) => setOpen(prev => setWith(prev, i, isOpen));
  const toggleViewpoint = (name: string, isOpen: boolean) => setOpenViewpoints(prev => setWith(prev, name, isOpen));

  const viewpoints = useMemo(() => [...new Set(claims.map(claim => claim.viewpoint))], [claims]);

  const needle = query.trim().toLowerCase();
  const matches = (text: string) => needle === '' || text.toLowerCase().includes(needle);
  const quoteMatches = (quote: Quote | undefined) => quote !== undefined && [quote.text, quote.speaker].some(matches);
  const inShow = (claim: ClaimQuotesGroup, i: number) => show === 'all' || (show === 'statement' ? focus.has(i) : `vp:${claim.viewpoint}` === show);

  // A few hundred statements at most: filtered on each render, as the reader types.
  const shown = claims
    .map((claim, order) => ({ claim, order }))
    .filter(({ claim, order }) => inShow(claim, order) && (matches(claim.claim) || matches(claim.heading) || claim.quotes.some(q => quoteMatches(byId.get(q.id)))))
    // The statement the list was opened from first, then the rest in order.
    .sort((a, b) => Number(focus.has(b.order)) - Number(focus.has(a.order)) || a.order - b.order);
  const shownRest = show === 'all' ? rest.filter(quoteMatches) : [];
  // Under each viewpoint's name, once: the viewpoints in the order their first statement comes.
  const sections: Array<{ viewpoint: string; groups: typeof shown }> = [];
  for (const entry of shown) {
    const section = sections.find(s => s.viewpoint === entry.claim.viewpoint);
    if (section) section.groups.push(entry);
    else sections.push({ viewpoint: entry.claim.viewpoint, groups: [entry] });
  }

  // Each quote is addressable once, at its first appearance.
  const anchored = new Set<string>();
  const anchorOnce = (quote: Quote) => {
    const anchor = quoteAnchor(quote);
    if (anchored.has(anchor)) return undefined;
    anchored.add(anchor);
    return anchor;
  };

  const choices: Array<{ value: Show; label: string }> = [
    ...(focus.size > 0 ? [{ value: 'statement' as const, label: 'This statement' }] : []),
    ...viewpoints.map(name => ({ value: `vp:${name}` as const, label: name === focusViewpoint ? `${name} (this viewpoint)` : name })),
    { value: 'all', label: 'All viewpoints' },
  ];
  const showLabel = choices.find(choice => choice.value === show)?.label ?? 'All viewpoints';
  const controls: BarItem[] = choices.length > 1
    ? [{ key: 'show', label: 'Show', summary: showLabel, active: show !== 'all', single: true, panel: <ChoiceGroup label="Show" hideLabel choices={choices} value={show} onChange={setShow} /> }]
    : [];

  const narrowed = [
    show === 'statement' && 'only the statement you came from',
    show.startsWith('vp:') && `only the statements of “${show.slice(3)}”`,
    needle !== '' && `only those matching “${query.trim()}”`,
  ].filter(Boolean);
  const showAll = () => {
    setShow('all');
    setQuery('');
  };

  return (
    <ReportFigure id={id} title={title} description={description} sources={sources} footer={footer} panel={panel} className="sv-claim-quotes">
      <ControlBar label="Filter quotes" items={controls} search={{ value: query, onChange: setQuery, placeholder: 'Search statements and quotes' }} />
      {narrowed.length > 0 && (
        <p className="sv-claim-quotes__narrowed">
          <span>Showing {narrowed.join(', ')}.</span>{' '}
          <button type="button" className="sv-claim-quotes__show-all" onClick={showAll}>Show all quotes</button>
        </p>
      )}
      <p className="sv-control__status" aria-live="polite">
        Showing {shown.length} of {claims.length} {claims.length === 1 ? 'statement' : 'statements'}
        {shownRest.length > 0 && `, and ${shownRest.length} other ${shownRest.length === 1 ? 'quote' : 'quotes'}`}
      </p>
      {shown.length === 0 && shownRest.length === 0 ? (
        <p className="sv-report__empty">No statements match. Show all quotes, or clear the search, to see more.</p>
      ) : (
        <ol className="sv-claim-quotes__list">
          {sections.map(({ viewpoint, groups }) => (
            <li key={viewpoint} className="sv-claim-quotes__section">
              {/* A search opens everything it finds; a list narrowed to one viewpoint opens it. */}
              <details open={openViewpoints.has(viewpoint) || needle !== '' || sections.length === 1} onToggle={event => toggleViewpoint(viewpoint, event.currentTarget.open)}>
                <summary className="sv-claim-quotes__summary sv-claim-quotes__summary--viewpoint">
                  <span className="sv-claim-quotes__viewpoint" role="heading" aria-level={4}>{viewpoint}</span>
                  <span className="sv-claim-quotes__count">{groups.length} {groups.length === 1 ? 'statement' : 'statements'} supported by quotes</span>
                </summary>
                <ol className="sv-claim-quotes__groups">
                  {groups.map(({ claim, order }) => {
                    const found = claim.quotes.flatMap(({ id: quoteId, parts }) => {
                      const quote = byId.get(quoteId);
                      return quote ? [{ quote, parts }] : [];
                    });
                    return (
                      <li key={order} className="sv-claim-quotes__group" data-highlighted={focus.has(order) || undefined}>
                        <details open={open.has(order) || needle !== ''} onToggle={event => toggle(order, event.currentTarget.open)}>
                          <summary className="sv-claim-quotes__summary">
                            <span className="sv-claim-quotes__claim" role="heading" aria-level={5}>{claim.claim}</span>
                            <span className="sv-claim-quotes__count">{found.length} {found.length === 1 ? 'quote' : 'quotes'} in support</span>
                          </summary>
                          <ul className="sv-claim-quotes__quotes">
                            {found.map(({ quote, parts }) => (
                              <li key={quoteAnchor(quote)} id={anchorOnce(quote)} className="sv-claim-quotes__quote">
                                <figure className="sv-quote">
                                  <blockquote className="sv-claim-quotes__text" cite={quote.sources?.[0]?.href} lang={quote.lang} data-highlighted={parts.some(part => part.key) || undefined}>
                                    <QuoteText parts={nestMarks(parts)} />
                                  </blockquote>
                                  <QuoteAttribution quote={quote} />
                                </figure>
                              </li>
                            ))}
                          </ul>
                        </details>
                      </li>
                    );
                  })}
                </ol>
              </details>
            </li>
          ))}
          {shownRest.length > 0 && (
            <li className="sv-claim-quotes__section">
              <details open={open.has(REST) || needle !== ''} onToggle={event => toggle(REST, event.currentTarget.open)}>
                <summary className="sv-claim-quotes__summary sv-claim-quotes__summary--viewpoint">
                  <span className="sv-claim-quotes__viewpoint" role="heading" aria-level={4}>Other quotes on this topic</span>
                  <span className="sv-claim-quotes__count">{shownRest.length} {shownRest.length === 1 ? 'quote' : 'quotes'} no statement cites</span>
                </summary>
                <ul className="sv-claim-quotes__quotes">
                  {shownRest.map(quote => (
                    <li key={quoteAnchor(quote)} id={anchorOnce(quote)} className="sv-claim-quotes__quote">
                      <figure className="sv-quote">
                        <blockquote className="sv-claim-quotes__text" cite={quote.sources?.[0]?.href} lang={quote.lang}>
                          <QuoteText parts={[{ text: quote.text, key: false }]} />
                        </blockquote>
                        <QuoteAttribution quote={quote} />
                      </figure>
                    </li>
                  ))}
                </ul>
              </details>
            </li>
          )}
        </ol>
      )}
    </ReportFigure>
  );
}

/** `set` with `item` in it or not, as `present` says: `set` itself when it already is. */
function setWith<T>(set: ReadonlySet<T>, item: T, present: boolean): ReadonlySet<T> {
  if (set.has(item) === present) return set;
  const next = new Set(set);
  if (present) next.add(item);
  else next.delete(item);
  return next;
}
