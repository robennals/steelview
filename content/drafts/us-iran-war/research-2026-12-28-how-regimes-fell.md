# How oppressive governments have fallen, and what outsiders did (research, 2026-12-28)

For the "Stand with Iranians" viewpoint (`viewpoints/regime-change.md`). The editor asked what kinds of change have brought down oppressive, unpopular governments, what roles outside countries played, and for a chart showing:

- governments that fell and became clearly better;
- governments that fell without getting better;
- attempts to topple governments that failed.

The case table is in [`research-2026-12-28-regime-cases.csv`](research-2026-12-28-regime-cases.csv), alongside this file. Downloads are under `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/downloads/`. The scripts that compute the tables are in `/Users/robennals/.bb/thread-storage/thr_6vg9mzueva/scripts/`:

- `gwf_table.py` makes the Geddes–Wright–Frantz table;
- `cases.py` makes the case table.

## 1. Bottom line

**"Clearly better"** in this file means a V-Dem electoral democracy score of at least 0.5 ten years after the fall, and at least 0.2 higher than the year before it fell. The score runs from 0 to 1.

- **Most fallen dictatorships did not become clearly better.**
  - The Geddes–Wright–Frantz (GWF) data, a standard list of every autocratic regime, records 223 autocratic regimes ending between 1946 and 2010.
  - In GWF's own coding, 101 of them were followed by a democracy.
  - Only 41 were clearly better ten years later.
  - GWF's authors: "fewer than one in five coerced regime breakdowns result in democracy, while nearly three-quarters of non-coerced collapses do." By coerced they mean ended by invasion, coup, uprising or insurgency.
- **How a regime ends predicts what follows.** These counts are from my calculation on the GWF data (read):

  | How the regime ended | Clearly better 10 years on |
  |---|---|
  | Insiders changed the rules (e.g. Spain 1976) | 5 of 10 |
  | Popular uprising | 13 of 38 |
  | Opposition won an election with no incumbent standing | 9 of 31 |
  | Incumbent lost an election | 7 of 28 |
  | Foreign invasion or imposition | 2 of 10 |
  | Insurgency | 1 of 17 |
  | Military coup | 4 of 77 |

  Peaceful exits (uprisings, elections, insiders reforming) beat violent ones.

- **What outsiders did in the cases that went well.** Across the 76 falls in my case table that have a reading ten years on, these outside roles were most often linked to a clearly better result:
  - **Occupation after total defeat:** Germany and Japan, 1945. These are the only clear successes of foreign force on this scale.
  - **A patron withdrawing support from its own client:** the USSR from Eastern Europe in 1989–90; the US from Marcos in 1986 and from Chun in 1987.
  - **Long-running pressure on countries closely tied to the West:** Chile, South Africa, Serbia, Spain.
  - Uprisings with no major outside role also often went well: Portugal, Indonesia, Mali, Thailand 1992, Venezuela 1958.
- **Outside military force has a poor record outside 1945.**
  - Of 12 cases of outside force in the table, 3 were clearly better:
    - Panama 1989;
    - Sierra Leone 1998;
    - Gambia 2017.
  - All three put an already-elected winner into office.
  - Iraq 2003, Afghanistan 2001, Libya 2011, Haiti 1994, Cambodia, Uganda and the Central African Republic did not become clearly better.
  - Downes and Monten find that imposed regime change brings "little democratic improvement" on average. Germany and Japan worked because they were already industrialised and ethnically uniform.
- **Sanctions rarely topple regimes like Iran's, and they tend to worsen repression.**
  - Escribà-Folch and Wright find that sanctions destabilise personalist dictators, mostly through coups. They are "basically ineffective when targeting single-party or military regimes."
  - In one of their samples, sanctions lengthened the rule of party-regime leaders.
  - Peksen finds that sanctions worsen killings, torture and political imprisonment.
  - Grauvogel and von Soest find that sanctions strengthen regimes with "strong claims to legitimacy" and "limited economic and societal linkages" to the country imposing them. That describes Iran.
  - Fifteen regimes in the table survived uprisings or sanctions. Iran's score in each of its four protest waves stayed between 0.16 and 0.18.
