import { cardClaimKey, noteClaimKey } from './claim-focus';
import { QUOTES_CHART, sharedQuestion } from './quotes';
import { citationKey } from './viewpoint-links';
import { citedQuotes, renderMarkdown, type CitationTarget, type PanelTarget } from './markdown';
import { alongsideOf, plotReadingId, plottedReadings } from '@/lib/chart/series-chart';
import { chartCitations, factSources, footnotesIn } from './sources';
import { componentFigure, figureLabel, isComponentFigure, topicPath } from './types';
import type { Fact, ObservationMark, Source, Topic, Viewpoint } from './types';
import { factSlides, isPreviewable, previewTarget, slideGroups, type PreviewSlide } from './preview';
import { highlightQuote, markPassages, quoteExcerpt, tableExcerpt, type QuotePart } from './quote-highlight';

/** One step of a viewpoint's walkthrough: one `###` section, beside the chart it leans on. */
export type WalkthroughStep = {
  /** The section's heading: one claim in the argument. */
  heading: string;
  /** The section's markdown, without its heading. */
  markdown: string;
  /**
   * The graph or quotes a slideshow card is made with, as its links file names
   * it (`namedVisual`): where it opens, and what it picks out — the rows its
   * observations mark, or on the chart of quotes the quotes it shows.
   */
  cardVisual?: { chart: PreviewSlide; cited: { id: string; section: string }; picked: string[] };
};

export type Walkthrough = {
  steps: WalkthroughStep[];
};

/** One observation in a data collection: an addressable finding about the chart it sits beside. */
export type Observation = {
  /** Its id within the fact: the `<id>` of `#<fact>--<id>`. */
  id: string;
  heading: string;
  /** Its explanation, without the heading. */
  markdown: string;
  /** A Subtlety: stepped through like an observation, after them, but it qualifies the chart rather than reading it. */
  subtlety: boolean;
};

/**
 * A fact's observations, grouped by the chart they are drawn beside, in order,
 * with the chart's Subtleties after them. They sit under an
 * `## Observations {#<fact>--observations-<key>}` or
 * `## Subtleties {#<fact>--subtleties-<key>}` heading, where the key is the id
 * of the reading, comparison or figure they belong to, each headed
 * `### <heading> {#<fact>--<id>}`.
 */
