import { test } from 'node:test';
import assert from 'node:assert/strict';
import { blindTest, changedSteps, stepsOf } from './blind-heading-test';

const FILE = '---\nname: V\n---\nSummary.\n\n### First heading\n\nOne.\n\n### Second heading\n\nTwo.\n';

test('the sheet holds every step without its heading, and the key says which is which', () => {
  const steps = stepsOf('topic/v', FILE);
  const draws = [0.9, 0.1];
  const { sheet, key } = blindTest(steps, () => draws.shift()!);
  assert.ok(sheet.endsWith('===== 1\n\nTwo.\n\n===== 2\n\nOne.\n'), sheet);
  assert.doesNotMatch(sheet, /heading\n|Summary\.|topic\/v/);
  assert.deepEqual(key, {
    1: { viewpoint: 'topic/v', heading: 'Second heading' },
    2: { viewpoint: 'topic/v', heading: 'First heading' },
  });
});

test('only steps whose text or heading changed are kept', () => {
  const now = stepsOf('topic/v', FILE.replace('Two.', 'Two, changed.'));
  assert.deepEqual(changedSteps(now, stepsOf('topic/v', FILE)).map(({ heading }) => heading), ['Second heading']);
  assert.equal(changedSteps(now, stepsOf('topic/v', '')).length, 2);
});
