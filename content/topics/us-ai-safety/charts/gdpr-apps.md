---
sources:
  - register-2022-gdpr-app-count-fell-32-percent
  - nber-2022-lost-apps-had-little-use-entry-halved
  - google-2019-removed-bad-apps-in-2018
series:
  title: Apps in Google's store around Europe's privacy law
  subtitle: Number of Android apps, July 2016 – December 2018
  description: >-
    How many apps Google's Play Store offered before and after GDPR, Europe's privacy law, took effect in May 2018.
    The counts come from a study by four economists. Only three dates are published in the summaries we could read, so the line between them is a straight join.
  periodLabel: Month
  coverage:
    from: '2016-07'
    to: '2018-12'
    note: >-
      The study's quarterly data run to October 2019 but could not be opened. The 2017 point is the fourth quarter, placed in November. The last point is our calculation from the study's "about 32 percent" fall.
  events:
    - {period: '2018-05-25', label: GDPR takes effect, note: 'Europe''s privacy law, passed in 2016.'}
  readings:
    - id: apps-in-store
      label: Apps in the store
      unit: count
      valueLabel: Apps available in the Google Play Store
      valuesFrom: The study "GDPR and the Lost Generation of Innovative Apps", as quoted by The Register and the NBER Digest
      lines:
        - name: Apps available
          points:
            - {period: '2016-07', value: 2100000}
            - {period: '2017-11', value: 2800000}
            - {period: '2018-12', value: 1900000, status: estimate}
  source: nber-2022-apps-vanished-after-gdpr
observationMarks:
  a-third-vanished: {lines: [Apps available], from: '2017-11', to: '2018-12'}
  fall-began-before-law: {lines: [Apps available], from: '2017-11', to: '2018-12'}
  lost-apps-little-used: {lines: [Apps available], at: '2018-12'}
  new-apps-halved: {whole: true}
  google-was-purging: {whole: true}
---
## Observations {#gdpr-apps--observations-apps-in-store}

### About a third of the apps were gone by the end of 2018 {#gdpr-apps--a-third-vanished}

The count fell from 2.8 million to about 1.9 million. Apps left at 600,000 a quarter just after the law, against 100,000 before. [1](#source-gdpr-apps-1) [4](#source-gdpr-apps-4)

### The peak came months before the law took effect {#gdpr-apps--fall-began-before-law}

The count topped out in late 2017. The three dates here cannot show how much of the fall came after May 2018. [1](#source-gdpr-apps-1)

## Subtleties {#gdpr-apps--subtleties-apps-in-store}

### New apps fell by about half {#gdpr-apps--new-apps-halved}

Entries dropped 47% after the law, and 40% fewer apps went on to be big successes. The authors think this mattered more than the apps that left. [2](#source-gdpr-apps-2)

### Hardly anyone used the apps that left {#gdpr-apps--lost-apps-little-used}

Together they had about 3.3% of the market. [2](#source-gdpr-apps-2)

### Google was also throwing apps out {#gdpr-apps--google-was-purging}

It suspended over 66% more apps in 2018 than the year before, for breaking its own rules. That is a rival explanation for part of the fall. [3](#source-gdpr-apps-3)
