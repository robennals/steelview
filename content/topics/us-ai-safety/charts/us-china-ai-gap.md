---
sources:
  - epoch-2026-how-the-gap-is-measured
  - register-2026-open-models-six-to-seven-months-behind
series:
  title: How far China's best AI trails America's
  subtitle: Test scores, and months behind, September 2023 – December 2026
  description: >-
    Test scores of the best American and the best Chinese AI model so far, on an index built by Epoch AI, a research group.
    The second view turns the gap into time: how many months ago America's best AI passed the level China's best has reached now.
  periodLabel: End of month
  coverage:
    from: '2023-09-30'
    to: '2026-12-21'
    note: >-
      Both views are our calculation from Epoch's score file, downloaded in December 2026, using the method Epoch describes. Scores within one point count as equal.
      It starts when China's models first neared the best American ones of early 2023. The last point is December 21, 2026. Epoch re-scores old models as tests are added, so figures differ from those it published, such as its seven-month average for 2023 to 2025.
      Made in the US or China goes by the country Epoch gives for the maker.
  events:
    - {period: '2024-06-07', label: Qwen2 (Alibaba), note: China reaches the level GPT-4 set in March 2023.}
    - {period: '2025-01-20', label: DeepSeek R1, note: The closest China came., source: 2}
    - {period: '2025-08-07', label: GPT-5 (OpenAI)}
    - {period: '2026-07-16', label: Kimi K3 (Moonshot)}
    - {period: '2026-12-21', label: GPT-Ada (OpenAI), note: Released to a limited group.}
  readings:
    - id: test-scores
      label: Test scores
      unit: count
      valueLabel: Best score so far on the Epoch Capabilities Index
      tickUnit: points
      zeroBased: false
      note: The index has no true zero. Epoch sets GPT-5 at 150 points. Each score could be off by several points.
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci and Country (of organization)
      lines:
        - name: Best US model
          points:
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
        - name: Best Chinese model
          points:
            - {period: '2023-09-30', value: 101.1}
            - {period: '2023-10-31', value: 101.1}
            - {period: '2023-11-30', value: 110.2}
            - {period: '2023-12-31', value: 110.2}
            - {period: '2024-01-31', value: 110.2}
            - {period: '2024-02-29', value: 110.2}
            - {period: '2024-03-31', value: 110.2}
            - {period: '2024-04-30', value: 110.2}
            - {period: '2024-05-31', value: 120.7}
            - {period: '2024-06-30', value: 122.7}
            - {period: '2024-07-31', value: 122.7}
            - {period: '2024-08-31', value: 122.7}
            - {period: '2024-09-30', value: 127.6}
            - {period: '2024-10-31', value: 127.6}
            - {period: '2024-11-30', value: 127.6}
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
            - {period: '2026-02-28', value: 149.8}
            - {period: '2026-03-31', value: 149.8}
            - {period: '2026-04-30', value: 151.5}
            - {period: '2026-05-31', value: 154.4}
            - {period: '2026-06-30', value: 154.4}
            - {period: '2026-07-31', value: 158.4}
            - {period: '2026-08-31', value: 158.4}
            - {period: '2026-09-30', value: 158.4}
            - {period: '2026-10-31', value: 161.1}
            - {period: '2026-11-30', value: 161.1}
            - {period: '2026-12-21', value: 161.1}
    - id: months-behind
      label: Months behind
      unit: count
      valueLabel: Months since the best American model passed the level of the best Chinese model
      tickUnit: months
      reference: {value: 7, label: "Epoch's average: 7 months"}
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci and Country (of organization); months are our calculation
      lines:
        - name: China's best model
          points:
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
            - {period: '2024-07-31', value: 6.2}
            - {period: '2024-08-31', value: 7.2}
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
            - {period: '2026-02-28', value: 4.7}
            - {period: '2026-03-31', value: 5.7}
            - {period: '2026-04-30', value: 5.4}
            - {period: '2026-05-31', value: 5.6}
            - {period: '2026-06-30', value: 6.6}
            - {period: '2026-07-31', value: 4.9}
            - {period: '2026-08-31', value: 5.9}
            - {period: '2026-09-30', value: 6.9}
            - {period: '2026-10-31', value: 6.3}
            - {period: '2026-11-30', value: 7.3}
            - {period: '2026-12-21', value: 8.0}
  source: epoch-2026-china-trails-by-seven-months
observationMarks:
  months-not-years: {lines: ["China's best model"], from: '2024-06-30', to: '2026-12-21'}
  nearly-level-in-january-2025: {lines: ["China's best model"], at: '2025-01-31'}
  gap-wider-by-end-of-2026: {lines: ["China's best model"], from: '2025-01-31', to: '2026-12-21'}
  america-always-ahead: {lines: [Best US model, Best Chinese model], from: '2023-09-30', to: '2026-12-21'}
  one-index: {whole: true}
---
## Observations {#us-china-ai-gap--observations-test-scores}

### Both countries improve quickly, and America has led throughout {#us-china-ai-gap--america-always-ahead}

Every model to set a new record since 2023 was American, on Epoch's measure. [3](#source-us-china-ai-gap-3)

## Observations {#us-china-ai-gap--observations-months-behind}

### Since mid-2024, China has been one to eight months behind {#us-china-ai-gap--months-not-years}

Epoch AI put the average at seven months from 2023 to 2025. [3](#source-us-china-ai-gap-3)

### China came closest in January 2025 {#us-china-ai-gap--nearly-level-in-january-2025}

DeepSeek R1 matched a level American AI had passed only weeks before. [2](#source-us-china-ai-gap-2)

### The gap was wider in 2026 than in 2025 {#us-china-ai-gap--gap-wider-by-end-of-2026}

It averaged about four months in 2025 and six in 2026, and was eight in December. It drops when a strong Chinese model comes out, then grows until the next one, so one month can mislead. [3](#source-us-china-ai-gap-3)

## Subtleties {#us-china-ai-gap--subtleties-months-behind}

### This is one group's measure {#us-china-ai-gap--one-index}

Epoch counts two models as level if their scores are within a point. The scores themselves could be off by several points. [1](#source-us-china-ai-gap-1) On the older scores it used in January 2026, the smallest gap was four months, not under two. [3](#source-us-china-ai-gap-3)
