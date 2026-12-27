---
sources:
- zillow-2026-home-values-by-metro
- census-2023-new-homes-permitted-by-metro
- census-2020-metro-population-2019
- nber-2025-supply-limits-do-not-explain-prices
- dallas-fed-2026-supply-limits-do-explain-prices
figure:
  kind: scatterPlot
  title: New homes allowed and home prices, by metro area
  subtitle: '105 US metros: permits 2015–2023, home values 2015 to 2026'
  description: Each dot is a US metro area with more than half a million people. Further right means more new homes were allowed for each thousand residents in 2015 to 2023; higher up means home values rose more over roughly the same decade.
  pointLabel: Metro area
  x:
    label: New homes permitted a year per 1,000 residents, 2015–2023
    format: {unit: number, decimals: 2}
  y:
    label: Change in typical home value, November 2015 to November 2026
    format: {unit: percent, decimals: 0, signed: true}
  highlight: [austin-tx, boise-city-id, new-york-ny, san-francisco-ca]
  labels: highlight
  points:
  - {id: akron-oh, label: AKR, name: 'Akron, OH', x: 1.75, y: 94.5}
  - {id: albany-ny, label: ALB, name: 'Albany, NY', x: 2.8, y: 79.9}
  - {id: albuquerque-nm, label: ABQ, name: 'Albuquerque, NM', x: 2.79, y: 98.7}
  - {id: allentown-pa, label: ALL, name: 'Allentown, PA', x: 1.92, y: 90.7}
  - {id: atlanta-ga, label: ATL, name: 'Atlanta, GA', x: 6.12, y: 101.9}
  - {id: augusta-ga, label: AUG, name: 'Augusta, GA', x: 5.65, y: 86.6}
  - {id: austin-tx, label: ATX, name: 'Austin, TX', x: 15.33, y: 52.1}
  - {id: bakersfield-ca, label: BAK, name: 'Bakersfield, CA', x: 2.68, y: 91.1}
  - {id: baltimore-md, label: BAL, name: 'Baltimore, MD', x: 2.76, y: 49.7}
  - {id: baton-rouge-la, label: BTR, name: 'Baton Rouge, LA', x: 4.35, y: 35.5}
  - {id: birmingham-al, label: BIR, name: 'Birmingham, AL', x: 3.19, y: 71.8}
  - {id: boise-city-id, label: BOI, name: 'Boise City, ID', x: 12.17, y: 146.4}
  - {id: boston-ma, label: BOS, name: 'Boston, MA', x: 2.91, y: 81.6}
  - {id: bridgeport-ct, label: BRI, name: 'Bridgeport, CT', x: 1.9, y: 71.4}
  - {id: buffalo-ny, label: BUF, name: 'Buffalo, NY', x: 1.41, y: 106.1}
  - {id: cape-coral-fl, label: CCF, name: 'Cape Coral, FL', x: 12.88, y: 63.7}
  - {id: charleston-sc, label: CHS, name: 'Charleston, SC', x: 9.62, y: 90.4}
  - {id: charlotte-nc, label: CLT, name: 'Charlotte, NC', x: 9.57, y: 109.9}
  - {id: chattanooga-tn, label: CHA, name: 'Chattanooga, TN', x: 4.91, y: 97.5}
  - {id: chicago-il, label: CHI, name: 'Chicago, IL', x: 1.88, y: 74.3}
  - {id: cincinnati-oh, label: CIN, name: 'Cincinnati, OH', x: 2.86, y: 97.0}
  - {id: cleveland-oh, label: CLE, name: 'Cleveland, OH', x: 1.58, y: 98.0}
  - {id: colorado-springs-co, label: COS, name: 'Colorado Springs, CO', x: 8.26, y: 84.0}
  - {id: columbia-sc, label: CAE, name: 'Columbia, SC', x: 6.14, y: 86.7}
  - {id: columbus-oh, label: CMH, name: 'Columbus, OH', x: 4.74, y: 102.3}
  - {id: dallas-tx, label: DAL, name: 'Dallas, TX', x: 8.62, y: 84.2}
  - {id: deltona-fl, label: DEL, name: 'Deltona, FL', x: 7.8, y: 102.7}
  - {id: denver-co, label: DEN, name: 'Denver, CO', x: 7.39, y: 69.8}
  - {id: des-moines-ia, label: DSM, name: 'Des Moines, IA', x: 8.51, y: 68.1}
  - {id: detroit-mi, label: DET, name: 'Detroit, MI', x: 1.81, y: 99.8}
  - {id: durham-nc, label: DUR, name: 'Durham, NC', x: 8.61, y: 93.4}
  - {id: el-paso-tx, label: ELP, name: 'El Paso, TX', x: 3.5, y: 79.8}
  - {id: fayetteville-ar, label: FAY, name: 'Fayetteville, AR', x: 11.02, y: 123.1}
  - {id: fresno-ca, label: FRE, name: 'Fresno, CA', x: 3.15, y: 92.6}
  - {id: grand-rapids-mi, label: GRR, name: 'Grand Rapids, MI', x: 3.73, y: 121.1}
  - {id: greensboro-nc, label: GRE, name: 'Greensboro, NC', x: 3.78, y: 96.7}
  - {id: greenville-sc, label: GEE, name: 'Greenville, SC', x: 7.87, y: 95.3}
  - {id: harrisburg-pa, label: HAR, name: 'Harrisburg, PA', x: 3.16, y: 76.0}
  - {id: hartford-ct, label: HRT, name: 'Hartford, CT', x: 1.38, y: 85.1}
  - {id: houston-tx, label: HOU, name: 'Houston, TX', x: 8.64, y: 55.7}
  - {id: indianapolis-in, label: IND, name: 'Indianapolis, IN', x: 5.07, y: 104.8}
  - {id: jackson-ms, label: JAC, name: 'Jackson, MS', x: 2.38, y: 59.3}
  - {id: jacksonville-fl, label: JCK, name: 'Jacksonville, FL', x: 10.55, y: 95.8}
  - {id: kansas-city-mo, label: KC, name: 'Kansas City, MO', x: 4.61, y: 105.7}
  - {id: knoxville-tn, label: KNO, name: 'Knoxville, TN', x: 5.4, y: 129.9}
  - {id: lakeland-fl, label: LAK, name: 'Lakeland, FL', x: 11.28, y: 107.8}
  - {id: lancaster-pa, label: LAN, name: 'Lancaster, PA', x: 2.5, y: 92.2}
  - {id: las-vegas-nv, label: LV, name: 'Las Vegas, NV', x: 5.92, y: 102.0}
  - {id: lexington-ky, label: LEX, name: 'Lexington, KY', x: 4.88, y: 99.4}
  - {id: little-rock-ar, label: LIT, name: 'Little Rock, AR', x: 3.91, y: 52.2}
  - {id: los-angeles-ca, label: LA, name: 'Los Angeles, CA', x: 2.35, y: 90.9}
  - {id: louisville-ky, label: LOU, name: 'Louisville, KY', x: 4.25, y: 84.1}
  - {id: madison-wi, label: MAD, name: 'Madison, WI', x: 7.27, y: 92.6}
  - {id: mcallen-tx, label: MCA, name: 'McAllen, TX', x: 6.01, y: 93.5}
  - {id: memphis-tn, label: MEM, name: 'Memphis, TN', x: 3.19, y: 90.1}
  - {id: miami-fl, label: MIA, name: 'Miami, FL', x: 3.43, y: 104.3}
  - {id: milwaukee-wi, label: MIL, name: 'Milwaukee, WI', x: 2.01, y: 95.2}
  - {id: minneapolis-mn, label: MSP, name: 'Minneapolis, MN', x: 5.26, y: 67.8}
  - {id: modesto-ca, label: MOD, name: 'Modesto, CA', x: 1.21, y: 90.4}
  - {id: nashville-tn, label: NAS, name: 'Nashville, TN', x: 12.19, y: 104.5}
  - {id: new-haven-ct, label: NHV, name: 'New Haven, CT', x: 1.44, y: 92.6}
  - {id: new-orleans-la, label: NOLA, name: 'New Orleans, LA', x: 2.84, y: 16.7}
  - {id: new-york-ny, label: NYC, name: 'New York, NY', x: 3.1, y: 71.8}
  - {id: north-port-fl, label: NPT, name: 'North Port, FL', x: 13.39, y: 71.3}
  - {id: ogden-ut, label: OGD, name: 'Ogden, UT', x: 6.37, y: 130.4}
  - {id: oklahoma-city-ok, label: OKC, name: 'Oklahoma City, OK', x: 4.71, y: 68.3}
  - {id: omaha-ne, label: OMA, name: 'Omaha, NE', x: 5.26, y: 93.1}
  - {id: orlando-fl, label: ORL, name: 'Orlando, FL', x: 9.6, y: 99.2}
  - {id: oxnard-ca, label: OXN, name: 'Oxnard, CA', x: 1.77, y: 65.8}
  - {id: palm-bay-fl, label: PBF, name: 'Palm Bay, FL', x: 6.73, y: 106.7}
  - {id: pensacola-fl, label: PEN, name: 'Pensacola, FL', x: 6.34, y: 103.9}
  - {id: philadelphia-pa, label: PHL, name: 'Philadelphia, PA', x: 2.65, y: 81.2}
  - {id: phoenix-az, label: PHX, name: 'Phoenix, AZ', x: 7.63, y: 96.6}
  - {id: pittsburgh-pa, label: PIT, name: 'Pittsburgh, PA', x: 2.12, y: 58.6}
  - {id: portland-me, label: PME, name: 'Portland, ME', x: 5.32, y: 113.2}
  - {id: portland-or, label: PDX, name: 'Portland, OR', x: 5.73, y: 70.0}
  - {id: providence-ri, label: PRO, name: 'Providence, RI', x: 1.28, y: 106.9}
  - {id: provo-ut, label: POV, name: 'Provo, UT', x: 11.06, y: 109.0}
  - {id: raleigh-nc, label: RAL, name: 'Raleigh, NC', x: 12.03, y: 83.0}
  - {id: reno-nv, label: REN, name: 'Reno, NV', x: 9.48, y: 101.9}
  - {id: richmond-va, label: RIC, name: 'Richmond, VA', x: 5.97, y: 89.1}
  - {id: riverside-ca, label: RIV, name: 'Riverside, CA', x: 3.17, y: 96.0}
  - {id: rochester-ny, label: ROC, name: 'Rochester, NY', x: 1.99, y: 105.8}
  - {id: sacramento-ca, label: SAC, name: 'Sacramento, CA', x: 4.07, y: 70.5}
  - {id: st-louis-mo, label: STL, name: 'St. Louis, MO', x: 2.76, y: 77.0}
  - {id: salt-lake-city-ut, label: SLC, name: 'Salt Lake City, UT', x: 7.6, y: 109.4}
  - {id: san-antonio-tx, label: SAT, name: 'San Antonio, TX', x: 6.09, y: 57.6}
  - {id: san-diego-ca, label: SD, name: 'San Diego, CA', x: 2.98, y: 89.6}
  - {id: san-francisco-ca, label: SF, name: 'San Francisco, CA', x: 2.79, y: 54.7}
  - {id: san-jose-ca, label: SJ, name: 'San Jose, CA', x: 3.43, y: 79.0}
  - {id: scranton-pa, label: SCR, name: 'Scranton, PA', x: 1.19, y: 81.4}
  - {id: seattle-wa, label: SEA, name: 'Seattle, WA', x: 6.43, y: 98.6}
  - {id: spokane-wa, label: SPO, name: 'Spokane, WA', x: 6.12, y: 127.3}
  - {id: stockton-ca, label: STO, name: 'Stockton, CA', x: 4.07, y: 78.0}
  - {id: syracuse-ny, label: SYR, name: 'Syracuse, NY', x: 1.35, y: 110.5}
  - {id: tampa-fl, label: TAM, name: 'Tampa, FL', x: 6.72, y: 109.2}
  - {id: toledo-oh, label: TOL, name: 'Toledo, OH', x: 1.77, y: 89.1}
  - {id: tucson-az, label: TUC, name: 'Tucson, AZ', x: 4.28, y: 86.2}
  - {id: tulsa-ok, label: TUL, name: 'Tulsa, OK', x: 4.32, y: 84.6}
  - {id: urban-honolulu-hi, label: URB, name: 'Urban Honolulu, HI', x: 2.23, y: 51.6}
  - {id: virginia-beach-va, label: VB, name: 'Virginia Beach, VA', x: 3.6, y: 65.9}
  - {id: washington-dc, label: DC, name: 'Washington, DC', x: 4.25, y: 50.2}
  - {id: wichita-ks, label: WIC, name: 'Wichita, KS', x: 3.77, y: 85.8}
  - {id: winston-nc, label: WNC, name: 'Winston, NC', x: 5.65, y: 97.5}
  - {id: worcester-ma, label: WOR, name: 'Worcester, MA', x: 1.87, y: 102.1}
  sources: [1, 2, 3]
  note: Metros with more than half a million people in 2020 and home values since 2015; Dayton and Poughkeepsie lack them. Permits are yearly averages over the 2019 population. Home values are not adjusted for inflation.
  valuesFrom: Zillow ZHVI metro table; Census Building Permits Survey metro files, 2015–2023; Census metro population estimates, 2019
