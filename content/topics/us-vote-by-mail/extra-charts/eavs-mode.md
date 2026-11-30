---
formerly: mail-voting-use-and-effects/eavs-mode
sources:
  - eac-2025-mail-share-above-pre-pandemic
  - census-2025-voting-method-shares-2024
  - eac-2017-mail-share-2016
series:
  title: 'How Americans cast their ballots'
  subtitle: 'Share of ballots by method, official counts, 2016–2024'
  description: >-
    Share of all counted ballots cast by mail, in person before Election Day and in person on Election Day, as reported by state and local election offices to the Election Assistance Commission after each November election.
  periodLabel: 'November election'
  coverage:
    from: '2016'
    to: '2024'
    note: >-
      The EAC's 2020, 2022 and 2024 reports print national shares by method from 2016, using one formula for every year; the 2022 report does not print an Election Day share, so that line has a gap. The 2016 report itself printed different 2016 shares (23.7 percent by mail, 17.2 percent early), from an earlier calculation. The 2026 survey is due in mid-2027.
  source: eac-2021-voting-mode-definitions
  readings:
    - id: eavs-method
      label: 'Share of counted ballots, by method'
      unit: percent
      valueLabel: '% of turnout'
      note: 'Values for 2016–2020 are from the 2020 report, 2022 from the 2022 report and 2024 from the 2024 report.'
      lines:
        - name: By mail
          points: [{period: '2016', value: 24.5}, {period: '2018', value: 25.6}, {period: '2020', value: 43.1}, {period: '2022', value: 31.9}, {period: '2024', value: 30.3}]
        - name: In person before Election Day
          points: [{period: '2016', value: 25.3}, {period: '2018', value: 22}, {period: '2020', value: 30.6}, {period: '2022', value: 22.2}, {period: '2024', value: 35.2}]
        - name: In person on Election Day
          points: [{period: '2016', value: 54.5}, {period: '2018', value: 58.2}, {period: '2020', value: 30.5}, {period: '2024', value: 37.4}]
observationMarks:
  official-counts-match-survey: {lines: ["By mail"], from: "2020", to: "2024"}
---
## Observations {#eavs-mode--observations-eavs-method}

### The official counts and the Census survey tell the same story {#eavs-mode--official-counts-match-survey}

Election offices' counts and voters' own reports agree on the shape: a peak in 2020, then a fall to about three in ten. [2](#source-eavs-mode-2) [1](#source-eavs-mode-1) Their levels differ by up to two and a half points, because one counts ballots and the other asks people.
