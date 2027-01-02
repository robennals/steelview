---
sources:
  - amnesty-1987-iran-2444-executions-second-half-1981         # 1
  - amnesty-1983-iran-399-executions-in-1983                   # 2
  - amnesty-1990-iran-executions-1987-1990                     # 3
  - amnesty-2018-1988-massacre-around-5000                     # 4
  - amnesty-2025-iran-executed-972                             # 5
  - amnesty-2026-executions-highest-since-1981                 # 6
  - amnesty-2026-iran-count-compiled-with-boroumand-center     # 7
  - un-sr-2026-hrana-2063-executions-in-2025                   # 8
  - iran-international-2026-hrana-1303-executions-41-protest   # 9
  - hrw-2000-iran-four-students-killed                         # 10
  - amnesty-2009-iran-36-official-over-70-opposition           # 11
  - hrw-2019-iran-21-killed-2017-18-protests                   # 12
  - amnesty-2022-iran-321-killed-november-2019                 # 13
  - al-jazeera-2020-iran-official-toll-230                     # 14
  - un-ffm-2024-iran-551-killed-in-2022-protests               # 15
  - hrana-2026-protest-crackdown-deaths                        # 16
  - un-hrc-2026-official-protest-toll-3117                     # 17
  - world-bank-2026-population-by-country-and-year             # 18
  # 19 is the series source, IHRNGO's 2025 annual report
