---
formerly: removals-and-what-stops-them/fno-asylum-dataset
sources:
  - home-office-2026-fno-returns-5500-a-year
  - home-office-2026-12568-asylum-related-returns
  - home-office-2026-9694-boat-arrivals-returned
  - migration-observatory-2026-fno-removals-fell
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
      lines: [Asylum-related returns (enforced and voluntary)]
      note: >-
        Home Office: "The way asylum-related returns are recorded has changed meaning data for asylum-related returns is not comparable before and after October 2020."
  source: home-office-2026-fno-returns-table
  readings:
    - id: fno-asylum
      label: Offender and asylum-related returns
      unit: count
      valueLabel: Returns recorded that year
      source: home-office-2026-returns-asylum-non-asylum-table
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
