---
sources:
  - gallup-2026-leadership-approval-record-low            # 1
  - iran-data-portal-2017-presidential-turnout            # 2
  - al-jazeera-2021-seven-of-592-candidates-approved      # 3
  - al-jazeera-2024-presidential-turnout-record-low-40    # 4
  - al-jazeera-2024-majlis-turnout-lowest-since-1979      # 5
  - al-jazeera-2024-pezeshkian-wins-run-off               # 6
  - gamaan-2025-most-would-vote-no-to-islamic-republic    # 7
  - cissm-2024-one-in-six-back-replacing-system           # 8
  - gamaan-2026-preferred-political-system                # 9
  - hengaw-2026-war-began-28-february                     # 10
series:
  title: 'How unhappy Iranians are with their rulers'
  subtitle: 'Gallup and CISSM phone polls, GAMAAN online polls, official turnout'
  description: >-
    Three gauges of discontent in Iran: approval of its leadership, election turnout, and support for replacing the Islamic Republic.
    Pick one with "Show as". Each poll line names its method. Gallup and CISSM ring a random sample by phone, so people answer an interviewer; GAMAAN's polls are online, reaching people who use tools for getting round censorship.
    Turnout is votes cast as a share of eligible voters, as published by the Interior Ministry.
  periodLabel: 'Poll or election date'
  coverage:
    from: '1980-01'
    to: '2026'
    note: >-
      Each line runs over the whole range its source publishes. Gallup's article gives its leadership-approval trend from 2018; it published no 2025 reading. Presidential turnout is from 1980, parliamentary from 2016 (the three elections Al Jazeera reports). CISSM asked about replacing the system in 2018 and 2024 by phone (and in 2023, whose figure its report gives only as "about the same"); GAMAAN asked its referendum question online four times from 2019 to 2024.
  focus:
    from: '2016'
    label: 'Since 2016'
  breaks:
    - period: '2017-05'
      label: 'Turnout source changes to news reports'
      lines: [Presidential]
      note: >-
        The Iran Data Portal workbook of Interior Ministry results ends in 2013. Later presidential turnouts are Interior Ministry figures as reported by Al Jazeera.
    - period: '2024-03'
      label: 'Phone question reworded'
      lines: ['Phone (CISSM)']
      note: >-
        In 2018 CISSM asked whether "Iran's political system needs to undergo fundamental change"; in 2024, whether "the Islamic Republic should be replaced with another form of government".
  events:
    - period: '2026-01'
      label: 'Protests crushed'
      note: 'Protests over inflation and the cost of living ended with thousands of protesters killed by security forces.'
      source: 1
    - period: '2026-02-28'
      label: 'US and Israeli strikes on Iran begin'
      source: 10
  source: gallup-2026-leadership-approval-record-low
  readings:
    - id: leadership-approval
      label: 'Approval of the leadership (phone)'
      unit: percent
      valueLabel: '% of adults, Gallup phone poll'
      note: >-
        Gallup World Poll: the share approving or disapproving of the job performance of their country's leadership. The 2026 poll asked 1,009 adults aged 15 and over by mobile phone, 17 August to 8 September, with a margin of error of ±4.6 points. Gallup's article gives each year's figure without its fieldwork month.
      lines:
        - name: Approve
          coverage: {from: '2018', to: '2026'}
          points: [{period: '2018', value: 45}, {period: '2019', value: 44}, {period: '2020', value: 43}, {period: '2021', value: 50}, {period: '2022', value: 44}, {period: '2023', value: 43}, {period: '2024', value: 47}, {period: '2026', value: 34}]
        - name: Disapprove
          coverage: {from: '2018', to: '2026'}
          points: [{period: '2018', value: 49}, {period: '2019', value: 53}, {period: '2020', value: 51}, {period: '2021', value: 46}, {period: '2022', value: 51}, {period: '2023', value: 52}, {period: '2024', value: 50}, {period: '2026', value: 57}]
        - name: Don't know/refused
          color: grey
          coverage: {from: '2018', to: '2026'}
          points: [{period: '2018', value: 6}, {period: '2019', value: 4}, {period: '2020', value: 5}, {period: '2021', value: 5}, {period: '2022', value: 5}, {period: '2023', value: 5}, {period: '2024', value: 3}, {period: '2026', value: 9}]
    - id: election-turnout
      label: 'Election turnout'
      unit: percent
      valueLabel: '% of eligible voters who voted'
      note: >-
        Presidential turnout is the first (or only) round. Runoffs are not plotted: 59.76 in 2005 (Iran Data Portal) and 49.8 percent in 2024 (Al Jazeera). The workbook gives years only, so points are placed at each election's month; two elections were held in 1981.
      source: iran-data-portal-2017-presidential-turnout
      valuesFrom: "Iran Data Portal workbook, row Iran (total), for 1980 to 2013; Interior Ministry figures as reported by Al Jazeera for 2017 to 2024"
      lines:
        - name: Presidential
          coverage: {from: '1980-01', to: '2024-06'}
          points: [{period: '1980-01', value: 67.42}, {period: '1981-07', value: 64.24}, {period: '1981-10', value: 74.26}, {period: '1985-08', value: 54.78}, {period: '1989-07', value: 54.59}, {period: '1993-06', value: 50.66}, {period: '1997-05', value: 79.92}, {period: '2001-06', value: 66.77}, {period: '2005-06', value: 62.84}, {period: '2009-06', value: 85.22}, {period: '2013-06', value: 76.25}, {period: '2017-05', value: 73}, {period: '2021-06', value: 48.8}, {period: '2024-06', value: 40}]
        - name: Parliamentary
          coverage: {from: '2016-02', to: '2024-03'}
          source: al-jazeera-2024-majlis-turnout-lowest-since-1979
          points: [{period: '2016-02', value: 62}, {period: '2020-02', value: 42}, {period: '2024-03', value: 41}]
    - id: replace-the-system
      label: 'Want the Islamic Republic replaced'
      unit: percent
      valueLabel: '% of respondents against keeping the system'
      note: >-
        The two lines ask different questions. Online (GAMAAN): the share who would vote "No" if a free referendum asked "Islamic Republic: Yes or No?". Phone (CISSM): the share agreeing that the Islamic Republic "should be replaced with another form of government" (2024), or that the political system "needs to undergo fundamental change" (2018).
      lines:
        - name: Online (GAMAAN)
          coverage: {from: '2019-03', to: '2024-06'}
          source: gamaan-2025-most-would-vote-no-to-islamic-republic
          points: [{period: '2019-03', value: 71.0}, {period: '2022-12', value: 80.9}, {period: '2024-02', value: 74.6}, {period: '2024-06', value: 68.3}]
        - name: Phone (CISSM)
          coverage: {from: '2018', to: '2024-03'}
          source: cissm-2024-one-in-six-back-replacing-system
          points: [{period: '2018', value: 16}, {period: '2024-03', value: 15}]
