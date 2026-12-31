---
sources:
  - gwf-2014-how-autocratic-regimes-ended-codes           # 1
  - gwf-2014-coerced-breakdowns-rarely-bring-democracy    # 2
figure:
  kind: barChart
  title: How often a fallen dictatorship was not replaced by democracy
  subtitle: 211 dictatorships that fell 1946–2010, by how they fell
  description: >-
    For each way a dictatorship fell, the share that gave way to another dictatorship, or to a country with no working government or under foreign occupation. Each row opens to list the countries, and the year each fell.
  valueLabel: '% not replaced by democracy'
  categoryLabel: How the dictatorship fell
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: value
  sources: [1]
  valuesFrom: 'Steelview count from the GWF Autocratic Regimes 1.2 country-year file (GWFtscs: gwf_fail_type, gwf_fail_subsregime)'
  note: >-
    Derived, not published. Each dictatorship is counted once, in its last year in the file, and the year shown is that year. What replaced it is Geddes, Wright and Frantz's own coding of the next government, whether or not it lasted.
    "Election or reform by insiders" joins three of their categories: insiders changed the rules, the ruling side lost an election, or it did not stand in one. East Germany, which joined democratic West Germany, is not counted as a failure.
    Left out: 7 cases where a new leader changed the regime from inside without its falling, and 5 where the state itself ended. The data end in 2010, so the Arab Spring is not here.
  items:
    - {label: 'Military coup', value: 91, detail: '70 of 77. Another dictatorship (70): Thailand 1947, El Salvador 1948, Paraguay 1948, Bolivia 1951, Syria 1951, Egypt 1952, Colombia 1953, Paraguay 1954, Argentina 1955, Thailand 1957, Argentina 1958, Iraq 1958, Pakistan 1958, Laos 1960, Turkey 1960, Dominican Republic 1962, North Yemen 1962, Guatemala 1963, Iraq 1963, South Vietnam 1963, Syria 1963, Bolivia 1964, Benin 1965, Central African Republic 1965, Argentina 1966, Burundi 1966, Ghana 1966, Indonesia 1966, Benin 1967, North Yemen 1967, Congo-Brazzaville 1968, Iraq 1968, Mali 1968, Sierra Leone 1968, Benin 1969, Bolivia 1969, Libya 1969, Cambodia 1970, Bolivia 1971, Uganda 1971, Ecuador 1972, Afghanistan 1973, Rwanda 1973, Niger 1974, North Yemen 1974, Bangladesh 1975, Chad 1975, Pakistan 1977, Afghanistan 1978, Mauritania 1978, Burkina Faso 1980, Guinea-Bissau 1980, Liberia 1980, Central African Republic 1981, Bangladesh 1982, Burkina Faso 1982, Panama 1982, Guinea 1984, Uganda 1985, Lesotho 1986, Burkina Faso 1987, Burundi 1987, Haiti 1988, Algeria 1992, Georgia 1992, Sierra Leone 1992, Gambia 1994, Ivory Coast 1999, Mauritania 2005, Guinea 2008. Democracy (7): Ecuador 1947, Panama 1951, Syria 1954, Honduras 1956, Togo 1963, Portugal 1974, Guinea-Bissau 2003.'}
    - {label: 'Civil war or insurgency', value: 82, detail: '14 of 17. Another dictatorship (10): Nepal 1951, Bolivia 1952, Cuba 1959, Dominican Republic 1965, Cambodia 1975, Nicaragua 1979, Chad 1990, Ethiopia 1991, Rwanda 1994, Congo-Kinshasa 1997. No working government, or foreign occupation (4): Chad 1979, Liberia 1990, Somalia 1991, Afghanistan 1992. Democracy (3): Guinea-Bissau 1999, Liberia 2003, Haiti 2004.'}
    - {label: 'Foreign force', value: 60, detail: '6 of 10. Another dictatorship (4): Cambodia 1979, Central African Republic 1979, Uganda 1979, El Salvador 1982. No working government, or foreign occupation (2): Afghanistan 2001, Iraq 2003. Democracy (4): Laos 1962, Panama 1989, Haiti 1994, Sierra Leone 1998.'}
    - {label: 'Popular uprising', value: 39, detail: '15 of 38. Another dictatorship (15): Bolivia 1946, Haiti 1956, Benin 1963, Congo-Brazzaville 1963, Burkina Faso 1966, Madagascar 1972, Ethiopia 1974, Iran 1979, Sudan 1985, Haiti 1986, Myanmar 1988, Armenia 1998, Ivory Coast 2000, Kyrgyzstan 2005, Kyrgyzstan 2010. Democracy (23): Haiti 1946, Venezuela 1958, South Korea 1960, Sudan 1964, Ecuador 1966, Pakistan 1971, Thailand 1973, Bolivia 1982, Philippines 1986, South Korea 1987, Czechoslovakia 1989, Romania 1989, Bangladesh 1990, Benin 1990, Albania 1991, Congo-Brazzaville 1991, Mali 1991, Niger 1991, Azerbaijan 1992, Thailand 1992, Serbia 2000, Georgia 2003, Nepal 2006.'}
    - {label: 'Election or reform by insiders', value: 7, detail: '5 of 69. Another dictatorship (5): Guatemala 1958, Guatemala 1966, Honduras 1971, Guatemala 1985, Belarus 1994. Democracy (63): Argentina 1946, Syria 1947, Costa Rica 1949, Turkey 1950, Panama 1955, Peru 1956, Colombia 1958, Myanmar 1960, Turkey 1961, Peru 1963, Ghana 1969, Benin 1970, Argentina 1973, Greece 1974, Spain 1976, Dominican Republic 1978, Bolivia 1979, Ecuador 1979, Ghana 1979, Nigeria 1979, Peru 1980, Honduras 1981, Argentina 1983, Turkey 1983, Uruguay 1984, Brazil 1985, Sudan 1986, Pakistan 1988, Thailand 1988, Chile 1989, Poland 1989, Bulgaria 1990, Haiti 1990, Hungary 1990, Nicaragua 1990, Nepal 1991, Zambia 1991, Burundi 1993, Central African Republic 1993, Lesotho 1993, Madagascar 1993, Mongolia 1993, Paraguay 1993, El Salvador 1994, Malawi 1994, South Africa 1994, Sri Lanka 1994, Sierra Leone 1996, Indonesia 1999, Niger 1999, Nigeria 1999, Ghana 2000, Mexico 2000, Peru 2000, Senegal 2000, Taiwan 2000, Kenya 2002, Burundi 2003, Mauritania 2007, Thailand 2007, Bangladesh 2008, Pakistan 2008, Guinea 2010. Joined a democracy (1): East Germany 1990.'}
