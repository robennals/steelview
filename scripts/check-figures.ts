/**
 * The figures audit.
 *
 * The project's rule is "nothing is presented as a fact without a quoted
 * source". `lib/content/validate.ts` enforces that for the *structured* part
 * of a fact — every fact carries sources. But a number asserted in prose is
 * presented as a fact just as firmly as one in a `claim` field, and prose is
 * exactly where an unsourced figure hides: a viewpoint that says "the bill ran
 * to £15.3 billion" is making a factual assertion nobody validated.
 *
 * So this script reads the markdown **bodies** of every content item and
 * checks that every money, percentage or thousands figure in them also appears
 * inside a `quote` the item is entitled to lean on. A figure with no such
 * quote is an error and fails the build.
 *
 * Which quotes count depends on the item, so a report cannot borrow a number
 * from another report's sources:
 *
 * - a **chart**, in `charts/` or `extra-charts/`, is matched against its own
 *   frontmatter only — its sources, series sources and verified derived figures;
 * - a **viewpoint or the topic intro** is matched against the union of
 *   the corpora of the charts it cites (inline `#chart-…` links, plus the legacy
 *   `citesFacts` list), so it cannot state a figure no cited chart supports.
 *
 * It deliberately does *not* look at frontmatter. `holds` is already
 * covered: a crux has no body: its positions state what a viewpoint believes
 * rather than assert facts, and its tension may not carry figures. Bodies are
 * the gap.
 *
 * It also deliberately does not extract years, ordinals, or bare small
 * integers. "in 2024", "the third route", "two of the five" are not figures
 * anyone can cherry-pick, and matching them would bury the real findings.
 *
 * A series' and a comparison's own words — title, description, notes,
 * labels (`chartProse`) — are audited like a component figure's, but listed
 * as an advisory that does not fail the run: they were written before the
 * audit reached them and hold dozens of unquoted figures still to source.
 *
 * Second output, the chart-value audit (`scripts/chart-values.ts`): every
 * number a series or comparison draws must be in its own source's quote, on
 * a named table (`valuesFrom`), or a verified derivation. It is advisory until
 * the trial topics pass it: untraced values are listed but exit 0 unless
 * `--strict-values` is given.
 *
 * Usage: `pnpm check:figures [--strict-values]`. Exit 1 on unmatched figures
 * (and, with `--strict-values`, on untraced chart values), 0 otherwise.
 */
import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { citedFactIds, citedQuotes } from '../lib/content/markdown';
import { chartAsFact, loadTopic } from '../lib/content/load';
import { factSchema } from '../lib/content/schema';
import { chartProse, figureProse } from '../lib/content/figure-text';
import { isComponentFigure } from '../lib/content/types';
import { auditValue, chartValues, isWeakMatch, type ValueVerdict } from './chart-values';
import { backedRoughly, canonical, collectQuotes, figuresIn, quoteCorpus, quotedSomewhere, type QuoteCorpus } from '@/lib/content/quoted-figures';

import { checkDerivedFigures, verifiedDerivedFigures } from './derived-figures';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'topics');


/** One content item as the audit sees it: raw frontmatter plus markdown body. */
export type AuditItem = {
  kind: 'topic' | 'fact' | 'viewpoint';
  id: string;
  data: Record<string, unknown>;
  body: string;
};

/** `corpus` names the quotes the figure was looked for in, so a report line says where to look. */
export type Finding = { item: string; figure: string; context: string; corpus?: string };

/** One chart value and where the audit traced it to. */
export type AuditedValue = {
  item: string;
  chart: string;
  where: string;
  value: string;
  verdict: ValueVerdict;
  /** Quoted only as a bare integer under 10, which any quote mentioning that number satisfies. */
  weak: boolean;
  valuesFrom?: string;
};

/** The line the figure sits on, trimmed, so a report line is actionable. */
function contextFor(body: string, figure: string): string {
  const line = body.split('\n').find((l) => l.includes(figure)) ?? '';
  const trimmed = line.trim();
  return trimmed.length > 140 ? `${trimmed.slice(0, 137)}...` : trimmed;
}

