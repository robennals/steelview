---
sources:
  - icao-2011-audits-of-every-country
  - faa-2011-collision-alarms-required-by-1993
  - mit-2024-why-flying-got-safer
  - mit-2024-flying-safer-every-decade
series:
  title: Fatal airliner accidents and flights
  subtitle: Accidents per million flights, and flights a year, worldwide, 1970–2022
  description: >-
    How often airliners had fatal accidents, per million flights, beside how many flights there were.
    Airliners here are planes with 14 or more passenger seats. Private jets and military transport are left out.
  periodLabel: Year
  coverage: {from: '1970', to: '2022', note: 'The World Bank has no count of flights for 1972, so there is no accident rate for that year.'}
  events:
    - {period: '1993', label: Collision alarms required on large airliners in the US, note: 'Deadline for all passenger aircraft with more than 30 seats in US airspace.', source: 2}
    - {period: '1999', label: Safety audits of every country's regulator begin, note: Run by the UN's aviation agency., source: 1}
  source: owid-2026-fatal-airliner-accident-rate
  readings:
    - id: accident-rate
      label: Fatal accidents and flights
      unit: count
      alongside: flights
      valueLabel: Fatal accidents per million commercial flights
      valuesFrom: "Our World in Data, Fatal airliner accidents per million commercial flights CSV"
      lines:
        - {name: Fatal accidents per million flights, points: [{period: '1970', value: 6.46}, {period: '1971', value: 4.95}, {period: '1973', value: 6.25}, {period: '1974', value: 6.27}, {period: '1975', value: 4.76}, {period: '1976', value: 5.44}, {period: '1977', value: 5.24}, {period: '1978', value: 4.03}, {period: '1979', value: 5.16}, {period: '1980', value: 3.08}, {period: '1981', value: 3.7}, {period: '1982', value: 3.1}, {period: '1983', value: 2.97}, {period: '1984', value: 2.63}, {period: '1985', value: 3.28}, {period: '1986', value: 3.0}, {period: '1987', value: 3.25}, {period: '1988', value: 3.89}, {period: '1989', value: 3.85}, {period: '1990', value: 2.88}, {period: '1991', value: 3.41}, {period: '1992', value: 3.15}, {period: '1993', value: 2.69}, {period: '1994', value: 2.79}, {period: '1995', value: 2.72}, {period: '1996', value: 2.59}, {period: '1997', value: 1.89}, {period: '1998', value: 2.39}, {period: '1999', value: 2.12}, {period: '2000', value: 1.68}, {period: '2001', value: 1.62}, {period: '2002', value: 1.59}, {period: '2003', value: 1.22}, {period: '2004', value: 1.35}, {period: '2005', value: 1.4}, {period: '2006', value: 0.97}, {period: '2007', value: 1.15}, {period: '2008', value: 1.02}, {period: '2009', value: 0.88}, {period: '2010', value: 0.89}, {period: '2011', value: 1.03}, {period: '2012', value: 0.54}, {period: '2013', value: 0.72}, {period: '2014', value: 0.55}, {period: '2015', value: 0.29}, {period: '2016', value: 0.45}, {period: '2017', value: 0.28}, {period: '2018', value: 0.37}, {period: '2019', value: 0.53}, {period: '2020', value: 0.4}, {period: '2021', value: 0.46}, {period: '2022', value: 0.48}]}
    - id: flights
      label: Flights a year
      unit: count
      valueLabel: Flights a year by airlines registered anywhere in the world
      source: world-bank-2026-flights-a-year
      valuesFrom: "World Bank, World Development Indicators, IS.AIR.DPRT, World"
      lines:
        - {name: Flights a year, color: grey, points: [{period: '1970', value: 9448300}, {period: '1971', value: 9504500}, {period: '1973', value: 9764900}, {period: '1974', value: 9254900}, {period: '1975', value: 9244700}, {period: '1976', value: 9562900}, {period: '1977', value: 9915900}, {period: '1978', value: 10183700}, {period: '1979', value: 10653400}, {period: '1980', value: 10704900}, {period: '1981', value: 10270100}, {period: '1982', value: 10335800}, {period: '1983', value: 10758700}, {period: '1984', value: 11404000}, {period: '1985', value: 11897900}, {period: '1986', value: 12677000}, {period: '1987', value: 13244800}, {period: '1988', value: 13880900}, {period: '1989', value: 14021100}, {period: '1990', value: 14583900}, {period: '1991', value: 14360900}, {period: '1992', value: 14918800}, {period: '1993', value: 15986200}, {period: '1994', value: 17218900}, {period: '1995', value: 18008200}, {period: '1996', value: 18953600}, {period: '1997', value: 19546600}, {period: '1998', value: 19653200}, {period: '1999', value: 20736600}, {period: '2000', value: 22008658}, {period: '2001', value: 22264220}, {period: '2002', value: 20817389}, {period: '2003', value: 21282617}, {period: '2004', value: 23752616}, {period: '2005', value: 24215712}, {period: '2006', value: 24829383}, {period: '2007', value: 26016011}, {period: '2008', value: 25498093}, {period: '2009', value: 26122523}, {period: '2010', value: 30222075}, {period: '2011', value: 31203707}, {period: '2012', value: 31434526}, {period: '2013', value: 32160519}, {period: '2014', value: 33026725}, {period: '2015', value: 34030586}, {period: '2016', value: 35337714}, {period: '2017', value: 36299460}, {period: '2018', value: 37405640}, {period: '2019', value: 38082933}, {period: '2020', value: 20098779}, {period: '2021', value: 24054589}, {period: '2022', value: 29289065}]}
observationMarks:
  safer-while-flying-more: {from: '1970', to: '2022'}
  covid-dip: {from: '2019', to: '2022'}
  not-only-inspectors: {lines: [Fatal accidents per million flights], from: '1970', to: '2022'}
derivedFigures:
  - {method: ratio-percent, figure: 7.4%, numerator: 0.4779941, denominator: 6.4561877, decimals: 1}
---
## Observations {#fatal-airliner-accidents--observations-accident-rate}

### Flying got far safer while flights tripled {#fatal-airliner-accidents--safer-while-flying-more}

There were 6.5 fatal accidents per million flights in 1970, and 0.5 in 2022, or 7.4% of the 1970 rate. Flights rose from 9 million a year to 29 million, after a high of 38 million in 2019 (chart).

## Subtleties {#fatal-airliner-accidents--subtleties-accident-rate}

### Inspectors were one cause among several {#fatal-airliner-accidents--not-only-inspectors}

An MIT expert credits a mix: better technology, "extensive training" and "rigorous work" by safety agencies. [3](#source-fatal-airliner-accidents-3)

### The pandemic cut flights by almost half {#fatal-airliner-accidents--covid-dip}

Flights fell in 2020 and had not fully recovered by 2022 (chart).
