---
formerly: opinion-and-confidence-in-elections/pew-count-by-mode
sources:
  # 14
  - pew-2026-partisans-split-on-eligibility-confidence
series:
  title: 'Confidence in mail and in-person counts'
  subtitle: 'Votes counted as intended, by candidate supported (Pew), 2020–2026'
  description: >-
    Share of registered voters very or somewhat confident that votes cast each way across the US will be counted as intended, asked each October. Groups are supporters of each party's candidates (president in 2020 and 2024, House in 2022 and 2026).
  periodLabel: 'October of each election year'
  coverage:
    from: '2020-10'
    to: '2026-10'
    note: 'Pew''s four October readings. "All voters" includes registered voters who back neither party''s candidates.'
  source: pew-2026-in-person-vs-mail-confidence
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
observationMarks:
  mail-versus-in-person: {lines: ["Republican candidate supporters", "Democratic candidate supporters"], from: "2024-10", to: "2026-10"}
---
## Observations {#pew-count-by-mode--observations-pew-count-by-mail}

### Confidence in mail ballots is lower and has fallen among Democrats in 2026 {#pew-count-by-mode--mail-versus-in-person}

Voters are less confident in the mail count than the in-person count, and Democratic confidence in mail ballots fell sharply in 2026 while Republicans' edged up (chart). [1](#source-pew-count-by-mode-1)

Confidence follows voters' own method: 76% of mail and absentee voters are confident in the mail count, against 47% of in-person voters. [1](#source-pew-count-by-mode-1) Mail-ballot rules are covered in a separate topic.
