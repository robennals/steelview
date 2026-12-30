---
sources:
  - cissm-2025-trend-arms-punishment-and-the-bomb       # 1
  - cissm-2025-security-views-hardened-after-the-war    # 2
  - cissm-2024-bomb-support-rose-as-attacks-grew        # 3
  - cissm-2025-trend-officials-care-and-trust           # 4
  - cissm-2025-only-a-mild-uptick-toward-officials      # 5
  - cissm-2025-landline-phone-poll-after-the-war        # 6
  - cissm-2025-those-who-see-fear-more-critical         # 7
  - gallup-2026-leadership-approval-record-low          # 8
  - hengaw-2026-war-began-28-february                   # 9
series:
  title: 'Iranian views on arms and the regime, before and after the strikes'
  subtitle: 'CISSM landline phone polls, 2016–2025; Gallup phone poll, 2018–2026'
  description: >-
    What Iranians told CISSM's landline phone polls about arming their country, and about their rulers, in the years before and the months after the June 2025 strikes.
    Pick one with "Show as". Support for arms and the bomb: the share calling the missile programme very important, wanting any violation of Iran's territory punished, and wanting atomic bombs as well as nuclear power. Views of the rulers: whether government officials care what people like the respondent think, beside Gallup's measure of approval of the country's leadership.
    CISSM's polls ring landlines at random and Gallup's 2026 poll rang mobile phones, so people answer an interviewer.
  periodLabel: 'Poll date'
  coverage:
    from: '2016-03'
    to: '2026-08'
    note: >-
      Each line runs over the waves in which its question was asked, as CISSM's October 2025 trend tables list them; years in which a question was not asked are left out. CISSM asked about the bomb before 2022 too, but its trend table starts in July 2022. CISSM published no poll inside Iran after October 2025. Gallup's article gives its approval trend from 2018, with no 2025 reading; its other years are placed at the year, without their fieldwork month.
  events:
    - period: '2024-10-01'
      label: 'Iran fires missiles at Israel'
      note: 'Iran launched its second missile attack on Israel, after an exchange of strikes earlier in 2024. CISSM fielded its October 2024 poll while Iranians awaited Israel''s response.'
      source: 3
    - period: '2025-06'
      label: 'Twelve-Day War'
      note: 'Israel and the United States strike Iran, including its nuclear sites.'
      sources: [6, 2]
    - period: '2026-01'
      label: 'Protests crushed'
      note: 'Protests over inflation and the cost of living ended with thousands of protesters killed by security forces.'
      source: 8
    - period: '2026-02-28'
      label: 'US and Israeli strikes on Iran begin'
      source: 9
  source: cissm-2025-trend-arms-punishment-and-the-bomb
  readings:
    - id: arms-and-the-bomb
      label: 'Support for arms and the bomb'
      unit: percent
      valueLabel: '% of respondents, CISSM landline phone poll'
      valuesFrom: 'CISSM trend tables, October 2025, Q46.2, Q27 and Q48'
      note: >-
        Missile programme: the share saying it is "very important" for Iran to develop its missile program (Q46.2). Punish any violation: the share choosing "Iran should punish the perpetrators" whenever there is evidence of a violation of Iran's waters or airspace, over being careful not to let incidents grow (Q27). The bomb: the share preferring "to develop both atomic bombs and nuclear power" over nuclear power alone or no nuclear programme (Q48).
      lines:
        - name: 'Missile programme "very important"'
          coverage: {from: '2018-01', to: '2025-10'}
          points: [{period: '2018-01', value: 73.8}, {period: '2019-05', value: 72.0}, {period: '2021-09', value: 70.8}, {period: '2024-03', value: 74.2}, {period: '2025-10', value: 81.1}]
        - name: 'Punish any violation'
          coverage: {from: '2019-08', to: '2025-10'}
          points: [{period: '2019-08', value: 76.6}, {period: '2021-02', value: 72.3}, {period: '2024-03', value: 74.1}, {period: '2024-10', value: 71.5}, {period: '2025-10', value: 78.7}]
        - name: 'Want the bomb as well as nuclear power'
          coverage: {from: '2022-07', to: '2025-10'}
          points: [{period: '2022-07', value: 36.1}, {period: '2023-03', value: 37.5}, {period: '2024-03', value: 41.2}, {period: '2024-10', value: 46.5}, {period: '2025-10', value: 51.4}]
    - id: views-of-the-rulers
      label: 'Views of the rulers'
      unit: percent
      valueLabel: '% of respondents, phone polls'
      source: cissm-2025-trend-officials-care-and-trust
      valuesFrom: 'CISSM trend tables, October 2025, Q11 (CISSM lines)'
      note: >-
        CISSM (Q11) asks which comes closer to the respondent's view: "Most government officials care what people like me think" or "Most government officials DO NOT care what people like me think"; the rest chose neither or did not answer. Gallup asks adults whether they approve of the job performance of their country's leadership. They are different questions from different pollsters.
      lines:
        - name: "Officials don't care what I think (CISSM)"
          coverage: {from: '2016-03', to: '2025-10'}
          points: [{period: '2016-03', value: 47.9}, {period: '2024-03', value: 54.1}, {period: '2024-10', value: 52.3}, {period: '2025-10', value: 48.9}]
        - name: 'Officials care what I think (CISSM)'
          coverage: {from: '2016-03', to: '2025-10'}
          points: [{period: '2016-03', value: 40.1}, {period: '2024-03', value: 36.1}, {period: '2024-10', value: 37.7}, {period: '2025-10', value: 38.2}]
        - name: 'Approve of the leadership (Gallup)'
          coverage: {from: '2018', to: '2026-08'}
          source: gallup-2026-leadership-approval-record-low
          points: [{period: '2018', value: 45}, {period: '2019', value: 44}, {period: '2020', value: 43}, {period: '2021', value: 50}, {period: '2022', value: 44}, {period: '2023', value: 43}, {period: '2024', value: 47}, {period: '2026-08', value: 34}]
