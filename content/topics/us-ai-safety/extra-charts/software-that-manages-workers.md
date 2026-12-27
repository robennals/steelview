---
sources:
  - oecd-2025-nine-in-ten-us-firms
  - oecd-2025-software-that-watches-workers
  - oecd-2025-software-that-judges-workers
  - oecd-2025-not-all-tools-use-ai
  - oecd-2025-who-is-to-blame-when-wrong
figure:
  kind: barChart
  style: dumbbell
  title: What bosses use software to do to workers
  subtitle: Share of firms, by region, in a 2024 survey of managers
  description: >-
    Share of managers who say their firm uses software to do each of these jobs, fully or in part.
    The OECD, a club of mostly rich countries, asked more than 6,000 managers. Europe here means France, Germany, Italy and Spain.
  valueLabel: '% of managers who say their firm uses software for this'
  categoryLabel: Job done by software
  format: {unit: percent}
  domainMax: 100
  sort: none
  sources: [1, 2, 3]
  valuesFrom: "OECD, Algorithmic management in the workplace (2025), Figures 1, 4 and 5 and the text around them"
  note: >-
    The first row is any of the 15 kinds of tool the OECD asked about, including ones that give instructions, which are not shown separately.
    The other rows are all the kinds that watch or judge workers, ranked by US use. They range from simple time clocks to AI, and the survey does not separate the two.
    Answers are managers' own accounts of their firms, from June to August 2024.
  series:
    - {key: us, label: United States}
    - {key: europe, label: Europe}
    - {key: japan, label: Japan}
  items:
    - {label: Any of the 15 kinds of tool, values: {us: 90, europe: 79, japan: 40}}
    - {label: Track working time, values: {us: 88, europe: 44, japan: 19}}
    - {label: Check that tasks are done, values: {us: 86, europe: 40, japan: 18}}
    - {label: Reward good work, values: {us: 83, europe: 13, japan: 5}}
    - {label: Set targets, values: {us: 74, europe: 19, japan: 9}}
    - {label: Track how fast people work, values: {us: 72, europe: 15, japan: 7}}
    - {label: Punish poor work, values: {us: 67, europe: 4, japan: 1}, detail: "Discipline, or holding back rewards such as training"}
    - {label: Check the tone of calls and emails, values: {us: 55, europe: 6, japan: 8}, detail: "Content and tone of conversations, voice calls or emails"}
    - {label: Rank workers on a leaderboard, values: {us: 50, europe: 7, japan: 3}, detail: "Ratings that other workers can see"}
    - {label: Check health and safety, values: {us: 33, europe: 15, japan: 7}}
    - {label: Check for tiredness, values: {us: 31, europe: 5, japan: 3}, detail: "Fatigue or alertness"}
    - {label: Track where people are, values: {us: 15, europe: 12, japan: 9}, detail: "In or outside the workplace"}
observationMarks:
  nine-in-ten-us-firms: {rows: [Any of the 15 kinds of tool]}
  punishing-workers: {rows: [Punish poor work, Reward good work]}
  listening-in: {rows: [Check the tone of calls and emails]}
  not-all-ai: {whole: true}
  managers-have-doubts: {rows: [Any of the 15 kinds of tool]}
---
## Observations {#software-that-manages-workers--observations-software-that-manages-workers}

### Nine in ten US firms manage workers with software {#software-that-manages-workers--nine-in-ten-us-firms}

The figure is 90% in the US, 79% in Europe and 40% in Japan. [1](#source-software-that-manages-workers-1)

### US firms use it to punish as well as reward {#software-that-manages-workers--punishing-workers}

In the US 67% of firms use software to penalize poor work, against 4% in Europe and 1% in Japan. [3](#source-software-that-manages-workers-3)

### More than half of US firms check the tone of calls and emails {#software-that-manages-workers--listening-in}

It is 55% in the US, 6% in Europe and 8% in Japan. [2](#source-software-that-manages-workers-2)

## Subtleties {#software-that-manages-workers--subtleties-software-that-manages-workers}

### Much of this is not AI {#software-that-manages-workers--not-all-ai}

The OECD counts any software that does a manager's job, and says "not all" of it includes AI. [4](#source-software-that-manages-workers-4) A digital time clock counts.

### Many managers have doubts of their own {#software-that-manages-workers--managers-have-doubts}

Nearly two-thirds have at least one worry about these tools. The top one, at 28%, is that nobody is clearly to blame when they get it wrong. [5](#source-software-that-manages-workers-5)
