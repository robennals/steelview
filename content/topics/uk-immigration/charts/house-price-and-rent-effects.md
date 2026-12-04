---
formerly: immigration-housing-and-public-services/house-price-and-rent-effects
sources:
  - migration-advisory-committee-2026-explains-4-6-percent-of-prices
  - migration-advisory-committee-2026-housing-effects-small
  - migration-advisory-committee-2026-house-price-estimates-summary
  - migration-advisory-committee-2026-rent-estimates-summary
  - migration-advisory-committee-2026-uk-estimates-negative
  - migration-observatory-2024-non-uk-share-new-social-lets-10-percent
  - migration-observatory-2024-temporary-migrants-no-social-housing
  - migration-observatory-2024-non-uk-underrepresented-in-social-housing
  - migration-advisory-committee-2018-migrants-rising-share-new-tenants
  - ons-2025-household-projection-migration-variants
figure:
  kind: barChart
  title: 'Immigration and house prices and rents'
  subtitle: 'International studies: rise per point of immigrant share'
  description: "Estimated rise in house prices or rents when the immigrant share of the population rises by one percentage point, by study group. Figures are median estimated percentage rises, from a review of international studies commissioned by the Migration Advisory Committee. A dash means the review gives no median for that group."
  valueLabel: "Median effect of a 1-point rise in immigrant share"
  categoryLabel: "Study group"
  format: {unit: percent, decimals: 2}
  sources: [3, 4, 5]
  note: "Every median the review reports. \"All causal studies\" for house prices is 45 estimates from 22 studies using modern causal methods; \"all studies\" for rents is 33 estimates from 17 studies. The UK-like and less comparable groups regroup estimates across methods by how similar each country's housing market is to the UK's. UK studies alone are not shown because the review gives no median for them; it says they \"tend to be negative\" at local level."
  series:
    - {key: prices, label: "House prices"}
    - {key: rents, label: "Rents"}
  items:
    - label: "UK-like countries"
      values: {prices: 0.65, rents: 0.81}
      highlight: true
    - label: "Less comparable countries"
      values: {prices: 1.42, rents: 0.42}
    - label: "All causal studies"
      values: {prices: 0.36, rents: null}
    - label: "All studies"
      values: {prices: null, rents: 0.64}
observationMarks:
  rent-effects: {rows: ["UK-like countries"]}
  social-lettings: {whole: true}
  how-the-4-6-percent-is-reached: {rows: ["UK-like countries"]}
derivedFigures:
  - method: ratio-percent
    figure: 5.0%
    numerator: 1287752
    denominator: 25958408
    decimals: 1
---
## Observations {#house-price-and-rent-effects--observations-house-price-and-rent-effects}

### In UK-like countries a rise in the immigrant share raises rents more than house prices {#house-price-and-rent-effects--rent-effects}

Across all studies the median rent effect is 0.64%, against 0.36% for house prices; in UK-like countries it is 0.81% for rents and 0.65% for prices. In less comparable countries prices rise more than rents. [3](#source-house-price-and-rent-effects-3) [4](#source-house-price-and-rent-effects-4) [5](#source-house-price-and-rent-effects-5) The review produces no rent equivalent of the 4–6% figure.

### Non-UK nationals are a rising minority of new social tenants {#house-price-and-rent-effects--social-lettings}

Non-UK lead tenants took 6% of new social lettings in England in 2007/08 and 10% in 2022/23. [6](#source-house-price-and-rent-effects-6) Work, study and family visa holders are ineligible, and non-UK passport holders were slightly under-represented at the 2021 Census. [7](#source-house-price-and-rent-effects-7) [8](#source-house-price-and-rent-effects-8) In 2018 the MAC judged that, with little building, lettings come "inevitably at the expense of other potential tenants". [9](#source-house-price-and-rent-effects-9)

## Subtleties {#house-price-and-rent-effects--subtleties-house-price-and-rent-effects}

### How the 4–6% is reached {#house-price-and-rent-effects--how-the-4-6-percent-is-reached}

The review reaches its figure by applying the effect to the UK's foreign-born share. [1](#source-house-price-and-rent-effects-1) [5](#source-house-price-and-rent-effects-5) [2](#source-house-price-and-rent-effects-2)
