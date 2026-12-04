---
formerly: mail-ballot-rejection-and-signature-checks/rejection-gaps
sources:
  # 19
  - washington-auditor-2022-rejections-by-age-and-race
  - washington-auditor-2022-first-time-voters-rejected-more
  - washington-auditor-2022-county-biggest-rejection-factor
  - election-law-blog-2020-florida-young-voters-rejected-more
  - dartmouth-2020-inexperienced-mail-voters-rejected-more
figure:
  kind: dataTable
  title: 'Mail-ballot rejections, by group'
  subtitle: 'What Washington''s auditor and Florida studies found'
  description: 'Findings the rejection charts cannot show: comparisons after controls, for mismatches alone, and from other studies.'
  caption: One card per finding
  layout: cards
  leadColumn: finding
  columns:
    - key: who
      label: Who
      rowHeader: true
    - key: finding
      label: Finding
      sortable: false
  rows:
    - who: 'Youngest voters, Washington, 2020'
      finding:
        value: 'After controls, "almost three times more likely" to be rejected than the oldest voters; "consistent when we considered only ballots rejected for mismatched signatures"'
        sources:
          - 1
    - who: 'First-time voters, Washington, 2020'
      finding:
        value: 'Rejection rate "more than five times greater than for voters with previous voting experience"'
        sources:
          - 2
    - who: 'County of the ballot, Washington, 2020'
      finding:
        value: '"the most significant variable related to rejection"; for mismatches alone, "ballots from two counties having 18 times the likelihood of rejection as another county"'
        sources:
          - 3
    - who: 'Younger voters, Florida, 2018'
      finding:
        value: '"younger voters and voters needing assistance are disproportionately likely to have their VBM ballots rejected"'
        sources:
          - 4
    - who: 'Inexperienced mail voters, Florida, 2016 and 2018'
      finding:
        value: '"three and 2.75 times more likely, respectively" to be rejected than experienced mail voters'
        sources:
          - 5
observationMarks:
  florida-young-and-inexperienced: {rows: ["Younger voters, Florida, 2018", "Inexperienced mail voters, Florida, 2016 and 2018"]}
  county-strongest-predictor: {rows: ["County of the ballot, Washington, 2020"]}
  youngest-mismatches-alone: {rows: ["Youngest voters, Washington, 2020"]}
  first-time-voters-rejected-more: {rows: ["First-time voters, Washington, 2020"]}
---
## Observations {#rejection-gaps--observations-rejection-gaps}

### The youngest voters' gap held for mismatched signatures alone {#rejection-gaps--youngest-mismatches-alone}

After controls, the youngest voters were almost three times as likely as the oldest to be rejected, and the audit calls this "consistent when we considered only ballots rejected for mismatched signatures". [1](#source-rejection-gaps-1)

### First-time voters were rejected far more than others {#rejection-gaps--first-time-voters-rejected-more}

First-time voters were rejected at more than five times the rate of voters who had voted before. [2](#source-rejection-gaps-2)

### The county mattered most: for mismatches alone, two counties were 18 times as likely as another to reject a ballot {#rejection-gaps--county-strongest-predictor}

After controlling for age, race, education and income, ballots in some counties were four to seven times as likely as in others to be rejected for a mismatched or missing signature. For mismatches alone, two counties were 18 times as likely as another. [3](#source-rejection-gaps-3)

### Florida studies found the same pattern {#rejection-gaps--florida-young-and-inexperienced}

In Florida's 2018 election, younger voters and voters needing assistance were "disproportionately likely" to have mail ballots rejected, with "significant variation" across counties. [4](#source-rejection-gaps-4) Inexperienced mail voters were about three times as likely to be rejected in 2016 and 2018. [5](#source-rejection-gaps-5) Both come from the authors' summaries; the full papers were not read.
