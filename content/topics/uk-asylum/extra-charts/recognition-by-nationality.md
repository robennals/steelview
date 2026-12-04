---
formerly: asylum-claims-and-decisions/recognition-by-nationality
sources:
  - eurostat-2026-recognition-rates-by-citizenship
  - migration-observatory-2026-uk-grants-above-eu-by-nationality
  - eurostat-2026-first-instance-decisions-dataset
  - home-office-2026-initial-decisions-dataset
  - home-office-2026-boat-claims-and-withdrawals-table
figure:
  kind: barChart
  title: 'UK and EU27 grant rates by nationality'
  subtitle: 'Top UK nationalities and Syria, first decisions, 2025'
  description: >-
    For the nationalities with the most UK initial decisions in 2025, plus Syria: the share of first-instance decisions that were positive in the UK and across the EU27. People, including dependants.
  valueLabel: Positive decisions as a share of all first-instance decisions
  categoryLabel: Nationality
  format: {unit: percent, decimals: 1}
  domainMax: 100
  sources: [3, 4]
  series:
    - {key: uk, label: UK}
    - {key: eu27, label: EU27}
  items:
    - {label: Pakistan, values: {uk: 32.4, eu27: 24.4}}
    - {label: Afghanistan, values: {uk: 38.7, eu27: 73.3}}
    - {label: Eritrea, values: {uk: 87.3, eu27: 78.3}}
    - {label: Iran, values: {uk: 62.0, eu27: 31.0}}
    - {label: Sudan, values: {uk: 94.3, eu27: 70.7}}
    - {label: Bangladesh, values: {uk: 13.0, eu27: 10.4}}
    - {label: Turkey, values: {uk: 19.6, eu27: 12.8}}
    - {label: Vietnam, values: {uk: 18.7, eu27: 3.1}}
    - {label: Somalia, values: {uk: 37.1, eu27: 62.7}}
    - {label: India, values: {uk: 0.6, eu27: 5.2}}
    - {label: Syria, values: {uk: 10.9, eu27: 28.9}}
  note: >-
    Eurostat migr_asydcfsta for the EU27; Asy_D02 (main applicants and dependants) for the UK. Both count positive first-instance decisions over all first-instance decisions, excluding withdrawals.
observationMarks:
  uk-and-eu-by-nationality: {rows: ["Afghanistan", "Somalia", "Iran", "Sudan", "Vietnam"]}
derivedFigures:
  - method: ratio-percent
    figure: 18.7%
    numerator: 33413
    denominator: 178845
    decimals: 1
---
## Observations {#recognition-by-nationality--observations-recognition-by-nationality}

### For the same nationality, UK and EU rates differ in both directions {#recognition-by-nationality--uk-and-eu-by-nationality}

The UK has granted higher rates than the EU for most of its main nationalities since 2018, but grants Afghans far less often: 51% against 81% in 2024, [2](#source-recognition-by-nationality-2) and in 2025 the EU granted 73% of Afghans. [1](#source-recognition-by-nationality-1) In 2025 the UK also granted Somalis and Syrians at lower rates than the EU, and Iranians, Sudanese and Vietnamese at higher ones.
