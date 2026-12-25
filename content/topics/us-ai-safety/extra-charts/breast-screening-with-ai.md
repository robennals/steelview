---
sources:
  - masai-2026-ai-caught-more-breast-cancers
  - masai-2026-trial-of-106-000-women
  - masai-2025-less-reading-more-cancers-found
figure:
  kind: estimateRange
  title: Breast cancer screening with and without AI
  subtitle: Share of cancers caught and of healthy women cleared, Swedish trial, 2021–22
  description: >-
    How often breast screening got the answer right, with AI helping the doctors and without it.
    The top pair is the share of women with cancer whose cancer was caught. The bottom pair is the share of women without cancer who were cleared.
  valueLabel: '% judged correctly'
  itemLabel: Group
  intervalLabel: 95% range
  pointLabel: Best estimate
  nullValue: null
  domain: [60, 100]
  format: {unit: percent, decimals: 1}
  sources: [1, 2]
  note: >-
    105,915 women were split at random. AI sorted the scans and marked suspicious spots; doctors still read them, one doctor for some scans and two for others. Without AI, two doctors read every scan.
    Women were followed for two years to find cancers that screening had missed. The scale does not start at zero.
  estimates:
    - {label: 'Cancers caught, with AI', group: Women with cancer, estimate: 80.5, low: 76.4, high: 84.2, source: 2}
    - {label: 'Cancers caught, without AI', group: Women with cancer, estimate: 73.8, low: 68.9, high: 78.3, source: 2}
    - {label: 'Healthy women cleared, with AI', group: Women without cancer, estimate: 98.5, low: 98.4, high: 98.6, source: 2}
    - {label: 'Healthy women cleared, without AI', group: Women without cancer, estimate: 98.5, low: 98.4, high: 98.6, source: 2}
observationMarks:
  ai-caught-more: {rows: ['Cancers caught, with AI', 'Cancers caught, without AI']}
  no-more-false-alarms: {rows: ['Healthy women cleared, with AI', 'Healthy women cleared, without AI']}
  missed-cancers-unclear: {rows: ['Cancers caught, with AI', 'Cancers caught, without AI']}
---
## Observations {#breast-screening-with-ai--observations-breast-screening-with-ai}

### Screening with AI caught 81% of cancers, against 74% without {#breast-screening-with-ai--ai-caught-more}

The gap is larger than chance would easily explain. It held across age groups. [1](#source-breast-screening-with-ai-1) [2](#source-breast-screening-with-ai-2)

### AI raised no more false alarms {#breast-screening-with-ai--no-more-false-alarms}

Both groups cleared 98.5% of the women who did not have cancer. [2](#source-breast-screening-with-ai-2)

## Subtleties {#breast-screening-with-ai--subtleties-breast-screening-with-ai}

### Fewer cancers turned up between screenings, but that could be chance {#breast-screening-with-ai--missed-cancers-unclear}

There were 1.55 per 1,000 women with AI and 1.76 without. The trial was built to show AI was no worse on this measure, and it did. [1](#source-breast-screening-with-ai-1) [2](#source-breast-screening-with-ai-2)
