import { test } from 'node:test';
import assert from 'node:assert/strict';
import { cardText, citationKey, joinViewpoint, linkify, passageHash, positionHash, splitPassages, unlinkify, verificationProblem, viewpointLinksSchema, visDirections } from './viewpoint-links';

test('unlinkify and linkify round-trip a passage, counting which appearance of a phrase is cited', () => {
  const linked = 'ID is common. [ID](#quote-x) laws vary, and [laws vary](#quote-y) widely.';
  const { text, citations } = unlinkify(linked);
  assert.equal(text, 'ID is common. ID laws vary, and laws vary widely.');
  assert.deepEqual(citations, [
    { phrase: 'ID', quotes: [{ id: 'x' }], occurrence: 2 },
    { phrase: 'laws vary', quotes: [{ id: 'y' }], occurrence: 2 },
  ]);
  assert.deepEqual(linkify(text, citations), { linked, errors: [] });
});

test('a citation whose phrase the text no longer holds renders as plain prose and is reported', () => {
  const { linked, errors } = linkify('The rolls were cleaned.', [{ phrase: 'rolls are stale', href: '#quote-x' }]);
  assert.equal(linked, 'The rolls were cleaned.');
  assert.deepEqual(errors, ['cites "rolls are stale", which the text does not contain']);
});

test('overlapping citations are reported, not nested', () => {
  const { errors } = linkify('one two three', [
    { phrase: 'one two', href: '#quote-x' },
    { phrase: 'two three', href: '#quote-y' },
  ]);
  assert.deepEqual(errors, ['cites "two three", which overlaps another citation']);
});

test('the text before the first card is the summary, and the cards are the body', () => {
  const body = 'Summary.\n\n### First\n\nOne.\n\n### Second\nTwo.';
  const passages = splitPassages(body);
  assert.equal(passages.summary, 'Summary.\n\n');
  assert.deepEqual(passages.cards.map((c) => c.heading), ['First', 'Second']);
  const joined = joinViewpoint(body, viewpointLinksSchema.parse({ cards: [{ heading: 'First' }, { heading: 'Second' }] }));
  assert.equal(joined.summary, 'Summary.');
  assert.equal(joined.body, '### First\n\nOne.\n\n### Second\nTwo.');
  assert.deepEqual(joined.linkErrors, []);
});

test('a viewpoint with no text before its first card is reported as having no summary', () => {
  const { linkErrors } = joinViewpoint('### First\n\nOne.', viewpointLinksSchema.parse({ cards: [{ heading: 'First' }] }));
  assert.deepEqual(linkErrors, ['has no summary: write it before the first ### heading']);
});

test('the summary takes no citations, and the links file no lead', () => {
  assert.equal(viewpointLinksSchema.safeParse({ summary: { citations: [{ phrase: 'S', href: '#quote-x' }] } }).success, false);
  assert.equal(viewpointLinksSchema.safeParse({ lead: {} }).success, false);
});

test('a passage is verified only for the text it was checked on', () => {
  const body = 'Summary.\n\n### First\n\nOne in eight records is out of date.';
  const card = splitPassages(body).cards[0];
  const links = viewpointLinksSchema.parse({
    summary: { verification: { status: 'verified', textHash: passageHash('Summary.') } },
    cards: [{ heading: 'First', citations: [{ phrase: 'One in eight', quotes: [{ id: 'x', highlight: 'one in eight' }] }], verification: { status: 'verified', textHash: passageHash(cardText(card)) } }],
  });
  const checked = joinViewpoint(body, links);
  assert.deepEqual(checked.unverified, []);
  assert.equal(checked.body, '### First\n\n[One in eight](#quote-x) records is out of date.');

  const edited = joinViewpoint(body.replace('out of date', 'wrong').replace('Summary.', 'A summary.'), links);
  assert.deepEqual(edited.unverified, [
    'the summary has changed since it was checked against its evidence',
    'card "First" has changed since it was checked against its evidence',
  ]);
});

test('cards and links-file entries that do not match by heading are reported', () => {
  const links = viewpointLinksSchema.parse({ cards: [{ heading: 'Old heading' }] });
  const { linkErrors } = joinViewpoint('Summary.\n\n### New heading\n\nText.', links);
  assert.deepEqual(linkErrors, [
    'card "New heading" has no entry in the links file',
    'the links file has an entry for "Old heading", which is no card\'s heading',
  ]);
});

test('a passage with no recorded check is unverified, and so not ready to publish', () => {
  const links = viewpointLinksSchema.parse({ cards: [{ heading: 'First' }] });
  assert.deepEqual(links.summary.verification, { status: 'unverified' });
  assert.deepEqual(links.cards[0].verification, { status: 'unverified' });
  assert.equal(verificationProblem(links.cards[0].verification, 'First\nText.'), 'has not been checked against its evidence');
});

test('a passage checked with problems is not ready to publish, and says what the agent found', () => {
  const text = 'First\nText.';
  const problems = { status: 'problems' as const, textHash: passageHash(text), notes: ['The figure is for 2023', 'The source says "about"'] };
  assert.equal(verificationProblem(problems, text), 'was checked, with problems: The figure is for 2023 / The source says "about"');
  assert.equal(verificationProblem({ ...problems, notes: undefined }, text), 'was checked, with problems: (no notes)');
  // An edit makes the check stale, whatever it found.
  assert.equal(verificationProblem(problems, 'First\nNew text.'), 'has changed since it was checked against its evidence');
  assert.equal(verificationProblem({ status: 'verified', textHash: passageHash(text) }, text), undefined);
});

