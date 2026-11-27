---
formerly: iran-government-and-its-people/candidate-vetting
sources:
  # 18
  - stance: supports
    quote: >-
      In January 2004, it rejected 3,600 out of 8,157 candidates for Majlis, including 83 sitting members. Ultimately, around a thousand of these were reinstated after one-third of the Majlis resigned in protest.
    title: "Iran's Parliamentary Elections: Inside the Candidate Approval Process"
    url: https://www.washingtoninstitute.org/policy-analysis/irans-parliamentary-elections-inside-candidate-approval-process
    publisher: The Washington Institute for Near East Policy
    date: '2016-01-22'
  # 19
  - stance: supports
    quote: >-
      A report on the Etemad Online website said that out of the 290 lawmakers, 275 had registered their candidacy for the upcoming elections but the qualifications of only 26 have been rejected.
    title: 'Many Incumbent And Ex-Lawmakers Barred From Running In Iran Election'
    url: https://www.iranintl.com/en/202401071665
    publisher: Iran International
    date: '2024-01-07'
  # 20
  - stance: supports
    quote: |-
      - Seven presidential candidates approved by Iran’s Guardian Council to run out of 592 who registered, with three later dropping out
      - Zero women out of the 40 who registered approved to run for the presidency ...
      - 73 percent turnout in Iran’s last presidential election in 2017
    title: 'Iran’s election: By the numbers'
    url: https://www.aljazeera.com/news/2021/6/18/irans-election-by-the-numbers
    publisher: Al Jazeera
    date: '2021-06-18'
  # 23
  - stance: supports
    quote: >-
      The Guardian Council, which vets candidates, approved only six out of more than 80 who registered to run. Key figures, including former parliament speaker Ali Larijani and former president Mahmoud Ahmadinejad, were disqualified.
    title: 'Disqualified Presidential Candidates in Iran Lodge Protests'
    url: https://www.iranintl.com/en/202406107353
    publisher: Iran International
    date: '2024-06-10'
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
  source:
    stance: supports
    quote: |-
      Presidential Elections in Iran Number of Candidates Registered and Allowed to Run ...
      1st 1980 124 ...
      2nd 1981 71 ...
      3rd 1981 46 ...
      4th 1985 50 ...
      5th 1989 79 ...
      6th 1993 128 ...
      7th 1997 238 ...
      8th 2001 814 ...
      9th 2005 1014 ...
      10th 2009 475 ...
      11th 2013 686 ...
      12th 2017 1636 ...

      Candidates submitting their candidacy are first vetted by the Ministry of Interior and then by the Guardian Council. ...

      Number of candidates allowed to run may be different from the number of candidates finally ran.
    title: 'Presidential Elections in Iran: Number of Candidates Registered and Allowed to Run (infographic)'
    url: https://irandataportal.syr.edu/wp-content/uploads/Review-of-Presidential-Elections.pdf
    publisher: Iran Data Portal, Syracuse University
    date: '2017-04'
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
