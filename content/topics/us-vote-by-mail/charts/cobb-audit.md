---
formerly: mail-ballot-rejection-and-signature-checks/cobb-audit
sources:
  # 37
  - stance: complicates
    quote: |-
      A signature match audit in Cobb County found “no fraudulent absentee ballots” and found that the Cobb County Elections Department had “a 99.99% accuracy rate in performing correct signature verification procedures.” …

      Of the 150,431 absentee ballots received by Cobb County elections officials during the November elections, the audit “reviewed 15,118 ABM ballot oath envelopes from randomly selected boxes,” or around 10% of the total. The sample size was originally chosen to meet the 99% confidence threshold. …

      The Secretary of State’s Office partnered with the Georgia Bureau of Investigation (GBI) to conduct the audit. …

      The audit found that only two ballots should have been identified by Cobb County Elections Officials for cure notification that weren’t. In one case, the ballot was “mistakenly signed by the elector’s spouse,” and in the other, the voter “reported signing the front of the envelope only.” In both cases, the identified voters filled out the ballots themselves. The absentee ballot envelopes for the audit were “pulled from 30 randomly selected boxes of the accepted ABM ballots and one box identified as accepted Electronic Ballot Delivery ABM ballots.”
    title: 3rd Strike Against Voter Fraud Claims Means They're Out After Signature Audit Finds No Fraud
    url: https://web.archive.org/web/2024id_/https://sos.ga.gov/news/3rd-strike-against-voter-fraud-claims-means-theyre-out-after-signature-audit-finds-no-fraud
    publisher: Georgia Secretary of State
    date: '2020-12-29'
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
