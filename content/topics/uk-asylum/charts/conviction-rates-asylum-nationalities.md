---
formerly: offending-by-nationality/conviction-rates-asylum-nationalities
sources:
  - telegraph-2026-afghans-seven-times-sex-crime-rate
  - telegraph-2026-sex-crime-figure-uncertain
  - economist-2026-sex-offence-conviction-rates-by-nationality
  - migration-observatory-2026-conviction-rates-hard-to-compare
  - migration-observatory-2026-no-data-offender-status
  - ico-2026-convictions-by-nationality-request
  - london-loves-business-2026-moj-fights-crime-data-release
  - migration-observatory-2026-naturalised-counted-british
figure:
  kind: estimateRange
  title: 'Conviction rates for nationalities that claim asylum'
  subtitle: 'As a multiple of the British rate, England and Wales, 2020–22 and 2021'
  description: >-
    How often people of nationalities that make up many asylum claims are cautioned or convicted, per head of population, as a multiple of the rate for British citizens: 1 is the British rate. Choose sex offences adjusted for age and sex, or all offences or prison, not adjusted.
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
  sources: [1, 3, 4]
  valuesFrom: >-
    The Migration Observatory's chart data file for Figure 4 of "Migrants and crime in the UK", and The Economist's chart "How disproportionate?" for the sex-offence groups marked as read from it
  note: >-
    Sex offences: The Economist's analysis of Ministry of Justice cautions and convictions by nationality, adjusted for age and sex. Afghanistan's multiple is as The Telegraph reports it; the others are read from The Economist's chart and shown as hollow dots. All offences: cautions and convictions in 2021 per head of residents in the 2021 Census, divided by the British rate per head, as published in the Migration Observatory's Figure 4, with people in prison in 2021 per head on the same basis; not adjusted for age or sex. Range from chance alone: the rate multiplied and divided by e^(1.96/√n), where n is the number of cautions and convictions, or prisoners, behind it; it leaves out people counted more than once and errors in the population counts. The same data, with every type of offence and the 50 largest nationalities, is in the UK immigration topic. Nationality is the one an offender gives; naturalised citizens count as British.
  estimates:
    - label: "Afghanistan"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: 7
      year: "2020–22"
      asPublished: "seven times"
      note: "The Economist's analysis, as reported by The Telegraph."
      sources: [1]
    - label: "Middle East and north Africa"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 3.5, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports \"three times\"."
      sources: [2, 3]
    - label: "Sub-Saharan Africa"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 2.5, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports \"two times\"."
      sources: [2, 3]
    - label: "Other Europe"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.6, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [3]
    - label: "South Asia"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.4, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [3]
    - label: "Americas and Caribbean"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 1.1, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart."
      sources: [3]
    - label: "European Union"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 0.85, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports the EU group as \"less likely\" than Britons."
      sources: [2, 3]
    - label: "East Asia and Oceania"
      group: "Sex offences, adjusted for age and sex, 2020–22"
      estimate: {value: 0.55, qualifier: about}
      year: "2020–22"
      note: "Read from The Economist's chart. The Telegraph reports the East Asian group as \"less likely\" than Britons."
      sources: [2, 3]
    - label: "Iraq"
      group: "All offences, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 6.48
      low: 5.96
      high: 7.04
      year: "2021"
      sources: [4]
    - label: "Afghanistan"
      group: "All offences, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 4.16
      low: 3.78
      high: 4.58
      year: "2021"
      sources: [4]
    - label: "Iran"
      group: "All offences, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 3.97
      low: 3.65
      high: 4.31
      year: "2021"
      sources: [4]
    - label: "Syria"
      group: "All offences, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 1.35
      low: 1.1
      high: 1.66
      year: "2021"
      sources: [4]
    - label: "All foreign citizens"
      group: "All offences, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 1.14
      low: 1.13
      high: 1.15
      year: "2021"
      sources: [4]
    - label: "Iraq"
      group: "Prison population, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 7.71
      low: 6.66
      high: 8.92
      year: "2021"
      sources: [4]
    - label: "Afghanistan"
      group: "Prison population, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 4.92
      low: 4.16
      high: 5.83
      year: "2021"
      sources: [4]
    - label: "Iran"
      group: "Prison population, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 4.86
      low: 4.21
      high: 5.61
      year: "2021"
      sources: [4]
    - label: "Syria"
      group: "Prison population, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 2.41
      low: 1.8
      high: 3.22
      year: "2021"
      sources: [4]
    - label: "All foreign citizens"
      group: "Prison population, Afghan, Iraqi, Iranian and Syrian citizens, 2021"
      estimate: 1.18
      low: 1.16
      high: 1.2
      year: "2021"
      sources: [4]
