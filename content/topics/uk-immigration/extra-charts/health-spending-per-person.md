---
sources:
  - oecd-2026-health-spending-per-capita-ppp-series
  - health-foundation-2022-uk-vs-eu14-spending-per-person
  - obr-2024-health-spending-3500-per-person
  - obr-2024-health-share-gdp-vs-per-person
  - ifs-2024-age-adjusted-health-spending
  - health-foundation-2022-eu14-caveats-growth-age-oecd
series:
  title: 'Health spending per person'
  subtitle: 'UK and the 14 older EU members, 2000–2024'
  description: >-
    Health spending per person in the UK, beside the median and the average of the EU14, the 14 countries that were EU members before 2004. Values are US dollars at purchasing power parity, which adjusts for differences in prices between countries, at current prices.
  periodLabel: Year
  coverage:
    from: '2000'
    to: '2024'
    note: >-
      From the OECD System of Health Accounts: current expenditure on health per person, US dollars at current prices and purchasing power parities. The EU14 are Austria, Belgium, Denmark, Finland, France, Germany, Greece, Ireland, Italy, Luxembourg, the Netherlands, Portugal, Spain and Sweden; all 14 report every year shown. The median and average are calculated here from the 14 countries' values. 2025 values are partly estimates, so the chart stops at 2024.
  source: oecd-2026-health-spending-per-capita-ppp-series
  readings:
    - id: total
      label: All health spending
      unit: count
      valueLabel: Health spending per person from all sources, US dollars at purchasing power parity
      lines:
        - name: United Kingdom
          points: [{period: '2000', value: 1909}, {period: '2001', value: 2115}, {period: '2002', value: 2370}, {period: '2003', value: 2488}, {period: '2004', value: 2757}, {period: '2005', value: 2759}, {period: '2006', value: 2944}, {period: '2007', value: 3096}, {period: '2008', value: 3225}, {period: '2009', value: 3275}, {period: '2010', value: 3407}, {period: '2011', value: 3456}, {period: '2012', value: 3630}, {period: '2013', value: 3691}, {period: '2014', value: 3787}, {period: '2015', value: 3848}, {period: '2016', value: 3997}, {period: '2017', value: 4102}, {period: '2018', value: 4223}, {period: '2019', value: 4573}, {period: '2020', value: 5409}, {period: '2021', value: 5824}, {period: '2022', value: 6274}, {period: '2023', value: 6664}, {period: '2024', value: 7008}]
        - name: EU14 median
          points: [{period: '2000', value: 2248}, {period: '2001', value: 2402}, {period: '2002', value: 2640}, {period: '2003', value: 2697}, {period: '2004', value: 2862}, {period: '2005', value: 3054}, {period: '2006', value: 3198}, {period: '2007', value: 3346}, {period: '2008', value: 3594}, {period: '2009', value: 3833}, {period: '2010', value: 3978}, {period: '2011', value: 4141}, {period: '2012', value: 4310}, {period: '2013', value: 4486}, {period: '2014', value: 4574}, {period: '2015', value: 4650}, {period: '2016', value: 4870}, {period: '2017', value: 4967}, {period: '2018', value: 5164}, {period: '2019', value: 5527}, {period: '2020', value: 5815}, {period: '2021', value: 6366}, {period: '2022', value: 6876}, {period: '2023', value: 7249}, {period: '2024', value: 7667}]
        - name: EU14 average
          points: [{period: '2000', value: 2261}, {period: '2001', value: 2427}, {period: '2002', value: 2683}, {period: '2003', value: 2768}, {period: '2004', value: 2933}, {period: '2005', value: 3024}, {period: '2006', value: 3190}, {period: '2007', value: 3334}, {period: '2008', value: 3560}, {period: '2009', value: 3689}, {period: '2010', value: 3779}, {period: '2011', value: 3829}, {period: '2012', value: 3907}, {period: '2013', value: 4012}, {period: '2014', value: 4071}, {period: '2015', value: 4167}, {period: '2016', value: 4364}, {period: '2017', value: 4495}, {period: '2018', value: 4677}, {period: '2019', value: 5031}, {period: '2020', value: 5355}, {period: '2021', value: 5947}, {period: '2022', value: 6407}, {period: '2023', value: 6827}, {period: '2024', value: 7200}]
    - id: government
      label: Government and compulsory insurance
      unit: count
      valueLabel: Health spending per person by government and compulsory insurance, US dollars at purchasing power parity
      lines:
        - name: United Kingdom
          points: [{period: '2000', value: 1423}, {period: '2001', value: 1573}, {period: '2002', value: 1783}, {period: '2003', value: 1911}, {period: '2004', value: 2167}, {period: '2005', value: 2200}, {period: '2006', value: 2380}, {period: '2007', value: 2444}, {period: '2008', value: 2580}, {period: '2009', value: 2673}, {period: '2010', value: 2747}, {period: '2011', value: 2790}, {period: '2012', value: 2880}, {period: '2013', value: 2914}, {period: '2014', value: 2989}, {period: '2015', value: 3027}, {period: '2016', value: 3159}, {period: '2017', value: 3216}, {period: '2018', value: 3313}, {period: '2019', value: 3607}, {period: '2020', value: 4487}, {period: '2021', value: 4811}, {period: '2022', value: 5073}, {period: '2023', value: 5396}, {period: '2024', value: 5676}]
        - name: EU14 median
          points: [{period: '2000', value: 1771}, {period: '2001', value: 1888}, {period: '2002', value: 2060}, {period: '2003', value: 2182}, {period: '2004', value: 2298}, {period: '2005', value: 2379}, {period: '2006', value: 2479}, {period: '2007', value: 2663}, {period: '2008', value: 2827}, {period: '2009', value: 2902}, {period: '2010', value: 2969}, {period: '2011', value: 3063}, {period: '2012', value: 3191}, {period: '2013', value: 3357}, {period: '2014', value: 3448}, {period: '2015', value: 3555}, {period: '2016', value: 3845}, {period: '2017', value: 3939}, {period: '2018', value: 4094}, {period: '2019', value: 4373}, {period: '2020', value: 4709}, {period: '2021', value: 5082}, {period: '2022', value: 5475}, {period: '2023', value: 5770}, {period: '2024', value: 6131}]
        - name: EU14 average
          points: [{period: '2000', value: 1719}, {period: '2001', value: 1849}, {period: '2002', value: 2045}, {period: '2003', value: 2104}, {period: '2004', value: 2225}, {period: '2005', value: 2299}, {period: '2006', value: 2454}, {period: '2007', value: 2574}, {period: '2008', value: 2768}, {period: '2009', value: 2894}, {period: '2010', value: 2956}, {period: '2011', value: 2970}, {period: '2012', value: 3021}, {period: '2013', value: 3093}, {period: '2014', value: 3135}, {period: '2015', value: 3208}, {period: '2016', value: 3383}, {period: '2017', value: 3484}, {period: '2018', value: 3630}, {period: '2019', value: 3918}, {period: '2020', value: 4268}, {period: '2021', value: 4723}, {period: '2022', value: 5072}, {period: '2023', value: 5372}, {period: '2024', value: 5666}]