---
## Observations {#permits-and-home-prices--observations-permits-and-home-prices}

### Over a decade, building does not line up with smaller price rises {#permits-and-home-prices--no-link-over-decade}

The dots form a cloud, not a slope: the correlation is 0.16. Boise allowed many homes and had the biggest price rise on the chart. Austin allowed the most and had one of the smallest, and so did San Francisco, which allowed few. [1](#source-permits-and-home-prices-1) [2](#source-permits-and-home-prices-2) [3](#source-permits-and-home-prices-3)

## Subtleties {#permits-and-home-prices--subtleties-permits-and-home-prices}

### The answer depends on the years {#permits-and-home-prices--depends-on-years}

Up to June 2023, prices rose more where more was built (a correlation of 0.60). Since then they have risen less there (−0.68), as rents have. Fast-growing places draw both buyers and builders, so a chart like this cannot separate the two. [1](#source-permits-and-home-prices-1) [2](#source-permits-and-home-prices-2)

### Economists disagree about whether limits on building explain prices {#permits-and-home-prices--economists-disagree}

One paper finds that prices rose just as much with incomes in cities where building is easy as where it is hard. A reply from the Dallas Fed says its "findings do not hold up". Neither has been through peer review. [4](#source-permits-and-home-prices-4) [5](#source-permits-and-home-prices-5)
