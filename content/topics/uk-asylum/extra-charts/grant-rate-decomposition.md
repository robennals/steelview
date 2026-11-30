---
formerly: asylum-claims-and-decisions/grant-rate-decomposition
sources:
  - home-office-2026-grant-rate-varies-with-mix
  - migration-observatory-2026-naba-may-cut-grant-rates
  - home-office-2026-initial-decisions-dataset
comparison:
  title: 'Nationality mix and the UK grant rate'
  subtitle: 'Initial decisions, main applicants, 2022 and 2025, with two what-ifs'
  description: >-
    UK initial grant rate, main applicants: the actual 2022 and 2025 rates, and two counterfactuals that hold either the nationality mix or each nationality's own grant rate at its 2022 level.
  unit: percent
  valueLabel: Initial grant rate
  domainMax: 100
  sources:
    - 3
  items:
    - label: Actual 2022
      value: 75.9
      highlight: true
    - label: 2025 mix, 2022 rates
      value: 68.5
    - label: 2022 mix, 2025 rates
      value: 46.4
    - label: Actual 2025
      value: 42.1
      highlight: true
  note: >-
    A standard shift-share calculation over every nationality in Asy_D02. "2025 mix, 2022 rates" weights each nationality's 2022 grant rate by its share of 2025 decisions; "2022 mix, 2025 rates" does the reverse. Where a nationality had no decisions in the other year, its own rate is used. The answer depends on treating each nationality as one group; changes in who claims within a nationality show up as within-nationality change.
observationMarks:
  why-the-grant-rate-fell: {rows: ["Actual 2022", "Actual 2025"]}
---
## Observations {#grant-rate-decomposition--observations-grant-rate-decomposition}

### Most of the 2022–2025 fall came within nationalities, not from a changed mix {#grant-rate-decomposition--why-the-grant-rate-fell}

Applying each nationality's 2022 grant rate to the 2025 mix of decisions gives a rate about seven points below 2022's. Applying 2025 rates to the 2022 mix gives a rate close to 2025's. So the shift towards lower-grant nationalities such as Pakistanis, Bangladeshis and Indians explains a minority of the fall; lower rates for the same nationalities, notably Afghans, Syrians, Turks and Vietnamese, explain most of it. This calculation cannot say why rates fell within a nationality: a higher standard of proof, changed country conditions and a different mix of cases decided are all candidates. [1](#source-grant-rate-decomposition-1) [2](#source-grant-rate-decomposition-2)
