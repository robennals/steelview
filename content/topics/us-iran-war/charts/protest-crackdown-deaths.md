---
sources:
  - world-bank-2026-population-by-country-and-year        # 1
  - hrana-2026-protest-crackdown-deaths                   # 2
  - un-hrc-2026-official-protest-toll-3117                # 3
  - freedom-house-2026-months-long-internet-shutdown      # 4
  - ucdp-2026-crackdowns-that-became-wars                 # 5
  - ucdp-2026-armed-conflict-intensity                    # 6
  - un-news-2011-syria-toll-tops-5000                     # 7
  - icc-2011-libya-500-to-700-killed-in-february          # 8
  - un-news-2005-togo-400-to-500-killed                   # 9
  - hrw-2019-nicaragua-324-killed                         # 10
  - hrw-2022-eswatini-at-least-50-killed                  # 11
  - bici-2011-bahrain-35-deaths                           # 12
  - hrw-2022-myanmar-1200-protesters-killed               # 13
  - amnesty-2005-andijan-300-to-500-killed                # 14
  - hrw-2010-guinea-stadium-massacre-150-dead             # 15
  - unami-2020-iraq-487-protesters-killed                 # 16
  - hrw-2014-egypt-over-1150-protesters-killed            # 17
  - hrw-2023-kazakhstan-232-died                          # 18
  - lusa-2025-mozambique-388-protest-deaths               # 19
  - hrw-2012-egypt-846-died-in-uprising                   # 20
  - hrw-2012-yemen-250-protesters-killed                  # 21
  - ohchr-2025-bangladesh-up-to-1400-killed               # 22
  - un-ffm-2024-iran-551-killed-in-2022-protests          # 23
  - hrw-2019-sudan-protesters-killed-2018-19              # 24
  - hrw-2017-ethiopia-over-500-protesters-killed          # 25
  - hrw-2018-venezuela-124-killed-in-protests             # 26
  - amnesty-2022-iran-321-killed-november-2019            # 27
  - al-jazeera-2020-iran-official-toll-230                # 28
  - hrw-2023-chad-50-killed-on-20-october                 # 29
  - hrw-2023-sudan-117-killed-since-coup                  # 30
  - hrw-2024-peru-50-killed                               # 31
  - hrw-2020-zimbabwe-security-forces-killed-17           # 32
  - hrw-2025-kenya-60-protesters-killed                   # 33
  - amnesty-1989-tiananmen-at-least-1000-killed           # 34
  - hrw-2024-venezuela-24-killed                          # 35
  - amnesty-2009-iran-36-official-over-70-opposition      # 36
  - hrw-2021-belarus-four-protesters-died                 # 37
  - hrw-2019-iran-21-killed-2017-18-protests              # 38
  - hrw-2000-iran-four-students-killed                    # 39
  - hrw-2023-sri-lanka-one-killed-rambukkana              # 40
  - amnesty-2026-executions-highest-since-1981            # 41
  - amnesty-2026-iran-count-compiled-with-boroumand-center # 42
  - ihrngo-2026-executions-by-year-2008-2025              # 43
  - dui-hua-2019-china-executed-2000-in-2018              # 44
  - dui-hua-2011-china-executed-8000-in-2006              # 45
  - amnesty-2017-viet-nam-executed-429                    # 46
  - amnesty-2026-china-figures-state-secret               # 47
  - un-sr-2026-hrana-2063-executions-in-2025              # 48
  - ucdp-2026-one-sided-violence-definition               # 49
  - ucdp-2026-one-sided-violence-by-government            # 50
