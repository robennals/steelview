---
formerly: iran-nuclear-programme/sixty-percent-stock
sources:
  - iaea-2026-cannot-verify-enriched-stock
  - iaea-2021-cannot-verify-stockpile
  - iaea-2024-stockpile-6604-kg
  - iaea-2026-last-estimate-of-60-percent-stock
  - crs-2026-status-of-nuclear-programme-unclear
  - reuters-2025-pezeshkian-will-rebuild-nuclear-sites
  - gulf-news-2026-csis-pickaxe-construction-surge
  - al-jazeera-2026-gabbard-no-effort-to-rebuild-enrichment
  - science-security-institute-2026-pickaxe-tunnels-blocked
  - dpa-2027-iran-says-fordow-hit-again
  - iaea-2026-november-cannot-verify-enriched-stock
  - cnbc-2027-cia-director-says-iran-seeks-a-weapon
series:
  title: "Iran's uranium enriched to 60%"
  subtitle: 'IAEA estimates to June 2025, then signs of rebuilding. Bombs use ~90%.'
  description: >-
    Kilograms of uranium enriched up to 60% U-235, as estimated in each IAEA quarterly report from the first one after production began. It is held as uranium hexafluoride (UF6), the gas that enrichment centrifuges spin. Weapons uranium typically contains about 90%, according to the Congressional Research Service, which also reports a November 2024 US intelligence finding that Iran's stockpile, if further enriched, would have been sufficient for "more than a dozen nuclear weapons". The last figure, for 13 June 2025, is the IAEA's latest; it has published none since. Events after it mark the strikes and the signs, for and against, that Iran is rebuilding.
  periodLabel: 'Date the IAEA figure describes'
  coverage:
    from: '2021-05-22'
    to: '2025-06-13'
    note: >-
      Iran began enriching to 60% on 17 April 2021 (GOV/2021/28); the first quarterly figure is for 22 May 2021. All points are IAEA estimates. For 13 June 2025 the IAEA says it verified 432.9 kg of the 440.9 kg.
  notMeasuredSince:
    label: No IAEA figure since the strikes
    note: >-
      The IAEA stopped verification when the attacks began on 13 June 2025 and had withdrawn its inspectors by the end of June. Its November 2026 report says it "cannot provide any information on the current size, composition or whereabouts of the stockpile of enriched uranium in Iran".
    source: 11
  events:
    - period: '2025-06-12'
      label: IAEA Board finds non-compliance
      note: The Board adopts resolution GOV/2025/38 on Iran's non-compliance with its safeguards agreement.
      source: 1
    - period: '2025-06-13'
      label: Israeli strikes begin; US strikes 22 June
      onCard: 2025 strikes
      note: Attacks on Iran's nuclear facilities ran from 13 to 24 June 2025. The IAEA stopped verification and had withdrawn its inspectors by the end of June.
      source: 1
    - period: '2025-11-02'
      label: Iran's president vows to rebuild the nuclear sites
      onCard: Iran vows to rebuild
      note: Masoud Pezeshkian tells state media that Iran will rebuild "with greater strength", and that it does not seek a nuclear weapon.
      source: 6
    - period: '2026-02-28'
      label: US and Israel attack Iran again
      note: The attacks include the sites of some nuclear facilities. The IAEA stops the verification it had resumed at unaffected sites.
      source: 1
    - period: '2026-03-18'
      label: US intelligence chief says Iran made no effort to rebuild enrichment
      note: Tulsi Gabbard's written testimony says that after the June 2025 strikes "There have been no efforts since then to try to rebuild their enrichment capability". It covers the time before the 2026 war.
      source: 8
    - period: '2026-08'
      label: Iran blocks tunnel entrances at Pickaxe Mountain
      note: The Institute for Science and International Security says earthen piles across the access roads, added in late July and early August, greatly limit work inside the underground site.
      source: 9
    - period: '2026-09-10'
      label: Building at Pickaxe Mountain at a six-year high
      onCard: Pickaxe building surge
      note: CSIS finds construction at the site in 2026 higher than at any point in six years of satellite imagery. It says the imagery cannot confirm that centrifuges were moved in.
      source: 7
    - period: '2027-01-01'
      label: US and Israel strike Iran again
      onCard: 2027 strikes
      note: Iran's atomic energy agency says the Fordow enrichment plant was hit. That is Iran's account, as reported by its state media. The CIA director says "Efforts are now mounting within Iran to obtain a nuclear weapon".
      sources: [10, 12]
  source: iaea-2025-stockpile-9247-kg
  readings:
    - id: sixty-percent
      label: Uranium enriched to 60%, kg of uranium
      unit: count
      valueLabel: kg of uranium (in UF6 form)
      tickUnit: kg
      note: >-
        Each point is the "uranium enriched up to 60% U-235" figure in that quarter's IAEA report (sources 2–4 and others in the IAEA's quarterly series); the last is the series source above (GOV/2026/50). The small fall in February 2024 is in the IAEA's own figures.
      lines:
        - name: 60% stock (IAEA estimate)
          glossary: enriched-uranium
          points: [{period: '2021-05-22', value: 2.4}, {period: '2021-08-30', value: 10.0}, {period: '2021-11-06', value: 17.7}, {period: '2022-02-19', value: 33.2}, {period: '2022-05-15', value: 43.1}, {period: '2022-08-21', value: 55.6}, {period: '2022-10-22', value: 62.3}, {period: '2023-02-12', value: 87.5}, {period: '2023-05-13', value: 114.1}, {period: '2023-08-19', value: 121.6}, {period: '2023-10-28', value: 128.3}, {period: '2024-02-10', value: 121.5}, {period: '2024-05-11', value: 142.1}, {period: '2024-08-17', value: 164.7}, {period: '2024-10-26', value: 182.3}, {period: '2025-02-08', value: 274.8}, {period: '2025-05-17', value: 408.6}, {period: '2025-06-13', value: 440.9}]
observationMarks:
  sixty-percent-growth: {lines: ["60% stock (IAEA estimate)"], from: "2021-05-22", to: "2025-06-13"}
  sixty-percent-unaccounted-for: {lines: ["60% stock (IAEA estimate)"], from: "2025-02-08", to: "2025-06-13", at: "2025-06-13"}
---
## Observations {#sixty-percent-stock--observations-sixty-percent}

### Iran built its 60% stock slowly for three years, then more than doubled it before the 2025 strikes {#sixty-percent-stock--sixty-percent-growth}

Iran began enriching to 60% in April 2021 and built the stock slowly for three years. [2](#source-sixty-percent-stock-2) It then more than doubled, from 182.3 kg in October 2024 to 440.9 kg on the day the strikes began. [3](#source-sixty-percent-stock-3) [4](#source-sixty-percent-stock-4)

### Since the 2025 strikes, inspectors cannot say where the 440.9 kg is {#sixty-percent-stock--sixty-percent-unaccounted-for}

The IAEA's last estimate is 440.9 kg, for 13 June 2025, the day the strikes began. [4](#source-sixty-percent-stock-4) Its latest report, of November 2026, says it "cannot provide any information on the current size, composition or whereabouts of the stockpile of enriched uranium in Iran". [11](#source-sixty-percent-stock-11)
