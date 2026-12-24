---
sources:
  - anthropic-2026-lobbying-third-quarter
  - openai-2026-lobbying-third-quarter
  - meta-2026-lobbying-third-quarter
  - anthropic-2024-lobbying-first-quarter
  - openai-2024-lobbying-first-quarter
figure:
  kind: smallMultiples
  title: What AI companies spend on lobbying Washington
  subtitle: Dollars each quarter, January 2023 – September 2026
  description: >-
    What seven AI companies told Congress they spent on lobbying each quarter, on every subject, not only AI.
    All panels share one scale. Companies must report this by law.
  valueLabel: Dollars spent on lobbying in the quarter
  periodLabel: Quarter starting
  format: {unit: currency, currency: USD, compact: true}
  coverage:
    from: '2023-01'
    to: '2026-07'
    note: >-
      OpenAI, Anthropic and Nvidia start with their first filing of their own. Where a company corrected a report, the corrected figure is used. We found no filings under the name xAI.
  valuesFrom: Quarterly LD-2 reports filed by each company, read from Congress's lobbying database at lda.gov
  sources: [1, 2, 3, 4, 5]
  note: Totals are rounded by the companies, usually to $10,000. The reports list the subjects lobbied on, but not how much went on each.
  panels:
    - name: Meta
      source: 3
      points:
        - {period: '2023-01', value: 4590000}
        - {period: '2023-04', value: 4910000}
        - {period: '2023-07', value: 5140000}
        - {period: '2023-10', value: 4660000}
        - {period: '2024-01', value: 7640000}
        - {period: '2024-04', value: 5920000}
        - {period: '2024-07', value: 5290000}
        - {period: '2024-10', value: 5580000}
        - {period: '2025-01', value: 7990000}
        - {period: '2025-04', value: 5960000}
        - {period: '2025-07', value: 5840000}
        - {period: '2025-10', value: 6500000}
        - {period: '2026-01', value: 7080000}
        - {period: '2026-04', value: 5990000}
        - {period: '2026-07', value: 5880000}
    - name: Amazon
      points:
        - {period: '2023-01', value: 4630000}
        - {period: '2023-04', value: 4420000}
        - {period: '2023-07', value: 4340000}
        - {period: '2023-10', value: 4460000}
        - {period: '2024-01', value: 4350000}
        - {period: '2024-04', value: 4470000}
        - {period: '2024-07', value: 4380000}
        - {period: '2024-10', value: 4670000}
        - {period: '2025-01', value: 4380000}
        - {period: '2025-04', value: 4460000}
        - {period: '2025-07', value: 4350000}
        - {period: '2025-10', value: 4590000}
        - {period: '2026-01', value: 4380000}
        - {period: '2026-04', value: 4360000}
        - {period: '2026-07', value: 4490000}
    - name: Google
      points:
        - {period: '2023-01', value: 2820000}
        - {period: '2023-04', value: 3430000}
        - {period: '2023-07', value: 2960000}
        - {period: '2023-10', value: 2820000}
        - {period: '2024-01', value: 3080000}
        - {period: '2024-04', value: 2960000}
        - {period: '2024-07', value: 3200000}
        - {period: '2024-10', value: 3070000}
        - {period: '2025-01', value: 3010000}
        - {period: '2025-04', value: 3170000}
        - {period: '2025-07', value: 3570000}
        - {period: '2025-10', value: 3350000}
        - {period: '2026-01', value: 2860000}
        - {period: '2026-04', value: 3570000}
        - {period: '2026-07', value: 3230000}
    - name: Microsoft
      points:
        - {period: '2023-01', value: 2220000}
        - {period: '2023-04', value: 2300000}
        - {period: '2023-07', value: 2330000}
        - {period: '2023-10', value: 2120000}
        - {period: '2024-01', value: 2278000}
        - {period: '2024-04', value: 2356000}
        - {period: '2024-07', value: 2540000}
        - {period: '2024-10', value: 2250000}
        - {period: '2025-01', value: 2350000}
        - {period: '2025-04', value: 2570000}
        - {period: '2025-07', value: 2020000}
        - {period: '2025-10', value: 2420000}
        - {period: '2026-01', value: 2390000}
        - {period: '2026-04', value: 2690000}
        - {period: '2026-07', value: 2440000}
    - name: Nvidia
      coverage: {from: '2025-01', to: '2026-07'}
      points:
        - {period: '2025-01', value: 940000}
        - {period: '2025-04', value: 620000}
        - {period: '2025-07', value: 1950000}
        - {period: '2025-10', value: 1460000}
        - {period: '2026-01', value: 1290000}
        - {period: '2026-04', value: 1250000}
        - {period: '2026-07', value: 2150000}
    - name: Anthropic
      coverage: {from: '2024-01', to: '2026-07'}
      source: 1
      points:
        - {period: '2024-01', value: 100000}
        - {period: '2024-04', value: 150000}
        - {period: '2024-07', value: 220000}
        - {period: '2024-10', value: 250000}
        - {period: '2025-01', value: 360000}
        - {period: '2025-04', value: 920000}
        - {period: '2025-07', value: 1010000}
        - {period: '2025-10', value: 840000}
        - {period: '2026-01', value: 1560000}
        - {period: '2026-04', value: 1970000}
        - {period: '2026-07', value: 2110000}
    - name: OpenAI
      coverage: {from: '2023-10', to: '2026-07'}
      source: 2
      points:
        - {period: '2023-10', value: 260000}
        - {period: '2024-01', value: 340000}
        - {period: '2024-04', value: 480000}
        - {period: '2024-07', value: 430000}
        - {period: '2024-10', value: 510000}
        - {period: '2025-01', value: 560000}
        - {period: '2025-04', value: 620000}
        - {period: '2025-07', value: 920000}
        - {period: '2025-10', value: 890000}
        - {period: '2026-01', value: 1020000}
        - {period: '2026-04', value: 1200000}
        - {period: '2026-07', value: 1530000}
observationMarks:
  anthropic-openai-rose: {rows: [Anthropic, OpenAI]}
  meta-spends-most: {rows: [Meta]}
  spending-shows-no-motive: {whole: true}
---
## Observations {#ai-company-lobbying--observations-ai-company-lobbying}

### Anthropic and OpenAI spend many times more than in early 2024 {#ai-company-lobbying--anthropic-openai-rose}

Anthropic went from $100,000 in the first quarter of 2024 to $2,110,000 in the third quarter of 2026. OpenAI went from $340,000 to $1,530,000. [1](#source-ai-company-lobbying-1) [2](#source-ai-company-lobbying-2) [4](#source-ai-company-lobbying-4) [5](#source-ai-company-lobbying-5)

### Meta spends far more, and it backs open models {#ai-company-lobbying--meta-spends-most}

It reported $5,880,000 in that last quarter, more than the two put together. [3](#source-ai-company-lobbying-3)

## Subtleties {#ai-company-lobbying--subtleties-ai-company-lobbying}

### Spending does not show what a company asked for {#ai-company-lobbying--spending-shows-no-motive}

These totals cover every subject, from chips to child safety. They cannot show whether a company wants more rules or fewer.
