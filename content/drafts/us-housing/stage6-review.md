# Stage 6 — hostile-reader findings and rulings, housing costs in the US

Each viewpoint was read by a fresh agent. "Fix" goes to the writer; "Rob" waits
for the editor, with the default used meanwhile.

## From the chart audit

- `metro-building-and-rent-growth` and `rents-and-homelessness-by-state` have no
  `observationMarks`, so cards can't pick out their dots. Add them.
- Permits count what was allowed, not built. A correlation is not a slope.
- `our-neighborhoods`: "crime didn't rise" in richer areas is true only of
  violent crime.

## `our-neighborhoods`

- **Fix. "Price keeps out the nurse along with the burglar"** says price stops
  criminals, which nothing shows, and casts people who can't pay as a danger.
  "Price shuts out good neighbors too."
- **Fix. "Only as safe and settled as the people in it",** straight after
  "safer places are mostly the ones where people have more money", makes poorer
  people read as the threat. Say a place stays safe when neighbors look after it,
  and that people want some say in who joins them. Keep that second half: it is
  the viewpoint's main reason.
- **Fix. Mark the price claim as belief** in the summary. "Doesn't make anyone
  safer" is contradicted by card 4.
- **Fix. Like neighbors:** it came last of 18, but four in ten still insisted on
  it. Say both.
- **Fix. Race:** private deeds kept people out as well as cities; St. Louis was
  not the only one; "some people who'd make good neighbors" implies others wouldn't.
- **Fix. Votes:** two of the 14 were statewide. Of the 12 local ones, the side
  that wanted more building won six (check).
- **Fix. Calls:** half a mile out, no *clear* rise. Add the 7% beside other
  affordable housing. Drop Noah Smith from card 3's quotes.
- **Rob. The price argument isn't the campaigners' own.** Awaiting his approval;
  nothing goes in `approvedDeviations` until he gives it.
- **Crux candidate:** the only large effect is beside supportive housing. Does it
  justify a say over duplexes too?

## `build`

- **Research, the biggest gap:** nothing shows that lifting bans gets homes built.
  Find before-and-after studies of zoning reform, Auckland's first, then
  Minneapolis, Houston's lot sizes and any critics. Build a chart if data exist and
  give it a card.
- **Fix. Home prices:** the text raises a dispute about prices and answers with
  rents. Give the price result: less rise since mid-2023 where more was built, no
  link over ten years.
- **Fix. Votes:** Massachusetts and California voters rejected statewide plans.
  Say so where the text argues that states should decide.
- **Fix. "Building brought rents under control"** claims a cause. "Rents leveled
  off in fast-growing cities that allowed more homes"; admit part is a boom ending.
- **Fix. Card 1:** building collapsed after the 2000s boom. Say so.
- **Fix. Births:** the doubting economist spoke before the study. **75%** is from
  2019 and ranges from 15% to 94%.
- **Fix. Holders:** add one asking for *states* to act.

## `homes-not-profit`

- **Fix. "Other rich countries":** 14 have less than America. "Some rich
  countries", naming Germany, Canada and Japan as below it.
- **Fix. Montgomery County** doesn't reach the poorest. Say taxpayers must also
  cover what their rent can't.
- **Fix. "Nothing" and "nowhere they can afford"** contradict 35 homes per 100.
  "So the market can house people who have enough money" contradicts card 1.
- **Fix. "Landlords can keep charging more":** argue from their power instead.
- **Fix. Investors:** give 10% of all rentals in Atlanta, counting apartments.
- **Fix. Rent caps:** quality fell in 15 of 20 studies. Concede that instead of
  rents in uncovered homes.
- **Research:** what Merkley's bill or its backers say happens to sitting tenants.
- **Crux candidate:** would government build enough, and keep it up?

## `fewer-people`

- **Fix. "It took 13 years"** starts at the bottom of a bust. Use 2021–24.
- **Fix. Rents:** growth slowed while arrivals peaked and picked up after they
  fell. Say so; it is the strongest fact against the card.
- **Fix. The deportation study:** it found lost builders outweighed lost buyers,
  and the Dallas paper doesn't contradict it. Say why holders expect a lasting cut
  to differ, as belief.
- **Fix. The Bank of Canada estimate** (about 2% of US shelter price growth) is
  the stronger concession. Check its years.
