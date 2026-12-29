import { noteClaimKey } from './claim-focus';
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { listTopicSlugs, loadTopic } from './load';
import { citedQuotes } from './markdown';
import { figureExamplesFact, figureExamplesTopic } from './__fixtures__/figure-examples';
import { PREVIEW_FIGURE_KINDS, factSlides, previewTarget, reportChartPath, resolvePreviews, slideGroups } from './preview';
import { isComponentFigure } from './types';
import type { Fact } from './types';
import { QUOTES_CHART, QUOTES_TITLE, quotesChart } from './quotes';
import { topicQuotes } from './figure-props';
import { CARD_WORD_LIMIT, cardVisualErrors, chartMore, chartSteps, citationKey, citedSources, longCardWarnings, observationGroups, observationsByChart, quoteClaims, CHART_CLAIMS, renderFeaturedCharts, renderWalkthroughs, repeatedCardVisualErrors, longParagraphErrors, PARAGRAPH_WORD_LIMIT, slideCitations, viewpointWalkthrough } from './walkthrough';

test('resolvePreviews returns the UK slides in authored order, each linked to its chart on the topic page', async () => {
  const slides = resolvePreviews(await loadTopic('uk-immigration'));
  assert.deepEqual(slides.map(s => `${s.fact.id}/${s.chart}`), [
    'uk-migration/uk-migration',
    'lifetime-by-route/lifetime-by-route',
    'care-worker-pay/care-worker-pay',
    'settled-and-on-a-path/settled-and-on-a-path',
  ]);
  assert.equal(slides[0].label, slides[0].fact.additionalSeries![0].title);
  assert.equal(slides[0].reading, 'share-of-population');
  assert.equal(slides[0].href, '/topics/uk-immigration#uk-migration--chart-uk-migration');
});

test('a home-page slide leads to its chart on the topic page, at an address its full version answers to', async () => {
  const topic = await loadTopic('uk-immigration');
  const [slide] = resolvePreviews(topic);
  const path = reportChartPath(topic.slug, slide);
  // The slide names a reading, so the address is that reading's, not the series' first.
  assert.equal(path, '/topics/uk-immigration#uk-migration--chart-share-of-population');
  const steps = (await renderFeaturedCharts(topic)).get(slide.fact.id)!;
  assert.ok(steps.some(step => step.anchors.includes(path.split('#')[1])));
});

test('each preview slide has its own label', async () => {
  const slides = resolvePreviews(await loadTopic('uk-asylum'));
  assert.equal(new Set(slides.map(s => s.label)).size, slides.length);
});

test('a card names its chart, which picks out what every observation it names marks', () => {
  const fact = figureExamplesFact();
  const body = `${fact.body}\n\n## Observations {#${fact.id}--observations-wa-by-race}\n\n### One {#${fact.id}--one}\n\nOne.\n\n### Two {#${fact.id}--two}\n\nTwo.`;
  const marked = { ...fact, body, observationMarks: { ...fact.observationMarks, one: { rows: ['A'] }, two: { rows: ['B', 'A'] } } };
  const topic = figureExamplesTopic(marked);
  const card = (cite: string) => viewpointWalkthrough(topic, { ...topic.viewpoints[0], body: '### A step\n\nIt.', visuals: new Map([['A step', { cite, kind: 'barChart', title: 't' }]]) }).steps[0].cardVisual;
  assert.equal(card(`#chart-${fact.id}/one,two`)?.chart.chart, 'wa-by-race');
  assert.deepEqual(card(`#chart-${fact.id}/one,two`)?.picked, ['A', 'B']);
  assert.deepEqual(card(`#chart-${fact.id}/one`)?.picked, ['A']);
  assert.equal(card(`#chart-${fact.id}/no-such-observation`), undefined);
});

