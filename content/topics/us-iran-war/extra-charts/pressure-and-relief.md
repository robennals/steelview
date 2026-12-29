---
sources:
  - agence-europe-2008-eu-rewards-belarus-prisoner-releases       # 1
  - hrw-2009-belarus-last-prisoners-freed-travel-ban-suspended    # 2
  - aca-2018-libya-sanctions-for-disarmament-quid-pro-quo         # 3
  - hrw-2010-libya-ties-grew-despite-abuses                       # 4
  - crs-2021-burma-sanctions-waived-for-prisoner-releases         # 5
  - hrw-2013-burma-prisoners-freed-sanctions-eased                # 6
  - treasury-2021-burma-coup-sanctions                            # 7
  - hrw-2016-cuba-53-prisoners-freed-in-deal                      # 8
  - hrw-2017-cuba-detentions-highest-in-six-years                 # 9
  - hrw-2016-belarus-six-freed-eu-suspends-sanctions              # 10
  - hrw-2017-belarus-eu-lifts-sanctions                           # 11
  - hrw-2021-belarus-25000-detained-after-election                # 12
  - hrw-2016-iran-executions-rose-in-deal-year                    # 13
  - ihrngo-2026-executions-by-year-2008-2025                      # 14
  - hrw-2018-uzbekistan-some-political-prisoners-freed            # 15
  - hrw-2023-uzbekistan-cotton-boycott-ended                      # 16
  - ap-2025-belarus-frees-52-as-us-eases-belavia-sanctions        # 17
  - hrw-2026-belarus-releases-but-1110-still-held                 # 18
  - piie-2008-sanctions-succeed-one-third                         # 19
  - peksen-2009-sanctions-worsen-human-rights                     # 20
figure:
  kind: dataTable
  title: Pressure, then relief, in exchange for change
  subtitle: Eight bargains with authoritarian governments, 2003–2025
  description: >-
    Cases where outsiders eased sanctions as an authoritarian government freed prisoners or gave up weapons, and what followed.
    The cases are well-known bargains named for this topic, not a sample of every sanctions episode.
  caption: One card per bargain, oldest first
  layout: timeline
  leadColumn: changed
  sources: [1]
  note: >-
    The cases were chosen because they are the bargains most often cited in arguments about combining pressure with offers of relief. They are not every case, and a list of the ones that failed to produce any change would be longer.
    Libya and Iran are included because their deals traded sanctions relief for limits on weapons; neither deal was about human rights.
    Each card cites the sources for each of its cells.
  columns:
    - {key: case, label: Country and years, rowHeader: true}
    - {key: pressure, label: Pressure from outside, sortable: false}
    - {key: offer, label: What was offered or lifted, sortable: false}
    - {key: changed, label: What the government did, sortable: false}
    - {key: after, label: What followed, sortable: false}
  rows:
    - case: Belarus, 2008
      pressure: {value: 'EU travel ban on President Lukashenka; US sanctions on the state oil company Belneftekhim', sources: [2]}
      offer: {value: 'EU suspended the travel ban for six months, intending to "reward" progress', sources: [1, 2]}
      changed: {value: 'Released its last remaining political prisoners in August 2008', sources: [2]}
      after: {value: 'New political prisoners: opposition leader Statkevich, arrested after he tried to run for president in 2010, was freed in 2015 under US pressure', sources: [17]}
    - case: Libya, 2003–2004
      pressure: {value: 'US sanctions from 1986 and UN sanctions from 1992, over support for terrorism', sources: [3]}
      offer: {value: 'An "explicit quid pro quo": US sanctions lifted if Libya verifiably dismantled its weapons programmes', sources: [3]}
      changed: {value: 'Renounced its weapons of mass destruction programmes in December 2003. The bargain was about weapons, not rights', sources: [3]}
      after: {value: 'Ties with the West grew "despite the government''s ongoing human rights violations"', sources: [4]}
    - case: Myanmar, 2011–2016
      pressure: {value: 'US sanctions laws on the military junta, 1989–2008', sources: [5]}
      offer: {value: 'US waived sanctions step by step, then removed most economic restrictions in October 2016', sources: [5, 6]}
      changed: {value: 'Released nearly 400 political prisoners in 2012 and abolished pre-publication censorship', sources: [6]}
      after: {value: 'Military coup on 1 February 2021, met with new US sanctions', sources: [7]}
    - case: Cuba, 2014–2015
      pressure: {value: 'US restrictions on travel and commerce', sources: [8]}
      offer: {value: 'Eased restrictions and restored diplomatic relations', sources: [8]}
      changed: {value: 'Released 53 political prisoners; dozens more remained in prison', sources: [8]}
      after: {value: 'Reports of arbitrary detention in 2016 reached their highest monthly average in six years', sources: [9]}
    - case: Belarus, 2015–2016
      pressure: {value: 'EU travel bans and asset freezes on 170 people and three entities', sources: [10]}
      offer: {value: 'EU suspended the measures in October 2015 and lifted them in February 2016', sources: [10, 11]}
      changed: {value: 'Pardoned six political prisoners in August 2015, though "the overall human rights situation in Belarus did not improve"', sources: [10]}
      after: {value: 'About 25,000 people detained in the protests after the disputed 2020 election', sources: [12]}
    - case: Iran, 2015–2016
      pressure: {value: 'Financial and economic sanctions over the nuclear programme', sources: [13]}
      offer: {value: 'Gradual removal of sanctions under the July 2015 nuclear deal', sources: [13]}
      changed: {value: 'Accepted limits on its nuclear programme. Executions "increased sharply" in 2015', sources: [13]}
      after: {value: 'Executions by IHRNGO''s count: 753 in 2014, 972 in 2015, 530 in 2016', sources: [14]}
    - case: Uzbekistan, 2016–2022
      pressure: {value: 'A pledge by over 330 international companies not to use Uzbek cotton, kept for 11 years', sources: [16]}
      offer: {value: 'The boycott ended in March 2022, once monitors found no systemic forced labour', sources: [16]}
      changed: {value: 'A new president, from 2016, freed some political prisoners and eased limits on speech', sources: [15]}
      after: {value: 'Excessive force and deaths when police met protests in Karakalpakstan in 2022', sources: [16]}
    - case: Belarus, 2025
      pressure: {value: 'US and EU sanctions, including on the national airline Belavia', sources: [17]}
      offer: {value: 'US lifted some sanctions on Belavia', sources: [17]}
      changed: {value: 'Freed 52 political prisoners in September and 123 in December, expelling them abroad', sources: [17, 18]}
      after: {value: 'At least 1,110 people still held on political grounds in December 2025', sources: [18]}
