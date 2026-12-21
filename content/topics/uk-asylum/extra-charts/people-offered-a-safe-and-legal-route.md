---
formerly: safe-and-legal-routes/series
sources:
  - home-office-2026-124930-safe-route-grants
  - home-office-2026-38267-out-of-country-grants
  - home-office-2026-ukraine-grants-peaked-2022
  - home-office-2026-bno-visas-peaked-2022
  - home-office-2026-ukraine-sponsorship-scheme
  - home-office-2026-ukraine-family-scheme-closed
  - home-office-2026-bno-route-opened-2021
  - home-office-2026-not-all-visas-used
  - home-office-2026-3840-resettled-48pc-fewer
  - home-office-2026-afghan-resettlement-39058
  - home-office-2026-afghan-schemes-closed
  - home-office-2026-22157-resettled-vprs-2014-21
  - home-office-2026-family-reunion-paused-sept-2025
  - home-office-2026-family-reunion-grants-rose
  - home-office-2026-family-reunion-grants-down-38pc
  - home-office-2026-family-reunion-visas-explained
  - home-office-2026-family-reunion-backlog-still-in-data
  - home-office-2025-family-reunion-closed-pending-review
  - home-office-2025-family-reunion-pause-reason
  - home-office-2025-no-ukrs-quota-for-2025-26
  - home-office-2026-resettlement-paused-2020
  - home-office-2026-family-reunion-grants-by-year
  - home-office-2026-out-of-country-grants-by-year
  - home-office-2026-ukrs-resettled-by-year