test('a card of quotes is the topic\'s chart of quotes, showing the quotes it names, headed with their question', () => {
  const quote = (id: string, question?: string) => ({ id, stance: 'supports' as const, quote: `Words of ${id}.`, title: 't', url: `https://example.org/${id}`, publisher: 'p', date: '2024', question });
  const quotes = [quote('a', 'Is it so?'), quote('b', 'Is it so?'), quote('c')];
  const base = figureExamplesTopic();
  const topic = { ...base, quotes, facts: [...base.facts, quotesChart(quotes)] };
  const card = (cite: string) => viewpointWalkthrough(topic, { ...topic.viewpoints[0], body: '### A step\n\nIt.', visuals: new Map([['A step', { cite, kind: 'quotes', title: 't' }]]) }).steps[0].cardVisual;
  assert.equal(card('#quote-a,b')?.chart.fact.id, QUOTES_CHART);
  assert.deepEqual(card('#quote-a,b')?.picked, ['a', 'b']);
  assert.equal(card('#quote-a,b')?.chart.label, 'Is it so?');
  // Quotes that answer no one question are headed with the chart's own title.
  assert.equal(card('#quote-a,c')?.chart.label, QUOTES_TITLE);
});

test('a data step answers to its chart\'s address and to each anchor its figure replaced, so a viewpoint opens on it', async () => {
  const topic = figureExamplesTopic();
  const steps = await chartSteps(topic, topic.facts[0], factSlides(topic.slug, topic.facts[0]));
  const step = steps.find(s => s.chart?.chart === 'federal-laws')!;
  assert.deepEqual(step.anchors, [
    'figure-examples--chart-federal-laws',
    'figure-examples--chart-federal-laws-methodology',
    'figure-examples--viz-federal-laws',
    'figure-examples--observations-federal-laws',
    'figure-examples--subtleties-federal-laws',
    'figure-examples--federal-laws-list',
  ]);
});

test('a series with several readings is one slide, which every reading\'s addresses open', async () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  const reading = (label: string, id: string) => ({ ...fact.series!.readings[0], id, label });
  const two = { ...fact, series: { ...fact.series!, readings: [reading('One', 'one'), reading('Two', 'two')] }, movedAnchors: { 'chart-old': 'two' } };
  const steps = (await chartSteps(topic, two, factSlides(topic.slug, two))).filter(s => s.chart.chart === 'series');
  assert.equal(steps.length, 1);
  const [step] = steps;
  // Each view knows its own addresses, an old one moved to it included, so a link to one opens that view.
  const address = (...anchors: string[]) => anchors.map(anchor => `${fact.id}--${anchor}`);
  assert.deepEqual(step.views, [
    { id: 'one', label: 'One', anchors: address('chart-one', 'observations-one', 'subtleties-one') },
    { id: 'two', label: 'Two', anchors: address('chart-two', 'observations-two', 'subtleties-two', 'chart-old') },
  ]);
  for (const anchor of ['chart-series', 'viz-series', 'chart-one', 'chart-two', 'observations-two', 'subtleties-two']) {
    assert.ok(step.anchors.includes(`${fact.id}--${anchor}`), anchor);
  }
});

test('each observation on a series with several readings names the reading it is about, in reading order', async () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  const reading = (label: string, id: string) => ({ ...fact.series!.readings[0], id, label });
  const body = [
    '## Observations {#report--observations-two}', '', '### About two {#report--about-two}', '', 'Two.', '',
    '## Observations {#report--observations-one}', '', '### About one {#report--about-one}', '', 'One.',
  ].join('\n');
  const two = { ...fact, id: 'report', body, figures: undefined, series: { ...fact.series!, readings: [reading('One', 'one'), reading('Two', 'two')] } };
  const [step] = await chartSteps(topic, two, factSlides(topic.slug, two));
  assert.deepEqual(step.observations.map(o => [o.id, o.view]), [['report--about-one', 'one'], ['report--about-two', 'two']]);
});

