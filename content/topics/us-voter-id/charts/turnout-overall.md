---
formerly: burdens-of-id-and-citizenship-rules/turnout-overall
sources:
  # 27
  - nber-2021-strict-id-no-turnout-effect
  - gao-2014-id-laws-cut-turnout-kansas-tennessee
  - gao-2014-ten-studies-mixed-effects
  - gao-2014-estimates-limited-states-disagree
  - electoral-commission-2024-58-percent-knew-certificate
figure:
  kind: estimateRange
  title: Effect of strict ID laws on turnout
  subtitle: 'Percentage points; national panel 2008–2018, and GAO on Kansas and Tennessee'
  description: >-
    The national voter-file panel (all states with strict ID laws, 2008–2018) and GAO's two-state study (2012 general election against 2008), in percentage points. Negative means lower turnout.
  valueLabel: Effect (percentage points)
  itemLabel: Study and measure
  format: {unit: number, decimals: 1, fixed: true}
  unit: points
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
