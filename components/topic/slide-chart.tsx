import type { QuotePart } from '@/lib/content/quote-highlight';
import type { PreviewFit } from '@/lib/chart/series-chart';
import { isPreviewable, previewTarget, type PreviewSlide } from '@/lib/content/preview';
import { figureContext, quoteBrowserProps } from '@/lib/content/figure-props';
import { cardComparison, cardFigure } from '@/lib/content/card-rows';
import { CardMore } from '@/components/report/card-more';
import { CardQuotes } from '@/components/report/card-quotes';
import { factSources, seriesSourceOffset } from '@/lib/content/sources';
import { ComparisonChart } from './comparison-chart';
import { FactFigure, PreviewFigure, type FigurePage } from './fact-figures';
import { SeriesChart } from './series-chart';

/**
 * A slide's chart, through the same shared component the topic page uses. A
 * graph-like figure draws its compact preview, as a chart does; a figure set as
 * type (a table, a quote) is drawn whole, which needs `page`.
 */
export function SlideChart({ slide, fit, titleHref, page, picked, excerpts }: {
  slide: PreviewSlide;
  fit?: PreviewFit;
  titleHref?: string;
  page?: FigurePage;
  /**
   * On a slideshow card, the rows its point rests on: the quotes a card of
   * quotes shows (`CardQuotes`), by id, the events a timeline gives cards to,
   * the rows a long chart keeps (`lib/content/card-rows.ts`).
   */
  picked?: string[];
  /** On a card of quotes, what to show of each quote, by id (`cardExcerpts`). */
  excerpts?: ReadonlyMap<string, QuotePart[]>;
}) {
  const { fact, chart } = slide;
  const preview = { href: titleHref, reading: slide.reading, fit };
  const target = previewTarget(fact, chart);
  switch (target?.kind) {
    case 'series':
      return <SeriesChart factId={fact.id} chartId={chart === 'series' ? undefined : chart} series={target.series} sourceOffset={seriesSourceOffset(fact, target.index)} sources={factSources(fact)} preview={preview} />;
    case 'comparison': {
      const { chart: comparison, rows } = fit === 'card' ? cardComparison(target.comparison, picked) : { chart: target.comparison };
      // A preview draws no source line, and a comparison is a client component, so
      // the fact's sources (each with its quote) would only weigh down the page.
      return <>
        <ComparisonChart fact={{ id: fact.id }} chart={comparison} sources={[]} preview={preview} />
        {rows && <CardMore {...rows} noun="rows" />}
      </>;
    }
    case 'figure': {
      const context = figureContext(fact, page?.asOf);
      if (isPreviewable(target)) {
        const { chart: figure, rows } = fit === 'card' ? cardFigure(target.figure, picked) : { chart: target.figure };
        return <>
          <PreviewFigure figure={figure} context={context} preview={preview} picked={picked} />
          {rows && <CardMore {...rows} noun="rows" />}
        </>;
      }
      // A card shows the quotes its point rests on; the whole collection is a click away.
      if (fit === 'card' && target.figure.kind === 'quotes') {
        return <CardQuotes title={slide.label} quotes={quoteBrowserProps(target.figure, context).quotes} picked={picked} excerpts={excerpts} total={page?.quotes?.length} />;
      }
      return page ? <div className="sv-slide__figure"><FactFigure figure={target.figure} context={context} page={page} /></div> : null;
    }
    default:
      return null;
  }
}
