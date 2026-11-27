---
formerly: immigration-housing-and-public-services/household-growth-by-variant
sources:
  - stance: supports
    quote: >-
      Over the 10 years to mid-2032, the number of households in England is projected to increase by 2.4 million (10.3%), from 23.5 million in 2022 to 25.9 million in 2032.
    title: 'Household projections for England: 2022-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/householdprojectionsforengland/2022based
    publisher: Office for National Statistics
    date: '2025-10-28'
  - stance: supports
    quote: |-
      Table 430a: Household projection variants and difference between principal projection and each variant, local authorities and higher administrative areas, mid-2032

      Units: Households

      Area code | Area name | Households 2032: Migration category variant | Households 2032: 5-Year migration | Households 2032: 10-Year migration | Households 2032: High international migration | Households 2032: Low international migration | Households 2032: Projected HRR throughout | Households 2032: Zero net migration | Diff: 5-Year migration and migration category variant | Diff: 10-Year migration and migration category variant | Diff: High international migration and migration category variant | Diff: Low international migration and migration category variant | Diff: Projected HRR throughout and migration category variant | Diff: Zero net migration and migration category variant
      E92000001 | ENGLAND | 25958408 | 26233056 | 26233056 | 26645597 | 25744716 | 25559547 | 24670656 | 274648 | 274648 | 687189 | -213691 | -398861 | -1287752
    title: '2022-based household projections: variant comparison'
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/householdprojectionsforengland
    fileUrl: https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/householdprojectionsforengland/2022basedvariantcomparison/2022basedhhpsvariantcomparison.xlsx
    localFile: datasets/ons.gov.uk/2022basedhhpsvariantcomparison.xlsx
    publisher: Office for National Statistics
    date: '2025-10-28'
  - stance: supports
    quote: |-
      CODE | AREA NAME | AGE GROUP | SEX | 2022
      E92000001 | ENGLAND | All Ages | Persons | 23540823.735300701
    title: >-
      2022-based household projections (migration category variant) - detailed data: Stage 1 projected households
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/householdprojectionsforenglanddetaileddataformodellingandanalysis
    fileUrl: https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/householdprojectionsforenglanddetaileddataformodellingandanalysis/2022basedmigrationcategoryvariantprojection/2022hhpsmigrationcategoryvariant.zip
    localFile: datasets/ons.gov.uk/2022hhpsmigrationcategoryvariant.zip
    publisher: Office for National Statistics
    date: '2025-10-28'
  - stance: complicates
    quote: >-
      Household projections are not a prediction or forecast of how many houses should be built in the future. Instead, they show how many additional households would form if assumptions based on previous demographic trends in population growth and household formation were to be realised. At the local level, household change is influenced by economic development and housing policies, factors that are not included in these projections.
    title: 'Household projections for England: 2022-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/householdprojectionsforengland/2022based
    publisher: Office for National Statistics
    date: '2025-10-28'
  - stance: supports
    quote: >-
      Net migration in YE December 2025 was 171,000. This was down from the peak of 944,000 in YE March 2023.
    title: 'Long-term international migration, provisional: year ending December 2025'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/internationalmigration/bulletins/longterminternationalmigrationprovisional/yearendingdecember2025
    publisher: Office for National Statistics
    date: '2026-05-21'
comparison:
  title: 'Projected household growth'
  subtitle: 'England, 2022 to 2032, by migration assumption'
  description: >-
    How many more households England is projected to have in mid-2032 than in mid-2022, under different assumptions, ranked. These are the Office for National Statistics' 2022-based variant projections. It recommends the migration category variant as its main projection.
  unit: count
  valueLabel: Additional households, 2022 to 2032
  sources:
    - 2
    - 3
  items:
    - label: High international migration
      value: 3104773
    - label: Five-year migration
      value: 2692232
    - label: Ten-year migration
      value: 2692232
    - label: "Migration category variant"
      detail: "ONS main projection"
      value: 2417584
      highlight: true
    - label: Low international migration
      value: 2203892
    - label: Household formation rates projected throughout
      value: 2018723
    - label: Zero net migration
      value: 1129832
  note: >-
    Each bar is the variant's mid-2032 household total from ONS Table 430a minus the mid-2022 base of 23,540,824 households, which every variant shares. The full set of seven published variants is shown. The difference between the zero net migration variant and the main projection, 1,287,752 households, is published by the ONS; as a share of the main projection's 2,417,584 rise it is 53%, calculated here. The household formation rates variant changes how many households a given population forms, not migration.
observationMarks:
  migration-share-of-household-growth: {rows: ["Migration category variant", "Zero net migration"]}
  projections-not-a-target: {rows: ["Migration category variant", "Zero net migration"]}
derivedFigures:
  - method: ratio-percent
    figure: 5.0%
    numerator: 1287752
    denominator: 25958408
    decimals: 1
---
## Observations {#household-growth-by-variant--observations-household-growth-by-variant}

### Migration accounts for just over half of projected household growth {#household-growth-by-variant--migration-share-of-household-growth}

The ONS main projection adds about 2.4 million households in England between 2022 and 2032. Its zero net migration variant has 1,287,752 fewer by 2032, so in the projection migration accounts for just over half the growth; the rest comes from the existing population ageing and forming smaller households. [1](#source-household-growth-by-variant-1) [2](#source-household-growth-by-variant-2) [3](#source-household-growth-by-variant-3)

### The projections follow past trends, not a target {#household-growth-by-variant--projections-not-a-target}

These are projections of past demographic trends, not forecasts of need, and they leave out local economic and housing policy. [4](#source-household-growth-by-variant-4) Net migration has since fallen well below the levels of 2022–2024, so the migration share will depend on which variant turns out closest. [5](#source-household-growth-by-variant-5)

## More {#household-growth-by-variant--more-household-growth-by-variant}

With zero net migration, the ONS projects 1,287,752 fewer households in England by 2032 than in its main projection — 5.0% of the projected total, and just over half of the 2.4 million projected increase. [1](#source-household-growth-by-variant-1) [2](#source-household-growth-by-variant-2)
