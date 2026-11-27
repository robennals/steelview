---
formerly: mail-voting-use-and-effects/state-rules
sources:
  # 11
  - stance: supports
    quote: |-
      Eight states and Washington, D.C., allow all elections to be conducted entirely by mail: California, Colorado, Hawaii, Nevada, Oregon, Utah, Vermont and Washington state. Two states permit counties to opt into conducting elections by mail: Nebraska and North Dakota. ...

      Table 18a: States That Conduct All Elections by Mail

      State | Statute | Year Enacted | Year Implemented | Bill Number
      California | Cal. Election Code § 3000.5 | 2021 | 2022 | AB 37
      Colorado | Colo. Rev. Stat. § 1-5-401 | 2013 | 2014 | HB 1303
      District of Columbia | D.C. Code § 1–1001.05 | 2022 | 2023 | D.C. Law 24-342
      Hawaii | Hawaii Rev. Stat. § 11-101 | 2019 | 2020 | HB 1248
      Nevada | Nev. Rev. Stat. § 293.269911 | 2021 | 2022 | AB 321
      Oregon | Or. Rev. Stat. § 254.465 | 1998 | 2000 | Citizen initiative
      Utah | Utah Code Ann. § 20A-3a-202 | 2012 (Counties permitted to choose) | 2019 (The first year all counties opted for mostly mail elections) | HB 172
      Vermont | Vt. Stat. Ann. tit. 17, § 2537a (General elections only.) | 2021 | 2022 | SB 15
      Washington | Wash. Rev. Code § 29A.40.010 | 2011 | 2012 | HB 5124
    title: 'Table 18: States With Mostly Mail Elections (with Table 18a, year enacted and year implemented)'
    url: https://www.ncsl.org/elections-and-campaigns/table-18-states-with-all-mail-elections
    publisher: National Conference of State Legislatures
    date: '2026-08-07'
  # 12
  - stance: complicates
    quote: |-
      for voting by mail:
      - requires a registered voter who has a Utah driver license or a state identification card to place to last four digits of the card's number on the return envelope, and permits a voter to enter the last four digits of the voter's social security number as an alternate form of identification;
      - until 2029, permits a voter's identity to be verified using signature comparison, if the voter doesn't enter the digits described in the preceding paragraph;
      - beginning in 2029, provides that if a voter does not have a Utah driver license, a Utah state identification card, or a social security card, the voter may provide identification by including a photocopy of certain forms of identification in the return envelope;
      - beginning in 2029, if a voter does not have a type of identification described in the preceding two paragraphs, requires the voter to vote in person, unless the voter qualifies for certain exceptions;
      - subject to certain exceptions, provides that, beginning in 2029, a voter will not receive a ballot by mail unless the voter requests to receive a ballot by mail;
      - provides that a request to receive a ballot by mail remains in effect for eight years unless the voter takes certain action that results in termination of the request;
    title: 'H.B. 300 Amendments to Election Law (Enrolled Copy), 2025 General Session'
    url: https://le.utah.gov/Session/2025/bills/enrolled/HB0300.pdf
    publisher: Utah State Legislature
    date: '2025'
series:
  title: 'State rules on who may vote by mail'
  subtitle: 'Number of states under each rule, 2016–2026'
  description: >-
    Number of states (excluding DC) that offer no-excuse absentee voting or send every voter a ballot, against those that require an excuse, at each November election and January 2020. DC offers no-excuse voting throughout.
  periodLabel: 'Election month'
  coverage:
    from: '2016-11'
    to: '2026-11'
    note: >-
      NCSL's table covers November 2016 to November 2026; the 2026 row is NCSL's expected count. The three lines add to 50 at every date. NCSL leaves the COVID-19 column blank outside November 2020; it is shown here as zero. The report on federal and state power sets federal bills, orders and rulings out on a timeline.
  events:
    - period: '2019'
      label: 'Utah: all counties vote by mail'
      source: 1
    - period: '2020'
      label: 'Hawaii goes all-mail'
      source: 1
    - period: '2022'
      label: 'California, Nevada and Vermont go all-mail'
      note: 'Vermont for general elections only.'
      source: 1
    - period: '2023'
      label: 'DC goes all-mail'
      source: 1
    - period: '2025'
      label: 'Utah votes to end automatic mail ballots from 2029'
      note: 'From 2029 a Utah voter gets a mail ballot only on request; a request lasts eight years.'
      source: 2
  source:
    stance: supports
    quote: |-
      Table 1: Absentee/Mail Voting Eligibility and Excuses

      Date/Election | No-excuse absentee or all-mail elections | Excuse required | COVID-19 excuse added for 2020 election
      November 2016 | 30 states and D.C. | 20 states | N/A
      January 2020 | 32 states and D.C. | 18 states | N/A
      November 2020 | 38 states and D.C. | 2 states | 10 states
      November 2022 | 35 states and D.C. | 15 states | N/A
      November 2024 | 36 states and D.C. | 14 states | N/A
      November 2026 (expected) | 37 states and D.C. | 13 states | N/A
    title: 'Evolution of Absentee/Mail Voting Laws 2016–2026, Table 1 (columns: no-excuse absentee or all-mail elections | excuse required | COVID-19 excuse added for 2020 election)'
    url: https://www.ncsl.org/elections-and-campaigns/evolution-of-absentee-mail-voting-laws-2016-2026
    publisher: National Conference of State Legislatures
    date: '2026-08-26'
  readings:
    - id: state-rule-counts
      label: 'Number of states'
      unit: count
      valueLabel: 'States'
      lines:
        - name: No-excuse or all-mail
          glossary: no-excuse-absentee
          points: [{period: '2016-11', value: 30}, {period: '2020-01', value: 32}, {period: '2020-11', value: 38}, {period: '2022-11', value: 35}, {period: '2024-11', value: 36}, {period: '2026-11', value: 37}]
        - name: Excuse required
          points: [{period: '2016-11', value: 20}, {period: '2020-01', value: 18}, {period: '2020-11', value: 2}, {period: '2022-11', value: 15}, {period: '2024-11', value: 14}, {period: '2026-11', value: 13}]
        - name: COVID-19 excuse added for 2020 only
          points: [{period: '2016-11', value: 0}, {period: '2020-01', value: 0}, {period: '2020-11', value: 10}, {period: '2022-11', value: 0}, {period: '2024-11', value: 0}, {period: '2026-11', value: 0}]
observationMarks:
  no-excuse-states-grew: {lines: ["No-excuse or all-mail"]}
  states-moved-both-ways: {lines: ["No-excuse or all-mail"]}
---
## Observations {#state-rules-on-who-may-vote-by-mail--observations-state-rule-counts}

### More states offer mail voting to everyone than in 2016 {#state-rules-on-who-may-vote-by-mail--no-excuse-states-grew}

NCSL expects seven more states to offer [no-excuse](#glossary-no-excuse-absentee) or all-mail voting in November 2026 than in 2016 (chart). [3](#source-state-rules-on-who-may-vote-by-mail-3) The count peaked in 2020, dropped by 2022 and has crept up since.

### States have moved in both directions {#state-rules-on-who-may-vote-by-mail--states-moved-both-ways}

The count of states offering mail voting to every voter rose from 30 in 2016 to 38 in 2020, fell to 35 in 2022 and is expected to reach 37 in 2026 (chart). [3](#source-state-rules-on-who-may-vote-by-mail-3) Several states adopted all-mail voting after 2016, while Utah has voted to end automatic mail ballots (events under the chart). [1](#source-state-rules-on-who-may-vote-by-mail-1) [2](#source-state-rules-on-who-may-vote-by-mail-2)
