---
sources:
  - iaea-2004-iraq-safeguards-missed-programme-for-a-decade
  - iaea-2004-iraq-inspectors-uncovered-and-dismantled-programme
  - aca-2022-iaea-found-north-korea-plutonium-discrepancies
  - iaea-1993-south-africa-heu-account-consistent
  - crs-2026-exiles-not-inspectors-revealed-iran-sites
  - iaea-2003-samples-found-heu-particles-in-iran
  - iaea-2004-libya-equipment-shipped-out-under-iaea-seal
  - iaea-2008-syria-uranium-particles-at-bombed-site
  - isg-2004-iraq-nuclear-programme-not-restarted
  - iaea-2023-unannounced-inspection-caught-cascade-change
  - iaea-2008-libya-past-programme-accounted-for
  - iaea-2011-syria-destroyed-site-very-likely-reactor
  - iaea-2018-within-jcpoa-limits
  - iaea-2026-cannot-verify-enriched-stock
  - aca-2013-inspectors-found-no-iraq-nuclear-revival
  - belfer-2011-osirak-triggered-covert-programme
  - belfer-2011-osirak-attack-june-1981
  - iaea-2026-november-cannot-verify-enriched-stock
  - dpa-2027-iran-says-fordow-hit-again
figure:
  kind: periodTimeline
  title: What nuclear inspectors have found, and missed
  subtitle: Six countries that hid nuclear work, and strikes on the nuclear sites of three, 1980–2027
  description: "For each country that hid nuclear work from the UN nuclear agency (IAEA), when its inspectors found or confirmed what was there, when a secret program went unseen because they could check only the sites the country declared, and when the country kept them out. Gaps are years the sources here say nothing about. Marked on the plot: the strikes on Iraq's reactor in 1981, on Syria's in 2007 and on Iran's nuclear sites in 2025."
  rowLabel: Country
  from: '1980'
  categories:
    - {id: found, label: "Inspectors found or confirmed it"}
    - {id: missed, label: "Declared sites only: secret work unseen", color: red}
    - {id: out, label: "Inspectors kept out", color: grey}
  rows:
    - label: South Africa
      summary: "All bomb uranium found"
      detail: |-
        Found: from November 1991, a team of inspectors went through "many thousands of records" of South Africa's enrichment plant. By September 1993 they had confirmed that all the bomb uranium had been handed back and was under the agency's checks, and found no sign of anything left of the weapons program.

        Missed: nothing the sources here record. South Africa opened its records itself.
      periods:
        - {from: 1991-11, to: 1993-09, category: found, label: "Records checked; all bomb uranium accounted for", source: 4}
    - label: Libya
      summary: "Gear sealed, shipped out"
      detail: |-
        Found: after Libya gave up its program, its secret enrichment equipment left the country in January 2004 under the agency's seal. By 2008 the agency judged Libya's account of its past program consistent with what it had found.

        Missed: the agency could not fully reconstruct parts of a program run in secret for two decades. Libya cooperated, which the agency says made the checks possible.
      periods:
        - {from: 2004-01, to: 2008-09, category: found, label: "Equipment sealed and shipped out; past work accounted for", sources: [7, 11]}
    - label: Iraq
      summary: "Missed, then dismantled"
      detail: |-
        Missed: Israel's strike on Iraq's Osirak reactor in June 1981 triggered a secret weapons program that had not existed before. For about a decade, inspectors checked only the sites Iraq declared, and the program went undetected. A decade later Iraq stood on the threshold of a nuclear weapons capability.

        Found: after the 1991 war, inspectors with the right to go anywhere, unannounced, uncovered the program and dug up what Iraq had buried in the desert. By early 1994 no bomb-usable uranium or plutonium was left in Iraq. Back in 2002 and 2003, after more than a hundred visits to suspect sites, they found no sign it had restarted, which a US survey confirmed after the invasion.

        Consequence: the miss before 1991 is why the agency won the right to inspect undeclared sites.
      periods:
        - {from: 1981-06, to: '1991', category: missed, label: "Secret program unseen", sources: [1, 16]}
        - {from: '1991', to: '1998', category: found, label: "Go-anywhere inspections: dismantled", source: 2}
        - {from: '1998', to: 2002-11, category: out, label: "Inspectors out", source: 2}
        - {from: 2002-11, to: 2003-03, category: found, label: "No restart found", sources: [15, 9]}
    - label: Syria
      summary: "Found a bombed reactor"
      detail: |-
        Found: at the site in Syria that Israel destroyed in 2007, the agency's samples found processed uranium. In 2011 it concluded that the building was very likely a nuclear reactor Syria should have declared.

        Missed: the reactor was built without the agency knowing. Syria cleared the site before inspectors came, and removed containers from other sites after the agency asked to visit them, so parts of the picture are still unknown.
      periods:
        - {from: 2008-06, to: 2011-05, category: found, label: "Uranium found; very likely a reactor", sources: [8, 12]}
    - label: North Korea
      summary: "Caught cheating; expelled"
      detail: |-
        Found: in 1992, inspectors found that North Korea's account of its plutonium did not add up.

        Kept out: North Korea refused the special inspections the agency asked for in February 1993, and threatened to leave the treaty. In December 2002 it cut the agency's seals and expelled its inspectors.

        Consequence: inspectors gave early warning, but could not stop a country determined to throw them out.
      periods:
        - {from: 1992-05, to: 1993-02, category: found, label: "Plutonium doesn't add up", source: 3}
        - {from: 1993-02, to: 2002-12, category: out, label: "Special inspections refused", source: 3}
        - {from: 2002-12, category: out, label: "Inspectors expelled", source: 3}
    - label: Iran
      summary: "Missed, then checked deal"
      detail: |-
        Missed: Iran enriched uranium in secret for 18 years. An exile group, not inspectors, revealed its hidden sites in 2002.

        Found: once inspectors visited those sites, their samples found enriched uranium Iran had not declared, and Iran admitted the secret work. Under the 2015 deal they visited every site they needed to and confirmed Iran's stock stayed under its limit. In 2023 an unannounced visit caught a change Iran had made at Fordow that morning.

        Kept out: Iran stopped the wider inspections in February 2021, and since the 2025 strikes inspectors have had no access to any enrichment plant. In November 2026 the agency still could not say where the enriched uranium is.
      periods:
        - {from: '1985', to: 2002-08, category: missed, label: "Secret enrichment unseen", sources: [6, 5]}
        - {from: 2003-02, to: 2003-11, category: found, label: "Samples find undeclared uranium", sources: [5, 6]}
        - {from: 2016-01, to: 2021-02, category: found, label: "Wider access: limits confirmed", sources: [13, 14]}
        - {from: 2021-02, to: 2025-06, category: found, label: "Declared sites; a change caught", sources: [10, 14]}
        - {from: 2025-06, category: out, label: "No access to enrichment plants", sources: [14, 18]}
  events:
    - period: 1981-06
      label: "Israel bombs Iraq's Osirak reactor"
      note: "The attack triggered a secret Iraqi weapons program that had not existed before; a decade later Iraq stood on the threshold of a weapons capability."
      onCard: "Iraq reactor bombed"
      sources: [17, 16]
    - period: 2007-09
      label: "Israel bombs Syria's reactor"
      note: "Inspectors' samples later found processed uranium at the destroyed site."
      onCard: "Syria reactor bombed"
      source: 8
    - period: 2025-06-13
      label: "Israel and the US strike Iran's nuclear sites"
      note: "The attacks ran from 13 to 24 June 2025. Inspectors left Iran, and have had no access to its enrichment plants since. The US and Israel struck Iran again in February 2026 and January 2027; Iran says the January strikes hit its Fordow plant."
      onCard: "Iran sites bombed"
      sources: [14, 19]