export function observationsByChart(fact: Fact): Map<string, Observation[]> {
  const groups = new Map<string, Observation[]>();
  let group: Observation[] | undefined;
  let subtlety = false;
  let current: Observation | undefined;
  for (const line of fact.body.split('\n')) {
    if (line.startsWith('## ')) {
      const [, kind, key] = line.match(/\{#[a-z0-9-]+--(observations|subtleties)-([a-z0-9-]+)\}$/) ?? [];
      group = key ? (groups.get(key) ?? groups.set(key, []).get(key)) : undefined;
      subtlety = kind === 'subtleties';
      current = undefined;
      continue;
    }
    const heading = line.match(/^### (.*) \{#[a-z0-9-]+?--([a-z0-9-]+)\}$/);
    if (heading && group) {
      current = { id: heading[2], heading: heading[1], markdown: '', subtlety };
      group.push(current);
    } else if (current) {
      current.markdown += `${line}\n`;
    }
  }
  for (const [key, observations] of groups) {
    for (const o of observations) o.markdown = o.markdown.trim();
    groups.set(key, [...observations.filter(o => !o.subtlety), ...observations.filter(o => o.subtlety)]);
  }
  return groups;
}

/**
 * A fact's further text on each chart, read in the chart's More: what a chart
 * needs saying that is not a finding, under `## More {#<fact>--more-<key>}`.
 * An `###` heading in it takes an id as anywhere else in the body.
 */
export function chartMore(fact: Pick<Fact, 'body'>): Map<string, string> {
  const more = new Map<string, string>();
  for (const section of fact.body.split(/^(?=## )/m)) {
    const [heading, ...rest] = section.split('\n');
    const key = heading.match(/^## .*\{#[a-z0-9-]+--more-([a-z0-9-]+)\}$/)?.[1];
    if (key) more.set(key, rest.join('\n').trim());
  }
  return more;
}

/**
 * The numbered sources a chart's row lists: what the chart draws, then what its
 * observations, Subtleties and More text cite, in that order and each once.
 * What is cited sits on a chart, so this is what makes a source shown at all.
 */
export function slideCitations(fact: Fact, slide: Pick<PreviewSlide, 'chart' | 'reading'>): number[] {
  const keys = slideGroups(fact, slide);
  const groups = observationsByChart(fact);
  const more = chartMore(fact);
  const prose = keys.flatMap(key => [...(groups.get(key) ?? []).map(o => `${o.heading}\n${o.markdown}`), more.get(key) ?? '']);
  // A series key is a reading, which has sources of its own; any other chart ignores it.
  const drawn = keys.flatMap(key => chartCitations(fact, slide.chart, key));
  return [...new Set([...drawn, ...prose.flatMap(text => footnotesIn(text, fact.id))])];
}

/** An observation, as an element id, with the part of its chart it picks out. */
export type MarkedObservation = { id: string; mark: ObservationMark };

/** The observations on one chart that pick out a part of it. */
export function markedObservations(fact: Fact, key: string): MarkedObservation[] {
  return (observationsByChart(fact).get(key) ?? []).flatMap(({ id }) => {
    const mark = fact.observationMarks?.[id];
    return mark ? [{ id: `${fact.id}--${id}`, mark }] : [];
  });
}

/** Each observation's group key in a fact's body: the chart it is drawn beside. */
export function observationGroups(fact: Fact): Map<string, string> {
  return new Map([...observationsByChart(fact)].flatMap(([key, observations]) => observations.map(o => [o.id, key] as const)));
}

/**
 * The chart an observation group is drawn beside: a series reading, a
 * comparison or a library figure.
 */
function chartFor(slug: string, fact: Fact, key: string, observation: string): PreviewSlide | undefined {
  const href = `${topicPath(slug)}#${fact.id}--${observation}`;
  const reading = (series: NonNullable<Fact['series']>) => series.readings.find(r => r.id === key);
  if (fact.series && reading(fact.series)) {
    return { fact, chart: 'series', reading: key, label: fact.series.title, href };
  }
  const additional = fact.additionalSeries?.find(s => reading(s));
  if (additional) return { fact, chart: additional.id, reading: key, label: additional.title, href };
  const comparison = fact.comparisons?.find(c => c.id === key);
  if (comparison) return { fact, chart: comparison.id, label: comparison.title, href };
  const figure = componentFigure(fact, key);
  return figure && { fact, chart: figure.id, label: figureLabel(figure), href };
}

/**
 * The chart a citation of `section` on `fact` is about: the chart beside the
 * observation it names, or a chart it names outright, `chart-<id>`, or by an
 * old anchor of prose a figure now stands in for (`replaces`). `groups` is the
 * fact's `observationGroups`.
 */
function citedChart(slug: string, fact: Fact, groups: Map<string, string>, section: string): PreviewSlide | undefined {
  const key = groups.get(section) ?? fact.figures?.filter(isComponentFigure).find(f => f.replaces?.includes(section))?.id ?? section.match(/^chart-(.+)$/)?.[1];
  return key ? chartFor(slug, fact, key, section) : undefined;
}

/**
 * A viewpoint as a sequence of steps, one per `###` section. Its
 * `cardVisual`, what its slideshow card is made with, is the one its links
 * file names: chosen, not derived, so an editor rewording a line cannot swap
 * its card's chart.
 */
export function viewpointWalkthrough(topic: Topic, viewpoint: Viewpoint): Walkthrough {
  // Anything before the first card is not a step: the loader has already taken the summary out.
  const [, ...sections] = viewpoint.body.split(/^### /m);
  const groups = new Map(topic.facts.map(fact => [fact.id, observationGroups(fact)]));
  const steps = sections.map(section => {
    const [rawHeading, ...rest] = section.split('\n');
    const heading = rawHeading.trim();
    const markdown = rest.join('\n').trim();
    const named = viewpoint.visuals?.get(heading);
    // A named table or text figure is reported by `cardVisualErrors` and shown as no visual.
    const visual = named && namedVisual(topic, groups, named.cite);
    return { heading, markdown, cardVisual: visual && isCardVisual(visual.chart) ? visual : undefined };
  });
  return { steps };
}

/**
 * Whether a chart can be what a slideshow card is made with: a graph or a
 * collection of quotes. One, because a phone has room for one; a graph with
 * several views shows them as modes, and a collection of quotes one quote at a
 * time. A table is never one: it reads as more text, which the card already gives.
 */
function isCardVisual(chart: PreviewSlide): boolean {
  return isGraph(chart) || componentFigure(chart.fact, chart.chart)?.kind === 'quotes';
}

/**
 * The graph or quotes a links file names for a card, with what the card picks
 * out on it. `#chart-<id>/<observation>,…` is a chart, at the first
 * observation, picking out the rows every named observation marks: a line can
 * cite two findings about one chart, as two cases on one timeline.
 * `#quote-<id>,…` is the topic's chart of quotes, showing those quotes.
 */
function namedVisual(topic: Topic, groups: Map<string, Map<string, string>>, cite: string): NonNullable<WalkthroughStep['cardVisual']> | undefined {
  const quotes = cite.match(/^#quote-([a-z0-9,-]+)$/)?.[1].split(',');
  if (quotes) {
    const fact = topic.facts.find(f => f.id === QUOTES_CHART);
    const [slide] = fact ? factSlides(topic.slug, fact) : [];
    if (!slide) return undefined;
    const shown = (topic.quotes ?? []).filter(q => quotes.includes(q.id));
    return { chart: { ...slide, label: sharedQuestion(shown) ?? slide.label }, cited: { id: QUOTES_CHART, section: `chart-${QUOTES_CHART}` }, picked: quotes };
  }
  const [, id, sections] = cite.match(/^#chart-([a-z0-9-]+)\/([a-z0-9,-]+)$/) ?? [];
  const fact = id ? topic.facts.find(f => f.id === id) : undefined;
  if (!fact) return undefined;
  const [section, ...more] = sections.split(',');
  const chart = citedChart(topic.slug, fact, groups.get(id) ?? new Map(), section);
  if (!chart) return undefined;
  const picked = [section, ...more].flatMap(s => fact.observationMarks?.[s]?.rows ?? []);
  return { chart, cited: { id, section }, picked: [...new Set(picked)] };
}

/**
 * The charts the topic page shows, keyed by chart: each one a viewpoint's card
 * is made with, and the topic's chart of quotes, which every footnote leads to.
 * A card shows a series at one reading; its full version, opened over the page,
 * is the whole series, with every reading it can be shown as.
 */
export function featuredSlides(topic: Topic): Map<string, PreviewSlide[]> {
  const featured = new Set(topic.viewpoints.flatMap(viewpoint => viewpointWalkthrough(topic, viewpoint).steps.flatMap(({ cardVisual }) => (cardVisual ? [`${cardVisual.chart.fact.id}:${cardVisual.chart.chart}`] : []))));
  // Every claim's footnote leads to the whole list of quotes, so it is always on the page.
  featured.add(`${QUOTES_CHART}:${QUOTES_CHART}`);
  const slides = new Map<string, PreviewSlide[]>();
  for (const fact of topic.facts) {
    const shown = factSlides(topic.slug, fact).filter(slide => featured.has(`${fact.id}:${slide.chart}`));
    if (shown.length > 0) slides.set(fact.id, shown);
  }
  return slides;
}

/**
 * What kind of chart a card's visual is, as a viewpoint's links file names it:
 * `series` for a time series at one reading, `comparison` for a comparison
 * chart, and otherwise the figure's own `kind` (`quotes`, `timeline`, `barChart`…).
 */
export function visualKind({ fact, chart }: Pick<PreviewSlide, 'fact' | 'chart'>): string {
  if (chart === 'series' || fact.additionalSeries?.some(s => s.id === chart)) return 'series';
  if (fact.comparisons?.some(c => c.id === chart)) return 'comparison';
  return componentFigure(fact, chart)?.kind ?? 'unknown';
}

/**
 * Whether a step's chart is a graph rather than a table, quote or other figure
 * set as type: a slideshow card is made with a graph, while the others read as
 * more text, which the step's prose already gives.
 */
function isGraph({ fact, chart }: PreviewSlide): boolean {
  const target = previewTarget(fact, chart);
  return !!target && isPreviewable(target);
}

/** A section's first paragraph, and the rest. */
function splitFirstParagraph(markdown: string): [string, string] {
  const [first, ...rest] = markdown.split(/\n\s*\n/);
  return [first, rest.join('\n\n')];
}

/**
 * M4 — each card of a slideshow viewpoint makes its own point with its own
 * graph or quotes. One shown on two cards puts the same evidence in front of
 * the reader twice as if it were new; two points that need it are one point.
 */
export function repeatedCardVisualErrors(topic: Topic): string[] {
  return topic.viewpoints.flatMap(viewpoint => {
    const shown = new Map<string, string>();
    return viewpointWalkthrough(topic, viewpoint).steps.flatMap(({ heading, cardVisual }) => {
      if (!cardVisual) return [];
      const { fact, chart, reading, label } = cardVisual.chart;
      // Cards of quotes all show the topic's one chart of quotes: theirs differ by the quotes they show.
      const key = fact.id === QUOTES_CHART ? `${fact.id}:${[...cardVisual.picked].sort().join(',')}` : `${fact.id}:${chart}:${reading ?? ''}`;
      const first = shown.get(key);
      if (!first) {
        shown.set(key, heading);
        return [];
      }
      return [`viewpoint ${viewpoint.id}: "${heading}" shows the same evidence as "${first}" (${label}); make them one point, or cite another graph first`];
    });
  });
}

/**
 * A card's visual as its links file names it must be a graph or quotes the
 * citation resolves to, and the `kind` and `title` written beside it, which a
 * reader of the links file goes by, must be that chart's.
 */
export function cardVisualErrors(topic: Topic): string[] {
  const groups = new Map(topic.facts.map(fact => [fact.id, observationGroups(fact)]));
  return topic.viewpoints.flatMap(viewpoint => [...(viewpoint.visuals ?? [])].flatMap(([heading, named]) => {
    const where = `viewpoint ${viewpoint.id}: "${heading}"`;
    const resolved = namedVisual(topic, groups, named.cite);
    if (!resolved) return [`${where} names visual ${named.cite}, which is no chart`];
    if (!isCardVisual(resolved.chart)) return [`${where} names visual ${named.cite}, which is a table or text figure, not a graph or quotes`];
    const kind = visualKind(resolved.chart);
    const errors: string[] = [];
    if (named.kind !== kind) errors.push(`${where}'s visual is a ${kind}, but its links file says ${named.kind}`);
    if (named.title !== resolved.chart.label) errors.push(`${where}'s visual is titled "${resolved.chart.label}", but its links file says "${named.title}"`);
    return errors;
  }));
}

/** The most words in one paragraph or bullet of a viewpoint: about four lines at reading width. */
export const PARAGRAPH_WORD_LIMIT = 60;

/** A passage's words, counting a link's text but not its target, nor a bullet's marker. */
function wordCount(markdown: string): number {
  return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/^\s*(?:[-*]|\d+\.)\s+/gm, '').split(/\s+/).filter(Boolean).length;
}

/** A passage's paragraphs and bullets, each as its own block of text. */
function textBlocks(markdown: string): string[] {
  return markdown.split(/\n\s*\n/).flatMap(block => block.split(/\n(?=\s*(?:[-*]|\d+\.)\s)/)).map(block => block.trim()).filter(Boolean);
}

/**
 * M5 — no paragraph or bullet of a viewpoint, its summary included, runs past
 * about four lines. A wall of text loses the reader: split a long paragraph,
 * or turn a run of parallel points into bullets.
 */
export function longParagraphErrors(topic: Topic): string[] {
  return topic.viewpoints.flatMap(viewpoint => {
    const passages = [{ where: 'the summary', markdown: viewpoint.summary }, ...viewpointWalkthrough(topic, viewpoint).steps.map(({ heading, markdown }) => ({ where: `"${heading}"`, markdown }))];
    return passages.flatMap(({ where, markdown }) => textBlocks(markdown).flatMap(block => {
      const words = wordCount(block);
      if (words <= PARAGRAPH_WORD_LIMIT) return [];
      return [`viewpoint ${viewpoint.id}: ${where} has a paragraph of ${words} words, over ${PARAGRAPH_WORD_LIMIT} ("${block.slice(0, 50)}…") — split it, or make its parallel points bullets`];
    }));
  });
}

/** The most words a card made with a graph or quotes should carry. */
export const CARD_WORD_LIMIT = 120;

/**
 * A card made with a graph or quotes keeps its text short, so the visual
 * stays the focus. A warning, not an error: a long card is usually two points
 * to split, or figures the visual already shows, but the fix is the editor's.
 * A card of text, such as the conclusion, may run longer.
 */
export function longCardWarnings(topic: Topic): string[] {
  return topic.viewpoints.flatMap(viewpoint => viewpointWalkthrough(topic, viewpoint).steps.flatMap(({ heading, markdown, cardVisual }) => {
    const words = wordCount(markdown);
    if (!cardVisual || words <= CARD_WORD_LIMIT) return [];
    return [`viewpoint ${viewpoint.id}: "${heading}" runs to ${words} words, over ${CARD_WORD_LIMIT} — split it, or cut what its visual already shows`];
  }));
}

/** A slideshow card's graph or quotes, with where it opens in full. */
export type CardVisual = {
  chart: PreviewSlide;
  /** The rows the card's line picks out on it: a timeline's thumbnail gives them its cards, as the card does. */
  picked: string[];
  /** Where the graph opens in full: at the finding the card's line cites, which `featuredSlides` puts on the page. */
  panel: PanelTarget;
};

/**
 * A source as a reader sees it behind a claim's footnote marker: its own words,
 * with the passages the finding rests on picked out, and where they come from.
 */
export type QuotedSource = Pick<Source, 'title' | 'url' | 'publisher' | 'date'> & { id?: string; quote: QuotePart[] };

/** The key a claim's quotes are read under (`viewpoint-links.ts`). */
export { citationKey };

/**
 * The quotes behind each claim the viewpoints cite, keyed by `citationKey`:
 * each in its source's own words, with the passages the citation chose picked
 * out (a table cut to its header and the rows holding them), or, where it
 * chose none yet, the sentence that says what the claim says. A citation
 * naming no quote of the topic has no entry, and its claim no marker.
 */
export function citedSources(topic: Topic): Record<string, QuotedSource[]> {
  const sources: Record<string, QuotedSource[]> = {};
  const byId = new Map((topic.quotes ?? []).map(q => [q.id, q]));
  for (const viewpoint of topic.viewpoints) {
    for (const { ids, phrase } of citedQuotes(viewpoint.body)) {
      const key = citationKey(ids, phrase);
      if (key in sources) continue;
      const chosen = viewpoint.highlights?.get(key);
      const quoted = ids.flatMap(id => byId.get(id) ?? []).map(({ id, quote, title, url, publisher, date }) => {
        const passages = chosen?.get(id) ?? [];
        const shown = tableExcerpt(quote, passages);
        return { id, quote: passages.length > 0 ? markPassages(shown, passages) : highlightQuote(shown, phrase), title, url, publisher, date };
      });
      if (quoted.length > 0) sources[key] = quoted;
    }
  }
  return sources;
}

/**
 * What a card of quotes shows of each quote it names, by id: the quote with
 * the passages the card's own citations chose picked out, or those its links
 * file gives for the visual, and a long quote cut to them (`quoteExcerpt`). A
 * quote with neither is shown whole: a guess could pick out the wrong
 * sentence. So is one with a translation, since its translation is.
 */
export function cardExcerpts(topic: Topic, viewpoint: Viewpoint, { heading, markdown, cardVisual }: WalkthroughStep): Map<string, QuotePart[]> {
  if (cardVisual?.chart.fact.id !== QUOTES_CHART) return new Map();
  const cited = citedQuotes(markdown);
  const given = viewpoint.visuals?.get(heading)?.highlights ?? {};
  return new Map(
    (topic.quotes ?? []).filter(q => cardVisual.picked.includes(q.id) && !q.translation).map(({ id, quote }) => {
      const passages = cited.flatMap(({ ids, phrase }) => viewpoint.highlights?.get(citationKey(ids, phrase))?.get(id) ?? []);
      return [id, quoteExcerpt(markPassages(quote, passages.length > 0 ? passages : [given[id] ?? []].flat()))];
    }),
  );
}

/**
 * A slideshow card with its prose rendered, ready for a synchronous component.
 * A claim's citation renders as its text and a footnote marker, which opens the
 * quotes from its sources (`citedSources`): the card's words and its graph make
 * the point, and nothing of our own sits behind them.
 */
export type RenderedStep = {
  heading: string;
  /** The graph or quotes the card is made with (`cardVisual`). */
  cardVisual?: CardVisual;
  /** The section's first paragraph, the step of reasoning that completes its heading, rendered without its paragraph. */
  reasoningHtml: string;
  /** The rest of the section, the evidence, rendered. */
  evidenceHtml: string;
  /** The whole section, rendered: what a card made with a graph or quotes shows above it. */
  html: string;
};

export type RenderedWalkthrough = { steps: RenderedStep[] };

/**
 * Every viewpoint's walkthrough with its prose rendered, keyed by viewpoint id.
 * Rendering happens here, once, so the components that draw it stay
 * synchronous, as the topic page's other sections are.
 */
export async function renderWalkthroughs(topic: Topic): Promise<Map<string, RenderedWalkthrough>> {
  const rendered = new Map<string, RenderedWalkthrough>();
  const sources = citedSources(topic);
  const featured = featuredSlides(topic);
  for (const viewpoint of topic.viewpoints) {
    const { steps } = viewpointWalkthrough(topic, viewpoint);
    rendered.set(viewpoint.id, {
      steps: await Promise.all(steps.map(async ({ heading, markdown, cardVisual }) => {
        // A card numbers its markers from 1, a finding cited twice keeping its number.
        const numbers = new Map<string, number>();
        const citationMarker = (target: CitationTarget, phrase: string) => {
          // A chart's observation opens over the page, where `featuredSlides` puts every chart a card shows.
          const chart = 'chart' in target && featured.has(target.chart) ? `${target.chart}--${target.section}` : undefined;
          const key = 'quotes' in target ? citationKey(target.quotes, phrase) : `chart:${chart}`;
          if ('quotes' in target ? !(key in sources) : !chart) return undefined;
          if (!numbers.has(key)) numbers.set(key, numbers.size + 1);
          return { key, label: String(numbers.get(key)), href: chart && `#${chart}` };
        };
        const render = (md: string) => renderMarkdown(md, topic.slug, { citationMarker });
        const [reasoning, evidence] = splitFirstParagraph(markdown);
        return {
          heading,
          cardVisual: cardVisual && { chart: cardVisual.chart, picked: cardVisual.picked, panel: { fact: cardVisual.cited.id, observation: `${cardVisual.cited.id}--${cardVisual.cited.section}` } },
          // Inline, for a card's subtitle line.
          reasoningHtml: (await render(reasoning)).replace(/^<p>|<\/p>\s*$/g, ''),
          evidenceHtml: await render(evidence),
          html: await render(markdown),
        };
      })),
    });
  }
  return rendered;
}

/** One featured chart with its observations rendered, ready to open over the page. */
export type DataStep = {
  /** The chart's title, which becomes its sheet's. */
  label: string;
  chart: PreviewSlide;
  /**
   * The observations and Subtleties of this chart, in order: what to notice in it. `heading` is rendered, without a paragraph.
   * `view` is the reading each is about, on a chart with `views`.
   */
  observations: { id: string; heading: string; html: string; mark?: ObservationMark; subtlety: boolean; href: string; label: string; view?: string }[];
  /**
   * A series' readings, for its "Show as" switch, when it has more than one: each
   * observation shows the reading it is about, and a link to one of a reading's
   * `anchors` opens at its first observation.
   */
  views?: { id: string; label: string; anchors: string[] }[];
  /** What the chart shows. */
  description: string;
  /** The chart's further text (`chartMore`), rendered, for its More. */
  more: string;
  /** The element ids a citation can name this chart by, so it opens on it. */
  anchors: string[];
};

/**
 * Each chart's addresses: its own, the view it was once shown alone in, its
 * Observations and Subtleties groups and each old anchor it stands in for
 * (`replaces`, `movedAnchors`), for each reading a series slide shows. As
 * `--observations` and `--subtleties`, groups about no one chart, belong to the
 * first chart, an address two slides share belongs to the first of them.
 */
function chartAnchors(fact: Fact, slides: PreviewSlide[]): string[][] {
  const taken = new Set<string>();
  return slides.map(slide => {
    const keys = slideGroups(fact, slide);
    const replaced = componentFigure(fact, slide.chart)?.replaces ?? [];
    const moved = Object.entries(fact.movedAnchors ?? {}).flatMap(([anchor, chart]) => (keys.includes(chart) ? [anchor] : []));
    const grouped = keys.flatMap(key => [`chart-${key}`, `observations-${key}`, `subtleties-${key}`]);
    const anchors = [`chart-${slide.chart}`, `chart-${slide.chart}-methodology`, `viz-${slide.chart}`, ...grouped, ...replaced, ...moved, 'observations', 'subtleties']
      .map(anchor => `${fact.id}--${anchor}`)
      .filter(anchor => !taken.has(anchor));
    anchors.forEach(anchor => taken.add(anchor));
    return [...new Set(anchors)];
  });
}

/**
 * The addresses a chart had while it was part of a report (`formerly`,
 * `<report>/<chart>`), for each of its own: so a link made before reports were
 * split into charts still opens it.
 */
function formerAddresses(fact: Fact, addresses: string[]): string[] {
  if (!fact.formerly) return [];
  const [report, chart] = fact.formerly.split('/');
  const own = `${fact.id}--`;
  const renamed = new RegExp(`^(chart|viz|observations|subtleties|more)-${fact.id}(?=$|-)`);
  return addresses.filter(a => a.startsWith(own)).map(a => `${report}--${a.slice(own.length).replace(renamed, `$1-${chart}`)}`);
}

/** The addresses that name one reading of a series: its own, its groups' and any old anchor moved to it. */
function readingAnchors(fact: Fact, reading: string): string[] {
  const moved = Object.entries(fact.movedAnchors ?? {}).flatMap(([anchor, key]) => (key === reading ? [anchor] : []));
  return [`chart-${reading}`, `observations-${reading}`, `subtleties-${reading}`, ...moved].map(anchor => `${fact.id}--${anchor}`);
}

/**
 * Each featured chart (`featuredSlides`), keyed by its collection, with the
 * observations made about it (`chartSteps`).
 */
export async function renderFeaturedCharts(topic: Topic): Promise<Map<string, DataStep[]>> {
  const rendered = new Map<string, DataStep[]>();
  for (const [id, slides] of featuredSlides(topic)) {
    const fact = topic.facts.find(f => f.id === id);
    if (fact) rendered.set(id, await chartSteps(topic, fact, slides));
  }
  return rendered;
}

/**
 * Charts of one collection, each with the observations made about it. They are
 * read away from their collection, so they leave out source footnotes and fact
 * links: the chart's own row of sources carries what they cite.
 */
export async function chartSteps(topic: Topic, fact: Fact, slides: PreviewSlide[]): Promise<DataStep[]> {
  const options = { footnotes: false };
  const groups = observationsByChart(fact);
  const more = chartMore(fact);
  const anchors = chartAnchors(fact, slides);
  return Promise.all(slides.map(async (chart, i) => {
    const series = chart.chart === 'series' ? fact.series : fact.additionalSeries?.find(s => s.id === chart.chart);
    const keys = slideGroups(fact, chart);
    const figure = componentFigure(fact, chart.chart);
    const description = series?.description ?? fact.comparisons?.find(c => c.id === chart.chart)?.description ?? (figure && 'description' in figure ? figure.description : '') ?? '';
    // A view is a reading with a plot of its own, with any reading drawn alongside it.
    const plotted = series ? plottedReadings(series) : [];
    const views = series && plotted.length > 1
      ? plotted.map(r => {
        const own = [r, alongsideOf(series, r)].flatMap(drawn => (drawn ? readingAnchors(fact, drawn.id) : []));
        return { id: r.id, label: r.label, anchors: [...own, ...formerAddresses(fact, own)] };
      })
      : undefined;
    // Each reading's observations, then its Subtleties, reading by reading, so
    // stepping through them moves through the views in order.
    const viewObservations = keys.flatMap(key => (groups.get(key) ?? []).map(o => ({ ...o, view: views && series ? plotReadingId(series, key) : undefined })));
    return {
      label: chart.label,
      chart,
      description,
      views,
      more: await renderMarkdown(keys.map(key => more.get(key) ?? '').filter(Boolean).join('\n\n'), topic.slug, options),
      anchors: [...anchors[i], ...formerAddresses(fact, [...anchors[i], ...viewObservations.map(o => `${fact.id}--${o.id}`)])],
      observations: await Promise.all(viewObservations.map(async o => {
        const heading = (await renderMarkdown(o.heading, topic.slug, options)).replace(/^<p>|<\/p>\s*$/g, '');
        return {
          id: `${fact.id}--${o.id}`,
          heading,
          label: heading.replace(/<[^>]+>/g, ''),
          html: await renderMarkdown(o.markdown, topic.slug, options),
          mark: fact.observationMarks?.[o.id],
          subtlety: o.subtlety,
          view: o.view,
          href: `${topicPath(topic.slug)}#${fact.id}--${o.id}`,
        };
      })),
    };
  }));
}

/**
 * One statement a viewpoint makes, with the quotes it rests on: a sentence of
 * a card that cites quotes, or the heading of a card made with quotes. The
 * topic's list of every quote groups them under these, so a reader sees, for
 * each quote, what we think it shows.
 */
export type QuoteClaim = {
  /** The viewpoint's id and name: what the list can be narrowed to. */
  viewpointId: string;
  viewpoint: string;
  /** The heading of the card the statement is on: the step of the argument it serves. */
  heading: string;
  /** The statement itself, as plain text: the cited sentence, or the card's heading. */
  claim: string;
  /**
   * What names the statement where a reader opens the list from it: the
   * `noteClaimKey` of each footnote in its sentence, or the card's
   * `cardClaimKey`. The list opens at the statement a reader came from.
   */
  keys: string[];
  /** Each quote it rests on, by id, with the words it rests on picked out (`citedSources`), cut to them when long. */
  quotes: Array<{ id: string; parts: QuotePart[] }>;
};

/** A passage's text as a reader sees it: links reduced to their words, emphasis dropped. */
function plainProse(markdown: string): string {
  return markdown.replace(/\[([^\]]*)\]\([^)]*\)/g, '$1').replace(/\*\*|__/g, '').replace(/^\s*[-*]\s+/gm, '');
}

/** A paragraph's sentences: split after a full stop, question or exclamation mark followed by a capital or a quotation mark. */
function sentences(text: string): string[] {
  return text.split(/(?<=[.!?][”"’)]?)\s+(?=[A-Z“"‘(])/).map(s => s.trim()).filter(Boolean);
}

/**
 * Every statement the viewpoints back with quotes, in each viewpoint's order,
 * card by card (`QuoteClaim`). A sentence citing several quotes, through one
 * phrase or several, is one statement resting on all of them.
 */
export function quoteClaims(topic: Topic): QuoteClaim[] {
  const claims = viewpointQuoteClaims(topic);
  const cited = new Set(claims.flatMap(claim => claim.quotes.map(q => q.id)));
  return [...claims, ...chartQuoteClaims(topic, cited)];
}

/** Whether a chart, opened in full, shows a list of quotes: the only charts that need `quoteClaims`. */
export function showsQuotes(fact: Fact): boolean {
  return (fact.figures ?? []).some(figure => figure.kind === 'quotes');
}

/** What the list of every quote calls the findings of the charts, in place of a viewpoint's name. */
export const CHART_CLAIMS = 'Charts';

/**
 * The quotes no viewpoint cites, under the chart findings that do: each an
 * observation's heading, which says what its quotes show, on the chart it
 * reads. A quote is shown whole, since an observation picks out no words.
 */
function chartQuoteClaims(topic: Topic, cited: ReadonlySet<string>): QuoteClaim[] {
  const byId = new Map((topic.quotes ?? []).map(q => [q.id, q]));
  const placed = new Set(cited);
  return topic.facts.filter(fact => fact.id !== QUOTES_CHART).flatMap(fact => {
    const sources = factSources(fact);
    const label = factSlides(topic.slug, fact)[0]?.label ?? fact.id;
    return [...observationsByChart(fact).values()].flat().flatMap(observation => {
      const ids = [...new Set(footnotesIn(observation.markdown, fact.id).flatMap(n => sources[n - 1]?.id ?? []))].filter(id => byId.has(id) && !placed.has(id));
      if (ids.length === 0) return [];
      ids.forEach(id => placed.add(id));
      return [{ viewpointId: '', viewpoint: CHART_CLAIMS, heading: label, claim: observation.heading, keys: [], quotes: ids.map(id => ({ id, parts: [{ text: byId.get(id)!.quote, key: false }] })) }];
    });
  });
}

function viewpointQuoteClaims(topic: Topic): QuoteClaim[] {
  const sources = citedSources(topic);
  const byId = new Map((topic.quotes ?? []).map(q => [q.id, q]));
  return topic.viewpoints.flatMap(viewpoint => viewpointWalkthrough(topic, viewpoint).steps.flatMap(step => {
    const claims: QuoteClaim[] = [];
    const add = (claim: string, key: string, quotes: QuoteClaim['quotes']) => {
      if (quotes.length === 0) return;
      const same = claims.find(c => c.claim === claim);
      const target = same ?? { viewpointId: viewpoint.id, viewpoint: viewpoint.name, heading: step.heading, claim, keys: [], quotes: [] };
      if (!target.keys.includes(key)) target.keys.push(key);
      for (const quote of quotes) if (!target.quotes.some(q => q.id === quote.id)) target.quotes.push(quote);
      if (!same) claims.push(target);
    };
    // A card made with quotes: its heading is what they show.
    if (step.cardVisual?.chart.fact.id === QUOTES_CHART) {
      const excerpts = cardExcerpts(topic, viewpoint, step);
      add(step.heading, cardClaimKey(viewpoint.id, step.heading), step.cardVisual.picked.flatMap(id => (byId.has(id) ? [{ id, parts: excerpts.get(id) ?? [{ text: byId.get(id)!.quote, key: false }] }] : [])));
    }
    for (const block of textBlocks(step.markdown)) {
      const said = sentences(plainProse(block));
      for (const { ids, phrase } of citedQuotes(block)) {
        const key = citationKey(ids, phrase);
        const quoted = sources[key] ?? [];
        const claim = viewpoint.claims?.get(key) ?? said.find(sentence => sentence.includes(phrase)) ?? phrase;
        add(claim, noteClaimKey(viewpoint.id, key), quoted.flatMap(source => (source.id ? [{ id: source.id, parts: quoteExcerpt(source.quote) }] : [])));
      }
    }
    return claims;
  }));
}
