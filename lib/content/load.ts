import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { parse as parseYaml } from 'yaml';
import type { z } from 'zod';
import {
  chartFileSchema,
  factSchema,
  quoteFileSchema,
  viewpointFrontmatterSchema,
  cruxFrontmatterSchema,
  topicFrontmatterSchema,
} from './schema';
import { evidenceErrors, validateTopic } from './validate';
import { longParagraphErrors, cardVisualErrors, repeatedCardVisualErrors } from './walkthrough';
import { joinViewpoint, viewpointLinksSchema, type ViewpointLinks } from './viewpoint-links';
import type { Topic, Item, Fact, Source, TopicQuote, Viewpoint } from './types';
import { quotesChart } from './quotes';

export const CONTENT_ROOT = path.join(process.cwd(), 'content', 'topics');

/**
 * Thrown for any content problem: a missing file, frontmatter that does not
 * match its schema. Cross-item integrity is checked separately by
 * `pnpm check:integrity`, so authors can work through an in-progress edit in
 * the dev server without being blocked by temporary reference gaps.
 */
export class ContentError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'ContentError';
  }
}

function formatIssues(error: z.ZodError): string {
  return error.issues.map((i) => `${i.path.join('.') || '(root)'}: ${i.message}`).join('; ');
}

/**
 * Read every `.md` file in `dir`, validate its frontmatter, and return items
 * sorted by id. A missing directory yields no items — a topic with no cruxes
 * is legal, a topic with a malformed crux is not. Any other `readdir` failure
 * (a permissions error, or a file sitting where a directory should be) is
 * rethrown rather than swallowed as "no items" — that would be indistinguishable
 * from a mistyped directory name (`crux/` instead of `cruxes/`) silently
 * emptying a section.
 */
// Typed by the schema's output (what `safeParse` returns), with the input left
// open: frontmatter schemas use `.default([])`, so input and output differ.
async function readItems<T extends Record<string, unknown>>(
  dir: string,
  schema: z.ZodType<T, unknown>,
  /** Reshapes the frontmatter before `schema` checks it; given the file's id. */
  prepare: (data: Record<string, unknown>, id: string, file: string) => unknown = data => data
): Promise<Array<Item<T>>> {
  let names: string[];
  try {
    names = await readdir(dir);
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'ENOENT') return [];
    throw err;
  }

  const files = names.filter((n) => n.endsWith('.md')).sort();
  return Promise.all(
    files.map(async (file) => {
      const full = path.join(dir, file);
      const { data, content } = matter(await readFile(full, 'utf8'));
      const id = path.basename(file, '.md');
      const parsed = schema.safeParse(prepare(data, id, full));
      if (!parsed.success) {
        throw new ContentError(`${full}: ${formatIssues(parsed.error)}`);
      }
      return {
        ...parsed.data,
        id,
        body: content.trim(),
      };
    })
  );
}

/** The quotes in `dir`, `quotes/` or `extra-quotes/`: one `<id>.yaml` each. */
async function readQuotes(dir: string): Promise<TopicQuote[]> {
  let names: string[];
  try {
    names = await readdir(dir);
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'ENOENT') return [];
    throw err;
  }
  return Promise.all(names.filter(n => n.endsWith('.yaml')).sort().map(async name => {
    const file = path.join(dir, name);
    const parsed = quoteFileSchema.safeParse(parseYaml(await readFile(file, 'utf8')));
    if (!parsed.success) throw new ContentError(`${file}: ${formatIssues(parsed.error)}`);
    return { ...parsed.data, id: path.basename(name, '.yaml') };
  }));
}

/** A quote as a chart cites it: the source it is, under its id. */
function asSource({ id, stance, quote, quoteUnit, title, url, fileUrl, localFile, publisher, date }: TopicQuote): Source {
  return { id, stance, quote, quoteUnit, title, url, fileUrl, localFile, publisher, date };
}

/**
 * A chart's quote references, `sources: [<id>, …]` and a series', reading's or
 * line's `source: <id>`, as the sources they name. A number stays: it is a
 * footnote into those sources.
 */
function resolveQuotes(node: unknown, quotes: ReadonlyMap<string, TopicQuote>, file: string): unknown {
  const lookup = (id: string) => {
    const quote = quotes.get(id);
    if (!quote) throw new ContentError(`${file}: cites quote "${id}", which is in neither quotes/ nor extra-quotes/`);
    return asSource(quote);
  };
  if (Array.isArray(node)) return node.map(item => resolveQuotes(item, quotes, file));
  if (!node || typeof node !== 'object') return node;
  return Object.fromEntries(Object.entries(node).map(([key, value]) => [
    key,
    key === 'source' && typeof value === 'string' ? lookup(value) : resolveQuotes(value, quotes, file),
  ]));
}

