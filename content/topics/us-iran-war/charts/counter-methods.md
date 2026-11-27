---
formerly: human-and-financial-costs-of-the-war/counter-methods
sources:
  - stance: supports
    quote: |-
      Aggregated data since the beginning of the conflict on February 28, 2026, based on incidents recorded in the incident tab and using minimum values for figures marked "more than":
      - Civilian fatalities: 1,701 people (including at least 254 children)
      - Military fatalities: 1,221 people
      - Unclassified fatalities (civilian/military): 714 people …

      Delays in medical reporting, difficulties in confirming identities, and restricted access to certain provinces may result in temporary undercounting. …

      they have not been included in the event-based calculations
    title: 'Day 39 of U.S. and Israeli Attacks on Iran: Extensive Damage to the Rail Network and Roads'
    url: https://www.en-hrana.org/day-39-of-u-s-and-israeli-attacks-on-iran-extensive-damage-to-the-rail-network-and-roads/
    publisher: HRANA (Human Rights Activists News Agency)
    date: '2026-04-07'
  # 2
  - stance: complicates
    quote: |-
      According to data collected by Hengaw, at least 7,650 people were killed during the recent war, of whom 1,030 (equivalent to 13.5%) were civilians. …

      At least 6,620 military personnel were killed, the majority of whom were members of the Islamic Revolutionary Guard Corps (IRGC) and the army. …

      Hengaw has repeatedly emphasized during the conflict that Iranian military forces abandoned official bases and were stationed in civilian locations, including schools, student dormitories, and mosques within residential areas. …

      To date, no comprehensive official report on military casualties has been issued by state authorities.
    title: 'At least 7,650 killed in 40 days of war, including 1,030 civilians — Hengaw’s tenth report'
    url: https://hengaw.org/en/content/article-40331
    publisher: Hengaw Organization for Human Rights
    date: '2026-04-08'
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
  # 5
  - stance: supports
    quote: >-
      Over 40 days Airwars tracked 267 civilian harm incidents and has published 71. New incidents are released once they have been fully researched. In June, U.S. strikes began again after negotiations faltered. Airwars' rapid response team has tracked 34 further incidents of civilian harm, of which 23 have been published.
    title: 'Israeli, Iranian and US forces in Iran 2026 (conflict page)'
    url: https://airwars.org/conflicts/israeli-iranian-and-us-forces-2026
    publisher: Airwars
    date: '2026-10'
  # 6
  - stance: complicates
    quote: >-
      At least 1,443 civilians have been killed by U.S. and Israeli forces, including 217 children, according to HRA.
    title: Civilian harm in Iran after one month of war
    url: https://airwars.org/civilian-harm-in-iran-after-one-month-of-war/
    publisher: Airwars
    date: '2026-03-27'
  # 7
  - stance: complicates
    quote: >-
      On 3 March, the Iranian Red Crescent Society reported that 787 people had been killed in the Islamic Republic of Iran since the air strikes had begun.
    title: Report of the independent international fact-finding mission on the Islamic Republic of Iran (A/HRC/61/60)
    url: https://www.ecoi.net/en/file/local/2139753/a-hrc-61crp-2.pdf
    publisher: UN Human Rights Council
    date: '2026-03-19'
figure:
  kind: "dataTable"
  title: "How each count of Iranian deaths works"
  subtitle: "The five counters found of the war's toll in Iran, 2026"
  description: "What each counter covers and how it counts. Only the first two separate civilians, and their counts stop at the April ceasefire."
  caption: "One row per counter"
  columns:
    - {key: "counter", label: "Counter", rowHeader: true, sortable: false}
    - {key: "covers", label: "Covers", sortable: false}
    - {key: "deaths", label: "Deaths", sortable: false}
    - {key: "civilians", label: "Civilians", sortable: false}
    - {key: "method", label: "Method", sortable: false}
  rows:
    - {counter: "HRANA", covers: "28 Feb – 7 Apr", deaths: "civilian, military and unclassified listed separately", civilians: {value: "1,701", sources: [1]}, method: "Incident by incident, minimum values; excludes state-media totals"}
    - {counter: "Hengaw", covers: "28 Feb – 8 Apr", deaths: {value: "7,650", sources: [2]}, civilians: {value: "1,030", sources: [2]}, method: "Not published"}
    - {counter: "Iranian authorities (via WHO)", covers: "28 Feb – 21 Jul", deaths: {value: "3,375", sources: [3]}, civilians: "Not split", method: "Reported by national authorities; WHO does not count"}
    - {counter: "Iranian Red Crescent (via UN mission)", covers: "28 Feb – 3 Mar", deaths: {value: "787", sources: [6]}, civilians: "Not split", method: "Single statement"}
    - {counter: "Airwars", covers: "40-day war; June onward", deaths: {value: "Incidents, not deaths", sources: [4]}, method: "Tracks and publishes civilian-harm incidents"}
observationMarks:
  no-count-after-april: {rows: ["HRANA", "Hengaw", "Iranian authorities (via WHO)", "Airwars"]}
  airwars-uses-hrana: {rows: ["HRANA", "Airwars"]}
---
## Observations {#counter-methods--observations-counter-methods}

### No death count covers the fighting after April except the government's {#counter-methods--no-count-after-april}

HRANA's and Hengaw's counts end at the April ceasefire. [1](#source-counter-methods-1) [2](#source-counter-methods-2) After that, only the authorities' totals and Airwars' incident tallies exist. [3](#source-counter-methods-3) [4](#source-counter-methods-4)

Airwars tracked 267 civilian-harm incidents before the ceasefire and 34 more after strikes resumed in June. [4](#source-counter-methods-4) WHO notes the authorities have yet to publish cumulative figures. [3](#source-counter-methods-3)

### Other reports reuse HRANA's figures {#counter-methods--airwars-uses-hrana}

Airwars' one-month report of at least 1,443 civilians killed is HRANA's count, not a separate one. [5](#source-counter-methods-5)
