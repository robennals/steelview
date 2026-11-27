---
formerly: asylum-claims-and-decisions/recognition-by-nationality
sources:
  - stance: supports
    quote: >-
      Among the 5 citizenships with the highest number of first instance decisions in 2025, Venezuelans (92%), Afghans (73%) and Turks (13%) had the highest recognition rates.
    title: Asylum decisions down by 18% in 2025
    url: >-
      https://ec.europa.eu/eurostat/web/products-eurostat-news/w/ddn-20260424-1
    publisher: Eurostat
    date: '2026-04-24'
  - stance: complicates
    quote: >-
      Since 2018, the UK has had higher grant rates than the EU for most of the top nationalities seeking protection in the UK. As grant rates have fallen in the UK, the gap between UK and EU outcomes has narrowed—although in 2024 it remained substantially higher for Iranian, Pakistani, Sudanese, and Vietnamese nationals (Figure 5). The exception is Afghan asylum seekers, who had much lower grant rates in the UK (51%) compared with the EU (81%) in 2024.
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
  - stance: supports
    quote: >-
      First instance decisions on applications by type of decision, citizenship, age and sex - annual aggregated data
    title: >-
      First instance decisions on applications by type of decision, citizenship, age and sex – annual aggregated data (migr_asydcfsta)
    url: >-
      https://ec.europa.eu/eurostat/databrowser/view/migr_asydcfsta/default/table
    publisher: Eurostat
    date: '2026-10-28'
  - stance: supports
    quote: "Asy_D02: Asylum initial decisions, 2001 Q1 to 2026 Q2 - dataset"
    title: Asylum claims and initial decisions detailed datasets, year ending June 2026
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c2d7c9205b515d421eeb/asylum-claims-datasets-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/asylum-claims-datasets-jun-2026.xlsx
    publisher: Home Office
    date: 2026-08-27
  - stance: complicates
    quote: |-
      Table 1: Small boat arrivals claiming asylum and initial decision outcomes on their claims, by arrival date, January 2018 to December 2025

       | January 2018 to December 2025 (people) | January 2018 to December 2025 (cases)
      Asylum claims | 178,845 | 162,007
      Withdrawn / Received an administrative outcome | 33,413 | 31,495
    title: How many small boat arrivals have claimed asylum or been referred to the National Referral Mechanism? (Table 1)
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-march-2026/how-many-small-boat-arrivals-have-claimed-asylum-or-been-referred-to-the-national-referral-mechanism
    publisher: Home Office
    date: 2026-07-16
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
