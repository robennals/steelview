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
    The second is the share Geddes, Wright and Frantz code as followed by a democracy at all. Each row opens to show the counts and lists the regimes counted, by country and the year each ended.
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
    - {label: Insiders changed the rules, values: {better: 50, democracy: 100}, detail: '5 of 10 clearly better; 10 of 10 followed by democracy. GWF code 1. Clearly better and followed by democracy: Costa Rica 1949, Spain 1976, Bulgaria 1990, South Africa 1994, Peru 2000. Followed by democracy but not clearly better: Syria 1947, Panama 1955, Paraguay 1993, El Salvador 1994, Pakistan 2008.'}
    - {label: Popular uprising, values: {better: 34, democracy: 61}, detail: '13 of 38 clearly better; 23 of 38 followed by democracy. GWF code 4. Clearly better and followed by democracy: Venezuela 1958, Bolivia 1982, Philippines 1986, South Korea 1987, Czechoslovakia 1989, Romania 1989, Bangladesh 1990, Benin 1990, Mali 1991, Thailand 1992, Serbia 2000, Georgia 2003, Nepal 2006. Followed by democracy but not clearly better: Haiti 1946, South Korea 1960, Sudan 1964, Ecuador 1966, Pakistan 1971, Thailand 1973, Albania 1991, Congo-Brazzaville 1991, Niger 1991, Azerbaijan 1992. Neither clearly better nor followed by democracy: Bolivia 1946, Haiti 1956, Benin 1963, Congo-Brazzaville 1963, Burkina Faso 1966, Madagascar 1972, Ethiopia 1974, Iran 1979, Sudan 1985, Haiti 1986, Myanmar 1988, Armenia 1998, Ivory Coast 2000, Kyrgyzstan 2005, Kyrgyzstan 2010.'}
    - {label: 'Election, incumbent not standing', values: {better: 29, democracy: 94}, detail: '9 of 31 clearly better; 29 of 31 followed by democracy. GWF code 3: no candidate backed by the regime ran. Clearly better and followed by democracy: Greece 1974, Bolivia 1979, Ecuador 1979, Peru 1980, Argentina 1983, Uruguay 1984, Chile 1989, Lesotho 1993, Sierra Leone 1996. Followed by democracy but not clearly better: Argentina 1946, Colombia 1958, Myanmar 1960, Turkey 1961, Peru 1963, Ghana 1969, Benin 1970, Argentina 1973, Ghana 1979, Nigeria 1979, Honduras 1981, Sudan 1986, Pakistan 1988, Haiti 1990, Niger 1999, Nigeria 1999, Burundi 2003, Mauritania 2007, Bangladesh 2008, Guinea 2010. Neither clearly better nor followed by democracy: Honduras 1971, Guatemala 1985.'}
    - {label: Incumbent lost an election, values: {better: 25, democracy: 86}, detail: '7 of 28 clearly better; 24 of 28 followed by democracy. GWF code 2. Clearly better and followed by democracy: Dominican Republic 1978, Turkey 1983, Brazil 1985, Poland 1989, Hungary 1990, Indonesia 1999. Clearly better, though GWF codes the next regime as no democracy: East Germany 1990. Followed by democracy but not clearly better: Turkey 1950, Peru 1956, Thailand 1988, Nicaragua 1990, Nepal 1991, Zambia 1991, Burundi 1993, Central African Republic 1993, Madagascar 1993, Mongolia 1993, Malawi 1994, Sri Lanka 1994, Ghana 2000, Mexico 2000, Senegal 2000, Taiwan 2000, Kenya 2002, Thailand 2007. Neither clearly better nor followed by democracy: Guatemala 1958, Guatemala 1966, Belarus 1994.'}
    - {label: Foreign imposition or invasion, values: {better: 20, democracy: 40}, detail: '2 of 10 clearly better; 4 of 10 followed by democracy. GWF code 7. Clearly better and followed by democracy: Panama 1989, Sierra Leone 1998. Followed by democracy but not clearly better: Laos 1962, Haiti 1994. Neither clearly better nor followed by democracy: Cambodia 1979, Central African Republic 1979, Uganda 1979, El Salvador 1982, Afghanistan 2001, Iraq 2003.'}
    - {label: Insurgency or civil war, values: {better: 6, democracy: 18}, detail: '1 of 17 clearly better; 3 of 17 followed by democracy. GWF code 6. Clearly better and followed by democracy: Liberia 2003. Followed by democracy but not clearly better: Guinea-Bissau 1999, Haiti 2004. Neither clearly better nor followed by democracy: Nepal 1951, Bolivia 1952, Cuba 1959, Dominican Republic 1965, Cambodia 1975, Chad 1979, Nicaragua 1979, Chad 1990, Liberia 1990, Ethiopia 1991, Somalia 1991, Afghanistan 1992, Rwanda 1994, Congo-Kinshasa 1997.'}
    - {label: Military coup, values: {better: 5, democracy: 9}, detail: '4 of 74 with V-Dem scores clearly better; 7 of 77 followed by democracy. GWF code 5. Clearly better and followed by democracy: Portugal 1974. Clearly better, though GWF codes the next regime as no democracy: Argentina 1955, Ecuador 1972, Panama 1982. Followed by democracy but not clearly better: Ecuador 1947, Panama 1951, Syria 1954, Honduras 1956, Togo 1963, Guinea-Bissau 2003. Neither clearly better nor followed by democracy: Thailand 1947, El Salvador 1948, Paraguay 1948, Bolivia 1951, Syria 1951, Egypt 1952, Colombia 1953, Paraguay 1954, Thailand 1957, Argentina 1958, Iraq 1958, Pakistan 1958, Laos 1960, Turkey 1960, Dominican Republic 1962, Guatemala 1963, Iraq 1963, Syria 1963, South Vietnam 1963, Bolivia 1964, Benin 1965, Central African Republic 1965, Argentina 1966, Burundi 1966, Ghana 1966, Indonesia 1966, Benin 1967, Congo-Brazzaville 1968, Iraq 1968, Mali 1968, Sierra Leone 1968, Benin 1969, Bolivia 1969, Libya 1969, Cambodia 1970, Bolivia 1971, Uganda 1971, Afghanistan 1973, Rwanda 1973, Niger 1974, Bangladesh 1975, Chad 1975, Pakistan 1977, Afghanistan 1978, Mauritania 1978, Burkina Faso 1980, Guinea-Bissau 1980, Liberia 1980, Central African Republic 1981, Bangladesh 1982, Burkina Faso 1982, Guinea 1984, Uganda 1985, Lesotho 1986, Burkina Faso 1987, Burundi 1987, Haiti 1988, Algeria 1992, Georgia 1992, Sierra Leone 1992, Gambia 1994, Ivory Coast 1999, Mauritania 2005, Guinea 2008. No V-Dem score, not followed by democracy: North Yemen 1962, North Yemen 1967, North Yemen 1974.'}
    - {label: New leader changed the rules, values: {better: 0, democracy: 14}, detail: '0 of 6 with V-Dem scores clearly better; 1 of 7 followed by democracy. GWF code 8. Followed by democracy but not clearly better: Guatemala 1995. Neither clearly better nor followed by democracy: Guatemala 1970, Madagascar 1975, Iraq 1979, Cameroon 1983, Nigeria 1993. No V-Dem score, not followed by democracy: North Yemen 1978.'}
    - {label: State ended or lost control, values: {better: 0, democracy: 0}, detail: '0 of 3 with V-Dem scores clearly better; 0 of 5 followed by democracy. GWF code 9. Neither clearly better nor followed by democracy: Syria 1958, Yugoslavia 1990, Soviet Union 1991. No V-Dem score, not followed by democracy: South Vietnam 1975, South Yemen 1990.'}
