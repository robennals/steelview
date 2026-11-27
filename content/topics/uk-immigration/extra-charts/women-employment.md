---
formerly: integration-outcomes/women-employment
sources:
  - stance: complicates
    quote: >-
      The report cites cultural religious reasons for the differences between men and women in employment rates in the combined Pakistani and Bangladeshi ethnic group – 75% for men compared, with 46% for women in 2022.
    title: Employment (Ethnicity facts and figures)
    url: https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/employment/employment/latest/
    publisher: Department for Work and Pensions (Ethnicity facts and figures)
    date: '2023-11-28'
  - stance: supports
    quote: >-
      Percentages are worked out using the total working age population (people aged 16 to 64 years).
    title: 'Employment (Ethnicity facts and figures): by ethnicity and gender'
    url: https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/employment/employment/latest
    fileUrl: https://www.ethnicity-facts-figures.service.gov.uk/work-pay-and-benefits/employment/employment/latest/downloads/by-ethnicity-and-gender-table.csv
    localFile: datasets/ethnicity-facts-figures.service.gov.uk/employment-by-ethnicity-and-gender-table.csv
    publisher: Department for Work and Pensions (Ethnicity facts and figures)
    date: '2023-11-28'
figure:
  kind: barChart
  title: 'Employment by sex and ethnic group'
  subtitle: 'Women and men aged 16 to 64, Great Britain, 2022'
  description: "The share of women and men aged 16 to 64 in work in Great Britain in 2022, by ethnic group. Every group in the published breakdown is shown, ranked by the rate for women."
  valueLabel: "Share aged 16 to 64 in work"
  categoryLabel: "Ethnic group"
  format: {unit: percent}
  domainMax: 100
  sources: [2]
  note: "Annual Population Survey, 2022."
  series:
    - {key: women, label: "Women"}
    - {key: men, label: "Men"}
  items:
    - label: "White other"
      values: {women: 79, men: 86}
    - label: "White British"
      values: {women: 74, men: 79}
    - label: "All"
      values: {women: 72, men: 79}
      highlight: true
    - label: "Mixed"
      values: {women: 71, men: 67}
    - label: "Indian"
      values: {women: 70, men: 84}
    - label: "Asian other"
      values: {women: 68, men: 75}
    - label: "Black"
      values: {women: 66, men: 74}
    - label: "Other"
      values: {women: 60, men: 75}
    - label: "Pakistani and Bangladeshi"
      values: {women: 46, men: 75}
observationMarks:
  gap-is-among-women: {rows: ["Pakistani and Bangladeshi"]}
---
## Observations {#women-employment--observations-women-employment}

### The remaining gap is mainly among women {#women-employment--gap-is-among-women}

In 2022, 75% of Pakistani and Bangladeshi men were in work and 46% of women. The publisher notes that the Commission on Race and Ethnic Disparities cited cultural and religious reasons for this difference. [1](#source-women-employment-1)
