---
sources:
  - brynjolfsson-2025-support-agents-15-percent
  - noy-zhang-2023-writing-40-percent-faster
  - otis-2024-kenya-no-average-gain
  - ju-aral-2025-ai-teams-made-50-percent-more-ads
  - peng-2023-copilot-task-56-percent-faster
  - gambacorta-2024-ant-coders-55-percent-more-lines
  - cui-2025-developers-finish-26-percent-more
  - paradis-2024-google-engineers-21-percent-faster
  - metr-2025-ai-slowed-expert-developers
  - metr-2026-later-developers-may-be-faster
  - humlum-2025-no-effect-on-pay-or-hours
figure:
  kind: estimateRange
  title: What AI did to people's work in trials
  subtitle: Change in output or speed, trials published 2023–2026
  description: >-
    How much more, or less, people got done with an AI helper than without one, in every trial we found.
    Right of the line, AI helped; left of it, AI held people back. Bars show the likely range where the study gives one.
  valueLabel: '% more done, or % less time taken; below zero, AI made things worse'
  itemLabel: Trial
  intervalLabel: 95% range
  pointLabel: Best estimate
  nullLabel: No change
  format: {unit: percent, decimals: 0}
  sources: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
  valuesFrom: >-
    Each study's own headline figure. Time saved is shown as a gain, so METR's "19% longer" is drawn at −19 and its "-18%" at 18. The range for the three big companies is our calculation from the standard error of 10.3.
  note: >-
    The trials measure different things: jobs finished, time taken, lines of code or sales. So compare direction more than size.
    Most split people or tasks at random. Ant Group compared similar staff instead, and the customer support tool was rolled out in stages. Staff at Microsoft, Google and GitHub wrote or co-wrote the studies of their own tools.
    A trial at Procter & Gamble also found that AI helped, but its summary gives no single figure to draw.
  estimates:
    - {label: Teams making ads, group: Office work and small business, estimate: 50, year: '2025', note: 'Ads made per worker by teams of a person and an AI, against teams of people. Their images were worse.', source: 4}
    - {label: Professionals' writing tasks, group: Office work and small business, estimate: 40, year: '2023', note: 'Time saved. Quality rose by 18%.', source: 2}
    - {label: Customer support workers, group: Office work and small business, estimate: 15, year: '2025', note: Problems solved per hour. Newer and less skilled workers gained most., source: 1}
    - {label: 'Kenyan businesses, stronger ones', group: Office work and small business, estimate: 15, year: '2024', note: 'Business results. Across all the businesses, no clear effect was found.', source: 3}
    - {label: 'Kenyan businesses, weaker ones', group: Office work and small business, estimate: -8, year: '2024', note: They asked the AI about harder problems., source: 3}
    - {label: One set programming task, group: Programming, estimate: 55.8, year: '2023', note: Time to build a small web server with GitHub Copilot., source: 5}
    - {label: Programmers at Ant Group, group: Programming, estimate: 55, year: '2024', note: Lines of code written. The gain was clear mainly for junior staff., source: 6}
    - {label: Programmers at three big companies, group: Programming, estimate: 26, low: 6, high: 46, asPublished: 26.08%, year: '2025', note: '4,867 programmers at Microsoft, Accenture and another large company; tasks finished.', source: 7}
    - {label: Google engineers, group: Programming, estimate: {value: 21, qualifier: about}, year: '2024', note: Time on one large task. The authors call their range large but the summary does not give it., source: 8}
    - {label: 'Expert programmers, later in 2025', group: Programming, estimate: 18, low: -9, high: 38, year: '2026', note: Ten of the experts tested again with newer AI. METR calls this result unreliable., source: 10}
    - {label: 'Newly recruited, later in 2025', group: Programming, estimate: 4, low: -9, high: 15, year: '2026', note: METR calls this result unreliable., source: 10}
    - {label: 'Expert programmers, early 2025', group: Programming, estimate: -19, low: -39, high: -2, year: '2025', note: '16 programmers, 246 tasks on projects they knew well.', source: 10}
observationMarks:
  most-trials-found-gains: {rows: [Teams making ads, Professionals' writing tasks, Customer support workers, One set programming task, Programmers at three big companies, Google engineers]}
  support-15-percent: {rows: [Customer support workers]}
  experts-slowed: {rows: ['Expert programmers, early 2025']}
  weaker-businesses-lost: {rows: ['Kenyan businesses, stronger ones', 'Kenyan businesses, weaker ones']}
  slowdown-may-have-ended: {rows: ['Expert programmers, later in 2025', 'Newly recruited, later in 2025']}
  not-yet-in-pay: {whole: true}
---
## Observations {#ai-at-work-trials--observations-ai-at-work-trials}

### In most trials, people got more done with AI {#ai-at-work-trials--most-trials-found-gains}

Gains ran from 15% to over 50%. The largest came from short, set tasks. [1](#source-ai-at-work-trials-1) [4](#source-ai-at-work-trials-4) [5](#source-ai-at-work-trials-5)

### Customer support workers solved 15% more problems an hour {#ai-at-work-trials--support-15-percent}

The least experienced improved most. The most skilled got slightly faster and slightly worse. [1](#source-ai-at-work-trials-1)

### AI slowed expert programmers down in early 2025 {#ai-at-work-trials--experts-slowed}

Tasks took 19% longer with AI. The programmers themselves thought it had saved them time. [9](#source-ai-at-work-trials-9)

### In Kenya, AI advice helped strong businesses and hurt weak ones {#ai-at-work-trials--weaker-businesses-lost}

Strong ones did about 15% better and weak ones about 8% worse. On average there was no clear effect. [3](#source-ai-at-work-trials-3)

## Subtleties {#ai-at-work-trials--subtleties-ai-at-work-trials}

### The slowdown may not have lasted {#ai-at-work-trials--slowdown-may-have-ended}

Tested later in 2025, the same experts looked faster with AI, but the range includes no change. METR says so many refused to work without AI that its results are unreliable. [10](#source-ai-at-work-trials-10)

### Gains in trials have not yet shown up in pay or hours {#ai-at-work-trials--not-yet-in-pay}

A study of Danish workers ruled out effects larger than 2% on earnings or hours two years after ChatGPT. [11](#source-ai-at-work-trials-11)
