---
formerly: burdens-of-id-and-citizenship-rules/georgia-midterm-gap
sources:
  # 32
  - stance: complicates
    quote: >-
      Our post-election telephone survey of Georgia voters included more than 1,200 Georgians who participated in the 2022 midterm election. … Overall, only 1.1% of survey respondents reported they encountered an issue while casting their ballot. Of those who voted in-person (Election Day or Early In-Person), 75% reported wait times of ten minutes or less. In terms of overall voting experience, 72% rated their experience as excellent, up from 55% of voters following the 2020 presidential contest.
    title: Gauging the Effects of SB 202 on Voting in Georgia
    url: https://electionlab.mit.edu/sites/default/files/2024-05/5_sb202-MEDSLReport.pdf
    publisher: MIT Election Data and Science Lab (report by M.V. Hood III and Seth C. McKee)
    date: '2024-05'
  # 34
  - stance: supports
    quote: |-
      Turnout in Georgia is especially worthy of examination, considering that its newly enacted Senate Bill 202 erected multiple barriers to voting in the state.

      … White turnout was 8.6 percentage points higher than nonwhite turnout in the midterm election this year — higher than any general election in the past decade, and roughly 50 percent higher than in the last two midterms.

      … Several factors affect turnout, including poll site resources and weather, among others, so we cannot say whether the passage of S.B. 202 is the cause of the turnout gaps’ growth.
    title: Georgia’s Racial Turnout Gap Grew in 2022
    url: https://www.brennancenter.org/our-work/analysis-opinion/georgias-racial-turnout-gap-grew-2022
    publisher: Brennan Center for Justice
    date: '2022-12-16'
  # 35
  - stance: complicates
    quote: >-
      One takeaway is that the gap in turnout rates between white and Black voters in Georgia grew by 3 percentage points between 2020 and 2024 … That’s roughly equal to how much the turnout gap grew between 2016 and 2020, but looking only at the change in the gap can be misleading. Between 2016 and 2020, turnout among both white and Black voters increased, but it increased more for white voters; that’s what drove up the turnout gap. This year, white turnout went up again in Georgia, but Black turnout declined by 0.6 points.
    title: Racial Turnout Gap Grew in Georgia — Again
    url: https://www.brennancenter.org/our-work/analysis-opinion/racial-turnout-gap-grew-georgia-again
    publisher: Brennan Center for Justice
    date: '2024-12-23'
  - stance: supports
    quote: |-
      Overview Table 2: Absentee Voting
      … Total Voter Turnout, Total Ballots Transmitted, Total Ballots Returned, Counted Total, Pct. Returned, Rejected Total, Pct. Transmitted
      … Georgia 4,147,161 236,925 213,033 199,356 93.58 13,677 5.77 0 0.00
      … Texas 8,701,152 520,027 468,150 449,258 95.96 8,177 1.57 10,715 2.29
      … U.S. TOTAL 140,114,502 41,651,526 33,378,450 32,982,211 98.81 318,728 0.77 77,511 0.23

      … (7) Ballots Rejected, Pct uses question C4b divided by question C1a
    title: The Election Administration and Voting Survey 2016 Comprehensive Report
    url: https://www.eac.gov/sites/default/files/eac_assets/1/6/2016_EAVS_Comprehensive_Report.pdf
    publisher: U.S. Election Assistance Commission
    date: 2017-06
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
  source:
    stance: supports
    quote: >-
      To estimate the racial turnout rate in each election, we leverage snapshots from L2 following the general elections. These are dated 5/16/2015, 1/27/2017, 12/22/2018, 2/4/2021, and 11/20/2022. … We sum the predicted probabilities to determine the number of ballots cast by voters of each race/ethnicity. In each year, the denominator is taken from 5-year ACS estimates of the citizen voting age population (CVAP).
    title: Georgia’s Racial Turnout Gap Grew in 2022 (charts and methods note)
    url: https://www.brennancenter.org/our-work/analysis-opinion/georgias-racial-turnout-gap-grew-2022
    publisher: Brennan Center for Justice
    date: '2022-12-16'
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
