---
sources:
  - fbi-2019-california-city-crime-counts
  - zillow-2021-home-value-index-typical-home
  - census-2021-acs-summary-file-income-by-place
figure:
  kind: "barChart"
  title: "Home values in safer and less safe cities"
  subtitle: "How much higher in the safest quarter of cities, 23 US metros, 2019"
  description: "How much more a typical home costs, and a typical household earns, in the quarter of each metro area’s cities with least violent crime than in the quarter with most. Open a row for the crime rates."
  valueLabel: "Percent higher in the safest quarter of cities"
  categoryLabel: "Metro area"
  format: {"unit": "percent", "decimals": 0}
  sort: "none"
  style: "dumbbell"
  series:
    - {"key": "home", "label": "Home values"}
    - {"key": "income", "label": "Household income"}
  sources: [1, 2, 3]
  valuesFrom: "FBI Crime in the United States 2019, Table 8, all 50 states; Zillow city home values, December 2019; Census ACS 2017–2021, Table B19013"
  note: "Our calculation. It covers all 23 metro areas with at least 12 cities or towns of at least 25 thousand people in the FBI table that could be matched to one Zillow city: 712 in all. Cities are ranked within their metro by violent crimes per resident; each figure compares the medians of the top and bottom quarters. Places whose name is shared within a state are left out. 2019 is used because it is the last year of the FBI’s complete table before its counting system changed. A quarter is only three or four cities in 11 of them."
  items:
    - {"label": "Detroit", "values": {"home": 185, "income": 100}, "detail": "32 cities, 8 in each quarter. Violent crimes a year per thousand people: 0.7 in the safest quarter, 6.6 in the least safe."}
    - {"label": "St. Louis", "values": {"home": 184, "income": 113}, "detail": "12 cities, 3 in each quarter. Violent crimes a year per thousand people: 1.3 in the safest quarter, 10.2 in the least safe."}
    - {"label": "San Jose", "values": {"home": 157, "income": 76}, "detail": "14 cities, 4 in each quarter. Violent crimes a year per thousand people: 0.6 in the safest quarter, 3.5 in the least safe."}
    - {"label": "Cleveland", "values": {"home": 129, "income": 96}, "detail": "13 cities, 3 in each quarter. Violent crimes a year per thousand people: 0.4 in the safest quarter, 5.2 in the least safe."}
    - {"label": "Dallas", "values": {"home": 105, "income": 125}, "detail": "41 cities, 10 in each quarter. Violent crimes a year per thousand people: 0.5 in the safest quarter, 4.4 in the least safe."}
    - {"label": "Seattle", "values": {"home": 86, "income": 83}, "detail": "24 cities, 6 in each quarter. Violent crimes a year per thousand people: 0.5 in the safest quarter, 5.1 in the least safe."}
    - {"label": "Miami", "values": {"home": 67, "income": 92}, "detail": "44 cities, 11 in each quarter. Violent crimes a year per thousand people: 1.0 in the safest quarter, 7.9 in the least safe."}
    - {"label": "Chicago", "values": {"home": 65, "income": 70}, "detail": "74 cities, 18 in each quarter. Violent crimes a year per thousand people: 0.5 in the safest quarter, 3.8 in the least safe."}
    - {"label": "San Francisco", "values": {"home": 64, "income": 95}, "detail": "40 cities, 10 in each quarter. Violent crimes a year per thousand people: 1.2 in the safest quarter, 6.0 in the least safe."}
    - {"label": "Hartford", "values": {"home": 64, "income": 114}, "detail": "17 cities, 4 in each quarter. Violent crimes a year per thousand people: 0.3 in the safest quarter, 3.0 in the least safe."}
    - {"label": "Boston", "values": {"home": 55, "income": 78}, "detail": "61 cities, 15 in each quarter. Violent crimes a year per thousand people: 0.4 in the safest quarter, 4.1 in the least safe."}
    - {"label": "Providence", "values": {"home": 54, "income": 104}, "detail": "20 cities, 5 in each quarter. Violent crimes a year per thousand people: 0.8 in the safest quarter, 5.7 in the least safe."}
    - {"label": "New York", "values": {"home": 53, "income": 136}, "detail": "63 cities, 16 in each quarter. Violent crimes a year per thousand people: 0.4 in the safest quarter, 5.2 in the least safe."}
    - {"label": "Portland", "values": {"home": 51, "income": 79}, "detail": "12 cities, 3 in each quarter. Violent crimes a year per thousand people: 0.7 in the safest quarter, 4.8 in the least safe."}
    - {"label": "Houston", "values": {"home": 46, "income": 96}, "detail": "14 cities, 4 in each quarter. Violent crimes a year per thousand people: 1.0 in the safest quarter, 5.1 in the least safe."}
    - {"label": "Minneapolis", "values": {"home": 45, "income": 55}, "detail": "33 cities, 8 in each quarter. Violent crimes a year per thousand people: 0.6 in the safest quarter, 3.8 in the least safe."}
    - {"label": "Riverside–San Bernardino", "values": {"home": 38, "income": 58}, "detail": "41 cities, 10 in each quarter. Violent crimes a year per thousand people: 1.6 in the safest quarter, 6.2 in the least safe."}
    - {"label": "Denver", "values": {"home": 37, "income": 64}, "detail": "13 cities, 3 in each quarter. Violent crimes a year per thousand people: 0.9 in the safest quarter, 7.4 in the least safe."}
    - {"label": "Bridgeport–Stamford", "values": {"home": 36, "income": 61}, "detail": "12 cities, 3 in each quarter. Violent crimes a year per thousand people: 0.1 in the safest quarter, 2.0 in the least safe."}
    - {"label": "Los Angeles", "values": {"home": 35, "income": 64}, "detail": "87 cities, 22 in each quarter. Violent crimes a year per thousand people: 1.1 in the safest quarter, 6.1 in the least safe."}
    - {"label": "San Diego", "values": {"home": 31, "income": 65}, "detail": "15 cities, 4 in each quarter. Violent crimes a year per thousand people: 1.5 in the safest quarter, 5.6 in the least safe."}
    - {"label": "Phoenix", "values": {"home": 18, "income": 41}, "detail": "17 cities, 4 in each quarter. Violent crimes a year per thousand people: 1.2 in the safest quarter, 4.6 in the least safe."}
    - {"label": "Orlando", "values": {"home": 16, "income": 42}, "detail": "13 cities, 3 in each quarter. Violent crimes a year per thousand people: 1.3 in the safest quarter, 7.4 in the least safe."}
