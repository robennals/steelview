# Is a stable, more popular government realistic for Iran? (research, 2026-12-28)

For the "Stand with Iranians" viewpoint (`viewpoints/regime-change.md`). The editor asked for evidence that a better government is realistic for Iran specifically: whether similar countries have more popular governments and higher living standards, and whether Iran's society and institutions are the kind in which a stable republic can last.

This builds on [`research-2026-12-28-how-regimes-fell.md`](research-2026-12-28-how-regimes-fell.md), which covers how dictatorships end. That ground is not redone here.

**Where the files are.** Raw downloads are under `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/downloads-dr/<host>/`. The scripts are in `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/scripts-dr/`:

- `indicators.py` builds both comparison tables;
- `threshold.py` counts democratic breakdowns by income;
- `iran_extra.py` gives Iran's university enrolment history and V-Dem trends.

Their outputs are saved as `downloads-dr/derived-*.md` and `derived-breakdowns-by-income.txt`.

**Status labels.** **read** means I saw the figure or sentence in the fetched copy. ***unverified*** means it is second-hand: a search snippet, a source quoting another source, or Wikipedia.

## 1. Summary

- **On society, Iran looks like countries that became lasting democracies. It is often ahead of them.**
  - **Income.** Iran's income per head today is $18,473 on the Maddison long-run scale (2011 dollars, 2022). That is above South Korea in 1987 ($10,865), Spain in 1977 ($13,335), Chile in 1990 ($10,203) and Poland in 1989 ($9,060). Of the successful cases checked, only Taiwan in 1996 was richer ($22,390).
  - **Schooling and cities.** Iranian adults average 9.8 years of school (2020), against 9.5 for South Korea in 1985 and 6.2 for Spain in 1975. 75–76% of Iranians live in cities.
  - **Literacy, university and family size.**
    - Adult literacy is 89% (2023).
    - Gross university enrolment is 59% (2022), up from 4% in 1975.
    - Women enrol in university at the same rate as men (gender parity index 1.01 in 2022; it peaked at 1.15 in 2008).
    - The fertility rate is 1.7 children per woman (2023), and 85% of people use the internet (2024).
  - **Income and survival.** In Przeworski and Limongi's study of 1950–90, no democracy fell once it was richer than Argentina in 1975. On the Maddison scale, Argentina in 1975 stood at $12,946, so Iran is above that line.
    - **My count since 1951:** democracies richer than Iran is today broke down in 4 of 1,490 country-years, or 0.27% a year. The four were Hungary 2018, Mauritius 2023, Libya 2014 and Turkey 2013.
- **The predictors that count against Iran are oil, its neighbours, and how the regime is likely to end.**
  - **Oil.** Oil rents were 18.3% of Iran's GDP in 2021, and fuel was 68% of its goods exports in 2023. None of the successful transitions in the table had oil rents above 5% of GDP.
    - Ross (UCLA): "no country with high levels of oil and gas income has successfully become democratic since 1960."
    - Diamond (2010): "Not a single one of the 23 countries that derive most of their export earnings from oil and gas is a democracy today."
  - **Neighbours.** Only 1 of Iran's 13 land and sea neighbours is a democracy on V-Dem's 2025 coding: Armenia.
  - **How regimes end.** The prior research found that regimes ended by force rarely become democracies (GWF: "fewer than one in five"). Iran's regime type is also the most durable kind.
  - **The middle class has shrunk.** Iran's middle class has been shrinking since 2012. One study estimates that sanctions cost it 20–28 percentage points of the population by 2019.
- **Iran has a real democratic history, but its experiments were cut short.**
  - **Before 1979.** Iran had a constitution and an elected parliament in 1906; the Shah shelled that parliament in 1908 with Russian and British support. Mosaddegh was removed by the 1953 coup.
  - **Since 1979.** Iranians have used the limited choice they were given:
    - 80% turnout in 1997, which elected Khatami;
    - 85% in 2009, followed by mass protests over the disputed result;
    - 73% in 2013, which elected Rouhani.
  - **Never near democracy.** Even at the reformist peak, V-Dem's score for Iran reached only 0.23 (1999), against Armenia's 0.61 today.
  - **Civil society.** BTI 2026: Iran "has a long history of civil society activism". But repression has "prevented the emergence of truly independent nationwide movements".
- **No culturally close neighbour is clearly doing better on both freedom and living standards, except small, Christian Armenia.**
  - **Armenia.** V-Dem 0.61; Freedom House 54 out of 100, against Iran's 10. Its HDI is 0.811 against Iran's 0.804. Its income is $21,153 against Iran's $16,834 (World Bank, 2025).
  - **Turkey.** Turkey is more than twice as rich ($37,301) and freer (Freedom House 32 against 10). But V-Dem now codes it an electoral autocracy.
  - **Muslim-majority countries further away.** Malaysia (Freedom House 53, V-Dem 0.50) and Indonesia (56, 0.46) do better than Iran on freedom. Malaysia is also much richer.
  - **Tunisia.** It was the Arab Spring's success, then fell back from 0.77 (2012) to 0.40 (2025).
  - **Iraq.** Its elections are more open than Iran's (V-Dem 0.37, Freedom House 31). But it is poorer, and its HDI is lower (0.696).
