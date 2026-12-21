---
formerly: work-and-study-routes/series
sources:
  - home-office-2026-work-visas-down-18-percent-to-234841
  - home-office-2026-work-visas-peaked-at-613627
  - home-office-2026-dependants-79-percent-of-care-visas
  - home-office-2025-2020-system-cut-skills-threshold
  - migration-advisory-committee-2025-skill-bar-raised-to-degree-2025
  - migration-advisory-committee-2023-care-visa-dependant-ratio-1-21
  - skills-for-care-2026-2024-sponsorship-restrictions
series:
  title: 'UK work visas issued'
  subtitle: 'To people applying from abroad, with dependants, 2005–2025'
  description: >-
    Work visas issued each year to people applying from abroad, counting both the workers and the family members who came with them. These are entry clearance visas by calendar year, main applicants and dependants together, split into route families that add up to the total. Health and Care Worker is the route that took care workers from February 2022 until it closed to new overseas recruits in July 2025.
  periodLabel: Year
  events:
    - {period: '2020', label: Skill threshold cut to A-level equivalent, source: 4}
    - {period: '2022', label: Care workers added to the Health and Care Worker route, source: 2}
    - {period: '2025', label: Skill threshold raised back to degree level, source: 5}
  coverage:
    from: '2005'
    to: '2025'
    note: >-
      The Home Office detailed dataset runs from 2005 to the second quarter of 2026; the chart stops at the last complete calendar year. It counts visas applied for outside the UK only, so it leaves out in-country grants and switches between routes, including the Graduate route and most extensions. Route families are our grouping of the dataset’s visa types: "Talent, innovator and entrepreneur" is Global Talent, Tier 1 Exceptional Talent, High Potential Individual, Innovator Founder, Start-up, Tier 1 Entrepreneur, Tier 1 Graduate Entrepreneur and Scale-up; "Other sponsored work" is every other visa in the Worker category (Skilled Worker and Tier 2, intra-company transfers, Global Business Mobility, sportspeople and ministers of religion, including Tier 2 dependants); "Temporary work" is the Temporary Worker category (seasonal workers, youth mobility, creative and exchange schemes); "Other work routes" is everything else, including Tier 1 General and Post-Study Work, investors, UK Ancestry, overseas domestic workers and all pre-2008 work permits. The five families sum exactly to the total in every year.
  breaks:
    - period: '2008'
      label: Points-based system tiers begin
      lines: [Other sponsored work, Temporary work, 'Talent, innovator and entrepreneur', Other work routes]
      note: >-
        Home Office: "Prior to the Q3 2019 publication, each PBS visa type (Tier 1, Tier 2, Tier 4 and Tier 5) included 'pre-PBS equivalent' visa types, which relate to non-PBS visas that were in place before the PBS was introduced. From Q3 2019, the non-PBS equivalent visas have been recategorised, and in the latest published data all Work non-PBS visas are included in the 'Other work visas and exemptions' visa type". Before the points-based tiers, every work visa therefore sits in "Other work routes".
    - period: '2021'
      label: EU nationals start needing work visas
      note: >-
        Home Office: "During this time the UK was a member of the European Union (EU) and, as such, EU nationals did not require a visa to work in the UK due to freedom of movement." Free movement ended on 1 January 2021, so from 2021 the count covers EU workers too.
  source: home-office-2026-entry-clearance-outcomes-dataset
  readings:
    - id: routes
      label: By route
      unit: count
      valueLabel: Work visas issued in the year
      lines:
        - name: All work visas
          points:
            - period: '2005'
              value: 243424
            - period: '2006'
              value: 249603
            - period: '2007'
              value: 205790
            - period: '2008'
              value: 184647
            - period: '2009'
              value: 155647
            - period: '2010'
              value: 160724
            - period: '2011'
              value: 149310
            - period: '2012'
              value: 145110
            - period: '2013'
              value: 154760
            - period: '2014'
              value: 167146
            - period: '2015'
              value: 165900
            - period: '2016'
              value: 163922
            - period: '2017'
              value: 164943
            - period: '2018'
              value: 175812
            - period: '2019'
              value: 192559
            - period: '2020'
              value: 114528
            - period: '2021'
              value: 239193
            - period: '2022'
              value: 421565
            - period: '2023'
              value: 613627
            - period: '2024'
              value: 368139
            - period: '2025'
              value: 260430
        - name: Health and Care Worker
          points:
            - period: '2005'
              value: 0
            - period: '2006'
              value: 0
            - period: '2007'
              value: 0
            - period: '2008'
              value: 0
            - period: '2009'
              value: 0
            - period: '2010'
              value: 0
            - period: '2011'
              value: 0
            - period: '2012'
              value: 0
            - period: '2013'
              value: 0
            - period: '2014'
              value: 0
            - period: '2015'
              value: 0
            - period: '2016'
              value: 0
            - period: '2017'
              value: 0
            - period: '2018'
              value: 0
            - period: '2019'
              value: 0
            - period: '2020'
              value: 1194
            - period: '2021'
              value: 63291
            - period: '2022'
              value: 157636
            - period: '2023'
              value: 348157
            - period: '2024'
              value: 110473
            - period: '2025'
              value: 48532
        - name: Other sponsored work
          points:
            - period: '2005'
              value: 0
            - period: '2006'
              value: 0
            - period: '2007'
              value: 0
            - period: '2008'
              value: 90
            - period: '2009'
              value: 46723
            - period: '2010'
              value: 64282
            - period: '2011'
              value: 64842
            - period: '2012'
              value: 67468
            - period: '2013'
              value: 79752
            - period: '2014'
              value: 90615
            - period: '2015'
              value: 91954
            - period: '2016'
              value: 93214
            - period: '2017'
              value: 93973
            - period: '2018'
              value: 102249
            - period: '2019'
              value: 113555
            - period: '2020'
              value: 70896
            - period: '2021'
              value: 87348
            - period: '2022'
              value: 155413
            - period: '2023'
              value: 149982
            - period: '2024'
              value: 142804
            - period: '2025'
              value: 98613
        - name: Temporary work
          points:
            - period: '2005'
              value: 0
            - period: '2006'
              value: 0
            - period: '2007'
              value: 0
            - period: '2008'
              value: 382
            - period: '2009'
              value: 31857
            - period: '2010'
              value: 37252
            - period: '2011'
              value: 37923
            - period: '2012'
              value: 38275
            - period: '2013'
              value: 41044
            - period: '2014'
              value: 44003
            - period: '2015'
              value: 44928
            - period: '2016'
              value: 41999
            - period: '2017'
              value: 40773
            - period: '2018'
              value: 41417
            - period: '2019'
              value: 43467
            - period: '2020'
              value: 23309
            - period: '2021'
              value: 53919
            - period: '2022'
              value: 72436
            - period: '2023'
              value: 77034
            - period: '2024'
              value: 80409
            - period: '2025'
              value: 79125
        - name: Talent, innovator and entrepreneur
          points:
            - period: '2005'
              value: 0
            - period: '2006'
              value: 0
            - period: '2007'
              value: 0
            - period: '2008'
              value: 50
            - period: '2009'
              value: 298
            - period: '2010'
              value: 428
            - period: '2011'
              value: 918
            - period: '2012'
              value: 1746
            - period: '2013'
              value: 2995
            - period: '2014'
              value: 3685
            - period: '2015'
              value: 3270
            - period: '2016'
              value: 3130
            - period: '2017'
              value: 3376
            - period: '2018'
              value: 4258
            - period: '2019'
              value: 4993
            - period: '2020'
              value: 2825
            - period: '2021'
              value: 5132
            - period: '2022'
              value: 8387
            - period: '2023'
              value: 12050
            - period: '2024'
              value: 9378
            - period: '2025'
              value: 9384
        - name: Other work routes
          points:
            - period: '2005'
              value: 243424
            - period: '2006'
              value: 249603
            - period: '2007'
              value: 205790
            - period: '2008'
              value: 184125
            - period: '2009'
              value: 76769
            - period: '2010'
              value: 58762
            - period: '2011'
              value: 45627
            - period: '2012'
              value: 37621
            - period: '2013'
              value: 30969
            - period: '2014'
              value: 28843
            - period: '2015'
              value: 25748
            - period: '2016'
              value: 25579
            - period: '2017'
              value: 26821
            - period: '2018'
              value: 27888
            - period: '2019'
              value: 30544
            - period: '2020'
              value: 16304
            - period: '2021'
              value: 29503
            - period: '2022'
              value: 27693
            - period: '2023'
              value: 26404
            - period: '2024'
              value: 25075
            - period: '2025'
              value: 24776
      note: >-
        Health and Care Worker visas are zero before 2020 because the route opened in August 2020; health workers sponsored before then are in "Other sponsored work". Main applicants and dependants are counted together because the dataset assigns dependants on points-based routes to their main applicant’s route.
    - id: applicant-type
      label: Main applicants and dependants
      unit: count
      valueLabel: Work visas issued in the year
      lines:
        - name: Main applicants
          points:
            - period: '2005'
              value: 193578
            - period: '2006'
              value: 191854
            - period: '2007'
              value: 169258
            - period: '2008'
              value: 154320
            - period: '2009'
              value: 112663
            - period: '2010'
              value: 113901
            - period: '2011'
              value: 105240
            - period: '2012'
              value: 102879
            - period: '2013'
              value: 108876
            - period: '2014'
              value: 119849
            - period: '2015'
              value: 122377
            - period: '2016'
              value: 120706
            - period: '2017'
              value: 119496
            - period: '2018'
              value: 124508
            - period: '2019'
              value: 137052
            - period: '2020'
              value: 76370
            - period: '2021'
              value: 163516
            - period: '2022'
              value: 266782
            - period: '2023'
              value: 336007
            - period: '2024'
              value: 209268
            - period: '2025'
              value: 168018
        - name: Dependants
          points:
            - period: '2005'
              value: 49846
            - period: '2006'
              value: 57749
            - period: '2007'
              value: 36532
            - period: '2008'
              value: 30327
            - period: '2009'
              value: 42984
            - period: '2010'
              value: 46823
            - period: '2011'
              value: 44070
            - period: '2012'
              value: 42231
            - period: '2013'
              value: 45884
            - period: '2014'
              value: 47297
            - period: '2015'
              value: 43523
            - period: '2016'
              value: 43216
            - period: '2017'
              value: 45447
            - period: '2018'
              value: 51304
            - period: '2019'
              value: 55507
            - period: '2020'
              value: 38158
            - period: '2021'
              value: 75677
            - period: '2022'
              value: 154783
            - period: '2023'
              value: 277620
            - period: '2024'
              value: 158871
            - period: '2025'
              value: 92412
