---
sources:
  - owid-2026-vdem-regime-type-by-country-and-year        # 1
  - aca-2025-jcpoa-implementation-day                     # 2
  - aca-2023-trump-withdraws-from-jcpoa                   # 3
  - ihrngo-2026-executions-by-year-2008-2025              # 4
  - world-bank-2026-governance-scores-rate-perceptions-0-to-100 # 5
  # 6 is the series source, the World Bank's government-effectiveness scores
series:
  title: How well Iran is governed, 1996–2025
  subtitle: World Bank government-effectiveness score out of 100, Iran against the typical dictatorship and two neighbours
  description: >-
    The World Bank's score for how well each government works, from 0 (worst) to 100 (best), every year it was published from 1996 to 2025: Iran, the median of the countries V-Dem classes as dictatorships (closed or electoral autocracies) that year, Saudi Arabia and Turkey. The nuclear deal and changes of president are marked under the chart.
  periodLabel: Year
  coverage:
    from: '1996'
    to: '2025'
    note: 'The World Bank published scores every second year from 1996 to 2002, so 1997, 1999 and 2001 have none. 2025 scores were released on 25 September 2026.'
  events:
    - period: '2013-08'
      label: 'Rouhani takes office'
      source: 4
    - period: '2016-01'
      label: 'Nuclear deal takes effect'
      source: 2
    - period: '2018-05'
      label: 'US leaves the nuclear deal'
      source: 3
    - period: '2021-08'
      label: 'Raisi takes office'
      source: 4
    - period: '2024-07'
      label: 'Pezeshkian takes office'
      source: 4
  source: world-bank-2026-government-effectiveness-by-country-and-year
  readings:
    - id: government-effectiveness
      label: 'Government effectiveness'
      unit: count
      valueLabel: 'Score out of 100'
      valuesFrom: 'World Bank Worldwide Governance Indicators, series GOV_WGI_GE.SC (released 25 September 2026), joined by country and year to V-Dem''s Regimes of the World classification as published by Our World in Data (political-regime.csv). The median is calculated here over the 80 to 90 countries V-Dem classes as closed or electoral autocracies in each year.'
      note: 'Turkey counts among the dictatorships from 2013, when V-Dem first classes it as an electoral autocracy; Iran is an electoral autocracy and Saudi Arabia a closed autocracy in every year.'
      lines:
        - name: Iran
          points: [{period: '1996', value: 44.7}, {period: '1998', value: 39.2}, {period: '2000', value: 39.2}, {period: '2002', value: 35.8}, {period: '2003', value: 35.7}, {period: '2004', value: 37.0}, {period: '2005', value: 35.7}, {period: '2006', value: 36.1}, {period: '2007', value: 36.2}, {period: '2008', value: 36.0}, {period: '2009', value: 36.0}, {period: '2010', value: 39.2}, {period: '2011', value: 40.6}, {period: '2012', value: 40.6}, {period: '2013', value: 40.0}, {period: '2014', value: 45.8}, {period: '2015', value: 47.1}, {period: '2016', value: 47.3}, {period: '2017', value: 47.4}, {period: '2018', value: 45.8}, {period: '2019', value: 42.9}, {period: '2020', value: 37.3}, {period: '2021', value: 38.6}, {period: '2022', value: 37.4}, {period: '2023', value: 36.7}, {period: '2024', value: 37.5}, {period: '2025', value: 34.8}]
        - name: Typical dictatorship (median)
          points: [{period: '1996', value: 35.3}, {period: '1998', value: 32.4}, {period: '2000', value: 31.5}, {period: '2002', value: 31.0}, {period: '2003', value: 30.3}, {period: '2004', value: 33.4}, {period: '2005', value: 32.9}, {period: '2006', value: 34.3}, {period: '2007', value: 35.5}, {period: '2008', value: 37.8}, {period: '2009', value: 38.3}, {period: '2010', value: 38.8}, {period: '2011', value: 38.0}, {period: '2012', value: 38.8}, {period: '2013', value: 39.4}, {period: '2014', value: 42.0}, {period: '2015', value: 41.5}, {period: '2016', value: 43.3}, {period: '2017', value: 43.0}, {period: '2018', value: 42.4}, {period: '2019', value: 41.4}, {period: '2020', value: 39.4}, {period: '2021', value: 38.6}, {period: '2022', value: 38.6}, {period: '2023', value: 38.3}, {period: '2024', value: 39.2}, {period: '2025', value: 40.0}]
        - name: Saudi Arabia
          points: [{period: '1996', value: 43.8}, {period: '1998', value: 43.7}, {period: '2000', value: 43.6}, {period: '2002', value: 39.7}, {period: '2003', value: 39.7}, {period: '2004', value: 40.6}, {period: '2005', value: 41.7}, {period: '2006', value: 46.8}, {period: '2007', value: 47.7}, {period: '2008', value: 49.5}, {period: '2009', value: 49.9}, {period: '2010', value: 52.2}, {period: '2011', value: 50.9}, {period: '2012', value: 50.6}, {period: '2013', value: 49.4}, {period: '2014', value: 52.2}, {period: '2015', value: 52.4}, {period: '2016', value: 55.7}, {period: '2017', value: 53.9}, {period: '2018', value: 55.4}, {period: '2019', value: 55.2}, {period: '2020', value: 52.9}, {period: '2021', value: 58.0}, {period: '2022', value: 61.2}, {period: '2023', value: 64.7}, {period: '2024', value: 65.6}, {period: '2025', value: 67.5}]
        - name: Turkey
          points: [{period: '1996', value: 53.4}, {period: '1998', value: 45.2}, {period: '2000', value: 45.5}, {period: '2002', value: 49.8}, {period: '2003', value: 49.1}, {period: '2004', value: 53.5}, {period: '2005', value: 52.6}, {period: '2006', value: 53.4}, {period: '2007', value: 55.5}, {period: '2008', value: 57.6}, {period: '2009', value: 59.4}, {period: '2010', value: 60.8}, {period: '2011', value: 61.7}, {period: '2012', value: 62.8}, {period: '2013', value: 60.7}, {period: '2014', value: 63.0}, {period: '2015', value: 60.4}, {period: '2016', value: 58.1}, {period: '2017', value: 59.7}, {period: '2018', value: 53.8}, {period: '2019', value: 56.8}, {period: '2020', value: 54.9}, {period: '2021', value: 53.7}, {period: '2022', value: 52.4}, {period: '2023', value: 50.6}, {period: '2024', value: 51.3}, {period: '2025', value: 52.9}]
