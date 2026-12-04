---
sources:
  - ons-2026-affordability-ratio-regions-1997-2025
  - bank-of-england-2019-falling-interest-rates-explain-house-prices
  - resolution-foundation-2020-housing-outlook-deposit-barrier
  - ons-2022-census-born-abroad-london-north-east
series:
  title: 'House prices against earnings'
  subtitle: 'England and selected regions, 1997–2025'
  description: >-
    The median house price as a multiple of median yearly earnings of people working in the area, for England, London, the South East and the North East. London and the North East are the highest and lowest regions in 2025; every other English region lies between them.
  periodLabel: Year
  coverage:
    from: '1997'
    to: '2025'
    note: >-
      ONS Table 1c: median house price divided by median gross annual workplace-based earnings, that is, the earnings of people who work in the area.
  source: ons-2026-affordability-ratio-regions-1997-2025
  readings:
    - id: price-to-earnings
      label: Price as a multiple of earnings
      unit: count
      valueLabel: Median house price divided by median yearly earnings
      lines:
        - name: London
          points: [{period: '1997', value: 4.0}, {period: '1998', value: 4.34}, {period: '1999', value: 4.94}, {period: '2000', value: 5.54}, {period: '2001', value: 5.95}, {period: '2002', value: 6.57}, {period: '2003', value: 7.1}, {period: '2004', value: 7.55}, {period: '2005', value: 7.66}, {period: '2006', value: 7.91}, {period: '2007', value: 7.94}, {period: '2008', value: 8.08}, {period: '2009', value: 7.42}, {period: '2010', value: 8.24}, {period: '2011', value: 8.52}, {period: '2012', value: 8.53}, {period: '2013', value: 8.96}, {period: '2014', value: 10.08}, {period: '2015', value: 11.05}, {period: '2016', value: 12.03}, {period: '2017', value: 12.38}, {period: '2018', value: 12.26}, {period: '2019', value: 12.05}, {period: '2020', value: 11.83}, {period: '2021', value: 12.86}, {period: '2022', value: 12.38}, {period: '2023', value: 11.77}, {period: '2024', value: 11.17}, {period: '2025', value: 10.61}]
        - name: South East
          points: [{period: '1997', value: 4.17}, {period: '1998', value: 4.43}, {period: '1999', value: 4.75}, {period: '2000', value: 5.35}, {period: '2001', value: 5.88}, {period: '2002', value: 6.38}, {period: '2003', value: 7.22}, {period: '2004', value: 7.62}, {period: '2005', value: 7.84}, {period: '2006', value: 8.02}, {period: '2007', value: 8.4}, {period: '2008', value: 8.22}, {period: '2009', value: 7.28}, {period: '2010', value: 8.11}, {period: '2011', value: 8.07}, {period: '2012', value: 7.99}, {period: '2013', value: 8.26}, {period: '2014', value: 8.56}, {period: '2015', value: 9.13}, {period: '2016', value: 9.76}, {period: '2017', value: 10.25}, {period: '2018', value: 10.37}, {period: '2019', value: 10.05}, {period: '2020', value: 10.01}, {period: '2021', value: 11.12}, {period: '2022', value: 10.87}, {period: '2023', value: 10.54}, {period: '2024', value: 9.73}, {period: '2025', value: 9.58}]
        - name: England
          points: [{period: '1997', value: 3.54}, {period: '1998', value: 3.67}, {period: '1999', value: 3.96}, {period: '2000', value: 4.19}, {period: '2001', value: 4.5}, {period: '2002', value: 5.12}, {period: '2003', value: 5.93}, {period: '2004', value: 6.6}, {period: '2005', value: 6.79}, {period: '2006', value: 6.95}, {period: '2007', value: 7.15}, {period: '2008', value: 6.97}, {period: '2009', value: 6.4}, {period: '2010', value: 6.85}, {period: '2011', value: 6.8}, {period: '2012', value: 6.77}, {period: '2013', value: 6.76}, {period: '2014', value: 7.09}, {period: '2015', value: 7.54}, {period: '2016', value: 7.72}, {period: '2017', value: 7.91}, {period: '2018', value: 8.04}, {period: '2019', value: 7.88}, {period: '2020', value: 7.86}, {period: '2021', value: 9.06}, {period: '2022', value: 8.56}, {period: '2023', value: 8.45}, {period: '2024', value: 7.84}, {period: '2025', value: 7.63}]
        - name: North East
          points: [{period: '1997', value: 2.98}, {period: '1998', value: 3.01}, {period: '1999', value: 3.07}, {period: '2000', value: 2.98}, {period: '2001', value: 3.02}, {period: '2002', value: 3.29}, {period: '2003', value: 3.95}, {period: '2004', value: 4.78}, {period: '2005', value: 5.18}, {period: '2006', value: 5.68}, {period: '2007', value: 5.79}, {period: '2008', value: 5.56}, {period: '2009', value: 5.2}, {period: '2010', value: 5.4}, {period: '2011', value: 5.12}, {period: '2012', value: 5.0}, {period: '2013', value: 5.02}, {period: '2014', value: 5.02}, {period: '2015', value: 5.15}, {period: '2016', value: 5.22}, {period: '2017', value: 5.21}, {period: '2018', value: 5.31}, {period: '2019', value: 5.21}, {period: '2020', value: 5.21}, {period: '2021', value: 5.81}, {period: '2022', value: 5.25}, {period: '2023', value: 5.34}, {period: '2024', value: 5.07}, {period: '2025', value: 5.0}]
observationMarks:
  rates-and-the-deposit: {whole: true}
  prices-doubled-against-earnings: {lines: ["England"], from: "1997", to: "2025"}
  rose-everywhere-to-2007: {lines: ["London", "North East"], from: "1997", to: "2007"}
  london-pulled-away: {lines: ["London", "North East"], from: "2010", to: "2025"}
---
## Observations {#house-prices-against-earnings--observations-price-to-earnings}

### Across England, homes cost more than twice as many years' earnings as in 1997 {#house-prices-against-earnings--prices-doubled-against-earnings}

The median home in England cost 3.5 times median yearly earnings in 1997, 9.1 times at the peak in 2021, and 7.6 times in 2025. [1](#source-house-prices-against-earnings-1)

### From 1997 to 2007, prices nearly doubled against earnings in London and the North East alike {#house-prices-against-earnings--rose-everywhere-to-2007}

From 1997 to 2007, the ratio rose from 4.0 to 7.9 in London and from 3.0 to 5.8 in the North East. [1](#source-house-prices-against-earnings-1) In 2021, 40.6% of London's residents were born outside the UK, against 6.8% of the North East's. [4](#source-house-prices-against-earnings-4)

### London pulled away from the rest after 2010 {#house-prices-against-earnings--london-pulled-away}

From 2010 to 2021, London's ratio rose from 8.2 to 12.9, while the North East's stayed between 5.0 and 5.8. [1](#source-house-prices-against-earnings-1)

## Subtleties {#house-prices-against-earnings--subtleties-price-to-earnings}

### Falling interest rates and the deposit {#house-prices-against-earnings--rates-and-the-deposit}

Bank of England staff found that the fall in real interest rates can more than account for the rise in house prices against incomes from 1985 to 2018. [2](#source-house-prices-against-earnings-2) Low rates kept mortgage payments relatively light; the bigger barrier became the deposit. Saving 5% of its income, a typical first-time buyer family needed about four years to save one in the early 1990s and 21 years by 2019: 16 years in the North East, and 32 in London. [3](#source-house-prices-against-earnings-3)
