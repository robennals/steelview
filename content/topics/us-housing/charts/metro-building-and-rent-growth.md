---
sources:
- zillow-2026-asking-rents-by-metro
- census-2023-new-homes-permitted-by-metro
- census-2020-metro-population-2019
- census-2026-metro-population-2020-2025
- zillow-2026-home-values-by-metro
figure:
  kind: scatterPlot
  title: New homes allowed and rent increases, by metro area
  subtitle: '107 US metros: permits in 2021–2023, rents June 2023 to November 2026'
  description: Each dot is one of the 107 US metro areas with more than half a million people. Further right means more new homes were allowed for each thousand residents in 2021 to 2023; lower down means asking rents rose less, or fell, after that.
  pointLabel: Metro area
  x:
    label: New homes permitted a year per 1,000 residents, 2021–2023
    format: {unit: number, decimals: 2}
  y:
    label: Change in asking rent, June 2023 to November 2026
    format: {unit: percent, decimals: 1, signed: true}
  groups:
  - {id: boomed, label: Bigger rent jump in 2020–22}
  - {id: calmer, label: Smaller rent jump in 2020–22}
  highlight: [austin-tx, san-antonio-tx, new-york-ny, san-francisco-ca]
  labels: highlight
  points:
  - {id: akron-oh, label: AKR, name: 'Akron, OH', x: 2.46, y: 15.6, group: calmer}
  - {id: albany-ny, label: ALB, name: 'Albany, NY', x: 2.74, y: 14.5, group: calmer}
  - {id: albuquerque-nm, label: ABQ, name: 'Albuquerque, NM', x: 3.52, y: 8.2, group: boomed}
  - {id: allentown-pa, label: ALL, name: 'Allentown, PA', x: 2.6, y: 12.0, group: boomed}
  - {id: atlanta-ga, label: ATL, name: 'Atlanta, GA', x: 7.01, y: 4.4, group: boomed}
  - {id: augusta-ga, label: AUG, name: 'Augusta, GA', x: 6.58, y: 10.4, group: boomed}
  - {id: austin-tx, label: ATX, name: 'Austin, TX', x: 19.76, y: -8.9, group: boomed}
  - {id: bakersfield-ca, label: BAK, name: 'Bakersfield, CA', x: 2.75, y: 11.2, group: boomed}
  - {id: baltimore-md, label: BAL, name: 'Baltimore, MD', x: 2.61, y: 9.5, group: calmer}
  - {id: baton-rouge-la, label: BTR, name: 'Baton Rouge, LA', x: 4.49, y: 7.7, group: calmer}
  - {id: birmingham-al, label: BIR, name: 'Birmingham, AL', x: 3.52, y: 10.0, group: calmer}
  - {id: boise-city-id, label: BOI, name: 'Boise City, ID', x: 14.49, y: 13.4, group: boomed}
  - {id: boston-ma, label: BOS, name: 'Boston, MA', x: 2.81, y: 8.2, group: calmer}
  - {id: bridgeport-ct, label: BRI, name: 'Bridgeport, CT', x: 1.64, y: 14.2, group: calmer}
  - {id: buffalo-ny, label: BUF, name: 'Buffalo, NY', x: 1.3, y: 14.3, group: calmer}
  - {id: cape-coral-fl, label: CCF, name: 'Cape Coral, FL', x: 17.55, y: -7.7, group: boomed}
  - {id: charleston-sc, label: CHS, name: 'Charleston, SC', x: 10.95, y: 9.8, group: boomed}
  - {id: charlotte-nc, label: CLT, name: 'Charlotte, NC', x: 10.97, y: 3.2, group: boomed}
  - {id: chattanooga-tn, label: CHA, name: 'Chattanooga, TN', x: 5.76, y: 5.3, group: boomed}
  - {id: chicago-il, label: CHI, name: 'Chicago, IL', x: 1.8, y: 16.5, group: calmer}
  - {id: cincinnati-oh, label: CIN, name: 'Cincinnati, OH', x: 3.13, y: 12.0, group: calmer}
  - {id: cleveland-oh, label: CLE, name: 'Cleveland, OH', x: 1.72, y: 18.3, group: calmer}
  - {id: colorado-springs-co, label: COS, name: 'Colorado Springs, CO', x: 10.48, y: 4.3, group: boomed}
  - {id: columbia-sc, label: CAE, name: 'Columbia, SC', x: 7.22, y: 12.6, group: calmer}
  - {id: columbus-oh, label: CMH, name: 'Columbus, OH', x: 5.59, y: 10.2, group: calmer}
  - {id: dallas-tx, label: DAL, name: 'Dallas, TX', x: 9.89, y: -0.6, group: boomed}
  - {id: dayton-oh, label: DAY, name: 'Dayton, OH', x: 2.51, y: 13.4, group: calmer}
  - {id: deltona-fl, label: DEL, name: 'Deltona, FL', x: 11.99, y: 2.4, group: boomed}
  - {id: denver-co, label: DEN, name: 'Denver, CO', x: 8.28, y: -2.0, group: calmer}
  - {id: des-moines-ia, label: DSM, name: 'Des Moines, IA', x: 8.62, y: 5.9, group: calmer}
  - {id: detroit-mi, label: DET, name: 'Detroit, MI', x: 1.8, y: 13.0, group: calmer}
  - {id: durham-nc, label: DUR, name: 'Durham, NC', x: 10.09, y: 3.3, group: boomed}
  - {id: el-paso-tx, label: ELP, name: 'El Paso, TX', x: 3.04, y: 10.5, group: boomed}
  - {id: fayetteville-ar, label: FAY, name: 'Fayetteville, AR', x: 13.26, y: 9.2, group: boomed}
  - {id: fresno-ca, label: FRE, name: 'Fresno, CA', x: 3.58, y: 9.9, group: boomed}
  - {id: grand-rapids-mi, label: GRR, name: 'Grand Rapids, MI', x: 3.56, y: 12.4, group: calmer}
  - {id: greensboro-nc, label: GRE, name: 'Greensboro, NC', x: 4.52, y: 10.5, group: boomed}
  - {id: greenville-sc, label: GEE, name: 'Greenville, SC', x: 9.61, y: 8.2, group: boomed}
  - {id: harrisburg-pa, label: HAR, name: 'Harrisburg, PA', x: 3.53, y: 11.0, group: calmer}
  - {id: hartford-ct, label: HRT, name: 'Hartford, CT', x: 1.54, y: 15.9, group: calmer}
  - {id: houston-tx, label: HOU, name: 'Houston, TX', x: 10.08, y: 1.7, group: calmer}
  - {id: indianapolis-in, label: IND, name: 'Indianapolis, IN', x: 6.35, y: 12.8, group: calmer}
  - {id: jackson-ms, label: JAC, name: 'Jackson, MS', x: 2.16, y: 14.5, group: calmer}
  - {id: jacksonville-fl, label: JCK, name: 'Jacksonville, FL', x: 14.16, y: 3.6, group: boomed}
  - {id: kansas-city-mo, label: KC, name: 'Kansas City, MO', x: 4.63, y: 14.0, group: calmer}
  - {id: poughkeepsie-ny, label: POU, name: 'Poughkeepsie, NY', x: 3.1, y: 11.2, group: boomed}
  - {id: knoxville-tn, label: KNO, name: 'Knoxville, TN', x: 6.61, y: 8.0, group: boomed}
  - {id: lakeland-fl, label: LAK, name: 'Lakeland, FL', x: 17.38, y: 2.2, group: boomed}
  - {id: lancaster-pa, label: LAN, name: 'Lancaster, PA', x: 2.64, y: 13.7, group: boomed}
  - {id: las-vegas-nv, label: LV, name: 'Las Vegas, NV', x: 6.24, y: 2.3, group: boomed}
  - {id: lexington-ky, label: LEX, name: 'Lexington, KY', x: 5.22, y: 17.7, group: calmer}
  - {id: little-rock-ar, label: LIT, name: 'Little Rock, AR', x: 4.33, y: 8.5, group: calmer}
  - {id: los-angeles-ca, label: LA, name: 'Los Angeles, CA', x: 2.39, y: 7.4, group: calmer}
  - {id: louisville-ky, label: LOU, name: 'Louisville, KY', x: 4.64, y: 10.7, group: calmer}
  - {id: madison-wi, label: MAD, name: 'Madison, WI', x: 9.09, y: 10.7, group: calmer}
  - {id: mcallen-tx, label: MCA, name: 'McAllen, TX', x: 7.25, y: 2.5, group: calmer}
  - {id: memphis-tn, label: MEM, name: 'Memphis, TN', x: 3.36, y: 6.8, group: boomed}
  - {id: miami-fl, label: MIA, name: 'Miami, FL', x: 3.59, y: 4.8, group: boomed}
  - {id: milwaukee-wi, label: MIL, name: 'Milwaukee, WI', x: 1.89, y: 14.5, group: calmer}
  - {id: minneapolis-mn, label: MSP, name: 'Minneapolis, MN', x: 6.27, y: 9.7, group: calmer}
  - {id: modesto-ca, label: MOD, name: 'Modesto, CA', x: 1.39, y: 8.5, group: boomed}
  - {id: nashville-tn, label: NAS, name: 'Nashville, TN', x: 14.49, y: 1.6, group: boomed}
  - {id: new-haven-ct, label: NHV, name: 'New Haven, CT', x: 1.66, y: 15.0, group: calmer}
  - {id: new-orleans-la, label: NOLA, name: 'New Orleans, LA', x: 3.1, y: 5.7, group: calmer}
  - {id: new-york-ny, label: NYC, name: 'New York, NY', x: 3.29, y: 13.6, group: calmer}
  - {id: north-port-fl, label: NPT, name: 'North Port, FL', x: 18.97, y: -1.9, group: boomed}
  - {id: ogden-ut, label: OGD, name: 'Ogden, UT', x: 7.75, y: 3.5, group: boomed}
  - {id: oklahoma-city-ok, label: OKC, name: 'Oklahoma City, OK', x: 5.17, y: 9.6, group: calmer}
  - {id: omaha-ne, label: OMA, name: 'Omaha, NE', x: 6.05, y: 9.7, group: calmer}
  - {id: orlando-fl, label: ORL, name: 'Orlando, FL', x: 10.83, y: 0.9, group: boomed}
  - {id: oxnard-ca, label: OXN, name: 'Oxnard, CA', x: 1.58, y: 8.7, group: calmer}
  - {id: palm-bay-fl, label: PBF, name: 'Palm Bay, FL', x: 9.4, y: 3.5, group: boomed}
  - {id: pensacola-fl, label: PEN, name: 'Pensacola, FL', x: 6.89, y: 7.9, group: boomed}
  - {id: philadelphia-pa, label: PHL, name: 'Philadelphia, PA', x: 3.42, y: 11.2, group: calmer}
  - {id: phoenix-az, label: PHX, name: 'Phoenix, AZ', x: 9.7, y: -0.6, group: boomed}
  - {id: pittsburgh-pa, label: PIT, name: 'Pittsburgh, PA', x: 2.5, y: 13.2, group: calmer}
  - {id: portland-me, label: PME, name: 'Portland, ME', x: 6.53, y: 8.2, group: boomed}
  - {id: portland-or, label: PDX, name: 'Portland, OR', x: 5.27, y: 4.3, group: calmer}
  - {id: providence-ri, label: PRO, name: 'Providence, RI', x: 1.29, y: 15.7, group: boomed}
  - {id: provo-ut, label: POV, name: 'Provo, UT', x: 13.19, y: 4.0, group: boomed}
  - {id: raleigh-nc, label: RAL, name: 'Raleigh, NC', x: 15.5, y: 1.3, group: boomed}
  - {id: reno-nv, label: REN, name: 'Reno, NV', x: 10.81, y: 14.9, group: boomed}
  - {id: richmond-va, label: RIC, name: 'Richmond, VA', x: 7.72, y: 11.1, group: boomed}
  - {id: riverside-ca, label: RIV, name: 'Riverside, CA', x: 3.77, y: 8.7, group: boomed}
  - {id: rochester-ny, label: ROC, name: 'Rochester, NY', x: 1.92, y: 14.2, group: calmer}
  - {id: sacramento-ca, label: SAC, name: 'Sacramento, CA', x: 4.96, y: 7.5, group: calmer}
  - {id: st-louis-mo, label: STL, name: 'St. Louis, MO', x: 2.92, y: 13.8, group: calmer}
  - {id: salt-lake-city-ut, label: SLC, name: 'Salt Lake City, UT', x: 8.38, y: 1.4, group: boomed}
  - {id: san-antonio-tx, label: SAT, name: 'San Antonio, TX', x: 8.24, y: -4.0, group: calmer}
  - {id: san-diego-ca, label: SD, name: 'San Diego, CA', x: 3.08, y: 5.1, group: boomed}
  - {id: san-francisco-ca, label: SF, name: 'San Francisco, CA', x: 2.28, y: 20.8, group: calmer}
  - {id: san-jose-ca, label: SJ, name: 'San Jose, CA', x: 3.38, y: 16.4, group: calmer}
  - {id: scranton-pa, label: SCR, name: 'Scranton, PA', x: 1.1, y: 13.3, group: boomed}
  - {id: seattle-wa, label: SEA, name: 'Seattle, WA', x: 6.25, y: 7.0, group: calmer}
  - {id: spokane-wa, label: SPO, name: 'Spokane, WA', x: 6.65, y: 6.3, group: boomed}
  - {id: stockton-ca, label: STO, name: 'Stockton, CA', x: 4.39, y: 7.6, group: boomed}
  - {id: syracuse-ny, label: SYR, name: 'Syracuse, NY', x: 0.96, y: 17.5, group: calmer}
  - {id: tampa-fl, label: TAM, name: 'Tampa, FL', x: 8.37, y: 2.9, group: boomed}
  - {id: toledo-oh, label: TOL, name: 'Toledo, OH', x: 1.91, y: 14.5, group: boomed}
  - {id: tucson-az, label: TUC, name: 'Tucson, AZ', x: 5.49, y: 3.4, group: boomed}
  - {id: tulsa-ok, label: TUL, name: 'Tulsa, OK', x: 5.02, y: 10.8, group: boomed}
  - {id: urban-honolulu-hi, label: URB, name: 'Urban Honolulu, HI', x: 1.99, y: 14.8, group: calmer}
  - {id: virginia-beach-va, label: VB, name: 'Virginia Beach, VA', x: 3.73, y: 18.4, group: boomed}
  - {id: washington-dc, label: DC, name: 'Washington, DC', x: 4.61, y: 8.0, group: calmer}
  - {id: wichita-ks, label: WIC, name: 'Wichita, KS', x: 4.56, y: 13.4, group: calmer}
  - {id: winston-nc, label: WNC, name: 'Winston, NC', x: 7.28, y: 12.8, group: boomed}
  - {id: worcester-ma, label: WOR, name: 'Worcester, MA', x: 1.99, y: 14.0, group: calmer}
  sources: [1, 2, 3]
  note: Metros with more than half a million people in 2020. Permits are the yearly average for 2021 to 2023, over the 2019 population. Rents are Zillow's index of asking rents. The groups split the metros at the middle rent rise between June 2020 and June 2022. Census redrew Cleveland and Poughkeepsie in 2023; their older boundaries are used for permits.
  valuesFrom: Zillow ZORI metro table; Census Building Permits Survey metro files, 2021–2023; Census metro population estimates, 2019