- **Fix. Wording:** building rose about 21%, so not "barely grew"; "the poorest
  renters", not "low-paid"; 2% higher rents is not 2% of the rise.

## `cheap-credit`

- **Fix. The last card** ignores its own arithmetic: buyers may pay more each
  month. Admit it, then say why steady prices are worth it.
- **Research:** two of three asks rest on federal backing raising prices, and
  nothing shows it. Find a source on what guarantees do to rates and prices.
- **Fix. Card 1:** scarce building can't explain why prices fell in the first
  round. Say the crash was still dragging them down.
- **Fix. Card 4:** a changing share doesn't show that rising prices reward owners.
  Say who gets the gain when prices rise.
- **Fix. Wording:** values stopped keeping up with inflation; ownership "peaked in
  2004"; heading "Homeownership has barely risen in 60 years of help"; cut
  "mostly".
- **Rob. Keep or cut:** rates fell about 0.7 points in 2020–21, which at under 5% a
  point explains little of a 20% rise. This is now the weakest viewpoint.

## Direction from Rob, 2026-12-23: answer the popular theories that fail

Rob: "If there are false theories that aren't the reason for house prices rises,
then we should have one of the viewpoints say this and give the evidence. If I
thought those were reasons then probably others do too."

`build` carries this, because its holders already argue that a shortage explains
prices better than the other causes people name. Each theory is put as the people
who believe it would put it, then answered with evidence, no more firmly than
the evidence allows:

- **Two-earner families.** The share peaked about 1989, before most of the real
  price rise. The one direct study finds no clear effect and can't rule one out.
  Cover the "two careers force couples into big cities" version too.
- **Ageing owners.** Two claims, to keep apart: that an older population pushes
  prices up (test it against other countries, Japan above all), and that older
  owners vote to keep prices high (a motive, which may help explain the bans).
- **Big investors.** 3–4% of rented houses nationally, far more in a few cities.
- **Immigration and cheap credit** are partial causes, not false ones. They have
  viewpoints of their own, so `build` may say how much they explain, never that
  they explain nothing.

**Limit, same day.** Rob: "i can imagine it cluttering viewpoints with things
that are off topic if it goes too far. Maybe we just have it as somthing that we
may optionally choose to do in some cases." So: one card, holding only theories
whose answer helps show that the shortage is the cause. The workflow docs stay
unchanged until Rob has seen how it reads here.

## What was done, 2026-12-23

**Chart audit.** Observations added for arrivals falling, population growth, home
prices, the 12 local votes and housing quality under rent control.
*Rejected:* `observationMarks` on the two scatter plots, because AUTHORING.md says
that kind of figure can't show them yet; `highlight` picks out their dots. The
violent-crime claim for richer areas is cut.

**`our-neighborhoods`.** Every fix applied. The local votes check out at six each
way. The summary now says "we think price is one of the few ways they have left".
Deeds rest on *Shelley v. Kraemer*. Nothing is in `approvedDeviations`. The crux
candidate is merged into `would-more-homes-change-safety`.

**`build`.**
- New card on Auckland: permits about doubled against an estimate without the
  reform. The card gives the critics, and the small effect of US reforms.
- The two metro cards are one. It says the ten-year pattern disappears.
- New card on two incomes. Mercatus added as a holder asking states to act.
- The statewide defeats are in the conclusion; births and 75% are reworded.

**`homes-not-profit`.** Every fix applied. The bill and its backers' statements
don't mention sitting tenants, so the conclusion says so. New crux
`would-government-build-enough`.

**`fewer-people`.** Every fix applied. The Bank of Canada study covers 1985–2019,
before the surge, and the card says so. Its "2%" is unclear, so no figure is given.

**`cheap-credit`.** Every fix applied. New card on government backing: homes newly
eligible for the cheaper loans sold for about 0.5% more, and a model finds that
dearer guarantees lower prices and raise rates. Still the weakest viewpoint.

**Popular theories.** Only two-earner families went in.
- *Ageing owners* left out. Prices didn't rise more where populations aged faster
  (57 countries), but older owners staying put is partly supported: Freddie Mac
  put it at 1.6 million homes by 2018. Voting to keep prices high is untested.
