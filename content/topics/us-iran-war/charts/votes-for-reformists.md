---
sources:
  - iran-data-portal-1997-khatami-won-69-percent          # 1
  - iran-data-portal-2001-khatami-won-77-percent          # 2
  - iran-data-portal-2005-first-round-results             # 3
  - iran-data-portal-2009-official-results-disputed       # 4
  - iran-data-portal-2013-rouhani-won-50-6-percent        # 5
  - al-jazeera-2017-rouhani-re-elected-57-percent         # 6
  - iran-data-portal-2021-raisi-won-hemmati-8-percent     # 7
  - al-jazeera-2024-presidential-turnout-record-low-40    # 8
  - al-jazeera-2024-pezeshkian-wins-run-off               # 9
  - al-jazeera-2021-seven-of-592-candidates-approved      # 10
  - al-jazeera-2021-no-prominent-reformist-allowed-to-run # 11
  - voa-2005-karroubi-and-moin-the-reformists             # 12
  - freedom-house-2019-iran-not-free-18-of-100            # 13
  - al-jazeera-2013-moderate-rouhani-elected              # 14
  - al-jazeera-2021-hemmati-the-moderate-candidate        # 15
  - farzanegan-habibi-2025-sanctions-shrank-middle-class  # 16
  - iran-international-2024-six-of-80-candidates-approved # 17
series:
  title: "Votes for reformists and moderates in Iran"
  subtitle: 'Presidential elections, first or only round, 1997–2024, with turnout'
  description: >-
    The share of the vote won by reformist or moderate candidates in each of Iran's presidential elections since 1997, beside turnout.
    Every candidate must first be approved by the Guardian Council, an unelected body, which lets only a few of those who register run.
    "Reformist or moderate" is our grouping of the candidates the sources call reformist or moderate: Khatami (1997, 2001), Karroubi and Moin (2005), Mousavi and Karroubi (2009), Rouhani (2013, 2017), Hemmati (2021) and Pezeshkian (2024).
  periodLabel: 'Election month'
  coverage:
    from: '1997-05'
    to: '2024-06'
    note: >-
      Each point is the first round, or the only round where no runoff was needed. Runoffs were held in 2005 and 2024. The 2009 figures are the official results, which the losing candidates disputed. Turnout is from the Iran Data Portal, which uses Interior Ministry figures, for 1997 to 2013 and 2021, and from Al Jazeera for 2017 and 2024.
  events:
    - period: '2009-06'
      label: 'Result disputed; Green Movement protests'
      source: 4
    - period: '2021-05'
      label: 'No prominent reformist allowed to run'
      source: 11
    - period: '2024-06'
      label: 'Pezeshkian goes on to win the runoff, 53.7%'
      source: 9
  source: iran-data-portal-1997-khatami-won-69-percent
  readings:
    - id: reform-vote
      label: 'Share of the vote'
      unit: percent
      valueLabel: '% of votes cast, first or only round'
      valuesFrom: >-
        Each election's results page on the Iran Data Portal (Syracuse University), which takes them from Iran's Interior Ministry, for 1997 to 2013 and 2021; Al Jazeera for 2017 and 2024. Where two candidates are grouped, their shares are added: 2005 is Karroubi's 17.2% and Moin's 13.8%; 2009 is Mousavi's 34.2% and Karroubi's 0.87%. 2024 is Pezeshkian's 10.41 million votes of 24.5 million counted.
      lines:
        - name: Reformist or moderate
          points: [{period: '1997-05', value: 69.1}, {period: '2001-06', value: 77.0}, {period: '2005-06', value: 31.0}, {period: '2009-06', value: 35.1}, {period: '2013-06', value: 50.6}, {period: '2017-05', value: 57}, {period: '2021-06', value: 8.4}, {period: '2024-06', value: 42.5}]
        - name: Turnout
          points: [{period: '1997-05', value: 79.9}, {period: '2001-06', value: 66.8}, {period: '2005-06', value: 62.8}, {period: '2009-06', value: 85.2}, {period: '2013-06', value: 72.9}, {period: '2017-05', value: 73}, {period: '2021-06', value: 48.8}, {period: '2024-06', value: 40}]
      reference: {value: 50, label: '50% needed to win outright'}
observationMarks:
  reformists-won-when-on-the-ballot: {lines: ["Reformist or moderate", "Turnout"], from: "1997-05", to: "2024-06"}
  low-points-had-reasons: {lines: ["Reformist or moderate", "Turnout"], from: "2005-06", to: "2021-06"}
  vetting-limits-the-choice: {whole: true}
  about: {whole: true}
---
## Observations {#votes-for-reformists--observations-reform-vote}

### Reformists and moderates won five of the last eight elections {#votes-for-reformists--reformists-won-when-on-the-ballot}

Khatami won in 1997 and 2001 with 69% and 77%, Rouhani in 2013 and 2017 with 51% and 57%, and Pezeshkian in 2024 in a runoff, with 53.7% (chart). Turnout in 1997 was 80%. [1](#source-votes-for-reformists-1) [2](#source-votes-for-reformists-2) [5](#source-votes-for-reformists-5) [6](#source-votes-for-reformists-6) [9](#source-votes-for-reformists-9)

The sources call Khatami's movement reformist, and Rouhani, Hemmati and Pezeshkian moderate. [16](#source-votes-for-reformists-16) [14](#source-votes-for-reformists-14) [15](#source-votes-for-reformists-15) [9](#source-votes-for-reformists-9)

### The three losses came with a split, a disputed count and a ban {#votes-for-reformists--low-points-had-reasons}

- **2005.** Two reformists split the vote, and the hardliner Ahmadinejad won the runoff. [3](#source-votes-for-reformists-3) [12](#source-votes-for-reformists-12)
- **2009.** The official count gave Ahmadinejad 63%. Mousavi and Karroubi, the reformists, said it was rigged. [4](#source-votes-for-reformists-4) [13](#source-votes-for-reformists-13)
- **2021.** No prominent reformist was allowed to run. Turnout fell to 48.8%, then a record low. [11](#source-votes-for-reformists-11) [7](#source-votes-for-reformists-7)

## Subtleties {#votes-for-reformists--subtleties-reform-vote}

### Voters choose only among candidates the Guardian Council allows {#votes-for-reformists--vetting-limits-the-choice}

Of 238 people who registered in 1997, four were allowed to run. In 2024 six of more than 80 were. [1](#source-votes-for-reformists-1) [17](#source-votes-for-reformists-17) Iran's elections are not free, and the president answers to the Supreme Leader. What the chart shows is which of the allowed candidates voters preferred.

### About this chart's data {#votes-for-reformists--about}

**Who counts as reformist or moderate.** Our grouping, from the sources' own words for each candidate. Rafsanjani, who led the 2005 first round, is left out: the sources call him neither.

**Turnout.** Votes cast as a share of eligible voters, from the Interior Ministry as the Iran Data Portal and Al Jazeera report it. The 2017 figure is from Al Jazeera's 2021 summary. [10](#source-votes-for-reformists-10)
