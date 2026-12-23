/**
 * Write the steps of some viewpoints without their headings, shuffled, for a
 * fresh agent to say what each one argues (content/WORKFLOW.md, stage 6).
 *
 *   pnpm blind-test <topic>[/<viewpoint>] … [--since <git ref>] [--out <dir>]
 *
 * `--since` keeps only the steps whose text differs from that ref. Give the
 * tester `steps.md`, which carries its instructions, and nothing else;
 * `key.json` says which step each label is.
 */
import { execFileSync } from 'node:child_process';
import { mkdir, mkdtemp, readFile, readdir, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { parseArgs } from 'node:util';
import matter from 'gray-matter';
import { splitPassages } from '../lib/content/viewpoint-links';

export type Step = { viewpoint: string; heading: string; text: string };

const INSTRUCTIONS = `Read only this file. Open no other file and look nothing up.

Each block below is one step of an argument, with its heading removed. The
steps come from different viewpoints, in random order. For each label, write
one line:

    1 | <the point the step argues, in one plain sentence> | OK
    1 | <the point the step argues, in one plain sentence> | PROBLEM: <what>

Report a problem only if:
- the step doesn't open on that point (one sentence of background is fine);
- it ends on a doubt, or on the other side's point;
- it spends more words against its point than for it;
- it argues two separate points; or
- you can't tell which side it is on.

One brief concession that the step answers is fine.
`;

/** A viewpoint's steps, from its file's text. */
export function stepsOf(viewpoint: string, file: string): Step[] {
  return splitPassages(matter(file).content.trim()).cards.map(({ heading, text }) => ({ viewpoint, heading, text: text.trim() }));
}

/** The steps whose text is in none of the earlier ones. A new heading alone is kept too, since the test compares against it. */
export function changedSteps(now: Step[], before: Step[]): Step[] {
  const earlier = new Set(before.map(({ heading, text }) => `${heading}\n${text}`));
  return now.filter(({ heading, text }) => !earlier.has(`${heading}\n${text}`));
}

/** The tester's file, and which step each of its labels is. */
export function blindTest(steps: Step[], random: () => number = Math.random): { sheet: string; key: Record<string, { viewpoint: string; heading: string }> } {
  const shuffled = steps.map((step) => ({ step, at: random() })).sort((a, b) => a.at - b.at).map(({ step }) => step);
  return {
    sheet: [INSTRUCTIONS, ...shuffled.map(({ text }, i) => `===== ${i + 1}\n\n${text}\n`)].join('\n'),
    key: Object.fromEntries(shuffled.map(({ viewpoint, heading }, i) => [i + 1, { viewpoint, heading }])),
  };
}

/** A file as it was at a git ref, or empty if it was not there. */
function fileAt(ref: string, file: string): string {
  const listed = execFileSync('git', ['ls-tree', '--name-only', ref, '--', file], { encoding: 'utf8' });
  return listed.trim() ? execFileSync('git', ['show', `${ref}:./${file}`], { encoding: 'utf8' }) : '';
}

async function main(): Promise<void> {
  const { positionals, values } = parseArgs({ allowPositionals: true, options: { since: { type: 'string' }, out: { type: 'string' } } });
  if (positionals.length === 0) throw new Error('usage: pnpm blind-test <topic>[/<viewpoint>] … [--since <git ref>] [--out <dir>]');
  const steps: Step[] = [];
  for (const target of positionals) {
    const [topic, only] = target.split('/');
    const dir = path.join('content', 'topics', topic, 'viewpoints');
    const files = only ? [`${only}.md`] : (await readdir(dir)).filter((file) => file.endsWith('.md')).sort();
    for (const file of files) {
      const viewpoint = `${topic}/${file.slice(0, -'.md'.length)}`;
      const now = stepsOf(viewpoint, await readFile(path.join(dir, file), 'utf8'));
      steps.push(...(values.since ? changedSteps(now, stepsOf(viewpoint, fileAt(values.since, path.join(dir, file)))) : now));
    }
  }
  const out = values.out ?? (await mkdtemp(path.join(tmpdir(), 'blind-test-')));
  await mkdir(out, { recursive: true });
  const { sheet, key } = blindTest(steps);
  await writeFile(path.join(out, 'steps.md'), sheet);
  await writeFile(path.join(out, 'key.json'), `${JSON.stringify(key, null, 2)}\n`);
  console.log(`${steps.length} steps. For the tester: ${path.join(out, 'steps.md')}. Key: ${path.join(out, 'key.json')}`);
}

// Run only as a script, so tests can import its functions.
if (require.main === module) {
  main().catch((error: unknown) => {
    console.error(error instanceof Error ? error.message : error);
    process.exitCode = 1;
  });
}