- **Credible analysts expect military-led rule, not democracy, if the Islamic Republic falls.**
  - **Ostovar (Foreign Affairs, March 2026):** "Iran's most likely future is thus a military-controlled authoritarian state with a theocratic figurehead."
  - **Sadjadpour (Carnegie, Nov 2025):** "Iranian society is ripe for representative government, but authoritarian transitions are rarely popularity contests; they are more often coercive competitions."
  - **Quincy Institute (April 2026) and AFPC (Sept 2025).** Both centre their scenarios on the Revolutionary Guards. AFPC's three futures do not include democracy at all.
- **Verdict (detail in §7).** The evidence supports "Iranian society has what lasting democracies have had", but not "a democracy would follow if the regime fell".
  - **Wording.** The strongest honest line is roughly: *"Iran's people are as educated, urban and well-off as South Koreans or Spaniards were when they won democracies that lasted. What stands in their way is the regime, not the society."*
  - **Concession it needs:** *"But oil money, a region of autocracies and the Revolutionary Guards make the transition itself hard, and analysts think rule by the Guards is likelier than democracy if the regime falls."*
  - **Fit with the viewpoint.** This supports the viewpoint's existing line that change must come from Iranians. It argues against any claim that toppling the regime would deliver a democracy.

## 2. What predicts democracies lasting (the literature)

| Predictor | Finding | Source | Status |
|---|---|---|---|
| **Income per head** | Abstract: "the level of economic development does not affect the probability of transitions to democracy but that affluence does make democratic regimes more stable … modernization need not generate democracy but democracies survive in countries that are modern." | Przeworski & Limongi, "Modernization: Theories and Facts", *World Politics* 49(2), 1997. https://doi.org/10.1353/wp.1997.0004 (abstract via OpenAlex: `downloads-dr/api.openalex.org/10.1353_wp.1997.0004.json`) | abstract **read** |
| Income threshold | Quoted by Bernhard, Nordstrom & Reenock (*Journal of Politics* 63(3), Aug 2001, p. 775–803): Przeworski and Limongi conclude that "once established, democracies are likely to die in poor countries and certain to survive in wealthy ones" (1997, 167). "They base this on the finding that democracies with a GNP per capita of less than $1,000 had an expected lifetime of eight years, those between $1,001 and $2,000, 18 years, and those above $6,055 were found to be essentially impregnable". The dollars are 1985 PPP; $6,055 is Argentina in 1975. | https://myweb.fsu.edu/creenock/Research/jop%202001.pdf (`downloads-dr/myweb.fsu.edu/reenock-2001.pdf`) | **read** in the 2001 paper; the original 1996/1997 wording is ***unverified***. A search snippet gives the 1996 *Journal of Democracy* version as "8.5 years … 16 years … 33 years … 100 years … Above $6,000 … impregnable". Not seen in the original, because Project MUSE is paywalled. |
| Income: the other side | Boix & Stokes: "economic development increases the probability that a country will undergo a transition to democracy … some countries that developed but remained dictatorships would … be expected to democratize in as few as three years after achieving a per capita income of $12,000". Acemoglu, Johnson, Robinson & Yared: "including country fixed effects removes the statistical association between income per capita and various measures of democracy". | Boix & Stokes, "Endogenous Democratization", *World Politics* 2003, https://doi.org/10.1353/wp.2003.0019 ; Acemoglu et al., "Income and Democracy", *AER* 98(3), 2008, https://doi.org/10.1257/aer.98.3.808 | abstracts **read** (OpenAlex) |
| **Consolidation** | Svolik: "the level of economic development, type of democratic executive, and type of authoritarian past determine whether a democracy consolidates, but have no effect on the timing of reversals in democracies that are not consolidated. That risk is only associated with economic recessions." | Svolik, "Authoritarian Reversals and Democratic Consolidation", *APSR*, May 2008. https://doi.org/10.1017/S0003055408080143 | abstract **read** |
| **Education** | "Across countries, education and democracy are highly correlated. … As education raises the benefits of civic participation, it raises the support for more democratic regimes relative to dictatorships. This increases the likelihood of democratic revolutions against dictatorships, and reduces that of successful anti-democratic coups." | Glaeser, Ponzetto & Shleifer, "Why Does Democracy Need Education?", NBER Working Paper 12128, April 2006. https://www.nber.org/papers/w12128 | **read** |
| **Oil** | Ross 2001 abstract: "oil exports are strongly associated with authoritarian rule; that this effect is not limited to the Middle East". | *World Politics* 53(3), April 2001. https://doi.org/10.1353/wp.2001.0011 | abstract **read** |
| Oil (later review) | "no country with high levels of oil and gas income has successfully become democratic since 1960." Also: "oil's most robust effect is to help prevent autocratic regimes from democratizing." And: a meta-analysis of "29 studies and 246 empirical estimates, concluded that oil had a negative, nontrivial, and robust effect on democracy (Ahmadov 2013)." Ross also says the effect on existing democracies "is more ambiguous". | Ross, "The Politics of the Resource Curse: A Review", *Oxford Handbook of the Politics of Development* (eScholarship, UCLA, 2013). https://escholarship.org/uc/item/9cm6h1rk | **read** (`downloads-dr/escholarship.org/`) |
| Oil (Diamond) | "Not a single one of the 23 countries that derive most of their export earnings from oil and gas is a democracy today." | Diamond, "Why Are There No Arab Democracies?", *Journal of Democracy* 21(1), January 2010. https://www.journalofdemocracy.org/wp-content/uploads/2012/02/Diamond-21-1.pdf | **read** |
| **Islam vs Arab world** | Stepan & Robertson (2003) compared "the 16 Muslim-majority countries that are predominantly Arab with 29 other Muslim-majority countries". Among the latter they find several "(including Albania, Bangladesh, Malaysia, Senegal, and Turkey) with significant records of extending reasonably democratic political rights to their citizens". They also find "numerous 'electoral overachievers' among the Muslim-majority states that are not predominantly Arab, and none among the Arab states." Iran is non-Arab. | As described by Diamond 2010 (above); original abstract: https://doi.org/10.1353/jod.2003.0064 | **read** via Diamond and the abstract |
| **Middle class** | Milani (Hoover, 2003): "the middle classes are the most reliable champions and guardians of democracy" (as "an accepted adage of political theory"). Asadzade (*Journal of Democracy*, Sept 2022): "the middle class has historically been the main engine of political change in modern Iranian history. It played a central role in the 1906 Constitutional Revolution, the 1951 Oil Nationalization Movement, the 1979 Revolution, the 2009 Green Uprising, and the 2013 election of Rouhani." | https://www.hoover.org/research/can-iran-become-democracy ; https://www.belfercenter.org/publication/iran-erupts | **read** |
| **How regimes end, civil society, neighbours** | See the prior file: GWF 2014; Kadivar 2018 (democracies born of long unarmed mobilisation last longer); Celestino & Gleditsch 2013 (with no democratic neighbours a new autocracy is about as likely). | `research-2026-12-28-how-regimes-fell.md` §2 | **read** there |

