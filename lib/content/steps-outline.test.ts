import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parseStepsOutline, stepsOutlineProblems } from './steps-outline';
import type { Viewpoint } from './types';

const OUTLINE = `# Viewpoints and their steps

Intro text.

## A checked deal, now

File: \`viewpoints/deal-now.md\`

1. The blockade gives the US something to trade.
2. So trade the blockade for an open strait.

## Leave now

File: \`viewpoints/leave-now.md\` (new)

1. The war has cost Americans dearly.
`;

function viewpoint(id: string, name: string, headings: string[]): Pick<Viewpoint, 'id' | 'name' | 'body'> {
  return { id, name, body: `Summary.\n\n${headings.map(h => `### ${h}\n\nText.\n\n`).join('')}` };
}

test('parseStepsOutline reads each viewpoint\'s name, file and steps, dropping closing full stops', () => {
  assert.deepEqual(parseStepsOutline(OUTLINE), {
    viewpoints: [
      { name: 'A checked deal, now', id: 'deal-now', steps: ['The blockade gives the US something to trade', 'So trade the blockade for an open strait'] },
      { name: 'Leave now', id: 'leave-now', steps: ['The war has cost Americans dearly'] },
    ],
    errors: [],
  });
});

test('parseStepsOutline reports a viewpoint with no file line', () => {
  assert.deepEqual(parseStepsOutline('## Lost\n\n1. A step.\n').errors, ['"Lost" has no `File: \\`viewpoints/<id>.md\\`` line']);
});

test('stepsOutlineProblems is empty when every viewpoint follows the outline', () => {
  const { viewpoints } = parseStepsOutline(OUTLINE);
  assert.deepEqual(stepsOutlineProblems(viewpoints, [
    viewpoint('deal-now', 'A checked deal, now', ['The blockade gives the US something to trade', 'So trade the blockade for an open strait']),
    viewpoint('leave-now', 'Leave now', ['The war has cost Americans dearly']),
  ]), []);
});

test('stepsOutlineProblems names a missing file, a different name, and headings that differ or are out of order', () => {
  const { viewpoints } = parseStepsOutline(OUTLINE);
  assert.deepEqual(stepsOutlineProblems(viewpoints, [viewpoint('deal-now', 'Deal now', ['So trade the blockade for an open strait', 'The blockade gives the US something to trade'])]), [
    'viewpoint deal-now is named "Deal now", not "A checked deal, now"',
    'viewpoint deal-now has its steps in a different order',
    '"Leave now" (leave-now) has no viewpoint file yet',
  ]);
  assert.deepEqual(stepsOutlineProblems(viewpoints.slice(0, 1), [viewpoint('deal-now', 'A checked deal, now', ['The blockade gives the US something to trade', 'Bombs fall'])]), [
    'viewpoint deal-now has no heading for step "So trade the blockade for an open strait"',
    'viewpoint deal-now has a heading that is not a step: "Bombs fall"',
  ]);
});
