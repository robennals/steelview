---
formerly: ballot-deadlines-and-counting-speed/hours-to-count
sources:
  # 10
  - mit-election-lab-2024-hours-to-count-vote
  - electoral-integrity-project-2025-us-count-rated-strong
figure:
  kind: barChart
  style: dumbbell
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

The Electoral Integrity Project's expert survey of the 2024 election rated "the counting, results and procedural aspects" strong, while overall US scores fell. [2](#source-hours-to-count-2) It measures experts' judgment of the process, not public confidence (see [confidence and disputed results](#chart-pre-election-confidence-by-party)).
