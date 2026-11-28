---
formerly: voter-roll-maintenance/bulk-errors
sources:
  - u-s-citizens-percent-all-registrants
  - cornell-legal-conduct-general-program-makes
  - u-s-because-we-conclude-floridas
  - brennan-center-investigation-new-york-state
  - brennan-center-crosscheck-compares-voter-registration
  - u-s-moreover-african-americans-have
  - harvard-kennedy-felons-exclusion-list-had
  - manhattan-institute-misleading-analysis-errors-purge
  - georgia-public-final-day-voter-registration
  - wosu-public-ohio-democrat-party-last
  - wvxu-larose-said-those-initial
  - denver-gazette-allen-blew-deadline-when
  - supreme-court-application-stay-presented-chief
  - campaign-legal-critically-while-applicants-failed
  - texas-secretary-after-running-entire-texas
  - votebeat-texas-election-officials-across-state
  - opb-npr-tool-has-mistakenly-flagged
  - npr-via-tally-potential-noncitizens-about-2
  - texas-secretary-review-narrowed-number-potential
figure:
  kind: dataTable
  title: Bulk removals that reached eligible voters
  subtitle: 'US list-matching programs, 2000–2026'
  description: 'Programs that matched whole voter lists against another database, with what was flagged, what was later shown, and how each ended. Figures come from courts, officials, journalists and advocacy groups, as marked in the sources.'
  caption: 'One card per program'
  layout: timeline
  leadColumn: shown
  columns:
    - {key: program, label: 'Program', rowHeader: true}
    - {key: method, label: 'Matching method', sortable: false}
    - {key: flagged, label: 'Flagged', sortable: false}
    - {key: shown, label: 'Later shown eligible, or not confirmed', sortable: false}
    - {key: outcome, label: 'Outcome (as of)', sortable: false}
  rows:
    - program: 'Florida felon list, 2000'
      method: 'Contractor database match'
      flagged: '181,157 names, about 65,776 of them felons'
      shown: {value: 'About 8,000 wrongly included; Leon County confirmed 34 of nearly 700', sources: [6]}
      outcome: 'US Commission on Civil Rights report (2001)'
    - program: 'Florida non-citizens, 2012'
      method: 'Licence records, then SAVE'
      flagged: 'Not stated in the opinion'
      shown: {value: 'Named plaintiffs were citizens', sources: [3]}
      outcome: 'Held unlawful under the 90-day limit (2014)'
    - program: 'Texas deceased, 2012'
      method: 'Social Security death file, "weak" matches'
      flagged: 'About 80,000'
      shown: {value: 'More than 68,000 were weak matches', sources: [4]}
      outcome: 'Practice changed in a settlement (reported 2018)'
    - program: 'Virginia movers, 2013'
      method: 'Crosscheck (name and birth date)'
      flagged: 'Nearly 39,000 removed'
      shown: {value: 'Error rates up to 17 percent in some counties', sources: [4]}
      outcome: 'New state guidance after removals'
    - program: 'New York City, 2014–16'
      method: 'Non-voting, without the two-election wait'
      flagged: 'More than 200,000 deleted'
      shown: {value: 'Found improper by the state attorney general', sources: [4]}
      outcome: {value: 'Federal settlement, October 2017', sources: [5]}
    - program: 'Arkansas felony list, 2016'
      method: 'State crime-information records'
      flagged: 'More than 7,700'
      shown: {value: 'Fewer than 5,000 corrected by September 2016', sources: [4]}
      outcome: '—'
    - program: 'Georgia "exact match", 2018'
      method: 'Licence and Social Security records'
      flagged: 'More than 53,000 applications on hold'
      shown: {value: 'Could vote by showing photo ID', sources: [9]}
      outcome: '—'
    - program: 'Ohio inactive list, 2019'
      method: 'Non-response route'
      flagged: 'More than 235,000'
      shown: {value: 'Activists said 4,000 wrongly listed; 14,000 became active', sources: [10, 11]}
      outcome: 'Removals went ahead, September 2019'
    - program: 'Alabama non-citizens, 2024'
      method: 'Alien registration numbers in state agency data'
      flagged: '3,251'
      shown: {value: 'About 2,000 citizens', sources: [12]}
      outcome: 'Blocked under the 90-day limit (October 2024)'
    - program: 'Virginia non-citizens, 2024'
      method: 'Licence-agency citizenship checkbox'
      flagged: '1,610 removed'
      shown: {value: 'State showed none were non-citizens (district court)', sources: [14]}
      outcome: {value: 'Removals allowed by Supreme Court stay', sources: [13]}
    - program: 'Texas SAVE check, 2025–26'
      method: 'SAVE against the whole roll'
      flagged: '2,724 of more than 18 million'
      shown: {value: '578 shown to be citizens, 506 of them because passport data reached SAVE after the first run', sources: [19]}
      outcome: 'Counties told to reinstate them (September 2026)'
