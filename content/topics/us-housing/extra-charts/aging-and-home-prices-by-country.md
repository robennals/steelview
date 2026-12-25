---
sources:
- bis-2026-real-house-prices-by-country
- world-bank-2026-share-aged-65-and-over
- takats-2010-ageing-will-lower-house-prices
- freddie-mac-2019-seniors-hold-back-1-6-million-homes
figure:
  kind: scatterPlot
  title: Aging populations and home prices, by country
  subtitle: '57 countries, 2010 to 2025, prices after inflation'
  description: Each dot is a country or territory. Further right means the share of people aged 65 and over grew more; higher up means home prices rose more after inflation.
  pointLabel: Country
  x:
    label: Rise in the share of people aged 65 and over, in percentage points
    format: {unit: number, decimals: 1}
  y:
    label: Change in home prices after inflation
    format: {unit: percent, decimals: 0, signed: true}
  highlight: [united-states, japan, korea, italy, hungary]
  labels: highlight
  points:
  - {id: austria, label: AT, name: "Austria", x: 3.4, y: 37}
  - {id: australia, label: AU, name: "Australia", x: 4.6, y: 37}
  - {id: belgium, label: BE, name: "Belgium", x: 3.8, y: 9}
  - {id: bulgaria, label: BG, name: "Bulgaria", x: 4.1, y: 45}
  - {id: brazil, label: BR, name: "Brazil", x: 4.8, y: -8}
  - {id: canada, label: CA, name: "Canada", x: 6.2, y: 47}
  - {id: switzerland, label: CH, name: "Switzerland", x: 3.6, y: 59}
  - {id: chile, label: CL, name: "Chile", x: 4.6, y: 103}
  - {id: china, label: CN, name: "China", x: 6.2, y: -11}
  - {id: colombia, label: CO, name: "Colombia", x: 4.4, y: 37}
  - {id: cyprus, label: CY, name: "Cyprus", x: 3.6, y: -14}
  - {id: czechia, label: CZ, name: "Czechia", x: 5.7, y: 55}
  - {id: germany, label: DE, name: "Germany", x: 3.1, y: 29}
  - {id: denmark, label: DK, name: "Denmark", x: 4.6, y: 30}
  - {id: estonia, label: EE, name: "Estonia", x: 4.4, y: 92}
  - {id: spain, label: ES, name: "Spain", x: 4.7, y: -1}
  - {id: finland, label: FI, name: "Finland", x: 6.9, y: -21}
  - {id: france, label: FR, name: "France", x: 5.8, y: -0}
  - {id: united-kingdom, label: GB, name: "United Kingdom", x: 3.4, y: 10}
  - {id: greece, label: GR, name: "Greece", x: 5.2, y: -4}
  - {id: hong-kong-sar, label: HK, name: "Hong Kong SAR", x: 10.5, y: 31}
  - {id: croatia, label: HR, name: "Croatia", x: 5.7, y: 43}
  - {id: hungary, label: HU, name: "Hungary", x: 4.7, y: 106}
  - {id: indonesia, label: ID, name: "Indonesia", x: 1.7, y: -5}
  - {id: ireland, label: IE, name: "Ireland", x: 4.8, y: 43}
  - {id: israel, label: IL, name: "Israel", x: 2.8, y: 82}
  - {id: india, label: IN, name: "India", x: 2.4, y: 62}
  - {id: iceland, label: IS, name: "Iceland", x: 3.8, y: 104}
  - {id: italy, label: IT, name: "Italy", x: 4.6, y: -25}
  - {id: japan, label: JP, name: "Japan", x: 6.9, y: 23}
  - {id: korea, label: KR, name: "Korea", x: 9.3, y: 6}
  - {id: lithuania, label: LT, name: "Lithuania", x: 3.1, y: 79}
  - {id: luxembourg, label: LU, name: "Luxembourg", x: 1.8, y: 50}
  - {id: latvia, label: LV, name: "Latvia", x: 3.9, y: 64}
  - {id: morocco, label: MA, name: "Morocco", x: 3.3, y: -21}
  - {id: north-macedonia, label: MK, name: "North Macedonia", x: 6.9, y: 17}
  - {id: malta, label: MT, name: "Malta", x: 5.4, y: 42}
  - {id: mexico, label: MX, name: "Mexico", x: 2.4, y: 51}
  - {id: malaysia, label: MY, name: "Malaysia", x: 3.1, y: 72}
  - {id: netherlands, label: NL, name: "Netherlands", x: 5.6, y: 31}
  - {id: norway, label: NO, name: "Norway", x: 4.1, y: 33}
  - {id: new-zealand, label: NZ, name: "New Zealand", x: 4.6, y: 60}
  - {id: peru, label: PE, name: "Peru", x: 2.3, y: 11}
  - {id: philippines, label: PH, name: "Philippines", x: 2.4, y: 82}
  - {id: poland, label: PL, name: "Poland", x: 7.2, y: 20}
  - {id: portugal, label: PT, name: "Portugal", x: 6.4, y: 86}
  - {id: romania, label: RO, name: "Romania", x: 4.3, y: -27}
  - {id: serbia, label: RS, name: "Serbia", x: 5.7, y: 23}
  - {id: russia, label: RU, name: "Russia", x: 5.1, y: -24}
  - {id: sweden, label: SE, name: "Sweden", x: 2.6, y: 31}
  - {id: singapore, label: SG, name: "Singapore", x: 6.9, y: 20}
  - {id: slovenia, label: SI, name: "Slovenia", x: 5.8, y: 33}
  - {id: slovakia, label: SK, name: "Slovakia", x: 6.6, y: 31}
  - {id: thailand, label: TH, name: "Thailand", x: 7.4, y: 48}
  - {id: turkiye, label: TR, name: "Türkiye", x: 3.4, y: 123}
  - {id: united-states, label: US, name: "United States", x: 5.5, y: 58}
  - {id: south-africa, label: ZA, name: "South Africa", x: 1.6, y: -12}
  sources: [1, 2]
  note: Every country and territory with prices in the BIS file for both years. Prices compare the average of the four quarters of each year.
  valuesFrom: BIS selected residential property prices, real index; World Bank series SP.POP.65UP.TO.ZS
