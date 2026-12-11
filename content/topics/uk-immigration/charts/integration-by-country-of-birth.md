---
sources:
  - ons-2023-english-proficiency-by-country-of-birth
  - ons-2023-non-eu-born-more-often-uk-only-identity
  - ons-census-2021-country-of-birth-by-english-proficiency
  - ons-census-2021-country-of-birth-by-national-identity
  - ons-census-2021-country-of-birth-by-economic-activity
  - ons-census-2021-country-of-birth-by-religion
figure:
  kind: barChart
  title: 'Integration by country of birth'
  subtitle: 'England and Wales, Census 2021, every country of birth the census groups by'
  description: "For each country of birth in the census's 60-category grouping: the share of residents who came before 1991 who have good English, the share of women aged 16 to 64 who were in work, and the share of residents who came before 1991 who gave a UK national identity, alone or with another."
  valueLabel: "Share (%)"
  categoryLabel: "Country of birth"
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: none
  sources: [3, 4, 5]
  valuesFrom: >-
    Census 2021 custom datasets for all usual residents in England and Wales, built with the ONS "Create a custom dataset" service: country of birth (60 categories) by English proficiency (4 categories) by year of arrival (6 categories); by national identity (4 categories) by year of arrival; and by economic activity status (4 categories) by sex by age (3 categories)
  note: >-
    Good English: main language is English (English or Welsh in Wales), or can speak English very well or well, the measure the ONS calls high English proficiency; the rest cannot speak English well or at all. In work: economically active and in employment, including full-time students in work, as a share of all women aged 16 to 64, whenever they arrived. UK identity: gave at least one UK national identity (British, English, Welsh, Scottish, Northern Irish or Cornish), alone or alongside a non-UK one; the census lets people tick more than one. Shares are calculated from the published counts, which the ONS rounds and adjusts to protect privacy. Countries are the census's own 60-category grouping, with the UK's nations combined into "Born in the UK"; "Other …" rows are the census's own remainder groups. Rows are ordered by the share with good English. Each figure is one census in March 2021, during the pandemic, when some furloughed workers may have described themselves as not working. The figures are not adjusted for age, and earlier arrivals still living here in 2021 are those who stayed. Country of birth is not nationality, ethnicity or religion.
  series:
    - {key: english, label: "Good English, arrived before 1991"}
    - {key: women, label: "Women aged 16–64 in work"}
    - {key: identity, label: "A UK identity, arrived before 1991"}
  items:
    - label: "Born in the UK"
      values: {english: null, women: 68.5, identity: null}
      highlight: true
      detail: "Year of arrival applies only to people born abroad, so only the share of women in work is shown."
    - label: "All born abroad"
      values: {english: 92.7, women: 63.8, identity: 82.1}
      highlight: true
    - label: "China"
      values: {english: 65.2, women: 48.1, identity: 89}
    - label: "Bangladesh"
      values: {english: 75.4, women: 28.5, identity: 95}
    - label: "Turkey"
      values: {english: 75.4, women: 45.6, identity: 82.6}
    - label: "Pakistan"
      values: {english: 77.2, women: 30.9, identity: 95}
    - label: "Other South-East Asia"
      values: {english: 79.5, women: 58.4, identity: 88.6}
    - label: "Hong Kong"
      values: {english: 81.6, women: 56.7, identity: 93.9}
    - label: "India"
      values: {english: 83.7, women: 63.4, identity: 89.5}
    - label: "Afghanistan"
      values: {english: 86.1, women: 24.9, identity: 89.4}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Lithuania"
      values: {english: 88.8, women: 79.6, identity: 62.4}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Somalia"
      values: {english: 89.6, women: 42.3, identity: 91.2}
    - label: "Other Southern Asia"
      values: {english: 90.4, women: 68.3, identity: 78.9}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Portugal"
      values: {english: 92.2, women: 72.4, identity: 35}
    - label: "Africa, country not given"
      values: {english: 94.6, women: 56.1, identity: 94.7}
      detail: "Few women aged 16 to 64 were born here, so the share in work rests on few people."
    - label: "Other EU members that joined 2004–2007"
      values: {english: 94.8, women: 72.3, identity: 88.2}
    - label: "Italy"
      values: {english: 94.9, women: 71.9, identity: 39.7}
    - label: "Other Eastern Asia"
      values: {english: 95.2, women: 59, identity: 58.3}
    - label: "Central Asia"
      values: {english: 96, women: 61.2, identity: 76.7}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Other Oceania"
      values: {english: 96, women: 63.6, identity: 92.9}
    - label: "Romania"
      values: {english: 96, women: 74.8, identity: 80.1}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Poland"
      values: {english: 96.1, women: 79.9, identity: 78.8}
    - label: "Iraq"
      values: {english: 96.2, women: 29.9, identity: 93.4}
    - label: "Other Middle East"
      values: {english: 96.6, women: 38.7, identity: 93.5}
    - label: "Iran"
      values: {english: 96.7, women: 43.9, identity: 90.7}
    - label: "Kenya"
      values: {english: 96.7, women: 66.5, identity: 96.4}
    - label: "Croatia"
      values: {english: 96.8, women: 74, identity: 83.2}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Spain"
      values: {english: 96.8, women: 73.1, identity: 44.5}
    - label: "Other South and Eastern Africa"
      values: {english: 97.2, women: 61, identity: 94.2}
    - label: "North Africa"
      values: {english: 97.4, women: 36.7, identity: 90.3}
    - label: "Sri Lanka"
      values: {english: 97.5, women: 57.7, identity: 88.4}
    - label: "Malaysia"
      values: {english: 98.2, women: 64, identity: 82.9}
    - label: "South America"
      values: {english: 98.2, women: 69.6, identity: 86.9}
    - label: "Rest of Europe"
      values: {english: 98.4, women: 64.8, identity: 80}
    - label: "Other"
      values: {english: 98.5, women: 36.8, identity: 97.1}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "Other Central and Western Africa"
      values: {english: 98.5, women: 62.2, identity: 87}
    - label: "Philippines"
      values: {english: 99, women: 80.6, identity: 81.6}
    - label: "Other EU members of 2001"
      values: {english: 99.5, women: 69.2, identity: 66.9}
    - label: "Ghana"
      values: {english: 99.6, women: 71.6, identity: 87.3}
    - label: "Nigeria"
      values: {english: 99.6, women: 68.1, identity: 89.9}
    - label: "Singapore"
      values: {english: 99.6, women: 65, identity: 94.8}
    - label: "Central America"
      values: {english: 99.7, women: 60.5, identity: 86.4}
    - label: "South Africa"
      values: {english: 99.7, women: 77.5, identity: 93.9}
    - label: "France"
      values: {english: 99.8, women: 73.6, identity: 53.2}
    - label: "Zimbabwe"
      values: {english: 99.8, women: 75.5, identity: 92.8}
    - label: "Germany"
      values: {english: 99.9, women: 73.5, identity: 90.5}
    - label: "Ireland"
      values: {english: 99.9, women: 71.5, identity: 39.4}
    - label: "Jamaica"
      values: {english: 99.9, women: 68.2, identity: 88.9}
    - label: "New Zealand"
      values: {english: 99.9, women: 81, identity: 76.8}
    - label: "Other Caribbean"
      values: {english: 99.9, women: 64.8, identity: 90}
    - label: "Other North America"
      values: {english: 99.9, women: 57.3, identity: 95.1}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
    - label: "United States"
      values: {english: 99.9, women: 65.6, identity: 74}
    - label: "Australia"
      values: {english: 100, women: 80.3, identity: 82.9}
    - label: "Canada"
      values: {english: 100, women: 75.9, identity: 86.8}
    - label: "Other Australasia"
      values: {english: 100, women: 42.9, identity: 78.9}
      detail: "Few residents born here arrived before 1991, so the English and identity shares rest on few people."