observationMarks:
  no-asylum-status-data: {rows: ["Afghanistan", "Iraq", "Iran"]}
  afghan-sex-offence-rate: {rows: ["Afghanistan", "Middle East and north Africa", "Sub-Saharan Africa"]}
  asylum-nationalities-all-offences: {rows: ["Iraq", "Afghanistan", "Iran", "Syria"]}
  nationality-is-not-status: {whole: true}
  detailed-figures-withheld: {rows: ["Afghanistan", "Iraq", "Iran", "Syria"]}
---
## Observations {#conviction-rates-asylum-nationalities--observations-conviction-rates-asylum-nationalities}

### No statistics record whether an offender claimed asylum {#conviction-rates-asylum-nationalities--no-asylum-status-data}

There is no published data on whether people convicted of crimes are asylum seekers, refugees or have any other immigration status. Several nationalities with high shares of asylum seekers, such as Iranians, Iraqis and Somalis, were among the 15 most common in prison in December 2025, but the data do not show whether those convicted had claimed asylum. [5](#source-conviction-rates-asylum-nationalities-5)

### Adjusted for age and sex, Afghans were convicted of sex offences at seven times the British rate {#conviction-rates-asylum-nationalities--afghan-sex-offence-rate}

In 2020–22, after adjusting for age and sex, Afghan nationals were convicted of sex offences at seven times the rate of British citizens, people from the Middle East and north Africa at about three times and sub-Saharan Africans at about twice. [1](#source-conviction-rates-asylum-nationalities-1) [2](#source-conviction-rates-asylum-nationalities-2) The Economist called its figure "still uncertain", saying it "may be skewed by a few serial offenders" and by reporting and detection rates. [2](#source-conviction-rates-asylum-nationalities-2)

### Across all offences, Iraqi, Afghan and Iranian citizens were convicted at four to six and a half times the British rate {#conviction-rates-asylum-nationalities--asylum-nationalities-all-offences}

Per head of population in 2021, Iraqi citizens were cautioned or convicted at 6.5 times the British rate, Afghans at 4.2 times, Iranians at 4.0 times and Syrians at 1.4 times, not adjusted for age or sex. [4](#source-conviction-rates-asylum-nationalities-4) The Census showed most people born in Afghanistan had become British citizens by 2021, and they count as British here. [4](#source-conviction-rates-asylum-nationalities-4)

## Subtleties {#conviction-rates-asylum-nationalities--subtleties-conviction-rates-asylum-nationalities}

### Nationality is not immigration status {#conviction-rates-asylum-nationalities--nationality-is-not-status}

Naturalised citizens are recorded as British, and country of birth is not recorded. [8](#source-conviction-rates-asylum-nationalities-8) An Afghan or Iraqi citizen convicted of a crime may have claimed asylum, come on another visa, or have no status at all. [5](#source-conviction-rates-asylum-nationalities-5)

### The detailed figures are withheld, and the Ministry is appealing an order to publish them {#conviction-rates-asylum-nationalities--detailed-figures-withheld}

The Ministry of Justice refused a request for convictions by nationality and offence group; in June 2026 the Information Commissioner ruled that it must release them, withholding only counts under five. [6](#source-conviction-rates-asylum-nationalities-6) The Ministry has appealed the ruling to a tribunal; it says it already publishes a "range of statistical breakdowns" on foreign offenders. [7](#source-conviction-rates-asylum-nationalities-7)
