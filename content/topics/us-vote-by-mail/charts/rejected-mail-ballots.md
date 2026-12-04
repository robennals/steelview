---
formerly: mail-ballot-rejection-and-signature-checks/series
sources:
  - eac-2025-all-mail-states-rejection-no-different
  - eac-2025-signature-mismatch-top-rejection-reason
  - eac-2025-mail-ballots-cured-2024
  - eac-2023-other-top-rejection-reason-2022
  - eac-2021-mail-rejection-rate-and-reasons-2020
  - eac-2019-mail-rejection-reasons-2018
  - eac-2017-absentee-rejection-reasons-2016-with-other
  - eac-2015-absentee-rejection-reasons-2014
  - eac-2013-absentee-rejection-reasons-2012
  - mit-election-lab-2026-mail-rejections-share-of-votes
  - nh-district-court-2018-signature-matching-flawed
  - fifth-circuit-2020-texas-signature-checks-stay
  - pa-supreme-court-2020-no-signature-match-rejections
  - georgia-sos-2020-cobb-signature-audit
series:
  title: 'Rejected mail ballots'
  subtitle: 'Share of returned mail ballots rejected, and why, 2012–2024'
  description: >-
    The share of returned mail (before 2016, absentee) ballots that states rejected in each November general election, and the share of those rejections given each of the three most common listed reasons, as reported to the federal Election Administration and Voting Survey.
  periodLabel: November general election
  coverage:
    from: '2012'
    to: '2024'
    note: >-
      The survey began in 2004. The 2012 and 2014 reports are the earliest retrieved: older reports are no longer linked from the EAC's site and their previous addresses return errors, so 2004–2010 are listed under data still needed. 2024 is the latest release; 2026 data are due in 2027.
  breaks:
    - period: '2016'
      label: Absentee ballots as each state defined them, then mail ballots
      note: >-
        The 2012 and 2014 reports count "absentee" ballots, and the 2014 report notes that "States vary in whether they consider vote-by-mail ballots to be absentee ballots". Some states counted in-person early votes as absentee: the 2012 report gives Georgia an absentee voting rate of 48.8%. From 2016 the survey separates by-mail from in-person early voting. The 2012 and 2014 "Lack of valid signature" category is shown on the missing-signature line.
    - period: '2022'
      label: Signature reason widened to "non-matching or incomplete"
      note: >-
        From 2022 the survey's signature reason reads "non-matching or incomplete signature", and the questionnaire items were renumbered (C4 to C9).
  events:
    - period: '2018-08'
      label: 'New Hampshire: rejection without notice ruled unconstitutional'
      note: 'A federal court held that rejecting mail ballots for a signature mismatch without notice or a chance to respond violated due process.'
      source: 11
    - period: '2020-10'
      label: 'Fifth Circuit lets Texas reject without notice-and-cure'
      note: 'The appeals court stayed an order requiring Texas to notify voters of a mismatch before rejecting their ballot.'
      source: 12
    - period: '2020-10'
      label: 'Pennsylvania: no rejection on signature comparison'
      note: 'The state supreme court held that the Election Code does not let county boards reject mail ballots on a signature comparison.'
      source: 13
  source: eac-2023-mail-rate-definitions
  readings:
    - id: rejection-rate
      label: Share of returned mail ballots rejected
      unit: percent
      valueLabel: Rejected, % of returned mail ballots
      note: >-
        Each point is the national rejection rate printed in that cycle's report: 2012 and 2014 as a share of absentee ballots submitted for counting [10, 9]; 2016 from Table 1 [8]; 2018 [7]; 2020 [6]; 2022 [5]; 2024 [1]. National rates use only states that reported both rejected and returned ballots (casewise deletion). A second denominator, all votes cast, gives a much smaller share: MIT's Elections Performance Index puts rejected mail ballots at 0.34% of all votes in both 2020 and 2024 [11].
      lines:
        - name: United States
          points: [{period: '2012', value: 0.9}, {period: '2014', value: 1.4}, {period: '2016', value: 1.0}, {period: '2018', value: 1.4}, {period: '2020', value: 0.8}, {period: '2022', value: 1.5}, {period: '2024', value: 1.2}]
    - id: rejection-reasons
      label: Share of rejections, by listed reason
      unit: percent
      valueLabel: '% of rejected mail ballots'
      note: >-
        Values are each report's own table of rejection reasons: 2012 "Top Reasons for Rejecting Absentee Ballots" [10]; 2014 Exhibit 5 [9]; 2016 Table 1 [8]; 2018 Table 1 [7]; 2020 Table 2 [6]; 2022 Table 1 [5]; 2024 Table 1 [2]. Each reason's share is calculated only over states that reported that reason, so shares do not add to 100% and are not shares of one fixed total. The large "other" category (14.8% to 34.9% where reported; not listed in 2012 or 2014) is not drawn; the 2022 report says about a quarter of its "other" rejections were "All Signature Issues".
      lines:
        - name: Non-matching signature
          points: [{period: '2012', value: 17.6}, {period: '2014', value: 15.7}, {period: '2016', value: 27.5}, {period: '2018', value: 15.8}, {period: '2020', value: 32.8}, {period: '2022', value: 26.9}, {period: '2024', value: 40.7}]
        - name: Missing voter signature
          points: [{period: '2012', value: 17.3}, {period: '2014', value: 16.2}, {period: '2016', value: 20.0}, {period: '2018', value: 13.0}, {period: '2020', value: 12.1}, {period: '2022', value: 9.8}, {period: '2024', value: 10}]
        - name: Arrived after the deadline
          points: [{period: '2012', value: 32.1}, {period: '2014', value: 29.3}, {period: '2016', value: 23.1}, {period: '2018', value: 26.9}, {period: '2020', value: 12.1}, {period: '2022', value: 23.1}, {period: '2024', value: 17.8}]
