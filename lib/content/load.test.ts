import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { mkdtemp, mkdir, writeFile, readFile, cp, rm } from 'node:fs/promises';
import os from 'node:os';
import { loadTopic, loadDraftTopics, loadPublishedTopics, listTopicSlugs, ContentError, chartAsFact } from './load';

const FIXTURES = path.join(import.meta.dirname, '__fixtures__', 'topics');

async function tempTopicsRoot(): Promise<string> {
  const dir = await mkdtemp(path.join(os.tmpdir(), 'steelview-content-'));
  const root = path.join(dir, 'topics');
  await mkdir(root);
  return root;
}

/** Copy the example fixture into a temp root so a test can corrupt one file. */
async function fixtureCopy(): Promise<string> {
  const root = await tempTopicsRoot();
  await cp(FIXTURES, root, { recursive: true });
  return root;
}

test('loads every item in a topic', async () => {
  const topic = await loadTopic('example', FIXTURES);
  assert.equal(topic.slug, 'example');
  assert.equal(topic.title, 'Example');
  assert.equal(topic.intro, 'The introduction to the example topic.');
  // The chart its cards show, and the chart of its quotes; the rest are held in reserve.
  assert.equal(topic.facts.length, 2);
  assert.deepEqual(topic.extraCharts?.map((f) => f.id), ['beta', 'delta', 'gamma']);
  assert.equal(topic.viewpoints.length, 2);
  assert.equal(topic.cruxes.length, 1);
});

test('an item id is its filename without the extension', async () => {
  const topic = await loadTopic('example', FIXTURES);
  assert.deepEqual(
    topic.facts.map((f) => f.id),
    ['alpha', 'quotes']
  );
});

test('frontmatter and body are both loaded', async () => {
  const topic = await loadTopic('example', FIXTURES);
  const one = topic.viewpoints.find((v) => v.id === 'one');
  assert.equal(one?.name, 'One');
  assert.equal(one?.summary, 'The first viewpoint, in a line.');
  assert.equal(one?.body, '### The argument\n\n[Alpha is higher in the first group](#quote-alpha-study), which is why it matters now.');
  assert.deepEqual(one?.visuals?.get('The argument'), { cite: '#chart-alpha/first-group-higher', kind: 'comparison', title: 'Alpha by group' });
});

test('the example topic passes the publication check', async () => {
  await assert.doesNotReject(() => loadTopic('example', FIXTURES, { validateIntegrity: true }));
});

test('an item with no body loads with an empty string body', async () => {
  // Any kind may be frontmatter only; the loader must not invent a body.
  const topic = await loadTopic('example', FIXTURES);
  assert.equal(topic.cruxes.find((c) => c.id === 'timing')?.body, '');
});

test('a missing topic throws ContentError naming the slug', async () => {
  await assert.rejects(() => loadTopic('nope', FIXTURES), (e: Error) => {
    assert.ok(e instanceof ContentError);
    assert.match(e.message, /nope/);
    return true;
  });
});

test('bad frontmatter throws ContentError naming the file and the field', async () => {
  const root = await fixtureCopy();
  await writeFile(
    path.join(root, 'example', 'charts', 'alpha.md'),
    '---\nfigure:\n  kind: barChart\n  title: Alpha\n  items: oops\n---\n'
  );
  await assert.rejects(() => loadTopic('example', root), (e: Error) => {
    assert.ok(e instanceof ContentError);
    assert.match(e.message, /alpha\.md/);
    // Named where the author wrote it, not where the loader files the chart.
    assert.match(e.message, /figure\.items/);
    assert.doesNotMatch(e.message, /figures\.0/);
    return true;
  });
});

test('a viewpoint joins its text with its links file, and reports a link left in the text', async () => {
  const root = await fixtureCopy();
  const dir = path.join(root, 'example', 'viewpoints');
  await writeFile(path.join(dir, 'one.md'), '---\nname: One\ndraft: ai\n---\nLead.\n\n### A card\n\nAlpha is cited. [Beta](#quote-beta-note) is not.\n');
  await writeFile(
    path.join(dir, 'one.links.yaml'),
    'cards:\n  - heading: A card\n    citations:\n      - phrase: Alpha\n        quotes:\n          - id: alpha-study\n'
  );
  const one = (await loadTopic('example', root)).viewpoints.find((v) => v.id === 'one')!;
  assert.equal(one.draft, 'ai');
  assert.equal(one.summary, 'Lead.');
  assert.equal(one.body, '### A card\n\n[Alpha](#quote-alpha-study) is cited. [Beta](#quote-beta-note) is not.');
  assert.deepEqual(one.linkErrors, ['the text links [Beta](#quote-beta-note); citations go in one.links.yaml']);
});

