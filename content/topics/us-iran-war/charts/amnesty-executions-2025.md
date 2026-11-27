---
formerly: iran-government-and-its-people/amnesty-executions-2025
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
figure:
  kind: barChart
  title: Executions by country
  subtitle: As recorded by Amnesty International, 2025
  description: Executions Amnesty recorded in each of the 17 countries known to have executed people in 2025. These are minimums.
  valueLabel: Executions recorded
  categoryLabel: Country
  format: {unit: count}
  sort: none
  sources: [1]
  note: From the report's list "Executions recorded globally in 2025". Amnesty gives no figure ("+") for China, Iraq, North Korea and Viet Nam, so they are not charted. It believes China executed thousands. Iran, Saudi Arabia, Somalia and Yemen are marked "+" after their figure, meaning at least that many.
  items:
    - label: Iran
      value: {value: 2159, qualifier: at least, asPublished: '2,159+'}
      highlight: true
    - label: Saudi Arabia
      value: {value: 356, qualifier: at least, asPublished: 356+}
    - label: Yemen
      value: {value: 51, qualifier: at least, asPublished: 51+}
    - {label: USA, value: 47}
    - {label: Egypt, value: 23}
    - {label: Kuwait, value: 17}
    - {label: Singapore, value: 17}
    - label: Somalia
      value: {value: 17, qualifier: at least, asPublished: 17+}
    - {label: Afghanistan, value: 6}
    - {label: United Arab Emirates, value: 3}
    - {label: Japan, value: 1}
    - {label: South Sudan, value: 1}
    - {label: Taiwan, value: 1}
observationMarks:
  iran-top-recorded-executioner: {rows: ["Iran"]}
  saudi-second-executioner: {rows: ["Iran", "Saudi Arabia"]}
---
## Observations {#amnesty-executions-2025--observations-amnesty-executions-2025}

### Iran carried out most of the world's recorded executions in 2025 {#amnesty-executions-2025--iran-top-recorded-executioner}

Amnesty recorded at least 2,159 executions in Iran, 80% of all it recorded worldwide (chart). [1](#source-amnesty-executions-2025-1) China is not included: Amnesty believes it executed thousands but cannot count them.

### Saudi Arabia, a US partner, was second {#amnesty-executions-2025--saudi-second-executioner}

Saudi Arabia recorded the next-highest total, and per resident it executed at about two-fifths of Iran's rate (both charts). [1](#source-amnesty-executions-2025-1) [2](#source-amnesty-executions-2025-2) Together the two account for 93% of recorded executions. [1](#source-amnesty-executions-2025-1)