figure:
  kind: estimateRange
  title: Killings by governments, per head
  subtitle: Per million residents, in crackdowns on protests, executions and other killings of civilians
  description: >-
    People killed by governments, per million residents of the country, three ways. The chart opens on crackdowns on protests since 1989; choose Iran's own crackdowns over time, executions in 2025, or civilians killed outside the courts in 2018–2025 as counted by the Uppsala Conflict Data Program (UCDP). Where counters or estimates differ, the line runs between them.
  valueLabel: Deaths per million residents
  itemLabel: Crackdown
  pointLabel: Single count
  intervalLabel: Range between counts or estimates
  nullValue: null
  format: {unit: number, decimals: 2}
  switchGroups: true
  groupLabel: Compare
  defaultGroup: "Against other countries' crackdowns"
  sources: [1, 2, 3, 5, 41, 50]
  valuesFrom: >-
    Calculated here: each row's count, from the quote it cites, divided by the country's population in the year the crackdown began (World Bank SP.POP.TOTL, December 2026 release; 2025's for Iran's 2025–26 crackdown) and multiplied by one million. "Became civil war" is from the UCDP/PRIO Armed Conflict Dataset 26.1: a war (at least 1,000 battle deaths in a year) between the government and rebels in the crackdown's year or the next.
  note: >-
    Crackdowns: every crackdown on protests since 1989 found in this research with a published death toll from a UN body, a court, a commission of inquiry, a rights group, a monitoring group or the government. The selection is ours, since no source ranks crackdowns. Rows are in order of the higher count. Each rate is the whole crackdown's toll, however long it lasted, over the population of its first year. Some tolls include members of the security forces, or every death in the unrest. Tiananmen is over all of China's population, though the killings counted were in Beijing. Togo's own commission of inquiry, Amnesty's later count for Eswatini and Mozambique's police count are left out, because their sources could not be read. Iran's over-time view shows the same counts as the comparison, one row per crackdown.
    Executions: Amnesty International's recorded executions in 2025, every country it gives a number for, over the country's 2025 population; Iran also on IHRNGO's count. Amnesty gives no number for China, Iraq, North Korea or Viet Nam, so China is shown at two Dui Hua Foundation estimates, and Viet Nam at the yearly average of the 429 executions its ministry disclosed for August 2013 to June 2016. Taiwan is left out because the World Bank publishes no population for it.
    Civilians killed outside the courts: UCDP's "one-sided violence" by governments, the deliberate killing of civilians with armed force, in the government's own territory (UCDP One-sided Violence Dataset 26.1). A government enters only in a year it killed at least 25 civilians, so countries with no row are not shown. 2018–2025 is the eight years' best estimates summed, over the sum of each year's population. "At war" means UCDP recorded a war (at least 1,000 battle deaths in a year) between the government and rebels in the country in the period; "armed conflict" a smaller one (25 to 999). Executions, deaths in custody and Iran's January 2026 crackdown are not in it.
  estimates:
    # Against other countries' crackdowns
    - {label: "Syria 2011 (became civil war)", group: "Against other countries' crackdowns", estimate: {value: 218.55, qualifier: more than}, year: "Mar – Dec 2011", note: "More than 5,000 dead by 12 December 2011 (UN High Commissioner for Human Rights), including defecting soldiers but not serving forces.", sources: [7, 1, 5]}
    - {label: "Libya 2011 (became civil war)", group: "Against other countries' crackdowns", low: 78.82, high: 110.35, year: "Feb 2011", note: "500 to 700 shot dead in February 2011 (ICC Prosecutor).", sources: [8, 1, 5]}
    - {label: "Togo 2005", group: "Against other countries' crackdowns", low: 73.89, high: 92.37, year: "Feb – May 2005", note: "About 400 to 500 killed after the president's death and the disputed election (UN human rights office's mission). It put the principal responsibility on the state security forces, working with ruling-party partisans, and criticised violations by the opposition too.", sources: [9, 1, 5]}
    - {label: "Iran 2025–26", group: "Against other countries' crackdowns", low: 33.73, high: 75.82, year: "Dec 2025 – Feb 2026", note: "Low: the government's 3,117, including members of the security forces and 690 it called rioters. High: HRANA's 7,007 confirmed deaths, including 207 members of the forces, with 11,744 more under review, so a minimum.", sources: [3, 2, 1]}
    - {label: "Nicaragua 2018", group: "Against other countries' crackdowns", estimate: 50.62, year: "Apr – Sep 2018", note: "324 killed, most by government forces (HRW).", sources: [10, 1]}
    - {label: "Eswatini 2021", group: "Against other countries' crackdowns", estimate: {value: 41.44, qualifier: at least}, year: "Jun 2021", note: "At least 50 killed in protests that HRW calls violent, with looting; police and soldiers shot at protesters with live ammunition. Not only deaths at the forces' hands.", sources: [11, 1]}
    - {label: "Bahrain 2011", group: "Against other countries' crackdowns", estimate: 29.29, year: "Feb – Apr 2011", note: "35 deaths linked to the unrest, including members of the security forces (commission of inquiry).", sources: [12, 1]}
    - {label: "Myanmar 2021 (became civil war)", group: "Against other countries' crackdowns", estimate: {value: 22.48, qualifier: at least}, year: "Feb – Nov 2021", note: "At least 1,200 protesters and bystanders (HRW).", sources: [13, 1, 5]}
    - {label: "Andijan, Uzbekistan 2005", group: "Against other countries' crackdowns", low: 11.38, high: 18.97, year: "13 May 2005", note: "300 to 500 killed (OSCE estimate, via Amnesty); the government said 187.", sources: [14, 1]}
    - {label: "Guinea 2009", group: "Against other countries' crackdowns", estimate: {value: 14.79, qualifier: about}, year: "28 Sep 2009", note: "Some 150 dead in the massacre at Conakry's stadium by the Presidential Guard and gendarmes (HRW).", sources: [15, 1]}
    - {label: "Iraq 2019–20", group: "Against other countries' crackdowns", estimate: 11.82, high: 13.59, year: "Oct 2019 – Apr 2020", note: "487 protesters (UN); the Prime Minister's count, at least 560, includes security personnel.", sources: [16, 1]}
    - {label: "Egypt 2013", group: "Against other countries' crackdowns", estimate: {value: 12.06, qualifier: more than}, year: "Jul – Aug 2013", note: "Over 1,150 killed by police and army, most in five mass killings (HRW).", sources: [17, 1]}
    - {label: "Kazakhstan 2022", group: "Against other countries' crackdowns", estimate: {value: 11.58, qualifier: at least}, year: "Jan 2022", note: "At least 232 died, including 19 security force members (HRW).", sources: [18, 1]}
    - {label: "Mozambique 2024–25", group: "Against other countries' crackdowns", estimate: {value: 11.2, qualifier: at least}, year: "Oct 2024 – Mar 2025", note: "At least 388 killed in the protests after the election, 90% by live fire, including members of the security forces (the monitoring group Decide, via Lusa).", sources: [19, 1]}
    - {label: "Egypt 2011", group: "Against other countries' crackdowns", estimate: 9.29, year: "Jan – Feb 2011", note: "846 died (Ministry of Health, via HRW).", sources: [20, 1]}
    - {label: "Yemen 2011", group: "Against other countries' crackdowns", estimate: {value: 9.06, qualifier: at least}, year: "2011", note: "At least 250 killed by security forces and plainclothes assailants attacking protests (HRW).", sources: [21, 1]}
    - {label: "Bangladesh 2024", group: "Against other countries' crackdowns", high: 8.07, year: "Jul – Aug 2024", note: "As many as 1,400 (UN human rights office).", sources: [22, 1]}
    - {label: "Iran 2022–23", group: "Against other countries' crackdowns", estimate: 6.15, year: "Sep 2022 – Sep 2023", note: "551 killed (UN fact-finding mission); the government published no total.", sources: [23, 1]}
    - {label: "Sudan 2018–19", group: "Against other countries' crackdowns", estimate: {value: 5.71, qualifier: at least}, year: "Dec 2018 – Jun 2019", note: "About 140 killed by security forces to April and over 120 in June (doctors' groups, via HRW), added together.", sources: [24, 1]}
    - {label: "Ethiopia 2015–16", group: "Against other countries' crackdowns", estimate: {value: 4.69, qualifier: more than}, year: "Nov 2015 – 2016", note: "More than 500 killed by security forces (HRW).", sources: [25, 1]}
    - {label: "Venezuela 2017", group: "Against other countries' crackdowns", estimate: 4.06, year: "Apr – Jul 2017", note: "124 killed in incidents related to the protests, more than half by security agents or colectivos.", sources: [26, 1]}
    - {label: "Iran 2019", group: "Against other countries' crackdowns", low: 2.64, high: 3.69, year: "Nov 2019", note: "Low: the government's 230, including six members of the forces (a parliamentary committee head). High: Amnesty's 321 named dead (2022 update).", sources: [28, 27, 1]}
    - {label: "Chad 2022", group: "Against other countries' crackdowns", estimate: {value: 2.71, qualifier: at least}, year: "20 Oct 2022", note: "At least 50 killed when security forces fired on banned protests in several cities (HRW).", sources: [29, 1]}
    - {label: "Sudan 2021–22", group: "Against other countries' crackdowns", estimate: {value: 2.43, qualifier: at least}, year: "Oct 2021 – Sep 2022", note: "At least 117 killed by security forces after the coup (HRW).", sources: [30, 1]}
    - {label: "Peru 2022–23", group: "Against other countries' crackdowns", estimate: 1.49, year: "Dec 2022 – Mar 2023", note: "50 protesters and bystanders (HRW).", sources: [31, 1]}
    - {label: "Zimbabwe 2019", group: "Against other countries' crackdowns", estimate: 1.11, year: "Jan – Feb 2019", note: "14 men and 3 women killed by security forces (HRW).", sources: [32, 1]}
    - {label: "Kenya 2024", group: "Against other countries' crackdowns", estimate: {value: 1.06, qualifier: at least}, year: "Jun 2024", note: "At least 60 killed by police (national human rights commission, via HRW).", sources: [33, 1]}
    - {label: "Iran 2009", group: "Against other countries' crackdowns", low: 0.47, high: 0.92, year: "Jun 2009", note: "Low: the official 36. High: the opposition's over 70 (via Amnesty).", sources: [36, 1]}
    - {label: "Tiananmen, China 1989", group: "Against other countries' crackdowns", estimate: {value: 0.89, qualifier: at least}, year: "Jun 1989", note: "At least a thousand civilians in Beijing (Amnesty); over all of China's population.", sources: [34, 1]}
    - {label: "Venezuela 2024", group: "Against other countries' crackdowns", estimate: 0.84, year: "Jul 2024", note: "23 protesters or bystanders and one guardsman (HRW).", sources: [35, 1]}
    - {label: "Belarus 2020", group: "Against other countries' crackdowns", estimate: {value: 0.43, qualifier: at least}, year: "Aug 2020", note: "At least four protesters (HRW).", sources: [37, 1]}
    - {label: "Iran 2017–18", group: "Against other countries' crackdowns", estimate: {value: 0.25, qualifier: at least}, year: "Dec 2017 – Jan 2018", note: "At least 21, including law enforcement agents (Iranian media, via HRW). No rights group's count was found.", sources: [38, 1]}
    - {label: "Iran 1999", group: "Against other countries' crackdowns", estimate: {value: 0.06, qualifier: at least}, year: "Jul 1999", note: "At least four students in the raid on Tehran University's dormitories (witnesses, via HRW).", sources: [39, 1]}
    - {label: "Sri Lanka 2022", group: "Against other countries' crackdowns", estimate: 0.05, year: "Apr 2022", note: "One protester shot by police in Rambukkana (HRW).", sources: [40, 1]}
    # Iran's crackdowns over time, oldest first
    - {label: "Iran, July 1999", group: "Iran's crackdowns over time", estimate: {value: 0.06, qualifier: at least}, year: "Jul 1999", note: "At least four students in the raid on Tehran University's dormitories (witnesses, via HRW). No government count was found.", sources: [39, 1]}
    - {label: "Iran, June 2009", group: "Iran's crackdowns over time", low: 0.47, high: 0.92, year: "Jun 2009", note: "Low: the official 36. High: the opposition's over 70 (via Amnesty).", sources: [36, 1]}
    - {label: "Iran, Dec 2017 – Jan 2018", group: "Iran's crackdowns over time", estimate: {value: 0.25, qualifier: at least}, year: "Dec 2017 – Jan 2018", note: "At least 21, including law enforcement agents (Iranian media, via HRW). No rights group's count was found.", sources: [38, 1]}
    - {label: "Iran, November 2019", group: "Iran's crackdowns over time", low: 2.64, high: 3.69, year: "Nov 2019", note: "Low: the government's 230, including six members of the forces. High: Amnesty's 321 named dead (2022 update).", sources: [28, 27, 1]}
    - {label: "Iran, Sep 2022 – Sep 2023", group: "Iran's crackdowns over time", estimate: 6.15, year: "Sep 2022 – Sep 2023", note: "551 killed (UN fact-finding mission); the government published no total.", sources: [23, 1]}
    - {label: "Iran, Dec 2025 – Feb 2026", group: "Iran's crackdowns over time", low: 33.73, high: 75.82, year: "Dec 2025 – Feb 2026", note: "Low: the government's 3,117, including members of the security forces and 690 it called rioters. High: HRANA's 7,007 confirmed deaths, with 11,744 more under review, so a minimum.", sources: [3, 2, 1]}
    # Executions, 2025
    - {label: "Iran (Amnesty count)", group: "Executions, 2025", estimate: {value: 23.36, qualifier: at least}, year: "2025", note: "At least 2,159 executions recorded by Amnesty International.", sources: [41, 42, 1]}
    - {label: "Iran (IHRNGO count)", group: "Executions, 2025", estimate: {value: 17.73, qualifier: at least}, year: "2025", note: "At least 1,639 executions confirmed by Iran Human Rights from two independent sources each.", sources: [43, 1, 48]}
    - {label: "Saudi Arabia", group: "Executions, 2025", estimate: {value: 9.63, qualifier: at least}, year: "2025", note: "At least 356 executions (Amnesty).", sources: [41, 1]}
    - {label: "China (Dui Hua's 2006 estimate)", group: "Executions, 2025", estimate: {value: 5.69, qualifier: about}, year: "2006 estimate", note: "Estimate, not an Amnesty figure: Dui Hua's 8,000 for 2006, over China's 2025 population. Dui Hua has since said executions fell by about half.", sources: [45, 1, 47]}
    - {label: "Kuwait", group: "Executions, 2025", estimate: 3.49, year: "2025", note: "17 executions (Amnesty).", sources: [41, 1]}
    - {label: "Singapore", group: "Executions, 2025", estimate: 2.78, year: "2025", note: "17 executions (Amnesty).", sources: [41, 1]}
    - {label: "Viet Nam (2013–16 average)", group: "Executions, 2025", estimate: 1.59, year: "Aug 2013 – Jun 2016", note: "Not a 2025 figure: 429 executions disclosed by Viet Nam's Ministry of Public Security for August 2013 to June 2016, per year. Amnesty has no figure for 2025.", sources: [46, 1]}
    - {label: "China (Dui Hua's 2018 estimate)", group: "Executions, 2025", estimate: {value: 1.42, qualifier: about}, year: "2018 estimate", note: "Estimate, not an Amnesty figure: Dui Hua's 2,000 for 2018, its latest found, over China's 2025 population.", sources: [44, 1, 47]}
    - {label: "Yemen", group: "Executions, 2025", estimate: {value: 1.22, qualifier: at least}, year: "2025", note: "At least 51 executions (Amnesty).", sources: [41, 1]}
    - {label: "Somalia", group: "Executions, 2025", estimate: {value: 0.86, qualifier: at least}, year: "2025", note: "At least 17 executions (Amnesty).", sources: [41, 1]}
    - {label: "United Arab Emirates", group: "Executions, 2025", estimate: 0.26, year: "2025", note: "3 executions (Amnesty).", sources: [41, 1]}
    - {label: "Egypt", group: "Executions, 2025", estimate: 0.19, year: "2025", note: "23 executions (Amnesty).", sources: [41, 1]}
    - {label: "USA", group: "Executions, 2025", estimate: 0.14, year: "2025", note: "47 executions (Amnesty).", sources: [41, 1]}
    - {label: "Afghanistan", group: "Executions, 2025", estimate: 0.14, year: "2025", note: "6 executions (Amnesty).", sources: [41, 1]}
    - {label: "South Sudan", group: "Executions, 2025", estimate: 0.08, year: "2025", note: "1 execution (Amnesty).", sources: [41, 1]}
    - {label: "Japan", group: "Executions, 2025", estimate: 0.01, year: "2025", note: "1 execution (Amnesty).", sources: [41, 1]}
    # Civilians killed outside the courts, 2018–25 (UCDP)
    - {label: "Burkina Faso (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 14.73, low: 13.64, high: 17.88, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Syria (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 9.75, low: 8.0, high: 11.3, year: "2018–2025", note: "Almost all in 2025, after the change of government.", sources: [50, 6, 1]}
    - {label: "Mali (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 8.76, low: 8.01, high: 12.97, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Ethiopia (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 6.04, low: 4.67, high: 8.49, year: "2018–2025", note: "Includes killings UCDP attributes to Ethiopia and Eritrea jointly.", sources: [50, 6, 1]}
    - {label: "Myanmar (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 5.69, low: 5.68, high: 5.82, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "South Sudan (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 5.6, low: 4.25, high: 6.16, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Eswatini", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 4.95, low: 2.27, high: 8.56, year: "2018–2025", note: "All in 2021.", sources: [50, 6, 1]}
    - {label: "Burundi (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 4.31, low: 3.48, high: 4.71, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Sudan (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 3.63, low: 2.58, high: 3.79, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Israel (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 2.5, low: 2.45, high: 2.6, year: "2018–2025", note: "UCDP's location \"Israel\" includes the Palestinian territories; the rate is over Israel's population.", sources: [50, 6, 1]}
    - {label: "Haiti (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 2.19, low: 2.19, high: 2.24, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Cameroon (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.98, low: 1.89, high: 2.7, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Tanzania (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.98, low: 0.8, high: 5.27, year: "2018–2025", note: "All in 2025; the armed conflict was in 2020.", sources: [50, 6, 1]}
    - {label: "Mozambique (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.96, low: 1.45, high: 2.74, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Central African Rep. (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.95, low: 1.95, high: 2.17, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "DR Congo (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.52, low: 0.99, high: 1.65, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Afghanistan (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 1.28, low: 0.74, high: 2.58, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Iran (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.72, low: 0.47, high: 1.11, year: "2018–2025", note: "UCDP rows for 2019 to 2022 only; the armed conflicts were with small Kurdish and Baluch armed groups.", sources: [50, 6, 1]}
    - {label: "Venezuela", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.72, low: 0.72, high: 0.94, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Niger (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.71, low: 0.7, high: 1.06, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Yemen (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.61, low: 0.33, high: 0.71, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Iraq (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.5, low: 0.28, high: 0.69, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Colombia (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.28, low: 0.28, high: 0.28, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Nigeria (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.13, low: 0.12, high: 0.22, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Russia (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.09, low: 0.08, high: 0.09, year: "2018–2025", note: "Only 2025, whose row also covers killings in four other countries.", sources: [50, 6, 1]}
    - {label: "Kenya (armed conflict)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.07, low: 0.07, high: 0.07, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Mexico", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.03, low: 0.03, high: 0.03, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Pakistan (at war)", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.02, low: 0.02, high: 0.03, year: "2018–2025", sources: [50, 6, 1]}
    - {label: "Bangladesh", group: "Civilians killed outside the courts, 2018–25 (UCDP)", estimate: 0.02, low: 0.02, high: 0.02, year: "2018–2025", note: "UCDP's 2024 figure is far below the UN's count for the July 2024 crackdown (see Crackdowns).", sources: [50, 6, 1]}
observationMarks:
  iran-2026-among-deadliest: {rows: ["Iran 2025–26", "Syria 2011 (became civil war)", "Libya 2011 (became civil war)", "Togo 2005", "Nicaragua 2018", "Eswatini 2021"]}
  deadlier-cases-mostly-civil-wars: {rows: ["Syria 2011 (became civil war)", "Libya 2011 (became civil war)", "Togo 2005", "Iran 2025–26"]}
  iran-each-crackdown-deadlier: {rows: ["Iran, July 1999", "Iran, June 2009", "Iran, Dec 2017 – Jan 2018", "Iran, November 2019", "Iran, Sep 2022 – Sep 2023", "Iran, Dec 2025 – Feb 2026"]}
  counts-differ: {rows: ["Iran, Dec 2025 – Feb 2026", "Iran 2025–26"]}
  rates-per-crackdown-not-per-year: {rows: ["Syria 2011 (became civil war)", "Togo 2005", "Iran 2025–26", "Andijan, Uzbekistan 2005"]}
  iran-highest-execution-rate: {rows: ["Iran (Amnesty count)", "Iran (IHRNGO count)", "Saudi Arabia", "China (Dui Hua's 2006 estimate)", "China (Dui Hua's 2018 estimate)"]}
  iran-executions-half-for-drugs: {rows: ["Iran (Amnesty count)", "Iran (IHRNGO count)"]}
  ucdp-iran-below-governments-at-war: {rows: ["Iran (armed conflict)", "Burkina Faso (at war)", "Syria (at war)", "Myanmar (at war)", "Venezuela"]}
  some-tolls-include-forces: {rows: ["Iran 2025–26", "Bahrain 2011", "Kazakhstan 2022", "Mozambique 2024–25", "Eswatini 2021"]}
---
## Observations {#protest-crackdown-deaths--observations-protest-crackdown-deaths}

### Per head, Iran's 2025–26 crackdown was among the deadliest on protests since 1989: behind Syria and Libya, alongside Togo {#protest-crackdown-deaths--iran-2026-among-deadliest}

On HRANA's count, only Syria's and Libya's crackdowns of 2011 killed clearly more per head, and Togo's in 2005 overlaps it (chart). [2](#source-protest-crackdown-deaths-2) [7](#source-protest-crackdown-deaths-7) [8](#source-protest-crackdown-deaths-8) [9](#source-protest-crackdown-deaths-9)

On the government's lower count, Nicaragua's and Eswatini's were deadlier too. [3](#source-protest-crackdown-deaths-3) [10](#source-protest-crackdown-deaths-10) [11](#source-protest-crackdown-deaths-11)

### Two of the three crackdowns as deadly or deadlier became civil wars; Togo's did not {#protest-crackdown-deaths--deadlier-cases-mostly-civil-wars}

UCDP records a war between the government and rebels in both Syria and Libya in 2011. It records no armed conflict in Togo in the years after 2005. [5](#source-protest-crackdown-deaths-5) [6](#source-protest-crackdown-deaths-6)

### Iran's crackdowns have grown deadlier since 1999, with one dip in 2017–18 {#protest-crackdown-deaths--iran-each-crackdown-deadlier}

Each of the last three was deadlier per head than the one before, and 2025–26's killed at least five times as many per head as 2022's, on either count (chart). [23](#source-protest-crackdown-deaths-23) [2](#source-protest-crackdown-deaths-2) [3](#source-protest-crackdown-deaths-3)

The only count found for 2017–18, from Iranian media, is below the government's figure for 2009, per head. [38](#source-protest-crackdown-deaths-38) [36](#source-protest-crackdown-deaths-36)

### For 2025–26, the government counts 3,117 dead and HRANA 7,007, counted at different times and in different ways {#protest-crackdown-deaths--counts-differ}

The government's figure, announced on 21 January, includes members of the security forces and 690 it called rioters. [3](#source-protest-crackdown-deaths-3) HRANA counts only deaths it has verified, over the first fifty days, with 11,744 more under review. [2](#source-protest-crackdown-deaths-2)

A near-total internet shutdown hid the scale of the killing. [4](#source-protest-crackdown-deaths-4)

### Iran executes more people for its size than any other country with a count or estimate {#protest-crackdown-deaths--iran-highest-execution-rate}

On Amnesty's count, Iran's rate in 2025 was more than double Saudi Arabia's, the next highest; on IHRNGO's lower count it is still the highest (pick "Executions, 2025"). [41](#source-protest-crackdown-deaths-41) [43](#source-protest-crackdown-deaths-43)

China, whose executions are a state secret, is below Iran even at the higher of the Dui Hua Foundation's estimates; North Korea has no count at all. [47](#source-protest-crackdown-deaths-47) [44](#source-protest-crackdown-deaths-44) [45](#source-protest-crackdown-deaths-45)

### Outside protests and the courts, governments at war kill far more civilians per head than Iran's {#protest-crackdown-deaths--ucdp-iran-below-governments-at-war}

Over 2018–2025, 17 of the 29 governments UCDP records killed more civilians per head than Iran's, almost all of them at war or in armed conflict with rebels (pick "Civilians killed outside the courts"). [50](#source-protest-crackdown-deaths-50) [6](#source-protest-crackdown-deaths-6) UCDP leaves out executions and deaths in custody, and records a government only in a year it kills at least 25 civilians. [49](#source-protest-crackdown-deaths-49)

## Subtleties {#protest-crackdown-deaths--subtleties-protest-crackdown-deaths}

### A crackdown's rate is for the whole crackdown, however long it lasted {#protest-crackdown-deaths--rates-per-crackdown-not-per-year}

Syria's toll built up over nine months, Togo's from February to after April's election, Iran's 2025–26 toll over seven weeks, and Andijan's in a day. [7](#source-protest-crackdown-deaths-7) [9](#source-protest-crackdown-deaths-9) [2](#source-protest-crackdown-deaths-2) [14](#source-protest-crackdown-deaths-14)

### Some tolls count members of the forces, or deaths not caused by them {#protest-crackdown-deaths--some-tolls-include-forces}

Iran's, Bahrain's, Kazakhstan's and Mozambique's totals include members of the security forces killed. [2](#source-protest-crackdown-deaths-2) [12](#source-protest-crackdown-deaths-12) [18](#source-protest-crackdown-deaths-18) [19](#source-protest-crackdown-deaths-19)

Eswatini's is every death in protests that HRW calls violent, and the UN's report on Togo criticised violations by the opposition as well as the government. [11](#source-protest-crackdown-deaths-11) [9](#source-protest-crackdown-deaths-9)

### About half of Iran's executions are for drug crimes {#protest-crackdown-deaths--iran-executions-half-for-drugs}

IHRNGO counted at least 795 executions for drug crimes in 2025, of at least 1,639 in all, so the execution rate measures a harsh justice system more than the treatment of critics. [43](#source-protest-crackdown-deaths-43) It says under 7% of the executions it recorded were announced by official sources, so Iran's high count is not a product of openness. [43](#source-protest-crackdown-deaths-43)

## More {#protest-crackdown-deaths--more-protest-crackdown-deaths}

Every row counts people killed when a government put down protests, as counted by the body named in the row; most counts are minimums. In the crackdown views, executions after the protests and killings in armed conflicts are not included; executions have their own view.

Population is the World Bank's, for the year the crackdown began. Rows found in this research but not shown are those whose source could not be read; see the chart's note.
