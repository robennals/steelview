---
formerly: decisions-law-and-diplomacy/pew-approval-series
sources:
  # 20
  - lawfare-2026-trump-says-60-day-limit-met
  - white-house-2026-war-powers-letter-march
  - white-house-2026-war-powers-letter-june-9
  - white-house-2026-war-powers-letter-june-26-28
  - white-house-2026-war-powers-letter-july-7
  - white-house-2026-war-powers-letter-iraq-july-27
  - white-house-2026-war-powers-letter-september
  - pew-2026-65-percent-disapprove-october
  - pew-2026-61-percent-disapprove-march
  - gallup-2026-63-percent-disapprove-of-war
  - quinnipiac-2026-53-percent-oppose-war
  - ap-2026-trump-no-strikes-productive-talks
  - isw-2026-plans-for-post-midterm-strikes
  - isw-2026-dni-iran-planning-attacks
  - isw-2026-mecca-pact-seeks-new-ceasefire
  - ap-2026-allies-told-prepare-renewed-strikes
  - centcom-2026-blockade-135-ships-turned-back
  - pew-2026-62-percent-disapprove-april
series:
  title: 'US approval of the Iran war'
  subtitle: "Pew's surveys, March, April and October 2026, with the war's main events"
  description: >-
    Share of US adults who approve of President Trump's handling of the military action against Iran, and who say using force was the right decision, in Pew's three surveys (March, April and early October 2026). The markers below the chart date the ceasefire, blockade, War Powers letters, memorandum of understanding, strikes and the latest reported plans.
  periodLabel: 'Survey fieldwork month'
  coverage:
    from: '2026-03'
    to: '2026-10'
    note: >-
      Pew asked both questions in March (16–22 March, 3,524 adults), in April (20–26 April, 5,103 adults) and from 28 September to 4 October (labelled October by Pew). Republicans and Democrats include leaners. Pew prints no Democratic figure for the right-decision question ("one-in-ten" in October), so that line is omitted. Its April article says only that "two-thirds of Republicans approve", so April has no Republican point. No newer Pew survey on the war had been found by 2 January 2027, so none covers the strikes that resumed on 1 January. Event markers run to 28 October 2026.
  events:
    - period: '2026-03-02'
      label: 'War Powers report cites Article II'
      note: '48-hour report on strikes begun 28 February, filed "consistent with" the War Powers Resolution.'
      source: 2
    - period: '2026-04-07'
      label: 'Ceasefire'
      note: 'The President ordered a two-week ceasefire on 7 April; it was then extended.'
      source: 3
    - period: '2026-04-13'
      label: 'US blockade of Iranian ports begins'
      source: 1
    - period: '2026-05-01'
      label: 'Letter: hostilities "have terminated"'
      note: 'Known only through quotation by Lawfare and Jack Goldsmith; the letter itself was not found on govinfo.'
      source: 1
    - period: '2026-06-08'
      label: 'Iran downs a US Apache; US strikes from 9 June'
      note: 'As reported in the President''s War Powers letter of 12 June.'
      source: 3
    - period: '2026-06-17'
      label: 'US–Iran memorandum of understanding signed'
      note: 'The President''s letter gives 17 June; ISW/CTP calls it "the June 18 MoU".'
      source: 4
    - period: '2026-06-26'
      label: 'US strikes on 26 and 28 June'
      note: 'After Iranian attacks on vessels on 25 and 27 June, per the President''s letter.'
      source: 4
    - period: '2026-07-07'
      label: 'US strikes resume; memorandum breaks down'
      source: 5
    - period: '2026-07-14'
      label: 'Blockade reimposed'
      source: 17
    - period: '2026-07-27'
      label: 'US strikes in Iraq on Iran-backed militias'
      source: 6
    - period: '2026-09-01'
      label: 'US strikes on Iran, including state oil tankers'
      note: 'AP reports no US strike on Iran since early September (as of 28 October).'
      source: 7
    - period: '2026-10-08'
      label: 'Trump: no attack before the 3 November midterms'
      source: 12
    - period: '2026-10-21'
      label: 'NYT: plans for a short operation after the midterms'
      note: 'As relayed by ISW/CTP.'
      source: 13
    - period: '2026-10-23'
      label: 'DNI memo: Iran in "advanced stages" of attack planning'
      note: 'As reported by ISW/CTP; the memo itself could not be fetched.'
      source: 14
    - period: '2026-10-26'
      label: 'Saudi, Pakistani and Turkish officials in Tehran; Qatari plan'
      note: 'Reported plan: Iran reopens Hormuz, US lifts the blockade, over five days. ISW/CTP reports no progress.'
      source: 15
    - period: '2026-10-28'
      label: 'US tells allies to prepare for possible renewed strikes'
      note: 'AP, citing two diplomats; no final decision by the President.'
      source: 16
  source: pew-2026-approval-by-party
  readings:
    - id: pew-handling
      label: 'Approve of Trump''s handling'
      unit: percent
      valueLabel: '% who approve'
      lines:
        - name: All adults
          color: grey
          points: [{period: '2026-03', value: 37}, {period: '2026-04', value: 36}, {period: '2026-10', value: 33}]
        - name: Rep/lean Rep
          color: red
          points: [{period: '2026-03', value: 69}, {period: '2026-10', value: 63}]
        - name: Dem/lean Dem
          color: blue
          points: [{period: '2026-03', value: 9}, {period: '2026-04', value: 9}, {period: '2026-10', value: 9}]
    - id: pew-right-decision
      label: 'Say using force was the right decision'
      unit: percent
      valueLabel: '% right decision'
      note: 'October total is Pew''s 34%, "down 4 percentage points from March" (38%).'
      lines:
        - name: All adults
          color: grey
          points: [{period: '2026-03', value: 38}, {period: '2026-04', value: 38}, {period: '2026-10', value: 34}]
        - name: Rep/lean Rep
          color: red
          points: [{period: '2026-03', value: 71}, {period: '2026-10', value: 65}]
