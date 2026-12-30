# What does a better government for Iran need, and what would help bring it? (research, 2026-12-29)

For the refocused "regime change" viewpoint (`viewpoints/regime-change.md`), which now argues that America should neither strike Iran nor try to overthrow its government, but should use stick and carrot to encourage it to moderate. The card "Oil money and the Revolutionary Guards, not Iran's people, stand in the way of democracy" rests on the chart `charts/iran-and-new-democracies.md`: Iran is richer, more urban and better schooled than countries were when they became democracies.

**The editor's objections:**

- **Wealth may not predict democracy.** Is wealth or city living actually a good predictor? Cultural norms of liberal tolerance, or westernisation, may matter more.
- **Democracy may be the wrong goal.** Is "democracy" what Iran needs, or a government that puts its people's needs first? That is not always true of nominal democracies, and is often true of nominal non-democracies.

This builds on [`research-2026-12-28-is-democracy-realistic.md`](research-2026-12-28-is-democracy-realistic.md); that file's tables are not repeated here.

**Where the files are.**

- **Raw downloads:** `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/downloads-gov/<host>/`. Below, `gov/` stands for that folder.
- **Scripts:** `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/scripts-gov/`:
  - `wgi2.py` builds the Worldwide Governance Indicators table;
  - `wgi_vs_regime.py` compares governance scores across regime types;
  - `wvs_ihsn.py` and `wvs_table.py` build the World Values Survey table;
  - `oa.py` prints abstracts from OpenAlex.
- **Script outputs:** `gov/derived-*.txt` and `gov/derived-*.json`.

**Status labels.**

- **read** means I saw the words or figure in a saved file. For papers I could only get as an abstract, it says "read (abstract)".
- ***unverified*** means second-hand: a search snippet, Wikipedia, or a source quoting another source.

## 1. Summary

- **The editor is right that income is a weak predictor of whether a country becomes a democracy. Culture is no better.**
  - **Income.** It predicts whether a democracy *survives* better than whether one *starts* (Przeworski & Limongi 1997). Whether it causes democracy at all is disputed:
    - Acemoglu et al. (2008) find no effect once each country is compared with itself over time.
    - Boix & Stokes (2003), Treisman (2015, 2020), and Murtin & Wacziarg (2014, on schooling) find a real effect over 10–20 years. In their account it usually shows up only after a shock, such as a ruler leaving.
  - **Values.** Inglehart & Welzel argue that "self-expression values" (tolerance, trust, a demand for a voice) drive democracy. Dahlum & Knutsen (2017) re-test this and find "Self-expression values do not enhance democracy levels or democratization chances". They find the causation runs the other way: living under democracy builds those values. Hadenius & Teorell (2005) reach a similar finding, but I saw it only second-hand.
  - **Ties to the West.** These have the best evidence as an *outside* influence (Levitsky & Way). Raw pressure on its own "rarely" works.
  - **Honest summary.** No single structural factor reliably predicts transitions. Oil is the most consistent *negative* one, though Haber & Menaldo (2011) dispute it.
  - **So the card's premise should go.** "Iran is rich and schooled enough, so only the regime stands in the way" overstates what the evidence shows.
- **On values, Iran looks like its Muslim-majority neighbours, not like Spain or South Korea at their transitions.**
  - **The cultural map.** On the Inglehart–Welzel map (World Values Survey, 2023 edition), Iran sits at about −0.9 on survival versus self-expression and about −0.55 on traditional versus secular, read off the chart. It is in the "African-Islamic" cluster, next to Turkey, Azerbaijan, Morocco and Lebanon. It is more secular than most Muslim-majority countries, but not more self-expressive.
  - **Iran's 2020 survey (1,499 face-to-face interviews):**
    - 83% say homosexuality is "never justifiable";
    - 34% would not want neighbours of a different religion;
    - 55% agree that men make better political leaders;
    - 15% say most people can be trusted.
  - **Mixed views on government.**
    - 97% call "a democratic political system" a good way to govern;
    - 53% call "a strong leader who does not have to bother with parliament and elections" good;
    - 43% say the same of army rule.
  - **Values may not decide it anyway.** Some democracies sit just as far toward "survival" values (Armenia, Georgia, Indonesia, Ghana). And the strongest test, Dahlum & Knutsen's, finds values follow democracy rather than cause it.
- **The editor's second point is well supported. What most distinguishes Iran is not that it isn't a democracy, but that it is badly governed, even for an autocracy.**
  - **Worldwide Governance Indicators (World Bank, data for 2025, released September 2026), scores out of 100.** Iran is:
    - 172nd of 205 economies on government effectiveness (34.8);
    - 178th of 207 on control of corruption (25.0);
    - 180th of 207 on rule of law (38.6);
    - 195th of 205 on regulatory quality (29.2).
  - **Against other autocracies.** Iran ranks about 58th–62nd of the 88 autocracies on government effectiveness, corruption and rule of law. Singapore, the UAE, Qatar, Saudi Arabia, Oman, Kuwait, Bahrain, Jordan, China, Vietnam, Kazakhstan and Azerbaijan all score higher on government effectiveness. Among Iran's comparators, only Afghanistan, Iraq and Pakistan score lower.
  - **On average, democracies do better.** Median government effectiveness:
    - liberal democracies 82.9;
    - electoral democracies 54.9;
    - electoral autocracies 41.8;
    - closed autocracies 34.9.
  - **But the spread is wide.** 6 of 88 autocracies beat the median democracy on government effectiveness.
  - **Iran's best recent scores came in 2016–17.** That was under Rouhani, after the nuclear deal eased sanctions: government effectiveness 47.3 against 34.8 now, corruption control 34.8 against 25.0. This is a correlation only.
- **The research on outcomes fits the editor's framing, with one caveat.**
  - **Democracy helps a little on average.**
    - Long-run income is about 20% higher after democratisation (Acemoglu et al. 2019). Eberhardt (2022) puts it at about half that.
    - There are no famines under a free press (Sen).
  - **Autocracies vary far more.** There are "more very good autocracies and more very bad autocracies" (Besley & Kudamatsu).
  - **What makes the good autocracies work.** Good autocracies are the ones whose inner circle (the "selectorate") "removes poorly performing leaders".
  - **Health effects are contested.** Ross (2006) finds "little or no effect" on child mortality. Kudamatsu (2012) finds infant mortality falls 12% after African democratisations.
  - **The caveat.** Elections remain the best-evidenced way of making a government answer to its people.
