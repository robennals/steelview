---
formerly: mail-voting-use-and-effects/series
sources:
  - eac-2025-mail-share-above-pre-pandemic
  - eac-2021-voting-mode-shares-2016-2020
  - eac-2017-mail-share-2016
  - census-2025-voting-method-shares-2024
  - census-2023-voting-method-by-age-region-2022
  - census-2021-voting-method-by-age-region-2020
  - census-2019-voting-method-by-age-region-2018
  - crs-2026-states-mail-voting-rules-overview
  - ncsl-2026-all-mail-states-year-adopted
  - pew-2025-support-for-mail-voting-by-party
  - eac-2021-voting-mode-definitions
  - ncsl-2026-no-excuse-states-by-year
series:
  title: 'How voters say they voted'
  subtitle: 'By method, age and region, Census survey, 2018–2024'
  description: >-
    Share of people who said they voted who voted in person on Election Day, in person before Election Day, or by mail, in each November election since 2018, with mail voting broken down by age group and by region. From the Census Bureau's Current Population Survey, a household survey; methods are as voters reported them.
  periodLabel: 'November election'
  coverage:
    from: '2018'
    to: '2024'
    note: >-
      Census publishes a method-of-voting table (Table 14) for every November election from 2018 to 2024; its earlier detailed tables have no method-of-voting table. The Congressional Research Service charts the same survey back to 2004 from the microdata, but publishes the values only as a chart image, so earlier years are not shown here (see Data still needed). The 2026 survey is not yet published.
  events:
    - period: '2020'
      label: 'Pandemic changes to mail rules'
      note: 'In November 2020, 38 states and DC offered no-excuse or all-mail voting, and 10 more added a COVID-19 excuse for that election only.'
      source: 12
  readings:
    - id: cps-method
      label: 'All voters, by method'
      unit: percent
      valueLabel: '% of people who voted'
      note: 'The small "don''t know or refused" share is not shown, so the three lines sum to just under 100%.'
      lines:
        - name: In person on Election Day
          points: [{period: '2018', value: 59.6}, {period: '2020', value: 30.4}, {period: '2022', value: 49.5}, {period: '2024', value: 39.6}]
        - name: In person before Election Day
          points: [{period: '2018', value: 16.6}, {period: '2020', value: 26}, {period: '2022', value: 18}, {period: '2024', value: 30.7}]
        - name: By mail
          points: [{period: '2018', value: 23.1}, {period: '2020', value: 43}, {period: '2022', value: 31.8}, {period: '2024', value: 29}]
    - id: cps-age
      label: 'Voted by mail, by age'
      unit: percent
      valueLabel: '% of voters in each age group who voted by mail'
      lines:
        - name: 18 to 24
          points: [{period: '2018', value: 22.5}, {period: '2020', value: 39.9}, {period: '2022', value: 29.1}, {period: '2024', value: 26.3}]
        - name: 25 to 44
          points: [{period: '2018', value: 20.5}, {period: '2020', value: 39.5}, {period: '2022', value: 30.3}, {period: '2024', value: 26.4}]
        - name: 45 to 64
          points: [{period: '2018', value: 20.2}, {period: '2020', value: 38.9}, {period: '2022', value: 27.8}, {period: '2024', value: 25.4}]
        - name: 65 and over
          points: [{period: '2018', value: 30}, {period: '2020', value: 53.6}, {period: '2022', value: 38.3}, {period: '2024', value: 36.8}]
    - id: cps-region
      label: 'Voted by mail, by region'
      unit: percent
      valueLabel: '% of voters in each region who voted by mail'
      lines:
        - name: West
          points: [{period: '2018', value: 65.2}, {period: '2020', value: 79.1}, {period: '2022', value: 77.9}, {period: '2024', value: 73.5}]
        - name: Northeast
          points: [{period: '2018', value: 6.2}, {period: '2020', value: 42.6}, {period: '2022', value: 20}, {period: '2024', value: 21.3}]
        - name: Midwest
          points: [{period: '2018', value: 14.6}, {period: '2020', value: 37.6}, {period: '2022', value: 20.6}, {period: '2024', value: 18}]
        - name: South
          points: [{period: '2018', value: 9.7}, {period: '2020', value: 23.6}, {period: '2022', value: 13.5}, {period: '2024', value: 11.4}]
  source: census-2025-voting-method-by-age-region-2024
observationMarks:
  older-voters-use-mail-most: {lines: ["18 to 24", "25 to 44", "45 to 64", "65 and over"], at: "2024"}
  west-votes-by-mail: {lines: ["West", "Northeast", "Midwest", "South"], at: "2024"}
  mail-share-fell-after-2020: {lines: ["By mail"], from: "2020", to: "2024"}
  mail-above-pre-pandemic: {lines: ["By mail", "In person before Election Day"], from: "2018", to: "2024"}
  three-measures: {lines: ["By mail"], at: "2024"}
