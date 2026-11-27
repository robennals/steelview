---
formerly: asylum-claims-and-decisions/cohort-series
sources:
  - stance: supports
    quote: >-
      For claims between 2007 and 2022, the grant rate when based on the latest decision was, on average, 20 percentage points higher than when based on the initial decision.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: supports
    quote: >-
      Figure 4 shows that the grant rate at the latest outcome, following appeals and reconsiderations, was between 8 and 29 percentage points higher than the initial grant rate for each year of claim between 2007 and 2022.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      HM Courts and Tribunal Service (HMCTS) publish data on appeals in their quarterly tribunal statistics release. The data shows that waiting times for asylum related appeals have grown, with the average wait being over a year. This means that many asylum claims from recent years that have received a decision and gone to appeal may not yet have received an appeal outcome.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      Data on appeals was not available at the time of data extraction for this release, due to ongoing work as immigration data transitions to a new case working system. Updated data will be included in a future edition of the Immigration system statistics release.
    title: >-
      Outcome analysis of asylum claims detailed datasets, year ending June 2026 (Asy_D04 notes)
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c49e1b45e4e555421ede/outcome-analysis-asylum-claims-datasets-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/outcome-analysis-asylum-claims-datasets-jun-2026.xlsx
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      In the YE June 2026, 16,265 people had their asylum claims withdrawn, a 11% decrease compared to the previous year. Of these withdrawals in the latest year, 79% were implicit withdrawals.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      Although withdrawn cases have generally been resolved more quickly than both positive and negative grants, this trend became much more pronounced between 2021 and 2023. In 2022, 44% of withdrawals took place within six months, compared with just 4% of grants (Figure 8). In 2023, the government updated its guidance, expanding the criteria under which a claim could be withdrawn, although withdrawal numbers had already begun to rise before the change.
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
series:
  title: 'What happened to UK asylum claims'
  subtitle: 'Main applicants by year of claim, 2007–2025, outcomes as at July 2026'
  description: >-
    Each year's claims (main applicants) followed to their latest recorded outcome as at July 2026: the grant rate at initial decision and at latest outcome, and the count of claims by latest outcome.
  periodLabel: Year of claim
  coverage:
    from: '2007'
    to: '2025'
    note: >-
      The full range of the Home Office outcome analysis table. Recent cohorts are incomplete: many claims are still awaiting a decision or an appeal, and appeals data after March 2023 had not been loaded for this release, so the latest-outcome figures for claims made since 2022 will rise as appeals are recorded.
  breaks: []
  source:
    stance: supports
    quote: 'Asy_D04: Outcome analysis of asylum claims, 2007-2025 - dataset'
    title: >-
      Outcome analysis of asylum claims detailed datasets, year ending June 2026
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c49e1b45e4e555421ede/outcome-analysis-asylum-claims-datasets-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/outcome-analysis-asylum-claims-datasets-jun-2026.xlsx
    publisher: Home Office
    date: '2026-08-27'
  readings:
    - id: cohort-grant-rate
      label: Grant rate, initial and latest
      unit: percent
      valueLabel: Grants as a share of grants plus refusals
      lines:
        - name: At initial decision
          glossary: initial-decision
          points:
            - period: '2007'
              value: 29.7
            - period: '2008'
              value: 31.5
            - period: '2009'
              value: 27.0
            - period: '2010'
              value: 27.2
            - period: '2011'
              value: 34.7
            - period: '2012'
              value: 36.6
            - period: '2013'
              value: 37.6
            - period: '2014'
              value: 44.3
            - period: '2015'
              value: 40.6
            - period: '2016'
              value: 32.5
            - period: '2017'
              value: 32.6
            - period: '2018'
              value: 48.6
            - period: '2019'
              value: 57.6
            - period: '2020'
              value: 60.4
            - period: '2021'
              value: 70.9
            - period: '2022'
              value: 60.3
            - period: '2023'
              value: 43.1
            - period: '2024'
              value: 41.4
            - period: '2025'
              value: 44.5
        - name: At latest outcome
          points:
            - period: '2007'
              value: 50.3
            - period: '2008'
              value: 53.0
            - period: '2009'
              value: 52.7
            - period: '2010'
              value: 50.0
            - period: '2011'
              value: 53.2
            - period: '2012'
              value: 53.7
            - period: '2013'
              value: 54.8
            - period: '2014'
              value: 63.8
            - period: '2015'
              value: 64.2
            - period: '2016'
              value: 58.3
            - period: '2017'
              value: 61.5
            - period: '2018'
              value: 71.6
            - period: '2019'
              value: 75.1
            - period: '2020'
              value: 80.3
            - period: '2021'
              value: 80.2
            - period: '2022'
              value: 68.0
            - period: '2023'
              value: 48.9
            - period: '2024'
              value: 45.1
            - period: '2025'
              value: 46.7
    - id: cohort-outcomes
      label: Latest outcome of each year's claims
      unit: count
      valueLabel: Claims (main applicants) by latest outcome
      note: >-
        The five lines add up to the year's total claims in the table.
      lines:
        - name: Granted
          points:
            - period: '2007'
              value: 10164
            - period: '2008'
              value: 11571
            - period: '2009'
              value: 10945
            - period: '2010'
              value: 7725
            - period: '2011'
              value: 9187
            - period: '2012'
              value: 10177
            - period: '2013'
              value: 11253
            - period: '2014'
              value: 14238
            - period: '2015'
              value: 18683
            - period: '2016'
              value: 15450
            - period: '2017'
              value: 13652
            - period: '2018'
              value: 17428
            - period: '2019'
              value: 21117
            - period: '2020'
              value: 18998
            - period: '2021'
              value: 29779
            - period: '2022'
              value: 35936
            - period: '2023'
              value: 25107
            - period: '2024'
              value: 29255
            - period: '2025'
              value: 30022
        - name: Refused
          points:
            - period: '2007'
              value: 10037
            - period: '2008'
              value: 10257
            - period: '2009'
              value: 9827
            - period: '2010'
              value: 7734
            - period: '2011'
              value: 8082
            - period: '2012'
              value: 8789
            - period: '2013'
              value: 9298
            - period: '2014'
              value: 8092
            - period: '2015'
              value: 10405
            - period: '2016'
              value: 11066
            - period: '2017'
              value: 8547
            - period: '2018'
              value: 6900
            - period: '2019'
              value: 6999
            - period: '2020'
              value: 4661
            - period: '2021'
              value: 7329
            - period: '2022'
              value: 16937
            - period: '2023'
              value: 26267
            - period: '2024'
              value: 35605
            - period: '2025'
              value: 34332
        - name: Withdrawn
          points:
            - period: '2007'
              value: 2068
            - period: '2008'
              value: 3301
            - period: '2009'
              value: 2930
            - period: '2010'
              value: 1840
            - period: '2011'
              value: 1999
            - period: '2012'
              value: 2539
            - period: '2013'
              value: 2536
            - period: '2014'
              value: 2185
            - period: '2015'
              value: 2940
            - period: '2016'
              value: 3438
            - period: '2017'
              value: 3577
            - period: '2018'
              value: 4277
            - period: '2019'
              value: 6414
            - period: '2020'
              value: 4548
            - period: '2021'
              value: 7825
            - period: '2022'
              value: 17382
            - period: '2023'
              value: 12050
            - period: '2024'
              value: 11215
            - period: '2025'
              value: 8271
        - name: Administrative outcome
          points:
            - period: '2007'
              value: 608
            - period: '2008'
              value: 255
            - period: '2009'
              value: 222
            - period: '2010'
              value: 220
            - period: '2011'
              value: 205
            - period: '2012'
              value: 192
            - period: '2013'
              value: 278
            - period: '2014'
              value: 222
            - period: '2015'
              value: 266
            - period: '2016'
              value: 260
            - period: '2017'
              value: 298
            - period: '2018'
              value: 331
            - period: '2019'
              value: 427
            - period: '2020'
              value: 999
            - period: '2021'
              value: 3041
            - period: '2022'
              value: 5408
            - period: '2023'
              value: 2627
            - period: '2024'
              value: 1846
            - period: '2025'
              value: 925
        - name: Outcome not yet known
          points:
            - period: '2007'
              value: 555
            - period: '2008'
              value: 549
            - period: '2009'
              value: 563
            - period: '2010'
              value: 397
            - period: '2011'
              value: 392
            - period: '2012'
              value: 146
            - period: '2013'
              value: 219
            - period: '2014'
              value: 296
            - period: '2015'
              value: 439
            - period: '2016'
              value: 533
            - period: '2017'
              value: 473
            - period: '2018'
              value: 568
            - period: '2019'
              value: 780
            - period: '2020'
              value: 234
            - period: '2021'
              value: 208
            - period: '2022'
              value: 1285
            - period: '2023'
              value: 2411
            - period: '2024'
              value: 4447
            - period: '2025'
              value: 9009
