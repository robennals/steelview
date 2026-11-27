---
formerly: oil-shipping-and-prices/hormuz-flows-series
sources:
  # 7
  - stance: supports
    quote: >-
      We assess that crude oil production shut-ins averaged 4.8 million b/d in September, down from 5.8 million b/d in August and down from 10.9 million b/d at the peak in May. We forecast the Brent crude oil spot price will average $105/b in the fourth quarter of 2026 (4Q26), $14/b higher than in last month's STEO.
    title: 'Short-Term Energy Outlook, October 2026: Global oil markets'
    url: https://www.eia.gov/outlooks/steo/report/global_oil.php
    publisher: US Energy Information Administration
    date: '2026-10-06'
  # 16
  - stance: supports
    quote: >-
      The war began on the morning of Saturday, February 28, 2026, with airstrikes by U.S. and Israeli forces targeting more than 10 provinces across Iran
    title: 'At least 7,650 killed in 40 days of war, including 1,030 civilians — Hengaw’s tenth report'
    url: https://hengaw.org/en/content/article-40331
    publisher: Hengaw Organization for Human Rights
    date: '2026-04-08'
series:
  title: 'Oil and LNG through the Strait of Hormuz'
  subtitle: "EIA's estimates, quarterly, 1Q 2025 – 2Q 2026"
  description: >-
    EIA's estimates of crude oil, condensate and petroleum products, and of liquefied natural gas, moved through the strait each quarter, based on Vortexa tanker tracking.
  periodLabel: 'Quarter'
  coverage:
    from: '2025-02'
    to: '2026-05'
    note: >-
      EIA's table covers 1Q25 to 2Q26 only (release of 12 August 2026; the October STEO did not update it). Each quarter is plotted at its middle month (February for 1Q, and so on). EIA says 2026 tracking data "are being revised frequently".
  events:
    - period: '2026-02-28'
      label: 'US and Israeli strikes on Iran begin'
      source: 2
  source:
    stance: supports
    quote: |-
      Table 4. Volume of crude oil, condensate, petroleum products, and liquefied natural gas transported through the Strait of Hormuz, 1Q25–2Q26

      million barrels per day | 1Q25 | 2Q25 | 3Q25 | 4Q25 | 1Q26 | 2Q26
      Total oil flows through the Strait of Hormuz | 20.9 | 21.0 | 21.3 | 21.6 | 14.9 | 4.9
      Crude oil and condensate | 14.8 | 14.9 | 15.0 | 15.9 | 10.9 | 3.7
      Petroleum products | 6.2 | 6.2 | 6.3 | 5.7 | 4.0 | 1.1
      LNG flows through the Strait of Hormuz (billion cubic feet per day) | 11.7 | 11.0 | 10.9 | 10.5 | 7.4 | 0.8

      … Waypoint entry dates for these cargos are estimated by EIA. Since the end of February 2026, AIS signal data for ships transiting the Strait of Hormuz have become especially unreliable. For 2026 Hormuz volumes, tanker tracking data are being revised frequently based on the best available information.
    title: 'Short-Term Energy Outlook: Global Energy Security Data, Table 4'
    url: https://www.eia.gov/outlooks/steo/report/energysecurity/article.php
    publisher: US Energy Information Administration
    date: '2026-08-12'
  readings:
    - id: hormuz-oil-flows
      label: 'Oil, million barrels a day'
      unit: count
      valueLabel: 'Million barrels a day'
      lines:
        - name: Total oil flows
          points: [{period: '2025-02', value: 20.9}, {period: '2025-05', value: 21.0}, {period: '2025-08', value: 21.3}, {period: '2025-11', value: 21.6}, {period: '2026-02', value: 14.9}, {period: '2026-05', value: 4.9}]
    - id: hormuz-lng-flows
      label: 'LNG, billion cubic feet a day'
      unit: count
      valueLabel: 'Billion cubic feet a day'
      lines:
        - name: LNG flows
          glossary: lng
          points: [{period: '2025-02', value: 11.7}, {period: '2025-05', value: 11.0}, {period: '2025-08', value: 10.9}, {period: '2025-11', value: 10.5}, {period: '2026-02', value: 7.4}, {period: '2026-05', value: 0.8}]
observationMarks:
  hormuz-flows-collapsed: {lines: ["Total oil flows"], from: "2025-11", to: "2026-05", at: "2026-05"}
---
## Observations {#hormuz-flows-series--observations-hormuz-oil-flows}

### Oil through the strait fell by more than three-quarters by the second quarter {#hormuz-flows-series--hormuz-flows-collapsed}

EIA puts oil flows in the second quarter of 2026 at under a quarter of their 2025 level, and [LNG](#glossary-lng) flows near zero (chart). [3](#source-hormuz-flows-series-3)

EIA estimates production shut in across the region peaked at 10.9 million barrels a day in May and fell to 4.8 million in September. [1](#source-hormuz-flows-series-1)
