---
formerly: immigration-economy-and-public-finances/obr-cumulative-by-age
sources:
  - obr-2024-average-wage-migrant-net-contributor
  - obr-2024-high-wage-migrant-more-beneficial
  - obr-2024-low-wage-migrant-worse-by-early-40s
  - obr-2024-low-wage-migrant-less-beneficial
  - obr-2024-models-single-work-visa-migrant
  - obr-2024-cumulative-fiscal-impact-by-wage
  - centre-for-policy-studies-2025-average-wage-migrant-adds-405000
  - centre-for-policy-studies-2025-ilr-cohort-costs-234-billion-short
  - reform-uk-2026-ilr-cohort-costs-622-billion
figure:
  kind: barChart
  replaces: ["chart-obr-cumulative-age-66", "chart-obr-cumulative-age-82", "chart-obr-cumulative-age-100"]
  title: 'Lifetime fiscal impact by age'
  subtitle: 'Stylised profiles of migrants and a UK resident, to ages 66, 82, 100'
  description: "Illustrative running totals of tax paid minus public spending received to ages 66, 82 and 100, for migrants and a UK resident. These are stylised profiles from the Office for Budget Responsibility: a migrant worker arriving at 25 on three wage levels, and a representative UK resident counted from birth. Not discounted."
  valueLabel: "Cumulative taxes minus spending"
  categoryLabel: "Profile"
  format: {unit: currency, currency: GBP}
  sources: [6, 1, 4]
  note: "Read from the OBR's published chart data (sheet C4.13, as corrected on 14 November 2024), in £ thousand and rounded here to the nearest thousand pounds. Cumulative tax paid minus public spending received, from birth for the resident and from arrival at 25 for the migrants. The migrant lines include visa fees and the health surcharge, no welfare for five years, and £20,000 of public investment per arrival; they exclude dependants. The OBR presents this as a stylised illustration, not a forecast for any real cohort."
  series:
    - {key: age-66, label: "To age 66"}
    - {key: age-82, label: "To age 82"}
    - {key: age-100, label: "To age 100"}
  items:
    - label: "High-wage migrant"
      detail: "30% above average pay"
      values: {age-66: 1247000, age-82: 1010000, age-100: 252000}
    - label: "Average-wage migrant"
      values: {age-66: 722000, age-82: 405000, age-100: -405000}
    - label: "Representative UK resident"
      values: {age-66: 309000, age-82: -7000, age-100: -818000}
      highlight: true
    - label: "Low-wage migrant"
      detail: "Half of average pay"
      values: {age-66: -198000, age-82: -653000, age-100: -1555000}
observationMarks:
  old-age-reverses-gains: {rows: ["High-wage migrant", "Average-wage migrant"]}
  earnings-and-age-decide: {rows: ["High-wage migrant", "Low-wage migrant"]}
  obr-profiles-behind-cps: {rows: ["Average-wage migrant"]}
  childhood-paid-for-elsewhere: {rows: ["Average-wage migrant", "Representative UK resident"]}
---
## Observations {#obr-cumulative-by-age--observations-obr-cumulative-by-age}

### Earnings and age at arrival decide the result {#obr-cumulative-by-age--earnings-and-age-decide}

In the OBR's stylised profiles, a migrant arriving at 25 on average pay is a net contributor "by their second year", while a resident of the same age becomes one only in their 40s. A migrant earning 30 per cent above average stays a net benefit even living to 100; one on half the average falls behind the average resident in their early 40s. [1](#source-obr-cumulative-by-age-1) [2](#source-obr-cumulative-by-age-2) [3](#source-obr-cumulative-by-age-3)

### These profiles are the basis of the £234bn estimate {#obr-cumulative-by-age--obr-profiles-behind-cps}

The Centre for Policy Studies read these OBR profiles to age 82 for its 2025 estimate — for example, about £405,000 for an average-wage migrant arriving at 25 — and applied them to projected settlement numbers. [7](#source-obr-cumulative-by-age-7) [6](#source-obr-cumulative-by-age-6)

### Old age reverses most of the gains {#obr-cumulative-by-age--old-age-reverses-gains}

Every line falls after state pension age as health, care and pension costs mount. The correction of November 2024 made the low-wage migrant "significantly less fiscally beneficial, and substantially so at older ages". The OBR's representative migrant has no dependants; the OBR says it chose "a more typical migrant on a work visa and no dependants". [4](#source-obr-cumulative-by-age-4) [5](#source-obr-cumulative-by-age-5) [6](#source-obr-cumulative-by-age-6)

## Subtleties {#obr-cumulative-by-age--subtleties-obr-cumulative-by-age}

### Why the migrant is ahead at first {#obr-cumulative-by-age--childhood-paid-for-elsewhere}

The migrant arriving at 25 becomes a net contributor before a resident of the same age because the migrant's childhood education and health were paid for elsewhere. [1](#source-obr-cumulative-by-age-1) [2](#source-obr-cumulative-by-age-2) [3](#source-obr-cumulative-by-age-3)
