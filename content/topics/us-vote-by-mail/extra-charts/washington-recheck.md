---
formerly: mail-ballot-rejection-and-signature-checks/washington-recheck
sources:
  # 22
  - washington-auditor-2022-lenient-counties-accept-weaker-matches
  - washington-auditor-2022-signature-matching-subjective
  - washington-auditor-2022-no-bias-in-decisions
figure:
  kind: dataTable
  title: 'Washington''s signature re-check'
  subtitle: 'The state auditor reviews counties'' signature decisions, 2020'
  description: What the state auditor's review found when it repeated the counties' work.
  caption: One card per measure
  layout: cards
  leadColumn: finding
  columns:
    - key: measure
      label: Measure
      rowHeader: true
    - key: finding
      label: Finding
      sortable: false
  rows:
    - measure: How the audit describes matching
      finding:
        value: '"inherently subjective"; "even experienced reviewers can come to different conclusions"; "Members of our own team participating in the review also disagreed on whether many of the signatures matched"'
        sources:
          - 2
    - measure: Ballots re-checked
      finding:
        value: 'A random sample of more than 7,200'
        sources:
          - 1
    - measure: Method
      finding:
        value: 'Software screening, then auditors trained by the State Patrol, then two state reviewers'
        sources:
          - 1
    - measure: Agreement with counties
      finding:
        value: More than 98 percent of signatures reviewed
        sources:
          - 1
    - measure: Decisions estimated to be appropriate
      finding:
        value: '98.7 percent, projected to all ballots'
        sources:
          - 1
    - measure: Evidence of bias in decisions
      finding:
        value: None found
        sources:
          - 3
    - measure: Counties with lower rejection rates
      finding:
        value: '"more likely to accept less conclusive signatures"'
        sources:
          - 1
observationMarks:
  reviewers-disagree: {rows: ["How the audit describes matching"]}
  no-evidence-of-bias: {rows: ["Evidence of bias in decisions"]}
  auditor-agreed-with-counties: {rows: ["Agreement with counties"]}
  low-rejection-counties-accept-more: {rows: ["Counties with lower rejection rates"]}
---
## Observations {#washington-recheck--observations-washington-recheck}

### The auditor agreed with almost all county decisions {#washington-recheck--auditor-agreed-with-counties}

Re-checking a random sample, the auditor agreed with counties on more than 98 percent of signatures. [1](#source-washington-recheck-1) Most errors that remain are matters of degree: lower-rejection counties accepted less conclusive signatures.

### The audit found no evidence of bias in individual decisions {#washington-recheck--no-evidence-of-bias}

In the auditor's words: "We found no evidence of bias in those decisions. While that is good news, it also means we are not able to explain what causes rejection rates to vary for these groups of voters." [3](#source-washington-recheck-3)

### The auditor called matching "inherently subjective", and its own team disagreed about many signatures {#washington-recheck--reviewers-disagree}

The audit calls matching "inherently subjective". It found that "even experienced reviewers can come to different conclusions", that its own team disagreed on many signatures, and that counties read the state's criteria differently. [2](#source-washington-recheck-2)

### Low-rejection counties accepted less conclusive signatures {#washington-recheck--low-rejection-counties-accept-more}

Counties with lower rejection rates were more likely to accept less conclusive signature matches, which could explain part of the difference. [1](#source-washington-recheck-1) Some of the gap is a choice about how much doubt to allow, not only error.
