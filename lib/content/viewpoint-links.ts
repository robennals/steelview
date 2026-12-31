import { createHash } from 'node:crypto';
import { z } from 'zod';

/**
 * A viewpoint is two files. `<id>.md` is its text: plain prose an editor can
 * own, with no links in it — its summary, then one `###` section per card. `<id>.links.yaml` is the agent's: which phrase of
 * the text cites which data, which chart each card shows, and whether the
 * agent has checked each passage against the evidence. The loader joins them
 * into the linked markdown the rest of the site reads.
 */

/** Words picked out of a quote: one passage, or several. */
const highlightSchema = z.union([z.string().min(1), z.array(z.string().min(1)).min(1)]);

/**
 * A quote a citation rests on, and the words of it that say what the claim
 * says: shown picked out in the claim's footnote, and checked to be in the
 * quote, and to hold every figure the claim states. Several passages when the
 * claim rests on more than one part of the quote.
 */
export const citedQuoteSchema = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  highlight: highlightSchema.optional(),
}).strict();

/**
 * One citation: the `occurrence`th appearance of `phrase` in its passage,
 * backed by the `quotes` it names, or `href`: `#chart-<id>/<observation>`, a
 * chart a card shows, opened at the observation that shows the claim, or
 * `#needed`, a claim queued for research.
 */
