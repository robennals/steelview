---
formerly: voter-roll-maintenance/bloated-roll-claims
sources:
  - stance: supports
    quote: >-
      Because registration removal can take up to two federal general election cycles to complete for some registration records, particularly in states that are subject to the NVRA, it is inevitable that voter lists will contain some number of voter records for individuals who are no longer eligible to vote.
    title: 'Election Administration and Voting Survey 2024 Comprehensive Report, Chapter 3: Voter Registration'
    url: https://eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf
    publisher: U.S. Election Assistance Commission
    date: '2025-06-30'
  - stance: supports
    quote: |-
      Our newly released study reveals that 353 U.S. counties had 1.8 million more registered voters than eligible voting-age citizens.

      … This data was then compared to the Census Bureau’s most recent five-year population estimates, gathered by the American Community Survey (ACS) from 2014 through 2018.

      … Certain state voter registration lists may also be even larger than reported, because they may have excluded “inactive voters” from their data. Inactive voters, who may have moved elsewhere, are still registered voters and may show up and vote on election day and/or request mail-in ballots.

      … The study showed that 378 U.S. counties had registration rates exceeding 100%.
    title: 'Judicial Watch: Voter Registration in 353 Counties in 29 States Exceeds 100% (archived copy)'
    url: https://www.democracyinaction.us/2020/interestg/judicialwatch101620pr.html
    publisher: Judicial Watch
    date: '2020-10-16'
  - stance: contests
    quote: |-
      "The American Community Survey is sample-based. It is not a census," statistician Philip Stark

      … "Using the ACS to determine the number of eligible voters is problematic."

      … If you haven't voted, you haven't voted fraudulently.

      … The key column in the Judicial Watch study that gives the percentage difference of registered voters over CVAP (the citizen voting age population from the ACS) is misleading because it includes inactive voters, Stark said.
    title: Do Hundreds of Counties Have 1.8 Million 'Ghost Voters' in the US?
    url: https://www.snopes.com/fact-check/ghost-voters-in-29-states/
    publisher: Snopes
    date: '2020-11-06'
  - stance: contests
    quote: |-
      It alleged that more than 21,000 voters registered in Pennsylvania were dead and asked that the court order the state to remove them from the rolls before the election. Instead, Judge John Jones III cited PILF’s questionable methodology in developing its purported list of ineligible voters, its decision to file the suit at the “eleventh hour,” and the fact that Pennsylvania’s system for stripping deceased voters from the rolls appears to work.

      … Jones noted that more than half of the purportedly deceased voters on a list of 9,300 names PILF sent to the secretary of the commonwealth in May didn’t appear on the list the organization submitted in October.

      … Pennsylvania’s secretary of the commonwealth and PILF settled this lawsuit on April 1. Nothing in the settlement confirms the number of supposedly dead registered voters that PILF had claimed. But the secretary of the commonwealth did agree to compare Pennsylvania’s voter rolls to death data published by the Electronic Registration Information Center, or ERIC
    title: Misleading Claim of Dead Registered Voters in Pennsylvania
    url: https://www.factcheck.org/2020/11/misleading-claim-of-dead-registered-voters-in-pennsylvania/
    publisher: FactCheck.org
    date: '2020-11-10'
  - stance: supports
    quote: |-
      A long-term campaign by a conservative legal watchdog to clean up the nation’s voter rolls has led to the erasure of over five million ineligible names since 2017.

      … The watchdog scored its biggest victory in Los Angeles County, which eliminated 1.2 million ineligible names after being sued to do what the NVRA demanded.

      … New York City removed 918,139 ineligible names. Kentucky erased 735,000 ineligible voter names.
    title: Legal watchdog scores with elimination of 5 million ineligible voters
    url: https://www.coloradopolitics.com/2025/04/04/legal-watchdog-scores-with-elimination-of-5-million-ineligible-voters-1b42d309-448c-5abc-8025-3dddb8a5e80e/
    publisher: Washington Examiner (via Colorado Politics)
    date: '2025-04-04'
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
