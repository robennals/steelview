---
formerly: oil-shipping-and-prices/hormuz-flows-series
sources:
  # 7
  - eia-2026-oil-shut-ins-november
  - hengaw-2026-war-began-28-february
  - eia-2026-hormuz-flows-by-quarter
series:
  title: 'Oil and LNG through the Strait of Hormuz'
  subtitle: "EIA's estimates, quarterly, 1Q 2025 – 3Q 2026"
  description: >-
    EIA's estimates of crude oil, condensate and petroleum products, and of liquefied natural gas, moved through the strait each quarter, based on Vortexa tanker tracking.
  periodLabel: 'Quarter'
  coverage:
    from: '2025-02'
    to: '2026-08'
    note: >-
      EIA's latest table covers 2Q25 to 3Q26 (release of 16 November 2026; the December STEO did not update it). The 1Q25 values are from its August release, source 3, which is no longer in the table; the November release changed other quarters by 0.2 million barrels a day at most. Each quarter is plotted at its middle month (February for 1Q, and so on). EIA says 2026 tracking data "are being revised frequently".
  events:
    - period: '2026-02-28'
      label: 'US and Israeli strikes on Iran begin'
      source: 2
  source: eia-2026-hormuz-flows-third-quarter
  readings:
    - id: hormuz-oil-flows
      label: 'Oil, million barrels a day'
      unit: count
      valueLabel: 'Million barrels a day'
      lines:
        - name: Total oil flows
          points: [{period: '2025-02', value: 20.9}, {period: '2025-05', value: 21.1}, {period: '2025-08', value: 21.4}, {period: '2025-11', value: 21.6}, {period: '2026-02', value: 15.0}, {period: '2026-05', value: 5.1}, {period: '2026-08', value: 9.1}]
    - id: hormuz-lng-flows
      label: 'LNG, billion cubic feet a day'
      unit: count
      valueLabel: 'Billion cubic feet a day'
      lines:
        - name: LNG flows
          glossary: lng
          points: [{period: '2025-02', value: 11.7}, {period: '2025-05', value: 11.0}, {period: '2025-08', value: 10.9}, {period: '2025-11', value: 10.5}, {period: '2026-02', value: 7.4}, {period: '2026-05', value: 0.8}, {period: '2026-08', value: 1.4}]
observationMarks:
  hormuz-flows-collapsed: {lines: ["Total oil flows"], from: "2025-11", to: "2026-08", at: "2026-05"}
---
## Observations {#hormuz-flows-series--observations-hormuz-oil-flows}

### Oil through the strait fell by more than three-quarters, then recovered to under half its usual level {#hormuz-flows-series--hormuz-flows-collapsed}

EIA puts oil flows in the second quarter of 2026 at under a quarter of their level a year before. They rose in the third quarter, but [LNG](#glossary-lng) flows stayed close to zero (chart). [4](#source-hormuz-flows-series-4)

EIA estimates oil production shut in across the Middle East peaked at 10.9 million barrels a day in May and fell to 1.8 million in October, then rose again to 3.2 million in November. [1](#source-hormuz-flows-series-1)
