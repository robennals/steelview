---
sources:
- zillow-2026-us-asking-rents
- census-2021-net-arrivals-2011-2020
- census-2026-net-arrivals-2021-2025
- census-2026-new-homes-completed
series:
  title: Rent growth, arrivals and new apartments
  subtitle: US asking rents against the year before; flows per 1,000 residents
  description: 'Three things that move together or do not: how fast asking rents were rising, how many people arrived from abroad, and how many apartments were finished. Arrivals and apartments are shown for every 1,000 residents.'
  periodLabel: Period
  coverage:
    from: 2016-01
    to: 2026-11
    note: Rent growth starts in January 2016, a year after the index begins, so the other two lines are shown from then. Yearly figures sit at the middle of the calendar year.
  breaks:
  - period: 2021-07
    label: New arrivals estimates
    note: Figures from 2021 come from estimates based on the 2020 census, with improved counting of people admitted on humanitarian grounds.
    lines:
    - Net arrivals from abroad
  source: zillow-2026-us-asking-rents
  readings:
  - id: rent-growth
    label: Rent growth
    alongside: flows
    unit: percent
    valueLabel: Change in asking rent from a year before
    note: Derived from Zillow's index for the United States.
    valuesFrom: Zillow ZORI metro table, United States row
    lines:
    - name: Rent growth
      coverage:
        from: 2016-01
        to: 2026-11
        note: Zillow's index begins in January 2015.
      points:
      - {period: 2016-01, value: 4.8}
      - {period: 2016-02, value: 4.6}
      - {period: 2016-03, value: 4.4}
      - {period: 2016-04, value: 4.2}
      - {period: 2016-05, value: 4.2}
      - {period: 2016-06, value: 4.2}
      - {period: 2016-07, value: 4.1}
      - {period: 2016-08, value: 3.9}
      - {period: 2016-09, value: 3.7}
      - {period: 2016-10, value: 3.6}
      - {period: 2016-11, value: 3.5}
      - {period: 2016-12, value: 3.4}
      - {period: 2017-01, value: 3.5}
      - {period: 2017-02, value: 3.7}
      - {period: 2017-03, value: 4.2}
      - {period: 2017-04, value: 4.3}
      - {period: 2017-05, value: 4.3}
      - {period: 2017-06, value: 4.2}
      - {period: 2017-07, value: 4.2}
      - {period: 2017-08, value: 4.2}
      - {period: 2017-09, value: 4.2}
      - {period: 2017-10, value: 4.2}
      - {period: 2017-11, value: 4.3}
      - {period: 2017-12, value: 4.4}
      - {period: 2018-01, value: 4.4}
      - {period: 2018-02, value: 4.3}
      - {period: 2018-03, value: 4.1}
      - {period: 2018-04, value: 4.1}
      - {period: 2018-05, value: 4.0}
      - {period: 2018-06, value: 4.0}
      - {period: 2018-07, value: 4.0}
      - {period: 2018-08, value: 4.1}
      - {period: 2018-09, value: 4.0}
      - {period: 2018-10, value: 4.1}
      - {period: 2018-11, value: 4.1}
      - {period: 2018-12, value: 4.2}
      - {period: 2019-01, value: 4.2}
      - {period: 2019-02, value: 4.0}
      - {period: 2019-03, value: 4.1}
      - {period: 2019-04, value: 4.1}
      - {period: 2019-05, value: 4.2}
      - {period: 2019-06, value: 4.2}
      - {period: 2019-07, value: 4.2}
      - {period: 2019-08, value: 4.2}
      - {period: 2019-09, value: 4.2}
      - {period: 2019-10, value: 4.1}
      - {period: 2019-11, value: 4.0}
      - {period: 2019-12, value: 3.9}
      - {period: 2020-01, value: 4.0}
      - {period: 2020-02, value: 4.1}
      - {period: 2020-03, value: 4.0}
      - {period: 2020-04, value: 3.3}
      - {period: 2020-05, value: 2.6}
      - {period: 2020-06, value: 2.2}
      - {period: 2020-07, value: 2.2}
      - {period: 2020-08, value: 2.1}
      - {period: 2020-09, value: 1.9}
      - {period: 2020-10, value: 1.8}
      - {period: 2020-11, value: 1.8}
      - {period: 2020-12, value: 1.9}
      - {period: 2021-01, value: 2.1}
      - {period: 2021-02, value: 2.5}
      - {period: 2021-03, value: 2.9}
      - {period: 2021-04, value: 4.1}
      - {period: 2021-05, value: 5.7}
      - {period: 2021-06, value: 7.6}
      - {period: 2021-07, value: 9.3}
      - {period: 2021-08, value: 11.1}
      - {period: 2021-09, value: 12.8}
      - {period: 2021-10, value: 14.0}
      - {period: 2021-11, value: 14.8}
      - {period: 2021-12, value: 15.3}
      - {period: 2022-01, value: 15.3}
      - {period: 2022-02, value: 15.3}
      - {period: 2022-03, value: 15.1}
      - {period: 2022-04, value: 15.1}
      - {period: 2022-05, value: 14.5}
      - {period: 2022-06, value: 13.8}
      - {period: 2022-07, value: 12.7}
      - {period: 2022-08, value: 11.4}
      - {period: 2022-09, value: 9.9}
      - {period: 2022-10, value: 8.7}
      - {period: 2022-11, value: 7.8}
      - {period: 2022-12, value: 7.0}
      - {period: 2023-01, value: 6.4}
      - {period: 2023-02, value: 5.9}
      - {period: 2023-03, value: 5.7}
      - {period: 2023-04, value: 5.1}
      - {period: 2023-05, value: 4.6}
      - {period: 2023-06, value: 3.7}
      - {period: 2023-07, value: 3.2}
      - {period: 2023-08, value: 2.8}
      - {period: 2023-09, value: 2.7}
      - {period: 2023-10, value: 2.8}
      - {period: 2023-11, value: 2.9}
      - {period: 2023-12, value: 2.9}
      - {period: 2024-01, value: 2.9}
      - {period: 2024-02, value: 3.0}
      - {period: 2024-03, value: 2.8}
      - {period: 2024-04, value: 2.8}
      - {period: 2024-05, value: 2.7}
      - {period: 2024-06, value: 2.9}
      - {period: 2024-07, value: 2.8}
      - {period: 2024-08, value: 2.7}
      - {period: 2024-09, value: 2.7}
      - {period: 2024-10, value: 2.7}
      - {period: 2024-11, value: 2.8}
      - {period: 2024-12, value: 2.8}
      - {period: 2025-01, value: 2.8}
      - {period: 2025-02, value: 2.9}
      - {period: 2025-03, value: 2.9}
      - {period: 2025-04, value: 2.8}
      - {period: 2025-05, value: 2.6}
      - {period: 2025-06, value: 2.4}
      - {period: 2025-07, value: 2.1}
      - {period: 2025-08, value: 2.0}
      - {period: 2025-09, value: 1.9}
      - {period: 2025-10, value: 1.9}
      - {period: 2025-11, value: 1.9}
      - {period: 2025-12, value: 1.8}
      - {period: 2026-01, value: 1.7}
      - {period: 2026-02, value: 1.8}
      - {period: 2026-03, value: 1.8}
      - {period: 2026-04, value: 1.9}
      - {period: 2026-05, value: 2.0}
      - {period: 2026-06, value: 2.1}
      - {period: 2026-07, value: 2.3}
      - {period: 2026-08, value: 2.5}
      - {period: 2026-09, value: 2.7}
      - {period: 2026-10, value: 2.9}
      - {period: 2026-11, value: 3.1}
  - id: flows
    label: Arrivals and apartments
    unit: count
    valueLabel: People or apartments per 1,000 residents
    note: Arrivals are net, for years ending July 1. Apartments are homes in buildings with five or more units, finished in the calendar year.
    valuesFrom: Census population estimates, components of change; Census New Residential Construction, completions of 5+ units
    lines:
    - name: Net arrivals from abroad
      coverage:
        from: 2016-07
        to: 2025-07
        note: Years run from July to June.
      source: census-2026-net-arrivals-2021-2025
      points:
      - {period: 2016-07, value: 3.31}
      - {period: 2017-07, value: 2.93}
      - {period: 2018-07, value: 2.21}
      - {period: 2019-07, value: 1.74}
      - {period: 2020-07, value: 1.45}
      - {period: 2021-07, value: 1.13}
      - {period: 2022-07, value: 5.02}
      - {period: 2023-07, value: 6.75}
      - {period: 2024-07, value: 8.08}
      - {period: 2025-07, value: 3.7}
    - name: Apartments completed
      source: census-2026-new-homes-completed
      coverage:
        from: 2016-07
        to: 2025-07
        note: Calendar years.
      points:
      - {period: 2016-07, value: 0.963}
      - {period: 2017-07, value: 1.067}
      - {period: 2018-07, value: 1.027}
      - {period: 2019-07, value: 1.044}
      - {period: 2020-07, value: 1.1}
      - {period: 2021-07, value: 1.095}
      - {period: 2022-07, value: 1.075}
      - {period: 2023-07, value: 1.302}
      - {period: 2024-07, value: 1.74}
      - {period: 2025-07, value: 1.368}
