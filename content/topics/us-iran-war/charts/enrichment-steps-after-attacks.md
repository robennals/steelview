---
sources:
  - aca-2025-jcpoa-limits-at-a-glance
  - iaea-2017-within-jcpoa-limits
  - iaea-2019-enriching-above-3-67-percent
  - aca-2023-attacks-and-enrichment-steps
  - aca-2023-trump-withdraws-from-jcpoa
  - iaea-2026-cannot-verify-enriched-stock
figure:
  kind: periodTimeline
  title: How far Iran enriched uranium, and the attacks before each step up
  subtitle: The highest level Iran was enriching to, 2016–2025
  description: "The highest level to which Iran was enriching uranium, from the 2015 deal's start to the 2025 strikes: 3.67% under the deal, just above it after the US left, 20% from January 2021 and 60% from April 2021. The attacks on Iran's program in 2020 and 2021 are marked on the same time line."
  rowLabel: Level
  from: '2016'
  to: 2025-06
  categories:
    - {id: capped, label: "Within the 2015 deal's cap", color: grey}
    - {id: above, label: "Above the cap"}
    - {id: sixty, label: "60%: a short step from bomb grade", color: red}
  rows:
    - label: Highest enrichment
      summary: "3.67%, then 20%, then 60%"
      detail: |-
        Under the 2015 deal Iran enriched to no more than 3.67%. Iran went above that cap in July 2019, after the US left the deal.

        After its top nuclear scientist was killed in November 2020, Iran passed a law ordering enrichment to 20%, and began in January 2021. Two days after an attack on the power supply at Natanz in April 2021, Iran told the IAEA it was moving to 60% "in response to the April 11 attack".
      periods:
        - {from: 2016-01, to: 2019-07, category: capped, label: "3.67%", sources: [1, 2]}
        - {from: 2019-07, to: 2021-01, category: above, label: "Above 3.67%", source: 3}
        - {from: 2021-01, to: 2021-04, category: above, label: "20%", source: 4}
        - {from: 2021-04, to: 2025-06, category: sixty, label: "60%", sources: [4, 6]}
  events:
    - period: 2018-05-08
      label: The US leaves the 2015 deal
      onCard: US leaves deal
      source: 5
    - period: 2020-07-02
      label: Explosion at Iran's Natanz enrichment plant
      note: Iran announced a new centrifuge plant "in the heart of the mountains" to replace what was lost.
      onCard: Natanz sabotage
      source: 4
    - period: 2020-11-27
      label: Iran's top nuclear scientist, Mohsen Fakhrizadeh, is killed
      note: Within a week Iran's Guardian Council approved a law ordering enrichment to 20%.
      onCard: Scientist killed
      source: 4
    - period: 2021-04-11
      label: Sabotage cuts the power supply at Natanz
      note: Two days later Iran told the IAEA it was moving to 60% "in response to the April 11 attack".
      onCard: Natanz attack
      source: 4
observationMarks:
  each-attack-a-step-up: {rows: ["Highest enrichment"]}
  first-step-before-attacks: {rows: ["Highest enrichment"]}
---
## Observations {#enrichment-steps-after-attacks--observations-enrichment-steps-after-attacks}

### Iran stayed at the deal's cap while it held, then stepped up after each attack {#enrichment-steps-after-attacks--each-attack-a-step-up}

Under the 2015 deal Iran enriched to no more than 3.67%. [1](#source-enrichment-steps-after-attacks-1) [2](#source-enrichment-steps-after-attacks-2) It went above the cap in July 2019, after the US left the deal. [3](#source-enrichment-steps-after-attacks-3) [5](#source-enrichment-steps-after-attacks-5) After its top nuclear scientist was killed in November 2020, it passed a law ordering 20% and began in January 2021. Two days after sabotage at Natanz in April 2021, it moved to 60% "in response to the April 11 attack". [4](#source-enrichment-steps-after-attacks-4)

## Subtleties {#enrichment-steps-after-attacks--subtleties-enrichment-steps-after-attacks}

### The first step up came before the attacks {#enrichment-steps-after-attacks--first-step-before-attacks}

Iran first went above the cap in July 2019, a year after the US left the deal and a year before the first attack on Natanz. [3](#source-enrichment-steps-after-attacks-3) The attacks came after Iran had already left the deal's limits. They were followed by the bigger steps, to 20% and then 60%. [4](#source-enrichment-steps-after-attacks-4)

## More {#enrichment-steps-after-attacks--more-enrichment-steps-after-attacks}

The dates come from the Arms Control Association's chronology of Iran's nuclear program and from IAEA reports. The bars show the highest level Iran was enriching to, not how much it held: the stock is on the chart of Iran's enriched-uranium stock. From June 2025 the IAEA has been unable to verify what Iran holds or does. [6](#source-enrichment-steps-after-attacks-6)
