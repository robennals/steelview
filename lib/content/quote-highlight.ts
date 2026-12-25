import { canonical, figuresIn } from './quoted-figures';
import { normaliseWithOffsets } from './source-passage';

/** A run of a source's quote, picked out when it is a passage the finding rests on. */
export type QuotePart = { text: string; key: boolean };

/**
 * A quote's sentences, each with the space after it, so they join back into
 * the quote exactly. A sentence ends at a line break — a quote's paragraphs,
 * bullets and table rows are each on their own line (`QuoteText`) — or at `.`,
 * `!` or `?`, with any closing quotation mark or bracket, before a space and a
 * capital, digit or opening mark.
 */
function sentences(quote: string): string[] {
  return quote.split(/(?<=\n)(?=[^\n])|(?<=[.!?…]["”’)\]]?[ \t]+)(?=["“‘(\[]?[A-Z0-9£$€])/);
}

/** Words too common to say what a sentence is about. */
const COMMON = new Set('about above after again against also among because been before being below between both could does doing down during each from further have having here into itself just more most other over same should some such than that their them then there these they this those through under until very were what when where which while with would your will year years per cent percent'.split(' '));

/** The distinctive words of some text: four letters or longer, not common, lower-cased. */
function words(text: string): Set<string> {
  return new Set((text.toLowerCase().match(/[a-z][a-z'-]{3,}/g) ?? []).filter(word => !COMMON.has(word)));
}

/** Fewest distinctive words a sentence must share with the finding to be picked out by its words alone. */
const MIN_SHARED_WORDS = 3;

/**
 * A source's quote, split so the passages the finding rests on can be picked
 * out: every sentence stating a figure the finding states, or failing that the
 * one sentence sharing the most distinctive words with it, if it shares at
 * least `MIN_SHARED_WORDS`. A quote of one sentence, or with nothing that
 * matches, is one run, picked out nowhere: better no highlight than a wrong one.
 * `finding` is the finding's text: its heading and explanation.
 */
export function highlightQuote(quote: string, finding: string): QuotePart[] {
  const parts = sentences(quote);
  if (parts.length < 2) return [{ text: quote, key: false }];
  const figures = new Set(figuresIn(finding).map(canonical));
  const byFigure = parts.map(part => figuresIn(part).some(figure => figures.has(canonical(figure))));
  if (byFigure.some(Boolean)) return merge(parts.map((text, i) => ({ text, key: byFigure[i] })));
  const about = words(finding);
  const shared = parts.map(part => [...words(part)].filter(word => about.has(word)).length);
  const best = Math.max(...shared);
  const pick = best >= MIN_SHARED_WORDS ? shared.indexOf(best) : -1;
  return merge(parts.map((text, i) => ({ text, key: i === pick })));
}

/**
 * Neighbouring runs that are both picked out, or both not, as one, with the
 * space after a picked-out run left unpicked, so a highlight ends at its words.
 */
function merge(parts: QuotePart[]): QuotePart[] {
  const trimmed = parts.flatMap(({ text, key }) => {
    const space = key ? (text.match(/\s+$/)?.[0] ?? '') : '';
    return space ? [{ text: text.slice(0, -space.length), key }, { text: space, key: false }] : [{ text, key }];
  });
  return trimmed.reduce<QuotePart[]>((runs, part) => {
    const last = runs.at(-1);
    if (last && last.key === part.key) last.text += part.text;
    else runs.push({ ...part });
    return runs;
  }, []);
}

/**
 * Where `passage` sits in `quote`, compared as F11 compares quotes (case,
 * spacing, curly quotes and layout marks aside), or undefined if it is not
 * there. A `…` in the passage stands for words left out, so each part between
 * them is found in turn.
 */
export function findPassage(quote: string, passage: string): Array<{ start: number; end: number }> | undefined {
  const source = normaliseWithOffsets(quote);
  const ranges: Array<{ start: number; end: number }> = [];
  let from = 0;
  for (const fragment of passage.split('…').map(part => normaliseWithOffsets(part).text).filter(Boolean)) {
    const at = source.text.indexOf(fragment, from);
    if (at === -1) return undefined;
    ranges.push({ start: source.offsets[at], end: source.offsets[at + fragment.length - 1] + 1 });
    from = at + fragment.length;
  }
  return ranges.length > 0 ? ranges : undefined;
}

/**
 * A quote with the passages a citation chose picked out. A passage that is
 * not in the quote picks out nothing: the build reports it
 * (`highlightErrors`, validate.ts).
 */
export function markPassages(quote: string, passages: readonly string[]): QuotePart[] {
  const ranges = passages.flatMap(passage => findPassage(quote, passage) ?? []).sort((a, b) => a.start - b.start);
  const parts: QuotePart[] = [];
  let at = 0;
  for (const { start, end } of ranges) {
    if (end <= at) continue;
    if (start > at) parts.push({ text: quote.slice(at, start), key: false });
    parts.push({ text: quote.slice(Math.max(start, at), end), key: true });
    at = end;
  }
  if (at < quote.length) parts.push({ text: quote.slice(at), key: false });
  return parts.length > 0 ? parts : [{ text: quote, key: false }];
}

/** A quote longer than this, in characters, is cut to its key sentences on a card. */
const CARD_QUOTE_LENGTH = 200;

/**
 * A long quote cut, for a card, to the sentences holding its key passages, in
 * the source's own words, with `…` for each run of sentences left out. If those
 * sentences are still long, only the passages themselves are kept. A quote short
 * enough to read whole, or with no key passage, is returned as it is.
 */
export function quoteExcerpt(parts: QuotePart[]): QuotePart[] {
  const quote = parts.map(part => part.text).join('');
  if (quote.length <= CARD_QUOTE_LENGTH || !parts.some(part => part.key)) return parts;
  const kept: QuotePart[] = [];
  let skipped = false;
  // The quote may mark a gap of its own there already.
  const endsInGap = () => kept.at(-1)?.text.trimEnd().endsWith('…') ?? false;
  let at = 0;
  for (const sentence of sentences(quote)) {
    const pieces = partsBetween(parts, at, at + sentence.length);
    at += sentence.length;
    if (!pieces.some(piece => piece.key)) {
      skipped = true;
      continue;
    }
    if (skipped && !endsInGap() && !sentence.startsWith('…')) kept.push({ text: '… ', key: false });
    skipped = false;
    kept.push(...pieces);
  }
  if (skipped && !endsInGap()) kept.push({ text: '…', key: false });
  const tidy = merge(kept.map(({ text, key }) => ({ text: text.replace(/\s+/g, ' '), key })));
  return tidy.reduce((length, part) => length + part.text.length, 0) > CARD_QUOTE_LENGTH ? keyPassages(tidy) : tidy;
}

/** A quote's key passages alone, with `…` for what is left out between and around them. */
function keyPassages(parts: QuotePart[]): QuotePart[] {
  const last = parts.length - 1;
  return parts.map((part, i) => {
    // Punctuation or a space between two passages leaves nothing out.
    if (part.key || !/[\p{L}\p{N}…]/u.test(part.text)) return part;
    return { text: i === 0 ? '… ' : i === last ? ' …' : ' … ', key: false };
  });
}

/** The runs of a quote that fall between two offsets in it. */
function partsBetween(parts: QuotePart[], start: number, end: number): QuotePart[] {
  let at = 0;
  return parts.flatMap(({ text, key }) => {
    const slice = text.slice(Math.max(0, start - at), Math.max(0, end - at));
    at += text.length;
    return slice ? [{ text: slice, key }] : [];
  });
}

/** Whether a quote is a source's table: two or more rows of cells (`QuoteText`). */
export function isTableQuote(quote: string): boolean {
  return quote.split('\n').filter(line => line.includes(' | ')).length >= 2;
}

/**
 * A table quote cut to what a claim rests on: its lines of text, the table's
 * header row and the rows holding a chosen passage, so a reader sees the row
 * the claim reads, not the whole table. Rows left out are marked `…`. Any
 * other quote, or a table none of whose rows holds a passage, is whole.
 */
export function tableExcerpt(quote: string, passages: readonly string[]): string {
  if (!isTableQuote(quote) || passages.length === 0) return quote;
  const lines = quote.split('\n');
  const header = lines.findIndex(line => line.includes(' | '));
  const holds = (line: string) => passages.some(passage => findPassage(line, passage) !== undefined);
  if (!lines.some((line, i) => i > header && line.includes(' | ') && holds(line))) return quote;
  const kept: string[] = [];
  let skipped = false;
  lines.forEach((line, i) => {
    const keep = !line.includes(' | ') || i === header || holds(line);
    if (keep) {
      if (skipped) kept.push('…');
      kept.push(line);
      skipped = false;
    } else skipped = true;
  });
  if (skipped) kept.push('…');
  return kept.join('\n');
}
