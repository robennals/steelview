---
sources:
  - fbi-2019-california-city-crime-counts
  - zillow-2021-home-value-index-typical-home
  - census-2021-acs-summary-file-income-by-place
  - linden-rockoff-2008-sex-offender-lowers-nearby-prices
figure:
  kind: "estimateRange"
  title: "Crime and home values, allowing for income"
  subtitle: "Difference in home value where crime is twice as high, US cities, 2019"
  description: "How much lower or higher home values are in cities with twice the crime of others in the same metro area, before and after comparing only cities with similar incomes."
  valueLabel: "Difference in home value, percent"
  itemLabel: "Comparison"
  format: {"unit": "percent", "decimals": 0, "signed": true}
  intervalLabel: "95% confidence interval"
  nullValue: 0
  nullLabel: "No difference"
  valuesFrom: "Our regressions on FBI Table 8 (2019), Zillow city home values (December 2019) and Census ACS Tables B19013 and B25018 (2017–2021)"
  note: "708 cities and towns of at least 25 thousand people in 23 metro areas. Each row regresses the log of the typical home value on the log of the crime rate (plus 10, so places with none count), with a separate level for each metro area; the later rows add the log of median household income, then median rooms per home. Intervals allow for errors shared within a metro area. This is our calculation, not a published study. Income is partly a result of prices, so allowing for it may remove some of what people pay for safety."
  estimates:
    - {"label": "Violent crime, nothing else allowed for", "estimate": -17, "low": -20, "high": -13, "group": "Violent crime", "sources": [1, 2]}
    - {"label": "Violent crime, similar incomes", "estimate": 3, "low": -1, "high": 6, "group": "Violent crime", "sources": [1, 2, 3]}
    - {"label": "Violent crime, similar incomes and homes", "estimate": 0, "low": -3, "high": 2, "group": "Violent crime", "note": "Also allows for the median number of rooms in a home.", "sources": [1, 2, 3]}
    - {"label": "Property crime, nothing else allowed for", "estimate": -15, "low": -21, "high": -9, "group": "Property crime", "sources": [1, 2]}
    - {"label": "Property crime, similar incomes", "estimate": 4, "low": -1, "high": 10, "group": "Property crime", "sources": [1, 2, 3]}
observationMarks:
  income-explains-the-link: {"rows": ["Violent crime, nothing else allowed for", "Violent crime, similar incomes", "Violent crime, similar incomes and homes"]}
  same-for-property-crime: {"rows": ["Property crime, nothing else allowed for", "Property crime, similar incomes"]}
  prices-react-to-nearby-risk: {"rows": ["Violent crime, similar incomes"]}
---
## Observations {#crime-and-home-values-allowing-for-income--observations-crime-and-home-values-allowing-for-income}

### The link between violent crime and home values disappears among cities with similar incomes {#crime-and-home-values-allowing-for-income--income-explains-the-link}

Homes are worth clearly less where violent crime is higher. Among cities whose households earn about the same, there is no clear difference (chart).

### Property crime shows the same pattern {#crime-and-home-values-allowing-for-income--same-for-property-crime}

Homes are worth less where property crime is higher, until incomes are allowed for (chart).

## Subtleties {#crime-and-home-values-allowing-for-income--subtleties-crime-and-home-values-allowing-for-income}

### Prices do react when a risk arrives nearby {#crime-and-home-values-allowing-for-income--prices-react-to-nearby-risk}

Comparing cities cannot separate safety from income. A study that watched the same streets over time could: after a registered sex offender moved in, homes within a tenth of a mile fell by 4 percent. Its authors could not tell how much of that was fear beyond the actual risk. [4](#source-crime-and-home-values-allowing-for-income-4)
