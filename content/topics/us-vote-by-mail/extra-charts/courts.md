---
formerly: mail-ballot-rejection-and-signature-checks/courts
sources:
  # 28
  - ncsl-2026-how-states-verify-mail-ballots
  - nh-district-court-2018-signature-matching-flawed
  - fifth-circuit-2020-texas-signature-checks-stay
  - fifth-circuit-2020-texas-5000-signature-rejections
  - pa-supreme-court-2020-no-signature-match-rejections
  - ap-2023-lake-signature-claim-dismissed
figure:
  kind: dataTable
  title: Court rulings on signature rejections
  subtitle: US courts on mismatches, notice and the chance to fix a ballot
  description: 'What each court held.'
  caption: One card per ruling or opinion
  layout: timeline
  leadColumn: held
  dateColumn: court
  columns:
    - key: court
      label: Court and date
    - key: case
      label: Case
      rowHeader: true
      sortable: false
    - key: held
      label: What the court held or said
      sortable: false
  rows:
    - court: 'US District Court, New Hampshire, 14 Aug 2018'
      case: Saucedo v. Gardner
      held:
        value: 'The process was "fundamentally flawed": no notice, no handwriting training, no standards, no appeal. Rejecting without notice violated due process.'
        sources:
          - 2
    - court: 'Fifth Circuit, 19 Oct 2020'
      case: Richardson v. Texas Secretary of State
      held:
        value: 'Stayed an order requiring notice and a chance to cure, quoting "the potential and reality of fraud is much greater in the mail-in ballot context"; a stay ruling, not a final one.'
        sources:
          - 3
    - court: 'Fifth Circuit, same day (concurring)'
      case: 'Richardson, Higginbotham, J.'
      held:
        value: 'About 5,000 Texas ballots were rejected for "perceived signature mismatches" in 2016 and 2018.'
        sources:
          - 4
    - court: 'Pennsylvania Supreme Court, 23 Oct 2020'
      case: 'In re November 3, 2020 General Election'
      held:
        value: The Election Code "does not authorize or require" county boards to reject ballots on a signature comparison.
        sources:
          - 5
    - court: 'Arizona trial court, May 2023'
      case: Lake v. Hobbs
      held:
        value: The losing candidate for governor failed to prove that Maricopa County had not verified signatures.
        sources:
          - 6
observationMarks:
  new-hampshire-due-process: {rows: ["Saucedo v. Gardner"]}
  pennsylvania-no-signature-rejection: {rows: ["In re November 3, 2020 General Election"]}
  fifth-circuit-fraud-risk: {rows: ["Richardson v. Texas Secretary of State"]}
  higginbotham-perceived-mismatches: {rows: ["Richardson, Higginbotham, J."]}
  lake-signature-claim-failed: {rows: ["Lake v. Hobbs"]}
---
## Observations {#courts--observations-courts}

### A federal court found New Hampshire voters got no notice, and officials no training or standards {#courts--new-hampshire-due-process}

The court found that voters were not told their ballot had been rejected and moderators had no handwriting training or standards. [2](#source-courts-2) The court noted that 275 of 78,430 absentee ballots there were rejected for a mismatch in 2016. [2](#source-courts-2)

### The Fifth Circuit let Texas keep rejecting without notice, citing fraud risk {#courts--fifth-circuit-fraud-risk}

The majority held Texas's interest in stopping fraud "far outweighs" the burden, and quoted an earlier ruling that fraud risk is "much greater in the mail-in ballot context than with in-person voting". [3](#source-courts-3) Its view that voting by mail carries no due-process interest was a prediction at the stay stage ("likely to show").

### A concurring judge pointed to thousands of perceived mismatches {#courts--higginbotham-perceived-mismatches}

Judge Higginbotham, who concurred "only in the decision to stay", wrote that such "small" differences "have the potential to decide both local and national elections". [4](#source-courts-4) The 5,000 figure is in his separate opinion, not the majority's.

### Pennsylvania's top court barred rejection on signature comparison {#courts--pennsylvania-no-signature-rejection}

The ruling interpreted the state's own election law, not the Constitution. Pennsylvania is now listed among states that do not compare signatures. [5](#source-courts-5) [1](#source-courts-1)

### A losing candidate's claim about signature checks failed {#courts--lake-signature-claim-failed}

Kari Lake, who lost Arizona's 2022 governor's race by about 17,000 votes, asked the courts to install her or order a new election, claiming signatures had not been checked as the law required. The trial court found she had not proved it. [6](#source-courts-6)
