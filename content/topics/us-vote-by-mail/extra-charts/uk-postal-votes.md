---
formerly: secret-ballot-and-postal-voting-abroad/uk-postal-votes
sources:
  # 9
  - election-court-2005-birmingham-banana-republic-fraud
  - election-court-2013-birmingham-thousands-votes-falsified
  - election-court-2015-postal-fraud-tower-hamlets
  - uk-legislation-2006-postal-vote-identifiers
series:
  title: 'United Kingdom: postal votes'
  subtitle: 'Share of valid votes, general elections, 1945–2019'
  description: >-
    Postal votes included in the count as a percentage of all valid votes, at every general election.
  periodLabel: General election
  coverage:
    from: '1945'
    to: '2019'
    note: >-
      The Commons Library table runs 1945–2019. The Electoral Commission's 2024 report gives no share of valid votes cast by post, so 2024 is not on the line; its postal figures are in the table further down.
  breaks: []
  events:
    - period: '2001-02'
      label: Postal votes on demand
      note: Voters no longer had to give a reason for a postal vote.
      source: 5
    - period: '2005-04'
      label: Birmingham election court judgment
      note: >-
        Found mass postal-vote fraud in two wards and called it fraud "that would disgrace a banana republic".
      source: 1
    - period: '2006'
      label: Signature and date of birth required for postal votes
      source: 4
    - period: '2008'
      label: Slough election case
      note: Register fraud ("roll-stuffing"); a new election was ordered.
      source: 2
    - period: '2013-07'
      label: Woking election voided
      source: 2
    - period: '2015-04'
      label: Tower Hamlets mayoral election voided
      source: 3
  source: commons-library-2023-uk-postal-votes-since-1945
  readings:
    - id: uk-postal-share
      label: Postal votes as a share of valid votes
      unit: percent
      valueLabel: '% of valid votes'
      note: >-
        From the table's last column. 1974 had two general elections, in February and October. Read from an Internet Archive copy, because the Commons Library site refused automated download.
      lines:
        - name: United Kingdom
          points:
            - {period: '1945', value: 3.9}
            - {period: '1950', value: 1.6}
            - {period: '1951', value: 2.5}
            - {period: '1955', value: 1.9}
            - {period: '1959', value: 2.1}
            - {period: '1964', value: 2.5}
            - {period: '1966', value: 1.8}
            - {period: '1970', value: 2.2}
            - {period: '1974-02', value: 2.0}
            - {period: '1974-10', value: 2.8}
            - {period: '1979', value: 2.2}
            - {period: '1983', value: 2.0}
            - {period: '1987', value: 2.4}
            - {period: '1992', value: 2.0}
            - {period: '1997', value: 2.3}
            - {period: '2001', value: 5.0}
            - {period: '2005', value: 12.7}
            - {period: '2010', value: 18.8}
            - {period: '2015', value: 20.5}
            - {period: '2017', value: 21.7}
            - {period: '2019', value: 21.0}
observationMarks:
  uk-postal-share-rose-after-2001: {lines: ["United Kingdom"], from: "2001", to: "2019"}
---
## Observations {#uk-postal-votes--observations-uk-postal-share}

### Britain's postal vote took off after postal voting on demand in 2001 {#uk-postal-votes--uk-postal-share-rose-after-2001}

For half a century postal votes were a few percent of the UK vote. After voters no longer had to give a reason, in 2001, they reached about a fifth of valid votes by 2010 and stayed there. [5](#source-uk-postal-votes-5)
