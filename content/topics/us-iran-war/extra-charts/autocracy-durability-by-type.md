---
sources:
  - gwf-2014-iran-counted-with-party-regimes                  # 1
  - gwf-2014-how-autocratic-regimes-ended-codes               # 2
  - ibei-2008-sanctions-topple-personalists-not-party-regimes # 3
figure:
  kind: barChart
  title: How often each kind of dictatorship fell
  subtitle: Share of years in which the regime ended, 280 autocracies, 1946–2010
  description: >-
    For each of the four kinds of autocratic regime in the Geddes–Wright–Frantz data, the share of its years in power in which it fell.
    GWF count Iran's Islamic Republic with the party-based regimes. Each row opens to show the counts.
  valueLabel: '% of regime-years in which the regime ended'
  categoryLabel: Kind of regime
  format: {unit: percent, decimals: 1}
  sort: value
  sources: [1, 2]
  valuesFrom: 'Steelview calculation from the GWF Autocratic Regimes 1.2 country-year file (GWFtscs: gwf_regimetype, gwf_fail), regime types collapsed as the GWF codebook proposes'
  note: >-
    Derived, not published. Regime-years are the rows of GWF's country-year file, one per regime per year, 1946–2010; a failure is a year in which gwf_fail is 1. Military regimes had the fewest regime-years and party-based ones the most. The kinds are GWF's collapsed categories: party-based includes party-military, party-personal and oligarchy regimes and Iran 1979–2010; military includes indirect military and military-personal.
    Iran's 31 regime-years have no failure. A regime that has lasted is more likely to be one that lasts, so these rates describe the record, not any one regime's future.
  items:
    - {label: Military, value: 13.1, detail: '76 endings among 78 regimes'}
    - {label: Personalist, value: 6.7, detail: '77 endings among 100 regimes'}
    - {label: Party-based, value: 2.6, highlight: true, detail: '58 endings among 83 regimes, including Iran 1979–'}
    - {label: Monarchy, value: 2.0, detail: '12 endings among 19 regimes'}
observationMarks:
  party-regimes-last: {rows: ["Party-based", "Monarchy", "Military"]}
  sanctions-and-regime-type: {rows: ["Party-based", "Personalist"]}
---
## Observations {#autocracy-durability-by-type--observations-autocracy-durability-by-type}

### Party-based regimes and monarchies fell far less often than military ones {#autocracy-durability-by-type--party-regimes-last}

In any year, a military regime was about five times as likely to fall as a party-based one. Geddes, Wright and Frantz count Iran's Islamic Republic with the party-based regimes. [1](#source-autocracy-durability-by-type-1)

## Subtleties {#autocracy-durability-by-type--subtleties-autocracy-durability-by-type}

### Sanctions have toppled personalist rulers more than party regimes {#autocracy-durability-by-type--sanctions-and-regime-type}

Escribà-Folch and Wright find personalist regimes "more likely to be affected by sanctions", while sanctions are "basically ineffective when targeting single-party or military regimes". [3](#source-autocracy-durability-by-type-3)
