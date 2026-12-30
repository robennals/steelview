/**
 * Publication-time content integrity check.
 *
 * The application loader always verifies files can be parsed and rendered.
 * This command additionally checks relationships and editorial safeguards
 * across each complete topic, so authors can leave temporary gaps while
 * editing without breaking the dev server.
 */
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { CONTENT_ROOT, ContentError, listTopicSlugs, loadTopic } from '../lib/content/load';
import { longCardWarnings } from '../lib/content/walkthrough';
import { parseStepsOutline, stepsOutlineProblems } from '../lib/content/steps-outline';
import type { Topic } from '../lib/content/types';

/**
 * Where a topic's viewpoints do not yet follow the names and steps the editor
 * set in its `steps.md`, if it has one. Warnings for now, while the topics
 * that have one are rewritten to it.
 */
async function stepsOutlineWarnings(topic: Topic): Promise<string[]> {
  let text: string;
  try {
    text = await readFile(path.join(CONTENT_ROOT, topic.slug, 'steps.md'), 'utf8');
  } catch (err) {
    if (err instanceof Error && 'code' in err && err.code === 'ENOENT') return [];
    throw err;
  }
  const { viewpoints, errors } = parseStepsOutline(text);
  return [...errors, ...stepsOutlineProblems(viewpoints, topic.viewpoints)].map(problem => `steps.md: ${problem}`);
}

async function main(): Promise<void> {
  const slugs = await listTopicSlugs();
  const failures: string[] = [];

  console.log('Content integrity — publication-time cross-item checks.\n');

  for (const slug of slugs) {
    try {
      const topic = await loadTopic(slug, undefined, { validateIntegrity: true });
      console.log(`✓ ${slug}`);
      for (const warning of [...longCardWarnings(topic), ...await stepsOutlineWarnings(topic)]) console.log(`  warning: ${warning}`);
    } catch (error) {
      const message = error instanceof ContentError ? error.message : String(error);
      failures.push(`${slug}: ${message}`);
      console.log(`✗ ${slug}`);
      console.log(`  ${message.replace(/\n/g, '\n  ')}`);
    }
  }

  console.log(`\n${failures.length === 0 ? 'PASS' : `FAIL — ${failures.length} topic(s) need attention`}`);
  process.exitCode = failures.length === 0 ? 0 : 1;
}

main();