observationMarks:
  force-usually-brings-another-dictatorship: {rows: ['Military coup', 'Civil war or insurgency', 'Foreign force']}
  change-from-within-brings-democracy: {rows: ['Election or reform by insiders']}
  foreign-force-few-cases: {rows: ['Foreign force']}
---
## Observations {#what-replaced-fallen-dictatorships--observations-what-replaced-fallen-dictatorships}

### Dictatorships toppled by force were usually followed by another dictatorship {#what-replaced-fallen-dictatorships--force-usually-brings-another-dictatorship}

Of the 104 ended by a coup, a civil war or foreign force, 84 were followed by another dictatorship. Six more were left with no working government or under foreign occupation. [1](#source-what-replaced-fallen-dictatorships-1)

### Elections and reforms by insiders nearly always brought democracy {#what-replaced-fallen-dictatorships--change-from-within-brings-democracy}

Of the 69 that ended this way, 63 were followed by a democracy. [1](#source-what-replaced-fallen-dictatorships-1) Geddes, Wright and Frantz find the same split: "fewer than one in five coerced regime breakdowns result in democracy, while nearly three-quarters of non-coerced collapses do". They count uprisings as coerced. [2](#source-what-replaced-fallen-dictatorships-2)

## Subtleties {#what-replaced-fallen-dictatorships--subtleties-what-replaced-fallen-dictatorships}

### Foreign force is only ten cases, and four brought democracy {#what-replaced-fallen-dictatorships--foreign-force-few-cases}

Ten cases are too few for an exact rate. Of the other six, four became dictatorships again, and Afghanistan in 2001 and Iraq in 2003 were left with no working government or under foreign occupation. [1](#source-what-replaced-fallen-dictatorships-1)
