import { Fragment } from 'react';
import type { QuotePart } from '@/lib/content/quote-highlight';
import { compareDates } from './format';
import { QuoteAttribution, QuoteTranslation, quoteAnchor, type Quote } from './quote-attribution';
import { nestMarks } from './quoted-text';

export type CardQuotesProps = {
  /** The question every quote in the collection answers: its heading. */
  title: string;
  /** The whole collection. */
  quotes: Quote[];
  /** The ids of the quotes the card's point rests on: the ones it shows. */
  picked?: string[];
  /** What to show of a quote, by its id: its key words picked out and, when it is long, cut to the sentences around them. A quote with none is shown whole. */
  excerpts?: ReadonlyMap<string, QuotePart[]>;
  /** How many quotes "See all" opens: the topic's whole list. The collection's own count when omitted. */
  total?: number;
  /** The key of the statement the card makes (`cardClaimKey`), so "See all" opens at it (`data-explore-claim`, read by `focusedItems`). */
  claim?: string;
};

/**
 * A collection of quotes in a slideshow card: only the quotes the card's point
 * rests on, one under another, with a line saying how many "See all" leads
 * to. The card is a slide already, so the quotes are not a slideshow of their
 * own; every quote on the topic, which a reader can filter, is in the expanded
 * view, which a click anywhere on the card opens (ExplorableChart). The
 * expanded list opens at the statement the card makes (`claim`), with the
 * quotes shown here, or just the one clicked (`data-explore-focus`, read by
 * `focusedItems`).
 *
 * The quotes shown keep the collection's date order, undated last, as
 * QuoteBrowser does, and are set in the same type whoever is speaking. A card
 * that names no quote shows the first. A long quote is cut to the words the
 * card rests on (`excerpts`); the expanded view has it whole.
 */
export function CardQuotes({ title, quotes, picked = [], excerpts, total = quotes.length, claim }: CardQuotesProps) {
  const ordered = [...quotes].sort((a, b) => (a.date && b.date ? compareDates(a.date, b.date) : a.date ? -1 : b.date ? 1 : 0));
  const named = ordered.filter(quote => quote.id !== undefined && picked.includes(quote.id));
  const shown = named.length > 0 ? named : ordered.slice(0, 1);
  return (
    <figure className="sv-chart sv-card-quotes" data-preview data-explore-claim={claim}>
      <figcaption className="sv-chart__caption">
        <h3 className="sv-graph-heading">{title}</h3>
      </figcaption>
      <ol className="sv-card-quotes__list">
        {shown.map(quote => (
          <li key={quoteAnchor(quote)} className="sv-card-quotes__item" data-explore-focus={quoteAnchor(quote)}>
            <blockquote className="sv-card-quotes__text" lang={quote.lang}>
              <p>“<QuoteWords parts={(quote.id !== undefined && excerpts?.get(quote.id)) || [{ text: quote.text, key: false }]} />”</p>
            </blockquote>
            {quote.translation && <QuoteTranslation translation={quote.translation} />}
            <QuoteAttribution quote={quote} />
          </li>
        ))}
      </ol>
      {shown.length < total && (
        <p className="sv-card-quotes__more">
          {shown.length} of {total} quotes · <span className="sv-card-quotes__all">See all</span>
        </p>
      )}
    </figure>
  );
}

/** A quote's words, the key ones in full ink. */
function QuoteWords({ parts }: { parts: QuotePart[] }) {
  return nestMarks(parts).map(({ text, key }, i) => (key ? <mark key={i}>{text}</mark> : <Fragment key={i}>{text}</Fragment>));
}
