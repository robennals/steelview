---
formerly: immigration-against-the-long-run/projections
sources:
  - stance: supports
    quote: >-
      Net migration is projected to be the only source of population growth in the UK over the next 25 years, as deaths are expected to exceed births by 2.5 million. … Deaths are projected to exceed births in the UK from mid-2026, with mid-2025 being the last year in which births are slightly higher. … After peaking at 72.5 million in mid-2054, the UK population is projected to decrease.
    title: 'National population projections: 2024-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/nationalpopulationprojections/2024based
    publisher: Office for National Statistics
    date: '2026-04-28'
  - stance: supports
    quote: >-
      The 2024-based NPPs long-term average annual net international migration assumption is 230,000, down by 110,000 from 340,000 in the 2022-based projections. This reflects the sharp decrease in net migration since it peaked in 2023, as well as expert advice.
    title: 'National population projections: 2024-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/nationalpopulationprojections/2024based
    publisher: Office for National Statistics
    date: '2026-04-28'
  - stance: supports
    quote: >-
      A common measure is the old-age-dependency ratio (OADR), which is the number of people of pensionable age for every 1,000 people of working age. It is projected that OADR will increase from 280 in mid-2024 to 310 in mid-2034, and reach 329 by mid-2049.
    title: 'National population projections: 2024-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/nationalpopulationprojections/2024based
    publisher: Office for National Statistics
    date: '2026-04-28'
  - stance: complicates
    quote: >-
      Demographic behaviour is inherently uncertain, so it is not possible to predict future migration trends. The long-term assumption should not be viewed as a forecast, but as a scenario where long-term net migration averages at a certain level with year-to-year variation.
    title: 'National population projections: 2024-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/bulletins/nationalpopulationprojections/2024based
    publisher: Office for National Statistics
    date: '2026-04-28'
  - stance: supports
    quote: |-
      Zero net migration
      - Fertility assumption: principal
      - Life expectancy assumption: principal
      - Migration assumption: zero (zero cross-border migration and zero international net migration)

      …

      Table 1: Long-term assumptions for the 2024-based national population projections, UK

       | Low | Principal | High
      Fertility (total fertility rate by 2049) | 1.22 | 1.42 | 1.62
      Mortality (improvement rate by 2049) | 0.5% | 1.1% | 1.9%
      Migration (year ending mid-2027 onwards) | 105,000 | 230,000 | 455,000

      …

      Table 2: Projected population change, UK, mid-2024 to mid-2049

       | Mid-2049 population (millions) | Population change (millions) | Percentage change
      Principal | 72.4 | 3.1 | 4.5
      High fertility | 74.2 | 4.9 | 7.1
      Low fertility | 70.6 | 1.4 | 1.9
      High life expectancy | 72.9 | 3.6 | 5.2
      Low life expectancy | 72.0 | 2.8 | 4.0
      High migration | 78.9 | 9.6 | 13.9
      Low migration | 68.8 | -0.5 | -0.7
      High population | 81.3 | 12.0 | 17.4
      Low population | 66.8 | -2.5 | -3.6
      Zero net migration | 65.5 | -3.8 | -5.5
      Young age structure | 80.5 | 11.2 | 16.2
      Old age structure | 67.6 | -1.7 | -2.5
      Replacement fertility | 79.9 | 10.6 | 15.4
      No long-term mortality improvement variant | 71.7 | 2.5 | 3.6
    title: 'National population projections: variant projections, 2024-based'
    url: >-
      https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/methodologies/nationalpopulationprojectionsvariantprojections2024based
    publisher: Office for National Statistics
    date: '2026-04-28'
