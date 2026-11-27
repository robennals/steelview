---
formerly: opinion-and-confidence-in-elections/spae-nationwide
sources:
  # 10
  - stance: supports
    quote: |-
      The partisan gap in confidence narrowed considerably.
      - In 2024, 88% of Republicans and 79% of Democrats expressed confidence in the nationwide vote count, compared to 22% and 93% in 2020, respectively.

      ... During presidential election years, the nationwide confidence measure particularly reflects the well-known winner-loser effect, where supporters of the presidential winner experience a rise in confidence while supporters of the loser see a decline. In 2016, 80% of Republicans stated they were very or somewhat confident that votes across the country were counted as intended (nationwide confidence), compared to 69% of Democrats.

      ... The trend in support for voter ID is particularly noteworthy. Since 2008, support among Republicans has steadily increased to the point where it is nearly unanimously favored by Republican respondents (92.4% support in 2024). Support among Democrats weakened in the early years covered by the data but has rebounded in recent years.
    title: 'How We Voted in 2024'
    url: https://electionlab.mit.edu/sites/default/files/2025-07/HowWeVotedIn2024.pdf
    publisher: MIT Election Data and Science Lab
    date: '2025-07'
  # 11
  - stance: supports
    quote: |-
      Using approximately 30 national surveys over the past decade, we find a consistent relationship between voting for the winner and confidence in election administration. This confidence varies as a function of question wording and electoral context.

      ... Across the decade, aggregate confidence in the country's vote declined about 30 percentage points. However, this overall decline is due almost entirely to a forty-point decline among Republicans during this period.

      ... among those who voted for the winning candidate, confidence in one's own vote increases by about 20 percentage points after an election. Among those who voted for the loser, confidence declines slightly, by about 2 percentage points.
    title: 'Partisanship and Voter Confidence, 2000–2012 (VTP Working Paper #125)'
    url: https://www.vote.caltech.edu/documents/16/WP_125.pdf
    publisher: Caltech/MIT Voting Technology Project
    date: '2014-06-01'
  # 12
  - stance: complicates
    quote: |-
      For the past two decades, Americans have consistently exhibited a “winner’s effect” in judging whether votes were counted fairly in elections. The 2018 election broke that pattern.

      ... Good electoral news for Republicans was followed by a 14-point increase in Republican confidence and a slight decrease in confidence among Democrats. In 2016, the even-more-dramatic electoral results produced an even greater shift in partisan confidence. One month before the election, Democrats were more confident by a margin of 15 points. Right after the election, Democrats were less confident, by 13 points.
    title: 'Voter Confidence in the 2018 Election: So Long to the Winner’s Effect?'
    url: https://electionupdates.caltech.edu/?p=6578
    publisher: Election Updates (Charles Stewart III, MIT)
    date: '2018-12-19'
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
      Survey of the Performance of American Elections, as charted in Figure 25 of How We Voted in 2024. The source's chart has no 2018 point, and its 2014 Democratic point is unlabelled, so 2014 is omitted. Values are the labels printed on the source chart.
  source:
    stance: supports
    quote: >-
      In 2020, confidence among Democrats rose to 93%, while the percentage of Republicans who were either very or somewhat confident fell to 22%. Democratic confidence remained essentially unchanged in 2022, whereas Republican confidence increased by twenty points. By 2024, Democrats and Republicans became more aligned in the nationwide confidence measure, with Republican confidence rising to 88% and Democratic confidence decreasing to 79%.
    title: 'How We Voted in 2024, Figure 25: Confidence in Nationwide Vote Counting by Party, 2012–2024'
    url: https://electionlab.mit.edu/sites/default/files/2025-07/HowWeVotedIn2024.pdf
    publisher: MIT Election Data and Science Lab
    date: '2025-07'
  readings:
    - id: spae-nationwide-party
      label: 'Very or somewhat confident (voters, post-election)'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: Republicans
          points: [{period: '2012', value: 44}, {period: '2016', value: 80}, {period: '2020', value: 22}, {period: '2022', value: 42}, {period: '2024', value: 88}]
        - name: Democrats
          points: [{period: '2012', value: 84}, {period: '2016', value: 69}, {period: '2020', value: 93}, {period: '2022', value: 92}, {period: '2024', value: 79}]
observationMarks:
  post-election-winner-swing: {lines: ["Republicans", "Democrats"], from: "2012", to: "2024"}
---
## Observations {#spae-nationwide--observations-spae-nationwide-party}

### After each election the winner's side becomes more confident {#spae-nationwide--post-election-winner-swing}

MIT's post-election survey of voters shows the swing directly: each party's confidence in the nationwide count rises after its candidate wins the presidency and falls after a loss (chart). [1](#source-spae-nationwide-1)

Earlier work on 2000–2012 put the average rise among winners at about 20 points for confidence in one's own vote, against a fall of about 2 points among losers. [2](#source-spae-nationwide-2)

In 2016 Democrats went from 15 points more confident than Republicans before the election to 13 points less confident after it. [3](#source-spae-nationwide-3)
