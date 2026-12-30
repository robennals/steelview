import type { Viewpoint } from './types';
import { splitPassages } from './viewpoint-links';

/** One viewpoint as the editor outlines it in a topic's `steps.md`. */
export type OutlinedViewpoint = {
  name: string;
  /** The viewpoint's file, `viewpoints/<id>.md`, by its id. */
  id: string;
  steps: string[];
};

/**
 * Read a topic's `steps.md`: each `## ` heading is a viewpoint's name, a
 * `File: viewpoints/<id>.md` line under it names its file, and its numbered
 * list is its steps in order. A step's closing full stop is dropped, since a
 * card's heading has none.
 */
export function parseStepsOutline(text: string): { viewpoints: OutlinedViewpoint[]; errors: string[] } {
  const viewpoints: OutlinedViewpoint[] = [];
  const errors: string[] = [];
  for (const section of text.split(/^(?=## )/m).filter(s => s.startsWith('## '))) {
    const name = section.slice(3, section.indexOf('\n') === -1 ? undefined : section.indexOf('\n')).trim();
    const id = /^File: `viewpoints\/([\w-]+)\.md`/m.exec(section)?.[1];
    const steps = [...section.matchAll(/^\d+\. (.+)$/gm)].map(([, step]) => step.trim().replace(/\.$/, ''));
    if (!id) errors.push(`"${name}" has no \`File: \\\`viewpoints/<id>.md\\\`\` line`);
    else viewpoints.push({ name, id, steps });
  }
  return { viewpoints, errors };
}

/**
 * Where a topic's viewpoints have yet to follow its `steps.md`: a viewpoint it
 * names that has no file, a different name, or headings that are not its
 * steps, word for word and in order.
 */
export function stepsOutlineProblems(outline: OutlinedViewpoint[], viewpoints: Array<Pick<Viewpoint, 'id' | 'name' | 'body'>>): string[] {
  return outline.flatMap(({ name, id, steps }) => {
    const viewpoint = viewpoints.find(v => v.id === id);
    if (!viewpoint) return [`"${name}" (${id}) has no viewpoint file yet`];
    const problems: string[] = [];
    if (viewpoint.name !== name) problems.push(`is named "${viewpoint.name}", not "${name}"`);
    const headings = splitPassages(viewpoint.body).cards.map(card => card.heading);
    const missing = steps.filter(step => !headings.includes(step));
    const extra = headings.filter(heading => !steps.includes(heading));
    for (const step of missing) problems.push(`has no heading for step "${step}"`);
    for (const heading of extra) problems.push(`has a heading that is not a step: "${heading}"`);
    if (missing.length === 0 && extra.length === 0 && headings.join('\n') !== steps.join('\n')) problems.push('has its steps in a different order');
    return problems.map(problem => `viewpoint ${id} ${problem}`);
  });
}