**My calculation: income and breakdown, using V-Dem regime types and Maddison GDP.** This uses OWID's `political-regime.csv` and `gdp-per-capita-maddison-project-database.csv`, with `threshold.py`. A "breakdown" is a country-year coded electoral or liberal democracy the year before and an autocracy this year, 1951–2025.

| GDP per head in the prior year (Maddison, 2011 $) | Breakdowns / democracy-years | Annual rate | Young democracies (≤10 years old) |
|---|---|---|---|
| under 3,000 | 25 / 430 | 5.81% | 19 / 272 (6.99%) |
| 3,000–6,000 | 16 / 336 | 4.76% | 9 / 205 (4.39%) |
| 6,000–12,946 | 20 / 1,053 | 1.90% | 14 / 419 (3.34%) |
| 12,946 (Argentina 1975) – 18,473 (Iran 2022) | 4 / 613 | 0.65% | 3 / 100 (3.00%) |
| above 18,473 (richer than Iran now) | 4 / 1,490 | 0.27% | 1 / 42 (2.38%) |

- **Above Iran's income:** Hungary 2018, Mauritius 2023, Libya 2014 and Turkey 2013.
- **Between Argentina 1975 and Iran:** Mexico 2024, Montenegro 2013, Estonia 1992 (probably a coding artefact), Georgia 2024, Venezuela 2002, Mongolia 2024 and Argentina 1976.
- **Caveats:**
  - Breakdowns at high incomes are more common since 2010 than in Przeworski's 1950–90 sample.
  - Very few democracies were *born* as rich as Iran is: only 42 young-democracy years.
  - The one young democracy above Iran's income that broke down was oil-rich Libya.

## 3. Where Iran sits on the predictors, against countries when they democratised

Sources, all **read** as raw downloads:

- **Our World in Data grapher CSVs**, at https://ourworldindata.org/grapher/<slug>.csv:
  - `gdp-per-capita-maddison-project-database`: Bolt & van Zanden, Maddison Project Database 2023, 2011 international dollars;
  - `cross-country-literacy-rates`;
  - `mean-years-of-schooling-long-run`: Barro–Lee / Lee–Lee;
  - `urbanization-last-500-years`;
  - `children-per-woman-un`;
  - `electoral-democracy-index`: V-Dem v16.
- **World Bank API** (`api.worldbank.org/v2`), saved in `downloads-dr/wb/`:
  - `NY.GDP.PETR.RT.ZS`, oil rents as % of GDP;
  - `SE.TER.ENRR`, gross tertiary enrolment.

The year each figure is for is in brackets.

