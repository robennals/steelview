---
formerly: mail-ballot-rejection-and-signature-checks/state-rules
sources:
  # 28
  - stance: supports
    quote: |-
      Thirty-two states and Puerto Rico conduct signature verification on returned absentee/mail ballots: Arizona, Arkansas, California, Colorado, Florida, Hawaii, Idaho, Illinois, Indiana, Iowa, Kansas, Kentucky, Maine, Massachusetts, Michigan, Mississippi, Montana, Nebraska, Nevada, New Hampshire, New Jersey, New York, North Dakota, Ohio, Oregon, Puerto Rico, Rhode Island, South Dakota, Tennessee, Texas, Utah, Washington and West Virginia.

      Nine states, the Virgin Islands and Washington, D.C., verify that an absentee/mail ballot envelope has been signed but do not conduct signature verification: Connecticut, Delaware, Georgia, Maryland, New Mexico, Pennsylvania, Vermont, Virginia and Wyoming.

      Eight states require the signature of a witness in addition to the voter’s signature: Alabama (two witnesses or a notary), Alaska (witness or notary), Arkansas, Louisiana, Minnesota (witness or notary), North Carolina (two witnesses or a notary), South Carolina and Wisconsin.

      Six states require voters to provide information such as a state ID, driver’s license, or Social Security number on their ballot envelope. This information is verified with the voter’s registration and/or absentee ballot application.
      - Georgia (state ID/driver’s license number)
      - Minnesota (state ID/driver’s license number or last four digits of Social Security number and a witness signature or notary)
      - New Mexico (last four digits of Social Security number)
      - Ohio (state ID/driver’s license number or last four digits of Social Security number)
      - Texas (state ID/driver’s license number or last four digits of SSN)
      - Virginia (last four digits of Social Security number)

      Note: Starting in 2029, Utah will verify mail ballots with the last four digits of a voter’s state ID/driver’s license number or the last four digits of their Social Security number, rather than completing signature verification.

      Three states require the absentee/mail ballot envelope to be notarized: Mississippi, Missouri, and Oklahoma.
    title: 'Table 14: How States Verify Voted Absentee/Mail Ballots'
    url: https://www.ncsl.org/elections-and-campaigns/table-14-how-states-verify-voted-absentee-mail-ballots
    publisher: National Conference of State Legislatures
    date: '2026-10-26'
  # 30
  - stance: complicates
    quote: >-
      Thirty-five states and Washington, D.C., have ballot curing processes statewide requiring election officials to notify voters when there is a missing signature or a signature discrepancy—and requiring that voters must be given an opportunity to correct it.
    title: 'Table 15: States With Absentee/Mail Ballot Cure Processes'
    url: https://www.ncsl.org/elections-and-campaigns/table-15-states-with-signature-cure-processes
    publisher: National Conference of State Legislatures
    date: '2026-08-31'
figure:
  kind: map
  title: How states check mail ballots
  subtitle: Main envelope check, ID-number states outlined, October 2026
  description: >-
    The main check each state makes on a returned mail ballot envelope. States that also require an ID or Social Security number on the envelope are outlined; other overlaps are noted on each state.
  preset: us-states
  default: tiles
  areaLabel: State or territory
  categoryLabel: Main check on a returned mail ballot
  highlight: [GA, MN, NM, OH, TX, VA]
  sources: [1, 2]
  note: >-
    NCSL Table 14, updated 26 October 2026. NCSL's lists overlap: a state in its signature-comparison list is shown as comparing signatures, with any further requirement in its note, so Arkansas counts here as comparing signatures though it is one of NCSL's eight witness states, and Mississippi though it is one of NCSL's three notary states. NCSL's lists name Puerto Rico and the US Virgin Islands but not American Samoa, Guam or the Northern Mariana Islands, which read "No data". Whether a state must let voters fix a missing or mismatched signature (35 states and DC, NCSL Table 15) is not mapped, because NCSL's list of those states is not quoted here.
  categories:
    - {id: signature, label: Signature compared with the one on file, mark: S}
    - {id: signed-only, label: 'Envelope must be signed, but the signature is not compared', mark: E}
    - {id: witness, label: Witness (or notary) signature, mark: W}
    - {id: notary, label: Notarised envelope, mark: N}
  areas:
    AZ: signature
    AR: {category: signature, note: A witness signature is also required}
    CA: signature
    CO: signature
    FL: signature
    HI: signature
    ID: signature
    IL: signature
    IN: signature
    IA: signature
    KS: signature
    KY: signature
    ME: signature
    MA: signature
    MI: signature
    MS: {category: signature, note: The envelope must also be notarised}
    MT: signature
    NE: signature
    NV: signature
    NH: signature
    NJ: signature
    NY: signature
    ND: signature
    OH: {category: signature, note: "Also a state ID or driver's licence number or the last four digits of the Social Security number"}
    OR: signature
    RI: signature
    SD: signature
    TN: signature
    TX: {category: signature, note: "Also a state ID or driver's licence number or the last four digits of the Social Security number"}
    UT: {category: signature, note: From 2029 the last four digits of an ID or Social Security number replace signature comparison}
    WA: signature
    WV: signature
    PR: signature
    CT: signed-only
    DE: signed-only
    GA: {category: signed-only, note: "Also a state ID or driver's licence number"}
    MD: signed-only
    NM: {category: signed-only, note: Also the last four digits of the Social Security number}
    PA: signed-only
    VT: signed-only
    VA: {category: signed-only, note: Also the last four digits of the Social Security number}
    WY: signed-only
    DC: signed-only
    VI: signed-only
    AL: {category: witness, note: Two witnesses or a notary}
    AK: {category: witness, note: A witness or a notary}
    LA: witness
    MN: {category: witness, note: "A witness or a notary, and an ID or driver's licence number or the last four digits of the Social Security number"}
    NC: {category: witness, note: Two witnesses or a notary}
    SC: witness
    WI: witness
    MO: notary
    OK: notary
observationMarks:
  checks-differ-by-state: {rows: ["AZ", "AR", "CA", "CO", "FL", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "ME", "MA", "MI", "MS", "MT", "NE", "NV", "NH", "NJ", "NY", "ND", "OH", "OR", "RI", "SD", "TN", "TX", "UT", "WA", "WV", "PR", "CT", "DE", "GA", "MD", "NM", "PA", "VT", "VA", "WY", "DC", "VI", "AL", "AK", "LA", "MN", "NC", "SC", "WI", "MO", "OK"]}
---
## Observations {#how-states-check-mail-ballots--observations-how-states-check-mail-ballots}

### Every state checks mail ballots, in very different ways {#how-states-check-mail-ballots--checks-differ-by-state}

Most states compare signatures, but nine and DC check only that the envelope is signed, and six ask for an ID number. [1](#source-how-states-check-mail-ballots-1) The groups overlap: Ohio and Texas compare signatures and also check a number. Utah will drop signature matching for ID digits in 2029. [1](#source-how-states-check-mail-ballots-1)
