---
formerly: crime-terrorism-and-group-exploitation/conviction-rates-by-origin
sources:
  - newsam-ridgway-2024-asian-as-recorded-description
  - migration-observatory-2026-non-citizens-13-percent-of-convictions
  - migration-observatory-2026-conviction-rates-vary-by-nationality
  - migration-observatory-2026-naturalised-counted-as-british
  - telegraph-2026-afghans-seven-times-sex-crime-rate
  - telegraph-2026-economist-says-rate-uncertain
  - economist-2026-sex-offence-convictions-by-nationality
  - migration-observatory-2026-conviction-rate-comparison-method
  - migration-observatory-2026-non-citizens-overrepresented-drugs-fraud
  - ico-2026-moj-refused-convictions-by-nationality
  - london-loves-business-2026-moj-fights-foreign-crime-data-release
  - ons-2022-telford-ethnic-groups
figure:
  kind: estimateRange
  title: 'Conviction rates by nationality'
  subtitle: 'As a multiple of the British rate, England and Wales, 2010–2025'
  description: >-
    How often foreign nationals are cautioned or convicted, or are in prison, per head of population, as a multiple of the rate for British citizens: 1 is the British rate, 2 is twice it. Choose a comparison: sex offences adjusted for age and sex, or cautions and convictions or prison by type of offence, by year for sex offences, by region and by nationality. Lines show how far chance alone could move each rate.
  valueLabel: Conviction rate as a multiple of the British rate
  itemLabel: Group
  pointLabel: Rate multiple
  intervalLabel: Range from chance alone (95%)
  nullValue: 1
  nullLabel: British rate
  axis: log
  format: {unit: number, decimals: 2}
  switchGroups: true
  groupLabel: Compare
  sources: [5, 7, 8, 9]
  valuesFrom: >-
    The Migration Observatory's chart data files for Figures 1 and 4 of "Migrants and crime in the UK" (counts, populations and rates), and The Economist's chart "How disproportionate?" for the five sex-offence groups marked as read from it
  note: >-
    Sex offences adjusted for age and sex: The Economist's analysis of Ministry of Justice cautions and convictions by nationality, obtained by the Migration Observatory under freedom of information, against Census population estimates. Afghanistan's multiple is as The Telegraph reports it; the others are read from The Economist's chart, which is drawn on a log scale with confidence intervals not reproduced here, and are shown as hollow dots. The other comparisons are not adjusted for age or sex. Each type of offence and sex offences over time: the foreign-national share of cautions and convictions (Ministry of Justice FOI 250430068), against the foreign share of adults (Annual Population Survey to 2020, the Migration Observatory's estimate from 2021), as published in the Migration Observatory's Figure 1. The multiple is the foreign nationals' rate per head divided by British citizens' rate per head, which those two shares give without needing the total population. By region and by nationality: cautions and convictions in 2021 (Ministry of Justice FOI data provided to the Centre for Migration Control) per head of residents in the 2021 Census (bespoke table CT21_0461), divided by the British rate per head, as published with their counts in the Migration Observatory's Figure 4. Prison population: people in prison, by offence group and year (Migration Observatory Figure 1, at 30 June) or by nationality (Figure 4, 2021), against the same population. Range from chance alone: the rate multiplied and divided by e^(1.96/√n), where n is the number of foreign nationals' cautions and convictions, or prisoners, behind it, treating each as an independent event. It leaves out people counted more than once and errors in the population counts, so the real uncertainty is larger. Nationality is the one an offender gives; naturalised citizens count as British, people whose nationality was not recorded are left out, and one person cautioned or convicted more than once is counted each time.
  estimates:
    # generated from the Migration Observatory chart files and The Economist's chart; see the figure note
    - label: "Afghanistan"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: 7
      year: "2020–22"
      asPublished: "seven times"
      note: "The Economist's analysis, as reported by The Telegraph."
      sources: [5]
    - label: "Middle East and north Africa"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 3.5, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports \"three times\"."
      sources: [6, 7]
    - label: "Sub-Saharan Africa"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 2.5, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports \"two times\"."
      sources: [6, 7]
    - label: "Other Europe"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.6, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [7]
    - label: "South Asia"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.4, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [7]
    - label: "Americas and Caribbean"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.1, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [7]
    - label: "European Union"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 0.85, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports the EU group as \"less likely\" than Britons."
      sources: [6, 7]
    - label: "East Asia and Oceania"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 0.55, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports the East Asian group as \"less likely\" than Britons."
      sources: [6, 7]
    - label: "Minor motoring offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.38
      low: 1.36
      high: 1.41
      year: "2024"
      sources: [9]
    - label: "Drug offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.21
      low: 1.18
      high: 1.24
      year: "2024"
      sources: [9]
    - label: "Sexual offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.19
      low: 1.13
      high: 1.26
      year: "2024"
      sources: [9]
    - label: "Criminal damage and arson"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.11
      low: 0.99
      high: 1.25
      year: "2024"
      sources: [9]
    - label: "Fraud offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.06
      low: 0.96
      high: 1.18
      year: "2024"
      sources: [9]
    - label: "Possession of weapons"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 1.02
      low: 0.97
      high: 1.07
      year: "2024"
      sources: [9]
    - label: "All offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.98
      low: 0.98
      high: 0.99
      year: "2024"
      sources: [9]
    - label: "Theft offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.98
      low: 0.96
      high: 1.0
      year: "2024"
      sources: [9]
    - label: "Miscellaneous crimes against society"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.93
      low: 0.89
      high: 0.96
      year: "2024"
      sources: [9]
    - label: "Robbery"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.87
      low: 0.79
      high: 0.96
      year: "2024"
      sources: [9]
    - label: "Other minor offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.82
      low: 0.8
      high: 0.84
      year: "2024"
      sources: [9]
    - label: "Violence against the person"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.66
      low: 0.63
      high: 0.69
      year: "2024"
      sources: [9]
    - label: "Public order offences"
      group: "Each type of offence: cautions and convictions, 2024"
      estimate: 0.63
      low: 0.6
      high: 0.67
      year: "2024"
      sources: [9]
    - label: "Miscellaneous crimes against society"
      group: "Each type of offence: prison population, 2024"
      estimate: 1.86
      low: 1.74
      high: 1.99
      year: "2024"
      sources: [9]
    - label: "Drug offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 1.38
      low: 1.32
      high: 1.43
      year: "2024"
      sources: [9]
    - label: "Minor motoring offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 1.33
      low: 0.98
      high: 1.82
      year: "2024"
      sources: [9]
    - label: "Fraud offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 1.22
      low: 1.01
      high: 1.46
      year: "2024"
      sources: [9]
    - label: "All offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.86
      low: 0.84
      high: 0.87
      year: "2024"
      sources: [9]
    - label: "Possession of weapons"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.78
      low: 0.71
      high: 0.86
      year: "2024"
      sources: [9]
    - label: "Other minor offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.78
      low: 0.66
      high: 0.93
      year: "2024"
      sources: [9]
    - label: "Violence against the person"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.74
      low: 0.71
      high: 0.76
      year: "2024"
      sources: [9]
    - label: "Sexual offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.73
      low: 0.7
      high: 0.77
      year: "2024"
      sources: [9]
    - label: "Theft offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.66
      low: 0.62
      high: 0.71
      year: "2024"
      sources: [9]
    - label: "Public order offences"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.6
      low: 0.51
      high: 0.7
      year: "2024"
      sources: [9]
    - label: "Criminal damage and arson"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.53
      low: 0.43
      high: 0.65
      year: "2024"
      sources: [9]
    - label: "Robbery"
      group: "Each type of offence: prison population, 2024"
      estimate: 0.49
      low: 0.44
      high: 0.54
      year: "2024"
      sources: [9]
    - label: "2010"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.69
      low: 1.58
      high: 1.8
      year: "2010"
      sources: [9]
    - label: "2011"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.66
      low: 1.56
      high: 1.77
      year: "2011"
      sources: [9]
    - label: "2012"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.81
      low: 1.7
      high: 1.93
      year: "2012"
      sources: [9]
    - label: "2013"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.97
      low: 1.86
      high: 2.1
      year: "2013"
      sources: [9]
    - label: "2014"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.83
      low: 1.72
      high: 1.94
      year: "2014"
      sources: [9]
    - label: "2015"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.81
      low: 1.71
      high: 1.91
      year: "2015"
      sources: [9]
    - label: "2016"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.64
      low: 1.55
      high: 1.74
      year: "2016"
      sources: [9]
    - label: "2017"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.64
      low: 1.55
      high: 1.74
      year: "2017"
      sources: [9]
    - label: "2018"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.5
      low: 1.41
      high: 1.6
      year: "2018"
      sources: [9]
    - label: "2019"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.59
      low: 1.48
      high: 1.7
      year: "2019"
      sources: [9]
    - label: "2020"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.47
      low: 1.35
      high: 1.59
      year: "2020"
      sources: [9]
    - label: "2021"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.28
      low: 1.19
      high: 1.38
      year: "2021"
      sources: [9]
    - label: "2022"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.38
      low: 1.29
      high: 1.47
      year: "2022"
      sources: [9]
    - label: "2023"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.26
      low: 1.19
      high: 1.34
      year: "2023"
      sources: [9]
    - label: "2024"
      group: "Sex offences each year: cautions and convictions, 2010–2024"
      estimate: 1.19
      low: 1.13
      high: 1.26
      year: "2024"
      sources: [9]
    - label: "2015"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 1.14
      low: 1.08
      high: 1.21
      year: "2015"
      sources: [9]
    - label: "2016"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.98
      low: 0.92
      high: 1.03
      year: "2016"
      sources: [9]
    - label: "2017"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.93
      low: 0.88
      high: 0.98
      year: "2017"
      sources: [9]
    - label: "2018"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.94
      low: 0.89
      high: 0.99
      year: "2018"
      sources: [9]
    - label: "2019"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.9
      low: 0.85
      high: 0.95
      year: "2019"
      sources: [9]
    - label: "2020"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.91
      low: 0.86
      high: 0.96
      year: "2020"
      sources: [9]
    - label: "2021"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.85
      low: 0.8
      high: 0.9
      year: "2021"
      sources: [9]
    - label: "2022"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.81
      low: 0.76
      high: 0.85
      year: "2022"
      sources: [9]
    - label: "2023"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.74
      low: 0.7
      high: 0.77
      year: "2023"
      sources: [9]
    - label: "2024"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.73
      low: 0.7
      high: 0.77
      year: "2024"
      sources: [9]
    - label: "2025"
      group: "Sex offences each year: prison population, 2015–2025"
      estimate: 0.76
      low: 0.73
      high: 0.8
      year: "2025"
      sources: [9]
    - label: "Other Europe"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 3.81
      low: 3.68
      high: 3.94
      year: "2021"
      sources: [8]
    - label: "North Africa"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 2.98
      low: 2.79
      high: 3.18
      year: "2021"
      sources: [8]
    - label: "Middle East"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 2.93
      low: 2.79
      high: 3.09
      year: "2021"
      sources: [8]
    - label: "Sub-Saharan Africa"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 2.05
      low: 1.99
      high: 2.12
      year: "2021"
      sources: [8]
    - label: "Central and South America"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 1.76
      low: 1.67
      high: 1.86
      year: "2021"
      sources: [8]
    - label: "Other"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 1.75
      low: 1.6
      high: 1.9
      year: "2021"
      sources: [8]
    - label: "EU2"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 1.7
      low: 1.66
      high: 1.74
      year: "2021"
      sources: [8]
    - label: "EU8"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 1.49
      low: 1.46
      high: 1.52
      year: "2021"
      sources: [8]
    - label: "All foreign citizens"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 1.14
      low: 1.13
      high: 1.15
      year: "2021"
      sources: [8]
    - label: "South Asia"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.62
      low: 0.59
      high: 0.65
      year: "2021"
      sources: [8]
    - label: "EU14"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.53
      low: 0.52
      high: 0.55
      year: "2021"
      sources: [8]
    - label: "South East Asia"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.48
      low: 0.43
      high: 0.53
      year: "2021"
      sources: [8]
    - label: "Oceania"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.29
      low: 0.24
      high: 0.34
      year: "2021"
      sources: [8]
    - label: "North America"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.27
      low: 0.24
      high: 0.31
      year: "2021"
      sources: [8]
    - label: "East Asia"
      group: "By region of nationality: cautions and convictions, 2021"
      estimate: 0.18
      low: 0.15
      high: 0.21
      year: "2021"
      sources: [8]
    - label: "Other Europe"
      group: "By region of nationality: prison population, 2021"
      estimate: 7.09
      low: 6.76
      high: 7.43
      year: "2021"
      sources: [8]
    - label: "Middle East"
      group: "By region of nationality: prison population, 2021"
      estimate: 3.56
      low: 3.25
      high: 3.89
      year: "2021"
      sources: [8]
    - label: "North Africa"
      group: "By region of nationality: prison population, 2021"
      estimate: 3.38
      low: 3.0
      high: 3.8
      year: "2021"
      sources: [8]
    - label: "Central and South America"
      group: "By region of nationality: prison population, 2021"
      estimate: 3.37
      low: 3.12
      high: 3.63
      year: "2021"
      sources: [8]
    - label: "Sub-Saharan Africa"
      group: "By region of nationality: prison population, 2021"
      estimate: 2.66
      low: 2.52
      high: 2.81
      year: "2021"
      sources: [8]
    - label: "Other"
      group: "By region of nationality: prison population, 2021"
      estimate: 2.07
      low: 1.78
      high: 2.41
      year: "2021"
      sources: [8]
    - label: "South East Asia"
      group: "By region of nationality: prison population, 2021"
      estimate: 1.46
      low: 1.3
      high: 1.64
      year: "2021"
      sources: [8]
    - label: "All foreign citizens"
      group: "By region of nationality: prison population, 2021"
      estimate: 1.18
      low: 1.16
      high: 1.2
      year: "2021"
      sources: [8]
    - label: "EU8"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.97
      low: 0.93
      high: 1.02
      year: "2021"
      sources: [8]
    - label: "EU2"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.86
      low: 0.81
      high: 0.92
      year: "2021"
      sources: [8]
    - label: "South Asia"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.65
      low: 0.61
      high: 0.71
      year: "2021"
      sources: [8]
    - label: "EU14"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.6
      low: 0.57
      high: 0.63
      year: "2021"
      sources: [8]
    - label: "East Asia"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.33
      low: 0.27
      high: 0.41
      year: "2021"
      sources: [8]
    - label: "North America"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.29
      low: 0.23
      high: 0.37
      year: "2021"
      sources: [8]
    - label: "Oceania"
      group: "By region of nationality: prison population, 2021"
      estimate: 0.21
      low: 0.14
      high: 0.31
      year: "2021"
      sources: [8]
    - label: "Albania"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 13.2
      low: 12.7
      high: 13.8
      year: "2021"
      sources: [8]
    - label: "Iraq"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 6.48
      low: 5.96
      high: 7.04
      year: "2021"
      sources: [8]
    - label: "Afghanistan"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 4.16
      low: 3.78
      high: 4.58
      year: "2021"
      sources: [8]
    - label: "Iran"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 3.97
      low: 3.65
      high: 4.31
      year: "2021"
      sources: [8]
    - label: "Jamaica"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 3.42
      low: 3.15
      high: 3.71
      year: "2021"
      sources: [8]
    - label: "Zimbabwe"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 3.27
      low: 3.01
      high: 3.54
      year: "2021"
      sources: [8]
    - label: "Lithuania"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 2.36
      low: 2.26
      high: 2.46
      year: "2021"
      sources: [8]
    - label: "Latvia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 2.06
      low: 1.93
      high: 2.2
      year: "2021"
      sources: [8]
    - label: "Czechia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.94
      low: 1.77
      high: 2.13
      year: "2021"
      sources: [8]
    - label: "Romania"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.88
      low: 1.83
      high: 1.94
      year: "2021"
      sources: [8]
    - label: "Slovakia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.73
      low: 1.6
      high: 1.88
      year: "2021"
      sources: [8]
    - label: "Turkey"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.47
      low: 1.32
      high: 1.63
      year: "2021"
      sources: [8]
    - label: "Sri Lanka"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.39
      low: 1.24
      high: 1.56
      year: "2021"
      sources: [8]
    - label: "Syria"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.35
      low: 1.1
      high: 1.66
      year: "2021"
      sources: [8]
    - label: "Poland"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.31
      low: 1.27
      high: 1.34
      year: "2021"
      sources: [8]
    - label: "Russia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.17
      low: 0.99
      high: 1.39
      year: "2021"
      sources: [8]
    - label: "All foreign citizens"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.14
      low: 1.13
      high: 1.15
      year: "2021"
      sources: [8]
    - label: "South Africa"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.09
      low: 0.97
      high: 1.23
      year: "2021"
      sources: [8]
    - label: "Brazil"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.08
      low: 0.96
      high: 1.21
      year: "2021"
      sources: [8]
    - label: "Nigeria"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 1.0
      low: 0.92
      high: 1.08
      year: "2021"
      sources: [8]
    - label: "Bulgaria"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.98
      low: 0.91
      high: 1.06
      year: "2021"
      sources: [8]
    - label: "Ghana"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.91
      low: 0.81
      high: 1.03
      year: "2021"
      sources: [8]
    - label: "Bangladesh"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.91
      low: 0.81
      high: 1.01
      year: "2021"
      sources: [8]
    - label: "Pakistan"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.81
      low: 0.75
      high: 0.87
      year: "2021"
      sources: [8]
    - label: "Portugal"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.78
      low: 0.74
      high: 0.83
      year: "2021"
      sources: [8]
    - label: "Ireland"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.78
      low: 0.74
      high: 0.82
      year: "2021"
      sources: [8]
    - label: "Netherlands"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.65
      low: 0.58
      high: 0.72
      year: "2021"
      sources: [8]
    - label: "Hungary"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.61
      low: 0.55
      high: 0.68
      year: "2021"
      sources: [8]
    - label: "Cyprus"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.57
      low: 0.44
      high: 0.75
      year: "2021"
      sources: [8]
    - label: "Belgium"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.5
      low: 0.39
      high: 0.63
      year: "2021"
      sources: [8]
    - label: "India"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.44
      low: 0.41
      high: 0.47
      year: "2021"
      sources: [8]
    - label: "Sweden"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.42
      low: 0.34
      high: 0.52
      year: "2021"
      sources: [8]
    - label: "Greece"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.42
      low: 0.36
      high: 0.48
      year: "2021"
      sources: [8]
    - label: "Denmark"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.4
      low: 0.3
      high: 0.53
      year: "2021"
      sources: [8]
    - label: "France"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.39
      low: 0.34
      high: 0.43
      year: "2021"
      sources: [8]
    - label: "Germany"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.36
      low: 0.32
      high: 0.41
      year: "2021"
      sources: [8]
    - label: "Italy"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.35
      low: 0.32
      high: 0.38
      year: "2021"
      sources: [8]
    - label: "Norway"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.34
      low: 0.24
      high: 0.48
      year: "2021"
      sources: [8]
    - label: "Spain"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.34
      low: 0.31
      high: 0.38
      year: "2021"
      sources: [8]
    - label: "Austria"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.32
      low: 0.22
      high: 0.46
      year: "2021"
      sources: [8]
    - label: "United States"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.3
      low: 0.26
      high: 0.35
      year: "2021"
      sources: [8]
    - label: "New Zealand"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.27
      low: 0.2
      high: 0.39
      year: "2021"
      sources: [8]
    - label: "Nepal"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.27
      low: 0.22
      high: 0.34
      year: "2021"
      sources: [8]
    - label: "Philippines"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.26
      low: 0.21
      high: 0.32
      year: "2021"
      sources: [8]
    - label: "Thailand"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.25
      low: 0.17
      high: 0.38
      year: "2021"
      sources: [8]
    - label: "China"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.24
      low: 0.2
      high: 0.28
      year: "2021"
      sources: [8]
    - label: "Canada"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.18
      low: 0.13
      high: 0.25
      year: "2021"
      sources: [8]
    - label: "Australia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.16
      low: 0.12
      high: 0.21
      year: "2021"
      sources: [8]
    - label: "Malaysia"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.11
      low: 0.067
      high: 0.16
      year: "2021"
      sources: [8]
    - label: "Japan"
      group: "50 largest nationalities: cautions and convictions, 2021"
      estimate: 0.041
      low: 0.019
      high: 0.092
      year: "2021"
      sources: [8]
    - label: "Albania"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 30.9
      low: 29.4
      high: 32.5
      year: "2021"
      sources: [8]
    - label: "Jamaica"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 8.71
      low: 7.9
      high: 9.6
      year: "2021"
      sources: [8]
    - label: "Iraq"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 7.71
      low: 6.66
      high: 8.92
      year: "2021"
      sources: [8]
    - label: "Afghanistan"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 4.92
      low: 4.16
      high: 5.83
      year: "2021"
      sources: [8]
    - label: "Iran"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 4.86
      low: 4.21
      high: 5.61
      year: "2021"
      sources: [8]
    - label: "Zimbabwe"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 3.43
      low: 2.95
      high: 3.99
      year: "2021"
      sources: [8]
    - label: "Syria"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 2.41
      low: 1.8
      high: 3.22
      year: "2021"
      sources: [8]
    - label: "Lithuania"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.65
      low: 1.5
      high: 1.82
      year: "2021"
      sources: [8]
    - label: "Bangladesh"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.28
      low: 1.07
      high: 1.53
      year: "2021"
      sources: [8]
    - label: "Russia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.26
      low: 0.92
      high: 1.73
      year: "2021"
      sources: [8]
    - label: "Nigeria"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.21
      low: 1.05
      high: 1.39
      year: "2021"
      sources: [8]
    - label: "Netherlands"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.2
      low: 1.03
      high: 1.4
      year: "2021"
      sources: [8]
    - label: "Turkey"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.19
      low: 0.96
      high: 1.49
      year: "2021"
      sources: [8]
    - label: "All foreign citizens"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.18
      low: 1.16
      high: 1.2
      year: "2021"
      sources: [8]
    - label: "Ireland"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.12
      low: 1.04
      high: 1.22
      year: "2021"
      sources: [8]
    - label: "Pakistan"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.11
      low: 0.99
      high: 1.25
      year: "2021"
      sources: [8]
    - label: "Czechia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.1
      low: 0.87
      high: 1.4
      year: "2021"
      sources: [8]
    - label: "South Africa"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.05
      low: 0.84
      high: 1.32
      year: "2021"
      sources: [8]
    - label: "Slovakia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.04
      low: 0.85
      high: 1.26
      year: "2021"
      sources: [8]
    - label: "Latvia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.03
      low: 0.86
      high: 1.22
      year: "2021"
      sources: [8]
    - label: "Brazil"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 1.01
      low: 0.81
      high: 1.26
      year: "2021"
      sources: [8]
    - label: "Ghana"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.98
      low: 0.78
      high: 1.24
      year: "2021"
      sources: [8]
    - label: "Romania"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.97
      low: 0.9
      high: 1.04
      year: "2021"
      sources: [8]
    - label: "Sri Lanka"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.93
      low: 0.71
      high: 1.22
      year: "2021"
      sources: [8]
    - label: "Poland"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.85
      low: 0.8
      high: 0.91
      year: "2021"
      sources: [8]
    - label: "Portugal"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.65
      low: 0.57
      high: 0.73
      year: "2021"
      sources: [8]
    - label: "Sweden"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.61
      low: 0.44
      high: 0.84
      year: "2021"
      sources: [8]
    - label: "Belgium"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.58
      low: 0.38
      high: 0.89
      year: "2021"
      sources: [8]
    - label: "Hungary"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.58
      low: 0.46
      high: 0.71
      year: "2021"
      sources: [8]
    - label: "Denmark"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.53
      low: 0.33
      high: 0.85
      year: "2021"
      sources: [8]
    - label: "China"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.48
      low: 0.39
      high: 0.6
      year: "2021"
      sources: [8]
    - label: "Bulgaria"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.45
      low: 0.37
      high: 0.56
      year: "2021"
      sources: [8]
    - label: "Norway"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.44
      low: 0.25
      high: 0.78
      year: "2021"
      sources: [8]
    - label: "France"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.44
      low: 0.36
      high: 0.54
      year: "2021"
      sources: [8]
    - label: "Cyprus"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.44
      low: 0.24
      high: 0.79
      year: "2021"
      sources: [8]
    - label: "Thailand"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.43
      low: 0.24
      high: 0.77
      year: "2021"
      sources: [8]
    - label: "Greece"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.4
      low: 0.31
      high: 0.53
      year: "2021"
      sources: [8]
    - label: "Germany"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.37
      low: 0.28
      high: 0.47
      year: "2021"
      sources: [8]
    - label: "India"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.36
      low: 0.31
      high: 0.41
      year: "2021"
      sources: [8]
    - label: "United States"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.34
      low: 0.26
      high: 0.44
      year: "2021"
      sources: [8]
    - label: "Malaysia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.28
      low: 0.17
      high: 0.48
      year: "2021"
      sources: [8]
    - label: "Spain"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.27
      low: 0.22
      high: 0.34
      year: "2021"
      sources: [8]
    - label: "Italy"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.25
      low: 0.21
      high: 0.3
      year: "2021"
      sources: [8]
    - label: "Austria"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.25
      low: 0.11
      high: 0.56
      year: "2021"
      sources: [8]
    - label: "Nepal"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.2
      low: 0.12
      high: 0.34
      year: "2021"
      sources: [8]
    - label: "New Zealand"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.18
      low: 0.082
      high: 0.41
      year: "2021"
      sources: [8]
    - label: "Philippines"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.18
      low: 0.11
      high: 0.3
      year: "2021"
      sources: [8]
    - label: "Canada"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.15
      low: 0.077
      high: 0.31
      year: "2021"
      sources: [8]
    - label: "Australia"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.13
      low: 0.07
      high: 0.24
      year: "2021"
      sources: [8]
    - label: "Japan"
      group: "50 largest nationalities: prison population, 2021"
      estimate: 0.051
      low: 0.013
      high: 0.2
      year: "2021"
      sources: [8]