test('cross-reference integrity is deferred until the publication check', async () => {
  const root = await fixtureCopy();
  const links = path.join(root, 'example', 'viewpoints', 'one.links.yaml');
  await writeFile(links, (await readFile(links, 'utf8')).replace('- id: alpha-study', '- id: ghost'));
  await assert.doesNotReject(() => loadTopic('example', root));
  await assert.rejects(() => loadTopic('example', root, { validateIntegrity: true }), (e: Error) => {
    assert.ok(e instanceof ContentError);
    assert.equal(e.message, [
      'Topic "example" has 1 problem(s):',
      '  - viewpoint one: cites quote "ghost", which is not a quote in this topic',
    ].join('\n'));
    return true;
  });
});

test('a links file that does not parse fails the load, naming the file', async () => {
  for (const text of ['cards: [unclosed\n', 'cards:\n  - heading: The argument\n    citations: not-a-list\n']) {
    const root = await fixtureCopy();
    await writeFile(path.join(root, 'example', 'viewpoints', 'one.links.yaml'), text);
    await assert.rejects(() => loadTopic('example', root), (e: Error) => {
      assert.ok(e instanceof ContentError, `${e.name}: ${e.message}`);
      assert.match(e.message, /one\.links\.yaml: /);
      return true;
    });
  }
});

test('a viewpoint with no links file loads unlinked, and only the publication check reports it', async () => {
  const root = await fixtureCopy();
  await rm(path.join(root, 'example', 'viewpoints', 'one.links.yaml'));
  const one = (await loadTopic('example', root)).viewpoints.find((v) => v.id === 'one')!;
  assert.equal(one.body, '### The argument\n\nAlpha is higher in the first group, which is why it matters now.');
  assert.equal(one.visuals?.size, 0);
  assert.deepEqual(one.linkErrors, ['card "The argument" has no entry in the links file']);
  assert.deepEqual(one.unverified, ['the summary has not been checked against its evidence', 'card "The argument" has not been checked against its evidence']);
  assert.match(one.positionProblem ?? '', /has no `position`/);
  await assert.rejects(() => loadTopic('example', root, { validateIntegrity: true }), ContentError);
});

test('a topic with no cruxes directory loads with an empty cruxes array', async () => {
  const root = await tempTopicsRoot();
  const dir = path.join(root, 'bare');
  await mkdir(path.join(dir, 'charts'), { recursive: true });
  await mkdir(path.join(dir, 'viewpoints'), { recursive: true });
  await writeFile(
    path.join(dir, 'topic.md'),
    '---\ntitle: Bare\nsubtitle: s\nlastUpdated: 2026-08-18\ntags: [Example]\nfirstPublished: 2026-08-18\npreviewCharts: [{chart: a}]\n---\nIntro.\n'
  );
  await mkdir(path.join(dir, 'quotes'), { recursive: true });
  await writeFile(path.join(dir, 'quotes', 'q.yaml'), 'quote: q\nstance: supports\ntitle: t\nurl: https://example.org/a\npublisher: p\ndate: "2024"\n');
  await writeFile(
    path.join(dir, 'charts', 'a.md'),
    '---\nsources: [q]\ncomparison:\n  title: A\n  description: A, 2024.\n  unit: count\n  valueLabel: Share\n  sources: [1]\n  items:\n    - { label: One, value: 1 }\n    - { label: Two, value: 2 }\n---\nContext for A.\n'
  );
  await writeFile(
    path.join(dir, 'viewpoints', 'v.md'),
    '---\nname: V\n---\nBody.\n'
  );
  // A topic needs at least two viewpoints.
  await writeFile(
    path.join(dir, 'viewpoints', 'v2.md'),
    '---\nname: V2\n---\nBody.\n'
  );
  const topic = await loadTopic('bare', root);
  assert.deepEqual(topic.cruxes, []);
});

