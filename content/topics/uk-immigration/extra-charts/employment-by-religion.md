---
formerly: integration-outcomes/employment-by-religion
sources:
  - stance: supports
    quote: |-
      In 2021, people who identified as "Muslim" had the lowest percentage of people aged 16 to 64 years in employment (51.4% compared with 70.9% of the overall population); this resulted from the high percentages of people who were students or looking after home or family in this group.

      [...] For example, people who said they were "Muslim" had the youngest age profile (median age 27 years) and the highest percentage of overcrowding.

      [...] It is possible that some people on furlough may have identified as economically inactive, instead of temporarily away from work.
    title: 'Religion by housing, health, employment, and education, England and Wales: Census 2021'
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/articles/religionbyhousinghealthemploymentandeducationenglandandwales/census2021
    publisher: Office for National Statistics
    date: '2023-03-24'
  - stance: supports
    quote: >-
      Females were more likely than males to be looking after home or family among the overall population (9.7% and 1.9%, respectively). This difference was consistent across religious groups but was largest among people who identified as "Muslim" (28.7% females and 3.9% males).
    title: 'Religion by housing, health, employment, and education, England and Wales: Census 2021'
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/articles/religionbyhousinghealthemploymentandeducationenglandandwales/census2021
    publisher: Office for National Statistics
    date: '2023-03-24'
  - stance: complicates
    quote: >-
      Among people who identified as "Muslim", 25.3% had no qualifications, 7.1 percentage points higher than the overall population (18.2%). A similar percentage of this group had a "Level 4 or above" qualification (32.3%) to the overall population (33.8%).
    title: 'Religion by housing, health, employment, and education, England and Wales: Census 2021'
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/articles/religionbyhousinghealthemploymentandeducationenglandandwales/census2021
    publisher: Office for National Statistics
    date: '2023-03-24'
  - stance: supports
    quote: >-
      Religion by economic activity, England and Wales, 2021. 1. Percentages have been calculated out of the overall population of each religious group for those aged 16 to 64 years using rounded data, as such totals may not add to 100%.
    title: 'Figure 8 data: Religion by economic activity, England and Wales, 2021'
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/culturalidentity/religion/articles/religionbyhousinghealthemploymentandeducationenglandandwales/census2021
    fileUrl: https://www.ons.gov.uk/visualisations/dvc2238/fig8/datadownload.xlsx
    localFile: datasets/ons.gov.uk/dvc2238-fig8-datadownload.xlsx
    publisher: Office for National Statistics
    date: '2023-03-24'
comparison:
  title: 'Employment rate by religion'
  subtitle: 'Ages 16 to 64, England and Wales, Census 2021'
  description: >-
    The share of people aged 16 to 64 in work (employees and self-employed) in England and Wales in March 2021, by religion. Every religion the Census tick-box lists is shown.
  unit: percent
  valueLabel: Share of 16- to 64-year-olds in work
  domainMax: 100
  sources: [4]
  note: >-
    Sum of the "employee" and "self-employed" shares in the ONS Figure 8 data file. Not adjusted for age: the Muslim group is the youngest, and students and people looking after home or family count as not in work. People who did not state a religion are not shown. The ONS notes that Census 2021 took place during the pandemic, when some furloughed people may have described themselves as inactive.
  items:
    - label: Christian
      value: 73.0
    - label: No religion
      value: 72.7
    - label: Jewish
      value: 72.6
    - label: Hindu
      value: 72.4
    - label: England and Wales
      value: 70.9
      highlight: true
    - label: Sikh
      value: 70.0
    - label: Buddhist
      value: 66.6
    - label: Other religion
      value: 64.2
    - label: Muslim
      value: 51.4
observationMarks:
  muslim-employment: {rows: ["Muslim", "England and Wales"]}
  muslim-qualifications: {rows: ["Muslim", "England and Wales"]}
  religion-not-age-adjusted: {rows: ["Muslim"]}
---
## Observations {#employment-by-religion--observations-employment-by-religion}

### Muslims have the lowest employment rate of any religious group {#employment-by-religion--muslim-employment}

At the 2021 Census, 51.4% of Muslims aged 16 to 64 were in work against 70.9% of the population. The ONS attributes the gap to high shares of students and of people looking after home or family. 28.7% of Muslim women were looking after home or family, against 3.9% of Muslim men. [1](#source-employment-by-religion-1) [2](#source-employment-by-religion-2)

### Qualifications are polarised rather than uniformly low {#employment-by-religion--muslim-qualifications}

25.3% of Muslims had no qualifications, against 18.2% of the population, but 32.3% had a degree-level qualification, close to the 33.8% overall. [3](#source-employment-by-religion-3)

## Subtleties {#employment-by-religion--subtleties-employment-by-religion}

### Not adjusted for age {#employment-by-religion--religion-not-age-adjusted}

The ONS figures are not age-standardised, and the Muslim group is the youngest in the Census, so more of its working-age members are students. That explains part of the employment gap; it does not explain the gap among women. [1](#source-employment-by-religion-1) [2](#source-employment-by-religion-2)