series:
  title: 'UK population projections'
  subtitle: 'Population and old-age ratio under four migration levels, 2024–2124'
  description: >-
    Official projections of UK population, and of older people relative to working-age people, under four levels of net migration. They are the Office for National Statistics' 2024-based national population projections. Each line holds fertility and mortality at the principal assumptions and varies only long-term net migration. Projections are scenarios, not forecasts.
  periodLabel: Mid-year
  coverage:
    from: '2024'
    to: '2124'
    note: >-
      The full 100-year horizon ONS publishes for the 2024-based projections. The further from 2024, the more the lines show the arithmetic of the assumptions rather than a likely future.
  breaks: []
  source:
    stance: supports
    quote: >-
      Population numbers at mid year by age last birthday - Males and Females - Ages 0 to 104, 105-109, 110+
    title: >-
      National population projections, 2024-based: Z1 machine-readable files (uk_ppp, uk_pph, uk_ppl, uk_ppz)
    url: https://www.ons.gov.uk/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/z1zippedpopulationprojectionsdatafilesuk
    fileUrl: https://www.ons.gov.uk/file?uri=/peoplepopulationandcommunity/populationandmigration/populationprojections/datasets/z1zippedpopulationprojectionsdatafilesuk/2024based/uk1.zip
    localFile: datasets/ons.gov.uk/uk1.zip
    publisher: Office for National Statistics
    date: '2026-04-28'
  readings:
    - id: projected-population
      label: Projected population
      unit: count
      valueLabel: UK population at mid-year
      note: >-
        Sum of every single-year age and both sexes in each file's Population sheet. The zero variant also sets migration between the four UK nations to zero; at UK level this makes no difference.
      lines:
        - name: Zero net migration
          points:
            - {period: '2024', value: 69281437}
            - {period: '2025', value: 69298350}
            - {period: '2026', value: 69280529}
            - {period: '2027', value: 69250408}
            - {period: '2028', value: 69206473}
            - {period: '2029', value: 69147619}
            - {period: '2030', value: 69073765}
            - {period: '2031', value: 68985125}
            - {period: '2032', value: 68881465}
            - {period: '2033', value: 68762863}
            - {period: '2034', value: 68629681}
            - {period: '2035', value: 68482791}
            - {period: '2036', value: 68323281}
            - {period: '2037', value: 68152259}
            - {period: '2038', value: 67970903}
            - {period: '2039', value: 67780317}
            - {period: '2040', value: 67581637}
            - {period: '2041', value: 67375769}
            - {period: '2042', value: 67163262}
            - {period: '2043', value: 66944472}
            - {period: '2044', value: 66719301}
            - {period: '2045', value: 66487105}
            - {period: '2046', value: 66247174}
            - {period: '2047', value: 65999109}
            - {period: '2048', value: 65742307}
            - {period: '2049', value: 65476068}
            - {period: '2050', value: 65199172}
            - {period: '2051', value: 64910510}
            - {period: '2052', value: 64609661}
            - {period: '2053', value: 64296324}
            - {period: '2054', value: 63970302}
            - {period: '2055', value: 63631900}
            - {period: '2056', value: 63281837}
            - {period: '2057', value: 62921179}
            - {period: '2058', value: 62550913}
            - {period: '2059', value: 62172121}
            - {period: '2060', value: 61786042}
            - {period: '2061', value: 61393925}
            - {period: '2062', value: 60996921}
            - {period: '2063', value: 60595910}
            - {period: '2064', value: 60191547}
            - {period: '2065', value: 59784500}
            - {period: '2066', value: 59375328}
            - {period: '2067', value: 58964334}
            - {period: '2068', value: 58551687}
            - {period: '2069', value: 58137315}
            - {period: '2070', value: 57720935}
            - {period: '2071', value: 57302231}
            - {period: '2072', value: 56880811}
            - {period: '2073', value: 56456233}
            - {period: '2074', value: 56028095}
            - {period: '2075', value: 55596060}
            - {period: '2076', value: 55159911}
            - {period: '2077', value: 54719492}
            - {period: '2078', value: 54274845}
            - {period: '2079', value: 53826076}
            - {period: '2080', value: 53373412}
            - {period: '2081', value: 52917164}
            - {period: '2082', value: 52457703}
            - {period: '2083', value: 51995507}
            - {period: '2084', value: 51531136}
            - {period: '2085', value: 51065106}
            - {period: '2086', value: 50597950}
            - {period: '2087', value: 50130258}
            - {period: '2088', value: 49662505}
            - {period: '2089', value: 49195225}
            - {period: '2090', value: 48728889}
            - {period: '2091', value: 48263955}
            - {period: '2092', value: 47800783}
            - {period: '2093', value: 47339726}
            - {period: '2094', value: 46881050}
            - {period: '2095', value: 46424916}
            - {period: '2096', value: 45971471}
            - {period: '2097', value: 45520730}
            - {period: '2098', value: 45072671}
            - {period: '2099', value: 44627186}
            - {period: '2100', value: 44184153}
            - {period: '2101', value: 43743424}
            - {period: '2102', value: 43304871}
            - {period: '2103', value: 42868398}
            - {period: '2104', value: 42433966}
            - {period: '2105', value: 42001642}
            - {period: '2106', value: 41571606}
            - {period: '2107', value: 41144128}
            - {period: '2108', value: 40719613}
            - {period: '2109', value: 40298508}
            - {period: '2110', value: 39881348}
            - {period: '2111', value: 39468664}
            - {period: '2112', value: 39060945}
            - {period: '2113', value: 38658653}
            - {period: '2114', value: 38262179}
            - {period: '2115', value: 37871870}
            - {period: '2116', value: 37487905}
            - {period: '2117', value: 37110387}
            - {period: '2118', value: 36739289}
            - {period: '2119', value: 36374525}
            - {period: '2120', value: 36015888}
            - {period: '2121', value: 35663132}
            - {period: '2122', value: 35315942}
            - {period: '2123', value: 34973889}
            - {period: '2124', value: 34636546}
        - name: Low migration (105,000 a year)
          points:
            - {period: '2024', value: 69281437}
            - {period: '2025', value: 69502341}
            - {period: '2026', value: 69551899}
            - {period: '2027', value: 69632792}
            - {period: '2028', value: 69701913}
            - {period: '2029', value: 69758174}
            - {period: '2030', value: 69801533}
            - {period: '2031', value: 69832252}
            - {period: '2032', value: 69850118}
            - {period: '2033', value: 69855248}
            - {period: '2034', value: 69848076}
            - {period: '2035', value: 69829521}
            - {period: '2036', value: 69800650}
            - {period: '2037', value: 69762486}
            - {period: '2038', value: 69716039}
            - {period: '2039', value: 69662289}
            - {period: '2040', value: 69602076}
            - {period: '2041', value: 69536103}
            - {period: '2042', value: 69464792}
            - {period: '2043', value: 69388352}
            - {period: '2044', value: 69306560}
            - {period: '2045', value: 69218640}
            - {period: '2046', value: 69123794}
            - {period: '2047', value: 69021469}
            - {period: '2048', value: 68911073}
            - {period: '2049', value: 68791807}
            - {period: '2050', value: 68662372}
            - {period: '2051', value: 68521626}
            - {period: '2052', value: 68369159}
            - {period: '2053', value: 68204649}
            - {period: '2054', value: 68027997}
            - {period: '2055', value: 67839521}
            - {period: '2056', value: 67639986}
            - {period: '2057', value: 67430468}
            - {period: '2058', value: 67212035}
            - {period: '2059', value: 66985797}
            - {period: '2060', value: 66752983}
            - {period: '2061', value: 66514836}
            - {period: '2062', value: 66272553}
            - {period: '2063', value: 66027011}
            - {period: '2064', value: 65778801}
            - {period: '2065', value: 65528528}
            - {period: '2066', value: 65276734}
            - {period: '2067', value: 65023693}
            - {period: '2068', value: 64769476}
            - {period: '2069', value: 64513929}
            - {period: '2070', value: 64256693}
            - {period: '2071', value: 63997332}
            - {period: '2072', value: 63735324}
            - {period: '2073', value: 63470157}
            - {period: '2074', value: 63201284}
            - {period: '2075', value: 62928229}
            - {period: '2076', value: 62650641}
            - {period: '2077', value: 62368284}
            - {period: '2078', value: 62081032}
            - {period: '2079', value: 61788927}
            - {period: '2080', value: 61492022}
            - {period: '2081', value: 61190585}
            - {period: '2082', value: 60884899}
            - {period: '2083', value: 60575342}
            - {period: '2084', value: 60262376}
            - {period: '2085', value: 59946477}
            - {period: '2086', value: 59628135}
            - {period: '2087', value: 59307826}
            - {period: '2088', value: 58986090}
            - {period: '2089', value: 58663351}
            - {period: '2090', value: 58340122}
            - {period: '2091', value: 58016800}
            - {period: '2092', value: 57693781}
            - {period: '2093', value: 57371423}
            - {period: '2094', value: 57049992}
            - {period: '2095', value: 56729676}
            - {period: '2096', value: 56410567}
            - {period: '2097', value: 56092680}
            - {period: '2098', value: 55776021}
            - {period: '2099', value: 55460483}
            - {period: '2100', value: 55145956}
            - {period: '2101', value: 54832377}
            - {period: '2102', value: 54519708}
            - {period: '2103', value: 54207971}
            - {period: '2104', value: 53897171}
            - {period: '2105', value: 53587536}
            - {period: '2106', value: 53279361}
            - {period: '2107', value: 52973004}
            - {period: '2108', value: 52669001}
            - {period: '2109', value: 52367899}
            - {period: '2110', value: 52070239}
            - {period: '2111', value: 51776573}
            - {period: '2112', value: 51487381}
            - {period: '2113', value: 51203099}
            - {period: '2114', value: 50924039}
            - {period: '2115', value: 50650521}
            - {period: '2116', value: 50382646}
            - {period: '2117', value: 50120497}
            - {period: '2118', value: 49863980}
            - {period: '2119', value: 49612945}
            - {period: '2120', value: 49367160}
            - {period: '2121', value: 49126321}
            - {period: '2122', value: 48890061}
            - {period: '2123', value: 48657945}
            - {period: '2124', value: 48429517}
        - name: Principal (230,000 a year)
          points:
            - {period: '2024', value: 69281437}
            - {period: '2025', value: 69502341}
            - {period: '2026', value: 69627595}
            - {period: '2027', value: 69836073}
            - {period: '2028', value: 70035138}
            - {period: '2029', value: 70223783}
            - {period: '2030', value: 70402014}
            - {period: '2031', value: 70570169}
            - {period: '2032', value: 70728035}
            - {period: '2033', value: 70875765}
            - {period: '2034', value: 71013837}
            - {period: '2035', value: 71143153}
            - {period: '2036', value: 71264846}
            - {period: '2037', value: 71379937}
            - {period: '2038', value: 71489413}
            - {period: '2039', value: 71594113}
            - {period: '2040', value: 71694769}
            - {period: '2041', value: 71791876}
            - {period: '2042', value: 71885674}
            - {period: '2043', value: 71976128}
            - {period: '2044', value: 72062914}
            - {period: '2045', value: 72145028}
            - {period: '2046', value: 72221484}
            - {period: '2047', value: 72291646}
            - {period: '2048', value: 72354744}
            - {period: '2049', value: 72409925}
            - {period: '2050', value: 72455719}
            - {period: '2051', value: 72490840}
            - {period: '2052', value: 72514847}
            - {period: '2053', value: 72527418}
            - {period: '2054', value: 72528463}
            - {period: '2055', value: 72518286}
            - {period: '2056', value: 72497721}
            - {period: '2057', value: 72467871}
            - {period: '2058', value: 72429849}
            - {period: '2059', value: 72384800}
            - {period: '2060', value: 72334005}
            - {period: '2061', value: 72278708}
            - {period: '2062', value: 72220120}
            - {period: '2063', value: 72159117}
            - {period: '2064', value: 72096331}
            - {period: '2065', value: 72032392}
            - {period: '2066', value: 71967738}
            - {period: '2067', value: 71902646}
            - {period: '2068', value: 71837106}
            - {period: '2069', value: 71770905}
            - {period: '2070', value: 71703601}
            - {period: '2071', value: 71634653}
            - {period: '2072', value: 71563454}
            - {period: '2073', value: 71489304}
            - {period: '2074', value: 71411563}
            - {period: '2075', value: 71329634}
            - {period: '2076', value: 71243022}
            - {period: '2077', value: 71151333}
            - {period: '2078', value: 71054296}
            - {period: '2079', value: 70951790}
            - {period: '2080', value: 70843772}
            - {period: '2081', value: 70730325}
            - {period: '2082', value: 70611593}
            - {period: '2083', value: 70487844}
            - {period: '2084', value: 70359461}
            - {period: '2085', value: 70226801}
            - {period: '2086', value: 70090257}
            - {period: '2087', value: 69950227}
            - {period: '2088', value: 69807168}
            - {period: '2089', value: 69661505}
            - {period: '2090', value: 69513617}
            - {period: '2091', value: 69363916}
            - {period: '2092', value: 69212806}
            - {period: '2093', value: 69060614}
            - {period: '2094', value: 68907628}
            - {period: '2095', value: 68754017}
            - {period: '2096', value: 68599896}
            - {period: '2097', value: 68445304}
            - {period: '2098', value: 68290221}
            - {period: '2099', value: 68134611}
            - {period: '2100', value: 67978344}
            - {period: '2101', value: 67821427}
            - {period: '2102', value: 67663824}
            - {period: '2103', value: 67505618}
            - {period: '2104', value: 67346982}
            - {period: '2105', value: 67188139}
            - {period: '2106', value: 67029504}
            - {period: '2107', value: 66871622}
            - {period: '2108', value: 66715075}
            - {period: '2109', value: 66560515}
            - {period: '2110', value: 66408620}
            - {period: '2111', value: 66259978}
            - {period: '2112', value: 66115144}
            - {period: '2113', value: 65974559}
            - {period: '2114', value: 65838555}
            - {period: '2115', value: 65707384}
            - {period: '2116', value: 65581186}
            - {period: '2117', value: 65459893}
            - {period: '2118', value: 65343403}
            - {period: '2119', value: 65231484}
            - {period: '2120', value: 65123873}
            - {period: '2121', value: 65020185}
            - {period: '2122', value: 64920034}
            - {period: '2123', value: 64822893}
            - {period: '2124', value: 64728271}
        - name: High migration (455,000 a year)
          points:
            - {period: '2024', value: 69281437}
            - {period: '2025', value: 69502341}
            - {period: '2026', value: 69763843}
            - {period: '2027', value: 70201912}
            - {period: '2028', value: 70634905}
            - {period: '2029', value: 71061866}
            - {period: '2030', value: 71482902}
            - {period: '2031', value: 71898440}
            - {period: '2032', value: 72308311}
            - {period: '2033', value: 72712723}
            - {period: '2034', value: 73112174}
            - {period: '2035', value: 73507672}
            - {period: '2036', value: 73900377}
            - {period: '2037', value: 74291341}
            - {period: '2038', value: 74681472}
            - {period: '2039', value: 75071444}
            - {period: '2040', value: 75461695}
            - {period: '2041', value: 75852386}
            - {period: '2042', value: 76243374}
            - {period: '2043', value: 76634334}
            - {period: '2044', value: 77024552}
            - {period: '2045', value: 77412720}
            - {period: '2046', value: 77797533}
            - {period: '2047', value: 78178089}
            - {period: '2048', value: 78553477}
            - {period: '2049', value: 78922612}
            - {period: '2050', value: 79283821}
            - {period: '2051', value: 79635509}
            - {period: '2052', value: 79977192}
            - {period: '2053', value: 80308530}
            - {period: '2054', value: 80629416}
            - {period: '2055', value: 80940231}
            - {period: '2056', value: 81241815}
            - {period: '2057', value: 81535399}
            - {period: '2058', value: 81822104}
            - {period: '2059', value: 82103174}
            - {period: '2060', value: 82379976}
            - {period: '2061', value: 82653796}
            - {period: '2062', value: 82925898}
            - {period: '2063', value: 83197167}
            - {period: '2064', value: 83468218}
            - {period: '2065', value: 83739667}
            - {period: '2066', value: 84011925}
            - {period: '2067', value: 84285117}
            - {period: '2068', value: 84559218}
            - {period: '2069', value: 84833855}
            - {period: '2070', value: 85108471}
            - {period: '2071', value: 85382305}
            - {period: '2072', value: 85654542}
            - {period: '2073', value: 85924304}
            - {period: '2074', value: 86190694}
            - {period: '2075', value: 86452850}
            - {period: '2076', value: 86710029}
            - {period: '2077', value: 86961568}
            - {period: '2078', value: 87206943}
            - {period: '2079', value: 87445789}
            - {period: '2080', value: 87677768}
            - {period: '2081', value: 87902742}
            - {period: '2082', value: 88120600}
            - {period: '2083', value: 88331421}
            - {period: '2084', value: 88535336}
            - {period: '2085', value: 88732546}
            - {period: '2086', value: 88923262}
            - {period: '2087', value: 89107786}
            - {period: '2088', value: 89286434}
            - {period: '2089', value: 89459495}
            - {period: '2090', value: 89627308}
            - {period: '2091', value: 89790226}
            - {period: '2092', value: 89948599}
            - {period: '2093', value: 90102756}
            - {period: '2094', value: 90252986}
            - {period: '2095', value: 90399502}
            - {period: '2096', value: 90542426}
            - {period: '2097', value: 90681835}
            - {period: '2098', value: 90817721}
            - {period: '2099', value: 90950041}
            - {period: '2100', value: 91078728}
            - {period: '2101', value: 91203795}
            - {period: '2102', value: 91325366}
            - {period: '2103', value: 91443616}
            - {period: '2104', value: 91558845}
            - {period: '2105', value: 91671498}
            - {period: '2106', value: 91782133}
            - {period: '2107', value: 91891510}
            - {period: '2108', value: 92000417}
            - {period: '2109', value: 92109710}
            - {period: '2110', value: 92220215}
            - {period: '2111', value: 92332711}
            - {period: '2112', value: 92447817}
            - {period: '2113', value: 92566012}
            - {period: '2114', value: 92687584}
            - {period: '2115', value: 92812758}
            - {period: '2116', value: 92941566}
            - {period: '2117', value: 93073912}
            - {period: '2118', value: 93209542}
            - {period: '2119', value: 93348148}
            - {period: '2120', value: 93489356}
            - {period: '2121', value: 93632669}
            - {period: '2122', value: 93777578}
            - {period: '2123', value: 93923503}
            - {period: '2124', value: 94069867}
    - id: old-age-ratio
      label: People aged 65+ per 1,000 aged 16–64
      unit: count
      valueLabel: People aged 65 and over per 1,000 people aged 16 to 64
      note: >-
        Derived, not published: people aged 65 and over divided by people aged 16 to 64, times 1,000, from the same files. This fixed-age ratio is not the ONS old-age-dependency ratio, which uses the legislated State Pension age (rising to 67 and then 68) and so starts lower, at 280 in mid-2024. A fixed age is used here so that every year and every variant is measured against the same line.
      lines:
        - name: Zero net migration
          points:
            - {period: '2024', value: 302}
            - {period: '2025', value: 309}
            - {period: '2026', value: 315}
            - {period: '2027', value: 322}
            - {period: '2028', value: 330}
            - {period: '2029', value: 338}
            - {period: '2030', value: 346}
            - {period: '2031', value: 354}
            - {period: '2032', value: 361}
            - {period: '2033', value: 369}
            - {period: '2034', value: 376}
            - {period: '2035', value: 382}
            - {period: '2036', value: 389}
            - {period: '2037', value: 395}
            - {period: '2038', value: 400}
            - {period: '2039', value: 404}
            - {period: '2040', value: 408}
            - {period: '2041', value: 411}
            - {period: '2042', value: 414}
            - {period: '2043', value: 417}
            - {period: '2044', value: 422}
            - {period: '2045', value: 428}
            - {period: '2046', value: 434}
            - {period: '2047', value: 440}
            - {period: '2048', value: 447}
            - {period: '2049', value: 453}
            - {period: '2050', value: 461}
            - {period: '2051', value: 469}
            - {period: '2052', value: 477}
            - {period: '2053', value: 486}
            - {period: '2054', value: 495}
            - {period: '2055', value: 504}
            - {period: '2056', value: 513}
            - {period: '2057', value: 522}
            - {period: '2058', value: 531}
            - {period: '2059', value: 539}
            - {period: '2060', value: 547}
            - {period: '2061', value: 554}
            - {period: '2062', value: 563}
            - {period: '2063', value: 571}
            - {period: '2064', value: 578}
            - {period: '2065', value: 585}
            - {period: '2066', value: 590}
            - {period: '2067', value: 595}
            - {period: '2068', value: 601}
            - {period: '2069', value: 607}
            - {period: '2070', value: 612}
            - {period: '2071', value: 618}
            - {period: '2072', value: 624}
            - {period: '2073', value: 633}
            - {period: '2074', value: 641}
            - {period: '2075', value: 649}
            - {period: '2076', value: 659}
            - {period: '2077', value: 669}
            - {period: '2078', value: 678}
            - {period: '2079', value: 686}
            - {period: '2080', value: 695}
            - {period: '2081', value: 704}
            - {period: '2082', value: 712}
            - {period: '2083', value: 720}
            - {period: '2084', value: 727}
            - {period: '2085', value: 734}
            - {period: '2086', value: 740}
            - {period: '2087', value: 746}
            - {period: '2088', value: 750}
            - {period: '2089', value: 752}
            - {period: '2090', value: 754}
            - {period: '2091', value: 756}
            - {period: '2092', value: 758}
            - {period: '2093', value: 759}
            - {period: '2094', value: 760}
            - {period: '2095', value: 761}
            - {period: '2096', value: 762}
            - {period: '2097', value: 763}
            - {period: '2098', value: 764}
            - {period: '2099', value: 764}
            - {period: '2100', value: 765}
            - {period: '2101', value: 765}
            - {period: '2102', value: 766}
            - {period: '2103', value: 767}
            - {period: '2104', value: 768}
            - {period: '2105', value: 769}
            - {period: '2106', value: 771}
            - {period: '2107', value: 773}
            - {period: '2108', value: 775}
            - {period: '2109', value: 778}
            - {period: '2110', value: 781}
            - {period: '2111', value: 785}
            - {period: '2112', value: 788}
            - {period: '2113', value: 792}
            - {period: '2114', value: 796}
            - {period: '2115', value: 800}
            - {period: '2116', value: 804}
            - {period: '2117', value: 808}
            - {period: '2118', value: 812}
            - {period: '2119', value: 816}
            - {period: '2120', value: 819}
            - {period: '2121', value: 822}
            - {period: '2122', value: 826}
            - {period: '2123', value: 828}
            - {period: '2124', value: 831}
        - name: Low migration (105,000 a year)
          points:
            - {period: '2024', value: 302}
            - {period: '2025', value: 308}
            - {period: '2026', value: 314}
            - {period: '2027', value: 320}
            - {period: '2028', value: 327}
            - {period: '2029', value: 334}
            - {period: '2030', value: 342}
            - {period: '2031', value: 349}
            - {period: '2032', value: 355}
            - {period: '2033', value: 362}
            - {period: '2034', value: 368}
            - {period: '2035', value: 374}
            - {period: '2036', value: 380}
            - {period: '2037', value: 385}
            - {period: '2038', value: 389}
            - {period: '2039', value: 392}
            - {period: '2040', value: 394}
            - {period: '2041', value: 397}
            - {period: '2042', value: 398}
            - {period: '2043', value: 400}
            - {period: '2044', value: 404}
            - {period: '2045', value: 409}
            - {period: '2046', value: 414}
            - {period: '2047', value: 419}
            - {period: '2048', value: 424}
            - {period: '2049', value: 429}
            - {period: '2050', value: 435}
            - {period: '2051', value: 441}
            - {period: '2052', value: 448}
            - {period: '2053', value: 455}
            - {period: '2054', value: 462}
            - {period: '2055', value: 469}
            - {period: '2056', value: 477}
            - {period: '2057', value: 484}
            - {period: '2058', value: 490}
            - {period: '2059', value: 497}
            - {period: '2060', value: 503}
            - {period: '2061', value: 509}
            - {period: '2062', value: 516}
            - {period: '2063', value: 522}
            - {period: '2064', value: 528}
            - {period: '2065', value: 532}
            - {period: '2066', value: 536}
            - {period: '2067', value: 540}
            - {period: '2068', value: 544}
            - {period: '2069', value: 549}
            - {period: '2070', value: 555}
            - {period: '2071', value: 560}
            - {period: '2072', value: 566}
            - {period: '2073', value: 573}
            - {period: '2074', value: 580}
            - {period: '2075', value: 587}
            - {period: '2076', value: 595}
            - {period: '2077', value: 603}
            - {period: '2078', value: 611}
            - {period: '2079', value: 618}
            - {period: '2080', value: 624}
            - {period: '2081', value: 632}
            - {period: '2082', value: 638}
            - {period: '2083', value: 644}
            - {period: '2084', value: 649}
            - {period: '2085', value: 654}
            - {period: '2086', value: 658}
            - {period: '2087', value: 662}
            - {period: '2088', value: 665}
            - {period: '2089', value: 666}
            - {period: '2090', value: 667}
            - {period: '2091', value: 668}
            - {period: '2092', value: 669}
            - {period: '2093', value: 669}
            - {period: '2094', value: 670}
            - {period: '2095', value: 670}
            - {period: '2096', value: 670}
            - {period: '2097', value: 670}
            - {period: '2098', value: 670}
            - {period: '2099', value: 670}
            - {period: '2100', value: 670}
            - {period: '2101', value: 670}
            - {period: '2102', value: 671}
            - {period: '2103', value: 671}
            - {period: '2104', value: 672}
            - {period: '2105', value: 673}
            - {period: '2106', value: 674}
            - {period: '2107', value: 675}
            - {period: '2108', value: 676}
            - {period: '2109', value: 678}
            - {period: '2110', value: 680}
            - {period: '2111', value: 682}
            - {period: '2112', value: 685}
            - {period: '2113', value: 687}
            - {period: '2114', value: 690}
            - {period: '2115', value: 692}
            - {period: '2116', value: 695}
            - {period: '2117', value: 697}
            - {period: '2118', value: 699}
            - {period: '2119', value: 702}
            - {period: '2120', value: 704}
            - {period: '2121', value: 706}
            - {period: '2122', value: 707}
            - {period: '2123', value: 709}
            - {period: '2124', value: 710}
        - name: Principal (230,000 a year)
          points:
            - {period: '2024', value: 302}
            - {period: '2025', value: 308}
            - {period: '2026', value: 313}
            - {period: '2027', value: 319}
            - {period: '2028', value: 325}
            - {period: '2029', value: 332}
            - {period: '2030', value: 338}
            - {period: '2031', value: 344}
            - {period: '2032', value: 350}
            - {period: '2033', value: 356}
            - {period: '2034', value: 361}
            - {period: '2035', value: 366}
            - {period: '2036', value: 371}
            - {period: '2037', value: 375}
            - {period: '2038', value: 378}
            - {period: '2039', value: 380}
            - {period: '2040', value: 382}
            - {period: '2041', value: 383}
            - {period: '2042', value: 384}
            - {period: '2043', value: 385}
            - {period: '2044', value: 387}
            - {period: '2045', value: 391}
            - {period: '2046', value: 395}
            - {period: '2047', value: 398}
            - {period: '2048', value: 402}
            - {period: '2049', value: 406}
            - {period: '2050', value: 410}
            - {period: '2051', value: 415}
            - {period: '2052', value: 420}
            - {period: '2053', value: 426}
            - {period: '2054', value: 431}
            - {period: '2055', value: 436}
            - {period: '2056', value: 442}
            - {period: '2057', value: 448}
            - {period: '2058', value: 453}
            - {period: '2059', value: 458}
            - {period: '2060', value: 462}
            - {period: '2061', value: 467}
            - {period: '2062', value: 472}
            - {period: '2063', value: 477}
            - {period: '2064', value: 481}
            - {period: '2065', value: 485}
            - {period: '2066', value: 488}
            - {period: '2067', value: 490}
            - {period: '2068', value: 494}
            - {period: '2069', value: 498}
            - {period: '2070', value: 502}
            - {period: '2071', value: 507}
            - {period: '2072', value: 512}
            - {period: '2073', value: 519}
            - {period: '2074', value: 525}
            - {period: '2075', value: 532}
            - {period: '2076', value: 539}
            - {period: '2077', value: 546}
            - {period: '2078', value: 553}
            - {period: '2079', value: 559}
            - {period: '2080', value: 565}
            - {period: '2081', value: 571}
            - {period: '2082', value: 576}
            - {period: '2083', value: 581}
            - {period: '2084', value: 586}
            - {period: '2085', value: 590}
            - {period: '2086', value: 593}
            - {period: '2087', value: 596}
            - {period: '2088', value: 598}
            - {period: '2089', value: 599}
            - {period: '2090', value: 600}
            - {period: '2091', value: 600}
            - {period: '2092', value: 601}
            - {period: '2093', value: 601}
            - {period: '2094', value: 601}
            - {period: '2095', value: 602}
            - {period: '2096', value: 602}
            - {period: '2097', value: 602}
            - {period: '2098', value: 602}
            - {period: '2099', value: 602}
            - {period: '2100', value: 602}
            - {period: '2101', value: 603}
            - {period: '2102', value: 603}
            - {period: '2103', value: 604}
            - {period: '2104', value: 604}
            - {period: '2105', value: 605}
            - {period: '2106', value: 606}
            - {period: '2107', value: 608}
            - {period: '2108', value: 609}
            - {period: '2109', value: 611}
            - {period: '2110', value: 613}
            - {period: '2111', value: 615}
            - {period: '2112', value: 617}
            - {period: '2113', value: 619}
            - {period: '2114', value: 621}
            - {period: '2115', value: 623}
            - {period: '2116', value: 625}
            - {period: '2117', value: 628}
            - {period: '2118', value: 630}
            - {period: '2119', value: 632}
            - {period: '2120', value: 633}
            - {period: '2121', value: 635}
            - {period: '2122', value: 637}
            - {period: '2123', value: 638}
            - {period: '2124', value: 639}
        - name: High migration (455,000 a year)
          points:
            - {period: '2024', value: 302}
            - {period: '2025', value: 308}
            - {period: '2026', value: 313}
            - {period: '2027', value: 317}
            - {period: '2028', value: 322}
            - {period: '2029', value: 327}
            - {period: '2030', value: 332}
            - {period: '2031', value: 337}
            - {period: '2032', value: 342}
            - {period: '2033', value: 346}
            - {period: '2034', value: 350}
            - {period: '2035', value: 353}
            - {period: '2036', value: 356}
            - {period: '2037', value: 359}
            - {period: '2038', value: 360}
            - {period: '2039', value: 361}
            - {period: '2040', value: 361}
            - {period: '2041', value: 361}
            - {period: '2042', value: 360}
            - {period: '2043', value: 359}
            - {period: '2044', value: 360}
            - {period: '2045', value: 363}
            - {period: '2046', value: 365}
            - {period: '2047', value: 366}
            - {period: '2048', value: 368}
            - {period: '2049', value: 370}
            - {period: '2050', value: 373}
            - {period: '2051', value: 376}
            - {period: '2052', value: 379}
            - {period: '2053', value: 382}
            - {period: '2054', value: 385}
            - {period: '2055', value: 389}
            - {period: '2056', value: 393}
            - {period: '2057', value: 396}
            - {period: '2058', value: 399}
            - {period: '2059', value: 402}
            - {period: '2060', value: 405}
            - {period: '2061', value: 408}
            - {period: '2062', value: 412}
            - {period: '2063', value: 416}
            - {period: '2064', value: 419}
            - {period: '2065', value: 422}
            - {period: '2066', value: 424}
            - {period: '2067', value: 426}
            - {period: '2068', value: 428}
            - {period: '2069', value: 432}
            - {period: '2070', value: 436}
            - {period: '2071', value: 440}
            - {period: '2072', value: 445}
            - {period: '2073', value: 451}
            - {period: '2074', value: 457}
            - {period: '2075', value: 464}
            - {period: '2076', value: 470}
            - {period: '2077', value: 477}
            - {period: '2078', value: 483}
            - {period: '2079', value: 489}
            - {period: '2080', value: 494}
            - {period: '2081', value: 500}
            - {period: '2082', value: 505}
            - {period: '2083', value: 509}
            - {period: '2084', value: 513}
            - {period: '2085', value: 517}
            - {period: '2086', value: 519}
            - {period: '2087', value: 522}
            - {period: '2088', value: 524}
            - {period: '2089', value: 526}
            - {period: '2090', value: 526}
            - {period: '2091', value: 527}
            - {period: '2092', value: 528}
            - {period: '2093', value: 529}
            - {period: '2094', value: 529}
            - {period: '2095', value: 530}
            - {period: '2096', value: 531}
            - {period: '2097', value: 531}
            - {period: '2098', value: 532}
            - {period: '2099', value: 533}
            - {period: '2100', value: 533}
            - {period: '2101', value: 534}
            - {period: '2102', value: 535}
            - {period: '2103', value: 536}
            - {period: '2104', value: 538}
            - {period: '2105', value: 539}
            - {period: '2106', value: 541}
            - {period: '2107', value: 542}
            - {period: '2108', value: 544}
            - {period: '2109', value: 546}
            - {period: '2110', value: 548}
            - {period: '2111', value: 551}
            - {period: '2112', value: 553}
            - {period: '2113', value: 555}
            - {period: '2114', value: 558}
            - {period: '2115', value: 560}
            - {period: '2116', value: 562}
            - {period: '2117', value: 565}
            - {period: '2118', value: 567}
            - {period: '2119', value: 569}
            - {period: '2120', value: 571}
            - {period: '2121', value: 573}
            - {period: '2122', value: 575}
            - {period: '2123', value: 576}
            - {period: '2124', value: 578}
