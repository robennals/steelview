---
sources:
- census-2026-new-homes-completed
- census-2000-us-population-1900-1999
- census-2011-us-population-2000-2010
- census-2021-net-arrivals-2011-2020
- census-2026-net-arrivals-2021-2025
- census-2009-net-arrivals-2001-2009
series:
  title: New homes in the US, and people arriving
  subtitle: For each 1,000 residents, and in total, 1968–2025
  description: New homes finished each year in the United States, for every 1,000 people living there. The other views give the number of homes by size of building, and set new homes beside people arriving from abroad, minus those leaving. Arrivals count everyone who moves to or from the country, citizens included.
  periodLabel: Year
  coverage:
    from: '1968'
    to: '2025'
    note: Every year the Census Bureau has published completions, which cover privately owned houses and apartments. The arrivals line starts in 2001.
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
  - id: per-person
    label: New homes per 1,000 residents
    unit: count
    valueLabel: New homes completed per 1,000 residents
    note: 'Derived: completions in the calendar year divided by the July 1 population. Population comes from four Census series; those before 1980 count forces overseas.'
    valuesFrom: Census New Residential Construction, completions, annual; Census national population estimates, 1968–2025
    lines:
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
  - id: homes
    label: New homes by size of building
    unit: count
    valueLabel: New homes completed in the year
    stacked: true
    valuesFrom: Census New Residential Construction, completions, annual, by units in structure
    lines:
    - name: Single homes
      points:
      - {period: '1968', value: 858600}
      - {period: '1969', value: 807500}
      - {period: '1970', value: 801800}
      - {period: '1971', value: 1014000}
      - {period: '1972', value: 1160200}
      - {period: '1973', value: 1197200}
      - {period: '1974', value: 940300}
      - {period: '1975', value: 874800}
      - {period: '1976', value: 1034200}
      - {period: '1977', value: 1258400}
      - {period: '1978', value: 1369000}
      - {period: '1979', value: 1301000}
      - {period: '1980', value: 956700}
      - {period: '1981', value: 818500}
      - {period: '1982', value: 631500}
      - {period: '1983', value: 923700}
      - {period: '1984', value: 1025100}
      - {period: '1985', value: 1072500}
      - {period: '1986', value: 1120200}
      - {period: '1987', value: 1122800}
      - {period: '1988', value: 1084600}
      - {period: '1989', value: 1026300}
      - {period: '1990', value: 966000}
      - {period: '1991', value: 837600}
      - {period: '1992', value: 963600}
      - {period: '1993', value: 1039400}
      - {period: '1994', value: 1160300}
      - {period: '1995', value: 1065500}
      - {period: '1996', value: 1128500}
      - {period: '1997', value: 1116400}
      - {period: '1998', value: 1159700}
      - {period: '1999', value: 1270400}
      - {period: '2000', value: 1241800}
      - {period: '2001', value: 1255900}
      - {period: '2002', value: 1325100}
      - {period: '2003', value: 1386300}
      - {period: '2004', value: 1531500}
      - {period: '2005', value: 1635900}
      - {period: '2006', value: 1654500}
      - {period: '2007', value: 1218400}
      - {period: '2008', value: 818800}
      - {period: '2009', value: 520100}
      - {period: '2010', value: 496300}
      - {period: '2011', value: 446600}
      - {period: '2012', value: 483000}
      - {period: '2013', value: 569100}
      - {period: '2014', value: 619500}
      - {period: '2015', value: 647900}
      - {period: '2016', value: 738400}
      - {period: '2017', value: 795300}
      - {period: '2018', value: 840200}
      - {period: '2019', value: 903200}
      - {period: '2020', value: 911700}
      - {period: '2021', value: 969700}
      - {period: '2022', value: 1022000}
      - {period: '2023', value: 998900}
      - {period: '2024', value: 1018600}
      - {period: '2025', value: 1004800}
    - name: 2–4 unit buildings
      points:
      - {period: '1968', value: 77400}
      - {period: '1969', value: 79800}
      - {period: '1970', value: 85100}
      - {period: '1971', value: 106100}
      - {period: '1972', value: 119200}
      - {period: '1973', value: 123500}
      - {period: '1974', value: 95300}
      - {period: '1975', value: 60400}
      - {period: '1976', value: 77100}
      - {period: '1977', value: 94900}
      - {period: '1978', value: 116100}
      - {period: '1979', value: 124900}
      - {period: '1980', value: 118800}
      - {period: '1981', value: 111400}
      - {period: '1982', value: 80700}
      - {period: '1983', value: 92000}
      - {period: '1984', value: 112200}
      - {period: '1985', value: 97200}
      - {period: '1986', value: 86100}
      - {period: '1987', value: 71400}
      - {period: '1988', value: 56600}
      - {period: '1989', value: 58700}
      - {period: '1990', value: 44800}
      - {period: '1991', value: 36800}
      - {period: '1992', value: 36100}
      - {period: '1993', value: 26300}
      - {period: '1994', value: 31800}
      - {period: '1995', value: 34700}
      - {period: '1996', value: 33100}
      - {period: '1997', value: 37000}
      - {period: '1998', value: 40600}
      - {period: '1999', value: 35200}
      - {period: '2000', value: 27300}
      - {period: '2001', value: 33900}
      - {period: '2002', value: 35000}
      - {period: '2003', value: 31500}
      - {period: '2004', value: 23500}
      - {period: '2005', value: 37500}
      - {period: '2006', value: 40800}
      - {period: '2007', value: 31400}
      - {period: '2008', value: 23700}
      - {period: '2009', value: 14500}
      - {period: '2010', value: 8900}
      - {period: '2011', value: 8400}
      - {period: '2012', value: 8700}
      - {period: '2013', value: 9100}
      - {period: '2014', value: 8700}
      - {period: '2015', value: 10000}
      - {period: '2016', value: 10400}
      - {period: '2017', value: 10700}
      - {period: '2018', value: 9000}
      - {period: '2019', value: 9000}
      - {period: '2020', value: 10500}
      - {period: '2021', value: 7700}
      - {period: '2022', value: 9400}
      - {period: '2023', value: 11700}
      - {period: '2024', value: 16600}
      - {period: '2025', value: 16000}
    - name: 5 or more units
      points:
      - {period: '1968', value: 383600}
      - {period: '1969', value: 512100}
      - {period: '1970', value: 531500}
      - {period: '1971', value: 586100}
      - {period: '1972', value: 724700}
      - {period: '1973', value: 779800}
      - {period: '1974', value: 692900}
      - {period: '1975', value: 381800}
      - {period: '1976', value: 265800}
      - {period: '1977', value: 303700}
      - {period: '1978', value: 382200}
      - {period: '1979', value: 444900}
      - {period: '1980', value: 426300}
      - {period: '1981', value: 335700}
      - {period: '1982', value: 293100}
      - {period: '1983', value: 374400}
      - {period: '1984', value: 514800}
      - {period: '1985', value: 533600}
      - {period: '1986', value: 550100}
      - {period: '1987', value: 474600}
      - {period: '1988', value: 388600}
      - {period: '1989', value: 337900}
      - {period: '1990', value: 297300}
      - {period: '1991', value: 216600}
      - {period: '1992', value: 158000}
      - {period: '1993', value: 127100}
      - {period: '1994', value: 154900}
      - {period: '1995', value: 212400}
      - {period: '1996', value: 251300}
      - {period: '1997', value: 247100}
      - {period: '1998', value: 273900}
      - {period: '1999', value: 299300}
      - {period: '2000', value: 304700}
      - {period: '2001', value: 281000}
      - {period: '2002', value: 288200}
      - {period: '2003', value: 260800}
      - {period: '2004', value: 286900}
      - {period: '2005', value: 258000}
      - {period: '2006', value: 284200}
      - {period: '2007', value: 253000}
      - {period: '2008', value: 277200}
      - {period: '2009', value: 259800}
      - {period: '2010', value: 146500}
      - {period: '2011', value: 129900}
      - {period: '2012', value: 157600}
      - {period: '2013', value: 186200}
      - {period: '2014', value: 255600}
      - {period: '2015', value: 310300}
      - {period: '2016', value: 311000}
      - {period: '2017', value: 346900}
      - {period: '2018', value: 335600}
      - {period: '2019', value: 342900}
      - {period: '2020', value: 364700}
      - {period: '2021', value: 363700}
      - {period: '2022', value: 359100}
      - {period: '2023', value: 438300}
      - {period: '2024', value: 591700}
      - {period: '2025', value: 467700}
  - id: per-1000
    label: Arrivals and new homes per 1,000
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
    label: Arrivals and new homes, totals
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
  half-the-1970s-rate: {at: '1973'}
  low-since-2008: {from: '2008', to: '2025'}
  slower-population-growth: {whole: true}
  apartments-back-up: {lines: [5 or more units], from: '2012', to: '2025'}
  arrivals-doubled: {lines: [Net arrivals from abroad], from: '2022', to: '2024'}
  homes-barely-moved: {lines: [Homes completed], from: '2021', to: '2025'}
  back-down-in-2025: {lines: [Net arrivals from abroad], at: '2025'}
  people-are-not-homes: {whole: true}
