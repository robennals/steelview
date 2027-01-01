---
sources:
  - freedom-house-2014-iran-7-and-10-of-100            # 1
  - freedom-house-2015-iran-7-and-10-of-100            # 2
  - freedom-house-2016-iran-not-free-17-of-100         # 3
  - freedom-house-2017-iran-not-free-17-of-100         # 4
  - freedom-house-2018-iran-not-free-18-of-100         # 5
  - freedom-house-2019-iran-not-free-18-of-100         # 6
  - freedom-house-2020-iran-not-free-17-of-100         # 7
  - freedom-house-2021-iran-not-free-16-of-100         # 8
  - freedom-house-2022-iran-not-free-14-of-100         # 9
  - freedom-house-2023-iran-not-free-12-of-100         # 10
  - freedom-house-2024-iran-not-free-11-of-100         # 11
  - freedom-house-2025-iran-not-free-11-of-100         # 12
  - freedom-house-2026-iran-not-free-10-of-100         # 13
  - white-house-2002-bush-axis-of-evil                 # 14
  - aca-2023-un-sanctions-resolution-1737              # 15
  - aca-2023-un-resolution-1929-and-cisada             # 16
  - aca-2023-us-sanctions-on-central-bank-2011         # 17
  - aca-2022-interim-deal-kept-until-2015              # 18
  - aca-2025-jcpoa-implementation-day                  # 19
  - aca-2023-trump-withdraws-from-jcpoa                # 20
  - eia-2026-sanctions-reimposed-waivers-expired-2019  # 21
  - iaea-2026-cannot-verify-enriched-stock             # 22
  - owid-2026-vdem-electoral-democracy-index           # 23
  - owid-2026-vdem-regime-type-by-country-and-year     # 24
  - iran-data-portal-2005-first-round-results          # 25
  - iran-data-portal-2009-official-results-disputed    # 26
  - iran-data-portal-2013-rouhani-won-50-6-percent     # 27
  - amnesty-2022-iran-321-killed-november-2019         # 28
  - al-jazeera-2021-no-prominent-reformist-allowed-to-run # 29
  - un-ffm-2024-iran-551-killed-in-2022-protests       # 30
  - crs-2019-oil-exports-halved-before-iran-accepted-deal # 31
  - farzanegan-habibi-2025-sanctions-shrank-middle-class # 32
