---
sources:
  - bls-2025-metro-wages-by-occupation-tables
  - zillow-2026-home-values-in-30-largest-metros
  - freddie-mac-2026-mortgage-rate-7-15-percent
figure:
  kind: "barChart"
  title: "Home prices against key workers’ pay"
  subtitle: "Years of median pay a typical home costs, 30 largest US metros, 2025–26"
  description: "The typical home value divided by a year’s median pay for a registered nurse, a police patrol officer and an elementary school teacher. Open a row for the dollar amounts."
  valueLabel: "Years of median pay"
  categoryLabel: "Metro area"
  format: {"unit": "number", "decimals": 1}
  sort: "none"
  style: "dumbbell"
  reference: {"value": 3.8, "label": "Most one paycheck can finance"}
  series:
    - {"key": "nurse", "label": "Nurse"}
    - {"key": "police", "label": "Police officer"}
    - {"key": "teacher", "label": "Teacher"}
  sources: [1, 2, 3]
  valuesFrom: "BLS Occupational Employment and Wage Statistics, May 2025, annual median wage by metro area (occupations 29-1141, 33-3051 and 25-2021); Zillow metro home values, November 2026"
  note: "Home values are for November 2026 and pay for May 2025, the latest published, so the ratios are slightly too high. The line at 3.8 is our calculation: the home a buyer could finance putting a tenth down, with a 30-year loan at 7.15% and just over a quarter of pay (0.28) going to the loan. Property tax and insurance would lower it. It is a rule of thumb: many households have two incomes, and many buyers want less than the typical home. Pay is for the whole metro area, before overtime."
  items:
    - {"label": "Los Angeles", "values": {"nurse": 7.0, "police": 7.7, "teacher": 9.3}, "detail": "Typical home $943,434. Median pay: nurse $135,560, police officer $121,980, teacher $101,860."}
    - {"label": "Boston", "values": {"nurse": 6.7, "police": 9.2, "teacher": 7.3}, "detail": "Typical home $715,900. Median pay: nurse $106,180, police officer $78,180, teacher $98,060."}
    - {"label": "San Diego", "values": {"nurse": 6.6, "police": 8.3, "teacher": 9.5}, "detail": "Typical home $917,844. Median pay: nurse $139,520, police officer $110,400, teacher $97,000."}
    - {"label": "New York", "values": {"nurse": 6.1, "police": 6.9, "teacher": 7.5}, "detail": "Typical home $725,529. Median pay: nurse $119,720, police officer $105,540, teacher $96,900."}
    - {"label": "San Francisco", "values": {"nurse": 6.0, "police": 8.5, "teacher": 11.0}, "detail": "Typical home $1,118,402. Median pay: nurse $186,610, police officer $132,000, teacher $101,860."}
    - {"label": "Washington, DC", "values": {"nurse": 5.5, "police": 6.7, "teacher": 7.1}, "detail": "Typical home $561,998. Median pay: nurse $102,710, police officer $84,000, teacher $79,470."}
    - {"label": "Seattle", "values": {"nurse": 5.5, "police": 6.1, "teacher": 6.8}, "detail": "Typical home $702,623. Median pay: nurse $128,260, police officer $115,120, teacher $102,920."}
    - {"label": "Denver", "values": {"nurse": 5.4, "police": 5.3, "teacher": 7.1}, "detail": "Typical home $544,524. Median pay: nurse $101,130, police officer $101,970, teacher $76,910."}
    - {"label": "Miami", "values": {"nurse": 5.2, "police": 5.9, "teacher": 8.1}, "detail": "Typical home $474,968. Median pay: nurse $91,380, police officer $79,840, teacher $58,300."}
    - {"label": "Orlando", "values": {"nurse": 4.5, "police": 6.0, "teacher": 6.3}, "detail": "Typical home $377,509. Median pay: nurse $83,550, police officer $63,010, teacher $60,190."}
    - {"label": "Phoenix", "values": {"nurse": 4.3, "police": 5.1, "teacher": 7.3}, "detail": "Typical home $434,711. Median pay: nurse $100,830, police officer $85,050, teacher $59,180."}
    - {"label": "Riverside", "values": {"nurse": 4.3, "police": 5.7, "teacher": 5.8}, "detail": "Typical home $576,252. Median pay: nurse $133,940, police officer $101,870, teacher $98,520."}
    - {"label": "Tampa", "values": {"nurse": 4.1, "police": 4.7, "teacher": 5.9}, "detail": "Typical home $353,746. Median pay: nurse $85,470, police officer $75,710, teacher $60,120."}
    - {"label": "Charlotte", "values": {"nurse": 4.1, "police": 5.9, "teacher": 6.4}, "detail": "Typical home $374,760. Median pay: nurse $90,620, police officer $63,190, teacher $58,680."}
    - {"label": "Portland", "values": {"nurse": 4.1, "police": 5.4, "teacher": 6.4}, "detail": "Typical home $528,887. Median pay: nurse $130,310, police officer $97,200, teacher $82,330."}
    - {"label": "Austin", "values": {"nurse": 4.1, "police": 4.9, "teacher": 6.6}, "detail": "Typical home $405,097. Median pay: nurse $97,890, police officer $82,290, teacher $61,270."}
    - {"label": "Las Vegas", "values": {"nurse": 4.0, "police": 5.3, "teacher": 6.4}, "detail": "Typical home $414,829. Median pay: nurse $103,940, police officer $77,750, teacher $65,040."}
    - {"label": "Baltimore", "values": {"nurse": 3.9, "police": 5.1, "teacher": 5.1}, "detail": "Typical home $390,230. Median pay: nurse $99,550, police officer $76,530, teacher $76,400."}
    - {"label": "Philadelphia", "values": {"nurse": 3.8, "police": 4.3, "teacher": 4.8}, "detail": "Typical home $381,057. Median pay: nurse $101,180, police officer $89,580, teacher $78,570."}
    - {"label": "Atlanta", "values": {"nurse": 3.7, "police": 6.1, "teacher": 4.8}, "detail": "Typical home $369,231. Median pay: nurse $100,490, police officer $60,910, teacher $76,570."}
    - {"label": "Minneapolis", "values": {"nurse": 3.7, "police": 3.9, "teacher": 4.8}, "detail": "Typical home $378,961. Median pay: nurse $103,040, police officer $97,190, teacher $79,730."}
    - {"label": "Cincinnati", "values": {"nurse": 3.6, "police": 3.7, "teacher": 4.6}, "detail": "Typical home $300,960. Median pay: nurse $83,650, police officer $80,410, teacher $64,740."}
    - {"label": "Chicago", "values": {"nurse": 3.5, "police": 3.3, "teacher": 4.5}, "detail": "Typical home $352,617. Median pay: nurse $100,490, police officer $107,810, teacher $78,390."}
    - {"label": "Dallas", "values": {"nurse": 3.5, "police": 3.8, "teacher": 5.4}, "detail": "Typical home $352,151. Median pay: nurse $101,420, police officer $92,910, teacher $65,070."}
    - {"label": "Sacramento", "values": {"nurse": 3.3, "police": 5.1, "teacher": 5.5}, "detail": "Typical home $565,718. Median pay: nurse $171,460, police officer $111,460, teacher $103,390."}
    - {"label": "St. Louis", "values": {"nurse": 3.2, "police": 3.7, "teacher": 4.4}, "detail": "Typical home $268,895. Median pay: nurse $83,180, police officer $73,240, teacher $60,650."}
    - {"label": "Houston", "values": {"nurse": 3.0, "police": 4.0, "teacher": 4.6}, "detail": "Typical home $297,971. Median pay: nurse $99,830, police officer $74,570, teacher $64,500."}
    - {"label": "San Antonio", "values": {"nurse": 2.9, "police": 3.6, "teacher": 4.4}, "detail": "Typical home $269,498. Median pay: nurse $94,370, police officer $73,860, teacher $61,720."}
    - {"label": "Detroit", "values": {"nurse": 2.7, "police": 3.3, "teacher": 4.0}, "detail": "Typical home $257,871. Median pay: nurse $97,280, police officer $78,450, teacher $65,210."}
    - {"label": "Pittsburgh", "values": {"nurse": 2.7, "police": 2.7, "teacher": 2.9}, "detail": "Typical home $222,362. Median pay: nurse $82,370, police officer $83,190, teacher $76,550."}
