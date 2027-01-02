---
sources:
  - state-dept-2025-iran-leading-terror-sponsor  # 1
  - crs-2026-gulf-states-6700-attacks-28-killed  # 2
  - cnbc-2024-iran-strikes-iraq-syria-pakistan  # 3
  - carnegie-2024-iran-safeguarded-assad  # 4
  - snhr-2024-regime-and-iranian-militias-201260-civilians  # 5
  - un-yemen-panel-2024-iran-arms-houthis  # 6
  - ap-2025-houthis-attacked-100-merchant-ships  # 7
  - acled-2023-houthi-cross-border-attacks  # 8
  - reuters-2026-houthis-attack-across-saudi-arabia  # 9
  - winep-2024-militia-attacks-on-us-bases  # 10
  - military-times-2024-tower-22-three-killed  # 11
  - cfr-2026-hezbollah-joined-the-war  # 12
  - al-jazeera-2020-burgas-bus-bombing-six-killed  # 13
  - cbs-2025-australia-says-iran-directed-arson  # 14
  - ctc-2022-98-iranian-external-plots  # 15
  - icct-2024-102-iranian-plots-in-europe  # 16
  - al-jazeera-2025-fourteen-allies-condemn-iran-plots  # 17
  - bbc-2021-iran-diplomat-convicted-france-bomb-plot  # 18
  - doj-2025-iran-hired-mob-to-kill-alinejad  # 19
  - hrw-2025-iran-missiles-killed-israeli-civilians  # 20
  - al-monitor-2027-iran-attacks-gulf-states-and-jordan  # 21
  - roya-2026-iran-fired-119-missiles-and-drones-at-jordan  # 22
  - reuters-2026-iranian-drones-hit-azerbaijan-airport  # 23
  - al-jazeera-2026-nato-intercepts-third-missile-toward-turkey  # 24
  - middle-east-eye-2026-uk-blames-pro-iran-militia-for-cyprus-drone  # 25
  - doj-2026-iran-backed-front-attacks-in-europe  # 26
  - doj-2026-iran-backed-attacks-in-canada-and-macedonia  # 27
  - ynet-2026-belgium-says-iran-ordered-synagogue-attack  # 28
  - irish-examiner-2026-synagogue-plots-in-germany-and-sweden  # 29