series:
  title: "Freedom in Iran, and US pressure"
  subtitle: 'V-Dem and Freedom House ratings, with spells of US pressure shaded and the 2015 deal marked'
  description: >-
    Two expert ratings of political freedom in Iran, drawn on one plot, with each step up in US pressure and each deal marked, beside events inside Iran.
    Three spells of US pressure are shaded: from the "axis of evil" speech in January 2002 to the wider UN and US sanctions of June 2010; the oil and bank sanctions of 2012 to 2015, when Iran's V-Dem rating rose; and from the US exit from the nuclear deal in May 2018.
    V-Dem's electoral democracy index, from 0 to 1, runs back to 1990 and is shown against the median of the world's other autocracies (left axis).
    Freedom House scores political rights and civil liberties out of 100 each year from 2013 (right axis); its report for a year is published early in the next, and each point is placed at the year it covers.
  periodLabel: Year
  coverage:
    from: '1990'
    to: '2025'
    note: >-
      Freedom House's aggregate scores for Iran run from its 2014 edition (covering 2013) to its 2026 edition (covering 2025). The 2014 and 2015 editions print only the two parts, political rights out of 40 and civil liberties out of 60, which are added here. V-Dem's index runs to 2025.
  events:
    - period: '2002-01'
      until: '2010-06'
      label: 'Rising pressure: from the "axis of evil" speech to wider UN and US sanctions'
      onCard: 'Axis of evil'
      note: 'President Bush named Iran in an "axis of evil" in January 2002. The UN put sanctions on Iran from December 2006 and widened them in June 2010, when the US tightened its own.'
      sources: [14, 15, 16]
    - {period: '2005-06', label: 'Ahmadinejad elected', source: 25}
    - {period: '2006-12', label: 'First UN sanctions', source: 15}
    - {period: '2009-06', label: 'Disputed election; protests crushed', source: 26}
    - period: '2012-01'
      until: '2016-01'
      label: 'Sanctions on oil exports and banks, the toughest yet'
      onCard: 'Sanctions'
      note: 'US sanctions on foreign banks that dealt with Iran’s central bank, passed at the end of 2011, and the world’s pressure on its oil. Talks began in the same years, and led to the interim deal of November 2013.'
      sources: [17, 31]
    - {period: '2013-06', label: 'Rouhani elected', source: 27}
    - {period: '2013-11', label: 'Interim nuclear deal', source: 18}
    - {period: '2016-01', label: 'Nuclear deal takes effect', onCard: 'Deal', source: 19}
    - period: '2018-05'
      until: '2025-12'
      label: 'US leaves the deal; its sanctions return'
      onCard: 'US exit'
      note: 'The US left the nuclear deal in May 2018, reimposed its sanctions that November, and put all of Iran’s oil exports under them from May 2019.'
      sources: [20, 21]
    - {period: '2019-11', label: 'Fuel protests crushed', source: 28}
    - {period: '2021-06', label: 'Raisi elected; reformists barred', source: 29}
    - {period: '2022-09', label: 'Woman, Life, Freedom protests crushed', source: 30}
    - {period: '2025-06', label: 'US strikes Iran', source: 22}
  source: freedom-house-2026-iran-not-free-10-of-100
  readings:
    - id: vdem
      label: 'V-Dem democracy index'
      alongside: freedom-house
      unit: count
      valueLabel: 'Electoral democracy index, 0 to 1'
      valuesFrom: >-
        V-Dem's electoral democracy index (central estimate), as published by Our World in Data (electoral-democracy-index.csv). The median is of every other country V-Dem rates a closed or electoral autocracy in that year, by its Regimes of the World classification (political-regime.csv): between 79 and 108 countries.
      lines:
        - name: Iran, V-Dem
          points: [{period: '1990', value: 0.16}, {period: '1991', value: 0.16}, {period: '1992', value: 0.159}, {period: '1993', value: 0.162}, {period: '1994', value: 0.165}, {period: '1995', value: 0.165}, {period: '1996', value: 0.174}, {period: '1997', value: 0.218}, {period: '1998', value: 0.231}, {period: '1999', value: 0.234}, {period: '2000', value: 0.233}, {period: '2001', value: 0.234}, {period: '2002', value: 0.232}, {period: '2003', value: 0.232}, {period: '2004', value: 0.207}, {period: '2005', value: 0.177}, {period: '2006', value: 0.173}, {period: '2007', value: 0.173}, {period: '2008', value: 0.167}, {period: '2009', value: 0.158}, {period: '2010', value: 0.144}, {period: '2011', value: 0.145}, {period: '2012', value: 0.158}, {period: '2013', value: 0.174}, {period: '2014', value: 0.183}, {period: '2015', value: 0.186}, {period: '2016', value: 0.186}, {period: '2017', value: 0.185}, {period: '2018', value: 0.182}, {period: '2019', value: 0.181}, {period: '2020', value: 0.165}, {period: '2021', value: 0.158}, {period: '2022', value: 0.148}, {period: '2023', value: 0.153}, {period: '2024', value: 0.166}, {period: '2025', value: 0.159}]
        - name: Other autocracies, V-Dem
          points: [{period: '1990', value: 0.2}, {period: '1991', value: 0.211}, {period: '1992', value: 0.249}, {period: '1993', value: 0.259}, {period: '1994', value: 0.246}, {period: '1995', value: 0.255}, {period: '1996', value: 0.268}, {period: '1997', value: 0.27}, {period: '1998', value: 0.266}, {period: '1999', value: 0.266}, {period: '2000', value: 0.27}, {period: '2001', value: 0.256}, {period: '2002', value: 0.262}, {period: '2003', value: 0.255}, {period: '2004', value: 0.247}, {period: '2005', value: 0.258}, {period: '2006', value: 0.264}, {period: '2007', value: 0.274}, {period: '2008', value: 0.302}, {period: '2009', value: 0.294}, {period: '2010', value: 0.279}, {period: '2011', value: 0.308}, {period: '2012', value: 0.308}, {period: '2013', value: 0.293}, {period: '2014', value: 0.296}, {period: '2015', value: 0.29}, {period: '2016', value: 0.289}, {period: '2017', value: 0.29}, {period: '2018', value: 0.277}, {period: '2019', value: 0.284}, {period: '2020', value: 0.277}, {period: '2021', value: 0.256}, {period: '2022', value: 0.256}, {period: '2023', value: 0.253}, {period: '2024', value: 0.253}, {period: '2025', value: 0.25}]
    - id: freedom-house
      label: 'Freedom House score'
      unit: count
      valueLabel: 'Freedom in the World score, out of 100'
      valuesFrom: >-
        Freedom House's Freedom in the World page for Iran in each edition from 2014 to 2026, each cited as a source of this chart. The 2014 and 2015 editions give political rights and civil liberties separately; their sum is drawn.
      note: 'Placed at the year each edition covers: the 2026 edition, covering 2025, is drawn at 2025.'
      lines:
        - name: Iran, Freedom House
          coverage: {from: '2013', to: '2025', note: 'The 2013 edition and earlier do not give scores out of 100 that can be added up, and the 2016 edition is read from an archived copy.'}
          points: [{period: '2013', value: 17}, {period: '2014', value: 17}, {period: '2015', value: 17}, {period: '2016', value: 17}, {period: '2017', value: 18}, {period: '2018', value: 18}, {period: '2019', value: 17}, {period: '2020', value: 16}, {period: '2021', value: 14}, {period: '2022', value: 12}, {period: '2023', value: 11}, {period: '2024', value: 11}, {period: '2025', value: 10}]
