---
sources:
  - metr-2026-above-16-hours-unreliable
  - metr-2026-tasks-cleaner-than-real-work
  - metr-2026-task-length-doubling-131-days
series:
  title: Length of task AI can do alone
  subtitle: Best AI model to date, in hours a skilled person would need, 2019–2026
  description: >-
    How long a software task, timed on skilled people, the best AI model yet could finish half the time.
    Each dot is a model that set a new record, placed at its release date. The tasks are software engineering,
    machine learning and cybersecurity problems set by METR, a nonprofit that tests AI systems.
  periodLabel: Model release date
  coverage:
    from: '2019-02-14'
    to: '2026-04-07'
    note: >-
      METR's own flag picks the record-setting models. In order: GPT-2, GPT-3 (davinci-002), GPT-3.5, GPT-4,
      GPT-4 (November 2023), GPT-4o, Claude 3.5 Sonnet, o1-preview, Claude 3.5 Sonnet (new), o1, Claude 3.7 Sonnet,
      o3, GPT-5, Gemini 3 Pro, Claude Opus 4.5, GPT-5.2, Claude Opus 4.6 and an early Claude Mythos Preview.
      METR skipped some models and stopped updating this page in 2026, so models released since April are missing.
      Hours are our conversion from METR's minutes, rounded.
  notMeasuredSince:
    label: METR stopped updating these results
    note: The page's last new model was added in May 2026, and METR says the page is no longer actively updated.
    source: 1
  events:
    - {period: '2023-03-14', label: GPT-4 (OpenAI), note: The first model to manage tasks of about four minutes.}
    - {period: '2025-04-16', label: o3 (OpenAI), note: Two hours.}
    - {period: '2026-04-07', label: Claude Mythos Preview, note: An early version of the Anthropic model. METR calls results above 16 hours unreliable., source: 1}
  readings:
    - id: half-the-time
      label: Done half the time
      unit: count
      valueLabel: Hours a skilled person needs for a task the AI finishes 50% of the time
      tickUnit: hours
      valuesFrom: METR's data file for Time Horizon 1.1 (benchmark_results_1_1.yaml), models marked is_sota, minutes divided by 60
      reference: {value: 16, label: 'Above 16 hours: unreliable, says METR'}
      lines:
        - name: Best AI model
          points:
            - {period: '2019-02-14', value: 0.001}
            - {period: '2020-05-28', value: 0.002}
            - {period: '2022-03-15', value: 0.01}
            - {period: '2023-03-14', value: 0.066}
            - {period: '2023-11-06', value: 0.067}
            - {period: '2024-05-13', value: 0.12}
            - {period: '2024-06-20', value: 0.19}
            - {period: '2024-09-12', value: 0.34}
            - {period: '2024-10-22', value: 0.34}
            - {period: '2024-12-05', value: 0.65}
            - {period: '2025-02-24', value: 1.0}
            - {period: '2025-04-16', value: 2.0}
            - {period: '2025-08-07', value: 3.4}
            - {period: '2025-11-18', value: 3.7}
            - {period: '2025-11-24', value: 4.9}
            - {period: '2025-12-11', value: 5.9}
            - {period: '2026-02-05', value: 12.0}
            - {period: '2026-04-07', value: 17.4, status: estimate}
    - id: error-range
      label: With error range
      unit: count
      valueLabel: Hours a skilled person needs for a task the AI finishes 50% of the time, with METR's error range
      tickUnit: hours
      note: The low and high lines are the ends of METR's confidence interval for each model.
      valuesFrom: METR's data file for Time Horizon 1.1 (benchmark_results_1_1.yaml), models marked is_sota, minutes divided by 60
      lines:
        - name: High end
          points:
            - {period: '2019-02-14', value: 0.002}
            - {period: '2020-05-28', value: 0.004}
            - {period: '2022-03-15', value: 0.019}
            - {period: '2023-03-14', value: 0.13}
            - {period: '2023-11-06', value: 0.14}
            - {period: '2024-05-13', value: 0.22}
            - {period: '2024-06-20', value: 0.37}
            - {period: '2024-09-12', value: 0.56}
            - {period: '2024-10-22', value: 0.68}
            - {period: '2024-12-05', value: 1.1}
            - {period: '2025-02-24', value: 1.7}
            - {period: '2025-04-16', value: 3.2}
            - {period: '2025-08-07', value: 6.8}
            - {period: '2025-11-18', value: 6.3}
            - {period: '2025-11-24', value: 10.4}
            - {period: '2025-12-11', value: 13.6}
            - {period: '2026-02-05', value: 60.6}
            - {period: '2026-04-07', value: 55.1, status: estimate}
        - name: Best AI model
          points:
            - {period: '2019-02-14', value: 0.001}
            - {period: '2020-05-28', value: 0.002}
            - {period: '2022-03-15', value: 0.01}
            - {period: '2023-03-14', value: 0.066}
            - {period: '2023-11-06', value: 0.067}
            - {period: '2024-05-13', value: 0.12}
            - {period: '2024-06-20', value: 0.19}
            - {period: '2024-09-12', value: 0.34}
            - {period: '2024-10-22', value: 0.34}
            - {period: '2024-12-05', value: 0.65}
            - {period: '2025-02-24', value: 1.0}
            - {period: '2025-04-16', value: 2.0}
            - {period: '2025-08-07', value: 3.4}
            - {period: '2025-11-18', value: 3.7}
            - {period: '2025-11-24', value: 4.9}
            - {period: '2025-12-11', value: 5.9}
            - {period: '2026-02-05', value: 12.0}
            - {period: '2026-04-07', value: 17.4, status: estimate}
        - name: Low end
          points:
            - {period: '2019-02-14', value: 0.0}
            - {period: '2020-05-28', value: 0.002}
            - {period: '2022-03-15', value: 0.004}
            - {period: '2023-03-14', value: 0.032}
            - {period: '2023-11-06', value: 0.031}
            - {period: '2024-05-13', value: 0.067}
            - {period: '2024-06-20', value: 0.091}
            - {period: '2024-09-12', value: 0.2}
            - {period: '2024-10-22', value: 0.17}
            - {period: '2024-12-05', value: 0.35}
            - {period: '2025-02-24', value: 0.55}
            - {period: '2025-04-16', value: 1.2}
            - {period: '2025-08-07', value: 1.9}
            - {period: '2025-11-18', value: 2.3}
            - {period: '2025-11-24', value: 2.7}
            - {period: '2025-12-11', value: 3.3}
            - {period: '2026-02-05', value: 5.3}
            - {period: '2026-04-07', value: 8.5, status: estimate}
    - id: four-in-five
      label: Done 80% of the time
      unit: count
      valueLabel: Hours a skilled person needs for a task the AI finishes 80% of the time
      tickUnit: hours
      note: The same models as the first view, held to a higher success rate.
      valuesFrom: METR's data file for Time Horizon 1.1 (benchmark_results_1_1.yaml), models marked is_sota, minutes divided by 60
      lines:
        - name: Best AI model
          points:
            - {period: '2019-02-14', value: 0.0}
            - {period: '2020-05-28', value: 0.001}
            - {period: '2022-03-15', value: 0.004}
            - {period: '2023-03-14', value: 0.015}
            - {period: '2023-11-06', value: 0.013}
            - {period: '2024-05-13', value: 0.021}
            - {period: '2024-06-20', value: 0.028}
            - {period: '2024-09-12', value: 0.074}
            - {period: '2024-10-22', value: 0.043}
            - {period: '2024-12-05', value: 0.12}
            - {period: '2025-02-24', value: 0.2}
            - {period: '2025-04-16', value: 0.5}
            - {period: '2025-08-07', value: 0.64}
            - {period: '2025-11-18', value: 0.9}
            - {period: '2025-11-24', value: 0.82}
            - {period: '2025-12-11', value: 1.1}
            - {period: '2026-02-05', value: 1.2}
            - {period: '2026-04-07', value: 3.1, status: estimate}
  source: metr-2026-task-length-half-succeed