observationMarks:
  arrivals-fell-in-a-year: {from: 2024-07, to: 2025-07}
  rents-jumped-first: {lines: [Rent growth], from: 2020-12, to: 2022-01}
  rents-cooled-as-arrivals-peaked: {lines: [Rent growth], from: 2022-02, to: 2024-07}
  rents-low-while-arrivals-fell: {lines: [Rent growth], from: 2024-07, to: 2026-11}
  national-lines-cannot-separate: {whole: true}
---
## Observations {#rents-arrivals-and-apartments--observations-rent-growth}

### Rents jumped before arrivals did {#rents-arrivals-and-apartments--rents-jumped-first}

The typical asking rent went from $1,389 in January 2021 to $1,602 in January 2022, the fastest yearly rise on the chart. Arrivals were still low in the year to July 2021. [1](#source-rents-arrivals-and-apartments-1) [3](#source-rents-arrivals-and-apartments-3)

### Rent growth cooled while arrivals peaked {#rents-arrivals-and-apartments--rents-cooled-as-arrivals-peaked}

Between early 2022 and the middle of 2024, rent growth fell back to a normal pace. Over the same months arrivals reached their highest level, and far more apartments were finished. [1](#source-rents-arrivals-and-apartments-1) [3](#source-rents-arrivals-and-apartments-3) [4](#source-rents-arrivals-and-apartments-4)

### Arrivals more than halved in a single year {#rents-arrivals-and-apartments--arrivals-fell-in-a-year}

Net arrivals went from 8.1 for every 1,000 residents in the year to July 2024 to 3.7 in the year to July 2025. [3](#source-rents-arrivals-and-apartments-3)

## Subtleties {#rents-arrivals-and-apartments--subtleties-rent-growth}

### Rent growth stayed low as arrivals fell, then picked up {#rents-arrivals-and-apartments--rents-low-while-arrivals-fell}

Arrivals more than halved in the year to July 2025. Rent growth was already low by then, and has edged up during 2026. [1](#source-rents-arrivals-and-apartments-1) [3](#source-rents-arrivals-and-apartments-3)

### National lines cannot say what rents would have done otherwise {#rents-arrivals-and-apartments--national-lines-cannot-separate}

Prices, wages, interest rates and pandemic moves were all shifting in these years. Arrivals could have held rents up even while growth was slowing. Studies that compare cities are a better test. [1](#source-rents-arrivals-and-apartments-1) [3](#source-rents-arrivals-and-apartments-3)
