---
formerly: election-fraud-and-voter-exclusion-history/black-registration-1965
sources:
  - stance: supports
    quoteUnit: '%'
    quote: |-
      The following chart, compiled from the Senate and House Reports, compares voter registration numbers from 1965 to those from 2004 in the six originally covered States. These are the numbers that were before Congress when it reauthorized the Act in 2006:

      | 1965 White | 1965 Black | 1965 Gap | 2004 White | 2004 Black | 2004 Gap
      Alabama | 69.2 | 19.3 | 49.9 | 73.8 | 72.9 | 0.9
      Georgia | 62.[6] | 27.4 | 35.2 | 63.5 | 64.2 | -0.7
      Louisiana | 80.5 | 31.6 | 48.9 | 75.1 | 71.1 | 4.0
      Mississippi | 69.9 | 6.7 | 63.2 | 72.3 | 76.1 | -3.8
      South Carolina | 75.7 | 37.3 | 38.4 | 74.4 | 71.1 | 3.3
      Virginia | 61.1 | 38.3 | 22.8 | 68.2 | 57.4 | 10.8

      … There is no doubt that these improvements are in large part because of the Voting Rights Act.
    title: Shelby County v. Holder, 570 U.S. 529 (2013)
    url: https://static.case.law/us/570/html/0529-01.html
    publisher: Supreme Court of the United States (via Caselaw Access Project)
    date: '2013-06-25'
figure:
  kind: barChart
  title: Black and white registration, 1965
  subtitle: 'The six states the Voting Rights Act originally covered'
  description: >-
    Percentage of voting-age Black and white residents registered to vote in 1965, as tabulated for Congress and reproduced by the Supreme Court.
  valueLabel: Registration rate, 1965 (%)
  categoryLabel: State
  format: {unit: percent, decimals: 1}
  domainMax: 100
  sources: [1]
  series:
    - {key: black, label: Black}
    - {key: white, label: White}
  note: >-
    The six are the states covered by section 5 of the Voting Rights Act in 1965, the set the source tabulates. The 1965 figures predate or coincide with the Act; the Georgia white figure is printed "62.[6]" in the source text.
  items:
    - {label: Virginia, values: {black: 38.3, white: 61.1}}
    - {label: South Carolina, values: {black: 37.3, white: 75.7}}
    - {label: Louisiana, values: {black: 31.6, white: 80.5}}
    - {label: Georgia, values: {black: 27.4, white: {value: 62.6, asPublished: '62.[6]'}}}
    - {label: Alabama, values: {black: 19.3, white: 69.2}}
    - {label: Mississippi, values: {black: 6.7, white: 69.9}, highlight: true}
---
