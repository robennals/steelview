---
formerly: confidence-and-disputed-results/pew-count-by-mode
sources:
  - stance: supports
    quote: |-
      We surveyed 5,062 U.S. adults, including 3,917 registered voters, from Sept. 28 to Oct. 4, 2026. ...

      90% of those who back Democratic candidates for the House of Representatives in this year’s elections are confident that if noncitizens try to vote they will be stopped. A far smaller share of Republican candidate backers – 45% – are confident that noncitizens will be prevented from casting ballots. Still, Republican voters express a higher level of confidence that noncitizens will be stopped from voting than President Donald Trump’s voters did in 2024 (35% then). ...

      90% of Republican voters are at least somewhat confident in this. A narrower majority of Democratic voters (72%) express confidence that all qualified voters will be able to vote if they want to. ...

      64% of Democratic voters say they are confident mail and absentee votes will be counted as voters intend – down from 88% in the 2022 midterm elections and 85% among Kamala Harris’ voters in the 2024 presidential election. 42% of GOP voters say they are confident mail and absentee votes will be counted as intended – modestly higher than in past recent elections. ...

      19% of Republican voters mention concerns about illegitimate voters casting ballots, or fraudulent votes. In contrast, Democratic voters are more likely to raise concerns about legitimate voters being denied access (10%) or interference with election administration by the Trump administration (11%). ...

      Roughly three-quarters of mail and absentee voters (76%) are confident votes cast this way will be counted as voters intend. By comparison, about half of in-person voters (47%) are confident this will happen.
    title: 'Broad Public Confidence in Elections in the U.S. – but Partisans Differ Over Concerns About Access, Security'
    url: https://www.pewresearch.org/politics/2026/10/20/broad-public-confidence-in-elections-in-the-u-s-but-partisans-differ-over-concerns-about-access-security/
    publisher: Pew Research Center
    date: '2026-10-20'
series:
  title: 'Confidence in mail and in-person counts'
  subtitle: 'Votes counted as intended, by candidate backed, Pew, 2020–2026'
  description: >-
    Share of registered voters very or somewhat confident that votes cast each way across the US will be counted as intended, asked each October. Groups are supporters of each party's candidates (president in 2020 and 2024, House in 2022 and 2026).
  periodLabel: 'October of each election year'
  coverage:
    from: '2020-10'
    to: '2026-10'
    note: 'Pew''s four October readings. "All voters" includes registered voters who back neither party''s candidates.'
  source:
    stance: supports
    quote: |-
      Widespread confidence that in-person ballots will be counted accurately, but public confidence in count of mail ballots is lower, down among Democratic voters
      % of registered voters who are very/somewhat confident that votes cast __ across the U.S. will be counted as voters intend in the elections this November

      date | Date | Vote type | Total | Democratic candidate supporters | Republican candidate supporters
      2020-10 | Oct ’20 | In person | 91 | 90 | 92
      2022-10 | Oct ’22 | In person | 84 | 95 | 79
      2024-10 | Oct ’24 | In person | 85 | 93 | 77
      2026-10 | Oct ’26 | In person | 79 | 81 | 84
      2020-10 | Oct ’20 | By absentee or mail-in ballot | 59 | 77 | 36
      2022-10 | Oct ’22 | By absentee or mail-in ballot | 62 | 88 | 37
      2024-10 | Oct ’24 | By absentee or mail-in ballot | 61 | 85 | 38
      2026-10 | Oct ’26 | By absentee or mail-in ballot | 53 | 64 | 42
    title: 'Broad Public Confidence in Elections in the U.S. – but Partisans Differ Over Concerns About Access, Security (chart data)'
    url: https://www.pewresearch.org/politics/2026/10/20/broad-public-confidence-in-elections-in-the-u-s-but-partisans-differ-over-concerns-about-access-security/
    publisher: Pew Research Center
    date: '2026-10-20'
  readings:
    - id: pew-count-in-person
      label: 'Votes cast in person'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: All voters
          points: [{period: '2020-10', value: 91}, {period: '2022-10', value: 84}, {period: '2024-10', value: 85}, {period: '2026-10', value: 79}]
        - name: Republican candidate supporters
          points: [{period: '2020-10', value: 92}, {period: '2022-10', value: 79}, {period: '2024-10', value: 77}, {period: '2026-10', value: 84}]
        - name: Democratic candidate supporters
          points: [{period: '2020-10', value: 90}, {period: '2022-10', value: 95}, {period: '2024-10', value: 93}, {period: '2026-10', value: 81}]
    - id: pew-count-by-mail
      label: 'Votes cast by absentee or mail-in ballot'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: All voters
          points: [{period: '2020-10', value: 59}, {period: '2022-10', value: 62}, {period: '2024-10', value: 61}, {period: '2026-10', value: 53}]
        - name: Republican candidate supporters
          points: [{period: '2020-10', value: 36}, {period: '2022-10', value: 37}, {period: '2024-10', value: 38}, {period: '2026-10', value: 42}]
        - name: Democratic candidate supporters
          points: [{period: '2020-10', value: 77}, {period: '2022-10', value: 88}, {period: '2024-10', value: 85}, {period: '2026-10', value: 64}]
    - id: pew-count-compared
      label: 'All voters: in person against by mail'
      unit: percent
      valueLabel: '% confident'
      lines:
        - name: Votes cast in person
          points: [{period: '2020-10', value: 91}, {period: '2022-10', value: 84}, {period: '2024-10', value: 85}, {period: '2026-10', value: 79}]
        - name: Votes cast by absentee or mail-in ballot
          points: [{period: '2020-10', value: 59}, {period: '2022-10', value: 62}, {period: '2024-10', value: 61}, {period: '2026-10', value: 53}]
observationMarks:
  mail-below-in-person: {lines: ["Votes cast in person", "Votes cast by absentee or mail-in ballot"]}
  mail-confidence-by-party: {lines: ["Republican candidate supporters", "Democratic candidate supporters"]}
---
## Observations {#pew-count-by-mode--observations-pew-count-by-mail}

### Republicans have stayed low on the mail count; Democrats fell in 2026 {#pew-count-by-mode--mail-confidence-by-party}

At most 42% of Republican candidates' supporters have been confident in the mail count in any reading. [2](#source-pew-count-by-mode-2)

Democratic confidence in it fell from 85% among Harris voters in 2024 to 64% in October 2026. [1](#source-pew-count-by-mode-1)

In-person confidence also rose among Republicans and fell among Democrats between 2024 and 2026. [2](#source-pew-count-by-mode-2)

## Observations {#pew-count-by-mode--observations-pew-count-compared}

### Voters trust the mail count less than the in-person count {#pew-count-by-mode--mail-below-in-person}

In each of Pew's four October readings since 2020, fewer voters were confident that mail and absentee votes would be counted as intended than votes cast in person (chart). [2](#source-pew-count-by-mode-2)
