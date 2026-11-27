---
formerly: mail-ballot-rejection-and-signature-checks/washington-race
sources:
  # 18
  - stance: supports
    quote: |-
      Although county election officials can reject ballots for several reasons, 97 percent are rejected because they are late (postmarked after Election Day), unsigned, or the ballot signature does not match the voter signature on file. …

      For the 2020 general election, the overall ballot rejection rate in Washington was 0.72 percent, or fewer than 30,000 ballots out of about 4.2 million cast, excluding late ballots. County ballot rejection rates ranged from less than one-tenth of a percent to about 1.5 percent of ballots cast, listed in Exhibit 3. …

      Exhibit 3 – Rejection rates by county from highest to lowest in the 2020 general election
      County | Rate | County | Rate | County | Rate | County | Rate
      Franklin | 1.50% | Benton | 0.72% | Grant | 0.50% | Jefferson | 0.29%
      Okanogan | 1.28% | Whitman | 0.70% | Klickitat | 0.49% | Chelan | 0.28%
      Adams | 1.15% | Lincoln | 0.65% | Cowlitz | 0.48% | Garfield | 0.27%
      Kittitas | 1.14% | Clallam | 0.64% | Whatcom | 0.47% | Stevens | 0.26%
      Snohomish | 0.99% | Skagit | 0.63% | Spokane | 0.46% | Ferry | 0.25%
      Wahkiakum | 0.98% | Pierce | 0.63% | Grays Harbor | 0.46% | San Juan | 0.25%
      King | 0.86% | Pacific | 0.59% | Mason | 0.44% | Douglas | 0.25%
      Kitsap | 0.85% | Lewis | 0.57% | Skamania | 0.38% | Pend Oreille | 0.20%
      Clark | 0.76% | Island | 0.56% | Walla Walla | 0.36% | Columbia | 0.04%
      Asotin | 0.72% | Thurston | 0.51% | Yakima | 0.29% | |

      Note: Data excludes late ballots.
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
  # 19
  - stance: supports
    quote: |-
      Exhibit 5 – Ballots of younger voters were rejected at a higher rate than those of older voters
      2020 general election; Rate of rejection by age group

      Age groups | Rate of rejection
      18-21 | 2.68%
      22-25 | 2.04%
      26-29 | 1.56%
      30-44 | 0.88%
      45-64 | 0.38%
      65+ | 0.17%

      We found the age of voters was significantly related to ballot rejection rates. Despite making up only 10 percent of the voting population, voters under the age of 26 accounted for more than 30 percent of rejected ballots. As Exhibit 5 shows, the youngest group of voters had a rejection rate of 2.68 percent, while the oldest voters had a rejection rate of just 0.17 percent. After accounting for other variables with our regression analysis, we estimated that Washington's youngest voters were almost three times more likely to have their ballots rejected than Washington's oldest voters. This was consistent when we considered only ballots rejected for mismatched signatures. …

      We found a statistically significant difference in ballot rejection rates between white voters and voters from all other racial and ethnic groups, except Native Americans and multiracial voters. …

      We also found the greatest disparity was between white and Black voters, with rejection rates at 0.63 percent and 2.49 percent, respectively (shown in Exhibit 6). Even when controlling for other variables, we estimated Black voters were twice as likely to have ballots rejected than white voters.

      Exhibit 6 – Ballots of white voters were rejected at a lower rate than those of all other racial and ethnic groups
      2020 general election; Rate of rejection by race/ethnic group

      Racial or ethnic groups | Rate of rejection
      Black | 2.49%
      Native American | 1.59%
      Hispanic | 1.57%
      Asian/ Pacific Islander | 1.24%
      White | 0.63%
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
  # 20
  - stance: supports
    quote: |-
      The rejection rate of ballots cast by first-time voters was more than five times greater than for voters with previous voting experience. With every ballot a voter cast, the likelihood of their ballot being rejected decreased by 30 percent. …

      We estimated that male voters were 42 percent more likely than female voters to have ballots rejected. …

      We estimated that voters in the county casting non-English ballots had a 47 percent greater likelihood of ballot rejection than voters who cast English-language ballots.
    title: Evaluating Washington's Ballot Rejection Rates (Performance Audit Report No. 1029711)
    url: https://sao.wa.gov/sites/default/files/audit_reports/PA_Evaluating_WA_Ballot_Rejections_ar-1029711.pdf
    publisher: Office of the Washington State Auditor
    date: '2022-02-01'
comparison:
  title: 'Washington: rejections by race'
  subtitle: 'Share of ballots cast that were rejected, by race and ethnicity, 2020'
  description: >-
    Share of each group's ballots rejected for any reason except lateness, with race and ethnicity estimated from surname and address.
  unit: percent
  valueLabel: Rejected, % of ballots cast
  sources: [2]
  note: >-
    Washington State Auditor, Exhibit 6. Washington votes almost entirely by mail. Late ballots are excluded, so these rates are not comparable with EAVS rates, which include them. The auditor's model put only 30 voters in the multiracial group, none rejected; the Native American gap was not statistically significant because of small numbers.
  items:
    - {label: Black, value: 2.49}
    - {label: Native American, value: 1.59}
    - {label: Hispanic, value: 1.57}
    - {label: Asian/Pacific Islander, value: 1.24}
    - {label: White, value: 0.63, highlight: true}
observationMarks:
  washington-race-gaps: {rows: ["Black", "White"]}
  race-gaps-not-mismatch-only: {rows: ["Black", "White"]}
  men-and-non-english-ballots: {whole: true}
  washington-excludes-late: {whole: true}
---
## Observations {#washington-race--observations-washington-race}

### In Washington, Black voters' ballots were rejected at four times white voters' rate {#washington-race--washington-race-gaps}

Every group shown was rejected more often than white voters, and the gap was statistically significant for all but Native Americans. After controlling for other factors, the auditor estimated Black voters were twice as likely as white voters to have a ballot rejected. [2](#source-washington-race-2)

### The racial gaps include unsigned ballots, not just mismatches {#washington-race--race-gaps-not-mismatch-only}

These rates cover every rejection except late ballots, and almost all such rejections are for a mismatched or missing signature. [1](#source-washington-race-1) The audit reports the age gap for mismatches alone, but not the racial gaps. [2](#source-washington-race-2)

### Men and voters using non-English ballots were also rejected more {#washington-race--men-and-non-english-ballots}

Men were 42 percent more likely than women to have a ballot rejected. In King County, voters casting non-English ballots were 47 percent more likely to be rejected than those casting English ones. [3](#source-washington-race-3)

## Subtleties {#washington-race--subtleties-washington-race}

### Washington's rates are not comparable with the national ones {#washington-race--washington-excludes-late}

Washington's 0.72 percent excludes late ballots; the EAVS rates include them. [1](#source-washington-race-1) Washington is also one state in one year, the only state with a published audit of this kind found for this report.
