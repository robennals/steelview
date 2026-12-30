import { test } from 'node:test';
import assert from 'node:assert/strict';
import { heldByLine } from './holders';

test('heldByLine names up to three holders', () => {
  assert.equal(heldByLine(['Max Boot']), 'Held by Max Boot');
  assert.equal(heldByLine(['Max Boot', 'AIPAC']), 'Held by Max Boot and AIPAC');
  assert.equal(heldByLine(['Max Boot', 'AIPAC', 'Freedom House']), 'Held by Max Boot, AIPAC and Freedom House');
});

test('heldByLine names the first two of more than three, and counts the rest', () => {
  assert.equal(heldByLine(['A', 'B', 'C', 'D', 'E']), 'Held by A, B and 3 others');
});

test('heldByLine lists a holder quoted twice once', () => {
  assert.equal(heldByLine(['Home Office', 'Home Office', 'Refugee Council']), 'Held by Home Office and Refugee Council');
});
