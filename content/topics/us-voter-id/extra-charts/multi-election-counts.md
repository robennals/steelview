---
formerly: non-citizens-on-voter-rolls/multi-election-counts
sources:
  - stance: supports
    quote: >-
      The Office of the Texas Secretary of State today referred 117 cases to the Office of the Attorney General for investigation of potential noncitizen voting. … This review narrowed the number of potential noncitizens. The additional review showed that 578 voters demonstrated citizenship. Of those, citizenship was proven for 506 because passport information was added to SAVE after the state’s initial run. The Office of the Texas Secretary of State advised counties to reinstate these registrations if they were removed.
    title: Texas Secretary of State Refers 117 Cases for Investigation of Noncitizen Voting
    url: https://www.sos.texas.gov/about/newsreleases/2026/091526.shtml
    publisher: Texas Secretary of State
    date: '2026-09-15'
  - stance: supports
    quote: >-
      After running the entire Texas voter list with more than 18 million voters through the SAVE database, the SOS has identified 2,724 potential noncitizens who are registered to vote in Texas. … That process led to a referral of 33 voters to the Office of the Attorney General in June.
    title: Texas Completes Citizenship Verifications in the SAVE Database
    url: https://www.sos.texas.gov/about/newsreleases/2025/102025.shtml
    publisher: Texas Secretary of State
    date: '2025-10-20'
  - stance: complicates
    quote: |-
      More than 47 million voters have been run through SAVE, according to the agency. States that have announced their results so far have not identified large numbers of suspected noncitizens casting ballots. Louisiana found 79 likely noncitizens voted in elections going back to the 1980s, Tennessee referred 42 potential noncitizens who cast ballots to the FBI, and Indiana said it found “at least 21” noncitizens who voted.

      … But cases like Nel’s, of foreign-born children who acquired citizenship from parents who naturalized, are known to stump SAVE.

      USCIS’ own fact sheet warns that “if an individual with acquired citizenship has not received a Certificate of Citizenship from USCIS (e.g., some foreign-born children of U.S. citizens) or is not designated as a U.S. citizen in [Social Security Administration] records, SAVE may not be able to confirm that individual’s U.S. citizenship.”
    title: Trump’s SAVE tool is looking for noncitizen voters. But it’s flagging U.S. citizens too
    url: https://www.vpm.org/npr-news/2025-12-10/trumps-save-tool-is-looking-for-noncitizen-voters-but-its-flagging-u-s-citizens-too
    publisher: NPR (via VPM)
    date: '2025-12-10'
  - stance: supports
    quote: >-
      Ohio’s elections chief on Wednesday referred for possible prosecution 597 apparent noncitizens who either registered to vote or cast a ballot in a recent election — a higher number than he normally finds but still a tiny fraction of the state’s electorate. Republican Secretary of State Frank LaRose said that of those cases, 138 were found to have cast ballots and 459 registered but did not vote. … The total compares to 148 noncitizen cases referred in 2022, 117 in 2021 and 354 in 2019. More than 8 million people are registered to vote in Ohio.
    title: Ohio finds 597 noncitizens who voted or registered recently, a fraction of its electorate
    url: https://www.wosu.org/politics-government/2024-08-22/ohio-finds-597-noncitizens-who-voted-or-registered-recently-a-fraction-of-its-electorate
    publisher: Associated Press (via WOSU)
    date: '2024-08-22'
figure:
  kind: dataTable
  title: Non-citizen voters across elections
  subtitle: 'Found or referred, in counts spanning more than one election'
  description: >-
    Counts that span more than one election, or that are referrals rather than findings, so they have no single-election rate.
  caption: One row per review or referral
  columns:
    - {key: review, label: Review, rowHeader: true}
    - {key: kind, label: Kind of count}
    - {key: count, label: People, format: {unit: count}}
    - {key: detail, label: What was counted, sortable: false}
  defaultSort: {key: count, direction: descending}
  rows:
    - review: Louisiana, records back to the 1980s
      kind: Found by the state
      count: {value: 79, sources: [3]}
      detail: Voted at least once
    - review: Ohio, 2024 referral batch
      kind: Referred
      count: {value: 138, sources: [4]}
      detail: Had cast ballots
    - review: Tennessee
      kind: Referred
      count: {value: 42, sources: [3]}
      detail: Referred to the FBI
    - review: Indiana
      kind: Found by the state
      count: {value: 21, qualifier: at least, asPublished: at least 21, sources: [3]}
      detail: Voted
    - review: Texas, first SAVE referrals (June 2025)
      kind: Referred
      count: {value: 33, sources: [2]}
      detail: Voters
    - review: Texas, September 2026
      kind: Referred
      count: {value: 117, sources: [1]}
      detail: Cases referred for investigation
---
