---
formerly: iran-nuclear-programme/series
sources:
  - iaea-2026-cannot-verify-enriched-stock
  - aca-2023-iran-meeting-nuclear-obligations
  - iaea-2019-stockpile-exceeds-300-kg-cap
  - iaea-2019-enriching-above-3-67-percent
  - iaea-2017-within-jcpoa-limits
  - iaea-2018-within-jcpoa-limits
  - iaea-2019-within-jcpoa-limits-may
  - iaea-2019-stockpile-241-kg-august
  - iaea-2020-stockpile-1020-kg
  - iaea-2021-cannot-verify-stockpile
  - iaea-2021-stockpile-2441-kg
  - aca-2023-attacks-and-enrichment-steps
series:
  title: "Iran's enriched-uranium stock"
  subtitle: 'All enrichment levels, from under 2% to 60%, February 2017 – 13 June 2025'
  description: >-
    Kilograms of uranium in Iran's enriched stock, as reported in each IAEA quarterly report, against the 2015 deal's limit of 202.8 kg. Most of it is low-enriched: of the IAEA's last estimate, for 13 June 2025, 440.9 kg was enriched to 60% and the rest to 20% or less. Weights are of the uranium alone, not of the uranium hexafluoride (UF6) gas it is enriched in. Figures were verified by inspectors to February 2021 and estimated by the IAEA after that. The last figure is the IAEA's estimate for 13 June 2025, the day Israel's strikes began; there is no later figure (as of 1 September 2026).
  periodLabel: 'Date the IAEA figure describes'
  coverage:
    from: '2017-02-18'
    to: '2025-06-13'
    note: >-
      The IAEA's quarterly reports under the 2015 deal began in February 2016, but the four 2016 reports state only that the stock "has not exceeded" the limit; the first published quantity is for 18 February 2017 (GOV/2017/10). The last is the estimate for 13 June 2025 in GOV/2026/50; the IAEA has published no figure for any later date, so the line stops there. To May 2019 the reports give "uranium enriched up to 3.67%", the only level Iran then held; from August 2019 they give the total at all levels. One extra point, 1 July 2019, comes from the IAEA's special report on the breach (GOV/INF/2019/8).
  notMeasuredSince:
    label: No IAEA stock figure since the strikes
    note: >-
      The IAEA stopped verification when the attacks began on 13 June 2025 and had withdrawn its inspectors by the end of June. Its September 2026 report says it "cannot provide any information on the current size, composition or whereabouts of the stockpile of enriched uranium in Iran".
    source: 1
    until: '2026-09-01'
  breaks:
    - period: '2021-05-22'
      label: 'IAEA estimates replace verified totals'
      lines: [Enriched stock (IAEA)]
      note: >-
        GOV/2021/28: "For this reporting period, the Agency has not been able to verify Iran's total enriched uranium stockpile", because it had lost access to its monitoring data on 23 February 2021. From this report on, each total is an IAEA estimate built from Iran's declarations and partial verification.
  events:
    - period: '2018-05-08'
      label: US leaves the 2015 deal
      note: President Trump announces US withdrawal from the JCPOA.
      source: 2
    - period: '2019-07-01'
      label: Stock limit exceeded
      note: The IAEA verifies 205.0 kg, above the 202.8 kg limit.
      sources: [3, 2]
    - period: '2019-07-08'
      label: Enrichment above 3.67% begins
      note: The IAEA's monitors show Iran enriching above the deal's 3.67% cap.
      source: 4
    - period: '2020-07-02'
      label: Natanz centrifuge plant hit by sabotage
      note: An explosion damages a centrifuge assembly building at Natanz. In September Iran announces a "more modern, larger and more comprehensive hall" to replace it.
      source: 12
    - period: '2020-11-27'
      label: Nuclear scientist Fakhrizadeh assassinated
      note: Within a week Iran's Guardian Council approves a law ordering enrichment to 20%.
      source: 12
    - period: '2021-01-04'
      label: 20% enrichment begins
      source: 12
    - period: '2021-02-23'
      label: IAEA loses monitoring data
      note: >-
        Iran stops applying the Additional Protocol; the IAEA loses access to its monitoring data and to complementary access visits.
      source: 10
    - period: '2021-04-11'
      label: Natanz power supply hit by sabotage
      source: 12
    - period: '2021-04-17'
      label: 60% enrichment begins
      note: Iran tells the IAEA on 13 April that it is moving to 60% "in response to the April 11 attack".
      sources: [10, 12]
    - period: '2025-06-13'
      label: Israeli strikes begin; US strikes 22 June
      note: >-
        Attacks on Iran's nuclear facilities ran from 13 to 24 June 2025. The IAEA stopped verification and had withdrawn its inspectors by the end of June.
      source: 1
  source: iaea-2026-last-estimate-of-60-percent-stock
  readings:
    - id: total-stock
      label: Total enriched stock, kg of uranium
      unit: count
      valueLabel: kg of uranium (not of UF6 gas)
      tickUnit: kg
      note: >-
        Each point is the figure in that quarter's IAEA report (sources 17–49, 51 and the series source), in kilograms of uranium. The deal's limit of 300 kg of UF6 gas "corresponds to 202.8 kg of uranium" in the IAEA's own conversion; it is drawn flat across the whole range for reference, although Iran stopped observing it in July 2019.
      reference: {value: 202.8, label: 'Limit under the 2015 deal'}
      lines:
        - name: Enriched stock (IAEA)
          glossary: enriched-uranium
          points: [{period: '2017-02-18', value: 101.7}, {period: '2017-05-27', value: 79.8}, {period: '2017-08-21', value: 88.4}, {period: '2017-11-05', value: 96.7}, {period: '2018-02-12', value: 109.5}, {period: '2018-05-14', value: 123.9}, {period: '2018-08-18', value: 139.4}, {period: '2018-11-04', value: 149.4}, {period: '2019-02-16', value: 163.8}, {period: '2019-05-20', value: 174.1}, {period: '2019-07-01', value: 205.0}, {period: '2019-08-19', value: 241.6}, {period: '2019-11-03', value: 372.3}, {period: '2020-02-19', value: 1020.9}, {period: '2020-05-20', value: 1571.6}, {period: '2020-08-25', value: 2105.4}, {period: '2020-11-02', value: 2442.9}, {period: '2021-02-16', value: 2967.8}, {period: '2021-05-22', value: 3241.0}, {period: '2021-08-30', value: 2441.3}, {period: '2021-11-06', value: 2489.7}, {period: '2022-02-19', value: 3197.1}, {period: '2022-05-15', value: 3809.3}, {period: '2022-08-21', value: 3940.9}, {period: '2022-10-22', value: 3673.7}, {period: '2023-02-12', value: 3760.8}, {period: '2023-05-13', value: 4744.5}, {period: '2023-08-19', value: 3795.5}, {period: '2023-10-28', value: 4486.8}, {period: '2024-02-10', value: 5525.5}, {period: '2024-05-11', value: 6201.3}, {period: '2024-08-17', value: 5751.8}, {period: '2024-10-26', value: 6604.4}, {period: '2025-02-08', value: 8294.4}, {period: '2025-05-17', value: 9247.6}, {period: '2025-06-13', value: 9874.9}]