figure:
  kind: map
  title: Where Iran or groups it backs have attacked
  subtitle: Attacks and plots blamed on Iran since 2006, by country
  description: >-
    Each country is shaded by the most direct kind of harm there since 2006. Select a country to see what happened.
  preset: world
  crop: {minLon: -128, maxLon: 156, minLat: -44, maxLat: 66}
  areaLabel: Country
  categoryLabel: Most direct kind of harm
  sources: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29]
  note: >-
    A plain country is one where these sources name no attack or plot since 2006. It is not proof that there was none, because no complete public list exists. Attacks before 2006, such as the 1983 Beirut and 1994 Buenos Aires bombings, are left out.
    Iran denies directing most of these. The groups it backs also act for reasons of their own. Some of Iran's own strikes, including those of 2025, 2026 and January 2027, came after Israel or the US had struck Iran.
  categories:
    - {id: struck, label: "Hit by Iran's own missiles or drones", mark: M}
    - {id: groups, label: Armed groups Iran backs fight or attack there, mark: G}
    - {id: attack, label: Attack blamed on Iran or a group it backs, mark: A}
    - {id: plot, label: Failed attack or plot, mark: P}
    - {id: iran, label: Iran, mark: IR}
    - {id: none, label: No attack or plot named in these sources, mark: "—", quiet: true}
  areas:
    IL: {category: struck, note: 'Hit by Iranian missiles in 2024, 2025 and 2026, and fired at again in January 2027. Also attacked by Hamas, Hezbollah and the Houthis, all backed by Iran'}
    SA: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027. The Iran-backed Houthis have fired on it since 2015, and were still doing so in December 2026'}
    AE: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027. A Houthi attack on Abu Dhabi in 2022 killed three civilians'}
    QA: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027'}
    KW: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027'}
    BH: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027'}
    OM: {category: struck, note: 'Hit by Iranian missiles and drones in 2026, and attacked again in January 2027'}
    PK: {category: struck, note: 'Hit by Iranian missiles and drones in January 2024'}
    AZ: {category: struck, note: 'Azerbaijan says Iranian drones hit an airport in Nakhchivan in March 2026 and injured four people. Iran denies targeting it'}
    SY: {category: groups, note: 'Iran''s advisers and militias helped keep Bashar al-Assad in power through a civil war. By one monitor''s count, his forces and Iranian militias killed 201,260 civilians'}
    IQ: {category: groups, note: 'Iran-backed militias attacked US bases here and in Syria 223 times from October 2023 to December 2024. Iranian missiles killed four civilians in Erbil in January 2024'}
    LB: {category: groups, note: 'Iran armed Hezbollah with thousands of rockets and missiles. Hezbollah joined the 2026 war by firing at Israel'}
    YE: {category: groups, note: 'Iran arms, trains and pays the Houthis, who have attacked more than 100 merchant ships in the Red Sea'}
    JO: {category: struck, note: 'Iran fired 119 missiles and drones at Jordan in the first week of the 2026 war, and 11 got through, its army says. Attacked again in January 2027. A drone sent by an Iran-backed militia killed three US soldiers at Tower 22 in January 2024'}
    PS: {category: groups, note: 'Iran armed, paid and trained Hamas, which the US says enabled its attack on Israel on October 7, 2023'}
    BG: {category: attack, note: 'A bus bombing in Burgas in 2012, blamed on Hezbollah, killed five Israeli tourists and their driver'}
    NL: {category: attack, note: 'An Iranian Arab activist was shot dead in Amsterdam. An American bank there was attacked with explosives in March 2026, which US prosecutors blame on a front for an Iran-backed Iraqi militia'}
    IN: {category: attack, note: 'A bomb stuck to an Israeli diplomat''s car in New Delhi in 2012 injured his wife and her driver'}
    AU: {category: attack, note: 'Arson at a synagogue in Melbourne and a kosher food company in Sydney in 2024'}
    GB: {category: attack, note: 'Seven attacks in spring 2026, including the stabbing of two Jewish men in London. US prosecutors blame a front for an Iran-backed Iraqi militia'}
    BE: {category: attack, note: 'An explosion at a synagogue in Liège and a car fire in Antwerp in March 2026. Belgium''s threat-analysis chief says Iran ordered them'}
    MK: {category: attack, note: 'Arson at a synagogue in Skopje in April 2026, which US prosecutors blame on a front for an Iran-backed Iraqi militia'}
    CA: {category: attack, note: 'Two attacks in 2026, which US prosecutors blame on a front for an Iran-backed Iraqi militia'}
    CY: {category: attack, note: 'A drone hit the British air base at Akrotiri in March 2026. Britain believes a pro-Iran militia launched it'}
    US: {category: plot, note: 'Plots to kidnap and to kill the journalist Masih Alinejad in New York'}
    FR: {category: plot, note: 'An Iranian diplomat was convicted of a 2018 plot to bomb an opposition rally near Paris'}
    SE: {category: plot, note: 'An unexploded grenade found at the Israeli embassy in Stockholm in January 2024. In December 2026 a man was charged with plotting to attack a synagogue in Malmö for a pro-Iranian group, which he denies'}
    AL: {category: plot, note: 'Two Iranian operatives charged in 2018 after they surveilled an Iranian New Year event'}
    GE: {category: plot, note: 'A bomb aimed at a worker at the Israeli embassy in Tbilisi in 2012 was defused'}
    TH: {category: plot, note: 'Explosives went off at a house rented by a group of Iranians in Bangkok in 2012'}
    DE: {category: plot, note: 'In December 2026 Sweden charged a man with plotting to attack a synagogue in Cologne for a pro-Iranian group, which he denies'}
    DK: {category: plot, note: 'At least one plot between 2018 and 2021, in the West Point journal''s dataset'}
    TR: {category: plot, note: 'NATO shot down three missiles fired from Iran toward Turkey in March 2026, Turkey says. Iran denies targeting it'}
    CO: {category: plot, note: 'A plot identified in 2021'}
    KE: {category: plot, note: 'A plot identified in 2021'}
    TZ: {category: plot, note: 'A plot identified in 2021'}
    ET: {category: plot, note: 'At least one plot between 2018 and 2021, in the West Point journal''s dataset'}
    BA: {category: plot, note: 'A plot against Western targets between 2011 and 2021, in the West Point journal''s dataset'}
    ZA: {category: plot, note: 'A plot against Western targets between 2011 and 2021, in the West Point journal''s dataset'}
    NG: {category: plot, note: 'A plot against Western targets between 2011 and 2021, in the West Point journal''s dataset'}
    IR: iran
    AD: none
    AF: none
    AG: none
    AM: none
    AO: none
    AR: none
    AT: none
    BB: none
    BD: none
    BF: none
    BI: none
    BJ: none
    BN: none
    BO: none
    BR: none
    BS: none
    BT: none
    BW: none
    BY: none
    BZ: none
    CD: none
    CF: none
    CG: none
    CH: none
    CI: none
    CL: none
    CM: none
    CN: none
    CR: none
    CU: none
    CV: none
    CZ: none
    DJ: none
    DM: none
    DO: none
    DZ: none
    EC: none
    EE: none
    EG: none
    ER: none
    ES: none
    FI: none
    FJ: none
    FM: none
    GA: none
    GD: none
    GH: none
    GM: none
    GN: none
    GQ: none
    GR: none
    GT: none
    GW: none
    GY: none
    HN: none
    HR: none
    HT: none
    HU: none
    ID: none
    IE: none
    IS: none
    IT: none
    JM: none
    JP: none
    KG: none
    KH: none
    KI: none
    KM: none
    KN: none
    KP: none
    KR: none
    KZ: none
    LA: none
    LC: none
    LI: none
    LK: none
    LR: none
    LS: none
    LT: none
    LU: none
    LV: none
    LY: none
    MA: none
    MC: none
    MD: none
    ME: none
    MG: none
    MH: none
    ML: none
    MM: none
    MN: none
    MR: none
    MT: none
    MU: none
    MV: none
    MW: none
    MX: none
    MY: none
    MZ: none
    NA: none
    NE: none
    NI: none
    NO: none
    NP: none
    NR: none
    NZ: none
    PA: none
    PE: none
    PG: none
    PH: none
    PL: none
    PT: none
    PW: none
    PY: none
    RO: none
    RS: none
    RU: none
    RW: none
    SB: none
    SC: none
    SD: none
    SG: none
    SI: none
    SK: none
    SL: none
    SM: none
    SN: none
    SO: none
    SR: none
    SS: none
    ST: none
    SV: none
    SZ: none
    TD: none
    TG: none
    TJ: none
    TL: none
    TM: none
    TN: none
    TO: none
    TT: none
    TV: none
    TW: none
    UA: none
    UG: none
    UY: none
    UZ: none
    VA: none
    VC: none
    VE: none
    VN: none
    VU: none
    WS: none
    XK: none
    ZM: none
    ZW: none