| Case | GDP per head (Maddison) | Literacy % | Years of school | University enrolment (gross %) | Urban % | Oil rents % GDP | Fertility | V-Dem then | V-Dem 10 years on |
|---|---|---|---|---|---|---|---|---|---|
| Spain 1977 | 13,335 | 93 (1981) | 6.2 (1975) | 21 | 71 | 0.0 | 2.7 | 0.40 | 0.89 |
| Portugal 1976 | 10,861 | 79 (1981) | 4.3 (1975) | 11 | 41 | 0.0 | 2.8 | 0.51 | 0.86 |
| Greece 1975 | 12,309 | – | 7.2 | 17 | 55 | 0.0 | 2.4 | 0.74 | 0.86 |
| Brazil 1985 | 7,862 | 75 (1980) | 4.1 | – | 71 | 1.8 | 3.5 | 0.39 | 0.85 |
| South Korea 1987 | 10,865 | – | 9.5 (1985) | – | 69 | 0.0 | 1.6 | 0.38 | 0.74 |
| Philippines 1986 | 3,161 | 83 (1980) | 6.6 (1985) | 22 | 45 | 0.1 | 4.6 | 0.23 | 0.56 |
| Poland 1989 | 9,060 | – | 8.7 (1985) | 20 | 61 | – | 2.1 | 0.38 | 0.88 |
| Chile 1990 | 10,203 | 91 (1982) | 8.6 | – | 83 | 0.4 | 2.6 | 0.72 | 0.88 |
| Taiwan 1996 | 22,390 | – | 9.6 (1995) | – | 79 | – | 1.8 | 0.51 | 0.78 |
| Mexico 2000 | 12,613 | 91 | 8.0 | 21 | 74 | 3.3 | 2.7 | 0.67 | 0.66 |
| Indonesia 1999 | 5,187 | 82 (1990) | 4.9 (1995) | 15 | 39 | 3.8 | 2.6 | 0.55 | 0.68 |
| Tunisia 2011 | 10,437 | 80 | 8.0 (2010) | 36 | 68 | 5.0 | 2.2 | 0.33 | 0.54 |
| *Iran 1979* | 7,678 | 37 (1976) | 2.9 (1975) | 4 (1978) | 50 | 36.3 | 6.5 | 0.16 | 0.17 |
| *Iran 1997 (Khatami)* | 8,114 | 73 (1996) | 6.7 (1995) | 19 (1996) | 64 | 18.0 | 2.3 | 0.22 | 0.17 |
| *Iran 2009 (Green Movement)* | 16,575 | 83 | 8.5 (2005) | 36 | 70 | 17.6 | 1.7 | 0.16 | 0.18 |
| **Iran now** | **18,473 (2022)** | **89 (2022)** | **9.8 (2020)** | **59 (2022)** | **75 (2022)** | **18.3 (2021)** | **1.7** | **0.16 (2025)** | – |

"–" means no value in these files; for example, the World Bank has no tertiary figure for Korea in 1987 or for Taiwan.

**Reading the table.**

- **Society.** On education, income, cities and family size, Iran today is at or above every successful case except Taiwan's income.
- **Oil.** Iran's oil rents (18%) are more than three times the highest of any successful case (Tunisia, 5.0%).
- **1979 is the contrast.** At the 1979 revolution, Iran was mostly rural (50%) and mostly illiterate (37%), and oil was 36% of GDP. The society that would take part in a transition now is very different from the one that made the revolution.

**Other figures for Iran** (**read**):

- **Women at university.** The gender parity index for tertiary enrolment (World Bank `SE.ENR.TERT.FM.ZS`) rose from 0.62 in 1996 to 1.15 in 2008, and was 1.01 in 2022. The female gross enrolment ratio was 59.1% against 58.3% for men in 2022.
  - The *share of students who are women* is not in the files I downloaded. The World Bank series `SE.TER.ENRL.FE.ZS` returned no data. A parity index of about 1 means women are about half of students; the often-quoted claim of over 60% of entrants in the 2000s is ***unverified***.
- **Internet use:** 85% (2024; OWID `share-of-individuals-using-the-internet`, from the ITU), up from 15.9% in 2010.
- **Fuel exports:** 68.0% of merchandise exports in 2023 (World Bank `TX.VAL.FUEL.ZS.UN`). The share was 29–48% in 2019–21, when sanctions were heaviest, and 57–71% in 2015–18. So in most recent years Iran fits Diamond's "most of their export earnings from oil and gas".
- **Total natural-resource rents:** 30.4% of GDP (2021; `NY.GDP.TOTL.RT.ZS`).
- **Living standards have stalled.** GDP per head (World Bank, constant 2021 international dollars, OWID `gdp-per-capita-worldbank`):

  | | 2000 | 2007 | 2011 | 2017 | 2025 |
  |---|---|---|---|---|---|
  | Iran | 11,643 | 15,237 | 15,948 | 16,168 | 16,834 |
  | Turkey | 14,857 | – | – | – | 37,301 |
  | Armenia | 4,589 | – | – | – | 21,153 |
  | Azerbaijan | 5,657 | – | – | – | 22,314 |

  Iran has stood still since 2007, while Turkey went from 1.3 times Iran's income to 2.2 times. Armenia and Azerbaijan started far below Iran and are now above it.
