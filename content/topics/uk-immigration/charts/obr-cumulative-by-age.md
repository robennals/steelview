---
formerly: immigration-economy-and-public-finances/obr-cumulative-by-age
sources:
  - stance: supports
    quote: "An illustrative migrant worker arriving to the UK at this age and earning the average UK salary is a net fiscal contributor (green line) by their second year. By contrast, an average resident of the same age is still a net fiscal recipient and does not become a net fiscal contributor until their 40s. This is because, unlike the UK resident, the migrant has not previously consumed UK public services, particularly education and health in their childhood."
    title: "Fiscal risks and sustainability – September 2024 (CP 1142, corrected 14 November 2024), paragraph 4.33"
    url: "https://obr.uk/docs/dlm_uploads/Fiscal-risks-and-sustainability-report-September-2024-1.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-09-12"
  - stance: supports
    quote: "Earnings. Due to the differences in taxes paid over the working life, a higher wage migrant worker is more fiscally beneficial than the average UK resident (black line) over their lifetime. For example, a high-wage migrant earning 30 per cent more than the UK average would still be a net benefit to the public finances even if they lived to 100."
    title: "Fiscal risks and sustainability – September 2024 (CP 1142, corrected 14 November 2024), paragraph 4.33"
    url: "https://obr.uk/docs/dlm_uploads/Fiscal-risks-and-sustainability-report-September-2024-1.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-09-12"
  - stance: supports
    quote: "However, an illustrative low wage migrant worker arriving at 25 and earning half the UK average becomes less fiscally beneficial (yellow line) than the average UK resident in their early 40s."
    title: "Fiscal risks and sustainability – September 2024 (CP 1142, corrected 14 November 2024), paragraph 4.33"
    url: "https://obr.uk/docs/dlm_uploads/Fiscal-risks-and-sustainability-report-September-2024-1.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-09-12"
  - stance: complicates
    quote: "Average-and high-wage representative migrants are more fiscally beneficial in their mid-life compared to the previous chart but broadly unchanged at older ages. The representative low-wage migrant is significantly less fiscally beneficial, and substantially so at older ages."
    title: "Fiscal risks and sustainability – September 2024 (CP 1142, corrected 14 November 2024), correction slip"
    url: "https://obr.uk/docs/dlm_uploads/Fiscal-risks-and-sustainability-report-September-2024-1.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-11-14"
  - stance: complicates
    quote: "Given the wide range of possible households we have opted to model a more typical migrant on a work visa and no dependants."
    title: "Fiscal risks and sustainability – September 2024 (CP 1142, corrected 14 November 2024), paragraph 4.34"
    url: "https://obr.uk/docs/dlm_uploads/Fiscal-risks-and-sustainability-report-September-2024-1.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-09-12"
  - stance: supports
    quote: "Chart 4.13: Cumulative fiscal impact of representative migrants"
    title: "Fiscal risks and sustainability – September 2024: chapter 4 charts and tables, sheet C4.13"
    url: https://obr.uk/frs/fiscal-risks-and-sustainability-september-2024/
    fileUrl: https://obr.uk/docs/dlm_uploads/Chapter-4-charts-and-tables-FRS-September-2024-1.xlsx
    localFile: datasets/obr.uk/Chapter-4-charts-and-tables-FRS-September-2024-1.xlsx
    publisher: Office for Budget Responsibility
    date: "2024-11-14"
  - stance: complicates
    quote: "For example, as the graph below shows, an ‘average-wage’ migrant who arrives aged 25 will make a net lifetime contribution of around £405,000 if they live to the age of 82."
    title: "Here To Stay? Estimating the Scale and Cost of Long-Term Migration"
    url: "https://cps.org.uk/wp-content/uploads/2025/09/Here-to-stay.pdf"
    publisher: Centre for Policy Studies
    date: "2025-02-09"
  - stance: supports
    quote: In our central model, using the OBR’s extremely optimistic assumptions about migrant earnings, the lifetime net fiscal cost to the state would be £234 billion – equivalent to a bill of £8,200 for every UK household, albeit spread out over decades.
    title: Here To Stay? Estimating the Scale and Cost of Long-Term Migration
    url: https://cps.org.uk/wp-content/uploads/2025/09/Here-to-stay.pdf
    publisher: Centre for Policy Studies
    date: 2025-02-09
  - stance: supports
    quote: The total lifetime cost of the 2021-2025 migrants expected to receive ILR in the years from 2026 to 2030 is roughly £622.5 bn in real terms if undiscounted, and £154 bn if discounted at the 3.5% rate suggested by the HM Treasury Green Book. This total fiscal black hole represents a £20,000 liability for every household in the UK.
    title: The Cost of the Boriswave
    url: https://www.reformparty.uk/the-cost-of-the-boriswave.pdf
    publisher: Reform UK
    date: 2026-04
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
