---
formerly: mail-voting-use-and-effects/eavs-mode
sources:
  - stance: supports
    quote: |-
      The majority of voters in the 2024 general election cast their ballots in person, with 35.2% voting in person before Election Day and 37.4% voting in person on Election Day. ...

      Mail voting comprised 30.3% of the turnout for the 2024 election, which is down from the high water mark for mail voting seen in 2020 (43%) but still larger than the percentage of the electorate that voted by mail in pre-pandemic elections. ...

      the level of mail voting in 2024 was still elevated compared to pre-pandemic elections; for both 2016 and 2018, mail voting comprised approximately one-quarter of voter turnout.
    title: 'Election Administration and Voting Survey 2024 Comprehensive Report'
    url: https://eac.gov/sites/default/files/2025-07/2024_EAVS_Report_508.pdf
    publisher: U.S. Election Assistance Commission
    date: '2025-06-30'
  # 6
  - stance: supports
    quote: |-
      Voting methods also varied, with 39.6% of people voting in person on Election Day, 30.7% voting in person before Election Day, and 29.0% voting by mail. ...

      The Census Bureau has collected voting and registration data since 1964 and has fielded the Voting and Registration Supplement to the CPS every two years.
    title: '2024 Presidential Election Voting and Registration Tables Now Available (CB25-TPS.29)'
    url: https://www.census.gov/newsroom/press-releases/2025/2024-presidential-election-voting-registration-tables.html
    publisher: U.S. Census Bureau
    date: '2025-04-30'
  - stance: complicates
    quote: In 2016, 41.3 percent of all ballots were cast before Election Day. Of the total turnout, 17.2 percent of ballots were cast using in-person early voting and 23.7 percent were cast using by-mail absentee voting.
    title: "The Election Administration and Voting Survey: 2016 Comprehensive Report"
    url: https://www.eac.gov/sites/default/files/eac_assets/1/6/2016_EAVS_Comprehensive_Report.pdf
    publisher: U.S. Election Assistance Commission
    date: 2017-06-29
series:
  title: 'How Americans cast their ballots'
  subtitle: 'Share of ballots by method, official counts, 2016–2024'
  description: >-
    Share of all counted ballots cast by mail, in person before Election Day and in person on Election Day, as reported by state and local election offices to the Election Assistance Commission after each November election.
  periodLabel: 'November election'
  coverage:
    from: '2016'
    to: '2024'
    note: >-
      The EAC's 2020, 2022 and 2024 reports print national shares by method from 2016, using one formula for every year; the 2022 report does not print an Election Day share, so that line has a gap. The 2016 report itself printed different 2016 shares (23.7 percent by mail, 17.2 percent early), from an earlier calculation. The 2026 survey is due in mid-2027.
  source:
    stance: supports
    quote: |-
      Source: Election Day turnout was calculated as F1b/F1a x 100 for all years. Mail turnout was calculated as (F1d+F1g)/F1a x 100 for all years. In-person early turnout was calculated as F1f/F1a x 100 for all years. ...

      Casewise deletion was used at the state level (percentages for each mode of voting were calculated independently, and only states that reported data for a given mode were included in the analysis), and because of this, percentages do not sum to 100%.
    title: 'Election Administration and Voting Survey 2020 Comprehensive Report, Figure 3'
    url: https://www.eac.gov/sites/default/files/document_library/files/2020_EAVS_Report_Final_508c.pdf
    publisher: U.S. Election Assistance Commission
    date: '2021-08'
  readings:
    - id: eavs-method
      label: 'Share of counted ballots, by method'
      unit: percent
      valueLabel: '% of turnout'
      note: 'Values for 2016–2020 are from the 2020 report, 2022 from the 2022 report and 2024 from the 2024 report.'
      lines:
        - name: By mail
          points: [{period: '2016', value: 24.5}, {period: '2018', value: 25.6}, {period: '2020', value: 43.1}, {period: '2022', value: 31.9}, {period: '2024', value: 30.3}]
        - name: In person before Election Day
          points: [{period: '2016', value: 25.3}, {period: '2018', value: 22}, {period: '2020', value: 30.6}, {period: '2022', value: 22.2}, {period: '2024', value: 35.2}]
        - name: In person on Election Day
          points: [{period: '2016', value: 54.5}, {period: '2018', value: 58.2}, {period: '2020', value: 30.5}, {period: '2024', value: 37.4}]
observationMarks:
  official-counts-match-survey: {lines: ["By mail"], from: "2020", to: "2024"}
---
## Observations {#eavs-mode--observations-eavs-method}

### The official counts and the Census survey tell the same story {#eavs-mode--official-counts-match-survey}

Election offices' counts and voters' own reports agree on the shape: a peak in 2020, then a fall to about three in ten. [2](#source-eavs-mode-2) [1](#source-eavs-mode-1) Their levels differ by up to two and a half points, because one counts ballots and the other asks people.
