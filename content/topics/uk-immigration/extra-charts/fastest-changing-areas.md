---
formerly: integration-outcomes/fastest-changing-areas
sources:
  - stance: supports
    quote: >-
      This dataset provides Census 2021 estimates that classify usual residents in England and Wales by their country of birth. The estimates are as at Census Day, 21 March 2021.
    title: 'TS004 - Country of birth (Census 2021), local authority districts'
    url: https://www.nomisweb.co.uk/datasets/c2021ts004
    publisher: Office for National Statistics (Nomis)
    date: '2022-11-02'
  - stance: supports
    quote: >-
      This dataset provides 2011 estimates that classify usual residents in England and Wales by country of birth. The estimates are as at census day, 27 March 2011.
    title: 'QS203EW - Country of birth (detailed) (2011 Census), local authority districts'
    url: https://www.nomisweb.co.uk/census/2011/qs203ew
    publisher: Office for National Statistics (Nomis)
    date: '2013-01-30'
  - stance: supports
    quote: Out of the 59.6 million usual residents in England and Wales in 2021, 49.6 million (83.2%) were born in the UK and 10.0 million (16.8%) were born outside the UK. This means that about one in six people in England and Wales were born outside the UK. The size of the non-UK born population has risen since 2011, when it was 7.5 million (13.4%).
    title: "International migration, England and Wales: Census 2021"
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/internationalmigrationenglandandwales/census2021
    publisher: Office for National Statistics
    date: 2022-11-02
comparison:
  title: 'Rise in the foreign-born share, by area'
  subtitle: 'Percentage points, local areas, England and Wales, 2011–2021'
  description: >-
    The 20 local areas in England and Wales where the share of residents born outside the UK rose most between 2011 and 2021. These are local authorities, compared between the 2011 and 2021 Censuses, with England and Wales as a whole alongside. Each rise is split into residents born in the EU and those born elsewhere outside the UK.
  unit: count
  valueLabel: Rise in the foreign-born share, percentage points
  groupLabel: country of birth
  allGroupsLabel: Both
  groups:
    - Born in the EU
    - Born elsewhere outside the UK
  sources: [1, 2]
  note: >-
    Own calculation from the Census country-of-birth tables for local authority districts (2011 QS203EW, 2021 TS004, both via Nomis). Each share is that group's residents divided by all usual residents in that Census; a bar is the 2021 share minus the 2011 share. "Born in the EU" is Ireland plus the other EU countries as each Census defined them, so Croatia counts as EU only in 2021. "Born elsewhere" is everyone else born outside the UK, including the rest of Europe. 323 of the 331 2021 districts kept their codes from 2011 and are ranked; the eight formed by later mergers (such as Buckinghamshire and Dorset) are left out. The City of London has about four thousand residents. England and Wales totals sum all districts and reproduce the ONS figures of 13.4% and 16.8%. Ranked by total rise; the full ranking is in the extraction script, not shown.
  items:
    - label: City of London
      value: 12.899999999999999
      values: [6.09, 6.81]
    - label: Barking and Dagenham
      value: 10.39
      values: [5.59, 4.8]
    - label: Watford
      value: 9.25
      values: [4.74, 4.51]
    - label: Havering
      value: 9.13
      values: [3.56, 5.57]
    - label: Thurrock
      value: 9.02
      values: [5.02, 4.0]
    - label: Reading
      value: 8.68
      values: [3.86, 4.82]
    - label: Cambridge
      value: 8.58
      values: [4.26, 4.32]
    - label: Boston
      value: 8.5
      values: [7.56, 0.94]
    - label: Hillingdon
      value: 8.49
      values: [2.54, 5.95]
    - label: Dartford
      value: 8.4
      values: [2.17, 6.23]
    - label: Sutton
      value: 7.9
      values: [2.67, 5.23]
    - label: Sandwell
      value: 7.65
      values: [2.11, 5.54]
    - label: Peterborough
      value: 7.59
      values: [4.8, 2.79]
    - label: Swindon
      value: 7.529999999999999
      values: [1.65, 5.88]
    - label: Luton
      value: 7.5
      values: [4.11, 3.39]
    - label: Leicester
      value: 7.49
      values: [3.23, 4.26]
    - label: Salford
      value: 7.27
      values: [2.51, 4.76]
    - label: Milton Keynes
      value: 7.1899999999999995
      values: [3.4, 3.79]
    - label: Bexley
      value: 6.93
      values: [2.47, 4.46]
    - label: Pendle
      value: 6.8
      values: [3.23, 3.57]
    - label: England and Wales
      value: 3.4299999999999997
      values: [1.76, 1.67]
      highlight: true
observationMarks:
  fastest-changing-places: {rows: ["Barking and Dagenham", "Watford", "Havering", "Thurrock", "England and Wales"]}
  eu-share-of-the-change: {rows: ["Boston", "Peterborough", "Thurrock", "Luton", "Barking and Dagenham", "Watford"]}
  non-eu-origins-vary: {rows: ["Hillingdon", "Swindon", "Sandwell", "Leicester", "Dartford", "Salford"]}
  non-eu-led-places: {rows: ["Hillingdon", "Dartford", "Swindon", "Sandwell", "Sutton"]}
  census-origins-by-continent: {rows: ["Hillingdon", "Swindon", "Sandwell", "Leicester", "Dartford", "Salford"]}
---
## Observations {#fastest-changing-areas--observations-fastest-changing-areas}

### The fastest-changing places are mostly outer London and towns near it {#fastest-changing-areas--fastest-changing-places}

Between 2011 and 2021 the foreign-born share rose by about 10 percentage points in Barking and Dagenham and about 9 in Watford, Havering and Thurrock, against 3.4 points for England and Wales as a whole. Inner London boroughs that were already the most foreign-born changed little. [1](#source-fastest-changing-areas-1) [2](#source-fastest-changing-areas-2)

### EU-born residents drove the change in some towns, not in most {#fastest-changing-areas--eu-share-of-the-change}

EU-born residents accounted for more than half of the rise in 6 of the 20 places: Boston, where they were almost all of it, Peterborough, Thurrock, Luton, Barking and Dagenham, and Watford. In the other 14, people born outside the EU accounted for half or more. Across England and Wales the two contributed about equally. [1](#source-fastest-changing-areas-1) [2](#source-fastest-changing-areas-2)

### The detailed origins of the non-EU rise vary by place {#fastest-changing-areas--non-eu-origins-vary}

In Hillingdon, Swindon, Sandwell and Leicester most of the non-EU rise was in people born in the Middle East and Asia; in Dartford and Salford a large part was in people born in Africa. The Census groups do not separate Muslim-majority countries, so these figures cannot say how much of the change was from any particular culture or religion. [1](#source-fastest-changing-areas-1) [2](#source-fastest-changing-areas-2)

## Subtleties {#fastest-changing-areas--subtleties-fastest-changing-areas}

### Places where the non-EU-born led {#fastest-changing-areas--non-eu-led-places}

The 14 places where people born outside the EU accounted for half or more of the rise include Hillingdon, Dartford, Swindon, Sandwell and Sutton. [1](#source-fastest-changing-areas-1) [2](#source-fastest-changing-areas-2)

### Origins are by continent {#fastest-changing-areas--census-origins-by-continent}

The same Census tables split the non-EU-born by continent. [1](#source-fastest-changing-areas-1) [2](#source-fastest-changing-areas-2)
