---
formerly: deterrence-and-protection-policies/uk-work-rules
sources:
  - home-office-2026-asylum-seekers-not-allowed-work
  - home-office-2026-no-work-permission-pending-appeal
figure:
  kind: dataTable
  title: When asylum seekers may work in the UK
  subtitle: Home Office rules from 26 March 2026
  description: When the Home Office lets a person who is waiting on an asylum claim take a job, and which jobs.
  caption: One row per situation
  sources:
    - 1
    - 2
  columns:
    - key: case
      label: Situation
      rowHeader: true
    - key: rule
      label: Rule
      sortable: false
  rows:
    - case: Waiting under 12 months
      rule:
        value: Not normally allowed to work
        sources:
          - 1
    - case: Waiting over 12 months for a first decision, not at fault
      rule:
        value: May be allowed, in graduate-level (RQF level 6 or above) occupations only
        sources:
          - 1
    - case: Decided within 12 months, appeal pending
      rule:
        value: Not granted permission to work
        sources:
          - 2
observationMarks:
  uk-work-ban: {rows: ["Waiting under 12 months", "Waiting over 12 months for a first decision, not at fault"]}
---
## Observations {#uk-work-rules--observations-uk-work-rules}

### Asylum seekers are not normally allowed to work {#uk-work-rules--uk-work-ban}

After 12 months without a first decision they may get permission, for graduate-level jobs only. Waiting on an appeal does not qualify if the decision came within 12 months. [1](#source-uk-work-rules-1) [2](#source-uk-work-rules-2)
