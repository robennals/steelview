---
sources:
- census-2026-new-homes-completed
- census-2009-net-arrivals-2001-2009
- census-2021-net-arrivals-2011-2020
- census-2026-net-arrivals-2021-2025
- census-2011-us-population-2000-2010
series:
  title: People arriving from abroad, and new homes
  subtitle: For each 1,000 US residents, 1968–2025
  description: 'Two flows, each for every 1,000 people living in the United States: people arriving from abroad, minus those leaving, and new homes finished. Arrivals count everyone who moves to or from the country, citizens included.'
  periodLabel: Year
  coverage:
    from: '1968'
    to: '2025'
    note: Home completions run from 1968. The arrivals line starts in 2001.
  focus:
    from: '2001'
    label: Since 2001
  breaks:
  - period: '2011'
    label: New arrivals estimates
    note: The 2011 to 2020 figures come from a later set of Census estimates than those for 2001 to 2009.
    lines:
    - Net arrivals from abroad
  - period: '2021'
    label: New arrivals estimates
    note: Figures from 2021 come from estimates based on the 2020 census, with improved counting of people admitted on humanitarian grounds.
    lines:
    - Net arrivals from abroad
  source: census-2026-new-homes-completed
  readings:
  - id: per-1000
    label: Per 1,000 residents
    unit: count
    valueLabel: People or homes per 1,000 residents
    note: 'Arrivals are net: people moving in minus people moving out, in years ending July 1. Homes are for calendar years.'
    valuesFrom: Census population estimates, components of change (2009, 2020 and 2025 series); Census New Residential Construction, completions
    lines:
    - name: Net arrivals from abroad
      coverage:
        from: '2001'
        to: '2025'
        note: 'Years run from July to June. 2010 is missing: the Census Bureau published only part of that year.'
      source: census-2026-net-arrivals-2021-2025
      points:
      - {period: '2001', value: 4.23}
      - {period: '2002', value: 3.76}
      - {period: '2003', value: 2.84}
      - {period: '2004', value: 3.38}
      - {period: '2005', value: 3.22}
      - {period: '2006', value: 3.39}
      - {period: '2007', value: 2.89}
      - {period: '2008', value: 2.85}
      - {period: '2009', value: 2.8}
      - {period: '2011', value: 2.56}
      - {period: '2012', value: 2.75}
      - {period: '2013', value: 2.7}
      - {period: '2014', value: 2.98}
      - {period: '2015', value: 3.32}
      - {period: '2016', value: 3.31}
      - {period: '2017', value: 2.93}
      - {period: '2018', value: 2.21}
      - {period: '2019', value: 1.74}
      - {period: '2020', value: 1.45}
      - {period: '2021', value: 1.13}
      - {period: '2022', value: 5.02}
      - {period: '2023', value: 6.75}
      - {period: '2024', value: 8.08}
      - {period: '2025', value: 3.7}
    - name: Homes completed
      points:
      - {period: '1968', value: 6.58}
      - {period: '1969', value: 6.9}
      - {period: '1970', value: 6.92}
      - {period: '1971', value: 8.22}
      - {period: '1972', value: 9.55}
      - {period: '1973', value: 9.91}
      - {period: '1974', value: 8.08}
      - {period: '1975', value: 6.1}
      - {period: '1976', value: 6.32}
      - {period: '1977', value: 7.52}
      - {period: '1978', value: 8.39}
      - {period: '1979', value: 8.31}
      - {period: '1980', value: 6.61}
      - {period: '1981', value: 5.52}
      - {period: '1982', value: 4.34}
      - {period: '1983', value: 5.95}
      - {period: '1984', value: 7.01}
      - {period: '1985', value: 7.16}
      - {period: '1986', value: 7.31}
      - {period: '1987', value: 6.89}
      - {period: '1988', value: 6.26}
      - {period: '1989', value: 5.76}
      - {period: '1990', value: 5.24}
      - {period: '1991', value: 4.33}
      - {period: '1992', value: 4.54}
      - {period: '1993', value: 4.63}
      - {period: '1994', value: 5.17}
      - {period: '1995', value: 4.99}
      - {period: '1996', value: 5.33}
      - {period: '1997', value: 5.23}
      - {period: '1998', value: 5.45}
      - {period: '1999', value: 5.89}
      - {period: '2000', value: 5.58}
      - {period: '2001', value: 5.51}
      - {period: '2002', value: 5.73}
      - {period: '2003', value: 5.79}
      - {period: '2004', value: 6.29}
      - {period: '2005', value: 6.54}
      - {period: '2006', value: 6.63}
      - {period: '2007', value: 4.99}
      - {period: '2008', value: 3.68}
      - {period: '2009', value: 2.59}
      - {period: '2010', value: 2.11}
      - {period: '2011', value: 1.88}
      - {period: '2012', value: 2.07}
      - {period: '2013', value: 2.42}
      - {period: '2014', value: 2.78}
      - {period: '2015', value: 3.02}
      - {period: '2016', value: 3.28}
      - {period: '2017', value: 3.55}
      - {period: '2018', value: 3.63}
      - {period: '2019', value: 3.82}
      - {period: '2020', value: 3.88}
      - {period: '2021', value: 4.04}
      - {period: '2022', value: 4.16}
      - {period: '2023', value: 4.3}
      - {period: '2024', value: 4.78}
      - {period: '2025', value: 4.36}
  - id: totals
    label: Totals
    unit: count
    valueLabel: People or homes in the year
    valuesFrom: Census population estimates, components of change (2009, 2020 and 2025 series); Census New Residential Construction, completions
    lines:
    - name: Net arrivals from abroad
      coverage:
        from: '2001'
        to: '2025'
        note: 'Years run from July to June. 2010 is missing: the Census Bureau published only part of that year.'
      source: census-2026-net-arrivals-2021-2025
      points:
      - {period: '2001', value: 1200535}
      - {period: '2002', value: 1078014}
      - {period: '2003', value: 822079}
      - {period: '2004', value: 985807}
      - {period: '2005', value: 947844}
      - {period: '2006', value: 1006408}
      - {period: '2007', value: 866397}
      - {period: '2008', value: 862955}
      - {period: '2009', value: 854905}
      - {period: '2011', value: 795295}
      - {period: '2012', value: 858736}
      - {period: '2013', value: 849728}
      - {period: '2014', value: 945635}
      - {period: '2015', value: 1060115}
      - {period: '2016', value: 1065017}
      - {period: '2017', value: 948392}
      - {period: '2018', value: 719871}
      - {period: '2019', value: 568639}
      - {period: '2020', value: 477029}
      - {period: '2021', value: 376026}
      - {period: '2022', value: 1672112}
      - {period: '2023', value: 2264137}
      - {period: '2024', value: 2734468}
      - {period: '2025', value: 1262202}
    - name: Homes completed
      points:
      - {period: '1968', value: 1319800}
      - {period: '1969', value: 1399000}
      - {period: '1970', value: 1418400}
      - {period: '1971', value: 1706100}
      - {period: '1972', value: 2003900}
      - {period: '1973', value: 2100500}
      - {period: '1974', value: 1728500}
      - {period: '1975', value: 1317200}
      - {period: '1976', value: 1377200}
      - {period: '1977', value: 1657100}
      - {period: '1978', value: 1867500}
      - {period: '1979', value: 1870800}
      - {period: '1980', value: 1501600}
      - {period: '1981', value: 1265700}
      - {period: '1982', value: 1005500}
      - {period: '1983', value: 1390300}
      - {period: '1984', value: 1652200}
      - {period: '1985', value: 1703300}
      - {period: '1986', value: 1756400}
      - {period: '1987', value: 1668800}
      - {period: '1988', value: 1529800}
      - {period: '1989', value: 1422800}
      - {period: '1990', value: 1308000}
      - {period: '1991', value: 1090800}
      - {period: '1992', value: 1157500}
      - {period: '1993', value: 1192700}
      - {period: '1994', value: 1346900}
      - {period: '1995', value: 1312600}
      - {period: '1996', value: 1412900}
      - {period: '1997', value: 1400500}
      - {period: '1998', value: 1474200}
      - {period: '1999', value: 1604900}
      - {period: '2000', value: 1573700}
      - {period: '2001', value: 1570800}
      - {period: '2002', value: 1648400}
      - {period: '2003', value: 1678700}
      - {period: '2004', value: 1841900}
      - {period: '2005', value: 1931400}
      - {period: '2006', value: 1979400}
      - {period: '2007', value: 1502800}
      - {period: '2008', value: 1119700}
      - {period: '2009', value: 794400}
      - {period: '2010', value: 651700}
      - {period: '2011', value: 584900}
      - {period: '2012', value: 649200}
      - {period: '2013', value: 764400}
      - {period: '2014', value: 883800}
      - {period: '2015', value: 968200}
      - {period: '2016', value: 1059700}
      - {period: '2017', value: 1152900}
      - {period: '2018', value: 1184900}
      - {period: '2019', value: 1255100}
      - {period: '2020', value: 1286900}
      - {period: '2021', value: 1341000}
      - {period: '2022', value: 1390500}
      - {period: '2023', value: 1448800}
      - {period: '2024', value: 1626900}
      - {period: '2025', value: 1488500}