movedAnchors:
  chart-homes-completed-per-1000-people: per-person
  chart-arrivals-and-new-homes: per-1000
---
## Observations {#new-homes-and-arrivals--observations-per-person}

### America finishes about half as many homes per person as in the early 1970s {#new-homes-and-arrivals--half-the-1970s-rate}

In 1973, builders finished just over two million homes, or 9.9 for every 1,000 people. In 2025 they finished about one and a half million, or 4.4 for every 1,000. The population grew by well over half in between. [1](#source-new-homes-and-arrivals-1) [2](#source-new-homes-and-arrivals-2) [5](#source-new-homes-and-arrivals-5)

### Building has stayed low since 2008 {#new-homes-and-arrivals--low-since-2008}

No year since 2008 has reached five homes for every 1,000 people. In the 40 years before that, only six fell short of five, most of them in the slump of the early 1990s. The low point was 2011, and the rate has more than doubled since. [1](#source-new-homes-and-arrivals-1) [3](#source-new-homes-and-arrivals-3) [4](#source-new-homes-and-arrivals-4) [5](#source-new-homes-and-arrivals-5)

## Subtleties {#new-homes-and-arrivals--subtleties-per-person}

### Fewer homes is not proof of too few {#new-homes-and-arrivals--slower-population-growth}

The early 1970s were a peak, when the baby boomers were setting up home. A country whose population is growing more slowly needs fewer new homes, so this chart cannot say by itself how many America is short. [2](#source-new-homes-and-arrivals-2) [5](#source-new-homes-and-arrivals-5)

## Observations {#new-homes-and-arrivals--observations-homes}

### Apartments have recovered more than houses {#new-homes-and-arrivals--apartments-back-up}

Homes in buildings with five or more units reached their highest number since 1974 in 2024, before falling back in 2025. Single homes remain far below their peak of the mid-2000s. [1](#source-new-homes-and-arrivals-1)

## Observations {#new-homes-and-arrivals--observations-per-1000}

### Arrivals in 2024 were nearly double any year from 2001 to 2020 {#new-homes-and-arrivals--arrivals-doubled}

Net arrivals reached 2,734,468 in the year to July 2024, or 8.1 for every 1,000 residents. The highest rate in the 2001 to 2020 figures is 4.2, in 2001. The two years before 2024 were also above it. [6](#source-new-homes-and-arrivals-6) [4](#source-new-homes-and-arrivals-4) [5](#source-new-homes-and-arrivals-5)

### Home building hardly changed {#new-homes-and-arrivals--homes-barely-moved}

Builders finished 4.0 homes for every 1,000 residents in 2021 and 4.8 in 2024. The rise in arrivals was far larger. [1](#source-new-homes-and-arrivals-1) [5](#source-new-homes-and-arrivals-5)

## Subtleties {#new-homes-and-arrivals--subtleties-per-1000}

### Arrivals fell back in 2025 {#new-homes-and-arrivals--back-down-in-2025}

They dropped to 1,262,202, less than half the year before, and within the range of the 2000s. [6](#source-new-homes-and-arrivals-6) [5](#source-new-homes-and-arrivals-5)

### One person does not need one home {#new-homes-and-arrivals--people-are-not-homes}

Most homes hold more than one person, so arrivals passing homes on this chart does not by itself mean a shortage. Births, deaths and young people moving out also change how many homes are needed. [1](#source-new-homes-and-arrivals-1) [5](#source-new-homes-and-arrivals-5)
