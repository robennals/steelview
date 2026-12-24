# Housing costs in the US — candidate data

> **Stage 3 output with the 3c chart plan (stage 4b).** Researched 2026-12-23. The outline is [outline.md](outline.md).

- **(read)**: seen in the file or on the page itself. **(computed)**: worked out here from files that were read; the builder must redo it.
- ***unverified***: seen only in a search summary, or on a page that quotes someone else. No chart may use one until it is checked at source.
- **Metro correlations** cover 105 metros with over 500,000 people in 2020. They show what goes together, not causes.

## 3a. Question index

| # | Question | Viewpoints | Answers it | Context | Likely status, and how to narrow it | Chart |
|---|---|---|---|---|---|---|
| 1 | Did metros that built more have slower rent growth? | `build` | H1 | H2, H4 | Well-supported for 2023–26 (r = −0.71). Fails for home prices over 2015–26. Say "rents, recently". | A1, A6 |
| 2 | Do supply limits explain price differences between cities? | `build` | H3 | H1 | Disputed between two Fed banks. Say so. | A6 |
| 3 | Do new market-rate homes lower nearby rents? | `build`, `homes-not-profit` | H4 | H1 | Well-supported on average; one Minneapolis study found cheaper homes nearby rose. | A4 |
| 4 | How many homes does the US build per person? | `build`, `fewer-people` | H5 | H13 | Well-supported. | A3 |
| 5 | How much do housing costs drive homelessness, births, mobility and inequality? | `build` | H6, H7, H8 | — | Homelessness strong; the others partial. "Most problems" not supported. | A5 |
| 6 | What do people want most from a neighborhood? | `our-neighborhoods` | H9 | — | Well-supported in one large survey by a family-policy group. | B1 |
| 7 | How much of the price gap goes with crime and schools? | `our-neighborhoods` | H10, H11 | income, home size | Violent crime: clear link across California cities. Property crime: little. A link, not a cause. | B2, B3 |
| 8 | Does new housing change nearby crime and prices? | `our-neighborhoods`, `build` | H12 | — | Ordinary apartments: not supported as a danger. Supportive housing: one strong study finds a lasting rise in police calls. | B4 |
| 9 | Who is priced out? | `our-neighborhoods`, `build` | H14 | — | Supported for teachers; the pay file for nurses is blocked. | B5 |
| 10 | What did the law bar, and what may be screened now? | `our-neighborhoods` | H15 | — | Cases and statute read. HUD's change needs its own notice. | B7 |
| 11 | How many renters are overburdened? | `homes-not-profit`, `fewer-people` | H16 | — | Well-supported; the 2001 share is still needed. | C1 |
| 12 | Is there housing for the poorest renters? | `homes-not-profit` | H17 | — | Well-supported. | C2 |
| 13 | How much do investors own, and what do they do to prices? | `homes-not-profit` | H18 | — | Nationally small, locally large. | C3 |
| 14 | What does rent control do? | `homes-not-profit`, `build` | H19 | — | Well-supported both ways: protects sitting tenants, tends to cut supply. | C4 |
| 15 | How much social housing do other countries have? | `homes-not-profit` | H20 | — | Well-supported on size. Says nothing about rents by itself. | C5 |
| 16 | How much did immigration raise rents and prices? | `fewer-people` | H21 | H13, H22 | A minority of the 2021–24 rise. Estimates differ widely. | D1–D4 |
| 17 | Did cheap credit raise prices? | `cheap-credit` | H23, H24 | — | Direction supported; size small in most data studies. | C6, C7 |
| 18 | Did support raise homeownership, and who holds the wealth? | `cheap-credit`, crux | H25, H26 | — | Well-supported as a record; not proof of cause. | D5, D6 |
| 19 | Did two-earner families raise prices? | crux | H27 | — | Not supported as the main cause: the share peaked decades ago. | D7 |

## 3b. Candidate datasets

