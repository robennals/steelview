---
formerly: non-citizens-on-voter-rolls/both-errors
sources:
  - stance: supports
    quote: >-
      The Office of the Texas Secretary of State today referred 117 cases to the Office of the Attorney General for investigation of potential noncitizen voting. … This review narrowed the number of potential noncitizens. The additional review showed that 578 voters demonstrated citizenship. Of those, citizenship was proven for 506 because passport information was added to SAVE after the state’s initial run. The Office of the Texas Secretary of State advised counties to reinstate these registrations if they were removed.
    title: Texas Secretary of State Refers 117 Cases for Investigation of Noncitizen Voting
    url: https://www.sos.texas.gov/about/newsreleases/2026/091526.shtml
    publisher: Texas Secretary of State
    date: '2026-09-15'
  - stance: complicates
    quote: |-
      The tally of 2,724 potential noncitizens is about 0.015% of the state’s voters.

      … Denton County confirmed to NPR that Nel’s voter registration was canceled because he has not yet proven his citizenship.

      There is not yet any official data on how many eligible Texas voters like Nel were flagged by SAVE but Denton County election director Frank Phillips told NPR that so far out of the 84 flagged registered voters he sent notices to, 14 have proven their citizenship. The county determined that another 14 people were registered in error because they had indicated on registration forms they were not citizens. The county has canceled their registrations. None had voted.

      … Fifty-five people in Denton County besides Nel have also had their registration canceled after not responding to the notice, including five people whose notices came back as undeliverable, according to Phillips.
    title: Trump’s SAVE tool is looking for noncitizen voters. But it’s flagging U.S. citizens too
    url: https://www.vpm.org/npr-news/2025-12-10/trumps-save-tool-is-looking-for-noncitizen-voters-but-its-flagging-u-s-citizens-too
    publisher: NPR (via VPM)
    date: '2025-12-10'
  - stance: complicates
    quote: |-
      Under the August initiative, the secretary of state’s office identified 3,251 potential noncitizens registered to vote using foreign national numbers collected by state agencies on both unemployment benefits and driver's license applications. He then instructed local board of registrars to make those voters inactive, which doesn't immediately remove them from the voter rolls but does require the resident to provide additional verification before voting.

      The list was also given to the Alabama Attorney General for “possible criminal prosecution.”

      Approximately 2,000 of the 3,251 voters who were made inactive were legally registered citizens, according to testimony from the secretary of state’s chief of staff Clay Helms on Tuesday. More than 900 of the initial 3,251 voters proved they were legal voters by September, according to Helms' testimony. On Tuesday, less than a month before the election, another 1,000 were reactivated after the secretary of state's office doublechecked driver's license information from the Alabama Law Enforcement Agency, Helms said. Those voters were sent registered voter cards with polling information.

      At least 159 people from the list were “disqualified” after the purge in August, meaning they will be removed from the voter rolls.

      … “A few” of those disqualified indicated on voter removal forms that they were noncitizens, according to Helms' written testimony.
    title: Federal judge to halt Alabama program that purged thousands of legal voters
    url: https://www.wsls.com/news/politics/2024/10/16/federal-judge-to-halt-alabama-program-that-purged-thousands-of-legal-voters/
    publisher: Associated Press (via WSLS)
    date: '2024-10-16'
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
