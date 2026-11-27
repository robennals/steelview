---
formerly: asylum-claims-and-decisions/grant-rate-series
sources:
  - stance: supports
    quote: >-
      Figure 2 shows that the grant rate was 38% in YE June 2026. This was lower than the grant rate of 48% in YE June 2025, and substantially below the peak grant rate of 77% in the YE September 2022.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: complicates
    quote: >-
      The overall grant rate can vary for a number of reasons, including the mix of nationalities claiming asylum, the objective country situation at the date of decision, and the protection needs of those who claim asylum in the UK. It can also be affected by operational resourcing and policy decisions, such as changes to the types of cases prioritised for decisions.
    title: How many people are granted asylum in the UK?
    url: >-
      https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-are-granted-asylum-in-the-uk
    publisher: Home Office
    date: '2026-08-27'
  - stance: supports
    quote: >-
      In 2022, the share of asylum applications (main applicants) receiving a grant at the initial decision rose to a record high of 76%, which was much higher than in previous years. In 2018, the initial decision grant rate was 33% (Figure 5). Many factors could have driven the change. One contributing factor, but not the only explanation, was an increase in the number of nationalities whose asylum application grant rate is typically higher than average, such as Iranians, Syrians and Eritreans. From 2018 to 2022, the grant rate also increased for people of the same nationality in most cases (Figure 5).
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
  - stance: supports
    quote: >-
      This upward trend ended in 2023, when the percentage of successful applications at the initial decision stage dropped to 67%, declining further to 42% in 2025 (Figure 4).
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
  - stance: complicates
    quote: >-
      The decline in overall grant rates may be linked to changes introduced by the Nationality and Borders Act 2022 (NABA), which raised the standard of proof in asylum claims. Applicants are now required to demonstrate, “on the balance of probabilities”, that they would face persecution if returned to their country of origin – a higher threshold than the previous “reasonable degree of likelihood” standard see ‘Understanding the Policy’ above). Among the top 10 nationalities of asylum seekers in 2025, all experienced rising grant rates between 2018 and 2022, followed by a decline from 2023, except for Sudanese nationals (Figure 5).
    title: Asylum and refugee resettlement in the UK
    url: >-
      https://migrationobservatory.ox.ac.uk/resources/briefings/migration-to-the-uk-asylum/
    publisher: 'The Migration Observatory, University of Oxford'
    date: '2026-07-14'
series:
  title: 'Share of asylum claims granted'
  subtitle: 'At the first decision, UK, 2001–2025'
  description: >-
    Grants of refugee status, humanitarian protection or other leave as a share of grants plus refusals, main applicants, by the year the initial decision was made. Withdrawals, administrative outcomes and appeals are excluded.
  periodLabel: Year of decision
  coverage:
    from: '2001'
    to: '2025'
    note: >-
      The full calendar-year run of the Home Office initial decisions dataset; 2026 is a half year and is left off.
  events:
    - period: '2022'
      label: Nationality and Borders Act raises the standard of proof
      note: Applicants must now show "on the balance of probabilities" that they would face persecution, a higher threshold than before.
      source: 5
  breaks:
    - period: '2003'
      label: Exceptional leave replaced
      note: >-
        Home Office: "Exceptional Leave to Remain, which was superseded by Discretionary Leave and Humanitarian Protection in 2003". Both versions count as grants here.
    - period: '2013'
      label: New forms of other leave
      note: >-
        Home Office: grants under family and private life rules from 9 July 2012, and "Leave Outside the Rules" and "UASC leave" from 1 April 2013, are counted as other grants.
  source:
    stance: supports
    quote: 'Asy_D02: Asylum initial decisions, 2001 Q1 to 2026 Q2 - dataset'
    title: >-
      Asylum claims and initial decisions detailed datasets, year ending June 2026
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c2d7c9205b515d421eeb/asylum-claims-datasets-jun-2026.xlsx
    localFile: datasets/assets.publishing.service.gov.uk/asylum-claims-datasets-jun-2026.xlsx
    publisher: Home Office
    date: '2026-08-27'
  readings:
    - id: grant-rate
      label: Initial grant rate
      unit: percent
      valueLabel: Share of initial decisions that were grants
      lines:
        - name: All nationalities (main applicants)
          points:
            - period: '2001'
              value: 26.2
            - period: '2002'
              value: 34.0
            - period: '2003'
              value: 17.1
            - period: '2004'
              value: 12.1
            - period: '2005'
              value: 17.3
            - period: '2006'
              value: 21.4
            - period: '2007'
              value: 26.4
            - period: '2008'
              value: 30.4
            - period: '2009'
              value: 27.8
            - period: '2010'
              value: 25.7
            - period: '2011'
              value: 32.5
            - period: '2012'
              value: 36.1
            - period: '2013'
              value: 37.7
            - period: '2014'
              value: 41.2
            - period: '2015'
              value: 39.9
            - period: '2016'
              value: 34.0
            - period: '2017'
              value: 31.9
            - period: '2018'
              value: 32.9
            - period: '2019'
              value: 52.0
            - period: '2020'
              value: 46.3
            - period: '2021'
              value: 72.2
            - period: '2022'
              value: 75.9
            - period: '2023'
              value: 67.2
            - period: '2024'
              value: 47.3
            - period: '2025'
              value: 42.1
observationMarks:
  standard-of-proof: {lines: ["All nationalities (main applicants)"], from: "2022", to: "2025"}
  grant-rate-over-time: {lines: ["All nationalities (main applicants)"], from: "2022", to: "2025", at: "2022"}
---
## Observations {#grant-rate-series--observations-grant-rate}

### The initial grant rate rose to a peak in 2022 and has since fallen back {#grant-rate-series--grant-rate-over-time}

The grant rate was low in the 2000s, rose through the 2010s and reached a record 76% in 2022, partly because more claims came from nationalities usually granted at high rates and partly because rates rose within nationalities. [3](#source-grant-rate-series-3) It fell to 42% in 2025 and 38% in the year to June 2026, against a rolling-year peak of 77% in the year to September 2022. [4](#source-grant-rate-series-4) [1](#source-grant-rate-series-1) The Home Office says grant rates move with the nationality mix, conditions in claimants' countries, and which cases are prioritised for decision. [2](#source-grant-rate-series-2)

### The Nationality and Borders Act raised the standard of proof {#grant-rate-series--standard-of-proof}

Claims made from 28 June 2022 must show persecution "on the balance of probabilities", a higher bar than before. The Migration Observatory says the fall "may be linked" to this change; no published analysis measures how much it contributed. [5](#source-grant-rate-series-5)

## More {#grant-rate-series--more-grant-rate}

Grant rates exclude withdrawn claims, so they describe decided claims, not all claims.
