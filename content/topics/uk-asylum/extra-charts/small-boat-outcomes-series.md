---
formerly: asylum-claims-and-decisions/small-boat-outcomes-series
sources:
  - home-office-2026-95pc-of-boat-arrivals-claim
  - home-office-2026-boat-claims-and-withdrawals-table
series:
  title: 'Outcomes of small-boat claims by year'
  subtitle: 'Initial outcome, UK, by year of arrival, as recorded in mid-2026'
  description: >-
    People (main applicants and dependants) who arrived by small boat in each year and claimed asylum, stacked by initial outcome as recorded in mid-2026, so the top edge is each year's total.
  periodLabel: Year of arrival
  coverage:
    from: '2018'
    to: '2025'
    note: >-
      The full range of IER_D03 in the year ending June 2026 release, which re-extracts the 2018–2025 arrivals and so differs slightly from the Home Office's published Table 1 (178,845 claims). Appeals are not included: a refusal here may since have been overturned. "Granted" includes refugee status, humanitarian protection and other leave.
  breaks: []
  source: home-office-2026-boat-decisions-dataset
  readings:
    - id: small-boat-outcomes
      label: People by initial outcome
      unit: count
      valueLabel: People who arrived by small boat and claimed asylum, by initial outcome
      valuesFrom: "IER_D03, initial outcome by year of arrival"
      stacked: true
      lines:
        - name: Granted
          points:
            - {period: '2018', value: 145}
            - {period: '2019', value: 815}
            - {period: '2020', value: 4166}
            - {period: '2021', value: 15872}
            - {period: '2022', value: 17178}
            - {period: '2023', value: 10758}
            - {period: '2024', value: 13732}
            - {period: '2025', value: 18743}
        - name: Refused
          points:
            - {period: '2018', value: 129}
            - {period: '2019', value: 948}
            - {period: '2020', value: 3458}
            - {period: '2021', value: 5082}
            - {period: '2022', value: 7093}
            - {period: '2023', value: 10881}
            - {period: '2024', value: 14784}
            - {period: '2025', value: 14016}
        - name: Withdrawn
          points:
            - {period: '2018', value: 5}
            - {period: '2019', value: 41}
            - {period: '2020', value: 405}
            - {period: '2021', value: 3111}
            - {period: '2022', value: 9862}
            - {period: '2023', value: 4272}
            - {period: '2024', value: 4272}
            - {period: '2025', value: 2214}
        - name: Administrative outcome
          points:
            - {period: '2018', value: 1}
            - {period: '2019', value: 4}
            - {period: '2020', value: 176}
            - {period: '2021', value: 923}
            - {period: '2022', value: 6266}
            - {period: '2023', value: 1086}
            - {period: '2024', value: 681}
            - {period: '2025', value: 471}
        - name: Awaiting initial decision
          points:
            - {period: '2018', value: 0}
            - {period: '2019', value: 5}
            - {period: '2020', value: 71}
            - {period: '2021', value: 288}
            - {period: '2022', value: 789}
            - {period: '2023', value: 613}
            - {period: '2024', value: 1807}
            - {period: '2025', value: 4508}
observationMarks:
  2023-2024-arrivals-granted-under-half: {lines: ["Granted", "Refused"], from: "2023", to: "2024", at: "2024"}
derivedFigures:
  - method: ratio-percent
    figure: 18.7%
    numerator: 33413
    denominator: 178845
    decimals: 1
---
## Observations {#small-boat-outcomes-series--observations-small-boat-outcomes}

### 2023 and 2024 arrivals were refused more often than granted, and many claims ended without a decision {#small-boat-outcomes-series--2023-2024-arrivals-granted-under-half}

For people who arrived in 2023 and 2024, refusals slightly outnumbered grants at initial decision; for 2020–2022 and 2025 arrivals, grants were the clear majority. Across all arrivals, 33,413 claims, or 18.7%, were withdrawn or closed administratively without a decision on the merits. [2](#source-small-boat-outcomes-series-2) [1](#source-small-boat-outcomes-series-1) Withdrawals were concentrated among 2022 arrivals. These figures exclude appeals.
