---
formerly: oil-shipping-and-prices/hormuz-transits-series
sources:
  # 8
  - eia-2025-hormuz-carries-20-percent-of-oil
  - centcom-2026-1-5-billion-barrels-escorted
  - isw-2026-ship-attacks-pressure-on-us
  - reuters-2026-blockade-cuts-iran-oil-exports
  - strauss-center-2026-tanker-war-few-sunk
  - hengaw-2026-war-began-28-february
  - isw-2026-blockade-resumes-helped-secure-mou
  - white-house-2026-mou-signed-june-17
  - white-house-2026-september-strikes-on-tankers
  - ap-2026-trump-no-strikes-before-midterms
  - eia-2026-hormuz-flows-by-quarter
  - iaea-2026-cannot-verify-enriched-stock
  - gulf-news-2025-parliament-backs-hormuz-closure
series:
  title: 'Ships passing through the Strait of Hormuz'
  subtitle: 'Ships a day, monthly average, January 2019 – December 2026'
  description: >-
    Average number of ships a day recorded passing through the strait by satellite ship tracking (AIS), all vessel types and tankers, as published by IMF PortWatch. December 2026 runs to 27 December.
  periodLabel: 'Month'
  coverage:
    from: '2019-01'
    to: '2026-12'
    note: >-
      PortWatch publishes daily counts from 1 January 2019; the latest value queried on 1 January 2027 is for 27 December. Each point is our average of PortWatch's daily "n_total" (all ships) or "n_tanker" values for the month, not a figure PortWatch publishes. Since late February 2026, ship tracking in the strait has been unreliable (see the EIA flows chart), so these counts are likely to miss ships sailing with transponders off.
  breaks:
    - period: '2026-03'
      label: 'Tracking signals unreliable'
      note: >-
        EIA: "Since the end of February 2026, AIS signal data for ships transiting the Strait of Hormuz have become especially unreliable." PortWatch counts are built from the same AIS signals.
  events:
    - period: '2025-06-13'
      label: 'Israeli and US strikes on Iran (13–24 June 2025)'
      onCard: '2025 strikes'
      source: 12
    - period: '2025-06-22'
      label: "Iran's parliament backs closing the strait"
      note: 'The vote left the decision to the Supreme National Security Council. Traffic stayed at its usual level.'
      source: 13
    - period: '2026-02-28'
      label: 'US and Israeli strikes on Iran begin'
      onCard: 'War begins'
      source: 6
    - period: '2026-04-08'
      label: 'Ceasefire'
      source: 7
    - period: '2026-04-13'
      label: 'US blockade of Iranian ports begins'
      source: 4
    - period: '2026-06-17'
      label: 'US–Iran memorandum signed'
      source: 8
    - period: '2026-07-14'
      label: 'US blockade resumes'
      source: 7
    - period: '2026-09-01'
      label: 'US strikes on Iran, including oil tankers'
      source: 9
    - period: '2026-10-08'
      label: 'President pledges no strikes before the midterms'
      source: 10
  source: imf-portwatch-2026-hormuz-daily-transits
  readings:
    - id: hormuz-transits
      label: 'Ships a day, monthly average'
      unit: count
      valueLabel: 'Ships a day'
      note: 'Our monthly means of PortWatch daily counts (all days of each month that PortWatch publishes).'
      lines:
        - name: All ships
          glossary: strait-of-hormuz
          points: [{period: '2019-01', value: 55.6}, {period: '2019-02', value: 59.3}, {period: '2019-03', value: 61.7}, {period: '2019-04', value: 68.5}, {period: '2019-05', value: 75.5}, {period: '2019-06', value: 81.4}, {period: '2019-07', value: 82.2}, {period: '2019-08', value: 79.1}, {period: '2019-09', value: 78.1}, {period: '2019-10', value: 73.5}, {period: '2019-11', value: 56.4}, {period: '2019-12', value: 57.1}, {period: '2020-01', value: 60.4}, {period: '2020-02', value: 61.0}, {period: '2020-03', value: 57.6}, {period: '2020-04', value: 70.3}, {period: '2020-05', value: 80.2}, {period: '2020-06', value: 85.7}, {period: '2020-07', value: 83.5}, {period: '2020-08', value: 83.8}, {period: '2020-09', value: 89.0}, {period: '2020-10', value: 86.3}, {period: '2020-11', value: 64.9}, {period: '2020-12', value: 60.1}, {period: '2021-01', value: 66.3}, {period: '2021-02', value: 68.4}, {period: '2021-03', value: 72.4}, {period: '2021-04', value: 86.2}, {period: '2021-05', value: 84.9}, {period: '2021-06', value: 91.4}, {period: '2021-07', value: 85.9}, {period: '2021-08', value: 84.1}, {period: '2021-09', value: 86.6}, {period: '2021-10', value: 80.8}, {period: '2021-11', value: 83.9}, {period: '2021-12', value: 78.5}, {period: '2022-01', value: 80.0}, {period: '2022-02', value: 94.1}, {period: '2022-03', value: 93.4}, {period: '2022-04', value: 100.5}, {period: '2022-05', value: 95.7}, {period: '2022-06', value: 98.9}, {period: '2022-07', value: 93.2}, {period: '2022-08', value: 103.3}, {period: '2022-09', value: 98.6}, {period: '2022-10', value: 101.1}, {period: '2022-11', value: 84.8}, {period: '2022-12', value: 79.1}, {period: '2023-01', value: 76.0}, {period: '2023-02', value: 87.8}, {period: '2023-03', value: 86.7}, {period: '2023-04', value: 97.2}, {period: '2023-05', value: 103.5}, {period: '2023-06', value: 102.0}, {period: '2023-07', value: 100.7}, {period: '2023-08', value: 104.4}, {period: '2023-09', value: 102.4}, {period: '2023-10', value: 95.2}, {period: '2023-11', value: 76.9}, {period: '2023-12', value: 74.9}, {period: '2024-01', value: 72.8}, {period: '2024-02', value: 72.0}, {period: '2024-03', value: 94.3}, {period: '2024-04', value: 100.4}, {period: '2024-05', value: 105.1}, {period: '2024-06', value: 104.9}, {period: '2024-07', value: 103.1}, {period: '2024-08', value: 92.6}, {period: '2024-09', value: 104.0}, {period: '2024-10', value: 90.0}, {period: '2024-11', value: 83.2}, {period: '2024-12', value: 70.6}, {period: '2025-01', value: 70.5}, {period: '2025-02', value: 73.9}, {period: '2025-03', value: 83.8}, {period: '2025-04', value: 102.4}, {period: '2025-05', value: 103.0}, {period: '2025-06', value: 102.2}, {period: '2025-07', value: 95.2}, {period: '2025-08', value: 94.5}, {period: '2025-09', value: 87.9}, {period: '2025-10', value: 89.4}, {period: '2025-11', value: 67.4}, {period: '2025-12', value: 55.5}, {period: '2026-01', value: 58.5}, {period: '2026-02', value: 78.3}, {period: '2026-03', value: 3.2}, {period: '2026-04', value: 7.1}, {period: '2026-05', value: 3.9}, {period: '2026-06', value: 12.9}, {period: '2026-07', value: 10.2}, {period: '2026-08', value: 4.7}, {period: '2026-09', value: 3.6}, {period: '2026-10', value: 3.8}, {period: '2026-11', value: 2.7}, {period: '2026-12', value: 3.0, status: provisional}]
        - name: Tankers
          points: [{period: '2019-01', value: 34.8}, {period: '2019-02', value: 35.8}, {period: '2019-03', value: 38.3}, {period: '2019-04', value: 41.0}, {period: '2019-05', value: 45.9}, {period: '2019-06', value: 49.7}, {period: '2019-07', value: 48.0}, {period: '2019-08', value: 48.1}, {period: '2019-09', value: 46.2}, {period: '2019-10', value: 45.0}, {period: '2019-11', value: 35.1}, {period: '2019-12', value: 35.5}, {period: '2020-01', value: 35.9}, {period: '2020-02', value: 36.6}, {period: '2020-03', value: 36.2}, {period: '2020-04', value: 44.1}, {period: '2020-05', value: 48.7}, {period: '2020-06', value: 52.4}, {period: '2020-07', value: 52.0}, {period: '2020-08', value: 51.7}, {period: '2020-09', value: 51.1}, {period: '2020-10', value: 52.1}, {period: '2020-11', value: 40.3}, {period: '2020-12', value: 38.3}, {period: '2021-01', value: 41.4}, {period: '2021-02', value: 42.8}, {period: '2021-03', value: 44.4}, {period: '2021-04', value: 52.1}, {period: '2021-05', value: 52.5}, {period: '2021-06', value: 55.9}, {period: '2021-07', value: 54.6}, {period: '2021-08', value: 51.1}, {period: '2021-09', value: 53.0}, {period: '2021-10', value: 50.2}, {period: '2021-11', value: 51.0}, {period: '2021-12', value: 50.1}, {period: '2022-01', value: 51.2}, {period: '2022-02', value: 58.1}, {period: '2022-03', value: 57.6}, {period: '2022-04', value: 62.8}, {period: '2022-05', value: 59.5}, {period: '2022-06', value: 61.0}, {period: '2022-07', value: 59.2}, {period: '2022-08', value: 61.9}, {period: '2022-09', value: 60.3}, {period: '2022-10', value: 61.7}, {period: '2022-11', value: 51.4}, {period: '2022-12', value: 48.1}, {period: '2023-01', value: 45.9}, {period: '2023-02', value: 52.6}, {period: '2023-03', value: 51.8}, {period: '2023-04', value: 58.3}, {period: '2023-05', value: 62.2}, {period: '2023-06', value: 60.4}, {period: '2023-07', value: 61.9}, {period: '2023-08', value: 62.4}, {period: '2023-09', value: 61.0}, {period: '2023-10', value: 57.1}, {period: '2023-11', value: 47.1}, {period: '2023-12', value: 44.9}, {period: '2024-01', value: 44.1}, {period: '2024-02', value: 42.1}, {period: '2024-03', value: 55.8}, {period: '2024-04', value: 60.0}, {period: '2024-05', value: 61.9}, {period: '2024-06', value: 61.7}, {period: '2024-07', value: 61.6}, {period: '2024-08', value: 54.6}, {period: '2024-09', value: 59.7}, {period: '2024-10', value: 50.4}, {period: '2024-11', value: 46.8}, {period: '2024-12', value: 39.7}, {period: '2025-01', value: 39.8}, {period: '2025-02', value: 41.2}, {period: '2025-03', value: 48.1}, {period: '2025-04', value: 57.6}, {period: '2025-05', value: 58.0}, {period: '2025-06', value: 57.5}, {period: '2025-07', value: 54.2}, {period: '2025-08', value: 53.1}, {period: '2025-09', value: 49.8}, {period: '2025-10', value: 49.5}, {period: '2025-11', value: 38.4}, {period: '2025-12', value: 30.4}, {period: '2026-01', value: 31.1}, {period: '2026-02', value: 43.5}, {period: '2026-03', value: 0.9}, {period: '2026-04', value: 3.2}, {period: '2026-05', value: 1.3}, {period: '2026-06', value: 5.4}, {period: '2026-07', value: 4.8}, {period: '2026-08', value: 1.9}, {period: '2026-09', value: 1.1}, {period: '2026-10', value: 0.7}, {period: '2026-11', value: 0.6}, {period: '2026-12', value: 0.8, status: provisional}]
