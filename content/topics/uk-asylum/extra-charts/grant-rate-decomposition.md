---
formerly: asylum-claims-and-decisions/grant-rate-decomposition
sources:
  - stance: complicates
    quote: >-
      The overall grant rate can vary for a number of reasons, including the mix of nationalities claiming asylum, the objective country situation at the date of decision, and the protection needs of those who claim asylum in the UK. It can also be affected by operational resourcing and policy decisions, such as changes to the types of cases prioritised for decisions.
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
comparison:
  title: 'Nationality mix and the UK grant rate'
  subtitle: 'Initial decisions, main applicants, 2022 and 2025, with two what-ifs'
  description: >-
    UK initial grant rate, main applicants: the actual 2022 and 2025 rates, and two counterfactuals that hold either the nationality mix or each nationality's own grant rate at its 2022 level.
  unit: percent
  valueLabel: Initial grant rate
  domainMax: 100
  sources:
    - 3
  items:
    - label: Actual 2022
      value: 75.9
      highlight: true
    - label: 2025 mix, 2022 rates
      value: 68.5
    - label: 2022 mix, 2025 rates
      value: 46.4
    - label: Actual 2025
      value: 42.1
      highlight: true
  note: >-
    A standard shift-share calculation over every nationality in Asy_D02. "2025 mix, 2022 rates" weights each nationality's 2022 grant rate by its share of 2025 decisions; "2022 mix, 2025 rates" does the reverse. Where a nationality had no decisions in the other year, its own rate is used. The answer depends on treating each nationality as one group; changes in who claims within a nationality show up as within-nationality change.
observationMarks:
  why-the-grant-rate-fell: {rows: ["Actual 2022", "Actual 2025"]}
---
## Observations {#grant-rate-decomposition--observations-grant-rate-decomposition}

### Most of the 2022–2025 fall came within nationalities, not from a changed mix {#grant-rate-decomposition--why-the-grant-rate-fell}

Applying each nationality's 2022 grant rate to the 2025 mix of decisions gives a rate about seven points below 2022's. Applying 2025 rates to the 2022 mix gives a rate close to 2025's. So the shift towards lower-grant nationalities such as Pakistanis, Bangladeshis and Indians explains a minority of the fall; lower rates for the same nationalities, notably Afghans, Syrians, Turks and Vietnamese, explain most of it. This calculation cannot say why rates fell within a nationality: a higher standard of proof, changed country conditions and a different mix of cases decided are all candidates. [1](#source-grant-rate-decomposition-1) [2](#source-grant-rate-decomposition-2)