/**
 * A chart file's frontmatter in the shape the renderer reads (`factSchema`):
 * its one chart filed, under the file's id, as the only additional series,
 * comparison or figure, and its quote ids resolved to the quotes they name.
 * Problems are reported where the author wrote them, `figure.items.0…`, not
 * where the chart was filed.
 */
export function chartAsFact(data: Record<string, unknown>, id: string, file: string, quotes: ReadonlyMap<string, TopicQuote>): Record<string, unknown> {
  const shape = chartFileSchema.safeParse(data);
  if (!shape.success) throw new ContentError(`${file}: ${formatIssues(shape.error)}`);
  const { series, comparison, figure, sources, ...rest } = shape.data;
  const ids = sources ?? [];
  if (!Array.isArray(ids) || ids.some(n => typeof n !== 'string')) throw new ContentError(`${file}: sources: list the ids of the quotes the chart cites`);
  const filed = {
    ...rest,
    sources: ids.map(quoteId => resolveQuotes({ source: quoteId }, quotes, file)).map(wrapped => (wrapped as { source: Source }).source),
    ...(series && { additionalSeries: [{ ...(resolveQuotes(series, quotes, file) as object), id }] }),
    ...(comparison && { comparisons: [{ ...comparison, id }] }),
    ...(figure && { figures: [{ ...figure, id }] }),
  };
  const parsed = factSchema.safeParse(filed);
  if (parsed.success) return filed;
  const where = (issuePath: PropertyKey[]) => {
    const [list, index, ...more] = issuePath.map(String);
    const named = { additionalSeries: 'series', comparisons: 'comparison', figures: 'figure' }[list];
    return named && index === '0' ? [named, ...more].join('.') : issuePath.join('.');
  };
  throw new ContentError(`${file}: ${parsed.error.issues.map(i => `${where(i.path) || '(root)'}: ${i.message}`).join('; ')}`);
}

/** Read the chart files in `dir`, `charts/` or `extra-charts/`, citing `quotes`. */
function readCharts(dir: string, quotes: ReadonlyMap<string, TopicQuote>): Promise<Fact[]> {
  return readItems(dir, factSchema, (data, id, file) => chartAsFact(data, id, file, quotes));
}

/**
 * Sort viewpoints by name, id as tie-break. This is only the order a page
 * is built in: the topic page shuffles its viewpoints once loaded, so that
 * none is always read first, and no viewpoint carries a rank of its own.
 */
