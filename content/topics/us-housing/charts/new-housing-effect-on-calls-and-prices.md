---
sources:
  - golestani-2026-table-911-calls-by-housing-type
  - diamond-mcquade-2019-subsidized-housing-lifts-poorer-areas
  - craw-2017-little-rock-home-price-effects-table
  - golestani-2026-supportive-housing-raises-911-calls
  - furman-center-2008-prices-rise-after-supportive-housing-opens
figure:
  kind: "estimateRange"
  title: "What new housing did to calls and prices nearby"
  subtitle: "Percent change after it opened, three US studies"
  description: "How much 911 calls and home prices changed close to new housing after it opened, by type of housing and kind of neighborhood."
  valueLabel: "Change after opening, percent"
  itemLabel: "New housing"
  format: {"unit": "percent", "decimals": 1, "signed": true}
  intervalLabel: "95% confidence interval"
  nullValue: 0
  nullLabel: "No change"
  note: "Los Angeles: a 2026 working paper on sites opened in 2005–2023; we worked out the intervals from its standard errors (the estimate plus or minus 1.96 times the error). The two price studies are drawn without intervals because the pages quoted give none; Little Rock marks its condominium, small market-rate, subsidized and “other” figures as statistically significant. The studies measure different things at different distances, so compare within a group."
  estimates:
    - {"label": "Supportive housing", "estimate": 30.3, "low": 8.4, "high": 52.1, "group": "911 calls within 0.15 miles, Los Angeles", "asPublished": "30.26", "note": "At half a mile the rise is 13.41% and not statistically significant.", "source": 1}
    - {"label": "Market-rate apartments", "estimate": 10.0, "low": 5.1, "high": 14.9, "group": "911 calls within 0.15 miles, Los Angeles", "asPublished": "9.99", "source": 1}
    - {"label": "Other affordable housing", "estimate": 7.3, "low": 2.1, "high": 12.5, "group": "911 calls within 0.15 miles, Los Angeles", "source": 1}
    - {"label": "Subsidized homes, poorer areas", "year": "2019", "estimate": 6.5, "group": "Home prices nearby, 15 states", "source": 2}
    - {"label": "Subsidized homes, richer areas", "year": "2019", "estimate": -2.5, "group": "Home prices nearby, 15 states", "source": 2}
    - {"label": "Subsidized complex", "estimate": 16.8, "group": "Home prices within 1,000 feet, Little Rock", "source": 3}
    - {"label": "Small market-rate complex", "estimate": 10.2, "group": "Home prices within 1,000 feet, Little Rock", "source": 3}
    - {"label": "Condominiums", "estimate": 7.0, "group": "Home prices within 1,000 feet, Little Rock", "source": 3}
    - {"label": "Senior housing", "estimate": 6.2, "group": "Home prices within 1,000 feet, Little Rock", "note": "Not statistically significant.", "source": 3}
    - {"label": "Large market-rate complex", "estimate": -2.9, "group": "Home prices within 1,000 feet, Little Rock", "note": "Not statistically significant.", "source": 3}
    - {"label": "Dormitories, homeless and transitional", "estimate": -34.7, "group": "Home prices within 1,000 feet, Little Rock", "note": "The report calls this “other multi-family housing” and its authors find the result puzzling.", "source": 3}
observationMarks:
  supportive-stands-out: {"rows": ["Supportive housing", "Market-rate apartments", "Other affordable housing"]}
  prices-depend-on-area: {"rows": ["Subsidized homes, poorer areas", "Subsidized homes, richer areas"]}
  most-types-raised-prices: {"rows": ["Subsidized complex", "Small market-rate complex", "Condominiums", "Senior housing", "Large market-rate complex", "Dormitories, homeless and transitional"]}
  fades-with-distance: {"rows": ["Supportive housing", "Market-rate apartments", "Other affordable housing"]}
  new-york-differs: {"rows": ["Supportive housing"]}
---
## Observations {#new-housing-effect-on-calls-and-prices--observations-new-housing-effect-on-calls-and-prices}

### 911 calls rose near every kind of new housing in Los Angeles, most near supportive housing {#new-housing-effect-on-calls-and-prices--supportive-stands-out}

Calls rose by about 30% close to supportive housing, three times the rise near market-rate apartments. [1](#source-new-housing-effect-on-calls-and-prices-1) The study found similar patterns in reported crimes and arrests. [4](#source-new-housing-effect-on-calls-and-prices-4)

### Subsidized homes raised prices in poorer areas and lowered them in richer ones {#new-housing-effect-on-calls-and-prices--prices-depend-on-area}

Nearby prices rose 6.5 percent in low-income areas and fell 2.5 percent in higher-income ones. [2](#source-new-housing-effect-on-calls-and-prices-2)

### In Little Rock, most new housing raised nearby prices or left them alone {#new-housing-effect-on-calls-and-prices--most-types-raised-prices}

Subsidized homes, condominiums and small complexes lifted prices. A small group of dormitories and homes for homeless people was followed by a large fall (chart).

## Subtleties {#new-housing-effect-on-calls-and-prices--subtleties-new-housing-effect-on-calls-and-prices}

### The effect on calls fades within a few blocks {#new-housing-effect-on-calls-and-prices--fades-with-distance}

By half a mile, none of the three Los Angeles figures can be told apart from no change. [1](#source-new-housing-effect-on-calls-and-prices-1)

### In New York City, prices rose after supportive housing opened {#new-housing-effect-on-calls-and-prices--new-york-differs}

Homes nearby had sold at a four percent discount before it was built, and the discount narrowed afterwards. [5](#source-new-housing-effect-on-calls-and-prices-5)
