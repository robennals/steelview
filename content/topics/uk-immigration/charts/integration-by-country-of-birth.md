---
sources:
  - ons-2023-english-proficiency-by-country-of-birth
  - ons-census-2021-country-of-birth-by-english-proficiency
  - ons-census-2021-country-of-birth-by-economic-activity
  - ons-census-2021-country-of-birth-by-religion
figure:
  kind: barChart
  style: dumbbell
  title: 'Integration by country of birth'
  subtitle: 'England and Wales, Census 2021, every country of birth the census groups by'
  description: "For each country of birth in the census's 60-category grouping: the share of residents who came before 1991 who have good English, and the share of women aged 16 to 64 who were in work."
  valueLabel: "Share (%)"
  categoryLabel: "Country of birth"
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: none
  sources: [2, 3]
  valuesFrom: >-
    Census 2021 custom datasets for all usual residents in England and Wales, built with the ONS "Create a custom dataset" service: country of birth (60 categories) by English proficiency (4 categories) by year of arrival (6 categories); and by economic activity status (4 categories) by sex by age (3 categories)
  note: >-
    Good English: main language is English (English or Welsh in Wales), or can speak English very well or well, the measure the ONS calls high English proficiency; the rest cannot speak English well or at all. In work: economically active and in employment, including full-time students in work, as a share of all women aged 16 to 64, whenever they arrived. Shares are calculated from the published counts, which the ONS rounds and adjusts to protect privacy. Countries are the census's own 60-category grouping, with the UK's nations combined into "Born in the UK"; "Other …" rows are the census's own remainder groups. Rows are ordered by the share with good English. Each figure is one census in March 2021, during the pandemic, when some furloughed workers may have described themselves as not working. The figures are not adjusted for age, and earlier arrivals still living here in 2021 are those who stayed. Country of birth is not nationality, ethnicity or religion.
  series:
    - {key: english, label: "Good English, arrived before 1991"}
    - {key: women, label: "Women aged 16–64 in work"}
  items:
    - label: "Born in the UK"
      values: {english: null, women: 68.5}
      highlight: true
      detail: "Year of arrival applies only to people born abroad, so only the share of women in work is shown."
    - label: "All born abroad"
      values: {english: 92.7, women: 63.8}
      highlight: true
    - label: "China"
      values: {english: 65.2, women: 48.1}
    - label: "Bangladesh"
      values: {english: 75.4, women: 28.5}
    - label: "Turkey"
      values: {english: 75.4, women: 45.6}
    - label: "Pakistan"
      values: {english: 77.2, women: 30.9}
    - label: "Other South-East Asia"
      values: {english: 79.5, women: 58.4}
    - label: "Hong Kong"
      values: {english: 81.6, women: 56.7}
    - label: "India"
      values: {english: 83.7, women: 63.4}
    - label: "Afghanistan"
      values: {english: 86.1, women: 24.9}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Lithuania"
      values: {english: 88.8, women: 79.6}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Somalia"
      values: {english: 89.6, women: 42.3}
    - label: "Other Southern Asia"
      values: {english: 90.4, women: 68.3}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Portugal"
      values: {english: 92.2, women: 72.4}
    - label: "Africa, country not given"
      values: {english: 94.6, women: 56.1}
      detail: "Few women aged 16 to 64 were born here, so the share in work rests on few people."
    - label: "Other EU members that joined 2004–2007"
      values: {english: 94.8, women: 72.3}
    - label: "Italy"
      values: {english: 94.9, women: 71.9}
    - label: "Other Eastern Asia"
      values: {english: 95.2, women: 59}
    - label: "Central Asia"
      values: {english: 96, women: 61.2}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Other Oceania"
      values: {english: 96, women: 63.6}
    - label: "Romania"
      values: {english: 96, women: 74.8}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Poland"
      values: {english: 96.1, women: 79.9}
    - label: "Iraq"
      values: {english: 96.2, women: 29.9}
    - label: "Other Middle East"
      values: {english: 96.6, women: 38.7}
    - label: "Iran"
      values: {english: 96.7, women: 43.9}
    - label: "Kenya"
      values: {english: 96.7, women: 66.5}
    - label: "Croatia"
      values: {english: 96.8, women: 74}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Spain"
      values: {english: 96.8, women: 73.1}
    - label: "Other South and Eastern Africa"
      values: {english: 97.2, women: 61}
    - label: "North Africa"
      values: {english: 97.4, women: 36.7}
    - label: "Sri Lanka"
      values: {english: 97.5, women: 57.7}
    - label: "Malaysia"
      values: {english: 98.2, women: 64}
    - label: "South America"
      values: {english: 98.2, women: 69.6}
    - label: "Rest of Europe"
      values: {english: 98.4, women: 64.8}
    - label: "Other"
      values: {english: 98.5, women: 36.8}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "Other Central and Western Africa"
      values: {english: 98.5, women: 62.2}
    - label: "Philippines"
      values: {english: 99, women: 80.6}
    - label: "Other EU members of 2001"
      values: {english: 99.5, women: 69.2}
    - label: "Ghana"
      values: {english: 99.6, women: 71.6}
    - label: "Nigeria"
      values: {english: 99.6, women: 68.1}
    - label: "Singapore"
      values: {english: 99.6, women: 65}
    - label: "Central America"
      values: {english: 99.7, women: 60.5}
    - label: "South Africa"
      values: {english: 99.7, women: 77.5}
    - label: "France"
      values: {english: 99.8, women: 73.6}
    - label: "Zimbabwe"
      values: {english: 99.8, women: 75.5}
    - label: "Germany"
      values: {english: 99.9, women: 73.5}
    - label: "Ireland"
      values: {english: 99.9, women: 71.5}
    - label: "Jamaica"
      values: {english: 99.9, women: 68.2}
    - label: "New Zealand"
      values: {english: 99.9, women: 81}
    - label: "Other Caribbean"
      values: {english: 99.9, women: 64.8}
    - label: "Other North America"
      values: {english: 99.9, women: 57.3}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
    - label: "United States"
      values: {english: 99.9, women: 65.6}
    - label: "Australia"
      values: {english: 100, women: 80.3}
    - label: "Canada"
      values: {english: 100, women: 75.9}
    - label: "Other Australasia"
      values: {english: 100, women: 42.9}
      detail: "Few residents born here arrived before 1991, so the English share rests on few people."