observationMarks:
  arms-support-jumped: {lines: ['Missile programme "very important"', 'Punish any violation', 'Want the bomb as well as nuclear power'], from: '2024-03', to: '2025-10'}
  bomb-support-was-already-rising: {lines: ['Want the bomb as well as nuclear power'], from: '2022-07', to: '2024-10'}
  nuclear-programme-flat: {lines: ['Missile programme "very important"'], from: '2024-03', to: '2025-10'}
  regime-views-barely-moved: {lines: ["Officials don't care what I think (CISSM)", 'Officials care what I think (CISSM)'], from: '2024-03', to: '2025-10'}
  phone-poll-and-fear: {lines: ["Officials don't care what I think (CISSM)", 'Officials care what I think (CISSM)'], at: '2025-10'}
  approval-fell-after-the-second-war: {lines: ['Approve of the leadership (Gallup)'], from: '2024', to: '2026-08'}
---
## Observations {#rally-after-strikes--observations-arms-and-the-bomb}

### After the June 2025 strikes, support for missiles, retaliation and the bomb reached record highs {#rally-after-strikes--arms-support-jumped}

In CISSM's landline phone poll of September–October 2025, a few months after the Twelve-Day War, 81% called developing the missile programme "very important", up from 74% in March 2024 and "the highest recorded over the last seven years". [2](#source-rally-after-strikes-2) [1](#source-rally-after-strikes-1) Seventy-nine percent said Iran should punish any violation of its territory, the most in six years. [2](#source-rally-after-strikes-2) And for the first time a slim majority, 51%, wanted Iran to "develop both atomic bombs and nuclear power", against 36% as recently as 2022. [2](#source-rally-after-strikes-2) [1](#source-rally-after-strikes-1) Asked what the war showed, 72% said Iran "must become much better armed"; 23% said it must cooperate more with world powers and limit its nuclear and missile capabilities. [2](#source-rally-after-strikes-2) That question was new in 2025, so it has no earlier reading.

