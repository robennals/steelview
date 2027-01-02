---
sources:
  - dod-2026-us-casualties-by-category-december   # 1
  - ap-2026-war-cost-48-billion                    # 2
  - npr-2026-war-cost-25-billion                   # 3
  - eia-2026-gasoline-price-weekly-december        # 4
  - task-purpose-2026-865-us-wounded               # 5
  - cbo-2026-war-cost-dod-38-billion               # 6
figure:
  kind: keyFigures
  title: "The Iran war's cost to Americans"
  subtitle: 'US military deaths and wounded, Pentagon cost and pump prices, to December 2026'
  description: "Four running totals of what the war has cost the US: service members who died or were wounded, the Pentagon's cost estimate and the price of gas."
  figures:
    - {value: 25, asPublished: '"total":"15" … "total":"10"', format: {unit: count}, label: 'US service members died in the war, 11 of them in hostile action', period: '2026-12-31', periodLabel: 'Defense Department count, to 31 Dec 2026', source: 1}
    - {value: 889, asPublished: '"total":"420" … "total":"469"', format: {unit: count}, label: 'US service members wounded in action', period: '2026-12-31', periodLabel: 'Defense Department count, to 31 Dec 2026', source: 1}
    - value: 48300000000
      asPublished: $48.3 billion
      format: {unit: currency, currency: USD, decimals: 1, compact: true}
      label: "Pentagon's estimate of the war's cost"
      period: '2026-11-13'
      periodLabel: 'To 13 Nov 2026, as given to Congress'
      change: {value: 23300000000, format: {unit: currency, currency: USD, decimals: 1, compact: true}, comparison: "more than the Pentagon's estimate in April"}
      sources: [2, 3]
    - value: 3.318
      asPublished: '3.318'
      format: {unit: currency, currency: USD, decimals: 2}
      label: 'Average price of a gallon of regular gas'
      period: '2026-12-28'
      periodLabel: 'Week to 28 Dec 2026'
      change: {value: 0.38, format: {unit: currency, currency: USD, decimals: 2}, comparison: 'more than in the week before the war began'}
      source: 4
---
## Observations {#war-costs-to-americans--observations-war-costs-to-americans}

### The war has cost 25 American lives and $48 billion {#war-costs-to-americans--lives-and-billions}

The Defense Department records 25 deaths in the war by 31 December 2026, the day before major strikes resumed: 15 under Operation Epic Fury and 10 under "Overseas Operations", where it has filed the war's casualties since July. Eleven were in hostile action and 14 were not. [1](#source-war-costs-to-americans-1) [5](#source-war-costs-to-americans-5)

The Pentagon's cost estimate nearly doubled between April and November. [3](#source-war-costs-to-americans-3) [2](#source-war-costs-to-americans-2)

## Subtleties {#war-costs-to-americans--subtleties-war-costs-to-americans}

### What each figure counts {#war-costs-to-americans--what-each-counts}

The cost is the Pentagon's own estimate of its spending on the war, most of it replacing munitions; it leaves out damage to US bases and costs to the wider economy. [2](#source-war-costs-to-americans-2) CBO puts each further month of fighting at $2–3 billion. [6](#source-war-costs-to-americans-6) Gas prices rose by about half to May and have since fallen back most of the way; they also move with world oil markets, not with the war alone. [4](#source-war-costs-to-americans-4)