observationMarks:
  english-lags-by-country: {rows: ["Bangladesh", "Pakistan", "Turkey", "China", "Iraq", "Iran", "Poland"]}
  measures-fall-on-many-countries: {rows: ["China", "Turkey", "Hong Kong", "India", "Afghanistan", "Iraq", "Iran", "Somalia", "Born in the UK"]}
  women-work-by-country: {rows: ["Afghanistan", "Bangladesh", "Iraq", "Pakistan", "Poland", "Philippines", "Australia", "Born in the UK"]}
  born-in-pakistan-bangladesh-mostly-muslim: {rows: ["Pakistan", "Bangladesh", "Iraq", "Afghanistan", "Turkey", "China"]}
  snapshot-not-cause: {whole: true}
---
## Observations {#integration-by-country-of-birth--observations-integration-by-country-of-birth}

### Thirty years on, English still differs widely by country of birth {#integration-by-country-of-birth--english-lags-by-country}

Of residents who came before 1991, about a third of those born in China, and about one in four born in Bangladesh, Pakistan or Turkey, could not speak English well or at all in 2021, against fewer than one in twenty-five born in Iraq, Iran or Poland, where English is not the main language, and almost no one born in Ireland, Nigeria or Jamaica. Across the ten largest countries of birth, the ONS finds that people who arrived longer ago more often have English as their main language. [1](#source-integration-by-country-of-birth-1) [2](#source-integration-by-country-of-birth-2)

### Women's work differs widely by country of birth {#integration-by-country-of-birth--women-work-by-country}

Fewer than a third of women aged 16 to 64 born in Afghanistan, Bangladesh, Iraq or Pakistan were in work in March 2021, against about four in five born in Poland, the Philippines or Australia, and about seven in ten born in the UK. [3](#source-integration-by-country-of-birth-3)

### English and women's work fall short for many countries, not only mainly Muslim ones {#integration-by-country-of-birth--measures-fall-on-many-countries}

Besides Bangladesh, Pakistan and Turkey, English lags most for earlier arrivals born in China, about a third of whom lack good English, and next for those born in Hong Kong or India, about one in six, against about one in fourteen of all who were born abroad and came before 1991. Fewer than half of working-age women born in Afghanistan, Bangladesh, Iraq or Pakistan, and in Somalia, Iran, Turkey or China, were in work, against about seven in ten women born in the UK. Of residents here born in China or Hong Kong, almost none are Muslim; of those born in India, about one in ten; and of those born in Iran, about one in three. [2](#source-integration-by-country-of-birth-2) [3](#source-integration-by-country-of-birth-3) [4](#source-integration-by-country-of-birth-4)

### Most residents born in Pakistan or Bangladesh are Muslim {#integration-by-country-of-birth--born-in-pakistan-bangladesh-mostly-muslim}

About nine in ten residents born in Pakistan or Bangladesh, whenever they arrived, gave their religion as Muslim in 2021, against about one in ten born in India or Nigeria. About four in five born in Iraq or Afghanistan were Muslim, about half of those born in Turkey, and almost none born in China. Country of birth is not religion, but for Pakistan and Bangladesh the two go closely together. [4](#source-integration-by-country-of-birth-4)

## Subtleties {#integration-by-country-of-birth--subtleties-integration-by-country-of-birth}

### One census, not a cause {#integration-by-country-of-birth--snapshot-not-cause}

These are people measured once, in March 2021, during the pandemic. They show how earlier arrivals from each country have fared, not why: age, the route people came by, the reasons they came and how long they have lived here all differ between countries, and the figures are not adjusted for any of them. Earlier arrivals still here in 2021 are those who stayed. The census does not record parents' country of birth, so it cannot show how their children fare. [2](#source-integration-by-country-of-birth-2) [3](#source-integration-by-country-of-birth-3)