---
## Observations {#metro-building-and-rent-growth--observations-metro-building-and-rent-growth}

### Where more homes were allowed, rents then rose less {#metro-building-and-rent-growth--more-building-smaller-rises}

The dots slope down from left to right. The correlation is −0.71, on a scale where −1 is a perfect downhill line. Austin allowed 19.8 new homes a year for every thousand residents, and its typical asking rent fell from $1,720 to $1,567. New York allowed 3.3, and its rent rose from $2,950 to $3,350. [1](#source-metro-building-and-rent-growth-1) [2](#source-metro-building-and-rent-growth-2) [3](#source-metro-building-and-rent-growth-3)

### The pattern holds with or without a rent boom beforehand {#metro-building-and-rent-growth--holds-in-both-groups}

Rents could have fallen in the fast-building metros only because they had shot up there first. So the colors split the metros by how much rents jumped between 2020 and 2022. The link is about as strong in each group: a correlation of −0.66 where the jump was bigger, and −0.68 where it was smaller. [1](#source-metro-building-and-rent-growth-1) [2](#source-metro-building-and-rent-growth-2)

## Subtleties {#metro-building-and-rent-growth--subtleties-metro-building-and-rent-growth}

### Over the full ten years, building and rents are not linked {#metro-building-and-rent-growth--not-over-ten-years}

Rents had risen faster in the fast-building metros between 2020 and 2022. Counted from November 2015, there is almost no link between permits and rent growth (a correlation of −0.07). Growing places draw both builders and renters, which can hide any effect of the building. [1](#source-metro-building-and-rent-growth-1) [2](#source-metro-building-and-rent-growth-2)

### The places that built most also grew fastest {#metro-building-and-rent-growth--fast-builders-grew}

The 27 metros that allowed most homes grew by nearly a tenth on average between 2020 and 2025. The 27 that allowed least barely grew. [4](#source-metro-building-and-rent-growth-4)

### Home prices follow the same pattern {#metro-building-and-rent-growth--home-prices-too}

Since June 2023, home prices have risen less where more homes were allowed (a correlation of −0.68). Over the ten years from November 2015 there was almost no link (0.16). [5](#source-metro-building-and-rent-growth-5) [2](#source-metro-building-and-rent-growth-2)

### Population growth explains some of it, not all {#metro-building-and-rent-growth--population-growth}

Metros where growth slowed also had weaker rents. Taking account of the 2020–22 rent jump and of population growth weakens the link to −0.42 without removing it. The chart shows a pattern, and other causes that differ between metros could still play a part. [1](#source-metro-building-and-rent-growth-1) [2](#source-metro-building-and-rent-growth-2) [3](#source-metro-building-and-rent-growth-3)