test('an observation read beside its chart leaves out its footnotes, which the chart\'s sources row carries', async () => {
  const topic = await loadTopic('uk-immigration');
  const fact = topic.facts.find(f => f.id === 'uk-migration')!;
  const html = (await chartSteps(topic, fact, factSlides(topic.slug, fact))).flatMap(s => s.observations).map(o => o.html).join('');
  assert.ok(html.length > 0);
  assert.doesNotMatch(html, /#source-/);
});

test('a chart\'s Subtleties step after its observations, whichever the body lists first', async () => {
  const body = [
    '## Subtleties {#report--subtleties-people}', '', '### A qualification {#report--qualification}', '', 'Why.', '',
    '## Observations {#report--observations-people}', '', '### A finding {#report--finding-one}', '', 'What.',
  ].join('\n');
  const fact = { ...figureExamplesFact(), id: 'report', body };
  assert.deepEqual(observationsByChart(fact).get('people')?.map(o => [o.id, o.subtlety]), [['finding-one', false], ['qualification', true]]);
  assert.equal(observationGroups(fact).get('qualification'), 'people');
});

test('a chart\'s More text is filed under its chart, and an anchor moved to a chart opens it', async () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  const body = `${fact.body}\n\n## More {#${fact.id}--more-federal-laws}\n\nWhat is counted. [1](#source-${fact.id}-1)`;
  const moved = { ...fact, body, movedAnchors: { 'old-section': 'federal-laws' } };
  const steps = await chartSteps(topic, moved, factSlides(topic.slug, moved));
  const step = steps.find(s => s.chart?.chart === 'federal-laws')!;
  assert.match(step.more, /What is counted\./);
  assert.ok(step.anchors.includes(`${fact.id}--old-section`));
  assert.equal(chartMore({ body }).size, 1);
});

test('a chart split out of a report still opens at the addresses it had there', async () => {
  const topic = await loadTopic('uk-asylum');
  const chart = [...topic.facts, ...topic.extraCharts!].find(f => f.id === 'refused-cohorts')!;
  assert.equal(chart.formerly, 'removals-and-what-stops-them/refused-cohorts');
  const [step] = await chartSteps(topic, chart, factSlides(topic.slug, chart));
  // Its own address, a reading's, and an observation's, each under the report's id.
  for (const address of ['chart-refused-cohorts', 'chart-cohort-share', 'not-recorded-leaving']) {
    assert.ok(step.anchors.includes(`removals-and-what-stops-them--${address}`), address);
  }
  // A main series is renamed from `series`: its old address names it so.
  const main = [...topic.facts, ...topic.extraCharts!].find(f => f.formerly === 'removals-and-what-stops-them/series')!;
  const [mainStep] = await chartSteps(topic, main, factSlides(topic.slug, main));
  assert.ok(mainStep.anchors.includes('removals-and-what-stops-them--chart-series'));
});

test('a chart\'s sources are what it draws and what its text cites', () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  const slides = factSlides(topic.slug, fact);
  const last = slides.at(-1)!;
  const [key] = slideGroups(fact, last);
  const body = `## Subtleties {#${fact.id}--subtleties-${key}}\n\n### A catch {#${fact.id}--catch}\n\nWhy. [1](#source-${fact.id}-1)\n\n## More {#${fact.id}--more-${key}}\n\nMore. [2](#source-${fact.id}-2)`;
  const cited = slideCitations({ ...fact, body }, last);
  assert.ok(cited.includes(1) && cited.includes(2));
  assert.equal(new Set(cited).size, cited.length);
});

test('an observation\'s heading is rendered, not shown as markdown', async () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  fact.body = fact.body.replace('### The record is mostly older law', '### The record is *mostly* older law');
  const headings = (await chartSteps(topic, fact, factSlides(topic.slug, fact))).flatMap(s => s.observations).map(o => o.heading);
  assert.ok(headings.includes('The record is <em>mostly</em> older law'), headings.join('\n'));
});

test('every card\'s graph opens in full over its topic page, at the finding its line cites', async () => {
  for (const slug of await listTopicSlugs()) {
    const topic = await loadTopic(slug);
    const featured = await renderFeaturedCharts(topic);
    for (const [viewpoint, { steps }] of await renderWalkthroughs(topic)) {
      for (const { heading, cardVisual } of steps) {
        if (!cardVisual) continue;
        const { fact, observation } = cardVisual.panel;
        const addresses = (featured.get(fact) ?? []).flatMap(step => [...step.anchors, ...step.observations.map(o => o.id), ...(step.views ?? []).flatMap(v => v.anchors)]);
        assert.ok(addresses.includes(observation), `${slug}/${viewpoint}: "${heading}" opens ${observation}, which no featured chart answers to`);
      }
    }
  }
});

