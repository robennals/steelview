---
formerly: integration-outcomes/denmark
sources:
  - danish-finance-ministry-2023-menapt-net-cost-16-billion-kroner
  - danish-finance-ministry-2023-net-contribution-by-origin-2019
  - danish-finance-ministry-2023-asylum-net-cost-work-net-gain
  - danish-finance-ministry-2023-menapt-gap-from-residence-basis
  - danish-finance-ministry-2023-age-adjusted-net-contribution
  - danish-finance-ministry-2023-menapt-net-cost-fell-since-2014
  - danish-finance-ministry-2023-menapt-country-definition
  - danish-finance-ministry-2023-menapt-gap-from-employment-rate
series:
  title: 'Denmark: net fiscal contribution by origin'
  subtitle: 'DKK thousand per person per year, 2019 prices, 2014–2019'
  description: >-
    Average yearly taxes paid per person in Denmark minus transfers and public services used, for people of different origins. The groups are people of Danish origin, and immigrants and their Danish-born descendants by region of origin. Below zero is a net cost. These are single-year accounts, not lifetime ones.
  periodLabel: Year
  coverage:
    from: '2014'
    to: '2019'
    note: >-
      The full range of the Ministry of Finance's register-based series in its latest edition (May 2023). Earlier years are uprated to 2019 prices with nominal GDP. A 2020–2021 update had not been found published. Read from the Internet Archive copy, because fm.dk refused automated fetching.
  breaks: []
  source: danish-finance-ministry-2023-net-contribution-by-origin-2014-2019
  readings:
    - id: denmark-net-contribution
      label: Net contribution per person
      unit: count
      valueLabel: 'DKK thousand per person per year, 2019 prices'
      note: >-
        MENAPT is the ministry's grouping of Middle Eastern and North African countries plus Pakistan, Afghanistan and Turkey. Descendants are people born in Denmark to immigrant parents; most are children.
      lines:
        - name: Danish origin
          points:
            - {period: '2014', value: 12}
            - {period: '2015', value: 1}
            - {period: '2016', value: 6}
            - {period: '2017', value: 14}
            - {period: '2018', value: 8}
            - {period: '2019', value: 22}
        - name: Immigrants from Western countries
          points:
            - {period: '2014', value: 32}
            - {period: '2015', value: 33}
            - {period: '2016', value: 35}
            - {period: '2017', value: 39}
            - {period: '2018', value: 40}
            - {period: '2019', value: 52}
        - name: Immigrants from MENAPT countries
          points:
            - {period: '2014', value: -116}
            - {period: '2015', value: -127}
            - {period: '2016', value: -114}
            - {period: '2017', value: -97}
            - {period: '2018', value: -87}
            - {period: '2019', value: -79}
        - name: Immigrants from other non-Western countries
          points:
            - {period: '2014', value: -31}
            - {period: '2015', value: -37}
            - {period: '2016', value: -22}
            - {period: '2017', value: -12}
            - {period: '2018', value: -4}
            - {period: '2019', value: 11}
        - name: Descendants, Western origin
          points:
            - {period: '2014', value: -81}
            - {period: '2015', value: -83}
            - {period: '2016', value: -80}
            - {period: '2017', value: -68}
            - {period: '2018', value: -77}
            - {period: '2019', value: -73}
        - name: Descendants, MENAPT origin
          points:
            - {period: '2014', value: -158}
            - {period: '2015', value: -148}
            - {period: '2016', value: -134}
            - {period: '2017', value: -118}
            - {period: '2018', value: -116}
            - {period: '2019', value: -109}
        - name: Descendants, other non-Western origin
          points:
            - {period: '2014', value: -151}
            - {period: '2015', value: -143}
            - {period: '2016', value: -131}
            - {period: '2017', value: -114}
            - {period: '2018', value: -114}
            - {period: '2019', value: -106}
