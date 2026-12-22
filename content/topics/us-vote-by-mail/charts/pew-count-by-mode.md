---
formerly: confidence-and-disputed-results/pew-count-by-mode
sources:
  - pew-2026-mail-voters-trust-mail-count
series:
  title: 'Confidence in mail and in-person counts'
  subtitle: 'Votes counted as intended, by candidate backed, Pew, 2020–2026'
  description: >-
    Share of registered voters very or somewhat confident that votes cast each way across the US will be counted as intended, asked each October. Groups are supporters of each party's candidates (president in 2020 and 2024, House in 2022 and 2026).
  periodLabel: 'October of each election year'
  coverage:
    from: '2020-10'
    to: '2026-10'
    note: 'Pew''s four October readings. "All voters" includes registered voters who back neither party''s candidates.'
  source: pew-2026-confidence-mail-vs-in-person-count
  readings:
    - id: pew-count-in-person
      label: 'Votes cast in person'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: All voters
          color: grey
          points: [{period: '2020-10', value: 91}, {period: '2022-10', value: 84}, {period: '2024-10', value: 85}, {period: '2026-10', value: 79}]
        - name: Republican candidate supporters
          color: red
          points: [{period: '2020-10', value: 92}, {period: '2022-10', value: 79}, {period: '2024-10', value: 77}, {period: '2026-10', value: 84}]
        - name: Democratic candidate supporters
          color: blue
          points: [{period: '2020-10', value: 90}, {period: '2022-10', value: 95}, {period: '2024-10', value: 93}, {period: '2026-10', value: 81}]
    - id: pew-count-by-mail
      label: 'Votes cast by absentee or mail-in ballot'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: All voters
          color: grey
          points: [{period: '2020-10', value: 59}, {period: '2022-10', value: 62}, {period: '2024-10', value: 61}, {period: '2026-10', value: 53}]
        - name: Republican candidate supporters
          color: red
          points: [{period: '2020-10', value: 36}, {period: '2022-10', value: 37}, {period: '2024-10', value: 38}, {period: '2026-10', value: 42}]
        - name: Democratic candidate supporters
          color: blue
          points: [{period: '2020-10', value: 77}, {period: '2022-10', value: 88}, {period: '2024-10', value: 85}, {period: '2026-10', value: 64}]
    - id: pew-count-compared
      label: 'All voters: in person against by mail'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: Votes cast in person
          points: [{period: '2020-10', value: 91}, {period: '2022-10', value: 84}, {period: '2024-10', value: 85}, {period: '2026-10', value: 79}]
        - name: Votes cast by absentee or mail-in ballot
          points: [{period: '2020-10', value: 59}, {period: '2022-10', value: 62}, {period: '2024-10', value: 61}, {period: '2026-10', value: 53}]
observationMarks:
  mail-below-in-person: {lines: ["Votes cast in person", "Votes cast by absentee or mail-in ballot"]}
  mail-confidence-by-party: {lines: ["Republican candidate supporters", "Democratic candidate supporters"]}
---
## Observations {#pew-count-by-mode--observations-pew-count-by-mail}

### Republicans have stayed low on the mail count; Democrats fell in 2026 {#pew-count-by-mode--mail-confidence-by-party}

At most 42% of Republican candidates' supporters have been confident in the mail count in any reading. [2](#source-pew-count-by-mode-2)

Democratic confidence in it fell from 85% among Harris voters in 2024 to 64% in October 2026. [1](#source-pew-count-by-mode-1)

In-person confidence also rose among Republicans and fell among Democrats between 2024 and 2026. [2](#source-pew-count-by-mode-2)

## Observations {#pew-count-by-mode--observations-pew-count-compared}

### Voters trust the mail count less than the in-person count {#pew-count-by-mode--mail-below-in-person}

In each of Pew's four October readings since 2020, fewer voters were confident that mail and absentee votes would be counted as intended than votes cast in person (chart). [2](#source-pew-count-by-mode-2)