observationMarks:
  share-of-gdp-above-average: {whole: true}
  allowing-for-ageing: {whole: true}
  uk-below-eu14-median: {lines: ["United Kingdom", "EU14 median"], from: "2000", to: "2024"}
  gap-narrowed-since-2020: {lines: ["United Kingdom", "EU14 median"], from: "2019", to: "2024"}
---
## Observations {#health-spending-per-person--observations-total}

### UK health spending per person was below the EU14 median in every year from 2000 to 2024 {#health-spending-per-person--uk-below-eu14-median}

Adjusted for prices, the UK spent less per person on health than the median EU14 country in every year from 2000 to 2024. The Health Foundation put the gap at 18% from 2010 to 2019. [1](#source-health-spending-per-person-1) [2](#source-health-spending-per-person-2) Among 19 advanced economies, the OBR found the UK fifth from bottom in both 2000 and 2022. [3](#source-health-spending-per-person-3)

### The gap has narrowed since 2020 {#health-spending-per-person--gap-narrowed-since-2020}

UK spending per person rose sharply in 2020, and from 2020 to 2024 it was 7–9% below the EU14 median, calculated here. Against the EU14 average, which Greece, Portugal, Spain and Italy pull down, it was about 1% above in 2020 and 2–3% below from 2021 to 2024. [1](#source-health-spending-per-person-1)

## Subtleties {#health-spending-per-person--subtleties-total}

### As a share of national income, UK health spending is above average {#health-spending-per-person--share-of-gdp-above-average}

UK health spending was 11.3% of GDP in 2022, just above the advanced-economy average of 10.7%. The OBR says the UK's low spending per person reflects its lower GDP per person. [4](#source-health-spending-per-person-4)

### Allowing for ageing {#health-spending-per-person--allowing-for-ageing}

The IFS found that spending per person, adjusted for the population's age, was broadly flat between 2009–10 and 2018–19, and has risen sharply since. [5](#source-health-spending-per-person-5) The UK has a smaller share of people aged 80 and over than France or Germany, which may explain part of the gap. [6](#source-health-spending-per-person-6)