observationMarks:
  rejection-about-one-percent: {lines: ["United States"]}
  signatures-largest-reason: {lines: ["Non-matching signature", "Missing voter signature", "Arrived after the deadline"], at: "2024"}
  rejections-against-all-votes: {lines: ["United States"], at: "2024"}
  missing-signatures-smaller-share: {lines: ["Missing voter signature"], from: "2016", to: "2024"}
  late-arrival-a-leading-reason: {lines: ["Arrived after the deadline"], at: "2024"}
  no-in-person-equivalent: {lines: ["United States"]}
  signature-share-reporting: {lines: ["Non-matching signature"]}
  rejected-is-not-fraud: {lines: ["United States"]}
derivedFigures:
  - method: ratio-percent
    figure: 54.2%
    numerator: 317191
    denominator: 585457
    decimals: 1
---
## Observations {#rejected-mail-ballots--observations-rejection-rate}

### About one returned mail ballot in a hundred is rejected {#rejected-mail-ballots--rejection-about-one-percent}

Since 2012 the national rate has stayed between 0.8% and 1.5% of returned ballots. [9](#source-rejected-mail-ballots-9) [5](#source-rejected-mail-ballots-5) [4](#source-rejected-mail-ballots-4) Even though twice as many mail ballots were sent out in 2020 as four years earlier, the EAC found no significant change from 2016 to 2020 or across the three elections from 2020 to 2024. [5](#source-rejected-mail-ballots-5) [1](#source-rejected-mail-ballots-1)

### In 2024 that was 584,463 ballots, or 0.34% of all votes cast {#rejected-mail-ballots--rejections-against-all-votes}

The same rejections look large as a count and small against all votes cast, since most voters did not vote by mail. [1](#source-rejected-mail-ballots-1) [10](#source-rejected-mail-ballots-10) Which denominator is quoted changes the impression, so both are given here.

## Subtleties {#rejected-mail-ballots--subtleties-rejection-rate}

### In-person votes have no matching rejection rate {#rejected-mail-ballots--no-in-person-equivalent}

A ballot cast at a polling place is checked before the voter votes, not afterwards, so the survey has no in-person rate to set beside these. Its nearest counterpart, provisional ballots, is cast only when a voter's registration or eligibility is already in doubt, so it is a different group. [1](#source-rejected-mail-ballots-1)

### A rejected ballot is not a fraudulent ballot, and a counted one is not proven genuine {#rejected-mail-ballots--rejected-is-not-fraud}

Rejection records a failed procedural check, such as lateness or a signature that does not match, not a finding about who filled in the ballot. [2](#source-rejected-mail-ballots-2) Detected problems are also a floor: Cobb's spouse-signed envelope shows that checks miss some. [14](#source-rejected-mail-ballots-14)

## Observations {#rejected-mail-ballots--observations-rejection-reasons}

### Signature problems are now the most common listed reason {#rejected-mail-ballots--signatures-largest-reason}

A non-matching signature was the most common listed reason in four of the five elections from 2016 to 2024, and reached 40.7% of rejections in 2024. [7](#source-rejected-mail-ballots-7) [5](#source-rejected-mail-ballots-5) [4](#source-rejected-mail-ballots-4) [2](#source-rejected-mail-ballots-2) Late arrival led in 2012 and 2014 and again in 2018. [9](#source-rejected-mail-ballots-9) [8](#source-rejected-mail-ballots-8) [6](#source-rejected-mail-ballots-6)

### Missing signatures have become a smaller share {#rejected-mail-ballots--missing-signatures-smaller-share}

Envelopes with no signature were about a fifth of rejections in 2016 and about a tenth in 2022 and 2024. [7](#source-rejected-mail-ballots-7) [4](#source-rejected-mail-ballots-4) [2](#source-rejected-mail-ballots-2)

### Ballots arriving after the deadline remain a leading reason {#rejected-mail-ballots--late-arrival-a-leading-reason}

Late arrival was the third-largest reason in 2024, behind signatures and "other". [2](#source-rejected-mail-ballots-2) How many late ballots states count depends on their receipt deadlines, which a separate report covers.

## Subtleties {#rejected-mail-ballots--subtleties-rejection-reasons}

### Part of the swing in the signature share is how states report {#rejected-mail-ballots--signature-share-reporting}

Each reason's share is worked out only over states that reported it, so shares do not add to 100% and can move when different states report. [2](#source-rejected-mail-ballots-2)

Much of the remainder sits in "other". In 2022 about a quarter of "other" rejections were "All Signature Issues", and in 2024 Oregon put almost all its rejections under "other". [4](#source-rejected-mail-ballots-4) [2](#source-rejected-mail-ballots-2) The true signature share is probably higher than charted in some years, by an unknown amount.

## More {#rejected-mail-ballots--more-rejection-rate}

Figures are for November general elections, from the federal Election Administration and Voting Survey (EAVS) unless stated. A rejected ballot is a returned ballot that was not counted because it failed a check: it arrived late, was unsigned, its signature did not match, or similar.

### About this report's data {#rejected-mail-ballots--about}

**National series.** Each point is the rate the EAC printed in that cycle's report, as a share of ballots returned (for 2012 and 2014, "submitted for counting"). The EAC calculates national rates only over states that reported both numbers, so the rates are not simply the national totals divided.

**Reasons.** Each report's own reasons table is used. Categories changed: "Lack of valid signature" (2012, 2014) is drawn as a missing signature, and the signature reason became "non-matching or incomplete" in 2022. These are marked as method changes on the chart.

**Texas and Georgia.** 2016 rates are calculated from the counts in the 2016 overview table, because its percentage column divides by ballots sent out. The 2024 state points are 100 minus the counted share in the state data briefs, and match the report's own "not counted" column.

**Cure rate.** Dividing the published totals, 317,191 cured of 585,457 set aside, gives 54.2%. [3](#source-rejected-mail-ballots-3) The EAC prints 54.3%, because it divides state by state and leaves out states missing either number; New Jersey, for example, reported cured ballots only. The prose says "more than half", which both support.

**Washington.** The auditor estimated each voter's race from surname and address (a method called BISG), because Washington does not record race, and used a regression model to compare groups and counties with other factors held constant. Late ballots were excluded because county data on them were inconsistent.

**Florida.** Baringer, Herron and Smith's full paper could not be fetched (the journal blocks automated access and the draft link is dead), so only its abstract is used.

**State rules.** The verification and cure lists are NCSL's tables as updated on 26 October and 31 August 2026. They change often, and the 3 November 2026 election may be run under rules that differ in detail.
