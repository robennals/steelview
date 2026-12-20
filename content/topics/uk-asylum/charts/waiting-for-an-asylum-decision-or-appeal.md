---
formerly: asylum-backlog-accommodation-and-cost/series
sources:
  - home-office-2026-40168-awaiting-initial-decision
  - home-office-2026-awaiting-decision-down-77pc
  - home-office-2026-tribunal-asylum-caseload-up
  - ministry-of-justice-2026-open-caseload-by-type-table
  - ministry-of-justice-2026-appeals-take-65-weeks
  - ministry-of-justice-2026-45pc-disposals-determined
  - ministry-of-justice-2026-tribunal-receipts-rose-steeply
  - nao-2025-decisions-quadrupled-2023
  - nao-2025-68pc-of-refused-appeal
  - home-office-2026-cases-in-system-fourfold
  - home-office-2026-appeal-breakdown-unavailable
  - home-office-2026-more-decision-makers-more-decisions
  - home-office-2026-ima-put-claims-on-hold
  - home-office-2026-appeals-caseload-80333
  - nao-2025-41pc-of-sample-still-open
  - home-office-2026-16021-in-hotels-down-50pc
  - home-office-2026-claims-rise-grew-backlog
series:
  title: 'Waiting for an asylum decision or appeal'
  subtitle: 'Initial decisions and open tribunal appeals, UK, 2015–2026'
  description: >-
    Quarter-end counts of people waiting for an initial Home Office decision on an asylum claim, and of asylum and protection appeals open at the First-tier Tribunal (Immigration and Asylum Chamber), June 2015 to June 2026.
  periodLabel: Quarter ending
  coverage:
    from: 2015-06
    to: 2026-06
    note: >-
      The chart starts in June 2015 because the tribunal's open caseload by case type (table FIA_4) is only published from 2015/16; the Home Office series of people awaiting an initial decision (Asy_D03) runs from June 2010, and its earlier values are quoted in the observations. The two lines count different things. The Home Office line counts people, main applicants and dependants together, still waiting for a first decision. The tribunal line counts open appeals in the Asylum/Protection/Revocation of Protection category, which since the Immigration Act 2014 covers asylum appeals plus protection and revocation-of-protection appeals; it excludes human-rights appeals (31,459 open in June 2026), some of which arise from asylum cases. Tribunal quarters are financial-year quarters (Q1 2026/27 ends in June 2026). The Home Office also published a count of people "pending further review" after an initial decision, but it stopped at December 2022 and its own notes say it may be an undercount, so it is not charted. Values were summed from the Asy_D03 dataset (all nationalities, sexes and durations; application stage "Pending initial decision") and read from table FIA_4.
  breaks:
    - period: 2023-03
      label: Home Office moves to a new casework system
      lines: [People awaiting an initial decision]
      note: >-
        Home Office Asy_D03 note: "For data snapshots up to (and including) December 2022, the data extracted includes any claims (still under consideration) which were lodged since 1 April 2006. Due to immigration data being extracted from a new case working system, for data snapshots from (and including) March 2023 onwards, the data extracted includes any claims (still under consideration) which were lodged since 5 March 2007."
  source: home-office-2026-claims-awaiting-decision-dataset
  readings:
    - id: queue
      label: People and appeals waiting
      unit: count
      valueLabel: Waiting at the end of the quarter
      note: >-
        The initial-decision line is people; the appeals line is open appeals. They are shown together to show where the queue sits, not to be added into one total.
      source: ministry-of-justice-2026-open-caseload-dataset
      lines:
        - name: People awaiting an initial decision
          glossary: initial-decision
          points:
            - period: '2015-06'
              value: 16163
            - period: '2015-09'
              value: 19447
            - period: '2015-12'
              value: 22147
            - period: '2016-03'
              value: 23645
            - period: '2016-06'
              value: 25736
            - period: '2016-09'
              value: 27252
            - period: '2016-12'
              value: 27857
            - period: '2017-03'
              value: 27048
            - period: '2017-06'
              value: 27709
            - period: '2017-09'
              value: 28359
            - period: '2017-12'
              value: 29522
            - period: '2018-03'
              value: 29264
            - period: '2018-06'
              value: 29984
            - period: '2018-09'
              value: 32199
            - period: '2018-12'
              value: 35855
            - period: '2019-03'
              value: 38968
            - period: '2019-06'
              value: 40960
            - period: '2019-09'
              value: 45255
            - period: '2019-12'
              value: 51228
            - period: '2020-03'
              value: 51906
            - period: '2020-06'
              value: 54073
            - period: '2020-09'
              value: 60548
            - period: '2020-12'
              value: 64895
            - period: '2021-03'
              value: 66185
            - period: '2021-06'
              value: 70905
            - period: '2021-09'
              value: 83733
            - period: '2021-12'
              value: 100564
            - period: '2022-03'
              value: 109735
            - period: '2022-06'
              value: 122213
            - period: '2022-09'
              value: 143377
            - period: '2022-12'
              value: 160919
            - period: '2023-03'
              value: 172758
            - period: '2023-06'
              value: 175457
            - period: '2023-09'
              value: 165411
            - period: '2023-12'
              value: 128786
            - period: '2024-03'
              value: 118329
            - period: '2024-06'
              value: 118882
            - period: '2024-09'
              value: 133409
            - period: '2024-12'
              value: 124802
            - period: '2025-03'
              value: 109536
            - period: '2025-06'
              value: 90812
            - period: '2025-09'
              value: 80841
            - period: '2025-12'
              value: 64426
            - period: '2026-03'
              value: 48758
            - period: '2026-06'
              value: 40168
        - name: Asylum and protection appeals open at the tribunal
          points:
            - period: '2015-06'
              value: 8243
            - period: '2015-09'
              value: 8754
            - period: '2015-12'
              value: 10497
            - period: '2016-03'
              value: 11660
            - period: '2016-06'
              value: 11848
            - period: '2016-09'
              value: 11361
            - period: '2016-12'
              value: 10143
            - period: '2017-03'
              value: 7029
            - period: '2017-06'
              value: 5799
            - period: '2017-09'
              value: 5543
            - period: '2017-12'
              value: 6407
            - period: '2018-03'
              value: 6735
            - period: '2018-06'
              value: 7007
            - period: '2018-09'
              value: 6621
            - period: '2018-12'
              value: 5972
            - period: '2019-03'
              value: 5470
            - period: '2019-06'
              value: 5534
            - period: '2019-09'
              value: 5259
            - period: '2019-12'
              value: 5285
            - period: '2020-03'
              value: 5112
            - period: '2020-06'
              value: 5209
            - period: '2020-09'
              value: 6156
            - period: '2020-12'
              value: 6451
            - period: '2021-03'
              value: 6655
            - period: '2021-06'
              value: 7041
            - period: '2021-09'
              value: 7177
            - period: '2021-12'
              value: 7007
            - period: '2022-03'
              value: 6717
            - period: '2022-06'
              value: 6319
            - period: '2022-09'
              value: 6386
            - period: '2022-12'
              value: 7173
            - period: '2023-03'
              value: 7510
            - period: '2023-06'
              value: 7601
            - period: '2023-09'
              value: 9380
            - period: '2023-12'
              value: 19459
            - period: '2024-03'
              value: 27133
            - period: '2024-06'
              value: 33227
            - period: '2024-09'
              value: 34234
            - period: '2024-12'
              value: 41987
            - period: '2025-03'
              value: 50976
            - period: '2025-06'
              value: 59925
            - period: '2025-09'
              value: 69670
            - period: '2025-12'
              value: 80333
            - period: '2026-03'
              value: 87450
            - period: '2026-06'
              value: 90341