test('unquoted YAML dates in a quote file normalize to strings, not Date or number', async () => {
  const root = await tempTopicsRoot();
  const dir = path.join(root, 'dates');
  await mkdir(path.join(dir, 'charts'), { recursive: true });
  await mkdir(path.join(dir, 'viewpoints'), { recursive: true });
  await writeFile(
    path.join(dir, 'topic.md'),
    '---\ntitle: Dates\nsubtitle: s\nlastUpdated: 2026-08-18\ntags: [Example]\nfirstPublished: 2026-08-18\npreviewCharts: [{chart: a}]\n---\nIntro.\n'
  );
  // Both dates are unquoted: a full date and a bare year (YAML int -> number).
  // Both must come back as strings.
  await mkdir(path.join(dir, 'quotes'), { recursive: true });
  await writeFile(path.join(dir, 'quotes', 'q.yaml'), 'quote: q\nstance: supports\ntitle: t\nurl: https://example.org/a\npublisher: p\ndate: 2024-11-28\n');
  await writeFile(path.join(dir, 'quotes', 'q2.yaml'), 'quote: q2\nstance: supports\ntitle: t2\nurl: https://example.org/a2\npublisher: p\ndate: 2024\n');
  await writeFile(
    path.join(dir, 'charts', 'a.md'),
    [
      '---',
      'sources: [q, q2]',
      'comparison:',
      '  title: A',
      '  description: A, 2024.',
      '  unit: count',
      '  valueLabel: Share',
      '  sources: [1]',
      '  items:',
      '    - { label: One, value: 1 }',
      '    - { label: Two, value: 2 }',
      '---',
      'Context for A.',
      '',
    ].join('\n')
  );
  await writeFile(
    path.join(dir, 'viewpoints', 'v.md'),
    '---\nname: V\n---\nBody.\n'
  );
  // A topic needs at least two viewpoints.
  await writeFile(
    path.join(dir, 'viewpoints', 'v2.md'),
    '---\nname: V2\n---\nBody.\n'
  );
  const topic = await loadTopic('dates', root);
  const fact = topic.facts[0];
  assert.equal(fact.sources[0].date, '2024-11-28');
  assert.equal(fact.sources[1].date, '2024');
});

test('viewpoints are built in order of name, not of id', async () => {
  const root = await fixtureCopy();
  // Renamed so the names sort the other way from the ids.
  for (const [file, name] of [
    ['one.md', 'Zed'],
    ['two.md', 'Alpha'],
  ] as const) {
    const p = path.join(root, 'example', 'viewpoints', file);
    const text = await readFile(p, 'utf8');
    await writeFile(p, text.replace(/^name: .*$/m, `name: ${name}`));
  }
  const topic = await loadTopic('example', root);
  assert.deepEqual(
    topic.viewpoints.map((v) => v.id),
    ['two', 'one']
  );
});

test('a viewpoint carrying a field the format has dropped is rejected', async () => {
  const root = await fixtureCopy();
  const p = path.join(root, 'example', 'viewpoints', 'one.md');
  const text = await readFile(p, 'utf8');
  await writeFile(p, text.replace(/^name: .*$/m, '$&\norder: 1'));
  await assert.rejects(() => loadTopic('example', root), (e: Error) => {
    assert.ok(e instanceof ContentError);
    assert.match(e.message, /one\.md/);
    assert.match(e.message, /order/);
    return true;
  });
});

test('a topic is published, newest first, once it has a firstPublished date, and a draft until then', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'steelview-'));
  const write = async (slug: string, dates: string) => {
    await mkdir(path.join(root, slug));
    await writeFile(path.join(root, slug, 'topic.md'), `---\ntitle: T\nsubtitle: s\ntags: [Example]\npreviewCharts: [{chart: a}]\n${dates}\n---\n`);
  };
  await write('a-old', 'lastUpdated: 2026-08-18\nfirstPublished: 2026-08-01');
  await write('b-new', 'lastUpdated: 2026-08-18\nfirstPublished: 2026-08-10');
  await write('c-stale-draft', 'lastUpdated: 2026-08-18');
  await write('d-fresh-draft', 'lastUpdated: 2026-08-20');
  assert.deepEqual((await loadPublishedTopics(root)).map(t => t.slug), ['b-new', 'a-old']);
  assert.deepEqual((await loadDraftTopics(root)).map(t => t.slug), ['d-fresh-draft', 'c-stale-draft']);
});

