---
sources:
  - hr10538-2026-threshold-10-to-the-25
  - hr10538-2026-pause-on-advanced-ai
  - epoch-2025-33-models-over-threshold
series:
  title: AI models above the ban bill's size limit
  subtitle: Models known to pass the size that would trigger the pause, 2023–2026
  description: >-
    How many AI models are known to have used at least 10²⁵ calculations in training, the size at which the Ban Artificial Superintelligence Act would pause them.
    The counts are minimums, because most companies no longer say how much computing they use.
  periodLabel: Year
  coverage:
    from: '2023'
    to: '2026'
    note: >-
      The longer line counts models in Epoch AI's database of notable models that have a training estimate of 10²⁵ or more, by release date, to 21 December 2026.
      Its latest Claude, Gemini and GPT models mostly have no estimate, so they are not counted. No model released before 2023 reaches the size.
      The 2026 points are provisional: the year is not over and estimates are added later.
  events:
    - {period: '2026', label: Ban bill introduced in the House, note: Introduced on 24 September 2026., source: 1}
  readings:
    - id: total-so-far
      label: Total so far
      unit: count
      valueLabel: Models released to date with at least 10²⁵ training operations
      note: Running totals of the yearly counts, added up by us.
      valuesFrom: Epoch AI, Notable AI models CSV, Training compute (FLOP) column; and the model table in Epoch's "Over 30 AI models" page
      lines:
        - name: Epoch's fuller list
          coverage:
            from: '2023'
            to: '2025'
            note: Includes models Epoch judged to be over the size from their performance. It stops in June 2025, when Epoch last updated it.
          points:
            - {period: '2023', value: 4}
            - {period: '2024', value: 23}
            - {period: '2025', value: 33, status: provisional}
        - name: Models with a size estimate
          points:
            - {period: '2023', value: 4}
            - {period: '2024', value: 10}
            - {period: '2025', value: 18}
            - {period: '2026', value: 26, status: provisional}
    - id: new-each-year
      label: New each year
      unit: count
      valueLabel: Models released in the year with at least 10²⁵ training operations
      valuesFrom: Epoch AI, Notable AI models CSV, Training compute (FLOP) column; and the model table in Epoch's "Over 30 AI models" page
      lines:
        - name: Epoch's fuller list
          coverage:
            from: '2023'
            to: '2025'
            note: The 2025 point covers January to early June only.
          points:
            - {period: '2023', value: 4}
            - {period: '2024', value: 19}
            - {period: '2025', value: 10, status: provisional}
        - name: Models with a size estimate
          points:
            - {period: '2023', value: 4}
            - {period: '2024', value: 6}
            - {period: '2025', value: 8}
            - {period: '2026', value: 8, status: provisional}
  source: epoch-2026-counts-limited-by-public-information
observationMarks:
  covers-models-already-out: {lines: ["Epoch's fuller list", Models with a size estimate], from: '2023', to: '2026'}
  real-number-is-higher: {lines: ["Epoch's fuller list"], from: '2024', to: '2025'}
  several-new-ones-a-year: {lines: [Models with a size estimate], from: '2024', to: '2026'}
---
## Observations {#models-over-pause-limit--observations-total-so-far}

### The pause would reach AI models already in use {#models-over-pause-limit--covers-models-already-out}

At least 26 released models pass the bill's size limit, going back to GPT-4 in 2023. [1](#source-models-over-pause-limit-1) The bill would stop them being trained or changed. It bars releasing only those not yet out. [2](#source-models-over-pause-limit-2)

### The real number is higher {#models-over-pause-limit--real-number-is-higher}

Epoch's fuller list had already reached 33 by June 2025. It includes models whose makers gave no figures. [3](#source-models-over-pause-limit-3)

## Observations {#models-over-pause-limit--observations-new-each-year}

### At least six new ones have come out each year since 2024 {#models-over-pause-limit--several-new-ones-a-year}

These are only the models with an estimate, so more were released. [4](#source-models-over-pause-limit-4)
