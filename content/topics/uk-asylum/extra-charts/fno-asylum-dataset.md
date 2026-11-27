---
formerly: removals-and-what-stops-them/fno-asylum-dataset
sources:
  - stance: supports
    quote: >-
      Returns of FNOs averaged around 5,500 per year during the period from 2010 to 2019. FNO returns reached a peak in 2016 at 6,437, subsequently falling to below 3,000 per year in 2020 to 2021. Since then, returns of FNOs have been gradually increasing, although in the latest year were still 7% below the 2016 peak.
    title: 'Immigration system statistics, year ending June 2026: How many people are returned from the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-returned-from-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: supports
    quote: >-
      In the YE June 2026, there were 12,568 asylum-related returns, 14% more than in YE June 2025. Nearly a third (31%) of total enforced and voluntary returns were asylum-related – a proportion that has risen steadily from 15% in 2021. Asylum-related returns in the YE June 2026 are the highest volume in this statistical series (starting YE December 2010).
    title: 'Immigration system statistics, year ending June 2026: How many people are returned from the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-returned-from-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      A total of 9,694 people who arrived on a small boat between 2018 and the YE June 2026 have been returned from the UK. A vast majority of small boat arrivals claim asylum and there will be a period of time for their claim to be assessed, prior to it being known whether they will be subject to return.
    title: 'Immigration system statistics, year ending June 2026: How many people are returned from the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-returned-from-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      The government does not publish data on either the proportion of FNOs removed or the status of those removed. However, available figures show that the number of FNO removals declined between 2017 and 2021. The Home Office has attributed this fall to several factors, including a 2017 Supreme Court judgement that prevented FNOs from being returned before appeals had been reviewed by the courts, a 2019 legal challenge that led to charter flights being suspended, and removal restrictions implemented during the pandemic.
    title: Migrants and crime in the UK
    url: https://migrationobservatory.ox.ac.uk/resources/briefings/migrants-and-crime-in-the-uk/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-08-18'
series:
  title: 'Offender and asylum-related returns'
  subtitle: 'Foreign offenders and people who claimed asylum, UK, 2010–2025'
  description: >-
    Returns of foreign national offenders (enforced, voluntary and port), and enforced plus voluntary returns of people who had claimed asylum at some point. The two groups overlap: an offender who once claimed asylum is in both lines, so they must not be added together.
  periodLabel: Year
  coverage:
    from: '2010'
    to: '2025'
    note: >-
      Tables Ret_02a and Ret_05 start in 2010. The asylum-related line is the sum of Ret_05's enforced and voluntary asylum columns; it excludes port returns, as the Home Office's own asylum-related total does. 2024 and 2025 are provisional.
  breaks:
    - period: '2020'
      label: Asylum-related returns recorded differently from October 2020
      note: >-
        Home Office: "The way asylum-related returns are recorded has changed meaning data for asylum-related returns is not comparable before and after October 2020."
  source:
    stance: supports
    quote: >-
      Ret_02a: Returns of foreign national offenders from the UK, year ending December 2010 to year ending June 2026
    title: 'Returns summary tables, year ending June 2026 (Ret_02a and Ret_05)'
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c576b0504df9f2c89805/returns-summary-jun-2026-tables.ods
    localFile: datasets/assets.publishing.service.gov.uk/returns-summary-jun-2026-tables.ods
    publisher: Home Office
    date: '2026-08-27'
  readings:
    - id: fno-asylum
      label: Offender and asylum-related returns
      unit: count
      valueLabel: Returns recorded that year
      source:
        stance: supports
        quote: >-
          Ret_05: Returns from the UK, by type of return, and asylum and non-asylum, year ending December 2010 to year ending June 2026
        title: 'Returns summary tables, year ending June 2026 (Ret_05)'
        url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
        fileUrl: https://assets.publishing.service.gov.uk/media/6a85c576b0504df9f2c89805/returns-summary-jun-2026-tables.ods
        localFile: datasets/assets.publishing.service.gov.uk/returns-summary-jun-2026-tables.ods
        publisher: Home Office
        date: '2026-08-27'
      lines:
        - name: Foreign national offenders returned
          points:
            - period: '2010'
              value: 5383
            - period: '2011'
              value: 4761
            - period: '2012'
              value: 4845
            - period: '2013'
              value: 5053
            - period: '2014'
              value: 5395
            - period: '2015'
              value: 6024
            - period: '2016'
              value: 6437
            - period: '2017'
              value: 6292
            - period: '2018'
              value: 5518
            - period: '2019'
              value: 5128
            - period: '2020'
              value: 2944
            - period: '2021'
              value: 2706
            - period: '2022'
              value: 3064
            - period: '2023'
              value: 4043
            - period: '2024'
              value: 5097
            - period: '2025'
              value: 5732
        - name: Asylum-related returns (enforced and voluntary)
          points:
            - period: '2010'
              value: 10563
            - period: '2011'
              value: 10374
            - period: '2012'
              value: 9026
            - period: '2013'
              value: 8928
            - period: '2014'
              value: 6865
            - period: '2015'
              value: 5696
            - period: '2016'
              value: 5116
            - period: '2017'
              value: 5149
            - period: '2018'
              value: 3971
            - period: '2019'
              value: 3167
            - period: '2020'
              value: 1565
            - period: '2021'
              value: 1566
            - period: '2022'
              value: 2825
            - period: '2023'
              value: 6513
            - period: '2024'
              value: 9528
            - period: '2025'
              value: 12396
observationMarks:
  fno-returns-near-peak: {lines: ["Foreign national offenders returned"], from: "2016", to: "2025", at: "2016"}
  asylum-related-returns-at-record: {lines: ["Asylum-related returns (enforced and voluntary)"], at: "2025"}
---
## Observations {#fno-asylum-dataset--observations-fno-asylum}

### Foreign-offender returns are back near their 2016 peak {#fno-asylum-dataset--fno-returns-near-peak}

Foreign offender returns averaged around 5,500 a year in 2010–2019, peaked at 6,437 in 2016, fell below 3,000 a year in 2020–2021, and in the year to June 2026 were 7% below the peak. [1](#source-fno-asylum-dataset-1) The Home Office attributes the fall after 2017 partly to a 2017 Supreme Court judgment that stopped removal before appeals were heard and a 2019 legal challenge that suspended charter flights, as well as the pandemic. [4](#source-fno-asylum-dataset-4)

### Asylum-related returns are at a record {#fno-asylum-dataset--asylum-related-returns-at-record}

12,568 asylum-related returns in the year to June 2026 were the most since the series began in 2010, and 31% of all enforced and voluntary returns, up from 15% in 2021. [2](#source-fno-asylum-dataset-2) Of everyone who has arrived by small boat since 2018, 9,694 had been returned by June 2026. [3](#source-fno-asylum-dataset-3)
