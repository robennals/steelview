---
formerly: immigration-housing-and-public-services/investment
sources:
  - stance: complicates
    quote: >-
      EEA migrants contribute much more to the health service and the provision of social care in financial resources and through work than they consume in services. EEA workers are an increasing share of the health and social care workforces though these sectors employ greater numbers of non-EEA migrants. There is no evidence that migration has reduced the quality of healthcare.
    title: 'EEA migration in the UK: Final report'
    url: >-
      https://assets.publishing.service.gov.uk/media/5ba26c1de5274a54d5c39be2/Final_EEA_report.PDF
    publisher: Migration Advisory Committee
    date: '2018-09'
  - stance: supports
    quote: >-
      Chart B shows the UK’s relative position among 30 OECD countries over the decade to 2017. Across the whole period, the UK was consistently positioned within the bottom quarter in terms of government investment as a share of GDP – more specifically, it was ranked between 23rd and 27th out of 30 countries in every year. UK government investment was a little higher as a share of GDP in 2017 than in 2007, having first risen during the crisis then fallen back. The large increase over the next five years will take it to around the present OECD median.
    title: International comparisons of government investment (Box 3.3, Economic and fiscal outlook – March 2020)
    url: https://obr.uk/box/international-comparisons-of-government-investment/
    publisher: Office for Budget Responsibility
    date: '2020-03'
  - stance: supports
    quote: >-
      Annual government non-financial accounts and key indicators (for 'Developer API') ... S13 General government ... P51G Gross fixed capital formation ... XDC National currency ... V Current prices
    title: 'OECD Data Explorer: Annual government non-financial accounts and key indicators (Table 0200)'
    url: https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_NASEC10%40DF_TABLE12&df[ag]=OECD.SDD.NAD
    fileUrl: https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC10@DF_TABLE12,/A..S13...P51G.......?startPeriod=1995&format=csvfilewithlabels
    localFile: datasets/sdmx.oecd.org/government-accounts-table12.csv
    publisher: OECD
    date: '2026'
  - stance: supports
    quote: >-
      Annual GDP and components - expenditure approach ... B1GQ ... XDC ... V ... T0102
    title: 'OECD Data Explorer: Annual GDP and components - expenditure approach (Table 0102)'
    url: https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_NAMAIN10%40DF_TABLE1_EXPENDITURE&df[ag]=OECD.SDD.NAD
    fileUrl: https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NAMAIN10@DF_TABLE1_EXPENDITURE,/A..S1..B1GQ....XDC.V..?startPeriod=1995&format=csvfilewithlabels
    localFile: datasets/sdmx.oecd.org/gdp-expenditure-table1.csv
    publisher: OECD
    date: '2026'
