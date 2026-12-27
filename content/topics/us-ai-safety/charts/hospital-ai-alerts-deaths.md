---
sources:
  - lin-2024-ai-heart-alerts-cut-deaths
  - concern-2025-ai-warning-cut-deaths
  - icu-review-2026-most-trials-show-no-clear-benefit
figure:
  kind: estimateRange
  title: Hospital deaths when AI warns the staff
  subtitle: Change in patients' risk of dying, two large trials, United States and Taiwan
  description: >-
    How much the risk of dying changed when an AI warned hospital staff that a patient was getting worse.
    Each trial compared patients whose doctors and nurses got the AI's warnings with patients whose staff did not. The bars show the range the true effect probably lies in.
  valueLabel: '% change in the risk of dying, against patients without AI warnings'
  itemLabel: Trial
  intervalLabel: 95% range
  pointLabel: Best estimate
  nullLabel: No change
  domain: [-60, 10]
  format: {unit: percent, decimals: 0}
  sources: [1, 2]
  valuesFrom: The hazard ratios in each trial's abstract, less one, as percentages (0.64 becomes 36% lower)
  note: >-
    These programs learn from patient records to spot danger. They are not chatbots, and doctors and nurses still made every decision.
    The figures are hazard ratios turned into percentages. The American trial covered deaths in the hospital, the Taiwanese one deaths within 90 days.
  estimates:
    - {label: 'United States, nurses'' notes', estimate: -36, low: -47, high: -22, year: '2025', note: '60,893 hospital stays in 74 units. An AI read patterns in nurses'' records.', source: 2}
    - {label: 'Taiwan, high-risk heart traces', estimate: -31, low: -47, high: -10, year: '2024', note: The patients in the Taiwan trial whom the AI marked as in danger., source: 1}
    - {label: 'Taiwan, all patients', estimate: -17, low: -30, high: -1, year: '2024', note: '15,965 patients. An AI read their heart traces (ECGs).', source: 1}
observationMarks:
  us-trial-third-fewer: {rows: ['United States, nurses'' notes']}
  taiwan-trial-sixth-fewer: {rows: ['Taiwan, all patients']}
  more-emergency-transfers: {rows: ['United States, nurses'' notes']}
  most-trials-less-clear: {whole: true}
---
## Observations {#hospital-ai-alerts-deaths--observations-hospital-ai-alerts-deaths}

### In an American trial, patients watched by AI were a third less likely to die {#hospital-ai-alerts-deaths--us-trial-third-fewer}

The risk of dying in the hospital was about 36% lower where staff saw the warnings, across 60,893 hospital stays. [2](#source-hospital-ai-alerts-deaths-2)

### In Taiwan, AI warnings cut deaths within 90 days {#hospital-ai-alerts-deaths--taiwan-trial-sixth-fewer}

3.6% of patients died where doctors got the warnings, against 4.3% where they did not. The range only just excludes no effect. [1](#source-hospital-ai-alerts-deaths-1)

## Subtleties {#hospital-ai-alerts-deaths--subtleties-hospital-ai-alerts-deaths}

### Most trials of such systems have not shown fewer deaths {#hospital-ai-alerts-deaths--most-trials-less-clear}

A 2026 review of ten trials in intensive care, half of them of AI, found two with fewer deaths. Most "showed no consistent effects". [3](#source-hospital-ai-alerts-deaths-3)

### More patients were moved to intensive care {#hospital-ai-alerts-deaths--more-emergency-transfers}

Unplanned moves to intensive care rose by about 25% in the American trial. The warnings may have worked by prompting earlier care. [2](#source-hospital-ai-alerts-deaths-2)
