---
formerly: immigration-economy-and-public-finances/obr-gdp-per-person
sources:
  - stance: supports
    quote: "In the high migration scenario, net migration falls by around 160,000 from its current level to settle at 515,000 a year in 2028-29. … We also assume additional migrants have the same participation rate as the existing population. Based on these assumptions, GDP is 1.5 per cent higher in 2028-29, but GDP per person is largely unchanged."
    title: Economic and fiscal outlook – March 2024 (CP 1027), Box 2.3
    url: "https://obr.uk/docs/dlm_uploads/E03057758_OBR_EFO-March-2024_Web-AccessibleFinal.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-03-06"
  - stance: supports
    quote: "The yellow triangles show what would happen if the capital stock did not adjust at all in response to higher migration, making less capital available per worker and reducing overall productivity. GDP in 2028-29 is still higher but by a smaller amount (1 per cent), but GDP per person is then 0.4 per cent below our central forecast."
    title: Economic and fiscal outlook – March 2024 (CP 1027), Box 2.3
    url: "https://obr.uk/docs/dlm_uploads/E03057758_OBR_EFO-March-2024_Web-AccessibleFinal.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-03-06"
  - stance: supports
    quote: "This boosts the impact on GDP to 2.2 per cent in 2028-29 and raises GDP per person 0.8 per cent above our forecast. The impacts in the lower migration scenario, in which net migration settles at 115,000 in 2028-29, are symmetric."
    title: Economic and fiscal outlook – March 2024 (CP 1027), Box 2.3
    url: "https://obr.uk/docs/dlm_uploads/E03057758_OBR_EFO-March-2024_Web-AccessibleFinal.pdf"
    publisher: Office for Budget Responsibility
    date: "2024-03-06"
  - stance: supports
    quote: "While the level of net migration has a significant impact on the level of real GDP, the size and direction of the impact on real GDP per person, an indicator of living standards, is much more uncertain. Estimates in the economics literature tend to suggest that the impacts of different levels of net inward migration on real GDP per person are relatively small in either a positive or negative direction and depend on a number of uncertain factors."
    title: Economic and fiscal outlook – March 2026, Box 2.1
    url: "https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/"
    publisher: Office for Budget Responsibility
    date: "2026-03"
  - stance: supports
    quote: "Reflecting this revision, we have lowered our central forecast for overall net inward migration by around 60,000 people (50,000 adults) a year on average (Chart 2.6, right panel). This is driven entirely by a more negative assumption for net migration by British nationals. By 2030, this change reduces the adult population by around 200,000 relative to the November forecast."
    title: Economic and fiscal outlook – March 2026, paragraph 2.12
    url: "https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/"
    publisher: Office for Budget Responsibility
    date: "2026-03"
  - stance: supports
    quote: "The productivity and participation rate effects largely offset each other, so the change to the net migration forecast results in broadly unchanged potential output per person."
    title: Economic and fiscal outlook – March 2026, paragraph 2.14
    url: "https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/"
    publisher: Office for Budget Responsibility
    date: "2026-03"
  - stance: complicates
    quote: "Overall, in the medium term, net inward migration is likely to boost participation given migrants’ younger age composition. But the impact on productivity is much more uncertain."
    title: Economic and fiscal outlook – March 2026, Box 2.1
    url: "https://obr.uk/efo/economic-and-fiscal-outlook-march-2026/"
    publisher: Office for Budget Responsibility
    date: "2026-03"
  - stance: supports
    quote: "For the most recent, very large cohorts, we see surprising stability: after one full year in the UK labour market, each cohort from 2021 to 2023 was earning around 95% of the UK average, broadly similar to the pre-Brexit cohorts. However, there was a significant fall for those who arrived in 2024, to 90%."
    title: Upward mobility? Earnings trajectories for recent immigrants
    url: https://migrationobservatory.ox.ac.uk/resources/commentaries/upward-mobility-earnings-trajectories-for-recent-immigrants
    publisher: The Migration Observatory, University of Oxford
    date: 2026-05-29
