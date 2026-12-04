import { test } from 'node:test';
import assert from 'node:assert/strict';
import { backedRoughly, canonical, collectQuotes, figuresIn, quoteCorpus, quotedSomewhere } from './quoted-figures';

test('extracts money, percentages and comma-grouped thousands', () => {
  assert.deepEqual(
    figuresIn('It cost £15.3 billion, or £4,500 a head — 5.7% of 46,500 people.'),
    ['£15.3 billion', '£4,500', '5.7%', '46,500']
  );
});

test('skips 100% only where it is the whole shares are measured against', () => {
  assert.deepEqual(figuresIn('Shares do not sum to 100%; others add up to 100 percent.'), []);
  assert.deepEqual(figuresIn('No 100%-minus calculation is justified. 100% means traffic as usual.'), []);
  assert.deepEqual(figuresIn('Turnout was 100% in one ward, and they sum to 100.5%.'), ['100%', '100.5%']);
});

test('does not extract years, ordinals or bare small integers', () => {
  // These are the patterns the audit deliberately ignores: matching them
  // would bury the real findings under noise nobody can cherry-pick with.
  assert.deepEqual(figuresIn('In 2024 the third of five routes took 900 people.'), []);
});

test('a figure does not swallow the sentence comma after it', () => {
  assert.deepEqual(figuresIn('worth £84,000, and no more'), ['£84,000']);
  assert.deepEqual(figuresIn('worth 46,500, and no more'), ['46,500']);
});

test('a line-wrapped quote still matches a figure written inline', () => {
  const corpus = quoteCorpus(['the contracts are now expected to cost £15.3\n      billion in total']);
  assert.equal(quotedSomewhere('£15.3 billion', corpus), true);
});

test('thousands separators and scale words are normalised away', () => {
  const corpus = quoteCorpus(['46500 arrivals were detected', 'a cost of £15.3bn']);
  assert.equal(quotedSomewhere('46,500', corpus), true);
  assert.equal(quotedSomewhere('£15.3 billion', corpus), true);
});

test('a figure that is only a fragment of a longer number does not count as quoted', () => {
  // The whole point of the audit is that "500" in prose is not sourced by a
  // quote that happens to say "1,500".
  const corpus = quoteCorpus(['the figure was 1,500 in that year']);
  assert.equal(quotedSomewhere('500', corpus), false);
  assert.equal(quotedSomewhere('1,500', corpus), true);
});

test('a decimal is not matched by its integer part', () => {
  const corpus = quoteCorpus(['the rate was 13.5% of adults']);
  assert.equal(quotedSomewhere('13%', corpus), false);
  assert.equal(quotedSomewhere('13.5%', corpus), true);
});

test('an unquoted figure is reported', () => {
  const corpus = quoteCorpus(['net migration was 728,000']);
  assert.equal(quotedSomewhere('£166,000', corpus), false);
});

test('collectQuotes finds quotes at any depth, including a future series source', () => {
  const frontmatter = {
    claim: 'A claim',
    sources: [{ quote: 'from a source' }],
    // The `series` field is a later round; the audit must pick its quoted
    // source up without being changed when it lands.
    series: { source: { quote: 'from the series source' } },
  };
  assert.deepEqual(collectQuotes(frontmatter), ['from a source', 'from the series source']);
});

test('canonical folds case, separators and scale words onto one form', () => {
  assert.equal(canonical('£15.3 Billion'), '£15.3bn');
  assert.equal(canonical('1,469,000'), '1469000');
  assert.equal(canonical('£4.5m'), '£4.5mn');
});

// Regression coverage for the false-positive bug: a figure genuinely quoted
// verbatim was reported as unmatched purely because of what sat next to it
// inside the quote (punctuation, another number, or a line wrap), because
// the old implementation stripped all whitespace and substring-searched a
// single blob, so anything non-digit-non-dot adjacent to the figure read as
// "still part of the number".

test('a full stop immediately after a figure in its own quote does not break the match', () => {
  const corpus = quoteCorpus(['whilst for the other occupations it is +£166,000. Care workers are...']);
  assert.equal(quotedSomewhere('£166,000', corpus), true);
});

test('a comma, closing parenthesis or quote mark immediately after a figure does not break the match', () => {
  assert.equal(quotedSomewhere('£166,000', quoteCorpus(['the estimate was £166,000, according to the report'])), true);
  assert.equal(quotedSomewhere('£166,000', quoteCorpus(['the estimate (£166,000) was disputed'])), true);
  assert.equal(quotedSomewhere('£166,000', quoteCorpus(['described as "£166,000" in the filing'])), true);
});