---
## Observations {#how-voters-say-they-voted--observations-cps-method}

### Mail voting peaked in 2020 and fell back {#how-voters-say-they-voted--mail-share-fell-after-2020}

The share of voters voting by mail jumped in the 2020 pandemic election, when many states eased their rules, and fell back in 2022 and 2024 (chart). [6](#source-how-voters-say-they-voted-6) [13](#source-how-voters-say-they-voted-13) The EAC's official counts show the same peak, from 43.1% in 2020 to 30.3% in 2024. [1](#source-how-voters-say-they-voted-1) [2](#source-how-voters-say-they-voted-2)

The EAC found the largest 2020 rises where states newly sent every voter a ballot or dropped excuse requirements. [2](#source-how-voters-say-they-voted-2)

### Mail voting is still above its level before the pandemic {#how-voters-say-they-voted--mail-above-pre-pandemic}

In 2016 and 2018, mail ballots were "approximately one-quarter of voter turnout". In 2024 they were still "larger than the percentage of the electorate that voted by mail in pre-pandemic elections". [1](#source-how-voters-say-they-voted-1)

In 2024, early in-person voting reached its highest share in both the Census survey and the official counts. [1](#source-how-voters-say-they-voted-1) [13](#source-how-voters-say-they-voted-13)

## Observations {#how-voters-say-they-voted--observations-cps-age}

### Voters aged 65 and over vote by mail most {#how-voters-say-they-voted--older-voters-use-mail-most}

In every election since 2018, voters aged 65 and over were the age group most likely to vote by mail (chart). [7](#source-how-voters-say-they-voted-7) [13](#source-how-voters-say-they-voted-13) The other age groups differ little from each other.

## Observations {#how-voters-say-they-voted--observations-cps-region}

### Mail voting is mainly a Western practice {#how-voters-say-they-voted--west-votes-by-mail}

Most voters in the West vote by mail, and did so before the pandemic. In the South, mail stayed under a quarter of votes even in 2020 (chart). [6](#source-how-voters-say-they-voted-6) [7](#source-how-voters-say-they-voted-7) [13](#source-how-voters-say-they-voted-13) The Northeast and Midwest moved most in 2020 and fell back most after it.

## Subtleties {#how-voters-say-they-voted--subtleties-cps-method}

### Three measures give slightly different 2024 mail shares {#how-voters-say-they-voted--three-measures}

The 2024 mail share comes out a little differently depending on who is counted:

- **Census survey:** 29.0% of people who said they voted. [4](#source-how-voters-say-they-voted-4)
- **Official counts (EAVS):** 30.3% of counted ballots. [1](#source-how-voters-say-they-voted-1)
- **Pew's validated voters:** 34%. [10](#source-how-voters-say-they-voted-10)

The Census notes that some people who returned a mail ballot in person may have said they voted in person. [8](#source-how-voters-say-they-voted-8)

## More {#how-voters-say-they-voted--more-cps-method}

### About this report's data {#how-voters-say-they-voted--about}

**What is measured.** Three kinds of data: how people voted (the Census Current Population Survey, a household survey, and the EAC's Election Administration and Voting Survey, which collects counts from election offices); which states offer mail voting (NCSL); and what mail rules do and what people think of them (two studies, MIT and Pew surveys).

**Census survey.** Table 14 gives the method of voting as a share of people who said they voted. The Census survey over-reports turnout and relies on what voters say about how they voted. The age and region readings are the "By mail" column of each year's table. [4](#source-how-voters-say-they-voted-4) [5](#source-how-voters-say-they-voted-5)

**Official counts.** The EAVS mail share is counted mail ballots divided by total turnout. Each share is calculated only from states that reported it, so the methods do not add to 100%. [11](#source-how-voters-say-they-voted-11) The 2016 EAVS report printed lower 2016 figures than the later reports' recalculation. [3](#source-how-voters-say-they-voted-3)

**State rules.** NCSL's counts put DC aside; DC offered no-excuse voting at every date. [12](#source-how-voters-say-they-voted-12) A state is counted as all-mail when every voter is sent a ballot; Vermont does so for general elections only. [9](#source-how-voters-say-they-voted-9)

**What it is commonly mistaken for.** Mail voting is not the same as all-mail voting. Every state lets at least some voters vote by mail, and federal law requires states to let military and overseas voters do so; only eight states and DC send every voter a ballot. [8](#source-how-voters-say-they-voted-8) [9](#source-how-voters-say-they-voted-9)
