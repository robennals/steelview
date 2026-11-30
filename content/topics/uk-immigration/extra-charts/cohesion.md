---
formerly: integration-outcomes/cohesion
sources:
  - catney-2023-index-of-dissimilarity-method
  - schooldash-2017-segregated-school-definition
  - schooldash-2017-faith-schools-most-segregated
  - dcms-2026-40-percent-trust-neighbours
  - dcms-2026-81-percent-say-backgrounds-get-along
  - dcms-2026-trust-higher-in-least-deprived-areas
  - dcms-2026-trust-by-religion
  - migration-observatory-2019-diversity-linked-to-lower-trust
  - migration-observatory-2019-no-strong-diversity-erosion-effect
  - migration-observatory-2019-london-diversity-linked-to-cohesion
  - migration-observatory-2019-research-measures-diversity-not-immigration
series:
  title: 'Neighbourhood trust and cohesion'
  subtitle: 'Share of adults in England agreeing, 2018/19–2024/25'
  description: >-
    How many adults in England trust people in their neighbourhood, and how many say people from different backgrounds get on there. One line is the share of adults who say many people in their neighbourhood can be trusted; the other is the share who agree their local area is a place where people from different backgrounds get on well together. Each point is a survey year from October to March, plotted at the year it starts.
  periodLabel: Survey year (plotted at its starting year)
  coverage:
    from: '2018'
    to: '2024'
    note: >-
      The full range of the time-series table in the 2024/25 release. There is no 2022/23 survey year in the table. The survey began its push-to-web method in 2013/14, when 48% said many neighbours could be trusted; those earlier years are in earlier releases and are not plotted here. The survey covers England only and replaced the face-to-face Citizenship Survey, which is not comparable.
  breaks: []
  source: dcms-2026-community-life-headline-series
  readings:
    - id: cohesion-and-trust
      label: Share of adults agreeing
      unit: percent
      valueLabel: Share of adults in England
      lines:
        - name: People from different backgrounds get on well together
          points:
            - {period: '2018', value: 81.24}
            - {period: '2019', value: 81.77}
            - {period: '2020', value: 83.05}
            - {period: '2021', value: 83.91}
            - {period: '2023', value: 81.37}
            - {period: '2024', value: 80.55}
        - name: Many people in the neighbourhood can be trusted
          points:
            - {period: '2018', value: 39.92}
            - {period: '2019', value: 39.74}
            - {period: '2020', value: 41.48}
            - {period: '2021', value: 42.21}
            - {period: '2023', value: 40.74}
            - {period: '2024', value: 40.28}
observationMarks:
  cohesion-stable: {lines: ["People from different backgrounds get on well together"], from: "2023", to: "2024", at: "2024"}
  trust-lower-than-2013: {lines: ["Many people in the neighbourhood can be trusted"], at: "2024"}
  trust-tracks-deprivation: {lines: ["Many people in the neighbourhood can be trusted"]}
  diversity-and-trust-research: {lines: ["Many people in the neighbourhood can be trusted"]}
  diversity-not-immigration: {lines: ["Many people in the neighbourhood can be trusted"]}
  london-segregation-and-cohesion: {lines: ["People from different backgrounds get on well together"]}
  evenness-not-exposure: {whole: true}
  school-segregation: {whole: true}
movedAnchors:
  observations-segregation: cohesion-and-trust
---
## Observations {#cohesion--observations-cohesion-and-trust}

### Cohesion has stayed high {#cohesion--cohesion-stable}

81% of adults in England agree their local area is a place where people from different backgrounds get on well together, in a narrow range since 2018/19; the 2024/25 figure is a small but statistically significant fall from 81.4% to 80.6%. [5](#source-cohesion-5)

### Neighbourhood trust is lower than in 2013/14 {#cohesion--trust-lower-than-2013}

40% say many people in their neighbourhood can be trusted, within a 40% to 42% band since 2016/17 but down from 48% in 2013/14, the first year of the current survey method. [4](#source-cohesion-4)

### Trust tracks deprivation closely {#cohesion--trust-tracks-deprivation}

63% of adults in the least deprived tenth of areas say many neighbours can be trusted, against 18% in the most deprived tenth. Trust is also lower among most minority religious groups, including 25% of Muslims. [6](#source-cohesion-6) [7](#source-cohesion-7)

### Research finds a small negative association between diversity and trust, weaker or absent once deprivation is allowed for {#cohesion--diversity-and-trust-research}

Most studies find more diverse communities report less trust, and a 2005 British survey linked rising diversity to lower neighbourhood trust. Other British studies find no strong erosion once deprivation is taken into account, and a London study found diversity linked to higher perceived cohesion. [8](#source-cohesion-8) [9](#source-cohesion-9) [10](#source-cohesion-10)

## Subtleties {#cohesion--subtleties-cohesion-and-trust}

### The research measures diversity, not immigration or its pace {#cohesion--diversity-not-immigration}

Almost all of the trust research relates trust to an area's ethnic mix, not to immigration or to how fast an area changed, and the national survey does not link trust to local migration. A national trend cannot show whether places that changed fastest lost the most trust. [11](#source-cohesion-11)

### Segregation within neighbourhoods {#cohesion--london-segregation-and-cohesion}

The London study found diversity linked to higher perceived cohesion, with segregation within neighbourhoods linked to lower cohesion. [8](#source-cohesion-8) [9](#source-cohesion-9) [10](#source-cohesion-10)

### The standard measure is of evenness, not of who lives next to whom {#cohesion--evenness-not-exposure}

The index compares how evenly each group is spread across neighbourhoods relative to everyone else. A growing group can become more evenly spread while more of its members' neighbours belong to the same group; the study does not report that second measure, called isolation or exposure, and none was found for 2021. [1](#source-cohesion-1)

### Between schools, segregation was highest in non-Christian faith schools {#cohesion--school-segregation}

A 2017 analysis of 2011–16 school census data counted a school as segregated when its share of White British pupils differed from its ten nearest schools' by more than 15 percentage points. By that test 84% of primary and 93% of secondary non-Christian faith schools were segregated. No later measure was found. [2](#source-cohesion-2) [3](#source-cohesion-3)
