---
formerly: immigration-economy-and-public-finances/g7-series
sources:
  - stance: supports
    quote: '"Title","Gross Domestic Product: chained volume measures: Seasonally adjusted £m"'
    title: "Gross Domestic Product: chained volume measures: Seasonally adjusted £m, series ABMI, dataset PN2"
    url: https://www.ons.gov.uk/economy/grossdomesticproductgdp/timeseries/abmi/pn2
    fileUrl: https://www.ons.gov.uk/generator?format=csv&uri=/economy/grossdomesticproductgdp/timeseries/abmi/pn2
    localFile: datasets/ons.gov.uk/timeseries-abmi-pn2.csv
    publisher: Office for National Statistics
    date: 2026-08-13
series:
  title: 'GDP per head across the G7'
  subtitle: 'US dollars at 2015 prices, 1960–2025'
  description: "Economic output per person in the seven large economies of the G7, in US dollars at 2015 prices and market exchange rates. This is real GDP per person, from the World Bank. All seven G7 members are shown; the UK is the subject."
  periodLabel: Year
  coverage:
    from: "1960"
    to: "2025"
    note: "World Bank World Development Indicators, NY.GDP.PCAP.KD, last updated 8 October 2026. The series starts in 1960 for all seven countries. Market exchange rates, not purchasing-power parities, so levels across countries are only roughly comparable; changes within a country are the more reliable reading."
  breaks: []
  source:
    stance: supports
    quote: GDP per capita (constant 2015 US$)
    title: "World Development Indicators: GDP per capita (constant 2015 US$), NY.GDP.PCAP.KD, G7 countries"
    url: https://data.worldbank.org/indicator/NY.GDP.PCAP.KD?locations=GB-US-DE-FR-IT-JP-CA
    fileUrl: https://api.worldbank.org/v2/country/GBR;USA;DEU;FRA;ITA;JPN;CAN/indicator/NY.GDP.PCAP.KD?format=json&per_page=1000
    localFile: datasets/api.worldbank.org/ny-gdp-pcap-kd-g7.json
    publisher: World Bank
    date: "2026-10-08"
  readings:
    - id: g7-gdp-per-head
      label: GDP per head, G7
      unit: count
      valueLabel: US$ per person, 2015 prices
      lines:
        - name: United Kingdom
          points:
            - period: "1960"
              value: 15324
            - period: "1961"
              value: 15618
            - period: "1962"
              value: 15657
            - period: "1963"
              value: 16295
            - period: "1964"
              value: 17095
            - period: "1965"
              value: 17347
            - period: "1966"
              value: 17522
            - period: "1967"
              value: 17912
            - period: "1968"
              value: 18801
            - period: "1969"
              value: 19086
            - period: "1970"
              value: 19525
            - period: "1971"
              value: 19833
            - period: "1972"
              value: 20483
            - period: "1973"
              value: 21938
            - period: "1974"
              value: 21556
            - period: "1975"
              value: 21412
            - period: "1976"
              value: 22018
            - period: "1977"
              value: 22546
            - period: "1978"
              value: 23312
            - period: "1979"
              value: 23930
            - period: "1980"
              value: 23381
            - period: "1981"
              value: 23064
            - period: "1982"
              value: 23555
            - period: "1983"
              value: 24400
            - period: "1984"
              value: 25012
            - period: "1985"
              value: 25854
            - period: "1986"
              value: 26829
            - period: "1987"
              value: 27993
            - period: "1988"
              value: 29337
            - period: "1989"
              value: 29928
            - period: "1990"
              value: 30071
            - period: "1991"
              value: 29591
            - period: "1992"
              value: 29893
            - period: "1993"
              value: 30862
            - period: "1994"
              value: 32309
            - period: "1995"
              value: 33362
            - period: "1996"
              value: 34147
            - period: "1997"
              value: 35722
            - period: "1998"
              value: 36774
            - period: "1999"
              value: 37731
            - period: "2000"
              value: 39297
            - period: "2001"
              value: 40082
            - period: "2002"
              value: 40595
            - period: "2003"
              value: 41707
            - period: "2004"
              value: 42435
            - period: "2005"
              value: 43321
            - period: "2006"
              value: 43945
            - period: "2007"
              value: 44882
            - period: "2008"
              value: 44508
            - period: "2009"
              value: 42147
            - period: "2010"
              value: 42763
            - period: "2011"
              value: 42791
            - period: "2012"
              value: 43137
            - period: "2013"
              value: 43586
            - period: "2014"
              value: 44629
            - period: "2015"
              value: 45256
            - period: "2016"
              value: 45889
            - period: "2017"
              value: 47019
            - period: "2018"
              value: 47516
            - period: "2019"
              value: 47867
            - period: "2020"
              value: 42985
            - period: "2021"
              value: 46492
            - period: "2022"
              value: 48410
            - period: "2023"
              value: 47911
            - period: "2024"
              value: 47901
            - period: "2025"
              value: 48422
        - name: United States
          points:
            - period: "1960"
              value: 18992
            - period: "1961"
              value: 19109
            - period: "1962"
              value: 19965
            - period: "1963"
              value: 20546
            - period: "1964"
              value: 21438
            - period: "1965"
              value: 22526
            - period: "1966"
              value: 23715
            - period: "1967"
              value: 24045
            - period: "1968"
              value: 24948
            - period: "1969"
              value: 25472
            - period: "1970"
              value: 25231
            - period: "1971"
              value: 25734
            - period: "1972"
              value: 26799
            - period: "1973"
              value: 28043
            - period: "1974"
              value: 27637
            - period: "1975"
              value: 27310
            - period: "1976"
              value: 28509
            - period: "1977"
              value: 29529
            - period: "1978"
              value: 30835
            - period: "1979"
              value: 31462
            - period: "1980"
              value: 31082
            - period: "1981"
              value: 31559
            - period: "1982"
              value: 30696
            - period: "1983"
              value: 31811
            - period: "1984"
              value: 33819
            - period: "1985"
              value: 34918
            - period: "1986"
              value: 35795
            - period: "1987"
              value: 36702
            - period: "1988"
              value: 37889
            - period: "1989"
              value: 38912
            - period: "1990"
              value: 39200
            - period: "1991"
              value: 38638
            - period: "1992"
              value: 39448
            - period: "1993"
              value: 40002
            - period: "1994"
              value: 41107
            - period: "1995"
              value: 41711
            - period: "1996"
              value: 42784
            - period: "1997"
              value: 44152
            - period: "1998"
              value: 45596
            - period: "1999"
              value: 47234
            - period: "2000"
              value: 48616
            - period: "2001"
              value: 48597
            - period: "2002"
              value: 48967
            - period: "2003"
              value: 49906
            - period: "2004"
              value: 51348
            - period: "2005"
              value: 52650
            - period: "2006"
              value: 53596
            - period: "2007"
              value: 54153
            - period: "2008"
              value: 53704
            - period: "2009"
              value: 51864
            - period: "2010"
              value: 52813
            - period: "2011"
              value: 53216
            - period: "2012"
              value: 54001
            - period: "2013"
              value: 54729
            - period: "2014"
              value: 55665
            - period: "2015"
              value: 56849
            - period: "2016"
              value: 57431
            - period: "2017"
              value: 58436
            - period: "2018"
              value: 59818
            - period: "2019"
              value: 61048
            - period: "2020"
              value: 59534
            - period: "2021"
              value: 63097
            - period: "2022"
              value: 64322
            - period: "2023"
              value: 65667
            - period: "2024"
              value: 66857
            - period: "2025"
              value: 67946
        - name: Germany
          points:
            - period: "1960"
              value: 12607
            - period: "1961"
              value: 13048
            - period: "1962"
              value: 13532
            - period: "1963"
              value: 13774
            - period: "1964"
              value: 14570
            - period: "1965"
              value: 15204
            - period: "1966"
              value: 15502
            - period: "1967"
              value: 15380
            - period: "1968"
              value: 16180
            - period: "1969"
              value: 17243
            - period: "1970"
              value: 18063
            - period: "1971"
              value: 18594
            - period: "1972"
              value: 19302
            - period: "1973"
              value: 20160
            - period: "1974"
              value: 20332
            - period: "1975"
              value: 20231
            - period: "1976"
              value: 21323
            - period: "1977"
              value: 22087
            - period: "1978"
              value: 22771
            - period: "1979"
              value: 23706
            - period: "1980"
              value: 23990
            - period: "1981"
              value: 24080
            - period: "1982"
              value: 24008
            - period: "1983"
              value: 24449
            - period: "1984"
              value: 25227
            - period: "1985"
              value: 25872
            - period: "1986"
              value: 26451
            - period: "1987"
              value: 26781
            - period: "1988"
              value: 27666
            - period: "1989"
              value: 28522
            - period: "1990"
              value: 29763
            - period: "1991"
              value: 31057
            - period: "1992"
              value: 31442
            - period: "1993"
              value: 30932
            - period: "1994"
              value: 31625
            - period: "1995"
              value: 32007
            - period: "1996"
              value: 32246
            - period: "1997"
              value: 32796
            - period: "1998"
              value: 33478
            - period: "1999"
              value: 34169
            - period: "2000"
              value: 35104
            - period: "2001"
              value: 35619
            - period: "2002"
              value: 35478
            - period: "2003"
              value: 35270
            - period: "2004"
              value: 35688
            - period: "2005"
              value: 36024
            - period: "2006"
              value: 37459
            - period: "2007"
              value: 38593
            - period: "2008"
              value: 39010
            - period: "2009"
              value: 36940
            - period: "2010"
              value: 38527
            - period: "2011"
              value: 40722
            - period: "2012"
              value: 40835
            - period: "2013"
              value: 40885
            - period: "2014"
              value: 41602
            - period: "2015"
              value: 41930
            - period: "2016"
              value: 42517
            - period: "2017"
              value: 43543
            - period: "2018"
              value: 43906
            - period: "2019"
              value: 44235
            - period: "2020"
              value: 42373
            - period: "2021"
              value: 44011
            - period: "2022"
              value: 44817
            - period: "2023"
              value: 44369
            - period: "2024"
              value: 44028
            - period: "2025"
              value: 44147
        - name: France
          points:
            - period: "1960"
              value: 10776
            - period: "1961"
              value: 11193
            - period: "1962"
              value: 11841
            - period: "1963"
              value: 12438
            - period: "1964"
              value: 13116
            - period: "1965"
              value: 13619
            - period: "1966"
              value: 14199
            - period: "1967"
              value: 14760
            - period: "1968"
              value: 15313
            - period: "1969"
              value: 16265
            - period: "1970"
              value: 17117
            - period: "1971"
              value: 17854
            - period: "1972"
              value: 18497
            - period: "1973"
              value: 19484
            - period: "1974"
              value: 20210
            - period: "1975"
              value: 19924
            - period: "1976"
              value: 20701
            - period: "1977"
              value: 21336
            - period: "1978"
              value: 22079
            - period: "1979"
              value: 22792
            - period: "1980"
              value: 23051
            - period: "1981"
              value: 23187
            - period: "1982"
              value: 23667
            - period: "1983"
              value: 23836
            - period: "1984"
              value: 24102
            - period: "1985"
              value: 24358
            - period: "1986"
              value: 24813
            - period: "1987"
              value: 25309
            - period: "1988"
              value: 26374
            - period: "1989"
              value: 27372
            - period: "1990"
              value: 27993
            - period: "1991"
              value: 28197
            - period: "1992"
              value: 28483
            - period: "1993"
              value: 28257
            - period: "1994"
              value: 28823
            - period: "1995"
              value: 29380
            - period: "1996"
              value: 29684
            - period: "1997"
              value: 30326
            - period: "1998"
              value: 31257
            - period: "1999"
              value: 32153
            - period: "2000"
              value: 33255
            - period: "2001"
              value: 33641
            - period: "2002"
              value: 33754
            - period: "2003"
              value: 33841
            - period: "2004"
              value: 34557
            - period: "2005"
              value: 34946
            - period: "2006"
              value: 35645
            - period: "2007"
              value: 36322
            - period: "2008"
              value: 36257
            - period: "2009"
              value: 35053
            - period: "2010"
              value: 35578
            - period: "2011"
              value: 36270
            - period: "2012"
              value: 36161
            - period: "2013"
              value: 36256
            - period: "2014"
              value: 36444
            - period: "2015"
              value: 36702
            - period: "2016"
              value: 36921
            - period: "2017"
              value: 37581
            - period: "2018"
              value: 38062
            - period: "2019"
              value: 38705
            - period: "2020"
              value: 35709
            - period: "2021"
              value: 38031
            - period: "2022"
              value: 38868
            - period: "2023"
              value: 39319
            - period: "2024"
              value: 39683
            - period: "2025"
              value: 39919
        - name: Italy
          points:
            - period: "1960"
              value: 9731
            - period: "1961"
              value: 10460
            - period: "1962"
              value: 11034
            - period: "1963"
              value: 11568
            - period: "1964"
              value: 11794
            - period: "1965"
              value: 12077
            - period: "1966"
              value: 12701
            - period: "1967"
              value: 13515
            - period: "1968"
              value: 14309
            - period: "1969"
              value: 15095
            - period: "1970"
              value: 15813
            - period: "1971"
              value: 16026
            - period: "1972"
              value: 16523
            - period: "1973"
              value: 17581
            - period: "1974"
              value: 18427
            - period: "1975"
              value: 17934
            - period: "1976"
              value: 19117
            - period: "1977"
              value: 19523
            - period: "1978"
              value: 20084
            - period: "1979"
              value: 21219
            - period: "1980"
              value: 21902
            - period: "1981"
              value: 22060
            - period: "1982"
              value: 22135
            - period: "1983"
              value: 22386
            - period: "1984"
              value: 23103
            - period: "1985"
              value: 23742
            - period: "1986"
              value: 24420
            - period: "1987"
              value: 25197
            - period: "1988"
              value: 26241
            - period: "1989"
              value: 27110
            - period: "1990"
              value: 27625
            - period: "1991"
              value: 28031
            - period: "1992"
              value: 28245
            - period: "1993"
              value: 27987
            - period: "1994"
              value: 28584
            - period: "1995"
              value: 29408
            - period: "1996"
              value: 29796
            - period: "1997"
              value: 30353
            - period: "1998"
              value: 30892
            - period: "1999"
              value: 31405
            - period: "2000"
              value: 32610
            - period: "2001"
              value: 33244
            - period: "2002"
              value: 33267
            - period: "2003"
              value: 33110
            - period: "2004"
              value: 33349
            - period: "2005"
              value: 33408
            - period: "2006"
              value: 33873
            - period: "2007"
              value: 34160
            - period: "2008"
              value: 33551
            - period: "2009"
              value: 31587
            - period: "2010"
              value: 31929
            - period: "2011"
              value: 32040
            - period: "2012"
              value: 30953
            - period: "2013"
              value: 30330
            - period: "2014"
              value: 30325
            - period: "2015"
              value: 30640
            - period: "2016"
              value: 31078
            - period: "2017"
              value: 31636
            - period: "2018"
              value: 31964
            - period: "2019"
              value: 32180
            - period: "2020"
              value: 29470
            - period: "2021"
              value: 32268
            - period: "2022"
              value: 33892
            - period: "2023"
              value: 34222
            - period: "2024"
              value: 34508
            - period: "2025"
              value: 34716
        - name: Japan
          points:
            - period: "1960"
              value: 6481
            - period: "1961"
              value: 7197
            - period: "1962"
              value: 7766
            - period: "1963"
              value: 8339
            - period: "1964"
              value: 9216
            - period: "1965"
              value: 9648
            - period: "1966"
              value: 10578
            - period: "1967"
              value: 11629
            - period: "1968"
              value: 12980
            - period: "1969"
              value: 14427
            - period: "1970"
              value: 14319
            - period: "1971"
              value: 14666
            - period: "1972"
              value: 15679
            - period: "1973"
              value: 16702
            - period: "1974"
              value: 16279
            - period: "1975"
              value: 16570
            - period: "1976"
              value: 17045
            - period: "1977"
              value: 17622
            - period: "1978"
              value: 18383
            - period: "1979"
              value: 19228
            - period: "1980"
              value: 19614
            - period: "1981"
              value: 20292
            - period: "1982"
              value: 20819
            - period: "1983"
              value: 21403
            - period: "1984"
              value: 22222
            - period: "1985"
              value: 23239
            - period: "1986"
              value: 23884
            - period: "1987"
              value: 24894
            - period: "1988"
              value: 26473
            - period: "1989"
              value: 27648
            - period: "1990"
              value: 28905
            - period: "1991"
              value: 29775
            - period: "1992"
              value: 29917
            - period: "1993"
              value: 29665
            - period: "1994"
              value: 29876
            - period: "1995"
              value: 30505
            - period: "1996"
              value: 31371
            - period: "1997"
              value: 31723
            - period: "1998"
              value: 31076
            - period: "1999"
              value: 30912
            - period: "2000"
              value: 31779
            - period: "2001"
              value: 31793
            - period: "2002"
              value: 31746
            - period: "2003"
              value: 32116
            - period: "2004"
              value: 32783
            - period: "2005"
              value: 33386
            - period: "2006"
              value: 33881
            - period: "2007"
              value: 34427
            - period: "2008"
              value: 34009
            - period: "2009"
              value: 31994
            - period: "2010"
              value: 33311
            - period: "2011"
              value: 33306
            - period: "2012"
              value: 33909
            - period: "2013"
              value: 34637
            - period: "2014"
              value: 34997
            - period: "2015"
              value: 35665
            - period: "2016"
              value: 35934
            - period: "2017"
              value: 36548
            - period: "2018"
              value: 36899
            - period: "2019"
              value: 36837
            - period: "2020"
              value: 35363
            - period: "2021"
              value: 36793
            - period: "2022"
              value: 37448
            - period: "2023"
              value: 37903
            - period: "2024"
              value: 37977
            - period: "2025"
              value: 38619
        - name: Canada
          points:
            - period: "1960"
              value: 15432
            - period: "1961"
              value: 15606
            - period: "1962"
              value: 16456
            - period: "1963"
              value: 17008
            - period: "1964"
              value: 17801
            - period: "1965"
              value: 18586
            - period: "1966"
              value: 19476
            - period: "1967"
              value: 19715
            - period: "1968"
              value: 20371
            - period: "1969"
              value: 21114
            - period: "1970"
              value: 21429
            - period: "1971"
              value: 21643
            - period: "1972"
              value: 22574
            - period: "1973"
              value: 23800
            - period: "1974"
              value: 24258
            - period: "1975"
              value: 24276
            - period: "1976"
              value: 25369
            - period: "1977"
              value: 25961
            - period: "1978"
              value: 26664
            - period: "1979"
              value: 27385
            - period: "1980"
              value: 27622
            - period: "1981"
              value: 28216
            - period: "1982"
              value: 26999
            - period: "1983"
              value: 27419
            - period: "1984"
              value: 28763
            - period: "1985"
              value: 29852
            - period: "1986"
              value: 30183
            - period: "1987"
              value: 31001
            - period: "1988"
              value: 31952
            - period: "1989"
              value: 32117
            - period: "1990"
              value: 31701
            - period: "1991"
              value: 30654
            - period: "1992"
              value: 30563
            - period: "1993"
              value: 31033
            - period: "1994"
              value: 32074
            - period: "1995"
              value: 32595
            - period: "1996"
              value: 32801
            - period: "1997"
              value: 33867
            - period: "1998"
              value: 34895
            - period: "1999"
              value: 36392
            - period: "2000"
              value: 37907
            - period: "2001"
              value: 38200
            - period: "2002"
              value: 38922
            - period: "2003"
              value: 39270
            - period: "2004"
              value: 40109
            - period: "2005"
              value: 41006
            - period: "2006"
              value: 41664
            - period: "2007"
              value: 42107
            - period: "2008"
              value: 42068
            - period: "2009"
              value: 40376
            - period: "2010"
              value: 41164
            - period: "2011"
              value: 42044
            - period: "2012"
              value: 42321
            - period: "2013"
              value: 42851
            - period: "2014"
              value: 43643
            - period: "2015"
              value: 43594
            - period: "2016"
              value: 43551
            - period: "2017"
              value: 44339
            - period: "2018"
              value: 44907
            - period: "2019"
              value: 45100
            - period: "2020"
              value: 42366
            - period: "2021"
              value: 44639
            - period: "2022"
              value: 45883
            - period: "2023"
              value: 45496
            - period: "2024"
              value: 45061
            - period: "2025"
              value: 45418
observationMarks:
  g7-levels: {lines: ["United Kingdom"], from: "2019", to: "2025"}
---
## Observations {#g7-series--observations-g7-gdp-per-head}

### Read changes within each country, not levels across them {#g7-series--g7-levels}

The World Bank series uses market exchange rates, so the gaps between countries' levels move with currencies. The ranking of growth since 2019 is in the bar chart below. [1](#source-g7-series-1)
