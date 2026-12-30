---
sources:
  - world-bank-2026-women-university-enrolment-by-country    # 1
  - world-bank-2026-women-labour-force-by-country            # 2
  - wef-2025-iran-women-at-university-but-last-in-work       # 3
  - hrw-2017-iranian-law-bars-women-from-jobs                # 4
figure:
  kind: barChart
  style: dumbbell
  title: Women at university and women in work
  subtitle: Iran, its neighbours and other countries, latest year
  description: >-
    For Iran, its neighbours, some large countries and the world: how many women are enrolled at university, against how many are in the labour force (working or looking for work).
    University enrolment is the World Bank's gross rate: women enrolled in any university or college course, as a share of women in the five years after secondary-school age. Labour-force participation is the share of women aged 15 and over who are in work or looking for it.
  valueLabel: Share of women (%)
  categoryLabel: Country or region
  format: {unit: percent, decimals: 0}
  domainMax: 130
  sort: none
  sources: [1, 2]
  valuesFrom: >-
    World Bank World Development Indicators, December 2026 release: SE.TER.ENRR.FE (gross tertiary enrolment, women; from the UNESCO Institute for Statistics), each country's latest year from 2018 to 2025, and SL.TLF.CACT.FE.ZS (labour-force participation, women 15 and over; ILO modelled estimate), 2025.
  note: >-
    Rows are in order of women's labour-force participation, lowest first. The gross enrolment rate counts every student, of any age, so it can pass 100 where many older students enrol, as in Turkey, Russia and South Korea.
    The countries are chosen, not ranked: Iran's larger neighbours with a university figure since 2018, the World Bank's Middle East and North Africa region, the world, and large countries often set beside Iran. Iraq, Syria, Yemen and Libya have no such figure; in Iraq, Syria and Yemen even fewer women are in the labour force than in Iran (World Bank). Lebanon, Kuwait, Qatar, Oman and Bahrain are left out for space. The World Economic Forum's figures for Iran differ slightly (14.21 of every 100 women in the labour force) because it uses an earlier ILO estimate.
  series:
    - {key: university, label: "Women at university (enrolment rate, counting older students)"}
    - {key: work, label: Women in the labour force}
  items:
    - {label: "Iran", values: {university: 59.1, work: 14.0}, detail: "University enrolment 2022; labour force 2025.", highlight: true}
    - {label: "Algeria", values: {university: 63.8, work: 14.1}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Jordan", values: {university: 43.6, work: 16.0}, detail: "University enrolment 2024; labour force 2025."}
    - {label: "Egypt", values: {university: 43.2, work: 18.5}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Morocco", values: {university: 53.5, work: 19.7}, detail: "University enrolment 2024; labour force 2025."}
    - {label: "Middle East and North Africa", values: {university: 30.6, work: 19.7}, detail: "The World Bank's region, which includes Afghanistan and Pakistan. University enrolment 2025; labour force 2025."}
    - {label: "Pakistan", values: {university: 10.2, work: 24.0}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Tunisia", values: {university: 52.8, work: 26.5}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Saudi Arabia", values: {university: 87.2, work: 33.6}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Turkey", values: {university: 120.6, work: 37.1}, detail: "University enrolment 2024; labour force 2025."}
    - {label: "World", values: {university: 47.0, work: 48.9}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Malaysia", values: {university: 52.3, work: 51.6}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "United Arab Emirates", values: {university: 74.9, work: 53.0}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Indonesia", values: {university: 55.5, work: 53.7}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "Russia", values: {university: 112.1, work: 54.5}, detail: "University enrolment 2025; labour force 2025."}
    - {label: "United States", values: {university: 99.7, work: 56.3}, detail: "University enrolment 2024; labour force 2025."}
    - {label: "South Korea", values: {university: 105.2, work: 56.8}, detail: "University enrolment 2024; labour force 2025."}
    - {label: "China", values: {university: 81.4, work: 59.1}, detail: "University enrolment 2025; labour force 2025."}
observationMarks:
  iran-women-study-but-few-work: {rows: ["Iran", "World", "Saudi Arabia", "Turkey", "China"]}
  low-across-the-region: {rows: ["Iran", "Algeria", "Jordan", "Egypt", "Morocco", "Middle East and North Africa"]}
  enrolment-can-pass-100: {rows: ["Turkey", "Russia", "South Korea"]}
---
## Observations {#women-university-and-work--observations-women-university-and-work}

### Iranian women enrol at university more than the world's average, but only one in seven is in the labour force {#women-university-and-work--iran-women-study-but-few-work}

In 2022 Iranian women enrolled at university at a higher rate than Iranian men, and than the world's women in 2025 (chart). [1](#source-women-university-and-work-1) Only about one Iranian woman in seven was in the labour force in 2025, against about half of women worldwide and two Iranian men in three. [2](#source-women-university-and-work-2)

The World Economic Forum puts Iran level first of 148 economies for women's university enrolment against men's, and last of 148 for women's labour-force participation against men's. [3](#source-women-university-and-work-3)

### Few women work across much of the Middle East and North Africa {#women-university-and-work--low-across-the-region}

Algeria's rate is as low as Iran's, and Jordan's, Egypt's and Morocco's are close to it (chart). [2](#source-women-university-and-work-2) Human Rights Watch says the region has the lowest female participation of any, and calls Iran's laws "likely a culprit": they restrict the jobs women can do and let a husband bar his wife from some jobs. [4](#source-women-university-and-work-4)

## Subtleties {#women-university-and-work--subtleties-women-university-and-work}

### A gross enrolment rate can pass 100 {#women-university-and-work--enrolment-can-pass-100}

It counts every student, of any age, against the number of women of university age, so countries where many older people study, such as Turkey, Russia and South Korea, score above 100. [1](#source-women-university-and-work-1)

## More {#women-university-and-work--more-women-university-and-work}

Every country's figures are in the World Bank's World Development Indicators; the chart shows Iran's neighbours with recent data and large countries often compared with it.
