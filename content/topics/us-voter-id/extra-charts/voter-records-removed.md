---
formerly: voter-roll-maintenance/series
sources:
  - eac-2025-21-million-removed-2022-2024
  - eac-2025-removals-take-two-cycles
  - eac-2021-18-million-removed-2018-2020
  - eac-2009-12-7-million-removed-2006-2008
  - eac-2007-13-million-removed-2004-2006
  - eac-2005-12-5-million-removed-2002-2004
  - scotus-2018-husted-ohio-process-upheld
  - eac-2025-most-common-removal-reasons
series:
  title: 'Voter records removed'
  subtitle: 'Per two-year cycle, US, 2004–2024'
  description: >-
    Records states reported removing from their voter lists in the two years before each federal general election, in records and as a share of registrants. Each point covers the two-year period ending in that year.
  periodLabel: Two-year period ending in the general-election year
  coverage:
    from: '2004'
    to: '2024'
    note: >-
      Every cycle the EAC has reported under the NVRA, from its first report (2002–04) to the latest (2022–24); the 2026 survey is due in mid-2027. The 2002–04 report gives a rounded total (12.5 million) and earlier Federal Election Commission reports gave only approximations ("approximately 15 million" in 2000–02 and "13 million" in 1998–2000), so the line starts in 2004. The number of states reporting rose from 41 or 42 in 2004–06 to every state with registration from 2018. Values are the EAC's report figures, including errata for 2016, 2022 and 2024.
  breaks:
    - period: '2024'
      label: Section A redesigned; records counted, and duplicates added
      note: >-
        The 2024 EAVS rewrote its voter-registration section to count records and registration transactions rather than forms, and added "duplicate voter registration record" as a separate removal reason, so the 2024 total is not strictly comparable with earlier cycles.
  events:
    - period: '2013'
      label: ERIC sends its first list-maintenance reports
      note: 'The Electronic Registration Information Center, a compact of state election offices, begins sending members reports of out-of-date or inaccurate records to check.'
      source: 8
    - period: '2018-06'
      label: 'Husted v. A. Philip Randolph Institute'
      note: 'The Supreme Court upholds Ohio''s use of non-voting as the trigger for a confirmation notice, followed by removal after two federal elections without a reply or a vote.'
      source: 7
  source: eac-2025-21-million-records-removed
  readings:
    - id: removals-count
      label: Records removed
      unit: count
      valueLabel: Records removed in the two-year cycle
      note: >-
        2004 is the EAC's rounded "12.5 million". 2006 to 2012 count registrants reported by the states that answered (42 to 49 states).
      lines:
        - name: Records removed
          points:
            - {period: '2004', value: 12500000}
            - {period: '2006', value: 13026752}
            - {period: '2008', value: 12656321}
            - {period: '2010', value: 15013577}
            - {period: '2012', value: 13698249}
            - {period: '2014', value: 14803164}
            - {period: '2016', value: 16696470}
            - {period: '2018', value: 17300470}
            - {period: '2020', value: 18781054}
            - {period: '2022', value: 19284010}
            - {period: '2024', value: 21298175}
    - id: removals-share
      label: As a share of registrants
      unit: percent
      valueLabel: Records removed as % of registered voters
      note: >-
        The EAC's own percentages. The denominator is registrants reported at the end of the cycle, except in 2016, when the report divided by 2014 registration; only states reporting both items are included.
      lines:
        - name: Removed as share of registrants
          points:
            - {period: '2004', value: 8.3}
            - {period: '2006', value: 7.6}
            - {period: '2008', value: 6.6}
            - {period: '2010', value: 8.0}
            - {period: '2012', value: 7.1}
            - {period: '2014', value: 7.8}
            - {period: '2016', value: 8.8}
            - {period: '2018', value: 8.2}
            - {period: '2020', value: 8.2}
            - {period: '2022', value: 8.6}
            - {period: '2024', value: 9.1}
observationMarks:
  lists-contain-ineligible: {lines: ["Records removed"]}
  removals-21-million: {lines: ["Records removed"], at: "2024"}
  removals-trend: {lines: ["Records removed"], from: "2008", to: "2024"}
---
## Observations {#voter-records-removed--observations-removals-count}

### About 21 million records were removed in 2022–24 {#voter-records-removed--removals-21-million}

The chart shows the count and the share of registrants for each cycle. In the latest, most states removed between 3% and 10% of their lists. [1](#source-voter-records-removed-1) These are records taken off the lists, not people found to have voted illegally: the same report counts moves, deaths and unanswered notices as the main reasons (see the next chart).

### The number removed has grown; the share removed has stayed in a band {#voter-records-removed--removals-trend}

The count climbed through most cycles, while the share of registrants removed stayed in a band, from a low in the 2008 cycle to a high in 2024. [6](#source-voter-records-removed-6) [4](#source-voter-records-removed-4) [1](#source-voter-records-removed-1) Part of the rise in the count is more states reporting: 42 answered in the 2006 cycle, and every state with registration from 2018. [5](#source-voter-records-removed-5) [3](#source-voter-records-removed-3)

Because the share has moved much less than the count, most of the rest reflects longer lists rather than a higher removal rate. No source links the rise to a change in how often voters move or die.

### Lists always carry some ineligible records {#voter-records-removed--lists-contain-ineligible}

The Election Assistance Commission (EAC) says that because removal "can take up to two federal general election cycles", "it is inevitable that voter lists will contain some number of voter records for individuals who are no longer eligible to vote." [2](#source-voter-records-removed-2)

This is a statement about records, built into the federal process; it is not an estimate of how many there are.