series:
  title: State killings in Iran per year
  subtitle: Per million Iranians and in total, by counter, 1981–2026
  description: >-
    Executions, and people killed outside the courts, by Iran's state each year, as counted by each group that counts them. Executions are by Amnesty International, Iran Human Rights (IHRNGO) and HRANA, each its own line. Killings outside the courts are the crackdowns on protests and the 1988 prison massacre, as counted by rights groups and the UN, and by the government. Show per million Iranians or in total.
  periodLabel: Calendar year
  coverage:
    from: '1981'
    to: '2026'
    note: >-
      Each line runs over the years its counter covers, with a dot on each year counted; a line between dots is not data. Amnesty's yearly Iran counts for 1984–85 and 1991–2022 exist but were not collected for this chart. Amnesty's 1981 figure is for the second half of the year and its 1990 figure for January to June, so both are drawn as part years. 2026 is drawn as provisional: HRANA's count is preliminary, released on 25 December, and its crackdown count, updated in the same report, may still change.
  breaks:
    - period: '2023'
      label: Amnesty counts unannounced executions
      note: >-
        Amnesty's figures for 1987–1990 are executions officially announced in the Iranian press. Its counts for 2023–2025 are compiled with the Boroumand Center from official reports, rights groups, families and other sources, so they include executions never announced.
      lines: ['Executions: Amnesty']
  events:
    - period: '2017'
      label: Drug-law amendment
      note: The 2017 amendment to the Anti-Narcotics Law narrowed the death penalty for drug offences; IHRNGO says it has been reversed in practice since 2021.
      source: 19
    - period: '2025-06'
      label: Twelve-day war with Israel
      source: 19
    - period: '2026-02'
      label: US and Israeli strikes begin (28 Feb)
      source: 9
  source: ihrngo-2026-executions-by-year-2008-2025
  readings:
    - id: state-killings-per-million
      label: Per million Iranians
      unit: count
      valueLabel: Deaths per million residents
      note: >-
        Calculated here: each count in the other two readings, divided by Iran's population that year (World Bank SP.POP.TOTL) and multiplied by one million. 2026 uses the 2025 population, the latest published.
      valuesFrom: >-
        Calculated from the counts in this chart's other readings and World Bank SP.POP.TOTL for Iran, December 2026 release
      lines:
        - name: 'Executions: Amnesty'
          coverage: {from: '1981', to: '2025', note: "Amnesty International's counts read for this chart: 1981 (second half), 1983, 1986–1990 (1990 January to June) and 2023–2025."}
          points: [{period: '1981', value: 58.21, status: provisional}, {period: '1983', value: 8.67}, {period: '1986', value: 2.24}, {period: '1987', value: 2.96}, {period: '1988', value: 2.58}, {period: '1989', value: 26.45}, {period: '1990', value: 5.14, status: provisional}, {period: '2023', value: 9.41}, {period: '2024', value: 10.62}, {period: '2025', value: 23.36}]
        - name: 'Executions: IHRNGO'
          glossary: ihrngo
          coverage: {from: '2008', to: '2025', note: "IHRNGO's whole published series; its 2026 report is not yet out."}
          points: [{period: '2008', value: 4.63}, {period: '2009', value: 5.26}, {period: '2010', value: 7.05}, {period: '2011', value: 8.62}, {period: '2012', value: 7.31}, {period: '2013', value: 8.54}, {period: '2014', value: 9.24}, {period: '2015', value: 11.76}, {period: '2016', value: 6.32}, {period: '2017', value: 6.08}, {period: '2018', value: 3.17}, {period: '2019', value: 3.22}, {period: '2020', value: 3.04}, {period: '2021', value: 3.76}, {period: '2022', value: 6.5}, {period: '2023', value: 9.2}, {period: '2024', value: 10.65}, {period: '2025', value: 17.73}]
        - name: 'Executions: HRANA'
          glossary: hrana
          coverage: {from: '2025', to: '2026', note: "HRANA's calendar-year counts: 2025 as reported to the UN Special Rapporteur, 2026 from its preliminary annual report as relayed by Iran International. HRANA has published calendar-year counts since 2016, but its own pages block automated download, so the earlier years were not read. Its October-to-October series is in the chart \"Executions per year in Iran, by HRANA\"."}
          points: [{period: '2025', value: 22.32}, {period: '2026', value: 14.1, status: provisional}]
        - name: 'Killed outside courts: monitors'
          coverage: {from: '1988', to: '2026', note: 'Rights groups and the UN: the 1988 prison massacre (Amnesty, a minimum estimate), July 1999 (witnesses, via HRW), November 2019 (Amnesty), 2022–23 (UN fact-finding mission) and December 2025 – February 2026 (HRANA, as updated by its parent group HRA in December 2026). No independent count was found for 2009 or 2017–18.'}
          points: [{period: '1988', value: 90.79}, {period: '1999', value: 0.06}, {period: '2019', value: 3.69}, {period: '2022', value: 6.15}, {period: '2026', value: 76.48, status: provisional}]
        - name: 'Killed outside courts: officials'
          coverage: {from: '2009', to: '2026', note: 'Official counts: 2009 (official figures, via Amnesty), 2017–18 (Iranian media, via HRW), November 2019 (a parliamentary committee head) and 2025–26 (the Foundation of Martyrs and Veterans Affairs). The government published no total for 2022.'}
          points: [{period: '2009', value: 0.47}, {period: '2018', value: 0.24}, {period: '2019', value: 2.64}, {period: '2026', value: 33.73, status: provisional}]
    - id: executions-count
      label: Executions, in total
      unit: count
      valueLabel: Executions (minimum)
      valuesFrom: >-
        Amnesty International's reports of 1983, 1987, 1990 and 2025–2026; IHRNGO's chart "Execution trends in the last 18 years (2008-2025)"; HRANA as reported by the UN Special Rapporteur (2025) and Iran International (2026)
      lines:
        - name: 'Executions: Amnesty'
          coverage: {from: '1981', to: '2025'}
          points: [{period: '1981', value: 2444, status: provisional}, {period: '1983', value: 399}, {period: '1986', value: 115}, {period: '1987', value: 158}, {period: '1988', value: 142}, {period: '1989', value: 1500}, {period: '1990', value: 300, status: provisional}, {period: '2023', value: 853}, {period: '2024', value: 972}, {period: '2025', value: 2159}]
        - name: 'Executions: IHRNGO'
          glossary: ihrngo
          coverage: {from: '2008', to: '2025'}
          points: [{period: '2008', value: 350}, {period: '2009', value: 402}, {period: '2010', value: 546}, {period: '2011', value: 676}, {period: '2012', value: 580}, {period: '2013', value: 687}, {period: '2014', value: 753}, {period: '2015', value: 972}, {period: '2016', value: 530}, {period: '2017', value: 517}, {period: '2018', value: 273}, {period: '2019', value: 280}, {period: '2020', value: 267}, {period: '2021', value: 333}, {period: '2022', value: 582}, {period: '2023', value: 834}, {period: '2024', value: 975}, {period: '2025', value: 1639}]
        - name: 'Executions: HRANA'
          glossary: hrana
          coverage: {from: '2025', to: '2026'}
          points: [{period: '2025', value: 2063}, {period: '2026', value: 1303, status: provisional}]
    - id: killed-outside-courts-count
      label: Killed outside courts, in total
      unit: count
      valueLabel: People killed (minimum)
      valuesFrom: >-
        The counts quoted in this chart's sources: Amnesty (1988, 2009, 2019), HRW (1999, 2017–18), the UN fact-finding mission (2022), Al Jazeera (2019 official count), HRANA and the UN fact-finding mission (2026)
      lines:
        - name: 'Killed outside courts: monitors'
          coverage: {from: '1988', to: '2026'}
          points: [{period: '1988', value: 5000}, {period: '1999', value: 4}, {period: '2019', value: 321}, {period: '2022', value: 551}, {period: '2026', value: 7068, status: provisional}]
        - name: 'Killed outside courts: officials'
          coverage: {from: '2009', to: '2026'}
          points: [{period: '2009', value: 36}, {period: '2018', value: 21}, {period: '2019', value: 230}, {period: '2026', value: 3117, status: provisional}]
