---
sources:
  - undp-2026-iran-turkey-income-per-head-2005-2025       # 1
  - aca-2023-un-sanctions-resolution-1737                  # 2
  - aca-2023-un-resolution-1929-and-cisada                 # 3
  - aca-2023-us-sanctions-on-central-bank-2011             # 4
  - crs-2019-oil-exports-halved-before-iran-accepted-deal  # 5
  - aca-2022-interim-deal-kept-until-2015                  # 6
  - aca-2025-jcpoa-implementation-day                      # 7
  - aca-2023-trump-withdraws-from-jcpoa                    # 8
  - eia-2026-sanctions-reimposed-waivers-expired-2019      # 9
  - cissm-2025-sanctions-hurt-but-mismanagement-hurts-more # 10
  - world-bank-2026-iran-grew-2016-shrank-2018-19          # 11
series:
  title: "Income per head in Iran, under sanctions and the nuclear deal"
  subtitle: 'Iran, Turkey and the median country, 1990–2025, with sanctions marked'
  description: >-
    The average income of people in Iran each year, beside Turkey and the median country, with the spells of US and UN sanctions shaded.
    Income is gross national income per head, in 2021 dollars adjusted for what money buys in each country.
    The shaded spells are the oil and bank sanctions of 2012 to 2015, the nuclear deal in force from January 2016, and US sanctions back after the US left the deal in May 2018.
  periodLabel: Year
  coverage:
    from: '1990'
    to: '2025'
    note: >-
      UNDP's Human Development Report 2026 time series runs from 1990 to 2025.
  events:
    - {period: '2006-12', label: 'First UN sanctions', source: 2}
    - {period: '2010-06', label: 'Wider UN and US sanctions', source: 3}
    - period: '2012-01'
      until: '2016-01'
      label: 'Sanctions on oil exports and banks'
      onCard: 'Oil and bank sanctions'
      note: 'US sanctions on foreign banks that dealt with Iran’s central bank, passed at the end of 2011, and the world’s pressure on its oil. Iran’s oil exports fell by more than half.'
      sources: [4, 5]
    - {period: '2013-11', label: 'Interim deal: limited relief', source: 6}
    - period: '2016-01'
      label: 'Nuclear deal in force'
      onCard: 'Deal in force'
      sources: [7, 8]
    - period: '2018-05'
      until: '2025-12'
      label: 'US leaves the deal; its sanctions return'
      onCard: 'Sanctions back'
      note: 'The US reimposed its sanctions in November 2018 and put all of Iran’s oil exports under them from May 2019.'
      sources: [8, 9]
  source: undp-2026-iran-turkey-income-per-head-2005-2025
  readings:
    - id: income
      label: 'Income per head'
      unit: count
      valueLabel: 'Gross national income per head, 2021 dollars at purchasing-power parity'
      tickUnit: '$'
      valuesFrom: >-
        UNDP Human Development Report 2026, composite indices complete time series (HDR26_Composite_indices_complete_time_series.csv), columns gnipc_1990 to gnipc_2025, rounded to the dollar. The median is calculated here over the 183 countries with a value in every year.
      note: 'Income is adjusted for prices in each country, in 2021 dollars.'
      lines:
        - name: Iran
          points: [{period: '1990', value: 10216}, {period: '1991', value: 10701}, {period: '1992', value: 10754}, {period: '1993', value: 13371}, {period: '1994', value: 13159}, {period: '1995', value: 12682}, {period: '1996', value: 13226}, {period: '1997', value: 12706}, {period: '1998', value: 11549}, {period: '1999', value: 13230}, {period: '2000', value: 13514}, {period: '2001', value: 13847}, {period: '2002', value: 15845}, {period: '2003', value: 16784}, {period: '2004', value: 17582}, {period: '2005', value: 18902}, {period: '2006', value: 19569}, {period: '2007', value: 21524}, {period: '2008', value: 21214}, {period: '2009', value: 20413}, {period: '2010', value: 21868}, {period: '2011', value: 22454}, {period: '2012', value: 19093}, {period: '2013', value: 18062}, {period: '2014', value: 17967}, {period: '2015', value: 15930}, {period: '2016', value: 17130}, {period: '2017', value: 17812}, {period: '2018', value: 16105}, {period: '2019', value: 14019}, {period: '2020', value: 13812}, {period: '2021', value: 15880}, {period: '2022', value: 16494}, {period: '2023', value: 16174}, {period: '2024', value: 16077}, {period: '2025', value: 15674}]
        - name: Turkey
          points: [{period: '1990', value: 12930}, {period: '1991', value: 12776}, {period: '1992', value: 13345}, {period: '1993', value: 14150}, {period: '1994', value: 13111}, {period: '1995', value: 13921}, {period: '1996', value: 14702}, {period: '1997', value: 15665}, {period: '1998', value: 16011}, {period: '1999', value: 15055}, {period: '2000', value: 15808}, {period: '2001', value: 14434}, {period: '2002', value: 15149}, {period: '2003', value: 15769}, {period: '2004', value: 17134}, {period: '2005', value: 18414}, {period: '2006', value: 19488}, {period: '2007', value: 20197}, {period: '2008', value: 20090}, {period: '2009', value: 18993}, {period: '2010', value: 20420}, {period: '2011', value: 22438}, {period: '2012', value: 23228}, {period: '2013', value: 24766}, {period: '2014', value: 25451}, {period: '2015', value: 26266}, {period: '2016', value: 26609}, {period: '2017', value: 28042}, {period: '2018', value: 28398}, {period: '2019', value: 28271}, {period: '2020', value: 28652}, {period: '2021', value: 31697}, {period: '2022', value: 33419}, {period: '2023', value: 35028}, {period: '2024', value: 35997}, {period: '2025', value: 37161}]
        - name: World median
          points: [{period: '1990', value: 7508}, {period: '1991', value: 7868}, {period: '1992', value: 8072}, {period: '1993', value: 7635}, {period: '1994', value: 7440}, {period: '1995', value: 7793}, {period: '1996', value: 7821}, {period: '1997', value: 8162}, {period: '1998', value: 8466}, {period: '1999', value: 8809}, {period: '2000', value: 8886}, {period: '2001', value: 9177}, {period: '2002', value: 9270}, {period: '2003', value: 8988}, {period: '2004', value: 9644}, {period: '2005', value: 9971}, {period: '2006', value: 10902}, {period: '2007', value: 11680}, {period: '2008', value: 12020}, {period: '2009', value: 11365}, {period: '2010', value: 12220}, {period: '2011', value: 12560}, {period: '2012', value: 13023}, {period: '2013', value: 13131}, {period: '2014', value: 13323}, {period: '2015', value: 13408}, {period: '2016', value: 13709}, {period: '2017', value: 13935}, {period: '2018', value: 14558}, {period: '2019', value: 14281}, {period: '2020', value: 13782}, {period: '2021', value: 14099}, {period: '2022', value: 14556}, {period: '2023', value: 15302}, {period: '2024', value: 15805}, {period: '2025', value: 15728}]
