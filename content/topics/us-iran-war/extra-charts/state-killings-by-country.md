---
sources:
  - amnesty-2026-executions-highest-since-1981            # 1
  - amnesty-2026-china-figures-state-secret               # 2
  - amnesty-2026-iran-count-compiled-with-boroumand-center # 3
  - ihrngo-2026-executions-by-year-2008-2025              # 4
  - dui-hua-2019-china-executed-2000-in-2018              # 5
  - dui-hua-2011-china-executed-8000-in-2006              # 6
  - amnesty-2017-viet-nam-executed-429                    # 7
  - world-bank-2026-population-by-country-and-year        # 8
  - hrana-2026-protest-crackdown-deaths                   # 9
  - un-hrc-2026-official-protest-toll-3117                # 10
  - un-news-2011-syria-toll-tops-5000                     # 11
  - icc-2011-libya-500-to-700-killed-in-february          # 12
  - hrw-2019-nicaragua-324-killed                         # 13
  - bici-2011-bahrain-35-deaths                           # 14
  - hrw-2022-myanmar-1200-protesters-killed               # 15
  - amnesty-2005-andijan-300-to-500-killed                # 16
  - unami-2020-iraq-487-protesters-killed                 # 17
  - hrw-2014-egypt-over-1150-protesters-killed            # 18
  - hrw-2023-kazakhstan-232-died                          # 19
  - hrw-2012-egypt-846-died-in-uprising                   # 20
  - ohchr-2025-bangladesh-up-to-1400-killed               # 21
  - un-ffm-2024-iran-551-killed-in-2022-protests          # 22
  - hrw-2019-sudan-protesters-killed-2018-19              # 23
  - hrw-2017-ethiopia-over-500-protesters-killed          # 24
  - hrw-2018-venezuela-124-killed-in-protests             # 25
  - amnesty-2022-iran-321-killed-november-2019            # 26
  - al-jazeera-2020-iran-official-toll-230                # 27
  - hrw-2023-sudan-117-killed-since-coup                  # 28
  - hrw-2024-peru-50-killed                               # 29
  - hrw-2025-kenya-60-protesters-killed                   # 30
  - amnesty-1989-tiananmen-at-least-1000-killed           # 31
  - amnesty-2009-iran-36-official-over-70-opposition      # 32
  - hrw-2024-venezuela-24-killed                          # 33
  - hrw-2021-belarus-four-protesters-died                 # 34
  - hrw-2023-sri-lanka-one-killed-rambukkana              # 35
  - hrw-2000-iran-four-students-killed                    # 36
  - hrw-2019-iran-21-killed-2017-18-protests              # 37
  - ucdp-2026-one-sided-violence-definition               # 38
  - ucdp-2026-one-sided-violence-by-government            # 39
  - ucdp-2026-armed-conflict-intensity                    # 40
  - ohchr-2019-venezuela-5287-resistance-killings         # 41
  - ohchr-2020-philippines-8663-drug-campaign-killings    # 42
  - fbsp-2026-brazil-police-killed-6602                   # 43
  - un-sr-2026-hrana-2063-executions-in-2025              # 44