observationMarks:
  arrivals-doubled: {lines: [Net arrivals from abroad], from: '2022', to: '2024'}
  homes-barely-moved: {lines: [Homes completed], from: '2021', to: '2025'}
  back-down-in-2025: {lines: [Net arrivals from abroad], at: '2025'}
  people-are-not-homes: {whole: true}
---
## Observations {#arrivals-and-new-homes--observations-per-1000}

### Arrivals in 2024 were nearly double any year from 2001 to 2020 {#arrivals-and-new-homes--arrivals-doubled}

Net arrivals reached 2,734,468 in the year to July 2024, or 8.1 for every 1,000 residents. The highest rate in the 2001 to 2020 figures is 4.2, in 2001. The two years before 2024 were also above it. [2](#source-arrivals-and-new-homes-2) [3](#source-arrivals-and-new-homes-3) [4](#source-arrivals-and-new-homes-4)

### Home building hardly changed {#arrivals-and-new-homes--homes-barely-moved}

Builders finished 4.0 homes for every 1,000 residents in 2021 and 4.8 in 2024. The rise in arrivals was far larger. [1](#source-arrivals-and-new-homes-1) [4](#source-arrivals-and-new-homes-4)

## Subtleties {#arrivals-and-new-homes--subtleties-per-1000}

### Arrivals fell back in 2025 {#arrivals-and-new-homes--back-down-in-2025}

They dropped to 1,262,202, less than half the year before, and within the range of the 2000s. [2](#source-arrivals-and-new-homes-2) [4](#source-arrivals-and-new-homes-4)

### One person does not need one home {#arrivals-and-new-homes--people-are-not-homes}

Most homes hold more than one person, so arrivals passing homes on this chart does not by itself mean a shortage. Births, deaths and young people moving out also change how many homes are needed. [1](#source-arrivals-and-new-homes-1) [4](#source-arrivals-and-new-homes-4)