test('a card\'s claims carry footnote markers, not links, and its graph opens in full at the finding its links name', async () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  // The card is made with a bar chart, at one of its findings; its claims cite two quotes.
  const first = 'before-controls';
  assert.equal(observationGroups(fact).get(first), 'wa-by-race');
  const [one, two] = fact.sources.slice(0, 2).map((source, i) => ({ ...source, id: `quote-${i + 1}` }));
  topic.quotes = [one, two];
  const viewpoint = topic.viewpoints[0];
  const body = `### A step\n\n[This](#quote-${one.id}) and [that](#quote-${two.id}).\n\n[that](#quote-${two.id}).`;
  const visuals = new Map([['A step', { cite: `#chart-${fact.id}/${first}`, kind: '', title: '' }]]);
  const [step] = (await renderWalkthroughs({ ...topic, viewpoints: [{ ...viewpoint, body, visuals }] })).get(viewpoint.id)!.steps;
  // One number per claim across the card: the same words citing the same quotes are marked 2 again.
  assert.match(step.reasoningHtml, /^This<a [^>]*data-sources="[^"]+"[^>]*>1<\/a> and that<a [^>]*>2<\/a>\.$/);
  assert.match(step.evidenceHtml, /^<p>that<a [^>]*data-sources="[^"]+"[^>]*>2<\/a>\.<\/p>$/);
  assert.doesNotMatch(step.reasoningHtml + step.evidenceHtml, /sv-cite/);
  // A card made with a graph shows its whole section, every paragraph, above the graph.
  assert.match(step.html, /^<p>This<a [^>]*>1<\/a> and that<a [^>]*>2<\/a>\.<\/p>\s*<p>that<a [^>]*>2<\/a>\.<\/p>$/);
  assert.deepEqual(step.cardVisual?.panel, { fact: fact.id, observation: `${fact.id}--${first}` });
});

/** One figure of the fixture as a chart file holds it: alone, under its own id. */
function chartFact(id: string): Fact {
  const fixture = figureExamplesFact();
  return { ...fixture, id, series: undefined, comparisons: undefined, figures: fixture.figures!.filter(f => isComponentFigure(f) && f.id === id) };
}

test('resolvePreviews resolves figure ids to the figure, its title and its DOM id on the topic page', () => {
  const topic = figureExamplesTopic(chartFact('wa-by-race'));
  topic.facts.push(chartFact('postal-voting'));
  topic.previewCharts = [{ chart: 'wa-by-race' }, { chart: 'postal-voting' }];
  const slides = resolvePreviews(topic);
  assert.deepEqual(slides.map(s => s.label), [
    'Mail ballots rejected in Washington, by race, 2020',
    'Who may vote by post from inside the country, 2025',
  ]);
  assert.equal(slides[0].href, '/topics/figure-examples#wa-by-race--chart-wa-by-race');
});

test('resolvePreviews drops a text figure, which the validator reports', () => {
  const fixture = figureExamplesFact();
  const senate = { ...fixture, id: 'senate-votes', figures: undefined, comparisons: fixture.comparisons!.filter(c => c.id === 'senate-votes') };
  const topic = figureExamplesTopic(chartFact('federal-laws'));
  topic.facts.push(senate);
  topic.previewCharts = [{ chart: 'federal-laws' }, { chart: 'senate-votes' }];
  assert.deepEqual(resolvePreviews(topic).map(s => s.chart), ['senate-votes']);
});

test('previewTarget finds the series, comparisons and component figures, and nothing else', () => {
  const fact = figureExamplesFact();
  assert.equal(previewTarget(fact, 'series')?.kind, 'series');
  assert.equal(previewTarget(fact, 'senate-votes')?.kind, 'comparison');
  assert.equal(previewTarget(fact, 'court-record')?.kind, 'figure');
  assert.equal(previewTarget(fact, 'freedom-to-vote-act-provisions'), undefined);
  assert.equal(previewTarget(fact, 'nope'), undefined);
});

test('every previewable kind has an example in the figure fixture', () => {
  const kinds = new Set(figureExamplesFact().figures!.map(f => f.kind));
  for (const kind of PREVIEW_FIGURE_KINDS) assert.ok(kinds.has(kind), kind);
});

