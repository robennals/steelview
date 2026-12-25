---
sources:
- census-2026-net-arrivals-by-metro
- zillow-2026-asking-rents-by-metro
figure:
  kind: scatterPlot
  title: Falling arrivals and rents, by metro area
  subtitle: '107 US metros: arrivals 2024 to 2025, rents June 2024 to November 2026'
  description: Each dot is a US metro area with more than half a million people. Further left means arrivals from abroad fell more, for each thousand residents, between 2024 and 2025. Lower down means asking rents rose less, or fell.
  pointLabel: Metro area
  x:
    label: Change in net arrivals from abroad per 1,000 residents, 2024 to 2025
    format: {unit: number, decimals: 2, signed: true}
  y:
    label: Change in asking rent, June 2024 to November 2026
    format: {unit: percent, decimals: 1, signed: true}
  highlight: [denver-co, new-york-ny, austin-tx, san-francisco-ca]
  labels: highlight
  points:
  - {id: akron-oh, label: AKR, name: 'Akron, OH', x: -1.18, y: 10.3}
  - {id: albany-ny, label: ALB, name: 'Albany, NY', x: -2.46, y: 9.4}
  - {id: albuquerque-nm, label: ABQ, name: 'Albuquerque, NM', x: -3.47, y: 4.8}
  - {id: allentown-pa, label: ALL, name: 'Allentown, PA', x: -3.52, y: 8.0}
  - {id: atlanta-ga, label: ATL, name: 'Atlanta, GA', x: -4.78, y: 4.3}
  - {id: augusta-ga, label: AUG, name: 'Augusta, GA', x: -1.75, y: 7.3}
  - {id: austin-tx, label: ATX, name: 'Austin, TX', x: -7.36, y: -5.3}
  - {id: bakersfield-ca, label: BAK, name: 'Bakersfield, CA', x: -4.8, y: 6.7}
  - {id: baltimore-md, label: BAL, name: 'Baltimore, MD', x: -3.15, y: 6.2}
  - {id: baton-rouge-la, label: BTR, name: 'Baton Rouge, LA', x: -3.05, y: 6.4}
  - {id: birmingham-al, label: BIR, name: 'Birmingham, AL', x: -2.87, y: 7.0}
  - {id: boise-city-id, label: BOI, name: 'Boise City, ID', x: -3.52, y: 11.6}
  - {id: boston-ma, label: BOS, name: 'Boston, MA', x: -5.6, y: 3.7}
  - {id: bridgeport-ct, label: BRI, name: 'Bridgeport, CT', x: -8.0, y: 8.8}
  - {id: buffalo-ny, label: BUF, name: 'Buffalo, NY', x: -1.36, y: 9.1}
  - {id: cape-coral-fl, label: CCF, name: 'Cape Coral, FL', x: -6.55, y: -5.0}
  - {id: charleston-sc, label: CHS, name: 'Charleston, SC', x: -5.63, y: 6.4}
  - {id: charlotte-nc, label: CLT, name: 'Charlotte, NC', x: -4.84, y: 2.2}
  - {id: chattanooga-tn, label: CHA, name: 'Chattanooga, TN', x: -3.33, y: 1.8}
  - {id: chicago-il, label: CHI, name: 'Chicago, IL', x: -6.57, y: 11.1}
  - {id: cincinnati-oh, label: CIN, name: 'Cincinnati, OH', x: -3.83, y: 7.1}
  - {id: cleveland-oh, label: CLE, name: 'Cleveland, OH', x: -1.32, y: 10.4}
  - {id: colorado-springs-co, label: COS, name: 'Colorado Springs, CO', x: -2.68, y: 2.2}
  - {id: columbia-sc, label: CAE, name: 'Columbia, SC', x: -2.9, y: 7.9}
  - {id: columbus-oh, label: CMH, name: 'Columbus, OH', x: -4.93, y: 6.1}
  - {id: dallas-tx, label: DAL, name: 'Dallas, TX', x: -7.35, y: -0.2}
  - {id: dayton-oh, label: DAY, name: 'Dayton, OH', x: -2.19, y: 7.6}
  - {id: deltona-fl, label: DEL, name: 'Deltona, FL', x: -1.72, y: 1.8}
  - {id: denver-co, label: DEN, name: 'Denver, CO', x: -9.43, y: -3.8}
  - {id: des-moines-ia, label: DSM, name: 'Des Moines, IA', x: -3.1, y: 2.8}
  - {id: detroit-mi, label: DET, name: 'Detroit, MI', x: -2.84, y: 8.3}
  - {id: durham-nc, label: DUR, name: 'Durham, NC', x: -4.92, y: 2.4}
  - {id: el-paso-tx, label: ELP, name: 'El Paso, TX', x: -8.56, y: 6.7}
  - {id: fayetteville-ar, label: FAY, name: 'Fayetteville, AR', x: -5.15, y: 5.4}
  - {id: fresno-ca, label: FRE, name: 'Fresno, CA', x: -8.36, y: 7.0}
  - {id: grand-rapids-mi, label: GRR, name: 'Grand Rapids, MI', x: -2.15, y: 8.2}
  - {id: greensboro-nc, label: GRE, name: 'Greensboro, NC', x: -2.69, y: 5.5}
  - {id: greenville-sc, label: GEE, name: 'Greenville, SC', x: -4.08, y: 4.7}
  - {id: harrisburg-pa, label: HAR, name: 'Harrisburg, PA', x: -2.46, y: 7.9}
  - {id: hartford-ct, label: HRT, name: 'Hartford, CT', x: -3.26, y: 8.4}
  - {id: houston-tx, label: HOU, name: 'Houston, TX', x: -6.62, y: 0.3}
  - {id: indianapolis-in, label: IND, name: 'Indianapolis, IN', x: -4.83, y: 8.0}
  - {id: jackson-ms, label: JAC, name: 'Jackson, MS', x: -3.04, y: 9.7}
  - {id: jacksonville-fl, label: JCK, name: 'Jacksonville, FL', x: -3.07, y: 3.1}
  - {id: kansas-city-mo, label: KC, name: 'Kansas City, MO', x: -3.4, y: 8.8}
  - {id: poughkeepsie-ny, label: POU, name: 'Poughkeepsie, NY', x: -5.27, y: 7.3}
  - {id: knoxville-tn, label: KNO, name: 'Knoxville, TN', x: -2.77, y: 4.1}
  - {id: lakeland-fl, label: LAK, name: 'Lakeland, FL', x: -3.12, y: 1.1}
  - {id: lancaster-pa, label: LAN, name: 'Lancaster, PA', x: -1.3, y: 9.0}
  - {id: las-vegas-nv, label: LV, name: 'Las Vegas, NV', x: -4.25, y: -0.3}
  - {id: lexington-ky, label: LEX, name: 'Lexington, KY', x: -4.11, y: 11.6}
  - {id: little-rock-ar, label: LIT, name: 'Little Rock, AR', x: -3.26, y: 4.1}
  - {id: los-angeles-ca, label: LA, name: 'Los Angeles, CA', x: -5.96, y: 5.0}
  - {id: louisville-ky, label: LOU, name: 'Louisville, KY', x: -4.68, y: 4.2}
  - {id: madison-wi, label: MAD, name: 'Madison, WI', x: -3.49, y: 5.8}
  - {id: mcallen-tx, label: MCA, name: 'McAllen, TX', x: -5.24, y: 0.8}
  - {id: memphis-tn, label: MEM, name: 'Memphis, TN', x: -4.98, y: 3.7}
  - {id: miami-fl, label: MIA, name: 'Miami, FL', x: -6.79, y: 3.1}
  - {id: milwaukee-wi, label: MIL, name: 'Milwaukee, WI', x: -2.7, y: 9.2}
  - {id: minneapolis-mn, label: MSP, name: 'Minneapolis, MN', x: -4.63, y: 6.8}
  - {id: modesto-ca, label: MOD, name: 'Modesto, CA', x: -4.36, y: 4.2}
  - {id: nashville-tn, label: NAS, name: 'Nashville, TN', x: -6.4, y: 1.0}
  - {id: new-haven-ct, label: NHV, name: 'New Haven, CT', x: -6.11, y: 6.8}
  - {id: new-orleans-la, label: NOLA, name: 'New Orleans, LA', x: -5.54, y: 3.4}
  - {id: new-york-ny, label: NYC, name: 'New York, NY', x: -11.89, y: 9.2}
  - {id: north-port-fl, label: NPT, name: 'North Port, FL', x: -4.21, y: -1.1}
  - {id: ogden-ut, label: OGD, name: 'Ogden, UT', x: -2.99, y: 2.7}
  - {id: oklahoma-city-ok, label: OKC, name: 'Oklahoma City, OK', x: -3.02, y: 6.4}
  - {id: omaha-ne, label: OMA, name: 'Omaha, NE', x: -3.41, y: 5.6}
  - {id: orlando-fl, label: ORL, name: 'Orlando, FL', x: -6.03, y: 0.3}
  - {id: oxnard-ca, label: OXN, name: 'Oxnard, CA', x: -3.41, y: 4.4}
  - {id: palm-bay-fl, label: PBF, name: 'Palm Bay, FL', x: -1.85, y: 3.2}
  - {id: pensacola-fl, label: PEN, name: 'Pensacola, FL', x: -2.2, y: 5.8}
  - {id: philadelphia-pa, label: PHL, name: 'Philadelphia, PA', x: -3.71, y: 7.3}
  - {id: phoenix-az, label: PHX, name: 'Phoenix, AZ', x: -4.59, y: -0.8}
  - {id: pittsburgh-pa, label: PIT, name: 'Pittsburgh, PA', x: -1.4, y: 8.8}
  - {id: portland-me, label: PME, name: 'Portland, ME', x: -2.6, y: 4.2}
  - {id: portland-or, label: PDX, name: 'Portland, OR', x: -2.82, y: 2.4}
  - {id: providence-ri, label: PRO, name: 'Providence, RI', x: -3.86, y: 9.3}
  - {id: provo-ut, label: POV, name: 'Provo, UT', x: -5.07, y: 1.9}
  - {id: raleigh-nc, label: RAL, name: 'Raleigh, NC', x: -3.65, y: 1.1}
  - {id: reno-nv, label: REN, name: 'Reno, NV', x: -3.41, y: 12.1}
  - {id: richmond-va, label: RIC, name: 'Richmond, VA', x: -3.97, y: 6.2}
  - {id: riverside-ca, label: RIV, name: 'Riverside, CA', x: -4.73, y: 6.3}
  - {id: rochester-ny, label: ROC, name: 'Rochester, NY', x: -1.37, y: 9.1}
  - {id: sacramento-ca, label: SAC, name: 'Sacramento, CA', x: -3.78, y: 4.5}
  - {id: st-louis-mo, label: STL, name: 'St. Louis, MO', x: -1.99, y: 8.7}
  - {id: salt-lake-city-ut, label: SLC, name: 'Salt Lake City, UT', x: -8.61, y: 0.5}
  - {id: san-antonio-tx, label: SAT, name: 'San Antonio, TX', x: -5.74, y: -3.2}
  - {id: san-diego-ca, label: SD, name: 'San Diego, CA', x: -3.51, y: 3.9}
  - {id: san-francisco-ca, label: SF, name: 'San Francisco, CA', x: -5.6, y: 19.1}
  - {id: san-jose-ca, label: SJ, name: 'San Jose, CA', x: -6.92, y: 13.1}
  - {id: scranton-pa, label: SCR, name: 'Scranton, PA', x: -2.95, y: 9.2}
  - {id: seattle-wa, label: SEA, name: 'Seattle, WA', x: -4.15, y: 3.6}
  - {id: spokane-wa, label: SPO, name: 'Spokane, WA', x: -0.98, y: 4.3}
  - {id: stockton-ca, label: STO, name: 'Stockton, CA', x: -6.31, y: 4.5}
  - {id: syracuse-ny, label: SYR, name: 'Syracuse, NY', x: -1.23, y: 10.2}
  - {id: tampa-fl, label: TAM, name: 'Tampa, FL', x: -3.06, y: 2.1}
  - {id: toledo-oh, label: TOL, name: 'Toledo, OH', x: -0.87, y: 8.2}
  - {id: tucson-az, label: TUC, name: 'Tucson, AZ', x: -2.31, y: 1.6}
  - {id: tulsa-ok, label: TUL, name: 'Tulsa, OK', x: -3.91, y: 6.1}
  - {id: urban-honolulu-hi, label: URB, name: 'Urban Honolulu, HI', x: -1.25, y: 10.5}
  - {id: virginia-beach-va, label: VB, name: 'Virginia Beach, VA', x: -1.81, y: 13.1}
  - {id: washington-dc, label: DC, name: 'Washington, DC', x: -5.55, y: 3.2}
  - {id: wichita-ks, label: WIC, name: 'Wichita, KS', x: -2.36, y: 8.9}
  - {id: winston-nc, label: WNC, name: 'Winston, NC', x: -2.35, y: 8.5}
  - {id: worcester-ma, label: WOR, name: 'Worcester, MA', x: -4.98, y: 6.8}
  sources: [1, 2]
  note: Metros with more than half a million people in 2020. Arrivals are net of people leaving the country, in years ending July 1.
  valuesFrom: Census metro population estimates, components of change, 2024 and 2025; Zillow ZORI metro table
---
## Observations {#falling-arrivals-and-rents--observations-falling-arrivals-and-rents}

### Rents rose a little less where arrivals fell more, but the link is weak {#falling-arrivals-and-rents--weak-link}

The dots lean upward from left to right, with a correlation of only 0.30. New York had the largest fall in arrivals, and its rents still climbed. Denver had the second largest, and its rents fell. [1](#source-falling-arrivals-and-rents-1) [2](#source-falling-arrivals-and-rents-2)

## Subtleties {#falling-arrivals-and-rents--subtleties-falling-arrivals-and-rents}

### Building explains more than arrivals do {#falling-arrivals-and-rents--building-matters-more}

Taking account of how many homes each metro had allowed weakens the link further, to 0.25. Arrivals also fell in every one of these metros, so comparing metros cannot show what the nationwide fall did to rents overall. [1](#source-falling-arrivals-and-rents-1) [2](#source-falling-arrivals-and-rents-2)
