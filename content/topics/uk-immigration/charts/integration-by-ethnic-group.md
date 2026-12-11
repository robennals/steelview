---
sources:
  - casey-2016-segregation-highest-pakistani-bangladeshi
  - ons-2014-inter-ethnic-relationships-by-ethnic-group-table
  - ons-census-2021-ethnic-group-by-national-identity-by-country-of-birth
  - ons-2014-bangladeshi-pakistani-least-in-inter-ethnic-couples
  - catney-2023-segregation-declined-for-all-groups
figure:
  kind: barChart
  title: 'Integration by ethnic group'
  subtitle: 'England and Wales: partners of another ethnic group (2011) and UK-born people giving a UK identity (2021)'
  description: "For the largest ethnic groups: the share of people living as a couple whose partner is of another ethnic group, in 2011, and the share of people born in the UK who gave a UK national identity, alone or with another, in 2021. Each bar's detail gives the group's residential segregation in 2011."
  valueLabel: "Share (%)"
  categoryLabel: "Ethnic group"
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: none
  sources: [1, 2, 3]
  valuesFrom: >-
    UK identity: Census 2021 custom dataset for all usual residents in England and Wales, built with the ONS "Create a custom dataset" service: ethnic group (20 categories) by national identity (4 categories) by country of birth (3 categories). Partner of another ethnic group: ONS 2014, Table 1.
  series:
    - {key: mixed, label: "Partner of another ethnic group, 2011"}
    - {key: identity, label: "UK-born with a UK identity, 2021"}
  items:
    - {label: "Pakistani", values: {mixed: 9, identity: 98.3}, highlight: true, detail: "Segregation index across wards, 2011: 70, the highest of any group."}
    - {label: "Bangladeshi", values: {mixed: 7, identity: 98.2}, highlight: true, detail: "Segregation index across wards, 2011: 67."}
    - {label: "Indian", values: {mixed: 12, identity: 97.1}, detail: "Segregation index across wards, 2011: 57."}
    - {label: "Black African", values: {mixed: 22, identity: 93.0}, detail: "Segregation index across wards, 2011: 59."}
    - {label: "Chinese", values: {mixed: 31, identity: 93.7}, detail: "Segregation index across wards, 2011: 42, the lowest of any group."}
    - {label: "Black Caribbean", values: {mixed: 43, identity: 99.0}, detail: "Segregation index across wards, 2011: 62."}
    - {label: "White Irish", values: {mixed: 71, identity: 71.6}, detail: "No segregation index is given for this group."}
    - {label: "White British", values: {mixed: 4, identity: 99.6}, detail: "Segregation index across wards, 2011, for all White groups together: 56."}
  note: >-
    Segregation: the index of dissimilarity across wards, from Catney (2015) as charted in the Casey Review; the review's chart gives "White" as a whole, shown here in the White British row, and no value for White Irish. Values by group for 2021 have been published only as a chart image; Catney and colleagues (2023) report that segregation fell for every group from 1991 to 2021. Partner: people aged 16 and over living as a couple (married, civil partnership or cohabiting) whose partner gave a different one of the census's 18 ethnic groups; large groups have more partners of their own group to choose from, which is part of why the White British share is lowest. UK identity: Census 2021 custom table of ethnic group by national identity by country of birth, people born in the UK of all ages; a UK identity is British, English, Welsh, Scottish, Northern Irish or Cornish, ticked alone or with another. Shares are calculated from the ONS's published counts. Ethnic group is not country of birth or religion.
observationMarks:
  pakistani-bangladeshi-most-separate: {rows: ["Pakistani", "Bangladeshi", "Chinese"]}
  south-asian-partners-least-mixed: {rows: ["Pakistani", "Bangladeshi", "Black Caribbean", "Chinese", "White British"]}
  uk-born-identify-as-british: {rows: ["Pakistani", "Bangladeshi", "Black African", "Chinese", "White Irish"]}
---
## Observations {#integration-by-ethnic-group--observations-integration-by-ethnic-group}

### Pakistani and Bangladeshi people lived the most apart in 2011 {#integration-by-ethnic-group--pakistani-bangladeshi-most-separate}

On the index of dissimilarity across wards, residential segregation in 2011 was highest for the Pakistani (70) and Bangladeshi (67) groups, and lowest for the Chinese group (42). The Casey Review found no reduction in Pakistani segregation after 2001. Segregation then fell for every ethnic group by 2021. [1](#source-integration-by-ethnic-group-1) [5](#source-integration-by-ethnic-group-5)

### Bangladeshi and Pakistani people were the least likely minorities to have a partner of another group {#integration-by-ethnic-group--south-asian-partners-least-mixed}

Of people living as a couple in 2011, 7% of Bangladeshi and 9% of Pakistani people had a partner of another ethnic group, against more than four in ten Black Caribbean and about three in ten Chinese people. Only White British people, the largest group, were lower, at 4%. The ONS says cultural, racial and religious differences are likely to play a part in the low rates for people from South Asian backgrounds. [2](#source-integration-by-ethnic-group-2) [4](#source-integration-by-ethnic-group-4)

### Almost all UK-born Pakistani and Bangladeshi people give a UK identity {#integration-by-ethnic-group--uk-born-identify-as-british}

Of people born in the UK, nearly all in the Pakistani and Bangladeshi groups (98 in 100) gave a UK national identity in 2021, more than in the Black African or Chinese groups (about 93 in 100) and far more than in the White Irish group (about seven in ten). [3](#source-integration-by-ethnic-group-3)
