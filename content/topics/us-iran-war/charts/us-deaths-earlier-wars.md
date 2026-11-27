---
formerly: human-and-financial-costs-of-the-war/us-deaths-earlier-wars
sources:
  # 11
  - stance: supports
    quote: |-
      CBO estimates that as of August 1, 2026, the armed conflict with Iran has cost DoD approximately $38 billion. That amount reflects the costs of replacing expended munitions and equipment lost in battle, increased flying hours, other operations, and increased fuel costs. …

      if the level of violence remained as low as it was in May and June, an additional month of conflict would cost $2 billion; if the intensity of the conflict increased to roughly the level experienced in July, the cost per month would increase to $3 billion. …

      CBO relied on government databases and public reports because DoD did not respond to CBO's requests for information. …

      This past June, the Administration requested $87.6 billion in supplemental appropriations, of which $67.1 billion was for DoD to pay for the conflict. …

      relatively few U.S. forces have been involved compared with the much larger and longer U.S. operations in Iraq and Afghanistan …

      in the first quarter of 2027, inflation (measured year over year) in the price index for personal consumption expenditures (PCE) is now estimated to be 0.5 percentage points higher than the agency projected in February 2026, and core PCE inflation is estimated to be 0.3 percentage points higher
    title: Costs of the Armed Conflict With Iran (letter, 15 September 2026; archived 1 October 2026)
    url: https://web.archive.org/web/20261001081726id_/https://www.cbo.gov/publication/62756
    publisher: Congressional Budget Office
    date: '2026-09-15'
  # 16
  - stance: supports
    quote: |-
      Table 12. Operation Iraqi Freedom: Casualty Summary by Casualty Category (as of July 16, 2020) …
      Total Hostile Deaths 3,481 ...
      Total Nonhostile Deaths 937 ...
      Total Deaths 4,418 ...
      Total Wounded in Action 31,994 …

      [Operation Enduring Freedom] Total Deaths 2,349 ...
      Total Wounded In Action 20,149 …

      [Operation New Dawn] Total Deaths 74 …

      Table 8. Persian Gulf War: Casualty Summary (Desert Shield and Desert Storm; as of July 16, 2020) …
      Total Hostile Deaths 147 ...
      Total Nonhostile Deaths 235 ...
      Total In-Theater Deaths 382
    title: 'American War and Military Operations Casualties: Lists and Statistics (RL32492)'
    url: https://www.everycrsreport.com/files/2020-07-29_RL32492_e7d48d4caf03cdd007922fe2dc0d50d2a5594721.html
    publisher: Congressional Research Service
    date: '2020-07-29'
  - stance: supports
    quote: |-
      [Operation Epic Fury, monthly] "month_Year":"FEBRUARY 2026" … "tot_kia":"0" … "tot_acc":"0" … "tot_wia":"36" …
      "month_Year":"MARCH 2026" … "tot_kia":"7" … "tot_acc":"7" … "tot_total":"14" … "tot_wia":"342" …
      "month_Year":"APRIL 2026" … "tot_wia":"34" …
      "month_Year":"JUNE 2026" … "tot_wia":"5" …
      "month_Year":"JULY 2026" … "tot_kia":"0" … "tot_acc":"1" … "tot_wia":"0" …

      [Overseas Operations, monthly] "month_Year":"JULY 2026" … "tot_kia":"4" … "tot_acc":"0" … "tot_wia":"350" …
      "month_Year":"SEPTEMBER 2026" … "tot_acc":"2" … "tot_wia":"94" …
      "month_Year":"OCTOBER 2026" … "tot_acc":"1" … "tot_wia":"4" …

      [category totals]
      Epic Fury "total":"15", "casualty_CATEGORIES":"TOTAL DEATHS" …
      "airforce":"6","spaceforce":"0","total":"6", "casualty_CATEGORIES":"ACCIDENT" …
      "total":"8", "casualty_CATEGORIES":"TOTAL NON-HOSTILE DEATHS" …
      "total":"417", "casualty_CATEGORIES":"WOUNDED IN ACTION (WIA)" …
      Overseas Operations "total":"7", "casualty_CATEGORIES":"TOTAL DEATHS" …
      "total":"3", "casualty_CATEGORIES":"TOTAL NON-HOSTILE DEATHS" …
      "total":"448", "casualty_CATEGORIES":"WOUNDED IN ACTION (WIA)" …
      "extractionDate":"October 28, 2026"
    title: "Defense Casualty Analysis System: conflict casualty summaries, Operation Epic Fury and Overseas Operations (monthly and by category)"
    url: https://dcas.dmdc.osd.mil/dcas/app/conflictCasualties/oo
    fileUrl: https://dcas.dmdc.osd.mil/dcas/api/report/casualtySummary/monthly/oo
    localFile: datasets/dcas.dmdc.osd.mil/casualty-summary-monthly-oo.json
    publisher: US Department of Defense, Defense Casualty Analysis System
    date: 2026-10-28
comparison:
  title: 'US military deaths'
  subtitle: 'The Iran war, to 28 October 2026, beside the US wars in the region since 1990'
  description: >-
    Total US service member deaths in each war, hostile and non-hostile, as recorded by the Defense Department.
  unit: count
  valueLabel: 'US service members killed'
  sources: [2, 3]
  note: >-
    Iran war: DCAS, Operation Epic Fury plus Overseas Operations (15 + 7), extracted 28 October 2026, of which 11 hostile and 11 non-hostile. Earlier operations: CRS RL32492 as of 16 July 2020 (OIF 3,481 hostile and 937 non-hostile; Gulf War 147 hostile and 235 non-hostile deaths in the theatre of operations, from CRS Table 8 — the report's Table 1 gives 383). The Iran war has lasted eight months; the Gulf War ran August 1990–1991, OIF 2003–2010, OEF 2001–2014 and New Dawn 2010–2011, so this compares totals, not rates.
  items:
    - label: 'Iran war'
      subtitle: 'Iran, February–October 2026'
      value: 22
      highlight: true
    - label: 'Operation New Dawn'
      subtitle: 'Iraq, 2010–2011'
      value: 74
    - label: 'Gulf War'
      subtitle: 'Kuwait and Iraq, 1990–1991'
      value: 382
    - label: 'Operation Enduring Freedom'
      subtitle: 'Afghanistan, 2001–2014'
      value: 2349
    - label: 'Operation Iraqi Freedom'
      subtitle: 'Iraq, 2003–2010'
      value: 4418
observationMarks:
  us-deaths-small-share-of-iraq: {rows: ["Iran war", "Operation Iraqi Freedom"]}
---
## Observations {#us-deaths-earlier-wars--observations-us-deaths-earlier-wars}

### US deaths are a small fraction of the Iraq war's {#us-deaths-earlier-wars--us-deaths-small-share-of-iraq}

The Iran war's US deaths are about one two-hundredth of Operation Iraqi Freedom's (chart). [3](#source-us-deaths-earlier-wars-3) [2](#source-us-deaths-earlier-wars-2)

CBO attributes the war's lower cost to "relatively few U.S. forces" being involved compared with Iraq and Afghanistan. [1](#source-us-deaths-earlier-wars-1) The comparison is of totals: Iraq ran for years, this war for eight months.
