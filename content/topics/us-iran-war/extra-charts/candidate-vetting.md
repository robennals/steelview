---
formerly: iran-government-and-its-people/candidate-vetting
sources:
  # 18
  - washington-institute-january-rejected-out-candidates
  - iran-international-report-etemad-online-website
  - al-jazeera-seven-presidential-candidates-approved
  - iran-international-guardian-council-which-vets
series:
  title: "Iran's presidential candidates"
  subtitle: 'How many registered and how many were allowed to run, 1980–2024'
  description: >-
    How many people registered for each presidential election and how many the Ministry of Interior and Guardian Council allowed to run, with the share allowed.
  periodLabel: 'Election month'
  coverage:
    from: '1980-01'
    to: '2024-06'
    note: >-
      1980 to 2017 are from the Iran Data Portal infographic, an image: the registered counts are printed numbers and the allowed counts are icons, one per candidate, counted by hand. 2021 is from Al Jazeera and 2024 from Iran International. For 2024 the source says only "more than 80" registered, so 80 is plotted and the share (6 ÷ 80 = 7.5%) is an upper bound. Shares are calculated here as allowed ÷ registered, to one decimal place.
  breaks:
    - period: '2021-06'
      label: 'Source changes to news reports'
      note: 'The Iran Data Portal infographic ends in 2017; later counts are from news reports of the Guardian Council''s lists.'
  source: iran-data-presidential-elections-iran-number
  readings:
    - id: candidates-counts
      label: 'Candidates registered and allowed'
      unit: count
      valueLabel: 'Candidates'
      lines:
        - name: Registered
          points: [{period: '1980-01', value: 124}, {period: '1981-07', value: 71}, {period: '1981-10', value: 46}, {period: '1985-08', value: 50}, {period: '1989-07', value: 79}, {period: '1993-06', value: 128}, {period: '1997-05', value: 238}, {period: '2001-06', value: 814}, {period: '2005-06', value: 1014}, {period: '2009-06', value: 475}, {period: '2013-06', value: 686}, {period: '2017-05', value: 1636}, {period: '2021-06', value: 592}, {period: '2024-06', value: 80}]
        - name: Allowed to run
          points: [{period: '1980-01', value: 96}, {period: '1981-07', value: 4}, {period: '1981-10', value: 4}, {period: '1985-08', value: 3}, {period: '1989-07', value: 2}, {period: '1993-06', value: 4}, {period: '1997-05', value: 4}, {period: '2001-06', value: 10}, {period: '2005-06', value: 8}, {period: '2009-06', value: 4}, {period: '2013-06', value: 8}, {period: '2017-05', value: 6}, {period: '2021-06', value: 7}, {period: '2024-06', value: 6}]
    - id: candidates-share
      label: 'Share of registrants allowed to run'
      unit: percent
      valueLabel: '% of registrants allowed'
      note: 'Calculated as allowed ÷ registered. The 2024 value is an upper bound because more than 80 registered.'
      lines:
        - name: Share allowed
          points: [{period: '1980-01', value: 77.4}, {period: '1981-07', value: 5.6}, {period: '1981-10', value: 8.7}, {period: '1985-08', value: 6}, {period: '1989-07', value: 2.5}, {period: '1993-06', value: 3.1}, {period: '1997-05', value: 1.7}, {period: '2001-06', value: 1.2}, {period: '2005-06', value: 0.8}, {period: '2009-06', value: 0.8}, {period: '2013-06', value: 1.2}, {period: '2017-05', value: 0.4}, {period: '2021-06', value: 1.2}, {period: '2024-06', value: 7.5}]
observationMarks:
  vetting-approves-few: {lines: ["Share allowed"], from: "2001-06", to: "2021-06"}
  majlis-vetting: {lines: ["Share allowed"], from: "2001-06", to: "2005-06"}
derivedFigures:
  - method: ratio-percent
    figure: 7.5%
    numerator: 6
    denominator: 80
    decimals: 1
---
## Observations {#candidate-vetting--observations-candidates-share}

### The Guardian Council allows very few registrants to run {#candidate-vetting--vetting-approves-few}

From 2001 to 2021, about one in a hundred or fewer of those who registered for president were allowed to run (chart). [5](#source-candidate-vetting-5) [3](#source-candidate-vetting-3) In 2021 none of the 40 women who registered was approved. [3](#source-candidate-vetting-3)

In 2024 the share was higher, six of "more than 80", but well-known figures such as Ali Larijani and Mahmoud Ahmadinejad were barred. [4](#source-candidate-vetting-4)

### Parliament is vetted too, and a reformist parliament was purged in 2004 {#candidate-vetting--majlis-vetting}

In January 2004 the Guardian Council rejected 3,600 parliamentary candidates, including dozens of sitting members (timeline below). About a thousand were reinstated after a third of the Majlis resigned. [1](#source-candidate-vetting-1)

In 2024 it barred a smaller share of sitting members who sought re-election. [2](#source-candidate-vetting-2)
