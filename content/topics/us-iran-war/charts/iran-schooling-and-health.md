---
sources:
  - undp-2026-schooling-and-life-expectancy-1990-2025   # 1
  - undp-2026-iran-hdi-80th-life-expectancy-78         # 2
  - undp-2026-iran-income-per-head-15674               # 3
  - owid-2026-vdem-regime-type-by-country-and-year     # 4
series:
  title: "Schooling and health in Iran and other countries"
  subtitle: 'Iran against the median country, autocracies and Arab states, 1990–2025'
  description: >-
    How long adults in Iran have spent in school, how long Iranians can expect to live, and the UN's Human Development Index, each against the median country.
    The first view puts schooling and life expectancy together, as the share of other countries Iran is ahead of on each.
    Each comparison line is the median of a fixed set of countries: every country the UN reports for every year of the reading, so the set does not change over time.
    "Autocracies" are the countries V-Dem rates a closed or electoral autocracy in that year, not counting Iran. "Arab states and Turkey" are the countries in the UN's Arab States group, with Turkey.
    The last view is income per head, which the index also counts.
  periodLabel: Year
  coverage:
    from: '1990'
    to: '2025'
    note: >-
      UNDP's Human Development Report 2026 time series runs from 1990 to 2025. Its schooling estimates for 2024 and 2025 repeat 2023's, so the schooling lines end in 2023.
  source: undp-2026-schooling-and-life-expectancy-1990-2025
  readings:
    - id: ahead-of
      label: 'Countries Iran is ahead of'
      unit: percent
      valueLabel: '% of other countries with less schooling, or shorter lives, than Iran'
      valuesFrom: >-
        Calculated here from UNDP Human Development Report 2026, composite indices complete time series (HDR26_Composite_indices_complete_time_series.csv): for each year, the share of the other countries whose value is lower than Iran's. Schooling (mys_1990 to mys_2023) is over the 155 other countries with a value in every year; life expectancy (le_1990 to le_2025) over all 194 others.
      note: 'Derived, not published. Above the median line, Iran is ahead of most countries. The dip in life expectancy in 2020 is the Covid-19 pandemic, which hit Iran early.'
      reference: {value: 50, label: 'Median country'}
      lines:
        - name: Schooling
          coverage: {from: '1990', to: '2023', note: 'UNDP repeats its 2023 schooling estimates for 2024 and 2025, so the line stops at 2023.'}
          points: [{period: '1990', value: 47}, {period: '1991', value: 48}, {period: '1992', value: 51}, {period: '1993', value: 52}, {period: '1994', value: 52}, {period: '1995', value: 55}, {period: '1996', value: 57}, {period: '1997', value: 57}, {period: '1998', value: 59}, {period: '1999', value: 61}, {period: '2000', value: 61}, {period: '2001', value: 61}, {period: '2002', value: 63}, {period: '2003', value: 65}, {period: '2004', value: 65}, {period: '2005', value: 65}, {period: '2006', value: 66}, {period: '2007', value: 65}, {period: '2008', value: 59}, {period: '2009', value: 59}, {period: '2010', value: 62}, {period: '2011', value: 61}, {period: '2012', value: 60}, {period: '2013', value: 61}, {period: '2014', value: 59}, {period: '2015', value: 59}, {period: '2016', value: 61}, {period: '2017', value: 60}, {period: '2018', value: 59}, {period: '2019', value: 61}, {period: '2020', value: 61}, {period: '2021', value: 63}, {period: '2022', value: 63}, {period: '2023', value: 63}]
        - name: Life expectancy
          points: [{period: '1990', value: 42}, {period: '1991', value: 46}, {period: '1992', value: 47}, {period: '1993', value: 49}, {period: '1994', value: 50}, {period: '1995', value: 51}, {period: '1996', value: 51}, {period: '1997', value: 51}, {period: '1998', value: 51}, {period: '1999', value: 52}, {period: '2000', value: 52}, {period: '2001', value: 54}, {period: '2002', value: 55}, {period: '2003', value: 50}, {period: '2004', value: 59}, {period: '2005', value: 58}, {period: '2006', value: 60}, {period: '2007', value: 61}, {period: '2008', value: 63}, {period: '2009', value: 64}, {period: '2010', value: 64}, {period: '2011', value: 64}, {period: '2012', value: 65}, {period: '2013', value: 65}, {period: '2014', value: 66}, {period: '2015', value: 67}, {period: '2016', value: 68}, {period: '2017', value: 69}, {period: '2018', value: 68}, {period: '2019', value: 69}, {period: '2020', value: 60}, {period: '2021', value: 64}, {period: '2022', value: 70}, {period: '2023', value: 70}, {period: '2024', value: 70}, {period: '2025', value: 70}]
    - id: schooling
      label: 'Years of schooling'
      unit: count
      valueLabel: 'Average years of schooling, adults aged 25 and over'
      tickUnit: 'yrs'
      valuesFrom: >-
        UNDP Human Development Report 2026, composite indices complete time series (HDR26_Composite_indices_complete_time_series.csv), columns mys_1990 to mys_2023. Medians calculated here over the 156 countries with a value in every year; autocracies by V-Dem's Regimes of the World classification for each year, as published by Our World in Data (political-regime.csv).
      note: 'The median line for autocracies covers between 58 and 83 countries, as countries moved in and out of autocracy.'
      lines:
        - name: Iran
          coverage: {from: '1990', to: '2023', note: 'UNDP repeats its 2023 schooling estimates for 2024 and 2025, so the lines stop at 2023.'}
          points: [{period: '1990', value: 5.7}, {period: '1991', value: 6.0}, {period: '1992', value: 6.3}, {period: '1993', value: 6.6}, {period: '1994', value: 6.9}, {period: '1995', value: 7.2}, {period: '1996', value: 7.4}, {period: '1997', value: 7.7}, {period: '1998', value: 7.9}, {period: '1999', value: 8.2}, {period: '2000', value: 8.5}, {period: '2001', value: 8.7}, {period: '2002', value: 8.9}, {period: '2003', value: 9.1}, {period: '2004', value: 9.3}, {period: '2005', value: 9.6}, {period: '2006', value: 9.9}, {period: '2007', value: 9.6}, {period: '2008', value: 9.4}, {period: '2009', value: 9.6}, {period: '2010', value: 9.7}, {period: '2011', value: 9.8}, {period: '2012', value: 9.9}, {period: '2013', value: 10.0}, {period: '2014', value: 10.1}, {period: '2015', value: 10.2}, {period: '2016', value: 10.3}, {period: '2017', value: 10.4}, {period: '2018', value: 10.5}, {period: '2019', value: 10.6}, {period: '2020', value: 10.7}, {period: '2021', value: 10.9}, {period: '2022', value: 11.0}, {period: '2023', value: 11.1}]
        - name: World median
          coverage: {from: '1990', to: '2023', note: 'UNDP repeats its 2023 schooling estimates for 2024 and 2025, so the lines stop at 2023.'}
          points: [{period: '1990', value: 5.9}, {period: '1991', value: 6.1}, {period: '1992', value: 6.2}, {period: '1993', value: 6.4}, {period: '1994', value: 6.6}, {period: '1995', value: 6.8}, {period: '1996', value: 7.0}, {period: '1997', value: 7.1}, {period: '1998', value: 7.2}, {period: '1999', value: 7.3}, {period: '2000', value: 7.4}, {period: '2001', value: 7.6}, {period: '2002', value: 7.7}, {period: '2003', value: 7.8}, {period: '2004', value: 7.8}, {period: '2005', value: 7.9}, {period: '2006', value: 8.0}, {period: '2007', value: 8.1}, {period: '2008', value: 8.2}, {period: '2009', value: 8.3}, {period: '2010', value: 8.5}, {period: '2011', value: 8.6}, {period: '2012', value: 8.8}, {period: '2013', value: 9.0}, {period: '2014', value: 9.0}, {period: '2015', value: 9.0}, {period: '2016', value: 9.2}, {period: '2017', value: 9.3}, {period: '2018', value: 9.5}, {period: '2019', value: 9.5}, {period: '2020', value: 9.6}, {period: '2021', value: 9.7}, {period: '2022', value: 9.9}, {period: '2023', value: 9.9}]
        - name: Autocracies median
          coverage: {from: '1990', to: '2023', note: 'UNDP repeats its 2023 schooling estimates for 2024 and 2025, so the lines stop at 2023.'}
          points: [{period: '1990', value: 4.1}, {period: '1991', value: 4.2}, {period: '1992', value: 4.4}, {period: '1993', value: 4.5}, {period: '1994', value: 4.6}, {period: '1995', value: 4.8}, {period: '1996', value: 4.9}, {period: '1997', value: 5.0}, {period: '1998', value: 5.2}, {period: '1999', value: 5.3}, {period: '2000', value: 5.5}, {period: '2001', value: 5.4}, {period: '2002', value: 5.4}, {period: '2003', value: 5.4}, {period: '2004', value: 5.6}, {period: '2005', value: 5.9}, {period: '2006', value: 6.1}, {period: '2007', value: 6.2}, {period: '2008', value: 6.2}, {period: '2009', value: 6.3}, {period: '2010', value: 6.2}, {period: '2011', value: 6.4}, {period: '2012', value: 6.4}, {period: '2013', value: 6.5}, {period: '2014', value: 6.9}, {period: '2015', value: 6.9}, {period: '2016', value: 7.1}, {period: '2017', value: 7.0}, {period: '2018', value: 7.2}, {period: '2019', value: 7.2}, {period: '2020', value: 7.3}, {period: '2021', value: 7.4}, {period: '2022', value: 7.6}, {period: '2023', value: 7.7}]
        - name: Arab states and Turkey
          coverage: {from: '1990', to: '2023', note: 'UNDP repeats its 2023 schooling estimates for 2024 and 2025, so the lines stop at 2023.'}
          points: [{period: '1990', value: 4.7}, {period: '1991', value: 4.7}, {period: '1992', value: 4.8}, {period: '1993', value: 4.9}, {period: '1994', value: 4.9}, {period: '1995', value: 5.0}, {period: '1996', value: 5.1}, {period: '1997', value: 5.3}, {period: '1998', value: 5.4}, {period: '1999', value: 5.5}, {period: '2000', value: 5.6}, {period: '2001', value: 5.7}, {period: '2002', value: 5.8}, {period: '2003', value: 6.0}, {period: '2004', value: 6.0}, {period: '2005', value: 6.1}, {period: '2006', value: 6.2}, {period: '2007', value: 6.4}, {period: '2008', value: 6.4}, {period: '2009', value: 6.6}, {period: '2010', value: 6.9}, {period: '2011', value: 7.1}, {period: '2012', value: 7.3}, {period: '2013', value: 7.2}, {period: '2014', value: 7.1}, {period: '2015', value: 7.1}, {period: '2016', value: 7.2}, {period: '2017', value: 7.3}, {period: '2018', value: 7.4}, {period: '2019', value: 7.3}, {period: '2020', value: 7.4}, {period: '2021', value: 7.5}, {period: '2022', value: 7.6}, {period: '2023', value: 7.8}]
    - id: life-expectancy
      label: 'Life expectancy'
      unit: count
      valueLabel: 'Life expectancy at birth, in years'
      tickUnit: 'yrs'
      zeroBased: false
      valuesFrom: >-
        UNDP Human Development Report 2026, composite indices complete time series, columns le_1990 to le_2025. Medians calculated here over all 193 countries; autocracies by V-Dem's classification for each year.
      note: "The axis starts above zero, since no country's life expectancy is near zero. The dips in 2020 and 2021 are the Covid-19 pandemic."
      lines:
        - name: Iran
          points: [{period: '1990', value: 64.1}, {period: '1991', value: 66.2}, {period: '1992', value: 66.7}, {period: '1993', value: 67.0}, {period: '1994', value: 67.5}, {period: '1995', value: 67.9}, {period: '1996', value: 68.3}, {period: '1997', value: 68.6}, {period: '1998', value: 69.2}, {period: '1999', value: 69.7}, {period: '2000', value: 70.2}, {period: '2001', value: 70.6}, {period: '2002', value: 71.1}, {period: '2003', value: 70.5}, {period: '2004', value: 72.0}, {period: '2005', value: 72.4}, {period: '2006', value: 72.9}, {period: '2007', value: 73.3}, {period: '2008', value: 73.7}, {period: '2009', value: 74.0}, {period: '2010', value: 74.4}, {period: '2011', value: 74.7}, {period: '2012', value: 75.0}, {period: '2013', value: 75.3}, {period: '2014', value: 75.6}, {period: '2015', value: 75.9}, {period: '2016', value: 76.2}, {period: '2017', value: 76.4}, {period: '2018', value: 76.6}, {period: '2019', value: 76.9}, {period: '2020', value: 74.1}, {period: '2021', value: 73.8}, {period: '2022', value: 76.8}, {period: '2023', value: 77.7}, {period: '2024', value: 77.9}, {period: '2025', value: 78.1}]
        - name: World median
          points: [{period: '1990', value: 67.6}, {period: '1991', value: 67.7}, {period: '1992', value: 67.8}, {period: '1993', value: 67.4}, {period: '1994', value: 67.3}, {period: '1995', value: 67.8}, {period: '1996', value: 68.2}, {period: '1997', value: 68.5}, {period: '1998', value: 68.9}, {period: '1999', value: 69.3}, {period: '2000', value: 69.6}, {period: '2001', value: 69.8}, {period: '2002', value: 70.2}, {period: '2003', value: 70.5}, {period: '2004', value: 70.5}, {period: '2005', value: 70.7}, {period: '2006', value: 71.0}, {period: '2007', value: 71.0}, {period: '2008', value: 71.4}, {period: '2009', value: 71.4}, {period: '2010', value: 71.7}, {period: '2011', value: 71.5}, {period: '2012', value: 71.8}, {period: '2013', value: 72.3}, {period: '2014', value: 72.4}, {period: '2015', value: 72.3}, {period: '2016', value: 72.5}, {period: '2017', value: 72.7}, {period: '2018', value: 72.9}, {period: '2019', value: 72.8}, {period: '2020', value: 72.3}, {period: '2021', value: 71.1}, {period: '2022', value: 72.9}, {period: '2023', value: 73.5}, {period: '2024', value: 73.7}, {period: '2025', value: 73.9}]
        - name: Autocracies median
          points: [{period: '1990', value: 61.2}, {period: '1991', value: 61.1}, {period: '1992', value: 60.0}, {period: '1993', value: 61.1}, {period: '1994', value: 60.2}, {period: '1995', value: 61.3}, {period: '1996', value: 60.8}, {period: '1997', value: 61.3}, {period: '1998', value: 61.5}, {period: '1999', value: 62.0}, {period: '2000', value: 62.3}, {period: '2001', value: 62.8}, {period: '2002', value: 63.0}, {period: '2003', value: 64.2}, {period: '2004', value: 64.6}, {period: '2005', value: 65.1}, {period: '2006', value: 65.8}, {period: '2007', value: 66.2}, {period: '2008', value: 66.5}, {period: '2009', value: 66.8}, {period: '2010', value: 67.3}, {period: '2011', value: 67.8}, {period: '2012', value: 67.4}, {period: '2013', value: 68.0}, {period: '2014', value: 69.0}, {period: '2015', value: 69.1}, {period: '2016', value: 69.3}, {period: '2017', value: 69.5}, {period: '2018', value: 69.8}, {period: '2019', value: 68.7}, {period: '2020', value: 68.3}, {period: '2021', value: 67.1}, {period: '2022', value: 69.7}, {period: '2023', value: 69.3}, {period: '2024', value: 70.3}, {period: '2025', value: 70.7}]
        - name: Arab states and Turkey
          points: [{period: '1990', value: 67.8}, {period: '1991', value: 69.3}, {period: '1992', value: 69.7}, {period: '1993', value: 70.0}, {period: '1994', value: 70.3}, {period: '1995', value: 70.2}, {period: '1996', value: 70.2}, {period: '1997', value: 70.7}, {period: '1998', value: 70.7}, {period: '1999', value: 70.8}, {period: '2000', value: 70.9}, {period: '2001', value: 71.3}, {period: '2002', value: 71.7}, {period: '2003', value: 72.2}, {period: '2004', value: 72.5}, {period: '2005', value: 72.8}, {period: '2006', value: 73.1}, {period: '2007', value: 73.3}, {period: '2008', value: 73.6}, {period: '2009', value: 73.7}, {period: '2010', value: 73.8}, {period: '2011', value: 73.9}, {period: '2012', value: 74.1}, {period: '2013', value: 74.3}, {period: '2014', value: 74.6}, {period: '2015', value: 74.9}, {period: '2016', value: 75.0}, {period: '2017', value: 75.2}, {period: '2018', value: 75.4}, {period: '2019', value: 75.7}, {period: '2020', value: 75.0}, {period: '2021', value: 73.7}, {period: '2022', value: 76.1}, {period: '2023', value: 76.3}, {period: '2024', value: 76.5}, {period: '2025', value: 76.7}]
    - id: hdi
      label: 'Human Development Index'
      unit: count
      valueLabel: 'Human Development Index, from 0 to 1'
      zeroBased: false
      valuesFrom: >-
        UNDP Human Development Report 2026, composite indices complete time series, columns hdi_1990 to hdi_2025. Medians calculated here over the 144 countries with a value in every year; autocracies by V-Dem's classification for each year.
      note: 'The index combines life expectancy, schooling and income per head. The axis starts above zero.'
      lines:
        - name: Iran
          points: [{period: '1990', value: 0.609}, {period: '1991', value: 0.626}, {period: '1992', value: 0.633}, {period: '1993', value: 0.650}, {period: '1994', value: 0.656}, {period: '1995', value: 0.661}, {period: '1996', value: 0.670}, {period: '1997', value: 0.674}, {period: '1998', value: 0.677}, {period: '1999', value: 0.691}, {period: '2000', value: 0.697}, {period: '2001', value: 0.708}, {period: '2002', value: 0.721}, {period: '2003', value: 0.726}, {period: '2004', value: 0.735}, {period: '2005', value: 0.742}, {period: '2006', value: 0.751}, {period: '2007', value: 0.755}, {period: '2008', value: 0.759}, {period: '2009', value: 0.762}, {period: '2010', value: 0.771}, {period: '2011', value: 0.779}, {period: '2012', value: 0.788}, {period: '2013', value: 0.786}, {period: '2014', value: 0.788}, {period: '2015', value: 0.786}, {period: '2016', value: 0.792}, {period: '2017', value: 0.795}, {period: '2018', value: 0.792}, {period: '2019', value: 0.786}, {period: '2020', value: 0.773}, {period: '2021', value: 0.781}, {period: '2022', value: 0.799}, {period: '2023', value: 0.803}, {period: '2024', value: 0.804}, {period: '2025', value: 0.804}]
        - name: World median
          points: [{period: '1990', value: 0.631}, {period: '1991', value: 0.633}, {period: '1992', value: 0.637}, {period: '1993', value: 0.641}, {period: '1994', value: 0.646}, {period: '1995', value: 0.651}, {period: '1996', value: 0.651}, {period: '1997', value: 0.655}, {period: '1998', value: 0.660}, {period: '1999', value: 0.666}, {period: '2000', value: 0.672}, {period: '2001', value: 0.679}, {period: '2002', value: 0.687}, {period: '2003', value: 0.694}, {period: '2004', value: 0.699}, {period: '2005', value: 0.706}, {period: '2006', value: 0.710}, {period: '2007', value: 0.720}, {period: '2008', value: 0.722}, {period: '2009', value: 0.727}, {period: '2010', value: 0.734}, {period: '2011', value: 0.740}, {period: '2012', value: 0.749}, {period: '2013', value: 0.750}, {period: '2014', value: 0.752}, {period: '2015', value: 0.759}, {period: '2016', value: 0.764}, {period: '2017', value: 0.764}, {period: '2018', value: 0.770}, {period: '2019', value: 0.770}, {period: '2020', value: 0.756}, {period: '2021', value: 0.755}, {period: '2022', value: 0.770}, {period: '2023', value: 0.771}, {period: '2024', value: 0.774}, {period: '2025', value: 0.778}]
        - name: Autocracies median
          points: [{period: '1990', value: 0.524}, {period: '1991', value: 0.507}, {period: '1992', value: 0.534}, {period: '1993', value: 0.543}, {period: '1994', value: 0.537}, {period: '1995', value: 0.532}, {period: '1996', value: 0.528}, {period: '1997', value: 0.537}, {period: '1998', value: 0.509}, {period: '1999', value: 0.514}, {period: '2000', value: 0.547}, {period: '2001', value: 0.542}, {period: '2002', value: 0.527}, {period: '2003', value: 0.549}, {period: '2004', value: 0.566}, {period: '2005', value: 0.579}, {period: '2006', value: 0.603}, {period: '2007', value: 0.616}, {period: '2008', value: 0.613}, {period: '2009', value: 0.603}, {period: '2010', value: 0.625}, {period: '2011', value: 0.648}, {period: '2012', value: 0.633}, {period: '2013', value: 0.639}, {period: '2014', value: 0.650}, {period: '2015', value: 0.657}, {period: '2016', value: 0.663}, {period: '2017', value: 0.666}, {period: '2018', value: 0.666}, {period: '2019', value: 0.651}, {period: '2020', value: 0.653}, {period: '2021', value: 0.654}, {period: '2022', value: 0.691}, {period: '2023', value: 0.685}, {period: '2024', value: 0.698}, {period: '2025', value: 0.694}]
        - name: Arab states and Turkey
          points: [{period: '1990', value: 0.593}, {period: '1991', value: 0.596}, {period: '1992', value: 0.600}, {period: '1993', value: 0.603}, {period: '1994', value: 0.607}, {period: '1995', value: 0.615}, {period: '1996', value: 0.625}, {period: '1997', value: 0.632}, {period: '1998', value: 0.645}, {period: '1999', value: 0.651}, {period: '2000', value: 0.665}, {period: '2001', value: 0.671}, {period: '2002', value: 0.679}, {period: '2003', value: 0.685}, {period: '2004', value: 0.692}, {period: '2005', value: 0.699}, {period: '2006', value: 0.708}, {period: '2007', value: 0.714}, {period: '2008', value: 0.720}, {period: '2009', value: 0.722}, {period: '2010', value: 0.728}, {period: '2011', value: 0.724}, {period: '2012', value: 0.734}, {period: '2013', value: 0.736}, {period: '2014', value: 0.731}, {period: '2015', value: 0.732}, {period: '2016', value: 0.736}, {period: '2017', value: 0.740}, {period: '2018', value: 0.744}, {period: '2019', value: 0.744}, {period: '2020', value: 0.734}, {period: '2021', value: 0.732}, {period: '2022', value: 0.746}, {period: '2023', value: 0.747}, {period: '2024', value: 0.751}, {period: '2025', value: 0.753}]
    - id: income
      label: 'Income per head'
      unit: count
      valueLabel: 'Gross national income per head, 2021 dollars at purchasing-power parity'
      tickUnit: '$'
      valuesFrom: >-
        UNDP Human Development Report 2026, composite indices complete time series, columns gnipc_1990 to gnipc_2025. Medians calculated here over the 183 countries with a value in every year; autocracies by V-Dem's classification for each year.
      note: 'Income is adjusted for prices in each country, in 2021 dollars.'
      lines:
        - name: Iran
          points: [{period: '1990', value: 10216}, {period: '1991', value: 10701}, {period: '1992', value: 10754}, {period: '1993', value: 13371}, {period: '1994', value: 13159}, {period: '1995', value: 12682}, {period: '1996', value: 13226}, {period: '1997', value: 12706}, {period: '1998', value: 11549}, {period: '1999', value: 13230}, {period: '2000', value: 13514}, {period: '2001', value: 13847}, {period: '2002', value: 15845}, {period: '2003', value: 16784}, {period: '2004', value: 17582}, {period: '2005', value: 18902}, {period: '2006', value: 19569}, {period: '2007', value: 21524}, {period: '2008', value: 21214}, {period: '2009', value: 20413}, {period: '2010', value: 21868}, {period: '2011', value: 22454}, {period: '2012', value: 19093}, {period: '2013', value: 18062}, {period: '2014', value: 17967}, {period: '2015', value: 15930}, {period: '2016', value: 17130}, {period: '2017', value: 17812}, {period: '2018', value: 16105}, {period: '2019', value: 14019}, {period: '2020', value: 13812}, {period: '2021', value: 15880}, {period: '2022', value: 16494}, {period: '2023', value: 16174}, {period: '2024', value: 16077}, {period: '2025', value: 15674}]
        - name: World median
          points: [{period: '1990', value: 7508}, {period: '1991', value: 7868}, {period: '1992', value: 8072}, {period: '1993', value: 7635}, {period: '1994', value: 7440}, {period: '1995', value: 7793}, {period: '1996', value: 7821}, {period: '1997', value: 8162}, {period: '1998', value: 8466}, {period: '1999', value: 8809}, {period: '2000', value: 8886}, {period: '2001', value: 9177}, {period: '2002', value: 9270}, {period: '2003', value: 8988}, {period: '2004', value: 9644}, {period: '2005', value: 9971}, {period: '2006', value: 10902}, {period: '2007', value: 11680}, {period: '2008', value: 12020}, {period: '2009', value: 11365}, {period: '2010', value: 12220}, {period: '2011', value: 12560}, {period: '2012', value: 13023}, {period: '2013', value: 13131}, {period: '2014', value: 13323}, {period: '2015', value: 13408}, {period: '2016', value: 13709}, {period: '2017', value: 13935}, {period: '2018', value: 14558}, {period: '2019', value: 14281}, {period: '2020', value: 13782}, {period: '2021', value: 14099}, {period: '2022', value: 14556}, {period: '2023', value: 15302}, {period: '2024', value: 15805}, {period: '2025', value: 15728}]
        - name: Autocracies median
          points: [{period: '1990', value: 3771}, {period: '1991', value: 3651}, {period: '1992', value: 3502}, {period: '1993', value: 3447}, {period: '1994', value: 3331}, {period: '1995', value: 3432}, {period: '1996', value: 3636}, {period: '1997', value: 3666}, {period: '1998', value: 3597}, {period: '1999', value: 3751}, {period: '2000', value: 3607}, {period: '2001', value: 3573}, {period: '2002', value: 3603}, {period: '2003', value: 4212}, {period: '2004', value: 4537}, {period: '2005', value: 4967}, {period: '2006', value: 5523}, {period: '2007', value: 5599}, {period: '2008', value: 5857}, {period: '2009', value: 5279}, {period: '2010', value: 5787}, {period: '2011', value: 6672}, {period: '2012', value: 6118}, {period: '2013', value: 5986}, {period: '2014', value: 7456}, {period: '2015', value: 7263}, {period: '2016', value: 7925}, {period: '2017', value: 7254}, {period: '2018', value: 7484}, {period: '2019', value: 6876}, {period: '2020', value: 6211}, {period: '2021', value: 7482}, {period: '2022', value: 7892}, {period: '2023', value: 7525}, {period: '2024', value: 8046}, {period: '2025', value: 8169}]
        - name: Arab states and Turkey
          points: [{period: '1990', value: 7196}, {period: '1991', value: 6735}, {period: '1992', value: 7815}, {period: '1993', value: 7806}, {period: '1994', value: 7758}, {period: '1995', value: 7859}, {period: '1996', value: 8243}, {period: '1997', value: 8604}, {period: '1998', value: 8756}, {period: '1999', value: 9205}, {period: '2000', value: 10656}, {period: '2001', value: 10599}, {period: '2002', value: 10636}, {period: '2003', value: 10122}, {period: '2004', value: 10857}, {period: '2005', value: 11027}, {period: '2006', value: 11665}, {period: '2007', value: 12104}, {period: '2008', value: 13502}, {period: '2009', value: 12403}, {period: '2010', value: 12916}, {period: '2011', value: 12897}, {period: '2012', value: 14200}, {period: '2013', value: 14168}, {period: '2014', value: 13522}, {period: '2015', value: 12841}, {period: '2016', value: 12413}, {period: '2017', value: 12430}, {period: '2018', value: 12778}, {period: '2019', value: 12846}, {period: '2020', value: 10943}, {period: '2021', value: 12284}, {period: '2022', value: 12988}, {period: '2023', value: 11740}, {period: '2024', value: 11868}, {period: '2025', value: 11809}]
