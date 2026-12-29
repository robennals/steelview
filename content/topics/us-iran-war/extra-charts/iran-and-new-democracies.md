---
sources:
  - owid-2024-maddison-gdp-per-head-by-country-and-year   # 1
  - owid-2023-years-of-schooling-by-country-and-year      # 2
  - world-bank-2026-urban-share-by-country-and-year       # 3
  - world-bank-2026-oil-rents-by-country-and-year         # 4
  - owid-2026-vdem-regime-type-by-country-and-year        # 5
figure:
  kind: sliceExplorer
  title: Iran today against countries when they became democracies
  subtitle: 'Each country in the first year V-Dem rated it a democracy, 1974–2025'
  description: >-
    Income, schooling, city living and oil rents in Iran today and in countries in the year they became democracies.
    Pick a measure to compare. The chart opens on twelve well-known transitions, from Portugal in 1976 to Tunisia in 2012; choose "Every other transition" under Cases to add the other 120 since 1974, every one V-Dem records.
    "In 2025" says whether V-Dem still rated the country a democracy in 2025.
  sources: [1, 2, 3, 4, 5]
  valuesFrom: >-
    Our World in Data's CSVs of the Maddison Project Database 2023 (GDP per capita) and of Barro and Lee (2015) and Lee and Lee (2016) (average years of schooling), and V-Dem's Regimes of the World classification (political regime); World Bank WDI series SP.URB.TOTL.IN.ZS and NY.GDP.PETR.RT.ZS, December 2026 release. Rows other than the twelve and Iran are read from the same files.
  note: >-
    A transition is a year in which V-Dem's Regimes of the World classification, as published by Our World in Data, rates a country an electoral or liberal democracy after rating it a closed or electoral autocracy the year before; every such year from 1974 to 2025 is a row, so a country that became a democracy twice has two. The twelve well-known transitions are our selection of the ones most often cited; the other 120 are there so the selection can be checked. V-Dem's year can differ from the usual date (South Korea 1988, not 1987; Poland 1990, not 1989; Mexico 1996, not 2000).
    Income is GDP per head in 2011 international dollars from the Maddison Project Database, in the transition year. Schooling is the average years of formal education of people aged 15 to 64, from the last five-yearly estimate at or before the transition year; only estimates are used, which end in 2010, so Iran's figure is for 2010 (Barro and Lee project 9.8 years for 2020). Cities are the World Bank's urban share of the population, and oil rents its oil rents as a share of GDP, both in the transition year; the World Bank publishes neither for Taiwan.
    Iran today is Iran in the latest year each measure has: income 2022, schooling 2010, cities 2022, oil rents 2021. A blank bar means the source has no figure for that country and year.
  dimensions:
    - key: case
      label: Country and year
      plural: cases
      sort: value
    - key: cases
      label: Cases
      plural: case sets
      values: ['Iran', 'Twelve well-known transitions', 'Every other transition']
    - key: today
      label: In 2025 (V-Dem)
      plural: ratings
      values: ['Democracy', 'Autocracy']
  measures:
    - {key: income, label: 'Income per head (2011 dollars)', format: {unit: currency, currency: USD, decimals: 0}, aggregation: mean}
    - {key: schooling, label: 'Years of school, ages 15–64', format: {unit: number, decimals: 1}, aggregation: mean}
    - {key: urban, label: 'Share living in cities', format: {unit: percent, decimals: 0}, aggregation: mean}
    - {key: oil, label: 'Oil rents, share of GDP', format: {unit: percent, decimals: 1}, aggregation: mean}
  defaultBreakdown: case
  defaultMeasure: income
  defaultFilters:
    cases: ['Iran', 'Twelve well-known transitions']
  rows:
    - {case: 'Iran today', cases: Iran, today: Autocracy, income: 18473, schooling: 9.15, urban: 76.3, oil: 18.3}
    - {case: 'Brazil 1987', cases: Twelve well-known transitions, today: Democracy, income: 8402, schooling: 4.12, urban: 73.0, oil: 1.0}
    - {case: 'Chile 1990', cases: Twelve well-known transitions, today: Democracy, income: 10203, schooling: 8.58, urban: 83.2, oil: 0.4}
    - {case: 'Greece 1975', cases: Twelve well-known transitions, today: Democracy, income: 12309, schooling: 7.15, urban: 67.3, oil: 0.0}
    - {case: 'Indonesia 1999', cases: Twelve well-known transitions, today: Autocracy, income: 5187, schooling: 4.89, urban: 41.0, oil: 3.8}
    - {case: 'Mexico 1996', cases: Twelve well-known transitions, today: Autocracy, income: 10386, schooling: 7.37, urban: 73.6, oil: 3.7}
    - {case: 'Philippines 1988', cases: Twelve well-known transitions, today: Autocracy, income: 3355, schooling: 6.64, urban: 35.5, oil: 0.0}
    - {case: 'Poland 1990', cases: Twelve well-known transitions, today: Democracy, income: 8150, schooling: 9.75, urban: 61.3, oil: 0.0}
    - {case: 'Portugal 1976', cases: Twelve well-known transitions, today: Democracy, income: 10861, schooling: 4.27, urban: 38.7, oil: 0.0}
    - {case: 'South Korea 1988', cases: Twelve well-known transitions, today: Democracy, income: 12040, schooling: 9.52, urban: 70.6, oil: 0.0}
    - {case: 'Spain 1978', cases: Twelve well-known transitions, today: Democracy, income: 13569, schooling: 6.19, urban: 70.6, oil: 0.0}
    - {case: 'Taiwan 1996', cases: Twelve well-known transitions, today: Democracy, income: 22390, schooling: 9.55}
    - {case: 'Tunisia 2012', cases: Twelve well-known transitions, today: Autocracy, income: 10751, schooling: 8.00, urban: 67.2, oil: 5.1}
    - {case: 'Albania 2005', cases: Every other transition, today: Autocracy, income: 6858, schooling: 10.24, urban: 46.0, oil: 1.0}
    - {case: 'Argentina 1974', cases: Every other transition, today: Democracy, income: 13284, schooling: 6.48, urban: 80.6, oil: 1.7}
    - {case: 'Argentina 1984', cases: Every other transition, today: Democracy, income: 11837, schooling: 7.51, urban: 84.6, oil: 3.7}
    - {case: 'Armenia 1990', cases: Every other transition, today: Democracy, income: 9669, urban: 67.7, oil: 0.0}
    - {case: 'Armenia 2018', cases: Every other transition, today: Democracy, income: 11490, urban: 64.9, oil: 0.0}
    - {case: 'Bangladesh 1992', cases: Every other transition, today: Autocracy, income: 1062, schooling: 3.15, urban: 20.6, oil: 0.0}
    - {case: 'Belarus 1992', cases: Every other transition, today: Autocracy, income: 9961, urban: 67.3, oil: 0.7}
    - {case: 'Benin 1992', cases: Every other transition, today: Autocracy, income: 1791, schooling: 2.24, urban: 35.8, oil: 1.4}
    - {case: 'Bhutan 2009', cases: Every other transition, today: Democracy, urban: 33.3, oil: 0.0}
    - {case: 'Bolivia 1986', cases: Every other transition, today: Democracy, income: 3306, schooling: 6.70, urban: 51.3, oil: 1.1}
    - {case: 'Bolivia 2021', cases: Every other transition, today: Democracy, income: 6356, schooling: 8.57, urban: 70.3, oil: 1.3}
    - {case: 'Bosnia and Herzegovina 1997', cases: Every other transition, today: Autocracy, income: 5913, urban: 41.6, oil: 0.0}
    - {case: 'Bulgaria 1990', cases: Every other transition, today: Democracy, income: 8922, schooling: 8.68, urban: 67.0, oil: 0.1}
    - {case: 'Burkina Faso 2000', cases: Every other transition, today: Autocracy, income: 1275, urban: 18.0, oil: 0.0}
    - {case: 'Burkina Faso 2016', cases: Every other transition, today: Autocracy, income: 1500, urban: 25.8, oil: 0.0}
    - {case: 'Cape Verde 1991', cases: Every other transition, today: Democracy, income: 1988, urban: 45.4, oil: 0.0}
    - {case: 'Colombia 1991', cases: Every other transition, today: Democracy, income: 7713, schooling: 6.16, urban: 70.0, oil: 3.0}
    - {case: "Cote d'Ivoire 2016", cases: Every other transition, today: Autocracy, income: 3329, schooling: 4.93, urban: 49.9, oil: 0.4}
    - {case: 'Croatia 2000', cases: Every other transition, today: Democracy, income: 13245, urban: 55.7, oil: 0.6}
    - {case: 'Cyprus 1975', cases: Every other transition, today: Democracy, income: 5528, schooling: 7.02, urban: 50.4, oil: 0.0}
    - {case: 'Czechia 1990', cases: Every other transition, today: Democracy, income: 14178, schooling: 11.35, urban: 75.2, oil: 0.0}
    - {case: 'Dominican Republic 1982', cases: Every other transition, today: Democracy, income: 3826, schooling: 4.98, urban: 52.6, oil: 0.0}
    - {case: 'Dominican Republic 1996', cases: Every other transition, today: Democracy, income: 5199, schooling: 6.58, urban: 57.8, oil: 0.0}
    - {case: 'East Timor 2002', cases: Every other transition, today: Democracy, urban: 24.9}
    - {case: 'Ecuador 1980', cases: Every other transition, today: Democracy, income: 6582, schooling: 6.35, urban: 47.0, oil: 10.6}
    - {case: 'El Salvador 1999', cases: Every other transition, today: Autocracy, income: 5264, schooling: 5.80, urban: 55.7, oil: 0.0}
    - {case: 'Estonia 1990', cases: Every other transition, today: Democracy, income: 17247, urban: 71.3}
    - {case: 'Estonia 1993', cases: Every other transition, today: Democracy, income: 12207, urban: 70.0}
    - {case: 'Fiji 1993', cases: Every other transition, today: Democracy, schooling: 9.24, urban: 44.0, oil: 0.0}
    - {case: 'Fiji 2003', cases: Every other transition, today: Democracy, schooling: 9.97, urban: 49.1, oil: 0.0}
    - {case: 'Fiji 2023', cases: Every other transition, today: Democracy, schooling: 10.35, urban: 58.6}
    - {case: 'Gambia 2018', cases: Every other transition, today: Democracy, income: 1886, schooling: 3.92, urban: 61.1, oil: 0.0}
    - {case: 'Gambia 2021', cases: Every other transition, today: Democracy, income: 1964, schooling: 3.92, urban: 62.8, oil: 0.0}
    - {case: 'Georgia 2004', cases: Every other transition, today: Autocracy, income: 6343, urban: 52.7, oil: 0.3}
    - {case: 'Georgia 2012', cases: Every other transition, today: Autocracy, income: 9497, urban: 56.2, oil: 0.1}
    - {case: 'Ghana 1980', cases: Every other transition, today: Democracy, income: 1844, schooling: 4.93, urban: 31.0, oil: 0.3}
    - {case: 'Ghana 1996', cases: Every other transition, today: Democracy, income: 1908, schooling: 6.27, urban: 40.8, oil: 0.4}
    - {case: 'Guatemala 2000', cases: Every other transition, today: Democracy, income: 5860, schooling: 4.35, urban: 43.2, oil: 0.8}
    - {case: 'Guinea-Bissau 2015', cases: Every other transition, today: Autocracy, income: 1393, urban: 42.2, oil: 0.0}
    - {case: 'Guinea-Bissau 2018', cases: Every other transition, today: Autocracy, income: 1512, urban: 43.4, oil: 0.0}
    - {case: 'Guyana 1998', cases: Every other transition, today: Democracy, schooling: 7.92, urban: 29.0, oil: 0.0}
    - {case: 'Guyana 2025', cases: Every other transition, today: Democracy, schooling: 9.00, urban: 26.5}
    - {case: 'Honduras 1994', cases: Every other transition, today: Democracy, income: 3106, schooling: 5.07, urban: 42.4, oil: 0.0}
    - {case: 'Honduras 2022', cases: Every other transition, today: Democracy, income: 5187, schooling: 6.60, urban: 57.8}
    - {case: 'Hungary 1990', cases: Every other transition, today: Autocracy, income: 10296, schooling: 9.48, urban: 61.0}
    - {case: 'India 1978', cases: Every other transition, today: Autocracy, income: 1540, schooling: 2.09, urban: 22.8, oil: 0.7}
    - {case: 'Jamaica 1984', cases: Every other transition, today: Democracy, income: 5059, schooling: 6.27, urban: 48.3, oil: 0.0}
    - {case: 'Kenya 2003', cases: Every other transition, today: Democracy, income: 1998, schooling: 5.91, urban: 23.6, oil: 0.0}
    - {case: 'Kenya 2013', cases: Every other transition, today: Democracy, income: 2786, schooling: 6.47, urban: 31.8, oil: 0.0}
    - {case: 'Kenya 2022', cases: Every other transition, today: Democracy, income: 3404, schooling: 6.47, urban: 31.4}
    - {case: 'Latvia 1990', cases: Every other transition, today: Democracy, income: 15806, urban: 70.7}
    - {case: 'Lesotho 1993', cases: Every other transition, today: Democracy, income: 1904, schooling: 5.25, urban: 15.0, oil: 0.0}
    - {case: 'Lesotho 2003', cases: Every other transition, today: Democracy, income: 2003, schooling: 6.37, urban: 21.1, oil: 0.0}
    - {case: 'Liberia 2006', cases: Every other transition, today: Democracy, income: 769, schooling: 3.96, urban: 46.2, oil: 0.0}
    - {case: 'Libya 2013', cases: Every other transition, today: Autocracy, income: 20190, schooling: 8.43, urban: 88.0, oil: 45.8}
    - {case: 'Lithuania 1990', cases: Every other transition, today: Democracy, income: 13809, urban: 67.7}
    - {case: 'Madagascar 1994', cases: Every other transition, today: Autocracy, income: 1132, urban: 23.2, oil: 0.0}
    - {case: 'Madagascar 2008', cases: Every other transition, today: Autocracy, income: 1459, urban: 27.3, oil: 0.0}
    - {case: 'Malawi 1995', cases: Every other transition, today: Democracy, income: 907, schooling: 3.30, urban: 13.6, oil: 0.0}
    - {case: 'Malawi 2010', cases: Every other transition, today: Democracy, income: 1092, schooling: 5.01, urban: 15.5, oil: 0.1}
    - {case: 'Malawi 2020', cases: Every other transition, today: Democracy, income: 1187, schooling: 5.01, urban: 16.3, oil: 0.0}
    - {case: 'Malaysia 2023', cases: Every other transition, today: Democracy, schooling: 10.89, urban: 76.4}
    - {case: 'Maldives 2009', cases: Every other transition, today: Democracy, urban: 36.4, oil: 0.0}
    - {case: 'Maldives 2019', cases: Every other transition, today: Democracy, urban: 40.0, oil: 0.0}
    - {case: 'Mali 1993', cases: Every other transition, today: Autocracy, income: 1115, schooling: 0.95, urban: 17.2, oil: 0.0}
    - {case: 'Mali 2014', cases: Every other transition, today: Autocracy, income: 1506, schooling: 2.14, urban: 25.3, oil: 0.0}
    - {case: 'Mauritius 2025', cases: Every other transition, today: Democracy, schooling: 9.44, urban: 39.0}
    - {case: 'Moldova 1992', cases: Every other transition, today: Democracy, income: 5546, urban: 46.4}
    - {case: 'Moldova 1994', cases: Every other transition, today: Democracy, income: 3662, urban: 45.9}
    - {case: 'Moldova 2010', cases: Every other transition, today: Democracy, income: 4615, urban: 39.3, oil: 0.0}
    - {case: 'Mongolia 1991', cases: Every other transition, today: Democracy, income: 1976, urban: 57.0, oil: 0.0}
    - {case: 'Mongolia 2025', cases: Every other transition, today: Democracy, urban: 71.1}
    - {case: 'Montenegro 2003', cases: Every other transition, today: Democracy, income: 7445, urban: 61.7}
    - {case: 'Montenegro 2008', cases: Every other transition, today: Democracy, income: 13550, urban: 63.8, oil: 0.0}
    - {case: 'Montenegro 2021', cases: Every other transition, today: Democracy, income: 19657, urban: 65.3, oil: 0.0}
    - {case: 'Namibia 1990', cases: Every other transition, today: Democracy, income: 5007, urban: 26.9, oil: 0.0}
    - {case: 'Nepal 2009', cases: Every other transition, today: Democracy, income: 2085, schooling: 3.74, urban: 59.9, oil: 0.0}
    - {case: 'Nepal 2014', cases: Every other transition, today: Democracy, income: 2421, schooling: 4.44, urban: 64.6, oil: 0.0}
    - {case: 'Nicaragua 1990', cases: Every other transition, today: Autocracy, income: 2291, schooling: 4.64, urban: 53.5, oil: 0.0}
    - {case: 'Niger 1993', cases: Every other transition, today: Autocracy, income: 772, schooling: 1.08, urban: 15.7, oil: 0.0}
    - {case: 'Niger 2000', cases: Every other transition, today: Autocracy, income: 693, schooling: 1.43, urban: 16.1, oil: 0.0}
    - {case: 'Niger 2011', cases: Every other transition, today: Autocracy, income: 799, schooling: 1.95, urban: 16.2, oil: 0.9}
    - {case: 'Nigeria 2012', cases: Every other transition, today: Democracy, income: 5216, urban: 53.3, oil: 13.1}
    - {case: 'Nigeria 2025', cases: Every other transition, today: Democracy, urban: 63.8}
    - {case: 'North Macedonia 1998', cases: Every other transition, today: Democracy, income: 7412, urban: 59.3, oil: 0.0}
    - {case: 'North Macedonia 2002', cases: Every other transition, today: Democracy, income: 7964, urban: 57.9, oil: 0.0}
    - {case: 'North Macedonia 2017', cases: Every other transition, today: Democracy, income: 12878, urban: 59.7, oil: 0.0}
    - {case: 'Panama 1991', cases: Every other transition, today: Democracy, income: 7659, schooling: 8.08, urban: 54.5, oil: 0.0}
    - {case: 'Paraguay 1993', cases: Every other transition, today: Democracy, income: 5271, schooling: 6.43, urban: 52.6, oil: 0.0}
    - {case: 'Peru 1981', cases: Every other transition, today: Democracy, income: 6921, schooling: 6.20, urban: 65.2, oil: 6.8}
    - {case: 'Peru 2001', cases: Every other transition, today: Democracy, income: 6010, schooling: 9.05, urban: 73.2, oil: 1.1}
    - {case: 'Philippines 2010', cases: Every other transition, today: Autocracy, income: 5694, schooling: 8.65, urban: 45.5, oil: 0.2}
    - {case: 'Romania 1990', cases: Every other transition, today: Democracy, income: 5596, schooling: 9.84, urban: 54.2, oil: 2.3}
    - {case: 'Sao Tome and Principe 1991', cases: Every other transition, today: Democracy, income: 2203, urban: 44.8}
    - {case: 'Senegal 1990', cases: Every other transition, today: Democracy, income: 1999, schooling: 2.37, urban: 38.9, oil: 0.0}
    - {case: 'Serbia 2001', cases: Every other transition, today: Autocracy, income: 6543, schooling: 9.52, urban: 56.0, oil: 0.6}
    - {case: 'Seychelles 2015', cases: Every other transition, today: Democracy, income: 25690, urban: 43.1, oil: 0.0}
    - {case: 'Sierra Leone 2003', cases: Every other transition, today: Autocracy, income: 1157, schooling: 2.90, urban: 36.3, oil: 0.0}
    - {case: 'Slovakia 1990', cases: Every other transition, today: Democracy, income: 12374, urban: 56.8, oil: 0.0}
    - {case: 'Slovakia 1994', cases: Every other transition, today: Democracy, income: 11064, urban: 56.7, oil: 0.0}
    - {case: 'Slovenia 1990', cases: Every other transition, today: Democracy, income: 18093, urban: 50.6}
    - {case: 'Solomon Islands 1979', cases: Every other transition, today: Democracy, urban: 10.4}
    - {case: 'Solomon Islands 2002', cases: Every other transition, today: Democracy, urban: 16.4, oil: 0.0}
    - {case: 'Solomon Islands 2007', cases: Every other transition, today: Democracy, urban: 18.5, oil: 0.0}
    - {case: 'South Africa 1995', cases: Every other transition, today: Democracy, income: 6406, schooling: 8.37, urban: 53.3, oil: 0.4}
    - {case: 'Sri Lanka 1995', cases: Every other transition, today: Democracy, income: 4702, schooling: 9.83, urban: 15.9, oil: 0.0}
    - {case: 'Sri Lanka 2002', cases: Every other transition, today: Democracy, income: 5721, schooling: 10.77, urban: 14.6, oil: 0.0}
    - {case: 'Sri Lanka 2015', cases: Every other transition, today: Democracy, income: 10784, schooling: 10.67, urban: 18.8, oil: 0.0}
    - {case: 'Suriname 1976', cases: Every other transition, today: Democracy, urban: 66.0}
    - {case: 'Suriname 1988', cases: Every other transition, today: Democracy, urban: 66.3, oil: 0.9}
    - {case: 'Suriname 1992', cases: Every other transition, today: Democracy, urban: 66.5, oil: 4.7}
    - {case: 'Thailand 1998', cases: Every other transition, today: Autocracy, income: 9078, schooling: 5.79, urban: 28.7, oil: 0.1}
    - {case: 'Turkey 1990', cases: Every other transition, today: Autocracy, income: 8606, schooling: 5.22, urban: 51.0, oil: 0.3}
    - {case: 'Ukraine 1994', cases: Every other transition, today: Autocracy, income: 5585, urban: 67.9, oil: 0.4}
    - {case: 'Ukraine 2006', cases: Every other transition, today: Autocracy, income: 9356, urban: 68.0, oil: 0.8}
    - {case: 'Ukraine 2019', cases: Every other transition, today: Autocracy, income: 10140, urban: 69.4, oil: 0.4}
    - {case: 'Uruguay 1985', cases: Every other transition, today: Democracy, income: 8901, schooling: 7.40, urban: 87.2, oil: 0.0}
    - {case: 'Vanuatu 1980', cases: Every other transition, today: Democracy, urban: 14.8, oil: 0.0}
    - {case: 'Zambia 2007', cases: Every other transition, today: Autocracy, income: 2319, schooling: 6.59, urban: 38.4, oil: 0.0}
    - {case: 'Zambia 2022', cases: Every other transition, today: Autocracy, income: 3342, schooling: 7.40, urban: 44.6}
