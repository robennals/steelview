---
sources:
  - epoch-2026-labs-rent-their-computers
  - epoch-2026-chip-count-is-incomplete
  - epoch-2026-compute-share-of-each-company
series:
  title: Who owns the world's AI computing power
  subtitle: Share held by five American companies, 2024–2025
  description: >-
    The share of the world's AI computing power owned by five American companies: Google, Microsoft, Amazon, Meta and Oracle.
    Epoch AI, a research group, made the estimate. It counts all the AI chips each has bought so far, weighted by how powerful they are.
  periodLabel: End of quarter
  coverage:
    from: '2024-03-31'
    to: '2025-12-31'
    note: Epoch starts in 2024 because Google's own chips are not tracked before 2023, and leaves out early 2026 because its count was not finished.
  readings:
    - id: five-together
      label: Five companies together
      unit: percent
      valueLabel: Share of the world's AI computing power
      valuesFrom: Epoch AI, table "Hyperscaler Compute Share by Quarter"; everyone else is 100% less the five companies' share
      lines:
        - name: Five companies
          points:
            - {period: '2024-03-31', value: 62.5}
            - {period: '2024-06-30', value: 63.7}
            - {period: '2024-09-30', value: 64.5}
            - {period: '2024-12-31', value: 67.4}
            - {period: '2025-03-31', value: 69.7}
            - {period: '2025-06-30', value: 71.1}
            - {period: '2025-09-30', value: 71.3}
            - {period: '2025-12-31', value: 70.7}
        - name: Everyone else
          color: grey
          points:
            - {period: '2024-03-31', value: 37.5}
            - {period: '2024-06-30', value: 36.3}
            - {period: '2024-09-30', value: 35.5}
            - {period: '2024-12-31', value: 32.6}
            - {period: '2025-03-31', value: 30.3}
            - {period: '2025-06-30', value: 28.9}
            - {period: '2025-09-30', value: 28.7}
            - {period: '2025-12-31', value: 29.3}
    - id: each-company
      label: Each company
      unit: percent
      valueLabel: Share of the world's AI computing power
      valuesFrom: Epoch AI, table "Hyperscaler Compute Share by Quarter"
      lines:
        - name: Google
          points:
            - {period: '2024-03-31', value: 20.8}
            - {period: '2024-06-30', value: 20.6}
            - {period: '2024-09-30', value: 20.5}
            - {period: '2024-12-31', value: 20.9}
            - {period: '2025-03-31', value: 21.9}
            - {period: '2025-06-30', value: 23.4}
            - {period: '2025-09-30', value: 24.3}
            - {period: '2025-12-31', value: 24.8}
        - name: Microsoft
          points:
            - {period: '2024-03-31', value: 18.9}
            - {period: '2024-06-30', value: 18.8}
            - {period: '2024-09-30', value: 18.5}
            - {period: '2024-12-31', value: 18.6}
            - {period: '2025-03-31', value: 18.5}
            - {period: '2025-06-30', value: 18.0}
            - {period: '2025-09-30', value: 17.4}
            - {period: '2025-12-31', value: 16.8}
        - name: Amazon
          points:
            - {period: '2024-03-31', value: 8.4}
            - {period: '2024-06-30', value: 9.0}
            - {period: '2024-09-30', value: 9.8}
            - {period: '2024-12-31', value: 11.5}
            - {period: '2025-03-31', value: 12.2}
            - {period: '2025-06-30', value: 12.5}
            - {period: '2025-09-30', value: 12.4}
            - {period: '2025-12-31', value: 12.1}
        - name: Meta
          points:
            - {period: '2024-03-31', value: 10.5}
            - {period: '2024-06-30', value: 11.1}
            - {period: '2024-09-30', value: 11.3}
            - {period: '2024-12-31', value: 11.7}
            - {period: '2025-03-31', value: 11.9}
            - {period: '2025-06-30', value: 11.7}
            - {period: '2025-09-30', value: 11.6}
            - {period: '2025-12-31', value: 11.3}
        - name: Oracle
          points:
            - {period: '2024-03-31', value: 3.9}
            - {period: '2024-06-30', value: 4.2}
            - {period: '2024-09-30', value: 4.4}
            - {period: '2024-12-31', value: 4.7}
            - {period: '2025-03-31', value: 5.2}
            - {period: '2025-06-30', value: 5.5}
            - {period: '2025-09-30', value: 5.7}
            - {period: '2025-12-31', value: 5.6}
  source: epoch-2026-five-companies-own-71-percent
observationMarks:
  five-hold-71-percent: {lines: [Five companies], from: '2024-03-31', to: '2025-12-31'}
  level-in-late-2025: {lines: [Five companies], from: '2025-06-30', to: '2025-12-31'}
  google-biggest: {lines: [Google, Microsoft], from: '2024-03-31', to: '2025-12-31'}
  not-the-labs: {whole: true}
  estimate-from-chip-sales: {whole: true}
---
## Observations {#ai-computing-power-owners--observations-five-together}

### Five American companies own about 71% of the world's AI computing power {#ai-computing-power-owners--five-hold-71-percent}

That is up from 63% in early 2024. [4](#source-ai-computing-power-owners-4)

### The share stopped rising in the second half of 2025 {#ai-computing-power-owners--level-in-late-2025}

It stayed at about 71% from June to December. [3](#source-ai-computing-power-owners-3)

## Observations {#ai-computing-power-owners--observations-each-company}

### Google owns the most, about a quarter {#ai-computing-power-owners--google-biggest}

Its share rose from 21% to 25% in two years. Microsoft's slipped from 19% to 17%. [3](#source-ai-computing-power-owners-3)

## Subtleties {#ai-computing-power-owners--subtleties-five-together}

### These are not the companies warning loudest about AI {#ai-computing-power-owners--not-the-labs}

OpenAI and Anthropic own little of the computing power they use. They rent it from these five and others. [1](#source-ai-computing-power-owners-1)

### This is an estimate, and some chips are missed {#ai-computing-power-owners--estimate-from-chip-sales}

Epoch says its data does not capture every owner. [2](#source-ai-computing-power-owners-2)
