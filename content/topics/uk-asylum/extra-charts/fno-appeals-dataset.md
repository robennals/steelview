---
formerly: removals-and-what-stops-them/fno-appeals-dataset
sources:
  - home-office-2022-21521-fno-appeals-lodged
  - bonavero-institute-2025-922-fnos-won-human-rights-appeals
  - house-of-commons-library-2025-home-office-wins-70pc
  - house-of-commons-library-2025-53pc-rights-appeals-won
  - house-of-commons-library-2025-2014-law-raised-bar
  - house-of-commons-library-2024-out-of-country-appeals-unfair
  - home-office-2025-fnos-stay-on-article-3-full
  - home-office-2021-fewer-detainees-rights-claims
series:
  title: 'Foreign offenders’ deportation appeals'
  subtitle: 'Lodged and allowed, UK, financial years 2008/09 to 2020/21'
  description: >-
    Appeals against deportation lodged by foreign national offenders in each financial year (labelled by the year it starts), how many were allowed at the First-tier Tribunal, and how many were allowed on human-rights grounds only. The July 2012 Article 8 immigration rules, the Immigration Act 2014 (in force from July 2014) and the 2017 Supreme Court judgment that paused "deport first, appeal later" all fall inside this period.
  periodLabel: Financial year in which the appeal was lodged (2008 = 2008/09)
  coverage:
    from: '2008'
    to: '2020'
    note: >-
      A one-off Home Office management-information release, valid at 10 November 2021. It also gives April to June 2021 (81 lodged, 4 allowed, 1 on human-rights grounds only), left off because it is a quarter, not a year. Appeals lodged in later years are more likely still to be undetermined. Upper Tribunal reversals are not reflected. No later figures have been published.
  events:
    - period: '2014'
      label: Immigration Act 2014 raises the bar for offenders' appeals
      source: 5
    - period: '2017'
      label: Supreme Court judgment pauses "deport first, appeal later"
      source: 6
  breaks: []
  source: home-office-2022-fno-appeals-by-year-table
  readings:
    - id: fno-appeals
      label: Appeals against deportation
      unit: count
      valueLabel: Appeals, by financial year lodged
      lines:
        - name: Lodged
          points:
            - period: '2008'
              value: 1820
            - period: '2009'
              value: 1744
            - period: '2010'
              value: 1724
            - period: '2011'
              value: 1613
            - period: '2012'
              value: 2192
            - period: '2013'
              value: 2210
            - period: '2014'
              value: 1720
            - period: '2015'
              value: 1280
            - period: '2016'
              value: 1356
            - period: '2017'
              value: 2051
            - period: '2018'
              value: 1836
            - period: '2019'
              value: 1326
            - period: '2020'
              value: 568
        - name: Allowed at First-tier Tribunal
          glossary: first-tier-tribunal
          points:
            - period: '2008'
              value: 271
            - period: '2009'
              value: 389
            - period: '2010'
              value: 522
            - period: '2011'
              value: 549
            - period: '2012'
              value: 716
            - period: '2013'
              value: 622
            - period: '2014'
              value: 448
            - period: '2015'
              value: 368
            - period: '2016'
              value: 442
            - period: '2017'
              value: 616
            - period: '2018'
              value: 570
            - period: '2019'
              value: 399
            - period: '2020'
              value: 126
        - name: Allowed on human-rights grounds only
          glossary: human-rights-grounds
          points:
            - period: '2008'
              value: 35
            - period: '2009'
              value: 186
            - period: '2010'
              value: 249
            - period: '2011'
              value: 323
            - period: '2012'
              value: 337
            - period: '2013'
              value: 150
            - period: '2014'
              value: 98
            - period: '2015'
              value: 92
            - period: '2016'
              value: 168
            - period: '2017'
              value: 285
            - period: '2018'
              value: 237
            - period: '2019'
              value: 187
            - period: '2020'
              value: 44
observationMarks:
  article-8-reforms-cut-then-faded: {lines: ["Allowed on human-rights grounds only"], from: "2012", to: "2020"}
  all-human-rights-appeals-53-percent: {lines: ["Allowed on human-rights grounds only"], from: "2015", to: "2020"}
  ratio-is-not-a-block-rate: {lines: ["Allowed at First-tier Tribunal", "Allowed on human-rights grounds only"], from: "2015", to: "2020"}
---
## Observations {#fno-appeals-dataset--observations-fno-appeals}

### Human-rights appeal wins fell from 2012/13 to 2015/16, rose to 2017/18, then fell again {#fno-appeals-dataset--article-8-reforms-cut-then-faded}

Appeals allowed on human-rights grounds only rose to 337 in 2012/13, fell to 150 in 2013/14, before the Immigration Act 2014 took effect, and to 92 in 2015/16, roughly three-quarters below 2012/13, then climbed back to 285 in 2017/18, and fell again to 44 in 2020/21, when appeals lodged also fell, to 568. [1](#source-fno-appeals-dataset-1) The counts move with the number of appeals lodged, and most of the fall came before the 2014 Act took effect. The 2014 Act raised the bar for offenders' appeals while leaving judges some discretion. [5](#source-fno-appeals-dataset-5) The rebound coincides with the 2017 Supreme Court judgment that paused "deport first, appeal later", so the data cannot separate the two. [6](#source-fno-appeals-dataset-6)

### Across all immigration cases, human-rights appeals usually succeed {#fno-appeals-dataset--all-human-rights-appeals-53-percent}

Across all human-rights immigration appeals, not only deportations, judges allowed 61,000 of 115,000 human-rights appeals from 2015/16 to 2024/25 (53%). [4](#source-fno-appeals-dataset-4) These are mostly not removal cases, so they do not measure blocked removals, but they show the ECHR's reach in immigration decisions is wider than offender deportations.

## Subtleties {#fno-appeals-dataset--subtleties-fno-appeals}

### The 3% is appeals won against deportations done, not blocked against attempted {#fno-appeals-dataset--ratio-is-not-a-block-rate}

Offenders who never appeal, who win on mixed grounds (around 1,500 more), or who are never pursued because return is impossible are outside the ratio, and some First-tier wins were later overturned. [3](#source-fno-appeals-dataset-3) [2](#source-fno-appeals-dataset-2) The government says some offenders stay on Article 3 grounds, including over healthcare, but publishes no count. [7](#source-fno-appeals-dataset-7)
