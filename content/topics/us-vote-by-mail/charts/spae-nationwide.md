---
formerly: confidence-and-disputed-results/spae-nationwide
sources:
  # 3
  - stance: supports
    quote: |-
      More than half of Americans have consistently expressed confidence in the accuracy of elections throughout Gallup's trend since 2004, but confidence was highest leading up to the 2004 presidential and 2006 midterm elections. ...

      Democrats More Than Twice as Confident as Republicans in Election Accuracy

      In most election years since 2004, Gallup has found that Americans who self-identify with the political party of the incumbent president have expressed greater confidence in election accuracy -- with two exceptions, 2008 and 2020. In October 2008, during the global economic crisis, Republicans' and Democrats' confidence in the accuracy of that year's presidential election each fell to 57% ...

      In 2020, amid then-President Donald Trump's public questioning of the validity of mail voting in the upcoming election, Republicans' confidence in voting integrity dropped to a new low of 44%, while Democrats' confidence remained high, slightly higher (76%) than in the previous election year. The current 45 percentage points that separate Republicans' (40%) and Democrats' (85%) confidence represents the largest gap Gallup has recorded on this measure since 2004.
    title: 'Confidence in Election Integrity Hides Deep Partisan Divide'
    url: https://news.gallup.com/poll/404675/confidence-election-integrity-hides-deep-partisan-divide.aspx
    publisher: Gallup
    date: '2022-11-04'
  # 5
  - stance: supports
    quote: |-
      During presidential election years, the nationwide confidence measure particularly reflects the well-known winner-loser effect, where supporters of the presidential winner experience a rise in confidence while supporters of the loser see a decline. In 2016, 80% of Republicans stated they were very or somewhat confident that votes across the country were counted as intended (nationwide confidence), compared to 69% of Democrats. ...

      The partisan gap in confidence narrowed considerably.
      - In 2024, 88% of Republicans and 79% of Democrats expressed confidence in the nationwide vote count, compared to 22% and 93% in 2020, respectively.
      - In 2024, 90% of Republicans and 91% of Democrats expressed confidence in the accuracy of their state’s vote count, compared to 63% and 95%, respectively, in 2020. ...

      Since 2008, support among Republicans has steadily increased to the point where it is nearly unanimously favored by Republican respondents (92.4% support in 2024). Support among Democrats weakened in the early years covered by the data but has rebounded in recent years.
    title: 'How We Voted in 2024'
    url: https://electionlab.mit.edu/sites/default/files/2025-07/HowWeVotedIn2024.pdf
    publisher: MIT Election Data and Science Lab
    date: '2025-07'
  # 6
  - stance: supports
    quote: |-
      Using approximately 30 national surveys over the past decade, we find a consistent relationship between voting for the winner and confidence in election administration. This confidence varies as a function of question wording and electoral context. ...

      Across the decade, aggregate confidence in the country's vote declined about 30 percentage points. However, this overall decline is due almost entirely to a forty-point decline among Republicans during this period. ...

      among those who voted for the winning candidate, confidence in one's own vote increases by about 20 percentage points after an election. Among those who voted for the loser, confidence declines slightly, by about 2 percentage points.
    title: 'Partisanship and Voter Confidence, 2000–2012 (VTP Working Paper #125)'
    url: https://www.vote.caltech.edu/documents/16/WP_125.pdf
    publisher: Caltech/MIT Voting Technology Project
    date: '2014-06-01'
  # 7
  - stance: complicates
    quote: |-
      For the past two decades, Americans have consistently exhibited a “winner’s effect” in judging whether votes were counted fairly in elections. The 2018 election broke that pattern. ...

      Good electoral news for Republicans was followed by a 14-point increase in Republican confidence and a slight decrease in confidence among Democrats. In 2016, the even-more-dramatic electoral results produced an even greater shift in partisan confidence. One month before the election, Democrats were more confident by a margin of 15 points. Right after the election, Democrats were less confident, by 13 points.
    title: 'Voter Confidence in the 2018 Election: So Long to the Winner’s Effect?'
    url: https://electionupdates.caltech.edu/?p=6578
    publisher: Election Updates (Charles Stewart III, MIT)
    date: '2018-12-19'
  # 8
  - stance: supports
    quote: >-
      Second, literature on voter confidence has established a “winner effect”—voters who cast ballots for winners are more likely than voters on the losing side to believe their vote was counted correctly. ... In this paper, we find that the “winner” effect mitigates the effects from strong pre-election cues from elites.
    title: 'It’s Largely a Rigged System: Voter Confidence and the Winner Effect in 2016 (Political Research Quarterly)'
    url: https://isps.yale.edu/resource/its-largely-a-rigged-system-voter-confidence-and-the-winner-effect-in-2016
    publisher: Yale Institution for Social and Policy Studies (Betsy Sinclair, Steven S. Smith and Patrick D. Tucker)
    date: '2018-04-21'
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