- **Autocracies that eased up without collapsing did so when their own leaders split or felt safe to open.**
  - **Examples:**
    - Taiwan 1986–87 and South Korea 1987, both US allies that depended on Washington;
    - Mexico's ruling party (the PRI) after 1977;
    - Myanmar 2011–15;
    - Morocco 1996 and 2011;
    - Jordan 1989.
  - **Outside pressure worked only with ties.** It helped where the target valued its link to the West: arms sales to Taiwan, Reagan's letter to Chun.
  - **Rewards for reforms worked, but were reversible.** Myanmar's "action for action" sanctions relief went alongside real reforms. Scholars credit the military's own aims, and the 2021 coup reversed them. EU membership conditions are the clearest success, but needed a valuable prize.
  - **Broad sanctions and threats tend to harden regimes.**
    - Sanctions "significantly reduce the level of democratic freedoms" (Peksen & Drury 2010) and increase repression (Wood 2008).
    - Outside threat leads opponents to rally behind the leader and power to concentrate (Gibler 2010).
    - Iran's reformers said in 2002 that US threats had "weakened their voice" (VOA).
- **Verdict for the card (detail in §7).**
  - **Drop "Iran is rich and schooled enough for democracy" as the main argument.**
  - **The strongest honest claim is about governance, not regime type.** Iran is governed worse than most autocracies, including its Gulf neighbours. So a better-governed Iran is realistic without a revolution, if its pragmatists are strengthened.
  - **What helps, on the evidence.** Rewards tied to specific reforms, and dense contact with the outside world. What hurts: broad sanctions and threats of war.
  - **Best chart.** Iran against autocracies and democracies on government effectiveness (and corruption control), from the governance indicators.

## 2. What predicts democratisation and democratic survival