test('listTopicSlugs returns directory names, sorted', async () => {
  assert.deepEqual(await listTopicSlugs(FIXTURES), ['example']);
});

test('an unreadable item directory (e.g. a file where a directory belongs) fails the build, not silently empties the section', async () => {
  // A missing directory (ENOENT) is legal — "no cruxes" — but a file sitting
  // where `cruxes/` should be is a different, real error and must not be
  // indistinguishable from "no cruxes".
  const root = await fixtureCopy();
  await rm(path.join(root, 'example', 'cruxes'), { recursive: true });
  await writeFile(path.join(root, 'example', 'cruxes'), 'not a directory');
  await assert.rejects(() => loadTopic('example', root));
});


const QUOTE = { id: 'a-quote', stance: 'supports' as const, quote: 'q', title: 't', url: 'https://example.org/a', publisher: 'p', date: '2024' };
const QUOTES = new Map([[QUOTE.id, QUOTE]]);

test('a chart file holds exactly one chart, which takes its id from the file name', () => {
  const sources = [QUOTE.id];
  const comparison = { title: 'A', description: 'A, 2024.', unit: 'count', valueLabel: 'Share', sources: [1], items: [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }] };
  assert.deepEqual((chartAsFact({ sources, comparison }, 'a', 'a.md', QUOTES).comparisons as Array<{ id: string }>).map(c => c.id), ['a']);
  assert.throws(() => chartAsFact({ sources }, 'a', 'a.md', QUOTES), /exactly one/);
  assert.throws(() => chartAsFact({ sources, comparison, figure: { kind: 'barChart' } }, 'a', 'a.md', QUOTES), /exactly one/);
  assert.throws(() => chartAsFact({ sources, comparison: { ...comparison, id: 'b' } }, 'a', 'a.md', QUOTES), /file name/);
});

test('a report-level field left in a chart file is rejected, not ignored', () => {
  const comparison = { title: 'A', description: 'A, 2024.', unit: 'count', valueLabel: 'Share', sources: [1], items: [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }] };
  for (const field of [{ claim: 'A claim' }, { status: 'well-supported' }, { relatedFacts: ['b'] }]) {
    assert.throws(() => chartAsFact({ ...field, comparison }, 'a', 'a.md', QUOTES), ContentError);
  }
});

test('a chart names its quotes by id, and the loader reads each as the source it is', () => {
  const comparison = { title: 'A', description: 'A, 2024.', unit: 'count', valueLabel: 'Share', sources: [1], items: [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }] };
  const series = { title: 'S', description: 'S, 2020–2021.', periodLabel: 'Year', coverage: { from: '2020', to: '2021' }, source: QUOTE.id, readings: [{ id: 'r', label: 'R', unit: 'count', valueLabel: 'R', lines: [{ name: 'L', points: [{ period: '2020', value: 1 }, { period: '2021', value: 2 }] }] }] };
  // The source keeps the quote's own fields; those it does not give are left unset.
  assert.deepEqual(JSON.parse(JSON.stringify(chartAsFact({ sources: [QUOTE.id], comparison }, 'a', 'a.md', QUOTES).sources)), [QUOTE]);
  const filed = chartAsFact({ series }, 's', 's.md', QUOTES).additionalSeries as Array<{ source: unknown }>;
  assert.deepEqual(JSON.parse(JSON.stringify(filed[0].source)), QUOTE);
  assert.throws(() => chartAsFact({ sources: ['no-such-quote'], comparison }, 'a', 'a.md', QUOTES), /cites quote "no-such-quote", which is in neither quotes\/ nor extra-quotes\//);
  assert.throws(() => chartAsFact({ sources: [{ ...QUOTE }], comparison }, 'a', 'a.md', QUOTES), /list the ids of the quotes/);
});