### H1. Permits against rent growth, large metros
- **Source:** Census Building Permits Survey; [Zillow rent index](https://www.zillow.com/research/data/), to November 2026; Census Vintage 2025 population.
- **Shape:** cross-section of 104 metros. **Excludes:** quality, incentives such as a free month.
- **Shows (computed):** permits per 1,000 residents a year in 2021–23 against rent growth June 2023–November 2026, **r = −0.71**. Austin 19.1 permits, rents −8.9%; San Antonio 8.2, −4.0%; Denver 8.3, −2.0%; Houston 9.9, +1.7%; New York 3.2, +13.6%; Chicago 1.8, +16.5%; San Francisco 2.3, +20.8%.
- **Helps** `build`. **Limit:** the building metros had boomed first, so some of the fall is a boom ending.

### H2. Permits against home prices, 2015–26
- **Source:** as H1, with Zillow home values.
- **Shows (computed):** permits 2015–23 against price growth 2015–26, r = +0.15; against value now, r = −0.07. **Hurts** `build`: demand drives both building and prices.

### H3. The two Fed studies on supply limits
- [Louie, Mondragon and Wieland, NBER 33576](https://www.nber.org/papers/w33576) (read, San Francisco Fed copy, revised February 2026): measured supply limits do not explain differences in price or housing growth between cities, 2000–2020. **Hurts** `build`.
- [Murphy and Shaheen, Dallas Fed WP 2635](https://doi.org/10.24149/wp2635), September 2026 (read): "their findings do not hold up"; supply limits do explain them. **Helps** `build`. Both are working papers.

### H4. New buildings and nearby rents
- Asquith, Mast and Reed: nearby rents 5–7% lower. A UCLA review: five of six studies find lower nearby rents, one mixed. Li: −1.6%. Damiano and Frenier, Minneapolis: cheaper homes +6.7%, dearer homes −1.7%. The first was read; the rest are *unverified*.
- **Auckland** (University of Auckland WP016, file read): rents about 26–33% below a modeled comparison by 2022; significance depends on the method.
- **Minneapolis** ([Pew, archive copy](https://www.pew.org/en/research-and-analysis/articles/2024/01/04/minneapolis-land-use-reforms-offer-a-blueprint-for-housing-affordability), read): 2017–22 homes +12%, rents +1%; rest of Minnesota +4% and +14%. **Limit:** the Minneapolis Fed found no significant rise in permits from the plan by 2022.

### H5. Homes completed since 1968
- **Source:** [Census new residential construction](https://www.census.gov/construction/nrc/), annual (read).
- **Shows:** 2,003,900 in 1972; 1,573,700 in 2000; 649,200 in 2012; 1,626,900 in 2024; 1,488,500 in 2025. Permits per 1,000 residents: 7.35 in 2005, 1.98 in 2010, about 4.2 in 2025 (computed).

### H6. Homelessness
- State rates 2025 ([USAFacts](https://usafacts.org/), page read; use HUD's own file): 21.8 per 10,000 nationally; New York 72.8, Vermont 52.5, Mississippi 4.2.
- [arXiv 2601.00914](https://arxiv.org/abs/2601.00914) (read, working paper): rents up 1% go with chronic homelessness up 1.7–2.1%. Falling rents show no significant effect. **Helps and limits** `build`.

### H7. Births
- Couillard, preprint, November 2025 (read): rising costs since 1990 explain 51% of the fall in the fertility rate between the 2000s and 2010s. One unreviewed model. No opposing estimate found.

### H8. Mobility, inequality and growth
- [Ganong and Shoag](https://www.brookings.edu/articles/why-has-regional-income-convergence-declined) (summary read): tight rules in rich states deter low-wage movers. The figure that wage inequality would have grown about 10% less from 1980 to 2010 is *unverified*.
- [Rognlie](https://www.brookings.edu/articles/deciphering-the-fall-and-rise-in-the-net-capital-share/) (read): across seven rich countries, the only long-term rise in capital's share of income is in housing.
- **Do not use** Hsieh and Moretti's GDP figure. Greaney's comment (abstract read) reports coding errors and an effect two orders of magnitude smaller. The authors have replied.

### H9. What families want
- Institute for Family Studies fact sheet, survey of almost 9,000 (read): safety is the top factor; crime gaps rated two to three times as important as monthly cost. **Limit:** the group campaigns on family policy.
- Manhattan Institute, 20 fast-growing metros (read): cost first, then crime.

### H10. Violent crime and home values, California cities
- **Source:** [California DOJ crimes by agency, 1985–2025](https://openjustice.doj.ca.gov/data); Zillow city values, November 2026; Census city population.
- **Shows (computed, 271 cities over 25,000 people, crime averaged over 2023–25):** violent crime against home value, r = −0.45 in the Los Angeles metro (86 cities), −0.53 San Francisco (40), −0.57 Riverside (42), −0.72 San Diego (15), −0.77 Sacramento (12), −0.81 San Jose (14). Los Angeles area: median value $1.19m in the safest quarter, $0.77m in the least safe.
- **Hurts:** property crime barely tracks price (r = −0.05 in Los Angeles, +0.31 in Riverside). Income drives much of both. California only.
- Philadelphia Controller: one homicide lowers nearby sale prices 2.3% (*unverified* wording).

### H11. School scores and prices
- Black and Machin's review: one standard deviation in test scores goes with prices 3–4% higher (*unverified*, quoted in later papers). Comparing homes across a school boundary cuts the raw premium about in half (*unverified*). Smaller than most people expect, so it **limits** `our-neighborhoods`.

### H12. What new housing does to a neighborhood
- [Diamond and McQuade, NBER 22204](https://www.nber.org/papers/w22204) (read): subsidized housing in poorer areas raises nearby prices 6.5% and lowers crime; in richer areas it cuts prices 2.5%.
- Golestani, Mackay and Ross, June 2026, Los Angeles 2005–23 (read): 911 calls about 20% higher right beside new affordable sites, fading fast with distance. Large and lasting for **supportive** housing. Other affordable housing: modest, similar to market-rate buildings.
- Little Rock: no significant change in property crime (*unverified*).

### H13. Net international migration and population
- **Source:** Census Vintage 2025 (read): 376,026 in 2021; 1,672,112 in 2022; 2,264,137 in 2023; 2,734,468 in 2024; 1,262,202 in 2025.
- **Set beside H5 (computed):** 2022–24 brought 6.67m people and 4.47m completed homes. At 2.5 people a home, the arrivals needed about 2.7m. **Hurts** a claim that building fell behind arrivals alone.

### H14. Who is priced out
- [PBS on the National Housing Conference, 2023](https://www.pbs.org/newshour/amp/education/report-finds-home-ownership-reach-many-teachers-nationwide) (read): a median-paid high school teacher could afford the typical two-bedroom rent in 94% of metros studied, and a median home in 62%.
- Terner Center: in 52% of California districts a starting teacher cannot afford the median asking rent in the county (*unverified*).
- **Better source:** BLS wages by metro with Zillow prices would cover nurses, teachers, police and care aides. The BLS file returned 403.

### H15. Law on keeping people out
- [Buchanan v. Warley, 1917](https://supreme.justia.com/cases/federal/us/245/60/) struck down racial zoning; [Shelley v. Kraemer, 1948](https://supreme.justia.com/cases/federal/us/334/1/) barred courts from enforcing racial covenants; [Euclid v. Ambler, 1926](https://supreme.justia.com/cases/federal/us/272/365/) upheld zoning and called the apartment house "a mere parasite"; [42 USC 3604](https://www.law.cornell.edu/uscode/text/42/3604) bars refusal by race, color, religion, sex, familial status or national origin, and disability. All read in archive copies.
- [Shertzer, Twinam and Walsh](https://www.nber.org/papers/w20108) (abstract read): studies discrimination in Chicago's first zoning code, 1923.
- **Not covered by the statute's list:** income, credit and conduct. State and local law often adds more.
- HUD withdrew its 2016 guidance on criminal records in November 2025 (*unverified*; get the [July 2026 notice](https://www.govinfo.gov/content/pkg/FR-2026-07-17/html/2026-14432.htm)).

### H16. Renters under strain
- Harvard Joint Center, June 2026, [as reported by NLIHC](https://nlihc.org/resource/jchss-2026-state-nations-housing-report-finds-cost-burdens-renters-continue-rise-amid) (read): 22.7m renter households, 49%, spent over 30% of income in 2024. Spending over half: 12.1m, 26%; nearly 15m overburdened in 2001 (both *unverified*).

### H17. Homes for the lowest-income renters
- [NLIHC, The Gap](https://nlihc.org/gap) (read): 35 affordable and available homes per 100 extremely low-income renter households, with a shortage in every state.

### H18. Investors
- Large investors own about 3% of single-family **rentals** ([Brookings](https://www.brookings.edu/), citing Ellen and Goodman; read). By metro: about 4% in Seattle to 22% in Jacksonville (*unverified*, GAO blocked). **Hurts** `homes-not-profit` nationally.
- White House economists, December 2024 (read): pricing software costs renters in affected buildings $70 a month on average.

### H19. Rent control
- [Kholodilin 2024](https://doi.org/10.1016/j.jhe.2024.101983) (abstract read): controls slow rents in controlled homes. Study counts are *unverified*: construction 11 of 16 lower, quality 15 of 20 lower.
- [Diamond, McQuade and Qian, 2019](https://www.aeaweb.org/articles?id=10.1257/aer.20181289): tenants 20% less likely to move; landlords cut supply 15%; citywide rents up 5.1% (*unverified*: only the page header loaded).
- St. Paul: property values down 6–7%; the fall in permits was **not** statistically significant (*unverified*).

### H20. Social housing abroad
- **Source:** [OECD PH4.2](https://oe.cd/ahd), 2022 or latest (read): Netherlands 34.1% of all homes, Austria 23.6%, Denmark 21.3%, UK 16.4%, France 14.0%, OECD 7.1%, US 3.6%, Canada 3.5%, Germany 2.6%. **Limit:** the Netherlands count includes cheap private rentals.

### H21. Studies of immigration and housing costs
| Study | Finding | Status |
|---|---|---|
| Wilson and Zhou, [Dallas Fed WP 2607](https://www.dallasfed.org/research/papers), March 2026 | Arrivals equal to 1% of jobs: prices +2.2%, rents +1.4%. About 30% of price growth and 20% of rent growth, March 2021–March 2024, average metro | read, preliminary |
| Saiz 2007 | Arrivals equal to 1% of population: rents about +1% | *unverified* |
| Richwine, Center for Immigration Studies | One point more immigrants: rents +1.46%; up to 40% of real growth 2013–22 | *unverified* |
| *European Economic Review* 2025 | 82% of price and 55% of rent change in its period | *unverified* |
| Study cited by *Reason* | 0 to −2% on prices for a 1% inflow | *unverified* |

### H22. Immigration against rents across metros
- **Source:** Census Vintage 2025 with Zillow rents (computed).
- **Shows:** arrivals 2021–24 against rent growth December 2020–June 2024, r = 0.13. Change in arrivals 2024–25 against rent growth June 2024–November 2026, r = +0.35: rents rose less where arrivals fell most.
- **Timing hurts:** the typical US rent went from $1,355 (December 2019) to $1,591 (December 2021) before the surge, and to $1,893 by November 2026. About 44% of the rise came first.

### H23. Mortgage rates, Fed holdings and prices
- **Sources:** [Freddie Mac](https://www.freddiemac.com/pmms), 1971–17 December 2026; [Fed H.4.1](https://www.federalreserve.gov/releases/h41/), weekly; Zillow (all read).
- **Shows:** Fed mortgage bonds $1.42tn in December 2019, peak $2.74tn on 13 April 2022, $1.87tn on 16 December 2026. Typical home value $244,047 (December 2019), $341,892 (June 2022), $360,918 (November 2026). Mortgage rate 7.15% now. **Hurts:** prices held when rates more than doubled.
- [Brookings](https://www.brookings.edu/articles/quantitative-easing-and-housing-inflation-post-covid) (read): Fed purchases equaled nearly 90% of growth in these bonds in 2020–22.

### H24. How far prices move when rates fall one point
- [New York Fed, 2021](https://libertystreeteconomics.newyorkfed.org/2021/09/the-housing-boom-and-the-decline-in-mortgage-rates) (read): about 2% in its data, under a tenth of what theory predicts; most studies under 5%. **Hurts** `cheap-credit`.
- IMF about 7%; European Central Bank about 5%; Treasury 4% in the early 2000s to 28% in 2022 (all *unverified*).

### H25. Homeownership by age
- **Source:** Census Housing Vacancy Survey, Table 19 (read): all 63.8% in early 1994, 68.5% in late 2002, 65.5% in Q3 2026. Under 35: 37.1%, 42.7%, 36.6%. Over 65: 77.4%, 80.8%, 79.0%.

### H26. Who holds housing wealth
- **Source:** Fed Distributional Financial Accounts, from 1989 (read): over-70s' share 17.9% in 2000, 29.8% in Q3 2026; under-40s' 17.4% to 12.7%. **Limit:** the over-70s are also a larger share of people, so show population share beside it.

### H27. Families with two or more earners
- **Source:** [Census Table F-12](https://www.census.gov/data/tables/time-series/demo/income-poverty/historical-income-families.html), 1947–2025 (read; shares computed): 39% in 1950, 46% in 1960, 54% in 1970, **58% in 1990**, 57% in 2000, **52% in 2025**. Leaving out families with no earner: 59%, 68%, 66% and 63% for 1970, 1990, 2000 and 2025.
- **Meaning:** the great rise came before 1990. Prices rose most afterwards.
- Johnson 2014 (read): no consistent significant effect of two-earner households on prices, though one cannot be ruled out. Couples in big metros: Costa and Kahn against Compton and Pollak (*unverified*).

## 3c. Chart plan

★ marks each viewpoint's strongest chart. No viewpoint uses a chart twice. Tables are never card visuals.

### Area A. Building and rents (6 charts)

| Chart | Form | Data | Observations | Card, and slice |
|---|---|---|---|---|
| **A1. New homes and rent growth in 104 metros** | scatterPlot | H1 | Metros that permitted most had the slowest rent growth; the pattern has exceptions | ★`build` 2: label Austin, San Antonio, New York, San Francisco |
| **A2. Rents in fast- and slow-building metros, 2015–2026** | lineChart, 4 lines | H1 | Austin's rents fell after 2022; New York's kept rising | `build` 3 |
| **A3. Homes completed per 1,000 people, 1968–2025** | lineChart | H5 | Building fell by two-thirds after 2006 and has only partly recovered | `build` 1 |
| **A4. What new buildings do to rents nearby** | estimateRange | H4 | Most studies find falls; Minneapolis is mixed | `build` 4 |
| **A5. Rents and homelessness by state** | scatterPlot | H6 | Dearer states have more homelessness | `build` 5 |
| **A6. Permits and home prices, 2015–2026** | scatterPlot | H2, H3 | Over ten years, prices do not track building | Crux on supply; both Fed studies in the text |

### Area B. Neighborhoods (7 charts)

| Chart | Form | Data | Observations | Card, and slice |
|---|---|---|---|---|
| **B1. What families want from a neighborhood** | barChart | H9 | Safety comes first | `our-neighborhoods` 1 |
| **B2. Violent crime and home values in California cities** | scatterPlot | H10 | Homes cost more where violent crime is lower; property crime shows little link | ★`our-neighborhoods` 2: Los Angeles metro, others as slices |
| **B3. What better schools add to a home's price** | estimateRange | H11 | The premium is real and modest | Report only until sourced |
| **B4. What new housing does nearby** | estimateRange | H12 | Effects differ by neighborhood and by type of housing | `our-neighborhoods` 3 |
| **B5. Where key workers can afford to live** | barChart | H14 | Teachers can rent in most metros and buy in fewer | `our-neighborhoods` 5, the trade-off |
| **B6. How residents voted on building reform, 2026** | barChart | outline, "Where things stand" | Voters in three places said no | `our-neighborhoods` 4 |
| **B7. The law on keeping people out, 1917–2026** | timeline | H15 | Racial bars were struck down; zoning by building type stayed | Report only |

### Area C. Renters, landlords and credit (7 charts)

| Chart | Form | Data | Observations | Card, and slice |
|---|---|---|---|---|
| **C1. Renters paying over 30% of income, 2001–2024** | lineChart | H16 | Nearly half of renters are overburdened | `homes-not-profit` 1; `fewer-people` 3, by income |
| **C2. Homes per 100 of the lowest-income renters, by state** | barChart | H17 | Every state falls short | `homes-not-profit` 2 |
| **C3. Rental houses owned by big investors, by metro** | barChart | H18 | Small nationally, large in some Southern metros | `homes-not-profit` 3 |
| **C4. What studies of rent control find** | stacked barChart | H19 | Rents fall in controlled homes; building often falls too | `homes-not-profit` 4 |
| **C5. Social housing as a share of homes** | barChart | H20 | The US has half the OECD average | ★`homes-not-profit` 5 |
| **C6. Mortgage rates, Fed mortgage bonds and home prices** | smallMultiples | H23 | Prices jumped while the Fed bought, and held when it stopped | ★`cheap-credit` 1 |
| **C7. How far prices rise when rates fall a point** | estimateRange | H24 | Most estimates are under 5% | `cheap-credit` 2 |

### Area D. People and households (7 charts)

| Chart | Form | Data | Observations | Card, and slice |
|---|---|---|---|---|
| **D1. New arrivals and new homes, 2010–2025** | lineChart | H13, H5 | Arrivals rose sevenfold from 2021 to 2024; completions rose by a fifth | `fewer-people` 1 |
| **D2. Every estimate of immigration's effect on rents and prices** | estimateRange | H21 | Most find a rise; its size is disputed | ★`fewer-people` 2 |
| **D3. Falling arrivals and rent growth by metro** | scatterPlot | H22 | A weak link | `fewer-people` 4 |
| **D4. Rents, arrivals and apartment completions, 2015–2026** | smallMultiples | H22, H5 | Rents jumped before the surge; completions peaked as rents eased | Crux on whether rents would fall |
| **D5. Homeownership by age, 1994–2026** | lineChart | H25 | Under-35s are back where they started | `cheap-credit` 3 |
| **D6. Housing wealth by age, 1989–2026** | lineChart | H26 | Over-70s' share rose; under-40s' fell | `cheap-credit` 4; crux on homes as savings (**ageing**) |
| **D7. Families with two or more earners, 1947–2025** | lineChart, prices in a second panel | H27 | The share peaked decades before prices did | Crux on what drives demand (**two-earner families**) |

## 3d. Problems for the human

1. **"Most other problems are downstream" does not hold.** Homelessness holds well. Births rest on one unreviewed model. Mobility and inequality hold in part. The growth claim should not be used.
2. **`our-neighborhoods` has a gap its data widen.** Safety tracks price, but ordinary new apartments are not shown to bring crime. Only supportive housing is.
3. **`cheap-credit` has more holders but weak numbers.** Most studies find small price effects.
4. **`fewer-people` has a timing problem.** Much of the rent rise came before the surge.
5. **Weak cards:** B5, C3, C4 and C1 by income need sources that were blocked.

### Blocked sources
BLS metro wages, GAO, Harvard Joint Center, CIS, Cato, FRED, HUD's memo, Stanford school data, ScienceDirect, and Vance's original post. FAIR's report was read in an archive copy.

### Data files
The shared `datasets/` folder cannot be written from this sandbox. Files are in `$TMPDIR/hd` (`/tmp/claude-501/hd`) and **will not survive a cleanup**: `zhvi.csv`, `zori.csv`, `zcity.csv` (Zillow); `cacr25.csv` (California DOJ); `sub.csv`, `pep.csv`, `pepst.csv`, `cb2024.txt`, `cb2025.txt`, `st*.txt`, `ma*.txt`, `comps2.xlsx`, `hvs.xlsx`, `vac.xlsx`, `f12.xlsx` (Census); `h41.zip`, `dfa.zip`, `scf.xlsx` (Fed); `pmms.csv` (Freddie Mac); `ph42.xlsx`, `hm13.xlsx` (OECD).

## Review of the chart plan (agent acting for the editor, 2026-12-23)

Rob asked for the default to be followed and choices flagged, so these stand
until he overrules them. They override 3c where they differ.

- **A crux can't show a chart.** A6, D3 and D7 go to `extra-charts/` unless a
  card takes them. D7 (two-earner families) is built anyway, because Rob asked.
- **D1 must not lead on "sevenfold since 2021".** 2021 was the pandemic low.
  Show arrivals and completions over the longest run, in comparable units, and
  word the observation against the pre-2020 level.
- **`fewer-people` 4 shows D4, not D3.** D3's link is weak. D4 shows rents,
  arrivals and completions together, including the record completions that also
  explain the easing.
- **B2:** look for a source beyond California first. If none is sound, the title
  and the card say California.
- **B6 rests on three picked votes.** Look for a national poll on whether towns
  or states should decide, or a full list of 2026 housing votes including those
  reformers won. If neither exists, the card is text only.
- **`fewer-people` 2 must read every study it draws.** An estimate seen only in
  a search summary or a news story is left off.
- **Same for C3 and C4:** no value from a search summary goes on a chart.
- **`lineChart` in the plan means `series`.**
