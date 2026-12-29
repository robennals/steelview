import type { CardVisualRef, Holder } from './viewpoint-links';
import { z } from 'zod';
import {
  sourceSchema,
  seriesSchema,
  seriesLineSchema,
  seriesPointSchema,
  seriesReadingSchema,
  seriesBreakSchema,
  seriesEventSchema,
  factSchema,
  quoteFileSchema,
  observationMarkSchema,
  viewpointFrontmatterSchema,
  cruxFrontmatterSchema,
  topicFrontmatterSchema,
  previewChartSchema,
  figureSchema,
  valueFormatSchema,
  FACT_STATUSES,
  SOURCE_STANCES,
} from './schema';

export type FactStatus = (typeof FACT_STATUSES)[number];
export type SourceStance = (typeof SOURCE_STANCES)[number];

/** Every content item is its frontmatter plus an id (its filename) and its markdown body. */
export type Item<T> = T & { id: string; body: string };

export type Source = z.infer<typeof sourceSchema>;
/** A quote file, `quotes/<id>.yaml`, under its id. */
export type TopicQuote = z.infer<typeof quoteFileSchema> & { id: string };

export type SeriesPoint = z.infer<typeof seriesPointSchema>;
export type SeriesLine = z.infer<typeof seriesLineSchema>;
export type SeriesReading = z.infer<typeof seriesReadingSchema>;
export type SeriesBreak = z.infer<typeof seriesBreakSchema>;
export type SeriesEvent = z.infer<typeof seriesEventSchema>;
export type Series = z.infer<typeof seriesSchema>;

export type Figure = z.infer<typeof figureSchema>;
export type FigureKind = Figure['kind'];
export type FigureOf<K extends FigureKind> = Extract<Figure, { kind: K }>;
/** Kinds that draw a library component, as opposed to references. */
export type ComponentFigure = Exclude<Figure, { kind: 'series' | 'comparison' | 'featured' | 'section' }>;

export function isComponentFigure(figure: Figure): figure is ComponentFigure {
  return figure.kind !== 'series' && figure.kind !== 'comparison' && figure.kind !== 'featured' && figure.kind !== 'section';
}
/** The library figure with this id on a fact, if it has one. */
export function componentFigure(fact: Pick<Fact, 'figures'>, id: string): ComponentFigure | undefined {
  return fact.figures?.filter(isComponentFigure).find(figure => figure.id === id);
}

/** A library figure's name on its tab: its title, or the heading the kinds without one are drawn under. */
export function figureLabel(figure: ComponentFigure): string {
  switch (figure.kind) {
    case 'quotes':
      return figure.question;
    case 'pullQuote':
      return `Quote: ${figure.quote.speaker}`;
    case 'claimCheck':
      return `Claim: ${figure.claim}`;
    case 'caveatList':
      return figure.heading;
    default:
      return figure.title;
  }
}
/** How a figure value is written; mirrors `ValueFormat` in components/report/types.ts. */
export type FigureValueFormat = z.infer<typeof valueFormatSchema>;

/**
 * One chart file, in the shape the renderer reads: its chart is the only entry
 * of `additionalSeries`, `comparisons` or `figures`, under the file's id.
 */
export type Fact = Item<z.infer<typeof factSchema>>;
export type ObservationMark = z.infer<typeof observationMarkSchema>;
/**
 * A viewpoint as the site reads it: its text joined with its links file
 * (`viewpoint-links.ts`), so `body` carries the citations as inline links.
 * `body` is the cards alone: the text before them is `summary`.
 */
export type Viewpoint = Item<z.infer<typeof viewpointFrontmatterSchema>> & {
  /** Shown as plain text under the name; the cards cite what it claims. */
  summary: string;
  /** Every claim the text cites as `#needed`, quoted exactly: the research queue. */
  researchNeeded?: string[];
  /** What each quote citation picks out of the quotes it names, by `citationKey` (`viewpoint-links.ts`). */
  highlights?: Map<string, Map<string, string[]>>;
  /** The stand-alone claim a quote citation gives, by `citationKey`, where it gives one. */
  claims?: Map<string, string>;
  /** Each card's graph or quotes, by heading, as the links file names it. A card without one is text. */
  visuals?: Map<string, CardVisualRef>;
  /** Where the text and its links file do not line up. */
  linkErrors?: string[];
  /** Passages the agent has not checked against their evidence as they now stand. */
  unverified?: string[];
  /** Why what it asks for is not yet checked against real holders' words, if it is not. */
  positionProblem?: string;
  /** Real people who hold it, in their own words (the links file's `position`). */
  holders?: Holder[];
};
export type Crux = Item<z.infer<typeof cruxFrontmatterSchema>>;

export type PreviewChart = z.infer<typeof previewChartSchema>;

export type Topic = Omit<z.infer<typeof topicFrontmatterSchema>, 'tags' | 'previewCharts'> & {
  /** Required in authored topic.md; optional here to ease in-memory test fixtures. */
  tags?: string[];
  /** Required in authored topic.md; optional here to ease in-memory test fixtures. */
  previewCharts?: PreviewChart[];
  slug: string;
  /** The markdown body of topic.md — the page's introduction. */
  intro: string;
  /** The charts in `charts/`: those a card, a preview or a citation uses. */
  facts: Fact[];
  /**
   * The charts in `extra-charts/`, kept valid for later use but shown nowhere
   * and cited by nothing. Optional here to ease in-memory test fixtures.
   */
  extraCharts?: Fact[];
  /** The quotes in `quotes/`: those a citation, a card or a chart in `charts/` uses. Optional here to ease in-memory test fixtures. */
  quotes?: TopicQuote[];
  /** The quotes in `extra-quotes/`, kept for later use. */
  extraQuotes?: TopicQuote[];
  viewpoints: Viewpoint[];
  cruxes: Crux[];
};

/** The kinds of item, as they appear in anchor ids: `chart-net-migration`, `quote-home-office-returns`. */
export type ItemKind = 'chart' | 'quote' | 'viewpoint' | 'crux';

export function anchorFor(kind: ItemKind, id: string): string {
  return `${kind}-${id}`;
}

/**
 * The canonical URL path of a topic. A chart has no page of its own:
 * `anchorFor('chart', …)` is only the *authoring* syntax (`[…](#chart-<id>)`),
 * and what ships is an address on this page (remarkMarkFactCitations).
 */
export function topicPath(slug: string): string {
  return `/topics/${slug}`;
}