observationMarks:
  attacks-and-plots-worldwide: {whole: true}
  armed-groups-across-the-region: {rows: [SY, IQ, LB, YE, JO, PS]}
  backing-is-not-ordering: {rows: [PS]}
---
## Observations {#where-iran-has-attacked--observations-where-iran-has-attacked}

### Since 2006 Iran, or groups it backs, have attacked or plotted attacks in at least 40 countries {#where-iran-has-attacked--attacks-and-plots-worldwide}

Iran fired missiles and drones at Iraq, Syria and Pakistan within 24 hours in January 2024. [3](#source-where-iran-has-attacked-3) In 2026 it fired more than 6,700 at the Gulf Arab states, and in January 2027, after new US and Israeli strikes, it attacked all six again. [2](#source-where-iran-has-attacked-2) [21](#source-where-iran-has-attacked-21) Researchers count 54 plots in Europe alone between 2021 and 2024. [16](#source-where-iran-has-attacked-16) US prosecutors say a front for an Iran-backed militia carried out 18 attacks there in spring 2026. [26](#source-where-iran-has-attacked-26) In 2025 fourteen countries condemned Iran's attempts "to kill, kidnap, and harass people in Europe and North America". [17](#source-where-iran-has-attacked-17)

### Armed groups that Iran backs have fought across the Middle East {#where-iran-has-attacked--armed-groups-across-the-region}

The State Department says Iran's support "enabled Hamas to execute the attack" of October 7, 2023, and that Iran gave Hezbollah "thousands of rockets, missiles, and small arms". [1](#source-where-iran-has-attacked-1) The Houthis, whom UN experts say Iran arms and trains, attacked more than 100 merchant ships from November 2023 to January 2025. [6](#source-where-iran-has-attacked-6) [7](#source-where-iran-has-attacked-7) They also made nearly 1,000 rocket and missile attacks across Yemen's borders from 2015 to 2022. [8](#source-where-iran-has-attacked-8) Iran-backed militias attacked bases used by US troops in Iraq and Syria 223 times in 14 months. [10](#source-where-iran-has-attacked-10)

In Syria, Iranian advisers "played a decisive role in safeguarding Assad's government". [4](#source-where-iran-has-attacked-4) Assad's forces and Iranian militias killed 201,260 civilians, by one monitor's count, which doesn't separate the two. [5](#source-where-iran-has-attacked-5)

## Subtleties {#where-iran-has-attacked--subtleties-where-iran-has-attacked}

### Backing a group is not the same as ordering each attack {#where-iran-has-attacked--backing-is-not-ordering}

The State Department found "no evidence that Iran knew about Hamas's October 7 attacks on Israel in advance". [1](#source-where-iran-has-attacked-1)
