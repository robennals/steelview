---
sources:
  - epoch-2026-open-gap-six-months-on-stricter-test
  - register-2026-open-models-six-to-seven-months-behind
  - epoch-2026-how-the-gap-is-measured
series:
  title: How far open AI models trail the best
  subtitle: Test scores, and months behind, March 2023 – December 2026
  description: >-
    Test scores of the best open AI model and the best of any kind, on an index built by Epoch AI, a research group.
    Anyone can download and run an open model. The second view turns the gap into time: how many months ago the best AI of any kind passed the level the best open model has reached now.
  periodLabel: End of month
  coverage:
    from: '2023-03-31'
    to: '2026-12-21'
    note: >-
      Both views are our calculation from Epoch's score file, downloaded in December 2026. Scores within one point count as equal, the rule Epoch uses for China and America.
      Its own page on open models uses a looser rule and found four months in early 2026. The line at six months is what it says a stricter rule gives. The last point is December 21, 2026. "Open" means models Epoch lists as having open weights.
  events:
    - {period: '2024-07-23', label: Llama 3.1 (Meta), note: The last American model to lead the open field was Microsoft's Phi-4 in December 2024.}
    - {period: '2025-01-20', label: DeepSeek R1}
    - {period: '2025-08-07', label: GPT-5 (OpenAI)}
    - {period: '2026-07-16', label: Kimi K3 (Moonshot)}
  readings:
    - id: test-scores
      label: Test scores
      unit: count
      valueLabel: Best score so far on the Epoch Capabilities Index
      tickUnit: points
      zeroBased: false
      note: The index has no true zero. Epoch sets GPT-5 at 150 points. Each score could be off by several points.
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci and Accessibility group
      lines:
        - name: Best of any kind
          points:
            - {period: '2023-03-31', value: 122.8}
            - {period: '2023-04-30', value: 122.8}
            - {period: '2023-05-31', value: 122.8}
            - {period: '2023-06-30', value: 122.8}
            - {period: '2023-07-31', value: 122.8}
            - {period: '2023-08-31', value: 122.8}
            - {period: '2023-09-30', value: 122.8}
            - {period: '2023-10-31', value: 122.8}
            - {period: '2023-11-30', value: 122.8}
            - {period: '2023-12-31', value: 122.8}
            - {period: '2024-01-31', value: 125.0}
            - {period: '2024-02-29', value: 125.9}
            - {period: '2024-03-31', value: 125.9}
            - {period: '2024-04-30', value: 126.2}
            - {period: '2024-05-31', value: 128.6}
            - {period: '2024-06-30', value: 130.0}
            - {period: '2024-07-31', value: 130.0}
            - {period: '2024-08-31', value: 130.0}
            - {period: '2024-09-30', value: 135.2}
            - {period: '2024-10-31', value: 135.2}
            - {period: '2024-11-30', value: 135.2}
            - {period: '2024-12-31', value: 141.0}
            - {period: '2025-01-31', value: 141.0}
            - {period: '2025-02-28', value: 141.3}
            - {period: '2025-03-31', value: 144.3}
            - {period: '2025-04-30', value: 146.9}
            - {period: '2025-05-31', value: 146.9}
            - {period: '2025-06-30', value: 147.3}
            - {period: '2025-07-31', value: 147.3}
            - {period: '2025-08-31', value: 150.0}
            - {period: '2025-09-30', value: 150.0}
            - {period: '2025-10-31', value: 151.5}
            - {period: '2025-11-30', value: 152.7}
            - {period: '2025-12-31', value: 157.2}
            - {period: '2026-01-31', value: 157.2}
            - {period: '2026-02-28', value: 157.2}
            - {period: '2026-03-31', value: 160.3}
            - {period: '2026-04-30', value: 163.0}
            - {period: '2026-05-31', value: 163.0}
            - {period: '2026-06-30', value: 163.6}
            - {period: '2026-07-31', value: 164.3}
            - {period: '2026-08-31', value: 164.3}
            - {period: '2026-09-30', value: 169.4}
            - {period: '2026-10-31', value: 169.4}
            - {period: '2026-11-30', value: 172.1}
            - {period: '2026-12-21', value: 177.2}
        - name: Best open model
          points:
            - {period: '2023-03-31', value: 100.7}
            - {period: '2023-04-30', value: 100.7}
            - {period: '2023-05-31', value: 100.7}
            - {period: '2023-06-30', value: 100.7}
            - {period: '2023-07-31', value: 109.0}
            - {period: '2023-08-31', value: 109.0}
            - {period: '2023-09-30', value: 109.0}
            - {period: '2023-10-31', value: 109.0}
            - {period: '2023-11-30', value: 110.2}
            - {period: '2023-12-31', value: 113.4}
            - {period: '2024-01-31', value: 113.4}
            - {period: '2024-02-29', value: 113.4}
            - {period: '2024-03-31', value: 113.4}
            - {period: '2024-04-30', value: 121.6}
            - {period: '2024-05-31', value: 121.6}
            - {period: '2024-06-30', value: 122.7}
            - {period: '2024-07-31', value: 128.2}
            - {period: '2024-08-31', value: 128.2}
            - {period: '2024-09-30', value: 128.2}
            - {period: '2024-10-31', value: 128.2}
            - {period: '2024-11-30', value: 128.2}
            - {period: '2024-12-31', value: 131.7}
            - {period: '2025-01-31', value: 138.6}
            - {period: '2025-02-28', value: 138.6}
            - {period: '2025-03-31', value: 138.6}
            - {period: '2025-04-30', value: 138.6}
            - {period: '2025-05-31', value: 140.8}
            - {period: '2025-06-30', value: 140.8}
            - {period: '2025-07-31', value: 143.6}
            - {period: '2025-08-31', value: 143.6}
            - {period: '2025-09-30', value: 144.4}
            - {period: '2025-10-31', value: 144.4}
            - {period: '2025-11-30', value: 145.8}
            - {period: '2025-12-31', value: 145.9}
            - {period: '2026-01-31', value: 148.5}
            - {period: '2026-02-28', value: 148.5}
            - {period: '2026-03-31', value: 148.5}
            - {period: '2026-04-30', value: 151.5}
            - {period: '2026-05-31', value: 151.5}
            - {period: '2026-06-30', value: 153.0}
            - {period: '2026-07-31', value: 158.4}
            - {period: '2026-08-31', value: 158.4}
            - {period: '2026-09-30', value: 158.4}
            - {period: '2026-10-31', value: 161.1}
            - {period: '2026-11-30', value: 161.1}
            - {period: '2026-12-21', value: 161.1}
    - id: months-behind
      label: Months behind
      unit: count
      valueLabel: Months since the best model of any kind passed the level of the best open model
      tickUnit: months
      reference: {value: 6, label: "Epoch's count: 6 months"}
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci and Accessibility group; months are our calculation
      lines:
        - name: Best open model
          points:
            - {period: '2023-03-31', value: 0.6}
            - {period: '2023-04-30', value: 1.5}
            - {period: '2023-05-31', value: 2.6}
            - {period: '2023-06-30', value: 3.5}
            - {period: '2023-07-31', value: 4.6}
            - {period: '2023-08-31', value: 5.6}
            - {period: '2023-09-30', value: 6.6}
            - {period: '2023-10-31', value: 7.6}
            - {period: '2023-11-30', value: 8.6}
            - {period: '2023-12-31', value: 9.6}
            - {period: '2024-01-31', value: 10.6}
            - {period: '2024-02-29', value: 11.6}
            - {period: '2024-03-31', value: 12.6}
            - {period: '2024-04-30', value: 13.6}
            - {period: '2024-05-31', value: 14.6}
            - {period: '2024-06-30', value: 5.2}
            - {period: '2024-07-31', value: 1.3}
            - {period: '2024-08-31', value: 2.4}
            - {period: '2024-09-30', value: 3.4}
            - {period: '2024-10-31', value: 4.4}
            - {period: '2024-11-30', value: 5.4}
            - {period: '2024-12-31', value: 3.6}
            - {period: '2025-01-31', value: 1.5}
            - {period: '2025-02-28', value: 2.4}
            - {period: '2025-03-31', value: 3.4}
            - {period: '2025-04-30', value: 4.4}
            - {period: '2025-05-31', value: 2.0}
            - {period: '2025-06-30', value: 3.0}
            - {period: '2025-07-31', value: 3.5}
            - {period: '2025-08-31', value: 4.5}
            - {period: '2025-09-30', value: 5.5}
            - {period: '2025-10-31', value: 6.5}
            - {period: '2025-11-30', value: 7.5}
            - {period: '2025-12-31', value: 6.7}
            - {period: '2026-01-31', value: 5.8}
            - {period: '2026-02-28', value: 6.7}
            - {period: '2026-03-31', value: 7.8}
            - {period: '2026-04-30', value: 5.4}
            - {period: '2026-05-31', value: 6.4}
            - {period: '2026-06-30', value: 6.6}
            - {period: '2026-07-31', value: 4.9}
            - {period: '2026-08-31', value: 5.9}
            - {period: '2026-09-30', value: 6.9}
            - {period: '2026-10-31', value: 6.3}
            - {period: '2026-11-30', value: 7.3}
            - {period: '2026-12-21', value: 8.0}
  source: epoch-2026-open-models-lag-four-months
observationMarks:
  open-months-behind: {lines: [Best open model], from: '2024-06-30', to: '2026-12-21'}
  open-gap-grew: {lines: [Best open model], from: '2025-01-31', to: '2026-12-21'}
  open-passed-gpt-5: {lines: [Best of any kind, Best open model], from: '2025-08-31', to: '2026-04-30'}
  answer-depends-on-rule: {whole: true}
---
## Observations {#open-closed-ai-gap--observations-test-scores}

### Open models matched GPT-5 within nine months {#open-closed-ai-gap--open-passed-gpt-5}

OpenAI released it in August 2025. By April 2026 a model anyone could download scored higher.

## Observations {#open-closed-ai-gap--observations-months-behind}

### Since mid-2024, open models have been one to eight months behind the best {#open-closed-ai-gap--open-months-behind}

Epoch AI and The Register both put the 2026 gap in months, not years. [2](#source-open-closed-ai-gap-2) [4](#source-open-closed-ai-gap-4)

### The gap was wider in 2026 than in 2025 {#open-closed-ai-gap--open-gap-grew}

It averaged about four months in 2025 and six and a half in 2026. It drops when a strong open model comes out, then grows until the next one, so one month can mislead. The Register saw no steady rise during 2026. [2](#source-open-closed-ai-gap-2)

## Subtleties {#open-closed-ai-gap--subtleties-months-behind}

### Four months or six depends on the rule {#open-closed-ai-gap--answer-depends-on-rule}

Epoch found four months in early 2026, and says it would be six if an open model had to score strictly higher. On our stricter count it was about six and a half. [1](#source-open-closed-ai-gap-1)
