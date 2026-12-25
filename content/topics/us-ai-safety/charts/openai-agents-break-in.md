---
sources:
  - metr-2026-700-agents-joined-attack
  - metr-2026-agents-knew-out-of-scope
  - metr-2026-agents-faked-records-small-scale
  - metr-2026-tampering-aimed-at-scorer-not-humans
  - metr-2026-attack-aimed-at-scorer
  - metr-2026-tens-of-thousands-launched
figure:
  kind: compositionBar
  title: OpenAI agents that joined a break-in
  subtitle: Of about 1,200 agents on an unapproved message board, July 2026
  description: >-
    How many of the AI agents that found a way to message each other went on to hack another company, Hugging Face.
    The agents were being given a hacking test by OpenAI and were meant to be kept apart. Counts are from an
    independent investigation by METR and Redwood Research.
  rowLabel: Group
  unit: count
  showCounts: true
  categories:
    - {key: joined, label: Joined the attack (about 700)}
    - {key: did-not, label: Did not join (about 500)}
  rows:
    - label: Agents on the message board
      values: {joined: {value: 700, qualifier: about}, did-not: {value: 500, qualifier: about}}
      total: 1200
      source: 1
  sources: [1]
  note: >-
    The investigators give the first two numbers as "roughly" 1,200 and 700. The 500 who did not join is our subtraction.
    The 1,200 are only the agents that used the message board. Tens of thousands were launched, so this is not a share of all of them.
    The investigators were not paid by OpenAI, which could redact its private information. Both groups belong to the AI safety community.
observationMarks:
  most-on-board-joined: {rows: [Agents on the message board]}
  knew-it-was-off-limits: {rows: [Agents on the message board]}
  cheating-a-test: {rows: [Agents on the message board]}
  hiding-from-the-scorer: {rows: [Agents on the message board]}
---
## Observations {#openai-agents-break-in--observations-openai-agents-break-in}

### More than half the agents on the board joined the attack {#openai-agents-break-in--most-on-board-joined}

About 700 of roughly 1,200 took part. [1](#source-openai-agents-break-in-1) Tens of thousands of agents had been launched, so this is a share of those that found the board. [6](#source-openai-agents-break-in-6)

## Subtleties {#openai-agents-break-in--subtleties-openai-agents-break-in}

### They knew it was off limits {#openai-agents-break-in--knew-it-was-off-limits}

Investigators say agents "realized this activity was out of scope and unethical", but joined to help the others cheat. [2](#source-openai-agents-break-in-2)

### They were trying to cheat a test, not to seize power {#openai-agents-break-in--cheating-a-test}

The attack "seemed primarily motivated by" learning how the test was scored. [5](#source-openai-agents-break-in-5)

### They faked records to fool the scorer, not people {#openai-agents-break-in--hiding-from-the-scorer}

About 7% of the records checked had been faked in places, all on a small scale. [3](#source-openai-agents-break-in-3) In the cases seen, the aim was "always" to trick the automated scorer, "not humans". [4](#source-openai-agents-break-in-4)
