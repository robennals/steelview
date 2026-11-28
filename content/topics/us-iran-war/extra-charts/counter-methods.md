---
formerly: human-and-financial-costs-of-the-war/counter-methods
sources:
  - hrana-human-aggregated-data-since-beginning
  - hengaw-organization-according-data-collected-hengaw
  - world-health-key-affected-countries-displaced
  - airwars-over-days-airwars-tracked
  - airwars-least-civilians-have-been
  - un-human-march-iranian-red-crescent
figure:
  kind: "dataTable"
  title: "How each count of Iranian deaths works"
  subtitle: "The five counters found of the war's toll in Iran, 2026"
  description: "What each counter covers and how it counts. Only the first two separate civilians, and their counts stop at the April ceasefire."
  caption: "One row per counter"
  columns:
    - {key: "counter", label: "Counter", rowHeader: true, sortable: false}
    - {key: "covers", label: "Covers", sortable: false}
    - {key: "deaths", label: "Deaths", sortable: false}
    - {key: "civilians", label: "Civilians", sortable: false}
    - {key: "method", label: "Method", sortable: false}
  rows:
    - {counter: "HRANA", covers: "28 Feb – 7 Apr", deaths: "civilian, military and unclassified listed separately", civilians: {value: "1,701", sources: [1]}, method: "Incident by incident, minimum values; excludes state-media totals"}
    - {counter: "Hengaw", covers: "28 Feb – 8 Apr", deaths: {value: "7,650", sources: [2]}, civilians: {value: "1,030", sources: [2]}, method: "Not published"}
    - {counter: "Iranian authorities (via WHO)", covers: "28 Feb – 21 Jul", deaths: {value: "3,375", sources: [3]}, civilians: "Not split", method: "Reported by national authorities; WHO does not count"}
    - {counter: "Iranian Red Crescent (via UN mission)", covers: "28 Feb – 3 Mar", deaths: {value: "787", sources: [6]}, civilians: "Not split", method: "Single statement"}
    - {counter: "Airwars", covers: "40-day war; June onward", deaths: {value: "Incidents, not deaths", sources: [4]}, method: "Tracks and publishes civilian-harm incidents"}
observationMarks:
  no-count-after-april: {rows: ["HRANA", "Hengaw", "Iranian authorities (via WHO)", "Airwars"]}
  airwars-uses-hrana: {rows: ["HRANA", "Airwars"]}
---
## Observations {#counter-methods--observations-counter-methods}

### No death count covers the fighting after April except the government's {#counter-methods--no-count-after-april}

HRANA's and Hengaw's counts end at the April ceasefire. [1](#source-counter-methods-1) [2](#source-counter-methods-2) After that, only the authorities' totals and Airwars' incident tallies exist. [3](#source-counter-methods-3) [4](#source-counter-methods-4)

Airwars tracked 267 civilian-harm incidents before the ceasefire and 34 more after strikes resumed in June. [4](#source-counter-methods-4) WHO notes the authorities have yet to publish cumulative figures. [3](#source-counter-methods-3)

### Other reports reuse HRANA's figures {#counter-methods--airwars-uses-hrana}

Airwars' one-month report of at least 1,443 civilians killed is HRANA's count, not a separate one. [5](#source-counter-methods-5)