observationMarks:
  elections-and-reforms-beat-force: {rows: ["Insiders changed the rules", "Election, incumbent not standing", "Incumbent lost an election", "Foreign imposition or invasion", "Insurgency or civil war", "Military coup"]}
  negotiated-endings-did-best: {rows: ["Insiders changed the rules", "Election, incumbent not standing", "Incumbent lost an election"]}
  uprisings-in-between: {rows: ["Popular uprising"]}
  force-rarely-led-to-democracy: {rows: ["Foreign imposition or invasion", "Insurgency or civil war", "Military coup"]}
  two-measures-differ: {rows: ["Election, incumbent not standing", "Incumbent lost an election", "Popular uprising"]}
  small-groups: {rows: ["Insiders changed the rules", "Foreign imposition or invasion", "New leader changed the rules", "State ended or lost control"]}
---
## Observations {#how-autocracies-ended--observations-how-autocracies-ended}

### Force rarely left a country clearly more democratic; elections and insiders' reforms did so more often {#how-autocracies-ended--elections-and-reforms-beat-force}

- **Outside force.** Of 10 dictatorships removed by outside force, 2 were clearly more democratic ten years later. [1](#source-how-autocracies-ended-1) [2](#source-how-autocracies-ended-2)
- **Coups and civil wars.** Of 91 ended this way with scores for both years, 5 were. [1](#source-how-autocracies-ended-1) [2](#source-how-autocracies-ended-2)
- **From within.** Of 69 ended by elections or by insiders changing the rules, 21 were. [1](#source-how-autocracies-ended-1) [2](#source-how-autocracies-ended-2)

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