observationMarks:
  releases-came-with-relief: {rows: ["Belarus, 2008", "Myanmar, 2011–2016", "Cuba, 2014–2015", "Belarus, 2015–2016", "Belarus, 2025"]}
  gains-later-reversed: {rows: ["Belarus, 2008", "Myanmar, 2011–2016", "Cuba, 2014–2015", "Belarus, 2015–2016"]}
  weapons-deals-not-rights-deals: {rows: ["Libya, 2003–2004", "Iran, 2015–2016"]}
  uzbekistan-change-followed-new-ruler: {rows: ["Uzbekistan, 2016–2022"]}
  not-a-sample: {whole: true}
  studies-of-sanctions-and-rights: {whole: true}
---
## Observations {#pressure-and-relief--observations-pressure-and-relief}

### Governments freed prisoners when outsiders offered relief in return {#pressure-and-relief--releases-came-with-relief}

In Belarus three times, in Myanmar and in Cuba, political prisoners were freed as sanctions were eased or relations restored. The EU said in 2008 that it meant to "reward" the releases. [1](#source-pressure-and-relief-1) In 2025 an opposition leader called the release "part of the deal". [17](#source-pressure-and-relief-17)

### In most of these cases repression came back within a few years {#pressure-and-relief--gains-later-reversed}

Belarus jailed a presidential candidate in 2010, and detained thousands after the 2020 election. [17](#source-pressure-and-relief-17) [12](#source-pressure-and-relief-12) Myanmar's military seized power in 2021. [7](#source-pressure-and-relief-7) In Cuba, reported detentions in 2016 reached a six-year high. [9](#source-pressure-and-relief-9)

### The Libya and Iran deals traded relief for weapons limits, not rights {#pressure-and-relief--weapons-deals-not-rights-deals}

Both governments gave up or limited weapons work in return for sanctions relief. [3](#source-pressure-and-relief-3) [13](#source-pressure-and-relief-13) Libya's abuses continued as its ties with the West grew, and Iran's executions rose in the year of its deal, then fell the next. [4](#source-pressure-and-relief-4) [14](#source-pressure-and-relief-14)

### Uzbekistan's opening followed a change of ruler {#pressure-and-relief--uzbekistan-change-followed-new-ruler}

Releases of political prisoners began after a new president took office on his predecessor's death. [15](#source-pressure-and-relief-15) The companies' boycott ended once monitors found no systemic forced labour in the cotton harvest. [16](#source-pressure-and-relief-16)

## Subtleties {#pressure-and-relief--subtleties-pressure-and-relief}

### These are well-known bargains, not a sample {#pressure-and-relief--not-a-sample}

The cases were picked because they are the ones arguments about "carrots and sticks" cite. A count of sanctions episodes that produced no concession at all would not appear here, so the table cannot say how often such bargains work.

### Studies find sanctions alone tend to worsen repression {#pressure-and-relief--studies-of-sanctions-and-rights}

Peksen finds that sanctions "worsen government respect for physical integrity rights", and that extensive sanctions do more harm than "partial/selective" ones. [20](#source-pressure-and-relief-20) Hufbauer and colleagues found a "carrots plus sticks strategy more effective than sticks alone", and warned not to "expect quick success against autocratic regimes". [19](#source-pressure-and-relief-19)
