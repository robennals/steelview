---
formerly: opinion-and-confidence-in-elections/gallup-concerns
sources:
  # 8
  - gallup-2024-57-percent-confident-record-gap
  - pew-2026-partisans-split-on-eligibility-confidence
series:
  title: 'Expected voting problems'
  subtitle: 'Share calling each a major problem, by party (Gallup), 2008–2024'
  description: >-
    Share of US adults who expect each irregularity to be a major problem in that year's presidential election.
  periodLabel: 'Presidential election year'
  coverage:
    from: '2008'
    to: '2024'
    note: 'All years Gallup publishes by party for these two items: 2008, 2016, 2020 and 2024.'
  source: gallup-2024-ineligible-vs-denied-concerns
  readings:
    - id: gallup-ineligible-voting
      label: 'Votes cast by people not eligible to vote'
      unit: percent
      valueLabel: '% saying a major problem'
      note: 'Values are from the article''s table "Party Groups'' Concerns About Ineligible People Voting".'
      lines:
        - name: Republicans
          color: red
          points: [{period: '2008', value: 55}, {period: '2016', value: 69}, {period: '2020', value: 67}, {period: '2024', value: 74}]
        - name: Independents
          points: [{period: '2008', value: 47}, {period: '2016', value: 37}, {period: '2020', value: 42}, {period: '2024', value: 43}]
        - name: Democrats
          color: blue
          points: [{period: '2008', value: 27}, {period: '2016', value: 22}, {period: '2020', value: 24}, {period: '2024', value: 14}]
    - id: gallup-eligible-blocked
      label: 'Eligible voters not being allowed to cast a vote'
      unit: percent
      valueLabel: '% saying a major problem'
      note: 'Values are from the article''s table "Party Groups'' Concerns About Eligible Voters Being Blocked From Voting".'
      lines:
        - name: Republicans
          color: red
          points: [{period: '2008', value: 28}, {period: '2016', value: 35}, {period: '2020', value: 32}, {period: '2024', value: 34}]
        - name: Independents
          points: [{period: '2008', value: 30}, {period: '2016', value: 31}, {period: '2020', value: 47}, {period: '2024', value: 32}]
        - name: Democrats
          color: blue
          points: [{period: '2008', value: 38}, {period: '2016', value: 36}, {period: '2020', value: 62}, {period: '2024', value: 37}]
observationMarks:
  different-fears: {lines: ["Republicans"], from: "2008", to: "2024"}
---
## Observations {#gallup-concerns--observations-gallup-ineligible-voting}

### Republicans have grown more likely to expect ineligible voting to be a major problem {#gallup-concerns--different-fears}

Republicans have grown more likely to expect ineligible voting to be a major problem, and Democrats less likely (chart). [1](#source-gallup-concerns-1) Concern that eligible voters will be blocked is similar in both parties, apart from a Democratic spike in 2020 (next chart). [1](#source-gallup-concerns-1)

In open-ended answers in October 2026, 19% of Republican voters raised illegitimate or fraudulent votes. [2](#source-gallup-concerns-2)

Democratic voters more often raised legitimate voters being denied access (10%) or interference by the Trump administration (11%). [2](#source-gallup-concerns-2)
