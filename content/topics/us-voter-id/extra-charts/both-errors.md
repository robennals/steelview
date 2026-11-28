---
formerly: non-citizens-on-voter-rolls/both-errors
sources:
  - texas-secretary-office-texas-secretary-state
  - npr-via-tally-potential-noncitizens-about
  - associated-press-under-august-initiative-secretary
figure:
  kind: dataTable
  title: 'Non-citizens found and citizens flagged'
  subtitle: 'Texas, Denton County and Alabama reviews'
  description: 'The two counts each review with a published follow-up produces.'
  caption: 'One row per review'
  columns:
    - {key: review, label: 'Review', rowHeader: true}
    - {key: found, label: 'Ineligible registrants found, referred or removed', sortable: false}
    - {key: flagged, label: 'Citizens wrongly flagged', sortable: false}
  rows:
    - review: 'Texas, statewide SAVE check'
      found: {value: '117 cases referred', sources: [1]}
      flagged: {value: '578', sources: [1]}
    - review: 'Denton County, Texas'
      found: {value: '14 non-citizens', sources: [2]}
      flagged: {value: '14, plus 56 cancelled for not replying, status unknown', sources: [2]}
    - review: 'Alabama, 2024'
      found: {value: 'At least 159 removed', sources: [3]}
      flagged: {value: 'About 2,000', sources: [3]}
observationMarks:
  both-errors-side-by-side: {rows: ["Texas, statewide SAVE check", "Alabama, 2024"]}
---
## Observations {#both-errors--observations-both-errors}

### In Texas and Alabama, more citizens were wrongly flagged than people were referred or removed {#both-errors--both-errors-side-by-side}

Each review produces two counts: ineligible registrants found, and eligible citizens wrongly flagged.

In Texas and Alabama, citizens wrongly flagged outnumber the people referred or removed. In Denton County the two counts are level at 14, and the status of 56 others is unknown.