observationMarks:
  income-followed-sanctions: {lines: ["Iran", "Turkey", "World median"], from: "2011", to: "2025"}
  other-causes: {whole: true}
  about: {whole: true}
---
## Observations {#iran-income-under-sanctions--observations-income}

### Iranians' income fell under sanctions, rose under the deal and fell again when sanctions returned {#iran-income-under-sanctions--income-followed-sanctions}

In 2011 Iranians and Turks had the same income per head, about $22,450. Under the oil and bank sanctions Iran's fell to $15,930 in 2015. In the two years the nuclear deal was in force it rose to $17,810 in 2017. After the US left the deal it fell to $13,810 in 2020. In 2025 it was $15,670, about the median country's. Turkey's had risen to $37,160 (chart). [1](#source-iran-income-under-sanctions-1) [4](#source-iran-income-under-sanctions-4) [5](#source-iran-income-under-sanctions-5) [7](#source-iran-income-under-sanctions-7) [8](#source-iran-income-under-sanctions-8) [9](#source-iran-income-under-sanctions-9)

The World Bank's count of the whole economy shows the same turns. It grew 8.8% in 2016, the deal's first year. It shrank 3.7% in 2018 and 2.4% in 2019, after the US left. [11](#source-iran-income-under-sanctions-11) [7](#source-iran-income-under-sanctions-7) [8](#source-iran-income-under-sanctions-8)

## Subtleties {#iran-income-under-sanctions--subtleties-income}

### Sanctions are not the only cause, and most Iranians blame their rulers more {#iran-income-under-sanctions--other-causes}

The chart cannot separate sanctions from Iran's own policies and other causes. Iranians blame their rulers more. In a phone poll in 2025, 61% blamed mismanagement and corruption more and 38% blamed sanctions more. Yet 88% said US sanctions had hurt the economy. [10](#source-iran-income-under-sanctions-10)

### About this chart's data {#iran-income-under-sanctions--about}

**What it measures.** UNDP's estimate of gross national income per head, in 2021 dollars adjusted for prices in each country. [1](#source-iran-income-under-sanctions-1)

**The median country.** The median of the 183 countries with a value in every year, so the line does not move because countries joined the data. The same median is drawn on the chart of schooling and health in Iran.

**What it does not show.** How income is shared within Iran, or what each step of sanctions did on its own.
