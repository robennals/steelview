---
formerly: human-and-financial-costs-of-the-war/displacement-and-population
sources:
  # 3
  - stance: supports
    quote: |-
      KEY AFFECTED COUNTRIES | Displaced | Injured | Deaths
      Iran | 3 200 000 | 33 806 | 3 375

      All numbers are estimates and may differ from other sources due to data cutoff times. Estimates may be revised upward or downward over time. …

      Since the beginning of the hostilities on 28 February, national authorities reported 3375 deaths and 33 806 injuries in the Islamic Republic of Iran, including 15 injuries following strikes on 7 June. An additional 50 deaths and more than 517 injuries have been reported as occurring between 27 June – 19 July, with fatalities including five women and two children, while 35 women and 19 children have been reported injured. Cumulative figures since 28 February have yet to be reported.
    title: 'Middle East escalation of conflict — Global external situation report #10 (data as of 21 July)'
    url: https://cdn.who.int/media/docs/default-source/middle-east-situation-report/middle-east-conflict-global-situation-report-22-july-2026.pdf
    publisher: World Health Organization
    date: '2026-07-22'
  # 4
  - stance: supports
    quote: |-
      Population, total - Iran, Islamic Rep. …

      Selected Countries and Economies

      Country | Most Recent Year | Most Recent Value
      Iran, Islamic Rep. | 2025 | 92,417,681
    title: 'World Development Indicators: Population, total (SP.POP.TOTL), Iran'
    url: https://data.worldbank.org/indicator/SP.POP.TOTL?locations=IR
    fileUrl: https://api.worldbank.org/v2/country/IRN/indicator/SP.POP.TOTL?format=json
    localFile: datasets/api.worldbank.org/sp-pop-totl-iran.json
    publisher: World Bank
    date: '2026-10-08'
comparison:
  title: 'People displaced inside Iran'
  subtitle: "WHO's estimate as of 21 July 2026, against Iran's population"
  description: >-
    The people displaced, and the deaths reported by the Iranian authorities, each shown as a share of Iran's 2025 population (World Bank).
  unit: count
  valueLabel: 'People'
  shareTotal: 92417681
  sources: [1, 2]
  note: >-
    WHO labels its displacement figure an estimate ("All numbers are estimates"). The share is our arithmetic: 3,200,000 ÷ 92,417,681 = 3.5%. The population is the World Bank's 2025 figure (WDI SP.POP.TOTL, last updated 8 October 2026). Population is shown as the 100% reference bar.
  items:
    - label: 'Displaced (WHO estimate)'
      value: 3200000
      highlight: true
    - label: 'Deaths reported by the authorities'
      value: 3375
    - label: 'Population of Iran, 2025'
      value: 92417681
observationMarks:
  displaced-millions: {rows: ["Displaced (WHO estimate)"]}
---
## Observations {#displacement-and-population--observations-displacement-and-population}

### WHO estimates 3.2 million people displaced inside Iran {#displacement-and-population--displaced-millions}

That is about one in every 29 people in Iran (chart). [1](#source-displacement-and-population-1) [2](#source-displacement-and-population-2) WHO calls the figure an estimate and does not say how many have returned home.