observationMarks:
  bulk-matching-errs: {rows: ["Florida felon list, 2000", "Alabama non-citizens, 2024", "Texas SAVE check, 2025–26"]}
  nvra-90-day-rule: {rows: ["Florida non-citizens, 2012", "Alabama non-citizens, 2024"]}
  florida-2000-list: {rows: ["Florida felon list, 2000"]}
  save-flags-citizens: {rows: ["Texas SAVE check, 2025–26"]}
  purge-totals-mostly-lawful: {whole: true}
derivedFigures:
  - method: ratio-percent
    figure: 21.2%
    numerator: 578
    denominator: 2724
    decimals: 1
---
## Observations {#bulk-errors--observations-bulk-errors}

### Bulk matches have repeatedly flagged eligible voters {#bulk-errors--bulk-matching-errs}

Programmes in the timeline flagged people who were eligible. The Brennan Center describes the two usual causes as bad source data (Arkansas's felony list) and loose matching rules (Texas's "weak" death matches, Crosscheck's name-and-birth-date match). [4](#source-bulk-errors-4)

A 2017 Stanford-led study estimated that Crosscheck applied nationally would "impede 300 legal votes for every double vote prevented." [5](#source-bulk-errors-5) In North Carolina, the challengers' brief quotes the Fourth Circuit as finding "97.6% of persons identified by the DMV as noncitizens, in fact were citizens". [14](#source-bulk-errors-14)

### Florida's 2000 list was inaccurate; whether errors fell more on Black voters is disputed {#bulk-errors--florida-2000-list}

A Harvard Kennedy School analysis estimated that "probably more than 25%" of names on the list were there in error, that more Black registrants were wrongly listed than white or Latino ones, and that Republican county supervisors were more likely to use it. [7](#source-bulk-errors-7) In Miami-Dade, over half of the African Americans who appealed were reinstated. [6](#source-bulk-errors-6)

Abigail Thernstrom, a dissenting member of the US Commission on Civil Rights, testified that the commission's own data showed "whites were erroneously placed on the purge list at almost twice the rate of blacks." [8](#source-bulk-errors-8)

### SAVE flags include citizens, at an unknown rate {#bulk-errors--save-flags-citizens}

The federal [SAVE](#glossary-save) database was overhauled in 2025 to check citizenship in bulk. The Solicitor General's national counts of voters checked and flagged, which are not audited, are in [Non-Citizens on US Voter Rolls](#chart-flags-reversed/save-national-unaudited). [17](#source-bulk-errors-17)

In Texas: [18](#source-bulk-errors-18) [16](#source-bulk-errors-16) [19](#source-bulk-errors-19)

- **Flagged:** 2,724, about 0.015% of its registrants.
- **July 2026:** the elections director said SAVE had "some inaccurate information" while "most of the data" matched the licence agency's.
- **September 2026:** 578 of the 2,724 (21.2%) had demonstrated citizenship, 506 of them because passport information was added to SAVE after the first run.

Flagged Texans who do not reply within 30 days are cancelled but can be reinstated at the polls with [proof of citizenship](#glossary-documentary-proof-of-citizenship). [15](#source-bulk-errors-15) The non-citizen findings themselves are in [Non-Citizens on US Voter Rolls](#chart-registrants-found).

### Advocates' purge totals are mostly the lawful removals in the federal data {#bulk-errors--purge-totals-mostly-lawful}

The Brennan Center's "almost 16 million voters" purged between 2014 and 2016 is the EAC's total of removals for every reason, more than half of them moves and deaths (see the first two charts). [4](#source-bulk-errors-4) [1](#source-bulk-errors-1)

The Brennan Center itself says that "When done correctly, purges ensure the voter rolls are accurate and up-to-date." [4](#source-bulk-errors-4) The errors in the timeline are real but are thousands to hundreds of thousands of records against removals in the tens of millions; no national count of wrongful removals exists.

### The 90-day limit has stopped late programs {#bulk-errors--nvra-90-day-rule}

The Eleventh Circuit held in 2014 that Florida's 2012 non-citizen program, first using motor-vehicle records and then the federal SAVE database, broke the 90-day limit; two named plaintiffs flagged by it were citizens. [3](#source-bulk-errors-3)

The court said eligible voters "removed days or weeks before Election Day will likely not be able to correct the State's errors in time to vote." [3](#source-bulk-errors-3) In October 2024 a federal judge blocked Alabama's program on the same ground, finding it began "eighty-four days before" the election. [12](#source-bulk-errors-12)

The limit does not cover individual removals for death, request or conviction. [2](#source-bulk-errors-2)
