---
formerly: human-and-financial-costs-of-the-war/series
sources:
  # 8
  - task-purpose-since-feb-service-members
  - congressional-research-congress-has-approved-appropriations
  - council-foreign-september-white-house-economic
  - institute-study-iran-has-continuously-made-2
  - white-house-military-action-commenced-july
  - associated-press-but-trump-social-media
series:
  title: 'US military casualties in the Iran war'
  subtitle: 'Wounded and deaths by month, February–October 2026 (Defense Department)'
  description: >-
    Wounded in action, and deaths split into hostile and non-hostile, in each month since the war began, as recorded by the Defense Department's casualty database. Data extracted 28 October 2026; October is a part month.
  periodLabel: 'Calendar month of the casualty'
  coverage:
    from: '2026-02'
    to: '2026-10'
    note: >-
      DCAS publishes monthly tables from February 2026 (Operation Epic Fury) and from June 2026 ("Overseas Operations"). Each value here is the sum of the two categories' published monthly values; months a category does not list count as zero. The deaths add up to the DCAS category totals (15 + 7 = 22) and the wounded to 417 + 448 = 865.
  breaks:
    - period: '2026-07'
      label: 'Casualties split into a second category'
      note: >-
        "This summer the Pentagon split deaths and injuries in the war into two separate categories: one for Operation Epic Fury and one listed as 'overseas operations,' covering casualties since July." Most casualties from July onward are recorded under Overseas Operations.
  events:
    - period: '2026-04-08'
      label: 'Ceasefire'
      source: 4
    - period: '2026-07-07'
      label: 'US strikes on Iran resume'
      source: 5
    - period: '2026-07-14'
      label: 'US blockade of Iranian ports resumes'
      source: 4
    - period: '2026-10-08'
      label: 'President pledges no strikes before the midterms'
      source: 6
  source: us-department-operation-epic-fury-monthly
  readings:
    - id: us-wounded
      label: 'Wounded in action'
      unit: count
      valueLabel: 'Service members wounded in the month'
      note: 'Sum of the Epic Fury and Overseas Operations monthly "tot_wia" values.'
      lines:
        - name: Wounded in action
          points: [{period: '2026-02', value: 36}, {period: '2026-03', value: 342}, {period: '2026-04', value: 34}, {period: '2026-05', value: 0}, {period: '2026-06', value: 5}, {period: '2026-07', value: 350}, {period: '2026-08', value: 0}, {period: '2026-09', value: 94}, {period: '2026-10', value: 4}]
    - id: us-deaths
      label: 'Deaths, hostile and non-hostile'
      unit: count
      valueLabel: 'Service members who died in the month'
      note: >-
        Hostile deaths are the monthly "tot_kia" column (killed in action and died of wounds; it sums to the 7 + 4 hostile deaths in the category tables). Non-hostile deaths are the "tot_acc" column (accidents, illness, undetermined and pending; it sums to the 8 + 3 non-hostile deaths).
      lines:
        - name: Hostile deaths
          points: [{period: '2026-02', value: 0}, {period: '2026-03', value: 7}, {period: '2026-04', value: 0}, {period: '2026-05', value: 0}, {period: '2026-06', value: 0}, {period: '2026-07', value: 4}, {period: '2026-08', value: 0}, {period: '2026-09', value: 0}, {period: '2026-10', value: 0}]
        - name: Non-hostile deaths
          points: [{period: '2026-02', value: 0}, {period: '2026-03', value: 7}, {period: '2026-04', value: 0}, {period: '2026-05', value: 0}, {period: '2026-06', value: 0}, {period: '2026-07', value: 1}, {period: '2026-08', value: 0}, {period: '2026-09', value: 2}, {period: '2026-10', value: 1}]
observationMarks:
  half-of-deaths-non-hostile: {lines: ["Hostile deaths", "Non-hostile deaths"]}
  wounded-track-fighting: {lines: ["Wounded in action"], from: "2026-03", to: "2026-07", at: "2026-07"}
---
## Observations {#us-military-casualties-in-the-iran-war--observations-us-wounded}

### Wounded rose with each round of fighting {#us-military-casualties-in-the-iran-war--wounded-track-fighting}

Wounded came in two surges, in March and in July, when US strikes resumed (chart). [7](#source-us-military-casualties-in-the-iran-war-7) More than half of all the wounded were recorded after the July split into a second category. [1](#source-us-military-casualties-in-the-iran-war-1)

Few were wounded in the quieter months of May, June and August, and a smaller rise followed in September. [7](#source-us-military-casualties-in-the-iran-war-7)

## Observations {#us-military-casualties-in-the-iran-war--observations-us-deaths}

### Half of the US deaths were not from hostile action {#us-military-casualties-in-the-iran-war--half-of-deaths-non-hostile}

Of the US deaths DCAS records by late October, half were non-hostile, mostly Air Force accidents in March (chart). [7](#source-us-military-casualties-in-the-iran-war-7)

Reports in early October gave a total of 21; DCAS has since added one more non-hostile death, in October. [1](#source-us-military-casualties-in-the-iran-war-1) [7](#source-us-military-casualties-in-the-iran-war-7)

## More {#us-military-casualties-in-the-iran-war--more-us-wounded}

### About this report's data {#us-military-casualties-in-the-iran-war--about}

**What this measures.** Deaths, injuries and displacement in Iran, US military casualties, and estimates of the war's cost to the Defense Department, as of late October 2026. Each figure carries the date it runs to: Iranian independent counts stop in April, costs run to September or later, US casualties to 28 October.

**What it does not measure.** Deaths in Israel, Iraq, Lebanon and the Gulf states, costs to the wider US economy (see [oil, shipping and prices](#chart-crude-oil-prices)), and Iran's own costs.

**US casualty data.** DCAS publishes its tables through a JSON interface behind its web app; the series sums its two categories. The July split means a month's casualties appear in one category or the other, so neither category alone is a complete record.

**How confident to be.** The independent Iranian counts are minimums from organisations working without access to the country. The government count has no split and is relayed by WHO without checking. Cost estimates differ in what they include; none is an audited figure.

**Commonly mistaken for.** The $1.6 trillion figure for "the Iraq war" is all post-9/11 operations; Iraq's share was $815 billion. [2](#source-us-military-casualties-in-the-iran-war-2) The Brookings estimate of $150–300 billion is often called prewar, but was made in August 2003. [3](#source-us-military-casualties-in-the-iran-war-3)
