---
sources:
- census-2026-families-by-number-of-earners
- fhfa-2026-house-price-index-since-1975
- census-2026-family-income-current-and-2025-dollars
- johnson-2014-no-clear-effect-of-two-earners-on-prices
- costa-kahn-1999-power-couples-move-to-big-cities
- compton-pollak-2004-power-couples-form-in-big-cities
series:
  title: Two-earner families and home prices
  subtitle: Share of US families with two or more earners, and prices after inflation
  description: The share of American families in which at least two people earn, beside how far home prices have moved since 1975 once general inflation is taken out. Earners can be spouses, or grown children at home. People living alone are not families in these figures.
  periodLabel: Year
  coverage:
    from: '1947'
    to: '2025'
    note: The earner table starts in 1947 and the price index in 1975. The table gives no counts for 1953.
  breaks:
  - period: '2013'
    label: Income questions changed
    note: The Census Bureau redesigned its income questions. The 2013 figures use the new questions.
    lines:
    - Two or more earners
  - period: '2017'
    label: New processing
    note: The 2017 figures use an updated way of processing the survey.
    lines:
    - Two or more earners
  source: census-2026-families-by-number-of-earners
  readings:
  - id: earners
    label: Two-earner families
    alongside: prices
    unit: percent
    valueLabel: Families with two or more earners
    note: 'Derived: families with two, three, or four or more earners, divided by all families whose earners the table counts.'
    valuesFrom: Census historical income table F-12
    lines:
    - name: Two or more earners
      points:
      - {period: '1947', value: 35.3}
      - {period: '1948', value: 40.4}
      - {period: '1949', value: 40.1}
      - {period: '1950', value: 39.1}
      - {period: '1951', value: 38.9}
      - {period: '1952', value: 41.3}
      - {period: '1954', value: 40.2}
      - {period: '1955', value: 43.1}
      - {period: '1956', value: 45.4}
      - {period: '1957', value: 45.2}
      - {period: '1958', value: 44.7}
      - {period: '1959', value: 44.8}
      - {period: '1960', value: 46.3}
      - {period: '1961', value: 46.2}
      - {period: '1962', value: 47.1}
      - {period: '1963', value: 48.3}
      - {period: '1964', value: 48.7}
      - {period: '1965', value: 48.4}
      - {period: '1966', value: 49.9}
      - {period: '1967', value: 52.9}
      - {period: '1968', value: 53.6}
      - {period: '1969', value: 54.0}
      - {period: '1970', value: 53.9}
      - {period: '1971', value: 52.7}
      - {period: '1972', value: 52.8}
      - {period: '1973', value: 53.9}
      - {period: '1974', value: 54.1}
      - {period: '1975', value: 52.6}
      - {period: '1976', value: 54.0}
      - {period: '1977', value: 54.5}
      - {period: '1978', value: 55.6}
      - {period: '1979', value: 56.0}
      - {period: '1980', value: 55.3}
      - {period: '1981', value: 55.1}
      - {period: '1982', value: 54.3}
      - {period: '1983', value: 54.7}
      - {period: '1984', value: 56.1}
      - {period: '1985', value: 56.3}
      - {period: '1986', value: 57.0}
      - {period: '1987', value: 57.7}
      - {period: '1988', value: 58.0}
      - {period: '1989', value: 58.3}
      - {period: '1990', value: 58.2}
      - {period: '1991', value: 57.3}
      - {period: '1992', value: 56.6}
      - {period: '1993', value: 56.4}
      - {period: '1994', value: 57.1}
      - {period: '1995', value: 56.8}
      - {period: '1996', value: 57.3}
      - {period: '1997', value: 57.2}
      - {period: '1998', value: 56.8}
      - {period: '1999', value: 57.3}
      - {period: '2000', value: 57.1}
      - {period: '2001', value: 56.1}
      - {period: '2002', value: 54.9}
      - {period: '2003', value: 54.0}
      - {period: '2004', value: 53.7}
      - {period: '2005', value: 53.9}
      - {period: '2006', value: 53.9}
      - {period: '2007', value: 54.1}
      - {period: '2008', value: 53.6}
      - {period: '2009', value: 51.6}
      - {period: '2010', value: 50.2}
      - {period: '2011', value: 49.6}
      - {period: '2012', value: 50.1}
      - {period: '2013', value: 49.6}
      - {period: '2014', value: 50.6}
      - {period: '2015', value: 51.0}
      - {period: '2016', value: 51.3}
      - {period: '2017', value: 51.1}
      - {period: '2018', value: 51.9}
      - {period: '2019', value: 52.6}
      - {period: '2020', value: 51.2}
      - {period: '2021', value: 50.9}
      - {period: '2022', value: 52.0}
      - {period: '2023', value: 52.6}
      - {period: '2024', value: 51.9}
      - {period: '2025', value: 51.8}
  - id: prices
    label: Home prices after inflation
    unit: percent
    valueLabel: Change in home prices since 1975, after inflation
    note: 'Derived: the yearly average of FHFA''s index, adjusted with the price measure the Census Bureau uses for family incomes.'
    source: fhfa-2026-house-price-index-since-1975
    valuesFrom: FHFA all-transactions index, United States; Census historical income table F-7
    lines:
    - name: Real home prices
      coverage:
        from: '1975'
        to: '2025'
        note: The index begins in 1975.
      points:
      - {period: '1975', value: 0.0}
      - {period: '1976', value: 1.4}
      - {period: '1977', value: 6.7}
      - {period: '1978', value: 13.8}
      - {period: '1979', value: 18.5}
      - {period: '1980', value: 15.5}
      - {period: '1981', value: 10.0}
      - {period: '1982', value: 4.9}
      - {period: '1983', value: 8.0}
      - {period: '1984', value: 8.3}
      - {period: '1985', value: 10.1}
      - {period: '1986', value: 15.7}
      - {period: '1987', value: 19.2}
      - {period: '1988', value: 21.1}
      - {period: '1989', value: 22.1}
      - {period: '1990', value: 20.1}
      - {period: '1991', value: 18.1}
      - {period: '1992', value: 18.4}
      - {period: '1993', value: 18.2}
      - {period: '1994', value: 18.6}
      - {period: '1995', value: 19.4}
      - {period: '1996', value: 20.3}
      - {period: '1997', value: 21.7}
      - {period: '1998', value: 26.3}
      - {period: '1999', value: 29.8}
      - {period: '2000', value: 33.5}
      - {period: '2001', value: 40.3}
      - {period: '2002', value: 47.3}
      - {period: '2003', value: 53.3}
      - {period: '2004', value: 63.6}
      - {period: '2005', value: 77.1}
      - {period: '2006', value: 84.4}
      - {period: '2007', value: 81.8}
      - {period: '2008', value: 66.3}
      - {period: '2009', value: 57.7}
      - {period: '2010', value: 49.2}
      - {period: '2011', value: 39.1}
      - {period: '2012', value: 36.1}
      - {period: '2013', value: 39.5}
      - {period: '2014', value: 44.4}
      - {period: '2015', value: 51.9}
      - {period: '2016', value: 58.4}
      - {period: '2017', value: 64.0}
      - {period: '2018', value: 69.7}
      - {period: '2019', value: 74.9}
      - {period: '2020', value: 82.2}
      - {period: '2021', value: 98.2}
      - {period: '2022', value: 114.2}
      - {period: '2023', value: 116.8}
      - {period: '2024', value: 122.8}
      - {period: '2025', value: 125.7}
