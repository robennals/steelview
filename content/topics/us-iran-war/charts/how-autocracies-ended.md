---
sources:
  - gwf-2014-how-autocratic-regimes-ended-codes           # 1
  - owid-2026-vdem-electoral-democracy-index              # 2
  - gwf-2014-coerced-breakdowns-rarely-bring-democracy    # 3
figure:
  kind: barChart
  title: What followed the fall of a dictatorship
  subtitle: All 223 autocratic regimes that ended 1946–2010, by how each ended
  description: >-
    For every autocratic regime in the Geddes–Wright–Frantz data that ended from 1946 to 2010, the share that was followed by democracy, by how it ended.
    The first bar is the share clearly better ten years on by V-Dem's electoral democracy index, which runs from 0 to 1: a score of at least 0.5, and at least 0.2 above the year before the fall.
    The second is the share Geddes, Wright and Frantz code as followed by a democracy at all. Each row opens to show the counts.
  valueLabel: '% of regimes that ended this way'
  categoryLabel: How the regime ended
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: value
  sources: [1, 2]
  valuesFrom: 'Steelview calculation from the GWF Autocratic Regimes 1.2 country-year file (GWFtscs: gwf_fail_type, gwf_fail_subsregime) and the V-Dem electoral democracy index (v2x_polyarchy, V-Dem 2026 via Our World in Data)'
  note: >-
    Derived, not published. Each regime is counted once, in its last year in the GWF file. "Clearly better" compares V-Dem's score for the year before the regime ended with the score ten years after it ended; the threshold is our choice, and other cut-offs change the counts, though not which kinds of ending did best.
    Six regimes have no V-Dem score for one of the two years (four in North Yemen, South Yemen, South Vietnam) and are left out of the first bar only.
    East Germany is scored as Germany ten years on. GWF's "followed by democracy" is its own coding of the next regime, whether or not it lasted. The data end in 2010, so the Arab Spring and later cases are not here; the chart of individual cases covers them.
  series:
    - {key: better, label: Clearly better 10 years on (V-Dem)}
    - {key: democracy, label: Followed by democracy (GWF)}
  items:
    - {label: Insiders changed the rules, values: {better: 50, democracy: 100}, detail: '5 of 10 clearly better; 10 of 10 followed by democracy. GWF code 1, e.g. Spain 1976'}
    - {label: Popular uprising, values: {better: 34, democracy: 61}, detail: '13 of 38 clearly better; 23 of 38 followed by democracy. GWF code 4, e.g. Iran 1979, Philippines 1986'}
    - {label: 'Election, incumbent not standing', values: {better: 29, democracy: 94}, detail: '9 of 31 clearly better; 29 of 31 followed by democracy. GWF code 3: no candidate backed by the regime ran'}
    - {label: Incumbent lost an election, values: {better: 25, democracy: 86}, detail: '7 of 28 clearly better; 24 of 28 followed by democracy. GWF code 2, e.g. Chile 1989'}
    - {label: Foreign imposition or invasion, values: {better: 20, democracy: 40}, detail: '2 of 10 clearly better; 4 of 10 followed by democracy. GWF code 7, e.g. Iraq 2003, Panama 1989'}
    - {label: Insurgency or civil war, values: {better: 6, democracy: 18}, detail: '1 of 17 clearly better; 3 of 17 followed by democracy. GWF code 6, e.g. Cuba 1959'}
    - {label: Military coup, values: {better: 5, democracy: 9}, detail: '4 of 74 with V-Dem scores clearly better; 7 of 77 followed by democracy. GWF code 5'}
    - {label: New leader changed the rules, values: {better: 0, democracy: 14}, detail: '0 of 6 with V-Dem scores clearly better; 1 of 7 followed by democracy. GWF code 8'}
    - {label: State ended or lost control, values: {better: 0, democracy: 0}, detail: '0 of 3 with V-Dem scores clearly better; 0 of 5 followed by democracy. GWF code 9'}
observationMarks:
  negotiated-endings-did-best: {rows: ["Insiders changed the rules", "Election, incumbent not standing", "Incumbent lost an election"]}
  uprisings-in-between: {rows: ["Popular uprising"]}
  force-rarely-led-to-democracy: {rows: ["Foreign imposition or invasion", "Insurgency or civil war", "Military coup"]}
  two-measures-differ: {rows: ["Election, incumbent not standing", "Incumbent lost an election", "Popular uprising"]}
  small-groups: {rows: ["Insiders changed the rules", "Foreign imposition or invasion", "New leader changed the rules", "State ended or lost control"]}
---
## Observations {#how-autocracies-ended--observations-how-autocracies-ended}

### Regimes that left through elections or insiders' reforms were most often followed by democracy {#how-autocracies-ended--negotiated-endings-did-best}

On GWF's measure, endings where insiders changed the rules or the regime handed power to an election winner were followed by democracy most often. On the stricter V-Dem measure only insiders' reforms stand out; election endings did no better than uprisings. Geddes, Wright and Frantz find that "nearly three-quarters of non-coerced collapses" result in democracy. [3](#source-how-autocracies-ended-3)

### Uprisings did better than force, and on the stricter measure as well as elections {#how-autocracies-ended--uprisings-in-between}

Popular uprisings were followed by democracy more often than coups, insurgencies or invasions, and less often than election defeats on GWF's measure; on V-Dem's, a third were clearly better ten years on, slightly more than election endings. The authors: "popular uprisings are less likely to result in democratization than are opposition election victories". [3](#source-how-autocracies-ended-3) Iran's 1979 revolution is one of the uprisings that brought a new autocracy. [3](#source-how-autocracies-ended-3)

### Endings by force were rarely followed by democracy {#how-autocracies-ended--force-rarely-led-to-democracy}

Coups, insurgencies and foreign invasions had the lowest shares on both measures. The authors find "fewer than one in five coerced regime breakdowns result in democracy", counting uprisings with the coerced endings. [3](#source-how-autocracies-ended-3)

## Subtleties {#how-autocracies-ended--subtleties-how-autocracies-ended}

### The two measures ask different questions {#how-autocracies-ended--two-measures-differ}

GWF's coding asks whether the next government was democratic at all, even briefly. [1](#source-how-autocracies-ended-1) The V-Dem bar asks whether the country scored clearly better a decade later, so it is lower wherever a new democracy slid back. [2](#source-how-autocracies-ended-2)

### Some groups are small {#how-autocracies-ended--small-groups}

Rows that hold ten regimes or fewer can move a lot with one case, so read their shares as rough. Each row opens to show its counts.