observationMarks:
  minutes-to-hours: {lines: [Best AI model], from: '2023-03-14', to: '2026-02-05'}
  latest-past-reliable-limit: {lines: [Best AI model], at: '2026-04-07'}
  wide-error-range: {lines: [High end, Low end], from: '2025-08-07', to: '2026-04-07'}
  shorter-when-reliable: {lines: [Best AI model], from: '2025-04-16', to: '2026-04-07'}
  tidy-tasks: {whole: true}
---
## Observations {#ai-task-length--observations-half-the-time}

### The best AI went from four-minute tasks to twelve-hour ones in three years {#ai-task-length--minutes-to-hours}

GPT-4 could finish tasks that take a person about four minutes, half the time, in March 2023. The best model of February 2026 managed twelve-hour ones. METR puts the doubling time since 2023 at 131 days. [3](#source-ai-task-length-3)

### The latest result is beyond what the test can measure well {#ai-task-length--latest-past-reliable-limit}

METR says measurements above 16 hours "are unreliable with our current task suite". The last model is above that line, so it is drawn as an estimate. [1](#source-ai-task-length-1)

## Observations {#ai-task-length--observations-error-range}

### The error range has grown very wide {#ai-task-length--wide-error-range}

For the best model of February 2026, METR's range runs from about 5 hours to about 60. [4](#source-ai-task-length-4)

## Observations {#ai-task-length--observations-four-in-five}

### Ask for success four times in five and the tasks are far shorter {#ai-task-length--shorter-when-reliable}

At this higher bar the best result is about three hours, against seventeen at half the time. It has also risen steeply since 2025. [4](#source-ai-task-length-4)

## Subtleties {#ai-task-length--subtleties-half-the-time}

### Test tasks are tidier than real jobs {#ai-task-length--tidy-tasks}

An eight-hour result "does not mean that AIs can do 8 hours of work" as an experienced person would. The tasks are self-contained and scored by computer, and METR found AI did worse on messier ones. [2](#source-ai-task-length-2)
