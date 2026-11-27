---
formerly: opinion-and-confidence-in-elections/georgia-confidence
sources:
  # 17
  - stance: complicates
    quote: |-
      There were few reports of issues with voting during the 2022 midterm and this is reflected in the results of our survey. Overall, only 1.1% of survey respondents reported they encountered an issue while casting their ballot.

      ... In 2020 state-level voter confidence for Republicans craters at only 26%, but rebounds to 70% in 2022. In contrast, Democratic voters’ confidence shows relatively little movement and is extremely high (94% in 2020 and 85% in 2022)

      ... As expected, there are also some notable partisan differences relating to opinions on SB 202. Among Republicans, 59.1% indicated that SB 202 had increased (greatly or somewhat) their confidence in Georgia elections, as compared to 36.6% of Independents and a much lower 29.1% of Democrats holding this view. Conversely, a 46.8% plurality of Democrats expressed a decrease (greatly or somewhat) in confidence in Georgia elections because of SB 202

      ... However, we cannot make any definitive statements from a causal standpoint as we are unable to completely rule out competing explanations. For example, it is possible that Republican confidence rebounded in 2022 because of the noted winner’s effect (the fact that the Georgia GOP won all statewide offices with the exception of a U.S. Senate seat).
    title: 'Gauging the Effects of SB 202 on Voting in Georgia'
    url: https://electionlab.mit.edu/sites/default/files/2024-05/5_sb202-MEDSLReport.pdf
    publisher: MIT Election Data and Science Lab (M.V. Hood III and Seth C. McKee)
    date: '2024-05'
series:
  title: 'Georgia: confidence in the statewide count'
  subtitle: 'Vote counted as intended, by party, 2020–2022'
  description: >-
    Share of Georgia voters very or somewhat confident, in surveys after the 2020 election, in 2021, and after the 2022 midterm, the first general election under SB 202.
  periodLabel: 'Survey wave'
  coverage:
    from: '2020'
    to: '2022'
    note: 'All three waves in Hood and McKee''s Figure 1. Independents are also charted in the source but their labels cannot be matched to years unambiguously, so they are omitted.'
  events:
    - period: '2021'
      label: 'Georgia SB 202 enacted'
      note: 'Tightened ID rules for mail ballots.'
      source: 1
  source:
    stance: complicates
    quote: >-
      Figure 1. State-Level Voter Confidence in Georgia, 2020-2022 ... In 2020 state-level voter confidence for Republicans craters at only 26%, but rebounds to 70% in 2022.
    title: 'Gauging the Effects of SB 202 on Voting in Georgia, Figure 1'
    url: https://electionlab.mit.edu/sites/default/files/2024-05/5_sb202-MEDSLReport.pdf
    publisher: MIT Election Data and Science Lab (M.V. Hood III and Seth C. McKee)
    date: '2024-05'
  readings:
    - id: georgia-statewide-count
      label: 'Confident in the statewide count'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: Democrats
          points: [{period: '2020', value: 94}, {period: '2021', value: 97}, {period: '2022', value: 85}]
        - name: Republicans
          points: [{period: '2020', value: 26}, {period: '2021', value: 28}, {period: '2022', value: 70}]
observationMarks:
  georgia-rebound: {lines: ["Republicans", "Democrats"], from: "2020", to: "2022"}
---
## Observations {#georgia-confidence--observations-georgia-statewide-count}

### Georgia's confidence rebound came on the side that won {#georgia-confidence--georgia-rebound}

Republican confidence in Georgia's statewide count rebounded in 2022, the first general election under SB 202 (marked under the chart), while Democratic confidence dipped. [1](#source-georgia-confidence-1)

The authors caution that the rebound may reflect "the noted winner's effect", since the Georgia GOP won every statewide office except a Senate seat in 2022. [1](#source-georgia-confidence-1) Voting itself went smoothly: 1.1% of respondents reported a problem casting a ballot. [1](#source-georgia-confidence-1)