---
## Observations {#aging-and-home-prices-by-country--observations-aging-and-home-prices-by-country}

### Prices didn't rise more where populations aged faster {#aging-and-home-prices-by-country--no-upward-slope}

The dots form a cloud that leans slightly down: the correlation is −0.16. Korea aged faster than almost anywhere, and its prices barely moved. [1](#source-aging-and-home-prices-by-country-1) [2](#source-aging-and-home-prices-by-country-2)

## Subtleties {#aging-and-home-prices-by-country--subtleties-aging-and-home-prices-by-country}

### Starting earlier doesn't change the answer {#aging-and-home-prices-by-country--other-start-years}

Fewer countries have older figures. Counting from 1995 the link is −0.6, from 2000 it is −0.25 and from 2005 it is −0.02. In none of them did faster-aging countries see bigger rises. [1](#source-aging-and-home-prices-by-country-1) [2](#source-aging-and-home-prices-by-country-2)

### Research finds that aging lowers prices {#aging-and-home-prices-by-country--research-finds-falls}

A study of 22 rich countries expected aging to "lower real house prices substantially", because fewer working-age people means fewer buyers. [3](#source-aging-and-home-prices-by-country-3)

### Older owners can still keep homes off the market {#aging-and-home-prices-by-country--staying-put}

Freddie Mac estimated that Americans staying in their homes longer had held back about 1.6 million houses by 2018, about one year's building. That is a different claim from an older population raising prices, and this chart doesn't test it. [4](#source-aging-and-home-prices-by-country-4)
