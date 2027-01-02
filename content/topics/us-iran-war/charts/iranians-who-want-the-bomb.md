---
sources:
  - cissm-2025-trend-arms-punishment-and-the-bomb       # 1
  - cissm-2024-bomb-support-rose-as-attacks-grew        # 2
  - cissm-2025-security-views-hardened-after-the-war    # 3
  - iaea-2026-cannot-verify-enriched-stock              # 4
  - gamaan-2026-59-percent-against-building-the-bomb    # 5
  - gamaan-2025-49-percent-against-the-bomb             # 6
  - gamaan-2026-online-sample-weighted-on-demographics-only # 7
series:
  title: 'Iranians who want the bomb'
  subtitle: 'What Iranians want their nuclear program to do, CISSM phone polls, 2022–2025'
  description: >-
    The share of Iranians who want their country to develop atomic bombs as well as nuclear power, beside those who want nuclear power alone or no nuclear program, in each of CISSM's landline phone polls from July 2022 to October 2025. The rounds of attacks on Iran in 2024 and the strikes of June 2025 are marked on the plot.
  periodLabel: 'Poll date'
  coverage:
    from: '2022-07'
    to: '2025-10'
    note: >-
      Each point is one CISSM poll, as its October 2025 trend table lists them (Q48). CISSM asked the question before 2022 too, but its trend table starts in July 2022. We found no CISSM poll inside Iran after October 2025, so the lines say nothing about views since the war of 2026. GAMAAN, which polls online, asked a different question in June 2026; its answers are given below and not drawn.
  events:
    - period: '2024-10-01'
      label: 'Iran fires missiles at Israel'
      note: 'After an exchange of strikes with Israel earlier in 2024, Iran launched its second missile attack on Israel. CISSM fielded its October 2024 poll while Iranians awaited Israel''s response.'
      onCard: 'Iran–Israel attacks'
      source: 2
    - period: '2025-06-13'
      until: '2025-06-24'
      label: 'Israel and the US strike Iran'
      note: 'The attacks on Iran, including its nuclear sites, ran from 13 to 24 June 2025.'
      onCard: '2025 strikes'
      source: 4
  source: cissm-2025-trend-arms-punishment-and-the-bomb
  readings:
    - id: nuclear-program-preference
      label: 'What Iranians want their nuclear program to do'
      unit: percent
      valueLabel: '% of respondents, CISSM landline phone poll'
      valuesFrom: 'CISSM trend tables, October 2025, Q48'
      note: >-
        CISSM asks: "Regarding Iran's nuclear program, please tell me which of the following courses of action you prefer for Iran". The rest volunteered "depends" or gave no answer.
      lines:
        - name: 'Atomic bombs as well as nuclear power'
          points: [{period: '2022-07', value: 36.1}, {period: '2023-03', value: 37.5}, {period: '2024-03', value: 41.2}, {period: '2024-10', value: 46.5}, {period: '2025-10', value: 51.4}]
        - name: 'Nuclear power only'
          points: [{period: '2022-07', value: 55.7}, {period: '2023-03', value: 53.4}, {period: '2024-03', value: 52.4}, {period: '2024-10', value: 44.8}, {period: '2025-10', value: 43.1}]
        - name: 'No nuclear program'
          points: [{period: '2022-07', value: 4.3}, {period: '2023-03', value: 3.8}, {period: '2024-03', value: 3.4}, {period: '2024-10', value: 3.7}, {period: '2025-10', value: 3.8}]
observationMarks:
  bomb-support-rose-with-attacks: {lines: ['Atomic bombs as well as nuclear power', 'Nuclear power only'], from: '2022-07', to: '2025-10', at: '2025-10'}
  most-of-the-rise-came-before-the-strikes: {lines: ['Atomic bombs as well as nuclear power'], from: '2024-03', to: '2024-10'}
  online-polls-find-most-against: {whole: true}
---
## Observations {#iranians-who-want-the-bomb--observations-nuclear-program-preference}

### After the 2025 strikes, a majority of Iranians wanted the bomb for the first time {#iranians-who-want-the-bomb--bomb-support-rose-with-attacks}

In CISSM's phone poll of September–October 2025, a few months after the strikes, 51.4% wanted Iran to "develop both atomic bombs and nuclear power", against 43.1% who wanted nuclear power alone. [1](#source-iranians-who-want-the-bomb-1) CISSM calls it "a slim majority", the first. [3](#source-iranians-who-want-the-bomb-3) In July 2022, 36.1% had wanted the bomb and 55.7% nuclear power alone. [1](#source-iranians-who-want-the-bomb-1)

## Subtleties {#iranians-who-want-the-bomb--subtleties-nuclear-program-preference}

### Most of the rise came in 2024, before the strikes {#iranians-who-want-the-bomb--most-of-the-rise-came-before-the-strikes}

Support for the bomb rose in every poll from 2022, and most steeply between March and October 2024, from 41.2% to 46.5%. [1](#source-iranians-who-want-the-bomb-1) Over those months Iran and Israel struck each other directly, and CISSM wrote that "additional major security threats or military action against Iran could convince a significant proportion of Iranians to support their country's pursuit of nuclear weapons". [2](#source-iranians-who-want-the-bomb-2) The June 2025 strikes continued a rise that attacks had already started.

### Online polls find more Iranians against the bomb than for it {#iranians-who-want-the-bomb--online-polls-find-most-against}

GAMAAN asked online whether "Iran should build nuclear weapons". In September 2025, 36% agreed and 49% were against. [6](#source-iranians-who-want-the-bomb-6) In June 2026, after that year's war, 27% agreed and 59% disagreed. [5](#source-iranians-who-want-the-bomb-5)

The two pollsters can't be compared directly. CISSM phones a random sample and asks people to choose between kinds of nuclear program. GAMAAN reaches users of tools that get around Iran's internet censorship, then weights the answers by age, gender, education and place. [7](#source-iranians-who-want-the-bomb-7)