series:
  title: 'Government investment as a share of GDP'
  subtitle: 'UK and the OECD median, 1995–2024'
  description: >-
    Government investment as a share of GDP, for the UK and for the median country in the OECD, a group of rich countries. Investment here is general government gross fixed capital formation. The OECD figure is the median member with data that year.
  periodLabel: Year
  coverage:
    from: '1995'
    to: '2024'
    note: >-
      Calculated here from OECD national accounts: general government gross fixed capital formation (Table 0200) divided by GDP (Table 0102), both at current prices in national currency. Before 1995 only a handful of countries report; 2025 is missing for nine members, so the chart stops at 2024. The median covers the OECD members with data each year: 31 in 1995, 36 or 37 from 2005. Chile and Türkiye have no general government investment series in 2024. This is the internationally comparable general government measure, not the UK's own public sector net investment.
  source:
    stance: supports
    quote: >-
      Annual government non-financial accounts and key indicators (for 'Developer API') ... P51G Gross fixed capital formation
    title: 'OECD Data Explorer: general government gross fixed capital formation and GDP'
    url: https://data-explorer.oecd.org/vis?df[ds]=dsDisseminateFinalDMZ&df[id]=DSD_NASEC10%40DF_TABLE12&df[ag]=OECD.SDD.NAD
    fileUrl: https://sdmx.oecd.org/public/rest/data/OECD.SDD.NAD,DSD_NASEC10@DF_TABLE12,/A..S13...P51G.......?startPeriod=1995&format=csvfilewithlabels
    localFile: datasets/sdmx.oecd.org/government-accounts-table12.csv
    publisher: OECD
    date: '2026'
  readings:
    - id: government-investment
      label: Government investment, % of GDP
      unit: percent
      valueLabel: General government investment as a share of GDP
      lines:
        - name: United Kingdom
          points:
            - period: '1995'
              value: 2.26
            - period: '1996'
              value: 1.94
            - period: '1997'
              value: 1.79
            - period: '1998'
              value: 1.87
            - period: '1999'
              value: 1.78
            - period: '2000'
              value: 1.72
            - period: '2001'
              value: 2.0
            - period: '2002'
              value: 2.15
            - period: '2003'
              value: 2.22
            - period: '2004'
              value: 2.58
            - period: '2005'
              value: 3.11
            - period: '2006'
              value: 2.56
            - period: '2007'
              value: 2.57
            - period: '2008'
              value: 3.01
            - period: '2009'
              value: 3.34
            - period: '2010'
              value: 3.18
            - period: '2011'
              value: 2.86
            - period: '2012'
              value: 2.64
            - period: '2013'
              value: 2.44
            - period: '2014'
              value: 2.68
            - period: '2015'
              value: 2.68
            - period: '2016'
              value: 2.56
            - period: '2017'
              value: 2.75
            - period: '2018'
              value: 2.68
            - period: '2019'
              value: 2.81
            - period: '2020'
              value: 3.2
            - period: '2021'
              value: 2.97
            - period: '2022'
              value: 2.99
            - period: '2023'
              value: 3.26
            - period: '2024'
              value: 3.17
        - name: OECD median
          points:
            - period: '1995'
              value: 3.71
            - period: '1996'
              value: 3.73
            - period: '1997'
              value: 3.69
            - period: '1998'
              value: 3.58
            - period: '1999'
              value: 3.71
            - period: '2000'
              value: 3.53
            - period: '2001'
              value: 3.68
            - period: '2002'
              value: 3.78
            - period: '2003'
              value: 3.79
            - period: '2004'
              value: 3.81
            - period: '2005'
              value: 3.63
            - period: '2006'
              value: 3.78
            - period: '2007'
              value: 3.77
            - period: '2008'
              value: 3.71
            - period: '2009'
              value: 4.18
            - period: '2010'
              value: 3.79
            - period: '2011'
              value: 3.74
            - period: '2012'
              value: 3.6
            - period: '2013'
              value: 3.66
            - period: '2014'
              value: 3.67
            - period: '2015'
              value: 3.65
            - period: '2016'
              value: 3.38
            - period: '2017'
              value: 3.37
            - period: '2018'
              value: 3.7
            - period: '2019'
              value: 3.59
            - period: '2020'
              value: 3.91
            - period: '2021'
              value: 3.62
            - period: '2022'
              value: 3.65
            - period: '2023'
              value: 3.89
            - period: '2024'
              value: 3.96
observationMarks:
  public-investment-low: {lines: ["United Kingdom", "OECD median"], from: "1995", to: "2024"}
  migrants-staff-services: {whole: true}
movedAnchors:
  observations-use-of-services: government-investment
---
## Observations {#investment--observations-government-investment}

### UK public investment was below the OECD median in every year from 1995 to 2024 {#investment--public-investment-low}

UK government investment as a share of GDP was below the OECD median in every year from 1995 to 2024. In the decade to 2017, the OBR ranked the UK between 23rd and 27th of 30 OECD countries. [3](#source-investment-3) [4](#source-investment-4) [2](#source-investment-2) UK investment has been higher as a share of GDP since 2020 than in most of the 2010s, but the OECD median rose too.

## Subtleties {#investment--subtleties-government-investment}

### Migrants staff health services as well as use them {#investment--migrants-staff-services}

The MAC's 2018 review of EEA migration found that EEA migrants contributed more to the health service and social care, in money and work, than they used, and found no evidence that migration had reduced the quality of healthcare. It covered EEA migration before 2018, not the post-2021 arrivals. [1](#source-investment-1)