- **Middle class.** Farzanegan & Habibi define the middle class as people living on $11–110 a day (2011 PPP), and use a "synthetic Iran" built from Tunisia, Qatar, Malaysia, Azerbaijan and Indonesia.
  - **ERF column (30 Sep 2025):** "sanctions reduced the size of Iran's middle class by an average of 17 percentage points per year between 2012 and 2019, with the cumulative loss reaching 28 percentage points by 2019." https://theforum.erf.org.eg/2025/09/30/sanctions-and-the-shrinking-size-of-irans-middle-class/ (**read**)
  - **Working paper (No. 1782, July 2025):** gives about 11 points a year and "more than 20 percentage point" by 2019. https://erf.org.eg/app/uploads/2025/07/1752142701_940_1678430_1782.pdf (**read**)
  - The two versions differ, so quote the range (20–28 points). Iran's actual middle-class share is only shown in a figure. The "56% in 2019, against 84% without sanctions" seen in search summaries is ***unverified***.
  - **BTI 2026 agrees:** "After two decades of relative economic prosperity in the 1990s and 2000s, the middle class has begun to shrink substantially due to a combination of gross domestic mismanagement and international sanctions." The share below $6.85 a day rose "from 20.0% to 28.1%" (World Bank, as cited by BTI).

## 4. Comparable countries today

Sources:

- **Freedom House**, *Freedom in the World 2026* country pages, https://freedomhouse.org/country/<name>/freedom-world/2026 (**read**; `downloads-dr/freedomhouse.org/`). The scores are out of 100.
- **V-Dem v16** electoral democracy index and Regimes of the World coding, via OWID (**read**).
- **UNDP HDI** via OWID, from the Human Development Report 2026; OWID labels the latest year 2025.
- **World Bank** GDP per head, PPP in constant 2021 international dollars.

| Country | Freedom House 2026 | V-Dem 2025 | V-Dem regime type 2025 | HDI | GDP per head 2025 (PPP $) | Oil rents % GDP (2021) | Note |
|---|---|---|---|---|---|---|---|
| **Iran** | 10, Not Free | 0.16 | Electoral autocracy | 0.804 | 16,834 | 18.3 | |
| Armenia | 54, Partly Free | 0.61 | Electoral democracy | 0.811 | 21,153 | 0.0 | Neighbour; Christian; Velvet Revolution 2018 |
| Turkey | 32, Not Free | 0.29 | Electoral autocracy | 0.864 | 37,301 | 0.1 | Neighbour; V-Dem 0.64 in 2005, slid after 2013 |
| Iraq | 31, Not Free | 0.37 | Electoral autocracy | 0.696 | 12,192 | 42.8 | Neighbour; Shia majority; post-2003 |
| Azerbaijan | 6, Not Free | 0.17 | Electoral autocracy | 0.798 | 22,314 | 21.0 | Neighbour; Shia, ethnic kin of Iranian Azeris |
| Afghanistan | 8, Not Free | 0.07 | Closed autocracy | 0.502 | 1,964 (2024) | 0.0 | Neighbour; Taliban |
| Tajikistan | 5, Not Free | 0.16 | Electoral autocracy | 0.735 | 5,062 | 0.3 | Persian-speaking |
| Pakistan | 32, Partly Free | 0.30 | Electoral autocracy | 0.560 | 5,617 | 0.4 | Neighbour; military-dominated |
| Turkmenistan | 1, Not Free | 0.15 | Closed autocracy | 0.761 | 19,314 | 5.8 (2019) | Neighbour |
| Georgia | 51, Partly Free | 0.40 | Electoral autocracy | 0.854 | 25,136 | 0.0 | Caucasus |
| Indonesia | 56, Partly Free | 0.46 | Electoral autocracy | 0.756 | 15,091 | 0.8 | Muslim-majority; V-Dem 0.70 in 2005 |
| Malaysia | 53, Partly Free | 0.50 | Electoral democracy | 0.819 | 35,461 | 1.8 | Muslim-majority |
| Tunisia | 42, Partly Free | 0.40 | Electoral autocracy | 0.746 | 13,018 | 1.5 | 0.77 in 2012 → 0.40 |
| Senegal | 70, Free | 0.63 | Electoral democracy | 0.543 | 4,669 | 0.0 | Muslim-majority |
| Egypt | 18, Not Free | 0.19 | Electoral autocracy | 0.741 | 17,265 | 3.0 | |
| Saudi Arabia | 9, Not Free | 0.02 | Closed autocracy | 0.922 | 63,051 | 23.7 | Gulf neighbour |
| Kuwait | 30, Not Free | 0.14 | Closed autocracy | 0.857 | 48,254 | 27.6 (2020) | Gulf neighbour |
| Jordan | 34, Partly Free | 0.28 | Closed autocracy | 0.760 | 10,794 | 0.0 | |

**Findings.**

