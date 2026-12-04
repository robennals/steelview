---
formerly: absentee-fraud-and-manipulation-of-the-count/margin-and-invalid-ballots
sources:
  - nc-board-of-elections-2019-cd9-absentee-fraud
  - indiana-supreme-court-2004-east-chicago-absentee-fraud-rerun
  - ct-mirror-2023-bridgeport-primary-rerun-ordered
  - heritage-2026-overturned-elections-cases
figure:
  kind: barChart
  title: Winning margins and invalid ballots
  subtitle: Voided elections involving absentee or mail ballots
  description: >-
    For each voided election involving absentee or mail ballots whose record gives a winning margin: the margin as first counted, and the number of ballots a court ruled invalid or illegal, where the record gives one.
  valueLabel: Votes or ballots
  categoryLabel: Election
  format: {unit: count}
  sources: [1, 2, 3, 4]
  note: >-
    Selection: every election in the voided-elections chart that involved absentee or mail ballots and whose source gives a margin. East Chicago is from the Indiana Supreme Court, North Carolina's 9th District from the state board's order and Bridgeport from CT Mirror; the rest are from Heritage's entries. Vernon's 7 is derived: five non-resident voters plus two ballots not properly mailed. Caddo's 11 include 7 involving mail ballots (2 double votes by mail and in person, 5 defective absentee ballots); Harris County's 1,482 are mostly residency problems (983 votes), with 48 absentee ballots. North Carolina's board found the number of affected ballots could not be determined, and Bridgeport's ruling gives no count of invalid ballots, so those rows show the margin only. Four non-absentee voidings give both numbers and show similar small margins (Eatonville 1, Kleberg County 6, Turkey Creek 4, Compton 2021 1).
  series:
    - {key: margin, label: Winning margin as first counted}
    - {key: invalid, label: Ballots ruled invalid or illegal}
  items:
    - {label: 'East Chicago, Ind., 2003 primary', values: {margin: 278, invalid: 155}}
    - {label: 'Vernon, Calif. (entry 2012)', values: {margin: {value: 4, asPublished: four votes}, invalid: 7}}
    - {label: 'Weslaco, Tex., 2013', values: {margin: 16, invalid: 30}}
    - {label: 'Perth Amboy, N.J. (entry 2015)', values: {margin: 10, invalid: {value: 13, qualifier: at least, asPublished: at least 13 illegal absentee ballots}}}
    - {label: 'Wetumpka, Ala. (entry 2017)', values: {margin: {value: 3, asPublished: three votes}, invalid: {value: 8, asPublished: eight absentee ballots}}}
    - {label: 'North Carolina 9th District, 2018', values: {margin: 905, invalid: null}}
    - {label: 'Aberdeen, Miss., 2020 primary', values: {margin: 37, invalid: 66}}
    - {label: 'Bridgeport, Conn., 2023 primary', values: {margin: 251, invalid: null}}
    - {label: 'Caddo Parish, La., 2023 runoff', values: {margin: {value: 1, asPublished: decided by one vote}, invalid: {value: 11, qualifier: at least, asPublished: at least 11 illegal votes}}}
    - {label: "Harris County, Tex. (entry 2024)", detail: "Judicial race", values: {margin: 449, invalid: 1482}}
observationMarks:
  voided-races-small-and-close: {rows: ["East Chicago, Ind., 2003 primary", "Vernon, Calif. (entry 2012)", "Weslaco, Tex., 2013", "Perth Amboy, N.J. (entry 2015)", "Wetumpka, Ala. (entry 2017)", "Aberdeen, Miss., 2020 primary", "Caddo Parish, La., 2023 runoff", "Harris County, Tex. (entry 2024)"]}
  invalid-could-change-winner: {rows: ["Vernon, Calif. (entry 2012)", "Weslaco, Tex., 2013", "Perth Amboy, N.J. (entry 2015)", "Wetumpka, Ala. (entry 2017)", "Aberdeen, Miss., 2020 primary", "Caddo Parish, La., 2023 runoff", "Harris County, Tex. (entry 2024)"]}
---
## Observations {#margin-and-invalid-ballots--observations-margin-and-invalid-ballots}

### The voided races were small and very close {#margin-and-invalid-ballots--voided-races-small-and-close}

Most were city, county or primary races decided by a few dozen votes or fewer; Caddo Parish's sheriff runoff was decided by one. [4](#source-margin-and-invalid-ballots-4) The one federal race, North Carolina's 9th District, was decided by 905 votes. [1](#source-margin-and-invalid-ballots-1)

### Courts voided results when tainted ballots could have changed the winner {#margin-and-invalid-ballots--invalid-could-change-winner}

In each charted case that gives a count of invalid ballots, they outnumbered the margin, except East Chicago. There the Indiana Supreme Court ordered a new election anyway, holding that the scheme "perverted the absentee voting process", whether 155 or 100 ballots were invalid. [2](#source-margin-and-invalid-ballots-2)
