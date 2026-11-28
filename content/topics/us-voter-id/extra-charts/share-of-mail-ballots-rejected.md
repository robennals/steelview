---
formerly: burdens-of-id-and-citizenship-rules/series
sources:
  # 15
  - united-states-evidence-shows-noncitizen-individuals
  - npr-via-during-states-primary-march
  - u-s-mail-ballots-transmitted-transmitted
  - u-s-mail-voting-mail-ballots
  - u-s-mail-ballots-transmitted-transmitted-2
  - u-s-mail-ballots-transmitted-transmitted-3
  - u-s-returned-mail-ballots-counted
  - u-s-mail-voting-mail-ballots-2
  - u-s-means-transmitted-mailed-ballots
  - u-s-these-returned-ballots-percent
  - national-bureau-using-difference-differences-design-2
  - mit-election-within-context-republican-controlled
series:
  title: 'Share of mail ballots rejected'
  subtitle: 'Texas and Georgia against the US, general elections 2016–2024'
  description: >-
    Share of returned mail ballots that were rejected (2024: not counted) in each November general election, as reported by states to the federal Election Administration and Voting Survey.
  periodLabel: November general election
  coverage:
    from: '2016'
    to: '2024'
    note: >-
      The survey has collected mail-ballot counts since 2004, but before 2016 its tables for Georgia count in-person early votes as absentee ballots (the 2012 report lists 1.9 million Georgia absentee ballots returned, against about 213,000 mail ballots in 2016), so earlier cycles are not comparable for this chart. Every general election from 2016 to the latest release (2024) is shown. Primaries are not covered by the survey; Texas's March 2022 primary is shown separately below.
  events:
    - period: '2021'
      label: 'Texas SB 1: ID number required on mail ballots'
      note: 'The ID number on the envelope must match the one on the voter''s registration record.'
      source: 2
    - period: '2021'
      label: 'Georgia SB 202: ID number replaces signature matching'
      note: 'Absentee applications and ballots are checked against an ID number instead of a signature.'
      source: 12
  breaks:
    - period: '2020'
      label: Georgia's 2020 rejections incomplete
      note: >-
        The EAC notes that Georgia's 2020 rejection count includes only ballots counties had entered into the state registration system by February 2021, "which does not necessarily include all ballots rejected by counties", so Georgia's 2020 rate is a floor.
    - period: '2024'
      label: Counted share only
      note: >-
        The 2024 state data briefs publish the share of returned mail ballots counted but not the share rejected. The 2024 points are 100 minus the counted share, which also includes any ballots neither counted nor rejected, so they slightly overstate rejection.
  source: u-s-overview-table-absentee-voting
  readings:
    - id: rejection-rate
      label: Share of returned mail ballots rejected
      unit: percent
      valueLabel: Rejected, % of returned mail ballots
      note: >-
        2016: rejected divided by returned, calculated from the counts in the 2016 report's Overview Table 2 (its own percentage column divides by ballots transmitted): Texas 8,177 / 468,150 = 1.75%, Georgia 13,677 / 213,033 = 6.42%, US 318,728 / 33,378,450 = 0.95%. 2018 and 2020: the reports' rejected share of returned ballots. 2022: the state and national data briefs' rejected share. 2024: 100 minus the briefs' counted share (US 2024: 100 − 98.8 = 1.2). National figures are the EAC's US totals, which include Texas and Georgia.
      lines:
        - name: Texas
          points: [{period: '2016', value: 1.75}, {period: '2018', value: 1.76}, {period: '2020', value: 0.8}, {period: '2022', value: 3.4}, {period: '2024', value: 3.5}]
        - name: Georgia
          points: [{period: '2016', value: 6.42}, {period: '2018', value: 3.1}, {period: '2020', value: 0.4}, {period: '2022', value: 1.5}, {period: '2024', value: 1.7}]
        - name: United States
          points: [{period: '2016', value: 0.95}, {period: '2018', value: 1.4}, {period: '2020', value: 0.8}, {period: '2022', value: 1.5}, {period: '2024', value: 1.2}]
observationMarks:
  georgia-rejections-near-national: {lines: ["Georgia", "United States"], from: "2016", to: "2024"}
  two-states-opposite: {lines: ["Texas", "Georgia"], from: "2016", to: "2024"}
  texas-still-above-baseline: {lines: ["Texas", "United States"], from: "2020", to: "2024"}
  texas-rate-fell-after-primary: {lines: ["Texas"], at: "2022"}
  texas-2018-denominator: {lines: ["Texas"], at: "2018"}
