import { test } from 'node:test';
import assert from 'node:assert/strict';
import path from 'node:path';
import { mkdtemp, mkdir, writeFile, readFile, cp, rm } from 'node:fs/promises';
import os from 'node:os';
import { loadTopic, listTopicSlugs, ContentError, chartAsFact } from './load';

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
  assert.equal(topic.facts.length, 3);
  assert.deepEqual(topic.extraCharts?.map((f) => f.id), ['delta']);
  assert.equal(topic.viewpoints.length, 2);
  assert.equal(topic.cruxes.length, 1);
});

test('an item id is its filename without the extension', async () => {
  const topic = await loadTopic('example', FIXTURES);
  assert.deepEqual(
    topic.facts.map((f) => f.id),
    ['alpha', 'beta', 'gamma']
  );
});

test('frontmatter and body are both loaded', async () => {
  const topic = await loadTopic('example', FIXTURES);
  const one = topic.viewpoints.find((v) => v.id === 'one');
  assert.equal(one?.name, 'One');
  assert.equal(one?.citesFacts, undefined);
  assert.equal(one?.summary, 'The first viewpoint, in a line.');
  assert.equal(one?.body, '### The argument\n\nThe full argument for viewpoint one.');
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
  await writeFile(path.join(dir, 'one.md'), '---\nname: One\ndraft: ai\n---\nLead.\n\n### A card\n\nAlpha is cited. [Beta](#chart-beta/definition) is not.\n');
  await writeFile(
    path.join(dir, 'one.links.yaml'),
    'cards:\n  - heading: A card\n    citations:\n      - phrase: Alpha\n        href: "#chart-alpha/stable"\n'
  );
  const one = (await loadTopic('example', root)).viewpoints.find((v) => v.id === 'one')!;
  assert.equal(one.draft, 'ai');
  assert.equal(one.summary, 'Lead.');
  assert.equal(one.body, '### A card\n\n[Alpha](#chart-alpha/stable) is cited. [Beta](#chart-beta/definition) is not.');
  assert.deepEqual(one.linkErrors, ['the text links [Beta](#chart-beta/definition); citations go in one.links.yaml']);
});

test('cross-reference integrity is deferred until the publication check', async () => {
  const root = await fixtureCopy();
  await writeFile(
    path.join(root, 'example', 'viewpoints', 'one.md'),
    '---\nname: One\n---\n[Claim](#chart-ghost).\n'
  );
  await assert.doesNotReject(() => loadTopic('example', root));
  await assert.rejects(() => loadTopic('example', root, { validateIntegrity: true }), (e: Error) => {
    assert.ok(e instanceof ContentError);
    assert.match(e.message, /ghost/);
    return true;
  });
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
  await writeFile(
    path.join(dir, 'charts', 'a.md'),
    '---\nsources:\n  - stance: supports\n    quote: q\n    title: t\n    url: https://example.org/a\n    publisher: p\n    date: "2024"\ncomparison:\n  title: A\n  description: A, 2024.\n  unit: count\n  valueLabel: Share\n  sources: [1]\n  items:\n    - { label: One, value: 1 }\n    - { label: Two, value: 2 }\n---\nContext for A.\n'
  );
  await writeFile(
    path.join(dir, 'viewpoints', 'v.md'),
    '---\nname: V\nacknowledges: [a]\n---\nBody.\n'
  );
  // Rule 9 needs at least two viewpoints.
  await writeFile(
    path.join(dir, 'viewpoints', 'v2.md'),
    '---\nname: V2\nacknowledges: [a]\n---\nBody.\n'
  );
  const topic = await loadTopic('bare', root);
  assert.deepEqual(topic.cruxes, []);
});

test('unquoted YAML dates in source frontmatter normalize to strings, not Date or number', async () => {
  const root = await tempTopicsRoot();
  const dir = path.join(root, 'dates');
  await mkdir(path.join(dir, 'charts'), { recursive: true });
  await mkdir(path.join(dir, 'viewpoints'), { recursive: true });
  await writeFile(
    path.join(dir, 'topic.md'),
    '---\ntitle: Dates\nsubtitle: s\nlastUpdated: 2026-08-18\ntags: [Example]\nfirstPublished: 2026-08-18\npreviewCharts: [{chart: a}]\n---\nIntro.\n'
  );
  // Both dates are unquoted: a full date (YAML timestamp -> Date) and a bare
  // year (YAML int -> number). Both must come back as strings.
  await writeFile(
    path.join(dir, 'charts', 'a.md'),
    [
      '---',
      'sources:',
      '  - stance: supports',
      '    quote: q',
      '    title: t',
      '    url: https://example.org/a',
      '    publisher: p',
      '    date: 2024-11-28',
      '  - stance: supports',
      '    quote: q2',
      '    title: t2',
      '    url: https://example.org/a2',
      '    publisher: p',
      '    date: 2024',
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
    '---\nname: V\nacknowledges: [a]\n---\nBody.\n'
  );
  // Rule 9 needs at least two viewpoints.
  await writeFile(
    path.join(dir, 'viewpoints', 'v2.md'),
    '---\nname: V2\nacknowledges: [a]\n---\nBody.\n'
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


test('a chart file holds exactly one chart, which takes its id from the file name', () => {
  const sources = [{ stance: 'supports', quote: 'q', title: 't', url: 'https://example.org/a', publisher: 'p', date: '2024' }];
  const comparison = { title: 'A', description: 'A, 2024.', unit: 'count', valueLabel: 'Share', sources: [1], items: [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }] };
  assert.deepEqual((chartAsFact({ sources, comparison }, 'a', 'a.md').comparisons as Array<{ id: string }>).map(c => c.id), ['a']);
  assert.throws(() => chartAsFact({ sources }, 'a', 'a.md'), /exactly one/);
  assert.throws(() => chartAsFact({ sources, comparison, figure: { kind: 'barChart' } }, 'a', 'a.md'), /exactly one/);
  assert.throws(() => chartAsFact({ sources, comparison: { ...comparison, id: 'b' } }, 'a', 'a.md'), /file name/);
});

test('a report-level field left in a chart file is rejected, not ignored', () => {
  const comparison = { title: 'A', description: 'A, 2024.', unit: 'count', valueLabel: 'Share', sources: [1], items: [{ label: 'One', value: 1 }, { label: 'Two', value: 2 }] };
  for (const field of [{ claim: 'A claim' }, { status: 'well-supported' }, { relatedFacts: ['b'] }]) {
    assert.throws(() => chartAsFact({ ...field, comparison }, 'a', 'a.md'), ContentError);
  }
});
