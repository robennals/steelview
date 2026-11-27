---
formerly: voter-roll-maintenance/nvra-rules
sources:
  - stance: supports
    quote: >-
      Because registration removal can take up to two federal general election cycles to complete for some registration records, particularly in states that are subject to the NVRA, it is inevitable that voter lists will contain some number of voter records for individuals who are no longer eligible to vote.
    title: 'Election Administration and Voting Survey 2024 Comprehensive Report, Chapter 3: Voter Registration'
    url: https://eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf
    publisher: U.S. Election Assistance Commission
    date: '2025-06-30'
  - stance: supports
    quote: |-
      Held: The process that Ohio uses to remove voters on change-of-residence grounds does not violate the Failure-to-Vote Clause or any other part of the NVRA.

      … It has been estimated that 24 million voter registrations in the United States—about one in eight—are either invalid or significantly inaccurate.

      … Not only are States allowed to remove registrants who satisfy these requirements, but federal law makes this removal mandatory.

      … Alito, J., delivered the opinion of the Court, in which Roberts, C. J., and Kennedy, Thomas, and Gorsuch, JJ., joined.

      … Breyer, J., filed a dissenting opinion, in which Ginsburg, Sotomayor, and Kagan, JJ., joined. Sotomayor, J., filed a dissenting opinion.
    title: 'Husted v. A. Philip Randolph Institute, 584 U.S. ___ (2018), opinion of the Court'
    url: https://www.law.cornell.edu/supremecourt/text/16-980
    publisher: Supreme Court of the United States (via Cornell Legal Information Institute)
    date: '2018-06-11'
  - stance: complicates
    quote: |-
      The record shows that in 2012 Ohio identified about 1.5 million registered voters—nearly 20% of its 8 million registered voters—as likely ineligible to remain on the federal voter roll because they changed their residences.

      … Ohio then sent those 1.5 million registered voters subsubsection (d) “last chance” confirmation notices. In response to those 1.5 million notices, Ohio only received back about 60,000 return cards (or 4%) which said, in effect, “You are right, Ohio. I have, in fact, moved.” Ibid. In addition, Ohio received back about 235,000 return cards which said, in effect, “You are wrong, Ohio, I have not moved.” In the end, however, there were more than 1,000,000 notices—the vast majority of notices sent—to which Ohio received back no return card at all.

      … those 1 million or so voters accounted for about 13% of Ohio’s voting population.

      … the failure of more than 1 million Ohio voters to respond to forward-able notices (the vast majority of those sent) shows nothing at all that is statutorily significant.
    title: 'Husted v. A. Philip Randolph Institute (2018), Breyer, J., dissenting'
    url: https://www.law.cornell.edu/supremecourt/text/16-980
    publisher: Supreme Court of the United States (via Cornell Legal Information Institute)
    date: '2018-06-11'
  - stance: supports
    quote: |-
      conduct a general program that makes a reasonable effort to remove the names of ineligible voters from the official lists of eligible voters by reason of—
      - (A) the death of the registrant; or
      - (B) a change in the residence of the registrant

      … A State shall complete, not later than 90 days prior to the date of a primary or general election for Federal office, any program the purpose of which is to systematically remove the names of ineligible voters from the official lists of eligible voters.

      … A State shall not remove the name of a registrant from the official list of eligible voters in elections for Federal office on the ground that the registrant has changed residence unless the registrant—
      - (A) confirms in writing that the registrant has changed residence to a place outside the registrar’s jurisdiction in which the registrant is registered; or
      - (B)(i) has failed to respond to a notice described in paragraph (2); and (ii) has not voted or appeared to vote … during the period beginning on the date of the notice and ending on the day after the date of the second general election for Federal office that occurs after the date of the notice.
    title: '52 U.S. Code § 20507 — Requirements with respect to administration of voter registration'
    url: https://www.law.cornell.edu/uscode/text/52/20507
    publisher: Cornell Legal Information Institute
    date: '2026'
  - stance: complicates
    quote: >-
      The application for stay presented to The Chief Justice and by him referred to the Court is granted. The October 25, 2024 order of the United States District Court for the Eastern District of Virginia, case Nos. 1:24-cv-1778 and 1:24-cv-1807, is stayed pending the disposition of the appeal … Justice Sotomayor, Justice Kagan, and Justice Jackson, would deny the application.
    title: 'Order in Pending Case, Beals v. Virginia Coalition for Immigrant Rights, No. 24A407'
    url: https://www.supremecourt.gov/orders/courtorders/103024zr_f2ah.pdf
    publisher: Supreme Court of the United States
    date: '2024-10-30'
  - stance: complicates
    quote: |-
      Critically, while Applicants failed to show that any of the 1,610 people removed from the rolls from the Purge Program were in fact noncitizens, the court credited Respondents’ “evidence that revealed that citizens have been removed from those rolls.”

      … When Alabama engaged in a similar system based on checkboxes on forms from the Alabama Department of Labor, the error rate was astronomical. After a lawsuit was filed, the Secretary cross-checked the checkbox data with documents on file with the driver’s license agency and immediately confirmed the citizenship of 93.8% of them.

      … the elections board ultimately “found that the DMV and SAVE information had a high rate of inaccuracy.” Id. at 261. Indeed, it “determined that 97.6% of persons identified by the DMV as noncitizens, in fact were citizens, and that about 75% of individuals who later provided proof of citizenship continued to be listed as noncitizens in the SAVE system.”
    title: 'Private Plaintiffs-Respondents’ Response in Opposition to Emergency Application for Stay, Beals v. Virginia Coalition for Immigrant Rights, No. 24A407 (an advocacy filing)'
    url: https://www.supremecourt.gov/DocketPDF/24/24A407/330579/20241029145523924_SCOTUS%20Stay%20Opp%20FINAL%20TO%20FILE.pdf
    publisher: Campaign Legal Center and Lawyers’ Committee for Civil Rights Under Law
    date: '2024-10-29'