observationMarks:
  killing-rose-since-2019: {lines: ['Executions: IHRNGO', 'Killed outside courts: monitors', 'Killed outside courts: officials'], from: '2019', to: '2026'}
  crackdown-2026-above-any-execution-year: {lines: ['Killed outside courts: monitors', 'Killed outside courts: officials'], at: '2026'}
  1980s-as-bad-or-worse: {lines: ['Executions: Amnesty', 'Killed outside courts: monitors'], from: '1981', to: '1989'}
  executions-fell-in-2026: {lines: ['Executions: HRANA'], from: '2025', to: '2026'}
  protest-executions-counted-apart: {lines: ['Executions: HRANA', 'Killed outside courts: monitors'], at: '2026'}
  execution-counters-differ: {lines: ['Executions: Amnesty', 'Executions: IHRNGO', 'Executions: HRANA'], at: '2025'}
  no-count-1991-2007: {lines: ['Executions: Amnesty'], from: '1990', to: '2023'}
  government-counts-lower: {lines: ['Killed outside courts: monitors', 'Killed outside courts: officials'], from: '2019', to: '2026'}
---
## Observations {#iran-state-killings--observations-state-killings-per-million}

### State killing in Iran rose sharply after 2019 {#iran-state-killings--killing-rose-since-2019}

IHRNGO's count of executions rose every year from 2020 to 2025, when it was the highest since 1989 (chart). [19](#source-iran-state-killings-19)

Deaths in crackdowns on protests rose from 2019 to 2022 to 2026 on the monitors' counts, and from 2019 to 2026 on the government's own. [13](#source-iran-state-killings-13) [15](#source-iran-state-killings-15) [16](#source-iran-state-killings-16) [17](#source-iran-state-killings-17)

### The 2025–26 crackdown killed more per head than any year's executions since the 1980s {#iran-state-killings--crackdown-2026-above-any-execution-year}

On HRANA's count, and even on the government's own lower count, the crackdown killed more Iranians per head than were executed in any year since 1989 (chart). [16](#source-iran-state-killings-16) [17](#source-iran-state-killings-17)

### The early 1980s and 1988 were as bad or worse {#iran-state-killings--1980s-as-bad-or-worse}

Amnesty learned of 2,444 executions in the second half of 1981 alone. [1](#source-iran-state-killings-1) The 1988 prison massacre killed around 5,000 at a minimum estimate, more per head than the 2025–26 crackdown on HRANA's count (chart). [4](#source-iran-state-killings-4)

Both 1980s figures are minimums, and many killings then were never announced. [2](#source-iran-state-killings-2) [3](#source-iran-state-killings-3)

### Executions fell in 2026, but stayed high {#iran-state-killings--executions-fell-in-2026}

HRANA's preliminary count for 2026 is down 32.2% on 2025, yet still its second-highest since 2016. [9](#source-iran-state-killings-9)

Death sentences rose by more than half over the same period. [9](#source-iran-state-killings-9)

### People hanged over the protests are counted apart from those killed in the streets {#iran-state-killings--protest-executions-counted-apart}

The crackdown count is of people killed during the crackdown itself: protesters, bystanders and members of the forces. HRANA had 7,007 in February; its parent group HRA had verified 7,068 by December, the figure drawn here. [16](#source-iran-state-killings-16) [9](#source-iran-state-killings-9)

Separately, at least 41 people were executed in 2026 after trials over the protests. They are among HRANA's 1,303 executions that year, not among the crackdown's dead. [9](#source-iran-state-killings-9)

## Observations {#iran-state-killings--observations-executions-count}

### The counters agree on the rise, but not on the level {#iran-state-killings--execution-counters-differ}

For 2025, Amnesty's and HRANA's counts are close, and IHRNGO's is lower (chart). [6](#source-iran-state-killings-6) [8](#source-iran-state-killings-8) [19](#source-iran-state-killings-19)

IHRNGO counts an execution only when two independent sources confirm it, and says it left out 500 or more it could not confirm. [8](#source-iran-state-killings-8) Each line is shown on its own; none is added to another.

## Subtleties {#iran-state-killings--subtleties-executions-count}

### No yearly count is drawn for 1991–2007 {#iran-state-killings--no-count-1991-2007}

Amnesty published yearly figures for Iran in those years, but they were not collected for this chart, and IHRNGO's count starts in 2008 (chart).

Amnesty's figures for 1987–1990 are officially announced executions, and Amnesty says all are minimums. [3](#source-iran-state-killings-3) Since then it has added unannounced executions reported by rights groups. [7](#source-iran-state-killings-7)

## Observations {#iran-state-killings--observations-killed-outside-courts-count}

### The government's counts are below the monitors' wherever both exist {#iran-state-killings--government-counts-lower}

For November 2019 the government's figure is below Amnesty's named dead, and for 2025–26 it is less than half of HRANA's. [13](#source-iran-state-killings-13) [14](#source-iran-state-killings-14) [16](#source-iran-state-killings-16) [17](#source-iran-state-killings-17)

For 2022 the government published no total, only that 75 or more of its own forces died. [15](#source-iran-state-killings-15)
