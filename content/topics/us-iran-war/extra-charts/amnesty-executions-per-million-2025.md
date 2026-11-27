---
formerly: iran-government-and-its-people/amnesty-executions-per-million-2025
sources:
  # 25
  - stance: supports
    quote: |-
      Amnesty International recorded 2,707 executions in 2025, an increase by 78% from the 1,518 known executions in 2024. It is the highest figure recorded by Amnesty International since 1981, when 3,191 executions were recorded (excluding China). The rise in executions was primarily linked to a spike in executions in Iran, where the country total reached at least 2,159, more than doubling the 2024 figure of at least 972; and accounting for 80% of all recorded executions. ...

      The known totals do not include the thousands of people believed to have been executed in China ...

      EXECUTIONS RECORDED GLOBALLY IN 2025 Afghanistan (6), China (+), Egypt (23), Iran ( 2,159+), Iraq (+), Japan (1), Kuwait (17), North Korea (+), Saudi Arabia (356+), Singapore (17), Somalia (17+), South Sudan (1), Taiwan (1), United Arab Emirates (UAE, 3), USA (47), Viet Nam (+), Yemen (51+). ...

      The executions known to have been carried out in Iran and Saudi Arabia accounted for 93% of the total.
    title: 'Death Sentences and Executions 2025 (ACT 50/0778/2026)'
    url: https://www.amnesty.org/en/wp-content/uploads/2026/05/ACT5007782026ENGLISH.pdf
    publisher: Amnesty International
    date: '2026-05'
  # 27
  - stance: supports
    quote: |-
      "indicator":{"id":"SP.POP.TOTL","value":"Population, total"} ...
      "lastupdated":"2026-10-08" ...
      Iran, Islamic Rep. 2025 92417681 ...
      Saudi Arabia 2025 36973555 ...
      Kuwait 2025 4865298 ...
      Singapore 2025 6111175 ...
      Yemen, Rep. 2025 41773878 ...
      Somalia, Fed. Rep. 2025 19654739 ...
      United Arab Emirates 2025 11513149 ...
      Egypt, Arab Rep. 2025 118365995 ...
      United States 2025 341784857 ...
      Afghanistan 2025 43844111 ...
      South Sudan 2025 12188788 ...
      Japan 2025 123366734
    title: 'World Development Indicators: Population, total (SP.POP.TOTL)'
    url: https://data.worldbank.org/indicator/SP.POP.TOTL?locations=AF-EG-IR-JP-KW-SA-SG-SO-SS-AE-US-YE-IQ
    fileUrl: https://api.worldbank.org/v2/country/AFG;EGY;IRN;JPN;KWT;SAU;SGP;SOM;SSD;ARE;USA;YEM;IRQ/indicator/SP.POP.TOTL?date=2024:2025&format=json&per_page=100
    localFile: datasets/api.worldbank.org/sp-pop-totl-selected-countries.json
    publisher: World Bank
    date: '2026-10-08'
comparison:
  title: Executions per million residents
  subtitle: By country, as recorded by Amnesty International, 2025
  description: 'Amnesty''s recorded executions in 2025 divided by each country''s 2025 population (World Bank).'
  unit: count
  valueLabel: 'Executions per million residents'
  sources: [1, 2]
  note: >-
    Calculated here: executions (Amnesty) ÷ population (World Bank SP.POP.TOTL, 2025) × one million, to two decimal places. For example, Iran 2,159 ÷ 92,417,681 × one million = 23.36. Taiwan is omitted because the World Bank publishes no population for it; countries without an Amnesty figure are omitted as in the chart above.
  items:
    - label: Iran
      value: 23.36
      highlight: true
    - label: Saudi Arabia
      value: 9.63
    - label: Kuwait
      value: 3.49
    - label: Singapore
      value: 2.78
    - label: Yemen
      value: 1.22
    - label: Somalia
      value: 0.86
    - label: United Arab Emirates
      value: 0.26
    - label: Egypt
      value: 0.19
    - label: USA
      value: 0.14
    - label: Afghanistan
      value: 0.14
    - label: South Sudan
      value: 0.08
    - label: Japan
      value: 0.01
---
