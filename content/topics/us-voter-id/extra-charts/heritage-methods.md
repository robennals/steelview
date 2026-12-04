---
formerly: election-fraud-and-voter-exclusion-history/heritage-methods
sources:
  - scotus-2008-crawford-no-indiana-impersonation
  - heritage-2026-fraud-map-case-data
  - heritage-2025-fraud-map-proven-cases
comparison:
  title: Heritage Foundation fraud list by type
  subtitle: 'Election Fraud Map entries, outcomes 1982–2025'
  description: >-
    Entries in the Heritage Foundation's Election Fraud Map data file, as archived on 27 July 2026, by the fraud types Heritage assigns. One entry can carry several types, so the bars overlap and do not add up.
  unit: count
  valueLabel: Entries tagged with each type
  sources: [2, 3]
  items:
    - label: Fraudulent use of absentee ballots
      value: 387
    - label: False registration
      value: 386
    - label: Ineligible voting
      value: 380
    - label: Buying votes
      value: 208
    - label: Duplicate voting
      value: 177
    - label: Ballot petition fraud
      value: 113
    - label: Miscellaneous
      value: 41
    - label: Impersonation fraud at the polls
      value: 34
      highlight: true
    - label: Election overturned
      value: 30
    - label: Illegal "assistance" at the polls
      value: 19
    - label: Altering the vote count
      value: 8
  note: >-
    Counted by this report from the 1,619 rows of Heritage's own data file (fraud_type column, case-insensitive match on the key word of each type name, so rows Heritage misspells, such as "Ineligable Voting" or "Fraudlent use of absentee ballots", are counted), covering outcomes dated 1982–2025. Heritage calls the list "a sampling" that is "not comprehensive", and it has no denominator of ballots cast. Of the 34 entries tagged "impersonation at the polls", 14 are also tagged as absentee-ballot fraud and 2 more describe mail ballots in their text, so at most 18 describe only in-person impersonation. All Heritage categories are shown.
observationMarks:
  detected-is-a-floor: {rows: ["Impersonation fraud at the polls"]}
  heritage-impersonation-small: {rows: ["Impersonation fraud at the polls", "Fraudulent use of absentee ballots", "False registration", "Buying votes", "Illegal \"assistance\" at the polls", "Altering the vote count"]}
  heritage-impersonation-mail: {rows: ["Impersonation fraud at the polls"]}
  indiana-no-impersonation: {rows: ["Impersonation fraud at the polls"]}
---
## Observations {#heritage-methods--observations-heritage-methods}

### In Heritage's own list, impersonation at the polls is among the smallest categories {#heritage-methods--heritage-impersonation-small}

Heritage tags far fewer entries as "impersonation fraud at the polls" than as absentee-ballot fraud, false registration or vote buying. Only "illegal assistance" and "altering the vote count" are smaller. [2](#source-heritage-methods-2) [3](#source-heritage-methods-3)

### Many of Heritage's impersonation entries involve mail ballots {#heritage-methods--heritage-impersonation-mail}

Fourteen of the 34 impersonation entries are also tagged as absentee-ballot fraud, and two more describe mail ballots, such as a Colorado man who submitted his missing wife's absentee ballot in 2020. At most 18 describe only voting in person under another's name. [2](#source-heritage-methods-2)

### Indiana's ID law was upheld with no Indiana impersonation on record {#heritage-methods--indiana-no-impersonation}

When the Supreme Court upheld Indiana's photo-ID law in 2008, the lead opinion said the only fraud the law addresses is in-person impersonation, and "the record contains no evidence of any such fraud actually occurring in Indiana at any time in its history". [1](#source-heritage-methods-1)

It upheld the law anyway, citing "flagrant examples" documented elsewhere in US history and the risk to close elections. [1](#source-heritage-methods-1)

## Subtleties {#heritage-methods--subtleties-heritage-methods}

### Every count here is of detected cases {#heritage-methods--detected-is-a-floor}

Heritage calls its list "a sampling" that is "not comprehensive". [3](#source-heritage-methods-3) Impersonation that succeeds leaves no complaint and is hard to prove, so detected counts are a floor. No source estimates the undetected rate; the absence of a measure does not show the rate is zero, and it does not show it is large.
