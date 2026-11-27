---
formerly: safe-and-legal-routes/route-rules
sources:
  - stance: supports
    quote: >-
      It is correct that there is currently no 2025/2026 quota for new referrals to the UKRS. However, there continue to be arrivals under the scheme as we prioritise facilitating the relocation of individuals who have already been accepted for resettlement.
    title: >-
      Letter from Lord Lemos to Lord German on UNHCR quotas for the UK Resettlement Scheme and the UK-France agreement (DEP2025-0620)
    url: >-
      https://data.parliament.uk/DepositedPapers/Files/DEP2025-0620/Letter_from_Lord_Lemos_to_Lord_German.pdf
    publisher: Home Office
    date: '2025-09-17'
  - stance: supports
    quote: >-
      The government expects the total arrivals across UK Resettlement and the 3 new community sponsorship routes to number in the hundreds at first, but this will grow into the low thousands as levels of illegal migration fall. A cap will be set each year.
    title: UK Resettlement Scheme reopens for new referrals
    url: >-
      https://www.gov.uk/government/news/uk-resettlement-scheme-reopens-for-new-referrals
    publisher: Home Office
    date: '2026-09-28'
  - stance: supports
    quote: To claim asylum in the UK, a person must be in the UK. It is usually not possible to apply from outside the country, such as at a UK embassy abroad. A recent (and limited) exception to this has been the UK’s one-in-one-out returns deal with France, which since July 2025 has enabled some people who arrived in the UK by small boat to be returned to France, in exchange for the UK receiving an equal number of migrants from France, who may apply to come to the UK legally where they can then apply for asylum.
    title: Asylum in the UK
    url: https://migrationobservatory.ox.ac.uk/resources/briefings/asylum-in-the-uk/
    publisher: Migration Observatory, University of Oxford
    date: 2026-07-14
  - stance: supports
    quote: Since March 2022, 131,000 Ukrainians have arrived in the UK through the Homes for Ukraine scheme (the scheme). The scheme is uncapped in terms of arrivals. Neither the Home Office nor the Department for Levelling Up, Housing & Communities (DLUHC) formally forecast the number of arrivals the UK could expect under the scheme before launching it.
    title: "Investigation into the Homes for Ukraine scheme: summary"
    url: https://www.nao.org.uk/wp-content/uploads/2023/10/investigation-into-the-homes-for-ukraine-scheme-summary.pdf
    publisher: National Audit Office
    date: 2023-10
  - stance: complicates
    quote: z' in the table indicate that the scheme was not open during that time period, percentages where the base number is less than 50, and percentages where the route has not been open for the duration of the years compared. Yearly totals may also not relate to a full 12 month period if a scheme opened or closed during that year.
    title: "Safe and legal (humanitarian) routes summary tables, year ending June 2026: Notes"
    url: https://www.gov.uk/government/statistical-data-sets/immigration-system-statistics-data-tables
    fileUrl: https://assets.publishing.service.gov.uk/media/6a85c59054bcee010d514573/safe-legal-routes-summary-tables-jun-2026.ods
    localFile: datasets/assets.publishing.service.gov.uk/safe-legal-routes-summary-tables-jun-2026.ods
    publisher: Home Office
    date: 2026-08-27
  - stance: supports
    quote: A total of 22,157 people were resettled between 2014 and 2021 under the Vulnerable Persons Resettlement Scheme and Vulnerable Children’s Resettlement Scheme (VCRS) schemes, the majority of whom were Syrian nationals. The UK Resettlement Scheme has resettled 4,589 refugees since its launch in 2021.
    title: How many people come to the UK via safe and legal (humanitarian) routes?
    url: https://www.gov.uk/government/statistics/immigration-system-statistics-year-ending-june-2026/how-many-people-come-to-the-uk-via-safe-and-legal-humanitarian-routes
    publisher: Home Office
    date: 2026-08-27
figure:
  kind: dataTable
  title: Who can use a route, and any limit
  subtitle: UK rules on numbers and where a person applies
  description: Where a person must be to claim asylum, and whether the number of people on two humanitarian routes is limited.
  caption: One row per route
  sources:
    - 3
    - 4
    - 2
  columns:
    - key: route
      label: Route
      rowHeader: true
    - key: rule
      label: Rule
      sortable: false
  rows:
    - route: Asylum claim
      rule:
        value: A person must be in the UK; applying from abroad is usually not possible
        sources:
          - 3
    - route: Homes for Ukraine
      rule:
        value: Uncapped in terms of arrivals
        sources:
          - 4
    - route: UK Resettlement Scheme, from September 2026
      rule:
        value: A cap set each year
        sources:
          - 2
    - route: UK Resettlement Scheme, 2021 to June 2026
      rule:
        value: 4,589 refugees resettled; no quota for new referrals in 2025/26
        sources:
          - 5
          - 1
observationMarks:
  claim-must-be-made-in-uk: {"rows": ["Asylum claim"]}
  ukraine-scheme-uncapped: {"rows": ["Homes for Ukraine"]}
  ukrs-total-and-quota: {"rows": ["UK Resettlement Scheme, 2021 to June 2026"]}
---
## Observations {#route-rules--observations-route-rules}

### A person must be in the UK to claim asylum {#route-rules--claim-must-be-made-in-uk}

It is usually not possible to apply from abroad. The pilot with France has been a limited exception. [3](#source-route-rules-3)

### Homes for Ukraine had no cap on arrivals {#route-rules--ukraine-scheme-uncapped}

The National Audit Office found the scheme uncapped, with no formal forecast of arrivals made before its launch. [4](#source-route-rules-4)

### The UK Resettlement Scheme has resettled 4,589 refugees since 2021 {#route-rules--ukrs-total-and-quota}

It had no quota for new referrals in 2025/26, and reopened in September 2026. [5](#source-route-rules-5) [1](#source-route-rules-1)
