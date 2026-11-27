---
formerly: crime-terrorism-and-group-exploitation/non-citizen-shares
sources:
  - stance: supports
    quote: >-
      Most offences never lead to a conviction, so actual rates of offending among different groups in the population are unknown. However, non-UK citizens made up 13.1% of people given cautions or convictions in 2024, and 12.1% of the prison population in June 2025. This was roughly similar to their share of the adult population. The share of non-citizens among people convicted or incarcerated is lower when taking age into account. This is because non-citizens tend to be younger, and criminal offending takes place primarily among young men.
    title: Migrants and crime in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migrants-and-crime-in-the-uk/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-08-18'
  - stance: supports
    quote: >-
      There is currently no official estimate of non-citizens’ share of the adult population. However, Migration Observatory calculations suggest that by 2025, roughly 13.5% of the adult population were non-citizens.
    title: Migrants and crime in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migrants-and-crime-in-the-uk/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-08-18'
  - stance: complicates
    quote: >-
      Foreign nationals made up 18.7% of entries into prisons in 2025, higher than their share of either convictions or the prison population. This is driven by the fact that non-citizens are less likely than British citizens to be granted bail while awaiting trial.
    title: Migrants and crime in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migrants-and-crime-in-the-uk/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-08-18'
  - stance: supports
    quote: |-
      GEOGRAPHY_NAME | C2021_ETH_20_NAME | MEASURES_NAME | OBS_VALUE
      Oldham | Total: All usual residents | Value | 242087
      Oldham | Asian, Asian British or Asian Welsh | Value | 59565
      Oldham | Asian, Asian British or Asian Welsh: Pakistani | Value | 32802
    title: Census 2021, TS021 Ethnic group (local authorities), via Nomis
    url: https://www.nomisweb.co.uk/datasets/c2021ts021
    fileUrl: https://www.nomisweb.co.uk/api/v01/dataset/NM_2041_1.data.csv?date=latest&geography=E06000020,E08000005,E08000004,E08000018,K04000001&measures=20100,20301&select=geography_name,c2021_eth_20_name,measures_name,obs_value
    localFile: datasets/nomisweb.co.uk/census-2021-ts021-selected-areas.csv
    publisher: Office for National Statistics
    date: 2022-11
comparison:
  title: 'Non-UK citizens in criminal justice'
  subtitle: 'Their share of cases and of adults, England and Wales, 2024–2025'
  description: >-
    Non-UK citizens' share of cautions, convictions and prison numbers in England and Wales, against their estimated share of adults. Cautions and convictions are for 2024, the prison population for June 2025, entries into prison for 2025, and the adult population estimate for 2025.
  unit: percent
  valueLabel: Share who are non-UK citizens (%)
  domainMax: 25
  sources: [1, 2, 3]
  items:
    - label: 'Entries into prison, 2025'
      value: 18.7
    - label: "Adult population, 2025"
      detail: "Migration Observatory estimate"
      value: 13.5
      highlight: true
    - label: 'Cautions and convictions, 2024'
      value: 13.1
    - label: 'Prison population, June 2025'
      value: 12.1
  note: >-
    Nationality is self-reported in prison records and naturalised citizens count as British. There is no official estimate of non-citizens' share of adults; the 13.5% is the Migration Observatory's calculation. Shares are not adjusted for age; the Migration Observatory says adjusting for age would lower the non-citizen share of convictions and prisoners.
observationMarks:
  non-citizens-share-matches-population: {rows: ["Cautions and convictions, 2024", "Adult population, 2025"]}
derivedFigures:
  - method: ratio-percent
    figure: 13.5%
    numerator: 32802
    denominator: 242087
    decimals: 1
---
## Observations {#non-citizen-shares--observations-non-citizen-shares}

### Non-citizens' share of cautions and convictions is about their share of adults {#non-citizen-shares--non-citizens-share-matches-population}

Non-UK citizens were 13.1% of people cautioned or convicted in 2024 and 12.1% of prisoners in June 2025, against an estimated 13.5% of adults; the share would be lower after adjusting for age. [1](#source-non-citizen-shares-1) [2](#source-non-citizen-shares-2) They were 18.7% of entries into prison in 2025, because they are less often granted bail. [3](#source-non-citizen-shares-3)
