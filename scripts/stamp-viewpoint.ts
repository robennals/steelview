/**
 * Record that passages of a viewpoint have been checked as they now read.
 *
 *   pnpm stamp:viewpoint <topic>/<viewpoint> summary "<card heading>" …
 *   pnpm stamp:viewpoint <topic>/<viewpoint> --position
 *
 * Run it only after checking each named passage's claims against its quotes.
 * `--position` says something else: that what the viewpoint asks for has been
 * compared with its holders' words. So it is never stamped along with the rest.
 */
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import matter from 'gray-matter';
import { parse } from 'yaml';
import { cardText, passageHash, positionHash, splitPassages } from '../lib/content/viewpoint-links';

/** The name each top-level block of a links file is stamped by, or nothing for one with no check. */
function blockName(block: string): string | undefined {
  if (block.startsWith('summary:')) return 'summary';
  if (block.startsWith('position:')) return '--position';
  if (block.startsWith('  - heading:')) return parse(block)[0].heading;
  return undefined;
}

/** The links file with the named passages' hashes brought up to date. Edits lines, so the file's layout and comments survive. */
export function stampLinks(links: string, body: string, names: string[], today: string): string {
  const passages = splitPassages(body);
  const hashes = new Map([
    ['summary', passageHash(passages.summary)],
    ['--position', positionHash(passages)],
    ...passages.cards.map((card): [string, string] => [card.heading, passageHash(cardText(card))]),
  ]);
  const remaining = new Set(names);
  const stamped = links.split(/^(?=\S|  - heading:)/m).map((block) => {
    const name = blockName(block);
    if (name === undefined || !remaining.delete(name)) return block;
    const hash = hashes.get(name);
    if (!hash) throw new Error(`"${name}" is no card's heading in the text`);
    if (!/^ +textHash:/m.test(block)) throw new Error(`"${name}" has no textHash line to update: add its check first`);
    return block.replace(/^( +textHash:).*$/m, `$1 "${hash}"`).replace(/^( +checkedAt:).*$/m, `$1 ${today}`);
  });
  if (remaining.size > 0) throw new Error(`the links file has no entry for: ${[...remaining].join(', ')}`);
  return stamped.join('');
}

async function main(): Promise<void> {
  const [target, ...names] = process.argv.slice(2);
  const [topic, viewpoint] = (target ?? '').split('/');
  if (!viewpoint || names.length === 0) throw new Error('usage: pnpm stamp:viewpoint <topic>/<viewpoint> [summary] [--position] ["<card heading>" …]');
  const base = path.join('content', 'topics', topic, 'viewpoints', viewpoint);
  const { content } = matter(await readFile(`${base}.md`, 'utf8'));
  const links = await readFile(`${base}.links.yaml`, 'utf8');
  await writeFile(`${base}.links.yaml`, stampLinks(links, content.trim(), names, new Date().toISOString().slice(0, 10)));
  console.log(`Stamped ${names.length} in ${base}.links.yaml`);
}

// Run only as a script, so tests can import its functions.
if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
