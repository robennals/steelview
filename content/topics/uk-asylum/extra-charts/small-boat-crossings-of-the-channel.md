---
formerly: channel-crossings-and-irregular-arrivals/series
sources:
  - migration-observatory-2026-193000-crossed-2018-25
  - home-office-2026-boat-arrivals-down-23pc-full
  - migration-observatory-2026-arrivals-down-47pc-to-sept
  - frontex-2026-channel-exit-attempts-down-43pc
  - migration-observatory-2026-boat-decline-causes-unclear
  - home-office-2026-not-all-illegal-arrivals-detected
  - home-office-2026-boat-numbers-follow-weather
  - frontex-2026-eu-irregular-crossings-down-a-third
  - migration-observatory-2026-external-factors-in-decline
  - home-office-2026-red-day-arrivals-down-38pc
  - home-office-2026-preventions-french-estimates
  - migration-observatory-2026-1100-returned-to-france-4pc
  - migration-observatory-2026-shift-to-belgium-departures
  - home-office-2026-65-people-per-boat
series:
  title: 'Small-boat crossings of the Channel'
  subtitle: 'People and boats detected arriving, 2018–2026'
  description: >-
    People detected arriving in the UK by small boat each calendar year, from the Home Office's daily operational count. One line is the whole year; the other counts only 1 January to 22 October, the last date in the latest file, so 2026 can be compared with the same part of earlier years. The 2026 point is a part year and provisional.
  periodLabel: Calendar year
  coverage:
    from: '2018'
    to: '2026'
    note: >-
      The daily series starts on 1 January 2018 and the latest file (23 October 2026) runs to 22 October 2026; the Home Office's last-seven-days page records no arrivals from 22 to 28 October. Annual totals are sums of the daily figures. These operational counts differ slightly from the quarterly official statistics (for example 45,755 against 45,774 for 2022), which is why the nationality and route charts below, which use the official dataset, can show slightly different totals. People per boat is arrivals divided by boats detected in the same period. 2026 is a part year, drawn dotted as provisional: Arrivals to 22 October 2026 only. Home Office: "1. These statistics are taken from provisional operational data and are subject to change. They may differ from figures published in the final official statistics on Illegal entry routes to the UK, which will have undergone a more thorough quality assurance process."
  source: home-office-2026-weekly-data-provisional
  readings:
    - id: arrivals
      label: People arriving
      unit: count
      valueLabel: People detected arriving by small boat
      lines:
        - name: 'Whole year (2026: to 22 October)'
          points:
            - period: '2018'
              value: 299
            - period: '2019'
              value: 1843
            - period: '2020'
              value: 8462
            - period: '2021'
              value: 28526
            - period: '2022'
              value: 45755
            - period: '2023'
              value: 29437
            - period: '2024'
              value: 36816
            - period: '2025'
              value: 41472
            - period: '2026'
              value: 20935
              status: provisional
        - name: 1 January to 22 October
          points:
            - period: '2018'
              value: 45
            - period: '2019'
              value: 1389
            - period: '2020'
              value: 7459
            - period: '2021'
              value: 19574
            - period: '2022'
              value: 37603
            - period: '2023'
              value: 26116
            - period: '2024'
              value: 28353
            - period: '2025'
              value: 36954
            - period: '2026'
              value: 20935
              status: provisional
    - id: boats
      label: Boats
      unit: count
      valueLabel: Small boats detected arriving
      lines:
        - name: 'Whole year (2026: to 22 October)'
          points:
            - period: '2018'
              value: 43
            - period: '2019'
              value: 164
            - period: '2020'
              value: 641
            - period: '2021'
              value: 1034
            - period: '2022'
              value: 1110
            - period: '2023'
              value: 602
            - period: '2024'
              value: 695
            - period: '2025'
              value: 672
            - period: '2026'
              value: 305
              status: provisional
        - name: 1 January to 22 October
          points:
            - period: '2018'
              value: 10
            - period: '2019'
              value: 125
            - period: '2020'
              value: 573
            - period: '2021'
              value: 757
            - period: '2022'
              value: 927
            - period: '2023'
              value: 535
            - period: '2024'
              value: 533
            - period: '2025'
              value: 603
            - period: '2026'
              value: 305
              status: provisional
    - id: people-per-boat
      label: People per boat
      unit: count
      valueLabel: Average people per boat
      note: 'Derived: arrivals divided by boats in the same period, from the same daily file.'
      lines:
        - name: 'Whole year (2026: to 22 October)'
          points:
            - period: '2018'
              value: 7.0
            - period: '2019'
              value: 11.2
            - period: '2020'
              value: 13.2
            - period: '2021'
              value: 27.6
            - period: '2022'
              value: 41.2
            - period: '2023'
              value: 48.9
            - period: '2024'
              value: 53.0
            - period: '2025'
              value: 61.7
            - period: '2026'
              value: 68.6
              status: provisional
        - name: 1 January to 22 October
          points:
            - period: '2018'
              value: 4.5
            - period: '2019'
              value: 11.1
            - period: '2020'
              value: 13.0
            - period: '2021'
              value: 25.9
            - period: '2022'
              value: 40.6
            - period: '2023'
              value: 48.8
            - period: '2024'
              value: 53.2
            - period: '2025'
              value: 61.3
            - period: '2026'
              value: 68.6
              status: provisional
