---
formerly: removals-and-what-stops-them/detention-leavers-dataset
sources:
  - nao-2020-62pc-detainees-released
  - home-office-2026-2152-in-detention
  - home-office-2026-46pc-detention-leavers-returned
  - home-office-2026-detainee-claims-may-release
  - home-office-2026-detention-entries-fell-2015-19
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
  source: home-office-2026-detention-leavers-table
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