observationMarks:
  deal-era-compliance: {lines: ["Enriched stock (IAEA)"], from: "2017-02-18", to: "2025-06-13"}
  breaches-after-us-exit: {lines: ["Enriched stock (IAEA)"], from: "2018-05-14", to: "2019-07-01", at: "2019-07-01"}
  total-stock-dips: {lines: ["Enriched stock (IAEA)"], from: "2021-05-22", to: "2024-08-17", at: "2021-08-30"}
  estimates-after-2021: {lines: ["Enriched stock (IAEA)"], from: "2021-02-16", to: "2025-06-13"}
  enrichment-stepped-up-after-attacks: {lines: ["Enriched stock (IAEA)"], from: "2020-05-20", to: "2021-05-22"}
---
## Observations {#irans-enriched-uranium-stock--observations-total-stock}

### The stock stayed under the deal's limit until about a year after the US left, then rose far above it {#irans-enriched-uranium-stock--deal-era-compliance}

Every IAEA report from February 2017 to May 2019 found the stock under the 2015 deal's limit and enrichment no higher than 3.67%. [5](#source-irans-enriched-uranium-stock-5) [7](#source-irans-enriched-uranium-stock-7) In August 2018 the IAEA said it had made complementary access visits "to all the sites and locations in Iran which it needed to visit". [6](#source-irans-enriched-uranium-stock-6)

