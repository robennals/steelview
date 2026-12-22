---
formerly: mail-voting-use-and-effects/support-by-state-rule
sources:
  # 20
  - pew-2025-support-for-mail-voting-by-party
figure:
  kind: barChart
  style: dumbbell
  title: 'Support for mail voting, by state rule'
  subtitle: 'Favor letting any voter vote by mail, Pew, August 2025'
  description: >-
    Share of US adults, and of each party, who favor allowing any voter to vote by mail, grouped by whether their state mails every voter a ballot, lets any voter ask for one, or requires an excuse. August 2025.
  valueLabel: '% who favor'
  categoryLabel: Rule in the respondent's state
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sources: [1]
  note: >-
    Pew groups states by NCSL's classification. Pew publishes party figures for the states that mail every voter a ballot and for the excuse states but not for the no-excuse group, so that row has all adults only.
  series:
    - {key: all, label: All adults, color: grey}
    - {key: dem, label: Democrats, color: blue}
    - {key: rep, label: Republicans, color: red}
  items:
    - {label: 'States that mail every voter a ballot', values: {all: 73, dem: 91, rep: 46}}
    - {label: 'States where any voter may ask for one', values: {all: 58, dem: null, rep: null}}
    - {label: 'States that require an excuse', values: {all: 45, dem: 71, rep: 22}}
observationMarks:
  support-higher-where-used: {rows: ["States that mail every voter a ballot", "States that require an excuse"]}
---
## Observations {#support-by-state-rule--observations-support-by-state-rule}

### Support for mail voting is highest where every voter already gets a ballot {#support-by-state-rule--support-higher-where-used}

In 2025, support for letting any voter vote by mail was highest in states that mail every voter a ballot and lowest in states that require an excuse (chart). [1](#source-support-by-state-rule-1) The pattern holds within each party. [1](#source-support-by-state-rule-1) The survey cannot say whether using mail voting builds support or supportive states adopt it.