observationMarks:
  skill-threshold-lowered-then-raised: {lines: ["Health and Care Worker", "Other sponsored work"], from: "2020", to: "2025"}
  dependants-near-half-at-peak: {lines: ["Main applicants", "Dependants"], at: "2023"}
  talent-routes-are-small: {lines: ["Talent, innovator and entrepreneur", "All work visas"]}
  work-visas-rose-and-fell: {lines: ["All work visas"], from: "2021", to: "2025", at: "2023"}
  health-and-care-drove-the-rise: {lines: ["All work visas", "Health and Care Worker"], from: "2019", to: "2023"}
  work-visas-main-and-dependants: {lines: ["All work visas"], at: "2025"}
  mac-on-the-2025-threshold: {lines: ["Health and Care Worker", "Other sponsored work"], at: "2025"}
  dependant-numbers-and-the-slower-fall: {lines: ["Main applicants", "Dependants"], from: "2023", to: "2025"}
---
## Observations {#uk-work-visas-issued--observations-routes}

### Work visas more than doubled in two years and have fallen back most of the way {#uk-work-visas-issued--work-visas-rose-and-fell}

For the eleven years to mid-2021 there were fewer than 200,000 work visas a year, partly because EU nationals needed no visa while free movement lasted. Health and Care Worker and Skilled Worker visas drove the rise to 613,627 in 2023, and together made up 76% of work visas that year. [2](#source-uk-work-visas-issued-2) The total was 234,841 in the year to June 2026. [1](#source-uk-work-visas-issued-1)

### Health and Care Worker visas were most of the rise in work visas from 2019 to 2023 {#uk-work-visas-issued--health-and-care-drove-the-rise}

Counting dependants, work visas roughly tripled from 2019 to 2023, to 613,627. Health and Care Worker visas, a route that opened in 2020, made up most of the rise, calculated here from the chart's lines. Part of that is a relabelling: health workers sponsored before the route opened are counted under "Other sponsored work", so not all of the route's growth was new. [2](#source-uk-work-visas-issued-2)

### The skill threshold was cut to A-level equivalent in 2020, care workers were added in 2022, and the threshold rose again in July 2025 {#uk-work-visas-issued--skill-threshold-lowered-then-raised}

The post-Brexit system cut the skill threshold for a work visa from degree level (RQF 6) to A-level equivalent (RQF 3), opening sponsored visas to mid-skilled occupations. Care workers were added to the Health and Care Worker route separately, in February 2022. [4](#source-uk-work-visas-issued-4) [2](#source-uk-work-visas-issued-2) On 22 July 2025 the threshold went back to RQF 6. [5](#source-uk-work-visas-issued-5)

### Talent, innovator and entrepreneur routes are a small slice and have not grown since 2023 {#uk-work-visas-issued--talent-routes-are-small}

These routes (Global Talent, High Potential Individual, Innovator Founder, Scale-up and their predecessors) were under one in twenty-five work visas in every year shown, and their number in 2025 was below 2023's. The chart counts visas applied for abroad only, so it misses people who switch onto these routes from inside the UK.

## Subtleties {#uk-work-visas-issued--subtleties-routes}

### Main applicants and dependants in the latest year {#uk-work-visas-issued--work-visas-main-and-dependants}

The 234,841 work visas in the year to June 2026 were 158,722 main applicants and 76,119 dependants. [1](#source-uk-work-visas-issued-1)

### How the 2025 change is described {#uk-work-visas-issued--mac-on-the-2025-threshold}

The Migration Advisory Committee describes the return to RQF 6 on 22 July 2025 as ending the 2020 relaxation. [5](#source-uk-work-visas-issued-5)

## Observations {#uk-work-visas-issued--observations-applicant-type}

### Dependants were close to half of work visas at the peak {#uk-work-visas-issued--dependants-near-half-at-peak}

The Migration Advisory Committee found that Health and Care Worker visa holders brought 1.21 dependants each between October 2022 and September 2023, against 0.77 for other Skilled Worker occupations. [6](#source-uk-work-visas-issued-6) The dependant line fell after care workers lost the right to bring family in spring 2024, but more slowly than main applicants. [3](#source-uk-work-visas-issued-3) [7](#source-uk-work-visas-issued-7)

## Subtleties {#uk-work-visas-issued--subtleties-applicant-type}

### Why the dependant line fell more slowly {#uk-work-visas-issued--dependant-numbers-and-the-slower-fall}

The Migration Advisory Committee counted 173,900 dependants on the Health and Care Worker route in a year. [6](#source-uk-work-visas-issued-6) The dependant line fell more slowly than main applicants because people recruited before the change could still bring family from abroad. In the year to June 2026, 79% of Health and Care Worker visas went to dependants. [3](#source-uk-work-visas-issued-3) [7](#source-uk-work-visas-issued-7)

## More {#uk-work-visas-issued--more-routes}

Work visas issued to people coming from abroad rose to 613,627 in 2023 and fell to 234,841 in the year to June 2026, 62% below the peak. [2](#source-uk-work-visas-issued-2) [1](#source-uk-work-visas-issued-1)
