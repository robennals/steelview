---
sources:
  - world-bank-2026-government-effectiveness-by-country-and-year   # 1
  - world-bank-2026-control-of-corruption-by-country-and-year      # 2
  - world-bank-2026-regulatory-quality-by-country-and-year         # 3
  - owid-2026-vdem-regime-type-by-country-and-year                 # 4
  - owid-2026-vdem-regime-types-of-comparators-in-2025             # 5
  - world-bank-2026-governance-scores-rate-perceptions-0-to-100    # 6
  - aca-2025-jcpoa-implementation-day                              # 7
  - aca-2023-trump-withdraws-from-jcpoa                            # 8
figure:
  kind: estimateRange
  title: How well countries are governed, by type of government
  subtitle: World Bank governance scores out of 100, 2025, by V-Dem regime type
  description: >-
    How well each type of government, and Iran and other countries, are run, on the World Bank's scores from 0 (worst) to 100 (best).
    The first six rows are types of government, as V-Dem classes countries: each dot is the type's median, and its line runs from the 10th to the 90th percentile of its countries. Below them are Iran and other countries, each with its rank among the 88 autocracies or the 87 democracies.
    The chart opens on government effectiveness: how good public services, the civil service and policy-making are. Pick control of corruption or regulatory quality under Show, or every autocracy or every democracy ranked on government effectiveness.
  valueLabel: Governance score, out of 100
  itemLabel: Type of government or country
  pointLabel: Score (a type's median)
  intervalLabel: 10th to 90th percentile of the type
  nullValue: null
  domain: [0, 100]
  axisEnds: [Worst, Best]
  format: {unit: number, decimals: 1}
  switchGroups: true
  groupLabel: Show
  defaultGroup: Government effectiveness
  sources: [1, 2, 3, 4, 5, 6]
  valuesFrom: >-
    Calculated here from the World Bank's Worldwide Governance Indicators, 2025 scores (series GOV_WGI_GE.SC, GOV_WGI_CC.SC and GOV_WGI_RQ.SC, released 25 September 2026), joined by country to V-Dem's Regimes of the World classification for 2025, as published by Our World in Data (political-regime.csv).
    The 175 countries both rate are compared: 31 liberal democracies, 56 electoral democracies, 54 electoral autocracies and 34 closed autocracies. A type's line runs from the 10th to the 90th percentile of its countries' scores. A country's rank is its place among the 88 autocracies, or among the 87 democracies, by unrounded score.
  note: >-
    The World Bank scores each country against two imaginary benchmarks, a worst case (0) and a best case (100), from 35 surveys and expert ratings of how people see its government. Government effectiveness covers the quality of public services, the civil service and policy-making; control of corruption, the use of public power for private gain; regulatory quality, whether policy and regulation help private business.
    V-Dem's four types: closed autocracies hold no multi-party elections for the head of government or the legislature; electoral autocracies hold them, without the freedoms that make them meaningful; electoral democracies hold free and fair ones; liberal democracies add equality before the law and courts and a legislature that constrain the executive.
    Left out: Palestine (V-Dem rates the West Bank and Gaza separately, the World Bank together), and Somaliland and Zanzibar, which the World Bank does not score. Hong Kong is included because V-Dem rates it apart from China. The named countries are Iran's neighbours and the countries most often set beside it, with the United States and four democracies of differing records; every country is ranked under "Every autocracy" and "Every democracy".
    The full lists are for government effectiveness only; for the other two measures, only the named countries and the types are shown.
  estimates:
    # Government effectiveness
    - {label: "All democracies (87)", group: "Government effectiveness", estimate: 62.8, low: 39.6, high: 88.6, year: "2025", annotation: "median of 87", note: "Median of the 87 countries V-Dem classes as electoral or liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "Liberal democracies (31)", group: "Government effectiveness", estimate: 83.0, low: 65.5, high: 92.6, year: "2025", annotation: "median of 31", note: "Median of the 31 countries V-Dem classes as liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "Electoral democracies (56)", group: "Government effectiveness", estimate: 54.7, low: 36.6, high: 73.8, year: "2025", annotation: "median of 56", note: "Median of the 56 countries V-Dem classes as electoral democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "All autocracies (88)", group: "Government effectiveness", estimate: 40.0, low: 19.3, high: 62.0, year: "2025", annotation: "median of 88", note: "Median of the 88 countries V-Dem classes as electoral or closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "Electoral autocracies (54)", group: "Government effectiveness", estimate: 41.8, low: 27.8, high: 59.6, year: "2025", annotation: "median of 54", note: "Median of the 54 countries V-Dem classes as electoral autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "Closed autocracies (34)", group: "Government effectiveness", estimate: 34.9, low: 12.2, high: 70.1, year: "2025", annotation: "median of 34", note: "Median of the 34 countries V-Dem classes as closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [1, 4]}
    - {label: "Singapore", group: "Government effectiveness", estimate: 95.2, year: "2025", annotation: "1st of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "South Korea", group: "Government effectiveness", estimate: 83.1, year: "2025", annotation: "16th of 87 democracies", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "United States", group: "Government effectiveness", estimate: 76.7, year: "2025", annotation: "25th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "United Arab Emirates", group: "Government effectiveness", estimate: 75.4, year: "2025", annotation: "3rd of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Qatar", group: "Government effectiveness", estimate: 72.7, year: "2025", annotation: "4th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Saudi Arabia", group: "Government effectiveness", estimate: 67.5, year: "2025", annotation: "5th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "China", group: "Government effectiveness", estimate: 65.1, year: "2025", annotation: "6th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Vietnam", group: "Government effectiveness", estimate: 56.0, year: "2025", annotation: "19th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Jordan", group: "Government effectiveness", estimate: 54.6, year: "2025", annotation: "21st of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Turkey", group: "Government effectiveness", estimate: 52.9, year: "2025", annotation: "24th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "South Africa", group: "Government effectiveness", estimate: 51.9, year: "2025", annotation: "63rd of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Brazil", group: "Government effectiveness", estimate: 51.6, year: "2025", annotation: "65th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Egypt", group: "Government effectiveness", estimate: 50.2, year: "2025", annotation: "25th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Armenia", group: "Government effectiveness", estimate: 47.5, year: "2025", annotation: "73rd of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Russia", group: "Government effectiveness", estimate: 42.1, year: "2025", annotation: "40th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Pakistan", group: "Government effectiveness", estimate: 39.9, year: "2025", annotation: "45th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Iran", group: "Government effectiveness", estimate: 34.8, year: "2025", annotation: "58th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    - {label: "Iraq", group: "Government effectiveness", estimate: 31.5, year: "2025", annotation: "65th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 5]}
    # Control of corruption
    - {label: "All democracies (87)", group: "Control of corruption", estimate: 53.1, low: 32.7, high: 85.3, year: "2025", annotation: "median of 87", note: "Median of the 87 countries V-Dem classes as electoral or liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "Liberal democracies (31)", group: "Control of corruption", estimate: 75.6, low: 60.1, high: 87.9, year: "2025", annotation: "median of 31", note: "Median of the 31 countries V-Dem classes as liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "Electoral democracies (56)", group: "Control of corruption", estimate: 44.6, low: 29.2, high: 65.7, year: "2025", annotation: "median of 56", note: "Median of the 56 countries V-Dem classes as electoral democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "All autocracies (88)", group: "Control of corruption", estimate: 32.3, low: 17.0, high: 53.8, year: "2025", annotation: "median of 88", note: "Median of the 88 countries V-Dem classes as electoral or closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "Electoral autocracies (54)", group: "Control of corruption", estimate: 32.4, low: 19.8, high: 43.9, year: "2025", annotation: "median of 54", note: "Median of the 54 countries V-Dem classes as electoral autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "Closed autocracies (34)", group: "Control of corruption", estimate: 28.6, low: 14.8, high: 65.1, year: "2025", annotation: "median of 34", note: "Median of the 34 countries V-Dem classes as closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [2, 4]}
    - {label: "Singapore", group: "Control of corruption", estimate: 87.8, year: "2025", annotation: "1st of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "United Arab Emirates", group: "Control of corruption", estimate: 71.3, year: "2025", annotation: "3rd of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "South Korea", group: "Control of corruption", estimate: 66.7, year: "2025", annotation: "28th of 87 democracies", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Qatar", group: "Control of corruption", estimate: 65.8, year: "2025", annotation: "4th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "United States", group: "Control of corruption", estimate: 65.5, year: "2025", annotation: "30th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Saudi Arabia", group: "Control of corruption", estimate: 64.3, year: "2025", annotation: "5th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Jordan", group: "Control of corruption", estimate: 54.2, year: "2025", annotation: "8th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Armenia", group: "Control of corruption", estimate: 50.3, year: "2025", annotation: "50th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "China", group: "Control of corruption", estimate: 49.5, year: "2025", annotation: "11th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Vietnam", group: "Control of corruption", estimate: 45.9, year: "2025", annotation: "13th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "South Africa", group: "Control of corruption", estimate: 45.4, year: "2025", annotation: "57th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Brazil", group: "Control of corruption", estimate: 40.4, year: "2025", annotation: "70th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Turkey", group: "Control of corruption", estimate: 37.4, year: "2025", annotation: "29th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Egypt", group: "Control of corruption", estimate: 33.9, year: "2025", annotation: "38th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Russia", group: "Control of corruption", estimate: 28.2, year: "2025", annotation: "52nd of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Pakistan", group: "Control of corruption", estimate: 26.5, year: "2025", annotation: "57th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Iran", group: "Control of corruption", estimate: 25.0, year: "2025", annotation: "61st of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    - {label: "Iraq", group: "Control of corruption", estimate: 22.8, year: "2025", annotation: "64th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [2, 5]}
    # Regulatory quality
    - {label: "All democracies (87)", group: "Regulatory quality", estimate: 61.6, low: 44.4, high: 82.6, year: "2025", annotation: "median of 87", note: "Median of the 87 countries V-Dem classes as electoral or liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "Liberal democracies (31)", group: "Regulatory quality", estimate: 76.1, low: 62.4, high: 84.4, year: "2025", annotation: "median of 31", note: "Median of the 31 countries V-Dem classes as liberal democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "Electoral democracies (56)", group: "Regulatory quality", estimate: 54.5, low: 42.6, high: 69.8, year: "2025", annotation: "median of 56", note: "Median of the 56 countries V-Dem classes as electoral democracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "All autocracies (88)", group: "Regulatory quality", estimate: 43.0, low: 26.8, high: 62.1, year: "2025", annotation: "median of 88", note: "Median of the 88 countries V-Dem classes as electoral or closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "Electoral autocracies (54)", group: "Regulatory quality", estimate: 45.3, low: 33.3, high: 59.2, year: "2025", annotation: "median of 54", note: "Median of the 54 countries V-Dem classes as electoral autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "Closed autocracies (34)", group: "Regulatory quality", estimate: 40.3, low: 22.8, high: 72.7, year: "2025", annotation: "median of 34", note: "Median of the 34 countries V-Dem classes as closed autocracies. The line runs from the 10th to the 90th percentile, so about 8 in 10 of them score within it.", sources: [3, 4]}
    - {label: "Singapore", group: "Regulatory quality", estimate: 91.9, year: "2025", annotation: "1st of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "United Arab Emirates", group: "Regulatory quality", estimate: 75.7, year: "2025", annotation: "3rd of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "United States", group: "Regulatory quality", estimate: 72.8, year: "2025", annotation: "24th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "South Korea", group: "Regulatory quality", estimate: 72.8, year: "2025", annotation: "25th of 87 democracies", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Qatar", group: "Regulatory quality", estimate: 72.7, year: "2025", annotation: "5th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Saudi Arabia", group: "Regulatory quality", estimate: 67.0, year: "2025", annotation: "7th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Jordan", group: "Regulatory quality", estimate: 61.2, year: "2025", annotation: "10th of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Armenia", group: "Regulatory quality", estimate: 59.2, year: "2025", annotation: "48th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "South Africa", group: "Regulatory quality", estimate: 54.3, year: "2025", annotation: "59th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "China", group: "Regulatory quality", estimate: 53.6, year: "2025", annotation: "21st of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Vietnam", group: "Regulatory quality", estimate: 53.1, year: "2025", annotation: "22nd of 88 autocracies", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Turkey", group: "Regulatory quality", estimate: 52.5, year: "2025", annotation: "26th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Brazil", group: "Regulatory quality", estimate: 47.9, year: "2025", annotation: "74th of 87 democracies", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Egypt", group: "Regulatory quality", estimate: 47.6, year: "2025", annotation: "33rd of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Pakistan", group: "Regulatory quality", estimate: 39.7, year: "2025", annotation: "58th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Iraq", group: "Regulatory quality", estimate: 38.0, year: "2025", annotation: "62nd of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Russia", group: "Regulatory quality", estimate: 34.9, year: "2025", annotation: "66th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    - {label: "Iran", group: "Regulatory quality", estimate: 29.2, year: "2025", annotation: "78th of 88 autocracies", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [3, 5]}
    # Every autocracy: government effectiveness
    - {label: "Singapore", group: "Every autocracy: government effectiveness", estimate: 95.2, year: "2025", annotation: "best of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Hong Kong", group: "Every autocracy: government effectiveness", estimate: 83.8, year: "2025", annotation: "2nd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "United Arab Emirates", group: "Every autocracy: government effectiveness", estimate: 75.4, year: "2025", annotation: "3rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Qatar", group: "Every autocracy: government effectiveness", estimate: 72.7, year: "2025", annotation: "4th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Saudi Arabia", group: "Every autocracy: government effectiveness", estimate: 67.5, year: "2025", annotation: "5th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "China", group: "Every autocracy: government effectiveness", estimate: 65.1, year: "2025", annotation: "6th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "India", group: "Every autocracy: government effectiveness", estimate: 62.6, year: "2025", annotation: "7th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Albania", group: "Every autocracy: government effectiveness", estimate: 62.0, year: "2025", annotation: "8th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Hungary", group: "Every autocracy: government effectiveness", estimate: 62.0, year: "2025", annotation: "9th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bahrain", group: "Every autocracy: government effectiveness", estimate: 61.0, year: "2025", annotation: "10th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Oman", group: "Every autocracy: government effectiveness", estimate: 60.1, year: "2025", annotation: "11th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Rwanda", group: "Every autocracy: government effectiveness", estimate: 59.7, year: "2025", annotation: "12th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Georgia", group: "Every autocracy: government effectiveness", estimate: 59.5, year: "2025", annotation: "13th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Thailand", group: "Every autocracy: government effectiveness", estimate: 57.7, year: "2025", annotation: "14th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Kuwait", group: "Every autocracy: government effectiveness", estimate: 57.6, year: "2025", annotation: "15th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Indonesia", group: "Every autocracy: government effectiveness", estimate: 57.6, year: "2025", annotation: "16th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Philippines", group: "Every autocracy: government effectiveness", estimate: 56.3, year: "2025", annotation: "17th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Morocco", group: "Every autocracy: government effectiveness", estimate: 56.0, year: "2025", annotation: "18th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Vietnam", group: "Every autocracy: government effectiveness", estimate: 56.0, year: "2025", annotation: "19th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Azerbaijan", group: "Every autocracy: government effectiveness", estimate: 54.9, year: "2025", annotation: "20th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Jordan", group: "Every autocracy: government effectiveness", estimate: 54.6, year: "2025", annotation: "21st of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Kazakhstan", group: "Every autocracy: government effectiveness", estimate: 54.5, year: "2025", annotation: "22nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Serbia", group: "Every autocracy: government effectiveness", estimate: 53.0, year: "2025", annotation: "23rd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Turkey", group: "Every autocracy: government effectiveness", estimate: 52.9, year: "2025", annotation: "24th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Egypt", group: "Every autocracy: government effectiveness", estimate: 50.2, year: "2025", annotation: "25th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Benin", group: "Every autocracy: government effectiveness", estimate: 48.9, year: "2025", annotation: "26th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mexico", group: "Every autocracy: government effectiveness", estimate: 48.6, year: "2025", annotation: "27th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Algeria", group: "Every autocracy: government effectiveness", estimate: 48.4, year: "2025", annotation: "28th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Uzbekistan", group: "Every autocracy: government effectiveness", estimate: 48.3, year: "2025", annotation: "29th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "El Salvador", group: "Every autocracy: government effectiveness", estimate: 47.5, year: "2025", annotation: "30th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cote d'Ivoire", group: "Every autocracy: government effectiveness", estimate: 47.1, year: "2025", annotation: "31st of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Tanzania", group: "Every autocracy: government effectiveness", estimate: 47.1, year: "2025", annotation: "32nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Tunisia", group: "Every autocracy: government effectiveness", estimate: 46.5, year: "2025", annotation: "33rd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Uganda", group: "Every autocracy: government effectiveness", estimate: 46.0, year: "2025", annotation: "34th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Zambia", group: "Every autocracy: government effectiveness", estimate: 44.4, year: "2025", annotation: "35th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cuba", group: "Every autocracy: government effectiveness", estimate: 44.2, year: "2025", annotation: "36th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cambodia", group: "Every autocracy: government effectiveness", estimate: 44.1, year: "2025", annotation: "37th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bangladesh", group: "Every autocracy: government effectiveness", estimate: 43.2, year: "2025", annotation: "38th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bosnia and Herzegovina", group: "Every autocracy: government effectiveness", estimate: 42.6, year: "2025", annotation: "39th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Russia", group: "Every autocracy: government effectiveness", estimate: 42.1, year: "2025", annotation: "40th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Djibouti", group: "Every autocracy: government effectiveness", estimate: 41.5, year: "2025", annotation: "41st of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Gabon", group: "Every autocracy: government effectiveness", estimate: 41.1, year: "2025", annotation: "42nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Laos", group: "Every autocracy: government effectiveness", estimate: 40.2, year: "2025", annotation: "43rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Ukraine", group: "Every autocracy: government effectiveness", estimate: 40.1, year: "2025", annotation: "44th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Pakistan", group: "Every autocracy: government effectiveness", estimate: 39.9, year: "2025", annotation: "45th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Ethiopia", group: "Every autocracy: government effectiveness", estimate: 39.7, year: "2025", annotation: "46th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Tajikistan", group: "Every autocracy: government effectiveness", estimate: 38.3, year: "2025", annotation: "47th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Angola", group: "Every autocracy: government effectiveness", estimate: 37.8, year: "2025", annotation: "48th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Papua New Guinea", group: "Every autocracy: government effectiveness", estimate: 37.8, year: "2025", annotation: "49th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mauritania", group: "Every autocracy: government effectiveness", estimate: 36.9, year: "2025", annotation: "50th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Burkina Faso", group: "Every autocracy: government effectiveness", estimate: 36.2, year: "2025", annotation: "51st of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cameroon", group: "Every autocracy: government effectiveness", estimate: 36.1, year: "2025", annotation: "52nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Belarus", group: "Every autocracy: government effectiveness", estimate: 36.0, year: "2025", annotation: "53rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mozambique", group: "Every autocracy: government effectiveness", estimate: 35.8, year: "2025", annotation: "54th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Togo", group: "Every autocracy: government effectiveness", estimate: 35.2, year: "2025", annotation: "55th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Eswatini", group: "Every autocracy: government effectiveness", estimate: 35.2, year: "2025", annotation: "56th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Kyrgyzstan", group: "Every autocracy: government effectiveness", estimate: 34.9, year: "2025", annotation: "57th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Iran", group: "Every autocracy: government effectiveness", estimate: 34.8, year: "2025", annotation: "58th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Niger", group: "Every autocracy: government effectiveness", estimate: 34.6, year: "2025", annotation: "59th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Madagascar", group: "Every autocracy: government effectiveness", estimate: 34.5, year: "2025", annotation: "60th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Zimbabwe", group: "Every autocracy: government effectiveness", estimate: 34.2, year: "2025", annotation: "61st of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Nicaragua", group: "Every autocracy: government effectiveness", estimate: 34.0, year: "2025", annotation: "62nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Guinea", group: "Every autocracy: government effectiveness", estimate: 33.9, year: "2025", annotation: "63rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Sierra Leone", group: "Every autocracy: government effectiveness", estimate: 33.3, year: "2025", annotation: "64th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Iraq", group: "Every autocracy: government effectiveness", estimate: 31.5, year: "2025", annotation: "65th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Chad", group: "Every autocracy: government effectiveness", estimate: 30.8, year: "2025", annotation: "66th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Lebanon", group: "Every autocracy: government effectiveness", estimate: 29.9, year: "2025", annotation: "67th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Comoros", group: "Every autocracy: government effectiveness", estimate: 28.9, year: "2025", annotation: "68th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Turkmenistan", group: "Every autocracy: government effectiveness", estimate: 28.7, year: "2025", annotation: "69th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Congo", group: "Every autocracy: government effectiveness", estimate: 28.4, year: "2025", annotation: "70th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Equatorial Guinea", group: "Every autocracy: government effectiveness", estimate: 27.3, year: "2025", annotation: "71st of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Burundi", group: "Every autocracy: government effectiveness", estimate: 26.7, year: "2025", annotation: "72nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "North Korea", group: "Every autocracy: government effectiveness", estimate: 25.2, year: "2025", annotation: "73rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mali", group: "Every autocracy: government effectiveness", estimate: 24.3, year: "2025", annotation: "74th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Venezuela", group: "Every autocracy: government effectiveness", estimate: 23.8, year: "2025", annotation: "75th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Guinea-Bissau", group: "Every autocracy: government effectiveness", estimate: 22.2, year: "2025", annotation: "76th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Libya", group: "Every autocracy: government effectiveness", estimate: 21.9, year: "2025", annotation: "77th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Eritrea", group: "Every autocracy: government effectiveness", estimate: 21.1, year: "2025", annotation: "78th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Syria", group: "Every autocracy: government effectiveness", estimate: 19.9, year: "2025", annotation: "79th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Central African Republic", group: "Every autocracy: government effectiveness", estimate: 19.3, year: "2025", annotation: "80th of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Myanmar", group: "Every autocracy: government effectiveness", estimate: 19.2, year: "2025", annotation: "81st of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Democratic Republic of Congo", group: "Every autocracy: government effectiveness", estimate: 18.1, year: "2025", annotation: "82nd of 88", note: "Electoral autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Yemen", group: "Every autocracy: government effectiveness", estimate: 14.0, year: "2025", annotation: "83rd of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Somalia", group: "Every autocracy: government effectiveness", estimate: 13.3, year: "2025", annotation: "84th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Sudan", group: "Every autocracy: government effectiveness", estimate: 12.4, year: "2025", annotation: "85th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Afghanistan", group: "Every autocracy: government effectiveness", estimate: 12.0, year: "2025", annotation: "86th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Haiti", group: "Every autocracy: government effectiveness", estimate: 10.6, year: "2025", annotation: "87th of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "South Sudan", group: "Every autocracy: government effectiveness", estimate: 6.3, year: "2025", annotation: "worst of 88", note: "Closed autocracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    # Every democracy: government effectiveness
    - {label: "Japan", group: "Every democracy: government effectiveness", estimate: 94.1, year: "2025", annotation: "best of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Luxembourg", group: "Every democracy: government effectiveness", estimate: 92.8, year: "2025", annotation: "2nd of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Switzerland", group: "Every democracy: government effectiveness", estimate: 92.6, year: "2025", annotation: "3rd of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Denmark", group: "Every democracy: government effectiveness", estimate: 92.4, year: "2025", annotation: "4th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Finland", group: "Every democracy: government effectiveness", estimate: 92.1, year: "2025", annotation: "5th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "New Zealand", group: "Every democracy: government effectiveness", estimate: 90.7, year: "2025", annotation: "6th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Norway", group: "Every democracy: government effectiveness", estimate: 90.0, year: "2025", annotation: "7th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Sweden", group: "Every democracy: government effectiveness", estimate: 89.5, year: "2025", annotation: "8th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Canada", group: "Every democracy: government effectiveness", estimate: 88.3, year: "2025", annotation: "9th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Australia", group: "Every democracy: government effectiveness", estimate: 88.2, year: "2025", annotation: "10th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Netherlands", group: "Every democracy: government effectiveness", estimate: 88.0, year: "2025", annotation: "11th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Ireland", group: "Every democracy: government effectiveness", estimate: 85.7, year: "2025", annotation: "12th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Iceland", group: "Every democracy: government effectiveness", estimate: 84.0, year: "2025", annotation: "13th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Austria", group: "Every democracy: government effectiveness", estimate: 83.9, year: "2025", annotation: "14th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Taiwan", group: "Every democracy: government effectiveness", estimate: 83.3, year: "2025", annotation: "15th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "South Korea", group: "Every democracy: government effectiveness", estimate: 83.1, year: "2025", annotation: "16th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Estonia", group: "Every democracy: government effectiveness", estimate: 83.0, year: "2025", annotation: "17th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Germany", group: "Every democracy: government effectiveness", estimate: 82.8, year: "2025", annotation: "18th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Belgium", group: "Every democracy: government effectiveness", estimate: 79.3, year: "2025", annotation: "19th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Lithuania", group: "Every democracy: government effectiveness", estimate: 77.8, year: "2025", annotation: "20th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Czechia", group: "Every democracy: government effectiveness", estimate: 77.8, year: "2025", annotation: "21st of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "United Kingdom", group: "Every democracy: government effectiveness", estimate: 77.6, year: "2025", annotation: "22nd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "France", group: "Every democracy: government effectiveness", estimate: 77.1, year: "2025", annotation: "23rd of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Israel", group: "Every democracy: government effectiveness", estimate: 76.7, year: "2025", annotation: "24th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "United States", group: "Every democracy: government effectiveness", estimate: 76.7, year: "2025", annotation: "25th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Spain", group: "Every democracy: government effectiveness", estimate: 75.5, year: "2025", annotation: "26th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Slovenia", group: "Every democracy: government effectiveness", estimate: 74.9, year: "2025", annotation: "27th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Chile", group: "Every democracy: government effectiveness", estimate: 73.7, year: "2025", annotation: "28th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Portugal", group: "Every democracy: government effectiveness", estimate: 73.3, year: "2025", annotation: "29th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Malaysia", group: "Every democracy: government effectiveness", estimate: 71.9, year: "2025", annotation: "30th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Italy", group: "Every democracy: government effectiveness", estimate: 71.3, year: "2025", annotation: "31st of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Uruguay", group: "Every democracy: government effectiveness", estimate: 70.0, year: "2025", annotation: "32nd of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mauritius", group: "Every democracy: government effectiveness", estimate: 69.9, year: "2025", annotation: "33rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cyprus", group: "Every democracy: government effectiveness", estimate: 69.4, year: "2025", annotation: "34th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Latvia", group: "Every democracy: government effectiveness", estimate: 69.3, year: "2025", annotation: "35th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Poland", group: "Every democracy: government effectiveness", estimate: 68.6, year: "2025", annotation: "36th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Croatia", group: "Every democracy: government effectiveness", estimate: 68.1, year: "2025", annotation: "37th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Seychelles", group: "Every democracy: government effectiveness", estimate: 68.0, year: "2025", annotation: "38th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Malta", group: "Every democracy: government effectiveness", estimate: 68.0, year: "2025", annotation: "39th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bhutan", group: "Every democracy: government effectiveness", estimate: 66.8, year: "2025", annotation: "40th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Barbados", group: "Every democracy: government effectiveness", estimate: 64.9, year: "2025", annotation: "41st of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Slovakia", group: "Every democracy: government effectiveness", estimate: 64.3, year: "2025", annotation: "42nd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Fiji", group: "Every democracy: government effectiveness", estimate: 63.2, year: "2025", annotation: "43rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Cape Verde", group: "Every democracy: government effectiveness", estimate: 62.8, year: "2025", annotation: "44th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Montenegro", group: "Every democracy: government effectiveness", estimate: 62.0, year: "2025", annotation: "45th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Botswana", group: "Every democracy: government effectiveness", estimate: 61.2, year: "2025", annotation: "46th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Costa Rica", group: "Every democracy: government effectiveness", estimate: 60.8, year: "2025", annotation: "47th of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Romania", group: "Every democracy: government effectiveness", estimate: 59.9, year: "2025", annotation: "48th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Greece", group: "Every democracy: government effectiveness", estimate: 58.9, year: "2025", annotation: "49th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Argentina", group: "Every democracy: government effectiveness", estimate: 58.0, year: "2025", annotation: "50th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Senegal", group: "Every democracy: government effectiveness", estimate: 57.5, year: "2025", annotation: "51st of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Trinidad and Tobago", group: "Every democracy: government effectiveness", estimate: 57.1, year: "2025", annotation: "52nd of 87", note: "Liberal democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Panama", group: "Every democracy: government effectiveness", estimate: 56.8, year: "2025", annotation: "53rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Moldova", group: "Every democracy: government effectiveness", estimate: 56.7, year: "2025", annotation: "54th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "North Macedonia", group: "Every democracy: government effectiveness", estimate: 56.4, year: "2025", annotation: "55th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Jamaica", group: "Every democracy: government effectiveness", estimate: 56.2, year: "2025", annotation: "56th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Guyana", group: "Every democracy: government effectiveness", estimate: 55.4, year: "2025", annotation: "57th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Ghana", group: "Every democracy: government effectiveness", estimate: 55.1, year: "2025", annotation: "58th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bulgaria", group: "Every democracy: government effectiveness", estimate: 54.9, year: "2025", annotation: "59th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Namibia", group: "Every democracy: government effectiveness", estimate: 54.4, year: "2025", annotation: "60th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Dominican Republic", group: "Every democracy: government effectiveness", estimate: 53.2, year: "2025", annotation: "61st of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Suriname", group: "Every democracy: government effectiveness", estimate: 52.1, year: "2025", annotation: "62nd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "South Africa", group: "Every democracy: government effectiveness", estimate: 51.9, year: "2025", annotation: "63rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Ecuador", group: "Every democracy: government effectiveness", estimate: 51.7, year: "2025", annotation: "64th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Brazil", group: "Every democracy: government effectiveness", estimate: 51.6, year: "2025", annotation: "65th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Kenya", group: "Every democracy: government effectiveness", estimate: 50.5, year: "2025", annotation: "66th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Colombia", group: "Every democracy: government effectiveness", estimate: 50.4, year: "2025", annotation: "67th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Kosovo", group: "Every democracy: government effectiveness", estimate: 49.9, year: "2025", annotation: "68th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Sri Lanka", group: "Every democracy: government effectiveness", estimate: 49.7, year: "2025", annotation: "69th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Peru", group: "Every democracy: government effectiveness", estimate: 49.4, year: "2025", annotation: "70th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Mongolia", group: "Every democracy: government effectiveness", estimate: 48.1, year: "2025", annotation: "71st of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Paraguay", group: "Every democracy: government effectiveness", estimate: 47.7, year: "2025", annotation: "72nd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Armenia", group: "Every democracy: government effectiveness", estimate: 47.5, year: "2025", annotation: "73rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Maldives", group: "Every democracy: government effectiveness", estimate: 47.4, year: "2025", annotation: "74th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Gambia", group: "Every democracy: government effectiveness", estimate: 43.5, year: "2025", annotation: "75th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "East Timor", group: "Every democracy: government effectiveness", estimate: 41.3, year: "2025", annotation: "76th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Honduras", group: "Every democracy: government effectiveness", estimate: 40.4, year: "2025", annotation: "77th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Malawi", group: "Every democracy: government effectiveness", estimate: 40.0, year: "2025", annotation: "78th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Bolivia", group: "Every democracy: government effectiveness", estimate: 39.7, year: "2025", annotation: "79th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Lesotho", group: "Every democracy: government effectiveness", estimate: 39.2, year: "2025", annotation: "80th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Vanuatu", group: "Every democracy: government effectiveness", estimate: 37.0, year: "2025", annotation: "81st of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Sao Tome and Principe", group: "Every democracy: government effectiveness", estimate: 36.7, year: "2025", annotation: "82nd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Nepal", group: "Every democracy: government effectiveness", estimate: 36.6, year: "2025", annotation: "83rd of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Guatemala", group: "Every democracy: government effectiveness", estimate: 36.5, year: "2025", annotation: "84th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Solomon Islands", group: "Every democracy: government effectiveness", estimate: 35.0, year: "2025", annotation: "85th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Nigeria", group: "Every democracy: government effectiveness", estimate: 33.6, year: "2025", annotation: "86th of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
    - {label: "Liberia", group: "Every democracy: government effectiveness", estimate: 28.4, year: "2025", annotation: "worst of 87", note: "Electoral democracy, as V-Dem classes it in 2025.", sources: [1, 4]}
observationMarks:
  iran-low-even-among-autocracies: {rows: ["Iran", "All autocracies (88)", "Saudi Arabia", "United Arab Emirates", "Qatar", "Jordan", "China", "Vietnam"]}
  democracies-better-on-average: {rows: ["All democracies (87)", "Liberal democracies (31)", "Electoral democracies (56)", "All autocracies (88)", "Electoral autocracies (54)", "Closed autocracies (34)"]}
  some-autocracies-beat-democracies: {rows: ["All democracies (87)", "Singapore", "United Arab Emirates", "Qatar", "Saudi Arabia", "China", "Brazil", "South Africa"]}
  iran-best-in-2016-17: {rows: ["Iran"]}
  scores-are-perceptions: {whole: true}
---
## Observations {#governance-by-regime-type--observations-governance-by-regime-type}

### Iran ranks 58th of 88 autocracies on government effectiveness, far below its Gulf neighbours and China {#governance-by-regime-type--iran-low-even-among-autocracies}

Iran scores below the median autocracy, and below the median electoral autocracy, the type V-Dem puts it in. Saudi Arabia, the UAE, Qatar, Jordan, China and Vietnam all score well above it; of the countries named, only Iraq scores lower. [1](#source-governance-by-regime-type-1) [5](#source-governance-by-regime-type-5) It is 61st on control of corruption and 78th on regulatory quality (pick them under Show). [2](#source-governance-by-regime-type-2) [3](#source-governance-by-regime-type-3)

### On average, democracies are governed better than autocracies {#governance-by-regime-type--democracies-better-on-average}

On all three measures the medians fall in step, from liberal democracies to electoral democracies, electoral autocracies and closed autocracies. [1](#source-governance-by-regime-type-1) [4](#source-governance-by-regime-type-4) The spread within each type is wide, and the chart does not allow for income, oil or history, any of which could explain part of the gap.

### Six of 88 autocracies beat the median democracy, among them three Gulf states and China {#governance-by-regime-type--some-autocracies-beat-democracies}

Singapore, Hong Kong, the UAE, Qatar, Saudi Arabia and China score above the median democracy on government effectiveness; ten autocracies do on control of corruption. [1](#source-governance-by-regime-type-1) [2](#source-governance-by-regime-type-2) [4](#source-governance-by-regime-type-4) Ten of the 87 democracies, Nigeria and Bolivia among them, score below the median autocracy. Pick "Every autocracy" or "Every democracy" to see them all.

## Subtleties {#governance-by-regime-type--subtleties-governance-by-regime-type}

### Iran's own score was highest in 2016–17, and is now its lowest since 1996 {#governance-by-regime-type--iran-best-in-2016-17}

Iran's government effectiveness rose from 40.0 in 2013 to 47.4 in 2017, around the nuclear deal, which took effect in January 2016. It fell after the US left the deal in May 2018, to 34.8 in 2025. [1](#source-governance-by-regime-type-1) [7](#source-governance-by-regime-type-7) [8](#source-governance-by-regime-type-8) The timing fits, but does not show that the deal caused either change.

### The scores rate how a government is seen, and each has a margin of error {#governance-by-regime-type--scores-are-perceptions}

They combine 35 surveys and expert ratings of how well a government works, not measured outcomes such as health or schooling. The World Bank gives each score a 90% margin of error, so a rank is approximate: countries scoring close to Iran may not truly differ from it. [6](#source-governance-by-regime-type-6)

## More {#governance-by-regime-type--more-governance-by-regime-type}

Covers the World Bank's 2025 scores, released in September 2026, and V-Dem's classification of each country in 2025. The chart compares countries at one time; Iran's own scores from 1996 to 2025 are in the World Bank's data, and the Subtleties above give the main turns.