observationMarks:
  queue-moved-to-appeals: {lines: ["People awaiting an initial decision", "Asylum and protection appeals open at the tribunal"], from: "2022-06", to: "2026-06"}
  backlog-and-hotels-below-peaks: {lines: ["People awaiting an initial decision"], from: "2023-06", to: "2026-06"}
  why-the-queue-rose-and-fell: {lines: ["People awaiting an initial decision"], from: "2021-06", to: "2026-06"}
  two-in-five-appeals-allowed: {lines: ["Asylum and protection appeals open at the tribunal"]}
  people-and-appeals-are-different-counts: {lines: ["People awaiting an initial decision", "Asylum and protection appeals open at the tribunal"], at: "2026-06"}
  whole-system-is-larger: {lines: ["People awaiting an initial decision"], at: "2024-06"}
  appeals-queue-fourteen-times: {lines: ["Asylum and protection appeals open at the tribunal"], from: "2022-06", to: "2026-06"}
---
## Observations {#waiting-for-an-asylum-decision-or-appeal--observations-queue}

### The first-decision queue is 77% below its June 2023 peak {#waiting-for-an-asylum-decision-or-appeal--backlog-and-hotels-below-peaks}

40,168 people were waiting for an [initial decision](#glossary-initial-decision) at the end of June 2026, 77% fewer than at the June 2023 peak of 175,457 and the lowest number since June 2019. The queue is still longer than it was through the 2010s: it grew from 7,240 in December 2010 to 35,855 in December 2018. [1](#source-waiting-for-an-asylum-decision-or-appeal-1) [2](#source-waiting-for-an-asylum-decision-or-appeal-2)

Hotel use fell by the same order: 16,021 supported asylum seekers were in hotels at the end of June 2026, 71% below the peak of 56,018 in September 2023 (see the accommodation charts below). [16](#source-waiting-for-an-asylum-decision-or-appeal-16)

### Open asylum appeals are more than fourteen times their June 2022 level {#waiting-for-an-asylum-decision-or-appeal--appeals-queue-fourteen-times}

Open asylum and protection appeals at the [First-tier Tribunal](#glossary-first-tier-tribunal) rose from 6,319 at the end of June 2022 to 90,341 at the end of June 2026, more than fourteen times as many. [3](#source-waiting-for-an-asylum-decision-or-appeal-3) [4](#source-waiting-for-an-asylum-decision-or-appeal-4)

### The queue has moved into the appeals system {#waiting-for-an-asylum-decision-or-appeal--queue-moved-to-appeals}

As the first-decision queue shrank, the tribunal's queue grew. Open asylum and protection appeals at the First-tier Tribunal rose from 6,319 at the end of June 2022 to 90,341 at the end of June 2026, more than fourteen times as many. By June 2026 the appeals line was more than twice the first-decision line, though the two count different things (see Subtleties). [3](#source-waiting-for-an-asylum-decision-or-appeal-3) [4](#source-waiting-for-an-asylum-decision-or-appeal-4)

The National Audit Office traces this to the push to clear the legacy backlog: the Home Office made more than four times as many initial decisions in 2023 as in 2022, and "this shifted pressure into the appeals stage where constraints on legal and judicial capacity created another backlog". The tribunal dates the steep rise in new asylum appeals to late 2023 and the same backlog clearance, and the Home Office's accounts attribute it to "higher volumes of initial asylum decisions flowing into the tribunal system". [8](#source-waiting-for-an-asylum-decision-or-appeal-8) [7](#source-waiting-for-an-asylum-decision-or-appeal-7) [14](#source-waiting-for-an-asylum-decision-or-appeal-14)

Most refusals are appealed: the Home Office's evidence to the NAO is that 68% of people refused at initial decision in 2024-25 lodged an appeal. An asylum or protection appeal took a mean of 72 weeks to clear in April to June 2026. New appeals have started to fall in the latest two quarters, but the open caseload was still rising in June 2026. [9](#source-waiting-for-an-asylum-decision-or-appeal-9) [5](#source-waiting-for-an-asylum-decision-or-appeal-5) [7](#source-waiting-for-an-asylum-decision-or-appeal-7) [4](#source-waiting-for-an-asylum-decision-or-appeal-4)

### Why the first-decision queue rose, and why it fell {#waiting-for-an-asylum-decision-or-appeal--why-the-queue-rose-and-fell}

- **2021 to 2023: more claims, few decisions.** Claims rose between the years to June 2021 and June 2023 while initial decisions stayed comparatively low, so the queue grew. [17](#source-waiting-for-an-asylum-decision-or-appeal-17)
- **March 2023 to mid-2024: decisions on hold.** Many claims made on or after 7 March 2023 could not be decided under the Illegal Migration Act, until the government removed its retrospective application in July 2024. The queue rose again in late 2024 before falling. [13](#source-waiting-for-an-asylum-decision-or-appeal-13)
- **From late 2024: more decisions.** The Home Office attributes the fall to more decision makers and higher productivity; the queue has fallen every quarter since decision making fully resumed in October to December 2024. [12](#source-waiting-for-an-asylum-decision-or-appeal-12) [13](#source-waiting-for-an-asylum-decision-or-appeal-13)

### About two in five asylum appeals decided by a judge are allowed {#waiting-for-an-asylum-decision-or-appeal--two-in-five-appeals-allowed}

39% of asylum and protection appeals determined at a hearing or on the papers in April to June 2026 were allowed. That share excludes appeals that ended without a judge's decision: across all appeal types, 29% of the quarter's disposals were withdrawn and 17% struck out for an unpaid fee. [6](#source-waiting-for-an-asylum-decision-or-appeal-6)

## Subtleties {#waiting-for-an-asylum-decision-or-appeal--subtleties-queue}

### People and appeals are different counts {#waiting-for-an-asylum-decision-or-appeal--people-and-appeals-are-different-counts}

The first-decision line counts people, including dependants; the tribunal line counts open appeals in the asylum, protection and revocation-of-protection category. Human-rights appeals are a separate category (31,459 open in June 2026), and some of them arise from asylum cases. Adding the two lines would mix units, so the chart shows where the queue sits rather than one total. [4](#source-waiting-for-an-asylum-decision-or-appeal-4)

### The whole asylum caseload is larger than either line, and its latest count is from 2024 {#waiting-for-an-asylum-decision-or-appeal--whole-system-is-larger}

The Home Office's count of all cases in the asylum system, including people awaiting an appeal outcome or removal, rose from 55,814 in June 2014 to 224,742 in June 2024, when 40% were awaiting an initial decision. It has not been published beyond June 2024 because of a change of casework system. The NAO also found that 41% of a sample of people who claimed in January 2023 had open claims that were neither awaiting an appeal nor further submissions, and had not been removed. [10](#source-waiting-for-an-asylum-decision-or-appeal-10) [11](#source-waiting-for-an-asylum-decision-or-appeal-11) [15](#source-waiting-for-an-asylum-decision-or-appeal-15)