observationMarks:
  prices-rose-after-earners-peaked: {from: '1990', to: '2025'}
  big-rise-before-1990: {lines: [Two or more earners], from: '1947', to: '1990'}
  retirement-lowers-the-share: {lines: [Two or more earners], from: '2000', to: '2025'}
  research-finds-no-clear-effect: {whole: true}
  couples-in-big-cities: {whole: true}
---
## Observations {#two-earner-families-and-home-prices--observations-earners}

### Two-earner families became normal before prices took off {#two-earner-families-and-home-prices--big-rise-before-1990}

Families with at least two earners went from about four in ten in 1947 to nearly six in ten by 1990. [1](#source-two-earner-families-and-home-prices-1)

### Most of the price rise came after that growth stopped {#two-earner-families-and-home-prices--prices-rose-after-earners-peaked}

The share has drifted down since 1990. Home prices after inflation have risen far more since then than in the 15 years before. [1](#source-two-earner-families-and-home-prices-1) [2](#source-two-earner-families-and-home-prices-2) [3](#source-two-earner-families-and-home-prices-3)

## Subtleties {#two-earner-families-and-home-prices--subtleties-earners}

### Retirement hides some two-earner families {#two-earner-families-and-home-prices--retirement-lowers-the-share}

More families now have no earner, mostly because more are retired. Leaving those out, the share with two earners has still slipped since 1990. [1](#source-two-earner-families-and-home-prices-1)

### The one direct test found no clear effect {#two-earner-families-and-home-prices--research-finds-no-clear-effect}

A 2014 study found "no consistent significant causal effect of two earner households on housing prices", but could not rule one out. National lines cannot settle it either way. [4](#source-two-earner-families-and-home-prices-4)

### Whether couples crowd into big cities is disputed {#two-earner-families-and-home-prices--couples-in-big-cities}

One study says the need for two good jobs explains at least half of the shift of college-educated couples to big metros. A later one finds that such couples are not more likely to move there; more of them form there. [5](#source-two-earner-families-and-home-prices-5) [6](#source-two-earner-families-and-home-prices-6)