series:
  title: 'People offered a safe and legal route'
  subtitle: 'Granted from outside the UK, by route, 2010–2025'
  description: >-
    Out-of-country grants on each UK safe and legal (humanitarian) route in each calendar year: Ukraine and BN(O) visas granted, refugee family reunion visas granted, and refugees resettled on arrival. The first reading shows every route with the total; the second leaves out the Ukraine and BN(O) schemes so the smaller routes open to other nationalities can be read.
  periodLabel: Year
  coverage:
    from: '2010'
    to: '2025'
    note: >-
      Hum_01 runs from 2010 to June 2026; the chart ends at the last complete calendar year, and the first half of 2026 is given in the text. Ukraine and BN(O) lines are the out-of-country rows of tables Ukr_01 and BNO_01 in the same workbook; resettlement is split by scheme from Res_01. Each scheme's line starts in the year it opened: BN(O) in January 2021, the Ukraine schemes in March 2022, the UK Resettlement Scheme in February 2021 and the Afghan Resettlement Programme in 2021. Every year's components add up to the published out-of-country total. Visa grants are counted at the date of grant and resettlement at the date of arrival.
  breaks:
    - period: '2023'
      label: Family reunion count widens to Article 8 cases
      lines: [Refugee family reunion, Total out-of-country]
      note: >-
        Home Office: "The data on Refugee Family Reunion visa grants includes cases granted for exceptional circumstances which would render a refusal a breach of Article 8 (family and private life) of the European Convention on Human Rights. Prior to 12 April 2023, such cases may have been considered under Leave Outside the Rules and therefore not included in the data published here."
  source: home-office-2026-safe-routes-table
  readings:
    - id: all-routes
      label: All routes
      unit: count
      valueLabel: People offered a route from outside the UK that year
      note: >-
        Excludes in-country extensions to people already in the UK on these routes, which Hum_01 adds to its headline total.
      source: home-office-2026-safe-routes-table-notes
      lines:
        - name: Ukraine schemes
          coverage:
            from: '2022'
            to: '2025'
            note: >-
              The Ukraine schemes opened in March 2022. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2022'
              value: 209706
            - period: '2023'
              value: 40287
            - period: '2024'
              value: 17826
            - period: '2025'
              value: 14895
        - name: BN(O) route
          coverage:
            from: '2021'
            to: '2025'
            note: >-
              The BN(O) route opened in January 2021. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2021'
              value: 75579
            - period: '2022'
              value: 53694
            - period: '2023'
              value: 28168
            - period: '2024'
              value: 19139
            - period: '2025'
              value: 8925
        - name: Refugee family reunion
          points:
            - period: '2010'
              value: 4886
            - period: '2011'
              value: 4304
            - period: '2012'
              value: 3668
            - period: '2013'
              value: 4121
            - period: '2014'
              value: 4450
            - period: '2015'
              value: 4849
            - period: '2016'
              value: 6039
            - period: '2017'
              value: 5199
            - period: '2018'
              value: 5712
            - period: '2019'
              value: 7456
            - period: '2020'
              value: 4797
            - period: '2021'
              value: 5645
            - period: '2022'
              value: 4113
            - period: '2023'
              value: 9320
            - period: '2024'
              value: 19258
            - period: '2025'
              value: 18577
        - name: Afghan Resettlement Programme
          coverage:
            from: '2021'
            to: '2025'
            note: >-
              The Afghan resettlement schemes opened in 2021. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2021'
              value: 16445
            - period: '2022'
              value: 4737
            - period: '2023'
              value: 3695
            - period: '2024'
              value: 7199
            - period: '2025'
              value: 5874
        - name: UK Resettlement Scheme
          coverage:
            from: '2021'
            to: '2025'
            note: >-
              The UK Resettlement Scheme opened in February 2021. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2021'
              value: 1269
            - period: '2022'
              value: 1159
            - period: '2023'
              value: 617
            - period: '2024'
              value: 711
            - period: '2025'
              value: 537
        - name: Other resettlement schemes
          points:
            - period: '2010'
              value: 717
            - period: '2011'
              value: 461
            - period: '2012'
              value: 1053
            - period: '2013'
              value: 967
            - period: '2014'
              value: 786
            - period: '2015'
              value: 1865
            - period: '2016'
              value: 5212
            - period: '2017'
              value: 6212
            - period: '2018'
              value: 5806
            - period: '2019'
              value: 5612
            - period: '2020'
              value: 823
            - period: '2021'
              value: 318
            - period: '2022'
              value: 4
            - period: '2023'
              value: 15
            - period: '2024'
              value: 23
            - period: '2025'
              value: 6
        - name: Total out-of-country
          points:
            - period: '2010'
              value: 5603
            - period: '2011'
              value: 4765
            - period: '2012'
              value: 4721
            - period: '2013'
              value: 5088
            - period: '2014'
              value: 5236
            - period: '2015'
              value: 6714
            - period: '2016'
              value: 11251
            - period: '2017'
              value: 11411
            - period: '2018'
              value: 11518
            - period: '2019'
              value: 13068
            - period: '2020'
              value: 5620
            - period: '2021'
              value: 99256
            - period: '2022'
              value: 273413
            - period: '2023'
              value: 82102
            - period: '2024'
              value: 64156
            - period: '2025'
              value: 48814
    - id: family-and-resettlement
      label: Family reunion and resettlement only
      unit: count
      valueLabel: People offered a route from outside the UK that year
      source: home-office-2026-resettlement-table
      lines:
        - name: Refugee family reunion
          points:
            - period: '2010'
              value: 4886
            - period: '2011'
              value: 4304
            - period: '2012'
              value: 3668
            - period: '2013'
              value: 4121
            - period: '2014'
              value: 4450
            - period: '2015'
              value: 4849
            - period: '2016'
              value: 6039
            - period: '2017'
              value: 5199
            - period: '2018'
              value: 5712
            - period: '2019'
              value: 7456
            - period: '2020'
              value: 4797
            - period: '2021'
              value: 5645
            - period: '2022'
              value: 4113
            - period: '2023'
              value: 9320
            - period: '2024'
              value: 19258
            - period: '2025'
              value: 18577
        - name: Afghan Resettlement Programme
          coverage:
            from: '2021'
            to: '2025'
            note: >-
              The Afghan resettlement schemes opened in 2021. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2021'
              value: 16445
            - period: '2022'
              value: 4737
            - period: '2023'
              value: 3695
            - period: '2024'
              value: 7199
            - period: '2025'
              value: 5874
        - name: UK Resettlement Scheme
          coverage:
            from: '2021'
            to: '2025'
            note: >-
              The UK Resettlement Scheme opened in February 2021. The Home Office table marks earlier years "z" (scheme not open).
          points:
            - period: '2021'
              value: 1269
            - period: '2022'
              value: 1159
            - period: '2023'
              value: 617
            - period: '2024'
              value: 711
            - period: '2025'
              value: 537
        - name: Other resettlement schemes
          points:
            - period: '2010'
              value: 717
            - period: '2011'
              value: 461
            - period: '2012'
              value: 1053
            - period: '2013'
              value: 967
            - period: '2014'
              value: 786
            - period: '2015'
              value: 1865
            - period: '2016'
              value: 5212
            - period: '2017'
              value: 6212
            - period: '2018'
              value: 5806
            - period: '2019'
              value: 5612
            - period: '2020'
              value: 823
            - period: '2021'
              value: 318
            - period: '2022'
              value: 4
            - period: '2023'
              value: 15
            - period: '2024'
              value: 23
            - period: '2025'
              value: 6
observationMarks:
  two-country-schemes-dominate: {lines: ["Ukraine schemes", "BN(O) route"], from: "2021", to: "2025"}
  grants-are-not-arrivals: {lines: ["Ukraine schemes"], at: "2022"}
  resettlement-peaked-with-afghanistan: {lines: ["Afghan Resettlement Programme", "UK Resettlement Scheme", "Other resettlement schemes"], at: "2021"}
  family-reunion-paused: {lines: ["Refugee family reunion"], from: "2022", to: "2025"}
  ukrs-no-new-referrals: {lines: ["UK Resettlement Scheme"], at: "2025"}
---
## Observations {#people-offered-a-safe-and-legal-route--observations-all-routes}

### Two schemes for specific countries account for most grants since 2021 {#people-offered-a-safe-and-legal-route--two-country-schemes-dominate}