observationMarks:
  crossings-since-2018: {lines: ["Whole year (2026: to 22 October)"], from: "2018", to: "2026"}
  arrivals-fell-sharply-in-2026: {lines: ["1 January to 22 October"], from: "2025", to: "2026"}
  the-peak-year-was-2022: {lines: ["Whole year (2026: to 22 October)"], from: "2021", to: "2025", at: "2022"}
  what-caused-the-2026-fall-is-not-settled: {lines: ["1 January to 22 October"], from: "2025", to: "2026"}
  fewer-boats-more-people-in-each: {lines: ["1 January to 22 October"], from: "2025", to: "2026"}
  compare-the-same-months-of-each-year: {lines: ["1 January to 22 October"]}
  detected-arrivals-are-not-every-entry: {whole: true}
---
## Observations {#small-boat-crossings-of-the-channel--observations-arrivals}

### More than two hundred thousand people have crossed since 2018 {#small-boat-crossings-of-the-channel--crossings-since-2018}

The Migration Observatory counts around 193,000 people detected reaching the UK in small boats from 2018 to the end of 2025. [1](#source-small-boat-crossings-of-the-channel-1) Adding the 16,300 who arrived in 2026 up to 9 September takes the total past two hundred thousand. [3](#source-small-boat-crossings-of-the-channel-3) Crossings were small until 2020: 10,608 across 2018–2020 together. [2](#source-small-boat-crossings-of-the-channel-2)

### The peak year was 2022, and 2025 was close behind {#small-boat-crossings-of-the-channel--the-peak-year-was-2022}

The Home Office's official count peaks at 45,774 in 2022. Since 2021, every year has had between 29,000 and 46,000 arrivals. [2](#source-small-boat-crossings-of-the-channel-2) In 2025 around 41,500 people crossed, 13% more than in 2024 and the second-highest year. [1](#source-small-boat-crossings-of-the-channel-1)

### Arrivals fell sharply in 2026 {#small-boat-crossings-of-the-channel--arrivals-fell-sharply-in-2026}

By 9 September 2026, arrivals were 47% below the same point of 2025 and 27% below 2024. [3](#source-small-boat-crossings-of-the-channel-3) On the 1 January–22 October line in the chart, 2026 is the lowest year since 2021. In the year to June 2026 the official count was 33,374, 23% lower than the year before. [2](#source-small-boat-crossings-of-the-channel-2) Frontex, counting people who reached the UK plus people stopped from leaving France, puts Channel attempts in January–September 2026 down 43%. [4](#source-small-boat-crossings-of-the-channel-4)

### What caused the 2026 fall is not settled {#small-boat-crossings-of-the-channel--what-caused-the-2026-fall-is-not-settled}

Several candidate causes are documented, and none has been measured on its own:

- **Good crossing weather did not fall in step with arrivals.** Arrivals per good-weather day fell sharply (see the weather chart). [10](#source-small-boat-crossings-of-the-channel-10)
- **French preventions fell roughly in step with arrivals.** The share of people stopped stayed near a third (see the preventions chart). [11](#source-small-boat-crossings-of-the-channel-11)
- **Irregular crossings into the EU fell too, by almost a third in January–September.** Most people who cross the Channel travel through the EU first. [8](#source-small-boat-crossings-of-the-channel-8) [9](#source-small-boat-crossings-of-the-channel-9)
- **UK policy changed.** Changes included enforcement against smugglers, returns to France and tighter asylum rules. Returns to France were about 4% of arrivals between September 2025 and June 2026. [12](#source-small-boat-crossings-of-the-channel-12)

The Migration Observatory concludes that UK policy and other factors probably both contributed, but that "it is difficult to isolate the effect of each factor". [5](#source-small-boat-crossings-of-the-channel-5)

## Subtleties {#small-boat-crossings-of-the-channel--subtleties-arrivals}

### Compare the same months of each year {#small-boat-crossings-of-the-channel--compare-the-same-months-of-each-year}

Crossings are concentrated in the warmer months, and the Home Office advises against comparing short periods or different times of year. [7](#source-small-boat-crossings-of-the-channel-7) That is why the chart has a second line counting only 1 January to 22 October: the 2026 point is a part year, and setting it against whole earlier years would overstate the fall.

### Detected arrivals are not every entry {#small-boat-crossings-of-the-channel--detected-arrivals-are-not-every-entry}

These are people detected arriving. The Home Office warns that detection rates differ by route and that detection counts should not be read as the number of people entering. [6](#source-small-boat-crossings-of-the-channel-6) Small-boat arrivals are not the same as asylum claims either: many people who claim asylum arrived on a visa.

## Observations {#small-boat-crossings-of-the-channel--observations-boats}

### Fewer boats, more people in each {#small-boat-crossings-of-the-channel--fewer-boats-more-people-in-each}

The number of boats has fallen faster than the number of people. In the year to June 2026, 511 boats arrived, 33% fewer than the year before, and the average boat carried 65 people. That compares with 56 a year earlier and 7 in 2018. [14](#source-small-boat-crossings-of-the-channel-14) A single boat carried a record 230 people in August 2026. The Migration Observatory suggests that seizures of boats and engines may be one reason. It also reports a shift towards departures from Belgium in the first half of 2026. [13](#source-small-boat-crossings-of-the-channel-13)
