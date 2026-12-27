---
sources:
  - aisi-2025-apprentice-hacking-half-succeed
  - aisi-2025-hour-long-software-tasks
  - aisi-2025-self-copying-tasks-60-percent
  - aisi-2025-no-unprompted-self-copying
figure:
  kind: barChart
  style: dumbbell
  title: AI scores on hacking, coding and self-copying tests
  subtitle: Tasks the best AI models completed, UK government tests, 2023–2025
  description: >-
    Share of test tasks the best AI models completed, at the first and latest dates the UK AI Security Institute gives.
    Self-copying tasks are the separate steps an AI would need to copy itself onto other computers, such as renting a server.
  valueLabel: '% of tasks completed'
  categoryLabel: Test
  format: {unit: percent}
  domainMax: 100
  sort: none
  sources: [1, 2, 3]
  note: >-
    The Institute gives two dates for each test in its text, and draws the years between only as a graph, so the change is shown as two points.
    The report covers models released up to October 2025, and no later edition was found by December 2026.
    The self-copying result is for 11 of the Institute's 20 self-copying tests.
  series:
    - {key: earlier, label: Start}
    - {key: latest, label: '2025'}
  items:
    - label: Beginner hacking tasks (from early 2024)
      detail: Tasks for someone with one to three years of cybersecurity experience.
      values: {earlier: {value: 10, qualifier: over, asPublished: just over 10%}, latest: 50}
    - label: Hour-long software tasks (from late 2023)
      detail: Tasks that would take a human at least an hour.
      values: {earlier: {value: 5, qualifier: under, asPublished: <5%}, latest: {value: 40, qualifier: over, asPublished: over 40%}}
    - label: Steps to copy itself (from early 2023)
      detail: 11 tests in a controlled setting. The Institute says current models are unlikely to succeed in the real world.
      values: {earlier: {value: 5, qualifier: under, asPublished: less than 5%}, latest: {value: 60, qualifier: over, asPublished: over 60%}}
observationMarks:
  hacking-ten-to-fifty: {rows: [Beginner hacking tasks (from early 2024)]}
  all-three-rose: {rows: [Beginner hacking tasks (from early 2024), Hour-long software tasks (from late 2023), Steps to copy itself (from early 2023)]}
  not-done-unprompted: {rows: [Steps to copy itself (from early 2023)]}
---
## Observations {#ai-dangerous-skill-tests--observations-ai-dangerous-skill-tests}

### AI went from 10% to 50% of beginner hacking tasks in under two years {#ai-dangerous-skill-tests--hacking-ten-to-fifty}

The best models passed just over 10% of these tasks in early 2024 and 50% by the 2025 report. [1](#source-ai-dangerous-skill-tests-1)

### Scores rose steeply on all three tests {#ai-dangerous-skill-tests--all-three-rose}

Each test began near zero. By 2025 the best models completed between two-fifths and three-fifths of the tasks. [1](#source-ai-dangerous-skill-tests-1) [2](#source-ai-dangerous-skill-tests-2) [3](#source-ai-dangerous-skill-tests-3)

## Subtleties {#ai-dangerous-skill-tests--subtleties-ai-dangerous-skill-tests}

### Models did these steps when asked, not on their own {#ai-dangerous-skill-tests--not-done-unprompted}

The Institute found "not yet evidence of models attempting to sandbag or self-replicate spontaneously". Sandbagging is doing badly on a test on purpose. It adds that models are "currently unlikely to succeed in real-world conditions". [4](#source-ai-dangerous-skill-tests-4) [3](#source-ai-dangerous-skill-tests-3)