- **Iran's neighbourhood is autocratic.** Of Iran's 13 land and sea neighbours, only Armenia is a democracy on V-Dem's 2025 coding. The other 12 are Iraq, Turkey, Azerbaijan, Turkmenistan, Afghanistan, Pakistan, Kuwait, Saudi Arabia, Bahrain, Qatar, the UAE and Oman.
- **Is there a culturally similar country doing clearly better under a more popular government?** Only partly.
  - **Armenia** is the clearest case: freer, slightly richer and level on HDI. But it is small (2.8 million), Christian and post-Soviet, and its V-Dem score has slid from 0.80 in 2019 to 0.61.
  - **Turkey** is the nearest large Muslim neighbour. It was a functioning democracy in the 2000s (V-Dem 0.64 in 2005) and is now 2.2 times as rich as Iran. But it has since become an electoral autocracy, so it is not a clean "popular government" example. Its income gain cannot simply be credited to democracy.
  - **Malaysia, Indonesia and Senegal** show that Muslim-majority, non-Arab countries can sustain competitive elections, which fits Stepan & Robertson. But they are culturally distant from Iran.
  - **The countries closest to Iran in culture and religion** (Tajikistan, Afghanistan, Azerbaijan, Iraq) are all autocracies or violent.
  - Honest wording: "there are freer and richer countries nearby, but no Persian or Shia-majority democracy to point to".
- **No comparison in this table shows that democracy causes the higher living standards.** Turkey and Malaysia grew under both freer and less free periods. A claim that a popular government would make Iranians richer needs a different source (for example, Acemoglu et al. 2019, "Democracy Does Cause Growth", which I did not fetch).

## 5. Iran's own democratic history and institutions

**History.** Most of this is from Wikipedia, so treat it as ***unverified***; the copies are in `downloads-dr/en.wikipedia.org/`.

- **1905–11 Constitutional Revolution.** "Mozaffar ad-Din Shah Qajar signed the 1906 constitution shortly before his death. He was succeeded by Mohammad Ali Shah Qajar, who abolished the constitution and bombarded the parliament in 1908 with Russian and British support." https://en.wikipedia.org/wiki/Persian_Constitutional_Revolution
- **Mosaddegh (1951–53).** "Although Mosaddegh was never directly elected as Prime Minister, he enjoyed massive popularity throughout most of his career." He was chosen by parliament (the Majles) and overthrown in the 1953 US–UK-backed coup. https://en.wikipedia.org/wiki/Mohammad_Mosaddegh
- **The middle class's role** in 1906, 1951, 1979, 2009 and 2013 (Asadzade, *Journal of Democracy*, 2022; **read**, quoted in §2).

**Contested elections since 1979.**

- **1997:** turnout 79.92%. "The election was notable not only for the lopsided majority of the winner – 70% – but for the high turnout. 80% of those eligible to vote did so, compared to 50% in the previous presidential election." https://en.wikipedia.org/wiki/1997_Iranian_presidential_election (***unverified***, Wikipedia)
- **2009:** BTI 2026 gives "the 85% turnout in 2009" (**read**). Wikipedia: Ahmadinejad was declared winner "with 62% of the votes cast"; "There were large irregularities in the results … which resulted in protests of millions of Iranians" (***unverified***).
- **2013:** turnout 72.71%, won by Rouhani. https://en.wikipedia.org/wiki/2013_Iranian_presidential_election (***unverified***). The repo's existing quotes may already hold a better source.
- **2021–24:** BTI 2026: "In the second round of the 2024 presidential election, the turnout rate was 49.7%, similar to the record low of 48.5% in 2021" (**read**).
- **V-Dem never rated Iran near democracy.** Its score for Iran peaked at 0.23 in 1999 and has been 0.14–0.19 since 2005 (**read**). The candidates Iranians could vote for were always pre-approved by the Guardian Council.

**Institutions and civil society: BTI Iran Country Report 2026** (Bertelsmann Stiftung), https://bti-project.org/en/reports/country-report/IRN (**read**).

- **Civil society:** "Despite decades of repression both before and after the revolution, Iran has a long history of civil society activism. … civil society activism gained momentum in the 1990s and early 2000s and, to a lesser extent, during the Rouhani presidency (2013 – 2021). … Since the late 2010s, repression has intensified, resulting in the closure of many NGOs … Widespread mistrust and government crackdowns have prevented the emergence of truly independent nationwide movements. Most civil society efforts remain voluntary, with few professionalized organizations."
- **Unions and interest groups:** they operate "within the confines permitted by the state … they are in no position to meaningfully challenge the status quo. Activists or unionists who step beyond these constraints typically face harsh repression".
- **National unity:** "Although 99% of Iranians are Muslim, national identity remains a strong unifying factor. Most Iranians accept the nation-state as legitimate … While secessionist demands are widely rejected, there is some openness to minority rights". The government "frequently accuses ethnic minorities, particularly Ahvazi Arabs, Baluchis and Kurds, of foreign-backed separatism".
- **The state:** "Iran maintains a strong, centralized government … The Islamic Republic relies on multiple security agencies that compete for influence, with the Islamic Revolutionary Guard Corps (IRGC) and affiliated bodies holding the greatest power."
- **Bureaucracy:** policy planning runs through five-year plans drafted by the Plan and Budget Organization, but "the Iranian state's capacity to implement policies is severely constrained" by the power struggle between the government and the Supreme Leader's bodies.
- **BTI scores:** BTI gives numeric scores (for example "Civil society traditions … 7 7", "Basic administration … 5 6 7 6 5"). I could not confirm from the page which direction those scales run for the Level of Difficulty items, so they are not used here.

