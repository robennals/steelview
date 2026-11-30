---
formerly: voter-roll-maintenance/removal-reasons
sources:
  - eac-2026-removal-reasons-2024
  - eac-2021-18-million-removed-2018-2020
  - eac-2019-17-million-removed-2016-2018
  - eac-2011-15-million-removed-2008-2010
  - eac-2007-13-million-removed-2004-2006
  - eac-2025-duplicate-reason-added
series:
  title: Why voter records were removed
  subtitle: 'By reason, per two-year cycle, US, 2006–2024'
  description: >-
    Removals in each two-year cycle by the three largest reasons states reported, with every other reason and the uncategorised balance combined, so the four lines add up to the total removed.
  periodLabel: Two-year period ending in the general-election year
  coverage:
    from: '2006'
    to: '2024'
    note: >-
      The 2002–04 report did not count moves separately (they were folded into "other reasons"), so the breakdown starts in 2004–06. States that did not report a reason are absorbed in the residual, which is why it is large in 2006 and 2008 and was negative for the uncategorised balance in 2010. Counts are from each report's national table, with the 2016, 2022 and 2024 errata applied.
  breaks:
    - period: '2024'
      label: Duplicate records become their own reason
      note: >-
        The 2024 EAVS added "duplicate voter registration record" as a removal reason (8.1% of removals; 50.9% in Texas). Before 2024, duplicates were reported under "other". They are in the residual line here.
  source: eac-2025-most-common-removal-reasons
  readings:
    - id: reasons-count
      label: Records removed, by reason
      unit: count
      valueLabel: Records removed in the two-year cycle
      note: >-
        "No notice reply, missed two federal elections" is the NVRA non-response route: a forwardable notice went unanswered and the registrant did not vote through the next two federal general elections. The residual equals the total minus the three named reasons; it includes voter requests, felony convictions, mental incompetence, duplicates, "other" and uncategorised removals.
      lines:
        - name: No notice reply, missed two federal elections
          points:
            - {period: '2006', value: 3524566}
            - {period: '2008', value: 3911305}
            - {period: '2010', value: 6106153}
            - {period: '2012', value: 4124306}
            - {period: '2014', value: 5257473}
            - {period: '2016', value: 4495100}
            - {period: '2018', value: 6062095}
            - {period: '2020', value: 5984924}
            - {period: '2022', value: 4797180}
            - {period: '2024', value: 6693317}
        - name: Moved out of jurisdiction
          points:
            - {period: '2006', value: 3014277}
            - {period: '2008', value: 2748996}
            - {period: '2010', value: 3790240}
            - {period: '2012', value: 3709248}
            - {period: '2014', value: 4656631}
            - {period: '2016', value: 5188806}
            - {period: '2018', value: 4268463}
            - {period: '2020', value: 5342509}
            - {period: '2022', value: 5117961}
            - {period: '2024', value: 6504140}
        - name: Died
          points:
            - {period: '2006', value: 2040350}
            - {period: '2008', value: 2355320}
            - {period: '2010', value: 2967303}
            - {period: '2012', value: 2952165}
            - {period: '2014', value: 2746313}
            - {period: '2016', value: 4110047}
            - {period: '2018', value: 3730617}
            - {period: '2020', value: 4020596}
            - {period: '2022', value: 4898625}
            - {period: '2024', value: 4576275}
        - name: All other reasons and uncategorised
          points:
            - {period: '2006', value: 4447559}
            - {period: '2008', value: 3640700}
            - {period: '2010', value: 2149881}
            - {period: '2012', value: 2912530}
            - {period: '2014', value: 2142747}
            - {period: '2016', value: 2902517}
            - {period: '2018', value: 3239295}
            - {period: '2020', value: 3433025}
            - {period: '2022', value: 4470244}
            - {period: '2024', value: 3524443}
observationMarks:
  nonresponse-largest: {lines: ["No notice reply, missed two federal elections", "Moved out of jurisdiction"], at: "2024"}
  mostly-moves-deaths-nonresponse: {lines: ["No notice reply, missed two federal elections", "Moved out of jurisdiction", "Died"], at: "2024"}
---
## Observations {#removal-reasons--observations-reasons-count}

### Unanswered notices, moves and deaths are most removals {#removal-reasons--mostly-moves-deaths-nonresponse}

| Reason for removal, 2022–24 | Share of removals |
| --- | --- |
| No reply to a confirmation notice, then missed two federal general elections | 33.5% |
| Moved out of the jurisdiction | 30.8% |
| Died | 21.6% |
| Duplicate record | 8.1% |
| Other | 3.4% |
| Voter's request | 2.6% |
| Criminal conviction or incarceration | 1.5% |

The shares are from the EAC's corrected 2024 figures. [1](#source-removal-reasons-1) The same three were the largest named reasons in every cycle since 2006, although in the 2006 cycle the catch-all "other" category, which then included duplicates, was larger than any of them. [5](#source-removal-reasons-5) [2](#source-removal-reasons-2) In the latest cycle both moves and non-response reached their highest counts in the series. [1](#source-removal-reasons-1)

### In 2024 an unanswered notice and two missed elections was the largest reason for removal {#removal-reasons--nonresponse-largest}

Non-response has been the single largest reason in most cycles, at between about a third and two-fifths of removals. [4](#source-removal-reasons-4) [3](#source-removal-reasons-3) [2](#source-removal-reasons-2) [1](#source-removal-reasons-1)

It rests on silence rather than on a record that the voter moved: the registrant did not return a card and did not vote for about four years. How many of these people were still living at their address is not measured nationally (see the Ohio chart below and What we don't know yet).