function sortViewpoints(viewpoints: Viewpoint[]): void {
  viewpoints.sort((a, b) => a.name.localeCompare(b.name, 'en') || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
}

/**
 * Read a topic's viewpoints: each `<id>.md` is the text, joined with the
 * citations, card visuals and checks in `<id>.links.yaml` beside it. A
 * missing links file leaves the text unlinked and unchecked, which only
 * `pnpm check:integrity` reports, so an editor's new draft renders while the
 * agent has yet to link it.
 */
async function readViewpoints(dir: string): Promise<Viewpoint[]> {
  const items = await readItems(dir, viewpointFrontmatterSchema);
  return Promise.all(
    items.map(async (item) => {
      const file = path.join(dir, `${item.id}.links.yaml`);
      const links = await readLinks(file);
      const joined = joinViewpoint(item.body, links);
      // The text is the editor's; a link in it is a citation in the wrong file.
      const inText = [...item.body.matchAll(/\[[^\]]+\]\(#[^)\s]+\)/g)].map(
        ([link]) => `the text links ${link}; citations go in ${item.id}.links.yaml`
      );
      return {
        ...item,
        body: joined.body,
        summary: joined.summary,
        researchNeeded: links.researchNeeded,
        visuals: joined.visuals,
        highlights: joined.highlights,
        claims: joined.claims,
        linkErrors: [...inText, ...joined.linkErrors],
        unverified: joined.unverified,
        positionProblem: joined.positionProblem,
        holders: links.position?.holders,
      };
    })
  );
}

/** A viewpoint's links file, or an empty one if there is none; a file that does not parse is a ContentError naming it. */
async function readLinks(file: string): Promise<ViewpointLinks> {
  let raw: string;
  try {
    raw = await readFile(file, 'utf8');
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'ENOENT') return viewpointLinksSchema.parse({});
    throw err;
  }
  let data: unknown;
  try {
    data = parseYaml(raw);
  } catch (err) {
    throw new ContentError(`${file}: ${err instanceof Error ? err.message : String(err)}`);
  }
  const parsed = viewpointLinksSchema.safeParse(data);
  if (!parsed.success) throw new ContentError(`${file}: ${formatIssues(parsed.error)}`);
  return parsed.data;
}

export type LoadTopicOptions = {
  /** Run the publication-time cross-item integrity checks. */
  validateIntegrity?: boolean;
};

export async function loadTopic(
  slug: string,
  root: string = CONTENT_ROOT,
  options: LoadTopicOptions = {}
): Promise<Topic> {
  const dir = path.join(root, slug);
  const topicFile = path.join(dir, 'topic.md');

  let raw: string;
  try {
    raw = await readFile(topicFile, 'utf8');
  } catch {
    throw new ContentError(`No topic.md found for topic "${slug}" (looked in ${dir})`);
  }

  const { data, content } = matter(raw);
  const parsed = topicFrontmatterSchema.safeParse(data);
  if (!parsed.success) {
    throw new ContentError(`${topicFile}: ${formatIssues(parsed.error)}`);
  }

  const viewpoints = await readViewpoints(path.join(dir, 'viewpoints'));
  sortViewpoints(viewpoints);
  const quotes = await readQuotes(path.join(dir, 'quotes'));
  const extraQuotes = await readQuotes(path.join(dir, 'extra-quotes'));
  const allQuotes = new Map([...quotes, ...extraQuotes].map(quote => [quote.id, quote]));
  const charts = await readCharts(path.join(dir, 'charts'), allQuotes);

  const topic: Topic = {
    ...parsed.data,
    slug,
    intro: content.trim(),
    // The topic's one chart of quotes, which every quote citation and card of quotes opens.
    facts: [...charts, ...(quotes.length > 0 ? [quotesChart(quotes)] : [])],
    extraCharts: await readCharts(path.join(dir, 'extra-charts'), allQuotes),
    quotes,
    extraQuotes,
    viewpoints,
    cruxes: await readItems(path.join(dir, 'cruxes'), cruxFrontmatterSchema),
  };

  // A "not measured since" band ends, unless the author says otherwise, on
  // the date the report was last checked — it claims no more than that.
  for (const fact of [...topic.facts, ...(topic.extraCharts ?? [])]) {
    for (const series of [fact.series, ...(fact.additionalSeries ?? [])]) {
      if (series?.notMeasuredSince && series.notMeasuredSince.until === undefined) {
        series.notMeasuredSince.until = topic.lastUpdated;
      }
    }
  }

  if (options.validateIntegrity) {
    const errors = [...validateTopic(topic), ...evidenceErrors(topic), ...repeatedCardVisualErrors(topic), ...longParagraphErrors(topic), ...cardVisualErrors(topic), ...viewpointLinkErrors(topic)];
    if (errors.length > 0) {
      throw new ContentError(`Topic "${slug}" has ${errors.length} problem(s):\n  - ${errors.join('\n  - ')}`);
    }
  }

  return topic;
}

/**
 * A viewpoint's text and links file out of step, or a passage the agent has
 * not checked as it now stands. Publication waits on both: what a reader sees
 * must be cited, and checked, as written.
 */
function viewpointLinkErrors(topic: Topic): string[] {
  return topic.viewpoints.flatMap((v) => [...(v.linkErrors ?? []), ...(v.unverified ?? []), ...(v.positionProblem ? [v.positionProblem] : [])].map((e) => `viewpoint ${v.id}: ${e}`));
}

/** The topics on the home page, newest first. */
export async function loadPublishedTopics(root: string = CONTENT_ROOT): Promise<Topic[]> {
  const topics = await loadAllTopics(root);
  return topics
    .flatMap((topic) => (topic.firstPublished ? [{ topic, date: topic.firstPublished }] : []))
    .sort((a, b) => b.date.localeCompare(a.date))
    .map(({ topic }) => topic);
}

/** The topics not yet published, most recently updated first. */
export async function loadDraftTopics(root: string = CONTENT_ROOT): Promise<Topic[]> {
  const topics = await loadAllTopics(root);
  return topics.filter((topic) => !topic.firstPublished).sort((a, b) => b.lastUpdated.localeCompare(a.lastUpdated));
}

async function loadAllTopics(root: string): Promise<Topic[]> {
  return Promise.all((await listTopicSlugs(root)).map((slug) => loadTopic(slug, root)));
}

/** Every topic's slug, drafts included. */
export async function listTopicSlugs(root: string = CONTENT_ROOT): Promise<string[]> {
  let entries;
  try {
    entries = await readdir(root, { withFileTypes: true });
  } catch {
    return [];
  }
  return entries
    .filter((e) => e.isDirectory() && !e.name.startsWith('.'))
    .map((e) => e.name)
    .sort();
}
