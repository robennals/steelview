---
formerly: asylum-claims-and-decisions/per-head-series
sources:
  - eurostat-2026-eu-1-5-applicants-per-1000
  - migration-observatory-2026-uk-5th-most-applicants
series:
  title: 'Asylum claims per 1,000 residents'
  subtitle: 'UK, EU27, Germany, France, Spain and Italy, 2014–2025'
  description: >-
    First-time asylum applicants per 1,000 residents in the EU27 as a whole and in the four EU countries the Home Office names as receiving the most claims, against people claiming asylum in the UK per 1,000 residents.
  periodLabel: Year
  coverage:
    from: '2014'
    to: '2025'
    note: >-
      Eurostat's EU27 aggregate of first-time applicants begins in 2014, so every line starts there. Spain's 2025 figures are provisional.
  breaks: []
  source: eurostat-2026-asylum-applicants-dataset
  readings:
    - id: per-head
      label: Claims per 1,000 residents
      unit: count
      valueLabel: Asylum applicants per 1,000 residents
      note: >-
        Derived. EU lines divide Eurostat first-time applicants by Eurostat population on 1 January of the same year. The UK line divides Home Office people claiming asylum (Asy_D01, main applicants and dependants) by the UK population on 1 January in the same Eurostat population table, because Eurostat stopped publishing UK asylum applicants after 2019. Over 2014–2019, when both exist, Eurostat's UK first-time applicants and the Home Office count differ by under 3%. Neither count includes repeat applications.
      source: eurostat-2026-population-dataset
      lines:
        - name: United Kingdom
          color: blue
          points:
            - period: '2014'
              value: 0.5
            - period: '2015'
              value: 0.62
            - period: '2016'
              value: 0.6
            - period: '2017'
              value: 0.52
            - period: '2018'
              value: 0.58
            - period: '2019'
              value: 0.69
            - period: '2020'
              value: 0.56
            - period: '2021'
              value: 0.87
            - period: '2022'
              value: 1.41
            - period: '2023'
              value: 1.28
            - period: '2024'
              value: 1.52
            - period: '2025'
              value: 1.47
        - name: EU27
          points:
            - period: '2014'
              value: 1.2
            - period: '2015'
              value: 2.75
            - period: '2016'
              value: 2.63
            - period: '2017'
              value: 1.4
            - period: '2018'
              value: 1.27
            - period: '2019'
              value: 1.41
            - period: '2020'
              value: 0.93
            - period: '2021'
              value: 1.2
            - period: '2022'
              value: 1.96
            - period: '2023'
              value: 2.34
            - period: '2024'
              value: 2.03
            - period: '2025'
              value: 1.49
        - name: Germany
          color: grey
          points:
            - period: '2014'
              value: 2.14
            - period: '2015'
              value: 5.44
            - period: '2016'
              value: 8.79
            - period: '2017'
              value: 2.4
            - period: '2018'
              value: 1.96
            - period: '2019'
              value: 1.72
            - period: '2020'
              value: 1.23
            - period: '2021'
              value: 1.78
            - period: '2022'
              value: 2.62
            - period: '2023'
              value: 3.96
            - period: '2024'
              value: 2.75
            - period: '2025'
              value: 1.35
        - name: France
          color: grey
          points:
            - period: '2014'
              value: 0.89
            - period: '2015'
              value: 1.06
            - period: '2016'
              value: 1.15
            - period: '2017'
              value: 1.38
            - period: '2018'
              value: 1.89
            - period: '2019'
              value: 2.06
            - period: '2020'
              value: 1.21
            - period: '2021'
              value: 1.53
            - period: '2022'
              value: 2.02
            - period: '2023'
              value: 2.12
            - period: '2024'
              value: 1.89
            - period: '2025'
              value: 1.69
        - name: Spain
          color: grey
          points:
            - period: '2014'
              value: 0.12
            - period: '2015'
              value: 0.31
            - period: '2016'
              value: 0.34
            - period: '2017'
              value: 0.71
            - period: '2018'
              value: 1.13
            - period: '2019'
              value: 2.46
            - period: '2020'
              value: 1.83
            - period: '2021'
              value: 1.31
            - period: '2022'
              value: 2.45
            - period: '2023'
              value: 3.34
            - period: '2024'
              value: 3.4
            - period: '2025'
              value: 2.87
        - name: Italy
          color: grey
          points:
            - period: '2014'
              value: 1.05
            - period: '2015'
              value: 1.37
            - period: '2016'
              value: 2.01
            - period: '2017'
              value: 2.11
            - period: '2018'
              value: 0.89
            - period: '2019'
              value: 0.59
            - period: '2020'
              value: 0.36
            - period: '2021'
              value: 0.76
            - period: '2022'
              value: 1.31
            - period: '2023'
              value: 2.21
            - period: '2024'
              value: 2.56
            - period: '2025'
              value: 2.18
observationMarks:
  uk-per-head-now-at-eu-average: {lines: ["United Kingdom", "EU27"], at: "2025"}
---
## Observations {#per-head-series--observations-per-head}

### Per head, UK claims rose to the EU average {#per-head-series--uk-per-head-now-at-eu-average}

In every year from 2014 to 2024 the UK received fewer claims per head than the EU27 as a whole. The gap closed as UK claims rose and EU claims fell: in 2025 the UK received about 15 claims per 10,000 residents and the EU 1.5 per thousand, the same rate. [2](#source-per-head-series-2) [1](#source-per-head-series-1) Germany, which received the most claims per head of the large countries in 2015–2016 and again in 2023, fell below the UK in 2025.
