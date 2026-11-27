---
formerly: asylum-claims-and-decisions/grant-rate-by-nationality
sources:
  - stance: supports
    quote: >-
      Among the top 10 nationalities receiving initial decisions, Sudan (92%) and Eritrea (84%) had the highest proportion of claims granted in the YE June 2026, as shown in Figure 3. Some nationalities have a lower grant rate, with Bangladesh (11%), Syria (10%) and particularly India (1%) seeing a low proportion of claims being granted at initial decision.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: supports
    quote: >-
      The grant rate for Syrian nationals has decreased substantially, from 98% in the YE June 2025 to 10% in the latest year. Furthermore, the grant rate for Pakistani nationals fell considerably, from 46% to 25%.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      The decline in overall grant rates may be linked to changes introduced by the Nationality and Borders Act 2022 (NABA), which raised the standard of proof in asylum claims. Applicants are now required to demonstrate, “on the balance of probabilities”, that they would face persecution if returned to their country of origin – a higher threshold than the previous “reasonable degree of likelihood” standard see ‘Understanding the Policy’ above). Among the top 10 nationalities of asylum seekers in 2025, all experienced rising grant rates between 2018 and 2022, followed by a decline from 2023, except for Sudanese nationals (Figure 5).
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
  - stance: supports
    quote: "Asy_D02: Asylum initial decisions, 2001 Q1 to 2026 Q2 - dataset"
    title: Asylum claims and initial decisions detailed datasets, year ending June 2026
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c2d7c9205b515d421eeb/asylum-claims-datasets-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/asylum-claims-datasets-jun-2026.xlsx
    publisher: Home Office
    date: 2026-08-27
figure:
  kind: barChart
  title: 'UK grant rate by nationality'
  subtitle: 'Initial decisions, ten biggest nationalities and Syria, 2022 and 2025'
  description: >-
    Main applicants. The ten nationalities with the most initial decisions in 2025, plus Syria, and all nationalities together.
  valueLabel: Share of initial decisions that were grants
  categoryLabel: Nationality
  format: {unit: percent, decimals: 1}
  domainMax: 100
  sources: [4, 2]
  style: dumbbell
  series:
    - {key: y2022, label: '2022'}
    - {key: y2025, label: '2025'}
  items:
    - {label: All nationalities, values: {y2022: 75.9, y2025: 42.1}, highlight: true}
    - {label: Pakistan, values: {y2022: 59.8, y2025: 35.3}}
    - {label: Afghanistan, values: {y2022: 97.5, y2025: 33.8}}
    - {label: Eritrea, values: {y2022: 98.3, y2025: 87.4}}
    - {label: Iran, values: {y2022: 79.8, y2025: 58.4}}
    - {label: Sudan, values: {y2022: 83.2, y2025: 94.4}}
    - {label: Bangladesh, values: {y2022: 35.4, y2025: 15.6}}
    - {label: Turkey, values: {y2022: 80.1, y2025: 18.8}}
    - {label: Vietnam, values: {y2022: 73.8, y2025: 19.0}}
    - {label: Somalia, values: {y2022: 78.4, y2025: 35.0}}
    - {label: India, values: {y2022: 4.8, y2025: 0.5}}
    - {label: Syria, values: {y2022: 98.4, y2025: 9.3}, detail: 'Home Office rolling years: 98% in the year to June 2025, 10% in the year to June 2026'}
  note: >-
    Calculated from Asy_D02: grants of protection and other leave divided by grants plus refusals, main applicants, by year of decision. Syria is added beyond the top ten because the Home Office singles out its fall. Some 2022 bases are small: Bangladesh 297, Somalia 273 and India 228 decisions.
observationMarks:
  grant-rates-by-nationality: {rows: ["Sudan", "Eritrea", "Bangladesh", "Syria", "India"]}
  within-nationality-falls: {rows: ["Syria", "Pakistan"]}
  sudanese-and-eritreans-mostly-granted: {rows: ["Sudan", "Eritrea"]}
---
## Observations {#grant-rate-by-nationality--observations-grant-rate-by-nationality}

### Grant rates differ widely by nationality {#grant-rate-by-nationality--grant-rates-by-nationality}

In the year to June 2026, 92% of Sudanese and 84% of Eritrean claims decided were granted, against 11% for Bangladeshis, 10% for Syrians and 1% for Indians. [1](#source-grant-rate-by-nationality-1)

### Most Sudanese and Eritrean claims were granted in 2025 {#grant-rate-by-nationality--sudanese-and-eritreans-mostly-granted}

Sudan and Eritrea had the highest initial grant rates of the main nationalities in the chart in 2025, and again in the year to June 2026, at 92% and 84%. [1](#source-grant-rate-by-nationality-1) [4](#source-grant-rate-by-nationality-4)

### Rates fell within most nationalities, steeply for some {#grant-rate-by-nationality--within-nationality-falls}

The Syrian grant rate fell from 98% to 10% in a year, and the Pakistani rate from 46% to 25%. [2](#source-grant-rate-by-nationality-2) Of the ten nationalities with most decisions in 2025, only Sudan was granted at a higher rate than in 2022. [3](#source-grant-rate-by-nationality-3)
