---
sources:
  - gamaan-2021-blame-corruption-more-than-sanctions
  - gamaan-2021-most-want-world-powers-to-act-on-rights
  - gamaan-2023-west-should-pressure-regime
  - gamaan-2023-targeted-measures-backed
  - gamaan-2023-online-sample-weighted-on-2017-vote
  - gamaan-2025-most-worried-by-snapback-sanctions
  - cissm-2025-sanctions-hurt-but-mismanagement-hurts-more
  - cissm-2025-trend-sanctions-impact-and-blame
  - cissm-2025-sanctions-relief-required-in-any-deal
  - cissm-2025-landline-phone-poll-after-the-war
  - cissm-2025-those-who-see-fear-more-critical
  - gamaan-2026-protest-seen-as-route-to-change-more-than-sanctions
  - gamaan-2026-views-on-intervention-before-and-after-war
  - gamaan-2026-online-sample-weighted-on-demographics-only
  - gamaan-2026-most-say-agreement-does-not-serve-iranians
figure:
  kind: sliceExplorer
  title: 'Iranian views on sanctions and outside pressure'
  subtitle: 'GAMAAN online and CISSM phone polls inside Iran, 2021–2026'
  description: >-
    Answers inside Iran to eleven poll questions on sanctions, pressure from abroad and military intervention; pick a question to see its answers.
    Each question names its method and fieldwork month. GAMAAN polls online, through tools for getting round censorship; CISSM, at the University of Maryland, polls landlines by phone.
    The December 2022 questions were asked during the protests of that winter, before the 2025 and 2026 wars.
  sources: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15]
  valuesFrom: 'CISSM trend tables, October 2025, Q3 and Q41 (the phone answers on harm from sanctions and the main cause)'
  note: >-
    Each question is shown on its own and never added to another. Values are the share of all respondents inside Iran giving each answer, as published.
    "Measures the West might take" (GAMAAN Figure 14) was not put to the 19.4% who said the West should not interfere, so each measure's share is of everyone; the row "Not asked" shows that group. Its "I disagree" answers ran from 1.3% to 6.4%, and "no opinion" from 2.9% to 12.4%; only "I agree" is drawn.
    "Ways to bring change" (GAMAAN 2026 Figure 18) allowed more than one answer, so its shares add up to more than 100.
    Phone answers come from CISSM's trend tables (Q3 and Q41); they include the volunteered "don't know" answers. CISSM's report rounds them to 88% hurt by sanctions, and 61% against 38% on the main cause.
    The trend in CISSM's two sanctions questions since 2014 is in the extra chart cissm-sanctions-views-series.
  dimensions:
    - key: question
      label: Question
      plural: questions
      combinable: false
      values:
        - 'Main cause of economic harm (online, Sept 2021)'
        - 'World powers and human rights in Iran (online, Sept 2021)'
        - 'How the West should respond (online, Dec 2022)'
        - 'Measures the West might take (online, Dec 2022)'
        - 'Worry about UN sanctions returning (online, Sept 2025)'
        - 'Harm from US sanctions (phone, Oct 2025)'
        - 'Main cause of economic harm (phone, Oct 2025)'
        - 'Sanctions relief in any deal (phone, Oct 2025)'
        - 'Ways to bring change (online, June 2026)'
        - 'Military intervention, before and after the war (online, June 2026)'
        - 'US–Iran agreement does not serve Iranians (online, June 2026)'
    - key: answer
      label: Answer
      plural: answers
      combinable: false
      values:
        - 'Mismanagement and corruption'
        - 'Sanctions and foreign pressure'
        - 'Seriously pressure the regime'
        - 'Only condemn the violence'
        - 'Not interfere'
        - 'Only monitor and report'
        - 'Monitor and act if needed'
        - 'Sanctions on officials in the crackdown'
        - 'UN intervention to protect protesters'
        - 'Expel Iran''s ambassadors'
        - 'List the IRGC as terrorist'
        - 'Seize Iran''s assets'
        - 'Engage the opposition'
        - 'End talks to revive the nuclear deal'
        - 'Not asked: said the West should not interfere'
        - 'Very concerned'
        - 'Somewhat concerned'
        - 'Not very concerned'
        - 'Not at all concerned'
        - 'Great negative impact'
        - 'Some negative impact'
        - 'Little negative impact'
        - 'No negative impact'
        - 'Must be in any deal'
        - 'Important, not required'
        - 'Worth discussing'
        - 'Not worth much'
        - 'Civil protest'
        - 'Foreign military intervention'
        - 'Elections'
        - 'International pressure and sanctions'
        - 'Violent struggle'
        - 'None of these is effective'
        - 'Supported it, still do'
        - 'Opposed it, now support'
        - 'Don''t know or would not say'
        - 'Supported it, now oppose'
        - 'Opposed it, still do'
        - 'Strongly agree'
        - 'Somewhat agree'
        - 'Somewhat disagree'
        - 'Strongly disagree'
        - 'No opinion'
        - 'Don''t know'
  measures:
    - { key: share, label: '% of respondents', format: { unit: percent, decimals: 1 } }
  defaultBreakdown: answer
  defaultFilters:
    question: ['Measures the West might take (online, Dec 2022)']
  rows:
    - { question: 'Main cause of economic harm (online, Sept 2021)', answer: 'Mismanagement and corruption', share: 86.2 }
    - { question: 'Main cause of economic harm (online, Sept 2021)', answer: 'Sanctions and foreign pressure', share: 9.7 }
    - { question: 'Main cause of economic harm (online, Sept 2021)', answer: 'Don''t know', share: 4.0 }
    - { question: 'World powers and human rights in Iran (online, Sept 2021)', answer: 'Not interfere', share: 14.7 }
    - { question: 'World powers and human rights in Iran (online, Sept 2021)', answer: 'Only monitor and report', share: 12.7 }
    - { question: 'World powers and human rights in Iran (online, Sept 2021)', answer: 'Monitor and act if needed', share: 60.9 }
    - { question: 'World powers and human rights in Iran (online, Sept 2021)', answer: 'No opinion', share: 11.6 }
    - { question: 'How the West should respond (online, Dec 2022)', answer: 'Seriously pressure the regime', share: 73.0 }
    - { question: 'How the West should respond (online, Dec 2022)', answer: 'Only condemn the violence', share: 3.4 }
    - { question: 'How the West should respond (online, Dec 2022)', answer: 'Not interfere', share: 19.4 }
    - { question: 'How the West should respond (online, Dec 2022)', answer: 'No opinion', share: 4.2 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'Sanctions on officials in the crackdown', share: 76.3 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'UN intervention to protect protesters', share: 74.6 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'Expel Iran''s ambassadors', share: 73.9 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'List the IRGC as terrorist', share: 73.0 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'Seize Iran''s assets', share: 70.1 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'Engage the opposition', share: 65.7 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'End talks to revive the nuclear deal', share: 61.9 }
    - { question: 'Measures the West might take (online, Dec 2022)', answer: 'Not asked: said the West should not interfere', share: 19.4 }
    - { question: 'Worry about UN sanctions returning (online, Sept 2025)', answer: 'Very concerned', share: 56.2 }
    - { question: 'Worry about UN sanctions returning (online, Sept 2025)', answer: 'Somewhat concerned', share: 18.9 }
    - { question: 'Worry about UN sanctions returning (online, Sept 2025)', answer: 'Not very concerned', share: 10.0 }
    - { question: 'Worry about UN sanctions returning (online, Sept 2025)', answer: 'Not at all concerned', share: 10.5 }
    - { question: 'Worry about UN sanctions returning (online, Sept 2025)', answer: 'Don''t know', share: 4.4 }
    - { question: 'Harm from US sanctions (phone, Oct 2025)', answer: 'Great negative impact', share: 56.2 }
    - { question: 'Harm from US sanctions (phone, Oct 2025)', answer: 'Some negative impact', share: 31.7 }
    - { question: 'Harm from US sanctions (phone, Oct 2025)', answer: 'Little negative impact', share: 7.6 }
    - { question: 'Harm from US sanctions (phone, Oct 2025)', answer: 'No negative impact', share: 4.2 }
    - { question: 'Harm from US sanctions (phone, Oct 2025)', answer: 'Don''t know', share: 0.3 }
    - { question: 'Main cause of economic harm (phone, Oct 2025)', answer: 'Mismanagement and corruption', share: 60.8 }
    - { question: 'Main cause of economic harm (phone, Oct 2025)', answer: 'Sanctions and foreign pressure', share: 37.6 }
    - { question: 'Main cause of economic harm (phone, Oct 2025)', answer: 'Don''t know', share: 1.6 }
    - { question: 'Sanctions relief in any deal (phone, Oct 2025)', answer: 'Must be in any deal', share: 83 }
    - { question: 'Sanctions relief in any deal (phone, Oct 2025)', answer: 'Important, not required', share: 4 }
    - { question: 'Sanctions relief in any deal (phone, Oct 2025)', answer: 'Worth discussing', share: 7 }
    - { question: 'Sanctions relief in any deal (phone, Oct 2025)', answer: 'Not worth much', share: 4 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'Civil protest', share: 43.9 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'Foreign military intervention', share: 30.4 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'Elections', share: 19.0 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'International pressure and sanctions', share: 18.1 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'Violent struggle', share: 13.9 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'None of these is effective', share: 17.8 }
    - { question: 'Ways to bring change (online, June 2026)', answer: 'No opinion', share: 11.8 }
    - { question: 'Military intervention, before and after the war (online, June 2026)', answer: 'Supported it, still do', share: 38.2 }
    - { question: 'Military intervention, before and after the war (online, June 2026)', answer: 'Opposed it, now support', share: 4.3 }
    - { question: 'Military intervention, before and after the war (online, June 2026)', answer: 'Don''t know or would not say', share: 22.8 }
    - { question: 'Military intervention, before and after the war (online, June 2026)', answer: 'Supported it, now oppose', share: 8.0 }
    - { question: 'Military intervention, before and after the war (online, June 2026)', answer: 'Opposed it, still do', share: 26.7 }
    - { question: 'US–Iran agreement does not serve Iranians (online, June 2026)', answer: 'Strongly agree', share: 51.5 }
    - { question: 'US–Iran agreement does not serve Iranians (online, June 2026)', answer: 'Somewhat agree', share: 16.6 }
    - { question: 'US–Iran agreement does not serve Iranians (online, June 2026)', answer: 'No opinion', share: 13.8 }
    - { question: 'US–Iran agreement does not serve Iranians (online, June 2026)', answer: 'Somewhat disagree', share: 7.6 }
    - { question: 'US–Iran agreement does not serve Iranians (online, June 2026)', answer: 'Strongly disagree', share: 10.5 }
