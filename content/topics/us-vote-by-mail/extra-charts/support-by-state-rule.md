---
formerly: mail-voting-use-and-effects/support-by-state-rule
sources:
  # 20
  - stance: supports
    quote: |-
      In April 2020, during the early months of the COVID-19 pandemic, 70% of Americans favored allowing any voter who wanted to cast a ballot via mail to do so. This included nearly half of Republicans (49%) and nearly nine-in-ten Democrats (87%). ...

      Now, 58% of Americans support allowing voters to cast ballots by mail, including 32% of Republicans and 83% of Democrats. ...

      According to Pew Research Center’s study of validated voters, voters in the 2024 presidential election were roughly equally likely to have voted in person on Election Day (34%), early in person (32%) or by mail (34%). ...

      In states with universal mail-in voting – like California, Colorado and Nevada, where ballots are mailed to all voters before the election – 73% favor allowing any voter to vote by mail, including 91% of Democrats and 46% of Republicans. ...

      In states where voters can request an absentee ballot for any reason, but ballots aren’t automatically sent to them – like Florida, New York and Pennsylvania – 58% favor allowing any voter to cast a ballot by mail. ...

      In these states, 45% favor allowing anyone to vote by mail, including 22% of Republicans and 71% of Democrats.
    title: 'Majority of Americans Continue to Back Expanded Early Voting, Voting by Mail, Voter ID'
    url: https://www.pewresearch.org/wp-content/uploads/sites/20/2025/08/PP_2025.8.22_voting-policy_report.pdf
    publisher: Pew Research Center
    date: '2025-08-22'
figure:
  kind: barChart
  title: 'Support for mail voting, by state rule'
  subtitle: 'Favour letting any voter vote by mail, Pew, August 2025'
  description: >-
    Share of US adults, and of each party, who favour allowing any voter to vote by mail, grouped by whether their state mails every voter a ballot, lets any voter ask for one, or requires an excuse. August 2025.
  valueLabel: '% who favour'
  categoryLabel: Rule in the respondent's state
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sources: [1]
  note: >-
    Pew groups states by NCSL's classification. Pew publishes party figures for the states that mail every voter a ballot and for the excuse states but not for the no-excuse group, so that row has all adults only.
  series:
    - {key: all, label: All adults}
    - {key: dem, label: Democrats}
    - {key: rep, label: Republicans}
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
