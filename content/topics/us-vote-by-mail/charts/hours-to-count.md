---
formerly: ballot-deadlines-and-counting-speed/hours-to-count
sources:
  # 10
  - stance: supports
    quote: |-
      A MEDSL report found that “states were slower to report overall vote counts if they had large volumes of mail ballots, prohibited preprocessing mail ballots, and allowed mail ballots to arrive after Election Day.” ...

      States in the west and southwest — especially Washington, California, Nevada, Arizona, Utah, Colorado, and Alaska (not visualized) — stand out as having a larger proportion of votes left to count by the end of 24 hours. Mississippi, Maine, Maryland, Massachusetts and Michigan were also slower to report ...

      most large jumps due to California incrementally reporting about a third of its votes over the course of the month after Election Day. ...

      Texas and Florida stand out as states that successfully counted an enormous number of votes (both well over ten million) within about a day, and required very few updates after that. ...

      every state had counted and reported more than 75% of votes cast for either presidential candidate within about 5 days. ...

      Nationally, it took only about 2 hours to count a majority of the vote, and only about 3 hours to count 75% of it. ...

      State | Hours in 2020 | Hours in 2024 | Factor increase 2024/2020
      Arizona | 73 | 147 | 2.01
      Georgia | 18 | 5 | 0.28
      Michigan | 17 | 9 | 0.53
      Nevada | 159 | 51 | 0.32
      North Carolina | 3 | 6 | 2.00
      Pennsylvania | 49 | 8 | 0.16
      Wisconsin | 8 | 9 | 1.13

      Table 1: The number of hours to count 95% of the two-party presidential vote in seven battleground states from 2020 and 2024. The numbers may be overstated by the duration of the media reporting process, plus up to half an hour
    title: 'How long did it take to count the vote in 2024?'
    url: https://electionlab.mit.edu/articles/how-long-did-it-take-count-vote-2024
    publisher: MIT Election Data + Science Lab (Samuel Baltz)
    date: '2024-12-06'
  # 13
  - stance: supports
    quote: >-
      There were noticeable declines in electoral integrity scores in the United States during the 2024 Presidential election, after some improvements in the 2022 midterms. ... The Perceptions of Electoral Integrity dataset suggests that the counting, results and procedural aspects of the election were strong (see Figure 19), a notable rebound in light of the challenges that occurred surrounding Trump’s failure to accept the results of the 2020 election. The main areas of weakness were electoral boundaries, media and finance.
    title: 'Electoral Integrity Global Report 2025 (PEI 11.0)'
    url: https://ueaeprints.uea.ac.uk/id/eprint/99835/1/Year_in_Elections_PEI_11_Report_FINAL.pdf
    publisher: Electoral Integrity Project
    date: '2025-07'
figure:
  kind: barChart
  title: 'How long the count took'
  subtitle: 'Hours to count 95% of the presidential vote, seven swing states, 2020 and 2024'
  description: 'Hours after polls closed until 95% of the two-party presidential vote had been reported (MIT Election Lab, from Edison Research data).'
  valueLabel: Hours
  categoryLabel: State
  format: {unit: count}
  sources: [1]
  note: >-
    MIT's Table 1, which covers only these seven states. MIT says the hours "may be overstated by the duration of the media reporting process, plus up to half an hour". Nationally, a majority of the 2024 vote was counted in about 2 hours.
  series:
    - {key: y2020, label: '2020'}
    - {key: y2024, label: '2024'}
  items:
    - {label: Arizona, values: {y2020: 73, y2024: 147}}
    - {label: Nevada, values: {y2020: 159, y2024: 51}}
    - {label: Pennsylvania, values: {y2020: 49, y2024: 8}}
    - {label: Georgia, values: {y2020: 18, y2024: 5}}
    - {label: Michigan, values: {y2020: 17, y2024: 9}}
    - {label: Wisconsin, values: {y2020: 8, y2024: 9}}
    - {label: North Carolina, values: {y2020: 3, y2024: 6}}
observationMarks:
  most-votes-counted-within-hours: {rows: ["Pennsylvania", "Georgia", "Michigan", "Wisconsin", "North Carolina"]}
  slow-states-not-only-mail: {rows: ["Arizona", "Nevada", "Pennsylvania"]}
  experts-rate-count-strong: {whole: true}
---
## Observations {#hours-to-count--observations-hours-to-count}

### Most of the vote is counted within hours {#hours-to-count--most-votes-counted-within-hours}

In 2024 a majority of the national vote was counted in about two hours and three-quarters in about three. [1](#source-hours-to-count-1) Every state had reported more than 75% of its presidential vote within about five days. [1](#source-hours-to-count-1)

### Mail volume is not the only cause of slow counts {#hours-to-count--slow-states-not-only-mail}

Mississippi, Maine, Maryland, Massachusetts and Michigan were also slow to report in 2024. [1](#source-hours-to-count-1) Among the battleground states, Nevada and Pennsylvania counted far faster in 2024 than in 2020, while Arizona took twice as long (chart). [1](#source-hours-to-count-1)

MIT's 2020 study found counts slower where states had "large volumes of mail ballots, prohibited preprocessing mail ballots, and allowed mail ballots to arrive after Election Day". [1](#source-hours-to-count-1)

### Experts rate the US count well {#hours-to-count--experts-rate-count-strong}

The Electoral Integrity Project's expert survey of the 2024 election rated "the counting, results and procedural aspects" strong, while overall US scores fell. [2](#source-hours-to-count-2) It measures experts' judgement of the process, not public confidence (see [confidence and disputed results](#chart-pre-election-confidence-by-party)).
