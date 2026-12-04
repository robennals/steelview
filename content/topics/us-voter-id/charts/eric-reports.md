---
formerly: voter-roll-maintenance/eric-reports
sources:
  - eric-2026-report-types-explained
  - eric-2026-member-states
  - npr-2023-nine-states-left-eric
  - wikipedia-2026-iowa-left-eric
series:
  title: Out-of-date records flagged by ERIC
  subtitle: 'Electronic Registration Information Center, by report type, 2013–2026'
  description: >-
    Records ERIC's cross-state matching flagged to its member states each year, by report type, and how many members it covered. These are leads for officials to check, not removals.
  periodLabel: Calendar year
  coverage:
    from: '2013'
    to: '2026'
    note: >-
      Every year ERIC has published since it began list-maintenance reports in 2013. 2026 runs only to 30 September 2026.
  breaks: []
  events:
    - period: '2023-10'
      label: NPR reports nine Republican-led states have left ERIC
      note: 'NPR: all nine were Republican-led, and all left without a plan to replace it.'
      source: 3
    - period: '2024-07'
      label: Hawaii joins ERIC
      source: 4
    - period: '2026-03'
      label: Virginia ordered to rejoin ERIC
      note: 'Governor Abigail Spanberger signed an executive order directing the Commissioner of Elections to rejoin (from a secondary source).'
      source: 4
  source: eric-2026-records-flagged-by-year
  readings:
    - id: eric-count
      label: Records flagged
      unit: count
      valueLabel: Records identified in ERIC reports
      note: >-
        Cross-state movers appear to have registered or got a licence in another member state; in-state updates have a newer address in the motor-vehicle record; duplicates are two registrations for one person in the same state; deceased records match the Social Security death file. Each value is a row of the report-type table on ERIC's Statistics page ("Year States Cross-State Movers In-State Updates In-State Duplicates Deceased"), as of 30 September 2026.
      lines:
        - name: In-state updates
          points:
            - {period: '2013', value: 534814}
            - {period: '2014', value: 1235023}
            - {period: '2015', value: 742266}
            - {period: '2016', value: 1363629}
            - {period: '2017', value: 2374418}
            - {period: '2018', value: 1690113}
            - {period: '2019', value: 1555378}
            - {period: '2020', value: 1249344}
            - {period: '2021', value: 4911198}
            - {period: '2022', value: 7305675}
            - {period: '2023', value: 4086261}
            - {period: '2024', value: 1497187}
            - {period: '2025', value: 1446622}
            - {period: '2026', value: 1178253}
        - name: Cross-state movers
          points:
            - {period: '2013', value: 92322}
            - {period: '2014', value: 186791}
            - {period: '2015', value: 269824}
            - {period: '2016', value: 476111}
            - {period: '2017', value: 801926}
            - {period: '2018', value: 696501}
            - {period: '2019', value: 1089041}
            - {period: '2020', value: 1524301}
            - {period: '2021', value: 3490162}
            - {period: '2022', value: 2433532}
            - {period: '2023', value: 1528157}
            - {period: '2024', value: 701420}
            - {period: '2025', value: 641792}
            - {period: '2026', value: 668803}
        - name: In-state duplicates
          points:
            - {period: '2013', value: 13857}
            - {period: '2014', value: 19996}
            - {period: '2015', value: 14030}
            - {period: '2016', value: 42882}
            - {period: '2017', value: 31570}
            - {period: '2018', value: 177118}
            - {period: '2019', value: 90450}
            - {period: '2020', value: 135387}
            - {period: '2021', value: 249572}
            - {period: '2022', value: 203210}
            - {period: '2023', value: 108488}
            - {period: '2024', value: 203195}
            - {period: '2025', value: 88015}
            - {period: '2026', value: 81340}
        - name: Deceased
          points:
            - {period: '2013', value: 21823}
            - {period: '2014', value: 50571}
            - {period: '2015', value: 61278}
            - {period: '2016', value: 37374}
            - {period: '2017', value: 35327}
            - {period: '2018', value: 37219}
            - {period: '2019', value: 73906}
            - {period: '2020', value: 72986}
            - {period: '2021', value: 112564}
            - {period: '2022', value: 65437}
            - {period: '2023', value: 33085}
            - {period: '2024', value: 28905}
            - {period: '2025', value: 29272}
            - {period: '2026', value: 21484}
    - id: eric-members
      label: Members covered
      unit: count
      valueLabel: Member states (District of Columbia counted as one)
      note: >-
        ERIC's own "States" column for each year of reports, e.g. "31 States + DC" is shown as 32.
      lines:
        - name: Members covered by reports
          points:
            - {period: '2013', value: 7}
            - {period: '2014', value: 8}
            - {period: '2015', value: 11}
            - {period: '2016', value: 13}
            - {period: '2017', value: 19}
            - {period: '2018', value: 20}
            - {period: '2019', value: 23}
            - {period: '2020', value: 24}
            - {period: '2021', value: 29}
            - {period: '2022', value: 32}
            - {period: '2023', value: 29}
            - {period: '2024', value: 22}
            - {period: '2025', value: 22}
            - {period: '2026', value: 23}
observationMarks:
  eric-cross-state-movers: {lines: ["Cross-state movers"], from: "2013", to: "2026"}
  eric-reports-fell: {lines: ["Cross-state movers"], from: "2013", to: "2026"}
  eric-departures: {lines: ["Members covered by reports"], from: "2013", to: "2026"}
---
## Observations {#eric-reports--observations-eric-count}

### ERIC has flagged 14.6 million cross-state movers since 2013 {#eric-reports--eric-cross-state-movers}

The Electronic Registration Information Center (ERIC), a members' compact of state election offices, matches voter files against motor-vehicle and Social Security death data and sends members leads to check. Its totals to the end of September 2026: [1](#source-eric-reports-1)

- **In-state address updates:** 31,170,181
- **Cross-state movers:** 14,600,683
- **In-state duplicates:** 1,459,110
- **Deceased registrants:** 681,231

These are leads, not removals: members must still contact movers under federal and state law. [1](#source-eric-reports-1) ERIC itself says "Illegal voting is exceedingly rare". [2](#source-eric-reports-2)

### Cross-state mover reports peaked at about 3.5 million in 2021, and have been about 0.7 million a year or fewer since 2024 {#eric-reports--eric-reports-fell}

Cross-state mover reports rose in most years from 2013, while membership grew, to a peak in 2021. They fell steeply as members left, and have stayed at about 0.7 million a year or fewer since 2024; the members reading shows the change in membership. [1](#source-eric-reports-1)

A cross-state match needs both states in the compact, so fewer members means fewer possible matches. ERIC does not say how much of the fall is due to departures rather than fewer moves.

## Observations {#eric-reports--observations-eric-members}

### By October 2023 nine Republican-led states had left ERIC {#eric-reports--eric-departures}

NPR reported in October 2023 that "Nine states — all Republican-led — have now withdrawn from ERIC" without a replacement. [3](#source-eric-reports-3) In order of departure they were Louisiana, Alabama, Missouri, Florida, West Virginia, Iowa, Ohio, Virginia and Texas. [4](#source-eric-reports-4) The chart marks the report, Hawaii's joining and Virginia's order to rejoin.

Iowa objected to ERIC's bylaws, including its requirement that members contact eligible but unregistered people; Virginia cited data security. [4](#source-eric-reports-4) ERIC's current list has 27 states and the District of Columbia, Virginia among them, so eight of the nine that left are still out. [2](#source-eric-reports-2)
