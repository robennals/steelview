---
formerly: mail-ballot-rejection-and-signature-checks/washington-race
sources:
  # 18
  - washington-auditor-2022-rejection-rates-by-county
  - washington-auditor-2022-rejections-by-age-and-race
  - washington-auditor-2022-first-time-voters-rejected-more
comparison:
  title: 'Washington: rejections by race'
  subtitle: 'Share of ballots cast that were rejected, by race and ethnicity, 2020'
  description: >-
    Share of each group's ballots rejected for any reason except lateness, with race and ethnicity estimated from surname and address.
  unit: percent
  valueLabel: Rejected, % of ballots cast
  sources: [2]
  note: >-
    Washington State Auditor, Exhibit 6. Washington votes almost entirely by mail. Late ballots are excluded, so these rates are not comparable with EAVS rates, which include them. The auditor's model put only 30 voters in the multiracial group, none rejected; the Native American gap was not statistically significant because of small numbers.
  items:
    - {label: Black, value: 2.49}
    - {label: Native American, value: 1.59}
    - {label: Hispanic, value: 1.57}
    - {label: Asian/Pacific Islander, value: 1.24}
    - {label: White, value: 0.63, highlight: true}
observationMarks:
  washington-race-gaps: {rows: ["Black", "White"]}
  race-gaps-not-mismatch-only: {rows: ["Black", "White"]}
  men-and-non-english-ballots: {whole: true}
  washington-excludes-late: {whole: true}
---
## Observations {#washington-race--observations-washington-race}

### In Washington, Black voters' ballots were rejected at four times white voters' rate {#washington-race--washington-race-gaps}

Every group shown was rejected more often than white voters, and the gap was statistically significant for all but Native Americans. After controlling for other factors, the auditor estimated Black voters were twice as likely as white voters to have a ballot rejected. [2](#source-washington-race-2)

### The racial gaps include unsigned ballots, not just mismatches {#washington-race--race-gaps-not-mismatch-only}

These rates cover every rejection except late ballots, and almost all such rejections are for a mismatched or missing signature. [1](#source-washington-race-1) The audit reports the age gap for mismatches alone, but not the racial gaps. [2](#source-washington-race-2)

### Men and voters using non-English ballots were also rejected more {#washington-race--men-and-non-english-ballots}

Men were 42 percent more likely than women to have a ballot rejected. In King County, voters casting non-English ballots were 47 percent more likely to be rejected than those casting English ones. [3](#source-washington-race-3)

## Subtleties {#washington-race--subtleties-washington-race}

### Washington's rates are not comparable with the national ones {#washington-race--washington-excludes-late}

Washington's 0.72 percent excludes late ballots; the EAVS rates include them. [1](#source-washington-race-1) Washington is also one state in one year, the only state with a published audit of this kind found for this report.
