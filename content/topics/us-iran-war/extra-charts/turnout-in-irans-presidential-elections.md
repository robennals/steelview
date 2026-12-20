---
formerly: iran-government-and-its-people/series
sources:
  # 6
  - amnesty-2020-304-protest-deaths-in-2019
  - freedom-house-2026-iran-not-free-10-of-100
  - gamaan-2026-preferred-political-system
  - cpj-2000-reformist-papers-shut-down
  - winep-2016-3600-majlis-candidates-rejected
  - al-jazeera-2024-presidential-turnout-record-low-40
  - al-jazeera-2024-majlis-turnout-lowest-since-1979
  - ihrngo-2026-executions-by-year-2008-2025
  - al-jazeera-2024-pezeshkian-wins-run-off
series:
  title: "Turnout in Iran's elections"
  subtitle: 'Presidential (first or only round), 1980–2024, and parliamentary, 2016–2024'
  description: >-
    Votes cast as a share of eligible voters in each presidential election's first (or only) round, and in the three parliamentary (Majlis) elections from 2016. The presidential source changes in 2017, marked as a measurement change.
  periodLabel: 'Election month'
  coverage:
    from: '1980-01'
    to: '2024-06'
    note: >-
      1980 to 2013 are the "Iran (total)" row of the Iran Data Portal workbook, which gives years only; points are placed at each election's month. 2017 to 2024 are Interior Ministry figures as reported by Al Jazeera, because the workbook stops in 2013. Two elections were held in 1981. Runoffs (2005, 2024) are not plotted: 59.76 in the 2005 runoff (Data Portal) and 49.8 percent in the 2024 runoff (Al Jazeera).
  breaks:
    - period: '2017-05'
      label: 'Source changes to news reports'
      lines: [Presidential]
      note: >-
        The Iran Data Portal workbook ends in 2013. Later points are Interior Ministry turnout figures as quoted by Al Jazeera. The sources disagree for 2013: the workbook gives 76.25, IFES ElectionGuide 72.71.
  events:
    - period: '2000-04'
      label: 'Reformist papers closed'
      note: 'Sixteen publications closed in one week under President Khatami.'
      source: 4
    - period: '2004-01'
      label: 'Majlis vetting purge'
      note: 'The Guardian Council rejected 3,600 of 8,157 parliamentary candidates, including 83 sitting members.'
      source: 5
    - period: '2019-11'
      label: 'November 2019 crackdown'
      source: 1
    - period: '2022'
      label: 'Woman, Life, Freedom protests begin'
      source: 2
    - period: '2024-05'
      label: 'President Raisi dies; early election'
      source: 8
  source: iran-data-portal-2017-presidential-turnout
  readings:
    - id: presidential-turnout
      label: 'Turnout, first or only round'
      unit: percent
      valueLabel: '% of eligible voters'
      lines:
        - name: Presidential
          points: [{period: '1980-01', value: 67.42}, {period: '1981-07', value: 64.24}, {period: '1981-10', value: 74.26}, {period: '1985-08', value: 54.78}, {period: '1989-07', value: 54.59}, {period: '1993-06', value: 50.66}, {period: '1997-05', value: 79.92}, {period: '2001-06', value: 66.77}, {period: '2005-06', value: 62.84}, {period: '2009-06', value: 85.22}, {period: '2013-06', value: 76.25}, {period: '2017-05', value: 73}, {period: '2021-06', value: 48.8}, {period: '2024-06', value: 40}]
        - name: Parliamentary
          coverage:
            from: '2016-02'
            to: '2024-03'
            note: 'Interior Ministry figures as reported by Al Jazeera. Only these three elections were read; 2016 is "about 62 percent".'
          source: al-jazeera-2024-majlis-turnout-lowest-since-1979
          points: [{period: '2016-02', value: 62}, {period: '2020-02', value: 42}, {period: '2024-03', value: 41}]
observationMarks:
  turnout-record-lows: {lines: ["Presidential"], from: "2021-06", to: "2024-06"}
  majlis-turnout-low: {lines: ["Parliamentary"], from: "2020-02", to: "2024-03", at: "2024-03"}
---
## Observations {#turnout-in-irans-presidential-elections--observations-presidential-turnout}

### The two lowest presidential turnouts are the last two elections {#turnout-in-irans-presidential-elections--turnout-record-lows}

Turnout fell to 48.8 percent in 2021 and to 40 percent in the 2024 first round, each a record low since 1979 (chart). [6](#source-turnout-in-irans-presidential-elections-6)

Earlier swings were large: turnout was highest in 1997 and 2009 (chart). [10](#source-turnout-in-irans-presidential-elections-10)

### Parliamentary turnout also hit a record low in 2024 {#turnout-in-irans-presidential-elections--majlis-turnout-low}

The March 2024 parliamentary election drew 41 percent, "the lowest participation since Iran's 1979 Islamic Revolution", just below 2020's pandemic-year 42 percent. [7](#source-turnout-in-irans-presidential-elections-7)

## More {#turnout-in-irans-presidential-elections--more-presidential-turnout}

### About this report's data {#turnout-in-irans-presidential-elections--about}

**What this measures.** Turnout, candidate vetting, executions, protest deaths, arrests, expert freedom scores and one online survey. Every count of killing or execution is a confirmed minimum by a named counter: IHRNGO, HRANA and Amnesty each use their own method and period, so each has its own chart.

**What it does not measure.** No source measures how hijab rules are enforced on the street, or how united the regime's security forces are. Executions and deaths in the war itself are in [the war's human and financial costs](#chart-us-military-casualties-in-the-iran-war).

**How confident to be.** Iran does not let independent monitors work, and most executions are unannounced: IHRNGO says under 7% were officially announced in 2025. True numbers are likely higher than every count here.

**The survey.** GAMAAN reached its sample online, almost all through the Psiphon circumvention tool, and weighted it to literate residents aged 15 and over. Its effective sample size after weighting is about 6,211. [3](#source-turnout-in-irans-presidential-elections-3) People who use such tools may differ from those who do not; no offline survey was found to check this.

**How it compares.** Amnesty's execution counts and Freedom House's scores cover every country they rate, and both charts show the full set. Turnout and vetting have no comparable cross-country measure here.

**Dates.** As of late October 2026. Execution counts run to 8 October 2026 (HRANA) and December 2025 (IHRNGO, Amnesty); crackdown counts stop on 23 February 2026; the survey was fielded 20–27 June 2026.