test('a figure immediately followed by an unrelated digit in running prose still matches', () => {
  // The actual bug that shipped: "Age band ... £22,300 30-39 £28,000 ..." —
  // stripping all whitespace before searching fused "£22,300" with the "30"
  // that starts the next age band, so the genuine quote read as unmatched.
  const corpus = quoteCorpus(['Age band fiscal breakeven estimate 18-29 £22,300 30-39 £28,000 40-49 £32,300']);
  assert.equal(quotedSomewhere('£22,300', corpus), true);
  assert.equal(quotedSomewhere('£28,000', corpus), true);
  assert.equal(quotedSomewhere('£32,300', corpus), true);
});

test('a figure is not matched by a quote that only contains a longer number sharing its digits', () => {
  // The inverse of the case above: £22,300 must not be considered quoted
  // merely because the corpus contains £122,300.
  const corpus = quoteCorpus(['the record year saw £122,300 spent per claimant']);
  assert.equal(quotedSomewhere('£22,300', corpus), false);
  assert.equal(quotedSomewhere('£122,300', corpus), true);
});

test('a quote split across YAML lines still matches, including mid-quote punctuation', () => {
  const corpus = quoteCorpus([
    'contracts costed at £4.5 billion over ten years are now expected to\ncost £15.3\n  billion, driven by hotel use.',
  ]);
  assert.equal(quotedSomewhere('£4.5 billion', corpus), true);
  assert.equal(quotedSomewhere('£15.3 billion', corpus), true);
});

test('non-breaking or unusual whitespace inside a quoted figure still matches', () => {
  const corpus = quoteCorpus(['the contracts are now expected to cost £15.3 billion in total']);
  assert.equal(quotedSomewhere('£15.3 billion', corpus), true);
});

test('a unit-word figure is not treated as equivalent to a fully digit-grouped restatement', () => {
  // Deliberate choice: "£2.2 million" in prose is not considered sourced by
  // a quote that only ever writes "£2,200,000" (or vice versa). Equating
  // them would mean parsing numeric magnitude out of arbitrary text, which
  // risks matching figures that merely share a value by coincidence.
  const corpus = quoteCorpus(['the total came to £2,200,000 across the period']);
  assert.equal(quotedSomewhere('£2.2 million', corpus), false);
});

test('a unit-word figure matches a quote that restates it the same way', () => {
  const corpus = quoteCorpus(['average lifetime contribution of £2.2 million. This accounts for 39% of the total.']);
  assert.equal(quotedSomewhere('£2.2 million', corpus), true);
});

// Percent words, dollars and trailing zeros (spec 3.6).

test('"1.4 percent" in prose matches a quote that writes "1.4%", and the reverse', () => {
  assert.equal(quotedSomewhere('1.4 percent', quoteCorpus(['the rate was 1.4% that year'])), true);
  assert.equal(quotedSomewhere('1.4%', quoteCorpus(['the rate was 1.4 percent that year'])), true);
  assert.equal(quotedSomewhere('1.4 per cent', quoteCorpus(['the rate was 1.4 percent that year'])), true);
});

test('"6.7 percent" is extracted as a figure', () => {
  assert.deepEqual(figuresIn('a claim of 6.7 percent of ballots'), ['6.7 percent']);
  assert.deepEqual(figuresIn('a claim of 6.7 per cent of ballots'), ['6.7 per cent']);
});

test('"percentage points" is not read as a percentage', () => {
  // "3 percentage points" is a difference, not a share; and a bare 3 is never a needle.
  assert.deepEqual(figuresIn('a gap of 3 percentage points'), []);
});

test('"$50" is extracted and matches "$50" but not "£50"', () => {
  assert.deepEqual(figuresIn('fees run from $50 to $125.'), ['$50', '$125']);
  assert.equal(quotedSomewhere('$50', quoteCorpus(['costs of $50 or more'])), true);
  assert.equal(quotedSomewhere('$50', quoteCorpus(['costs of £50 or more'])), false);
  assert.equal(quotedSomewhere('€50', quoteCorpus(['costs of $50 or more'])), false);
});

test('a dollar figure with a scale word matches its abbreviation', () => {
  assert.equal(quotedSomewhere('$4.5 million', quoteCorpus(['a budget of $4.5m in total'])), true);
});

test('"1.0%" matches "1%" and "2.50" matches "2.5"', () => {
  assert.equal(quotedSomewhere('1.0%', quoteCorpus(['about 1% of voters'])), true);
  assert.equal(quotedSomewhere('1%', quoteCorpus(['about 1.0% of voters'])), true);
  assert.equal(quotedSomewhere('$2.50', quoteCorpus(['a fee of $2.5 per card'])), true);
  // Only trailing zeros go: 1.05% is not 1.5%.
  assert.equal(quotedSomewhere('1.5%', quoteCorpus(['about 1.05% of voters'])), false);
});