observationMarks:
  final-outcomes-after-appeal: {lines: ["At initial decision", "At latest outcome"], from: "2007", to: "2022"}
  recent-cohorts-incomplete: {lines: ["At initial decision", "At latest outcome"], from: "2023", to: "2025"}
  withdrawals: {lines: ["Withdrawn"], from: "2021", to: "2024"}
---
## Observations {#cohort-series--observations-cohort-grant-rate}

### Appeals and reconsiderations raised final grant rates by 20 points on average for 2007–2022 claims {#cohort-series--final-outcomes-after-appeal}

Following each year's claims to their latest outcome, the grant rate for claims made in 2007–2022 ended on average 20 percentage points above the initial rate, and between 8 and 29 points above it in every year. [1](#source-cohort-series-1) [2](#source-cohort-series-2) For claims made in 2010–2019, the latest-outcome grant rate was between about half and three-quarters.

### For recent claims the final picture is not yet known {#cohort-series--recent-cohorts-incomplete}

For claims made since 2023, the latest-outcome rate is barely above the initial rate. That reflects missing data, not a finding: the Home Office could not load appeals data for this release, and appeals now take over a year. [4](#source-cohort-series-4) [3](#source-cohort-series-3)

## Observations {#cohort-series--observations-cohort-outcomes}

### Withdrawals rose sharply for claims made in 2021–2024 {#cohort-series--withdrawals}

Withdrawn claims, which end without a decision, rose with the claims made from 2021. In 2023 the government widened the grounds on which a claim can be treated as withdrawn, though withdrawals were already rising. [6](#source-cohort-series-6) In the year to June 2026, 16,265 people had their claims withdrawn, 79% of them implicitly, usually for missing an interview or other step. [5](#source-cohort-series-5) A withdrawal is not a finding that the claimant was or was not a refugee.