figure:
  kind: barChart
  replaces: ["chart-obr-gdp"]
  title: 'GDP under higher net migration'
  subtitle: 'Per person and in total, if 200,000 a year higher, 2028-29'
  description: "Scenario estimates of output per person and total GDP in 2028-29 if net migration (arrivals minus departures) ran above forecast. Each bar is the difference from the Office for Budget Responsibility's central forecast, for each measure in the same three cases, in its March 2024 scenarios. The lower-migration scenario is the mirror image."
  valueLabel: "% difference from central forecast, 2028-29"
  categoryLabel: "Case"
  format: {unit: percent, decimals: 1}
  sources: [1, 2, 3]
  note: "The OBR describes the first case as \"largely unchanged\" and gives no number; it is plotted at zero. All three cases assume net migration 200,000 a year higher, settling at 515,000 in 2028-29."
  series:
    - {key: per-person, label: "GDP per person"}
    - {key: total, label: "Total GDP"}
  items:
    - label: "Nearly all adults on work visas"
      detail: "About 90% participation"
      values: {per-person: 0.8, total: 2.2}
    - label: "Migrants as productive as residents"
      detail: "Capital keeps pace"
      values: {per-person: {value: 0, qualifier: "about", asPublished: "largely unchanged"}, total: 1.5}
    - label: "Capital stock does not adjust"
      values: {per-person: -0.4, total: 1}
observationMarks:
  obr-per-head-effect-small: {rows: ["Nearly all adults on work visas", "Migrants as productive as residents", "Capital stock does not adjust"]}
  total-gdp-moves-with-migration: {rows: ["Nearly all adults on work visas", "Migrants as productive as residents", "Capital stock does not adjust"]}
  march-2026-revision: {rows: ["Migrants as productive as residents"]}
  obr-mirror-image: {whole: true}
  obr-participation-and-productivity: {rows: ["Nearly all adults on work visas", "Migrants as productive as residents"]}
  capital-does-not-adjust: {rows: ["Capital stock does not adjust"]}
---
## Observations {#obr-gdp-per-person--observations-obr-gdp-per-person}

### In the OBR's scenarios the effect on GDP per person is under 1%, up or down {#obr-gdp-per-person--obr-per-head-effect-small}

In March 2026 the OBR said effects on real GDP per person "are relatively small in either a positive or negative direction". [4](#source-obr-gdp-per-person-4) [7](#source-obr-gdp-per-person-7) In March 2024 scenarios, 200,000 more net migrants a year leave it "largely unchanged" if as productive as residents, 0.4% lower if the capital stock does not adjust, and 0.8% higher if nearly all adults arrive on work visas. [1](#source-obr-gdp-per-person-1) [2](#source-obr-gdp-per-person-2) [3](#source-obr-gdp-per-person-3)

### March 2026: a lower migration forecast left output per person unchanged {#obr-gdp-per-person--march-2026-revision}

After the ONS revised up emigration by British nationals, the OBR cut its net migration forecast by around 60,000 people a year, lowering the adult population in 2030 by around 200,000. Because the extra emigrants were assumed to be younger and lower-paid, the change left potential output per person "broadly unchanged". [5](#source-obr-gdp-per-person-5) [6](#source-obr-gdp-per-person-6)

### Total GDP is higher with more migration in every OBR case {#obr-gdp-per-person--total-gdp-moves-with-migration}

In the same scenarios total GDP in 2028-29 is 1.5 per cent higher with migrants as productive as residents, 1 per cent higher if capital does not adjust, and 2.2 per cent higher with very high participation. [1](#source-obr-gdp-per-person-1) [2](#source-obr-gdp-per-person-2) [3](#source-obr-gdp-per-person-3)

### If capital does not keep up, extra migrants leave output per person 0.4% lower {#obr-gdp-per-person--capital-does-not-adjust}

In the March 2024 scenarios, 200,000 more net migrants a year leave GDP per person 0.4% lower in 2028-29 if the capital stock does not adjust. [1](#source-obr-gdp-per-person-1) [2](#source-obr-gdp-per-person-2) [3](#source-obr-gdp-per-person-3)

## Subtleties {#obr-gdp-per-person--subtleties-obr-gdp-per-person}

### The lower-migration scenario {#obr-gdp-per-person--obr-mirror-image}

In the OBR's March 2024 scenarios, the lower-migration scenario is the mirror image. [1](#source-obr-gdp-per-person-1) [2](#source-obr-gdp-per-person-2) [3](#source-obr-gdp-per-person-3)

### Participation and productivity {#obr-gdp-per-person--obr-participation-and-productivity}

In March 2026 the OBR summarised the literature. It adds that migration is likely to raise participation, because migrants are younger, but that the effect on productivity "is much more uncertain". [4](#source-obr-gdp-per-person-4) [7](#source-obr-gdp-per-person-7)
