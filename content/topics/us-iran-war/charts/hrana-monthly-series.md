---
formerly: iran-government-and-its-people/hrana-monthly-series
sources:
  - hrana-2026-protest-crackdown-deaths
  - iaea-2026-verification-stopped-february
  - isw-2026-iran-reconstitutes-missiles-and-drones
  - us-house-2026-mou-signed-june-17
  - hrana-2026-executions-ten-year-trend
series:
  title: 'Executions per month in Iran'
  subtitle: 'Political executions by case, and all, by HRANA, Oct 2025 – Oct 2026'
  description: >-
    Executions HRANA documented each month of its latest year: those on political and security charges, by case, and all executions.
    HRANA's report gives each political execution a card with its date and "case background"; we sorted them into January 2026 protesters, spying cases, and other political and security cases (political prisoners, members of armed groups, a 2022 protester).
    October 2025 covers only the last 22 days and October 2026 the first seven.
  periodLabel: 'Month'
  coverage:
    from: '2025-10'
    to: '2026-10'
    note: 'All executions are the bar labels of HRANA''s monthly chart, which sum to its total of 2,003. Political and security-related executions are its table "By Month of Execution", which sums to 69.'
  events:
    - period: '2026-01'
      label: 'Nationwide protests and crackdown'
      onCard: 'January protests'
      note: 'HRANA''s 50-day record runs from 28 December 2025.'
      source: 1
    - period: '2026-02-28'
      label: 'US and Israeli strikes begin (28 Feb)'
      onCard: 'War begins'
      source: 2
    - period: '2026-04'
      label: 'Ceasefire (8 Apr)'
      source: 3
    - period: '2026-06'
      label: 'Memorandum signed (17 Jun)'
      source: 4
    - period: '2026-07'
      label: 'US blockade resumes (14 Jul)'
      source: 3
  source: hrana-2026-executions-by-month
  readings:
    - id: hrana-monthly-political-by-case
      label: 'Political executions, by case'
      unit: count
      valueLabel: 'Executions per month'
      stacked: true
      note: 'Derived. Each execution is placed by the "Date of execution" and "Case background" on its card in HRANA''s report. The three bands add up to HRANA''s table "By Month of Execution".'
      valuesFrom: 'HRANA, Annual Report on Execution in Iran 2025–2026, "Political and Security-Related Executions": the 69 case cards, counted by month of execution and case background ("Dey 1404 (January 2026) protests"; "Espionage"; "Political prisoner", "Political–security prisoner", "Security prisoner", "Ideological–security prisoner" and "1401 (2022) protests")'
      lines:
        - name: January protesters
          points: [{period: '2025-10', value: 0}, {period: '2025-11', value: 0}, {period: '2025-12', value: 0}, {period: '2026-01', value: 0}, {period: '2026-02', value: 0}, {period: '2026-03', value: 3}, {period: '2026-04', value: 7}, {period: '2026-05', value: 5}, {period: '2026-06', value: 5}, {period: '2026-07', value: 6}, {period: '2026-08', value: 4}, {period: '2026-09', value: 2}, {period: '2026-10', value: 3}]
        - name: Spying cases
          points: [{period: '2025-10', value: 1}, {period: '2025-11', value: 0}, {period: '2025-12', value: 1}, {period: '2026-01', value: 2}, {period: '2026-02', value: 0}, {period: '2026-03', value: 1}, {period: '2026-04', value: 1}, {period: '2026-05', value: 5}, {period: '2026-06', value: 0}, {period: '2026-07', value: 0}, {period: '2026-08', value: 2}, {period: '2026-09', value: 1}, {period: '2026-10', value: 0}]
        - name: Other political
          points: [{period: '2025-10', value: 0}, {period: '2025-11', value: 0}, {period: '2025-12', value: 0}, {period: '2026-01', value: 2}, {period: '2026-02', value: 0}, {period: '2026-03', value: 4}, {period: '2026-04', value: 6}, {period: '2026-05', value: 5}, {period: '2026-06', value: 0}, {period: '2026-07', value: 3}, {period: '2026-08', value: 0}, {period: '2026-09', value: 0}, {period: '2026-10', value: 0}]
    - id: hrana-monthly-total
      label: 'All executions'
      unit: count
      valueLabel: 'Executions per month'
      lines:
        - name: All executions
          points: [{period: '2025-10', value: 200}, {period: '2025-11', value: 324}, {period: '2025-12', value: 404}, {period: '2026-01', value: 334}, {period: '2026-02', value: 282}, {period: '2026-03', value: 10}, {period: '2026-04', value: 30}, {period: '2026-05', value: 73}, {period: '2026-06', value: 114}, {period: '2026-07', value: 73}, {period: '2026-08', value: 85}, {period: '2026-09', value: 69}, {period: '2026-10', value: 5}]
    - id: hrana-monthly-political
      label: 'Political and security-related executions'
      unit: count
      valueLabel: 'Executions per month'
      lines:
        - name: Political and security-related
          points: [{period: '2025-10', value: 1}, {period: '2025-11', value: 0}, {period: '2025-12', value: 1}, {period: '2026-01', value: 4}, {period: '2026-02', value: 0}, {period: '2026-03', value: 8}, {period: '2026-04', value: 14}, {period: '2026-05', value: 15}, {period: '2026-06', value: 5}, {period: '2026-07', value: 9}, {period: '2026-08', value: 6}, {period: '2026-09', value: 3}, {period: '2026-10', value: 3}]