| Claim | Finding (verbatim) | Source | Status, strength and critics |
|---|---|---|---|
| **Lipset: wealth and democracy** | Lipset's article opens the "modernization" debate. The abstract does not contain the famous line ("The more well-to-do a nation, the greater the chances that it will sustain democracy"). | Lipset, "Some Social Requisites of Democracy", *APSR* 53(1), March 1959. https://doi.org/10.2307/1951731 ; `gov/api.openalex.org/lit_s_lipset1959.json` | Abstract **read**. The famous line is ***unverified*** here. |
| **Income predicts survival, not transitions** | "the level of economic development does not affect the probability of transitions to democracy but that affluence does make democratic regimes more stable … modernization need not generate democracy but democracies survive in countries that are modern." | Przeworski & Limongi, "Modernization: Theories and Facts", *World Politics* 49(2), Jan 1997. https://doi.org/10.1353/wp.1997.0004 ; `gov/api.openalex.org/lit_przeworski1997.json` | **read (abstract).** 135 countries, 1950–90. Highly cited (about 2,350). |
| **Income does predict transitions** | "economic development increases the probability that a country will undergo a transition to democracy. These results contradict the finding of Przeworski and his associates … some countries that developed but remained dictatorships would … be expected to democratize in as few as three years after achieving a per capita income of $12,000 per capita." | Boix & Stokes, "Endogenous Democratization", *World Politics* 55(4), July 2003. https://doi.org/10.1353/wp.2003.0019 ; `gov/api.openalex.org/lit_boixstokes2003.json` | **read (abstract).** Their effect is strongest before 1945. |
| **No causal effect of income** | "controlling for such factors by including country fixed effects removes the statistical association between income per capita and various measures of democracy. We present instrumental-variables estimates that also show no causal effect of income on democracy." | Acemoglu, Johnson, Robinson & Yared, "Income and Democracy", *AER* 98(3), May 2008. https://doi.org/10.1257/aer.98.3.808 ; `gov/api.openalex.org/lit_ajry2008.json` | **read (abstract).** The strongest sceptical result. A 2014 RePEc paper using a different method (System GMM) finds "income and education predict democracy" (`lit_s_ajry2005edu.json`, **read (abstract)**). |
| **Income works with a lag, after a trigger** | "development is associated with more democratic government—but mostly in the medium run (10 to 20 years). This is because higher income tends to induce breakthroughs to more democratic politics only after an incumbent dictator leaves office. And in the short run, faster economic growth increases the ruler's survival odds." | Treisman, "Income, Democracy, and Leader Turnover", *AJPS* 59(4), online Dec 2014 (2015 issue). https://doi.org/10.1111/ajps.12135 ; `gov/api.openalex.org/lit_treisman2015.json` | **read (abstract)** |
| (Treisman's review) | "I find a strong and consistent relationship between higher income and both democratization and democratic survival in the medium term (10–20 years), but not necessarily in shorter time windows … the effect of development on democracy is triggered by disruptive events such as economic crises, military defeats, or—most generally—leader change." | Treisman, "Economic Development and Democracy: Predispositions and Triggers", *Annual Review of Political Science* 23, Jan 2020. https://doi.org/10.1146/annurev-polisci-050718-043546 ; `gov/api.openalex.org/lit_treisman2020.json` | **read (abstract).** The best current synthesis. Income is a predisposition, not a cause on its own. |
| **Education** | "Across countries, education and democracy are highly correlated. We motivate empirically and then model a causal mechanism explaining this correlation." | Glaeser, Ponzetto & Shleifer, NBER WP 12128, April 2006 (*Journal of Economic Growth* 2007). https://www.nber.org/papers/w12128 ; `gov/www.nber.org/nber-w12128-glaeser.html` | **read** |
| Education, long run | "We find that primary schooling, and to a weaker extent per capita income levels, are strong determinants of the quality of political institutions. We find little evidence of causality running the other way". | Murtin & Wacziarg, "The Democratic Transition", *Journal of Economic Growth* 19, Dec 2013. https://doi.org/10.1007/s10887-013-9100-6 ; `gov/api.openalex.org/lit_s_murtinwacziarg.json` | **read (abstract).** Covers 1870–2000. |
| **What makes a democracy last** | "the level of economic development, type of democratic executive, and type of authoritarian past determine whether a democracy consolidates … That risk is only associated with economic recessions." | Svolik, *APSR* 102(2), May 2008. https://doi.org/10.1017/S0003055408080143 ; `gov/api.openalex.org/lit_svolik2008.json` | **read (abstract)** |
| **Values drive democracy (Inglehart & Welzel)** | "Democracy is not simply the result of clever elite bargaining and constitutional engineering. It depends on deep-rooted orientations among the people themselves." Also: "Extensive analysis of the causal linkage between self-expression values and democracy indicates that the causal arrow flows mainly from culture to institutions rather than the other way around, an issue that has been highly controversial in recent research." And, controlling for self-expression values, "the impact of economic development and other structural factors, such as ethnic fractionalization, diminishes sharply." | Inglehart & Welzel, *Modernization, Cultural Change, and Democracy*, Cambridge University Press 2005, introduction (publisher's excerpt). https://assets.cambridge.org/97805216/09715/excerpt/9780521609715_excerpt.pdf ; `gov/assets.cambridge.org/inglehart-welzel-2005-excerpt.pdf` | **read** |
| (same, shorter) | "'Self-expression values' reflect a syndrome of interpersonal trust, tolerance and political activism that plays a crucial role in the emergence and survival of democracy." | Welzel & Inglehart, "The Role of Ordinary People in Democratization", *Journal of Democracy* 19(1), Jan 2008. https://doi.org/10.1353/jod.2008.0009 ; `gov/api.openalex.org/lit_welzelinglehart2008.json` | **read (abstract)** |
| (same, their own caveat) | "We find numerous strong correlations between these subjective indicators and important societal attributes such as democracy, which suggest that causal linkages exist—but we do not attempt to demonstrate them here." | Inglehart & Welzel, "Changing Mass Priorities", *Perspectives on Politics* 8(2), June 2010. https://doi.org/10.1017/S1537592710001258 ; `gov/api.openalex.org/lit_inglehartwelzel2010.json` | **read (abstract)** |
| **Critic: values follow democracy** | "this article finds no empirical support when employing models accounting for sample-selection bias, country-specific effects and the endogeneity of values to democracy. Self-expression values do not enhance democracy levels or democratization chances, and neither do they stabilize existing democracies. In contrast, this study finds indications that a country's experience with democracy enhances self-expression values." | Dahlum & Knutsen, "Democracy by Demand?", *British Journal of Political Science* 47(2), online July 2015 (2017 issue). https://doi.org/10.1017/S0007123415000447 ; `gov/api.openalex.org/lit_dahlumknutsen2017.json` | **read (abstract).** The most direct test of the editor's "tolerance" hypothesis; it finds no causal effect. |
| Critic | Search summary of the abstract: "neither overt support for democracy nor self-expression values appear to affect democratic development", while the economic findings hold up better. | Hadenius & Teorell, "Cultural and Economic Prerequisites of Democracy: Reassessing Recent Evidence", *Studies in Comparative International Development* 39(4), 2005. https://doi.org/10.1007/BF02686166 (Lund record `gov/lup.lub.lu.se/lup-hadenius-teorell-2005.html` has no abstract; the Springer page would not load) | ***unverified*** (search snippet) |
| Critic | "the level of Human Development Index (HDI) in a country drives first democracy and then higher emancipation of citizens … Contrary to this theory, we find that implementation of human-rights and democratisation precede increases in emancipative values." | Spaiser et al., "The Dynamics of Democracy, Development and Cultural Values", *PLoS ONE*, June 2014. https://doi.org/10.1371/journal.pone.0097856 ; `gov/api.openalex.org/lit_s_hadenius.json` | **read (abstract)** |
| **Treatment of women** | "Muslim countries are in fact democratic underachievers … one factor does help explain the dearth of democracy in the Muslim world: the treatment of women and girls." | Fish, "Islam and Authoritarianism", *World Politics* 55(1), Oct 2002. https://doi.org/10.1353/wp.2003.0004 ; `gov/api.openalex.org/lit_fish2002.json` | **read (abstract).** A cultural factor with some support. Iran's women now attend university at the same rate as men (prior research). |
| **Ties to the West** | "mechanisms of leverage such as diplomatic pressure, or conditionality were--by themselves--rarely sufficient to democratize post-Cold War autocracies. Rather, the more subtle and diffuse effects of linkage contributed more consistently to democratization." And: "Leverage in the absence of linkage has rarely been sufficient to induce democratization since the end of the cold war." | Levitsky & Way, *Journal of Democracy* 16(3), July 2005, https://doi.org/10.1353/jod.2005.0048 ; and *Comparative Politics* 38(4), July 2006, https://doi.org/10.2307/20434008 ; `gov/api.openalex.org/lit_levitskyway2005.json`, `lit_s_lw2006.json` | **read (abstracts).** A 2021 SAGE Open paper argues Turkey is a counter-case: strong ties to Europe did not stop its slide (`lit_s_lw2006.json`, **read (abstract)**). |
| **Oil** | "oil exports are strongly associated with authoritarian rule; that this effect is not limited to the Middle East". | Ross, "Does Oil Hinder Democracy?", *World Politics* 53(3), April 2001. https://doi.org/10.1353/wp.2001.0011 ; `gov/api.openalex.org/lit_ross2001.json` | **read (abstract).** See the prior file for Ross 2013 ("no country with high levels of oil and gas income has successfully become democratic since 1960"). |
| Oil: critic | "We find that increases in resource reliance are not associated with authoritarianism. In fact, in many specifications we generate results that suggest a resource blessing." | Haber & Menaldo, *APSR* 105(1), Jan 2011. https://doi.org/10.1017/S0003055410000584 ; `gov/api.openalex.org/lit_habermenaldo2011.json` | **read (abstract).** Ross's 2013 review counters this with a meta-analysis (Ahmadov) finding a robust negative effect. |

**What this means for the card.**

- **Income and schooling are not decisive.**
  - Wealth and education make a democracy more likely to *last*. Over 10–20 years they make one somewhat more likely to *arise*, usually after a trigger.
  - But the causal case is contested, and Iran has been above these "thresholds" for two decades without democratising.
- **Culture is not a better predictor.** The values theory is the editor's alternative. Its main causal test finds no effect, and its own authors concede they do not demonstrate causation.
- **The one thing with decent evidence is international ties.** Ties to the West work, as long as they are dense rather than pressure alone. That matters for policy (§5).

## 3. Iran on the values measures (World Values Survey wave 7, fieldwork 2020)

**The Inglehart–Welzel cultural map.**

- **Source.** "The Inglehart-Welzel World Cultural Map – World Values Survey 7 (2023)", worldvaluessurvey.org.
  - Findings page: https://www.worldvaluessurvey.org/WVSContents.jsp?CMSID=Findings (`gov/www.worldvaluessurvey.org/wvs-findings.html`).
  - Map image: https://www.worldvaluessurvey.org/images/Map2023NEW.png (`wvs-map2023.png`). A 2024 re-issue with the same title is `wvs-cultural-map-2024.jpg`.
  - The site's certificate chain is incomplete, so these were fetched with certificate checking off. They are public images and pages.
- **What the axes mean** (findings page, **read**):
  - "Survival values place emphasis on economic and physical security. It is linked with a relatively ethnocentric outlook and low levels of trust and tolerance."
  - "Self-expression values give high priority to environmental protection, growing tolerance of foreigners, gays and lesbians and gender equality, and rising demands for participation in decision-making in economic and political life."
- **Positions read off the published map.** These are my readings of dot positions on the chart image, about ±0.05; the map publishes no table.
  - **Iran:** about −0.90 on survival versus self-expression, and −0.55 on traditional versus secular.
  - **Nearby on the map:** Turkey about (−0.65, −0.45), Azerbaijan (−0.8, −0.4), Morocco (−0.9, −0.5), Lebanon (−1.05, −0.55), Albania (−0.75, −0.75).
  - **Countries that were democracies at the time:**
    - Armenia (−0.9, −0.15);
    - Georgia (−0.75, −0.95);
    - Indonesia (−0.65, −1.1);
    - Ghana (−1.0, −1.85).
  - **Transition cases in the card's chart:**
    - South Korea (−0.5, 1.45);
    - Taiwan (−0.15, 1.15);
    - Spain (1.45, 0.65);
    - Poland (0.65, −0.25);
    - Chile (−0.05, 0.15);
    - Brazil (0.0, −0.3).
  - **Caveat:** these are today's values, not the values at the time of each transition.
  - **Reading:** Iran is at the secular edge of the African-Islamic cluster, but no more self-expressive than its Muslim-majority neighbours. Its self-expression score is about the same as Armenia's and below Indonesia's, both electoral democracies at some point in the last decade.
- **Welzel's emancipative values index (country score).** Not found in any file I could download; the country-level data need a registered download. Not used.

**Selected items for Iran and comparators.** These are from the IHSN Survey Catalog's copy of each country's WVS-7 file, for example the Iran study at https://catalog.ihsn.org/catalog/11583 (`gov/catalog.ihsn.org/ihsn-<id>-V<nn>.html`). The script is `wvs_table.py`; the output is `gov/derived-wvs7-table.txt`. Status: **read**.

- **Iran's fieldwork.** 24 March – 17 April 2020, paper questionnaire, face to face, 1,499 interviews.
- **Unweighted counts.** IHSN shows them with the warning "these figures indicate the number of cases found in the data file. They cannot be interpreted as summary statistics of the population of interest". Shares below are out of valid answers, with "don't know" and no-answer removed.

| Country (fieldwork year) | "Democratic political system" good | "Strong leader who does not have to bother with parliament and elections" good | "Army rule" good | Democracy importance = 10/10 | Men make better political leaders (agree) | Would not want neighbours of a different religion | Homosexuality "never justifiable" | Most people can be trusted* |
|---|---|---|---|---|---|---|---|---|
| **Iran (2020)** | **97.0%** | **53.4%** | **43.0%** | **64.2%** | **55.3%** | **33.8%** | **83.0%** | **14.8%** |
| Turkey (2018) | 82.6 | 55.9 | – | 35.8 | 53.5 | 42.4 | 69.7 | 14.0 |
| Iraq (2018) | 59.3 | 67.9 | 48.3 | 26.2 | 71.5 | 34.8 | 56.8 | 11.0 |
| Egypt (2018) | 97.5 | 35.1 | – | 63.1 | 83.0 | 13.4 | – | 7.3 |
| Pakistan (2018) | 76.0 | 49.5 | 60.4 | 52.1 | 77.6 | 31.9 | 80.4 | 23.3 |
| Indonesia (2018) | 91.7 | 58.8 | 64.2 | 48.3 | 69.4 | 15.0 | 80.4 | 4.6 |
| Malaysia (2018) | 88.3 | 69.9 | 45.9 | 34.7 | 58.3 | 6.8 | 37.4 | 19.6 |
| Tunisia (2019) | 73.3 | 21.7 | 29.8 | 43.2 | 58.4 | 34.1 | 81.6 | 13.8 |
| Jordan (2018) | 75.2 | 52.2 | 38.9 | 48.8 | 71.9 | 23.6 | 90.1 | 15.9 |
| Morocco (2021) | 87.8 | 57.7 | 25.5 | 60.2 | 42.8 | 23.7 | 51.6 | 16.5 |
| Armenia (2021) | 83.8 | 77.3 | 49.7 | 71.9 | 49.5 | 37.7 | 92.1 | 17.5 |
| Kazakhstan (2018) | 82.2 | 77.9 | 39.4 | 37.2 | 51.6 | 9.6 | 63.7 | 22.8 |
| China (2018) | 92.7 | 40.1 | 38.9 | 48.8 | 50.8 | 31.0 | 67.3 | 63.5 |
| South Korea (2018) | 70.0 | 66.7 | 17.4 | 15.2 | 52.0 | 5.5 | 23.9 | 32.9 |
| Taiwan (2019) | 93.9 | 67.5 | 13.4 | 54.1 | 23.9 | 5.2 | 28.9 | 30.8 |
| Germany (2018) | 98.5 | 25.6 | 1.1 | 75.8 | 8.2 | 2.8 | 10.4 | 41.6 |
| United States (2017) | 85.5 | 35.1 | 19.0 | 48.7 | 15.8 | 2.8 | 17.4 | 37.0 |

\* The trust column is from Our World in Data's "self-reported trust attitudes", which draws on the Integrated Values Surveys and is labelled 2022 for every country: https://ourworldindata.org/grapher/self-reported-trust-attitudes.csv (`gov/owid/self-reported-trust-attitudes.csv`, **read**). "–" means the item was not in that country's file. Iran's file has no question on gay neighbours, and Turkey's and Egypt's have no army-rule item.

**Reading.**

- **Iranians endorse democracy as strongly as anyone surveyed.** 97% call it good; 60% "very good" (`ihsn-11583-V273.html`).
- **They also tolerate authoritarian options, like their neighbours.** About half favour a strong leader who ignores parliament; 43% favour army rule.
- **Socially conservative and low-trust.** On tolerance and gender items, Iranians look like other Muslim-majority societies, not like Western or East Asian democracies.
- **A caution about this survey.** It was a face-to-face survey inside the Islamic Republic in 2020. 22.6% rated Iran "completely democratic" (10 out of 10; `ihsn-11583-V285.html`), so some answers may reflect caution or the regime's own "religious democracy" vocabulary.
- **It roughly matches the online GAMAAN survey** in the prior file (88% favour a democratic system; 76% against army rule). The army-rule figure differs.
- **So the editor's hunch is half right.** Iran is not a society with liberal-tolerance values of the Western kind. But (§2) the evidence that such values cause democracy is weak, and many democracies (Indonesia, Armenia, Georgia, Ghana) hold similar values.

## 4. "Democracy" against a government that serves its people

### 4a. What the research says about democracies' results

This section comes from a sub-agent's report. I spot-checked the Besley & Kudamatsu fixed-effects sentence and the Peksen & Drury abstract against the saved files, and both match.

| Finding | Verbatim | Source | Status |
|---|---|---|---|
| **Democracy raises growth** | "Our baseline results show that democratizations increase GDP per capita by about 20 percent in the long run." | Acemoglu, Naidu, Restrepo & Robinson, "Democracy Does Cause Growth", *JPE* 127(1), 2019 (online Sept 2018). https://doi.org/10.1086/700936 ; `gov/api.openalex.org/acemoglu2019.json` | **read (abstract)** |
| Critic | "in the long-run democracy has a positive and significant average effect on per capita income, albeit at 10% this is at best half the magnitude of recent estimates" | Eberhardt, *European Economic Review*, 2022. https://doi.org/10.1016/j.euroecorev.2022.104173 ; `gov/api.openalex.org/eberhardt_search.json` | **read (abstract)** |
| Meta-analysis | "democracy does not have a direct impact on economic growth. However, democracy has robust, significant, and positive indirect effects through higher human capital, lower inflation, lower political instability, and higher levels of economic freedom". Based on 483 estimates from 84 studies. | Doucouliagos & Ulubaşoğlu, *AJPS* 52(1), 2008. https://doi.org/10.1111/j.1540-5907.2007.00299.x ; `gov/api.openalex.org/douc2008.json` | **read (abstract)** |
| **Health: between countries** | Being democratic is "associated with a 3.5-year increase in life expectancy"; with income controlled, "the democracy effect falls to around two years". But: "we include country fixed effects. In this case, the democracy effect is no longer present." | Besley & Kudamatsu, "Health and Democracy", *AER P&P* 96(2), May 2006. https://eprints.lse.ac.uk/33708/1/Health_and_democracy(lsero).pdf ; `gov/researchonline.lse.ac.uk/besley_kudamatsu_2006_health.pdf` | **read** |
| **Good and bad autocracies** | "Good policy is institutionalized when the selectorate removes poorly performing leaders from office." "the distribution of autocracies has fatter tails— there are more very good autocracies and more very bad autocracies compared to democracies." | Besley & Kudamatsu, "Making Autocracy Work", STICERD DEDPS 48, May 2007 (a chapter in Helpman (ed.), Harvard University Press, 2008). https://sticerd.lse.ac.uk/dps/de/dedps48.pdf ; `gov/sticerd.lse.ac.uk/dedps48.pdf` | **read** |
| **Democracy's benefits take decades** | "We find only slight evidence for the first proposition [current level of democracy], but substantial support for the second [stock of democracy over the past century]". The outcome is infant mortality. | Gerring, Thacker & Alfaro, *Journal of Politics* 74(1), 2012. https://doi.org/10.1017/S0022381611001113 ; `gov/api.openalex.org/gerring2012.json` | **read (abstract)** |
| **Little effect on the poor** | "Once these and other flaws are corrected, democracy has little or no effect on infant and child mortality rates." "Democracies spend more money on education and health than nondemocracies, but these benefits seem to accrue to middle‐ and upper‐income groups." | Ross, "Is Democracy Good for the Poor?", *AJPS* 50(4), 2006. https://doi.org/10.1111/j.1540-5907.2006.00220.x ; `gov/api.openalex.org/ross2006.json` | **read (abstract).** Disputed by Martel García 2014 (`martelgarcia2014.json`, **read (abstract)**). |
| Counter-evidence | "infant mortality falls by 1.2 percentage points, 12% of the sample mean, after democratization in the post-Cold War period. Relevant aspects of democracy appear to be the combination of multiparty elections and leadership change." | Kudamatsu, *Journal of the European Economic Association*, 2012. https://doi.org/10.1111/j.1542-4774.2012.01092.x ; `gov/api.openalex.org/kudamatsu2012.json` | **read (abstract).** Compares babies of the same mother in 28 African countries. |
| **Volatility** | "both the best and worst performers in terms of growth rates are more likely to be autocracies." | Almeida & Ferreira, *Economics & Politics*, Nov 2002. https://doi.org/10.1111/1468-0343.00107 ; `gov/api.openalex.org/almeida_search.json` | **read (abstract).** Rodrik (*AER P&P* 2000) agrees (`rodrik2000.json`). |
| **Famine** | "no substantial famine has ever occurred in any independent and democratic country with a relatively free press." | Sen, "Democracy as a Universal Value", *Journal of Democracy* 10(3), July 1999. https://www.journalofdemocracy.org/articles/democracy-as-a-universal-value/ ; `gov/www.journalofdemocracy.org/sen1999_jod.html` | **read** |
| **Quality of government matters within each regime type** | "control of corruption" and "government effectiveness" lower famine deaths "also among countries with the same political regime". | Burchi, *Canadian Journal of Development Studies*, 2011. https://doi.org/10.1080/02255189.2011.576136 ; `gov/api.openalex.org/rubin2009.json` | **read (abstract)** |
| **Responsive autocracy** | "approximately one‐third of county governments respond to citizen demands expressed online. Threats of collective action and threats of tattling to upper levels of government cause county governments to be considerably more responsive". | Chen, Pan & Xu, *AJPS* 60(2), 2016. https://doi.org/10.1111/ajps.12207 ; `gov/api.openalex.org/chen_pan_xu_2016.json` | **read (abstract)** |
| **China's poverty record** | "the number of people in China with incomes below $1.90 per day … has fallen by close to 800 million. With this, China has contributed close to three-quarters of the global reduction in the number of people living in extreme poverty." | World Bank press release, 1 April 2022, https://www.worldbank.org/en/news/press-release/2022/04/01/lifting-800-million-people-out-of-poverty-new-report-looks-at-lessons-from-china-s-experience ; `gov/www.worldbank.org/wb_china_2022_pr.html` | **read** (the report was co-written with China's government) |

### 4b. Governance quality separate from regime type: Iran on the Worldwide Governance Indicators

**Source.** World Bank, Worldwide Governance Indicators, via the World Bank API, source 3, series `GOV_WGI_<dim>.EST` and `GOV_WGI_<dim>.SC`. The data run to 2025 and were last updated 25 September 2026.

- **API call:** https://api.worldbank.org/v2/country/all/indicator/GOV_WGI_GE.SC?format=json&per_page=20000&date=1996:2025&source=3
- **Files:** `gov/api.worldbank.org/wgi-*.json`; country list in `wb-countries.json`.
- **Methodology:** "The Worldwide Governance Indicators: Methodology for Measuring Governance Using Perception Data", September 2026. https://www.worldbank.org/content/dam/sites/govindicators/doc/The%20Worldwide%20Governance%20Indicators%202026%20Methodology.pdf (`gov/www.worldbank.org/wgi-2026-methodology.pdf`, **read**).
  - On the score: "each country–year estimate is converted into an absolute governance score on a 0–100 scale … two hypothetical benchmark countries are constructed: a 'best-case performer' and a 'worst-case performer.'"
  - The data come from 35 sources: surveys of households and firms, and expert ratings.

**Caveats.**

- **These are perceptions.** Expert raters may reward open economies and Western alignment. The scores rate how well a government runs things, not whether it is legitimate.
- **No outcome measures.** The scores do not directly measure outcomes such as health or poverty.

**Table: 2025 scores out of 100, with rank among economies in brackets** (aggregates excluded). From `wgi2.py`; output in `gov/derived-wgi-2025-table.txt`. Status: **read**. Sorted by the mean of the five non-voice dimensions.

| Country | Voice & accountability (n=203) | Political stability (207) | Government effectiveness (205) | Regulatory quality (205) | Rule of law (207) | Control of corruption (207) |
|---|---|---|---|---|---|---|
| Afghanistan | 17.7 (202) | 29.8 (200) | 12.0 (203) | 30.8 (191) | 28.1 (202) | 21.7 (188) |
| Iraq | 42.6 (141) | 32.9 (197) | 31.5 (180) | 38.0 (178) | 35.7 (188) | 22.8 (183) |
| **Iran** | **27.9 (185)** | **36.0 (189)** | **34.8 (172)** | **29.2 (195)** | **38.6 (180)** | **25.0 (178)** |
| Pakistan | 37.0 (158) | 31.4 (199) | 39.9 (152) | 39.7 (172) | 41.1 (170) | 26.5 (174) |
| Russia | 31.3 (176) | 49.0 (179) | 42.1 (143) | 34.9 (182) | 37.7 (186) | 28.2 (167) |
| Egypt | 27.7 (186) | 50.0 (176) | 50.2 (116) | 47.6 (133) | 47.3 (148) | 33.9 (147) |
| Turkey | 37.3 (157) | 50.2 (175) | 52.9 (106) | 52.5 (110) | 45.2 (153) | 37.4 (135) |
| Tunisia | 45.8 (133) | 53.4 (167) | 46.5 (132) | 46.5 (138) | 52.2 (124) | 43.9 (104) |
| Morocco | 45.0 (135) | 56.1 (157) | 56.0 (92) | 55.2 (94) | 53.0 (121) | 37.9 (132) |
| Azerbaijan | 29.7 (180) | 64.0 (123) | 54.9 (98) | 56.4 (89) | 51.1 (130) | 32.3 (155) |
| Indonesia | 54.7 (109) | 52.7 (170) | 57.6 (82) | 57.3 (85) | 54.4 (114) | 37.7 (134) |
| Armenia | 59.9 (93) | 58.0 (146) | 47.5 (128) | 59.2 (78) | 54.3 (115) | 50.3 (87) |
| Vietnam | 34.5 (168) | 67.7 (106) | 56.0 (93) | 53.1 (106) | 55.7 (110) | 45.9 (96) |
| China | 26.1 (189) | 66.0 (115) | 65.1 (59) | 53.6 (104) | 51.6 (127) | 49.5 (89) |
| Jordan | 44.0 (137) | 60.1 (137) | 54.6 (99) | 61.2 (70) | 61.8 (90) | 54.2 (76) |
| Saudi Arabia | 26.0 (190) | 65.9 (116) | 67.5 (55) | 67.0 (46) | 63.1 (83) | 64.3 (46) |
| Malaysia | 55.8 (106) | 71.6 (88) | 71.9 (41) | 67.3 (44) | 65.4 (78) | 59.4 (63) |
| UAE | 38.1 (152) | 80.1 (54) | 75.4 (35) | 75.7 (23) | 67.6 (70) | 71.3 (34) |
| South Korea | 73.8 (47) | 81.7 (49) | 83.1 (19) | 72.8 (32) | 78.3 (29) | 66.7 (40) |
| Singapore | 54.6 (111) | 89.0 (12) | 95.2 (1) | 91.9 (1) | 83.2 (18) | 87.8 (4) |

(Kuwait, Bahrain, Oman, Qatar, Kazakhstan, Uzbekistan and Tajikistan are in the derived file.)

**By regime type.** V-Dem's 2025 "Regimes of the World" coding via Our World in Data (`gov/owid/political-regime.csv`), joined to the governance scores by `wgi_vs_regime.py`; output in `gov/derived-wgi-by-regime-2025.txt`. Status: **read**.

| 2025 score, median [10th–90th percentile] | Closed autocracy (n=34) | Electoral autocracy (54) | Electoral democracy (55) | Liberal democracy (30) | Iran |
|---|---|---|---|---|---|
| Government effectiveness | 34.9 [12.2–70.1] | 41.8 [27.8–59.6] | 54.9 [36.6–73.9] | 82.9 [65.2–92.6] | 34.8 |
| Control of corruption | 28.6 [14.8–65.1] | 32.4 [19.8–43.9] | 44.9 [29.1–65.8] | 76.5 [60.0–88.0] | 25.0 |
| Rule of law | 40.4 [27.3–67.2] | 45.3 [34.1–57.3] | 56.9 [44.0–71.0] | 81.7 [68.3–90.3] | 38.6 |

- **Iran is a poorly governed autocracy, not just an autocracy.** It ranks 58th of 88 autocracies on government effectiveness, 61st on corruption control and 62nd on rule of law. It is below the median for the electoral autocracies it belongs to.
- **Some autocracies govern well.** 6 of 88 autocracies beat the median democracy on government effectiveness: Singapore, Hong Kong, the UAE, Qatar, Saudi Arabia and China. 10 of 88 do so on corruption control. This backs the editor's point.
- **But they are the exception.** Democracies are better governed on average, and all but a handful of the well-governed autocracies are small, rich Gulf monarchies or city-states.

**Iran's scores over time** (0–100):

| | 1996 | 2000 | 2005 | 2010 | 2013 | 2016 | 2017 | 2019 | 2022 | 2025 |
|---|---|---|---|---|---|---|---|---|---|---|
| Government effectiveness | 44.7 | 39.2 | 35.7 | 39.2 | 40.0 | 47.3 | 47.4 | 42.9 | 37.4 | 34.8 |
| Control of corruption | 39.2 | 44.7 | 32.5 | 24.6 | 29.6 | 34.8 | 33.9 | 28.0 | 25.2 | 25.0 |
| Regulatory quality | 25.7 | 25.9 | 33.1 | 31.0 | 30.8 | 36.4 | 36.2 | 31.9 | 31.3 | 29.2 |
| Voice & accountability | 34.6 | 35.1 | 33.8 | 28.8 | 30.2 | 32.4 | 33.0 | 31.1 | 28.6 | 27.9 |

- **Peaks.** Iran peaked on corruption control in 2000 (Khatami). It peaked on government effectiveness and regulatory quality in 2016–17, after the nuclear deal took effect in January 2016 and under Rouhani.
- **Lows.** Both fell after the US withdrew from the deal in 2018 and sanctions returned. They are now at or near their lows.
- **Only a correlation.** Oil prices, the economy and the raters' own reactions to the deal could all drive it.

## 5. Autocracies that eased up without collapsing, and what helped

This section comes from a sub-agent's report; files are under `gov/`. I did not re-check every quote, but the two I sampled matched.

**Cases.**

- **Taiwan, 1986–87.**
  - **The Henry Liu murder cost Taiwan in Washington.** After the 1984 murder of Liu, a Taiwanese-American journalist, in California: "US arms sales, worth $700 million in the 1984 fiscal year, will be curtailed" (*Christian Science Monitor*, 10 Apr 1985, https://csmonitor.com/1985/0410/oliu.html; `gov/csmonitor.com/liu-strains-ties-1985.html`; **read**). Another *Monitor* report says the case left the KMT (Taiwan's ruling party) "deeply divided" (3 Oct 1985, `gov/www.csmonitor.com/liu-albatross-1985.html`; **read**).
  - **Chiang Ching-kuo chose the timing, with US prompting.** He announced the end of martial law to the *Washington Post*'s publisher on 7 October 1986. Ma Ying-jeou, his English secretary, recalls a 1985 letter from a former US military adviser urging him to lift it (*Taipei Times*, 23 Jan 2022, https://taipeitimes.com/News/taiwan/archives/2022/01/23/2003771911; **read**, as Ma's recollection).
  - **The ruling party opened because it expected to keep winning.** "When incumbent party strength has been substantial enough to give incumbent authoritarian politicians significant electoral victory confidence, nondemocratic regimes have pursued reversible democratic experiments" (Riedl, Slater, Wong & Ziblatt, *Annual Review of Political Science* 2020, https://doi.org/10.1146/annurev-polisci-052318-025732; **read (abstract)**).
- **South Korea, 1987.**
  - **Reagan's letter.** It warned "the Korean-American alliance would be under severe strain if the political process broke down". After it was delivered, a planned martial-law speech "had been canceled".
  - **The US diplomat involved does not credit Washington alone.** "I am not trying to portray this as an intervention by Washington that suddenly turned things around". He also cites the coming Seoul Olympics.
  - Source: ADST oral history of Thomas Dunlop, https://adst.org/?p=3849; `gov/adst.org/adst-korea-1987.html`; **read**.
- **Myanmar, 2011–15.**
  - **US sanctions relief worked as a reward.** The US was in an "'action for action' mode … establishing criteria for amending, waiving, and/or removing existing U.S. sanctions" (Congressional Research Service report R41336, 19 Oct 2012, https://www.everycrsreport.com/files/20121019_R41336_0586225c33c9a9e6411f911b0efd98838b54aa43.html; **read**).
  - **The reforms were "generally viewed as fragile and reversible"** (CRS report R43035, 2013; **read**).
  - **Scholars credit the military's own aims.** The opening was "driven largely by the interest of the military rulers in changing Myanmar's relations with Western states and thereby gaining leverage vis-à-vis China" (Stokke et al., NUPI 2018; **read (abstract)**).
  - **The 2021 coup reversed the opening** (Passeri 2026; **read (abstract)**).
- **Mexico, 1977–2000.**
  - **The 1977 reform answered a legitimacy problem at home.** It responded to "a generally perceived erosion of the established regime's political legitimacy following the violent repression of the 1968 student strike". In 1976 the ruling PRI ran for president with no recognised opposition candidate (Middlebrook, Wilson Center Working Paper 103, 1981; **read**).
  - **How the PRI kept support.** It "made millions of ordinary citizens vest their interests in the survival of the autocratic regime" (Magaloni 2006; **read (abstract)**).
- **Morocco.**
  - **1990s.** The king revised the constitution "under pressure from the democratic koutlah [opposition bloc] in the 1990s, and in an unprecedented international environment resulting from the fall of the Berlin Wall" (International IDEA, 2012; **read**).
  - **2011.** The king keeps "religion, security issues, and strategic major policy choices" but "must respect election results" (Ottaway, Carnegie, 20 Jun 2011; **read**).
- **Jordan.**
  - **1989 opening.** Forced by "serious rioting … in April 1989, triggered by austerity measures demanded by the International Monetary Fund" (Amawi, MERIP 1992; **read**).
  - **Later reversal.** By 2003, "the regime is nearing the completion of a full circle back to martial law" (Lucas, *Journal of Democracy* 2003; **read (abstract)**).
- **Vietnam, Doi Moi.**
  - **Economic gains:** "GDP per capita rose from under $500 in 1986 to $5,066 in 2025" (World Bank Vietnam overview; **read**).
  - **No political opening:** Freedom House 2025 scores Vietnam 19/100 (**read**).
  - **Relevance.** This is better economic management without political opening. On the governance indicators, Vietnam now outscores Iran on all six dimensions (§4b).
- **Iran under Khatami, 1997–2005.**
  - **Hardliners stifled the reform movement.** It "was stifled by a repression on the part of the conservative core of the regime" (Koláček, *Historická sociologie* 2024; **read (abstract)**).
  - **US threats hurt the reformers, by their account.** VOA, 18 Feb 2002: "Reformers complain U.S. threats have weakened their voice and undermined their efforts." Patrick Clawson (Washington Institute): "Mr. Bush's words instead may have undermined the very reformers Washington wants to encourage" (https://www.voanews.com/a/a-13-a-2002-02-18-5-iranian-66475117/551962.html; **read**).
  - **But hardliners already had the upper hand.** The same report says opponents of talks "have the upper hand … not likely to change any time soon, no matter what the United States does."

**Theory.**

- **Splits inside the regime start transitions.** O'Donnell & Schmitter 1986: "there is no transition whose beginning is not the consequence—direct or indirect—of important divisions within the authoritarian regime itself". This is ***unverified***: it is quoted in V-Dem Users Working Paper 50, Oct 2022, https://www.v-dem.net/media/publications/Users_Working_Paper_50.pdf.
- **But splits often lead nowhere.** The same V-Dem paper (**read**): "of 138 country-election cases of major elite divisions from the authoritarian ruling party, only 40 percent experienced political liberalization thereafter."
- **Sanctions.**
  - "economic sanctions worsen the level of democracy … comprehensive economic sanctions have greater negative impact than limited sanctions" (Peksen & Drury, *International Interactions* 2010, https://doi.org/10.1080/03050629.2010.502436; **read (abstract)**, checked by me).
  - Sanctions encourage "incumbents to increase repression" (Wood, *International Studies Quarterly* 2008; **read (abstract)**).
  - Under sanctions, single-party and military regimes "increase their levels of cooptation and repression". Personalist dictators are "more vulnerable to foreign pressure" (Escribà-Folch & Wright, *ISQ* 2010; **read (abstract)**).
  - **Backfire.** A "'rally‐round‐the‐flag' effect occurs where sanctions are imposed on regimes that possess strong claims to legitimacy and have only limited economic and societal linkages to the sender" (Grauvogel & von Soest, *European Journal of Political Research* 2014; **read (abstract)**).
  - **The other side.** Sanctions aimed explicitly at democracy correlate with democratic gains (von Soest & Wahman, *Democratization* 2014; **read (abstract)**).
- **Outside threat.**
  - "Salient threats to the state create strong incentives for opposition forces to support the leader in power, even in non-democracies" (Gibler, *Journal of Conflict Resolution* 2010, https://doi.org/10.1177/0022002710370135; **read (abstract)**).
  - War has "statistically significant effects on repression" (Poe & Tate, *APSR* 1994; **read (abstract)**).
- **Incentives.**
  - EU membership conditions were "not only increasingly necessary to change behavior, but it was also surprisingly effective" (Kelley, *International Organization* 2004; **read (abstract)**).
  - Effectiveness "varies with the credibility of EU conditionality and the domestic costs of rule adoption" (Schimmelfennig & Sedelmeier, *Journal of European Public Policy* 2004; **read (abstract)**).

**Takeaways for "stick and carrot".**

- **Easing starts inside the regime.** It came from domestic shocks and splits, and lasted where rulers felt safe to open: Taiwan's KMT and Mexico's PRI.
- **Outside pressure tipped decisions only where ties to the West were dense.** Taiwan and South Korea were US allies. Iran has almost no such ties to the US.
- **Specific, credible rewards have the best record.** Examples are the EU membership process and Myanmar's step-by-step sanctions relief. Broad sanctions and threats of war tend to strengthen hardliners and repression. That is especially so against a regime like Iran's: single-party-like and ideological, with "strong claims to legitimacy" at home and few ties to the sender.
- **Gains are reversible while hardliners keep a veto.** Examples: Iran 2000–04, Myanmar 2021, Jordan after 1994.

## 6. Gaps and what was blocked

- **WVS country microdata and Welzel's emancipative values index.** Both need a registered download, so I have no index score for Iran. The map positions are read off the published image.
- **WVS percentages are unweighted** counts from IHSN, not weighted national estimates.
- **WVS site security.** worldvaluessurvey.org has an incomplete certificate chain; its public pages and map images were fetched with certificate checking off.
- **Hadenius & Teorell 2005.** No abstract in any saved file (the Springer page was blocked, and the Lund record has none). Its finding is ***unverified***.
- **O'Donnell & Schmitter.** The original wording is seen only as quoted by others.
- **Not fetched:** Lipset's text (only the abstract); Inglehart & Welzel 2009, "How Development Leads to Democracy" (*Foreign Affairs*, paywalled).

## 7. Verdict for the card

**What the evidence supports.**

1. **Drop the card's premise.** "Iran is rich, urban and schooled enough for democracy, so only the regime stands in the way" goes further than the evidence:
   - Income predicts whether democracies last more than whether they arise, and its causal role is disputed.
   - The editor's alternative, liberal values, has even weaker causal support.
   - On those values, Iran looks like its Muslim-majority neighbours anyway.

   If the existing chart stays, it should be demoted to showing that Iran's *society* would not be an obstacle to a lasting democracy, not that democracy is coming.
2. **The strongest honest claim is about governance, not democracy.** Most of the gap between Iran and a government that serves its people is not about elections.
   - Iran is governed worse than most autocracies: 172nd of 205 on government effectiveness, and 178th of 207 on corruption control.
   - Its non-democratic Gulf neighbours, and China and Vietnam, are better run.

   So "a government that puts Iranians first" does not require a revolution or a Western-style democracy. Many autocracies manage far better. This answers the editor's second objection directly, and it fits the viewpoint's new "moderate, don't topple" line.
3. **What helps, on the evidence.**
   - **Concrete, credible rewards for specific changes,** delivered step by step ("action for action", as with Myanmar). Pair them with dense contact: trade, travel, students, and ties to institutions.
   - **Avoid broad sanctions and threats of war.** These tend to strengthen hardliners and increase repression (Peksen & Drury; Wood; Gibler; Iran's own reformers in 2002).
   - **Iran's own record fits.** Its governance scores peaked in 2016–17, after the nuclear deal eased sanctions, and fell after the US left it. This is a correlation only.
   - **Honest limit.** Every gain is reversible while hardliners hold a veto (Khatami 2000–04; Myanmar 2021). Easing that lasted came when the regime's own leaders felt safe to open.
4. **Keep democracy as a long-run aim, not dismissed.**
   - On average, democracies are better governed, richer in the long run (about +10–20%), and do not have famines.
   - Elections are the best-evidenced way of removing bad leaders.
   - But autocracies vary widely, and gains from democracy take decades.

**Suggested wording** (in the viewpoint's voice):

> What Iranians lack isn't the right society, it's a government that works for them. Iran is run worse than almost any country in its region, autocracies included: the World Bank's governance scores put it 172nd of 205 for effective government and 178th of 207 for control of corruption, below Saudi Arabia, the UAE, China and Vietnam. A better-run Iran doesn't need a revolution; many governments that aren't democracies serve their people far better. Iran's own scores were best in 2016–17, after the nuclear deal eased sanctions, and have fallen since.

**Concession that must go with it:**

> Better government that isn't democratic depends on whoever is in charge, and gains can be reversed — Khatami's reforms were rolled back, and Myanmar's ended in a coup. Over the long run, governments that face elections are better run on average.

**Chart options** (check against the `chart-form-review` skill):

- **(a) Best fit: a strip or dot plot.** One row per V-Dem regime type (closed autocracy → liberal democracy). Each dot is a country's 2025 government-effectiveness score, with Iran, Saudi Arabia, the UAE, China, Vietnam, Turkey and Armenia labelled.
  - It shows both points at once: democracies do better on average, and Iran is near the bottom even among autocracies.
  - A dropdown could switch to corruption control or rule of law.
  - Data: `gov/api.worldbank.org/wgi-*.SC.json` plus `gov/owid/political-regime.csv`.
- **(b) A ranked bar chart.** Iran and about 15 regional and comparator countries on government effectiveness and corruption control (the table in §4b).
- **(c) A line chart.** Iran's governance scores from 1996 to 2025, with the nuclear deal (2016) and the US withdrawal (2018) marked. This supports the carrot argument, but it only shows correlation, and should say so.
- **Not recommended: the values map.** The Inglehart–Welzel map would mainly show Iran clustered with its neighbours, which undercuts the card. The causal research also does not support using values to forecast democracy.
