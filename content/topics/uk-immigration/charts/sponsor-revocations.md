---
formerly: work-and-study-routes/sponsor-revocations
sources:
  - migration-advisory-committee-2023-low-pay-drives-care-exploitation
  - home-office-2025-1948-sponsor-licences-revoked
  - home-office-2025-reasons-licences-revoked
series:
  title: UK sponsor licences revoked
  subtitle: Number by route, and the Skilled Worker revocation rate, 2012–2025
  description: >-
    A sponsor licence lets an organisation bring in overseas workers or students; this counts those the Home Office revoked each year, by calendar year and by route, beside how many organisations held a licence. A revoked sponsor can no longer employ or recruit people on that route. The number of sponsors grew fast after 2019, so the count of revocations and their share of sponsors can tell different stories.
  periodLabel: Year
  coverage:
    from: '2012'
    to: '2025'
    note: >-
      The transparency table runs from the first quarter of 2012 to the second quarter of 2026; the chart sums complete calendar years. Licences covering several routes are counted under each. The table has no breakdown by sector, by reason, or by the number of workers each sponsor employed. Sponsor counts are at the end of each year, from the sponsor register table.
  breaks:
    - period: '2016'
      label: Administrative revocations counted
      note: >-
        Home Office: "Following a review of the definitions used in producing this data, there has been a change in the way this data is reported from Q2 2016. Figures now include administrative revocations and the suspension of a licence when an immediate revocation is completed. This means that these figures are not directly comparable to those published previously."
  source: ukvi-2026-action-against-sponsors-table
  readings:
    - id: revocations
      label: Licences revoked
      alongside: revocation-rate
      unit: count
      valueLabel: Licences revoked in the year
      lines:
        - name: Skilled Worker
          points:
            - period: '2012'
              value: 444
            - period: '2013'
              value: 454
            - period: '2014'
              value: 606
            - period: '2015'
              value: 766
            - period: '2016'
              value: 596
            - period: '2017'
              value: 609
            - period: '2018'
              value: 265
            - period: '2019'
              value: 380
            - period: '2020'
              value: 291
            - period: '2021'
              value: 39
            - period: '2022'
              value: 273
            - period: '2023'
              value: 337
            - period: '2024'
              value: 1494
            - period: '2025'
              value: 3100
        - name: Temporary Worker
          points:
            - period: '2012'
              value: 30
            - period: '2013'
              value: 53
            - period: '2014'
              value: 51
            - period: '2015'
              value: 90
            - period: '2016'
              value: 48
            - period: '2017'
              value: 52
            - period: '2018'
              value: 27
            - period: '2019'
              value: 29
            - period: '2020'
              value: 32
            - period: '2021'
              value: 3
            - period: '2022'
              value: 27
            - period: '2023'
              value: 10
            - period: '2024'
              value: 126
            - period: '2025'
              value: 199
        - name: Student
          points:
            - period: '2012'
              value: 216
            - period: '2013'
              value: 208
            - period: '2014'
              value: 150
            - period: '2015'
              value: 97
            - period: '2016'
              value: 41
            - period: '2017'
              value: 18
            - period: '2018'
              value: 4
            - period: '2019'
              value: 7
            - period: '2020'
              value: 10
            - period: '2021'
              value: 3
            - period: '2022'
              value: 4
            - period: '2023'
              value: 4
            - period: '2024'
              value: 11
            - period: '2025'
              value: 24
    - id: revocation-rate
      label: Revocation rate
      unit: percent
      valueLabel: Licences revoked as % of registered sponsors
      note: >-
        Derived: Skilled Worker licences revoked in the calendar year (table SC_01) divided by Skilled Worker sponsors registered at the end of that year (table SP_01). A record number of revocations can still be an ordinary share of a register that has grown.
      lines:
        - name: Skilled Worker revocation rate
          coverage:
            from: '2014'
            to: '2025'
            note: The sponsor register table starts in the first quarter of 2014.
          points:
            - period: '2014'
              value: 2.24
            - period: '2015'
              value: 2.79
            - period: '2016'
              value: 2.14
            - period: '2017'
              value: 2.24
            - period: '2018'
              value: 0.96
            - period: '2019'
              value: 1.32
            - period: '2020'
              value: 0.96
            - period: '2021'
              value: 0.1
            - period: '2022'
              value: 0.5
            - period: '2023'
              value: 0.4
            - period: '2024'
              value: 1.35
            - period: '2025'
              value: 2.5
    - id: sponsors
      label: Registered sponsors
      unit: count
      valueLabel: Sponsors registered at the end of the year
      source: ukvi-2026-registered-sponsors-table
      lines:
        - name: Skilled Worker
          coverage:
            from: '2014'
            to: '2025'
            note: The sponsor register table starts in the first quarter of 2014.
          points:
            - period: '2014'
              value: 27088
            - period: '2015'
              value: 27489
            - period: '2016'
              value: 27890
            - period: '2017'
              value: 27161
            - period: '2018'
              value: 27519
            - period: '2019'
              value: 28734
            - period: '2020'
              value: 30278
            - period: '2021'
              value: 38812
            - period: '2022'
              value: 54918
            - period: '2023'
              value: 84730
            - period: '2024'
              value: 110508
            - period: '2025'
              value: 123911
        - name: Temporary Worker
          coverage:
            from: '2014'
            to: '2025'
            note: The sponsor register table starts in the first quarter of 2014.
          points:
            - period: '2014'
              value: 3622
            - period: '2015'
              value: 3752
            - period: '2016'
              value: 3867
            - period: '2017'
              value: 3797
            - period: '2018'
              value: 3867
            - period: '2019'
              value: 3952
            - period: '2020'
              value: 3977
            - period: '2021'
              value: 3134
            - period: '2022'
              value: 3856
            - period: '2023'
              value: 4182
            - period: '2024'
              value: 4609
            - period: '2025'
              value: 4872
        - name: Student
          coverage:
            from: '2014'
            to: '2025'
            note: The sponsor register table starts in the first quarter of 2014.
          points:
            - period: '2014'
              value: 1590
            - period: '2015'
              value: 1466
            - period: '2016'
              value: 1323
            - period: '2017'
              value: 1239
            - period: '2018'
              value: 1212
            - period: '2019'
              value: 1169
            - period: '2020'
              value: 1135
            - period: '2021'
              value: 1108
            - period: '2022'
              value: 1076
            - period: '2023'
              value: 1066
            - period: '2024'
              value: 1048
            - period: '2025'
              value: 994
