---
formerly: human-and-financial-costs-of-the-war/counter-methods
sources:
  - hrana-2026-war-deaths-by-day-39
  - hengaw-2026-7650-killed-in-40-days
  - who-2026-iran-deaths-to-september
  - airwars-2027-398-civilian-harm-incidents
  - airwars-2026-1443-civilians-killed-first-month
  - un-hrc-2026-red-crescent-787-killed
  - iran-international-2026-hra-59712-arrests
figure:
  kind: "dataTable"
  title: "How each count of Iranian deaths works"
  subtitle: "The counters found of the war's toll in Iran, 2026"
  description: "What each counter covers and how it counts. HRANA, its parent group HRA, and Hengaw separate civilians. HRANA's and Hengaw's counts stop at the April ceasefire; HRA's runs to late December. None covers the strikes that began on 1 January 2027."
  caption: "One row per counter"
  columns:
    - {key: "counter", label: "Counter", rowHeader: true, sortable: false}
    - {key: "covers", label: "Covers", sortable: false}
    - {key: "deaths", label: "Deaths", sortable: false}
    - {key: "civilians", label: "Civilians", sortable: false}
    - {key: "method", label: "Method", sortable: false}
  rows:
    - {counter: "HRANA", covers: "28 Feb – 7 Apr", deaths: "civilian, military and unclassified listed separately", civilians: {value: "1,701", sources: [1]}, method: "Incident by incident, minimum values; excludes state-media totals"}
    - {counter: "HRA (HRANA's parent)", covers: "28 Feb – late Dec", deaths: {value: "3,620", sources: [7]}, civilians: {value: "1,634", sources: [7]}, method: "Preliminary annual report, a minimum; method not given in the report relayed"}
    - {counter: "Hengaw", covers: "28 Feb – 8 Apr", deaths: {value: "7,650", sources: [2]}, civilians: {value: "1,030", sources: [2]}, method: "Not published"}
    - {counter: "Iranian authorities (via WHO)", covers: "28 Feb – end of June", deaths: {value: "3,375", sources: [3]}, civilians: "Not split", method: "Reported by national authorities; WHO does not count"}
    - {counter: "Iranian Red Crescent (via UN mission)", covers: "28 Feb – 3 Mar", deaths: {value: "787", sources: [6]}, civilians: "Not split", method: "Single statement"}
    - {counter: "Airwars", covers: "40-day war; June onward", deaths: {value: "Incidents, not deaths", sources: [4]}, method: "Tracks and publishes civilian-harm incidents"}
observationMarks:
  no-count-after-april: {rows: ["HRANA", "HRA (HRANA's parent)", "Hengaw", "Iranian authorities (via WHO)", "Airwars"]}
  airwars-uses-hrana: {rows: ["HRANA", "Airwars"]}
---
## Observations {#counter-methods--observations-counter-methods}

### Few death counts cover the fighting after April {#counter-methods--no-count-after-april}

HRANA's and Hengaw's counts end at the April ceasefire. [1](#source-counter-methods-1) [2](#source-counter-methods-2) After that there are the authorities' totals, Airwars' incident tallies, and one independent total: HRA's preliminary annual report, which counts at least 3,620 deaths to late December. [3](#source-counter-methods-3) [4](#source-counter-methods-4) [7](#source-counter-methods-7)

Airwars tracked 362 civilian-harm incidents in the 40-day war and 36 more after strikes resumed in June. [4](#source-counter-methods-4) In September WHO noted that the authorities had yet to report cumulative figures for after June. [3](#source-counter-methods-3)

### Other reports reuse HRANA's figures {#counter-methods--airwars-uses-hrana}

Airwars' one-month report of at least 1,443 civilians killed is HRANA's count, not a separate one. [5](#source-counter-methods-5)
