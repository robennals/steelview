---
sources:
  - electoral-studies-2021-colorado-all-mail-raised-turnout
  - ppic-2021-mailing-every-voter-four-points
  - cjpp-2020-california-voters-choice-act-three-points
  - amlani-2022-mailed-ballots-2-6-percent-2020
  - alvarez-li-2024-los-angeles-mailed-ballots-turnout
  - science-advances-2020-mail-modest-turnout-effect
  - pnas-2020-universal-mail-raises-turnout-two-points
  - psrm-2013-table-of-earlier-all-mail-studies
  - ssq-2008-oregon-mail-around-ten-points
  - pantheon-2018-utah-mail-five-to-seven-points
  - poq-2001-oregon-mail-six-points
  - psrm-2013-washington-all-mail-three-points
  - apr-2012-oregon-ten-point-finding-not-reproduced
  - alvarez-li-2024-table-of-all-mail-studies
  - political-analysis-2007-california-mail-precincts-voted-less
figure:
  kind: estimateRange
  title: 'Mailing every voter a ballot: effect on turnout'
  subtitle: 'Percentage points, from 19 studies published 2000–2024'
  description: >-
    Every study we found that estimates how turnout changed when all voters in a place were mailed a ballot, and gives its answer in percentage points.
  valueLabel: 'Change in turnout, percentage points'
  itemLabel: Study
  format: {unit: number, decimals: 1}
  unit: points
  intervalLabel: Range across the study's own estimates
  nullValue: 0
  nullLabel: No change
  note: >-
    Ranges run across a study's own models or kinds of election; they are not confidence intervals. Studies differ in what they count turnout against: registered voters, eligible voters or everyone of voting age. They are not independent, because many study the same few states, and in several states polling places were cut back at the same time. Estimates for local and special elections alone are left out. So are studies whose results are not in points or do not isolate the change: Bergman and Yates (2011), who found lower odds of voting in five California counties; Larocca and Klemanski (2011); Ritter (2023); a 2014 Colorado analysis with no comparison group; and two student projects.
  estimates:
    - {label: 'Colorado, registered before 2010', year: '2014–2018', estimate: 8.1, low: 5.8, high: 8.1, group: 'Published since 2020', note: 'Bonica and others (2021). The main model gives 8.1 points and a check with the national Census survey gives 5.8. The same study''s check across all states that mail every voter a ballot gives about 2.9.', source: 1}
    - {label: 'US counties, presidential elections', year: '1992–2020', low: 3.9, high: 4.6, group: 'Published since 2020', note: 'McGhee, Paluch and Romero (2021), a think-tank report. Share of registered voters. 4.6 is for places that began in 2020, 3.9 for earlier ones.', source: 2}
    - {label: 'Five California counties', year: '2018', low: 2.4, high: 3.5, group: 'Published since 2020', note: 'McGhee, Romero, Daly and Kousser (2020). Share of eligible voters, general election. The law brought in voting centers at the same time. The lowest estimate has 88% confidence that the effect is not zero.', source: 3}
    - {label: 'US counties, 2020 election', year: '2020', estimate: 2.6, group: 'Published since 2020', note: 'Amlani and Collitt (2022), from the author''s own summary; the paper itself could not be read.', source: 4}
    - {label: 'Los Angeles County, primary', year: '2020', estimate: 2.4, group: 'Published since 2020', note: 'Alvarez and Li. All registered voters, March presidential primary. The rise was 3 to 4 points among voters who were not already on the permanent mail list.', source: 5}
    - {label: 'US counties, general elections', year: '1992–2018', low: 1.8, high: 2.9, group: 'Published since 2020', note: 'Barber and Holbein (2020). The two figures are from two models that measure turnout against different populations.', source: 6}
    - {label: 'California, Utah and Washington', year: '1996–2018', low: 2.1, high: 2.2, group: 'Published since 2020', note: 'Thompson, Wu, Yoder and Hall (2020). Share of the citizen voting-age population.', source: 7}
    - {label: 'Oregon, 1995–96 elections', year: '1995–1996', estimate: 10.2, group: 'Published before 2020', note: 'Southwell and Burchett (2000), as listed by a later study. It rests on three mail elections. Gronke and Miller could not reproduce it.', source: 8}
    - {label: 'Oregon, against other states', low: 8.7, high: 11.0, group: 'Published before 2020', note: 'Richey (2008), as listed by a later study: 11.0 points in presidential years and 8.7 in midterms. Its own abstract says "around 10 percentage points". Share of registered voters.', sources: [8, 9]}
    - {label: 'Utah counties', year: '2016', low: 5, high: 7, group: 'Published before 2020', note: 'Showalter, Pantheon Analytics (2018). Not peer-reviewed.', source: 10}
    - {label: 'Oregon, tracking the same voters', estimate: 6, group: 'Published before 2020', note: 'Berinsky, Burns and Traugott (2001). A mix of election types.', source: 11}
    - {label: 'US states over time', year: '1980–2004', low: 4.4, high: 4.7, group: 'Published before 2020', note: 'Gronke, Galanes-Rosenbaum and Miller (2007), as listed by a later study: 4.7 points in presidential years and 4.4 in midterms.', source: 8}
    - {label: 'Washington counties', year: '1996–2010', low: 2.6, high: 3.3, group: 'Published before 2020', note: 'Gerber, Huber and Hill (2013). Share of registered voters: 2.6 points in presidential years and 3.3 in midterms.', source: 12}
    - {label: 'Oregon, 1960–2010 elections', year: '1960–2010', estimate: 2.33, group: 'Published before 2020', note: 'Gronke and Miller (2012), testing the 1995–96 finding on more elections. The standard error is 2.71, so this is not a clear effect.', source: 13}
    - {label: 'Oregon, matched elections (2000 study)', low: -2.9, high: 1.8, group: 'Published before 2020', note: 'Karp and Banducci (2000), as listed by a later study: 1.8 points up in presidential years and 2.9 down in midterms.', source: 8}
    - {label: 'Oregon, matched elections (2009 study)', low: -3.9, high: 0.7, group: 'Published before 2020', note: 'Southwell (2009), as listed by a later study: 3.9 points down in presidential years and 0.7 up in midterms.', source: 8}
    - {label: 'Small California precincts (2017 study)', low: -1.3, high: -1.1, group: 'Published before 2020', note: 'Elul, Freeder and Grumbach (2017), as listed by a later study. Only precincts small enough to be switched to mail.', source: 14}
    - {label: 'Small California precincts (2007 study)', year: '2000 and 2002', low: -2.8, high: -1.5, group: 'Published before 2020', note: 'Kousser and Mullin (2007). Share of registered voters in precincts assigned to mail, in two general elections. The same study found that turnout rose in local elections.', source: 15}
    - {label: 'One Colorado town, primary', year: '2010', low: -6.9, high: -5.8, group: 'Published before 2020', note: 'Keele and Titiunik (2018), as listed by a later study. One primary, in the town of Basalt.', source: 14}
