---
formerly: mail-voting-use-and-effects/effect-estimates
sources:
  # 13
  - stance: supports
    quote: >-
      Thirty-seven percent of Democrats reported voting by mail, compared to 24% of Republicans. ... In 2020, the partisan gap in voting by mail opened wide. In 2022, and then again in 2024, the gap closed somewhat, although this was primarily due to Democrats pulling back in the use of voting by mail rather than Republicans increasing their usage.
    title: 'How We Voted in 2024 (Survey of the Performance of American Elections)'
    url: https://electionlab.mit.edu/sites/default/files/2025-07/HowWeVotedIn2024.pdf
    publisher: MIT Election Data + Science Lab
    date: '2025-07'
  # 15
  - stance: supports
    quote: >-
      Looking across the columns, we see a stable estimate showing that VBM causes around a 2% increase (estimates range from 2.1 to 2.2%) in the share of the citizen voting-age population that turns out to vote.
    title: 'Universal vote-by-mail has no impact on partisan turnout or vote share (PNAS 117(25):14052–14056)'
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7322007/
    publisher: Proceedings of the National Academy of Sciences (Thompson, Wu, Yoder and Hall)
    date: '2020-06-09'
  # 16
  - stance: supports
    quote: >-
      In this specification, we estimate that the Democratic turnout share increases by 0.7% as a result of VBM. ... The inclusion of these trends attenuates the estimates dramatically, to only 0.1%, while also shrinking the standard errors. In the latter two specifications, which are our most precise specifications, even the upper bound of the 95% CI is only about 0.3%, a very small effect.
    title: 'Universal vote-by-mail has no impact on partisan turnout or vote share (PNAS 117(25):14052–14056)'
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7322007/
    publisher: Proceedings of the National Academy of Sciences (Thompson, Wu, Yoder and Hall)
    date: '2020-06-09'
  # 17
  - stance: supports
    quote: >-
      While the standard errors on these estimates are larger than the standard errors on the turnout share estimates, they continue to suggest modest or null effects, and they are nowhere near the magnitude necessary to represent a major, permanent electoral shift toward the Democratic party.
    title: 'Universal vote-by-mail has no impact on partisan turnout or vote share (PNAS 117(25):14052–14056)'
    url: https://pmc.ncbi.nlm.nih.gov/articles/PMC7322007/
    publisher: Proceedings of the National Academy of Sciences (Thompson, Wu, Yoder and Hall)
    date: '2020-06-09'
  # 18
  - stance: supports
    quote: |-
      Focusing on natural experiments in Texas and Indiana, we find that 65-year-olds turned out at nearly the same rate as 64-year-olds, despite the fact that only 65-year-olds could vote absentee without an excuse. Being just old enough to vote no-excuse absentee did not substantially increase Democratic turnout relative to Republican turnout. Voter interest appeared to be more important in driving turnout across vote modes, neutralizing the electoral impact of Democrats voting by mail at higher rates during the historic pandemic. ...

      In the first column, we see that the estimated increase in turnout for 65-year-olds, who are eligible to vote absentee without an excuse in Texas, is 0.02 percentage points—i.e., 2 basis points. The upper bound of the 95% confidence interval (with robust standard errors) for this effect is 0.26 percentage points.
    title: 'How Did Absentee Voting Affect the 2020 U.S. Election? (Yoder, Handan-Nader, Myers, Nowacki, Thompson, Wu, Yorgason and Hall)'
    url: https://dthompson.scholar.ss.ucla.edu/wp-content/uploads/sites/19/2021/07/Yoder_et_al_VBM_TX_IN_short.pdf
    publisher: Stanford Democracy and Polarization Lab (working paper)
    date: '2021-06-25'
  # 19
  - stance: complicates
    quote: >-
      While rates of absentee voting increased by approximately 9.5 percentage points in Texas and 5.3 percentage points in Indiana, rates of early in person voting decreased by roughly 8.8 percentage points in Texas and 3.4 percentage points in Indiana
    title: 'How Did Absentee Voting Affect the 2020 U.S. Election? (Yoder, Handan-Nader, Myers, Nowacki, Thompson, Wu, Yorgason and Hall)'
    url: https://dthompson.scholar.ss.ucla.edu/wp-content/uploads/sites/19/2021/07/Yoder_et_al_VBM_TX_IN_short.pdf
    publisher: Stanford Democracy and Polarization Lab (working paper)
    date: '2021-06-25'
