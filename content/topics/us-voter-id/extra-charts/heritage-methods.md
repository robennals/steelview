---
formerly: election-fraud-and-voter-exclusion-history/heritage-methods
sources:
  - stance: contests
    quote: |-
      The only kind of voter fraud that SEA 483 addresses is in-person voter impersonation at polling places. The record contains no evidence of any such fraud actually occurring in Indiana at any time in its history. Moreover, petitioners argue that provisions of the Indiana Criminal Code punishing such conduct as a felony provide adequate protection against the risk that such conduct will occur in the future. It remains true, however, that flagrant examples of such fraud in other parts of the country have been documented throughout this Nation’s history by respected historians and journalists, that occasional examples have surfaced in recent years, and that Indiana’s own experience with fraudulent voting in the 2003 Democratic primary for East Chicago Mayor — though perpetrated using absentee ballots and not in-person fraud — demonstrate that not only is the risk of voter fraud real but that it could affect the outcome of a close election.
    title: Crawford v. Marion County Election Board, 553 U.S. 181 (2008), lead opinion
    url: https://static.case.law/us/553/html/0181-01.html
    publisher: Supreme Court of the United States (via Caselaw Access Project)
    date: '2008-04-28'
  - stance: complicates
    quote: |-
      id | full_name | year | outcome | source | case_type | fraud_type | fraud_type_code | state
      200330 | Barry Morphew | 2022 | Barry Morphew was charged with one count of forgery and one count of a mail-in ballot offense after submitting a completed absentee ballot on behalf of his missing wife during the 2020 general election in Chaffee County. Morphew told the FBI he submitted the fraudulent ballot because he "wanted Trump to win." He pleaded guilty to one felony charge of forgery and was sentenced to one year of probation. He was also fined and assessed court costs of $600. | https://herit.ag/3dwxSnD,https://herit.ag/3A0olNf | Criminal Conviction | Fraudulent use of absentee ballots ,Impersonation at the polls | FUAB, IFAP | CO
    title: Election Fraud Map cases (data file vfdb.csv, archived 27 July 2026)
    url: https://electionfraud.heritage.org/
    fileUrl: https://web.archive.org/web/20260727163153/https://electionfraud.heritage.org/static/data/vfdb.csv
    localFile: datasets/electionfraud.heritage.org/vfdb.csv
    publisher: The Heritage Foundation
    date: '2026-07-27'
  - stance: complicates
    quote: >-
      The Election Fraud Map displays a sampling of proven instances of election fraud. Every case ended in a finding that the individual engaged in wrongdoing in an election hoping to affect its outcome—or that the results were sufficiently in question to be overturned. While not comprehensive, this map demonstrates vulnerabilities in the election process and the ways in which fraud is committed.
    title: 'Election Fraud Map: A Sampling of Proven Instances of Election Fraud'
    url: https://web.archive.org/web/20260104115156/https://electionfraud.heritage.org/
    publisher: The Heritage Foundation
    date: '2025-12-12'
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
  detected-is-a-floor: {whole: true}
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