observationMarks:
  fh-flat-then-fell: {lines: ["Iran, Freedom House"], from: "2013", to: "2025", at: "2019"}
  vdem-rose-with-engagement: {lines: ["Iran, V-Dem", "Other autocracies, V-Dem"], from: "1996", to: "2001"}
  vdem-fell-under-pressure: {lines: ["Iran, V-Dem", "Other autocracies, V-Dem"], from: "2002", to: "2010"}
  vdem-rose-in-deal-years: {lines: ["Iran, V-Dem", "Other autocracies, V-Dem"], from: "2011", to: "2016"}
  vdem-fell-after-withdrawal: {lines: ["Iran, V-Dem", "Other autocracies, V-Dem"], from: "2018", to: "2022"}
  other-causes: {whole: true}
---
## Observations {#freedom-scores-and-us-pressure--observations-vdem}

### Iran's rating rose under Khatami, while other autocracies' held level {#freedom-scores-and-us-pressure--vdem-rose-with-engagement}

V-Dem's index for Iran rose from 0.17 in 1996 to 0.23 by 1999, and stayed there to 2003 (chart). [23](#source-freedom-scores-and-us-pressure-23)

### It fell from 2004 to 2010, as US and UN sanctions mounted, while other autocracies rose {#freedom-scores-and-us-pressure--vdem-fell-under-pressure}

Iran's index fell from 0.23 in 2003 to 0.14 in 2010. The median for other autocracies rose over the same years (chart). Most of Iran's fall came in 2004 and 2005, as hardliners won the 2005 election and before the first UN sanctions at the end of 2006. [23](#source-freedom-scores-and-us-pressure-23) [24](#source-freedom-scores-and-us-pressure-24) [25](#source-freedom-scores-and-us-pressure-25) [15](#source-freedom-scores-and-us-pressure-15)

### It rose again from 2012, under the toughest sanctions yet, as talks began {#freedom-scores-and-us-pressure--vdem-rose-in-deal-years}

Iran's index rose from 0.15 in 2011 to 0.19 in 2015 and 2016. These were the years of the strongest pressure on Iran's oil exports and of the talks that led to the 2015 deal. [31](#source-freedom-scores-and-us-pressure-31) [18](#source-freedom-scores-and-us-pressure-18)

### It fell after the US left the deal, by more than other autocracies' {#freedom-scores-and-us-pressure--vdem-fell-after-withdrawal}

From 2018 to 2022 Iran's index fell by almost a fifth, from 0.18 to 0.15. The median for other autocracies fell by under a tenth (chart). [23](#source-freedom-scores-and-us-pressure-23)

## Observations {#freedom-scores-and-us-pressure--observations-freedom-house}

### Freedom House's score for Iran held at 17 or 18 through 2019, then fell to 10 {#freedom-scores-and-us-pressure--fh-flat-then-fell}

Iran scored 17 or 18 out of 100 every year from 2013 to 2019, through the talks, the nuclear deal and the first year after the US left it. From 2020 it fell almost every year, to 10 in 2025 (chart). [1](#source-freedom-scores-and-us-pressure-1) [6](#source-freedom-scores-and-us-pressure-6) [13](#source-freedom-scores-and-us-pressure-13)

## Subtleties {#freedom-scores-and-us-pressure--subtleties-vdem}

### Iran's own politics moved at the same times {#freedom-scores-and-us-pressure--other-causes}

Each fall also came with events inside Iran: Ahmadinejad's election in 2005, the 2009 crackdown, the crackdowns of 2019 and 2022, and Raisi's election in 2021 after reformists were barred. The ratings cannot say how much of each fall US pressure caused. [25](#source-freedom-scores-and-us-pressure-25) [26](#source-freedom-scores-and-us-pressure-26) [28](#source-freedom-scores-and-us-pressure-28) [29](#source-freedom-scores-and-us-pressure-29)

Economists who modelled Iran without sanctions found its middle class, the base of its reform movements, shrank sharply after 2012. [32](#source-freedom-scores-and-us-pressure-32)
