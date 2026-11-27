---
formerly: mail-ballot-rejection-and-signature-checks/reasons-2024
sources:
  # 2
  - stance: supports
    quote: |-
      Table 1. Most Common Reason For Mail Ballot Rejection Was a Non-Matching Or Incomplete Signature
      Reason | Percentage of Rejected Mail Ballots
      Ballot envelope had a non-matching or incomplete signature | 40.7%
      Other reason not listed | 18.1%
      Ballot was not received on time/missed the deadline | 17.8%
      Voter already cast another ballot that was accepted | 11.1%
      Ballot envelope did not have a voter signature | 10%
      Ballot envelope did not have a witness signature | 5.6%
      Voter did not provide the required documentation (e.g., identification, affidavit, statement) or documentation was incomplete | 4.4%
      Ballot was not placed in a required secrecy envelope | 3.7%
      Voter was not eligible to cast a ballot in the jurisdiction | 3.4%
      Envelope was not sealed | 2%
      Voter was deceased | 1.5%
      Ballot was missing from the envelope | 1.1%
      Returned ballot envelope did not have required postmark | 0.9%
      Ballot was returned in an unofficial envelope | 0.4%
      No resident address was on the envelope | 0.2%
      Multiple ballots were returned in one envelope | 0.2%
      No ballot application on record | 0%

      … Casewise deletion was used at the state level in calculating national percentages, and because of this, percentages do not total 100%. …

      By far the most common reason states reported for rejecting a mail ballot was that the voter’s signature did not match what was on file for the voter or was incomplete. About two-fifths of the mail ballots that were rejected for this election were rejected for this reason. About one-fifth of rejected mail ballots were rejected for reasons not listed in the survey question. …

      The states with the highest percentage of mail ballots rejected for other reasons were Oregon (96.1%), Idaho (65.1%), Ohio (41.5%), Wisconsin (38.6%), Virginia (37.4%), and Arizona (37.1%). Other common reasons for rejection reported in the data descriptions included “All signature issues,” “Neither returned undeliverable nor returned by the voter,” multiple issues with a single mail ballot, and the rejection reason not being specified.
    title: Election Administration and Voting Survey 2024 Comprehensive Report (Chapter 1, Table 1)
    url: https://eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf
    publisher: U.S. Election Assistance Commission
    date: '2025-06-30'
comparison:
  title: Why mail ballots were rejected
  subtitle: Share of rejections given each reason, 2024 general election
  description: >-
    Share of rejected mail ballots given each reason, in states that reported that reason. Shares are calculated separately for each reason and do not add to 100%.
  unit: percent
  valueLabel: '% of rejected mail ballots'
  domainMax: 50
  sources: [1]
  note: >-
    All 17 reasons in the EAVS 2024 report's Chapter 1 Table 1, in its order. "Other reason not listed" includes reasons states described themselves, among them "All signature issues"; Oregon reported 96.1% of its rejections as "other". The survey records procedural reasons only; none of its categories is fraud.
  items:
    - label: Non-matching or incomplete signature
      value: 40.7
      highlight: true
    - label: Other reason not listed
      value: 18.1
    - label: Arrived after the deadline
      value: 17.8
    - label: "Voter already cast an accepted ballot"
      detail: "Voter already cast another ballot that was accepted"
      value: 11.1
    - label: No voter signature
      value: 10
      highlight: true
    - label: No witness signature
      value: 5.6
    - label: "Required ID or document missing"
      detail: "Required ID or other document missing or incomplete"
      value: 4.4
    - label: Not in required secrecy envelope
      value: 3.7
    - label: Voter not eligible in the jurisdiction
      value: 3.4
    - label: Envelope not sealed
      value: 2
    - label: Voter deceased
      value: 1.5
    - label: Ballot missing from envelope
      value: 1.1
    - label: No required postmark
      value: 0.9
    - label: Unofficial envelope
      value: 0.4
    - label: No resident address on envelope
      value: 0.2
    - label: Several ballots in one envelope
      value: 0.2
    - label: No ballot application on record
      value: 0
observationMarks:
  already-voted-another-ballot: {rows: ["Voter already cast an accepted ballot"]}
  other-requirement-rejections: {rows: ["No witness signature", "Required ID or document missing", "Not in required secrecy envelope", "Envelope not sealed", "Ballot missing from envelope", "No required postmark", "Unofficial envelope", "No resident address on envelope", "Several ballots in one envelope"]}
---
## Observations {#reasons-2024--observations-reasons-2024}

### One rejected ballot in nine came from a voter who had already voted {#reasons-2024--already-voted-another-ballot}

In 2024, 11.1% of rejected mail ballots were from voters who had already cast another ballot that was accepted. [1](#source-reasons-2024-1) The check stops a second ballot being counted; the survey does not say whether the second ballot was a mistake or an attempt to vote twice.

### Other envelope requirements account for smaller shares {#reasons-2024--other-requirement-rejections}

A missing witness signature was the next-largest specific reason, at 5.6%, and each remaining requirement accounted for less. [1](#source-reasons-2024-1) None of the survey's reasons is fraud: every category is a failed procedural check.