async function readMarkdown(dir: string): Promise<Array<Pick<AuditItem, 'id' | 'data' | 'body'>>> {
  let names: string[];
  try {
    names = await readdir(dir);
  } catch {
    return [];
  }
  return Promise.all(
    names
      .filter((n) => n.endsWith('.md'))
      .sort()
      .map(async (name) => {
        const { data, content } = matter(await readFile(path.join(dir, name), 'utf8'));
        return { id: path.basename(name, '.md'), data, body: content };
      })
  );
}

/** The quotes and verified derivations in one item's own frontmatter. */
function ownQuotes(data: Record<string, unknown>): string[] {
  return [...collectQuotes(data), ...verifiedDerivedFigures(data)];
}

/**
 * Every corpus an item leans on: the quotes it cites (`quote:<id>`, inline
 * `#quote-…` links), the charts its cards show (`visuals`), and any chart it
 * links (`#chart-…`, plus the legacy `citesFacts` list).
 */
function citedFacts(item: AuditItem): string[] {
  const legacy = Array.isArray(item.data.citesFacts)
    ? item.data.citesFacts.filter((id): id is string => typeof id === 'string')
    : [];
  const quotes = citedQuotes(item.body).flatMap(({ ids }) => ids.map(id => `quote:${id}`));
  const visuals = item.data.visuals instanceof Map ? [...item.data.visuals.values()].flatMap((v: { cite: string }) => v.cite.match(/^#chart-([a-z0-9-]+)\//)?.[1] ?? []) : [];
  return [...new Set([...quotes, ...visuals, ...citedFactIds(item.body), ...legacy])];
}

/** The corpus an item's figures are matched against, and the words a report line uses to name it. */
function corpusFor(
  item: AuditItem,
  factQuotes: ReadonlyMap<string, string[]>
): { corpus: QuoteCorpus; missing: string } {
  if (item.kind === 'fact') {
    return { corpus: quoteCorpus(factQuotes.get(item.id) ?? []), missing: "not in this chart's sources" };
  }
  // An unknown fact id is the integrity check's to report; here it contributes no quotes.
  const cited = citedFacts(item).filter((id) => factQuotes.has(id));
  return {
    corpus: quoteCorpus(cited.flatMap((id) => factQuotes.get(id) ?? [])),
    missing:
      cited.length === 0
        ? 'cites no chart whose sources could back it'
        : `not in the sources of the ${cited.length === 1 ? 'chart' : `${cited.length} charts`} it cites`,
  };
}

/**
 * The prose audit for one topic, pure so it can be tested: every figure in
 * every body must appear in the corpus that item is entitled to (see the file
 * comment). `items` is the topic intro, its facts and its viewpoints.
 */
export function auditTopic(items: readonly AuditItem[]): {
  unmatched: Finding[];
  /** Unquoted figures in a series' or comparison's own prose (`chartProse`): advisory, unlike a component figure's. */
  chartNotes: Finding[];
  values: AuditedValue[];
} {
  const factQuotes = new Map(
    items.filter((item) => item.kind === 'fact').map((item) => [item.id, ownQuotes(item.data)])
  );

  const unmatched: Finding[] = [];
  const chartNotes: Finding[] = [];
  const values: AuditedValue[] = [];

  for (const item of items) {
    const label = `${item.kind}/${item.id}`;
    const { corpus, missing } = corpusFor(item, factQuotes);
    for (const { figure, inputs } of checkDerivedFigures(item.data).unquoted) {
      unmatched.push({
        item: `${label} derivedFigures`,
        figure,
        context: `derivedFigures entry for ${figure}`,
        corpus: `derived from ${inputs.join(' and ')}, which ${inputs.length === 1 ? 'is' : 'are'} not quoted in this item’s sources`,
      });
    }
    const seen = new Set<string>();
    for (const figure of figuresIn(item.body)) {
      if (seen.has(canonical(figure))) continue;
      seen.add(canonical(figure));
      // Prose may round a source's figure for readability, or bound it ("under 1%").
      if (!backedRoughly(figure, item.body.slice(0, item.body.indexOf(figure)), corpus)) {
        unmatched.push({ item: label, figure, context: contextFor(item.body, figure), corpus: missing });
      }
    }

    if (item.kind === 'fact') {
      // A fact whose frontmatter does not parse is the loader's to report;
      // the chart-value audit skips it rather than crashing.
      const parsed = factSchema.safeParse(item.data);
      if (parsed.success) {
        // A figure's text is prose: moving a markdown table into `figures`
        // must not take it out of this audit.
        for (const figure of parsed.data.figures ?? []) {
          if (!isComponentFigure(figure)) continue;
          const text = figureProse(figure).join('\n');
          const seenInFigure = new Set<string>();
          for (const found of figuresIn(text)) {
            if (seenInFigure.has(canonical(found))) continue;
            seenInFigure.add(canonical(found));
            if (!quotedSomewhere(found, corpus)) {
              unmatched.push({ item: `${label} figure ${figure.id}`, figure: found, context: contextFor(text, found), corpus: missing });
            }
          }
        }

        // A series' or comparison's own words, audited as a figure's are —
        // but advisory for now: the audit reached them only after their
        // notes were written, and they hold too many unquoted figures to fail on.
        for (const { chart, prose } of chartProse(parsed.data)) {
          const text = prose.join('\n');
          const seenInChart = new Set<string>();
          for (const found of figuresIn(text)) {
            if (seenInChart.has(canonical(found))) continue;
            seenInChart.add(canonical(found));
            if (!quotedSomewhere(found, corpus)) {
              chartNotes.push({ item: `${label} ${chart}`, figure: found, context: contextFor(text, found), corpus: missing });
            }
          }
        }

        const derived = quoteCorpus(verifiedDerivedFigures(item.data));
        for (const v of chartValues(parsed.data)) {
          const verdict = auditValue(v, derived);
          values.push({
            item: label,
            chart: v.chart,
            where: v.where,
            value: v.asPublished ?? v.renderings[0],
            verdict,
            weak: verdict === 'quoted' && isWeakMatch(v),
            valuesFrom: v.valuesFrom,
          });
        }
      }
    }
  }

  return { unmatched, chartNotes, values };
}

/**
 * The chart-value section of one topic's report; returns the number of
 * untraced values. Advisory runs list untraced values one line per chart,
 * because a long series from an unquoted table is hundreds of values; a
 * `--strict-values` run lists every one, since each is then a failure.
 */
function printValues(values: readonly AuditedValue[], strict: boolean): number {
  const count = (verdict: ValueVerdict) => values.filter((v) => v.verdict === verdict).length;
  const untraced = values.filter((v) => v.verdict === 'untraced');
  const weak = values.filter((v) => v.weak);

  const charts = new Map<string, AuditedValue[]>();
  for (const v of values) {
    const key = `${v.item} ${v.chart}`;
    charts.set(key, [...(charts.get(key) ?? []), v]);
  }

  console.log(
    `\n  chart values — ${values.length} drawn: ${count('quoted')} quoted (${weak.length} only as a bare integer under 10), ` +
      `${count('derived')} derived, ${count('table')} on a named table, ${untraced.length} untraced`
  );
  if (untraced.length > 0) {
    console.log('  untraced — in no quote the chart cites, no derivation, and no named table:');
    if (strict) {
      for (const v of untraced) console.log(`    ${v.item} ${v.where}: ${v.value}`);
    } else {
      for (const [chart, drawn] of charts) {
        const missing = drawn.filter((v) => v.verdict === 'untraced');
        if (missing.length === 0) continue;
        const first = missing[0];
        console.log(`    ${chart}: ${missing.length} of ${drawn.length} values, first ${first.where}: ${first.value}`);
      }
    }
  }
  if (weak.length > 0) {
    console.log('  matched only as a bare integer under 10 — check by eye:');
    for (const v of weak) console.log(`    ${v.item} ${v.where}: ${v.value}`);
  }

  for (const [chart, drawn] of charts) {
    const onTable = drawn.filter((v) => v.verdict === 'table');
    if (onTable.length === 0) continue;
    console.log(`  advisory — ${chart}: ${onTable.length} of ${drawn.length} values rest on the named table "${onTable[0].valuesFrom}"`);
  }
  return untraced.length;
}

/** A topic's intro and charts, read from disk, and its viewpoints as the loader joins them. */
async function readTopic(slug: string): Promise<AuditItem[]> {
  const dir = path.join(CONTENT_ROOT, slug);
  const topicFile = matter(await readFile(path.join(dir, 'topic.md'), 'utf8'));

  const items: AuditItem[] = [{ kind: 'topic', id: slug, data: topicFile.data, body: topicFile.content }];
  const topic = await loadTopic(slug);
  const quotes = new Map([...(topic.quotes ?? []), ...(topic.extraQuotes ?? [])].map(quote => [quote.id, quote]));
  // A chart held in reserve is audited as one in use, so it is ready to use.
  for (const folder of ['charts', 'extra-charts']) {
    for (const item of await readMarkdown(path.join(dir, folder))) items.push({ kind: 'fact', ...item, data: chartAsFact(item.data, item.id, path.join(dir, folder, `${item.id}.md`), quotes) });
  }
  // Each quote is a corpus a viewpoint citing it may lean on; it has no prose of its own.
  for (const quote of quotes.values()) items.push({ kind: 'fact', id: `quote:${quote.id}`, data: { sources: [quote] }, body: '' });
  // A viewpoint's citations are in its links file; the loader joins them into its body.
  for (const { id, body, ...data } of topic.viewpoints) items.push({ kind: 'viewpoint', id, data, body });

  return items;
}

async function main(): Promise<void> {
  const entries = await readdir(CONTENT_ROOT, { withFileTypes: true });
  const slugs = entries.filter((e) => e.isDirectory() && !e.name.startsWith('.')).map((e) => e.name).sort();

  const strictValues = process.argv.includes('--strict-values');
  let unmatchedTotal = 0;
  let chartNoteTotal = 0;
  let untracedTotal = 0;

  console.log('Figures audit — every money, percentage or thousands figure in a');
  console.log("markdown body must appear in a quoted source it may lean on: a fact's");
  console.log('own sources, or the sources of the facts a viewpoint or intro cites.\n');

  for (const slug of slugs) {
    const { unmatched, chartNotes, values } = auditTopic(await readTopic(slug));
    unmatchedTotal += unmatched.length;
    chartNoteTotal += chartNotes.length;

    console.log(`## ${slug}`);
    if (unmatched.length === 0) {
      console.log('  no unmatched figures');
    } else {
      console.log(`  ${unmatched.length} unmatched figure(s) — asserted in prose, not in a source it may use:`);
      for (const f of unmatched) {
        console.log(`    ${f.item}: ${f.figure} — ${f.corpus}`);
        console.log(`      ${f.context}`);
      }
    }
    if (chartNotes.length > 0) {
      console.log(`\n  advisory — ${chartNotes.length} figure(s) in a series' or comparison's own words, not in a source it may use:`);
      for (const f of chartNotes) {
        console.log(`    ${f.item}: ${f.figure} — ${f.corpus}`);
        console.log(`      ${f.context}`);
      }
    }
    untracedTotal += printValues(values, strictValues);
    console.log('');
  }

  const failed = unmatchedTotal > 0 || (strictValues && untracedTotal > 0);
  console.log(
    `${unmatchedTotal} unmatched figure(s), ${chartNoteTotal} unmatched in series and comparison prose (advisory), ` +
      `${untracedTotal} untraced chart value(s)${strictValues ? '' : ' (advisory; --strict-values fails on them)'}. ` +
      (failed ? 'FAIL' : 'PASS')
  );
  process.exitCode = failed ? 1 : 0;
}

// Run only as a script, so tests can import `auditTopic` without reading content.
if (require.main === module) main();
