---
formerly: opinion-and-confidence-in-elections/spae-nationwide
sources:
  # 10
  - mit-election-lab-2025-confidence-gap-narrowed
  - caltech-mit-2014-winners-more-confident
  - stewart-2018-winners-effect-faded
series:
  title: 'Confidence votes were counted as intended'
  subtitle: 'Voters after each election, by party (MIT SPAE), 2012–2024'
  description: >-
    Share of voters very or somewhat confident, asked in the weeks after each November election. Winners of the presidency: Democratic 2012 and 2020, Republican 2016 and 2024.
  periodLabel: 'Election year'
  coverage:
    from: '2012'
    to: '2024'
    note: >-
      Survey of the Performance of American Elections, as charted in Figure 25 of How We Voted in 2024. The source's chart has no 2018 point, and its 2014 Democratic point is unlabeled, so 2014 is omitted. Values are the labels printed on the source chart.
  source: mit-election-lab-2025-confidence-by-party-2020
  readings:
    - id: spae-nationwide-party
      label: 'Very or somewhat confident (voters, post-election)'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: Republicans
          color: red
          points: [{period: '2012', value: 44}, {period: '2016', value: 80}, {period: '2020', value: 22}, {period: '2022', value: 42}, {period: '2024', value: 88}]
        - name: Democrats
          color: blue
          points: [{period: '2012', value: 84}, {period: '2016', value: 69}, {period: '2020', value: 93}, {period: '2022', value: 92}, {period: '2024', value: 79}]
observationMarks:
  post-election-winner-swing: {lines: ["Republicans", "Democrats"], from: "2012", to: "2024"}
---
## Observations {#spae-nationwide--observations-spae-nationwide-party}

### After each election the winner's side becomes more confident {#spae-nationwide--post-election-winner-swing}

MIT's post-election survey of voters shows the swing directly: each party's confidence in the nationwide count rises after its candidate wins the presidency and falls after a loss (chart). [1](#source-spae-nationwide-1)

Earlier work on 2000–2012 put the average rise among winners at about 20 points for confidence in one's own vote, against a fall of about 2 points among losers. [2](#source-spae-nationwide-2)

In 2016 Democrats went from 15 points more confident than Republicans before the election to 13 points less confident after it. [3](#source-spae-nationwide-3)