test('canonical folds percent words and trailing zeros, and keeps currency symbols', () => {
  assert.equal(canonical('1.4 percent'), '1.4%');
  assert.equal(canonical('1.4 per cent'), '1.4%');
  assert.equal(canonical('1.4 pct'), '1.4%');
  assert.equal(canonical('1.0%'), '1%');
  assert.equal(canonical('2.50'), '2.5');
  assert.equal(canonical('$5'), '$5');
  assert.equal(canonical('£5'), '£5');
});

test('a scale word at the end of a range applies to both ends', () => {
  assert.deepEqual(figuresIn('$2–3 billion a month'), ['$2 billion', '$3 billion']);
  assert.deepEqual(figuresIn('between £50 and £60 million'), ['£50 million', '£60 million']);
  const corpus = quoteCorpus(['an incremental cost of between $25 and $35 billion']);
  assert.equal(quotedSomewhere('$25 billion', corpus), true);
  assert.equal(quotedSomewhere('$35 billion', corpus), true);
});

test('a scale word stays on its own figure when no range joins them', () => {
  assert.deepEqual(figuresIn('$2 in 2024 and 3 billion people'), ['$2']);
});

test('a quote of bare table numbers counts in the unit its source declares', () => {
  const quotes = collectQuotes({
    sources: [
      { quote: 'Brent Spot Price (Dollars per Barrel) 71.32 138.21', quoteUnit: '$' },
      { quote: 'Registration: Mississippi 69.9 Virginia 57.4', quoteUnit: '%' },
      { quote: 'Exports 12.5' },
    ],
  });
  const corpus = quoteCorpus(quotes);
  assert.equal(quotedSomewhere('$71.32', corpus), true);
  assert.equal(quotedSomewhere('69.9 percent', corpus), true);
  assert.equal(quotedSomewhere('$12.5', corpus), false);
  assert.equal(quotedSomewhere('£71.32', corpus), false);
});

test('a percentage spelled out in a quote matches its digits', () => {
  const corpus = quoteCorpus(['the share never exceeded one percent', 'up nearly Two per cent']);
  assert.equal(quotedSomewhere('1%', corpus), true);
  assert.equal(quotedSomewhere('2%', corpus), true);
});

test('a spelled-out fraction or compound of a percent is not that percentage', () => {
  const corpus = quoteCorpus(['rose from two-tenths of one percent', 'and twenty-five percent']);
  assert.equal(quotedSomewhere('1%', corpus), false);
  assert.equal(quotedSomewhere('5%', corpus), false);
});

test('a thousands group set with a non-breaking space is one number', () => {
  assert.equal(quotedSomewhere('1,000', quoteCorpus(['de moins de 1 000 habitants'])), true);
  assert.equal(quotedSomewhere('12,500', quoteCorpus(['environ 12 500 habitants'])), true);
});

test('table columns separated by plain spaces stay separate numbers', () => {
  assert.equal(quotedSomewhere('1,000', quoteCorpus(['Region 1 000 total'])), false);
});

test('a thin space groups thousands as a non-breaking one does', () => {
  assert.equal(quotedSomewhere('3,200,000', quoteCorpus(['Iran 3\u2009200\u2009000 displaced'])), true);
});

test('a claim may round a source\'s figure for readability, or bound it', () => {
  const corpus = quoteCorpus(['The effect was 5.2%, against 0.65% for prices; 45,755 people came, and £3.9 billion was spent.']);
  // Rounded to the precision the claim writes it to.
  assert.ok(backedRoughly('5%', 'cut the lowest wages by about ', corpus));
  assert.ok(backedRoughly('46,000', 'about ', corpus));
  assert.ok(backedRoughly('£4 billion', 'about ', corpus));
  assert.equal(backedRoughly('6%', 'about ', corpus), false, '5.2% does not round to 6%');
  assert.equal(backedRoughly('5.1%', '', corpus), false, 'a figure written to a decimal place is held to it');
  // A bound holds a figure on its side of it, within a factor of ten.
  assert.ok(backedRoughly('1%', 'raises house prices by under ', corpus));
  assert.equal(backedRoughly('1%', 'by over ', quoteCorpus(['It was 0.65%.'])), false, 'a bound is on one side of its figure');
  assert.equal(backedRoughly('100%', 'under ', corpus), false, 'a bound ten times past the figure says nothing');
  // Units must agree.
  assert.equal(backedRoughly('5', 'about ', corpus), false);
});
