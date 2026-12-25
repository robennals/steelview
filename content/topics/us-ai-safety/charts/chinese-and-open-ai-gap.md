---
sources:
  - epoch-2026-how-the-gap-is-measured
  - register-2026-open-models-six-to-seven-months-behind
  - epoch-2026-open-gap-six-months-on-stricter-test
series:
  title: How far Chinese and open AI models trail the best
  subtitle: Months behind, and test scores, March 2023 – December 2026
  description: >-
    How many months ago the best AI of all passed the level that the best Chinese model, and the best open model, has reached now.
    Anyone can download and run an open model. The second view shows the test scores behind this, on an index built by Epoch AI, a research group.
    Where only one of the two lines shows, they are level: the best open model and the best Chinese one had the same score.
  periodLabel: End of month
  coverage:
    from: '2023-03-31'
    to: '2026-12-21'
    note: >-
      Both views are our calculation from Epoch's score file, downloaded in December 2026, using the method Epoch describes for China and America. Scores within one point count as equal.
      The best model of all was American at every point here, so both gaps are measured from the same leader.
      Epoch's own page on open models uses a looser rule and found four months in early 2026. The last point is December 21, 2026. Epoch re-scores old models as tests are added, so figures differ from those it published, such as its seven-month average for China from 2023 to 2025.
      A model counts as Chinese or American by the country Epoch gives for its maker, and as open if Epoch lists it as having open weights.
  events:
    - {period: '2024-06-07', label: Qwen2 (Alibaba), note: China reaches the level GPT-4 set in March 2023.}
    - {period: '2024-07-23', label: Llama 3.1 (Meta), note: The last American model to lead the open field was Microsoft's Phi-4 in December 2024.}
    - {period: '2025-01-20', label: DeepSeek R1, note: The closest China came., source: 2}
    - {period: '2025-08-07', label: GPT-5 (OpenAI)}
    - {period: '2026-07-16', label: Kimi K3 (Moonshot)}
    - {period: '2026-12-21', label: GPT-Ada (OpenAI), note: Released to a limited group.}
  readings:
    - id: months-behind
      label: Months behind
      unit: count
      valueLabel: Months since the best model of all passed the level of the best Chinese or the best open model
      tickUnit: months
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci, Country (of organization) and Accessibility group; months are our calculation
      lines:
        - name: Best Chinese model
          coverage:
            from: '2023-09-30'
            to: '2026-12-21'
            note: It starts when China's models first neared the best American ones of early 2023.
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
        - name: Best open model
          source: epoch-2026-open-models-lag-four-months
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
    - id: test-scores
      label: Test scores
      unit: count
      valueLabel: Best score so far on the Epoch Capabilities Index
      tickUnit: points
      zeroBased: false
      note: The index has no true zero. Epoch sets GPT-5 at 150 points. Each score could be off by several points.
      valuesFrom: Epoch AI's benchmark download, file eci_scores.csv, columns date, eci, Country (of organization) and Accessibility group
      lines:
        - name: Best model of all (American)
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
        - name: Best Chinese model
          coverage:
            from: '2023-09-30'
            to: '2026-12-21'
            note: It starts when China's models first neared the best American ones of early 2023.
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
        - name: Best open model
          source: epoch-2026-open-models-lag-four-months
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
  source: epoch-2026-china-trails-by-seven-months
observationMarks:
  months-not-years: {lines: [Best Chinese model], from: '2024-06-30', to: '2026-12-21'}
  nearly-level-in-january-2025: {lines: [Best Chinese model], at: '2025-01-31'}
  gap-wider-by-end-of-2026: {lines: [Best Chinese model], from: '2025-01-31', to: '2026-12-21'}
  open-months-behind: {lines: [Best open model], from: '2024-06-30', to: '2026-12-21'}
  open-gap-grew: {lines: [Best open model], from: '2025-01-31', to: '2026-12-21'}
  usually-level: {lines: [Best Chinese model, Best open model], from: '2025-01-31', to: '2026-12-21'}
  america-always-ahead: {lines: [Best model of all (American), Best Chinese model], from: '2023-09-30', to: '2026-12-21'}
  open-passed-gpt-5: {lines: [Best model of all (American), Best open model], from: '2025-08-31', to: '2026-04-30'}
  one-index: {whole: true}
  answer-depends-on-rule: {whole: true}
movedAnchors:
  chart-us-china-ai-gap: months-behind
  chart-open-closed-ai-gap: months-behind
---
## Observations {#chinese-and-open-ai-gap--observations-months-behind}

### Since mid-2024, China has been one to eight months behind {#chinese-and-open-ai-gap--months-not-years}

Epoch AI put the average at seven months from 2023 to 2025. [4](#source-chinese-and-open-ai-gap-4)

### Since mid-2024, open models have been one to eight months behind the best {#chinese-and-open-ai-gap--open-months-behind}

Epoch AI and The Register both put the 2026 gap in months, not years. [2](#source-chinese-and-open-ai-gap-2) [5](#source-chinese-and-open-ai-gap-5)

### The best open model is usually level with the best Chinese one {#chinese-and-open-ai-gap--usually-level}

Since January 2025 their scores have been the same in 20 of 24 months (chart). In October 2026 the leading open model was itself Chinese. [2](#source-chinese-and-open-ai-gap-2)

### China came closest in January 2025 {#chinese-and-open-ai-gap--nearly-level-in-january-2025}

DeepSeek R1 matched a level American AI had passed only weeks before. [2](#source-chinese-and-open-ai-gap-2)

### China was further behind in 2026 than in 2025 {#chinese-and-open-ai-gap--gap-wider-by-end-of-2026}

It averaged about four months in 2025 and six in 2026, and was eight in December. It drops when a strong Chinese model comes out, then grows until the next one, so one month can mislead. [4](#source-chinese-and-open-ai-gap-4)

### The gap for open models also widened from 2025 to 2026 {#chinese-and-open-ai-gap--open-gap-grew}

It averaged about four months in 2025 and six and a half in 2026. It drops when a strong open model comes out, then grows until the next one, so one month can mislead. The Register saw no steady rise during 2026. [2](#source-chinese-and-open-ai-gap-2)

## Observations {#chinese-and-open-ai-gap--observations-test-scores}

### Both countries improve quickly, and America has led throughout {#chinese-and-open-ai-gap--america-always-ahead}

Every model to set a new record since 2023 was American, on Epoch's measure. [4](#source-chinese-and-open-ai-gap-4)

### Open models matched GPT-5 within nine months {#chinese-and-open-ai-gap--open-passed-gpt-5}

OpenAI released it in August 2025. By April 2026 a model anyone could download scored higher.

## Subtleties {#chinese-and-open-ai-gap--subtleties-months-behind}

### This is one group's measure {#chinese-and-open-ai-gap--one-index}

Epoch counts two models as level if their scores are within a point. The scores themselves could be off by several points. [1](#source-chinese-and-open-ai-gap-1) On the older scores it used in January 2026, the smallest gap was four months, not under two. [4](#source-chinese-and-open-ai-gap-4)

### Four months or six depends on the rule {#chinese-and-open-ai-gap--answer-depends-on-rule}

Epoch found four months in early 2026, and says it would be six if an open model had to score strictly higher. On our stricter count it was about six and a half. [3](#source-chinese-and-open-ai-gap-3)