observationMarks:
  nurse-priced-out-of-most: {"rows": ["Los Angeles", "Boston", "San Diego", "New York", "San Francisco", "Washington, DC", "Seattle", "Denver", "Miami", "Orlando", "Phoenix", "Riverside", "Tampa", "Charlotte", "Portland", "Austin", "Las Vegas", "Baltimore"]}
  teachers-almost-everywhere: {"rows": ["Pittsburgh"]}
  coastal-california-worst: {"rows": ["Los Angeles", "San Diego", "San Francisco"]}
  renting-is-easier: {"whole": true}
---
## Observations {#homes-and-key-workers-pay--observations-homes-and-key-workers-pay}

### A nurse's pay can finance the typical home in 12 of the 30 largest metros {#homes-and-key-workers-pay--nurse-priced-out-of-most}

In the rest, the typical home costs more years of pay than one nurse could borrow against at today's mortgage rate. For a police officer, the count is 7 (chart).

### A teacher's pay is enough only in Pittsburgh {#homes-and-key-workers-pay--teachers-almost-everywhere}

Of the 30 largest metros, it is the one place where an elementary teacher's median pay could finance the typical home alone (chart).

### Los Angeles, San Diego and San Francisco are furthest out of reach {#homes-and-key-workers-pay--coastal-california-worst}

There the typical home costs nine or more years of a teacher's pay (chart).

## Subtleties {#homes-and-key-workers-pay--subtleties-homes-and-key-workers-pay}

### The chart covers buying alone, not renting or sharing {#homes-and-key-workers-pay--renting-is-easier}

Rents are within reach in far more places, and two earners can buy what one cannot. The chart also compares pay with a whole metro area, not with its safest towns, where homes usually cost more.
