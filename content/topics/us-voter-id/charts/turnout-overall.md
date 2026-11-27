---
formerly: burdens-of-id-and-citizenship-rules/turnout-overall
sources:
  # 27
  - stance: complicates
    quote: |-
      Using a difference-in-differences design on a 1.6-billion-observations panel dataset, 2008–2018, we find that the laws have no negative effect on registration or turnout, overall or for any group defined by race, gender, age, or party affiliation. These results hold through a large number of specifications. Our most demanding specification controls for state, year, and voter fixed effects, along with state and voter time-varying controls. Based on this specification, we obtain point estimates of -0.1 percentage point for effects both on overall registration and turnout (with 95 percent confidence intervals of [-2.3; 2.1pp] and [-3.0; 2.8pp], respectively), and +1.4pp for the effect on the turnout of non-white voters relative to whites (with a 95 percent confidence interval of [-0.5; 3.2pp]).

      … However, the likelihood that non-white voters were contacted by a campaign increases by 4.7 percentage points, suggesting that parties’ mobilization might have offset modest effects of the laws on the participation of ethnic minorities. Finally, strict ID requirements have no effect on fraud – actual or perceived.
    title: 'Strict ID Laws Don’t Stop Voters: Evidence from a U.S. Nationwide Panel, 2008–2018 (Quarterly Journal of Economics 136(4), 2021)'
    url: https://www.nber.org/papers/w25522
    publisher: National Bureau of Economic Research
    date: '2021-05'
  # 28
  - stance: supports
    quote: |-
      GAO conducted a quasi-experimental analysis to compare voter turnout in Kansas and Tennessee to turnout in the four comparison states that did not have changes in their voter ID requirements from the 2008 to 2012 general elections. In selecting these states from among 14 potential states that modified their ID requirements and 35 potential comparison states, GAO applied criteria to ensure that the states did not have other factors present in their election environments that may have significantly affected turnout.

      … GAO found that turnout among eligible and registered voters declined more in Kansas and Tennessee than it declined in comparison states—by an estimated 1.9 to 2.2 percentage points more in Kansas and 2.2 to 3.2 percentage points more in Tennessee—and the results were consistent across the different data sources and voter populations used in the analysis.
    title: 'Elections: Issues Related to State Voter Identification Laws (GAO-14-634, reissued 27 February 2015)'
    url: https://www.gao.gov/products/gao-14-634
    publisher: U.S. Government Accountability Office
    date: '2014-09'
  # 30
  - stance: complicates
    quote: |-
      Another 10 studies GAO reviewed showed mixed effects of various forms of state voter ID requirements on turnout. All 10 studies examined general elections before 2008, and 1 of the 10 studies also included the 2004 through 2012 general elections. Five of these 10 studies found that ID requirements had no statistically significant effect on turnout; in contrast 4 studies found decreases in turnout and 1 found an increase in turnout that were statistically significant.

      … GAO identified direct costs for these forms of ID in 17 states that require voters to present a photo or government-issued ID at the polls and do not allow voters to affirm their own identities, and found that driver's license direct costs, for example, range from $14.50 to $58.50.
    title: 'Elections: Issues Related to State Voter Identification Laws (GAO-14-634, reissued 27 February 2015)'
    url: https://www.gao.gov/products/gao-14-634
    publisher: U.S. Government Accountability Office
    date: '2014-09'
  # 31
  - stance: complicates
    quote: >-
      GAO's estimates are limited to turnout in the 2012 general election in Kansas and Tennessee and do not apply to other states or time periods. … In comments on draft report excerpts the Kansas, Tennessee, and Arkansas Secretary of State Offices disagreed with GAO's criteria for selecting treatment and comparison states and Kansas and Tennessee questioned the reliability of one dataset used to assess turnout.
    title: 'Elections: Issues Related to State Voter Identification Laws (GAO-14-634, reissued 27 February 2015)'
    url: https://www.gao.gov/products/gao-14-634
    publisher: U.S. Government Accountability Office
    date: '2014-09'
  # 36
  - stance: complicates
    quote: |-
      Only 58% of people were aware of the Voter Authority Certificate and this was similar across England, Scotland, and Wales.

      … 0.08% of people who tried to vote at a polling station in July 2024 were not able to because of the ID requirement

      … At least 0.25% of people who tried to vote at a polling station were initially not issued with a ballot paper because they did not have an accepted form of ID. Around two-thirds of these people returned later in the day with an accepted form of ID and were able to vote. By the close of poll, 0.08% of people who tried to vote in person were not issued with a ballot paper due to the ID requirement. This means around 16,000 people who tried to vote at a polling station were not issued with a ballot paper because they could not show an accepted form of ID.

      … Table 1: Polling station voters who were initially turned away and percentage of those who did not return
      | May 2023 (England) | May 2024* (England and Wales) | July 2024 (Great Britain)
      Initially turned away | 0.7% (37,000) | 0.6% | 0.25% (50,000)
      Turned away and did not return | 0.25% (14,000) | 0.2% | 0.08% (16,000)

      … We found that 4% of the people who said they did not vote gave an unprompted reason that was related to the ID rules.

      … The clearest evidence relates to the lower, C2DE social grade. When prompted, 10% of people who did not vote said that the ID requirement was the reason, with 6% saying that this was because they did not have the required ID. This was higher for C2DE non-voters compared to ABC1 non-voters (8% compared to 3%).
    title: Voter ID at the 2024 UK general election (page last updated 19 August 2025)
    url: https://www.electoralcommission.org.uk/research-reports-and-data/our-reports-and-data-past-elections-and-referendums/voter-id-2024-uk-general-election
    publisher: Electoral Commission
    date: '2024-07-29'