test('a slideshow viewpoint may not show one graph on two cards', async () => {
  const topic = await loadTopic('uk-asylum');
  assert.deepEqual(repeatedCardVisualErrors(topic), [], 'the published viewpoints show each graph once');
  const cite = '[The queue has moved to appeals](#chart-waiting-for-an-asylum-decision-or-appeal/queue-moved-to-appeals).';
  const visual = { cite: '#chart-waiting-for-an-asylum-decision-or-appeal/queue-moved-to-appeals', kind: '', title: '' };
  const visuals = new Map([['First point', visual], ['Second point', visual]]);
  const viewpoint = { ...topic.viewpoints[0], body: `Lead.\n\n### First point\n\n${cite}\n\n### Second point\n\n${cite}\n`, visuals };
  const errors = repeatedCardVisualErrors({ ...topic, viewpoints: [viewpoint] });
  assert.equal(errors.length, 1);
  assert.match(errors[0], /"Second point" shows the same evidence as "First point"/);
});

test('two cards of quotes show the one chart of quotes, and repeat each other only if they show the same quotes', async () => {
  const topic = await loadTopic('us-iran-war');
  const [a, b] = topic.quotes!;
  const card = (cite: string) => ({ cite, kind: 'quotes', title: '' });
  const errors = (first: string, second: string) => repeatedCardVisualErrors({ ...topic, viewpoints: [{ ...topic.viewpoints[0], body: 'Lead.\n\n### First point\n\nOne.\n\n### Second point\n\nTwo.\n', visuals: new Map([['First point', card(first)], ['Second point', card(second)]]) }] });
  assert.deepEqual(errors(`#quote-${a.id}`, `#quote-${b.id}`), []);
  assert.equal(errors(`#quote-${a.id},${b.id}`, `#quote-${b.id},${a.id}`).length, 1);
});

test('the topic\'s quotes are one chart: each quote under its file\'s id, narrowed by its question', () => {
  const quote = (id: string, over: object = {}) => ({ id, stance: 'supports' as const, quote: `Words of ${id}.`, title: `Title ${id}`, url: `https://example.org/${id}`, publisher: 'Publisher', date: '2024', ...over });
  const chart = quotesChart([quote('a', { question: 'Is it so?', speaker: 'A minister', position: 'Government' }), quote('b', { position: 'Opposition' })]);
  assert.equal(chart.id, QUOTES_CHART);
  assert.deepEqual(chart.figures?.map(f => f.kind), ['quotes']);
  const quotes = topicQuotes([chart]);
  assert.deepEqual(quotes.map(q => q.id), ['a', 'b']);
  // A quote with no speaker is its publisher's words, said in the publication it is from.
  assert.deepEqual(quotes.map(q => [q.speaker, q.context, q.position]), [['A minister', 'Title a', 'Government'], ['Publisher', 'Title b', 'Opposition']]);
  assert.deepEqual(quotes.map(q => q.tags), [['Is it so?'], []]);
});

test('no paragraph or bullet of a viewpoint, its summary included, runs past the paragraph limit', async () => {
  const topic = await loadTopic('uk-asylum');
  const words = (n: number) => `[The queue has moved](#chart-x/y) ${'word '.repeat(n - 4)}`.trim();
  const errors = (summary: string, body: string) => longParagraphErrors({ ...topic, viewpoints: [{ ...topic.viewpoints[0], summary, body, visuals: new Map() }] });
  const fits = words(PARAGRAPH_WORD_LIMIT);
  assert.deepEqual(errors('Lead.', `### A step\n\n${fits}\n\n${fits}\n\n- **A point** ${words(PARAGRAPH_WORD_LIMIT - 2)}\n- ${fits}\n`), [], 'paragraphs and bullets are counted one by one, link targets not at all');
  const over = words(PARAGRAPH_WORD_LIMIT + 1);
  assert.equal(errors('Lead.', `### A step\n\n${fits}\n\n- ${fits}\n- ${over}\n`).length, 1);
  assert.match(errors(over, '### A step\n\nShort.')[0], new RegExp(`the summary has a paragraph of ${PARAGRAPH_WORD_LIMIT + 1} words`));
});

