---
formerly: opinion-and-confidence-in-elections/gallup-accuracy
sources:
  # 8
  - gallup-2024-57-percent-confident-record-gap
  - gallup-2022-majority-confident-in-accuracy
  - caltech-mit-2014-winners-more-confident
  - stewart-2018-winners-effect-faded
  - gallup-2026-49-percent-trust-honesty
  - yale-isps-2018-winner-effect-2016
series:
  title: 'Confidence votes are counted accurately'
  subtitle: 'Nationwide, asked before each election, by party (Gallup), 2004–2024'
  description: >-
    Share of US adults very or somewhat confident, asked before each election. Changes of president are marked under the chart.
  periodLabel: 'Election year'
  coverage:
    from: '2004'
    to: '2024'
    note: >-
      Gallup's whole series. It was not asked in 2010, 2012 or 2014. Midterm years (2006, 2018, 2022) ask about "the votes" rather than "the votes for president". Where a year had two readings (2004, 2016) the value is the one Gallup charts. Party groups exclude leaners. Points to 2022 are from this article's two trend tables; the 2024 points are from Gallup's 2024 release (source 8), whose table of each presidential election repeats the earlier presidential-year values.
  events:
    - period: '2009'
      label: 'Obama takes office'
      source: 5
    - period: '2017'
      label: 'Trump takes office'
      source: 5
    - period: '2020'
      label: 'Trump questions mail voting'
      note: 'Gallup links that year''s fall in Republican confidence to "then-President Donald Trump''s public questioning of the validity of mail voting".'
      source: 2
    - period: '2021'
      label: 'Biden takes office'
      source: 5
  source: gallup-2022-accuracy-confidence-trend
  readings:
    - id: gallup-accuracy-party
      label: 'Very or somewhat confident'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: All adults
          color: grey
          points: [{period: '2004', value: 72}, {period: '2006', value: 75}, {period: '2008', value: 59}, {period: '2016', value: 66}, {period: '2018', value: 70}, {period: '2020', value: 59}, {period: '2022', value: 63}, {period: '2024', value: 57}]
        - name: Republicans
          color: red
          points: [{period: '2004', value: 87}, {period: '2006', value: 92}, {period: '2008', value: 57}, {period: '2016', value: 55}, {period: '2018', value: 77}, {period: '2020', value: 44}, {period: '2022', value: 40}, {period: '2024', value: 28}]
        - name: Independents
          points: [{period: '2004', value: 69}, {period: '2006', value: 70}, {period: '2008', value: 63}, {period: '2016', value: 59}, {period: '2018', value: 64}, {period: '2020', value: 57}, {period: '2022', value: 67}, {period: '2024', value: 58}]
        - name: Democrats
          color: blue
          points: [{period: '2004', value: 59}, {period: '2006', value: 66}, {period: '2008', value: 57}, {period: '2016', value: 85}, {period: '2018', value: 69}, {period: '2020', value: 76}, {period: '2022', value: 85}, {period: '2024', value: 84}]
observationMarks:
  confidence-follows-power: {lines: ["Republicans", "Democrats"], from: "2004", to: "2024"}
  level-versus-not-at-all: {lines: ["All adults"]}
  exceptions-2008-2020: {lines: ["Republicans", "Democrats"], from: "2008", to: "2020"}
  gallup-gap-record-2024: {lines: ["Republicans", "Democrats"], at: "2024"}
---
## Observations {#gallup-accuracy--observations-gallup-accuracy-party}

### Confidence in the count has mostly followed the party in power {#gallup-accuracy--confidence-follows-power}

Republicans were more confident than Democrats under George W. Bush, the two converged in 2008, and Democrats were more confident under Barack Obama and Joe Biden (changes of president are marked under the chart). [1](#source-gallup-accuracy-1) [2](#source-gallup-accuracy-2) The gap reached a record 56 points in 2024. [1](#source-gallup-accuracy-1)

A study pooling about 30 national surveys from 2000 to 2012 finds "a consistent relationship between voting for the winner and confidence". It attributes the decade's fall in national confidence almost entirely to "a forty-point decline among Republicans". [3](#source-gallup-accuracy-3)

### The exceptions point to what leaders say, not only who wins {#gallup-accuracy--exceptions-2008-2020}

Gallup names two exceptions. In 2008 both parties stood at 57%, and in 2020 Republican confidence fell under a Republican president "amid then-President Donald Trump's public questioning of the validity of mail voting" (marked on the chart). [2](#source-gallup-accuracy-2)

A study of 2016 finds the winner effect outweighed pre-election "rigged" messaging from elites. [6](#source-gallup-accuracy-6) In 2018 there was essentially no winner effect at all. [4](#source-gallup-accuracy-4)

### The national level has not collapsed; the share with no confidence has grown {#gallup-accuracy--level-versus-not-at-all}

More than half of Americans have been confident in every Gallup reading since 2004 (chart), most of all in 2004 and 2006. [2](#source-gallup-accuracy-2) But the share "not at all confident" rose from 6% in 2004 to 19% in 2024. [1](#source-gallup-accuracy-1)

Confidence in one's own polling place is higher: 76% in 2024. [1](#source-gallup-accuracy-1)

### The party gap reached 56 points in 2024, the widest on the chart {#gallup-accuracy--gallup-gap-record-2024}

84% of Democrats against 28% of Republicans, which Gallup calls a record. [1](#source-gallup-accuracy-1)