test('the topic\'s quotes load from quotes/ and extra-quotes/, and a chart of them is added', async () => {
  const topic = await loadTopic('example', FIXTURES);
  assert.deepEqual(topic.quotes?.map(q => q.id), ['alpha-study']);
  assert.deepEqual(topic.extraQuotes?.map(q => q.id), ['beta-note', 'delta-study', 'gamma-study']);
  assert.ok(topic.facts.some(f => f.id === 'quotes'));
  assert.equal(topic.facts.find(f => f.id === 'alpha')?.sources[0].quote, 'Alpha is established. It is higher in the first group, at 60%, than in the second, at 40%.');
});

test('a quote file is strict: an unknown field fails, naming the file', async () => {
  const root = await fixtureCopy();
  const file = path.join(root, 'example', 'quotes', 'alpha-study.yaml');
  await writeFile(file, `${await readFile(file, 'utf8')}claim: not a quote field\n`);
  await assert.rejects(() => loadTopic('example', root), /alpha-study\.yaml/);
});

test('a quote citation must say what of each quote backs it, in the quote\'s own words, holding the claim\'s figures', async () => {
  const problems = async (from: string, to: string) => {
    const root = await fixtureCopy();
    const links = path.join(root, 'example', 'viewpoints', 'one.links.yaml');
    await writeFile(links, (await readFile(links, 'utf8')).replace(from, to));
    try {
      await loadTopic('example', root, { validateIntegrity: true });
      return [];
    } catch (e) {
      return (e as Error).message.split('\n').slice(1).map(line => line.replace(/^\s+- /, ''));
    }
  };
  assert.deepEqual(await problems('            highlight: "It is higher in the first group"\n', ''), [
    'viewpoint one: "Alpha is higher in the first group" names quote alpha-study with no highlight — give the words of it the claim rests on',
  ]);
  assert.deepEqual(await problems('It is higher in the first group', 'It is lower in the first group'), [
    'viewpoint one: "Alpha is higher in the first group" highlights "It is lower in the first group", which is not in quote alpha-study',
  ]);
  // The words a card of quotes picks out are held to the same rule, and only for quotes it shows.
  const visual = (highlights: string) => problems('      cite: "#chart-alpha/first-group-higher"\n      kind: comparison\n      title: Alpha by group\n', `      cite: "#quote-alpha-study"\n      kind: quotes\n      title: What the sources say\n      highlights:\n        ${highlights}\n`);
  assert.ok((await visual('alpha-study: "It is lower"')).some(e => e.endsWith("'s visual highlights \"It is lower\", which is not in quote alpha-study")));
  assert.ok((await visual('beta-note: "Beta"')).some(e => e.endsWith("'s visual highlights quote beta-note, which it does not show")));
  assert.ok(!(await visual('alpha-study: "Alpha is established."')).some(e => e.includes('visual highlights')));
  const root = await fixtureCopy();
  const dir = path.join(root, 'example', 'viewpoints');
  await writeFile(path.join(dir, 'one.md'), (await readFile(path.join(dir, 'one.md'), 'utf8')).replace('Alpha is higher in the first group', 'Alpha is higher in the first group, at 70%'));
  const links = path.join(dir, 'one.links.yaml');
  await writeFile(links, (await readFile(links, 'utf8')).replace('phrase: Alpha is higher in the first group', 'phrase: Alpha is higher in the first group, at 70%'));
  await assert.rejects(() => loadTopic('example', root, { validateIntegrity: true }), (e: Error) => e.message.includes('states 70%, which none of its highlights holds'));
});

test('a claim about data a card\'s chart draws may open that chart, at one of its observations', async () => {
  const root = await fixtureCopy();
  const links = path.join(root, 'example', 'viewpoints', 'one.links.yaml');
  const text = await readFile(links, 'utf8');
  const asChart = (observation: string) => text.replace(/        quotes:\n          - id: alpha-study\n            highlight: "It is higher in the first group"\n/, `        href: "#chart-alpha/${observation}"\n`);
  await writeFile(links, asChart('first-group-higher'));
  const topic = await loadTopic('example', root, { validateIntegrity: true });
  assert.match(topic.viewpoints.find(v => v.id === 'one')!.body, /\[Alpha is higher in the first group\]\(#chart-alpha\/first-group-higher\)/);
  await writeFile(links, asChart('no-such-observation'));
  await assert.rejects(() => loadTopic('example', root, { validateIntegrity: true }), (e: Error) => e.message.includes('cites "#chart-alpha/no-such-observation", which is not an observation of that chart'));
});