observationMarks:
  iran-best-in-2015-17: {lines: ["Iran", "Typical dictatorship (median)"], from: "2013", to: "2017"}
  iran-now-below-typical: {lines: ["Iran", "Typical dictatorship (median)"], from: "2018", to: "2025"}
  same-system-throughout: {lines: ["Iran"], from: "1996", to: "2025"}
  neighbours-diverged: {lines: ["Iran", "Saudi Arabia", "Turkey"], from: "2015", to: "2025"}
  timing-not-cause: {lines: ["Iran"], from: "2013", to: "2021"}
---
## Observations {#iran-governance-over-time--observations-government-effectiveness}

### Iran's best scores came in 2015–17, when it ranked 26th of about 80 dictatorships {#iran-governance-over-time--iran-best-in-2015-17}

Iran's score rose from 40 in 2013 to 47 in 2015–17, its highest since the scores began, and 26th of the 80 to 82 dictatorships scored in each of those years. [6](#source-iran-governance-over-time-6) [1](#source-iran-governance-over-time-1) It was above the typical dictatorship's in most years from 1996 to 2019 (chart).

### Iran's score is now its lowest on record, 58th of 88 dictatorships {#iran-governance-over-time--iran-now-below-typical}

It fell after 2018, to about the typical dictatorship's in 2020–24 and below it in 2025, at 35 (chart). [6](#source-iran-governance-over-time-6)

### V-Dem classes Iran's government the same way in every one of these years {#iran-governance-over-time--same-system-throughout}

V-Dem classes Iran as an electoral autocracy in every year from 1996 to 2025: a government chosen in elections that lack the freedoms that would make them meaningful. [1](#source-iran-governance-over-time-1)

### Saudi Arabia pulled ahead as Iran fell back {#iran-governance-over-time--neighbours-diverged}

Saudi Arabia's score rose from 52 in 2015 to 67 in 2025; Turkey's fell, but stayed above Iran's (chart). [6](#source-iran-governance-over-time-6)

## Subtleties {#iran-governance-over-time--subtleties-government-effectiveness}

### The timing fits the nuclear deal, but does not show what caused the rise or the fall {#iran-governance-over-time--timing-not-cause}

Iran's score rose under President Rouhani and around the nuclear deal, which took effect in January 2016, and fell after the US left the deal in May 2018. [2](#source-iran-governance-over-time-2) [3](#source-iran-governance-over-time-3) Much else changed in these years too, so the chart cannot show which change mattered.

The scores rate how a government is seen, from 35 surveys and expert ratings, and each has a margin of error. [5](#source-iran-governance-over-time-5)

## More {#iran-governance-over-time--more-government-effectiveness}

Every country's scores, and V-Dem's classification of each country in each year, are in the sources. The chart "How well countries are governed, by type of government" compares every country in 2025.
