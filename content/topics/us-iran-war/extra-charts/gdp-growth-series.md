---
formerly: iran-government-and-its-people/gdp-growth-series
sources:
  # 31
  - stance: supports
    quote: >-
      January 16, 2016, Implementation Day
    title: 'The Joint Comprehensive Plan of Action (JCPOA) at a Glance'
    url: https://www.armscontrol.org/factsheets/JCPOA-at-a-glance
    publisher: Arms Control Association
    date: '2025-02'
  # 32
  - stance: supports
    quote: >-
      May 8, 2018: President Trump announces that he is withdrawing the United States from the JCPOA
    title: 'Timeline of Nuclear Diplomacy With Iran'
    url: https://www.armscontrol.org/factsheets/Timeline-of-Nuclear-Diplomacy-With-Iran
    publisher: Arms Control Association
    date: '2023-01'
  - stance: supports
    quote: |-
      Inflation, consumer prices (annual %) - Iran, Islamic Rep. …

      Selected Countries and Economies

      Country | Most Recent Year | Most Recent Value
      Iran, Islamic Rep. | 2025 | 42.2
    title: "World Development Indicators: Inflation, consumer prices (annual %), Iran"
    url: https://data.worldbank.org/indicator/FP.CPI.TOTL.ZG?locations=IR
    fileUrl: https://api.worldbank.org/v2/country/IRN/indicator/FP.CPI.TOTL.ZG?format=json&per_page=100
    localFile: datasets/api.worldbank.org/fp-cpi-totl-zg-iran.json
    publisher: World Bank
    date: 2026-10-08
series:
  title: 'Economic growth in Iran'
  subtitle: 'Change in real GDP on the previous year, 1961–2025'
  description: >-
    Annual change in real GDP. The 2015 nuclear deal's implementation and the US withdrawal are marked under the chart.
  periodLabel: 'Calendar year'
  coverage:
    from: '1961'
    to: '2025'
    note: 'The World Bank''s whole series for Iran (World Development Indicators, updated 8 October 2026). Values are rounded here to one decimal place from the API''s unrounded figures.'
  events:
    - period: '2016-01'
      label: 'Nuclear deal implemented'
      source: 1
    - period: '2018-05'
      label: 'US withdraws from the deal'
      source: 2
  source:
    stance: supports
    quote: |-
      GDP growth (annual %) - Iran, Islamic Rep. …

      Selected Countries and Economies

      Country | Most Recent Year | Most Recent Value
      Iran, Islamic Rep. | 2025 | -2.8
    title: 'World Development Indicators: GDP growth (annual %), Iran'
    url: https://data.worldbank.org/indicator/NY.GDP.MKTP.KD.ZG?locations=IR
    fileUrl: https://api.worldbank.org/v2/country/IRN/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=100
    localFile: datasets/api.worldbank.org/ny-gdp-mktp-kd-zg-iran.json
    publisher: World Bank
    date: '2026-10-08'
  readings:
    - id: gdp-growth
      label: 'Real GDP growth'
      unit: percent
      valueLabel: '% change on previous year'
      lines:
        - name: GDP growth
          points: [{period: '1961', value: 10.4}, {period: '1962', value: 7.9}, {period: '1963', value: 7.0}, {period: '1964', value: 8.5}, {period: '1965', value: 17.0}, {period: '1966', value: 11.5}, {period: '1967', value: 11.3}, {period: '1968', value: 14.4}, {period: '1969', value: 15.5}, {period: '1970', value: 10.9}, {period: '1971', value: 13.7}, {period: '1972', value: 14.5}, {period: '1973', value: 7.4}, {period: '1974', value: 5.8}, {period: '1975', value: -0.3}, {period: '1976', value: 18.3}, {period: '1977', value: -2.8}, {period: '1978', value: -12.8}, {period: '1979', value: -12.0}, {period: '1980', value: -21.6}, {period: '1981', value: -5.7}, {period: '1982', value: 23.2}, {period: '1983', value: 11.1}, {period: '1984', value: -7.1}, {period: '1985', value: 1.9}, {period: '1986', value: -9.8}, {period: '1987', value: -0.2}, {period: '1988', value: -6.1}, {period: '1989', value: 6.1}, {period: '1990', value: 13.6}, {period: '1991', value: 12.7}, {period: '1992', value: 3.3}, {period: '1993', value: -1.5}, {period: '1994', value: -1.7}, {period: '1995', value: 2.4}, {period: '1996', value: 6.4}, {period: '1997', value: 1.4}, {period: '1998', value: 2.1}, {period: '1999', value: 2.0}, {period: '2000', value: 5.8}, {period: '2001', value: 2.4}, {period: '2002', value: 8.1}, {period: '2003', value: 8.6}, {period: '2004', value: 4.3}, {period: '2005', value: 3.2}, {period: '2006', value: 5.0}, {period: '2007', value: 8.2}, {period: '2008', value: 0.3}, {period: '2009', value: 1.0}, {period: '2010', value: 5.8}, {period: '2011', value: 2.6}, {period: '2012', value: -3.7}, {period: '2013', value: -1.5}, {period: '2014', value: 5.0}, {period: '2015', value: -1.4}, {period: '2016', value: 8.8}, {period: '2017', value: 3.0}, {period: '2018', value: -3.7}, {period: '2019', value: -2.4}, {period: '2020', value: 4.4}, {period: '2021', value: 4.1}, {period: '2022', value: 4.4}, {period: '2023', value: 5.3}, {period: '2024', value: 3.7}, {period: '2025', value: -2.8}]
observationMarks:
  growth-in-deal-years: {lines: ["GDP growth"], from: "2016", to: "2019"}
---
## Observations {#gdp-growth-series--observations-gdp-growth}

### The economy grew in the deal's first year and shrank after the US left {#gdp-growth-series--growth-in-deal-years}

Growth was strongest in 2016, the year the nuclear deal took effect, and turned negative in 2018 and 2019 after the US withdrew (chart). [4](#source-gdp-growth-series-4) Inflation was at its lowest in decades in 2016 and 2017 and then climbed (next chart). [3](#source-gdp-growth-series-3)

The timing fits sanctions relief and their return, but these series do not separate sanctions from oil prices or other causes.
