---
formerly: outside-attempts-to-change-hostile-regimes/sanctions-ties
sources:
  # 11
  - stance: supports
    quote: |-
      204 observations from World War I to 2000 …
      Sanctions “succeed” in about one-third of the cases overall, but the success rate depends importantly on the type of objectives sought …
      Success means sanctions contributed significantly to the partial or full achievement of the foreign policy goal …
      Targets are friendly or democratic countries, rather than enemies, autocrats …
      Libya – Success at Last? …
      But only after 20+ years …
      Destabilization of either existing regime unlikely …
      Carrots plus sticks strategy more effective than sticks alone …
      Do not expect quick success against autocratic regimes
    title: 'Economic Sanctions: New Directions for the 21st Century (presentation of Economic Sanctions Reconsidered, 3rd edition)'
    url: https://www.piie.com/sites/default/files/publications/papers/hufbauer0708ppt.pdf
    publisher: Peterson Institute for International Economics (Hufbauer, Schott, Elliott and Oegg)
    date: '2008-07'
  # 12
  - stance: contests
    quote: >-
      Robert Pape of Dartmouth College challenged the findings in Economic Sanctions Reconsidered … One of the study’s coauthors, Kimberly Ann Elliott of the Institute of International Economics, argues here that Pape mischaracterizes the principal objective of the work, which, according to Elliott, was to determine if and how economic sanctions contributed to desired foreign policy outcomes—not, as Pape contends, whether they caused them.
    title: 'Why Economic Sanctions Still Do Not Work (Pape, International Security, with Elliott''s reply), abstract'
    url: https://www.belfercenter.org/publication/why-economic-sanctions-still-do-not-work
    publisher: Belfer Center for Science and International Affairs, Harvard Kennedy School
    date: '1998'
  # 13
  - stance: supports
    quote: |-
      The new version of the Threat and Imposition of Economic Sanctions (TIES) data set includes 1,412 cases in which one or more states threatened and/or imposed economic sanctions on a single target during the 1945-2005 period. …

      Sanctions were imposed in 845 of these cases (60%) leaving 567 cases that involved only threats (40%). …

      The U.S. is the primary sender in a bit over 48% of the cases …

      we see 384 cases identified as successful if we employ the strict definition of sanctions that requires total or partial acquiescence on the part of the target. Under this definition of ‘success’ sanctions may be considered successful in 27.2% of the cases, if we consider all cases, or in 37.5% of the cases for which we have data for the final outcome. …

      We see a 40.8% success rate in the pool of all cases and a remarkable 56% success rate when cases with missing final outcomes are removed. …

      The third definition based on the settlement nature scores identifies 454 successes, which translates to a 32.2% success rate in the full sample and a 44% success rate in the restricted sample.
    title: 'Threat and Imposition of Economic Sanctions 1945–2005: Updating the TIES Dataset (Morgan, Bapat and Kobayashi, Conflict Management and Peace Science 31:5), accepted manuscript'
    url: https://eprints.whiterose.ac.uk/126201/
    publisher: White Rose Research Online (University of Leeds)
    date: '2014'
  # 14
  - stance: complicates
    quote: >-
      Covering the period 1950-2023, it contains 1,547 sanction cases … The GSDB excludes sanction threats. Additionally, the GSDB defines nine political objectives (policy change, regime destabilization, ending territorial conflict, war prevention, ending war, terrorism, human rights violation, restoration of democracy, and other objectives that do not fit into any of the aforementioned categories) and five objective-specific success score categories (total success, partial success, negotiation settlement, failure, and ongoing for cases that have not been repealed) for each sanction objective.
    title: 'The Global Sanctions Data Base – Release 4 (WIFO Working Paper 681/2024)'
    url: https://wifo.ac.at/wp-content/uploads/upload-4033/wp_2024_681.pdf
    publisher: Austrian Institute of Economic Research (WIFO)
    date: '2024-07'
  # 15
  - stance: complicates
    quote: >-
      Among other things, they found that more than 190 countries have imposed sanctions, and that the rate of success has been 30 to 50 percent.
    title: Economics Faculty Create First-Ever Global Sanctions Data Base
    url: https://www.lebow.drexel.edu/news/economics-faculty-create-first-ever-global-sanctions-data-base
    publisher: Drexel University LeBow College of Business
    date: '2021-08-06'
figure:
  kind: barChart
  title: How often sanctions succeed
  subtitle: Under three definitions of success, TIES dataset, 1945–2005
  description: Share of the 1,412 threatened or imposed sanctions cases counted as successes in the TIES dataset, under each of its three definitions of success, for all cases and for the cases with a known outcome.
  valueLabel: '% of cases counted as a success'
  categoryLabel: Definition of success
  format: {unit: percent, decimals: 1}
  sort: none
  domainMax: 100
  sources: [3]
  note: From the authors' Table 1 and text. TIES includes trade disputes (672 of the 1,412 cases are trade-only) and threats that were never carried out (567 cases); the US is the primary sender in a bit over 48% of cases. A slice for security goals against US adversaries alone would need the case file, which was not downloaded.
  series:
    - {key: all, label: All cases}
    - {key: known, label: Cases with a known outcome}
  items:
    - label: 'Strict: target gives in fully or partly'
      values: {all: 27.2, known: 37.5}
    - label: Coders' settlement scores
      values: {all: 32.2, known: 44}
    - label: 'Relaxed: adds negotiated settlements'
      values: {all: 40.8, known: 56}
observationMarks:
  sanctions-weak-against-adversaries: {whole: true}
  sanctions-success-depends-on-definition: {rows: ["Strict: target gives in fully or partly", "Relaxed: adds negotiated settlements"]}
  gsdb-range: {rows: ["Strict: target gives in fully or partly", "Relaxed: adds negotiated settlements"]}
---
## Observations {#sanctions-ties--observations-sanctions-ties}

### How often sanctions work depends on what counts as success {#sanctions-ties--sanctions-success-depends-on-definition}

In the TIES data, the success rate roughly doubles between the strictest count over all cases and the relaxed count over cases with a known outcome. [3](#source-sanctions-ties-3) Counting negotiated settlements as success, as the relaxed definition does, means the sender also gave something up. [3](#source-sanctions-ties-3)

Hufbauer and colleagues count a success when sanctions "contributed significantly" to the goal, and find one in "about one-third" of 204 cases. [1](#source-sanctions-ties-1) Pape argued that sanctions must have caused the result, not merely contributed; his stricter count was not read here. [2](#source-sanctions-ties-2)

### Sanctions do worse against enemies and autocrats {#sanctions-ties--sanctions-weak-against-adversaries}

Hufbauer and colleagues find sanctions more likely to work when targets are "friendly or democratic countries, rather than enemies, autocrats". [1](#source-sanctions-ties-1) For Iran and North Korea they judged "destabilization of either existing regime unlikely", and found "carrots plus sticks" more effective than sticks alone. [1](#source-sanctions-ties-1)

### A newer dataset gives a wider range, without a stated definition {#sanctions-ties--gsdb-range}

The Global Sanctions Data Base, the largest set here, scores each imposed sanction by its objective, one of which is "regime destabilization". [4](#source-sanctions-ties-4) Its authors' 2021 announcement put the success rate at "30 to 50 percent", without saying which outcomes count. [5](#source-sanctions-ties-5)
