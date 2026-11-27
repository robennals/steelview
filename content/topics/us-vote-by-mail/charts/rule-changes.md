---
formerly: confidence-and-disputed-results/rule-changes
sources:
  # 9
  - stance: complicates
    quote: >-
      Prior research demonstrates voters’ confidence in elections depends on whether their preferred candidate wins, but does agreement with the electoral rules being used also matter? Leveraging growing procedural polarization in election laws, public opinion data from 2008 to 2024, and a large-scale survey experiment conducted before the 2024 election, I show that agreement with election procedures matters for voter confidence beyond well-established effects related to partisan control and electoral outcomes. Observational and experimental analyses consistently reveal that voters are less likely to express confidence in election results conducted using procedures they oppose. The effects are particularly large for voter identification laws and among Republicans and independents.
    title: '“Procedural Polarization: How Election Rules Shape Voters’ Confidence” (Joshua Clinton, American Political Science Review; abstract)'
    url: https://electionlawblog.org/?p=156060
    publisher: Election Law Blog (Rick Hasen, reproducing the APSR abstract)
    date: '2026-05-11'
  # 10
  - stance: complicates
    quote: |-
      In 2020 state-level voter confidence for Republicans craters at only 26%, but rebounds to 70% in 2022. In contrast, Democratic voters’ confidence shows relatively little movement and is extremely high (94% in 2020 and 85% in 2022) ...

      Among Republicans, 59.1% indicated that SB 202 had increased (greatly or somewhat) their confidence in Georgia elections, as compared to 36.6% of Independents and a much lower 29.1% of Democrats holding this view. Conversely, a 46.8% plurality of Democrats expressed a decrease (greatly or somewhat) in confidence in Georgia elections because of SB 202 ...

      However, we cannot make any definitive statements from a causal standpoint as we are unable to completely rule out competing explanations. For example, it is possible that Republican confidence rebounded in 2022 because of the noted winner’s effect (the fact that the Georgia GOP won all statewide offices with the exception of a U.S. Senate seat). ...

      Overall, only 1.1% of survey respondents reported they encountered an issue while casting their ballot.
    title: 'Gauging the Effects of SB 202 on Voting in Georgia'
    url: https://electionlab.mit.edu/sites/default/files/2024-05/5_sb202-MEDSLReport.pdf
    publisher: MIT Election Data and Science Lab (M.V. Hood III and Seth C. McKee)
    date: '2024-05'
figure:
  kind: quoteComparison
  question: Do election rules change how much voters trust results?
  description: Two pieces of the nearest evidence. No study found tests whether tighter mail rules raise the losing side's confidence.
  quotes:
    - text: voters are less likely to express confidence in election results conducted using procedures they oppose
      speaker: Joshua Clinton
      role: American Political Science Review
      source: 1
    - text: it is possible that Republican confidence rebounded in 2022 because of the noted winner’s effect
      speaker: M.V. Hood III and Seth C. McKee
      role: MIT Election Data and Science Lab
      context: 'On Georgia''s 2021 election law, SB 202'
      date: 2024-05
      source: 2
observationMarks:
  would-restriction-raise-confidence: {rows: ["Joshua Clinton", "M.V. Hood III and Seth C. McKee"]}
  rule-effect-confounded: {rows: ["M.V. Hood III and Seth C. McKee"]}
---
## Observations {#rule-changes--observations-rule-changes}

### No study tests whether restricting mail voting would raise losers' confidence {#rule-changes--would-restriction-raise-confidence}

No study found tests whether tighter mail rules raise the losing side's confidence in results. The nearest evidence points both ways at once.

Clinton finds voters "less likely to express confidence in election results conducted using procedures they oppose", beyond who wins. [1](#source-rule-changes-1) In Georgia, 59.1% of Republicans said the state's 2021 election law, which tightened ID rules for mail ballots, raised their confidence, while a 46.8% plurality of Democrats said it lowered theirs. [2](#source-rule-changes-2)

### A rule's confidence effect is hard to separate from winning {#rule-changes--rule-effect-confounded}

Georgia Republicans' confidence in the statewide count rebounded in 2022, the first general election under that law (SB 202). The authors caution this may be "the noted winner's effect", since the party won almost every statewide office that year. [2](#source-rule-changes-2)