figure:
  kind: estimateRange
  title: 'Effects of mail-voting rules'
  subtitle: 'Percentage points of turnout and party share, from two studies'
  description: >-
    Estimates from two studies, in percentage points, against no effect: universal mail ballots in California, Utah and Washington counties, 1996–2018, and no-excuse eligibility at age 65 in Texas in 2020.
  valueLabel: 'Estimated effect, percentage points'
  format: {unit: number, decimals: 2}
  intervalLabel: Range across the study's models, or upper 95% confidence bound
  nullValue: 0
  nullLabel: No effect
  note: >-
    Universal mail on turnout is a share of the citizen voting-age population; the paper gives confidence ranges for it, which are not quoted here. Universal mail on the Democratic share of turnout is 0.1 points in the specifications with trends (0.7 in the simplest model; California and Utah only). For the last two estimates only the upper 95% bound is quoted, so each is drawn as its central estimate with a short dashed tail up to that bound, and the table's Includes column reads "—": without a lower bound, the figures cannot say whether the interval includes no effect.
  estimates:
    - {label: 'Universal mail ballots: turnout', year: '1996–2018', low: 2.1, high: 2.2, asPublished: 2.1 to 2.2%, note: "Range across the study's specifications, not a confidence interval.", source: 2}
    - {label: 'Universal mail ballots: Democratic share', year: '1996–2018', estimate: 0.1, high: 0.3, asPublished: only 0.1%, note: 'Democratic share of turnout. Upper bound of the 95% confidence interval, "only about 0.3%".', source: 3}
    - {label: 'No-excuse eligibility at 65: turnout', year: 'Texas 2020', estimate: 0.02, high: 0.26, note: Upper bound of the 95% confidence interval., source: 5}
observationMarks:
  universal-mail-raised-turnout-modestly: {rows: ["Universal mail ballots: turnout"]}
  no-partisan-tilt: {rows: ["Universal mail ballots: Democratic share"]}
  eligibility-shifted-method: {rows: ["No-excuse eligibility at 65: turnout"]}
  studies-predate-split: {rows: ["Universal mail ballots: turnout", "Universal mail ballots: Democratic share"]}
---
## Observations {#effect-estimates--observations-effect-estimates}

### Sending every voter a ballot raised turnout by about two points {#effect-estimates--universal-mail-raised-turnout-modestly}

As California, Utah and Washington counties switched to universal mail ballots between 1996 and 2018, turnout rose by about 2 points of the citizen voting-age population (chart). [2](#source-effect-estimates-2) That is a real but small effect, and it comes from years before mail voting split by party.

### Universal mail moved the Democratic share of turnout by only 0.1 points {#effect-estimates--no-partisan-tilt}

The same study found universal mail raised the Democratic share of turnout by only 0.1 points with trends included, with an upper bound of "only about 0.3%". [3](#source-effect-estimates-3) Vote-share effects were "modest or null". [4](#source-effect-estimates-4)

In Texas and Indiana in 2020, being old enough for no-excuse mail voting "did not substantially increase Democratic turnout relative to Republican turnout". [5](#source-effect-estimates-5)

### No-excuse eligibility in 2020 changed how people voted, not whether {#effect-estimates--eligibility-shifted-method}

Texans who had just become old enough to vote by mail without an excuse turned out at almost the same rate as those a year younger (chart). [5](#source-effect-estimates-5) They voted by mail more and early in person less. [6](#source-effect-estimates-6)

## Subtleties {#effect-estimates--subtleties-effect-estimates}

### The effect studies predate the party split in mail voting {#effect-estimates--studies-predate-split}

The universal-mail study ends in 2018, and the no-excuse study covers one election. [2](#source-effect-estimates-2) [5](#source-effect-estimates-5) Since 2020, Democrats have used mail far more than Republicans. [1](#source-effect-estimates-1) Whether a rule change now would shift party shares is not measured by either study.
