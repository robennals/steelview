import { formatDate, slugify } from './format';
import type { PartialDate, SourceCredit, SourcePassage } from './types';

/**
 * One sourced quote, as every quote component takes it.
 *
 * `position` is a free string — a viewpoint, a party, a side of a question —
 * so the components never assume what a topic is divided along. `speaker` is
 * whoever said or published it: a person, or an institution such as the ONS.
 */
export type Quote = {
  /** Stable anchor fragment. Derived from speaker, date and opening words when omitted. */
  id?: string;
  /** The words, verbatim. Never paraphrased: a paraphrase is the editor speaking. */
  text: string;
  /** The language of `text` when it is not the page's (a BCP 47 tag, "de"), so it is read aloud in that language. */
  lang?: string;
  /** The words in the page's language when `text` is not in it. Shown beside the quote, never as the quote. */
  translation?: string;
  speaker: string;
  /** Role or affiliation: "Shadow Home Secretary", "Official statistics". */
  role?: string;
  position?: string;
  tags?: string[];
  date?: PartialDate;
  /** Where it was said or published: "House of Commons debate", a report title. */
  context?: string;
  /** Where to check it: one or more numbered references. */
  sources?: SourceCredit[];
  /** The sentence the words came from, from each source's quoted passage, for a full view to show under the quote. */
  passages?: SourcePassage[];
};

/** The DOM id of a quote, so a quote can be linked to and cited by address. */
export function quoteAnchor(quote: Quote): string {
  if (quote.id) return `quote-${quote.id}`;
  const opening = quote.text.split(/\s+/).slice(0, 6).join(' ');
  return `quote-${slugify([quote.speaker, quote.date ?? '', opening].join(' '))}`;
}

/**
 * The translation of a quote in another language, set beside the verbatim
 * words in the apparatus voice and labelled, without quotation marks: the
 * translation is somebody's rendering, not what was said.
 */
export function QuoteTranslation({ translation }: { translation: string }) {
  return (
    <p className="sv-quote__translation">
      <span className="sv-quote__translation-label">Translation:</span> {translation}
    </p>
  );
}

/**
 * Who said it, in what capacity, where, when, and where to check it — in the
 * apparatus voice, so the reader never mistakes the attribution for the quote.
 */
export function QuoteAttribution({ quote, permalink = false }: { quote: Quote; permalink?: boolean }) {
  return (
    <figcaption className="sv-quote__attribution">
      <QuoteSpeaker quote={quote} />
      <QuoteDetails quote={quote} permalink={permalink} />
    </figcaption>
  );
}

/** Who said it, and in what capacity: "Abbas Araghchi, Iran's foreign minister". */
export function QuoteSpeaker({ quote }: { quote: Quote }) {
  return (
    <span className="sv-quote__speaker">
      <cite>{quote.speaker}</cite>
      {quote.role && <span className="sv-quote__role">, {quote.role}</span>}
    </span>
  );
}

/**
 * Where it was said, when, where to check it, and a link to the quote itself,
 * run together with middle dots. A source that is the speaker's own is not
 * named again: "Source [12]". `date={false}` leaves the date to a caller
 * that shows it elsewhere.
 */
export function QuoteDetails({ quote, permalink = false, date = true }: { quote: Quote; permalink?: boolean; date?: boolean }) {
  const ownSource = quote.sources?.length === 1 && quote.sources[0].label === quote.speaker ? quote.sources[0] : undefined;
  const details = [
    quote.context && <span key="context">{quote.context}</span>,
    date && quote.date && <time key="date" dateTime={quote.date}>{formatDate(quote.date)}</time>,
    ownSource && (
      <span key="source">{ownSource.href ? <a href={ownSource.href}>{numbered('Source', ownSource)}</a> : numbered('Source', ownSource)}</span>
    ),
    !ownSource && quote.sources && quote.sources.length > 0 && (
      <span key="source">
        {quote.sources.length > 1 ? 'Sources' : 'Source'}:{' '}
        {quote.sources.map((source, i) => (
          <span key={`${source.label}-${i}`}>
            {i > 0 && '; '}
            {source.href ? <a href={source.href}>{numbered(source.label, source)}</a> : numbered(source.label, source)}
          </span>
        ))}
      </span>
    ),
    permalink && <a key="link" className="sv-quote__permalink" href={`#${quoteAnchor(quote)}`}>Link to this quote</a>,
  ].filter(Boolean);
  if (details.length === 0) return null;
  return (
    <span className="sv-quote__details">
      {details.map((detail, i) => (
        <span key={i}>
          {i > 0 && <span aria-hidden="true"> · </span>}
          {detail}
        </span>
      ))}
    </span>
  );
}

function numbered(name: string, source: SourceCredit): string {
  return source.number ? `${name} [${source.number}]` : name;
}
