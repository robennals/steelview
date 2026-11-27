---
formerly: opinion-and-confidence-in-elections/id-and-confidence-studies
sources:
  # 18
  - stance: supports
    quote: |-
      In contrast to the findings of previous studies, strict voter ID requirements are shown to have a substantively large and statistically significant impact on the probability that citizens express confidence (and especially high confidence) in the integrity of elections.

      ... strict voter ID increases the probability that an individual indicates high confidence by 14 percentage points, which is a 25% increase relative to the mean

      ... Rather it appears that employing a direct measure of confidence in the integrity of elections from the CES and examining a longer time-period than Cantoni and Pons (2021) is what matters more for the novel support for strict voter ID requirements presented here.

      ... Finally, an important limitation of this study is that the number of states that have adopted (or removed) strict voter ID requirements during the study period is limited.
    title: 'Does Voter ID Improve Public Confidence in the Integrity of Elections? (Working Paper 2518)'
    url: https://ideas.repec.org/p/umc/wpaper/2518.html
    publisher: 'Jeffrey Milyo, Department of Economics, University of Missouri'
    date: '2025'
  # 19
  - stance: contests
    quote: >-
      We demonstrate once again, but with the benefit of new survey data, that people who live in states with voter identification laws do not have greater confidence in elections or perceive lower rates of voter impersonation fraud. ... We note, however, that strong majorities continue to support such laws, even though a large share of the population remains unaware of the existence of voter identification requirements.
    title: 'Revisiting Public Opinion on Voter Identification and Voter Fraud in an Era of Increasing Partisan Polarization'
    url: https://www.stanfordlawreview.org/print/article/revisiting-public-opinion-on-voter-identification-and-voter-fraud-in-an-era-of-increasing-partisan-polarization/
    publisher: 'Stanford Law Review, vol. 68, no. 6 (Charles Stewart III, Stephen Ansolabehere and Nathaniel Persily)'
    date: '2016-08'
  # 20
  - stance: contests
    quote: >-
      Using a difference-in-differences design on a 1.6-billion-observations panel dataset, 2008–2018, we find that the laws have no negative effect on registration or turnout, overall or for any group defined by race, gender, age, or party affiliation. ... Finally, strict ID requirements have no effect on fraud – actual or perceived.
    title: 'Strict ID Laws Don’t Stop Voters: Evidence from a U.S. Nationwide Panel, 2008–2018 (NBER Working Paper 25522; Quarterly Journal of Economics 136(4), 2021)'
    url: https://www.nber.org/papers/w25522
    publisher: National Bureau of Economic Research (Enrico Cantoni and Vincent Pons)
    date: '2019-02'
  # 21
  - stance: complicates
    quote: >-
      Prior research demonstrates voters’ confidence in elections depends on whether their preferred candidate wins, but does agreement with the electoral rules being used also matter? Leveraging growing procedural polarization in election laws, public opinion data from 2008 to 2024, and a large-scale survey experiment conducted before the 2024 election, I show that agreement with election procedures matters for voter confidence beyond well-established effects related to partisan control and electoral outcomes. Observational and experimental analyses consistently reveal that voters are less likely to express confidence in election results conducted using procedures they oppose. The effects are particularly large for voter identification laws and among Republicans and independents.
    title: '“Procedural Polarization: How Election Rules Shape Voters’ Confidence” (Joshua Clinton, American Political Science Review; abstract)'
    url: https://electionlawblog.org/?p=156060
    publisher: Election Law Blog (Rick Hasen, reproducing the APSR abstract)
    date: '2026-05-11'