test('two cards with one heading are reported, as their links-file entries are matched by heading', () => {
  const links = viewpointLinksSchema.parse({ cards: [{ heading: 'Same' }] });
  const { linkErrors } = joinViewpoint('Summary.\n\n### Same\n\nOne.\n\n### Same\n\nTwo.', links);
  assert.ok(linkErrors.includes('has two cards headed "Same": give each card its own heading'), linkErrors.join('\n'));
});

test('two links-file entries for one heading are reported, rather than one silently winning', () => {
  const visual = (title: string) => ({ cite: '#chart-a/x', kind: 'series', title });
  const links = viewpointLinksSchema.parse({ cards: [{ heading: 'First', visual: visual('One') }, { heading: 'First', visual: visual('Two') }] });
  const { linkErrors } = joinViewpoint('Summary.\n\n### First\n\nOne.', links);
  assert.deepEqual(linkErrors, ['the links file has two entries for "First"']);
});

test('a citation names quotes or an href, not both, and its highlights are kept by citation', () => {
  const card = { heading: 'First', verification: { status: 'unverified' as const } };
  assert.equal(viewpointLinksSchema.safeParse({ cards: [{ ...card, citations: [{ phrase: 'p', quotes: [{ id: 'x' }], href: '#needed' }] }] }).success, false);
  assert.equal(viewpointLinksSchema.safeParse({ cards: [{ ...card, citations: [{ phrase: 'p' }] }] }).success, false);
  assert.equal(viewpointLinksSchema.safeParse({ cards: [{ ...card, citations: [{ phrase: 'p', href: '#chart-c/o' }] }] }).success, true);
  assert.equal(viewpointLinksSchema.safeParse({ cards: [{ ...card, citations: [{ phrase: 'p', href: '#quote-x' }] }] }).success, false, 'quotes are named in `quotes`');
  const links = viewpointLinksSchema.parse({ cards: [{ ...card, citations: [{ phrase: 'One in eight', quotes: [{ id: 'x', highlight: ['one in', 'eight'] }, { id: 'y' }] }] }] });
  const joined = joinViewpoint('Summary.\n\n### First\n\nOne in eight records.', links);
  assert.deepEqual([...joined.highlights.get(citationKey(['x', 'y'], 'One in eight'))!], [['x', ['one in', 'eight']], ['y', []]]);
});

test('a position holds only for the summary and conclusion it was compared with', () => {
  const body = 'Summary.\n\n### First\n\nOne.\n\n### So do it\n\nTwo.';
  const position = {
    asks: 'Do it.',
    holders: [{ who: 'Someone', name: 'Someone', date: '2026-05', url: 'https://example.com/a', words: 'Do it.' }],
    approvedDeviations: [{ date: '2026-05-14', differs: 'Says when.', approved: 'Yes, say when.' }],
    textHash: positionHash(splitPassages(body)),
  };
  const links = viewpointLinksSchema.parse({ position });
  assert.equal(joinViewpoint(body, links).positionProblem, undefined);
  // A step may be argued differently without touching what the viewpoint asks for.
  assert.equal(joinViewpoint(body.replace('One.', 'Better evidence.'), links).positionProblem, undefined);
  assert.match(joinViewpoint(body.replace('Two.', 'Do less.'), links).positionProblem ?? '', /new summary or conclusion/);
  assert.match(joinViewpoint(body.replace('Summary.', 'Do less.'), links).positionProblem ?? '', /new summary or conclusion/);
  assert.match(joinViewpoint(body, viewpointLinksSchema.parse({})).positionProblem ?? '', /has no `position`/);
});

test('a position needs a real holder, and a deviation needs the day it was approved', () => {
  const position = { asks: 'Do it.', holders: [{ who: 'Someone', name: 'Someone', date: '2026', url: 'https://example.com/a', words: 'Do it.' }], textHash: 'x' };
  assert.equal(viewpointLinksSchema.safeParse({ position }).success, true);
  assert.equal(viewpointLinksSchema.safeParse({ position: { ...position, holders: [] } }).success, false);
  assert.equal(viewpointLinksSchema.safeParse({ position: { ...position, approvedDeviations: [{ date: '2026', differs: 'a', approved: 'b' }] } }).success, false);
});

test('a ```vis block directs a card\'s visual, and is left out of its text and its check', () => {
  const plain = 'Summary.\n\n### First\n\nOne.\n\n### Second\n\nTwo.';
  const directed = plain.replace('One.\n\n', 'One.\n\n```vis\nShow three bars:\n\n### not a heading\n* force\n```\n\n');
  assert.deepEqual(splitPassages(directed), splitPassages(plain));
  assert.deepEqual(visDirections(directed), [{ heading: 'First', direction: 'Show three bars:\n\n### not a heading\n* force' }]);
});

test('a ```vis block that is never closed is reported', () => {
  const { linkErrors } = joinViewpoint('Summary.\n\n### First\n\nOne.\n\n```vis\nShow three bars', viewpointLinksSchema.parse({ cards: [{ heading: 'First' }] }));
  assert.deepEqual(linkErrors, ['has a ```vis block with no closing ``` line']);
});