observationMarks:
  dearer-in-every-metro: {"whole": true}
  incomes-higher-too: {"whole": true}
  gap-varies: {"rows": ["Detroit", "St. Louis", "San Jose", "Cleveland", "Dallas", "Bridgeport–Stamford", "Los Angeles", "San Diego", "Phoenix", "Orlando"]}
  income-accounts-for-it: {"whole": true}
  cities-not-streets: {"whole": true}
---
## Observations {#safer-cities-dearer-homes--observations-safer-cities-dearer-homes}

### Homes cost more in the safer cities in all 23 metro areas {#safer-cities-dearer-homes--dearer-in-every-metro}

In every large metro area with enough cities to compare, the typical home cost more in the quarter of cities with least violent crime than in the quarter with most (chart).

### Incomes are higher in those cities too {#safer-cities-dearer-homes--incomes-higher-too}

Households earn more in the safer cities in all 23 areas, and in most the income gap is wider than the gap in home values (chart). So the chart does not show that safety alone sets prices.

### The gap is widest around Detroit and St. Louis {#safer-cities-dearer-homes--gap-varies}

There, homes in the safest cities cost nearly three times as much. Around Orlando and Phoenix, the difference is under a fifth (chart).

## Subtleties {#safer-cities-dearer-homes--subtleties-safer-cities-dearer-homes}

### Allowing for income removes the link with crime {#safer-cities-dearer-homes--income-accounts-for-it}

Across the same cities, those with equal incomes have about the same home values whether violent crime is high or low. That does not prove safety is worth nothing: households that can pay more also choose safer places, so the two cannot be told apart here.

### City averages hide the street {#safer-cities-dearer-homes--cities-not-streets}

A city's crime rate is an average over many neighborhoods, and counts only crimes reported to the police.
