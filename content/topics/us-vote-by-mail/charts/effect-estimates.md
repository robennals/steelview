---
formerly: mail-voting-use-and-effects/effect-estimates
sources:
  # 13
  - mit-election-thirty-seven-percent-democrats
  - proceedings-national-looking-across-columns-we
  - proceedings-national-specification-we-estimate-democratic
  - proceedings-national-while-standard-errors-these
  - stanford-democracy-focusing-natural-experiments-texas
  - stanford-democracy-while-rates-absentee-voting
figure:
  kind: estimateRange
  title: 'Effects of mail-voting rules'
  subtitle: 'Percentage points of turnout and party share, from two studies'
  description: >-
    Estimates from two studies, in percentage points, against no effect: universal mail ballots in California, Utah and Washington counties, 1996–2018, and no-excuse eligibility at age 65 in Texas in 2020.
  valueLabel: 'Estimated effect, percentage points'
  format: {unit: number, decimals: 2}
  intervalLabel: Range across the study's models, or upper 95% confidence bound
  nullValue: 0
  nullLabel: No effect
  note: >-
    Universal mail on turnout is a share of the citizen voting-age population; the paper gives confidence ranges for it, which are not quoted here. Universal mail on the Democratic share of turnout is 0.1 points in the specifications with trends (0.7 in the simplest model; California and Utah only). For the last two estimates only the upper 95% bound is quoted, so each is drawn as its central estimate with a short dashed tail up to that bound, and the table's Includes column reads "—": without a lower bound, the figures cannot say whether the interval includes no effect.
  estimates:
    - {label: 'Universal mail ballots: turnout', year: '1996–2018', low: 2.1, high: 2.2, asPublished: 2.1 to 2.2%, note: "Range across the study's specifications, not a confidence interval.", source: 2}
    - {label: 'Universal mail ballots: Democratic share', year: '1996–2018', estimate: 0.1, high: 0.3, asPublished: only 0.1%, note: 'Democratic share of turnout. Upper bound of the 95% confidence interval, "only about 0.3%".', source: 3}
    - {label: 'No-excuse eligibility at 65: turnout', year: 'Texas 2020', estimate: 0.02, high: 0.26, note: Upper bound of the 95% confidence interval., source: 5}
observationMarks:
  universal-mail-raised-turnout-modestly: {rows: ["Universal mail ballots: turnout"]}
  no-partisan-tilt: {rows: ["Universal mail ballots: Democratic share"]}
  eligibility-shifted-method: {rows: ["No-excuse eligibility at 65: turnout"]}
  studies-predate-split: {rows: ["Universal mail ballots: turnout", "Universal mail ballots: Democratic share"]}
---
## Observations {#effect-estimates--observations-effect-estimates}

### Sending every voter a ballot raised turnout by about two points {#effect-estimates--universal-mail-raised-turnout-modestly}

As California, Utah and Washington counties switched to universal mail ballots between 1996 and 2018, turnout rose by about 2 points of the citizen voting-age population (chart). [2](#source-effect-estimates-2) That is a real but small effect, and it comes from years before mail voting split by party.

### Universal mail moved the Democratic share of turnout by only 0.1 points {#effect-estimates--no-partisan-tilt}

The same study found universal mail raised the Democratic share of turnout by only 0.1 points with trends included, with an upper bound of "only about 0.3%". [3](#source-effect-estimates-3) Vote-share effects were "modest or null". [4](#source-effect-estimates-4)

In Texas and Indiana in 2020, being old enough for no-excuse mail voting "did not substantially increase Democratic turnout relative to Republican turnout". [5](#source-effect-estimates-5)

### No-excuse eligibility in 2020 changed how people voted, not whether {#effect-estimates--eligibility-shifted-method}

Texans who had just become old enough to vote by mail without an excuse turned out at almost the same rate as those a year younger (chart). [5](#source-effect-estimates-5) They voted by mail more and early in person less. [6](#source-effect-estimates-6)

## Subtleties {#effect-estimates--subtleties-effect-estimates}

### The effect studies predate the party split in mail voting {#effect-estimates--studies-predate-split}

The universal-mail study ends in 2018, and the no-excuse study covers one election. [2](#source-effect-estimates-2) [5](#source-effect-estimates-5) Since 2020, Democrats have used mail far more than Republicans. [1](#source-effect-estimates-1) Whether a rule change now would shift party shares is not measured by either study.
