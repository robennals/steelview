---
sources:
  - kennedy-1963-ten-nuclear-powers-by-1970
  - asterisk-2023-forecast-came-from-secret-study
  - asterisk-2023-what-kept-countries-from-the-bomb
  - asterisk-2023-treaty-a-white-picket-fence
  - csis-2021-treaty-likely-slowed-the-bomb
  - csis-2021-treaty-in-force-since-1970
  - owid-2024-almost-all-gave-up-the-bomb
  - arms-control-association-2025-treaties-and-pauses
  - arms-control-association-2025-test-ban-not-in-force
series:
  title: Nuclear weapons since 1938
  subtitle: Countries that have or want the bomb, and nuclear tests each year, 1938–2024
  description: >-
    How many countries have had nuclear weapons each year, against the spread President Kennedy warned of in 1963.
    A country counts once it has a bomb it can deliver. Kennedy said there might be 10 nuclear powers by 1970 and
    15 or 20 by 1975, unless efforts to stop the spread succeeded. Other views show countries that wanted a bomb, and how many bombs were set off in tests.
  periodLabel: Year
  coverage: {from: '1938', to: '2024', note: 'The full ranges Our World in Data publishes: countries for 1938 to 2023, and tests for 1945 to 2024. Kennedy gave figures only for 1963, 1970 and 1975, and the dotted lines join them.'}
  events:
    - {period: '1963', label: Kennedy's warning, source: 1}
    - {period: '1963', label: Limited Test Ban Treaty, note: It ended most tests in the atmosphere. Testing went on underground., source: 8}
    - {period: '1970', label: Treaty against spreading the bomb takes effect, note: The Nuclear Non-Proliferation Treaty., source: 6}
    - {period: '1991', label: Russia stops testing, source: 8}
    - {period: '1992', label: US stops testing, source: 8}
    - {period: '1996', label: Treaty to ban all tests opens, note: The Comprehensive Test Ban Treaty. It is still not in force., sources: [8, 9]}
  source: owid-2024-countries-with-nuclear-weapons
  readings:
    - id: have-the-bomb
      label: Countries with the bomb
      unit: count
      valueLabel: Countries that possess nuclear weapons
      valuesFrom: "Our World in Data, Nuclear weapons proliferation CSV, Possessing column; Kennedy's news conference of 21 March 1963"
      note: >-
        Belarus, Kazakhstan and Ukraine are not counted, because they never had control of the Soviet weapons left on their land.
        South Africa is counted until it gave up its weapons.
      lines:
        - {name: Countries with the bomb, coverage: {from: '1938', to: '2023'}, points: [{period: '1938', value: 0}, {period: '1939', value: 0}, {period: '1940', value: 0}, {period: '1941', value: 0}, {period: '1942', value: 0}, {period: '1943', value: 0}, {period: '1944', value: 0}, {period: '1945', value: 1}, {period: '1946', value: 1}, {period: '1947', value: 1}, {period: '1948', value: 1}, {period: '1949', value: 2}, {period: '1950', value: 2}, {period: '1951', value: 2}, {period: '1952', value: 3}, {period: '1953', value: 3}, {period: '1954', value: 3}, {period: '1955', value: 3}, {period: '1956', value: 3}, {period: '1957', value: 3}, {period: '1958', value: 3}, {period: '1959', value: 3}, {period: '1960', value: 4}, {period: '1961', value: 4}, {period: '1962', value: 4}, {period: '1963', value: 4}, {period: '1964', value: 5}, {period: '1965', value: 5}, {period: '1966', value: 5}, {period: '1967', value: 6}, {period: '1968', value: 6}, {period: '1969', value: 6}, {period: '1970', value: 6}, {period: '1971', value: 6}, {period: '1972', value: 6}, {period: '1973', value: 6}, {period: '1974', value: 6}, {period: '1975', value: 6}, {period: '1976', value: 6}, {period: '1977', value: 6}, {period: '1978', value: 6}, {period: '1979', value: 7}, {period: '1980', value: 7}, {period: '1981', value: 7}, {period: '1982', value: 7}, {period: '1983', value: 7}, {period: '1984', value: 7}, {period: '1985', value: 7}, {period: '1986', value: 7}, {period: '1987', value: 9}, {period: '1988', value: 9}, {period: '1989', value: 9}, {period: '1990', value: 9}, {period: '1991', value: 9}, {period: '1992', value: 8}, {period: '1993', value: 8}, {period: '1994', value: 8}, {period: '1995', value: 8}, {period: '1996', value: 8}, {period: '1997', value: 8}, {period: '1998', value: 8}, {period: '1999', value: 8}, {period: '2000', value: 8}, {period: '2001', value: 8}, {period: '2002', value: 8}, {period: '2003', value: 8}, {period: '2004', value: 8}, {period: '2005', value: 8}, {period: '2006', value: 9}, {period: '2007', value: 9}, {period: '2008', value: 9}, {period: '2009', value: 9}, {period: '2010', value: 9}, {period: '2011', value: 9}, {period: '2012', value: 9}, {period: '2013', value: 9}, {period: '2014', value: 9}, {period: '2015', value: 9}, {period: '2016', value: 9}, {period: '2017', value: 9}, {period: '2018', value: 9}, {period: '2019', value: 9}, {period: '2020', value: 9}, {period: '2021', value: 9}, {period: '2022', value: 9}, {period: '2023', value: 9}]}
        - name: Kennedy's warning, high end
          coverage: {from: '1963', to: '1975'}
          points: [{period: '1963', value: 4, status: estimate}, {period: '1970', value: 10, status: estimate}, {period: '1975', value: 20, status: estimate}]
        - name: Kennedy's warning, low end
          coverage: {from: '1963', to: '1975'}
          points: [{period: '1963', value: 4, status: estimate}, {period: '1970', value: 10, status: estimate}, {period: '1975', value: 15, status: estimate}]
    - id: trying-for-the-bomb
      label: Countries trying for it
      unit: count
      valueLabel: Countries pursuing or considering nuclear weapons but without them
      valuesFrom: "Our World in Data, Nuclear weapons proliferation CSV, Pursuing and Considering columns"
      note: Pursuing means running a program to get a bomb. Considering means that leaders were exploring one without a program.
      lines:
        - {name: Pursuing, coverage: {from: '1938', to: '2023'}, points: [{period: '1938', value: 0}, {period: '1939', value: 0}, {period: '1940', value: 0}, {period: '1941', value: 1}, {period: '1942', value: 2}, {period: '1943', value: 3}, {period: '1944', value: 3}, {period: '1945', value: 2}, {period: '1946', value: 2}, {period: '1947', value: 2}, {period: '1948', value: 2}, {period: '1949', value: 1}, {period: '1950', value: 1}, {period: '1951', value: 1}, {period: '1952', value: 0}, {period: '1953', value: 1}, {period: '1954', value: 2}, {period: '1955', value: 4}, {period: '1956', value: 4}, {period: '1957', value: 4}, {period: '1958', value: 4}, {period: '1959', value: 4}, {period: '1960', value: 3}, {period: '1961', value: 3}, {period: '1962', value: 3}, {period: '1963', value: 2}, {period: '1964', value: 2}, {period: '1965', value: 2}, {period: '1966', value: 2}, {period: '1967', value: 0}, {period: '1968', value: 0}, {period: '1969', value: 0}, {period: '1970', value: 2}, {period: '1971', value: 2}, {period: '1972', value: 4}, {period: '1973', value: 4}, {period: '1974', value: 5}, {period: '1975', value: 6}, {period: '1976', value: 5}, {period: '1977', value: 5}, {period: '1978', value: 5}, {period: '1979', value: 4}, {period: '1980', value: 6}, {period: '1981', value: 7}, {period: '1982', value: 7}, {period: '1983', value: 7}, {period: '1984', value: 7}, {period: '1985', value: 7}, {period: '1986', value: 7}, {period: '1987', value: 5}, {period: '1988', value: 4}, {period: '1989', value: 5}, {period: '1990', value: 5}, {period: '1991', value: 4}, {period: '1992', value: 3}, {period: '1993', value: 3}, {period: '1994', value: 3}, {period: '1995', value: 3}, {period: '1996', value: 3}, {period: '1997', value: 3}, {period: '1998', value: 3}, {period: '1999', value: 3}, {period: '2000', value: 3}, {period: '2001', value: 3}, {period: '2002', value: 4}, {period: '2003', value: 4}, {period: '2004', value: 3}, {period: '2005', value: 3}, {period: '2006', value: 2}, {period: '2007', value: 2}, {period: '2008', value: 1}, {period: '2009', value: 1}, {period: '2010', value: 1}, {period: '2011', value: 1}, {period: '2012', value: 1}, {period: '2013', value: 1}, {period: '2014', value: 1}, {period: '2015', value: 1}, {period: '2016', value: 1}, {period: '2017', value: 1}, {period: '2018', value: 1}, {period: '2019', value: 1}, {period: '2020', value: 1}, {period: '2021', value: 1}, {period: '2022', value: 1}, {period: '2023', value: 1}]}
        - {name: Considering, coverage: {from: '1938', to: '2023'}, points: [{period: '1938', value: 0}, {period: '1939', value: 2}, {period: '1940', value: 3}, {period: '1941', value: 3}, {period: '1942', value: 3}, {period: '1943', value: 2}, {period: '1944', value: 2}, {period: '1945', value: 5}, {period: '1946', value: 3}, {period: '1947', value: 4}, {period: '1948', value: 5}, {period: '1949', value: 7}, {period: '1950', value: 7}, {period: '1951', value: 7}, {period: '1952', value: 8}, {period: '1953', value: 7}, {period: '1954', value: 6}, {period: '1955', value: 6}, {period: '1956', value: 7}, {period: '1957', value: 8}, {period: '1958', value: 8}, {period: '1959', value: 6}, {period: '1960', value: 6}, {period: '1961', value: 6}, {period: '1962', value: 7}, {period: '1963', value: 6}, {period: '1964', value: 6}, {period: '1965', value: 6}, {period: '1966', value: 7}, {period: '1967', value: 10}, {period: '1968', value: 9}, {period: '1969', value: 11}, {period: '1970', value: 9}, {period: '1971', value: 8}, {period: '1972', value: 7}, {period: '1973', value: 6}, {period: '1974', value: 6}, {period: '1975', value: 6}, {period: '1976', value: 7}, {period: '1977', value: 6}, {period: '1978', value: 8}, {period: '1979', value: 8}, {period: '1980', value: 5}, {period: '1981', value: 3}, {period: '1982', value: 2}, {period: '1983', value: 3}, {period: '1984', value: 4}, {period: '1985', value: 4}, {period: '1986', value: 4}, {period: '1987', value: 5}, {period: '1988', value: 5}, {period: '1989', value: 3}, {period: '1990', value: 2}, {period: '1991', value: 1}, {period: '1992', value: 0}, {period: '1993', value: 0}, {period: '1994', value: 0}, {period: '1995', value: 0}, {period: '1996', value: 0}, {period: '1997', value: 0}, {period: '1998', value: 0}, {period: '1999', value: 0}, {period: '2000', value: 1}, {period: '2001', value: 1}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 0}, {period: '2007', value: 0}, {period: '2008', value: 1}, {period: '2009', value: 1}, {period: '2010', value: 1}, {period: '2011', value: 1}, {period: '2012', value: 1}, {period: '2013', value: 1}, {period: '2014', value: 1}, {period: '2015', value: 1}, {period: '2016', value: 1}, {period: '2017', value: 1}, {period: '2018', value: 1}, {period: '2019', value: 1}, {period: '2020', value: 1}, {period: '2021', value: 1}, {period: '2022', value: 1}, {period: '2023', value: 1}]}
    - id: all-tests
      label: Tests each year
      unit: count
      tickUnit: tests
      source: owid-2026-nuclear-tests-by-year
      valueLabel: Nuclear tests in the year
      valuesFrom: "Our World in Data, Number of nuclear weapons tests CSV, added across eight countries"
      note: >-
        It counts tests that a government or an international body has announced or reported. The bombings of Hiroshima and Nagasaki are not included.
        India's and Pakistan's 1998 tests, several bombs at once, are each counted as the source counts them.
      lines:
        - {name: Nuclear tests, coverage: {from: '1945', to: '2024'}, points: [{period: '1945', value: 1}, {period: '1946', value: 2}, {period: '1947', value: 0}, {period: '1948', value: 3}, {period: '1949', value: 1}, {period: '1950', value: 0}, {period: '1951', value: 18}, {period: '1952', value: 11}, {period: '1953', value: 18}, {period: '1954', value: 16}, {period: '1955', value: 24}, {period: '1956', value: 33}, {period: '1957', value: 55}, {period: '1958', value: 116}, {period: '1959', value: 0}, {period: '1960', value: 3}, {period: '1961', value: 71}, {period: '1962', value: 178}, {period: '1963', value: 50}, {period: '1964', value: 60}, {period: '1965', value: 58}, {period: '1966', value: 76}, {period: '1967', value: 64}, {period: '1968', value: 79}, {period: '1969', value: 67}, {period: '1970', value: 64}, {period: '1971', value: 53}, {period: '1972', value: 57}, {period: '1973', value: 48}, {period: '1974', value: 55}, {period: '1975', value: 44}, {period: '1976', value: 51}, {period: '1977', value: 54}, {period: '1978', value: 66}, {period: '1979', value: 58}, {period: '1980', value: 54}, {period: '1981', value: 50}, {period: '1982', value: 49}, {period: '1983', value: 55}, {period: '1984', value: 57}, {period: '1985', value: 36}, {period: '1986', value: 23}, {period: '1987', value: 47}, {period: '1988', value: 40}, {period: '1989', value: 28}, {period: '1990', value: 18}, {period: '1991', value: 14}, {period: '1992', value: 8}, {period: '1993', value: 1}, {period: '1994', value: 2}, {period: '1995', value: 7}, {period: '1996', value: 3}, {period: '1997', value: 0}, {period: '1998', value: 4}, {period: '1999', value: 0}, {period: '2000', value: 0}, {period: '2001', value: 0}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 1}, {period: '2007', value: 0}, {period: '2008', value: 0}, {period: '2009', value: 1}, {period: '2010', value: 0}, {period: '2011', value: 0}, {period: '2012', value: 0}, {period: '2013', value: 1}, {period: '2014', value: 0}, {period: '2015', value: 0}, {period: '2016', value: 2}, {period: '2017', value: 1}, {period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 0}, {period: '2022', value: 0}, {period: '2023', value: 0}, {period: '2024', value: 0}]}
    - id: by-country
      label: Tests by country
      unit: count
      tickUnit: tests
      source: owid-2026-nuclear-tests-by-year
      stacked: true
      valueLabel: Nuclear tests in the year
      valuesFrom: "Our World in Data, Number of nuclear weapons tests CSV; Everyone else adds the UK, China, India, Pakistan and North Korea"
      lines:
        - {name: United States, coverage: {from: '1945', to: '2024'}, points: [{period: '1945', value: 1}, {period: '1946', value: 2}, {period: '1947', value: 0}, {period: '1948', value: 3}, {period: '1949', value: 0}, {period: '1950', value: 0}, {period: '1951', value: 16}, {period: '1952', value: 10}, {period: '1953', value: 11}, {period: '1954', value: 6}, {period: '1955', value: 18}, {period: '1956', value: 18}, {period: '1957', value: 32}, {period: '1958', value: 77}, {period: '1959', value: 0}, {period: '1960', value: 0}, {period: '1961', value: 10}, {period: '1962', value: 96}, {period: '1963', value: 47}, {period: '1964', value: 45}, {period: '1965', value: 38}, {period: '1966', value: 48}, {period: '1967', value: 42}, {period: '1968', value: 56}, {period: '1969', value: 46}, {period: '1970', value: 39}, {period: '1971', value: 24}, {period: '1972', value: 27}, {period: '1973', value: 24}, {period: '1974', value: 22}, {period: '1975', value: 22}, {period: '1976', value: 20}, {period: '1977', value: 20}, {period: '1978', value: 19}, {period: '1979', value: 15}, {period: '1980', value: 14}, {period: '1981', value: 16}, {period: '1982', value: 18}, {period: '1983', value: 18}, {period: '1984', value: 18}, {period: '1985', value: 17}, {period: '1986', value: 14}, {period: '1987', value: 14}, {period: '1988', value: 15}, {period: '1989', value: 11}, {period: '1990', value: 8}, {period: '1991', value: 7}, {period: '1992', value: 6}, {period: '1993', value: 0}, {period: '1994', value: 0}, {period: '1995', value: 0}, {period: '1996', value: 0}, {period: '1997', value: 0}, {period: '1998', value: 0}, {period: '1999', value: 0}, {period: '2000', value: 0}, {period: '2001', value: 0}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 0}, {period: '2007', value: 0}, {period: '2008', value: 0}, {period: '2009', value: 0}, {period: '2010', value: 0}, {period: '2011', value: 0}, {period: '2012', value: 0}, {period: '2013', value: 0}, {period: '2014', value: 0}, {period: '2015', value: 0}, {period: '2016', value: 0}, {period: '2017', value: 0}, {period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 0}, {period: '2022', value: 0}, {period: '2023', value: 0}, {period: '2024', value: 0}]}
        - {name: Soviet Union / Russia, coverage: {from: '1945', to: '2024'}, points: [{period: '1945', value: 0}, {period: '1946', value: 0}, {period: '1947', value: 0}, {period: '1948', value: 0}, {period: '1949', value: 1}, {period: '1950', value: 0}, {period: '1951', value: 2}, {period: '1952', value: 0}, {period: '1953', value: 5}, {period: '1954', value: 10}, {period: '1955', value: 6}, {period: '1956', value: 9}, {period: '1957', value: 16}, {period: '1958', value: 34}, {period: '1959', value: 0}, {period: '1960', value: 0}, {period: '1961', value: 59}, {period: '1962', value: 79}, {period: '1963', value: 0}, {period: '1964', value: 9}, {period: '1965', value: 14}, {period: '1966', value: 18}, {period: '1967', value: 17}, {period: '1968', value: 17}, {period: '1969', value: 19}, {period: '1970', value: 16}, {period: '1971', value: 23}, {period: '1972', value: 24}, {period: '1973', value: 17}, {period: '1974', value: 21}, {period: '1975', value: 19}, {period: '1976', value: 21}, {period: '1977', value: 24}, {period: '1978', value: 31}, {period: '1979', value: 31}, {period: '1980', value: 24}, {period: '1981', value: 21}, {period: '1982', value: 19}, {period: '1983', value: 25}, {period: '1984', value: 27}, {period: '1985', value: 10}, {period: '1986', value: 0}, {period: '1987', value: 23}, {period: '1988', value: 16}, {period: '1989', value: 7}, {period: '1990', value: 1}, {period: '1991', value: 0}, {period: '1992', value: 0}, {period: '1993', value: 0}, {period: '1994', value: 0}, {period: '1995', value: 0}, {period: '1996', value: 0}, {period: '1997', value: 0}, {period: '1998', value: 0}, {period: '1999', value: 0}, {period: '2000', value: 0}, {period: '2001', value: 0}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 0}, {period: '2007', value: 0}, {period: '2008', value: 0}, {period: '2009', value: 0}, {period: '2010', value: 0}, {period: '2011', value: 0}, {period: '2012', value: 0}, {period: '2013', value: 0}, {period: '2014', value: 0}, {period: '2015', value: 0}, {period: '2016', value: 0}, {period: '2017', value: 0}, {period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 0}, {period: '2022', value: 0}, {period: '2023', value: 0}, {period: '2024', value: 0}]}
        - {name: France, coverage: {from: '1945', to: '2024'}, points: [{period: '1945', value: 0}, {period: '1946', value: 0}, {period: '1947', value: 0}, {period: '1948', value: 0}, {period: '1949', value: 0}, {period: '1950', value: 0}, {period: '1951', value: 0}, {period: '1952', value: 0}, {period: '1953', value: 0}, {period: '1954', value: 0}, {period: '1955', value: 0}, {period: '1956', value: 0}, {period: '1957', value: 0}, {period: '1958', value: 0}, {period: '1959', value: 0}, {period: '1960', value: 3}, {period: '1961', value: 2}, {period: '1962', value: 1}, {period: '1963', value: 3}, {period: '1964', value: 3}, {period: '1965', value: 4}, {period: '1966', value: 7}, {period: '1967', value: 3}, {period: '1968', value: 5}, {period: '1969', value: 0}, {period: '1970', value: 8}, {period: '1971', value: 5}, {period: '1972', value: 4}, {period: '1973', value: 6}, {period: '1974', value: 9}, {period: '1975', value: 2}, {period: '1976', value: 5}, {period: '1977', value: 9}, {period: '1978', value: 11}, {period: '1979', value: 10}, {period: '1980', value: 12}, {period: '1981', value: 12}, {period: '1982', value: 10}, {period: '1983', value: 9}, {period: '1984', value: 8}, {period: '1985', value: 8}, {period: '1986', value: 8}, {period: '1987', value: 8}, {period: '1988', value: 8}, {period: '1989', value: 9}, {period: '1990', value: 6}, {period: '1991', value: 6}, {period: '1992', value: 0}, {period: '1993', value: 0}, {period: '1994', value: 0}, {period: '1995', value: 5}, {period: '1996', value: 1}, {period: '1997', value: 0}, {period: '1998', value: 0}, {period: '1999', value: 0}, {period: '2000', value: 0}, {period: '2001', value: 0}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 0}, {period: '2007', value: 0}, {period: '2008', value: 0}, {period: '2009', value: 0}, {period: '2010', value: 0}, {period: '2011', value: 0}, {period: '2012', value: 0}, {period: '2013', value: 0}, {period: '2014', value: 0}, {period: '2015', value: 0}, {period: '2016', value: 0}, {period: '2017', value: 0}, {period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 0}, {period: '2022', value: 0}, {period: '2023', value: 0}, {period: '2024', value: 0}]}
        - {name: Everyone else, coverage: {from: '1945', to: '2024'}, points: [{period: '1945', value: 0}, {period: '1946', value: 0}, {period: '1947', value: 0}, {period: '1948', value: 0}, {period: '1949', value: 0}, {period: '1950', value: 0}, {period: '1951', value: 0}, {period: '1952', value: 1}, {period: '1953', value: 2}, {period: '1954', value: 0}, {period: '1955', value: 0}, {period: '1956', value: 6}, {period: '1957', value: 7}, {period: '1958', value: 5}, {period: '1959', value: 0}, {period: '1960', value: 0}, {period: '1961', value: 0}, {period: '1962', value: 2}, {period: '1963', value: 0}, {period: '1964', value: 3}, {period: '1965', value: 2}, {period: '1966', value: 3}, {period: '1967', value: 2}, {period: '1968', value: 1}, {period: '1969', value: 2}, {period: '1970', value: 1}, {period: '1971', value: 1}, {period: '1972', value: 2}, {period: '1973', value: 1}, {period: '1974', value: 3}, {period: '1975', value: 1}, {period: '1976', value: 5}, {period: '1977', value: 1}, {period: '1978', value: 5}, {period: '1979', value: 2}, {period: '1980', value: 4}, {period: '1981', value: 1}, {period: '1982', value: 2}, {period: '1983', value: 3}, {period: '1984', value: 4}, {period: '1985', value: 1}, {period: '1986', value: 1}, {period: '1987', value: 2}, {period: '1988', value: 1}, {period: '1989', value: 1}, {period: '1990', value: 3}, {period: '1991', value: 1}, {period: '1992', value: 2}, {period: '1993', value: 1}, {period: '1994', value: 2}, {period: '1995', value: 2}, {period: '1996', value: 2}, {period: '1997', value: 0}, {period: '1998', value: 4}, {period: '1999', value: 0}, {period: '2000', value: 0}, {period: '2001', value: 0}, {period: '2002', value: 0}, {period: '2003', value: 0}, {period: '2004', value: 0}, {period: '2005', value: 0}, {period: '2006', value: 1}, {period: '2007', value: 0}, {period: '2008', value: 0}, {period: '2009', value: 1}, {period: '2010', value: 0}, {period: '2011', value: 0}, {period: '2012', value: 0}, {period: '2013', value: 1}, {period: '2014', value: 0}, {period: '2015', value: 0}, {period: '2016', value: 2}, {period: '2017', value: 1}, {period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 0}, {period: '2022', value: 0}, {period: '2023', value: 0}, {period: '2024', value: 0}]}
