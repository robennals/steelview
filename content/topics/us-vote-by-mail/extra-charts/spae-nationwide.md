---
formerly: confidence-and-disputed-results/spae-nationwide
sources:
  # 3
  - gallup-2022-incumbent-party-more-confident
  - mit-election-lab-2025-winner-loser-confidence-effect
  - caltech-mit-vtp-2014-winners-more-confident
  - election-updates-2018-winners-effect-broke
  - yale-isps-2018-winner-effect-confidence
series:
  title: 'Post-election confidence, by party'
  subtitle: 'Votes nationwide counted as intended, MIT survey, 2012–2024'
  description: >-
    Share of voters very or somewhat confident, asked in the weeks after each November election. Winners of the presidency: Democratic 2012 and 2020, Republican 2016 and 2024.
  periodLabel: 'Election year'
  coverage:
    from: '2012'
    to: '2024'
    note: >-
      Survey of the Performance of American Elections, as charted in Figure 25 of How We Voted in 2024. The source's chart has no 2018 point, and its 2014 Democratic point is unlabeled, so 2014 is omitted. Values are the labels printed on the source chart.
  source: mit-election-lab-2025-nationwide-confidence-by-party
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
  count-length-not-separated: {lines: ["Republicans"], at: "2020"}
  winner-swing-after-elections: {lines: ["Republicans", "Democrats"]}
  winner-effect-exceptions: {lines: ["Republicans"], at: "2016"}
---
## Observations {#spae-nationwide--observations-spae-nationwide-party}

### After each election the winner's side becomes more confident {#spae-nationwide--winner-swing-after-elections}

In MIT's post-election survey, each party's confidence in the nationwide count rises when its candidate wins the presidency and falls when he or she loses (chart). [2](#source-spae-nationwide-2)

In surveys from the 2000s, winners' confidence in their own vote rose about 20 points after an election, against a fall of about 2 points among losers. [3](#source-spae-nationwide-3)

### The winner effect has outweighed what leaders say, with exceptions {#spae-nationwide--winner-effect-exceptions}

A study of 2016 finds the winner effect outweighed pre-election "rigged" messaging from elites. [5](#source-spae-nationwide-5) In 2018 the usual winner effect did not appear, and in 2008 both parties' confidence fell to 57%. [4](#source-spae-nationwide-4) [1](#source-spae-nationwide-1)

### Republican trust fell to 22% after the 2020 count, but the series cannot separate that from losing {#spae-nationwide--count-length-not-separated}

Republican confidence was already low before the 2020 count and fell further after it. [1](#source-spae-nationwide-1) [2](#source-spae-nationwide-2) Across the whole chart, Republican confidence was high after the party's wins in 2016 and 2024 and low after its losses in 2012 and 2020. Because the same voters also lost in 2020, these series cannot show whether a long count or a changing lead lowers confidence on its own; see What we don't know yet.
