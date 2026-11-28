---
formerly: burdens-of-id-and-citizenship-rules/turnout-by-group
sources:
  # 27
  - national-bureau-using-difference-differences-design-2
  - u-s-age-kansas-turnout-effect
figure:
  kind: estimateRange
  title: Effect of strict ID laws by group
  subtitle: 'Extra effect in percentage points, on some groups and on campaign contact'

  description: >-
    How much more (negative) or less (positive) a group's turnout changed than a comparison group's, in percentage points, and the change in campaigns' contact with non-white voters.
  valueLabel: Difference in effect (percentage points)
  itemLabel: Study and groups compared
  format: {unit: number, decimals: 1, fixed: true}
  intervalLabel: 95% confidence interval
  note: >-
    The national panel compares non-white with white voters across all strict-ID states. GAO's estimates are for Kansas and Tennessee in 2012 and compare Black with white registrants, 18-year-olds with 44–53-year-olds, and those registered under a year with those registered 20 years or more; GAO gives no interval for them. The campaign-contact row is the rise in the likelihood that a campaign contacted non-white voters, not a turnout effect; the study gives no interval for it here.
  estimates:
    - {label: 'National panel: non-white vs white', year: 2008–2018, estimate: 1.4, low: -0.5, high: 3.2, source: 1}
    - {label: 'National panel: campaign contact with non-white voters', year: 2008–2018, estimate: 4.7, source: 1}
    - {label: 'GAO Kansas: Black vs white', year: 2012, estimate: -3.7, source: 2}
    - {label: 'GAO Tennessee: Black vs white', year: 2012, estimate: -1.5, source: 2}
    - {label: 'GAO Kansas: aged 18 vs 44–53', year: 2012, estimate: -7.1, source: 2}
    - {label: 'GAO Tennessee: aged 18 vs 44–53', year: 2012, estimate: -1.3, source: 2}
    - {label: 'GAO Kansas: newly registered vs 20+ years', year: 2012, estimate: -5.2, source: 2}
    - {label: 'GAO Tennessee: newly registered vs 20+ years', year: 2012, estimate: -4.6, source: 2}
observationMarks:
  gao-larger-drops-young-new-black: {rows: ["GAO Kansas: Black vs white", "GAO Tennessee: Black vs white", "GAO Kansas: aged 18 vs 44–53", "GAO Tennessee: aged 18 vs 44–53", "GAO Kansas: newly registered vs 20+ years", "GAO Tennessee: newly registered vs 20+ years"]}
  mobilisation-may-offset: {rows: ["National panel: campaign contact with non-white voters"]}
  no-extra-effect-non-white: {rows: ["National panel: non-white vs white"]}
---
## Observations {#turnout-by-group--observations-turnout-by-group}

### GAO found larger drops among young, newly registered and Black registrants {#turnout-by-group--gao-larger-drops-young-new-black}

In Kansas the extra drop was largest for 18-year-olds, then for the newly registered, then for Black registrants; Tennessee's drops ran the same way, smaller for age and race. GAO found no larger effect for Hispanic or Asian-American registrants. [2](#source-turnout-by-group-2)

### The national panel finds no extra effect on non-white voters {#turnout-by-group--no-extra-effect-non-white}

The national study's estimate for non-white relative to white turnout is slightly positive and not significantly different from zero. [1](#source-turnout-by-group-1)

### Campaigns became 4.7 points more likely to contact non-white voters {#turnout-by-group--mobilisation-may-offset}

Campaigns became 4.7 points more likely to contact non-white voters, which "might have offset modest effects" of the laws. [1](#source-turnout-by-group-1) If so, the lack of a turnout effect partly reflects effort spent overcoming the rule, not a rule with no cost.
