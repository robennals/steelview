import type { Fact, TopicQuote } from './types';

/**
 * The id of a topic's one chart of quotes: every quote in `quotes/`, in a list
 * a reader can narrow. A card of quotes shows some of them, and a claim's
 * footnote leads to the whole list. No chart file may take this id.
 */
export const QUOTES_CHART = 'quotes';

/** What the chart of quotes is called on a card and in full. */
export const QUOTES_TITLE = 'What the sources say';

const slug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

/**
 * The topic's quotes as one chart, in the shape the renderer reads: a `quotes`
 * figure whose nth quote cites the nth source, which is that quote. A quote
 * with no `speaker` is its publisher's words; one with a `question` can be
 * narrowed to it; one with a `position` is labelled and filtered by it.
 */
export function quotesChart(quotes: readonly TopicQuote[]): Fact {
  const chart = quotesChartFact(quotes);
  questions.set(chart, quotes.map(q => q.question));
  return chart;
}

/** The question each quote of a chart of quotes answers, by its place in the list: what the list can be narrowed to. */
const questions = new WeakMap<Fact, Array<string | undefined>>();

/** The question the nth quote (from 0) of the topic's chart of quotes answers, if any. */
export function quoteQuestion(chart: Fact, n: number): string | undefined {
  return questions.get(chart)?.[n];
}

function quotesChartFact(quotes: readonly TopicQuote[]): Fact {
  const positions = [...new Set(quotes.flatMap(q => (q.position ? [q.position] : [])))].sort();
  return {
    id: QUOTES_CHART,
    body: '',
    sources: quotes.map(({ id, stance, quote, quoteUnit, title, url, fileUrl, localFile, publisher, date }) => ({ id, stance, quote, quoteUnit, title, url, fileUrl, localFile, publisher, date })),
    figures: [{
      kind: 'quotes',
      id: QUOTES_CHART,
      question: QUOTES_TITLE,
      description: 'Every quote the topic draws on, in its source’s own words.',
      categoryLabel: 'Position',
      // A quotes figure takes two or more categories, or none.
      ...(positions.length >= 2 && { categories: positions.map(label => ({ id: slug(label), label })) }),
      quotes: quotes.map((q, i) => ({
        text: q.quote,
        speaker: q.speaker ?? q.publisher,
        role: q.role,
        date: q.date,
        context: q.context ?? q.title,
        stance: positions.length >= 2 && q.position ? slug(q.position) : undefined,
        lang: q.lang,
        translation: q.translation,
        sources: [i + 1],
      })),
    }],
  };
}

/** The question a set of quotes answers, when they all answer the same one: a card of them is headed with it. */
export function sharedQuestion(quotes: readonly TopicQuote[]): string | undefined {
  const [first, ...rest] = quotes.map(q => q.question);
  return first && rest.every(question => question === first) ? first : undefined;
}