observationMarks:
  hormuz-traffic-near-zero: {lines: ["All ships"], from: "2026-02", to: "2026-12", at: "2026-03"}
  june-reopening-brief: {lines: ["All ships"], from: "2026-06", to: "2026-08"}
  tracking-versus-other-reports: {lines: ["All ships", "Tankers"], from: "2026-03", to: "2026-12"}
  tanker-war-disrupted-little: {lines: ["All ships"], from: "2026-02", to: "2026-12"}
  traffic-held-through-2025-strikes: {lines: ["All ships"], from: "2025-03", to: "2026-03", at: "2025-06"}
movedAnchors:
  tanker-war: hormuz-transits
---
## Observations {#hormuz-transits-series--observations-hormuz-transits}

### Tracked traffic through Hormuz fell to almost nothing within days, and has stayed far below normal {#hormuz-transits-series--hormuz-traffic-near-zero}

PortWatch counted 57 ships on the day of the first strikes and none four days later. [14](#source-hormuz-transits-series-14)

Monthly averages have stayed far below any earlier month since PortWatch's records began in 2019 (chart).

The strait normally carries oil equal to about 20% of world consumption. [1](#source-hormuz-transits-series-1)

### Traffic held through the 2025 strikes, and collapsed only in 2026 {#hormuz-transits-series--traffic-held-through-2025-strikes}

In June 2025, the month Israel and the US struck Iran's nuclear sites, as many ships passed each day as in the months before (chart). [12](#source-hormuz-transits-series-12) Iran's parliament backed closing the strait, but left the decision to its security council, and traffic carried on. [13](#source-hormuz-transits-series-13) It fell to almost nothing only after the strikes of February 2026 (chart).

### The June reopening was brief {#hormuz-transits-series--june-reopening-brief}

Traffic picked up after the June memorandum, peaking at 51 ships on 24 June, then fell back after the blockade resumed in July (chart). [14](#source-hormuz-transits-series-14) [8](#source-hormuz-transits-series-8)

### Other sources report much more traffic than the tracking counts {#hormuz-transits-series--tracking-versus-other-reports}

CENTCOM says more than 3,000 vessels passed through with US support in six months, and that Gulf partners exported more than 1.5 billion barrels since summer. [2](#source-hormuz-transits-series-2) Kpler, via the Washington Post, reports Gulf exports approaching prewar daily averages. [3](#source-hormuz-transits-series-3)

EIA warns that ship-tracking signals in the strait have been "especially unreliable" since February. [11](#source-hormuz-transits-series-11) Recorded transits are therefore a floor, and the true level is unsettled.

## Subtleties {#hormuz-transits-series--subtleties-hormuz-transits}

### The last Gulf shipping war disrupted far less traffic {#hormuz-transits-series--tanker-war-disrupted-little}

The Strauss Center says the 1980s Tanker War "failed to disrupt more than two percent of ships" in the Gulf even at its height, and real oil prices fell through the decade. [5](#source-hormuz-transits-series-5)

Tracked Hormuz traffic in 2026 has fallen much further than that. [14](#source-hormuz-transits-series-14)