figure:
  kind: estimateRange
  title: Effect of strict ID laws on turnout
  subtitle: 'Percentage points; national panel 2008–2018, and GAO on Kansas and Tennessee'
  description: >-
    The national voter-file panel (all states with strict ID laws, 2008–2018) and GAO's two-state study (2012 general election against 2008), in percentage points. Negative means lower turnout.
  valueLabel: Effect (percentage points)
  itemLabel: Study and measure
  format: {unit: number, decimals: 1, fixed: true}
  intervalLabel: 95% confidence interval (national panel); range across data sources (GAO)
  note: >-
    GAO reports a range across its three data sources rather than a central estimate or a confidence interval, so its rows show the range only.
  estimates:
    - {label: 'National panel: registration', year: 2008–2018, estimate: -0.1, low: -2.3, high: 2.1, source: 1}
    - {label: 'National panel: turnout', year: 2008–2018, estimate: -0.1, low: -3.0, high: 2.8, source: 1}
    - {label: 'GAO: Kansas turnout', year: 2012, low: -2.2, high: -1.9, source: 2}
    - {label: 'GAO: Tennessee turnout', year: 2012, low: -3.2, high: -2.2, source: 2}
observationMarks:
  national-panel-no-turnout-effect: {rows: ["National panel: registration", "National panel: turnout"]}
  burden-without-turnout-effect: {rows: ["National panel: turnout", "GAO: Kansas turnout", "GAO: Tennessee turnout"]}
  gb-turnaways-small: {whole: true}
  gb-non-voters-cite-id: {whole: true}
  no-effect-on-fraud: {rows: ["National panel: registration", "National panel: turnout"]}
  gao-kansas-tennessee: {rows: ["GAO: Kansas turnout", "GAO: Tennessee turnout"]}
movedAnchors:
  observations-great-britain: turnout-overall
---
## Observations {#turnout-overall--observations-turnout-overall}

### The national panel finds no turnout or registration effect from strict ID laws {#turnout-overall--national-panel-no-turnout-effect}

Cantoni and Pons's nationwide panel of 1.6 billion voter-record observations, 2008–2018, found strict ID laws had "no negative effect on registration or turnout, overall or for any group defined by race, gender, age, or party affiliation". [1](#source-turnout-overall-1) It covers ID at the polls, not proof of citizenship at registration or ID numbers on mail ballots.

### The same study finds no effect on fraud, actual or perceived {#turnout-overall--no-effect-on-fraud}

The panel also finds "strict ID requirements have no effect on fraud – actual or perceived". [1](#source-turnout-overall-1)

### GAO estimated turnout fell 2 to 3 points more in Kansas and Tennessee {#turnout-overall--gao-kansas-tennessee}

GAO compared Kansas and Tennessee, which tightened their ID rules for the 2012 general election, with four states that did not, and found turnout fell more in both. [2](#source-turnout-overall-2) GAO says the estimates do not apply to other states or years; the two states' election offices disputed its comparison states and one dataset. [4](#source-turnout-overall-4)

Of the ten earlier studies GAO reviewed, five found no significant turnout effect, four a decrease and one an increase. [3](#source-turnout-overall-3)

### The national study's interval does not rule out drops like those GAO found in Kansas and Tennessee {#turnout-overall--burden-without-turnout-effect}

GAO's Kansas range lies inside the national study's 95 percent confidence interval for the average effect, and its Tennessee range overlaps it. [1](#source-turnout-overall-1) [2](#source-turnout-overall-2) The national study rules out large average effects, not effects of that size in particular states or elections.

Neither measures burden directly. The blocked applicants, rejected ballots and people without ID in this report met an obstacle; turnout studies measure whether the total number voting changed.

## Subtleties {#turnout-overall--subtleties-turnout-overall}

### Great Britain's turnaways were small and fell at each election {#turnout-overall--gb-turnaways-small}

The chart is in [the report on ID rules](#chart-gb-turnaways/chart-gb-turnaway-share). The share first turned away and the share who did not come back both fell at each round; at the July 2024 general election those who did not return came to about 16,000 people. [5](#source-turnout-overall-5) About two-thirds of those first turned away in 2024 came back with ID and voted. [5](#source-turnout-overall-5) A free Voter Authority Certificate is available to people without accepted ID; 58% knew of it in 2024. [5](#source-turnout-overall-5)

### Some British non-voters say the ID rule kept them away {#turnout-overall--gb-non-voters-cite-id}

Around 4% of people who did not vote in 2024 gave an unprompted reason related to the ID rules, and non-voters in lower social grades were more likely to say they lacked the required ID. [5](#source-turnout-overall-5) This is the closest published measure of deterrence beyond those turned away at the door; no US equivalent was found.
