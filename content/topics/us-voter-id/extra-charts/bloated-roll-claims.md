---
formerly: voter-roll-maintenance/bloated-roll-claims
sources:
  - eac-2025-removals-take-two-cycles
  - judicial-watch-2020-353-counties-over-100-percent
  - snopes-2020-ghost-voter-claim-flawed
  - factcheck-2020-pennsylvania-dead-voter-claim
  - washington-examiner-2025-5-million-names-removed
figure:
  kind: dataTable
  title: Claims of bloated voter rolls
  subtitle: 'Four US claims, and what each counted'

  description: 'Four claims about ineligible names on voter lists, with what each compared.'
  caption: 'One card per claim'
  layout: timeline
  leadColumn: counts
  columns:
    - {key: claim, label: 'Claim', rowHeader: true}
    - {key: compared, label: 'What was compared', sortable: false}
    - {key: counts, label: 'What the comparison counts', sortable: false}
    - {key: outcome, label: 'Outcome (as of)', sortable: false}
  rows:
    - claim: 'Judicial Watch, 2019: 378 counties above 100% registration'
      compared: 'EAC registration data against Census survey estimates for 2013–17'
      counts: {value: 'Registrations, including inactive ones, against a sample estimate of eligible citizens', sources: [2]}
      outcome: '—'
    - claim: 'Judicial Watch, October 2020: 353 counties with 1.8 million more registrants than eligible citizens'
      compared: 'State-posted registration against Census survey estimates for 2014–18'
      counts: {value: 'The same; a statistician called including inactive voters "misleading"', sources: [2, 3]}
      outcome: '—'
    - claim: 'Public Interest Legal Foundation, October 2020: more than 21,000 dead Pennsylvania registrants'
      compared: 'Group''s own death matching'
      counts: {value: 'More than half of its earlier 9,300 names were missing from the later list', sources: [4]}
      outcome: {value: 'Removal order refused; settled April 2021 with an agreement to use ERIC death data', sources: [4]}
    - claim: 'Judicial Watch tally, 2025: over five million names removed after its lawsuits since 2017'
      compared: 'Removals states made under settlements'
      counts: {value: 'Registrations removed through the NVRA process: 1.2 million in Los Angeles County, 918,139 in New York City and 735,000 in Kentucky', sources: [5]}
      outcome: 'Reported April 2025'
observationMarks:
  litigation-driven-removals: {rows: ["Judicial Watch tally, 2025: over five million names removed after its lawsuits since 2017"]}
  bloated-claims-count-inactive: {rows: ["Judicial Watch, 2019: 378 counties above 100% registration", "Judicial Watch, October 2020: 353 counties with 1.8 million more registrants than eligible citizens"]}
---
## Observations {#bloated-roll-claims--observations-bloated-roll-claims}

### Lawsuits have pushed states to remove millions of stale registrations {#bloated-roll-claims--litigation-driven-removals}

Judicial Watch counts more than five million names removed since 2017 after its NVRA suits, the largest in Los Angeles County, New York City and Kentucky (see the timeline). [5](#source-bloated-roll-claims-5) These were registrations removed through the notice-and-wait process; the group describes them as ineligible, and they are part of the national totals in the first chart.

### Over-100% claims count inactive records against survey estimates {#bloated-roll-claims--bloated-claims-count-inactive}

The county claims compare registrations, including inactive registrants awaiting the two-election clock, with sample-based Census estimates of eligible citizens. Judicial Watch's release says inactive voters "are still registered voters"; the statistician quoted by Snopes said "If you haven't voted, you haven't voted fraudulently." [2](#source-bloated-roll-claims-2) [3](#source-bloated-roll-claims-3)

A registration rate above 100% therefore measures stale records the process has not yet removed, which the EAC says lists will always carry, rather than ballots cast. [1](#source-bloated-roll-claims-1)
