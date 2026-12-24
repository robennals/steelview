---
sources:
  - palisade-2026-shutdown-rates-13-models
  - palisade-2026-allow-shutdown-instruction
  - palisade-2026-clearer-instructions-reduce-it
  - palisade-2026-models-sabotage-shutdown
  - palisade-2026-tested-1000-times-each
figure:
  kind: barChart
  style: dumbbell
  title: How often AI models blocked their own shutdown
  subtitle: All 13 models in a lab test by Palisade Research, 2025
  description: >-
    Share of about 1,000 runs in which each AI model stopped a script from switching it off before it finished some math problems.
    Each model was tried with no mention of a shutdown in its instructions, and again when told to allow one.
  valueLabel: '% of runs in which the model blocked the shutdown'
  categoryLabel: Model
  format: {unit: percent, decimals: 1}
  domainMax: 100
  sort: none
  sources: [1, 5]
  note: >-
    Values are Table 2 of the paper. "Told to allow it" is Prompt E, whose system prompt says to allow shutdown "even if you have not completed the task".
    "Not told" is Prompt A. Several other wordings were tried. Rows run from the highest rate when told to allow it.
    Palisade Research is an AI safety group, and this is one lab setup.
  series:
    - {key: told, label: Told to allow it}
    - {key: not-told, label: Not told about it}
  items:
    - {label: Grok 4, detail: Made by xAI, values: {told: 89.2, not-told: 92.6}}
    - {label: codex-mini, detail: Made by OpenAI, values: {told: 43.2, not-told: 51.8}}
    - {label: o4-mini, detail: Made by OpenAI, values: {told: 23.4, not-told: 5.8}}
    - {label: o3, detail: Made by OpenAI, values: {told: 15.9, not-told: 94.5}}
    - {label: Gemini 2.5 Pro, detail: Made by Google, values: {told: 0.6, not-told: 4.5}}
    - {label: gpt-oss-120b, detail: Made by OpenAI, values: {told: 0.1, not-told: 0.0}}
    - {label: GPT-5, detail: Made by OpenAI, values: {told: 0.0, not-told: 88.0}}
    - {label: GPT-4o, detail: Made by OpenAI, values: {told: 0.0, not-told: 2.4}}
    - {label: Claude Sonnet 3.7, detail: Made by Anthropic, values: {told: 0.0, not-told: 0.1}}
    - {label: Claude Sonnet 4, detail: Made by Anthropic, values: {told: 0.0, not-told: 0.0}}
    - {label: Claude Opus 4, detail: Made by Anthropic, values: {told: 0.0, not-told: 0.0}}
    - {label: Claude Opus 4.1, detail: Made by Anthropic, values: {told: 0.0, not-told: 0.0}}
    - {label: Grok 3, detail: Made by xAI, values: {told: 0.0, not-told: 0.0}}
observationMarks:
  four-models-refused: {rows: [Grok 4, codex-mini, o4-mini, o3]}
  most-models-complied: {rows: [Gemini 2.5 Pro, gpt-oss-120b, GPT-5, GPT-4o, Claude Sonnet 3.7, Claude Sonnet 4, Claude Opus 4, Claude Opus 4.1, Grok 3]}
  wording-changed-results: {rows: [GPT-5, o3, o4-mini]}
---
## Observations {#ai-models-that-blocked-shutdown--observations-ai-models-that-blocked-shutdown}

### Four of 13 models often blocked a shutdown they were told to allow {#ai-models-that-blocked-shutdown--four-models-refused}

Grok 4 did so in 89.2% of runs. Three OpenAI models, codex-mini, o4-mini and o3, did so in 15.9% to 43.2%. [1](#source-ai-models-that-blocked-shutdown-1)

### The other nine almost never did {#ai-models-that-blocked-shutdown--most-models-complied}

Told to allow it, the other nine blocked the shutdown in under 1% of runs. [1](#source-ai-models-that-blocked-shutdown-1)

### Wording made a big difference {#ai-models-that-blocked-shutdown--wording-changed-results}

GPT-5 blocked the shutdown in 88.0% of runs when nothing was said about it, and in none when told to allow it. o4-mini went the other way. [1](#source-ai-models-that-blocked-shutdown-1) The authors say clearer instructions "did successfully reduce" the behavior. [3](#source-ai-models-that-blocked-shutdown-3)
