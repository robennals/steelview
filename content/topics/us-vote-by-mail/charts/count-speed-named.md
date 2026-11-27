---
formerly: ballot-deadlines-and-counting-speed/count-speed-named
sources:
  # 10
  - stance: supports
    quote: |-
      A MEDSL report found that “states were slower to report overall vote counts if they had large volumes of mail ballots, prohibited preprocessing mail ballots, and allowed mail ballots to arrive after Election Day.” ...

      States in the west and southwest — especially Washington, California, Nevada, Arizona, Utah, Colorado, and Alaska (not visualized) — stand out as having a larger proportion of votes left to count by the end of 24 hours. Mississippi, Maine, Maryland, Massachusetts and Michigan were also slower to report ...

      most large jumps due to California incrementally reporting about a third of its votes over the course of the month after Election Day. ...

      Texas and Florida stand out as states that successfully counted an enormous number of votes (both well over ten million) within about a day, and required very few updates after that. ...

      every state had counted and reported more than 75% of votes cast for either presidential candidate within about 5 days. ...

      Nationally, it took only about 2 hours to count a majority of the vote, and only about 3 hours to count 75% of it. ...

      State | Hours in 2020 | Hours in 2024 | Factor increase 2024/2020
      Arizona | 73 | 147 | 2.01
      Georgia | 18 | 5 | 0.28
      Michigan | 17 | 9 | 0.53
      Nevada | 159 | 51 | 0.32
      North Carolina | 3 | 6 | 2.00
      Pennsylvania | 49 | 8 | 0.16
      Wisconsin | 8 | 9 | 1.13

      Table 1: The number of hours to count 95% of the two-party presidential vote in seven battleground states from 2020 and 2024. The numbers may be overstated by the duration of the media reporting process, plus up to half an hour
    title: 'How long did it take to count the vote in 2024?'
    url: https://electionlab.mit.edu/articles/how-long-did-it-take-count-vote-2024
    publisher: MIT Election Data + Science Lab (Samuel Baltz)
    date: '2024-12-06'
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
