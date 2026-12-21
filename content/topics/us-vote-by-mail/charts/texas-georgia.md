---
formerly: mail-ballot-rejection-and-signature-checks/texas-georgia
sources:
  # 6
  - eac-2021-mail-rejection-rate-and-reasons-2020
  - eac-2019-mail-rejection-reasons-2018
  - npr-2022-texas-mail-rejections-spiked
  - eac-2023-texas-mail-ballots-2022
  - eac-2025-texas-mail-ballots-2024
  - eac-2023-georgia-mail-ballots-2022
  - eac-2025-georgia-mail-ballots-2024
  - mit-election-lab-2024-georgia-sb202-id-number-check
  - eac-2025-signature-mismatch-top-rejection-reason
  - eac-2025-mail-rejections-by-state-2024
series:
  title: 'Texas and Georgia rejection rates'
  subtitle: 'Returned mail ballots rejected, against the US rate, 2016–2024'
  description: >-
    Share of returned mail ballots that were rejected (2024: not counted) in Texas, which added an ID-number check in 2021, and Georgia, which replaced signature matching with an ID number in 2021, beside the national rate.
  periodLabel: November general election
  coverage:
    from: '2016'
    to: '2024'
    note: >-
      Before 2016 the survey's Georgia figures count in-person early votes as absentee ballots (see the break on the national chart), so earlier state points are not comparable. Primaries are not covered by the survey; Texas's March 2022 primary is marked as an event.
  breaks:
    - period: '2020'
      label: Georgia's 2020 rejections incomplete
      lines: [Georgia]
      note: >-
        The EAC notes that Georgia's 2020 rejection count includes only ballots counties had entered into the state registration system by February 2021, "which does not necessarily include all ballots rejected by counties", so Georgia's 2020 rate is a floor.
    - period: '2024'
      label: Counted share only
      note: >-
        The 2024 state data briefs publish the share of returned mail ballots counted but not the share rejected, so the Texas and Georgia 2024 points are 100 minus the counted share; they match the report's own "not counted" column for both states (3.5% and 1.7%).
  events:
    - period: '2021'
      label: 'Texas SB 1: ID number required on mail ballots'
      note: 'The ID or Social Security number on the envelope must match the voter''s records.'
      source: 3
    - period: '2021'
      label: 'Georgia SB 202: ID number replaces signature matching'
      note: 'Absentee applications and ballots are checked against a licence or state ID number instead of a signature.'
      source: 8
    - period: '2022-03'
      label: 'Texas primary under SB 1: 12.38% rejected'
      note: 'The first election under the new rule; 24,636 mail ballots were rejected. Primaries are not part of this series.'
      source: 3
  source: eac-2017-absentee-rejections-by-state-2016
  readings:
    - id: tx-ga-rate
      label: Share of returned mail ballots rejected
      unit: percent
      valueLabel: Rejected, % of returned mail ballots
      note: >-
        Texas and Georgia 2016: rejected divided by returned, calculated from the counts in the 2016 Overview Table 2 [39] (its own percentage column divides by ballots sent out): Texas 8,177 / 468,150 = 1.75%, Georgia 13,677 / 213,033 = 6.42%. 2018 [7] and 2020 [6]: each report's rejected share of returned ballots. 2022: the state data briefs [13, 15]. 2024: 100 minus the briefs' counted share [14, 16]. The US line is the national chart's line for the same years.
      lines:
        - name: Texas
          points: [{period: '2016', value: 1.75}, {period: '2018', value: 1.76}, {period: '2020', value: 0.8}, {period: '2022', value: 3.4}, {period: '2024', value: 3.5}]
        - name: Georgia
          points: [{period: '2016', value: 6.42}, {period: '2018', value: 3.1}, {period: '2020', value: 0.4}, {period: '2022', value: 1.5}, {period: '2024', value: 1.7}]
        - name: United States
          points: [{period: '2016', value: 1.0}, {period: '2018', value: 1.4}, {period: '2020', value: 0.8}, {period: '2022', value: 1.5}, {period: '2024', value: 1.2}]
observationMarks:
  id-number-checks-also-reject: {lines: ["Texas", "Georgia"], from: "2022", to: "2024"}
  texas-rose-under-id-number: {lines: ["Texas", "United States"]}
  georgia-fell-after-sb202: {lines: ["Georgia"]}
  texas-2020-low-point: {lines: ["Texas"], from: "2016", to: "2020"}
---
## Observations {#texas-georgia--observations-tx-ga-rate}

### Texas's rejections rose under its ID-number check and stayed above the national rate {#texas-georgia--texas-rose-under-id-number}

Texas's line rises after SB 1 required an ID or Social Security number on the envelope, and has stayed above every earlier Texas rate shown and above the national line. [4](#source-texas-georgia-4) [5](#source-texas-georgia-5) In its first primary under the rule, many voters missed the new field on the envelope. [3](#source-texas-georgia-3)

### Georgia's rate has stayed below its 2016 and 2018 levels since it replaced signature matching with an ID number {#texas-georgia--georgia-fell-after-sb202}

Georgia's line, high under signature matching in 2016 and 2018, has sat near the national line since SB 202, though above its 0.4% of 2020. [11](#source-texas-georgia-11) [2](#source-texas-georgia-2) [6](#source-texas-georgia-6) [7](#source-texas-georgia-7) Those earlier rates count every reason, not just signatures. In a survey of county election offices, a plurality said the new check had not reduced rejections. [8](#source-texas-georgia-8)

### An ID-number check also rejects ballots {#texas-georgia--id-number-checks-also-reject}

The two states moved in opposite directions under similar-sounding rules: Texas added a number check, Georgia used one to replace signature matching. [3](#source-texas-georgia-3) [8](#source-texas-georgia-8) So what a number check does to rejections depends on its design and on what it replaces.

## Subtleties {#texas-georgia--subtleties-tx-ga-rate}

### Texas's 2020 rate was its low point {#texas-georgia--texas-2020-low-point}

Texas rejected about twice the 2020 share in 2016 and 2018, before SB 1. [2](#source-texas-georgia-2) [1](#source-texas-georgia-1) A comparison with 2020 alone makes the rule's effect look larger than a comparison with the earlier years. Texas officials credited redesigned envelopes and voter education for the fall after the 2022 primary. [3](#source-texas-georgia-3)