observationMarks:
  only-source-of-growth: {lines: [Zero net migration, 'Principal (230,000 a year)']}
  zero-migration-smaller-population: {at: '2049'}
  migration-slows-ageing-but-does-not-stop-it: {at: '2074'}
  ons-assumption-lowered: {lines: ["Principal (230,000 a year)"]}
  projections-are-scenarios: {whole: true}
  old-age-low-migration-and-pension-age: {lines: ["Low migration (105,000 a year)"], at: "2074"}
  old-age-ratio-2074: {lines: ["Zero net migration", "Principal (230,000 a year)"], at: "2074"}
---
## Observations {#projections--observations-projected-population}

### On ONS's central assumption, migration is the only source of growth {#projections--only-source-of-growth}

With zero net migration the population falls from the start. On ONS's principal assumption of 230,000 a year it grows, peaks at about 72.5 million in the mid-2050s and then declines. [2](#source-projections-2) [1](#source-projections-1) [6](#source-projections-6)

### Zero net migration gives a smaller population from now on {#projections--zero-migration-smaller-population}

By mid-2049, the population would be about 72.4 million on the principal assumption, 78.9 million with high migration (455,000 a year), 68.8 million with low migration (105,000 a year) and 65.5 million with zero net migration. With zero net migration the population falls from mid-2025 onward. [5](#source-projections-5) [6](#source-projections-6)

## Subtleties {#projections--subtleties-projected-population}

### ONS has lowered its migration assumption {#projections--ons-assumption-lowered}

ONS now assumes long-term net migration of 230,000 a year, down from 340,000 in its previous projections. On that basis deaths exceed births from mid-2026. [2](#source-projections-2) [1](#source-projections-1)

## Observations {#projections--observations-old-age-ratio}

### The population ages fastest with zero net migration, and more slowly the higher migration is {#projections--migration-slows-ageing-but-does-not-stop-it}

On this chart's fixed-age measure there were about 302 people aged 65 and over per 1,000 aged 16 to 64 in 2024. By 2074 the projected ratio reaches about 457 with high migration, 525 on the principal assumption and 641 with zero net migration. Higher migration slows the rise, by making the population larger, but does not stop it. [6](#source-projections-6) [3](#source-projections-3)

### By 2074 the old-age ratio is 641 with zero net migration and 525 on the main projection {#projections--old-age-ratio-2074}

Both lines start at about 302 people aged 65 and over per 1,000 aged 16 to 64 in 2024. By 2074 the zero net migration line reaches 641 and the principal assumption 525. [6](#source-projections-6) [3](#source-projections-3)

## Subtleties {#projections--subtleties-old-age-ratio}

### Projections are scenarios, not forecasts {#projections--projections-are-scenarios}

ONS says its long-term migration assumption "should not be viewed as a forecast". Each line shows what a migration level implies if it is sustained, not how likely it is. [4](#source-projections-4)


### The low-migration line and the pension-age measure {#projections--old-age-low-migration-and-pension-age}

By 2074 the ratio reaches 580 with low migration. On ONS's own pension-age measure, the principal projection goes from 280 in mid-2024 to 329 by mid-2049. [6](#source-projections-6) [3](#source-projections-3)
