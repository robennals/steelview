---
formerly: immigration-against-the-long-run/components
sources:
  - ons-2026-population-69-5-million-slowest-growth
  - ons-2026-net-migration-main-driver-of-growth
  - migration-observatory-2026-net-migration-68-percent-of-growth
  - migration-observatory-2026-34-percent-births-to-non-uk-mothers
series:
  title: 'Sources of UK population change'
  subtitle: 'Natural change and net migration, years to June, 1982–2025'
  description: >-
    Yearly change in UK population, split into births minus deaths (natural change) and arrivals minus departures (net migration). Years run to the end of June.
  periodLabel: Year to mid-year
  coverage:
    from: '1982'
    to: '2025'
    note: >-
      The full span ONS publishes with the mid-2025 estimates (Figure 3 of the bulletin).
  breaks:
    - period: '2022'
      label: Administrative migration data, still being revised
      lines: [Net migration and other, Total change]
      note: >-
        ONS: "Population estimates for mid-2022 onwards for the UK are subject to regular revision as the methods and data used to estimate international and internal migration continue to be developed." Mid-2022 to mid-2024 were revised in October 2026.
  source: ons-2026-population-change-components
  readings:
    - id: population-change
      label: Components of population change
      unit: count
      valueLabel: Change in UK population over the year to mid-year
      note: >-
        ONS publishes these in thousands to one decimal place; they are shown here in people. "Net migration and other" is ONS's own category: international migration plus changes in armed forces personnel and their dependants and unattributable change. ONS rounds each component separately, so natural change plus net migration can differ from the total by a few hundred people (by 500 in mid-2001).
      lines:
        - name: Net migration and other
          points:
            - {period: '1982', value: -119500}
            - {period: '1983', value: -36900}
            - {period: '1984', value: 28100}
            - {period: '1985', value: 59200}
            - {period: '1986', value: 45500}
            - {period: '1987', value: -8900}
            - {period: '1988', value: -23700}
            - {period: '1989', value: 21000}
            - {period: '1990', value: 43300}
            - {period: '1991', value: 47800}
            - {period: '1992', value: -11400}
            - {period: '1993', value: 500}
            - {period: '1994', value: 36000}
            - {period: '1995', value: 55800}
            - {period: '1996', value: 62200}
            - {period: '1997', value: 47000}
            - {period: '1998', value: 60300}
            - {period: '1999', value: 132800}
            - {period: '2000', value: 139300}
            - {period: '2001', value: 153200}
            - {period: '2002', value: 190900}
            - {period: '2003', value: 194300}
            - {period: '2004', value: 209500}
            - {period: '2005', value: 335600}
            - {period: '2006', value: 254400}
            - {period: '2007', value: 304700}
            - {period: '2008', value: 283600}
            - {period: '2009', value: 219800}
            - {period: '2010', value: 255400}
            - {period: '2011', value: 270300}
            - {period: '2012', value: 174300}
            - {period: '2013', value: 220000}
            - {period: '2014', value: 255400}
            - {period: '2015', value: 299400}
            - {period: '2016', value: 329000}
            - {period: '2017', value: 202500}
            - {period: '2018', value: 204900}
            - {period: '2019', value: 211200}
            - {period: '2020', value: 84200}
            - {period: '2021', value: 215800}
            - {period: '2022', value: 667500}
            - {period: '2023', value: 924300}
            - {period: '2024', value: 652000}
            - {period: '2025', value: 222700}
        - name: Natural change
          points:
            - {period: '1982', value: 52800}
            - {period: '1983', value: 61900}
            - {period: '1984', value: 65600}
            - {period: '1985', value: 85500}
            - {period: '1986', value: 84400}
            - {period: '1987', value: 129100}
            - {period: '1988', value: 136200}
            - {period: '1989', value: 138900}
            - {period: '1990', value: 117700}
            - {period: '1991', value: 153300}
            - {period: '1992', value: 157300}
            - {period: '1993', value: 128800}
            - {period: '1994', value: 112300}
            - {period: '1995', value: 106900}
            - {period: '1996', value: 77300}
            - {period: '1997', value: 102800}
            - {period: '1998', value: 100400}
            - {period: '1999', value: 76600}
            - {period: '2000', value: 62300}
            - {period: '2001', value: 74300}
            - {period: '2002', value: 61700}
            - {period: '2003', value: 76700}
            - {period: '2004', value: 103800}
            - {period: '2005', value: 127000}
            - {period: '2006', value: 159000}
            - {period: '2007', value: 187100}
            - {period: '2008', value: 220600}
            - {period: '2009', value: 216700}
            - {period: '2010', value: 243300}
            - {period: '2011', value: 255200}
            - {period: '2012', value: 251100}
            - {period: '2013', value: 207700}
            - {period: '2014', value: 225000}
            - {period: '2015', value: 168900}
            - {period: '2016', value: 189900}
            - {period: '2017', value: 155900}
            - {period: '2018', value: 117500}
            - {period: '2019', value: 129500}
            - {period: '2020', value: 28100}
            - {period: '2021', value: 22300}
            - {period: '2022', value: 34500}
            - {period: '2023', value: -16300}
            - {period: '2024', value: 16200}
            - {period: '2025', value: 4900}
        - name: Total change
          points:
            - {period: '1982', value: -66800}
            - {period: '1983', value: 25000}
            - {period: '1984', value: 93600}
            - {period: '1985', value: 144700}
            - {period: '1986', value: 129800}
            - {period: '1987', value: 120200}
            - {period: '1988', value: 112400}
            - {period: '1989', value: 160100}
            - {period: '1990', value: 161000}
            - {period: '1991', value: 201200}
            - {period: '1992', value: 145900}
            - {period: '1993', value: 129400}
            - {period: '1994', value: 148300}
            - {period: '1995', value: 162700}
            - {period: '1996', value: 139600}
            - {period: '1997', value: 149900}
            - {period: '1998', value: 160700}
            - {period: '1999', value: 209500}
            - {period: '2000', value: 201600}
            - {period: '2001', value: 227000}
            - {period: '2002', value: 252700}
            - {period: '2003', value: 271000}
            - {period: '2004', value: 313700}
            - {period: '2005', value: 462900}
            - {period: '2006', value: 413700}
            - {period: '2007', value: 492100}
            - {period: '2008', value: 504700}
            - {period: '2009', value: 436700}
            - {period: '2010', value: 499000}
            - {period: '2011', value: 525700}
            - {period: '2012', value: 425400}
            - {period: '2013', value: 427700}
            - {period: '2014', value: 480500}
            - {period: '2015', value: 468300}
            - {period: '2016', value: 518900}
            - {period: '2017', value: 358500}
            - {period: '2018', value: 322400}
            - {period: '2019', value: 340800}
            - {period: '2020', value: 112400}
            - {period: '2021', value: 238100}
            - {period: '2022', value: 702000}
            - {period: '2023', value: 908100}
            - {period: '2024', value: 668200}
            - {period: '2025', value: 227700}
