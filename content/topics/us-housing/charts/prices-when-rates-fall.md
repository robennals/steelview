---
sources: ["new-york-fed-2021-most-estimates-under-5-percent", "new-york-fed-2021-table-of-estimates", "dallas-fed-2023-prices-fall-1-6-percent-in-a-year", "gorea-2022-list-prices-fall-3-percent", "us-treasury-2024-effect-grew-to-28-percent", "rappoport-2016-average-6-9-percent", "ecb-2022-prices-fall-5-to-9-percent", "ehrenbergerova-2022-meta-analysis-1-2-percent", "new-york-fed-2021-theory-predicts-23-to-30-percent"]
figure:
  kind: "estimateRange"
  title: "How far prices rise when rates fall"
  subtitle: "Rise in home prices for a 1-point fall in rates: 16 estimates and a model"
  description: "Each row is one estimate of how much home prices rise when interest rates fall by one percentage point. Estimates drawn from data are set against what a standard economic model predicts."
  valueLabel: "Rise in home prices (%)"
  itemLabel: "Study"
  pointLabel: "Estimate"
  intervalLabel: "Range the study gives"
  nullValue: 0
  nullLabel: "No effect"
  domain: [0, 32]
  format: {unit: "percent", decimals: 1}
  sources: [1, 2]
  valuesFrom: "The New York Fed's table of estimates in The Housing Boom and the Decline in Mortgage Rates, and the figures quoted from each other study"
  note: "Several studies measured how far prices fall when rates rise; the chart shows the same size of change the other way round. Studies differ in the rate used and the time allowed. Ranges are across places, years or methods, not margins of error."
  estimates:
    - {label: "US Treasury staff: early 2000s to 2022", year: "2024", group: "Studies of the US", low: 4, high: 28, note: "After three years. The estimate rises over time, from about 4% in the early 2000s to about 28% in 2022, as more borrowers sat at the debt limit.", sources: [5]}
    - {label: "Rappoport, Federal Reserve Board", year: "2016", group: "Studies of the US", estimate: 6.9, low: 1.2, high: 9.6, note: "Average metro, with the lowest and highest metros. Worked out from a model fitted to data.", sources: [6]}
    - {label: "Davis and others", year: "2020", group: "Studies of the US", estimate: 3.4, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Adelino, Schoar and Severino", year: "2020", group: "Studies of the US", low: 1.3, high: 5.3, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Gorea and others", year: "2022", group: "Studies of the US", estimate: 3, note: "Asking prices, within one month. The authors put the wider literature at 3 to 8.", asPublished: "around 3%", sources: [4]}
    - {label: "Fuster and Zafar", year: "2021", group: "Studies of the US", estimate: 2.5, note: "From a survey of consumers. As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "New York Fed", year: "2021", group: "Studies of the US", estimate: 2, note: "The largest effect at any horizon.", sources: [2]}
    - {label: "Jarocinski and Smets", year: "2008", group: "Studies of the US", estimate: 2, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Dallas Fed: one to ten years", year: "2023", group: "Studies of the US", estimate: 1.6, low: 1.6, high: 4.4, note: "The dot is after one year; the range runs to ten years.", sources: [3]}
    - {label: "DeFusco and Paciorek", year: "2017", group: "Studies of the US", low: 1.5, high: 2, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Del Negro and Otrok", year: "2007", group: "Studies of the US", estimate: 0.8, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Williams: many countries", year: "2015", group: "Other countries, or many together", estimate: 6.3, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "European Central Bank: euro area", year: "2022", group: "Other countries, or many together", estimate: 5, low: 5, high: 9, note: "After about two years. The high end is when rates are already low.", sources: [7]}
    - {label: "Goodhart and Hofmann: many countries", year: "2008", group: "Other countries, or many together", estimate: 1.6, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Average of 37 studies, 45 countries", year: "2022", group: "Other countries, or many together", estimate: 1.2, note: "A change in the central bank's own rate, not the mortgage rate, after two years. Mortgage rates move less than that rate does.", sources: [8]}
    - {label: "Sa, Towbin and Wieladek: many countries", year: "2011", group: "Other countries, or many together", estimate: 1.2, note: "As listed in the New York Fed's table; the study itself was not checked.", sources: [2]}
    - {label: "Model, when mortgage rates are at 3%", year: "2021", group: "What a standard model predicts", estimate: 30, asPublished: "about 30", sources: [9]}
    - {label: "Model, when mortgage rates are at 4%", year: "2021", group: "What a standard model predicts", estimate: 23, asPublished: "about 23", sources: [9]}
observationMarks:
  most-under-five:
    rows: ["Davis and others", "Gorea and others", "Fuster and Zafar", "New York Fed", "Jarocinski and Smets", "DeFusco and Paciorek", "Del Negro and Otrok"]
  treasury-far-larger:
    rows: ["US Treasury staff: early 2000s to 2022"]
  theory-says-far-more:
    rows: ["Model, when mortgage rates are at 3%", "Model, when mortgage rates are at 4%"]
  averages-hide-timing: {whole: true}
---

## Observations {#prices-when-rates-fall--observations-prices-when-rates-fall}

### Most estimates are under 5% {#prices-when-rates-fall--most-under-five}

The New York Fed’s review found most studies put the rise at less than 5 percent for each point off the rate. [1](#source-prices-when-rates-fall-1) None on the chart finds no effect.

### A recent study finds a much larger effect {#prices-when-rates-fall--treasury-far-larger}

Treasury staff estimate the effect grew from about 4% in the early 2000s to about 28% in 2022. [5](#source-prices-when-rates-fall-5)

### The standard model predicts far more than most studies find {#prices-when-rates-fall--theory-says-far-more}

It implies a rise of about 23% when mortgage rates are at 4 percent, and about 30% when they are at 3 percent. [9](#source-prices-when-rates-fall-9)

## Subtleties {#prices-when-rates-fall--subtleties-prices-when-rates-fall}

### Small per point can still add up {#prices-when-rates-fall--averages-hide-timing}

Mortgage rates have at times fallen by several points, so a few percent for each point can become a larger rise. Effects also differ by place: they are bigger where it is hard to build. [6](#source-prices-when-rates-fall-6)

## More {#prices-when-rates-fall--more-prices-when-rates-fall}

An average across 37 studies gives 1.2% for the central bank’s own rate, and the authors say some published estimates are too high because striking results are printed more often. [8](#source-prices-when-rates-fall-8) The chart shows every estimate this report read, not every estimate made.