figure:
  kind: estimateRange
  title: State killings per head, by country
  subtitle: Executions, crackdown deaths and other killings, per million people
  description: >-
    Killings by each country's state per million residents, measured five ways. Choose executions, crackdowns on protests, UCDP's count of civilians killed outside the courts in 2025 or in 2018–2025, or killings by police and security forces. Lines show the range between counters or estimates.
  valueLabel: Deaths per million residents
  itemLabel: Country or case
  pointLabel: Count used
  intervalLabel: Range between counters or estimates
  nullValue: null
  format: {unit: number, decimals: 2}
  switchGroups: true
  groupLabel: Compare
  defaultGroup: 'Executions, 2025'
  sources: [1, 4, 8, 9, 10, 39]
  valuesFrom: >-
    Calculated here: each row's count, from the quote it cites, divided by the country's population in the same year (World Bank SP.POP.TOTL, December 2026 release; 2025's for 2026) and multiplied by one million. UCDP rows use UCDP One-sided Violence Dataset 26.1 (government actors) and the UCDP/PRIO Armed Conflict Dataset 26.1 for the war marks.
  note: >-
    Executions: Amnesty International's recorded executions in 2025, every country it gives a number for, as in its report; Iran also on IHRNGO's count. Amnesty marks China, Iraq, North Korea and Viet Nam "+" (some, number unknown), so they have no Amnesty row; China is shown at two Dui Hua Foundation estimates instead, and Viet Nam at the yearly average of the 429 executions its ministry disclosed for August 2013 to June 2016 (over 2.9 years, on its 2015 population). Taiwan is left out because the World Bank publishes no population for it.
    Crackdowns: every crackdown on protests since 1989 found in this research with a published death toll from a UN body, a court, a commission of inquiry, a rights group or the government, one row per crackdown (two for Iran where the government published its own count). The selection is ours, since no source ranks crackdowns; each rate is the whole crackdown's toll, however long it lasted, over the population of its first year. "Became civil war" marks crackdowns that turned into armed conflict. Sudan 2018–19 adds HRW's two doctors' counts (about 140 to April and over 120 in June). Tiananmen is over all of China's population, though the killings counted were in Beijing.
    UCDP: governments' "one-sided violence", the deliberate killing of civilians with armed force, by the government's own territory (a row whose location lists the government's country among others is counted; Eritrea and Rwanda, whose killings UCDP places only abroad, are left out). Joint killings by Mali with Russia and by Ethiopia with Eritrea are counted to the host government. A government enters only in a year it killed at least 25 civilians. 2018–2025 is the eight years' best estimates summed and divided by the sum of each year's population. "At war" means UCDP recorded a war (at least 1,000 battle deaths in a year) between the government and rebels in the country in the period; "armed conflict" a smaller one (25 to 999). Israel's location in UCDP includes the Palestinian territories.
    Police and security forces: the largest such tolls this research found, per year; not a complete set, since no source counts these for every country. The Philippines row is per year over 1 July 2016 to 31 January 2020, on the 2016–2019 average population: low the police's own count, central the UN's "most conservative" figure, high the "up to triple" other estimates.
  estimates:
    # Executions, 2025
    - {label: "Iran (Amnesty count)", group: "Executions, 2025", estimate: {value: 23.36, qualifier: at least}, year: "2025", note: "At least 2,159 executions recorded by Amnesty International.", sources: [1, 3, 8]}
    - {label: "Iran (IHRNGO count)", group: "Executions, 2025", estimate: {value: 17.73, qualifier: at least}, year: "2025", note: "At least 1,639 executions confirmed by Iran Human Rights from two independent sources each.", sources: [4, 8, 44]}
    - {label: "Saudi Arabia", group: "Executions, 2025", estimate: {value: 9.63, qualifier: at least}, year: "2025", note: "At least 356 executions (Amnesty).", sources: [1, 8]}
    - {label: "China (Dui Hua's 2006 estimate)", group: "Executions, 2025", estimate: {value: 5.69, qualifier: about}, year: "2006 estimate", note: "Estimate, not an Amnesty figure: Dui Hua's 8,000 for 2006, over China's 2025 population. Dui Hua has since said executions fell by about half.", sources: [6, 8, 2]}
    - {label: "Kuwait", group: "Executions, 2025", estimate: 3.49, year: "2025", note: "17 executions (Amnesty).", sources: [1, 8]}
    - {label: "Singapore", group: "Executions, 2025", estimate: 2.78, year: "2025", note: "17 executions (Amnesty).", sources: [1, 8]}
    - {label: "Viet Nam (2013–16 average)", group: "Executions, 2025", estimate: 1.59, year: "Aug 2013 – Jun 2016", note: "Not a 2025 figure: 429 executions disclosed by Viet Nam's Ministry of Public Security for August 2013 to June 2016, per year. Amnesty has no figure for 2025.", sources: [7, 8]}
    - {label: "China (Dui Hua's 2018 estimate)", group: "Executions, 2025", estimate: {value: 1.42, qualifier: about}, year: "2018 estimate", note: "Estimate, not an Amnesty figure: Dui Hua's 2,000 for 2018, its latest found, over China's 2025 population.", sources: [5, 8, 2]}
    - {label: "Yemen", group: "Executions, 2025", estimate: {value: 1.22, qualifier: at least}, year: "2025", note: "At least 51 executions (Amnesty).", sources: [1, 8]}
    - {label: "Somalia", group: "Executions, 2025", estimate: {value: 0.86, qualifier: at least}, year: "2025", note: "At least 17 executions (Amnesty).", sources: [1, 8]}
    - {label: "United Arab Emirates", group: "Executions, 2025", estimate: 0.26, year: "2025", note: "3 executions (Amnesty).", sources: [1, 8]}
    - {label: "Egypt", group: "Executions, 2025", estimate: 0.19, year: "2025", note: "23 executions (Amnesty).", sources: [1, 8]}
    - {label: "USA", group: "Executions, 2025", estimate: 0.14, year: "2025", note: "47 executions (Amnesty).", sources: [1, 8]}
    - {label: "Afghanistan", group: "Executions, 2025", estimate: 0.14, year: "2025", note: "6 executions (Amnesty).", sources: [1, 8]}
    - {label: "South Sudan", group: "Executions, 2025", estimate: 0.08, year: "2025", note: "1 execution (Amnesty).", sources: [1, 8]}
    - {label: "Japan", group: "Executions, 2025", estimate: 0.01, year: "2025", note: "1 execution (Amnesty).", sources: [1, 8]}
    # Crackdowns on protests
    - {label: "Syria 2011 (became civil war)", group: "Crackdowns on protests, 1989–2026", estimate: {value: 218.55, qualifier: more than}, year: "Mar – Dec 2011", note: "More than 5,000 dead by 12 December 2011 (UN High Commissioner for Human Rights), including defecting soldiers but not serving forces.", sources: [11, 8]}
    - {label: "Libya 2011 (became civil war)", group: "Crackdowns on protests, 1989–2026", low: 78.82, high: 110.35, year: "Feb 2011", note: "500 to 700 shot dead in February 2011 (ICC Prosecutor).", sources: [12, 8]}
    - {label: "Iran 2025–26 (HRANA count)", group: "Crackdowns on protests, 1989–2026", estimate: {value: 75.82, qualifier: at least}, year: "Dec 2025 – Feb 2026", note: "7,007 confirmed deaths, including 207 members of the forces; 11,744 more under review.", sources: [9, 8]}
    - {label: "Nicaragua 2018", group: "Crackdowns on protests, 1989–2026", estimate: 50.62, year: "Apr – Sep 2018", note: "324 killed, most by government forces (HRW).", sources: [13, 8]}
    - {label: "Iran 2025–26 (government count)", group: "Crackdowns on protests, 1989–2026", estimate: 33.73, year: "Dec 2025 – Feb 2026", note: "3,117, including members of the security forces and 690 the government called rioters.", sources: [10, 8]}
    - {label: "Bahrain 2011", group: "Crackdowns on protests, 1989–2026", estimate: 29.29, year: "Feb – Apr 2011", note: "35 deaths linked to the unrest, including members of the security forces (commission of inquiry).", sources: [14, 8]}
    - {label: "Myanmar 2021 (became civil war)", group: "Crackdowns on protests, 1989–2026", estimate: {value: 22.48, qualifier: at least}, year: "Feb – Nov 2021", note: "At least 1,200 protesters and bystanders (HRW).", sources: [15, 8]}
    - {label: "Andijan, Uzbekistan 2005", group: "Crackdowns on protests, 1989–2026", low: 11.38, high: 18.97, year: "13 May 2005", note: "300 to 500 killed (OSCE estimate, via Amnesty); the government said 187.", sources: [16, 8]}
    - {label: "Iraq 2019–20", group: "Crackdowns on protests, 1989–2026", estimate: 11.82, high: 13.59, year: "Oct 2019 – Apr 2020", note: "487 protesters (UN); the Prime Minister's count, at least 560, includes security personnel.", sources: [17, 8]}
    - {label: "Egypt 2013", group: "Crackdowns on protests, 1989–2026", estimate: {value: 12.06, qualifier: more than}, year: "Jul – Aug 2013", note: "Over 1,150 killed by police and army, most in five mass killings (HRW).", sources: [18, 8]}
    - {label: "Kazakhstan 2022", group: "Crackdowns on protests, 1989–2026", estimate: {value: 11.58, qualifier: at least}, year: "Jan 2022", note: "At least 232 died, including 19 security force members (HRW).", sources: [19, 8]}
    - {label: "Egypt 2011", group: "Crackdowns on protests, 1989–2026", estimate: 9.29, year: "Jan – Feb 2011", note: "846 died (Ministry of Health, via HRW).", sources: [20, 8]}
    - {label: "Bangladesh 2024", group: "Crackdowns on protests, 1989–2026", high: 8.07, year: "Jul – Aug 2024", note: "As many as 1,400 (UN human rights office).", sources: [21, 8]}
    - {label: "Iran 2022–23 (UN count)", group: "Crackdowns on protests, 1989–2026", estimate: 6.15, year: "Sep 2022 – Sep 2023", note: "551 killed (UN fact-finding mission); the government published no total.", sources: [22, 8]}
    - {label: "Sudan 2018–19", group: "Crackdowns on protests, 1989–2026", estimate: {value: 5.71, qualifier: at least}, year: "Dec 2018 – Jun 2019", note: "About 140 killed by security forces to April and over 120 in June (doctors' groups, via HRW), added together.", sources: [23, 8]}
    - {label: "Ethiopia 2015–16", group: "Crackdowns on protests, 1989–2026", estimate: {value: 4.69, qualifier: more than}, year: "Nov 2015 – 2016", note: "More than 500 killed by security forces (HRW).", sources: [24, 8]}
    - {label: "Venezuela 2017", group: "Crackdowns on protests, 1989–2026", estimate: 4.06, year: "Apr – Jul 2017", note: "124 killed in incidents related to the protests, more than half by security agents or colectivos.", sources: [25, 8]}
    - {label: "Iran 2019 (Amnesty count)", group: "Crackdowns on protests, 1989–2026", estimate: 3.69, year: "Nov 2019", note: "321 named dead (Amnesty, 2022 update).", sources: [26, 8]}
    - {label: "Iran 2019 (government count)", group: "Crackdowns on protests, 1989–2026", estimate: 2.64, year: "Nov 2019", note: "230, including six members of the forces (a parliamentary committee head).", sources: [27, 8]}
    - {label: "Sudan 2021–22", group: "Crackdowns on protests, 1989–2026", estimate: {value: 2.43, qualifier: at least}, year: "Oct 2021 – Sep 2022", note: "At least 117 killed by security forces after the coup (HRW).", sources: [28, 8]}
    - {label: "Peru 2022–23", group: "Crackdowns on protests, 1989–2026", estimate: 1.49, year: "Dec 2022 – Mar 2023", note: "50 protesters and bystanders (HRW).", sources: [29, 8]}
    - {label: "Kenya 2024", group: "Crackdowns on protests, 1989–2026", estimate: {value: 1.06, qualifier: at least}, year: "Jun 2024", note: "At least 60 killed by police (national human rights commission, via HRW).", sources: [30, 8]}
    - {label: "Tiananmen, China 1989", group: "Crackdowns on protests, 1989–2026", estimate: {value: 0.89, qualifier: at least}, year: "Jun 1989", note: "At least a thousand civilians in Beijing (Amnesty); over all of China's population.", sources: [31, 8]}
    - {label: "Venezuela 2024", group: "Crackdowns on protests, 1989–2026", estimate: 0.84, year: "Jul 2024", note: "23 protesters or bystanders and one guardsman (HRW).", sources: [33, 8]}
    - {label: "Iran 2009", group: "Crackdowns on protests, 1989–2026", low: 0.47, high: 0.92, year: "Jun 2009", note: "Official figure 36; the opposition said over 70 (via Amnesty).", sources: [32, 8]}
    - {label: "Belarus 2020", group: "Crackdowns on protests, 1989–2026", estimate: {value: 0.43, qualifier: at least}, year: "Aug 2020", note: "At least four protesters (HRW).", sources: [34, 8]}
    - {label: "Iran 2017–18 (Iranian media count)", group: "Crackdowns on protests, 1989–2026", estimate: {value: 0.24, qualifier: at least}, year: "Dec 2017 – Jan 2018", note: "At least 21, including law enforcement agents (Iranian media, via HRW).", sources: [37, 8]}
    - {label: "Iran 1999", group: "Crackdowns on protests, 1989–2026", estimate: {value: 0.06, qualifier: at least}, year: "Jul 1999", note: "At least four students in the raid on Tehran University's dormitories (witnesses, via HRW).", sources: [36, 8]}
    - {label: "Sri Lanka 2022", group: "Crackdowns on protests, 1989–2026", estimate: 0.05, year: "Apr 2022", note: "One protester shot by police in Rambukkana (HRW).", sources: [35, 8]}
    # UCDP, 2025
    - {label: "Syria (armed conflict)", group: "Killed outside courts, 2025 (UCDP)", estimate: 66.88, low: 54.99, high: 77.45, year: "2025", sources: [39, 40, 8]}
    - {label: "Burkina Faso (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 32.57, low: 32.57, high: 35.85, year: "2025", note: "UCDP's row also covers killings in Mali.", sources: [39, 40, 8]}
    - {label: "Mali (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 17.1, low: 15.36, high: 19.96, year: "2025", note: "Includes killings UCDP attributes to Mali and Russia jointly.", sources: [39, 40, 8]}
    - {label: "Tanzania", group: "Killed outside courts, 2025 (UCDP)", estimate: 14.3, low: 5.78, high: 38.16, year: "2025", sources: [39, 40, 8]}
    - {label: "Israel (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 8.99, low: 8.79, high: 9.19, year: "2025", note: "UCDP's location \"Israel\" includes the Palestinian territories; the rate is over Israel's population.", sources: [39, 40, 8]}
    - {label: "Sudan (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 8.46, low: 7.53, high: 8.46, year: "2025", sources: [39, 40, 8]}
    - {label: "Burundi", group: "Killed outside courts, 2025 (UCDP)", estimate: 4.31, low: 3.68, high: 4.38, year: "2025", sources: [39, 40, 8]}
    - {label: "Ethiopia (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 4.24, low: 0.82, high: 4.61, year: "2025", sources: [39, 40, 8]}
    - {label: "Myanmar (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 3.77, low: 3.72, high: 3.85, year: "2025", sources: [39, 40, 8]}
    - {label: "Mozambique (armed conflict)", group: "Killed outside courts, 2025 (UCDP)", estimate: 2.69, low: 2.16, high: 5.33, year: "2025", sources: [39, 40, 8]}
    - {label: "DR Congo (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 1.66, low: 0.63, high: 1.71, year: "2025", sources: [39, 40, 8]}
    - {label: "Yemen (armed conflict)", group: "Killed outside courts, 2025 (UCDP)", estimate: 1.1, low: 0.29, high: 1.22, year: "2025", sources: [39, 40, 8]}
    - {label: "Russia", group: "Killed outside courts, 2025 (UCDP)", estimate: 0.74, low: 0.62, high: 0.75, year: "2025", note: "UCDP's row also covers killings in four other countries, Ukraine among them; Russia's war with Ukraine is between states, so it is not marked here.", sources: [39, 40, 8]}
    - {label: "Afghanistan (armed conflict)", group: "Killed outside courts, 2025 (UCDP)", estimate: 0.62, low: 0.41, high: 1.23, year: "2025", sources: [39, 40, 8]}
    - {label: "Iran (fewer than 25 recorded)", group: "Killed outside courts, 2025 (UCDP)", high: 0.27, year: "2025", note: "No row in UCDP for 2025: fewer than 25 civilians recorded killed by the government, the dataset's threshold. Executions, deaths in custody and the January 2026 crackdown are not in it.", sources: [38, 39, 8]}
    - {label: "Pakistan (at war)", group: "Killed outside courts, 2025 (UCDP)", estimate: 0.15, low: 0.15, high: 0.22, year: "2025", sources: [39, 40, 8]}
    # UCDP, 2018–2025
    - {label: "Burkina Faso (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 14.73, low: 13.64, high: 17.88, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Syria (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 9.75, low: 8.0, high: 11.3, year: "2018–2025", note: "Almost all in 2025, after the change of government.", sources: [39, 40, 8]}
    - {label: "Mali (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 8.76, low: 8.01, high: 12.97, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Ethiopia (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 6.04, low: 4.67, high: 8.49, year: "2018–2025", note: "Includes killings UCDP attributes to Ethiopia and Eritrea jointly.", sources: [39, 40, 8]}
    - {label: "Myanmar (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 5.69, low: 5.68, high: 5.82, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "South Sudan (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 5.6, low: 4.25, high: 6.16, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Eswatini", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 4.95, low: 2.27, high: 8.56, year: "2018–2025", note: "All in 2021.", sources: [39, 40, 8]}
    - {label: "Burundi (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 4.31, low: 3.48, high: 4.71, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Sudan (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 3.63, low: 2.58, high: 3.79, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Israel (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 2.5, low: 2.45, high: 2.6, year: "2018–2025", note: "UCDP's location \"Israel\" includes the Palestinian territories; the rate is over Israel's population.", sources: [39, 40, 8]}
    - {label: "Haiti (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 2.19, low: 2.19, high: 2.24, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Cameroon (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.98, low: 1.89, high: 2.7, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Tanzania (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.98, low: 0.8, high: 5.27, year: "2018–2025", note: "All in 2025; the armed conflict was in 2020.", sources: [39, 40, 8]}
    - {label: "Mozambique (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.96, low: 1.45, high: 2.74, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Central African Rep. (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.95, low: 1.95, high: 2.17, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "DR Congo (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.52, low: 0.99, high: 1.65, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Afghanistan (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 1.28, low: 0.74, high: 2.58, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Iran (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.72, low: 0.47, high: 1.11, year: "2018–2025", note: "UCDP rows for 2019 to 2022 only; the armed conflicts were with small Kurdish and Baluch armed groups.", sources: [39, 40, 8]}
    - {label: "Venezuela", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.72, low: 0.72, high: 0.94, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Niger (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.71, low: 0.7, high: 1.06, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Yemen (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.61, low: 0.33, high: 0.71, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Iraq (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.5, low: 0.28, high: 0.69, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Colombia (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.28, low: 0.28, high: 0.28, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Nigeria (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.13, low: 0.12, high: 0.22, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Russia (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.09, low: 0.08, high: 0.09, year: "2018–2025", note: "Only 2025, whose row also covers killings in four other countries.", sources: [39, 40, 8]}
    - {label: "Kenya (armed conflict)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.07, low: 0.07, high: 0.07, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Mexico", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.03, low: 0.03, high: 0.03, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Pakistan (at war)", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.02, low: 0.02, high: 0.03, year: "2018–2025", sources: [39, 40, 8]}
    - {label: "Bangladesh", group: "Killed outside courts, 2018–25 (UCDP)", estimate: 0.02, low: 0.02, high: 0.02, year: "2018–2025", note: "UCDP's 2024 figure is far below the UN's count for the July 2024 crackdown (see Crackdowns).", sources: [39, 40, 8]}
    # Police and security forces
    - {label: "Venezuela 2018 (security operations)", group: "Police and security-force killings", estimate: 177.37, high: 252.39, year: "2018", note: "5,287 killings the government classed as \"resistance to authority\"; a Venezuelan monitor counted at least 7,523. The UN says many may be extrajudicial executions.", sources: [41, 8]}
    - {label: "Iran 2025–26 crackdown (HRANA count)", group: "Police and security-force killings", estimate: {value: 75.82, qualifier: at least}, year: "Dec 2025 – Feb 2026", note: "For scale; the same row as in Crackdowns.", sources: [9, 8]}
    - {label: "Iran 2025–26 crackdown (government count)", group: "Police and security-force killings", estimate: 33.73, year: "Dec 2025 – Feb 2026", note: "For scale; the same row as in Crackdowns.", sources: [10, 8]}
    - {label: "Brazil 2025 (police)", group: "Police and security-force killings", estimate: 31.02, year: "2025", note: "Deaths from police action, on or off duty (Brazilian Forum on Public Security).", sources: [43, 8]}
    - {label: "Iran executions 2025 (Amnesty count)", group: "Police and security-force killings", estimate: {value: 23.36, qualifier: at least}, year: "2025", note: "For scale; the same row as in Executions.", sources: [1, 8]}
    - {label: "Philippines drug war (per year)", group: "Police and security-force killings", estimate: 22.22, low: 14.37, high: 66.66, year: "Jul 2016 – Jan 2020", note: "Per year: low the police's own count of people they killed (5,601), central the UN's most conservative count of drug-campaign killings (8,663), high triple that.", sources: [42, 8]}
    - {label: "Iran executions 2025 (IHRNGO count)", group: "Police and security-force killings", estimate: {value: 17.73, qualifier: at least}, year: "2025", note: "For scale; the same row as in Executions.", sources: [4, 8]}
observationMarks:
  iran-highest-execution-rate: {rows: ["Iran (Amnesty count)", "Iran (IHRNGO count)", "Saudi Arabia", "China (Dui Hua's 2006 estimate)", "China (Dui Hua's 2018 estimate)"]}
  china-not-counted: {rows: ["China (Dui Hua's 2006 estimate)", "China (Dui Hua's 2018 estimate)", "Viet Nam (2013–16 average)"]}
  iran-count-not-from-openness: {rows: ["Iran (Amnesty count)", "Iran (IHRNGO count)"]}
  crackdown-among-deadliest: {rows: ["Iran 2025–26 (HRANA count)", "Iran 2025–26 (government count)", "Syria 2011 (became civil war)", "Libya 2011 (became civil war)", "Nicaragua 2018"]}
  iran-earlier-crackdowns-smaller: {rows: ["Iran 2022–23 (UN count)", "Iran 2019 (Amnesty count)", "Iran 2019 (government count)", "Iran 2009", "Iran 2017–18 (Iranian media count)", "Iran 1999"]}
  ucdp-2025-iran-not-recorded: {rows: ["Iran (fewer than 25 recorded)", "Syria (armed conflict)", "Burkina Faso (at war)", "Tanzania"]}
  ucdp-2018-2025-iran-mid-table: {rows: ["Iran (armed conflict)", "Eswatini", "Venezuela"]}
  police-killings-rival-iran: {rows: ["Venezuela 2018 (security operations)", "Brazil 2025 (police)", "Philippines drug war (per year)", "Iran 2025–26 crackdown (HRANA count)", "Iran executions 2025 (Amnesty count)", "Iran executions 2025 (IHRNGO count)"]}
  rates-per-crackdown-not-per-year: {rows: ["Syria 2011 (became civil war)", "Iran 2025–26 (HRANA count)", "Andijan, Uzbekistan 2005"]}
  ucdp-misses-executions-and-undercounts: {rows: ["Iran (armed conflict)", "Bangladesh"]}
---
## Observations {#state-killings-by-country--observations-state-killings-by-country}

### Iran executes more people for its size than any other country with a count or estimate {#state-killings-by-country--iran-highest-execution-rate}

On Amnesty's count, Iran's rate in 2025 was more than double Saudi Arabia's, the next highest; on IHRNGO's lower count it is still the highest (chart). [1](#source-state-killings-by-country-1) [4](#source-state-killings-by-country-4)

China, which Amnesty does not count, is below Iran even at the higher of the Dui Hua Foundation's estimates; North Korea has no count at all. [2](#source-state-killings-by-country-2) [5](#source-state-killings-by-country-5) [6](#source-state-killings-by-country-6)

### Amnesty gives no figure for China, whose executions are a state secret {#state-killings-by-country--china-not-counted}

Amnesty stopped publishing an estimate for China in 2009, over how the authorities used its numbers, and says only that thousands are executed each year. [2](#source-state-killings-by-country-2)

The China rows use the Dui Hua Foundation's estimates instead. Dui Hua's latest found is for 2018, and it says executions have fallen since its higher 2006 figure. [5](#source-state-killings-by-country-5) [6](#source-state-killings-by-country-6)

### Iran's high count is not a product of openness: most of its executions are never announced {#state-killings-by-country--iran-count-not-from-openness}

IHRNGO says under 7% of the executions it recorded in 2025 were announced by official sources; it counts the rest only when two independent sources confirm them. [4](#source-state-killings-by-country-4) [44](#source-state-killings-by-country-44)

Amnesty compiled its Iran count with the Boroumand Center from official reports, rights groups and families. [3](#source-state-killings-by-country-3)

### Per head, Iran's 2025–26 crackdown was among the deadliest on protests since 1989 {#state-killings-by-country--crackdown-among-deadliest}

On HRANA's count, only Syria and Libya in 2011 killed more protesters per head among the crackdowns found, and both slid into civil war (chart). [9](#source-state-killings-by-country-9) [11](#source-state-killings-by-country-11) [12](#source-state-killings-by-country-12)

On the government's own lower count, Nicaragua's in 2018 was also deadlier. [10](#source-state-killings-by-country-10) [13](#source-state-killings-by-country-13)

### Iran's earlier crackdowns were far smaller {#state-killings-by-country--iran-earlier-crackdowns-smaller}

Per head, Iran's crackdowns of 2019 and 2022 sit in the middle of the table, beside Ethiopia's and Sudan's, and those of 1999, 2009 and 2017–18 near the bottom (chart). [22](#source-state-killings-by-country-22) [26](#source-state-killings-by-country-26) [32](#source-state-killings-by-country-32)

The 2025–26 crackdown killed several times as many per head as 2022's, on either count.

### In 2025, UCDP records no killings of civilians by Iran's government {#state-killings-by-country--ucdp-2025-iran-not-recorded}

UCDP lists a government only in a year it kills at least 25 civilians with armed force, and leaves out executions and killings in custody. [38](#source-state-killings-by-country-38)

Iran has no row for 2025. Most of the governments that do were at war or in armed conflict with rebels that year (chart). [39](#source-state-killings-by-country-39) [40](#source-state-killings-by-country-40)

### Over 2018–2025, Iran is in the lower half of the governments UCDP records {#state-killings-by-country--ucdp-2018-2025-iran-mid-table}

Averaged over the eight years, 17 of the 29 governments recorded killed more civilians per head than Iran's, and all but Eswatini were at war or in armed conflict with rebels at some point (chart). [39](#source-state-killings-by-country-39) [40](#source-state-killings-by-country-40)

So was Iran, with small Kurdish and Baluch armed groups.

### Some police forces kill at rates like Iran's, or higher {#state-killings-by-country--police-killings-rival-iran}

Venezuela's security forces killed more people per head in 2018, by the government's own count, than Iran's forces did in the 2025–26 crackdown. [41](#source-state-killings-by-country-41) [9](#source-state-killings-by-country-9)

Brazil's police killed at a higher rate in 2025 than Iran executed, and the Philippine drug war at a rate between Iran's two execution counts (chart). [43](#source-state-killings-by-country-43) [42](#source-state-killings-by-country-42)

## Subtleties {#state-killings-by-country--subtleties-state-killings-by-country}

### A crackdown's rate is for the whole crackdown, however long it lasted {#state-killings-by-country--rates-per-crackdown-not-per-year}

Syria's toll built up over nine months, Iran's 2025–26 toll over seven weeks, and Andijan's in a day. [11](#source-state-killings-by-country-11) [9](#source-state-killings-by-country-9) [16](#source-state-killings-by-country-16)

Counters differ too: some totals include members of the security forces killed, as in Bahrain, Kazakhstan and Iran. [14](#source-state-killings-by-country-14) [19](#source-state-killings-by-country-19) [9](#source-state-killings-by-country-9)

### UCDP leaves out executions and misses much of a crackdown {#state-killings-by-country--ucdp-misses-executions-and-undercounts}

UCDP's count is a consistent floor, not a toll. It excludes executions and deaths in custody, where Iran's killing is concentrated. [38](#source-state-killings-by-country-38)

It also records far fewer deaths in crackdowns than other counters: 211 for Iran in 2022 against the UN mission's 551, and 26 for Bangladesh in 2024. [39](#source-state-killings-by-country-39) [22](#source-state-killings-by-country-22) [21](#source-state-killings-by-country-21)

## More {#state-killings-by-country--more-state-killings-by-country}

Every row counts people killed by a state's agents, but the kinds differ: an execution follows a death sentence from a court, while a crackdown death, a police killing or one of UCDP's cases happens on the spot. They are kept in one chart so that neither kind is shown without the other.

All counts are minimums or estimates from the counters named in each row. Population is the World Bank's, for the year the killings began.
