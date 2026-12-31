/**
 * Print a viewpoint's cards with the editor's directions for each visual and what backs each claim: every cited phrase,
 * the words picked out of each quote, and the whole quote, so a claim can be
 * checked against its evidence in one place.
 *
 *   pnpm show:card <topic>/<viewpoint> ["<part of a card heading>" …]
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { parse } from 'yaml';
import { loadTopic } from '../lib/content/load';
import { viewpointLinksSchema, visDirections, type ViewpointLinks } from '../lib/content/viewpoint-links';

type Quote = { quote: string; url: string };

/** One card's claims, each with its evidence. */
export function describeCard(card: ViewpointLinks['cards'][number], quotes: ReadonlyMap<string, Quote>, directions: string[] = []): string {
  const claims = card.citations.map(({ phrase, quotes: cited, href }) => {
    if (!cited) return `CLAIM ${phrase}\n  shown by ${href}`;
    const evidence = cited.map(({ id, highlight }) => {
      const source = quotes.get(id);
      const picked = [highlight ?? []].flat().map((words) => `\n    picked out: ${words}`).join('');
      return `  ${id} <${source?.url ?? 'MISSING QUOTE'}>${picked}\n    whole quote: ${source?.quote.trim() ?? ''}`;
    });
    return [`CLAIM ${phrase}`, ...evidence].join('\n');
  });
  return [`### ${card.heading}`, `visual: ${card.visual?.cite ?? 'none'}`, ...directions.map((direction) => `EDITOR'S DIRECTION FOR THE VISUAL\n${direction}`), ...claims].join('\n\n');
}

async function main(): Promise<void> {
  const [target, ...wanted] = process.argv.slice(2);
  const [slug, id] = (target ?? '').split('/');
  if (!id) throw new Error('usage: pnpm show:card <topic>/<viewpoint> ["<part of a card heading>" …]');
  const topic = await loadTopic(slug);
  const file = path.join('content', 'topics', slug, 'viewpoints', id);
  const links = viewpointLinksSchema.parse(parse(await readFile(`${file}.links.yaml`, 'utf8')));
  const directions = visDirections(matter(await readFile(`${file}.md`, 'utf8')).content);
  const quotes = new Map((topic.quotes ?? []).map((quote) => [quote.id, quote]));
  const cards = links.cards.filter(({ heading }) => wanted.length === 0 || wanted.some((part) => heading.includes(part)));
  if (cards.length === 0) throw new Error(`no card heading contains ${wanted.map((part) => `"${part}"`).join(' or ')}`);
  console.log(cards.map((card) => describeCard(card, quotes, directions.filter(({ heading }) => heading === card.heading).map(({ direction }) => direction))).join('\n\n'));
}

// Run only as a script, so tests can import its functions.
if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