observationMarks:
  far-fewer-than-feared: {from: '1963', to: '1975', at: '1975'}
  nine-now: {lines: [Countries with the bomb], from: '1975', to: '2023', at: '2023'}
  most-gave-up: {lines: [Pursuing, Considering], from: '1975', to: '2023'}
  warning-not-forecast: {from: '1963', to: '1975'}
  what-stopped-them: {lines: [Countries with the bomb], from: '1963', to: '2023'}
  peak-then-near-zero: {from: '1962', to: '2024', at: '1962'}
  only-north-korea: {from: '1999', to: '2024'}
  two-powers-stopped: {lines: [United States, Soviet Union / Russia], from: '1945', to: '1992'}
  took-decades: {from: '1963', to: '1992'}
  ban-not-in-force: {from: '1996', to: '2024'}
movedAnchors:
  chart-countries-with-nuclear-weapons: have-the-bomb
  chart-nuclear-tests-by-year: all-tests
---
## Observations {#nuclear-weapons-since-1938--observations-have-the-bomb}

### The bomb spread far less than Kennedy feared {#nuclear-weapons-since-1938--far-fewer-than-feared}

He warned of 15 or 20 nuclear powers by 1975. [1](#source-nuclear-weapons-since-1938-1) There were six (chart).

### Nine countries have it now {#nuclear-weapons-since-1938--nine-now}

The count has never been higher than nine. Only South Africa has built its own bombs and given them up. [7](#source-nuclear-weapons-since-1938-7)

## Observations {#nuclear-weapons-since-1938--observations-trying-for-the-bomb}

### Most countries that tried for the bomb stopped {#nuclear-weapons-since-1938--most-gave-up}

In 1975, twelve countries without the bomb were pursuing or considering one. By 2023 there were two (chart).

## Subtleties {#nuclear-weapons-since-1938--subtleties-have-the-bomb}

### Kennedy was giving a warning, not a prediction {#nuclear-weapons-since-1938--warning-not-forecast}

He said it might happen "unless we are successful" in talks on banning tests. [1](#source-nuclear-weapons-since-1938-1) He was drawing on a secret study by his defense secretary. [2](#source-nuclear-weapons-since-1938-2)

### The treaty was only part of what worked {#nuclear-weapons-since-1938--what-stopped-them}

One history credits US and Soviet pressure on allies, promises to defend them, and inspections with threats behind them. [3](#source-nuclear-weapons-since-1938-3) It calls the early treaty "more signal than barrier". [4](#source-nuclear-weapons-since-1938-4) Another review says the treaty "likely" helped. [5](#source-nuclear-weapons-since-1938-5)

## Observations {#nuclear-weapons-since-1938--observations-all-tests}

### Tests went from 178 in a year to almost none {#nuclear-weapons-since-1938--peak-then-near-zero}

The peak was 1962. There have been none at all in most years since 1997 (chart).

### Only North Korea has tested since 1998 {#nuclear-weapons-since-1938--only-north-korea}

It has done so six times, most recently in 2017 (chart).

## Observations {#nuclear-weapons-since-1938--observations-by-country}

### The two biggest testers both stopped {#nuclear-weapons-since-1938--two-powers-stopped}

The US and the Soviet Union did most of the testing. Russia paused in 1991 and the US in 1992. [8](#source-nuclear-weapons-since-1938-8)

## Subtleties {#nuclear-weapons-since-1938--subtleties-all-tests}

### Stopping took decades {#nuclear-weapons-since-1938--took-decades}

The 1963 treaty ended most tests in the air, not testing itself. [8](#source-nuclear-weapons-since-1938-8) Dozens of bombs a year went off underground until about 1990.

### The full ban is still not law {#nuclear-weapons-since-1938--ban-not-in-force}

Nine key countries have not ratified it. The Arms Control Association says it still set a "strong legal and political norm". [9](#source-nuclear-weapons-since-1938-9)
