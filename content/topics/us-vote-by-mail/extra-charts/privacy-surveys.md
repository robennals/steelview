---
formerly: secret-ballot-and-postal-voting-abroad/privacy-surveys
sources:
  # 21
  - plos-one-2019-mail-voting-not-private
  - nber-2011-secrecy-letters-raised-turnout
  - bjps-2013-secrecy-doubters-swayed-by-others
  - rasmussen-2023-poll-margin-of-error-stated
  - rasmussen-2023-mail-voters-ballot-filled-by-others
  - factcheck-2024-rasmussen-biased-subset-of-voters
  - la-times-2000-oregon-pilot-others-marked-ballots
  - conversation-2020-oregon-few-felt-pressured
  - conversation-2020-no-undue-influence-in-oregon
  - democracy-volunteers-2024-family-voting-at-polling-stations
  - democracy-volunteers-2024-postal-voters-unsupervised
  - uk-cabinet-office-2016-postal-voting-secrecy-concerns
figure:
  kind: dataTable
  title: How private is a mail ballot?
  subtitle: US and UK surveys, ranked by method
  description: 'Strongest method first. The questions differ, so the figures cannot share one chart.'
  caption: One card per survey
  layout: cards
  leadColumn: finding
  columns:
    - key: survey
      label: Survey
      rowHeader: true
    - key: method
      label: Sample and method
      sortable: false
    - key: asked
      label: What was asked
      sortable: false
    - key: finding
      label: Finding
      sortable: false
    - key: mode
      label: Mode
      format: text
      sortable: false
  rows:
    - survey: 'Dowling et al., December 2010 (published 2019)'
      method: YouGov matched sample approximating a random sample; mail voters were a few hundred respondents
      asked: 'Was anyone else in the room; did you discuss, ask advice, show your ballot'
      finding:
        value: '"Over 23 percent" had someone in the room; 17.8 percent discussed their vote; "more than six percent" showed their ballot; mail voters "almost 10 percentage points" likelier to say their choices were not kept secret'
        sources:
          - 1
      mode: Mail
    - survey: 'Same survey, in-person comparison'
      method: As above
      asked: Privacy at the polling place
      finding:
        value: '"22 percent said there was no curtain or privacy screen"; "over 20 percent" said someone walking by could see'
        sources:
          - 1
      mode: In person
    - survey: 'Gerber, Huber, Doherty and Dowling (published 2013)'
      method: Nationally representative survey, with regression analysis
      asked: Whether voters believe their ballot choices are kept secret
      finding:
        value: '25 per cent did not believe their choices are kept secret; social forces had "a greater effect on vote choices among people who doubt the formal secrecy of the ballot"'
        sources:
          - 3
      mode: Any
    - survey: 'Rasmussen–Heartland, December 2023'
      method: 'Opt-in, mostly online panel, which critics say "cannot have a margin of error"; about 325 mail voters; asked three years after 2020'
      asked: 'Did someone fill out your ballot, or did you fill out another''s, "in part or in full" (lawful help included)'
      finding:
        value: '19% said someone filled out theirs; 21% filled out another''s. Only 30% said they voted by mail, against "about 43%" in official data; Levitt calls the results "wildly out of line" with signature-flag rates'
        sources:
          - 4
          - 5
          - 6
      mode: Mail
    - survey: 'Rose pilot, Washington County, Oregon, 2000'
      method: 'Unpublished pilot of 818 respondents, reported in a newspaper'
      asked: Not published
      finding:
        value: '"About 5%" said others marked their ballots; 2.4% said others signed their envelopes'
        sources:
          - 7
      mode: Mail
    - survey: 'Oregon, 1990s, reported second-hand'
      method: Two surveys as described by Orr and Johnson; the cited one covered a 1996 special election
      asked: Not available
      finding:
        value: '"As many as a third" completed ballots with others present; "1%, or fewer" felt pressured'
        sources:
          - 8
      mode: Mail
    - survey: 'Democracy Volunteers, UK, July 2024'
      method: Observers at polling stations
      asked: Observed family voting
      finding:
        value: 'Seen at 21% of stations, affecting 3.5% of voters observed; they cannot measure it for postal votes'
        sources:
          - 10
          - 11
      mode: In person
observationMarks:
  mail-voters-often-not-alone: {rows: ["Dowling et al., December 2010 (published 2019)"]}
  pressure-rarely-reported: {rows: ["Oregon, 1990s, reported second-hand"]}
  in-person-not-fully-private: {rows: ["Same survey, in-person comparison"]}
  secrecy-doubts-matter: {rows: ["Gerber, Huber, Doherty and Dowling (published 2013)"]}
  rasmussen-heartland-weak-measure: {rows: ["Rasmussen–Heartland, December 2023"]}
  pressure-may-be-underreported: {rows: ["Rose pilot, Washington County, Oregon, 2000"]}
  mail-voters-doubt-secrecy: {rows: ["Dowling et al., December 2010 (published 2019)"]}
---
## Observations {#privacy-surveys--observations-privacy-surveys}

### Nearly a quarter of mail voters had someone else in the room {#privacy-surveys--mail-voters-often-not-alone}

In the strongest survey, over 23 percent of mail voters had someone else in the room and more than six percent showed their ballot. [1](#source-privacy-surveys-1)

### Doubts about secrecy change behaviour {#privacy-surveys--secrecy-doubts-matter}

Letters assuring people their ballot was secret raised turnout by an estimated 3.4 percentage points among people who had never voted. [2](#source-privacy-surveys-2) People who doubt secrecy are more swayed by social pressure in how they vote. [3](#source-privacy-surveys-3)

### The Rasmussen–Heartland poll is a weak measure of lost secrecy, not a fraud estimate {#privacy-surveys--rasmussen-heartland-weak-measure}

Its questions count lawful help to a spouse or child as filling out a ballot, and helping a disabled voter is "perfectly legal in every state". [6](#source-privacy-surveys-6) Its opt-in sample, small mail subsample and low mail share make even its secrecy figures far weaker than the 2010 survey's. [4](#source-privacy-surveys-4) [6](#source-privacy-surveys-6)

### In Oregon surveys, 1% or fewer felt pressured {#privacy-surveys--pressure-rarely-reported}

In the Oregon reports "1%, or fewer" felt pressured by another person's presence. [8](#source-privacy-surveys-8) Oregon researcher Priscilla Southwell wrote that there had been "no evidence that undue influence on voters – like bribes or threats – has been a problem". [9](#source-privacy-surveys-9)

### Pressure may be under-reported {#privacy-surveys--pressure-may-be-underreported}

Britain's 2016 fraud review heard that household undue influence goes unreported for reasons like those of domestic-abuse victims. [12](#source-privacy-surveys-12) The Oregon pilot's author suspected her figures were too low. [7](#source-privacy-surveys-7)

### Polling places are not fully private either {#privacy-surveys--in-person-not-fully-private}

In the same 2010 survey, 22 percent of in-person voters had no privacy screen. [1](#source-privacy-surveys-1) UK observers saw family voting at 21% of polling stations in 2024. [10](#source-privacy-surveys-10)

### Mail voters were likelier to say their choices were not kept secret {#privacy-surveys--mail-voters-doubt-secrecy}

Those who voted by mail were "almost 10 percentage points" likelier than Election Day voters to say so. [1](#source-privacy-surveys-1)
