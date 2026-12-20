---
formerly: channel-crossings-and-irregular-arrivals/who-crosses
sources:
  - migration-observatory-2026-76pc-boat-arrivals-adult-men
  - home-office-2026-illegal-arrivals-table
series:
  title: Who crosses by small boat
  subtitle: Arrivals by age and sex, UK, 2018 to June 2026
  description: People detected arriving by small boat each year, by age and sex. The bands stack to that year's total.
  periodLabel: Year
  coverage:
    from: '2018'
    to: '2026'
    note: 2026 is January to June only, so its count is not finished.
  source: home-office-2026-illegal-arrivals-table
  readings:
    - id: who-crosses-count
      label: People arriving by small boat
      unit: count
      valueLabel: People detected arriving by small boat
      stacked: true
      valuesFrom: Home Office table Data_IER_D01, small boat arrivals summed by year, sex and age group
      note: "The last band is each year's total minus the others: adults whose sex was not recorded and people with neither age nor sex recorded. 2026 is January to June only."
      lines:
        - name: Men 18–24
          points: [{period: '2018', value: 39}, {period: '2019', value: 264}, {period: '2020', value: 1785}, {period: '2021', value: 9035}, {period: '2022', value: 14774}, {period: '2023', value: 9067}, {period: '2024', value: 11252}, {period: '2025', value: 11226}, {period: '2026', value: 3254, status: provisional}]
        - name: Men 25–39
          points: [{period: '2018', value: 185}, {period: '2019', value: 919}, {period: '2020', value: 3840}, {period: '2021', value: 11059}, {period: '2022', value: 15993}, {period: '2023', value: 9727}, {period: '2024', value: 13593}, {period: '2025', value: 16315}, {period: '2026', value: 4244, status: provisional}]
        - name: Men 40 and over
          points: [{period: '2018', value: 33}, {period: '2019', value: 164}, {period: '2020', value: 669}, {period: '2021', value: 1448}, {period: '2022', value: 2767}, {period: '2023', value: 1725}, {period: '2024', value: 2204}, {period: '2025', value: 2557}, {period: '2026', value: 648, status: provisional}]
        - name: Women
          points: [{period: '2018', value: 17}, {period: '2019', value: 188}, {period: '2020', value: 723}, {period: '2021', value: 2054}, {period: '2022', value: 3750}, {period: '2023', value: 2610}, {period: '2024', value: 3597}, {period: '2025', value: 4867}, {period: '2026', value: 1492, status: provisional}]
        - name: Under 18
          points: [{period: '2018', value: 25}, {period: '2019', value: 308}, {period: '2020', value: 1449}, {period: '2021', value: 4321}, {period: '2022', value: 8161}, {period: '2023', value: 5253}, {period: '2024', value: 5430}, {period: '2025', value: 5629}, {period: '2026', value: 1730, status: provisional}]
        - name: Not recorded
          points: [{period: '2018', value: 0}, {period: '2019', value: 0}, {period: '2020', value: 0}, {period: '2021', value: 609}, {period: '2022', value: 329}, {period: '2023', value: 1055}, {period: '2024', value: 740}, {period: '2025', value: 878}, {period: '2026', value: 516, status: provisional}]
observationMarks:
  most-arrivals-are-young-men: {lines: ["Men 18–24", "Men 25–39"], from: "2018", to: "2026"}
---
## Observations {#who-crosses--observations-who-crosses-count}

### Most people who cross are men aged 18 to 39 {#who-crosses--most-arrivals-are-young-men}

Men aged 18 to 39 are the majority in every year, and children are the next largest group in most. The Migration Observatory says women and children in many cases join later by family reunion. [2](#source-who-crosses-2) [1](#source-who-crosses-1)