observationMarks:
  protesters-hanged-only-after-war-began: {lines: ["January protesters"], from: "2026-03", to: "2026-10"}
  other-political-executions-rose-too: {lines: ["Spying cases", "Other political"], from: "2026-03", to: "2026-05"}
  political-executions-peaked-april-may: {lines: ["Political and security-related"], from: "2026-04", to: "2026-05"}
  january-protest-executions: {lines: ["Political and security-related"], from: "2026-01", to: "2026-10"}
  executions-fell-in-first-war-months: {lines: ["All executions"], from: "2026-02", to: "2026-03", at: "2026-03"}
  war-cuts-both-ways: {lines: ["All executions"], from: "2026-02", to: "2026-04"}
---
## Observations {#hrana-monthly-series--observations-hrana-monthly-political-by-case}

### HRANA recorded no executions of January protesters until the war began {#hrana-monthly-series--protesters-hanged-only-after-war-began}

HRANA ties 35 of the year's political executions to the January 2026 protests. [6](#source-hrana-monthly-series-6) By the dates on their cards, the first came in March 2026, after the war began, and they went on every month to October (chart).

### Other political executions rose in the war's first months as well {#hrana-monthly-series--other-political-executions-rose-too}

Leaving the protesters out, HRANA's cards show 6 political and spying executions in the five months before the war and 22 in March to May 2026 (chart). [6](#source-hrana-monthly-series-6) They fell back from June.

## Observations {#hrana-monthly-series--observations-hrana-monthly-total}

### Total executions fell sharply in the first months of the war {#hrana-monthly-series--executions-fell-in-first-war-months}

HRANA recorded hundreds of executions a month from November 2025 to February 2026, then its lowest full month in March 2026, when the strikes began (chart). [6](#source-hrana-monthly-series-6)

The monthly total recovered after the ceasefire but stayed well below its pre-war level through September. HRANA does not say why it fell.

## Observations {#hrana-monthly-series--observations-hrana-monthly-political}

### Political executions peaked around the April ceasefire {#hrana-monthly-series--political-executions-peaked-april-may}

Executions on political and security charges ran the other way. They ran at 0 to 4 a month before the war. HRANA's peak months were April and May 2026, with 29 between them (chart). Over the whole year HRANA counted 69, up from 43 the year before. [6](#source-hrana-monthly-series-6)

### Half the political executions were tied to the January protests {#hrana-monthly-series--january-protest-executions}

Of the political and security executions HRANA recorded in its latest year, 35 were "in connection with the January 2026 (Dey 1404) protests". [6](#source-hrana-monthly-series-6)

## Subtleties {#hrana-monthly-series--subtleties-hrana-monthly-total}

### The war's first months cut both ways {#hrana-monthly-series--war-cuts-both-ways}

Total executions dropped when the bombing began, while political executions and arrests rose. "The war weakened repression" and "the war hardened it" each use one half of the same HRANA data.