---
## Observations {#iranian-views-on-outside-pressure--observations-iranian-views-on-outside-pressure}

### Most backed measures aimed at the rulers, in December 2022 {#iranian-views-on-outside-pressure--targeted-measures-backed}

In GAMAAN's online poll during the 2022 protests, more than 70% backed sanctions on officials behind the crackdown, listing the Revolutionary Guards (IRGC) as terrorists, expelling Iran's ambassadors and seizing Iran's assets. [4](#source-iranian-views-on-outside-pressure-4)

No option of sanctions on the whole economy was offered.

### Most wanted the West to press the regime; a fifth wanted it to stay out {#iranian-views-on-outside-pressure--west-should-press-regime}

In the same poll, about three in four said Western countries should seriously pressure the regime, and around 19% said they should not interfere (pick "How the West should respond"). [3](#source-iranian-views-on-outside-pressure-3) That fifth was not asked about the measures.

In 2021, 61% said world powers should act on human rights in Iran if necessary. [2](#source-iranian-views-on-outside-pressure-2)

### Few saw sanctions as the way to change; protest came first {#iranian-views-on-outside-pressure--protest-before-sanctions}

After the 2026 war, civil protest was the method most often called effective, then foreign military intervention; "international pressure and sanctions" came below both (pick "Ways to bring change"). [12](#source-iranian-views-on-outside-pressure-12) Respondents could choose more than one.

### Respondents were split on military intervention {#iranian-views-on-outside-pressure--split-on-intervention}

In June 2026 more said they had backed foreign military intervention before and after the war than had opposed it throughout, but neither was a majority and nearly a quarter gave no view. [13](#source-iranian-views-on-outside-pressure-13) Slightly more moved from support to opposition than the other way.

### Both kinds of poll find that sanctions hurt {#iranian-views-on-outside-pressure--sanctions-hurt-economy}

By phone in autumn 2025, nine in ten said US sanctions had hurt the economy [7](#source-iranian-views-on-outside-pressure-7), and 83% said relief that improves living conditions must be in any deal. [9](#source-iranian-views-on-outside-pressure-9) Online the same autumn, most were worried by UN sanctions returning. [6](#source-iranian-views-on-outside-pressure-6)

### Most rejected the 2026 US–Iran agreement {#iranian-views-on-outside-pressure--agreement-rejected}

In June 2026, about 68% online agreed that the US–Iran agreement did not serve the Iranian people, and only about 18% disagreed. [15](#source-iranian-views-on-outside-pressure-15)

### Both kinds of poll blame mismanagement more than sanctions {#iranian-views-on-outside-pressure--blame-mismanagement-more}

Asked what did the economy most harm, most picked domestic mismanagement and corruption over sanctions: about three to two by phone in 2025, a split CISSM calls stable since 2019, and by far more online in 2021. [7](#source-iranian-views-on-outside-pressure-7) [1](#source-iranian-views-on-outside-pressure-1)

## Subtleties {#iranian-views-on-outside-pressure--subtleties-iranian-views-on-outside-pressure}

### The two kinds of poll lean opposite ways {#iranian-views-on-outside-pressure--poll-methods-lean}

GAMAAN reaches people who get round censorship online, about 97% of them through Psiphon in 2026. [14](#source-iranian-views-on-outside-pressure-14) It weighted its 2021 and 2022 samples on past voting as well as demographics, but its 2026 one on demographics only. [1](#source-iranian-views-on-outside-pressure-1) [5](#source-iranian-views-on-outside-pressure-5) [14](#source-iranian-views-on-outside-pressure-14)

CISSM rings landlines at random; half of those it reached took part. [10](#source-iranian-views-on-outside-pressure-10)

### Phone answers may lean towards safe replies {#iranian-views-on-outside-pressure--phone-fear}

In CISSM's 2025 poll, the 22% who said most Iranians are afraid to voice their opinions were far more critical of the regime: only 6% of them trusted the authorities. [11](#source-iranian-views-on-outside-pressure-11) CISSM also found a "rally-round-the-flag effect" after the June 2025 war. [10](#source-iranian-views-on-outside-pressure-10)

### Only the 2022 poll asked about each measure {#iranian-views-on-outside-pressure--measures-asked-once}

Of the polls here, only GAMAAN's of December 2022 asked about particular measures, before the 2025 and 2026 wars, and it offered no option of sanctions on the whole economy. [4](#source-iranian-views-on-outside-pressure-4) The later polls ask about sanctions in general.

## More {#iranian-views-on-outside-pressure--more-iranian-views-on-outside-pressure}

The chart holds the questions in GAMAAN's 2021, 2022, 2025 and 2026 surveys and CISSM's 2025 survey on what outside powers should do about Iran's rulers and on what sanctions have done. Dates are fieldwork months. GAMAAN gives a credibility interval of ±5 points for 2022 and ±3 for 2026; CISSM a margin of error of ±3.1. [5](#source-iranian-views-on-outside-pressure-5) [14](#source-iranian-views-on-outside-pressure-14) [10](#source-iranian-views-on-outside-pressure-10)
