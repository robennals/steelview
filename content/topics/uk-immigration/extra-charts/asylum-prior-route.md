---
formerly: work-and-study-routes/asylum-prior-route
sources:
  - home-office-2026-asylum-claims-down-21-percent-to-85891
  - home-office-2026-41-percent-of-asylum-seekers-held-visa
  - home-office-2026-40-percent-of-asylum-seekers-by-small-boat
  - home-office-2026-visa-holder-claims-track-visa-grants
  - home-office-2026-study-claims-fell-graduate-doubled
  - oecd-2025-foreign-trained-doctors-20-percent
series:
  title: 'Asylum claims by route held before'
  subtitle: 'People claiming asylum in the UK each year, 2018–2025'
  description: >-
    Everyone who claimed asylum each year, split by how they last came to be in the UK and, for visa holders, by which visa. The groups are an illegal entry route, a visa or other leave, or neither.
  periodLabel: Year
  coverage:
    from: '2018'
    to: '2025'
    note: >-
      The dataset runs from the first quarter of 2018 to the second quarter of 2026; the chart shows complete calendar years. It records the most recent leave held before the claim, so a student who switched to a work visa is counted under work. "Other work" is Skilled Worker, Seasonal Worker and every other work visa except Health and Care and Graduate; for 2018 and 2019 the Home Office gives only a work total. "Other leave" includes family visas and Electronic Travel Authorisations. Rough scale: claims from Health and Care Worker visa holders in 2024 were about 1% of the Health and Care visas issued in 2022 and 2023 together (first chart), and study-visa claims in 2024 were about 3% of the sponsored study visas issued in 2023; these are cross-year ratios of our own, not published rates.
  breaks:
    - period: '2020'
      label: Exact counts and work sub-routes begin
      note: >-
        Home Office: "Figures for 2018 and 2019 have been rounded to the nearest 100, or nearest 10 for values under 100." Health and Care Worker and Graduate show zero before 2020 and 2021 because those routes did not yet exist.
  source: home-office-2026-asylum-claims-by-prior-route-dataset
  readings:
    - id: claim-route
      label: All claims by entry route
      unit: count
      valueLabel: People claiming asylum in the year
      lines:
        - name: Illegal entry routes
          points:
            - period: '2018'
              value: 20460
            - period: '2019'
              value: 25300
            - period: '2020'
              value: 22293
            - period: '2021'
              value: 43895
            - period: '2022'
              value: 64838
            - period: '2023'
              value: 44693
            - period: '2024'
              value: 50478
            - period: '2025'
              value: 54018
        - name: Held a visa or other leave
          points:
            - period: '2018'
              value: 11600
            - period: '2019'
              value: 12600
            - period: '2020'
              value: 8964
            - period: '2021'
              value: 7363
            - period: '2022'
              value: 19667
            - period: '2023'
              value: 28466
            - period: '2024'
              value: 39169
            - period: '2025'
              value: 39238
        - name: Other or unmatched
          points:
            - period: '2018'
              value: 6900
            - period: '2019'
              value: 8200
            - period: '2020'
              value: 6346
            - period: '2021'
              value: 6684
            - period: '2022'
              value: 10502
            - period: '2023'
              value: 14268
            - period: '2024'
              value: 15117
            - period: '2025'
              value: 8655
    - id: visa-route
      label: Claims by visa held
      unit: count
      valueLabel: People claiming asylum in the year
      lines:
        - name: Study
          points:
            - period: '2018'
              value: 4900
            - period: '2019'
              value: 4100
            - period: '2020'
              value: 2771
            - period: '2021'
              value: 2756
            - period: '2022'
              value: 8308
            - period: '2023'
              value: 13561
            - period: '2024'
              value: 15948
            - period: '2025'
              value: 12626
        - name: Visitor
          points:
            - period: '2018'
              value: 5000
            - period: '2019'
              value: 6500
            - period: '2020'
              value: 4171
            - period: '2021'
              value: 2912
            - period: '2022'
              value: 6858
            - period: '2023'
              value: 9020
            - period: '2024'
              value: 8832
            - period: '2025'
              value: 7505
        - name: Health and Care Worker
          points:
            - period: '2018'
              value: 0
            - period: '2019'
              value: 0
            - period: '2020'
              value: 0
            - period: '2021'
              value: 4
            - period: '2022'
              value: 36
            - period: '2023'
              value: 856
            - period: '2024'
              value: 5669
            - period: '2025'
              value: 4761
        - name: Graduate
          points:
            - period: '2018'
              value: 0
            - period: '2019'
              value: 0
            - period: '2020'
              value: 0
            - period: '2021'
              value: 0
            - period: '2022'
              value: 37
            - period: '2023'
              value: 308
            - period: '2024'
              value: 1318
            - period: '2025'
              value: 4004
        - name: Other work
          points:
            - period: '2018'
              value: 500
            - period: '2019'
              value: 600
            - period: '2020'
              value: 745
            - period: '2021'
              value: 605
            - period: '2022'
              value: 3051
            - period: '2023'
              value: 3318
            - period: '2024'
              value: 4432
            - period: '2025'
              value: 5069
        - name: Other leave
          points:
            - period: '2018'
              value: 1200
            - period: '2019'
              value: 1400
            - period: '2020'
              value: 1277
            - period: '2021'
              value: 1086
            - period: '2022'
              value: 1377
            - period: '2023'
              value: 1403
            - period: '2024'
              value: 2970
            - period: '2025'
              value: 5273
