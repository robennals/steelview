---
sources:
  - owid-2023-treaty-was-tightened-to-work
series:
  title: Gases that destroy the ozone layer
  subtitle: Tonnes released a year worldwide, 1960–2020
  description: >-
    How much ozone-destroying gas the world released each year, counting natural sources, before and after the 1987 treaty.
    Gases are weighted by how much ozone each destroys, so a tonne means the damage done by a tonne of one common gas, CFC-11.
  periodLabel: Year
  coverage: {from: '1960', to: '2020', note: 'The last year with values based on observations or industry data. The source also draws projections, which are left out.'}
  events:
    - {period: '1987', label: Montreal Protocol agreed, source: 1}
    - {period: '1992', label: Treaty tightened in Copenhagen, note: The first version strong enough to cut emissions rather than slow their growth., source: 1}
  source: owid-2026-ozone-gas-emissions-data
  readings:
    - id: emissions
      label: Tonnes a year
      unit: count
      valueLabel: Tonnes a year, weighted by ozone damage (CFC-11 equivalent)
      valuesFrom: "Our World in Data, Ozone-depleting substance emissions CSV, from Figure Q0-1 of Twenty Questions and Answers About the Ozone Layer (2023)"
      lines:
        - {name: All sources, points: [{period: '1960', value: 356000}, {period: '1961', value: 385000}, {period: '1962', value: 418000}, {period: '1963', value: 452000}, {period: '1964', value: 488000}, {period: '1965', value: 524000}, {period: '1966', value: 565000}, {period: '1967', value: 605000}, {period: '1968', value: 657000}, {period: '1969', value: 705000}, {period: '1970', value: 760000}, {period: '1971', value: 817000}, {period: '1972', value: 887000}, {period: '1973', value: 960000}, {period: '1974', value: 1011000}, {period: '1975', value: 1040000}, {period: '1976', value: 1047000}, {period: '1977', value: 1066000}, {period: '1978', value: 1063000}, {period: '1979', value: 1051000}, {period: '1980', value: 1063000}, {period: '1981', value: 1079000}, {period: '1982', value: 1117000}, {period: '1983', value: 1135000}, {period: '1984', value: 1198000}, {period: '1985', value: 1270000}, {period: '1986', value: 1363000}, {period: '1987', value: 1418000}, {period: '1988', value: 1417000}, {period: '1989', value: 1334000}, {period: '1990', value: 1216000}, {period: '1991', value: 1089000}, {period: '1992', value: 954000}, {period: '1993', value: 830000}, {period: '1994', value: 731000}, {period: '1995', value: 679000}, {period: '1996', value: 636000}, {period: '1997', value: 616000}, {period: '1998', value: 583000}, {period: '1999', value: 569000}, {period: '2000', value: 533000}, {period: '2001', value: 508000}, {period: '2002', value: 485000}, {period: '2003', value: 470000}, {period: '2004', value: 459000}, {period: '2005', value: 438000}, {period: '2006', value: 420000}, {period: '2007', value: 403000}, {period: '2008', value: 397000}, {period: '2009', value: 387000}, {period: '2010', value: 382000}, {period: '2011', value: 375000}, {period: '2012', value: 373000}, {period: '2013', value: 371000}, {period: '2014', value: 364000}, {period: '2015', value: 357000}, {period: '2016', value: 356000}, {period: '2017', value: 357000}, {period: '2018', value: 344000}, {period: '2019', value: 326000}, {period: '2020', value: 311000}]}
        - {name: Natural sources, color: grey, points: [{period: '1960', value: 157000}, {period: '1961', value: 157000}, {period: '1962', value: 157000}, {period: '1963', value: 157000}, {period: '1964', value: 157000}, {period: '1965', value: 157000}, {period: '1966', value: 157000}, {period: '1967', value: 157000}, {period: '1968', value: 157000}, {period: '1969', value: 157000}, {period: '1970', value: 157000}, {period: '1971', value: 157000}, {period: '1972', value: 157000}, {period: '1973', value: 157000}, {period: '1974', value: 157000}, {period: '1975', value: 157000}, {period: '1976', value: 157000}, {period: '1977', value: 157000}, {period: '1978', value: 157000}, {period: '1979', value: 157000}, {period: '1980', value: 157000}, {period: '1981', value: 157000}, {period: '1982', value: 157000}, {period: '1983', value: 157000}, {period: '1984', value: 157000}, {period: '1985', value: 157000}, {period: '1986', value: 157000}, {period: '1987', value: 157000}, {period: '1988', value: 157000}, {period: '1989', value: 157000}, {period: '1990', value: 157000}, {period: '1991', value: 157000}, {period: '1992', value: 157000}, {period: '1993', value: 157000}, {period: '1994', value: 157000}, {period: '1995', value: 157000}, {period: '1996', value: 157000}, {period: '1997', value: 157000}, {period: '1998', value: 157000}, {period: '1999', value: 157000}, {period: '2000', value: 157000}, {period: '2001', value: 157000}, {period: '2002', value: 157000}, {period: '2003', value: 157000}, {period: '2004', value: 157000}, {period: '2005', value: 157000}, {period: '2006', value: 157000}, {period: '2007', value: 157000}, {period: '2008', value: 157000}, {period: '2009', value: 157000}, {period: '2010', value: 157000}, {period: '2011', value: 157000}, {period: '2012', value: 157000}, {period: '2013', value: 157000}, {period: '2014', value: 157000}, {period: '2015', value: 157000}, {period: '2016', value: 157000}, {period: '2017', value: 157000}, {period: '2018', value: 157000}, {period: '2019', value: 157000}, {period: '2020', value: 157000}]}
observationMarks:
  fell-after-treaty: {lines: [All sources], from: '1987', to: '2020'}
  first-deal-too-weak: {lines: [All sources], from: '1987', to: '1992'}
---
## Observations {#ozone-gas-emissions--observations-emissions}

### Emissions fell by about three-quarters after the treaty {#ozone-gas-emissions--fell-after-treaty}

They went from 1.4 million tonnes in 1987 to about 311,000 in 2020, and half of what is left is natural (chart).

## Subtleties {#ozone-gas-emissions--subtleties-emissions}

### The first deal was too weak on its own {#ozone-gas-emissions--first-deal-too-weak}

Our World in Data says the 1987 targets "would have been insufficient". It credits later versions, each stricter than the last. [1](#source-ozone-gas-emissions-1)
