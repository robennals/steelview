---
sources:
  - soundingmaps-2026-hormuz-attacks-by-month                # 1
  - csis-1990-tanker-war-attacks-peaked-december-1987         # 2
  - csis-1990-mine-on-us-frigate-led-to-praying-mantis        # 3
  - abc-2026-hormuz-attacks-record-october                    # 4
  - isw-2026-ceasefire-effectively-ended                      # 5
  - centcom-2026-blockade-135-ships-turned-back               # 6
  - white-house-2026-september-strikes-on-tankers             # 7
  - ap-2026-allies-told-prepare-renewed-strikes               # 8
  - isw-2026-ship-attacks-pressure-on-us                      # 9
  - defense-post-2026-jmic-22-ships-struck-december           # 10
series:
  title: 'Attacks on ships around the Strait of Hormuz'
  subtitle: 'Attacks on merchant ships each month of 2026, as confirmed by JMIC'
  description: >-
    The number of attacks on merchant ships in the Persian Gulf, the Strait of Hormuz, the Gulf of Oman and the Arabian Sea in each month from March to November 2026, as the Joint Maritime Information Center (JMIC) confirmed them. The line across the plot is the Tanker War's worst month, December 1987, when Iran and Iraq made 34 attacks on shipping between them. In April 1988 the US and Iran fought each other at sea.
  periodLabel: Month
  coverage:
    from: '2026-03'
    to: '2026-11'
    note: >-
      Sounding Maps counted, month by month, every event the JMIC's advisory notes classed as an attack on a merchant ship, leaving out suspicious approaches, near misses and US blockade actions; we found no monthly series published by the JMIC or UKMTO itself. The JMIC rarely names an attacker. Other counters differ: UKMTO's data gave "more than 35" attacks in October and "at least 22" in November. December is left out, as the count runs only to the 13th (9 attacks by then). The JMIC itself counted 22 ships struck in December, to the 29th, in the Strait of Hormuz alone, so that count is not comparable with these.
  events:
    - period: '2026-04-08'
      until: '2026-07-11'
      label: 'Ceasefire, then the June agreement'
      note: 'The ceasefire began on 8 April and the June agreement followed it; ISW/CTP judged it effectively ended in mid-July, when Iran declared the strait closed.'
      onCard: 'Ceasefire'
      source: 5
    - period: '2026-07-14'
      label: 'US blockade resumes'
      onCard: 'Blockade resumes'
      source: 6
    - period: '2026-09-01'
      label: 'US strikes Iranian tankers'
      onCard: 'US strikes tankers'
      source: 7
    - period: '2026-10-29'
      label: 'US tells allies to prepare for new strikes'
      note: 'US officials told allies to prepare for possible renewed strikes on Iran after the midterm elections, and for Iran to strike back at them.'
      source: 8
  source: soundingmaps-2026-hormuz-attacks-by-month
  readings:
    - id: attacks-per-month
      label: 'Attacks on merchant ships'
      unit: count
      valueLabel: 'Attacks on merchant ships in the month'
      note: >-
        The Tanker War comparison in the observations is Cordesman and Wagner's count of attacks on shipping by Iran and Iraq together in December 1987, the Tanker War's peak month. It covers the whole Gulf, a smaller area than the 2026 count. A 1980s count and the JMIC's are made differently, so the comparison is of scale, not exact.
      lines:
        - name: 'Attacks confirmed by JMIC'
          points: [{period: '2026-03', value: 15}, {period: '2026-04', value: 7}, {period: '2026-05', value: 6}, {period: '2026-06', value: 4}, {period: '2026-07', value: 11}, {period: '2026-08', value: 13}, {period: '2026-09', value: 13}, {period: '2026-10', value: 34}, {period: '2026-11', value: 29}]
observationMarks:
  attacks-rising-to-tanker-war-peak: {lines: ['Attacks confirmed by JMIC'], from: '2026-07', to: '2026-11', at: '2026-10'}
  tanker-war-ended-in-us-iran-battle: {lines: ['Attacks confirmed by JMIC'], at: '2026-10'}
---
## Observations {#hormuz-ship-attacks-2026--observations-attacks-per-month}

### Since the ceasefire ended, attacks on ships have risen to the Tanker War's peak {#hormuz-ship-attacks-2026--attacks-rising-to-tanker-war-peak}

During the ceasefire, attacks on merchant ships fell to 4 in June. Since the blockade resumed in July they have risen, to 34 in October and 29 in November, more than in any month of the open war. [1](#source-hormuz-ship-attacks-2026-1) UKMTO's data, reported by ABC News, also put October's attacks highest since the war began. [4](#source-hormuz-ship-attacks-2026-4) They went on in December: the JMIC counted 22 ships struck in the strait alone. [10](#source-hormuz-ship-attacks-2026-10)

ISW/CTP judges that the attacks are part of an Iranian campaign to press the United States to meet its demands. [9](#source-hormuz-ship-attacks-2026-9)

### The Tanker War's peak was followed by direct US–Iran fighting {#hormuz-ship-attacks-2026--tanker-war-ended-in-us-iran-battle}

In the Tanker War, attacks on shipping peaked in December 1987, with 34 attacks by Iran and Iraq between them. [2](#source-hormuz-ship-attacks-2026-2) In April 1988 a US frigate hit an Iranian mine, and the US struck back at Iranian oil platforms; in the fighting that followed, Iran lost "nearly half of its operational major ships". [3](#source-hormuz-ship-attacks-2026-3)

## More {#hormuz-ship-attacks-2026--more-attacks-per-month}

### About this data {#hormuz-ship-attacks-2026--about}

**Who counted.** The 2026 counts are Sounding Maps' tally of the incidents the JMIC's advisory notes classed as attacks. [1](#source-hormuz-ship-attacks-2026-1) The 1987 count is Cordesman and Wagner's, in their history of the Iran–Iraq war for CSIS. [2](#source-hormuz-ship-attacks-2026-2)

**What is left out.** Iranian attacks on US warships and on Gulf states' territory, and US strikes on Iran, are not counted. The count is of attacks, not of ships damaged.
