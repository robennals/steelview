---
formerly: outside-attempts-to-change-hostile-regimes/sanctions-ties
sources:
  # 11
  - peterson-institute-observations-world-war-i
  - belfer-center-robert-pape-dartmouth-college
  - white-rose-new-version-threat-imposition
  - austrian-institute-covering-period-contains-sanction
  - drexel-university-among-other-things-they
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