observationMarks:
  ahead-of-most-countries: {lines: ["Schooling", "Life expectancy"], from: "1990", to: "2025", at: "2023"}
  iran-schooled-above-median: {lines: ["Iran", "World median", "Autocracies median", "Arab states and Turkey"], from: "1990", to: "2023", at: "2023"}
  iran-lives-longer: {lines: ["Iran", "World median", "Autocracies median"], from: "1990", to: "2025", at: "2025"}
  income-is-middling: {lines: ["Iran", "World median"], from: "2010", to: "2025", at: "2025"}
  about: {whole: true}
---
## Observations {#iran-schooling-and-health--observations-ahead-of}

### Iranians are ahead of most countries on both schooling and health {#iran-schooling-and-health--ahead-of-most-countries}

In 1990 Iran was behind most countries on both. Its adults had less schooling than the median country's, and Iranians died younger. By 2023 Iran's adults had more schooling than those of nearly two-thirds of countries. By 2025 Iranians lived longer than people in more than two-thirds of them. Iran ranks 70th of 193 for schooling and 59th of 195 for life expectancy (chart). [1](#source-iran-schooling-and-health-1)

## Observations {#iran-schooling-and-health--observations-schooling}

### Iranian adults have more schooling than people in most countries, and far more than in other autocracies {#iran-schooling-and-health--iran-schooled-above-median}

In 1990 Iranian adults had spent about as long in school as adults in the median country, 5.7 years against 5.9 (chart). By 2023 they averaged 11.1 years, against 9.9 for the median country and under 8 for the median autocracy or Arab state. Iran ranks 70th of 193. [1](#source-iran-schooling-and-health-1)

## Observations {#iran-schooling-and-health--observations-life-expectancy}

### Iranians now live longer than people in most countries {#iran-schooling-and-health--iran-lives-longer}

Life expectancy in Iran rose from 64 years in 1990, below the median country, to 78 in 2025, four years above it. Iran ranks 59th of the 195 countries the UN reports. [1](#source-iran-schooling-and-health-1) [2](#source-iran-schooling-and-health-2)

## Observations {#iran-schooling-and-health--observations-income}

### Iran is not rich: its income per head fell back to the median country's {#iran-schooling-and-health--income-is-middling}

Income per head in Iran peaked in 2010, well above the median country's, then fell. In 2025 it was about $15,700, level with the median country and 100th of 193 (chart). [3](#source-iran-schooling-and-health-3)

The Human Development Index, which counts income as well as schooling and health, puts Iran 80th of 193. [2](#source-iran-schooling-and-health-2)

## Subtleties {#iran-schooling-and-health--subtleties-schooling}

### About this chart's data {#iran-schooling-and-health--about}

**What it measures.** UNDP's estimates of the average years of formal schooling of adults aged 25 and over, life expectancy at birth, and its Human Development Index. [1](#source-iran-schooling-and-health-1)

**Which countries.** Each median is over a fixed set of countries, so a line does not move because countries joined the data. Autocracies follow V-Dem's rating in each year. [4](#source-iran-schooling-and-health-4)

**What it does not show.** Schooling counts years, not what was learned. Neither measure says how a country is governed.