---
## Observations {#iran-and-new-democracies--observations-iran-and-new-democracies}

### Iran is richer, more urban and more schooled than most of these countries were {#iran-and-new-democracies--iran-richer-and-more-schooled}

Iran's income per head, $18,473 in 2022, is above eleven of the twelve countries in the year they became democracies; only Taiwan in 1996 was richer, at $22,390. [1](#source-iran-and-new-democracies-1) Of all 112 transitions since 1974 with a figure, four were richer than Iran is now (pick "Every other transition").

76% of Iranians live in cities, more than in any of the twelve but Chile in 1990, at 83%. [3](#source-iran-and-new-democracies-3) Iranians aged 15 to 64 had 9.2 years of school on average in 2010, the last estimate; that is more than in nine of the twelve, behind South Korea, Taiwan and Poland. [2](#source-iran-and-new-democracies-2)

### Iran's oil rents are far above any of them {#iran-and-new-democracies--oil-sets-iran-apart}

Oil rents were 18.3% of Iran's GDP in 2021, more than three times the highest of the twelve, Tunisia's 5.1% in 2012; eight of them had under 1%. [4](#source-iran-and-new-democracies-4)

Of all 109 transitions since 1974 with a figure, only Libya's in 2013 had higher oil rents, at 45.8%, and V-Dem rates Libya a closed autocracy from 2014. [4](#source-iran-and-new-democracies-4) [5](#source-iran-and-new-democracies-5) Nigeria in 2012, at 13.1%, and Ecuador in 1980, at 10.6%, came next.

## Subtleties {#iran-and-new-democracies--subtleties-iran-and-new-democracies}

### Four of the twelve have slid back {#iran-and-new-democracies--four-slid-back}

V-Dem rates the Philippines, Mexico, Indonesia and Tunisia electoral autocracies in 2025. [5](#source-iran-and-new-democracies-5) Of all 132 transitions since 1974, 94 were in countries V-Dem still rated democracies in 2025 (pick "In 2025").

### Iran's schooling figure is from 2010 {#iran-and-new-democracies--schooling-from-2010}

The schooling estimates end in 2010; later years are projections, and Barro and Lee project 9.8 years for Iran in 2020. [2](#source-iran-and-new-democracies-2) The chart uses the 2010 estimate, the last that is not a projection.

## More {#iran-and-new-democracies--more-iran-and-new-democracies}

The chart shows where Iran stands on these measures against countries that became democracies; it does not show whether a democracy would follow if Iran's government fell. Income uses the Maddison Project Database because it reaches back to the 1970s for every case, Taiwan included, in prices comparable over time and between countries. [1](#source-iran-and-new-democracies-1)