observationMarks:
  english-lags-by-country: {rows: ["Bangladesh", "Pakistan", "Turkey", "China", "Ireland", "Nigeria", "Jamaica"]}
  women-work-by-country: {rows: ["Afghanistan", "Bangladesh", "Iraq", "Pakistan", "Poland", "Philippines", "Australia", "Born in the UK"]}
  identity-by-country: {rows: ["Pakistan", "Bangladesh", "Ireland", "Italy"]}
  born-in-pakistan-bangladesh-mostly-muslim: {rows: ["Pakistan", "Bangladesh"]}
  snapshot-not-cause: {whole: true}
---
## Observations {#integration-by-country-of-birth--observations-integration-by-country-of-birth}

### Thirty years on, English still differs widely by country of birth {#integration-by-country-of-birth--english-lags-by-country}

Of residents who came before 1991, about a third of those born in China, and about one in four born in Bangladesh, Pakistan or Turkey, could not speak English well or at all in 2021. Almost everyone born in Ireland, Nigeria or Jamaica had good English. Across the ten largest countries of birth, the ONS finds that people who arrived longer ago more often have English as their main language. [1](#source-integration-by-country-of-birth-1) [3](#source-integration-by-country-of-birth-3)

### Women's work differs widely by country of birth {#integration-by-country-of-birth--women-work-by-country}

Fewer than a third of women aged 16 to 64 born in Afghanistan, Bangladesh, Iraq or Pakistan were in work in March 2021, against about four in five born in Poland, the Philippines or Australia, and about seven in ten born in the UK. [5](#source-integration-by-country-of-birth-5)

### On national identity the order reverses {#integration-by-country-of-birth--identity-by-country}

Of residents who came before 1991, about 95 in 100 born in Pakistan or Bangladesh gave a UK national identity, alone or with another, against about two in five born in Ireland or Italy. Counting only those who gave a UK identity and no other changes little: about nine in ten against about a third. The ONS finds that residents born outside the EU more often give a UK-only identity than those born in the EU. [2](#source-integration-by-country-of-birth-2) [4](#source-integration-by-country-of-birth-4)

### Most residents born in Pakistan or Bangladesh are Muslim {#integration-by-country-of-birth--born-in-pakistan-bangladesh-mostly-muslim}

About nine in ten residents born in Pakistan or Bangladesh, whenever they arrived, gave their religion as Muslim in 2021, against about one in ten born in India or Nigeria. Country of birth is not religion, but here the two go closely together. [6](#source-integration-by-country-of-birth-6)

## Subtleties {#integration-by-country-of-birth--subtleties-integration-by-country-of-birth}

### One census, not a cause {#integration-by-country-of-birth--snapshot-not-cause}

These are people measured once, in March 2021, during the pandemic. They show how earlier arrivals from each country have fared, not why: age, the route people came by, the reasons they came and how long they have lived here all differ between countries, and the figures are not adjusted for any of them. Earlier arrivals still here in 2021 are those who stayed. The census does not record parents' country of birth, so it cannot show how their children fare. [3](#source-integration-by-country-of-birth-3) [5](#source-integration-by-country-of-birth-5)
