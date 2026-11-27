---
formerly: asylum-claims-and-decisions/small-boat-outcomes-series
sources:
  - stance: supports
    quote: >-
      Since 2018, 95% of the people arriving on a small boat have claimed asylum. Of the 178,845 small boat arrivals claiming asylum since 2018, almost three-quarters (74% or 132,894) had received a substantive decision on their claim. Of these, 79,589 were granted asylum or some other protection status and 53,305 were refused (Table 1).
    title: >-
      How many small boat arrivals have claimed asylum or been referred to the National Referral Mechanism?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-march-2026/how-many-small-boat-arrivals-have-claimed-asylum-or-been-referred-to-the-national-referral-mechanism
    publisher: Home Office
    date: '2026-07-16'
  - stance: complicates
    quote: |-
      Table 1: Small boat arrivals claiming asylum and initial decision outcomes on their claims, by arrival date, January 2018 to December 2025

       | January 2018 to December 2025 (people) | January 2018 to December 2025 (cases)
      Asylum claims | 178,845 | 162,007
      Withdrawn / Received an administrative outcome | 33,413 | 31,495
    title: >-
      How many small boat arrivals have claimed asylum or been referred to the National Referral Mechanism? (Table 1)
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-march-2026/how-many-small-boat-arrivals-have-claimed-asylum-or-been-referred-to-the-national-referral-mechanism
    publisher: Home Office
    date: '2026-07-16'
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
  source:
    stance: supports
    quote: >-
      IER_D03: Initial decisions on asylum claims from small boat arrivals, by arrival date, 2018 Q1 to 2025 Q4 - dataset
    title: >-
      Illegal entry routes to the UK detailed datasets, year ending June 2026
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c41d3d82f78d5c514551/illegal-entry-routes-to-the-uk-dataset-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/illegal-entry-routes-to-the-uk-dataset-jun-2026.xlsx
    publisher: Home Office
    date: '2026-08-27'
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
