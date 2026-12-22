---
formerly: confidence-and-disputed-results/disputes
sources:
  # 3
  - gallup-2022-incumbent-party-more-confident
  - supreme-court-2000-bush-v-gore-recount
  - crs-2020-ohio-electoral-vote-objection-2005
  - gpb-2018-abrams-ends-run-without-conceding
  - supreme-court-2020-texas-v-pennsylvania-denied
  - house-clerk-2021-arizona-objection-failed
  - house-clerk-2021-pennsylvania-objection-failed
  - arizona-supreme-court-2023-lake-signature-claim-remanded
  - ap-2023-lake-did-not-contest-signature-matches
  - ct-mirror-2023-bridgeport-primary-rerun-ordered
  - cbs-2024-ganim-wins-bridgeport-rerun
figure:
  kind: dataTable
  title: Disputed US election results
  subtitle: Six cases, and how each ended
  description: 'What was challenged in each dispute, whether mail ballots were central, and how it ended.'
  caption: One card per dispute
  layout: timeline
  leadColumn: challenged
  columns:
    - key: election
      label: Election
      rowHeader: true
    - key: challenged
      label: What was challenged
      sortable: false
    - key: mail
      label: Mail ballots central?
      format: text
      sortable: false
    - key: ended
      label: 'How it ended, as of'
      sortable: false
  rows:
    - election: 'Florida, presidential, 2000'
      challenged: Machine-uncounted punch-card ballots ("undervotes") and the hand recount
      mail: 'No'
      ended:
        value: 'Supreme Court stopped the recount, Dec 2000'
        sources:
          - 2
    - election: 'Ohio, presidential electoral votes, 2004'
      challenged: '"reported voting irregularities in Ohio"'
      mail: 'No'
      ended:
        value: 'House and Senate each rejected the objection, Jan 2005'
        sources:
          - 3
    - election: 'Georgia, governor, 2018'
      challenged: 'Long lines, provisional ballots and voters removed from the rolls'
      mail: 'No'
      ended:
        value: 'Abrams said there was "no further viable remedy" and ended her campaign without conceding, Nov 2018'
        sources:
          - 4
    - election: 'United States, presidential, 2020'
      challenged: 'The validity of mail voting, and other states'' conduct of their elections'
      mail: 'Yes'
      ended:
        value: 'Supreme Court refused Texas''s suit, Dec 2020; House rejected objections by 121–303 and 138–282, Jan 2021'
        sources:
          - 1
          - 5
          - 6
          - 7
    - election: 'Arizona, governor, 2022'
      challenged: Maricopa County's signature verification of mail ballots
      mail: 'Yes'
      ended:
        value: 'Trial court found the claim unproven, May 2023 (later appeals not checked here)'
        sources:
          - 8
          - 9
    - election: 'Bridgeport, Connecticut, mayoral primary, 2023'
      challenged: Absentee ballots mishandled and stuffed into drop boxes
      mail: 'Yes'
      ended:
        value: 'Court voided the primary; the same candidate won the rerun primary and the do-over general election, Feb 2024'
        sources:
          - 10
          - 11
observationMarks:
  disputes-table: {whole: true}
  mail-central-in-recent-disputes: {rows: ["United States, presidential, 2020", "Arizona, governor, 2022", "Bridgeport, Connecticut, mayoral primary, 2023"]}
  every-dispute-resolved: {rows: ["Florida, presidential, 2000", "Ohio, presidential electoral votes, 2004", "Georgia, governor, 2018", "United States, presidential, 2020", "Arizona, governor, 2022", "Bridgeport, Connecticut, mayoral primary, 2023"]}
  bridgeport-misconduct-found: {rows: ["Bridgeport, Connecticut, mayoral primary, 2023"]}
  no-before-after-measure: {rows: ["Florida, presidential, 2000"]}
---
## Observations {#disputes--observations-disputes}

### Six disputed US election results, and how each ended {#disputes--disputes-table}

These are prominent recent cases in which a losing side challenged a result, not a complete list.

### Mail ballots were central in the three most recent disputes {#disputes--mail-central-in-recent-disputes}

The 2020 dispute followed months of questioning mail voting, Arizona's centered on signature checks of mail ballots, and Bridgeport's on absentee ballots in drop boxes (see the timeline). [1](#source-disputes-1) [9](#source-disputes-9) [10](#source-disputes-10) The three earlier disputes were about a recount, irregularities at the polls and the voter rolls.

### Every dispute ended with the original winner in office {#disputes--every-dispute-resolved}

Five disputes were settled by a court or by Congress; in Georgia the losing candidate ended her campaign without conceding. [4](#source-disputes-4) In every case the original winner ended up in office. [2](#source-disputes-2) [3](#source-disputes-3) [5](#source-disputes-5) [9](#source-disputes-9) In Arizona, the losing candidate "did not contest whether voters' signatures on ballot envelopes matched". [9](#source-disputes-9)

### Bridgeport's dispute was about real ballot misconduct {#disputes--bridgeport-misconduct-found}

Unlike the others, Bridgeport's challenge succeeded: the judge found the miscounted ballots left the court "unable to determine the result of the primary". [10](#source-disputes-10) The incumbent won the court-ordered rerun primary and the later general election. [11](#source-disputes-11)

### No survey measured confidence just before and after each dispute {#disputes--no-before-after-measure}

The Gallup, Pew and MIT series above are annual, pre-election or post-election snapshots, and Florida 2000 predates them. None measures confidence immediately before and after a dispute, so whether disputes themselves lower trust cannot be read from them.
