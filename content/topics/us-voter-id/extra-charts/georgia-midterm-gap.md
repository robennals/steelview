---
formerly: burdens-of-id-and-citizenship-rules/georgia-midterm-gap
sources:
  # 32
  - mit-election-lab-2024-georgia-survey-1-percent-issues
  - brennan-center-2022-georgia-racial-gap-grew
  - brennan-center-2024-georgia-racial-gap-grew
  - eac-2017-absentee-ballots-2016-by-state
series:
  title: 'Racial turnout gaps in Georgia'
  subtitle: 'Percentage points, white minus nonwhite and Black turnout, 2014–2022'
  description: >-
    Turnout of white citizens of voting age minus turnout of nonwhite and of Black citizens, in percentage points, from the Brennan Center's voter-file analysis. SB 202 was enacted in 2021, so 2022 is the first general election under it.
  periodLabel: November general election
  coverage:
    from: '2014'
    to: '2022'
    note: >-
      Every general election in the analysis is shown. The Brennan Center's later 2024 analysis uses a different turnout estimate and is shown separately; the two cannot be joined into one line.
  breaks: []
  source: brennan-center-2022-georgia-turnout-gap-methods
  readings:
    - id: georgia-gap
      label: Turnout gap
      unit: percent
      valueLabel: White turnout minus group turnout (percentage points)
      note: >-
        Values are the article's Datawrapper chart data ("White-Nonwhite Turnout Gap in Georgia, 2014–2022" and "White-Black Turnout Gap in Georgia, 2014–2022"), rounded to one decimal; for example the published 2022 gaps are 8.5546 and 7.3364. Race is self-reported or modelled by the data vendor; turnout is ballots cast over citizen voting-age population. The vertical unit is percentage points of turnout, not a percentage of the electorate.
      lines:
        - name: White minus nonwhite
          points: [{period: '2014', value: 6.0}, {period: '2016', value: 6.6}, {period: '2018', value: 5.4}, {period: '2020', value: 6.3}, {period: '2022', value: 8.6}]
        - name: White minus Black
          points: [{period: '2014', value: 3.3}, {period: '2016', value: 6.0}, {period: '2018', value: 3.9}, {period: '2020', value: 6.4}, {period: '2022', value: 7.3}]
observationMarks:
  georgia-gap-widened-2022: {lines: ["White minus nonwhite"], at: "2022"}
  georgia-gap-predates-sb202: {lines: ["White minus Black"], from: "2014", to: "2020"}
  georgia-few-problems-2022: {lines: ["White minus nonwhite"], at: "2022"}
derivedFigures:
  - method: ratio-percent
    figure: 6.4%
    numerator: 13677
    denominator: 213033
    decimals: 1
---
## Observations {#georgia-midterm-gap--observations-georgia-gap}

### Georgia's racial turnout gap widened in 2022, the first general election under SB 202 {#georgia-midterm-gap--georgia-gap-widened-2022}

In November 2022 the gap between white and nonwhite turnout was the widest since at least 2014. [2](#source-georgia-midterm-gap-2)

### The gap was already moving before SB 202, and its authors do not attribute it to the law {#georgia-midterm-gap--georgia-gap-predates-sb202}

The white–Black gap also rose in 2016 and 2020 before the law and fell in the 2018 midterm. [5](#source-georgia-midterm-gap-5) The Brennan Center, which wrote that SB 202 "erected multiple barriers to voting", says "we cannot say whether the passage of S.B. 202 is the cause" of the 2022 widening. [2](#source-georgia-midterm-gap-2) Its 2024 analysis is in the next chart. [3](#source-georgia-midterm-gap-3)

### Georgia voters reported few problems in 2022 {#georgia-midterm-gap--georgia-few-problems-2022}

In a survey of more than 1,200 Georgians who voted in 2022, few reported problems: [1](#source-georgia-midterm-gap-1)

- 1.1% said they had a problem casting a ballot.
- 75% of in-person voters waited ten minutes or less.
- 72% rated their experience excellent, up from 55% after 2020.

The survey reached only people who voted, so it cannot show how many were deterred.