test('a card made with a graph is warned past the word limit, counting link text but not targets; a card of text is not', async () => {
  const topic = await loadTopic('uk-asylum');
  const cite = '#chart-waiting-for-an-asylum-decision-or-appeal/queue-moved-to-appeals';
  const visuals = new Map([['With a graph', { cite, kind: '', title: '' }]]);
  const card = (words: number) => `[The queue has moved](${cite}) ${'word '.repeat(words - 4)}`.trim();
  const viewpoint = (body: string) => ({ ...topic.viewpoints[0], body, visuals });
  const warnings = (body: string) => longCardWarnings({ ...topic, viewpoints: [viewpoint(body)] });
  assert.deepEqual(warnings(`Lead.\n\n### With a graph\n\n${card(CARD_WORD_LIMIT)}\n`), []);
  const over = warnings(`Lead.\n\n### With a graph\n\n${card(CARD_WORD_LIMIT + 1)}\n`);
  assert.equal(over.length, 1);
  assert.match(over[0], new RegExp(`"With a graph" runs to ${CARD_WORD_LIMIT + 1} words`));
  assert.deepEqual(warnings(`Lead.\n\n### With a graph\n\n- ${card(CARD_WORD_LIMIT / 2)}\n- ${card(CARD_WORD_LIMIT / 2)}\n`), [], 'a bullet\'s marker is not a word');
  assert.deepEqual(warnings(`Lead.\n\n### With a graph\n\n${card(10)}\n\n### Of text\n\n${'word '.repeat(200)}\n`), []);
});

test('a card that names two findings about one timeline picks out the events of both', () => {
  const topic = figureExamplesTopic();
  const fact = topic.facts[0];
  fact.body += '\n\n## Observations {#figure-examples--observations-court-record}\n\n### Assadi {#figure-examples--assadi}\n\nA.\n\n### Shakeri {#figure-examples--shakeri}\n\nS.';
  fact.observationMarks = { ...fact.observationMarks, assadi: { rows: ['Assadi convicted in Antwerp'] }, shakeri: { rows: ['Shakeri charged in New York'] } };
  const visuals = new Map([['A step', { cite: '#chart-figure-examples/assadi,shakeri', kind: 'timeline', title: '' }]]);
  const viewpoint = { ...topic.viewpoints[0], body: '### A step\n\nAssadi and Shakeri.', visuals };
  const [step] = viewpointWalkthrough(topic, viewpoint).steps;
  assert.equal(step.cardVisual?.chart.chart, 'court-record');
  assert.deepEqual(step.cardVisual?.picked, ['Assadi convicted in Antwerp', 'Shakeri charged in New York']);
});

test('a card\'s visual in its links file must be a graph or quotes, of the kind and title it says', () => {
  const topic = figureExamplesTopic();
  const named = (cite: string, kind: string, title: string) => {
    const viewpoint = { ...topic.viewpoints[0], body: '### A step\n\nText.', visuals: new Map([['A step', { cite, kind, title }]]) };
    return cardVisualErrors({ ...topic, viewpoints: [viewpoint] });
  };
  const title = 'Mail ballots rejected in Washington, by race, 2020';
  assert.deepEqual(named('#chart-figure-examples/chart-wa-by-race', 'barChart', title), []);
  assert.deepEqual(named('#chart-figure-examples/before-controls', 'barChart', title), [], 'an observation names the chart it is about');
  assert.deepEqual(named('#chart-figure-examples/chart-wa-by-race', 'series', 'Another title'), [
    'viewpoint one: "A step"\'s visual is a barChart, but its links file says series',
    `viewpoint one: "A step"'s visual is titled "${title}", but its links file says "Another title"`,
  ]);
  assert.deepEqual(named('#chart-figure-examples/older-law', 'dataTable', 'Federal laws'), [
    'viewpoint one: "A step" names visual #chart-figure-examples/older-law, which is a table or text figure, not a graph or quotes',
  ]);
  assert.deepEqual(named('#chart-figure-examples/nothing-here', 'barChart', title), [
    'viewpoint one: "A step" names visual #chart-figure-examples/nothing-here, which is no chart',
  ]);
});