## Subtleties {#rally-after-strikes--subtleties-arms-and-the-bomb}

### Support for the bomb was already rising as the attacks of 2024 grew {#rally-after-strikes--bomb-support-was-already-rising}

The share wanting the bomb climbed in every wave from 2022, and most of the rise came before the June 2025 strikes: from 41% in March 2024 to 47% in October 2024, after Iran and Israel struck each other directly. [1](#source-rally-after-strikes-1) CISSM wrote then that "additional major security threats or military action against Iran could convince a significant proportion of Iranians to support their country's pursuit of nuclear weapons". [3](#source-rally-after-strikes-3) The June 2025 strikes continued a rise that attacks had already started.

### Support for the nuclear programme itself did not rise {#rally-after-strikes--nuclear-programme-flat}

The share calling the nuclear programme "very important" was 73% in October 2025, against 74% in March 2024; CISSM found "a less pronounced rise in support for Iran's nuclear program after the Twelve-Day War than for its missile program". [2](#source-rally-after-strikes-2) What changed was the kind of programme people wanted, towards a bomb.

## Observations {#rally-after-strikes--observations-views-of-the-rulers}

### Views of the rulers rose only slightly after the strikes {#rally-after-strikes--regime-views-barely-moved}

CISSM found "notable signs of the 'rally-round-the-flag effect'", but on its rulers only "a mild uptick in attitudes toward government officials". [6](#source-rally-after-strikes-6) [5](#source-rally-after-strikes-5) The share saying officials "don't care what people like me think" fell from 54% in March 2024 to 49%, while those saying officials do care stayed at 38%. [5](#source-rally-after-strikes-5) [4](#source-rally-after-strikes-4) Attitudes toward the regime, CISSM wrote, "were not significantly more negative soon after the war than they had been before it". [5](#source-rally-after-strikes-5)

## Subtleties {#rally-after-strikes--subtleties-views-of-the-rulers}

### A landline poll, which fear may tilt a few points towards the rulers {#rally-after-strikes--phone-poll-and-fear}

CISSM's polls ring a random sample of landlines, and an interviewer asks the questions; its response rate was 50%. [6](#source-rally-after-strikes-6) Asked directly, 52% said they trusted "the authorities of the Islamic Republic"; asked through two list experiments, in which no one's own answer can be known, 44.1% and 46.5% did. CISSM puts the reluctance to admit distrust at 5–8 points. [5](#source-rally-after-strikes-5) The 22% who said Iranians are generally afraid to voice political opinions were far more critical of the system. [7](#source-rally-after-strikes-7) Fear would make views of the rulers look warmer. It would not explain the change in support for missiles, since earlier waves used the same method and found less.

### A year later, after a crackdown and a second war, approval of the leadership hit a record low {#rally-after-strikes--approval-fell-after-the-second-war}

Gallup's phone poll of August–September 2026 found 34% approving of the country's leadership, the first time on record it has fallen below 40%; 57% disapproved. [8](#source-rally-after-strikes-8) That came after security forces killed thousands of protesters in January 2026 and after the war that began on 28 February 2026, so it cannot separate the two. [8](#source-rally-after-strikes-8) [9](#source-rally-after-strikes-9) Gallup has no reading for 2025, and it asks a different question from CISSM.

## More {#rally-after-strikes--more-arms-and-the-bomb}

### About this data {#rally-after-strikes--about}

**Who was asked.** CISSM's October 2025 poll asked 1,000 Iranians by landline phone between 13 September and 13 October 2025, with a margin of error of ±3.1 points. [6](#source-rally-after-strikes-6) Gallup's 2026 poll asked 1,009 adults aged 15 and over by mobile phone, with a margin of error of ±4.6 points. [8](#source-rally-after-strikes-8)

**What is left out.** GAMAAN's online polls are not used; the chart keeps to phone polls of random samples. CISSM's single-wave questions (being "much better armed", trust in the authorities) are given in the text rather than drawn, since one reading is not a trend.

**Dates.** CISSM to October 2025; Gallup to September 2026.