observationMarks:
  recent-studies-all-find-a-rise: {rows: ["Colorado, registered before 2010", "US counties, presidential elections", "Five California counties", "US counties, 2020 election", "Los Angeles County, primary", "US counties, general elections", "California, Utah and Washington"]}
  older-studies-disagree: {rows: ["Oregon, 1995–96 elections", "Oregon, against other states", "Utah counties", "Oregon, tracking the same voters", "US states over time", "Washington counties", "Oregon, 1960–2010 elections", "Oregon, matched elections (2000 study)", "Oregon, matched elections (2009 study)", "Small California precincts (2017 study)", "Small California precincts (2007 study)", "One Colorado town, primary"]}
  some-studies-find-a-fall: {rows: ["Small California precincts (2017 study)", "Small California precincts (2007 study)", "One Colorado town, primary"]}
  oregon-ten-points-not-reproduced: {rows: ["Oregon, 1995–96 elections", "Oregon, 1960–2010 elections"]}
---
## Observations {#all-mail-turnout-studies--observations-all-mail-turnout-studies}

### Every study since 2020 finds a rise, of about 2 to 8 points {#all-mail-turnout-studies--recent-studies-all-find-a-rise}

The seven studies published since 2020 all find that turnout rose. Six put the rise below 5 points, and the study of Colorado puts it at 5.8 to 8.1 (chart). [1](#source-all-mail-turnout-studies-1)

### Older studies disagree, from a 7-point fall to an 11-point rise {#all-mail-turnout-studies--older-studies-disagree}

Before 2020, most studies covered one state, often with few elections to compare. Some found large rises in Oregon, and others found falls (chart).

### Three studies found only falls in turnout {#all-mail-turnout-studies--some-studies-find-a-fall}

Two looked at small California precincts that were switched to mail while others kept their polling places. [15](#source-all-mail-turnout-studies-15) [14](#source-all-mail-turnout-studies-14) The third looked at one Colorado town in a primary. Two more, in Oregon, found a fall in one kind of election and a rise in another. [14](#source-all-mail-turnout-studies-14) One later study warns that results from precincts this small "may not extrapolate to county- or state-wide changes". [8](#source-all-mail-turnout-studies-8)

## Subtleties {#all-mail-turnout-studies--subtleties-all-mail-turnout-studies}

### An early 10-point finding in Oregon could not be reproduced {#all-mail-turnout-studies--oregon-ten-points-not-reproduced}

A study of three Oregon elections in 1995 and 1996 found a rise of about 10 points. Researchers who repeated it with elections up to 2010 found a novelty effect, and a consistent effect "only in special elections". [13](#source-all-mail-turnout-studies-13)
