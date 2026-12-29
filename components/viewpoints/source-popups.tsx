'use client';

import { useCallback, useEffect, useState, type MouseEvent as ReactMouseEvent } from 'react';
import type { QuotedSource } from '@/lib/content/walkthrough';
import { InfoSheet } from '@/components/topic/info-sheet';
import { formatDate } from '@/components/report/format';
import { nestMarks } from '@/components/report/quoted-text';
import { QuoteText } from '@/components/topic/quote-text';
import { QUOTES_CHART } from '@/lib/content/quotes';
import { useOpenPanel } from '@/components/topic/explore-panels';
import { claimFocus, noteClaimKey } from '@/lib/content/claim-focus';

/** Where the topic's whole list of quotes opens over the page. */
const ALL_QUOTES = `${QUOTES_CHART}--chart-${QUOTES_CHART}`;

type SourcePopupsProps = {
  /** The quotes behind each cited claim, keyed by `citationKey`, the key its marker carries. */
  sources: Record<string, QuotedSource[]>;
};

/**
 * Opens a claim's quotes in a small pop-up when a reader taps its footnote
 * marker: each source's own words, the passages the claim rests on picked
 * out, and a link to the source itself, then a link to every quote on the
 * topic, in the list a card of quotes opens. Nothing of ours is in it. It listens
 * on the document rather than wrapping the slideshows, so they stay server-rendered as they were.
 */
export function SourcePopups({ sources }: SourcePopupsProps) {
  const [active, setActive] = useState<{ key: string; quoted: QuotedSource[]; trigger: HTMLElement } | null>(null);
  const openPanel = useOpenPanel();
  const close = useCallback(() => setActive(null), []);

  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const marker = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[data-sources]') : null;
      const key = marker?.dataset.sources;
      const quoted = key && sources[key];
      if (!marker || !key || !quoted) return;
      event.preventDefault();
      // The viewpoint the footnote is in: two can cite the same phrase.
      const viewpoint = marker.closest('article.sv-row--viewpoint')?.id.replace(/^viewpoint-/, '') ?? '';
      setActive({ key: noteClaimKey(viewpoint, key), quoted, trigger: marker });
    };
    document.addEventListener('click', onClick, true);
    return () => document.removeEventListener('click', onClick, true);
  }, [sources]);

  if (!active) return null;
  // On a topic page the list opens at this claim, with its quotes; the link alone opens it whole.
  const seeAll = (event: ReactMouseEvent) => {
    close();
    if (!openPanel || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    openPanel({ fact: QUOTES_CHART, observation: ALL_QUOTES, highlight: [claimFocus(active.key)] });
  };
  return (
    <InfoSheet compact eyebrow={active.quoted.length === 1 ? 'Source' : 'Sources'} labelledBy="sv-sources-title" trigger={active.trigger} onClose={close}>
      <h2 id="sv-sources-title" className="sv-visually-hidden">What the sources say</h2>
      {active.quoted.map(source => (
        <figure key={source.url + source.quote.map(part => part.text).join('')} className="sv-source">
          <blockquote cite={source.url} data-highlighted={source.quote.some(part => part.key) || undefined}>
            <QuoteText parts={nestMarks(source.quote)} />
          </blockquote>
          <figcaption>
            <a href={source.url} target="_blank" rel="noreferrer noopener">{source.title}</a>
            <span> · {source.publisher}, {formatDate(source.date)}</span>
          </figcaption>
        </figure>
      ))}
      <p className="sv-source__all"><a href={`#${ALL_QUOTES}`} onClick={seeAll}>See all quotes</a></p>
    </InfoSheet>
  );
}