observationMarks:
  rates-vary-by-nationality: {rows: ["Albania", "Iraq", "Afghanistan", "Iran", "Jamaica", "Zimbabwe", "Bangladesh", "Pakistan", "India", "China"]}
  afghan-sex-offence-rate: {rows: ["Afghanistan", "Middle East and north Africa", "Sub-Saharan Africa", "European Union", "East Asia and Oceania"]}
  offence-types-differ: {rows: ["Drug offences", "Sexual offences", "Violence against the person", "Public order offences", "All offences"]}
  sex-offence-gap-narrowed: {rows: ["2012", "2013", "2014", "2015", "2024"]}
  only-sex-offence-figures-adjust-for-age: {whole: true}
  nationality-not-heritage-or-status: {whole: true}
  convicted-often-imprisoned-at-british-rate: {rows: ["Latvia", "Czechia", "Slovakia", "Romania", "Albania"]}
  ranges-show-chance-alone: {rows: ["Japan", "Malaysia", "Thailand", "Austria", "Albania", "Lithuania", "Poland", "Romania"]}
  detailed-figures-withheld: {rows: ["Sexual offences", "Violence against the person", "Drug offences"]}
derivedFigures:
  - method: ratio-percent
    figure: 1.8%
    numerator: 3368
    denominator: 185543
    decimals: 1
