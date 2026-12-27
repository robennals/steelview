---
sources:
- census-2025-median-rent-by-state
- usafacts-2026-dearer-rent-more-homelessness
- yun-2025-rising-rent-raises-homelessness
figure:
  kind: scatterPlot
  title: Rent and homelessness, by state
  subtitle: '50 states and Washington, DC: rent in 2024, homelessness in January 2025'
  description: Each dot is a state. Further right means a higher typical rent; higher up means more homeless people for every 10,000 residents. Homelessness is counted on one night in January.
  pointLabel: State
  x:
    label: Median rent with utilities, 2024
    format: {unit: currency, currency: USD, decimals: 0}
    includeZero: false
  y:
    label: Homeless people per 10,000 residents, January 2025
    format: {unit: number, decimals: 1}
  highlight: [new-york, california, hawaii, mississippi, west-virginia, new-jersey]
  labels: highlight
  points:
  - {id: washington-dc, label: DC, name: 'Washington, DC', x: 1931, y: 74.1}
  - {id: new-york, label: NY, name: New York, x: 1634, y: 72.8}
  - {id: oregon, label: OR, name: Oregon, x: 1597, y: 63.7}
  - {id: vermont, label: VT, name: Vermont, x: 1319, y: 52.5}
  - {id: hawaii, label: HI, name: Hawaii, x: 1942, y: 47.7}
  - {id: california, label: CA, name: California, x: 2104, y: 46.2}
  - {id: washington, label: WA, name: Washington, x: 1824, y: 39.6}
  - {id: massachusetts, label: MA, name: Massachusetts, x: 1848, y: 39.6}
  - {id: alaska, label: AK, name: Alaska, x: 1444, y: 36.0}
  - {id: nevada, label: NV, name: Nevada, x: 1709, y: 30.2}
  - {id: colorado, label: CO, name: Colorado, x: 1822, y: 27.8}
  - {id: new-mexico, label: NM, name: New Mexico, x: 1117, y: 22.0}
  - {id: rhode-island, label: RI, name: Rhode Island, x: 1418, y: 21.3}
  - {id: arizona, label: AZ, name: Arizona, x: 1672, y: 20.0}
  - {id: montana, label: MT, name: Montana, x: 1177, y: 19.8}
  - {id: maine, label: ME, name: Maine, x: 1210, y: 17.1}
  - {id: new-hampshire, label: NH, name: New Hampshire, x: 1558, y: 17.0}
  - {id: south-dakota, label: SD, name: South Dakota, x: 999, y: 15.5}
  - {id: delaware, label: DE, name: Delaware, x: 1530, y: 14.8}
  - {id: minnesota, label: MN, name: Minnesota, x: 1291, y: 14.4}
  - {id: new-jersey, label: NJ, name: New Jersey, x: 1800, y: 14.4}
  - {id: north-carolina, label: NC, name: North Carolina, x: 1338, y: 13.9}
  - {id: missouri, label: MO, name: Missouri, x: 1067, y: 13.3}
  - {id: idaho, label: ID, name: Idaho, x: 1384, y: 13.3}
  - {id: nebraska, label: NE, name: Nebraska, x: 1102, y: 13.2}
  - {id: utah, label: UT, name: Utah, x: 1593, y: 13.0}
  - {id: kentucky, label: KY, name: Kentucky, x: 998, y: 12.6}
  - {id: oklahoma, label: OK, name: Oklahoma, x: 1044, y: 12.5}
  - {id: tennessee, label: TN, name: Tennessee, x: 1284, y: 12.1}
  - {id: florida, label: FL, name: Florida, x: 1812, y: 11.9}
  - {id: illinois, label: IL, name: Illinois, x: 1322, y: 11.5}
  - {id: maryland, label: MD, name: Maryland, x: 1721, y: 11.4}
  - {id: pennsylvania, label: PA, name: Pennsylvania, x: 1252, y: 11.4}
  - {id: west-virginia, label: WV, name: West Virginia, x: 883, y: 10.9}
  - {id: georgia, label: GA, name: Georgia, x: 1506, y: 10.9}
  - {id: north-dakota, label: ND, name: North Dakota, x: 980, y: 10.8}
  - {id: ohio, label: OH, name: Ohio, x: 1090, y: 10.2}
  - {id: connecticut, label: CT, name: Connecticut, x: 1550, y: 10.1}
  - {id: michigan, label: MI, name: Michigan, x: 1168, y: 10.0}
  - {id: indiana, label: IN, name: Indiana, x: 1104, y: 9.6}
  - {id: wyoming, label: WY, name: Wyoming, x: 998, y: 9.1}
  - {id: kansas, label: KS, name: Kansas, x: 1079, y: 8.9}
  - {id: texas, label: TX, name: Texas, x: 1475, y: 8.8}
  - {id: wisconsin, label: WI, name: Wisconsin, x: 1142, y: 8.8}
  - {id: arkansas, label: AR, name: Arkansas, x: 982, y: 8.7}
  - {id: iowa, label: IA, name: Iowa, x: 981, y: 8.7}
  - {id: virginia, label: VA, name: Virginia, x: 1646, y: 8.2}
  - {id: louisiana, label: LA, name: Louisiana, x: 1064, y: 8.0}
  - {id: alabama, label: AL, name: Alabama, x: 1077, y: 8.0}
  - {id: south-carolina, label: SC, name: South Carolina, x: 1272, y: 7.9}
  - {id: mississippi, label: MS, name: Mississippi, x: 990, y: 4.2}
  sources: [1, 2]
  note: The rent axis does not start at zero, because no state is near it.
  valuesFrom: Census ACS 2024 table B25064; USAFacts state table of HUD January 2025 counts
---
## Observations {#rents-and-homelessness-by-state--observations-rents-and-homelessness-by-state}

### Where rents are high, more people are homeless {#rents-and-homelessness-by-state--high-rent-more-homeless}

In every state where the typical rent is under $1,000, homelessness is below the national rate of 21.8 for every 10,000 people. The nine highest rates are all in places with higher rents. The correlation is 0.58, on a scale where 1 is a perfect straight line. [1](#source-rents-and-homelessness-by-state-1) [2](#source-rents-and-homelessness-by-state-2)

## Subtleties {#rents-and-homelessness-by-state--subtleties-rents-and-homelessness-by-state}

### Rent is not the whole story {#rents-and-homelessness-by-state--same-rent-different-rates}

New Jersey's rents are higher than New York's, but New York's rate of homelessness is five times New Jersey's. So other things matter as well as rent, and a chart like this cannot say how much. [1](#source-rents-and-homelessness-by-state-1) [2](#source-rents-and-homelessness-by-state-2)

### Higher rents may push people out, but lower rents may not bring them back {#rents-and-homelessness-by-state--sticky}

A study of US metro areas found that rising rents went with large rises in homelessness, while falling rents made little or no difference. It is one author's working paper. [3](#source-rents-and-homelessness-by-state-3)
