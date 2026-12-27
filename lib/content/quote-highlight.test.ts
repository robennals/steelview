import { test } from 'node:test';
import assert from 'node:assert/strict';
import { findPassage, highlightQuote, isTableQuote, markPassages, tableExcerpt, quoteExcerpt } from './quote-highlight';

const picked = (parts: ReturnType<typeof highlightQuote>) => parts.filter(part => part.key).map(part => part.text.trim());

test('the sentences stating a figure the finding states are picked out, however the figure is written', () => {
  const quote = 'Background on the series. Net migration was 944,000 in the year to March 2023. It then fell to 171 thousand. The rate was 38 per cent.';
  const parts = highlightQuote(quote, 'Net migration peaked at 944,000, and the grant rate fell to 38%.');
  assert.deepEqual(picked(parts), ['Net migration was 944,000 in the year to March 2023.', 'The rate was 38 per cent.']);
  // The runs join back into the quote, word for word.
  assert.equal(parts.map(part => part.text).join(''), quote);
});

test('without a shared figure, the one sentence sharing most distinctive words is picked out', () => {
  const quote = 'The report covers several topics. Most returns from the United Kingdom were voluntary departures without enforcement. Other sections cover detention.';
  assert.deepEqual(picked(highlightQuote(quote, 'Most returns are voluntary departures, not enforced removals from the United Kingdom.')), ['Most returns from the United Kingdom were voluntary departures without enforcement.']);
});

test('a quote that matches too little, or is one sentence, is picked out nowhere', () => {
  assert.deepEqual(picked(highlightQuote('Weather was mild. Crops grew well.', 'Asylum claims rose sharply.')), []);
  assert.deepEqual(highlightQuote('Net migration was 944,000.', 'Net migration was 944,000.'), [{ text: 'Net migration was 944,000.', key: false }]);
});

test('a quoted sentence ends at its closing quotation mark', () => {
  const quote = '“The figure was 12%.” Then other things happened. And more.';
  assert.deepEqual(picked(highlightQuote(quote, 'It was 12%.')), ['“The figure was 12%.”']);
});

test('a chosen passage is found as F11 compares quotes, in order around any …', () => {
  const quote = 'Returns rose.\nIn the year to June 2026, there were 9,669 “enforced” returns — 7% higher.';
  assert.ok(findPassage(quote, 'there were 9,669 "enforced" returns'));
  assert.ok(findPassage(quote, 'In the year … 7% higher'));
  assert.equal(findPassage(quote, '7% higher … there were'), undefined, 'parts are found in order');
  assert.equal(findPassage(quote, 'there were 9,700'), undefined);
});

test('a citation\'s chosen passages are what its quote picks out, and nothing else', () => {
  const parts = markPassages('One. Two is the point. Three. Four too.', ['Two is the point.', 'Four too']);
  assert.deepEqual(parts, [
    { text: 'One. ', key: false },
    { text: 'Two is the point.', key: true },
    { text: ' Three. ', key: false },
    { text: 'Four too', key: true },
    { text: '.', key: false },
  ]);
  assert.deepEqual(markPassages('Unchanged.', ['not there']), [{ text: 'Unchanged.', key: false }]);
});

test('a table quote is cut to its header and the rows a passage falls in', () => {
  const table = 'Requests by state\nSTATE | REFUSED | GRANTED\nFrance | 40 | 2\nUnited Kingdom | 13 | 1\nItaly | 9 | 0';
  assert.ok(isTableQuote(table));
  assert.equal(tableExcerpt(table, ['United Kingdom | 13 | 1']), 'Requests by state\nSTATE | REFUSED | GRANTED\n…\nUnited Kingdom | 13 | 1\n…');
  assert.equal(tableExcerpt(table, ['Requests by state']), table, 'a passage in no row leaves the table whole');
  assert.equal(tableExcerpt('Not a table. It has | one bar.', ['one bar']), 'Not a table. It has | one bar.');
});

test('a long quote is cut to the sentences holding its key words, with an ellipsis for each run left out', () => {
  const filler = 'This sentence only sets the scene, and says nothing that the claim rests on at all.';
  const quote = `${filler} Turnout rose by two points. ${filler} ${filler} Costs fell in every county. ${filler}`;
  const excerpt = quoteExcerpt(markPassages(quote, ['rose by two points', 'Costs fell']));
  assert.equal(excerpt.map(part => part.text).join(''), '… Turnout rose by two points. … Costs fell in every county. …');
  assert.deepEqual(excerpt.filter(part => part.key).map(part => part.text), ['rose by two points', 'Costs fell']);
});

test('a short quote, and a long one with no key words, are shown whole', () => {
  const short = markPassages('Turnout rose. Costs fell.', ['Costs fell']);
  assert.equal(quoteExcerpt(short), short);
  const unmarked = markPassages('Nothing here is picked out. '.repeat(20), []);
  assert.equal(quoteExcerpt(unmarked), unmarked);
});

test('when even the key sentences are long, only the key passages are kept', () => {
  const filler = 'which the committee set out at some length over several pages of its report, with tables,';
  const quote = `The review, ${filler} found that turnout rose, ${filler} and that costs fell, ${filler} as expected.`;
  const excerpt = quoteExcerpt(markPassages(quote, ['turnout rose', 'costs fell']));
  assert.equal(excerpt.map(part => part.text).join(''), '… turnout rose … costs fell …');
});

test('a gap the quote marks itself is not marked twice', () => {
  const quote = `Turnout rose by two points. … ${'This sentence says nothing that the claim rests on at all. '.repeat(6)}`.trim();
  assert.equal(quoteExcerpt(markPassages(quote, ['rose by two points'])).map(part => part.text).join('').trim(), 'Turnout rose by two points. …');
});