observationMarks:
  migration-is-almost-all-population-growth: {at: '2025'}
  natural-change-near-zero: {lines: [Natural change], from: '2011'}
  migration-share-longer-run: {lines: ["Net migration and other", "Total change"], from: "2005", to: "2024"}
  indirect-effect-through-births: {lines: ["Natural change"], at: "2024"}
---
## Observations {#components--observations-population-change}

### Migration is almost all of recent population growth {#components--migration-is-almost-all-population-growth}

In the year to mid-2025 the UK population grew by 227,700, almost all of it from net migration and other changes. Natural change added only 4,900. [1](#source-components-1) [3](#source-components-3)

### Natural change has shrunk to about zero {#components--natural-change-near-zero}

Natural change has declined since 2011 and was negative in the year to mid-2023. Net migration has been the larger component in every year since mid-1999 except mid-2012. [3](#source-components-3) [2](#source-components-2) [5](#source-components-5)

## Subtleties {#components--subtleties-population-change}

### Migration's share over longer periods {#components--migration-share-longer-run}

The Migration Observatory puts migration's share at 68% of growth from 2005 to 2024 and 99% since 2020. [1](#source-components-1) [3](#source-components-3)

### The direct share understates migration's effect on population {#components--indirect-effect-through-births}

These components count migrants only when they arrive or leave. Children later born to migrants count as natural change: in 2024, 34% of births in England and Wales were to mothers born outside the UK. [4](#source-components-4)