observationMarks:
  inspectors-found-what-was-hidden: {rows: ["South Africa", "Libya", "Iraq", "Syria"]}
  inspectors-missed-or-shut-out: {rows: ["Iraq", "North Korea", "Iran"]}
  strike-on-osirak-drove-iraq-underground: {rows: ["Iraq"]}
---
## Observations {#inspectors-record--observations-inspectors-record}

### Where inspectors could go anywhere, they found what was there {#inspectors-record--inspectors-found-what-was-hidden}

In Iraq after 1991, inspectors "led the discovery and dismantlement" of a secret program, and by early 1994 no bomb-usable uranium or plutonium was left in the country. [2](#source-inspectors-record-2) In South Africa they checked thousands of records to confirm all its bomb uranium was accounted for. [4](#source-inspectors-record-4) In Libya they sealed the enrichment equipment as it left, and in Syria their samples found uranium at a site Israel had bombed. [7](#source-inspectors-record-7) [8](#source-inspectors-record-8)

### They missed programs only when they could check just the declared sites, and can be thrown out {#inspectors-record--inspectors-missed-or-shut-out}

When inspectors could check only the sites a country declared, Iraq hid a program for a decade, and an exile group, not inspectors, revealed Iran's hidden sites in 2002. [1](#source-inspectors-record-1) [5](#source-inspectors-record-5) North Korea refused the inspections they asked for, and then expelled them. [3](#source-inspectors-record-3) Since the 2025 strikes, inspectors have had no access to Iran's enrichment plants. [14](#source-inspectors-record-14) [18](#source-inspectors-record-18)

### Israel's strike on Iraq's reactor started a secret bomb program {#inspectors-record--strike-on-osirak-drove-iraq-underground}

Israel bombed Iraq's Osirak reactor in June 1981. [17](#source-inspectors-record-17) A later history from Iraqi sources finds that the attack "triggered a covert nuclear weapons program that did not previously exist", and that "a decade later Iraq stood on the threshold of a nuclear weapons capability". [16](#source-inspectors-record-16) Inspectors limited to declared sites missed that program, and inspectors free to go anywhere dismantled it after 1991. [1](#source-inspectors-record-1) [2](#source-inspectors-record-2)