---
## Observations {#conviction-rates-by-origin--observations-conviction-rates-by-origin}

### Adjusted for age and sex, Afghans were cautioned or convicted of sex offences at seven times the British rate {#conviction-rates-by-origin--afghan-sex-offence-rate}

In 2020–22, after adjusting for age and sex, Afghan nationals were cautioned or convicted of sex offences at seven times the rate of British citizens, people from the Middle East and north Africa at about three times and sub-Saharan Africans at about twice; EU and East Asian nationals were below the British rate. [5](#source-conviction-rates-by-origin-5) [6](#source-conviction-rates-by-origin-6) The Economist called its figure "still uncertain", saying it "may be skewed by a few serial offenders" and by reporting and detection rates. [6](#source-conviction-rates-by-origin-6)

### Rates vary widely by nationality {#conviction-rates-by-origin--rates-vary-by-nationality}

Per head of population in 2021, Albanian citizens were cautioned or convicted at 13 times the British rate, Iraqis at 6.5 times, Afghans at 4.2 times, Iranians at 4.0 times, Jamaicans at 3.4 times and Zimbabweans at 3.3 times; Bangladeshi citizens were at 0.91 times, Pakistani citizens were at 0.81 times, Indians at 0.44 and Chinese at 0.24. [8](#source-conviction-rates-by-origin-8) The Migration Observatory says Albania's population is probably undercounted, so its true rate may be "substantially lower". [8](#source-conviction-rates-by-origin-8) Among the 50 largest nationalities, Albanians, Iraqis and Afghans were over-represented in convictions and Indians, Pakistanis, French and Chinese under-represented. [3](#source-conviction-rates-by-origin-3)

### Drug and sex offences run above the British rate, violence and public order below {#conviction-rates-by-origin--offence-types-differ}

Per head of population, foreign nationals were cautioned or convicted for drug offences and for sex offences at about 1.2 times the British rate in 2024, and for violence against the person and public-order offences at about two-thirds of it. Across all offences the two rates were about equal. [9](#source-conviction-rates-by-origin-9)

### The sex-offence gap has narrowed since the mid-2010s {#conviction-rates-by-origin--sex-offence-gap-narrowed}

Foreign nationals' rate of sex-offence cautions and convictions was 1.8 to 2.0 times the British rate from 2012 to 2015, and 1.2 times in 2024. Their share of these convictions stayed about the same while their share of the adult population grew by about half. [9](#source-conviction-rates-by-origin-9)

### Several EU nationalities are convicted often but imprisoned at about the British rate {#conviction-rates-by-origin--convicted-often-imprisoned-at-british-rate}

In 2021 Latvian, Czech, Slovak and Romanian citizens were cautioned or convicted at about twice the British rate per head, but were in prison at about the British rate; Albanians were in prison at 31 times it. [8](#source-conviction-rates-by-origin-8) One possible reason is a larger share of minor offences, which seldom lead to prison; the published data do not break these nationalities' convictions down by offence.

## Subtleties {#conviction-rates-by-origin--subtleties-conviction-rates-by-origin}

### The lines show chance alone {#conviction-rates-by-origin--ranges-show-chance-alone}

Each line shows how far chance alone could move a rate, given how many convictions or prisoners it rests on. The rates for Japan, Malaysia, Thailand and Austria rest on fewer than 30 convictions each and are rough; those for Albania, Lithuania, Poland and Romania rest on thousands. [8](#source-conviction-rates-by-origin-8) The lines leave out people convicted more than once and errors in the population counts, so the real uncertainty is larger; The Economist warns its sex-offence figure "may be skewed by a few serial offenders". [6](#source-conviction-rates-by-origin-6)


### Only The Economist's figures adjust for age {#conviction-rates-by-origin--only-sex-offence-figures-adjust-for-age}

Non-citizens are younger on average than British citizens, and the Migration Observatory says their share of convictions is lower once age is taken into account. [2](#source-conviction-rates-by-origin-2) So the multiples for each type of offence, each year and each nationality overstate the gap; The Economist's adjust for age and sex but cover sex offences only.

### Nationality is not heritage or immigration status {#conviction-rates-by-origin--nationality-not-heritage-or-status}

These are nationality figures: naturalised citizens count as British and country of birth is not recorded, so they say nothing about British-born people of any ethnicity. [4](#source-conviction-rates-by-origin-4) [8](#source-conviction-rates-by-origin-8) Pakistani citizens' rate, below the British one, likewise says nothing about the offenders of Pakistani heritage described in the inquiries above, which record heritage, not nationality. [1](#source-conviction-rates-by-origin-1) No published data say whether an offender had claimed asylum or held any other immigration status. [8](#source-conviction-rates-by-origin-8)

### The detailed figures are withheld, and the Ministry is appealing an order to publish them {#conviction-rates-by-origin--detailed-figures-withheld}

The Ministry of Justice refused a request for convictions by nationality and offence group; in June 2026 the Information Commissioner ruled that it must release them, withholding only counts under five. [10](#source-conviction-rates-by-origin-10) The Ministry has appealed the ruling to a tribunal; it says it already publishes a "range of statistical breakdowns" on foreign offenders. [11](#source-conviction-rates-by-origin-11)