observationMarks:
  visa-holders-two-in-five-claims: {lines: ["Held a visa or other leave", "Illegal entry routes", "Other or unmatched"], at: "2025"}
  visa-share-of-claims-rose: {lines: ["Held a visa or other leave", "Illegal entry routes", "Other or unmatched"], from: "2021", to: "2025"}
  graduate-claims-doubled: {lines: ["Graduate", "Study"], from: "2024", to: "2025"}
  other-work-visa-claims: {lines: ["Other work"], at: "2025"}
---
## Observations {#asylum-prior-route--observations-claim-route}

### About two in five people claiming asylum had held a visa {#asylum-prior-route--visa-holders-two-in-five-claims}

Of 85,891 people who claimed asylum in the year to June 2026, 41% (34,999) had held a visa or other leave, slightly more than the 40% (33,949) who arrived by small boat. [1](#source-asylum-prior-route-1) [2](#source-asylum-prior-route-2) [3](#source-asylum-prior-route-3) The Home Office notes the rise coincided with the rise in visa grants up to 2023, and that a claim can come long after the visa was granted, during or after the period of leave. [4](#source-asylum-prior-route-4)

### Almost two in five people claiming asylum in 2025 had held a visa, up from about one in eight in 2021 {#asylum-prior-route--visa-share-of-claims-rose}

The chart shows that almost two in five people who claimed asylum in 2025 had held a visa or other leave, against about one in eight in 2021. More still came by an illegal entry route, which includes small boats. [7](#source-asylum-prior-route-7)

## Observations {#asylum-prior-route--observations-visa-route}

### Graduate visa claims more than doubled as study-visa claims fell {#asylum-prior-route--graduate-claims-doubled}

In the year to June 2026, claims from people who last held a study visa fell 35% and claims from work-visa holders rose 16%; Graduate visa holders' claims more than doubled to 5,130. [5](#source-asylum-prior-route-5) The dataset records the last leave held, not how the person first entered.

## Subtleties {#asylum-prior-route--subtleties-visa-route}

### Other work visas, and rough ratios {#asylum-prior-route--other-work-visa-claims}

In the year to June 2026, claims from work visas other than the Graduate visa fell 9% to 9,021. [5](#source-asylum-prior-route-5) Rough ratios of claims to visas issued are in About this data.
