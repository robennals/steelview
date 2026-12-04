---
formerly: ballot-deadlines-and-counting-speed/count-speed-named
sources:
  # 10
  - mit-election-lab-2024-hours-to-count-vote
figure:
  kind: dataTable
  title: 'Fast and slow counts, in MIT''s words'
  subtitle: '2024 general election, MIT Election Lab'
  description: 'States MIT Election Lab names as fast or slow to count, and its finding on what slows a count.'
  sources: [1]
  caption: One card per group of states
  layout: cards
  leadColumn: says
  columns:
    - key: states
      label: States
      rowHeader: true
    - key: says
      label: What MIT says
      sortable: false
  rows:
    - {states: Texas and Florida, says: '"successfully counted an enormous number of votes (both well over ten million) within about a day"'}
    - {states: 'Washington, California, Nevada, Arizona, Utah, Colorado and Alaska', says: 'States "in the west and southwest" with "a larger proportion of votes left to count by the end of 24 hours"'}
    - {states: 'Mississippi, Maine, Maryland, Massachusetts and Michigan', says: '"also slower to report"'}
    - {states: States with many mail ballots, says: '"states were slower to report overall vote counts if they had large volumes of mail ballots, prohibited preprocessing mail ballots, and allowed mail ballots to arrive after Election Day"'}
observationMarks:
  slowest-states-mostly-heavy-mail: {rows: ["Washington, California, Nevada, Arizona, Utah, Colorado and Alaska", "States with many mail ballots"]}
  texas-florida-counted-fast: {rows: ["Texas and Florida"]}
---
## Observations {#count-speed-named--observations-count-speed-named}

### Texas and Florida each counted more than ten million votes in about a day {#count-speed-named--texas-florida-counted-fast}

Texas and Florida "successfully counted an enormous number of votes (both well over ten million) within about a day". [1](#source-count-speed-named-1)

### The slowest counts are mostly in western states, and many mail ballots slow a count {#count-speed-named--slowest-states-mostly-heavy-mail}

MIT names Washington, California, Nevada, Arizona, Utah, Colorado and Alaska as having the most left to count after a day. California reported "about a third of its votes" over the month after Election Day. [1](#source-count-speed-named-1) MIT's 2020 study found counts slower where states had "large volumes of mail ballots". [1](#source-count-speed-named-1)
