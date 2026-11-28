---
formerly: non-citizens-on-voter-rolls/multi-election-counts
sources:
  - texas-secretary-office-texas-secretary-state
  - texas-secretary-after-running-entire-texas-2
  - npr-via-more-than-million-voters
  - associated-press-ohios-elections-chief-wednesday
figure:
  kind: dataTable
  title: Non-citizen voters across elections
  subtitle: 'Found or referred, in counts spanning more than one election'
  description: >-
    Counts that span more than one election, or that are referrals rather than findings, so they have no single-election rate.
  caption: One row per review or referral
  columns:
    - {key: review, label: Review, rowHeader: true}
    - {key: kind, label: Kind of count}
    - {key: count, label: People, format: {unit: count}}
    - {key: detail, label: What was counted, sortable: false}
  defaultSort: {key: count, direction: descending}
  rows:
    - review: Louisiana, records back to the 1980s
      kind: Found by the state
      count: {value: 79, sources: [3]}
      detail: Voted at least once
    - review: Ohio, 2024 referral batch
      kind: Referred
      count: {value: 138, sources: [4]}
      detail: Had cast ballots
    - review: Tennessee
      kind: Referred
      count: {value: 42, sources: [3]}
      detail: Referred to the FBI
    - review: Indiana
      kind: Found by the state
      count: {value: 21, qualifier: at least, asPublished: at least 21, sources: [3]}
      detail: Voted
    - review: Texas, first SAVE referrals (June 2025)
      kind: Referred
      count: {value: 33, sources: [2]}
      detail: Voters
    - review: Texas, September 2026
      kind: Referred
      count: {value: 117, sources: [1]}
      detail: Cases referred for investigation
---
