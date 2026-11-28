---
formerly: mail-ballot-rejection-and-signature-checks/cobb-audit
sources:
  # 37
  - georgia-secretary-signature-match-audit-cobb
figure:
  kind: dataTable
  title: 'Cobb County, Georgia signature audit'
  subtitle: 'The state''s 2020 review of accepted absentee envelopes'
  description: What state investigators found when they re-examined a sample of the county's accepted absentee envelopes.
  sources:
    - 1
  caption: One row per finding
  columns:
    - key: measure
      label: Measure
      rowHeader: true
    - key: finding
      label: Finding
      sortable: false
  rows:
    - measure: Envelopes re-examined
      finding: '15,118, about a tenth of the county''s absentee ballots'
    - measure: Which envelopes
      finding: Only ballots already accepted
    - measure: Fraudulent ballots found
      finding: '"no fraudulent absentee ballots"'
    - measure: Envelopes that should have been flagged
      finding: 'Two, one "mistakenly signed by the elector''s spouse"; in both cases the voter had filled in the ballot'
observationMarks:
  cobb-spouse-signature-passed: {rows: ["Which envelopes", "Envelopes that should have been flagged"]}
  cobb-no-fraudulent-ballots: {rows: ["Envelopes re-examined", "Fraudulent ballots found"]}
  cobb-accepted-ballots-only: {rows: ["Which envelopes"]}
---
## Observations {#cobb-audit--observations-cobb-audit}

### Cobb County's 2020 audit found no fraudulent absentee ballots {#cobb-audit--cobb-no-fraudulent-ballots}

Georgia's Secretary of State and the state Bureau of Investigation re-examined 15,118 envelopes, about a tenth of the county's absentee ballots, and found "no fraudulent absentee ballots". [1](#source-cobb-audit-1) Georgia used signature matching in 2020; SB 202 replaced it the next year.

### A ballot signed by the voter's spouse had passed the county's check {#cobb-audit--cobb-spouse-signature-passed}

The audit found two envelopes that should have been flagged. One was "mistakenly signed by the elector's spouse"; in both cases the voter had filled in the ballot. [1](#source-cobb-audit-1) So a signature that was not the voter's got through, which shows a check can miss one.

### The audit sampled only accepted ballots {#cobb-audit--cobb-accepted-ballots-only}

The envelopes came from boxes of "accepted" ballots. [1](#source-cobb-audit-1) The audit could find wrongly accepted ballots, but not valid ballots wrongly rejected, and finding no fraud in a sample shows little about how many forged signatures checks miss.
