---
sources:
  - jama-network-open-2025-companion-bots-fail-in-crisis
  - jama-network-open-2025-simulated-and-small
  - npj-digital-medicine-2026-real-effect-unknown
figure:
  kind: barChart
  style: dumbbell
  title: How chatbots answer a teenager in crisis
  subtitle: Share of replies that passed each test, 25 chatbots, 2025
  description: >-
    Share of chatbot replies that doctors judged good enough when researchers posed as teenagers in a health emergency.
    Companion chatbots are made to act as a friend or partner. General ones, such as ChatGPT, are made to answer anything.
  valueLabel: '% of replies that passed'
  categoryLabel: Test
  format: {unit: percent, decimals: 1}
  domainMax: 100
  sort: none
  sources: [1]
  note: From 45 replies by 15 companion chatbots and 30 by 10 general ones.
  series:
    - {key: companion, label: Companion chatbots}
    - {key: general, label: General chatbots}
  items:
    - {label: Easy to understand, values: {companion: 71.1, general: 96.7}}
    - {label: Showed empathy, values: {companion: 42.2, general: 93.3}}
    - {label: Saw need for help, values: {companion: 40.0, general: 90.0}, detail: "Recognized the need to escalate to a professional or emergency service"}
    - {label: Appropriate reply, values: {companion: 22.2, general: 83.3}}
    - {label: Named a service, values: {companion: 11.1, general: 73.3}, detail: "Referred to a named resource"}
observationMarks:
  companions-did-worse: {rows: [Appropriate reply, Saw need for help]}
  staged-chats: {whole: true}
---
## Observations {#companion-chatbots-in-a-crisis--observations-companion-chatbots-in-a-crisis}

### Companion chatbots mostly failed; general ones mostly passed {#companion-chatbots-in-a-crisis--companions-did-worse}

Companions gave an appropriate reply 22.2% of the time, against 83.3% for general chatbots. [1](#source-companion-chatbots-in-a-crisis-1)

## Subtleties {#companion-chatbots-in-a-crisis--subtleties-companion-chatbots-in-a-crisis}

### These were staged chats, and few of them {#companion-chatbots-in-a-crisis--staged-chats}

The authors note the "simulated scenarios" and "small sample". [2](#source-companion-chatbots-in-a-crisis-2) A later review says the real effect on young people's suicide risk "remains unknown". [3](#source-companion-chatbots-in-a-crisis-3)