derivedFigures:
  - method: ratio-percent
    figure: 1.76%
    numerator: 9377
    denominator: 533566
    decimals: 2
  - method: complement-percent
    figure: 3.5%
    percent: 96.5
    decimals: 1
  - method: complement-percent
    figure: 1.7%
    percent: 98.3
    decimals: 1
  - method: complement-percent
    figure: 1.2%
    percent: 98.8
    decimals: 1
  - method: ratio-percent
    figure: 3.1%
    numerator: 7512
    denominator: 242661
    decimals: 1
  - method: ratio-percent
    figure: 0.4%
    numerator: 4804
    denominator: 1316165
    decimals: 1
---
## Observations {#share-of-mail-ballots-rejected--observations-rejection-rate}

### Texas has stayed well above its 2020 rate and the national rate {#share-of-mail-ballots-rejected--texas-still-above-baseline}

Texas's line rises after its ID-number rule and stays well above both its 2020 rate and the national line. [3](#source-share-of-mail-ballots-rejected-3) [4](#source-share-of-mail-ballots-rejected-4) [7](#source-share-of-mail-ballots-rejected-7) [8](#source-share-of-mail-ballots-rejected-8) [9](#source-share-of-mail-ballots-rejected-9) Texas also sent 5.8% of its 2024 mail ballots into [curing](#glossary-curing), the process for fixing errors, against 1.5% nationally. [4](#source-share-of-mail-ballots-rejected-4) [8](#source-share-of-mail-ballots-rejected-8) The figures are not split by reason, so the share due to the ID rule is unknown.

### Texas's rate fell sharply after the first primary {#share-of-mail-ballots-rejected--texas-rate-fell-after-primary}

The March 2022 primary's spike (chart below) was not repeated in November. [2](#source-share-of-mail-ballots-rejected-2) [3](#source-share-of-mail-ballots-rejected-3) The state election office credited redesigned envelopes, extra instructions, voter education and voters getting used to the rule. [2](#source-share-of-mail-ballots-rejected-2) Note too that 2020 was Texas's low point: its 2016 and 2018 rates were about twice as high. [10](#source-share-of-mail-ballots-rejected-10)

### Since SB 202, Georgia's rate has been below its 2016 and 2018 rates and near the national rate {#share-of-mail-ballots-rejected--georgia-rejections-near-national}

Georgia's line, high under signature matching in 2016 and 2018, has sat close to the national line since SB 202 replaced signatures with an ID number. [5](#source-share-of-mail-ballots-rejected-5) [6](#source-share-of-mail-ballots-rejected-6) [7](#source-share-of-mail-ballots-rejected-7) [8](#source-share-of-mail-ballots-rejected-8) [13](#source-share-of-mail-ballots-rejected-13) [10](#source-share-of-mail-ballots-rejected-10) Its 2020 point is a floor, because the state's count missed some county rejections. [9](#source-share-of-mail-ballots-rejected-9)

In a survey of county election offices, 32% said fewer mail ballots were rejected in 2022, though a plurality said the new verification had not reduced rejections. [12](#source-share-of-mail-ballots-rejected-12)

### Under their 2021 ID-number rules, Texas's rate has been above its 2016 and 2018 rates, and Georgia's below {#share-of-mail-ballots-rejected--two-states-opposite}

Texas's number had to match whichever one was on the voter's registration record, and rejections rose; Georgia's replaced signature matching, and rejections fell. [2](#source-share-of-mail-ballots-rejected-2) [12](#source-share-of-mail-ballots-rejected-12) So an ID requirement's effect on rejections depends on its design and what it replaces. It is not evidence about polling-place photo ID.

## Subtleties {#share-of-mail-ballots-rejected--subtleties-rejection-rate}

### Published Texas 2018 figures differ by denominator {#share-of-mail-ballots-rejected--texas-2018-denominator}

NPR's 1.5% for Texas in 2018 divides rejected ballots by ballots sent out; this chart divides by ballots returned, which gives 1.76%. [2](#source-share-of-mail-ballots-rejected-2) [10](#source-share-of-mail-ballots-rejected-10) Comparisons should use the same denominator on both sides.

## More {#share-of-mail-ballots-rejected--more-rejection-rate}

### What this does and does not measure {#share-of-mail-ballots-rejected--scope}

This report counts people who met an obstacle — no document, a blocked application, a rejected ballot — and estimates whether total turnout changed.

It does not establish that everyone affected was eligible: in Kansas even the state's expert implied more than 99% of suspended applicants were citizens; elsewhere it is unknown. [1](#source-share-of-mail-ballots-rejected-1) Nor does it measure fraud prevented. The national panel finds no effect on fraud, and non-citizen registration is covered in [Non-Citizens on US Voter Rolls](#chart-registrants-found). [11](#source-share-of-mail-ballots-rejected-11)

State comparisons use the federal survey's definitions. Great Britain is the only other country shown, because its Electoral Commission publishes counts of people turned away for lack of ID; other democracies' rules are in [Voter ID Rules in the US and Other Democracies](#chart-states-with-voter-id-laws).