- *Big investors* left out. Small nationally, but a Philadelphia Fed paper credits
  them with 9% of price growth in 2007–14, and `homes-not-profit` argues it.
- *Couples need big cities* stays in the chart's subtleties; studies disagree.

**Cruxes.** `credit-or-shortage` merged into `what-drives-demand`. Ten remain.

**For the editor.** The Auckland chart uses the coordinates stored in the paper's
own figure, not a published table. They match every value the paper prints.

## Blind heading test, 2026-12-23: nine rulings

1. **`our-neighborhoods`, the trade-off.** Substance kept. It ends on what holders
   conclude, and the heading now says so: "Price shuts out good neighbors, but
   don't remove it without a replacement".
2. **`build`, homelessness.** Birth rates cut; both quotes are in `extra-quotes/`.
   The summary now says "makes homelessness worse", the one problem shown.
3. **`our-neighborhoods`, new buildings.** Opens on the point: it depends on what
   is built and where. All the caveats stay.
4. **`build`, two incomes.** Opens on "We don't think two-income families are the
   main reason", as belief, because the one direct study couldn't rule them out.
5. **`fewer-people`, speed.** Now only about speed. The national rents that don't
   follow arrivals moved to "That pushed up rents and home prices".
6. **`cheap-credit`, the Fed.** "Hard to prove" moved up. The step ends on its claim.
7. **`cheap-credit`, government backing.** The cost was already in the conclusion,
   which now cites the study. "We come back to that below" is gone.
8. **`build`, local rules.** The dispute is in the middle, shorter. The step ends on
   the votes, and says the side wanting more homes won six of the 12 local ones.
9. **Links.** Phrases and visuals match; every changed passage was stamped again.

## Rob's review of the pull request, 2026-12-24

**Argument.** Every card is now 75 words or fewer, and every conclusion about 90.
- `build`: seven cards, strongest first. "Local rules" and "Auckland" are one card,
  on the Auckland chart. Homelessness moved from first to sixth.
- `our-neighborhoods`: the two safety cards are one, on the safer-cities chart.
- `homes-not-profit`: big investors moved to last before the conclusion, because
  it is the weakest step.
- `fewer-people`: same order.
- `cheap-credit`: "Cheaper loans" and "Government backing" are one card, and so are
  "Homeownership has barely risen" and "Rising prices reward owners".

**Caveats moved, not lost.** Each is in its card's `notes:`, under "Moved here from
the text". The ones that matter most:
- `build`: the NBER and Dallas Fed papers disagree on whether limits explain prices;
  part of the recent calm in rents is a boom ending; voters in California and
  Massachusetts turned down statewide plans; the study of two incomes found no
  clear effect but couldn't rule one out.
- `our-neighborhoods`: among cities with similar incomes, crime has no clear link
  to home prices; 41% of buyers insisted on neighbors who look like them.
- `homes-not-profit`: public housing needs large repairs; nobody has said what
  happens to tenants of funds made to sell; Germany, Canada and Japan have less.
- `fewer-people`: rent growth slowed while arrivals peaked and rose after they fell.
  The text still says that rents haven't followed arrivals closely.
- `cheap-credit`: the Treasury staff's 28%; ownership might have been lower without help.

**Charts merged.**
- `homes-completed-per-1000-people` and `arrivals-and-new-homes` are now
  `new-homes-and-arrivals`, with four views.
- `homeownership-by-age` and `home-wealth-by-age` are now `homes-by-age-of-owner`,
  with five views. New observation: the overall rate against 1964.
- `what-home-buyers-will-not-give-up` moved to `extra-charts/`.

**Merges refused.** A chart has one time axis for every view.
- `rents-arrivals-and-apartments` starts in 2016. On an axis from 1968 its monthly
  line would fill about a sixth of the plot.
- `two-earner-families-and-home-prices` runs from 1947 by year, and
  `fed-mortgage-bonds-and-home-prices` from 2000 by month. The Fed chart would be
  squeezed into a third of the plot, and its eight Fed events would appear on the
  earners' view. The two also use different price indexes.
- `mortgage-rates-and-price-growth` is on no card, and has the same axis problem.

- **After the restructure:** the zoning card's heading says lifting the bans "can work", not "works", since it rests mainly on one disputed estimate; `homes-not-profit`'s conclusion opens with a sentence, as a card of text must.
