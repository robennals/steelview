---
sources:
  - undp-2026-iran-hdi-80th-life-expectancy-78               # 1
  - owid-2026-iran-life-satisfaction-5-15                     # 2
  - freedom-house-2026-country-scores                         # 3
  - freedom-house-2026-internet-freedom-covers-38-countries   # 4
  - owid-2026-vdem-liberal-democracy-iran-0-103               # 5
  - rsf-2026-iran-177th-of-180-press-freedom                  # 6
  - wef-2025-iran-145th-of-148-gender-gap                     # 7
  - amnesty-2026-executions-highest-since-1981                # 8
  - world-bank-2026-population-by-country-and-year            # 9
  - freedom-house-2017-iran-not-free-17-of-100                # 10
  - freedom-house-2016-iran-internet-not-free-13-of-100       # 11
  - rsf-2015-iran-173rd-press-freedom                         # 12
  - undp-2026-iran-income-per-head-15674                      # 13
  - undp-2026-iran-women-labour-force-14-percent              # 14
figure:
  kind: estimateRange
  title: How Iran ranks among countries
  subtitle: Share of other countries Iran beats, on 11 measures, 2025–26
  description: >-
    Where Iran stands among all the countries each index ranks, as the share of the others it scores better than, from the worst (none) to the best (all).
    The first view shows Iran on every measure, worst first. Pick a measure to see Iran beside Saudi Arabia, Egypt, Turkey, Pakistan, Russia, China, Venezuela, Cuba, North Korea, Eritrea, Belarus and, for reference, the United States, on the same scale.
    A line, not a dot, means the country is level with others, and shows the range of positions they share.
    Beside each row is its rank, counting from the best: "tied" means level with others, and takes the best place they share.
  valueLabel: Share of other ranked countries that score worse
  itemLabel: Measure or country
  pointLabel: Position
  intervalLabel: Range where countries are level
  nullValue: 50
  nullLabel: Middle of the ranking
  domain: [0, 100]
  axisEnds: [Worst, Best]
  format: {unit: percent, decimals: 0}
  switchGroups: true
  groupLabel: Show
  defaultGroup: Iran on every measure
  sources: [1, 2, 3, 5, 6, 7, 8, 13, 14]
  valuesFrom: >-
    Calculated here from each index's full table of countries: a country's position is the number of other countries ranked that score worse, divided by the number of other countries ranked, as a percentage. Where countries are level, the line runs from the share scoring strictly worse to the share scoring worse or the same.
    Tables used: UNDP HDR26_Composite_indices_complete_time_series.csv (HDI for the 193 countries UNDP ranks; life expectancy, 195 countries; gross national income per head, 193; female labour-force participation rate, 185); Our World in Data's World Happiness Report series (2025, the 2023–25 average, 146 countries) and V-Dem liberal democracy index (2025, 174 countries); RSF 2026.csv (180 countries); Freedom House's Countries and Territories table (Freedom in the World, the 195 countries without a territory's asterisk; Freedom on the Net, 38 countries); WEF Global Gender Gap Report 2025, Table 1.4 (148 economies; rank only).
    Executions per head: Amnesty's recorded executions in 2025 over each country's 2025 population (World Bank SP.POP.TOTL), among the 195 countries Freedom House rates less the four Amnesty gives no number for (China, Iraq, North Korea and Viet Nam), so 191; the 178 with no execution recorded are level at zero.
  note: >-
    Higher is better on every measure: more human development, longer lives, higher income, more life satisfaction, freedom and press freedom, a smaller gender gap, more women in work and fewer executions. A position says only where a country stands among those an index ranks, not how far apart they are: on press freedom the bottom few countries score close together.
    The countries compared are the repressive governments most often set beside Iran, US partners among them, plus the United States for reference; they are not chosen by score. Each index's full table of countries is at its source. A country with no figure in a measure has no row there: Freedom on the Net does not cover North Korea or Eritrea; the World Happiness Report has no 2025 figure for Cuba, North Korea, Eritrea or Belarus; the WEF report does not cover Russia, Venezuela, Cuba, North Korea or Eritrea; UNDP gives North Korea no HDI or income figure, and North Korea and Eritrea no labour-force figure; Amnesty gives no execution count for China or North Korea.
    Measures left out: homicide (UNODC's last figure for Iran is for 2014), jailed journalists (CPJ's 2026 census names only some countries' totals, and its count of Iran is low because many journalists are freed on bail or have fled) and political prisoners (no comparable count across countries exists).
  estimates:
    # Iran on every measure
    - {label: "Internet freedom, 2026 (38 countries)", group: "Iran on every measure", low: 0.0, high: 5.4, year: "2026", annotation: "tied worst of 38", note: "9 out of 100 (Freedom on the Net), level lowest with China and Myanmar. Freedom House covers only 38 countries, so this is a rank among those.", sources: [3, 4]}
    - {label: "Executions per head, 2025", group: "Iran on every measure", estimate: 0.0, year: "2025", annotation: "worst of 191", note: "At least 2,159 executions (Amnesty): the highest rate per head of any country with a count. China and North Korea have no count.", sources: [8, 9]}
    - {label: "Women in the labour force, 2025", group: "Iran on every measure", estimate: 1.1, year: "2025", annotation: "183rd of 185", note: "Only Yemen and Iraq have a smaller share of women in the labour force.", sources: [14]}
    - {label: "Press freedom, 2026", group: "Iran on every measure", estimate: 1.7, year: "2026", annotation: "177th of 180", note: "Ranked 177 of 180 by RSF; only China, North Korea and Eritrea are lower.", sources: [6]}
    - {label: "Gender gap, 2025", group: "Iran on every measure", estimate: 2.0, year: "2025", annotation: "145th of 148", note: "Ranked 145th of 148 by the World Economic Forum.", sources: [7]}
    - {label: "Political freedom, 2026", group: "Iran on every measure", low: 8.2, high: 9.8, year: "2026", annotation: "tied 176th of 195", note: "10 out of 100 (Freedom in the World), level with Libya, Syria and Yemen.", sources: [3]}
    - {label: "Liberal democracy, 2025", group: "Iran on every measure", low: 20.8, high: 21.4, year: "2025", annotation: "tied 137th of 174", note: "0.103 on a scale from 0 to 1 (V-Dem).", sources: [5]}
    - {label: "Life satisfaction, 2023–25", group: "Iran on every measure", estimate: 34.5, year: "2023–25", annotation: "96th of 146", note: "5.15 out of 10, the average answer in Gallup polls for the World Happiness Report.", sources: [2]}
    - {label: "Income per head, 2025", group: "Iran on every measure", estimate: 48.4, year: "2025", annotation: "100th of 193", note: "Gross national income per head, in 2021 dollars at purchasing-power parity (UNDP).", sources: [13]}
    - {label: "Human development (HDI), 2025", group: "Iran on every measure", estimate: 58.9, year: "2025", annotation: "80th of 193", note: "0.804 on a scale from 0 to 1, ranked 80th by UNDP.", sources: [1]}
    - {label: "Life expectancy, 2025", group: "Iran on every measure", estimate: 70.1, year: "2025", annotation: "59th of 195", note: "78.1 years at birth.", sources: [1]}
    # Internet freedom, 2026 (38 countries)
    - {label: "China", group: "Internet freedom, 2026 (38 countries)", low: 0.0, high: 5.4, year: "2026", annotation: "tied worst of 38", note: "9 out of 100 (Freedom on the Net). Ahead of 0 of the other 37 countries ranked, level with 2.", sources: [3, 4]}
    - {label: "Iran", group: "Internet freedom, 2026 (38 countries)", low: 0.0, high: 5.4, year: "2026", annotation: "tied worst of 38", note: "9 out of 100 (Freedom on the Net). Ahead of 0 of the other 37 countries ranked, level with 2.", sources: [3, 4]}
    - {label: "Russia", group: "Internet freedom, 2026 (38 countries)", estimate: 8.1, year: "2026", annotation: "35th of 38", note: "16 out of 100 (Freedom on the Net). Ahead of 3 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Cuba", group: "Internet freedom, 2026 (38 countries)", estimate: 10.8, year: "2026", annotation: "34th of 38", note: "19 out of 100 (Freedom on the Net). Ahead of 4 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Belarus", group: "Internet freedom, 2026 (38 countries)", estimate: 13.5, year: "2026", annotation: "33rd of 38", note: "21 out of 100 (Freedom on the Net). Ahead of 5 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Saudi Arabia", group: "Internet freedom, 2026 (38 countries)", estimate: 16.2, year: "2026", annotation: "32nd of 38", note: "25 out of 100 (Freedom on the Net). Ahead of 6 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Venezuela", group: "Internet freedom, 2026 (38 countries)", estimate: 18.9, year: "2026", annotation: "31st of 38", note: "26 out of 100 (Freedom on the Net). Ahead of 7 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Pakistan", group: "Internet freedom, 2026 (38 countries)", low: 21.6, high: 24.3, year: "2026", annotation: "tied 29th of 38", note: "27 out of 100 (Freedom on the Net). Ahead of 8 of the other 37 countries ranked, level with 1.", sources: [3, 4]}
    - {label: "Egypt", group: "Internet freedom, 2026 (38 countries)", estimate: 27.0, year: "2026", annotation: "28th of 38", note: "28 out of 100 (Freedom on the Net). Ahead of 10 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "Turkey", group: "Internet freedom, 2026 (38 countries)", estimate: 32.4, year: "2026", annotation: "26th of 38", note: "31 out of 100 (Freedom on the Net). Ahead of 12 of the other 37 countries ranked.", sources: [3, 4]}
    - {label: "United States", group: "Internet freedom, 2026 (38 countries)", estimate: 81.1, year: "2026", annotation: "8th of 38", note: "73 out of 100 (Freedom on the Net). Ahead of 30 of the other 37 countries ranked.", sources: [3, 4]}
    # Executions per head, 2025
    - {label: "Iran", group: "Executions per head, 2025", estimate: 0.0, year: "2025", annotation: "worst of 191", note: "At least 2,159 executions: the highest rate per head of any country with a count.", sources: [8, 9]}
    - {label: "Saudi Arabia", group: "Executions per head, 2025", estimate: 0.5, year: "2025", annotation: "190th of 191", note: "At least 356 executions; only Iran executed more per head.", sources: [8, 9]}
    - {label: "Egypt", group: "Executions per head, 2025", estimate: 3.7, year: "2025", annotation: "184th of 191", note: "23 executions.", sources: [8, 9]}
    - {label: "United States", group: "Executions per head, 2025", low: 4.2, high: 4.7, year: "2025", annotation: "tied 182nd of 191", note: "47 executions, about the same rate per head as Afghanistan.", sources: [8, 9]}
    - {label: "None recorded (7 of these countries)", group: "Executions per head, 2025", low: 6.8, high: 100.0, year: "2025", annotation: "tied best of 191", note: "Turkey, Pakistan, Russia, Venezuela, Cuba, Eritrea and Belarus: no execution recorded by Amnesty in 2025, like most countries, so they are level with one another.", sources: [8, 9]}
    # Women in the labour force, 2025
    - {label: "Iran", group: "Women in the labour force, 2025", estimate: 1.1, year: "2025", annotation: "183rd of 185", note: "Ahead of 2 of the other 184 countries ranked.", sources: [14]}
    - {label: "Egypt", group: "Women in the labour force, 2025", estimate: 6.0, year: "2025", annotation: "174th of 185", note: "Ahead of 11 of the other 184 countries ranked.", sources: [14]}
    - {label: "Pakistan", group: "Women in the labour force, 2025", estimate: 8.2, year: "2025", annotation: "170th of 185", note: "Ahead of 15 of the other 184 countries ranked.", sources: [14]}
    - {label: "Saudi Arabia", group: "Women in the labour force, 2025", estimate: 14.1, year: "2025", annotation: "159th of 185", note: "Ahead of 26 of the other 184 countries ranked.", sources: [14]}
    - {label: "Turkey", group: "Women in the labour force, 2025", estimate: 14.7, year: "2025", annotation: "158th of 185", note: "Ahead of 27 of the other 184 countries ranked.", sources: [14]}
    - {label: "Venezuela", group: "Women in the labour force, 2025", estimate: 33.2, year: "2025", annotation: "124th of 185", note: "Ahead of 61 of the other 184 countries ranked.", sources: [14]}
    - {label: "China", group: "Women in the labour force, 2025", estimate: 57.1, year: "2025", annotation: "80th of 185", note: "Ahead of 105 of the other 184 countries ranked.", sources: [14]}
    - {label: "Russia", group: "Women in the labour force, 2025", estimate: 58.7, year: "2025", annotation: "77th of 185", note: "Ahead of 108 of the other 184 countries ranked.", sources: [14]}
    - {label: "United States", group: "Women in the labour force, 2025", estimate: 63.6, year: "2025", annotation: "68th of 185", note: "Ahead of 117 of the other 184 countries ranked.", sources: [14]}
    - {label: "Cuba", group: "Women in the labour force, 2025", estimate: 66.3, year: "2025", annotation: "63rd of 185", note: "Ahead of 122 of the other 184 countries ranked.", sources: [14]}
    - {label: "Belarus", group: "Women in the labour force, 2025", estimate: 88.0, year: "2025", annotation: "23rd of 185", note: "Ahead of 162 of the other 184 countries ranked.", sources: [14]}
    # Press freedom, 2026
    - {label: "Eritrea", group: "Press freedom, 2026", estimate: 0.0, year: "2026", annotation: "worst of 180", note: "Ranked 180 of 180; score 10.24 out of 100. Ahead of 0 of the other 179 countries ranked.", sources: [6]}
    - {label: "North Korea", group: "Press freedom, 2026", estimate: 0.6, year: "2026", annotation: "179th of 180", note: "Ranked 179 of 180; score 12.67 out of 100. Ahead of 1 of the other 179 countries ranked.", sources: [6]}
    - {label: "China", group: "Press freedom, 2026", estimate: 1.1, year: "2026", annotation: "178th of 180", note: "Ranked 178 of 180; score 13.85 out of 100. Ahead of 2 of the other 179 countries ranked.", sources: [6]}
    - {label: "Iran", group: "Press freedom, 2026", estimate: 1.7, year: "2026", annotation: "177th of 180", note: "Ranked 177 of 180; score 17.45 out of 100. Ahead of 3 of the other 179 countries ranked.", sources: [6]}
    - {label: "Saudi Arabia", group: "Press freedom, 2026", estimate: 2.2, year: "2026", annotation: "176th of 180", note: "Ranked 176 of 180; score 19.11 out of 100. Ahead of 4 of the other 179 countries ranked.", sources: [6]}
    - {label: "Russia", group: "Press freedom, 2026", estimate: 4.5, year: "2026", annotation: "172nd of 180", note: "Ranked 172 of 180; score 23.15 out of 100. Ahead of 8 of the other 179 countries ranked.", sources: [6]}
    - {label: "Egypt", group: "Press freedom, 2026", estimate: 6.1, year: "2026", annotation: "169th of 180", note: "Ranked 169 of 180; score 24.92 out of 100. Ahead of 11 of the other 179 countries ranked.", sources: [6]}
    - {label: "Belarus", group: "Press freedom, 2026", estimate: 8.4, year: "2026", annotation: "165th of 180", note: "Ranked 165 of 180; score 27.72 out of 100. Ahead of 15 of the other 179 countries ranked.", sources: [6]}
    - {label: "Turkey", group: "Press freedom, 2026", estimate: 9.5, year: "2026", annotation: "163rd of 180", note: "Ranked 163 of 180; score 27.94 out of 100. Ahead of 17 of the other 179 countries ranked.", sources: [6]}
    - {label: "Cuba", group: "Press freedom, 2026", estimate: 11.2, year: "2026", annotation: "160th of 180", note: "Ranked 160 of 180; score 29.22 out of 100. Ahead of 20 of the other 179 countries ranked.", sources: [6]}
    - {label: "Venezuela", group: "Press freedom, 2026", estimate: 11.7, year: "2026", annotation: "159th of 180", note: "Ranked 159 of 180; score 30.48 out of 100. Ahead of 21 of the other 179 countries ranked.", sources: [6]}
    - {label: "Pakistan", group: "Press freedom, 2026", estimate: 15.1, year: "2026", annotation: "153rd of 180", note: "Ranked 153 of 180; score 32.61 out of 100. Ahead of 27 of the other 179 countries ranked.", sources: [6]}
    - {label: "United States", group: "Press freedom, 2026", estimate: 64.8, year: "2026", annotation: "64th of 180", note: "Ranked 64 of 180; score 62.61 out of 100. Ahead of 116 of the other 179 countries ranked.", sources: [6]}
    # Gender gap, 2025
    - {label: "Pakistan", group: "Gender gap, 2025", estimate: 0.0, year: "2025", annotation: "worst of 148", note: "Ranked 148th of 148.", sources: [7]}
    - {label: "Iran", group: "Gender gap, 2025", estimate: 2.0, year: "2025", annotation: "145th of 148", note: "Ranked 145th of 148.", sources: [7]}
    - {label: "Egypt", group: "Gender gap, 2025", estimate: 6.1, year: "2025", annotation: "139th of 148", note: "Ranked 139th of 148.", sources: [7]}
    - {label: "Turkey", group: "Gender gap, 2025", estimate: 8.8, year: "2025", annotation: "135th of 148", note: "Ranked 135th of 148.", sources: [7]}
    - {label: "Saudi Arabia", group: "Gender gap, 2025", estimate: 10.9, year: "2025", annotation: "132nd of 148", note: "Ranked 132nd of 148.", sources: [7]}
    - {label: "China", group: "Gender gap, 2025", estimate: 30.6, year: "2025", annotation: "103rd of 148", note: "Ranked 103rd of 148.", sources: [7]}
    - {label: "Belarus", group: "Gender gap, 2025", estimate: 63.9, year: "2025", annotation: "54th of 148", note: "Ranked 54th of 148.", sources: [7]}
    - {label: "United States", group: "Gender gap, 2025", estimate: 72.1, year: "2025", annotation: "42nd of 148", note: "Ranked 42nd of 148.", sources: [7]}
    # Political freedom, 2026
    - {label: "Eritrea", group: "Political freedom, 2026", low: 1.5, high: 2.1, year: "2026", annotation: "tied 191st of 195", note: "3 out of 100 (Freedom in the World). Ahead of 3 of the other 194 countries ranked, level with 1.", sources: [3]}
    - {label: "North Korea", group: "Political freedom, 2026", low: 1.5, high: 2.1, year: "2026", annotation: "tied 191st of 195", note: "3 out of 100 (Freedom in the World). Ahead of 3 of the other 194 countries ranked, level with 1.", sources: [3]}
    - {label: "Belarus", group: "Political freedom, 2026", estimate: 5.2, year: "2026", annotation: "185th of 195", note: "7 out of 100 (Freedom in the World). Ahead of 10 of the other 194 countries ranked.", sources: [3]}
    - {label: "China", group: "Political freedom, 2026", low: 6.7, high: 7.7, year: "2026", annotation: "tied 180th of 195", note: "9 out of 100 (Freedom in the World). Ahead of 13 of the other 194 countries ranked, level with 2.", sources: [3]}
    - {label: "Cuba", group: "Political freedom, 2026", low: 6.7, high: 7.7, year: "2026", annotation: "tied 180th of 195", note: "9 out of 100 (Freedom in the World). Ahead of 13 of the other 194 countries ranked, level with 2.", sources: [3]}
    - {label: "Saudi Arabia", group: "Political freedom, 2026", low: 6.7, high: 7.7, year: "2026", annotation: "tied 180th of 195", note: "9 out of 100 (Freedom in the World). Ahead of 13 of the other 194 countries ranked, level with 2.", sources: [3]}
    - {label: "Iran", group: "Political freedom, 2026", low: 8.2, high: 9.8, year: "2026", annotation: "tied 176th of 195", note: "10 out of 100 (Freedom in the World). Ahead of 16 of the other 194 countries ranked, level with 3.", sources: [3]}
    - {label: "Russia", group: "Political freedom, 2026", low: 10.3, high: 11.3, year: "2026", annotation: "tied 173rd of 195", note: "12 out of 100 (Freedom in the World). Ahead of 20 of the other 194 countries ranked, level with 2.", sources: [3]}
    - {label: "Venezuela", group: "Political freedom, 2026", low: 11.9, high: 12.9, year: "2026", annotation: "tied 170th of 195", note: "13 out of 100 (Freedom in the World). Ahead of 23 of the other 194 countries ranked, level with 2.", sources: [3]}
    - {label: "Egypt", group: "Political freedom, 2026", low: 16.0, high: 17.5, year: "2026", annotation: "tied 161st of 195", note: "18 out of 100 (Freedom in the World). Ahead of 31 of the other 194 countries ranked, level with 3.", sources: [3]}
    - {label: "Pakistan", group: "Political freedom, 2026", low: 28.9, high: 29.4, year: "2026", annotation: "tied 138th of 195", note: "32 out of 100 (Freedom in the World). Ahead of 56 of the other 194 countries ranked, level with 1.", sources: [3]}
    - {label: "Turkey", group: "Political freedom, 2026", low: 28.9, high: 29.4, year: "2026", annotation: "tied 138th of 195", note: "32 out of 100 (Freedom in the World). Ahead of 56 of the other 194 countries ranked, level with 1.", sources: [3]}
    - {label: "United States", group: "Political freedom, 2026", low: 64.4, high: 66.5, year: "2026", annotation: "tied 66th of 195", note: "81 out of 100 (Freedom in the World). Ahead of 125 of the other 194 countries ranked, level with 4.", sources: [3]}
    # Liberal democracy, 2025
    - {label: "Eritrea", group: "Liberal democracy, 2025", estimate: 0.0, year: "2025", annotation: "worst of 174", note: "0.009 on a scale from 0 to 1 (V-Dem). Ahead of 0 of the other 173 countries ranked.", sources: [5]}
    - {label: "North Korea", group: "Liberal democracy, 2025", estimate: 0.6, year: "2025", annotation: "173rd of 174", note: "0.014 on a scale from 0 to 1 (V-Dem). Ahead of 1 of the other 173 countries ranked.", sources: [5]}
    - {label: "Belarus", group: "Liberal democracy, 2025", estimate: 4.0, year: "2025", annotation: "167th of 174", note: "0.038 on a scale from 0 to 1 (V-Dem). Ahead of 7 of the other 173 countries ranked.", sources: [5]}
    - {label: "China", group: "Liberal democracy, 2025", estimate: 4.6, year: "2025", annotation: "166th of 174", note: "0.039 on a scale from 0 to 1 (V-Dem). Ahead of 8 of the other 173 countries ranked.", sources: [5]}
    - {label: "Venezuela", group: "Liberal democracy, 2025", estimate: 5.2, year: "2025", annotation: "165th of 174", note: "0.042 on a scale from 0 to 1 (V-Dem). Ahead of 9 of the other 173 countries ranked.", sources: [5]}
    - {label: "Saudi Arabia", group: "Liberal democracy, 2025", low: 6.9, high: 7.5, year: "2025", annotation: "tied 161st of 174", note: "0.047 on a scale from 0 to 1 (V-Dem). Ahead of 12 of the other 173 countries ranked, level with 1.", sources: [5]}
    - {label: "Russia", group: "Liberal democracy, 2025", estimate: 9.8, year: "2025", annotation: "157th of 174", note: "0.056 on a scale from 0 to 1 (V-Dem). Ahead of 17 of the other 173 countries ranked.", sources: [5]}
    - {label: "Cuba", group: "Liberal democracy, 2025", estimate: 10.4, year: "2025", annotation: "156th of 174", note: "0.057 on a scale from 0 to 1 (V-Dem). Ahead of 18 of the other 173 countries ranked.", sources: [5]}
    - {label: "Iran", group: "Liberal democracy, 2025", low: 20.8, high: 21.4, year: "2025", annotation: "tied 137th of 174", note: "0.103 on a scale from 0 to 1 (V-Dem). Ahead of 36 of the other 173 countries ranked, level with 1.", sources: [5]}
    - {label: "Turkey", group: "Liberal democracy, 2025", low: 22.0, high: 22.5, year: "2025", annotation: "tied 135th of 174", note: "0.11 on a scale from 0 to 1 (V-Dem). Ahead of 38 of the other 173 countries ranked, level with 1.", sources: [5]}
    - {label: "Egypt", group: "Liberal democracy, 2025", low: 23.7, high: 24.9, year: "2025", annotation: "tied 131st of 174", note: "0.115 on a scale from 0 to 1 (V-Dem). Ahead of 41 of the other 173 countries ranked, level with 2.", sources: [5]}
    - {label: "Pakistan", group: "Liberal democracy, 2025", estimate: 34.7, year: "2025", annotation: "114th of 174", note: "0.176 on a scale from 0 to 1 (V-Dem). Ahead of 60 of the other 173 countries ranked.", sources: [5]}
    - {label: "United States", group: "Liberal democracy, 2025", estimate: 71.1, year: "2025", annotation: "51st of 174", note: "0.571 on a scale from 0 to 1 (V-Dem). Ahead of 123 of the other 173 countries ranked.", sources: [5]}
    # Life satisfaction, 2023–25
    - {label: "Egypt", group: "Life satisfaction, 2023–25", estimate: 5.5, year: "2023–25", annotation: "138th of 146", note: "3.86 out of 10. Ahead of 8 of the other 145 countries ranked.", sources: [2]}
    - {label: "Pakistan", group: "Life satisfaction, 2023–25", estimate: 29.7, year: "2023–25", annotation: "103rd of 146", note: "4.87 out of 10. Ahead of 43 of the other 145 countries ranked.", sources: [2]}
    - {label: "Iran", group: "Life satisfaction, 2023–25", estimate: 34.5, year: "2023–25", annotation: "96th of 146", note: "5.15 out of 10. Ahead of 50 of the other 145 countries ranked.", sources: [2]}
    - {label: "Turkey", group: "Life satisfaction, 2023–25", estimate: 36.6, year: "2023–25", annotation: "93rd of 146", note: "5.30 out of 10. Ahead of 53 of the other 145 countries ranked.", sources: [2]}
    - {label: "Venezuela", group: "Life satisfaction, 2023–25", estimate: 46.2, year: "2023–25", annotation: "79th of 146", note: "5.76 out of 10. Ahead of 67 of the other 145 countries ranked.", sources: [2]}
    - {label: "Russia", group: "Life satisfaction, 2023–25", estimate: 46.9, year: "2023–25", annotation: "78th of 146", note: "5.83 out of 10. Ahead of 68 of the other 145 countries ranked.", sources: [2]}
    - {label: "China", group: "Life satisfaction, 2023–25", estimate: 56.6, year: "2023–25", annotation: "64th of 146", note: "6.07 out of 10. Ahead of 82 of the other 145 countries ranked.", sources: [2]}
    - {label: "United States", group: "Life satisfaction, 2023–25", estimate: 85.5, year: "2023–25", annotation: "22nd of 146", note: "6.82 out of 10. Ahead of 124 of the other 145 countries ranked.", sources: [2]}
    - {label: "Saudi Arabia", group: "Life satisfaction, 2023–25", estimate: 86.2, year: "2023–25", annotation: "21st of 146", note: "6.82 out of 10. Ahead of 125 of the other 145 countries ranked.", sources: [2]}
    # Income per head, 2025
    - {label: "Eritrea", group: "Income per head, 2025", estimate: 6.2, year: "2025", annotation: "181st of 193", note: "Ahead of 12 of the other 192 countries ranked.", sources: [13]}
    - {label: "Pakistan", group: "Income per head, 2025", estimate: 24.0, year: "2025", annotation: "147th of 193", note: "Ahead of 46 of the other 192 countries ranked.", sources: [13]}
    - {label: "Venezuela", group: "Income per head, 2025", estimate: 29.2, year: "2025", annotation: "137th of 193", note: "Ahead of 56 of the other 192 countries ranked.", sources: [13]}
    - {label: "Cuba", group: "Income per head, 2025", estimate: 31.8, year: "2025", annotation: "132nd of 193", note: "Ahead of 61 of the other 192 countries ranked.", sources: [13]}
    - {label: "Iran", group: "Income per head, 2025", estimate: 48.4, year: "2025", annotation: "100th of 193", note: "Ahead of 93 of the other 192 countries ranked.", sources: [13]}
    - {label: "Egypt", group: "Income per head, 2025", estimate: 50.0, year: "2025", annotation: "97th of 193", note: "Ahead of 96 of the other 192 countries ranked.", sources: [13]}
    - {label: "China", group: "Income per head, 2025", estimate: 63.5, year: "2025", annotation: "71st of 193", note: "Ahead of 122 of the other 192 countries ranked.", sources: [13]}
    - {label: "Belarus", group: "Income per head, 2025", estimate: 66.7, year: "2025", annotation: "65th of 193", note: "Ahead of 128 of the other 192 countries ranked.", sources: [13]}
    - {label: "Turkey", group: "Income per head, 2025", estimate: 74.0, year: "2025", annotation: "51st of 193", note: "Ahead of 142 of the other 192 countries ranked.", sources: [13]}
    - {label: "Russia", group: "Income per head, 2025", estimate: 76.6, year: "2025", annotation: "46th of 193", note: "Ahead of 147 of the other 192 countries ranked.", sources: [13]}
    - {label: "Saudi Arabia", group: "Income per head, 2025", estimate: 90.6, year: "2025", annotation: "19th of 193", note: "Ahead of 174 of the other 192 countries ranked.", sources: [13]}
    - {label: "United States", group: "Income per head, 2025", estimate: 95.3, year: "2025", annotation: "10th of 193", note: "Ahead of 183 of the other 192 countries ranked.", sources: [13]}
    # Human development (HDI), 2025
    - {label: "Eritrea", group: "Human development (HDI), 2025", estimate: 7.3, year: "2025", annotation: "179th of 193", note: "0.51 on a scale from 0 to 1 (UNDP). Ahead of 14 of the other 192 countries ranked.", sources: [1]}
    - {label: "Pakistan", group: "Human development (HDI), 2025", low: 13.5, high: 14.1, year: "2025", annotation: "tied 166th of 193", note: "0.56 on a scale from 0 to 1 (UNDP). Ahead of 26 of the other 192 countries ranked, level with 1.", sources: [1]}
    - {label: "Venezuela", group: "Human development (HDI), 2025", estimate: 35.9, year: "2025", annotation: "124th of 193", note: "0.719 on a scale from 0 to 1 (UNDP). Ahead of 69 of the other 192 countries ranked.", sources: [1]}
    - {label: "Egypt", group: "Human development (HDI), 2025", estimate: 43.2, year: "2025", annotation: "110th of 193", note: "0.741 on a scale from 0 to 1 (UNDP). Ahead of 83 of the other 192 countries ranked.", sources: [1]}
    - {label: "Cuba", group: "Human development (HDI), 2025", low: 47.4, high: 47.9, year: "2025", annotation: "tied 101st of 193", note: "0.761 on a scale from 0 to 1 (UNDP). Ahead of 91 of the other 192 countries ranked, level with 1.", sources: [1]}
    - {label: "Iran", group: "Human development (HDI), 2025", estimate: 58.9, year: "2025", annotation: "80th of 193", note: "0.804 on a scale from 0 to 1 (UNDP). Ahead of 113 of the other 192 countries ranked.", sources: [1]}
    - {label: "China", group: "Human development (HDI), 2025", low: 61.5, high: 62.0, year: "2025", annotation: "tied 74th of 193", note: "0.813 on a scale from 0 to 1 (UNDP). Ahead of 118 of the other 192 countries ranked, level with 1.", sources: [1]}
    - {label: "Belarus", group: "Human development (HDI), 2025", estimate: 65.6, year: "2025", annotation: "67th of 193", note: "0.836 on a scale from 0 to 1 (UNDP). Ahead of 126 of the other 192 countries ranked.", sources: [1]}
    - {label: "Russia", group: "Human development (HDI), 2025", estimate: 70.3, year: "2025", annotation: "58th of 193", note: "0.853 on a scale from 0 to 1 (UNDP). Ahead of 135 of the other 192 countries ranked.", sources: [1]}
    - {label: "Turkey", group: "Human development (HDI), 2025", low: 74.5, high: 75.0, year: "2025", annotation: "tied 49th of 193", note: "0.864 on a scale from 0 to 1 (UNDP). Ahead of 143 of the other 192 countries ranked, level with 1.", sources: [1]}
    - {label: "Saudi Arabia", group: "Human development (HDI), 2025", estimate: 84.9, year: "2025", annotation: "30th of 193", note: "0.922 on a scale from 0 to 1 (UNDP). Ahead of 163 of the other 192 countries ranked.", sources: [1]}
    - {label: "United States", group: "Human development (HDI), 2025", estimate: 91.1, year: "2025", annotation: "18th of 193", note: "0.94 on a scale from 0 to 1 (UNDP). Ahead of 175 of the other 192 countries ranked.", sources: [1]}
    # Life expectancy, 2025
    - {label: "Pakistan", group: "Life expectancy, 2025", estimate: 24.7, year: "2025", annotation: "147th of 195", note: "67.9 years at birth. Ahead of 48 of the other 194 countries ranked.", sources: [1]}
    - {label: "Eritrea", group: "Life expectancy, 2025", estimate: 28.4, year: "2025", annotation: "140th of 195", note: "69.2 years at birth. Ahead of 55 of the other 194 countries ranked.", sources: [1]}
    - {label: "Egypt", group: "Life expectancy, 2025", estimate: 39.2, year: "2025", annotation: "119th of 195", note: "72.0 years at birth. Ahead of 76 of the other 194 countries ranked.", sources: [1]}
    - {label: "Venezuela", group: "Life expectancy, 2025", estimate: 43.3, year: "2025", annotation: "111th of 195", note: "72.8 years at birth. Ahead of 84 of the other 194 countries ranked.", sources: [1]}
    - {label: "Russia", group: "Life expectancy, 2025", estimate: 47.9, year: "2025", annotation: "102nd of 195", note: "73.5 years at birth. Ahead of 93 of the other 194 countries ranked.", sources: [1]}
    - {label: "North Korea", group: "Life expectancy, 2025", estimate: 49.5, year: "2025", annotation: "99th of 195", note: "73.9 years at birth. Ahead of 96 of the other 194 countries ranked.", sources: [1]}
    - {label: "Belarus", group: "Life expectancy, 2025", estimate: 53.1, year: "2025", annotation: "92nd of 195", note: "74.8 years at birth. Ahead of 103 of the other 194 countries ranked.", sources: [1]}
    - {label: "Turkey", group: "Life expectancy, 2025", estimate: 68.6, year: "2025", annotation: "62nd of 195", note: "77.8 years at birth. Ahead of 133 of the other 194 countries ranked.", sources: [1]}
    - {label: "Iran", group: "Life expectancy, 2025", estimate: 70.1, year: "2025", annotation: "59th of 195", note: "78.1 years at birth. Ahead of 136 of the other 194 countries ranked.", sources: [1]}
    - {label: "China", group: "Life expectancy, 2025", estimate: 73.2, year: "2025", annotation: "53rd of 195", note: "78.4 years at birth. Ahead of 142 of the other 194 countries ranked.", sources: [1]}
    - {label: "Cuba", group: "Life expectancy, 2025", estimate: 73.7, year: "2025", annotation: "52nd of 195", note: "78.4 years at birth. Ahead of 143 of the other 194 countries ranked.", sources: [1]}
    - {label: "Saudi Arabia", group: "Life expectancy, 2025", estimate: 76.3, year: "2025", annotation: "47th of 195", note: "79.2 years at birth. Ahead of 148 of the other 194 countries ranked.", sources: [1]}
    - {label: "United States", group: "Life expectancy, 2025", estimate: 77.3, year: "2025", annotation: "45th of 195", note: "79.6 years at birth. Ahead of 150 of the other 194 countries ranked.", sources: [1]}
observationMarks:
  rights-near-worst: {rows: ["Internet freedom, 2026 (38 countries)", "Executions per head, 2025", "Women in the labour force, 2025", "Press freedom, 2026", "Gender gap, 2025"]}
  living-standards-middling: {rows: ["Life satisfaction, 2023–25", "Income per head, 2025", "Human development (HDI), 2025", "Life expectancy, 2025"]}
  freedom-bad-but-not-alone: {rows: ["Political freedom, 2026", "Liberal democracy, 2025"]}
  worse-since-2015: {rows: ["Political freedom, 2026", "Internet freedom, 2026 (38 countries)", "Press freedom, 2026", "Human development (HDI), 2025"]}
  measures-predate-crackdown: {whole: true}
---
## Observations {#iran-rankings--observations-iran-rankings}

### On press and internet freedom, women's rights and executions, Iran is at or near the bottom {#iran-rankings--rights-near-worst}

RSF ranks Iran 177th of 180 for press freedom, and the World Economic Forum 145th of 148 on the gender gap. [6](#source-iran-rankings-6) [7](#source-iran-rankings-7) Its internet is, with China's and Myanmar's, the least free of the 38 countries Freedom House covers, and it executes more people for its size than any country with a count. [3](#source-iran-rankings-3) [4](#source-iran-rankings-4) [8](#source-iran-rankings-8)

### On health, income and human development, Iran is mid-table, above many repressive countries {#iran-rankings--living-standards-middling}

Iran is 80th on UNDP's Human Development Index, above Egypt, Pakistan, Venezuela, Cuba and Eritrea, and Iranians live longer than Russians or Egyptians. [1](#source-iran-rankings-1) Income per head is near the middle of the 193 countries UNDP ranks. [13](#source-iran-rankings-13) Life satisfaction is lower, in the bottom half, but above Egypt's and Pakistan's. [2](#source-iran-rankings-2)

### On overall political freedom Iran is in the worst tenth, but others, US partner Saudi Arabia among them, score as low or lower {#iran-rankings--freedom-bad-but-not-alone}

Freedom House scores Iran 10 out of 100; Saudi Arabia, China and Cuba score 9, and Belarus, North Korea and Eritrea lower (pick "Political freedom, 2026"). [3](#source-iran-rankings-3) On V-Dem's liberal democracy index Iran is in the bottom quarter, above Saudi Arabia, Russia and China. [5](#source-iran-rankings-5)

## Subtleties {#iran-rankings--subtleties-iran-rankings}

### Iran has slipped on rights since about 2015, while its human development edged up {#iran-rankings--worse-since-2015}

Freedom House's score for Iran fell from 17 in its 2017 report to 10 in 2026, and its internet-freedom score from 13 in 2016 to 9. [10](#source-iran-rankings-10) [11](#source-iran-rankings-11) [3](#source-iran-rankings-3) RSF ranked Iran 173rd in 2015 and 177th in 2026. [12](#source-iran-rankings-12) [6](#source-iran-rankings-6) Iran's HDI rose a little, from 0.786 in 2015 to 0.804. [1](#source-iran-rankings-1)

### Most of these measures describe 2025 or earlier {#iran-rankings--measures-predate-crackdown}

Each row gives the year it describes. Only press freedom, internet freedom and political freedom are 2026 editions, so most rows cannot reflect the killing of protesters in January 2026 or the war that followed.

## More {#iran-rankings--more-iran-rankings}

Covers the latest edition of each index found by December 2026. A position is a rank turned into a share, so measures that rank different numbers of countries can be read on one scale; it is not the index's own score, which each row gives when opened.