observationMarks:
  denmark-menapt-vs-western: {lines: ["Immigrants from MENAPT countries", "Immigrants from Western countries"], at: "2019"}
  denmark-annual-not-lifetime: {lines: ["Danish origin", "Immigrants from MENAPT countries"], from: "2014", to: "2019"}
  denmark-cost-fell-with-employment: {lines: ["Immigrants from MENAPT countries"], from: "2014", to: "2019"}
  denmark-route-matters: {lines: ["Immigrants from MENAPT countries", "Immigrants from Western countries"], at: "2019"}
  denmark-descendants-are-children: {lines: ["Descendants, Western origin", "Descendants, MENAPT origin", "Descendants, other non-Western origin"]}
  denmark-all-immigrants-and-descendants: {lines: ["Immigrants from Western countries", "Immigrants from MENAPT countries", "Immigrants from other non-Western countries", "Descendants, Western origin", "Descendants, MENAPT origin", "Descendants, other non-Western origin"], at: "2019"}
  denmark-employment-gap-value: {lines: ["Immigrants from MENAPT countries", "Danish origin"], at: "2019"}
---
## Observations {#denmark--observations-denmark-net-contribution}

### Denmark: immigrants from MENAPT countries are net costs; Western immigrants are net contributors {#denmark--denmark-menapt-vs-western}

In 2019, immigrants from the Middle East, North Africa, Pakistan, Afghanistan and Turkey (the Danish finance ministry's "MENAPT" group) cost Danish public finances DKK 79 thousand each on average, while immigrants from Western countries contributed DKK 52 thousand each, and people of Danish origin DKK 22 thousand. [1](#source-denmark-1) [2](#source-denmark-2) [7](#source-denmark-7)

### The average cost of MENAPT immigrants fell by about a third from 2014 to 2019 {#denmark--denmark-cost-fell-with-employment}

The average net cost of MENAPT immigrants fell by about DKK 37 thousand a person between 2014 and 2019. The Danish finance ministry attributes about half the fall for non-Western immigrants to stronger attachment to the labour market, during years when employment was rising for everyone. [6](#source-denmark-6) [8](#source-denmark-8)

### Reason for migrating explains part of the gap, not all of it {#denmark--denmark-route-matters}

Refugees cost about DKK 95 thousand each in 2019, while those who came to work contributed about DKK 120 thousand. MENAPT immigrants came mainly as refugees or family members, Western ones mainly to work or study. With the Western mix of reasons, the MENAPT average would have been about DKK 55 thousand higher, still negative. [3](#source-denmark-3) [4](#source-denmark-4)

### Descendants' figures mostly reflect their age {#denmark--denmark-descendants-are-children}

Descendants of every origin, including Western, show net costs because most are children in school. At the Danish-origin age profile, descendants' total contribution would be about DKK 13 billion higher and immigrants' about DKK 28 billion lower. [5](#source-denmark-5)

## Subtleties {#denmark--subtleties-denmark-net-contribution}

### Each point is one year, not a lifetime {#denmark--denmark-annual-not-lifetime}

These are annual accounts for each year, not lifetime ones, and are not adjusted for the business cycle, which is why the Danish-origin line swings from year to year. They allocate shared spending such as defence across everyone. Denmark's MENAPT intake was mainly refugees and their families, so the figures say more about humanitarian routes than about work routes such as the UK's. [7](#source-denmark-7) [3](#source-denmark-3)

### All immigrants and descendants together {#denmark--denmark-all-immigrants-and-descendants}

In 2019 immigrants and descendants together cost Danish public finances DKK 16 billion, about DKK 21 thousand per person. [1](#source-denmark-1) [2](#source-denmark-2) [7](#source-denmark-7)

### What matching Danish employment would add {#denmark--denmark-employment-gap-value}

Had MENAPT immigrants aged 25 to 64 worked at the Danish-origin rate, their 2019 contribution would have been about DKK 12 billion higher. [6](#source-denmark-6) [8](#source-denmark-8)