figure:
  kind: dataTable
  title: Studies of ID rules and confidence
  subtitle: 'Four US studies, using different measures and periods'

  description: 'Four studies of whether ID rules themselves move confidence, rather than who wins. They use different measures and periods, and their results differ.'
  caption: 'One card per study'
  layout: cards
  leadColumn: finding
  columns:
    - {key: study, label: 'Study', rowHeader: true}
    - {key: design, label: 'Data and design', sortable: false}
    - {key: measure, label: 'Confidence measure', sortable: false}
    - {key: finding, label: 'Finding', sortable: false}
  rows:
    - study: 'Stewart, Ansolabehere and Persily (2016)'
      design: 'National surveys; residents of ID and non-ID states compared'
      measure: 'Confidence in elections; perceived impersonation'
      finding: {value: 'No greater confidence in ID states', sources: [2]}
    - study: 'Cantoni and Pons (2019; QJE 2021)'
      design: '1.6 billion voter-file observations, 2008–2018; difference-in-differences'
      measure: 'Perceived fraud'
      finding: {value: '"no effect on fraud – actual or perceived"', sources: [3]}
    - study: 'Milyo (2025, working paper)'
      design: 'Cooperative Election Study module, 2008–2022; within-state change in strict ID law, with party controls'
      measure: 'Confidence in the honesty and integrity of state elections'
      finding: {value: 'High confidence up 14 percentage points', sources: [1]}
    - study: 'Clinton (APSR)'
      design: 'Opinion data 2008–2024 and a 2024 survey experiment'
      measure: 'Confidence in results'
      finding: {value: 'Voters trust results less under procedures they oppose; effects largest for voter ID', sources: [4]}
observationMarks:
  studies-find-no-effect: {rows: ["Stewart, Ansolabehere and Persily (2016)", "Cantoni and Pons (2019; QJE 2021)"]}
  milyo-finds-effect: {rows: ["Milyo (2025, working paper)"]}
  procedures-they-oppose: {rows: ["Clinton (APSR)"]}
  studies-disagree: {rows: ["Stewart, Ansolabehere and Persily (2016)", "Cantoni and Pons (2019; QJE 2021)", "Milyo (2025, working paper)"]}
---
## Observations {#id-and-confidence-studies--observations-id-and-confidence-studies}

### One study finds strict ID raises confidence {#id-and-confidence-studies--milyo-finds-effect}

Milyo finds that adopting strict ID raised the probability of high confidence by 14 percentage points, "a 25% increase relative to the mean", using a direct question about the honesty and integrity of state elections and controlling for party. [1](#source-id-and-confidence-studies-1)

He notes as "an important limitation" that few states adopted or removed strict ID in the period. [1](#source-id-and-confidence-studies-1)

### Two national studies find no gain from ID laws in confidence or perceived fraud {#id-and-confidence-studies--studies-find-no-effect}

Stewart, Ansolabehere and Persily find that people in states with ID laws "do not have greater confidence in elections or perceive lower rates of voter impersonation fraud", and that many people do not know whether their state has such a law. [2](#source-id-and-confidence-studies-2)

Cantoni and Pons find strict ID has "no effect on fraud – actual or perceived", alongside no effect on turnout. [3](#source-id-and-confidence-studies-3) Milyo attributes his different result to the direct confidence measure and longer period, not to his party controls. [1](#source-id-and-confidence-studies-1)

### Voters trust results less under rules they oppose, especially voter ID {#id-and-confidence-studies--procedures-they-oppose}

Clinton finds voters "less likely to express confidence in election results conducted using procedures they oppose", beyond the effects of partisan control and outcomes, with "particularly large" effects for voter ID laws and among Republicans and independents. [4](#source-id-and-confidence-studies-4)

This fits the Georgia pattern. It suggests a rule raises confidence among its supporters and lowers it among its opponents, so its net effect on confidence depends on how widely it is supported.

### Studies disagree on whether strict ID raises confidence {#id-and-confidence-studies--studies-disagree}

Two national studies find no gain, and a third finds a rise of 14 percentage points in high confidence. They use different measures and periods. [1](#source-id-and-confidence-studies-1) [2](#source-id-and-confidence-studies-2) [3](#source-id-and-confidence-studies-3)