- **Iran's type of regime is the most durable kind.**
  - GWF puts Iran 1979– with the party-based regimes. Those fail 2.6% of years, against 6.7% for personalist regimes and 13.1% for military ones (my calculation on GWF, read).
  - Of the seven party-based regimes ousted by uprisings, five fell in the 1989–2000 collapse of communism, when Moscow stopped backing them.
  - Levitsky and Way, writing about revolutionary regimes: "Ten of the twelve revolutionary authoritarian regimes that existed in January 1989 survived through 2013". I have this only as quoted by Foreign Policy, so it is unverified against their original.
- **Post-2010 uprisings have mostly failed.**
  - Chenoweth: "Since 2010, less than 34 percent of nonviolent revolutions and a mere 8 percent of violent ones have succeeded."
  - Of the 13 rulers ousted since 2010 in this table that have a later V-Dem reading, 3 were clearly better: Tunisia, Gambia and Armenia. Tunisia has since slid back from 0.725 in 2019 to 0.395 in 2025.
  - The 2026 US operation in Venezuela removed Maduro but not his system:
    - Delcy Rodríguez governs, with "no election scheduled";
    - Human Rights Watch reports "a pause to the most overt forms of repression";
    - the UN fact-finding mission says the "repressive State apparatus remains operational".
- **Can a strong case be made? A narrow one, not a broad one.**
  - The data do not support "outside action reliably helps", and they are strongly against force and broad sanctions as tools to make Iran better.
  - The strongest defensible version has three parts:
    1. Change that lasts has come from inside, usually when the security forces split or the elite negotiated an exit.
    2. Outsiders helped most by making a peaceful exit easier: guarantees, recognising the result, linkage to the West, and patrons standing aside. They helped less by trying to force the regime out.
    3. Long-term support for civil society and for communication (Chenoweth and Stephan's "programmatic support", modest gains from US democracy aid in Finkel et al.) has some evidence behind it. Direct cash and arms for movements has evidence against it.
  - For Iran, the patron-withdrawal route would run through Russia and China, not the US.
  - This fits the viewpoint's existing line ("Change has to come from Iranians, not from American force") better than any case for toppling the regime.

## 2. Systematic datasets and studies

| Source | What it covers | Headline finding | Status |
|---|---|---|---|
| **Geddes, Wright & Frantz, Autocratic Regimes data v1.2**. Penn State. https://sites.psu.edu/dictators/ ; zip at https://sites.psu.edu/dictators/wp-content/uploads/sites/12570/2016/05/GWF-Autocratic-Regimes-1.2.zip | 280 autocratic regimes, 1946–2010. Codes how each ended (`gwf_fail_type`: 1–9) and whether democracy followed (`gwf_fail_subsregime`). | My table: 223 ended; 101 followed by democracy (GWF coding); 41 clearly better on V-Dem 10 years later. Breakdown by type of ending in §1. Annual failure rate: party 2.6%, personalist 6.7%, military 13.1%, monarchy 2.0%. Median regime length in years: party 26, personalist 8, military 6.5, monarchy 44. | **read** (computed). Output: `downloads/sites.psu.edu/gwf-derived-regime-ends.csv` |
| **How GWF codes Iran**. Codebook p. ~16 and the "Iran (1979–)" entry. | Iran 1979– has its own regime type, which the collapsed scheme counts as party-based: "Party-based regimes: party-based, party-military, party-personal, party-personal-military, oligarchy, Iran 1979-2010". Start event: "Ouster of the Shah by popular uprising led to the establishment of a new ruling group led by Ayatolla Khomeini". | Iran is counted with the most durable group. | **read** (`GWF Codebook.pdf` in the zip) |
| **GWF 2014, "Autocratic Breakdown and Regime Transitions"**. Perspectives on Politics 12(2); author copy at https://sites.psu.edu/dictators/wp-content/uploads/sites/12570/2014/06/GeddesWrightFrantz_Autocratic-Breakdown.pdf | Paper describing the data. | "more than half of regime breakdowns were transitions from one autocracy to another"; "fewer than one in five coerced regime breakdowns result in democracy"; "popular uprisings are less likely to result in democratization than are opposition election victories". | **read** |
| **V-Dem electoral democracy index (`v2x_polyarchy`)**, v16, via Our World in Data. https://ourworldindata.org/grapher/electoral-democracy-index.csv (updated 2026-03-17) | Scores 0–1 for 1789–2025. | Values used for every case in the CSV. | **read** |
| **V-Dem Regimes of the World**, via Our World in Data. https://ourworldindata.org/grapher/political-regime.csv | Sorts each country-year into closed autocracy, electoral autocracy, electoral democracy or liberal democracy. | Used for the post-2010 selection rule: the country was an autocracy the year before. | **read** |
| **Escribà-Folch & Wright 2010, "Dealing with Tyranny"**. International Studies Quarterly; working-paper copy at https://recercat.cat/bitstream/2072/9099/2/WP_IBEI_16.pdf | Sanctions and how long rulers last, by regime type. | Personalist rulers: chance of being replaced 0.048 a year without sanctions, 0.178 with them. For single-party regimes the effect is not significant, and in one sample sanctions lengthened rule. Oil "reduce[s] the risk of being unseated". | **read** (2008 working paper; the published wording may differ) |
| **Escribà-Folch & Wright 2015, *Foreign Pressure and the Politics of Autocratic Survival*** (Oxford University Press) | Aid, sanctions, intervention and prosecutions. | From the abstract: when pressure brings a regime down, "a new dictatorship replaces the old one" many times. LSE review: aid conditionality works best on party regimes, sanctions on personalist ones. | abstract **read** (via OpenAlex); book text **blocked** |
| **Marinov 2005, "Do Economic Sanctions Destabilize Country Leaders?"** American Journal of Political Science | Leader survival. | Abstract: sanctions destabilise the leaders they target. Licht 2015 replies: "Sanctions rarely destabilize their targets." | abstracts **read**; full text **blocked** |
| **Peksen 2009** (Journal of Peace Research); **Peksen & Drury 2010** (International Interactions) | Human rights; democracy. | Sanctions worsen physical-integrity rights and reduce democratic freedoms. Comprehensive sanctions do more harm than limited ones. | abstracts **read** |
| **Grauvogel & von Soest 2014** (European Journal of Political Research) | Why sanctions fail to bring democracy. | A rally-round-the-flag effect where the regime has strong legitimacy claims and low linkage to the sender. | abstract **read** |
| **Levitsky & Way**: "Linkage versus Leverage" (Comparative Politics 2006); *Competitive Authoritarianism* (2010); "The Durability of Revolutionary Regimes" (Journal of Democracy 2013); Lachapelle et al. 2020 (World Politics); *Revolution and Dictatorship* (2022), whose chapter 6 is "Radicalism and Durability: Cuba and Iran" | Linkage to the West versus leverage over a government; revolutionary regimes. | "Leverage in the absence of linkage has rarely been sufficient to induce democratization since the end of the cold war." Where linkage was low, outcomes "hinged on incumbents' organizational power". Revolutionary regimes last because of "The destruction of independent power centers, strong ruling parties, invulnerability to coups, and enhanced coercive capacity". | abstracts and excerpt **read**; the 10-of-12 figure is **unverified** (seen only as quoted by Foreign Policy); 2022 book **blocked** |
| **Chenoweth 2020, "The Future of Nonviolent Resistance"** (Journal of Democracy 31(3)) | 565 campaigns, 1900–2019 (NAVCO data). | Success rates "climbing as high as 65 percent in the 1990s"; since 2010, under 34% for nonviolent and 8% for violent campaigns. Peak participation has averaged 1.3% of the population since 2010. | **read** |
| **Chenoweth & Stephan 2021, "The Role of External Support in Nonviolent Campaigns"** (ICNC monograph) | Outside support for nonviolent campaigns. | "little evidence to suggest that external support is necessary or sufficient". Direct cash is linked to fewer participants. Support for armed groups is linked to lower odds of success. Diaspora media in Iran in 2009 "were harmful to the movement". | **read** |
| **Stephan & Chenoweth 2008** (International Security; already in the repo as `belfer-2008-nonviolent-campaigns-succeed-more`) | 323 campaigns. | Nonviolent 53%, violent 26%. Outside support had no effect on nonviolent campaigns. Security-force defection made success 46 times likelier. | **read** (in repo) |
| **Celestino & Gleditsch 2013** (Journal of Peace Research) | Transitions in autocracies. | Nonviolent campaigns raise the odds of democracy, but with no democratic neighbours a new autocracy is about as likely. | **read** (manuscript copy) |
| **Kadivar 2018** (American Sociological Review) | 112 young democracies. | Democracies born of long unarmed mobilisation survive longer. "the mere occurrence of a mobilization does not predict democratic survival." | **read** |
| **Bethke & Pinckney 2019/2021** (Conflict Management and Peace Science) | Quality of democracy after nonviolent transitions. | Gains in freedom of expression and association; inconsistent on free elections. | **read** (manuscript copy) |
| **Downes & Monten 2013, "Forced to Be Free?"** (International Security); **Downes 2021, *Catastrophic Success*** | 70 and 120 cases of imposed regime change. | Little democratic gain on average. Germany and Japan succeeded because they were industrialised and ethnically uniform. Imposed regime change more than doubles the risk of civil war. | policy brief **read**; the repo already holds the abstract and an H-Diplo review |
| **Finkel, Pérez-Liñán & Seligson 2007** (World Politics) | USAID democracy aid, 1990–2003. | "significant, albeit modest" gains: $10m buys about +0.26 on Freedom House's scale. Human-rights aid is linked to lower scores. | **read**. Covers countries that accepted aid, not adversaries. |
| **Brownlee, Masoud & Reynolds 2015, *The Arab Spring*** | Why Arab regimes survived. | Oil exports and hereditary rule predicted which regimes survived (as summarised in the Harvard Gazette). | **unverified** (secondary source only) |
| **NAVCO 1.3 / 2.1 campaign data** (Harvard Dataverse) | Campaign-level success, including outside-support variables. | Not computed. | **blocked**: Dataverse redirected to its status page (HTTP 301 then 403) |
| **Freedom in the World 2026** (Freedom House), scores out of 100 for events in 2025 | Iran 10, Venezuela 13, Syria 10 (up from 5), Bangladesh 44, Tunisia 42, Egypt 18, Libya 10, Iraq 31, Afghanistan 8, Yemen 10, Sudan 1, Belarus 7, Myanmar 4, Cuba 9, North Korea 3, Zimbabwe 25. | Fallback scale. Does not yet reflect Venezuela 2026 or Bangladesh's February 2026 election. | **read** (`downloads/freedomhouse.org/fiw2026-*.html`) |

## 3. The case table

### Selection rules

The table has 92 rows, in five sets. Every rule except C and E can be reproduced from the data.

- **A: every GWF regime ended by popular uprising** (`gwf_fail_type = 4`), 1946–2010. 38 cases.
- **B: every GWF regime ended by foreign imposition or invasion** (`gwf_fail_type = 7`). 10 cases.
- **C: cases the editor named that ended another way.** 15 cases:
  - Germany and Japan 1945, which come before GWF's data starts;
  - Portugal, Spain, Greece, Chile, Poland, Hungary, East Germany, Bulgaria, Nicaragua, South Africa and Indonesia;
  - Cuba 1959;
  - Iran 1953.

  *Warning:* C is not a systematic sample. It leans towards famous successes: 12 of the 15 were clearly better.
- **D: after GWF ends (2011–2026).** Every ruler ousted by mass protest, armed rebellion or foreign intervention in a country that V-Dem's Regimes of the World coded as an autocracy the year before. 14 cases.
  - The list of ousters is mine; check it against NAVCO or Archigos (a dataset of national leaders).
  - Coups are excluded, and so are countries that were democracies the year before: Burkina Faso 2014, Sri Lanka 2022, Bolivia 2019.
- **E: regimes that survived uprisings or outside pressure.** 15 cases, chosen to cover the editor's list. This set is also hand-picked.
  - A systematic alternative is GWF's 57 regimes still in power at the end of 2010.
  - Another would be NAVCO's failed campaigns, but that data was blocked.

### Measures

- **Score:** V-Dem electoral democracy index. "Before" is the year before the fall or attempt. "After" is ten years later, or 2025 if sooner.
- **Short windows:** post-2016 cases have short windows. Syria and Bangladesh have one year, and Venezuela 2026 has no later reading.
- **Outside role:** my coding from standard histories, case by case. It is **unverified per case** and needs checking before publication. Each case's role is grouped into one of five:
  - defeat in war or occupation;
  - outside military force;
  - patron withdrew or held back support;
  - sanctions, pressure, funding or mediation;
  - no major outside role.

### Clearly better, by outside role

For falls with a reading after the fall:

| Outside role | Sets A+B (systematic) | Set C (named) | Set D (since 2011) | All |
|---|---|---|---|---|
| Defeat in war or occupation | 0/1 | 3/3 | – | 3/4 |
| Outside military force | 2/8 | 0/2 | 1/2 | 3/12 |
| Patron withdrew or held back | 3/7 | 4/5 | 0/3 | 7/15 |
| Sanctions, pressure, funding or mediation | 5/10 | 3/3 | 0/2 | 8/15 |
| No major outside role | 5/22 | 2/2 | 2/6 | 9/30 |
| **Total** | **15/48** | **12/15** | **3/13** | **30/76** |

Read the "sanctions, pressure, funding or mediation" row with care:

- **The successes were closely tied to the West:** Serbia, Georgia, Bolivia 1982, Benin, Nepal, Chile, Spain, South Africa. That fits Levitsky and Way's linkage argument.
- **The pressure mostly came while the regime was already falling, or as help for a negotiated exit.** It did not topple a cohesive regime from outside.

### Selected rows

The full CSV has every row. Its V-Dem values come from the Our World in Data file named in §2, and the details behind each outside role are in its `outside_detail` column.

| Case | Ended or failed by | Outside role (my coding) | Score before → after (year) | Result |
|---|---|---|---|---|
| Germany 1945 | total defeat | occupation | 0.072 → 0.828 (W. Germany 1955) | clearly better |
| Japan 1945 | total defeat | occupation | 0.137 → 0.812 (1955) | clearly better |
| Iran 1953 | coup | covert US/UK coup | 0.205 → 0.061 (1963) | worse |
| Cuba 1959 | insurgency | US arms embargo on Batista | 0.277 → 0.069 (1969) | worse |
| Portugal 1974 | coup | none direct | 0.151 → 0.864 | clearly better |
| Greece 1974 | junta quit after Cyprus defeat | lost war | 0.074 → 0.857 | clearly better |
| Spain 1976 | insiders reformed | pull of the European Community | 0.118 → 0.890 | clearly better |
| Iran 1979 | uprising | US did not intervene | 0.110 → 0.168 (1989) | new autocracy |
| Philippines 1986 | uprising | US withdrew support | 0.182 → 0.555 | clearly better |
| South Korea 1987 | uprising | US pressed for restraint | 0.312 → 0.743 | clearly better |
| Chile 1989 | lost plebiscite and election | US funding for the "No" campaign, plus pressure | 0.111 → 0.850 | clearly better |
| Poland 1989 | election | USSR stood aside; US sanctions; aid to Solidarity | 0.194 → 0.876 | clearly better |
| Panama 1989 | US invasion | invasion | 0.132 → 0.698 | clearly better |
| Nicaragua 1990 | election | Contra war and embargo | 0.401 → 0.586 | better, but under +0.2 |
| South Africa 1994 | insiders reformed | sanctions | 0.264 → 0.764 | clearly better |
| Indonesia 1998–99 | protests, then election | none direct | 0.286 → 0.684 | clearly better |
| Serbia 2000 | uprising | sanctions, NATO war, funding for the opposition | 0.298 → 0.610 | clearly better |
| Afghanistan 2001 | US invasion | invasion | 0.073 → 0.346 (2011) | not clearly better; Taliban back 2021 (0.069 in 2025) |
| Iraq 2003 | US invasion | invasion | 0.147 → 0.414 (2013) | not clearly better |
| Tunisia 2011 | uprising | none | 0.193 → 0.535 (2021) | clearly better at 10 years; 0.395 by 2025 |
| Egypt 2011 | uprising, army removed him | US urged a transition | 0.212 → 0.180 | not better |
| Libya 2011 | rebellion plus NATO air war | air war | 0.071 → 0.216 | not better |
| Yemen 2012 | negotiated exit | Gulf states' deal | 0.310 → 0.123 | worse (war) |
| Sudan 2019 | uprising | none decisive | 0.227 → 0.130 (2025) | worse (2021 coup, war since 2023) |
| Syria 2024 | insurgency | patrons stretched; Turkey backed rebels | 0.145 → 0.128 (2025) | too early. Freedom House 5 → 10. Massacres: about 1,400 killed on the coast (UN), more than 1,700 in Suwayda (UN) |
| Bangladesh 2024 | uprising | none | 0.253 → 0.195 (2025) | too early; Awami League barred from the Feb 2026 vote |
| Venezuela 2026 | US operation seized Maduro | US military operation | 0.181 (2025) → n/a | Rodríguez governs; no election scheduled (AP, Oct 2026); political prisoners down to at least 344 (HRW, Sep 2026) |
| Survived: Hungary 1956, Cuba 1961–, China 1989, Iraq 1991, North Korea, Zimbabwe, Belarus 2020, Venezuela 2017–25, Myanmar 2007 and 2021, Syria 2011–24 | crushed, or survived sanctions | various | mostly flat or falling | only Myanmar 2007 → 2017 rose (0.096 → 0.402), through an opening the junta led itself, which the 2021 coup reversed |
| Survived: Iran 2009, 2019, 2022, 2026 | protests crushed under sanctions | sanctions; war in 2026 | 0.167 → 0.181; 0.182 → 0.159; 0.158 → 0.159 | regime survives |

## 4. Proposed chart

**A dumbbell chart of the V-Dem score before and about ten years after**, one row per case. It would have three panels, which are the editor's three groups:

1. **Fell, clearly better:** at least 0.5 and at least +0.2.
2. **Fell, not clearly better.**
3. **Attempt failed, regime survived.** Show a dot for the score before and a hollow dot for ten years later, labelled "regime still in power".

Design details:

- **Colour each row by outside role**, in the five groups above.
- **Draw a reference line at 0.5.** Mark Iran's 2025 score (0.159) as a vertical line across all panels.
- **Rows:** the systematic sets A, B and D, plus the editor's named cases with a visible marker ("named case, not from the rule"). A Table view should hold the full CSV.
- **Sort** within each panel by year.
- **Note:** "Outside role coded by Steelview from standard histories". Show short windows (fewer than 10 years) as dashed lines.

A **companion bar chart** would show the GWF clearly-better rate by how the regime ended (§1 table). That is the systematic answer to "what kinds of change worked". It avoids hand-coding, so it is the stronger evidence. The case dumbbell is the illustration.

Possible observations:

- **Peaceful exits beat violent ones.**
- **Force worked after total war or when it seated an elected winner.**
- **Patrons withdrawing mattered more than enemies pressing.**
- **Sanctions-only cases survived.**
- **Iran's regime type is the most durable.**

## 5. Verbatim quotes

Each quote was checked against the saved raw text, except where marked.

- **GWF codebook** (Geddes, Wright & Frantz, Autocratic Regimes 1.2, Penn State, 2014), `GWF Codebook.pdf` in the zip at https://sites.psu.edu/dictators/wp-content/uploads/sites/12570/2016/05/GWF-Autocratic-Regimes-1.2.zip
  - "Coded 4 if the regime was ousted by popular uprising. Popular uprising defined as widespread, mostly unarmed demonstrations, riots, and/or strikes"
  - "Party-based regimes: party-based, party-military, party-personal, party-personal-military, oligarchy, Iran 1979-2010"
  - "Start: 1/16/1979 Ouster of the Shah by popular uprising led to the establishment of a new ruling group led by Ayatolla Khomeini"
- **Geddes, Wright & Frantz, "Autocratic Breakdown and Regime Transitions: A New Data Set"**, Perspectives on Politics, 2014 (author copy), https://sites.psu.edu/dictators/wp-content/uploads/sites/12570/2014/06/GeddesWrightFrantz_Autocratic-Breakdown.pdf
  - "only about 45% of leadership changes in autocracies led to regime change, and more than half of regime breakdowns were transitions from one autocracy to another. In other words, fewer than one quarter of leadership changes resulted in democratization."
  - "fewer than one in five coerced regime breakdowns result in democracy, while nearly three-quarters of non-coerced collapses do."
  - "popular uprisings are less likely to result in democratization than are opposition election victories"
  - "the Shah of Iran's ouster by similar protests in 1979 resulted in the seizure and consolidation of power by a radically different autocratic regime led by Muslim clerics."
- **Escribà-Folch & Wright, "Dealing with Tyranny"**, IBEI Working Paper 2008/16 (later International Studies Quarterly 2010), https://recercat.cat/bitstream/2072/9099/2/WP_IBEI_16.pdf
  - "Sanctions are basically ineffective when targeting single-party or military regimes."
  - "the personalist leader's average probability of being replaced if not targeted by economic sanctions is 0.048, while that of rulers against whose regimes sanctions are imposed is 0.178. However, as expected, the effect of sanctions is not significant in single-party regimes and counterproductive (reducing the likelihood of leaders' exit) in military regimes."
  - "Exportable natural resources (oil and minerals) reduce the risk of being unseated by providing the autocrat with abundant patronage rents with which support can be bought"
- **Escribà-Folch & Wright, *Foreign Pressure and the Politics of Autocratic Survival***, Oxford University Press, 2015. Abstract via OpenAlex, DOI 10.1093/acprof:oso/9780198746997.001.0001
  - "when foreign coercion destabilizes an autocracy, this does not always lead to democratic regime change … Many times, instead of democratization, externally induced regime collapse means that a new dictatorship replaces the old one."
- **Levitsky & Way, "Linkage versus Leverage"**, Comparative Politics 38(4), 2006. Opening text via OpenAlex, DOI 10.2307/20434008
  - "Leverage in the absence of linkage has rarely been sufficient to induce democratization since the end of the cold war."
- **Levitsky & Way, *Competitive Authoritarianism***, Cambridge University Press, 2010, chapter 1 excerpt, https://assets.cambridge.org/97805218/82521/excerpt/9780521882521_excerpt.pdf
  - "Where linkage to the West was high, competitive authoritarian regimes democratized. Where linkage was low, regime outcomes hinged on incumbents' organizational power. Where state and governing party structures were well organized and cohesive, regimes remained stable and authoritarian"
- **Levitsky & Way, "The Durability of Revolutionary Regimes"**, Journal of Democracy, 2013, abstract, https://www.journalofdemocracy.org/articles/the-durability-of-revolutionary-regimes/
  - "Four variables emerge as decisive in explaining the durability of revolutionary regimes: The destruction of independent power centers, strong ruling parties, invulnerability to coups, and enhanced coercive capacity."
- **Grauvogel & von Soest**, European Journal of Political Research, 2014, abstract via OpenAlex
  - "sanctions strengthen authoritarian rule if the regime manages to incorporate their existence into its legitimation strategy. Such an unintended 'rally‐round‐the‐flag' effect occurs where sanctions are imposed on regimes that possess strong claims to legitimacy and have only limited economic and societal linkages to the sender of sanctions."
- **Peksen, "Better or Worse?"**, Journal of Peace Research, 2009, abstract, https://digitalcommons.memphis.edu/facpubs/7103
  - "economic sanctions worsen government respect for physical integrity rights, including freedom from disappearances, extra-judicial killings, torture, and political imprisonment."
- **Licht, "Hazards or Hassles"**, Political Science Research and Methods, 2015, abstract via OpenAlex
  - "Sanctions rarely destabilize their targets."
- **Chenoweth, "The Future of Nonviolent Resistance"**, Journal of Democracy 31(3), July 2020, https://www.journalofdemocracy.org/articles/the-future-of-nonviolent-resistance-2/
  - "From the 1960s until about 2010, success rates for revolutionary nonviolent campaigns remained above 40 percent, climbing as high as 65 percent in the 1990s. But success rates for all revolutions have since declined, as shown in Figure 2. Since 2010, less than 34 percent of nonviolent revolutions and a mere 8 percent of violent ones have succeeded."
- **Chenoweth & Stephan, "The Role of External Support in Nonviolent Campaigns"**, ICNC, 2021, https://files.nonviolent-conflict.org/2021/02/ICNC_Monograph_External_Support_Poisoned_Chalice_or_Holy_Grail.pdf
  - "there is little evidence to suggest that external support is necessary or sufficient for the success of nonviolent campaigns."
  - "direct financial assistance to movements is correlated with fewer participants in the campaign"
- **Celestino & Gleditsch, "Fresh carnations or all thorn, no rose?"**, Journal of Peace Research, 2013 (manuscript), PRIO copy (`downloads/cdn.cloud.prio.org/celestino_b.txt`)
  - "The predicted probability of a transition to a new autocracy following a non-violent campaign is actually slightly above the predicted probability of a transition to a democracy if a state has no democratic neighbors at all"
- **Downes & Monten, policy brief on "Forced to Be Free?"**, Belfer Center, July 2013, https://www.belfercenter.org/sites/default/files/pantheon_files/files/publication/Downes%20Monten%20policy%20brief%203.pdf
  - "On average, states that experience foreign-imposed regime change experience little democratic improvement."
  - "The wide range of liberalizing reforms initiated by the United States during the military occupations of Japan and West Germany beginning in 1945 succeeded in part because these countries already had industrialized economies with low levels of ethnic and linguistic diversity."
- **Finkel, Pérez-Liñán & Seligson**, World Politics, 2007, https://www.polisci.pitt.edu/sites/default/files/Finkeletal.EffectsofUSForeignAssistance.pdf
  - "dg expenditures exerted a significant, albeit modest, impact on democratic outcomes"
- **Human Rights Watch, "Venezuela: Reform Needed for Rights Progress"**, 18 Sep 2026, https://www.hrw.org/news/2026/09/18/venezuela-reform-needed-for-rights-progress-0
  - "Interim President Delcy Rodríguez has overseen a pause to the most overt forms of repression in Venezuela"
- **UN News**, 12 Mar 2026, on the UN Fact-Finding Mission for Venezuela, https://news.un.org/en/story/2026/03/1167126
  - "Venezuela's repressive State apparatus remains operational despite the seizure of former President Nicolás Maduro"
- **AP via PBS**, 25 Oct 2026, https://www.pbs.org/newshour/world/venezuelas-opposition-leader-machado-returns-after-months-in-exile
  - "replacing him with an interim president who has exceeded the time she was authorized to serve, with no election scheduled."

## 6. Gaps and what was searched

- **Outside-role coding is mine.** No dataset I reached codes outside involvement for every regime ending. NAVCO 2.x has outside-support variables but was blocked on Harvard Dataverse. That coding is the weakest link in the case chart: check each row, or replace it with NAVCO once the data can be downloaded.
- **No post-2010 GWF data.** Set D and the survivors in set E are built by hand. Archigos or an updated GWF could make them reproducible.
- **Blocked sources:**
  - the full text of Marinov 2005;
  - the full text of *Catastrophic Success*;
  - Levitsky & Way's 2022 book, including its Iran chapter;
  - Brownlee, Masoud & Reynolds;
  - Brancati;
  - Kim & Kroeger;
  - Geddes 1999;
  - NAVCO data.

  Publisher bot walls, paywalls, or Dataverse being down.
- **The "clearly better" threshold (0.5 and +0.2) is a choice.** Other cut-offs change the counts, though not the ranking of ending types. GWF's own "followed by democracy" coding is a second measure, shown in §1.
- **Sets C and E are not samples.** Do not compute success rates from them.
- **Short windows:** Syria, Bangladesh and Venezuela are too recent for a ten-year reading.
- **No study found** of whether targeted or financial sanctions, as opposed to comprehensive ones, improve democracy scores.
- **No systematic study found** of how theocratic regimes end. Iran is a category of one in GWF.