observationMarks:
  majority-disapproves: {lines: ["All adults"], from: "2026-03", to: "2026-10", at: "2026-10"}
  republicans-support-but-falling: {lines: ["Rep/lean Rep"], from: "2026-03", to: "2026-10", at: "2026-10"}
  poll-wording: {lines: ["All adults"]}
---
## Observations {#pew-approval-series--observations-pew-handling}

### Approval of the President's handling has slipped {#pew-approval-series--majority-disapproves}

In Pew's surveys about a third of adults approve of the President's handling of the war, down slightly since March; Pew's separate question on whether force was the right decision moved the same way. Both were flat between March and April, so the slip came after that (chart). [8](#source-pew-approval-series-8) [9](#source-pew-approval-series-9) [18](#source-pew-approval-series-18)

Gallup in June and Quinnipiac in March, asking about the military action itself, also found majorities against (charts below). [10](#source-pew-approval-series-10) [11](#source-pew-approval-series-11)

### Most Republicans still approve, in falling numbers {#pew-approval-series--republicans-support-but-falling}

Pew finds the whole decline in approval came from Republicans; Democrats' views did not change. [8](#source-pew-approval-series-8) Republican support is still a clear majority in every poll here, highest in Quinnipiac's March poll and Gallup's June poll, which exclude leaners (charts below). [10](#source-pew-approval-series-10) [11](#source-pew-approval-series-11)

## Subtleties {#pew-approval-series--subtleties-pew-handling}

### Polls asked different questions {#pew-approval-series--poll-wording}

Pew asks about the President's handling and about whether force was the right decision; Gallup asks about approval of "this U.S. military action"; Quinnipiac about support for it. Gallup and Quinnipiac exclude leaners from their party groups; Pew includes them. The pollsters are shown separately for this reason. [8](#source-pew-approval-series-8) [10](#source-pew-approval-series-10) [11](#source-pew-approval-series-11)