observationMarks:
  approval-record-low: {lines: [Approve, Disapprove], at: '2026'}
  dont-know-rose: {lines: ["Don't know/refused"], at: '2026'}
  turnout-fell: {lines: [Presidential, Parliamentary], from: '2017-05', to: '2024-06'}
  runoff-turnout-rose: {lines: [Presidential], at: '2024-06'}
  polls-split-on-replacing: {lines: ['Online (GAMAAN)', 'Phone (CISSM)']}
  each-method-leans: {lines: ['Online (GAMAAN)', 'Phone (CISSM)']}
  online-yes-steady: {lines: ['Online (GAMAAN)'], from: '2022-12', to: '2024-06'}
---
## Observations {#iranian-discontent--observations-leadership-approval}

### Approval of the leadership fell to a record low in 2026 {#iranian-discontent--approval-record-low}

In Gallup's phone poll of August–September 2026, 34% approved of the leadership's job and 57% disapproved: the first time on record that approval fell below 40% in Iran. [1](#source-iranian-discontent-1) Disapproval had outrun approval in every reading since 2018 except 2021.

## Subtleties {#iranian-discontent--subtleties-leadership-approval}

### Part of the fall is more people declining to answer {#iranian-discontent--dont-know-rose}

Disapproval rose seven points from 2024, less than approval fell; the rest is the share saying "don't know" or refusing to answer, at a high of 9%. [1](#source-iranian-discontent-1) A refusal may hide disapproval, but the poll cannot show it.

## Observations {#iranian-discontent--observations-election-turnout}

### Turnout fell to the lowest since 1979 in 2021, and lower in 2024 {#iranian-discontent--turnout-fell}

Presidential first-round turnout fell from 73 percent in 2017 to 48.8 percent in 2021 and 40 percent in 2024, each the lowest since the 1979 revolution. [3](#source-iranian-discontent-3) [4](#source-iranian-discontent-4) The 2024 parliamentary election drew 41 percent, also the lowest since 1979. [5](#source-iranian-discontent-5)

## Subtleties {#iranian-discontent--subtleties-election-turnout}

### More voted in the 2024 run-off, with a moderate on the ballot {#iranian-discontent--runoff-turnout-rose}

Turnout rose to 49.8 percent in the July 2024 run-off between Masoud Pezeshkian, the one moderate in the first round's field of four, and Saeed Jalili, a hardliner. [6](#source-iranian-discontent-6) Not voting can be a protest, but it can also be indifference to the candidates allowed to stand.

## Observations {#iranian-discontent--observations-replace-the-system}

### Phone and online polls disagree on replacing the system {#iranian-discontent--polls-split-on-replacing}

Online, 68% to 81% told GAMAAN they would vote No to the Islamic Republic in a free referendum, 2019–2024. [7](#source-iranian-discontent-7) By landline phone, 15% told CISSM in 2024 that it should be replaced, and 16% in 2018 that the system needed fundamental change. [8](#source-iranian-discontent-8)

## Subtleties {#iranian-discontent--subtleties-replace-the-system}

### Each method may lean its own way {#iranian-discontent--each-method-leans}

By phone, people answer an interviewer; asked indirectly, through a list of statements, more of CISSM's respondents expected the system to change, which CISSM calls "some slight 'fear factor'". [8](#source-iranian-discontent-8) GAMAAN's samples come through a censorship-circumvention tool and social networks, weighted to literate adults on demographics and political orientation. [7](#source-iranian-discontent-7)

### Online, the Yes vote held steady while No fell {#iranian-discontent--online-yes-steady}

GAMAAN's "Yes" to the Islamic Republic stayed between 15% and 19%; the fall in "No" after 2022 went to "it depends". [7](#source-iranian-discontent-7) Asked a different question in June 2026, which system it prefers, about 13% chose the Islamic Republic. [9](#source-iranian-discontent-9)

## More {#iranian-discontent--more-leadership-approval}

### About this data {#iranian-discontent--about}

**What each line measures.** Gallup asks adults whether they approve of the job the country's leadership is doing. Turnout counts votes cast. CISSM asks by phone whether people agree with a demand of the protesters; GAMAAN asks online how people would vote in a free referendum. The polls ask about different things, so a gap between lines is not a measure of fear alone.

**How the polls reach people.** Gallup's 2026 survey rang mobile phones; CISSM's 2024 survey rang landlines at random. GAMAAN's are opt-in online surveys reached mostly through the Psiphon circumvention tool and shared on social networks, weighted to the literate population aged 20 and over, which it puts at 90% of adults. [1](#source-iranian-discontent-1) [8](#source-iranian-discontent-8) [7](#source-iranian-discontent-7)

**What is left out.** A leaked Culture Ministry survey, known only through a report by Iran International of the leak, is not shown, because the document itself has not been found. GAMAAN's 2026 question on preferred systems is in the chart gamaan-preferred-system.

**Dates.** Gallup to September 2026; turnout to the June 2024 presidential election; polls on replacing the system to June 2024.
