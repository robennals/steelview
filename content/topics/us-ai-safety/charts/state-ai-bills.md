---
sources:
  - fpf-2026-narrower-count-of-state-ai-bills
  - fpf-2026-three-states-regulate-frontier-builders
  - ifs-2026-few-state-laws-regulate-ai-companies
series:
  title: State AI bills and laws
  subtitle: Bills introduced and passed each year, all 50 states, 2023–2026
  description: >-
    How many bills that mention AI state lawmakers brought each year, and how many became law.
    The first view counts everything AI-related, from fake images to school rules. The second counts only bills that affect how private companies build or use AI.
  periodLabel: Year
  coverage:
    from: '2023'
    to: '2026'
    note: >-
      MultiState, a firm that tracks state laws, gives no exact count for 2023, only "less than 200", drawn here at 200. Its 2026 count stops in March, with many states still in session.
      It gives no number of laws passed in 2023 or 2026, so that line has two points. The narrower count, by the Future of Privacy Forum, is published for 2025 and 2026 only.
  readings:
    - id: all-ai-bills
      label: Anything about AI
      unit: count
      valueLabel: AI-related bills in state legislatures
      valuesFrom: MultiState's page on AI legislation, yearly sections
      lines:
        - name: Bills introduced
          points:
            - {period: '2023', value: 200, status: estimate}
            - {period: '2024', value: 635}
            - {period: '2025', value: 1208}
            - {period: '2026', value: 1561, status: provisional}
        - name: Bills passed
          coverage: {from: '2024', to: '2025'}
          points:
            - {period: '2024', value: 99}
            - {period: '2025', value: 145}
    - id: bills-on-companies
      label: Only rules for companies
      unit: count
      valueLabel: State AI bills affecting how private companies build or use AI
      note: The Future of Privacy Forum's count, which leaves out bills that touch only government. It covers 2025 and 2026, up to November.
      source: fpf-2026-narrower-count-of-state-ai-bills
      valuesFrom: The State of State AI, December 2026, section I.1
      lines:
        - name: Bills introduced
          coverage: {from: '2025', to: '2026'}
          points:
            - {period: '2025', value: 210}
            - {period: '2026', value: 587, status: provisional}
        - name: Bills passed
          coverage: {from: '2025', to: '2026'}
          points:
            - {period: '2025', value: 25}
            - {period: '2026', value: 47, status: provisional}
  source: multistate-2026-state-ai-bills-by-year
observationMarks:
  bills-up-eightfold: {lines: [Bills introduced], from: '2023', to: '2026'}
  few-become-law: {lines: [Bills introduced, Bills passed], at: '2025'}
  company-rules-doubled: {lines: [Bills introduced, Bills passed], from: '2025', to: '2026'}
  three-states-on-builders: {lines: [Bills passed], at: '2026'}
  few-laws-bind-companies: {lines: [Bills passed], at: '2025'}
---
## Observations {#state-ai-bills--observations-all-ai-bills}

### State AI bills went from under 200 in 2023 to 1,561 by March 2026 {#state-ai-bills--bills-up-eightfold}

Three months of 2026 already beat all of 2025. [4](#source-state-ai-bills-4)

### About one bill in eight became law in 2025 {#state-ai-bills--few-become-law}

States passed 145 of 1,208. [4](#source-state-ai-bills-4)

## Observations {#state-ai-bills--observations-bills-on-companies}

### Laws on how companies build or use AI nearly doubled in 2026 {#state-ai-bills--company-rules-doubled}

They rose from 25 to 47. Bills nearly tripled, to 587. [1](#source-state-ai-bills-1)

## Subtleties {#state-ai-bills--subtleties-all-ai-bills}

### Few of these laws bind AI companies {#state-ai-bills--few-laws-bind-companies}

The Institute for Family Studies, a conservative group, counted 26 laws in 2025 that directly regulated them. [3](#source-state-ai-bills-3)

## Subtleties {#state-ai-bills--subtleties-bills-on-companies}

### Only three states regulate the makers of the most powerful AI {#state-ai-bills--three-states-on-builders}

They are California, New York and, since 2026, Illinois. Lawmakers brought 27 such bills in 2026 and one became law. [2](#source-state-ai-bills-2)
