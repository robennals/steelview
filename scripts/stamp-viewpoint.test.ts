import { test } from 'node:test';
import assert from 'node:assert/strict';
import { parse } from 'yaml';
import { joinViewpoint, viewpointLinksSchema } from '../lib/content/viewpoint-links';
import { stampLinks } from './stamp-viewpoint';

const BODY = 'Summary.\n\n### A "quoted" heading\n\nOne.\n\n### So do it\n\nTwo.';
const LINKS = `# A comment that must survive.
position:
  asks: Do it.
  holders:
    - { who: Someone, name: Someone, date: "2026", url: "https://example.com/a", words: "Do it." }
  textHash: "old"
summary:
  verification:
    status: verified
    textHash: "old"
    checkedAt: 2026-01-01
cards:
  - heading: 'A "quoted" heading'
    verification:
      status: verified
      textHash: "old"
      checkedAt: 2026-01-01
  - heading: So do it
    verification:
      status: verified
      textHash: "old"
      checkedAt: 2026-01-01
`;

test('stamping every passage and the position leaves nothing stale, and keeps the layout', () => {
  const stamped = stampLinks(LINKS, BODY, ['summary', '--position', 'A "quoted" heading', 'So do it'], '2026-02-03');
  const joined = joinViewpoint(BODY, viewpointLinksSchema.parse(parse(stamped)));
  assert.deepEqual(joined.unverified, []);
  assert.equal(joined.positionProblem, undefined);
  assert.equal(stamped.replace(/textHash: ".*"/g, 'textHash: "old"').replaceAll('2026-02-03', '2026-01-01'), LINKS);
});

test('only the passages named are stamped, so an unchecked card or position stays stale', () => {
  const joined = joinViewpoint(BODY, viewpointLinksSchema.parse(parse(stampLinks(LINKS, BODY, ['So do it'], '2026-02-03'))));
  assert.deepEqual(joined.unverified, [
    'the summary has changed since it was checked against its evidence',
    'card "A "quoted" heading" has changed since it was checked against its evidence',
  ]);
  assert.match(joined.positionProblem ?? '', /new summary or conclusion/);
});

test('a name the files do not have, or an entry with no check, is an error', () => {
  assert.throws(() => stampLinks(LINKS, BODY, ['Nowhere'], '2026-02-03'), /no entry for: Nowhere/);
  assert.throws(() => stampLinks(LINKS, BODY.replace('So do it', 'So stop'), ['So do it'], '2026-02-03'), /no card's heading/);
  assert.throws(() => stampLinks('cards:\n  - heading: So do it\n', BODY, ['So do it'], '2026-02-03'), /no textHash line/);
});
