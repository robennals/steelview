---
formerly: mail-voting-use-and-effects/pew-mail-support
sources:
  # 20
  - pew-2025-support-for-mail-voting-by-party
  - pew-2024-republican-mail-support-fell
  - gallup-2022-confidence-gap-largest-since-2004
series:
  title: 'Support for letting anyone vote by mail'
  subtitle: 'US adults and each party, Pew surveys, 2020–2025'
  description: >-
    Share of US adults who favor "allowing any voter to vote by mail if they want to", in every Pew survey that asked it. Republicans and Democrats include independents who lean to each party.
  periodLabel: 'Survey fieldwork month'
  coverage:
    from: '2020-04'
    to: '2025-08'
    note: >-
      Pew asked this wording in April 2020, January 2024 and August 2025. The all-adults figures are Pew's own (its 2024 report gives 57%; the topline's "strongly" plus "somewhat favor" sums to 58).
  breaks:
    - period: '2025-08'
      label: 'Some interviews by telephone'
      note: >-
        Pew: "This survey was conducted primarily online, with some interviews conducted by live telephone." Earlier waves from October 2016 to June 2024 "were conducted fully online".
  source: pew-2025-mail-voting-support-topline
  readings:
    - id: pew-mail
      label: 'Favor letting any voter vote by mail'
      unit: percent
      valueLabel: '% who favor'
      lines:
        - name: All adults
          color: grey
          points: [{period: '2020-04', value: 70}, {period: '2024-01', value: 57}, {period: '2025-08', value: 58}]
        - name: Rep/lean Rep
          color: red
          points: [{period: '2020-04', value: 49}, {period: '2024-01', value: 28}, {period: '2025-08', value: 32}]
        - name: Dem/lean Dem
          color: blue
          points: [{period: '2020-04', value: 87}, {period: '2024-01', value: 84}, {period: '2025-08', value: 83}]
observationMarks:
  republican-support-fell: {lines: ["Rep/lean Rep", "Dem/lean Dem"]}
---
## Observations {#pew-mail-support--observations-pew-mail}

### Republican support for mail voting for all fell after 2020 {#pew-mail-support--republican-support-fell}

Republican support for letting any voter vote by mail fell from about half in April 2020 to under a third in 2024 and 2025. [1](#source-pew-mail-support-1) [2](#source-pew-mail-support-2) Democratic support stayed above eight in ten (chart). [1](#source-pew-mail-support-1)

The first reading came early in the pandemic. Gallup links that year's fall in Republican confidence in elections to President Trump's "public questioning of the validity of mail voting". [3](#source-pew-mail-support-3) Neither survey tests whether his statements moved support for mail voting.
