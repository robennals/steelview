---
formerly: decisions-law-and-diplomacy/senate-votes-series
sources:
  # 7
  - senate-2026-war-powers-votes-list
  - senate-2026-war-powers-agreed-50-48
  - govtrack-2026-senate-rejects-war-powers-49-50
  - senate-democrats-2025-war-powers-fails-47-53
series:
  title: 'Senate votes to end the war'
  subtitle: 'Each war-powers roll call, by party, March–September 2026'
  description: >-
    All 14 Senate roll calls on Iran war-powers measures, 4 March to 24 September 2026: motions to discharge or proceed to joint resolutions, and votes on two House concurrent resolutions. The second reading shows senators who voted against their party's majority.
  periodLabel: 'Date of roll call'
  coverage:
    from: '2026-03-04'
    to: '2026-09-24'
    note: >-
      The Senate's own vote list (archived 10 October 2026) and GovTrack's list (captured 26–29 October 2026, latest vote 30 September) show no Iran war-powers vote after 24 September. Party counts are tallied from the member records in each roll-call file; the file for 23 July (vote 207) has no archived copy, so that date has totals only.
  events:
    - period: '2026-06-23'
      label: 'Senate agrees to the House''s H.Con.Res.86, 50–48'
      source: 1
  source: senate-2026-war-powers-votes-incl-june
  readings:
    - id: senate-votes
      label: 'Yes and no votes'
      unit: count
      valueLabel: 'Senators voting'
      note: 'Yeas and nays as printed in the Senate vote list. A yes vote favors ending the war in every case.'
      lines:
        - name: Yes (end the war)
          points: [{period: '2026-03-04', value: 47}, {period: '2026-03-18', value: 47}, {period: '2026-03-24', value: 47}, {period: '2026-04-15', value: 47}, {period: '2026-04-22', value: 46}, {period: '2026-04-30', value: 47}, {period: '2026-05-13', value: 49}, {period: '2026-05-19', value: 50}, {period: '2026-06-16', value: 47}, {period: '2026-06-23', value: 50}, {period: '2026-06-24', value: 47}, {period: '2026-07-23', value: 47}, {period: '2026-07-30', value: 49}, {period: '2026-09-24', value: 49}]
        - name: No
          points: [{period: '2026-03-04', value: 53}, {period: '2026-03-18', value: 53}, {period: '2026-03-24', value: 53}, {period: '2026-04-15', value: 52}, {period: '2026-04-22', value: 51}, {period: '2026-04-30', value: 50}, {period: '2026-05-13', value: 50}, {period: '2026-05-19', value: 47}, {period: '2026-06-16', value: 48}, {period: '2026-06-23', value: 48}, {period: '2026-06-24', value: 50}, {period: '2026-07-23', value: 49}, {period: '2026-07-30', value: 50}, {period: '2026-09-24', value: 50}]
    - id: senate-crossovers
      label: 'Senators voting against their party'
      unit: count
      valueLabel: 'Senators'
      note: >-
        Derived: Republicans recorded "Yea" and Democrats recorded "Nay", counted from the member records of each archived roll-call XML file (votes 46, 58, 69, 79, 88, 113, 118, 129, 174, 184, 192, 216 and 244). The two independents voted yes every time. On 24 June one further Republican voted "Present".
      lines:
        - name: Republicans voting yes
          color: red
          points: [{period: '2026-03-04', value: 1}, {period: '2026-03-18', value: 1}, {period: '2026-03-24', value: 1}, {period: '2026-04-15', value: 1}, {period: '2026-04-22', value: 1}, {period: '2026-04-30', value: 2}, {period: '2026-05-13', value: 3}, {period: '2026-05-19', value: 4}, {period: '2026-06-16', value: 4}, {period: '2026-06-23', value: 4}, {period: '2026-06-24', value: 2}, {period: '2026-07-30', value: 3}, {period: '2026-09-24', value: 4}]
        - name: Democrats voting no
          color: blue
          points: [{period: '2026-03-04', value: 1}, {period: '2026-03-18', value: 1}, {period: '2026-03-24', value: 1}, {period: '2026-04-15', value: 1}, {period: '2026-04-22', value: 1}, {period: '2026-04-30', value: 1}, {period: '2026-05-13', value: 1}, {period: '2026-05-19', value: 1}, {period: '2026-06-16', value: 1}, {period: '2026-06-23', value: 1}, {period: '2026-06-24', value: 1}, {period: '2026-07-30', value: 1}, {period: '2026-09-24', value: 1}]
observationMarks:
  senate-adopted-one-resolution: {lines: ["Yes (end the war)", "No"], at: "2026-06-23"}
  senate-defections: {lines: ["Republicans voting yes"], from: "2026-05-13", to: "2026-09-24"}
  procedural-votes: {lines: ["Yes (end the war)", "No"]}
---
## Observations {#senate-votes-series--observations-senate-votes}

### The Senate adopted one of the House's resolutions, 50–48 {#senate-votes-series--senate-adopted-one-resolution}

Twelve of the Senate's votes failed. A motion to discharge succeeded in May, but the resolution then failed a motion to proceed. In June the Senate adopted H.Con.Res.86, which the House had passed, so both chambers adopted one resolution (chart). [1](#source-senate-votes-series-1) [2](#source-senate-votes-series-2)

The Senate rejected the next House resolution, H.Con.Res.89, by one vote in September. GovTrack's list shows no Iran war-powers vote after that, as of late October. [3](#source-senate-votes-series-3)

## Observations {#senate-votes-series--observations-senate-crossovers}

### Senate defections were steady at a handful {#senate-votes-series--senate-defections}

One Republican voted yes on each of the first five votes, and up to four from May. One Democrat voted no on every vote with a member record (chart). [1](#source-senate-votes-series-1) [2](#source-senate-votes-series-2)

The same pattern, one Republican yes and one Democratic no, appeared in the failed June 2025 Senate vote on an Iran war-powers resolution. [4](#source-senate-votes-series-4)

## Subtleties {#senate-votes-series--subtleties-senate-votes}

### Several Senate votes were on procedure, not the resolution {#senate-votes-series--procedural-votes}

Eleven of the 14 Senate votes were motions to discharge a committee, and one was a motion to proceed. A yes vote on each favored ending the war, but only the two votes on House resolutions were votes on a resolution itself. [1](#source-senate-votes-series-1)
