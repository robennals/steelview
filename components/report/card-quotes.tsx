import { Fragment } from 'react';
import type { QuotePart } from '@/lib/content/quote-highlight';
import { CardMore } from './card-more';
import { compareDates } from './format';
import { QuoteAttribution, QuoteTranslation, quoteAnchor, type Quote } from './quote-attribution';
import { nestMarks } from './quoted-text';

export type CardQuotesProps = {
  /** The question every quote in the collection answers: its heading. */
  title: string;
  /** The whole collection. */
  quotes: Quote[];
  /** The ids of the quotes the card's point rests on, strongest first: it shows the first two (`CARD_QUOTES`). */
  picked?: string[];
  /** What to show of a quote, by its id: its key words picked out and, when it is long, cut to the sentences around them. A quote with none is shown whole. */
  excerpts?: ReadonlyMap<string, QuotePart[]>;
  /** How many quotes "See all" opens: the topic's whole list. The collection's own count when omitted. */
  total?: number;
};

/** The most quotes a card shows, so it stays a short preview of the collection. */
const CARD_QUOTES = 2;

/**
 * A collection of quotes in a slideshow card: the first two quotes the card's
 * point rests on, one under another, with a line saying how many "See all" leads
 * to. The card is a slide already, so the quotes are not a slideshow of their
 * own; every quote on the topic, which a reader can filter, is in the expanded
 * view, which a click anywhere on the card opens (ExplorableChart). The
 * expanded list puts the quotes shown here first, outlined, or just the one
 * clicked (`data-explore-focus`, read by `focusedItems`).
 *
 * The quotes shown keep the collection's date order, undated last, as
 * QuoteBrowser does, and are set in the same type whoever is speaking. A card
 * that names no quote shows the first. A long quote is cut to the words the
 * card rests on (`excerpts`); the expanded view has it whole.
 */
export function CardQuotes({ title, quotes, picked = [], excerpts, total = quotes.length }: CardQuotesProps) {
  const ordered = [...quotes].sort((a, b) => (a.date && b.date ? compareDates(a.date, b.date) : a.date ? -1 : b.date ? 1 : 0));
  const chosen = picked.filter(id => quotes.some(quote => quote.id === id)).slice(0, CARD_QUOTES);
  const named = ordered.filter(quote => quote.id !== undefined && chosen.includes(quote.id));
  const shown = named.length > 0 ? named : ordered.slice(0, 1);
  return (
    <figure className="sv-chart sv-card-quotes" data-preview>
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
      {shown.length < total && <CardMore shown={shown.length} total={total} noun="quotes" />}
    </figure>
  );
}

/** A quote's words, the key ones in full ink. */
function QuoteWords({ parts }: { parts: QuotePart[] }) {
  return nestMarks(parts).map(({ text, key }, i) => (key ? <mark key={i}>{text}</mark> : <Fragment key={i}>{text}</Fragment>));
}