observationMarks:
  revocations-at-a-record: {lines: ["Skilled Worker", "Temporary Worker"], at: "2025"}
  revocation-rate-not-a-record: {lines: ["Skilled Worker revocation rate"], from: "2014", to: "2025", at: "2025"}
  revocations-earlier-years-and-breakdown: {lines: ["Skilled Worker", "Temporary Worker"], from: "2022", to: "2025"}
  skilled-sponsors-quadrupled: {lines: ["Skilled Worker"], from: "2019", to: "2025"}
  exploitation-not-measured: {whole: true}
movedAnchors:
  chart-registered-sponsors: sponsors
---
## Observations {#sponsor-revocations--observations-revocations}

### Revocations of sponsor licences are at a record number {#sponsor-revocations--revocations-at-a-record}

The Home Office revoked 1,948 worker sponsor licences between July 2024 and June 2025, against 937 the year before. It names adult social care among the sectors with the most abuse, and gives underpayment, helping people get round the rules and failing to provide promised work as reasons. [2](#source-sponsor-revocations-2) [3](#source-sponsor-revocations-3) The series records licences, not the workers employed.

## Subtleties {#sponsor-revocations--subtleties-revocations}

### Earlier years, and what the series leaves out {#sponsor-revocations--revocations-earlier-years-and-breakdown}

The 1,948 revocations between July 2024 and June 2025 compare with 937 the year before and 261 and 247 in the two years before that. [2](#source-sponsor-revocations-2) [3](#source-sponsor-revocations-3) The series has no sector or reason breakdown.

### The care route's own data cannot measure exploitation {#sponsor-revocations--exploitation-not-measured}

The Migration Advisory Committee reported exploitation on the route and tied it to low pay and visas linked to one employer, but this report found no official series that counts exploited workers by visa route, and licence revocations count employers rather than victims. [1](#source-sponsor-revocations-1) [2](#source-sponsor-revocations-2) See What we don't know yet.

## Observations {#sponsor-revocations--observations-revocation-rate}

### As a share of sponsors, revocations are back to their mid-2010s level, not a record {#sponsor-revocations--revocation-rate-not-a-record}

Registered Skilled Worker sponsors roughly quadrupled between 2019 and 2025. Measured against that larger base, revocations in 2025 were about the same share of sponsors as in 2014 to 2017, after very low rates during 2021 to 2023 while sponsor numbers were climbing fastest.

## Observations {#sponsor-revocations--observations-sponsors}

### Registered Skilled Worker sponsors roughly quadrupled from 2019 to 2025 {#sponsor-revocations--skilled-sponsors-quadrupled}

Registered Skilled Worker sponsors at the end of 2025 were a little over four times the number at the end of 2019.
