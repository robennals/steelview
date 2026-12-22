import { test } from 'node:test';
import assert from 'node:assert/strict';
import { nestMarks, nestedText } from './quoted-text';

test('marks inside a quote become single, and one left without its partner at an end is dropped', () => {
  assert.equal(nestedText('He said "no" twice.'), 'He said ‘no’ twice.');
  assert.equal(nestedText('“I do not accept that.'), 'I do not accept that.');
  assert.equal(nestedText('consistent therewith.”'), 'consistent therewith.');
  assert.equal(nestedText('“All of it.”'), '‘All of it.’');
});

test('a quotation that runs across a key passage is nested as one', () => {
  assert.deepEqual(nestMarks([{ text: 'a “b ', key: false }, { text: 'c” d', key: true }]), [{ text: 'a ‘b ', key: false }, { text: 'c’ d', key: true }]);
});
