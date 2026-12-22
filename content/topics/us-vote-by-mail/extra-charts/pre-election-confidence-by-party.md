---
formerly: confidence-and-disputed-results/series
sources:
  # 2
  - gallup-2024-vote-confidence-partisan-gap
  - gallup-2022-incumbent-party-more-confident
  - gallup-2026-half-confident-in-election-honesty
  - mit-election-lab-2025-winner-loser-confidence-effect
  - caltech-mit-vtp-2014-winners-more-confident
  - crs-2020-ohio-electoral-vote-objection-2005
  - gpb-2018-abrams-ends-run-without-conceding
  - house-clerk-2021-arizona-objection-failed
  - ap-2023-lake-did-not-contest-signature-matches
series:
  title: 'Pre-election confidence, by party'
  subtitle: 'Votes nationwide accurately cast and counted, Gallup, 2004–2024'
  description: >-
    Share of US adults very or somewhat confident, asked before each election. Changes of president and the disputed results in this report are marked under the chart.
  periodLabel: 'Election year'
  coverage:
    from: '2004'
    to: '2024'
    note: >-
      Gallup's whole series. It was not asked in 2010, 2012 or 2014. Midterm years (2006, 2018, 2022) ask about "the votes" rather than "the votes for president". Where a year had two readings (2004, 2016) the value is the one Gallup charts; the chart tables label each year "Jan-04" and so on. The 2024 values are from the 2024 article (all adults: "Fifty-seven percent"). Party groups exclude leaners. The Florida 2000 dispute falls before the series begins.
  events:
    - period: '2005-01'
      label: 'Ohio objection rejected'
      note: 'The House and Senate each rejected an objection to Ohio''s 2004 electoral votes.'
      source: 6
    - period: '2009'
      label: 'Obama takes office'
      source: 3
    - period: '2017'
      label: 'Trump takes office'
      source: 3
    - period: '2018-11'
      label: 'Abrams ends Georgia race without conceding'
      source: 7
    - period: '2020'
      label: 'Trump questions mail voting'
      note: 'Gallup links that year''s fall in Republican confidence to "then-President Donald Trump''s public questioning of the validity of mail voting".'
      source: 2
    - period: '2021-01'
      label: 'House rejects objections; Biden takes office'
      source: 8
    - period: '2023-05'
      label: 'Lake''s signature claim dismissed'
      source: 9
  source: gallup-2022-election-confidence-by-party-table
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
  confidence-follows-power: {lines: ["Republicans", "Democrats"]}
  mail-claims-2020: {lines: ["Republicans"], from: "2018", to: "2020"}
  not-at-all-confident-grew: {lines: ["All adults"]}
---
## Observations {#pre-election-confidence-by-party--observations-gallup-accuracy-party}

### Voters of the president's party were usually the more confident in the count {#pre-election-confidence-by-party--confidence-follows-power}

Republicans were more confident than Democrats under George W. Bush until the two tied in 2008, and Democrats more confident under Barack Obama and Joe Biden. Under Donald Trump, Republicans led in 2018 but not in 2020 (changes of president are marked under the chart). [1](#source-pre-election-confidence-by-party-1) [2](#source-pre-election-confidence-by-party-2) The gap reached a record 56 points in 2024. [1](#source-pre-election-confidence-by-party-1)

A study pooling about 30 national surveys from 2000 to 2012 finds "a consistent relationship between voting for the winner and confidence in election administration". [5](#source-pre-election-confidence-by-party-5)

### In 2020 Republican confidence fell before the count, amid attacks on mail voting {#pre-election-confidence-by-party--mail-claims-2020}

Gallup's 2020 reading was taken before the election. It ties that year's fall in Republican confidence, under a Republican president, to "then-President Donald Trump's public questioning of the validity of mail voting". [2](#source-pre-election-confidence-by-party-2)

After the result, Republican confidence fell further, to 22% in MIT's post-election survey (chart below). [4](#source-pre-election-confidence-by-party-4)

### The share with no confidence at all has grown {#pre-election-confidence-by-party--not-at-all-confident-grew}

More than half of Americans have been confident in every Gallup reading since 2004. [2](#source-pre-election-confidence-by-party-2) But the share "not at all confident" rose from 6% in 2004 to 19% in 2024. [1](#source-pre-election-confidence-by-party-1)

## More {#pre-election-confidence-by-party--more-gallup-accuracy-party}

### About this report's data {#pre-election-confidence-by-party--about}

**What this measures.** Opinion surveys of adults (Gallup) or registered voters (Pew, MIT), and the court and congressional record of six disputed results. Pew counts independents who lean to a party with that party; Gallup does not, so each pollster's series is shown separately.

**What it does not measure.** Confidence is belief, not evidence about whether ballots were counted correctly. For what is known about late ballots and counting, see [ballot deadlines and counting speed](#chart-deadlines-for-mail-ballots-to-arrive).

**How it compares.** The only consistent cross-country measure here is Gallup's World Poll honesty question, published as a global median rather than country by country.

**Why these six disputes.** They are prominent recent cases in which a losing side challenged a result, not a complete list. Bridgeport is included because a court voided the result; most local disputes are not shown.

**Common mistakes.** Lower confidence in mail ballots is often read as evidence of mail fraud; it measures belief, and the people who use mail ballots trust them most.