figure:
  kind: dataTable
  title: Federal rules for removing voters
  subtitle: 'Under the National Voter Registration Act of 1993 (NVRA)'
  description: 'What the law requires of states for federal elections.'
  caption: 'One card per rule for states'
  layout: cards
  leadColumn: detail
  columns:
    - {key: rule, label: 'What states', rowHeader: true}
    - {key: detail, label: 'What the law says', sortable: false}
  rows:
    - rule: 'Must run'
      detail: {value: '"a general program that makes a reasonable effort" to remove registrants who have died or moved', sources: [4]}
    - rule: 'Must finish'
      detail: {value: 'Any program "to systematically remove the names of ineligible voters" no later than 90 days before a federal primary or general election', sources: [4]}
    - rule: 'May remove someone for a move'
      detail: {value: 'Only on written confirmation, or after an unanswered forwardable notice followed by no voting through two federal general elections', sources: [4]}
observationMarks:
  husted-ruling: {rows: ["May remove someone for a move"]}
  virginia-2024-stay: {rows: ["Must finish"]}
  ninety-day-limit: {rows: ["Must finish"]}
  removal-waits-two-elections: {rows: ["May remove someone for a move"]}
---
## Observations {#nvra-rules--observations-nvra-rules}

### The Supreme Court upheld non-voting as a trigger for notices {#nvra-rules--husted-ruling}

In *Husted v. A. Philip Randolph Institute* (2018), the Court ruled 5–4 that Ohio's process, which uses failure to vote as the reason to send a confirmation notice and removes only after the notice and two-election steps, "does not violate the Failure-to-Vote Clause or any other part of the NVRA". Four justices dissented. [2](#source-nvra-rules-2) [3](#source-nvra-rules-3)

### The Supreme Court let Virginia's 2024 removals stand {#nvra-rules--virginia-2024-stay}

On 30 October 2024 the Supreme Court stayed a district-court order that had required Virginia to restore registrants removed under its non-citizen program; three justices would have denied the stay. [5](#source-nvra-rules-5)

The district court had found, according to the challengers' filing, that the state "failed to show that any of the 1,610 people removed" were non-citizens. No count of citizens among them has been published. [6](#source-nvra-rules-6)

### States must finish systematic removals 90 days before a federal election {#nvra-rules--ninety-day-limit}

The National Voter Registration Act sets the limit for any program "to systematically remove the names of ineligible voters". [4](#source-nvra-rules-4)

### Removing someone for a move can take through two federal general elections {#nvra-rules--removal-waits-two-elections}

Without written confirmation, a state must send a notice and wait through two federal general elections with no voting. The Election Assistance Commission says that because of this "it is inevitable that voter lists will contain some number of voter records for individuals who are no longer eligible to vote". [1](#source-nvra-rules-1)
