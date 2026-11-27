---
formerly: removals-and-what-stops-them/detention-leavers-dataset
sources:
  - stance: supports
    quote: >-
      In the 12 months to the end of December 2019 it released 14,900 (62%) of the detainees whom it intended to remove from the country
    title: Immigration enforcement (HC 110, Session 2019–2021)
    url: https://www.nao.org.uk/wp-content/uploads/2020/06/Immigration-enforcement.pdf
    publisher: National Audit Office
    date: '2020-06-17'
  - stance: supports
    quote: >-
      There were 2,152 people being held in detention (at an immigration detention facility or in prisons under immigration powers) at the end of June 2026, 19% more than on 30 June 2025. This is the highest number in detention since end June 2018.
    title: 'Immigration system statistics, year ending June 2026: How many people are detained under immigration powers in the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-detained-under-immigration-powers-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: supports
    quote: >-
      Just under half (46%) of people leaving detention in the YE June 2026 were returned from the UK, up slightly compared to the previous year (44%), and nearly double the proportion seen in the YE June 2023 (25%).
    title: 'Immigration system statistics, year ending June 2026: How many people are detained under immigration powers in the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-detained-under-immigration-powers-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      Detained individuals who claim asylum, or raise other claims (for example, modern slavery or human trafficking) or appeals which prevent progress of their removal, may be granted bail into the community. While on bail, individuals are subject to conditions while their claims are concluded. If a claim is refused, the individual may depart the country voluntarily or re-enter detention if required to facilitate enforced removal.
    title: 'Immigration system statistics, year ending June 2026: How many people are detained under immigration powers in the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-detained-under-immigration-powers-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      People entering detention fell from 32,447 in 2015 to 24,480 in 2019 partly due to changes in the use of detention and greater use of alternatives as a response to the 2016 Stephen Shaw review of detention.
    title: 'Immigration system statistics, year ending June 2026: How many people are detained under immigration powers in the UK?'
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-detained-under-immigration-powers-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
series:
  title: 'Leaving immigration detention'
  subtitle: 'By outcome, UK, 2010–2025'
  description: >-
    Every exit from immigration detention each year, by what happened next: returned from the UK, bailed (by the Home Secretary or an immigration judge), or another outcome (granted leave, sectioned, moved into criminal custody, or released for other reasons). The three lines add up to all exits.
  periodLabel: Year
  coverage:
    from: '2010'
    to: '2025'
    note: >-
      Table Det_04a runs from 2010 to the year ending June 2026; the chart stops at the last complete calendar year. "Bailed" combines the Secretary of State and immigration judge bail columns; "Other" combines "granted leave to enter / remain" and "other". Counts are exits, so one person detained twice in a year is counted twice. In 2021 many exits were small-boat arrivals detained only for initial processing.
  breaks: []
  source:
    stance: supports
    quote: >-
      Det_04a: Number of occurrences of people leaving immigration detention, by reason for leaving, year ending December 2010 to year ending June 2026
    title: 'Immigration detention summary tables, year ending June 2026 (Det_04a)'
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c45cb0504df9f2c89804/immigration-detention-summary-jun-2026-tables.ods
    localFile: datasets/assets.publishing.service.gov.uk/immigration-detention-summary-jun-2026-tables.ods
    publisher: Home Office
    date: '2026-08-27'
  readings:
    - id: detention-leavers
      label: Exits from detention
      unit: count
      valueLabel: Exits from detention that year
      lines:
        - name: Returned from the UK
          points:
            - period: '2010'
              value: 16577
            - period: '2011'
              value: 16836
            - period: '2012'
              value: 17246
            - period: '2013'
              value: 16933
            - period: '2014'
              value: 15673
            - period: '2015'
              value: 15106
            - period: '2016'
              value: 13473
            - period: '2017'
              value: 13178
            - period: '2018'
              value: 11152
            - period: '2019'
              value: 9081
            - period: '2020'
              value: 4066
            - period: '2021'
              value: 3098
            - period: '2022'
              value: 4206
            - period: '2023'
              value: 6982
            - period: '2024'
              value: 8951
            - period: '2025'
              value: 10183
        - name: Bailed
          points:
            - period: '2010'
              value: 8941
            - period: '2011'
              value: 9908
            - period: '2012'
              value: 10935
            - period: '2013'
              value: 12638
            - period: '2014'
              value: 13386
            - period: '2015'
              value: 17540
            - period: '2016'
              value: 14771
            - period: '2017'
              value: 14547
            - period: '2018'
              value: 13953
            - period: '2019'
              value: 15075
            - period: '2020'
              value: 11174
            - period: '2021'
              value: 20991
            - period: '2022'
              value: 16179
            - period: '2023'
              value: 9892
            - period: '2024'
              value: 10543
            - period: '2025'
              value: 11962
        - name: Granted leave or other
          points:
            - period: '2010'
              value: 441
            - period: '2011'
              value: 437
            - period: '2012'
              value: 394
            - period: '2013'
              value: 459
            - period: '2014'
              value: 615
            - period: '2015'
              value: 580
            - period: '2016'
              value: 433
            - period: '2017'
              value: 530
            - period: '2018'
              value: 394
            - period: '2019'
              value: 388
            - period: '2020'
              value: 270
            - period: '2021'
              value: 273
            - period: '2022'
              value: 534
            - period: '2023'
              value: 964
            - period: '2024'
              value: 1088
            - period: '2025'
              value: 759
observationMarks:
  more-bailed-than-returned: {lines: ["Returned from the UK", "Bailed"], from: "2015", to: "2025"}
  detention-use: {from: "2015", to: "2025"}
---
## Observations {#detention-leavers-dataset--observations-detention-leavers}

### Since 2015 more people leave detention on bail than are returned {#detention-leavers-dataset--more-bailed-than-returned}

Before 2015 most people leaving detention were returned. In every year since, more have been bailed than returned, though the gap has narrowed. Returns from detention have since recovered: 46% of people leaving detention in the year to June 2026 were returned, against 25% in the year to June 2023. [3](#source-detention-leavers-dataset-3) The Home Office says people who claim asylum or raise other claims or appeals may be bailed while the claim is decided. [4](#source-detention-leavers-dataset-4)

### Detention is used less than a decade ago, but is rising {#detention-leavers-dataset--detention-use}

Entries fell from 32,447 in 2015 to 24,480 in 2019, partly after the 2016 Shaw review. [5](#source-detention-leavers-dataset-5) 2,152 people were held at the end of June 2026, the most since June 2018. [2](#source-detention-leavers-dataset-2) In 2019 the National Audit Office found the Home Office released 14,900 (62%) of the detainees it intended to remove. [1](#source-detention-leavers-dataset-1)