test('the list of every quote groups each under the sentence that cites it, then the chart findings that cite the rest', async () => {
  const topic = await loadTopic('uk-asylum');
  const quote = (id: string, words: string) => ({ id, stance: 'supports' as const, quote: words, title: 't', url: `https://example.org/${id}`, publisher: 'p', date: '2026' });
  const quotes = [quote('a', 'Nothing here. Arrivals rose to 46,000 in 2026. Nothing there either.'), quote('b', 'Most came by boat.'), quote('c', 'Nobody cites this.')];
  const body = '### Arrivals rose\n\nIn 2026 [arrivals rose to 46,000](#quote-a), and [most came by boat](#quote-b). Another sentence follows.\n\n- **A bullet.** It [cites a again](#quote-a) here.';
  const viewpoint = { ...topic.viewpoints[0], body, visuals: new Map() };
  const claims = quoteClaims({ ...topic, quotes, viewpoints: [viewpoint], facts: topic.facts.filter(f => f.id === 'quotes') });
  // One sentence citing two quotes is one statement resting on both; a sentence elsewhere citing one again is its own.
  assert.deepEqual(claims.map(c => [c.claim, c.quotes.map(q => q.id)]), [
    ['In 2026 arrivals rose to 46,000, and most came by boat.', ['a', 'b']],
    ['It cites a again here.', ['a']],
  ]);
  assert.equal(claims[0].viewpoint, viewpoint.name);
  assert.equal(claims[0].heading, 'Arrivals rose');
  // A statement is named by each footnote in it, the key its pop-up opens the list at.
  assert.deepEqual(claims[0].keys, [noteClaimKey(viewpoint.id, citationKey(['a'], 'arrivals rose to 46,000')), noteClaimKey(viewpoint.id, citationKey(['b'], 'most came by boat'))]);
  // The words each claim rests on are picked out.
  assert.ok(claims[0].quotes[0].parts.some(part => part.key));
  // A citation that says its claim on its own is listed under that, not under its sentence, which leans on the one before.
  const standalone = 'In 2026, 46,000 people crossed the Channel in small boats.';
  const own = quoteClaims({ ...topic, quotes, viewpoints: [{ ...viewpoint, claims: new Map([[citationKey(['a'], 'cites a again'), standalone]]) }], facts: topic.facts.filter(f => f.id === 'quotes') });
  assert.deepEqual(own.map(c => c.claim), ['In 2026 arrivals rose to 46,000, and most came by boat.', standalone]);
  // On the real topic, every quote some chart finding cites, and no viewpoint does, is under that finding.
  const real = quoteClaims(topic);
  const byViewpoint = new Set(real.filter(c => c.viewpoint !== CHART_CLAIMS).flatMap(c => c.quotes.map(q => q.id)));
  for (const claim of real.filter(c => c.viewpoint === CHART_CLAIMS)) {
    for (const { id } of claim.quotes) assert.ok(!byViewpoint.has(id), `${id} is shown under a viewpoint's statement already`);
  }
});

test('a cited claim\'s pop-up holds the quotes it names, each whole, picked out where it says what the claim says', async () => {
  const topic = await loadTopic('uk-asylum');
  const sources = citedSources(topic);
  // Every claim the viewpoints cite has its quotes behind it, in the order it names them.
  for (const { ids, phrase } of topic.viewpoints.flatMap(v => citedQuotes(v.body))) {
    assert.deepEqual(sources[citationKey(ids, phrase)]?.map(q => q.id), ids, phrase);
  }
  const quote = { id: 'q', stance: 'supports' as const, quote: 'Nothing here. Arrivals rose to 46,000 in 2026. Nothing there either.', title: 't', url: 'https://example.org/q', publisher: 'p', date: '2026' };
  const viewpoint = { ...topic.viewpoints[0], body: '### A step\n\n[arrivals rose to 46,000](#quote-q).' };
  const [quoted] = citedSources({ ...topic, quotes: [quote], viewpoints: [viewpoint] })[citationKey(['q'], 'arrivals rose to 46,000')];
  // The quote is the source's own, whole: its runs join back into it, and the sentence with the claim's figure is picked out.
  assert.equal(quoted.quote.map(part => part.text).join(''), quote.quote);
  assert.deepEqual(quoted.quote.filter(part => part.key).map(part => part.text.trim()), ['Arrivals rose to 46,000 in 2026.']);
  assert.deepEqual(Object.keys(quoted).sort(), ['date', 'id', 'publisher', 'quote', 'title', 'url']);
});