**Ethnic make-up.**

- **CIA World Factbook, as quoted by Wikipedia** (***unverified***): "Persian 61%, Azerbaijani 16%, Kurd 10%, Lur 6%, Baloch 2%, Arab 2%, Turkmen and Turkic tribes 2%, other 1%." Other estimates put Kurds at 17%. https://en.wikipedia.org/wiki/Ethnicities_in_Iran
- **BTI:** Persians are "roughly two-thirds".
- **GAMAAN, February 2022** (online, 16,850 respondents inside Iran, weighted to literate adults over 19): "Approximately 6% chose 'I support the secession and independence of my ethnic group'". 37% favoured a "unitary and centralized state", 15% a "unitary and decentralized state" and 12% a "federal state". The same survey found that "88% of the population consider 'having a democratic political system' to be 'fairly good' or 'very good'", and "76% of the population are against 'having the army rule'". https://gamaan.org/ (report PDF copied to `downloads-dr/gamaan.org/`; **read**). It is an online survey, so it is subject to the same bias the viewpoint already notes.

**Scholars' views on whether Iran is "ready".**

- **Diamond, *The Spirit of Democracy*** (2007), ch. 12, excerpt at https://archive-yaleglobal.yale.edu/spirit-democracy-struggle-build-free-societies-throughout-world (**read**):
  - "The obstacle to democracy in the Middle East is not the culture, or the religion of Islam, or the society, but rather the regimes themselves and the region's distinctive geopolitics."
  - On Iran: "Iran has a unique advantage in establishing democracy in the short term: the necessary transition from Islamic utopianism (and before that Marxist utopianism) to liberal realism and skepticism has already been made by the bulk of intellectual and civil society."
  - Also: "What the opposition lacks is leadership and organization". And he warns: "With extensive Kurdish, Azeri, Arab, and other ethnic minorities … the regime is vulnerable to serious destabilization".
- **Milani**, "Can Iran Become a Democracy?", *Hoover Digest* 2003 No. 2 (30 April 2003), https://www.hoover.org/research/can-iran-become-democracy (**read**): "a rapidly burgeoning, increasingly 'wired,' surprisingly cosmopolitan Iranian middle class … Whoever succeeds in forging an alliance with this emerging middle class will shape the future of Iran."
- **Harris, *A Social Revolution: Politics and the Welfare State in Iran*** (University of California Press, 2017), publisher's description at https://www.ucpress.edu/books/a-social-revolution/paper (**read**): "much of Iran's current political turbulence is the result of the success of these social welfare programs, which have created newly educated and mobilized social classes advocating for change." Harris also shows how the regime "endured through the expansion of health, education, and aid programs that have both embedded the state in everyday life and empowered its challengers."
  - This cuts both ways: the same programmes that built a democratic constituency also bind people to the state.
- **Not fetched:**
  - Abrahamian (*Iran Between Two Revolutions*, 1982);
  - Kurzman (*Democracy Denied, 1905–1915*, 2008; *The Unthinkable Revolution*, 2004).

  No verbatim text from either is used.

## 6. Forecasts: what would follow the Islamic Republic

Context from the repo: the US–Israeli war began on 28 February 2026, killed Ali Khamenei, and the Assembly of Experts named Mojtaba Khamenei leader on 8 March 2026.

| Who | Date | Verbatim | Status |
|---|---|---|---|
| **Afshon Ostovar**, "The Real War for Iran's Future", *Foreign Affairs* May/June 2026. https://www.foreignaffairs.com/iran/real-war-irans-future-islamic-republic | Published 31 Mar 2026 | "Iran's most likely future is thus a military-controlled authoritarian state with a theocratic figurehead. Such a government would almost certainly be belligerent." | **read** (the fetched page held this text) |
| **Karim Sadjadpour** (Carnegie), interviewed by Michael Young, "What Kind of Future for Iran?", Diwan. https://carnegieendowment.org/middle-east/diwan/2025/11/what-kind-of-future-for-iran | 10 Nov 2025 | "if the regime were to implode anytime soon, the autocratic alternative would be better positioned to take power than the democratic alternative. As I wrote, Iran has all the makings of a G-20 country: an educated, globally connected population, tremendous natural resources, and a proud civilizational identity." His five futures are Russia (nationalist strongman), China (pragmatic autocracy), North Korea (clerical continuity), Pakistan (IRGC dominance) and Türkiye ("populist democracy … risks sliding into illiberal authoritarianism"). Also: "I believe Iranian society is ripe for representative government, but authoritarian transitions are rarely popularity contests; they are more often coercive competitions." | **read** |
| **Abdulwahab Alkebsi**, "Iran's Next Transformation: How War Could Shift Power from Clerics to the Military", Quincy Institute. https://quincyinst.org/research/irans-next-transformation-how-war-could-shift-power-from-clerics-to-the-military/ | 28 Apr 2026 | "analysts and policymakers must consider a third possibility — that of a gradual, internal transformation in which Iran's military-security establishment, particularly the Islamic Revolutionary Guard Corps, or IRGC, becomes the dominant center of power … So long as Iran remains on a war footing, the IRGC is likely to remain a central actor." | **read** |
| **Ilan Berman**, "Mapping Iran's Alternative Futures", American Foreign Policy Council. https://www.afpc.org/publications/special-reports/mapping-irans-alternative-futures | 18 Sep 2025 | Three futures: "A Technocratic Transition … Protracted Regime Collapse … An Internal Takeover, in which the IRGC consolidates control". Democracy is not among them, even from this hawkish, pro-change think tank. | **read** (summary page; report PDF not fetched) |
| **BTI 2026** | 2026 | "the monopoly of violence could also be challenged by rifts within the IRGC, the uncertain role of the regular army (Artesh) in the event of further mass protests". Strategic outlook: "Under current circumstances, Iran's future looks bleak." | **read** |
| Substack and other scenario pieces with probability figures (for example "30-40%" for an IRGC takeover) | 2026 | Not used. | ***unverified***, not credible enough |
| The National Interest, "The Day After Khamenei: Iran's 'Liberation' Will Begin as an IRGC Power Struggle" | – | | **blocked** (Cloudflare) |