From 2010 to 2020, out-of-country grants ran between about five and thirteen
thousand a year, starting at 5,603 in 2010. They jumped when the BN(O) route
opened on 31 January 2021 and the Ukraine schemes in March 2022, peaking at
273,413 in 2022 [7](#source-people-offered-a-safe-and-legal-route-7)
[5](#source-people-offered-a-safe-and-legal-route-5)
[23](#source-people-offered-a-safe-and-legal-route-23). Ukraine grants peaked at 209,706 in
2022 and BN(O) grants at 86,439 in the year to March 2022, then both fell
[3](#source-people-offered-a-safe-and-legal-route-3) [4](#source-people-offered-a-safe-and-legal-route-4).
The Ukraine Family Scheme closed to new applications on 19 February 2024
[6](#source-people-offered-a-safe-and-legal-route-6). Out-of-country grants fell to 48,814 in
2025, and to 38,267 in the year to June 2026, 29% fewer than the year before
[23](#source-people-offered-a-safe-and-legal-route-23) [2](#source-people-offered-a-safe-and-legal-route-2).

### Grants are not arrivals, and extensions are not new people {#people-offered-a-safe-and-legal-route--grants-are-not-arrivals}

The Home Office headline counts 124,930 grants on these routes in the year
to June 2026, but 69% went to people already in the UK extending their leave
[1](#source-people-offered-a-safe-and-legal-route-1). This chart leaves extensions out. Visa
grants also overstate arrivals: Ukraine arrivals peaked at 110,000 in 2022,
against 209,706 visas granted [8](#source-people-offered-a-safe-and-legal-route-8)
[3](#source-people-offered-a-safe-and-legal-route-3).

### Resettlement peaked with the Afghan evacuation and has fallen since {#people-offered-a-safe-and-legal-route--resettlement-peaked-with-afghanistan}

Before 2021, resettlement was mostly Syrians: 22,157 people came through the
Vulnerable Persons and Vulnerable Children's schemes between 2014 and 2021
[12](#source-people-offered-a-safe-and-legal-route-12). It stopped in mid-2020 for the
pandemic [21](#source-people-offered-a-safe-and-legal-route-21). The Afghan Resettlement
Programme has resettled 39,058 people since 2021
[10](#source-people-offered-a-safe-and-legal-route-10), but its schemes closed to new
applicants or referrals in July 2025, with existing applications still being
processed [11](#source-people-offered-a-safe-and-legal-route-11). In the year to June 2026,
3,840 people were resettled, 48% fewer than a year earlier; 87% (3,352) were
on the Afghan programme and 13% (488) on the UK Resettlement Scheme and the
Mandate Scheme [9](#source-people-offered-a-safe-and-legal-route-9).

## Observations {#people-offered-a-safe-and-legal-route--observations-family-and-resettlement}

### Family reunion became the largest route open to any nationality, then was paused {#people-offered-a-safe-and-legal-route--family-reunion-paused}

Refugee family reunion lets the partner and children (aged 17 and under) of a
refugee in the UK join them, if they were part of the family before the
refugee fled [16](#source-people-offered-a-safe-and-legal-route-16). It ran at 4,113 to 7,456
grants a year from 2010 to 2022, then rose to 9,320 in 2023, 19,258 in 2024
and 18,577 in 2025 [22](#source-people-offered-a-safe-and-legal-route-22). The Home Office
links the rise to the large number of people granted refugee status in the
same period [14](#source-people-offered-a-safe-and-legal-route-14). The route was paused on 4
September 2025, as a "temporary pause" pending a review of family rules
[13](#source-people-offered-a-safe-and-legal-route-13)
[19](#source-people-offered-a-safe-and-legal-route-19). The Immigration Rules still describe
it as "closed to new applications pending a review"
[18](#source-people-offered-a-safe-and-legal-route-18). Grants in the year to June 2026 were
12,888, 38% lower, and still include applications made before the pause
[15](#source-people-offered-a-safe-and-legal-route-15)
[17](#source-people-offered-a-safe-and-legal-route-17).

### The UK Resettlement Scheme took no new referrals in 2025/26 {#people-offered-a-safe-and-legal-route--ukrs-no-new-referrals}

The UK Resettlement Scheme began in February 2021 and has resettled 4,589
refugees, from 1,269 in its first year to 537 in 2025
[26](#source-people-offered-a-safe-and-legal-route-26)
[12](#source-people-offered-a-safe-and-legal-route-12)
[24](#source-people-offered-a-safe-and-legal-route-24). In September 2025 the Home Office
confirmed "there is currently no 2025/2026 quota for new referrals to the
UKRS", with arrivals continuing only for people already accepted
[20](#source-people-offered-a-safe-and-legal-route-20).

## More {#people-offered-a-safe-and-legal-route--more-all-routes}

Safe and legal routes are the ways a person can be given permission to come to the UK for protection before travelling, instead of claiming asylum after arriving.

These are counts side by side. They show which nationalities had a route. They do not show what a route causes, or how many people wanted one and had none (see What we don't know yet).
