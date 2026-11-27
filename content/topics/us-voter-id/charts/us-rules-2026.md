---
formerly: voter-id-rules-in-the-us-and-abroad/us-rules-2026
sources:
  - stance: supports
    quote: >-
      Thirty-six states have laws requesting or requiring voters to show some form of identification at the polls. The remaining 14 states and Washington, D.C., use other methods to verify the identity of voters. … Using this categorization for laws that are in effect as of August 2026, 24 states ask for a photo ID and 12 states also accept non-photo IDs.
    title: Voter ID Laws
    url: https://www.ncsl.org/elections-and-campaigns/voter-id
    publisher: National Conference of State Legislatures
    date: '2026-09-03'
  # 2
  - stance: supports
    quote: |-
      Strict: Voters without acceptable identification must vote on a provisional ballot and also take additional steps after Election Day for it to be counted. For instance, the voter may be required to return to an election office within a few days after the election and present an acceptable ID to have the provisional ballot counted.

      … Table 1: Voter Identification Laws In Force in 2026
      … Strict
      … Arkansas Georgia Indiana Kansas Mississippi New Hampshire [6] North Carolina Ohio Tennessee Wisconsin [5]
      … Arizona North Dakota Wyoming [3] Iowa
      … Non-Strict
      … Alabama [1] Florida Idaho Kentucky Louisiana Michigan Missouri Montana Nebraska Rhode Island South Carolina [4] South Dakota Texas West Virginia
      … Alaska Colorado Connecticut Delaware Oklahoma [2] Utah Virginia Washington
    title: 'Voter ID Laws: Table 1, Voter Identification Laws In Force in 2026'
    url: https://www.ncsl.org/elections-and-campaigns/voter-id
    publisher: National Conference of State Legislatures
    date: '2026-09-03'
  # 4
  - stance: supports
    quote: |-
      - 2026 … Louisiana … Enacted SB 319 removes the option for a voter without an acceptable form of ID to complete an affidavit of identification in lieu of presenting ID, effective 2027.
      - … 2026 … New Hampshire … Enacted HB 323 , removing student ID cards as a valid form of voter ID.
      - … 2025 … West Virginia … Enacted HB 3016 requiring photo ID to vote; previously required non-photo ID.
      - … 2025 … Wisconsin … Voters approved a constitutional amendment enshrining existing photo ID requirements.
    title: 'Voter ID Laws: Voter ID News'
    url: https://www.ncsl.org/elections-and-campaigns/voter-id
    publisher: National Conference of State Legislatures
    date: '2026-09-03'
  # 18
  - stance: supports
    quote: |-
      This year, four states required documentary proof of citizenship, or DPOC, to register to vote, bringing the total number of states with such laws to 13 (though not all are in effect due to past court decisions). Laws in Utah and South Dakota establish bifurcated systems where eligible voters who have not provided documentary proof of citizenship at some point in the registration process are placed on a “federal only” list allowing them to cast ballots in federal but not state elections.

      … Once the law is effective, Louisiana will become the 11th state to have what NCSL defines as a “strict” photo ID law.
    title: Voter Citizenship Bills Top Lawmaker To-Do Lists in 2026
    url: https://www.ncsl.org/resources/details/voter-citizenship-bills-top-lawmaker-to-do-lists-in-2026
    publisher: National Conference of State Legislatures
    date: '2026-07-24'
figure:
  kind: map
  title: 'Voter ID rules by state'
  subtitle: 'What each state asks of in-person voters, August 2026 (NCSL)'
  description: >-
    All 50 states and Washington, D.C., by NCSL's two-way classification of the ID law in force as of August 2026.
  preset: us-states
  default: tiles
  areaLabel: State
  categoryLabel: ID asked of in-person voters
  sources: [1, 2, 3, 4]
  note: >-
    "Strict" means a voter without accepted ID votes a provisional ballot that counts only if they take a further step after Election Day, usually showing ID at an election office. In "non-strict" states some voters without ID can cast a ballot that counts without further action, for example by signing an affidavit. States with no document rule check voters in other ways, most often by signature. The 36 states with a rule are named in NCSL's Table 1; the 14 states and D.C. shown as requesting no document are the rest. NCSL flags Alabama, Oklahoma, Wyoming and South Carolina as borderline cases between categories. These are in-person rules only; mail-ballot ID rules are not covered.
  categories:
    - {id: strict-photo, label: Strict photo ID, mark: SP}
    - {id: strict-non-photo, label: 'Strict, non-photo ID accepted', mark: SN}
    - {id: non-strict-photo, label: 'Non-strict, photo ID requested', mark: P}
    - {id: non-strict-non-photo, label: 'Non-strict, non-photo ID accepted', mark: N}
    - {id: none, label: No ID document requested, mark: "—"}
  areas:
    AR: strict-photo
    GA: strict-photo
    IN: strict-photo
    KS: strict-photo
    MS: strict-photo
    NH: strict-photo
    NC: strict-photo
    OH: strict-photo
    TN: strict-photo
    WI: strict-photo
    AZ: strict-non-photo
    IA: strict-non-photo
    ND: strict-non-photo
    WY: {category: strict-non-photo, note: NCSL flags this as a borderline case between categories}
    AL: {category: non-strict-photo, note: NCSL flags this as a borderline case between categories}
    FL: non-strict-photo
    ID: non-strict-photo
    KY: non-strict-photo
    LA: {category: non-strict-photo, note: Louisiana drops its affidavit option from 2027, which NCSL says will make it the 11th strict photo-ID state}
    MI: non-strict-photo
    MO: non-strict-photo
    MT: non-strict-photo
    NE: non-strict-photo
    RI: non-strict-photo
    SC: {category: non-strict-photo, note: NCSL flags this as a borderline case between categories}
    SD: non-strict-photo
    TX: non-strict-photo
    WV: non-strict-photo
    AK: non-strict-non-photo
    CO: non-strict-non-photo
    CT: non-strict-non-photo
    DE: non-strict-non-photo
    OK: {category: non-strict-non-photo, note: NCSL flags this as a borderline case between categories}
    UT: non-strict-non-photo
    VA: non-strict-non-photo
    WA: non-strict-non-photo
    CA: none
    DC: none
    HI: none
    IL: none
    MA: none
    MD: none
    ME: none
    MN: none
    NJ: none
    NM: none
    NV: none
    NY: none
    OR: none
    PA: none
    VT: none
observationMarks:
  rules-vary-widely: {rows: ["AR", "GA", "IN", "KS", "MS", "NH", "NC", "OH", "TN", "WI", "AZ", "IA", "ND", "WY", "AL", "FL", "ID", "KY", "LA", "MI", "MO", "MT", "NE", "RI", "SC", "SD", "TX", "WV", "AK", "CO", "CT", "DE", "OK", "UT", "VA", "WA"]}
---
## Observations {#us-rules-2026--observations-us-rules-2026}

### State rules differ along two lines: photo or not, and what happens without ID {#us-rules-2026--rules-vary-widely}

The two lines cut across each other, so every combination exists, and the states that ask for no document check voters in other ways, most often by signature. [1](#source-us-rules-2026-1) [2](#source-us-rules-2026-2) The rules keep changing: NCSL's change log lists several changes in 2026 alone, two of them marked on the photo-ID chart above. [3](#source-us-rules-2026-3)
