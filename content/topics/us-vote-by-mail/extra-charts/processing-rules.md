---
formerly: ballot-deadlines-and-counting-speed/processing-rules
sources:
  - national-conference-thirty-five-states-require
  - u-s-mail-ballots-were-returned-2
  - mit-election-medsl-report-found-states
  - national-conference-forty-four-states-washington
figure:
  kind: dataTable
  title: When states may start processing
  subtitle: Seven battleground states, with count speed and mail share
  description: Processing rules are as of September 2026 and may differ from those in force in 2020.
  sources:
    - 1
    - 2
    - 3
    - 4
  caption: One row per state
  columns:
    - key: state
      label: State
      rowHeader: true
    - key: begin
      label: Processing may begin
      sortable: false
    - key: hours
      label: 'Hours to count 95%, 2020 → 2024'
      format: text
      sortable: false
    - key: mail
      label: 'Turnout by mail, 2024'
      format: text
      sortable: false
    - key: late
      label: Counts ballots arriving late?
      sortable: false
  rows:
    - state: Arizona
      begin: On receipt
      hours: 73 → 147
      mail: 74.7%
      late: 'No'
    - state: Nevada
      begin: Signature check on receipt
      hours: 159 → 51
      mail: 44.1%
      late: 'Yes, four days'
    - state: Michigan
      begin: 'Signature check on receipt; further processing eight days before in places of 5,000 or more'
      hours: 17 → 9
      mail: 35.4%
      late: 'No'
    - state: Pennsylvania
      begin: 7 a.m. on Election Day
      hours: 49 → 8
      mail: 27.3%
      late: 'No'
    - state: Wisconsin
      begin: After polls open on Election Day
      hours: 8 → 9
      mail: 16.6%
      late: 'No'
    - state: North Carolina
      begin: Fifth Tuesday before Election Day
      hours: 3 → 6
      mail: 5.2%
      late: 'No'
    - state: Georgia
      begin: ID check on receipt; further processing from the third Monday before
      hours: 18 → 5
      mail: 5.1%
      late: 'No'
observationMarks:
  processing-table: {whole: true}
  processing-rules-vary: {rows: ["Pennsylvania", "Wisconsin"]}
  prepare-early-still-slow: {rows: ["Arizona", "Nevada"]}
---
## Observations {#processing-rules--observations-processing-rules}

### When states may begin processing mail ballots, beside count speed and mail share {#processing-rules--processing-table}

Processing rules are NCSL's as of September 2026 and may differ from those in force in 2020; mail share is from EAVS 2024.

### Processing rules differ widely between states {#processing-rules--processing-rules-vary}

Most states let officials begin processing mail ballots before Election Day; six, including Pennsylvania and Wisconsin, allow it only on Election Day. [4](#source-processing-rules-4) No state allows results to be released before polls close. [4](#source-processing-rules-4)

### Arizona and Nevada prepare ballots early yet still count slowly {#processing-rules--prepare-early-still-slow}

Both start work on mail ballots on receipt, yet were the two slowest of these seven states in 2024: Arizona took 147 hours to count 95% of the vote, and Nevada 51. [4](#source-processing-rules-4) [3](#source-processing-rules-3)
