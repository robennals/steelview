---
sources:
  - belfer-2017-few-states-acquired-nuclear-weapons
  - cfr-2017-south-africa-gave-up-bomb-as-apartheid-ended
  - aca-2006-democracy-ended-brazil-argentina-programmes
  - npr-1995-argentina-civilians-slowed-nuclear-programme
  - aca-2004-south-korea-ended-programme-under-us-pressure
  - nsarchive-2017-us-blocked-south-korea-programme
  - brookings-2004-ford-pressure-curbed-south-korea
  - nsarchive-2007-us-pressure-ended-taiwan-programme
  - aca-2018-libya-sanctions-for-disarmament-quid-pro-quo
  - physics-today-2019-sweden-ended-programme-with-npt
  - cns-2000-yugoslavia-programme-ended-1987
  - carnegie-2013-iran-programme-halted-1979-restarted-1984
  - aca-2023-un-sanctions-resolution-1737
  - aca-2025-jcpoa-implementation-day
  - aca-2023-iran-meeting-nuclear-obligations
  - iaea-2026-cannot-verify-enriched-stock
  - us-iran-officials-2026-enrichment-not-resumed
  - reuters-2025-pezeshkian-will-rebuild-nuclear-sites
figure:
  kind: periodTimeline
  title: What came before states gave up the bomb
  subtitle: Weapons work by state, and the event before it stopped, 1945–2026
  description: >-
    Each bar is a state's work toward nuclear weapons; its coloured end is the big event that came before the work stopped. The states are the six that Bleek codes as launching a weapons program and then stopping (Syria, Iraq, Libya, Brazil, South Korea and Yugoslavia), South Africa, which built bombs and gave them up, and three states he codes as only exploring whose cases are often cited: Taiwan, Argentina and Sweden. Iran is the one state whose program is still open. The bars use Bleek's years, from when a state began pursuing a weapon (or exploring, for Taiwan, Argentina and Sweden) to when it stopped. The other eleven states that explored and stopped without launching a program, and Ukraine, Belarus and Kazakhstan, which inherited Soviet weapons, are left out.
  rowLabel: State
  from: '1945'
  categories:
    - {id: program, label: Weapons work, color: grey}
    - {id: new-rulers, label: After new rulers}
    - {id: ally-pressure, label: "After an ally's pressure"}
    - {id: lost-war, label: After losing a war}
    - {id: sanctions-deal, label: After sanctions and a deal}
    - {id: treaty, label: After joining a treaty}
    - {id: strike, label: After a strike}
  sources: [1]
  rows:
    - label: Iran
      summary: Never given up; struck 2025
      detail: >-
        The Shah's program halted after the 1979 revolution, when construction of all nuclear plants stopped. In 1984 Ali Khamenei, then president and now Supreme Leader, got approval to restart it. It went on under UN sanctions from 2006 and under the 2015 deal's limits. Since the 2025 strikes US and Iranian officials say Iran has not resumed enriching, but Iran's president has vowed to rebuild "with greater strength".
      periods:
        - {from: '1974', to: 1979-07, category: program, label: "Shah's program", sources: [1, 12]}
        - {from: '1984', to: 2025-06-13, category: program, label: Restarted 1984, sources: [12]}
        - {from: 2025-06-13, category: strike, label: Struck, sources: [16, 17, 18]}
    - label: South Africa
      summary: New leader de Klerk, 1989
      detail: >-
        F. W. de Klerk took power in September 1989. In 1991 South Africa shut its enrichment plant and test site. The Council on Foreign Relations suggests the apartheid government feared a democratic Black government would inherit its bombs.
      periods:
        - {from: '1974', to: 1989-09, category: program, label: Weapons work}
        - {from: 1989-09, to: '1991', category: new-rulers, label: de Klerk, sources: [2]}
    - label: Brazil
      summary: Military rule ended, 1985
      detail: >-
        Brazil's military government kept the option of a bomb open until it lost power in 1985. Civilian governments in Brazil and Argentina then agreed in 1991 to ban nuclear weapons.
      periods:
        - {from: '1975', to: '1985', category: program, label: Weapons work}
        - {from: '1985', to: '1990', category: new-rulers, label: Civilian rule, sources: [3]}
    - label: Argentina
      summary: Civilian rule from 1983; experts doubt it sought a bomb
      detail: >-
        Raúl Alfonsín, a civilian, took office in December 1983, and his government cut the nuclear agency's budget and slowed the program. Bleek codes Argentina as exploring a weapon from 1978 to 1990, but Carasales, an Argentine diplomat, and Goldemberg, a Brazilian physicist, say it never started a weapons program.
      periods:
        - {from: '1978', to: 1983-12, category: program, label: Exploring}
        - {from: 1983-12, to: '1990', category: new-rulers, label: Civilian rule, sources: [4, 3]}
    - label: South Korea
      summary: US threatened the alliance, 1975–76
      detail: >-
        In December 1975 the US warned that plutonium work "would seriously affect our security and political relationship". South Korea shelved its reprocessing plant in January 1976 and President Park cancelled the weapons project at the end of 1976. Some secret work went on, and Bleek dates the end of pursuit to 1981.
      periods:
        - {from: '1970', to: 1975-12, category: program, label: Weapons work}
        - {from: 1975-12, to: '1981', category: ally-pressure, label: US pressure, sources: [5, 6, 7]}
    - label: Taiwan
      summary: US pressure, 1976 and again in 1988
      detail: >-
        Under US pressure Taiwan promised in September 1976 not to reprocess. In early 1988 a senior scientist at its nuclear institute vanished, and the US then made Taiwan shut its research reactor and its president sign a memorandum renouncing weapons research. Bleek codes Taiwan as exploring, not pursuing.
      periods:
        - {from: '1967', to: 1976-09, category: program, label: Exploring}
        - {from: 1976-09, to: '1977', category: ally-pressure, label: US pressure, sources: [8]}
        - {from: '1987', to: 1988-01, category: program}
        - {from: 1988-01, to: '1989', category: ally-pressure, label: US pressure, sources: [8]}
    - label: Iraq
      summary: Lost the Gulf War, 1991
      detail: >-
        After the 1991 Gulf War Iraq was forced to give up its weapons of mass destruction "and submit to an intensive verification regime".
      periods:
        - {from: '1981', to: '1991', category: program, label: Weapons work}
        - {from: '1991', to: 1991-12, category: lost-war, label: Lost war, sources: [1]}
    - label: Libya
      summary: Sanctions from 1986, then a deal in 2003
      detail: >-
        The US imposed further sanctions in 1986 and the UN in 1992. In December 2003 Gaddafi gave up Libya's weapons programs and let inspectors in; the US had offered to lift its sanctions in return, and lifted most of them in 2004. Bush officials credit the 2003 invasion of Iraq and the seizure of a ship carrying nuclear parts to Libya.
      periods:
        - {from: '1970', to: 1986-01, category: program, label: Weapons work}
        - {from: 1986-01, to: 2003-12, category: sanctions-deal, label: Sanctions, then deal, sources: [9]}
    - label: Sweden
      summary: Signed the Non-Proliferation Treaty, 1968
      detail: >-
        Sweden worked for more than 20 years on a program able to produce its own arsenal, and formally abandoned it when it signed the Treaty on the Non-Proliferation of Nuclear Weapons in August 1968. Bleek codes Sweden as exploring, not pursuing.
      periods:
        - {from: '1945', to: 1968-08, category: program, label: Exploring}
        - {from: 1968-08, to: '1970', category: treaty, label: Signed NPT, sources: [10]}
    - label: Syria
      summary: Israel destroyed its reactor, 2007
      detail: >-
        Israel destroyed the Al-Kibar reactor on 6 September 2007. Bleek codes Syria as having "returned to exploring", finding no public evidence of a decision to continue or to stop.
      periods:
        - {from: '2002', to: 2007-09-06, category: program, label: Weapons work}
        - {from: 2007-09-06, to: 2007-12, category: strike, label: Strike, sources: [1]}
    - label: Yugoslavia
      summary: Ended by its own leaders; reasons unclear
      detail: >-
        Tito stopped the first program in the early 1960s, for reasons that remain "a puzzle". A second program, revived after India's 1974 test, ended when Yugoslavia's presidency decided to stop it in July 1987. Little is known about why.
      periods:
        - {from: '1953', to: '1962', category: program, label: Weapons work, sources: [11]}
        - {from: '1982', to: 1987-07, category: program, label: Weapons work, sources: [11]}
  events:
    - {period: 1979-07, label: "Iran's revolution halts the Shah's nuclear program", source: 12}
    - {period: '1984', label: "Iran's new rulers restart the program", source: 12}
    - {period: 2006-12-23, label: UN imposes sanctions on Iran over enrichment, onCard: UN sanctions on Iran, source: 13}
    - {period: 2016-01-16, until: 2018-05-08, label: "Iran's 2015 deal in force, until the US leaves", onCard: Iran deal in force, sources: [14, 15]}
    - {period: 2025-06-13, label: Israel and the US strike Iran's nuclear sites, onCard: Strikes on Iran, source: 16}
    - {period: 2025-11-02, label: "Iran's president vows to rebuild the nuclear sites", source: 18}
    - {period: 2026-02-28, label: The US and Israel attack Iran again, source: 16}
  note: >-
    Bars run by Bleek's years (Table 1, coded as of June 2017), except where a source dates the event more closely. Each coloured end starts at the event the sources credit, and the colour names the kind of event, not a proof that it alone ended the work: South Korea's program also outlived President Park, killed in 1979, and Libya's end is credited by some to the Iraq war. Bleek notes that Iran could "reasonably" be coded as dropping back to exploring after 2003 or in 2015.
observationMarks:
  every-end-followed-a-big-change: {rows: ["South Africa", "Brazil", "Argentina", "South Korea", "Taiwan", "Iraq", "Libya", "Sweden", "Syria"]}
  yugoslavia-the-exception: {rows: ["Yugoslavia"]}
  iran-program-outlasted-pressure: {rows: ["Iran"]}
---
## Observations {#what-ended-nuclear-programmes--observations-what-ended-nuclear-programmes}

### Every program here but one ended after a big change: new rulers, an ally's threat, defeat, sanctions and a deal, a treaty or a strike {#what-ended-nuclear-programmes--every-end-followed-a-big-change}

New rulers came first in South Africa, Brazil and Argentina. [2](#source-what-ended-nuclear-programmes-2) [3](#source-what-ended-nuclear-programmes-3) [4](#source-what-ended-nuclear-programmes-4) US pressure ended South Korea's and Taiwan's. [5](#source-what-ended-nuclear-programmes-5) [8](#source-what-ended-nuclear-programmes-8) Iraq was forced to disarm after losing a war. [1](#source-what-ended-nuclear-programmes-1) Libya gave up its program after years of sanctions and an offer to lift them. [9](#source-what-ended-nuclear-programmes-9) Sweden abandoned its program when it signed the Non-Proliferation Treaty. [10](#source-what-ended-nuclear-programmes-10) Syria stopped pursuing a bomb after Israel destroyed its reactor. [1](#source-what-ended-nuclear-programmes-1)

Which event mattered most is disputed in some cases. Carasales says Argentina never started a weapons program. [4](#source-what-ended-nuclear-programmes-4) In Libya, Bush officials credit the Iraq war and a ship seizure; outside experts credit sanctions. [9](#source-what-ended-nuclear-programmes-9)

### Yugoslavia stopped twice with no outside shock that anyone has found {#what-ended-nuclear-programmes--yugoslavia-the-exception}

Why Tito stopped the first program is "a puzzle", and little is known about why the presidency ended the second in 1987. [11](#source-what-ended-nuclear-programmes-11)

### Iran's program has run since 1984 through sanctions, a deal and strikes {#what-ended-nuclear-programmes--iran-program-outlasted-pressure}

Iran's rulers restarted the program in 1984. [12](#source-what-ended-nuclear-programmes-12) It went on under UN sanctions from 2006 and under the 2015 deal. [13](#source-what-ended-nuclear-programmes-13) [14](#source-what-ended-nuclear-programmes-14) Since the 2025 strikes officials say Iran has not resumed enriching. [17](#source-what-ended-nuclear-programmes-17) But its president vowed to rebuild "with greater strength". [18](#source-what-ended-nuclear-programmes-18)
