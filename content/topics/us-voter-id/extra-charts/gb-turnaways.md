---
formerly: voter-id-rules-in-the-us-and-abroad/gb-turnaways
sources:
  # 24
  - house-commons-electoral-commission-has-found
  - house-commons-general-election-least-electors
  - house-commons-not-possible-attribute-change
  - electoral-commission-means-one-voters-who
  - electoral-commission-these-generally-positive-perceptions
  - electoral-commission-least-people-who-tried
series:
  title: 'Britain: voters turned away for no ID'
  subtitle: 'Share of in-person voters, 2023–2024 elections'
  description: >-
    Share of people who tried to vote in person who were first turned away for lack of accepted ID, and share who did not come back and vote. May 2023 is English local elections; May 2024 is English and Welsh local elections; July 2024 is the UK general election in Great Britain.
  periodLabel: 'Election'
  coverage:
    from: '2023-05'
    to: '2024-07'
    note: >-
      These are the three elections in the Electoral Commission's table. The May 2024 figures come from the 278 authorities that reported before the general election, with only limited checks and no absolute numbers. All are minimums: people reminded by greeters before reaching the ballot desk were not recorded, and some returns were missing or wrong.
  breaks:
    - period: '2024-05'
      label: 'England and Wales; partial data'
      note: >-
        May 2024 covers English and Welsh local authorities, and only the 278 that reported before the general election.
    - period: '2024-07'
      label: 'Local elections to a general election'
      note: >-
        The July 2024 figure covers the UK Parliament election across Great Britain, including Scotland. Turnout and the voters taking part differ between the two kinds of election.
  source: electoral-commission-table-polling-station-voters
  readings:
    - id: gb-turnaway-share
      label: 'Share of people trying to vote in person'
      unit: percent
      valueLabel: '% of in-person voters'
      note: >-
        In people: in May 2023 about 37,000 were first turned away and 14,000 did not return and vote; in July 2024, 50,000 and 16,000. The Commission published no absolute numbers for May 2024.
      lines:
        - name: Initially turned away
          points:
            - {period: '2023-05', value: 0.7}
            - {period: '2024-05', value: 0.6}
            - {period: '2024-07', value: 0.25}
        - name: Did not return and vote
          points:
            - {period: '2023-05', value: 0.25}
            - {period: '2024-05', value: 0.2}
            - {period: '2024-07', value: 0.08}
observationMarks:
  britain-turnaways-small-and-falling: {lines: ["Did not return and vote"], at: "2024-07"}
  britain-turnaways-undercount: {lines: ["Initially turned away"], at: "2024-07"}
  britain-confidence-and-personation: {whole: true}
  turnaways-are-not-fraud-stopped: {lines: ["Initially turned away"], at: "2024-07"}
---
## Observations {#gb-turnaways--observations-gb-turnaway-share}

### Britain's turnaways were small, and fell at each election {#gb-turnaways--britain-turnaways-small-and-falling}

Both lines fell at each round, and by about two-thirds from the 2023 local elections to the 2024 general election. [4](#source-gb-turnaways-4) [6](#source-gb-turnaways-6) At the general election, about 16,000 people, one in every 1,200 in-person voters, did not return and vote. [4](#source-gb-turnaways-4)

### The turnaway figures undercount, and some people stayed home because of the rule {#gb-turnaways--britain-turnaways-undercount}

People reminded of the rule by greeters before reaching the ballot desk were not recorded, and some polling stations sent no return; the Commons Library adds that 20 constituencies sent no data in 2024. [4](#source-gb-turnaways-4) [2](#source-gb-turnaways-2)

About 4% of non-voters in 2024 gave an unprompted reason related to the ID rules, and non-voters in lower social grades were more likely to say they lacked the required ID. [4](#source-gb-turnaways-4) The Commission says it "cannot use these figures to accurately quantify the impact of voter ID on turnout". [4](#source-gb-turnaways-4)

### Confidence in Britain's elections rose, but the effect on personation is unknown {#gb-turnaways--britain-confidence-and-personation}

The share of people who thought voting was safe from fraud rose from 72% at the 2019 general election to 87% in 2024. [5](#source-gb-turnaways-5)

The government's evaluation said it "cannot be determined" whether the checks made personation easier to detect. [3](#source-gb-turnaways-3) Seven polling-station personation allegations in 2024 led to no prosecution. [1](#source-gb-turnaways-1)

## Subtleties {#gb-turnaways--subtleties-gb-turnaway-share}

### Britain's small turnaway rate does not by itself show the rule stopped fraud {#gb-turnaways--turnaways-are-not-fraud-stopped}

The people turned away were people without accepted ID, not detected impostors; the government's evaluation found no way to know whether any personation went undetected. [4](#source-gb-turnaways-4) [3](#source-gb-turnaways-3) The rate measures the rule's cost at the polling station, not its benefit.
