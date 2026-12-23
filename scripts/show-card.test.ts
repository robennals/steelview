import { test } from 'node:test';
import assert from 'node:assert/strict';
import { viewpointLinksSchema } from '../lib/content/viewpoint-links';
import { describeCard } from './show-card';

test('a card prints each claim with the words picked out and the whole quote', () => {
  const [card] = viewpointLinksSchema.parse({
    cards: [{
      heading: 'Rolls go stale',
      citations: [
        { phrase: 'one in eight', quotes: [{ id: 'pew', highlight: 'One in eight' }] },
        { phrase: 'rising', href: '#chart-rolls/trend' },
        { phrase: 'gone', quotes: [{ id: 'lost' }] },
      ],
    }],
  }).cards;
  const text = describeCard(card, new Map([['pew', { quote: 'One in eight records is wrong.', url: 'https://example.com/pew' }]]));
  assert.equal(text, `### Rolls go stale

visual: none

CLAIM one in eight
  pew <https://example.com/pew>
    picked out: One in eight
    whole quote: One in eight records is wrong.

CLAIM rising
  shown by #chart-rolls/trend

CLAIM gone
  lost <MISSING QUOTE>
    whole quote: `);
});