In July 2019, about a year after the US left the deal, the IAEA found the stock over the limit. [3](#source-irans-enriched-uranium-stock-3) From then on it rose far above it (chart).

In 2016 Iran slightly exceeded the deal's cap on heavy water, a material that is not enriched uranium, and was back within the limit by December. [2](#source-irans-enriched-uranium-stock-2)

### The limits were broken only after the US left the deal {#irans-enriched-uranium-stock--breaches-after-us-exit}

The US left the deal in May 2018. A year later Iran said it would no longer be bound by the stock limits, and in July 2019 the IAEA confirmed the limit had been exceeded. [2](#source-irans-enriched-uranium-stock-2) [3](#source-irans-enriched-uranium-stock-3) A week later Iran began enriching above the deal's cap. [4](#source-irans-enriched-uranium-stock-4)

From there the stock rose in almost every quarter. [8](#source-irans-enriched-uranium-stock-8) [9](#source-irans-enriched-uranium-stock-9)

### Iran stepped up enrichment after the attacks of 2020 and 2021 {#irans-enriched-uranium-stock--enrichment-stepped-up-after-attacks}

After the July 2020 sabotage at Natanz, Iran announced a larger centrifuge hall. After the November 2020 assassination it passed a law ordering 20% enrichment, which began in January. Two days after the April 2021 attack it said it was moving to 60% "in response". [12](#source-irans-enriched-uranium-stock-12) [10](#source-irans-enriched-uranium-stock-10)

### The total dips when low-enriched uranium is fed into further enrichment {#irans-enriched-uranium-stock--total-stock-dips}

The total fell in four reports between 2021 and 2024. For August 2021 the IAEA gives the reason: uranium enriched to 2% was used "to produce uranium enriched up to 5%". [11](#source-irans-enriched-uranium-stock-11) The other reports record the falls without explaining them, so a dip in this line is not, on its own, a sign that Iran slowed down.

### Totals after February 2021 are IAEA estimates {#irans-enriched-uranium-stock--estimates-after-2021}

From February 2021 the IAEA lost access to its monitoring data, and from May 2021 it could no longer verify the total; each later figure is its estimate from Iran's declarations and partial checks. [10](#source-irans-enriched-uranium-stock-10) The final figure, for 13 June 2025, also rests on "the past operating records" of Iran's facilities. [13](#source-irans-enriched-uranium-stock-13)

## More {#irans-enriched-uranium-stock--more-total-stock}

### About this report's data {#irans-enriched-uranium-stock--about}

**What is measured.** The two charts are the IAEA's own quarterly figures for Iran's enriched uranium, in kilograms of uranium. Each point names its report in the Sources. The timelines, table and quotes collect dated statements; they are records of what was said, not measurements.

**Verified versus estimated.** Up to February 2021 the totals were verified by inspectors. After that they are IAEA estimates built from Iran's declarations, partial checks and past operating records (see the Method Changes under the first chart).

**Why the line stops in June 2025.** The IAEA has published no stock figure for any date after 13 June 2025. That is a gap in the measurement, not evidence that the stock is smaller or larger.

**No country comparison.** The IAEA reports that no other state without nuclear weapons produces 60% uranium, so there is no comparable series to chart beside Iran's.

**Single-party claims.** The damage figures come from the Pentagon briefing, Iranian officials and ISIS, and none has been independently checked. ISIS and FDD are Washington think tanks; their own estimates are labelled as theirs. The Reuters report on a 9–12-month timeline is read only through FDD.

**What this is commonly mistaken for.** 60% uranium is not weapons-grade uranium, and an estimate of time to weapons-grade uranium is not an estimate of time to a usable weapon.
