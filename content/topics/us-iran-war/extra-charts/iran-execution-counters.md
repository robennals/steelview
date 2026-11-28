---
formerly: iran-government-and-its-people/iran-execution-counters
sources:
  # 25
  - amnesty-international-amnesty-international-recorded-executi
  - amnesty-international-iran-executed-more-individuals
  - iran-human-execution-trends-last-years
figure:
  kind: barChart
  title: Executions in Iran, by counter
  subtitle: IHRNGO and Amnesty International, 2023–2025
  description: IHRNGO and Amnesty International each publish a minimum count for Iran by calendar year. They are separate counts and differ, most of all for 2025.
  valueLabel: Executions (minimum)
  categoryLabel: Year
  format: {unit: count}
  sort: none
  sources: [3, 1, 2]
  note: Only the years for which both counts were read are shown. Amnesty's series runs from 1981 but its earlier Iran figures were not fetched for this report. HRANA's count uses October years and is charted separately above.
  series:
    - {key: ihrngo, label: IHRNGO}
    - {key: amnesty, label: Amnesty International}
  items:
    - label: '2023'
      values: {ihrngo: 834, amnesty: 853}
    - label: '2024'
      values: {ihrngo: 975, amnesty: 972}
    - label: '2025'
      values: {ihrngo: 1639, amnesty: 2159}
      highlight: true
observationMarks:
  counters-differ: {rows: ["2025"]}
---
## Observations {#iran-execution-counters--observations-iran-execution-counters}

### Counters agree on the direction but not the 2025 level {#iran-execution-counters--counters-differ}

IHRNGO and Amnesty were close for 2023 and 2024, but about 500 apart for 2025 (chart). [3](#source-iran-execution-counters-3) [1](#source-iran-execution-counters-1) Both count only cases they can confirm, so each is a minimum; they are never added together or merged here.
