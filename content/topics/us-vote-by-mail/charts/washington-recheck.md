---
formerly: mail-ballot-rejection-and-signature-checks/washington-recheck
sources:
  # 22
  - stance: complicates
    quote: |-
      To determine whether ballots were appropriately accepted or rejected, we used automatic signature verification software that compared a statistically significant random sample of more than 7,200 voter ballot signatures to those on file from the 2020 general election. If the software deemed a signature as genuine and the county had also accepted it, we determined it was appropriately accepted.

      Auditors trained by the State Patrol in signature review then reviewed all cases where the software disagreed with the county’s decision or where it deemed the signature as a possible forgery. We considered these ballots appropriately accepted or rejected if the majority of auditors reviewing the signatures agreed with the county’s decision. If the majority of auditors disagreed with the county’s decision, two experienced reviewers from the Secretary of State’s office then reviewed the signatures for a final determination.

      We agreed with county determinations for more than 98 percent of the signatures reviewed, but found counties with lower rejection rates were more likely to accept less conclusive signatures

      When applying results from our sample to the entire population of signatures, we estimated that 98.7 percent of county decisions were appropriate. However, we observed that counties with lower rejection rates were more likely to accept less conclusive signature matches, which could contribute to differences in rejection rates.
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
  # 23
  - stance: supports
    quote: |-
      Unlike the other main reasons ballots are rejected – late postmarks and missing signatures – deciding whether a signature matches is inherently subjective and requires some level of human judgment (see examples in Exhibit 4).

      Although trainings and statewide criteria may help standardize processes, we found that even experienced reviewers can come to different conclusions. We observed county officials debate and reverse decisions about signature matches. …

      Members of our own team participating in the review also disagreed on whether many of the signatures matched. We also found that county officials interpreted statewide criteria for signature verification differently.
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
  # 24
  - stance: complicates
    quote: |-
      We found no evidence of bias when counties accepted or rejected ballots …

      We specifically looked for evidence of this by reviewing a random sample of accepted ballots and those rejected for mismatched signatures. …

      Disparities in rejection rates for different racial and ethnic groups are unacceptable, and we explicitly looked for bias in the decisions to accept or reject individual ballots, to see if that could help explain the differences. We found no evidence of bias in those decisions. While that is good news, it also means we are not able to explain what causes rejection rates to vary for these groups of voters.
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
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
