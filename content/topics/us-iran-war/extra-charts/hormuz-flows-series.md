---
formerly: oil-shipping-and-prices/hormuz-flows-series
sources:
  # 7
  - us-energy-we-assess-crude-oil
  - hengaw-organization-war-began-morning-saturday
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
  source: us-energy-table-volume-crude-oil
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