export const citationSchema = z.object({
  phrase: z.string().min(1),
  quotes: z.array(citedQuoteSchema).min(1).optional(),
  href: z.string().regex(/^#(needed|chart-[a-z0-9-]+\/[a-z0-9-]+)$/).optional(),
  /** Which appearance of the phrase, counting every one in the passage; the first when absent. */
  occurrence: z.number().int().min(2).optional(),
  /**
   * The claim its quotes back, said so it stands alone: the list of every
   * quote shows it in place of the sentence the phrase is in, which may lean
   * on the sentences around it ("it", "the strikes"). The sentence when absent.
   */
  claim: z.string().min(1).optional(),
}).strict().refine(citation => (citation.quotes === undefined) !== (citation.href === undefined), 'give `quotes` or `href`, not both');

/** The link a citation becomes in the joined text: its quotes as `#quote-<id>,…`, or its `href`. */
export function citationHref(citation: Pick<Citation, 'quotes' | 'href'>): string {
  return citation.quotes ? `#quote-${citation.quotes.map(q => q.id).join(',')}` : citation.href!;
}

/**
 * The key a claim's quotes are read under, behind its footnote marker: the
 * quotes it cites and, since each is picked out where it says what this
 * claim says, the claim's words.
 */
export function citationKey(quotes: readonly string[], phrase: string): string {
  return `${quotes.join(',')}~${createHash('sha256').update(phrase).digest('hex').slice(0, 8)}`;
}

/** The passages a citation picks out of each quote it names, by quote id. */
export type Highlights = Map<string, string[]>;

export const VERIFICATION_STATUSES = ['unverified', 'verified', 'problems'] as const;

/**
 * Whether the agent has checked a passage's claims against what it cites. A
 * check holds for the text it was made on: `textHash` is that text's
 * `passageHash`, so any edit to the passage makes the check stale.
 */
export const verificationSchema = z.object({
  status: z.enum(VERIFICATION_STATUSES),
  textHash: z.string().optional(),
  checkedAt: z.string().optional(),
  /** What the agent found, addressed to the editor, who decides what to do with each. */
  notes: z.array(z.string().min(1)).optional(),
});

const passageFields = {
  citations: z.array(citationSchema).default([]),
  verification: verificationSchema.default({ status: 'unverified' }),
};

/**
 * The graph or quotes a card is made with: `#chart-<id>/<observation>`, a
 * chart opened at that observation, picking out what it marks (and what any
 * further `,<observation>` marks), or `#quote-<id>,…`, the topic's chart of
 * quotes showing those quotes. `kind` and `title` say what that is to a reader
 * of this file, and are checked against the chart the target resolves to.
 * `highlights` gives, by quote id, the words the card rests on in a quote that
 * none of its citations picks words out of: a long quote is cut to them.
 */
export const cardVisualSchema = z.object({
  cite: z.string().regex(/^(#chart-[a-z0-9-]+\/[a-z0-9-]+(,[a-z0-9-]+)*|#quote-[a-z0-9-]+(,[a-z0-9-]+)*)$/),
  kind: z.string().min(1),
  title: z.string().min(1),
  highlights: z.record(z.string(), highlightSchema).optional(),
});

/** A real advocate of the viewpoint, and their own words on what they want done. */
export const holderSchema = z.object({
  /** Who they are and where they said it, in full: shown with their words. */
  who: z.string().min(1),
  /** Their name alone, as the "Held by" line under the viewpoint's summary lists it. */
  name: z.string().min(1),
  /** When they said it: a year, a month or a day. */
  date: z.string().regex(/^\d{4}(-\d{2}){0,2}$/, 'a date such as "2026", "2026-05" or "2026-05-14"'),
  url: z.url(),
  words: z.string().min(1),
  /** How their view differs from the viewpoint's, where it does, shown with their words. */
  differs: z.string().min(1).optional(),
}).strict();

/** Where the viewpoint knowingly departs from what its holders say, and the human decision that allows it. */
export const approvedDeviationSchema = z.object({
  /** The day the editor approved it. */
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'a day such as "2026-05-14"'),
  /** How the text differs from what holders say, or from the usual writing rules. */
  differs: z.string().min(1),
  /** What the editor said, in their words where possible. */
  approved: z.string().min(1),
}).strict();

/**
 * What the viewpoint asks for, checked against people who really hold it. A
 * review may improve the case for this, but only the editor may change it.
 */
export const positionSchema = z.object({
  asks: z.string().min(1),
  holders: z.array(holderSchema).min(1),
  approvedDeviations: z.array(approvedDeviationSchema).min(1).optional(),
  /** The `positionHash` of the text this was last compared with, so a changed conclusion is compared again. */
  textHash: z.string(),
}).strict();

export const viewpointLinksSchema = z.object({
  /** Optional while a viewpoint is being drafted; `pnpm check:integrity` requires it. */
  position: positionSchema.optional(),
  /**
   * The summary is shown as plain text under the viewpoint's name, in a row
   * head a reader clicks to open, so it carries no citations: the cards cite
   * what it claims. Its check records that they do.
   */
  summary: z.object({ verification: passageFields.verification }).strict().default({ verification: { status: 'unverified' } }),
  cards: z.array(z.object({ heading: z.string().min(1), visual: cardVisualSchema.optional(), ...passageFields })).default([]),
  /**
   * Every claim the text needs data for and no report has yet, cited as
   * `#needed`. Readers see those claims as plain prose; this is the research
   * queue, kept in step with the `#needed` citations by `pnpm check:integrity`.
   */
  researchNeeded: z.array(z.string().min(1)).optional(),
  // Strict, so a key this format has dropped (`lead`) is reported rather than ignored.
}).strict();

export type Citation = z.infer<typeof citationSchema>;
export type Verification = z.infer<typeof verificationSchema>;
export type CardVisualRef = z.infer<typeof cardVisualSchema>;
export type Position = z.infer<typeof positionSchema>;
export type Holder = z.infer<typeof holderSchema>;
export type ViewpointLinks = z.infer<typeof viewpointLinksSchema>;

/** A short hash of a passage's text, which a verification is recorded against. */
export function passageHash(text: string): string {
  return createHash('sha256').update(text.trim()).digest('hex').slice(0, 12);
}

/** A viewpoint body's passages: the summary before its first `###` heading, then each card's heading and the text under it. */
export type Passages = { summary: string; cards: Array<{ heading: string; text: string }> };

/** A ```vis block: the editor's direction for a card's visual. It is never shown on the page. */
const VIS_BLOCK = /^```vis[ \t]*\n([\s\S]*?)^```[ \t]*(?:\n+|$)/gm;

/** The editor's directions for the visuals, each with the heading of the card it is in; one above the first card has none. */
export function visDirections(body: string): Array<{ heading?: string; direction: string }> {
  return [...body.matchAll(VIS_BLOCK)].map((match) => {
    const before = body.slice(0, match.index).replace(VIS_BLOCK, '');
    return { heading: splitPassages(before).cards.at(-1)?.heading, direction: match[1].trim() };
  });
}

/**
 * Split a body at its `###` headings, leaving out its ```vis blocks. Each card's `text` is everything after
 * its heading line, whitespace included, so `joinPassages` rebuilds the body
 * exactly, but for those blocks.
 */
export function splitPassages(source: string): Passages {
  const body = source.replace(VIS_BLOCK, '');
  // `split` drops the empty text before a heading on the first line, so a body that opens with one is given an empty summary.
  const [summary, ...chunks] = body.startsWith('### ') ? ['', ...body.split(/^(?=### )/m)] : body.split(/^(?=### )/m);
  return {
    summary,
    cards: chunks.map((chunk) => {
      const newline = chunk.indexOf('\n');
      const line = newline === -1 ? chunk : chunk.slice(0, newline);
      return { heading: line.slice('### '.length).trim(), text: newline === -1 ? '' : chunk.slice(newline) };
    }),
  };
}

export function joinPassages({ summary, cards }: Passages): string {
  return summary + cards.map(({ heading, text }) => `### ${heading}${text}`).join('');
}

/** The text a card's verification is recorded against: its heading and its text. */
export function cardText(card: { heading: string; text: string }): string {
  return `${card.heading}\n${card.text.trim()}`;
}

/** The hash a position is recorded against: the summary and the last card, which say what the viewpoint asks for. */
export function positionHash({ summary, cards }: Passages): string {
  const conclusion = cards.at(-1);
  return passageHash(`${summary.trim()}\n${conclusion ? cardText(conclusion) : ''}`);
}

/** Why what the viewpoint asks for is not known to be what its holders want, or nothing when it has been compared as it stands. */
export function positionProblem(position: Position | undefined, passages: Passages): string | undefined {
  if (!position) return 'has no `position`: record what it asks for, and real holders saying they want it';
  if (position.textHash !== positionHash(passages)) return 'has a new summary or conclusion since its `position` was checked: compare what it asks for with its holders\' words, and take any change to the editor';
  return undefined;
}

const LINK = /\[([^\]]+)\]\((#[^)\s]+)\)/g;

/** Take the links out of a passage: its plain text, and each link as a citation. */
export function unlinkify(linked: string): { text: string; citations: Citation[] } {
  let text = '';
  let last = 0;
  const found: Array<{ phrase: string; href: string; at: number }> = [];
  for (const match of linked.matchAll(LINK)) {
    text += linked.slice(last, match.index);
    found.push({ phrase: match[1], href: match[2], at: text.length });
    text += match[1];
    last = match.index + match[0].length;
  }
  text += linked.slice(last);
  const citations = found.map(({ phrase, href, at }): Citation => {
    const occurrence = occurrencesOf(text, phrase).indexOf(at) + 1;
    const quotes = href.match(/^#quote-([a-z0-9,-]+)$/)?.[1].split(',').map(id => ({ id }));
    const target = quotes ? { quotes } : { href };
    return occurrence > 1 ? { phrase, ...target, occurrence } : { phrase, ...target };
  });
  return { text, citations };
}

/** Every index at which `phrase` starts in `text`, overlapping ones included. */
function occurrencesOf(text: string, phrase: string): number[] {
  const at: number[] = [];
  for (let i = text.indexOf(phrase); i !== -1; i = text.indexOf(phrase, i + 1)) at.push(i);
  return at;
}

/**
 * Put a passage's citations back into its text as links. A citation whose
 * phrase the text no longer holds, or which overlaps another, is left out
 * and reported, so an edit the agent has not caught up with renders as plain
 * prose rather than failing.
 */
export function linkify(text: string, citations: Citation[]): { linked: string; errors: string[] } {
  const errors: string[] = [];
  const spans: Array<{ start: number; end: number; href: string }> = [];
  for (const citation of citations) {
    const { phrase, occurrence = 1 } = citation;
    const href = citationHref(citation);
    const start = occurrencesOf(text, phrase)[occurrence - 1];
    if (start === undefined) {
      errors.push(`cites "${phrase}"${occurrence > 1 ? ` (appearance ${occurrence})` : ''}, which the text does not contain`);
      continue;
    }
    const end = start + phrase.length;
    if (spans.some((s) => start < s.end && s.start < end)) {
      errors.push(`cites "${phrase}", which overlaps another citation`);
      continue;
    }
    spans.push({ start, end, href });
  }
  let linked = text;
  for (const { start, end, href } of [...spans].sort((a, b) => b.start - a.start)) {
    linked = `${linked.slice(0, start)}[${linked.slice(start, end)}](${href})${linked.slice(end)}`;
  }
  return { linked, errors };
}

/** Why a passage is not yet ready to publish, or nothing when the agent has checked it as it stands. */
export function verificationProblem(verification: Verification, text: string): string | undefined {
  if (verification.status === 'unverified') return 'has not been checked against its evidence';
  if (verification.textHash !== passageHash(text)) return 'has changed since it was checked against its evidence';
  if (verification.status === 'problems') return `was checked, with problems: ${(verification.notes ?? []).join(' / ') || '(no notes)'}`;
  return undefined;
}

export type JoinedViewpoint = {
  /** The cards, linked; the summary is not part of it. */
  body: string;
  /** The text before the first card, as plain text. */
  summary: string;
  /** Each card's visual, by heading, where the links file names one. */
  visuals: Map<string, CardVisualRef>;
  /** Text and links that do not line up: a cited phrase gone, a card with no entry. */
  linkErrors: string[];
  /** Passages not yet verified as they stand, each with why. */
  unverified: string[];
  /** Why the position is not yet checked against its holders' words, if it is not. */
  positionProblem?: string;
  /** What each quote citation picks out of the quotes it names, by `citationKey`. */
  highlights: Map<string, Highlights>;
  /** The stand-alone claim a quote citation gives, by `citationKey`, where it gives one. */
  claims: Map<string, string>;
};

/** Each value that appears more than once, once. */
function repeated(values: string[]): string[] {
  return [...new Set(values.filter((value, i) => values.indexOf(value) !== i))];
}

/** Join a viewpoint's plain text with its links file. */
export function joinViewpoint(text: string, links: ViewpointLinks): JoinedViewpoint {
  const linkErrors: string[] = [];
  const unverified: string[] = [];
  /** Link one passage's text, noting what does not line up and whether its check still holds for `checkedText`. */
  const highlights = new Map<string, Highlights>();
  const claims = new Map<string, string>();
  const linkPassage = (where: string, passage: { citations: Citation[]; verification: Verification }, plain: string, checkedText = plain) => {
    for (const { phrase, quotes, claim } of passage.citations) {
      if (!quotes) continue;
      const key = citationKey(quotes.map(q => q.id), phrase);
      highlights.set(key, new Map(quotes.map(q => [q.id, q.highlight === undefined ? [] : [q.highlight].flat()])));
      if (claim) claims.set(key, claim);
    }
    const { linked, errors } = linkify(plain, passage.citations);
    linkErrors.push(...errors.map((e) => `${where} ${e}`));
    const problem = verificationProblem(passage.verification, checkedText);
    if (problem) unverified.push(`${where} ${problem}`);
    return linked;
  };

  const passages = splitPassages(text);
  if (/^```vis/m.test(joinPassages(passages))) linkErrors.push('has a ```vis block with no closing ``` line');
  const summary = passages.summary.trim();
  if (!summary) linkErrors.push('has no summary: write it before the first ### heading');
  const summaryProblem = verificationProblem(links.summary.verification, summary);
  if (summaryProblem) unverified.push(`the summary ${summaryProblem}`);
  // Cards and their entries are matched by heading, so a heading used twice on either side would lose one silently.
  for (const heading of repeated(passages.cards.map((card) => card.heading))) linkErrors.push(`has two cards headed "${heading}": give each card its own heading`);
  for (const heading of repeated(links.cards.map((card) => card.heading))) linkErrors.push(`the links file has two entries for "${heading}"`);
  const entries = new Map(links.cards.map((card) => [card.heading, card]));
  const visuals = new Map<string, CardVisualRef>();
  const cards = passages.cards.map((card) => {
    const entry = entries.get(card.heading);
    entries.delete(card.heading);
    if (!entry) {
      linkErrors.push(`card "${card.heading}" has no entry in the links file`);
      unverified.push(`card "${card.heading}" has not been checked against its evidence`);
      return card;
    }
    if (entry.visual) visuals.set(card.heading, entry.visual);
    return { heading: card.heading, text: linkPassage(`card "${card.heading}"`, entry, card.text, cardText(card)) };
  });
  for (const heading of entries.keys()) linkErrors.push(`the links file has an entry for "${heading}", which is no card's heading`);

  return { body: joinPassages({ summary: '', cards }).trim(), summary, visuals, linkErrors, unverified, positionProblem: positionProblem(links.position, passages), highlights, claims };
}
