---
sources: ["oecd-2025-subsidized-tenants-less-overburdened"]
figure:
  kind: "barChart"
  style: "dumbbell"
  title: "Rent strain in social and private homes"
  subtitle: "Poorest fifth of people, by who they rent from, 2024 or latest"
  description: "Among the poorest fifth of people in each country, the share whose rent takes over 40% of their income. One mark is for those renting privately, the other for those paying a subsidized rent."
  valueLabel: "Share paying over 40% of income in rent (%)"
  categoryLabel: "Country"
  format: {unit: "percent", decimals: 1}
  sort: "none"
  sources: [1]
  valuesFrom: "OECD Affordable Housing Database, HC1.2, Figure HC1.2.3, Panel A"
  note: "Only countries with both figures are shown, plus the United States, which has no figure for subsidized rents. Israel uses a different source from the European countries."
  series:
    - {key: "private", label: "Private rent"}
    - {key: "subsidized", label: "Subsidized rent"}
  items:
    - {label: "United Kingdom", values: {private: 58.8, subsidized: 28.8}}
    - {label: "Israel", values: {private: 54.1, subsidized: 2.2}}
    - {label: "United States", values: {private: 51.7, subsidized: null}, highlight: true, detail: "The OECD gives no figure for US subsidized renters. The data are for 2023."}
    - {label: "Malta", values: {private: 50.8, subsidized: 15.7}}
    - {label: "Finland", values: {private: 46.6, subsidized: 39.1}}
    - {label: "Spain", values: {private: 44.9, subsidized: 18.2}}
    - {label: "Portugal", values: {private: 43.8, subsidized: 5.2}}
    - {label: "Iceland", values: {private: 43.1, subsidized: 29.0}}
    - {label: "Belgium", values: {private: 40.5, subsidized: 5.6}}
    - {label: "OECD average", values: {private: 39.7, subsidized: 13.7}}
    - {label: "Luxembourg", values: {private: 39.7, subsidized: 13.1}}
    - {label: "France", values: {private: 38.1, subsidized: 13.7}}
    - {label: "EU average", values: {private: 35.5, subsidized: 12.5}}
    - {label: "Italy", values: {private: 31.6, subsidized: 6.1}}
    - {label: "Austria", values: {private: 27.8, subsidized: 16.5}}
    - {label: "Slovenia", values: {private: 21.3, subsidized: 7.3}}
    - {label: "Germany", values: {private: 20.2, subsidized: 12.2}}
observationMarks:
  less-strain-in-subsidized: {whole: true}
  us-private-over-half:
    rows: ["United States"]
  not-the-same-tenants: {whole: true}
---

## Observations {#rent-burden-social-and-private--observations-rent-burden-social-and-private}

### Subsidized tenants are less often strained {#rent-burden-social-and-private--less-strain-in-subsidized}

In every country shown with both figures, fewer of the poorest tenants pay over 40% of income when their rent is subsidized. The gap is small in Finland. [1](#source-rent-burden-social-and-private-1)

### Over half of poor private renters in the US are strained {#rent-burden-social-and-private--us-private-over-half}

The US is among eight countries where more than half of low-income private tenants pay over 40% of income. [1](#source-rent-burden-social-and-private-1)

## Subtleties {#rent-burden-social-and-private--subtleties-rent-burden-social-and-private}

### It covers those who got a home {#rent-burden-social-and-private--not-the-same-tenants}

People on a waiting list are counted among private renters or not at all. The gap shows what a subsidized home does for its tenant, not whether a country has enough of them.

## More {#rent-burden-social-and-private--more-rent-burden-social-and-private}

The OECD publishes this split for the latest year only.