**The Libya and Syria path.** In the prior file, outside force in Libya in 2011 did not leave a democracy. In my breakdown count, oil-rich Libya is the only young democracy richer than Iran that broke down (2014), into civil war.

**Fragmentation risk.** The data point both ways:

- **Against fragmentation:** separatism is rare (6% in GAMAAN; BTI says secessionist demands are "widely rejected").
- **For it:** the state already uses "military units and heavy weaponry … in minority-populated regions such as Baluchestan and Kurdistan" (BTI).

## 7. Verdict

**Does the evidence support "a stable, more popular government is realistic in Iran"?** It supports half of it.

- **Supported: society.** Iran's people have the education, urbanisation, income, small families, women's education and connectivity that predict a democracy *lasting* once it exists.
  - On these measures Iran is ahead of South Korea in 1987 and Spain in 1977.
  - It is above Przeworski and Limongi's "impregnable" income line.
  - Most Iranians tell pollsters they want a democratic system and not army rule. Few want secession.
  - Scholars from Diamond to Sadjadpour say the society is ready ("ripe for representative government").
- **Not supported: the transition.** The evidence does not show that Iran is likely to get there, or that a fall of the regime would produce it.
  - Oil is the one structural predictor where Iran looks like the autocracies. By Ross's and Diamond's measures, no comparable oil exporter has become a democracy since 1960.
  - Its neighbours are autocracies.
  - Its regime type is the most durable kind.
  - Its middle class is shrinking.
  - The most credible forecasts expect the Revolutionary Guards, not democrats, to inherit power.
  - No Persian-speaking or Shia-majority democracy exists to point to. Armenia is the only neighbour clearly ahead on both freedom and living standards.

**Strongest honest wording** (for the viewpoint's voice):

> Iran's society is ready for a better government. Its people are more educated, more urban and richer than South Koreans or Spaniards were when they won democracies that lasted, and democracies that rich have rarely fallen. Most Iranians say they want a democracy and don't want army rule. What stands in the way is the regime, not the people.

**Concession that must go with it:**

> But getting there is the hard part. Oil money has kept every comparable oil state autocratic since 1960, nearly all of Iran's neighbours are autocracies, and analysts think the Revolutionary Guards, not democrats, would most likely take over if the regime fell. That is why change has to be won by Iranians, peacefully, rather than forced from outside.

**Claims to avoid:**

- "Countries like Iran have become democracies": the culturally closest ones have not.
- "Democracy would make Iranians richer": not shown by these data.
- "If the regime falls, Iran will become a democracy": the forecasts and the GWF base rates are against it.
- Quoting Przeworski's figures as if read from the original. Cite them as quoted in Bernhard, Nordstrom & Reenock 2001, or fetch the original.

## 8. Gaps and what was blocked

- **Przeworski et al. 1996/1997 full text:** Project MUSE is paywalled. The elearning.unite.it copy returned nothing, Scribd was refused, and the Kellogg working paper was a 404. Ross 2001 at pages.ucsd.edu failed on an SSL certificate error. Abstracts were taken from OpenAlex.
- **Share of university students who are women:** no series in the downloaded files; only the parity index and the enrolment ratios by sex.
- **Iran's actual middle-class share:** shown only in a figure in Farzanegan & Habibi.
- **Not fetched:** Abrahamian, Kurzman, the AFPC report PDF, Acemoglu et al. 2019 ("Democracy Does Cause Growth"), and the World Values Survey (an offline check on the GAMAAN democracy figures).
- **Blocked:** The National Interest (Cloudflare), Jamestown (blocked) and Britannica (blocked). That is why the history section rests on Wikipedia.
