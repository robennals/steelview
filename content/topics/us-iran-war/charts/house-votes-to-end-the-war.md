---
formerly: decisions-law-and-diplomacy/series
sources:
  - house-clerk-2026-war-powers-fails-march
  - house-clerk-2026-war-powers-ties-may
  - house-clerk-2026-war-powers-passes-june
  - house-clerk-2026-war-powers-passes-july
  - house-clerk-2026-war-powers-passes-september
  - pew-2026-65-percent-disapprove-october
series:
  title: 'House votes to end the war'
  subtitle: 'Each House vote on withdrawing US forces, March–September 2026'
  description: >-
    Every House roll call on a concurrent resolution directing the President to remove US forces from hostilities with Iran, 5 March to 15 September 2026. The first reading shows the margin, yes votes minus no votes; the second shows both counts; the third shows members who voted against their party's majority.
  periodLabel: 'Date of roll call'
  coverage:
    from: '2026-03-05'
    to: '2026-09-15'
    note: >-
      The Clerk's 2026 roll calls run to number 314 (16 September 2026); numbers 315 and above returned no file when checked on 29 October 2026, so there has been no House vote of any kind since then. Six of the 314 are Iran war-powers resolutions.
  events:
    - period: '2026-06-03'
      label: 'House passes H.Con.Res.86'
      source: 3
    - period: '2026-07-23'
      label: 'House passes H.Con.Res.89'
      source: 4
    - period: '2026-09-15'
      label: 'House passes H.Con.Res.93'
      source: 5
  source: house-clerk-2026-war-powers-votes-latest
  readings:
    - id: house-margin
      label: 'Margin: yes votes minus no votes'
      unit: count
      valueLabel: 'Yes votes minus no votes'
      note: 'Derived: yes votes minus no votes, from the totals-by-vote field of each roll call. Below zero, the House rejected the resolution; a tie also rejects it.'
      reference: {value: 0, label: 'Tie'}
      lines:
        - name: Yes votes minus no votes
          points: [{period: '2026-03-05', value: -7}, {period: '2026-04-16', value: -1}, {period: '2026-05-14', value: 0}, {period: '2026-06-03', value: 7}, {period: '2026-07-23', value: 6}, {period: '2026-09-15', value: 16}]
    - id: house-votes
      label: 'Yes and no votes'
      unit: count
      valueLabel: 'Members voting'
      note: 'Totals from the totals-by-vote field of each roll call. Members voting "present" or not voting are excluded.'
      lines:
        - name: Yes (end the war)
          points: [{period: '2026-03-05', value: 212}, {period: '2026-04-16', value: 213}, {period: '2026-05-14', value: 212}, {period: '2026-06-03', value: 215}, {period: '2026-07-23', value: 214}, {period: '2026-09-15', value: 220}]
        - name: No
          points: [{period: '2026-03-05', value: 219}, {period: '2026-04-16', value: 214}, {period: '2026-05-14', value: 212}, {period: '2026-06-03', value: 208}, {period: '2026-07-23', value: 208}, {period: '2026-09-15', value: 204}]
    - id: house-crossovers
      label: 'Members voting against their party'
      unit: count
      valueLabel: 'Members'
      note: 'From the totals-by-party field of each roll call: Republican yea-total and Democratic nay-total.'
      lines:
        - name: Republicans voting yes
          color: red
          points: [{period: '2026-03-05', value: 2}, {period: '2026-04-16', value: 1}, {period: '2026-05-14', value: 3}, {period: '2026-06-03', value: 4}, {period: '2026-07-23', value: 4}, {period: '2026-09-15', value: 7}]
        - name: Democrats voting no
          color: blue
          points: [{period: '2026-03-05', value: 4}, {period: '2026-04-16', value: 1}, {period: '2026-05-14', value: 1}, {period: '2026-06-03', value: 0}, {period: '2026-07-23', value: 0}, {period: '2026-09-15', value: 0}]
observationMarks:
  house-passed-three-resolutions: {lines: ["Yes votes minus no votes"], from: "2026-03-05", to: "2026-09-15"}
  republican-defections-small-but-growing: {lines: ["Republicans voting yes"], from: "2026-03-05", to: "2026-09-15", at: "2026-09-15"}
---
## Observations {#house-votes-to-end-the-war--observations-house-margin}

### The House narrowly rejected the first three resolutions to end the war, then passed the next three {#house-votes-to-end-the-war--house-passed-three-resolutions}

The House rejected the first three resolutions by margins of seven votes or fewer, including a tie, then adopted the next three, from June to September (chart). [1](#source-house-votes-to-end-the-war-1) [2](#source-house-votes-to-end-the-war-2) [5](#source-house-votes-to-end-the-war-5)

Every vote was on a concurrent resolution under section 5(c) of the War Powers Resolution. The House has held no roll call of any kind since mid-September, as of 29 October (see the chart note).

## Observations {#house-votes-to-end-the-war--observations-house-crossovers}

### Republican defections grew but stayed small {#house-votes-to-end-the-war--republican-defections-small-but-growing}

Republicans voting to end the war rose from two in March to seven in September, out of more than 200 Republicans voting. Democrats voting against fell to none from June on (chart). [1](#source-house-votes-to-end-the-war-1) [5](#source-house-votes-to-end-the-war-5)

In the Senate, Republican yes votes rose from one to four (chart below). With the House this evenly divided, these few members and absences decided each result.

## More {#house-votes-to-end-the-war--more-house-votes}

### About this report's data {#house-votes-to-end-the-war--about}

**What this measures.** Recorded votes in Congress, the President's War Powers letters, public statements, three pollsters' surveys, and the dated record of the ceasefire and talks. It does not measure whether the war is lawful; that is a legal and constitutional question the records inform but do not settle.

**As of.** House and Senate votes as of 29 October 2026 (no votes after 16 and 30 September respectively). Polls run from March to early October 2026. Events run to 28 October; ISW/CTP's 29 October update was not yet published when checked.

**How it compares.** Earlier operations come from CRS's list (1798–2023) and its count of War Powers reports (1975–March 2017); neither has a newer edition on EveryCRSReport. The earlier votes table covers the main roll calls found on Libya (2011), Yemen (2019) and Iran (2020, 2025).

**How confident to be.** The vote counts and letters are primary records. The 1 May letter, the DNI memo, the NYT report and resolution 2817 are known only second-hand. Gallup gives a margin of error of ±4 points; small moves within one pollster's series may be noise.

**Commonly mistaken for.** "Congress voted to end the war" is true of a concurrent resolution that the President need not sign; it is not a law. Pew's 33% is approval of the President's handling, not of the war as such.
