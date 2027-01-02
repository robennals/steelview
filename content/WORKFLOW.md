# How a Steelview topic gets written

A topic is written by a human editor and an agent working in seven stages.
The human names the topic; the agent drafts how each side would argue it, and
the human corrects that draft; the agent finds the evidence, rewrites each
side's case to rest on what the evidence actually shows, and builds it into
charts, one file each; the two write the viewpoints together.

| # | Stage | Who leads | Output | Gate before moving on |
| --- | --- | --- | --- | --- |
| 1 | [Choose the topic](#1-choose-the-topic) | Human | `content/drafts/<slug>/outline.md` (top section) | — |
| 2 | [Outline the viewpoints](#2-outline-the-viewpoints) | Agent drafts, human critiques | `outline.md` (viewpoints) | **Human signs off the viewpoint set** |
| 3 | [Find candidate data](#3-find-candidate-data) | Agent | `content/drafts/<slug>/candidate-data.md` | — |
| 4 | [Revise the outline and plan the charts](#4-revise-the-outline-and-plan-the-charts) | Agent | `outline.md` (revised), `candidate-data.md` (chart plan) | **Human reviews the revised outline, candidates and chart plan** |
| 5 | [Build the charts and quotes](#5-build-the-charts-and-quotes) | Agent | `content/topics/<slug>/charts/*.md`, `quotes/*.yaml` and their `extra-` folders | Figure checks pass; human skims the charts |
| 6 | [Write the viewpoints](#6-write-the-viewpoints) | Both | `viewpoints/`, `cruxes/` | Human is happy with every viewpoint |
| 7 | [Publish](#7-publish) | Agent, human approves | PR | Checklist and checks pass |

[`AUTHORING.md`](AUTHORING.md) says what each finished item must look like.
This document says how to get there. Where they seem to disagree about the
finished content, `AUTHORING.md` wins.

**Working files live in `content/drafts/<slug>/`.** The loader only reads
`content/topics/`, so drafts never break the build. They stay after
publication as the record of what was considered and dropped.

**Save the tools you need.** If you write a script or a subagent brief that the
next topic would need too, add it here: a script goes in `scripts/` with a test
and a `package.json` command, and a brief goes at the end of this document. The
ones so far:

| Tool | What it does |
| --- | --- |
| `pnpm show:card <topic>/<viewpoint> ["<heading>"]` | Prints each claim on a card beside the quotes that back it |
| `pnpm stamp:viewpoint <topic>/<viewpoint> "<heading>"` | Records that you have checked a passage as it now reads |
| `pnpm blind-test <topic> [--since <ref>]` | Writes the shuffled, unheaded steps for the blind heading test |
| `pnpm check:integrity`, `pnpm check:figures` | Check that everything is cited, checked and consistent |

---

## 1. Choose the topic

**The human names the topic.** The agent may suggest some, but does not pick.

The top of `outline.md` records:

- **Slug and title.** One argument, one country, one legal system
  (see [The shape of a topic](AUTHORING.md#the-shape-of-a-topic)). "US voting
  rules" is a topic; "elections" is a subject area.
- **What is being argued about**, in two or three sentences: the decision or
  question people are actually fighting over right now.
- **Scope boundaries**: what is deliberately excluded and why, so neither
  side's favourite adjacent argument quietly takes over the page.

## 2. Outline the viewpoints

**The editor's steps file.** A topic may have a `steps.md` beside its
`topic.md`, written by the editor: each viewpoint's name, the file it lives
in, and its steps in order, the last saying what it asks for. Where it exists,
it replaces the agent's first draft of the viewpoints below:

- **The agent vets it.** For each step, it reports whether the evidence holds
  it up, whether real holders argue it that way, sharper wording, and the
  chart or quotes that would make the case. It finds real holders for each
  viewpoint and says how each one's view differs. It proposes changes; it
  does not make them.
- **The editor approves the names and steps**, and edits `steps.md`.
- **The text follows the steps.** Each viewpoint's name and `###` headings
  match its steps word for word. The agent writes the text and finds the
  data, and changes no heading without the editor's agreement.
  `check:integrity` lists each place a viewpoint does not yet follow
  `steps.md`.

**The agent writes the outline; the human critiques it.** An agent that has
read how each side argues produces a fuller first draft than a blank page, and
a human finds what is wrong with a draft faster than they write one.

**Three to five viewpoints.** Two viewpoints that reach the same remedy for
overlapping reasons are one viewpoint; merge them before research starts,
keeping the strongest arguments of each. Merge too when one viewpoint's
conclusion is another's reason: "end automatic settlement" is what "protect
the culture" concludes, so it is that viewpoint's last step, not a viewpoint
of its own. A viewpoint whose case the others already make between them goes.

**Partial overlap goes to the editor.** Where two viewpoints share much of
their case but differ in places, such as a deal's terms or how hard to press,
don't settle it alone. Set out where they agree and where they differ, and ask
the editor which to do: merge them and stay vague about the difference; keep
one viewpoint that says plainly it covers several variants; or keep both, each
arguing only where it differs.

**Don't merge away a position with a bill behind it.** A position held widely
enough to have a significant bill behind it gets a viewpoint of its own,
rather than being folded into a more moderate one with a similar aim. That
viewpoint makes the bill's case as strongly as its best advocates would,
while staying defensible: its evidence backs every claim, and it concedes the
bill's costs in the text and answers them. For US voter ID, the SAVE America
Act's demand for documentary proof of citizenship is one viewpoint, and the
moderate case for checking records while guaranteeing access is another.
**A viewpoint argues a position, not a policy design.** Its remedy goes no
further into detail than its holders take it. Where they leave a detail to
the government (which countries, what threshold, how a test is scored), the
viewpoint leaves it too. Its cards show the value it rests on, the facts that
make the problem real, and the remedy, and no more: a simple case is a few
cards. A detail of design belongs in the viewpoint only when the position
cannot work without it, or when the details are what its holders and their
rivals actually argue about.

Check that each main stance has its strongest positive case, not only
arguments against the others: for immigration, that it makes Britain better
off, that immigrants integrate, and that open countries are more dynamic.

For each viewpoint, the outline gives:

- **A short stable id** — `nuclear`, `regime-change`, `deal-now` — used in
  every draft file instead of a number, so references survive reordering and
  redrafting. It normally becomes the viewpoint's filename in stage 6.
- **A name**, a few words its holders would accept
  ([Names](AUTHORING.md#names)), and **a summary**: a proposition someone
  would say aloud ([Summaries](AUTHORING.md#summaries)).
- **Its main reason and its remedy, in one sentence**, as its holders put
  them, at the level of detail they argue them. For cultural-cost: "Britain's
  culture is part of what makes it Britain; people from very different
  cultures have arrived faster than ever; so cut immigration a lot, and limit
  it most from those cultures, to the pace at which they can integrate, while
  still admitting people who will contribute exceptionally." The human approves this line
  with the outline. Every later rewrite and fix is checked against it, and
  any change to it goes to the human.
- **Two or three real holders**, each with a link, a date and their own words
  on what they want done, found with the
  [Brief for a holder check](#brief-for-a-holder-check). The remedy is what they
  ask for. If they differ, the outline says how, and takes the most common
  position. In stage 6 these go in the links file's `position`
  ([Ask for what real people want](AUTHORING.md#ask-for-what-real-people-want)).
- **Its arguments**, usually four to six, each as its holder would make it, in a
  sentence or two. Each opens with a one-line claim that becomes a section
  heading in stage 6, so the claims read alone should add up to the summary
  ([Write an argument someone can follow](AUTHORING.md#write-an-argument-someone-can-follow)).
- **The empirical claims under each argument**: what would have to be true
  about the world for the argument to work. These become the questions the
  data must answer. Write them as questions with a measure in them — "Has
  in-person voter impersonation been common enough to change outcomes?" — not
  as conclusions.
- **The context each question needs**, listed under it. A true number can
  still mislead if it is shown alone, so for every question name what a
  reader would have to see beside the answer to judge it fairly:
  - **the longer run** — the same measure over the full period the source
    publishes, not just the window the argument is about;
  - **comparators** — other countries, states or groups measured the same way;
  - **the denominator or base rate** — fraud cases against ballots cast,
    deaths against population, a cost against the budget;
  - **the rest of the record** — if the question is about one kind of bad
    behaviour, the other kinds that bear on the same judgement, and the
    counter-record where one exists;
  - **the counterfactual** — what was happening or likely to happen without
    the policy or event: was the trend already moving, was another path open?
  - **the mechanism** — how the thing actually happened, case by case, and
    whether the rule being argued over would have touched it. A remedy is
    only as good as its fit to how the problem really occurs: if past voter
    fraud was mostly done by officials or by mail, a polling-place ID check
    would not have stopped it, and people often assume otherwise.

  "Searched, none found" is an acceptable answer for a context item, with
  what was searched; the gap then goes to 3d.

  Context is researched in stage 3 alongside the question itself. It is what
  makes a set of charts broad rather than built around one side's preferred number.
- **What it would probably concede.** A first guess at the well-supported facts
  that cut against it.
- **Values** it rests on, a phrase each. A viewpoint states them in its own
  words; where viewpoints weigh them differently, that is a crux.

**The agent critiques its own first draft before showing it**, using the
list below, and redrafts. A separate agent pass, or a fresh session, critiques
better than the drafting session does, because it is not defending its own
choices. The critique covers:

- **Missing viewpoints**: positions real people argue at length that the set
  does not cover, with an example of someone arguing each. A position with a
  significant bill behind it that the set has merged into a milder one is
  missing too.
- **Viewpoints that are categories**, not views anyone would say aloud.
- **Viewpoints that overlap**: two that ask for the same thing, to merge, and
  two that share much of their case, to put to the editor.
- **Weak arguments**: where a viewpoint's holders have a stronger argument
  than the one listed, name it.
- **Wrong motivations**: where a viewpoint argues a reason its holders do not
  mainly hold. Find out what actually moves the people who hold each view,
  from how they argue it themselves, and check that the set of viewpoints
  between them carries those motivations. If people's concern is cultural, a
  viewpoint that argues it in economic terms, because economics is easier to
  measure, has missed them.
- **Claims that are really values**, which need no data, and **values that
  are really claims**, which do.
- **Factual errors in the outline itself**, with a source. A live topic's
  timeline is the usual casualty: an argument built on a wrong date or a
  superseded event has to change before data is gathered for it.

The redrafted outline ends with a short `## Revision notes` section listing,
by number, what the critique changed and what it raised but the agent chose not
to change, with the reason — so the human can overrule either.

**The human then critiques the outline**: missing views, arguments a real
holder would make better, framings that are off. The agent redrafts again.
**Gate: the human signs off the viewpoint set.** Adding a viewpoint later is
allowed but means returning to stage 3 for its claims.

## 3. Find candidate data

**The agent researches every empirical question in the outline** and writes
`candidate-data.md`. It does not write chart files yet. The point of this stage
is a cheap, reviewable picture of what evidence exists before any effort goes
into building charts.

`candidate-data.md` has three parts here (3a, 3b, 3d); the chart plan (3c)
is added in stage 4.

**3a. Question index.** Every empirical question from the outline, one row
each, with the viewpoint(s) it serves, the candidate datasets that address
it and those that supply its context, and the claim's **likely status** under the [90% test](AUTHORING.md#verdicts)
— with how it could be narrowed to pass. A question with no candidate is
listed with what was searched. Questions raised by an accepted critique point
(a new viewpoint, a stronger argument) are researched too, marked with the
critique number.

**3b. Candidate datasets.** For each:

- **Source**: publisher, title, URL, date of the latest release.
- **What it measures**, and what it excludes.
- **Coverage**: the full time range published, and whether a country or
  state comparison exists in the same source. "Range not yet checked" is an
  acceptable answer here; stage 5 must settle it.
- **Shape**: a time series, a cross-country or cross-state comparison, a
  one-off snapshot, or a legal or event record (what a law says, what a court
  ruled, a dated timeline). A historical case — a fraud prosecution, a purge,
  a disputed election — records its outcome and the date that outcome is as
  of, since indictments get dismissed and convictions overturned. Snapshot-only and record-only evidence is flagged
  now, because it cannot carry a trend chart and the chart must say why.
- **Slices available**: the breakdowns a viewpoint might cite (by state, by
  group, by type).
- **What it shows**, in a sentence, with a headline figure and the date the
  figure is **as of**. Every figure carries one of two marks:
  - **read** — seen on a named, fetched page, with its URL;
  - ***unverified*** — from a search snippet, a secondary report or memory.

  Neither mark is a quote. Stage 4 fetches and copies every figure verbatim
  whatever its mark; summarising fetch tools paraphrase, so a verbatim quote
  comes from the raw page or document.
- **Which viewpoints it helps and which it hurts.** Every dataset is described
  in terms of what it does to each side, not only the side that found it.

**3d. Problems for the human.** Claims in the outline the evidence does not
support, viewpoints left with little data behind them, places where no good
data exists, and sources whose reliability is itself disputed.

**Rules for this stage**

- **Look for evidence against each viewpoint as hard as evidence for it.**
  For every viewpoint, list at least one candidate that cuts against it.
- **Prefer primary sources**: statistical agencies, official records, peer-
  reviewed studies and the datasets behind news stories, over the stories.
- **Prefer series to snapshots**, and the source's own comparator set to a
  hand-picked one ([Charts](AUTHORING.md#charts)).
- **Partisan sources are leads, not evidence.** An advocacy group's report is
  a good way to find what a side cites; trace each number to its origin.
- **Do not polish.** Unverified figures are fine here if they are marked so.
- **Blocked sources are listed, not skipped.** When a primary site refuses
  automated fetching, try a plain download (`curl`), then an archived copy,
  then the same data from another official mirror, and list what is still
  blocked in 3d so the human can download it by hand.
- **Research split across parallel agents is merged and de-duplicated**
  before the file is reviewed: one candidate per dataset, with every question
  it serves listed on it.
- **Never send the user's email address, name or credentials to any
  service**, including research APIs that ask for a contact email to unlock
  open-access copies. A paywalled source the agent cannot reach without them
  goes on the blocked list.

## 4. Revise the outline and plan the charts

Two jobs, both done by the agent once the research is in, and reviewed by the
human together.

### 4a. Rewrite each viewpoint's case against the evidence

The outline was written before anyone looked hard at the data. The research
will have strengthened some arguments, weakened others, and turned up better
evidence than the outline asked for. Because every viewpoint is a steelman,
**each one now gets rebuilt so that everything it asserts is well supported**:

- **Drop or narrow** arguments the evidence does not support, rather than
  keeping them in weakened form. Change the case, not what it asks for: the
  remedy stays what its real holders want
  ([Ask for what real people want](AUTHORING.md#ask-for-what-real-people-want)).
- **Turn decisive open questions into cruxes.** A gap in 3d becomes a crux
  candidate only if it sits on a real tension between viewpoints — if one
  answer would leave a viewpoint standing and the other would knock out an
  argument it relies on. Many gaps do not pass that test: the missing data
  would be nice to have but would not swing the balance, and those stay in 3d
  or in the topic's `data-still-needed.yaml`. A question that more research could
  answer is a research task; the crux is what each side is trying to protect
  while the answer is unknown. A viewpoint may still argue from its assumption
  on a crux, but says it is one.
- **Add** the strongest arguments the data makes available that the outline
  missed — for every viewpoint, including the ones the data mostly hurts.
- **Update the concessions** to the well-supported findings that cut against
  each viewpoint, now that they are known. For each, note why it does not
  stop the argument, and the evidence for that reason; stage 6 turns the pair
  into one brief concession and its answer
  ([Concessions](AUTHORING.md#concessions-and-an-independent-voice)).
- **Re-check that the arguments still add up.** Each argument's one-line claim
  becomes a section heading in stage 6, so read the claims alone: if they no
  longer establish the summary, fix the argument now, or the summary.
- **Re-check the balance.** If one viewpoint has lost most of its empirical
  support, say so plainly; it may rest on values the data cannot touch, which
  is a legitimate position, but its outline should then argue from those
  values rather than from facts it no longer has.

Record what changed, per viewpoint, in the outline's Revision notes.

**Crux candidates are listed in the outline from stage 2 on**, each labelled
with its kind and the viewpoint ids it divides. Cruxes come in three kinds
([Cruxes](AUTHORING.md#cruxes)), and a topic will usually have all three:

- **a tension between principles** — the viewpoints weigh the same goods
  differently (`tradeoff`, or `priority` when one principle simply comes
  first);
- **different predictions** about what a policy or event will cause
  (`prediction`);
- **missing data** — a question the data cannot yet answer (`assumption`),
  from the open questions in 3d whose answer would decide between viewpoints.

### 4b. Plan the charts

Group the candidates by **area** — a core part of the topic, such as
crossings, decisions or removals — and list, for each area, the charts to
build. Add the plan to `candidate-data.md` as part 3c.

The charts in an area are planned **together and for every viewpoint**, not
one viewpoint at a time: they slice the same subject in several directions —
over time, against comparators, by subgroup, by the rest of the record — so
that when several viewpoints make claims about the same area, each finds the
cut it needs, and the chart a card shows carries the context that keeps it
from misleading
([A Card's Chart Carries Its Own Context](AUTHORING.md#a-cards-chart-carries-its-own-context)).

Each chart in the plan:

- has a neutral title that says what it covers and where
  ([Charts](AUTHORING.md#charts));
- names its **form, chosen by its job**
  ([Pick the form by the chart's job](AUTHORING.md#pick-the-form)): change
  over time is a line chart (`series`) even with two or three dates, parts of
  a whole over time a stacked one, a ranking at one date horizontal bars;
- says the direction it slices the data, lists its observations, and says
  **which viewpoint's card would show it and which claims its quotes back**;
- belongs to a set **broad enough to hold the slices that best justify every
  viewpoint** that touches its area. If two viewpoints want different cuts of
  the same data, both cuts get built; a set built around one side's preferred
  conclusion is a sign of a missing slice
  ([The Charts Must Answer All Viewpoints’ Questions](AUTHORING.md#the-charts-must-answer-all-viewpoints-questions)).

A chart no card is expected to show may still be worth building, as context
for the area; it goes in `extra-charts/` until one does.

**Gate: the human reviews the revised outline and `candidate-data.md`
together.** They mark candidates to keep or drop, approve or regroup the
charts, accept or reverse the outline changes, and decide each problem in
3d. Record the decisions in the file so stage 5 works from them.

**If the review splits the topic** — as happens when one argument turns out
to be two — the outline is split first, each viewpoint keeps its id, and
`candidate-data.md` is divided by tagging each candidate with the topic or
topics it serves before the chart plans are redone.

## 5. Build the charts and quotes

**The agent turns each approved chart into a chart file**,
`content/topics/<slug>/charts/<id>.md`, following `AUTHORING.md` exactly:
full-range series, the source's comparator set, observations beneath the
chart, method changes. A file holds one chart and names the quotes it and its
observations cite, by id.

**Every passage of a source is a quote file**, `quotes/<id>.yaml`, copied
verbatim ([Sourcing](AUTHORING.md#sourcing)): the passages the charts draw on,
and those a viewpoint's claims will cite. Before adding one, look for it in
`quotes/` and `extra-quotes/`: a passage several charts or claims rest on is
one file, named by every one of them, never a copy.

**What no card shows or no claim cites moves to the extra folders**, not the
bin: a chart to `extra-charts/`, a quote to `extra-quotes/`. They stay valid
and checked, and are the first place to look when a viewpoint later needs
evidence.

**Every chart value is audited against its source** before the gate.
`pnpm check:figures` lists every `series` point and `comparisons` value
that is not in a quote the chart cites, not a verified derivation, and not
on a table the reading or comparison names in `valuesFrom`; the list is
advisory until `--strict-values` becomes the default, and a named table is
only as good as someone having read it. An agent that did not build the
chart re-fetches each chart's source data and confirms every value, or the
inputs and arithmetic of a derived one, and makes sure the chart's quote or
note names the table the values come from. In the first trial topic this
caught a published figure entered wrongly and a chart built from levels the
source never published.

**Each chart's form is reviewed before the gate.** Run the
`chart-form-review` skill over the area's charts: it checks each one's form
against its data and the line-style rules
([Pick the form by the chart's job](AUTHORING.md#pick-the-form),
[What a line's stroke means](AUTHORING.md#line-styles)), and reports what to
change. Fix what it finds; the build itself only catches bar charts of dates.

**Readability is checked before the gate**, against
[Readability](AUTHORING.md#readability): no observation paragraph longer than
four lines, statistics shown in the charts rather than recited in prose, dated
events as numbered markers on the timeline, and a title on every chart that
[says what it covers and where](AUTHORING.md#charts). Look at each chart
rendered, on a narrow screen as well as a wide one; a wall of
text is easy to miss in the markdown and obvious on the page.

Areas are independent, so **one agent per area can build its charts in
parallel** from a shared brief (see [Brief for a chart
builder](#brief-for-a-chart-builder)). Each returns its chart ids and quote
ids grouped by the viewpoints they serve, what it dropped or could not verify,
blocked sources and any decisive gaps; collect those in
`content/drafts/<slug>/stage5-results.md`, which stage 6 links from.
Quotes come from the raw page (`curl`), never from a summarising fetch tool.

Then the agent runs a **coverage check** and writes the result at the bottom
of `candidate-data.md`: every question in the stage-3 index maps to a quote or
a chart observation (`chart-id/observation-id`) that answers it, or to an entry in
`data-still-needed.yaml` saying what is missing. A question that maps to nothing is either answered or
explicitly given up, with the human told which.

Run `pnpm check:figures`. `pnpm check:integrity` cannot pass yet, because no
card shows the charts in `charts/` and no viewpoint cites the quotes in
`quotes/`; run it after stage 6.

**If building a chart changes what the evidence shows** — a figure is
weaker once quoted, a slice cuts the other way — repeat 4a for the
viewpoints that relied on it before writing them.

**Gate: the human skims the charts** — especially their titles and
observations — before viewpoints are written on top of them. A wrong finding
found now costs one file; found later it costs every viewpoint that rests on it.

**Known rendering limits** (until the shared components change):

- a `dataTable` of more than 15 rows shows only its first 10, in its
  `defaultSort` order, until the reader asks for the rest (every row is
  there with JavaScript off). Sort it so the rows its observations
  rests on come first; a highlighted row past the tenth is not lifted into
  the preview. Markdown tables in the body scroll sideways but have no
  edge shadow;
- a `periodTimeline` label that fits neither inside its bar nor in free
  space just right of it is not drawn (the legend, readout and table name
  it), and the fit is judged for a phone-width track, so a label may be
  left off on a desktop that had room. Stages drawn over one another
  (explore, pursue, acquire) only show a label on a stage long enough to
  hold it;
- an observation group not tied to a visual needs the literal heading
  `## Observations {#<chart-id>--observations-<slug>}` to render as expandos,
  and is missing from the topic page's walkthrough, so give it a
  [figure](AUTHORING.md#figures) with the same id wherever one would honestly
  show it;
- a rule or status per area (a rule per state or country) is a categorical
  `map` figure; a categorical table with more than one column per area is a
  `dataTable` figure. Policy dates on a series go in its `events`;
- a `map` draws only its preset's areas: US states and territories, the
  EU27 with EFTA and the UK, UK ITL1 regions, or the world's sovereign
  states. A map of other areas (US counties, Balkan states outside EFTA, a
  territory such as Greenland) has no preset yet. On the world tiles and on
  the real shapes, values are read from the readout and the table, not
  printed; the dots for small states and US territories carry no label;
- a chart file reaches the component library through its `figure`
  ([AUTHORING.md, Figures](AUTHORING.md#figures)). Maps are kind `map` (`AreaMap`; `tileMap` and `geoMap`
  are older spellings of it), real shapes and tiles from one dataset. A `quotes` figure of up to four quotes sets them side by
  side and of more becomes a filterable list (`QuoteBrowser`); two measures
  per row are a `barChart` with `series`, paired or a dumbbell, never
  stacked; a tidy table a reader should be able to cut differently is a
  `sliceExplorer` (mark separate votes or polls `combinable: false`); and
  the same measure over time for many items is `smallMultiples`, every
  panel on one scale and across the whole published range;
- a number the source gives as a bound, an approximation or a range is a
  qualified value (`{ value, qualifier }` or `{ low, high }`, see
  [AUTHORING.md, Figures](AUTHORING.md#figures)) on tables, key figures,
  bars, compositions and numeric maps. A `comparison` and series
  points still take bare numbers only, and a scatter point takes no range;
  move a qualified comparison to a `barChart` figure;
- an item resting on several sources takes `sources: [n, …]`; a line of a
  series from a different publisher takes its own `source` object;
- a timeline event may be dated to a decade or circa a year; a table column
  of dates is `format: date`. A span of decades is a `periodTimeline`;
- a `compositionBar` with `unit: percent` or a row `total` must add up
  within rounding — the build reports the row, the sum and the total;

## 6. Write the viewpoints

**The editor owns each viewpoint's text; the agent links and checks it**
([A viewpoint's text and its links](AUTHORING.md#a-viewpoints-text-and-its-links)).
The text file is plain prose; the agent never puts links in it. The editor
writes it from the outline, or the agent drafts it first, marked `draft: ai`,
for the editor to rewrite. Either way the agent then writes the links file:
a citation of the quotes that back each empirical assertion, except one the
card's own visual shows ([Citations](AUTHORING.md#citations)),
the visual each card is made with (a chart at the observations that show its
point, or quotes), and a verification of each passage, with
notes to the editor on anything its evidence does not support or a holder
would argue better. A claim with no data behind it becomes a note or a
request to stage 5, never a quietly softened sentence. Any agent edit to the
text sets `draft: ai` again, so the editor sees it. A
viewpoint is read as a slideshow of cards, one per section
([Lead with the data](AUTHORING.md#lead-with-the-data)), so choose each card's
visual before writing its text. Each viewpoint is a one-sentence summary, then
one `###` section per outline argument. Each section is a card:

- **the heading**, one simple point in one sentence, about twelve words;
- **the text**: short paragraphs, with bullets for parallel points, about 40
  to 120 words that complete the step, give the data it rests on and make any
  concession it needs, no paragraph or bullet over 60 words;
- **one visual**: a graph, named by the observation that shows the point, or
  the quotes the point rests on.

Keep the text short so the visual is the focus, not a wall of text: aim for
40 to 120 words; `check:integrity` warns past 120. A card
of text with no visual, usually the conclusion, may run longer, in two or
three short paragraphs. The headings and lines,
read card after card, make the whole argument, and each card shows the data it
rests on. Everything a viewpoint says must be true and backed by what it cites
([Write an argument someone can follow](AUTHORING.md#write-an-argument-someone-can-follow)).
Write in short, plain sentences a middle-school reader can follow, in the
editor's own voice ([The voice](AUTHORING.md#the-voice)). Pill text states the
point the argument needs and leaves exact figures, dates and sources to the
quotes it opens. The
human and agent then edit together, one viewpoint at a time, until the
holder of that view would find it better argued than their own version
([The bar](AUTHORING.md#the-bar)).

- **Review the headings first.** Read each viewpoint's headings alone before
  its text: if they do not add up to the summary, fix the argument before the
  prose. A heading that could be a chart's title reports a finding; rewrite it
  as what the finding shows for the argument.
- **Then the lines.** Read heading and line, card after card: they should flow
  as one argument.
- **Make it read as one argument.** A draft that follows every rule can still
  read as a list of facts with caveats. Work through
  [Make it read as one argument](AUTHORING.md#make-it-read-as-one-argument):
  each section answers the question the last raised, opens with its point and
  answers its caveats; the text meets the other viewpoints' best points
  without naming them; and nothing follows the conclusion. Use the findings
  the charts and quotes hold, and list for the editor any premise that has none.
- **Do a voice pass.** Once the argument is settled, reread the whole viewpoint
  against [The voice](AUTHORING.md#the-voice) and [Prose
  style](AUTHORING.md#prose-style), looking only at how it reads: slogans,
  squeezed sentences, missing steps, certainty words that don't match the
  evidence, facts too weak to keep. Reread each changed sentence against its
  quotes (`pnpm show:card <topic>/<viewpoint> "<heading>"` prints a card's claims
  beside them), because simpler wording often claims slightly more. When restyling
  several viewpoints, show the editor a few before-and-after cards first.
- **Check that each step argues its own point.** Read each step without its
  heading and mark every sentence as for or against the point. If the step
  opens with the other side, ends on a doubt, or spends more words against the
  point than for it, rewrite it
  ([Concessions](AUTHORING.md#concessions-and-an-independent-voice)). Do the
  same for the conclusion. Repeat this after every round of review fixes,
  because each fix tends to add a caveat.
- **Run a blind heading test.** The writer knows what each step is meant to
  say, so a drifting step still looks right to them. Give a fresh agent the
  steps with their headings removed, in a shuffled order, and nothing else. For
  each, it writes the point the step argues in one plain sentence, and says
  whether the step opens with that point, ends on it, and spends most of its
  words on it. Compare its sentences with the headings. Where they differ,
  rewrite the step, or change the heading if the evidence supports a different
  point. Run it last, after the hostile-reader fixes. One agent can test a whole
  topic. `pnpm blind-test <topic>` writes the shuffled steps with the tester's
  instructions, and a separate key; `--since origin/main` keeps only the steps
  you changed. Give the tester `steps.md` alone.
- **Review each card's visual.** Step through each viewpoint on the topic page.
  A visual that does not show its card's point means choosing another
  observation or chart, or going back to stage 5 for the graph it needs. No two
  cards show the same visual.
- **Recheck that the viewpoints are distinct.** After any rewrite, write
  what each viewpoint asks for in one line, side by side. Two that ask for the
  same thing are merged ([stage 2](#2-outline-the-viewpoints)); two that
  overlap in part go to the editor, as stage 2 says. Check too that the set
  still covers the main positions people are arguing for.
- **Review the quotes one by one.** For each citation, read the quote alone,
  with the claim it is tied to, as the list of every quote shows them. The
  quote must show that claim on its own, without the surrounding text, and the
  claim must make sense without the viewpoint around it
  ([Citations](AUTHORING.md#citations)). A quote that only states a study's
  scope ("this article addresses…"), or is about a different case, fails.
- **Check every claim against its evidence**, headings and lines included:
  each cites quotes that say it, is shown by the card's visual, is a value, or
  follows from what is cited, and a chart's whole range supports what is said
  about it. Open each footnote: its quotes must say what the pill says. A pill
  to data the card already shows is clutter; take it out.
- **Research a premise before calling it a value.** Where a premise sounds
  like belief but a body of work bears on it ("a country's culture shapes
  how rich it becomes"), find that work and cite it. Only what no
  evidence can settle is the viewpoint's value.
- **Check that two figures measure the same people before setting one
  against the other.** Convictions by nationality count only foreign
  citizens; an inquiry into offenders of a given heritage counts mostly
  British citizens. Explain the difference in the text rather than offering
  one as the answer to the other.
- **A stand-in measure is fine where direct data don't exist.** Polls in the
  countries people come from can stand for the culture they bring, if
  evidence shows that culture travels with migrants. State that link,
  concede its limit briefly, and send the remaining doubt to a crux, rather
  than dropping the measure.
- **Run a hostile-reader review.** Once a viewpoint's text and links are
  settled, give it to a fresh reviewer subagent, one per viewpoint, with
  the [Brief for a hostile reader](#brief-for-a-hostile-reader). A fresh agent
  has not seen why the draft says what it says, so it reads the text as a
  doubter would. Check each finding yourself before passing it on: drop any
  the text or its evidence already answers, or that fails the brief's five
  tests. Rewrite the viewpoint from the rest, keeping the viewpoint's stance:
  a finding that only disputes its values or assumptions goes to the cruxes. **No fix makes a
  card longer:** cut something weaker to make room, or split the card if it
  makes two points. A fix must not drop the viewpoint's main reason. Where the evidence cannot carry the main reason as fact, state it
  as the viewpoint's value or belief, concede what the data shows, and flag
  it to the editor, rather than narrowing the viewpoint to the parts that are
  easy to prove. Don't cut evidence for the main reason to reach a card
  count: there is no limit on cards, only the 120 words for a card with a
  visual. Answer a demand for detail the holders leave open with a
  sentence saying so, not with new machinery. Where a measure stands in
  for the main reason, say why it tracks it, and prefer direct measures of
  outlook and behaviour to ones that are merely easy to get (exam results
  standing in for culture, say). Each fix report starts with the main reason,
  before and after, and names any claim that a cut card or quote leaves
  unsupported. Before cutting evidence as off the point, check whether it
  supports the main reason another way: offending by people born in Britain
  is off the point for a case about arrivals, but it is the point for a case
  that cultures persist. Give the editor the rewrite with each change
  shown before and after, the changes that alter the argument first. The editor decides
  those; fixes needing new evidence go back to stage 5.
  Review a viewpoint again after its argument changes.
- **A review changes the case, never what it is a case for.** A fix may bring
  better evidence, better reasoning or clearer words. It may not change what
  the viewpoint asks for, or its main reason, to something its real holders
  don't argue. Only the editor can approve that.
  - **Compare before and after.** After each round of fixes, read the summary
    and the last card against `position` in the links file: what the viewpoint
    asks for, and its holders' words. `check:integrity` fails until you have
    done this for any new summary or conclusion. If they still match, run
    `pnpm stamp:viewpoint <topic>/<viewpoint> --position`. If they don't, undo
    the change or take it to the editor. Never stamp to clear the error.
  - **Keep the card clear, simple and scannable.** Don't complicate the text to
    say everything. Rewrite the passage and cut something, rather than adding a
    sentence for each finding. Leave out a detail that isn't core to the point,
    unless a reader would be misled without it.
  - **When a finding seems to need a new position,** run the
    [Brief for a holder check](#brief-for-a-holder-check) first, and give the
    editor the holders' words with the proposed change.
  - **When the gap is something holders assume** ("Iran would reopen the strait
    if America offered more"), send the disagreement to a crux. Say in the text
    what they expect only where it is core to the point.
  - **When holders leave the gap open,** the text may leave it open too
    ([The remedy answers the first practical question](AUTHORING.md#the-remedy-answers-the-first-practical-question)).
  - **Flag tensions; don't settle them alone.** When two goals pull against each
    other (what supporters want against what the facts support, brevity against
    a fair concession), tell the editor, with examples from the text and which
    way you lean. Where it affects what a viewpoint asks for, wait for the
    editor's decision.
  - **Record what the editor approves.** Where the editor chooses to depart
    from what holders say, or from a writing rule, add it to
    `approvedDeviations` in `position`, with the date, how it differs and the
    editor's words. Later reviews don't reopen it. An agent never adds one
    on its own judgment.
- **Run an argument review.** After the hostile-reader fixes, and again after
  any change to a step's heading, text or visual, give a fresh agent the
  viewpoint with the [Brief for an argument reviewer](#brief-for-an-argument-reviewer).
  It checks the chain (the headings together make the conclusion hold, with
  no step the conclusion doesn't need and no step missing) and then each step
  (its text, from cited facts, is enough to establish its heading, says
  nothing off its point, and its visual plainly shows the heading's claim).
  Fix what it finds. **If you can't fix a finding honestly, stop and take it
  to the editor**, with the finding, what the evidence does show and the
  options you see. Never pass a step by softening it into weasel words that
  half-defend the heading without establishing it, by adding caveats until it
  claims nothing, or by keeping a card whose evidence argues against the
  remedy. A viewpoint whose chain the evidence can't carry needs a different
  argument or a different position, and only the editor can choose between
  those.
- **Leave definitions to the legend.** Where a step would define a term its
  chart draws, give the chart's line a `glossary` entry instead.
- **The agent proposes; the human decides** on every change of argument.
  Pure wording fixes against the [prose style](AUTHORING.md#prose-style)
  rules the agent can just make.
- **Look in the extra folders first.** Before researching a premise afresh,
  check `extra-quotes/`, `extra-charts/` and `data-still-needed.yaml`. A quote
  a viewpoint starts citing moves to `quotes/`, a chart a card starts showing
  moves to `charts/`, and either moves back when nothing uses it. The build
  fails on anything left in the wrong place.
- **A new empirical claim goes back to stage 5.** If a viewpoint needs a
  finding no quote states, add the source's passage as a quote; if a card needs
  a graph no chart draws, build the slice in the area's set of charts, for
  every viewpoint that touches the area, rather than a chart cut for that
  viewpoint alone.
- **Cruxes are drafted after the viewpoints settle**, because they depend on
  where the viewpoints actually ended up disagreeing. Each names a tension and
  stops, without arguing the evidence or resolving it
  ([Cruxes](AUTHORING.md#cruxes)).
- **No order to set.** Viewpoints need no order: the topic page shuffles
  them. What a viewpoint builds on, concedes or sets aside shows in its
  citations ([Citations](AUTHORING.md#citations)).

**Gate: the human is happy with every viewpoint**, read side by side —
first its headings alone, then stepped through on the page with each chart,
opening each card's chart in full to check it carries its own context
([A Card's Chart Carries Its Own Context](AUTHORING.md#a-cards-chart-carries-its-own-context)):
no page shows the topic's other charts. Check readability as for charts: look at each viewpoint rendered, and read it
aloud for sentences that need a second reading. Each viewpoint's
hostile-reader findings are settled: fixed, sent back to stage 5, or set
aside by the editor. It has passed the argument review, and its steps the
blind heading test, since the last change to their text. And `pnpm check:integrity`
passes, so every passage is cited and verified as it now reads, and every
chart and quote is in the folder its use calls for.

## 7. Publish

The agent runs the [Checklist](AUTHORING.md#checklist) and every command it
names, sets `lastUpdated`, and opens
a PR whose description lists the editorial decisions made along the way. The
human approves and merges.

The topic merges as a draft, without `firstPublished`. The human decides when
it goes on the home page, and the date is set then.

---

## Keeping a topic current

A topic about a live event — a war, a pending law — goes stale fast. When the
facts move, rerun stage 3 for the changed questions only, repeat 4a for the
viewpoints they touch, update the affected charts and quotes, then reread
every viewpoint that rests on them. A viewpoint whose
argument the news has overtaken is rewritten, not patched.

---

## Brief for a chart builder

What each stage-5 agent is told, beyond its area's entry in 3c:

- **Read first, in full:** this document's stages 3–5; `AUTHORING.md`;
  `lib/content/schema.ts`; a few existing chart files of different kinds as
  worked examples; the topic's outline and `candidate-data.md` (its review
  decisions, the area's 3c entry, the candidates it lists, and 3d); and the
  topic's `extra-charts/`, `quotes/` and `extra-quotes/`, which may already
  hold what the plan asks for.
- **Write the area's chart files and quote files**, one per chart in
  `content/topics/<slug>/charts/` (or `extra-charts/` for one no card is
  planned to show) and one per passage in `quotes/` (or `extra-quotes/`),
  reusing an existing quote file rather than copying it, and touch nothing
  else: no other area's charts, outline, viewpoint, shared code (including the
  glossary) or commit. Glossary terms wanted are listed
  in the reply.
- **Verbatim or not at all.** Fetch every quote with `curl`; extract PDFs to
  text; never take a figure from memory or from the candidate file. A figure
  that cannot be confirmed at source is dropped or stated as unconfirmed. For a
  data file, start from our copy and save any new one:
  [`SOURCE-FILES.md`](SOURCE-FILES.md).
- **One observation per planned finding**, for every viewpoint the plan
  lists, including the findings against each, worded neutrally.
- **Readable at a glance:** paragraphs of four lines at most; numbers in charts, not recited in prose; laws and
  policy changes as `events` on the series they bear on.
- **The form fits the job**
  ([Pick the form by the chart's job](AUTHORING.md#pick-the-form)): anything
  over time is a `series`, however few its dates; a break names the `lines:`
  it changed when not all of them; a part year is a `provisional` point, not
  a break. Run the `chart-form-review` skill over your charts before replying.
- **Context and gaps:** the longer run, comparators, denominators, the rest
  of the record and the mechanism, as the plan asks; material gaps go in
  `data-still-needed.yaml`, and only gaps that would change which viewpoint has the
  better case are reported as crux candidates.
- **Chart values come from the source's data**, each confirmed at source;
  name the table in the chart's quote or note, and say how any derived value
  was calculated. A level the source does not publish is not read off its
  chart image — but check the page's chart data tables (often in the page
  text below or beside the chart) before concluding it is unpublished.
- **One quote, one page.** A quote comes from the page its URL names. When a series joins two releases, quote one and name the other
  in the chart note, with its own citation.
- **Checks:** `heavy run -- pnpm check:figures` and `heavy run -- pnpm
  test:unit`, fixing only the agent's own files; other builders' files may be
  mid-edit.
- **Reply:** files written; chart, observation and quote ids by viewpoint; dropped and
  unverified items; blocked sources; decisive gaps; glossary terms; anything
  in this document or `AUTHORING.md` that got in the way.

---

## Brief for a hostile reader

What the stage 6 reviewer subagent is told. Start a fresh agent for each
viewpoint, not a fork of the agent that drafted it: the review is only worth
having if the reviewer does not know what the draft meant to say. Give it the
viewpoint's id and the topic's slug, and nothing about how the draft came to
be.

- **Your role.** You hold the strongest rival view on this topic, and you are
  reading this viewpoint looking for holes that a fair reader would agree are
  holes.
- **Report a finding only if it meets one of five tests,** or the viewpoint
  misses what its own holders care about (below):
  - **Untrue:** a sentence says something its evidence does not, or two
    sentences contradict each other.
  - **Unfair:** a fair reader who later learned a fact the text leaves out
    would feel misled about the card's main point, not merely less than fully
    informed.
  - **Doesn't follow:** a step or the remedy does not follow from what came
    before, or the remedy does not meet the problem the viewpoint set out.
  - **Hard to read:** most readers would misread a sentence or need to read it
    twice, or the card has become a list of caveats.
  - **Argues against itself:** the card opens with the other side's case, ends
    on a doubt, or spends more words against its point than for it. The
    conclusion can fail this too. The fix is to say which concession to keep,
    in a sentence or two, and which to cut.

  A sentence that meets none of these stays, even if you would phrase it
  differently.
- **No fix makes a card longer.** Give the replacement, and say what to cut to
  make room. If a missing premise will not fit, say where to split the card. If
  the only fix is another caveat, do not report the finding: a card that hedges
  everything persuades nobody. Do not rewrite the whole viewpoint.
- **Never ask for a different position.** Your findings may change the evidence,
  the reasoning or the wording. They may not change what the viewpoint asks for
  or its main reason. `position` in the links file gives both what it asks for
  and real holders' words. If the text asks for something they don't, report
  that as a fault: the fix is to go back to what they want. Anything under
  `approvedDeviations` is the editor's decision, so don't report it.
- **A moral objection is not a defect.** A viewpoint must survive attacks on
  its evidence and its logic: every factual claim is backed by its sources,
  and the conclusion follows. A reader who rejects the viewpoint's values has
  found a crux, not a weakness. Report it as a candidate crux, and do not ask
  for the stance to change.
- **Nor is a different assumption.** Viewpoints also differ over what would
  happen, how people would respond, how hard something would be, or what
  nobody has measured. "Iran would reopen the strait if America offered more"
  is such an assumption. If its holders really believe it and the evidence
  doesn't rule it out, report it as a candidate crux, and do not ask for a
  remedy that works without it. The text doesn't have to spell it out, as long
  as a crux covers it. It is a fault only if:
  - the evidence contradicts it;
  - the text states it as fact, rather than as what its holders expect.
- **Read first, in full:** in `AUTHORING.md`, [The bar](AUTHORING.md#the-bar),
  [Lead with the data](AUTHORING.md#lead-with-the-data),
  [Write an argument someone can follow](AUTHORING.md#write-an-argument-someone-can-follow),
  [Make it read as one argument](AUTHORING.md#make-it-read-as-one-argument) and
  [Survive a hostile reader](AUTHORING.md#survive-a-hostile-reader). Then the
  viewpoint's `<id>.md` and `<id>.links.yaml`, the charts and quotes its
  links name, and the topic's other viewpoints, whose best points are the
  attacks this one must withstand.
- **Look for faults in these places,** then put each one to the five tests:
  - each rule in [Survive a hostile reader](AUTHORING.md#survive-a-hostile-reader);
  - weasel words, and a certainty word that does not match its evidence
    ("probably" needs evidence that points that way, and a claim resting on one
    disputed study needs "could" or "may");
  - a slogan, or a sentence so squeezed that a reader has to unpack it
    ([The voice](AUTHORING.md#the-voice));
  - well-known evidence, often cited against the card's own point, that the text
    leaves out. An objection to something the card isn't arguing is not a fault.
    If the card already concedes something, say which is the stronger concession, and swap
    them rather than adding a second;
  - events and causes in the order they happened;
  - each step answering the question the last one raised, including "why is
    that bad?";
  - a concession or list of costs longer than a sentence or two, or an opinion
    its supporters hold that the core point doesn't need: say what to cut;
  - anything outside the topic, such as other parts of a bill the viewpoint
    backs: say what to cut. Leaving those parts out is not a fault;
  - a source named in the sentence where the citation could carry it;
  - a claim the cited quotes or the card's chart do not show;
  - a card with a visual over 120 words: say where to split it or what its
    visual already shows, never how to squeeze it.
- **Do not research or edit.** Use only the topic's charts, quotes and
  `extra-` folders. Where a fix needs evidence they lack, say what evidence
  would settle it. Change no files.
- **Look for counter-evidence in the reserve too.** The `extra-charts/` and
  `extra-quotes/` folders hold material no card uses yet, and a cited source
  may say more than the citation highlights. Report a fact from these only if
  leaving it out is unfair, by the test above. Where no rival viewpoint covers
  a question, take the attacks from the topic's charts.
- **Check the viewpoint argues what its holders care about.** If people who
  hold this view mainly argue it on other grounds than the text does (a
  cultural concern argued only in economic terms, say), report it under
  "breaks the argument": the steelman has missed its own side. Likewise if
  the summary and conclusion would no longer satisfy a holder of the main
  reason given in the topic's outline.
- **Check the cruxes fit.** For each crux that names this viewpoint, its
  position must be compatible with the text and with the viewpoint's positions
  on other cruxes. Report it only if it contradicts one of them, or its holders
  don't believe it. Never ask for the text to state it.
- **Don't ask for detail the holders leave open.** "Which countries, by what
  test?" is not a fault in a viewpoint whose holders leave that to the
  government. Report it only if the position cannot work without the
  detail, and then as a remedy gap for the editor.
- **Review the summary, the remedy and the charts too.** Report a fault in
  the summary under "Summary". A remedy that does not meet the problem the
  viewpoint sets out is a fault for the editor to decide, not one to reword:
  say what is missing. First check that the gap isn't an assumption its
  holders make, which is a crux. A slip in a chart's own observation is
  reported beside the finding it affects.
- **Reply** with findings in two groups, most damaging first within each:
  **breaks the argument** (a step the conclusion needs does not hold, or the
  evidence cuts against it) and **wording** (the step holds, but a sentence
  is unclear or overstated). If a viewpoint is sound, say so. An agent
  rewrites from the list, and the editor reviews the rewrite. Each finding
  gives:
  - the card's heading and the exact sentence;
  - the test it meets, the evidence with its file, and the attack a doubter
    would make;
  - the fix: the sentence before and after and what to cut to make room, or
    "cut", or "move to another viewpoint", or the evidence needed;
  - whether the step's argument still holds without the fix.

  End with the strongest attack the viewpoint still cannot answer once every
  fix is made. That is a candidate crux, not a fault.

---

## Brief for a holder check

What the subagent is told that finds what real people with a viewpoint want.
Use it for the outline in stage 2, and again whenever a change would alter what
a viewpoint asks for. One agent can cover a topic.

- **Find two or three real advocates for each viewpoint:** politicians, campaign
  groups, think tanks or columnists, by name. Prefer their own pages, bills and
  articles. Look for what a real share of supporters ask for, not for someone
  who happens to match the draft. They won't all want the same thing; say where
  they split.
- **Quote what they want done,** in at most 40 of their own words, with the link
  and date. Copy only from a page you have opened, never from a search result
  or memory.
- **Compare it with the viewpoint's last card.** Does the card ask for something
  they don't, leave out something they treat as essential, or go further or less
  far? Say so plainly. Don't smooth over a mismatch.
- **Their reasons don't have to match.** A viewpoint may make a stronger, better
  evidenced case than its holders do. What it asks for has to match.
- **Note what they leave open or simply assume.** That tells the writer what the
  text can leave vague, and what belongs in a crux.
- **Check the cruxes too.** List each crux position that contradicts its
  viewpoint's text or its other crux positions, or that its holders don't believe.
- **Change no files.** Reply with, for each viewpoint: what it asks for in one
  sentence; each holder's name, date, link and words; and any difference.

---

## Brief for an argument reviewer

What the stage 6 argument reviewer is told. It is a fresh agent, one per
viewpoint, given the viewpoint's id and the topic's slug and nothing about how
the draft came to be. The hostile reader looks for holes a rival would find;
this reviewer checks that the argument is built to hold at all.

- **Read first:** in `AUTHORING.md`, [Lead with the data](AUTHORING.md#lead-with-the-data),
  [Write an argument someone can follow](AUTHORING.md#write-an-argument-someone-can-follow),
  [Make it read as one argument](AUTHORING.md#make-it-read-as-one-argument) and
  [Survive a hostile reader](AUTHORING.md#survive-a-hostile-reader). Then the
  viewpoint's `<id>.md` and `<id>.links.yaml`, the charts and quotes it names
  (`pnpm show:card <topic>/<viewpoint>` prints each card's claims beside them),
  and the headings of the topic's other viewpoints.
- **Check the chain, from the headings alone.** Write the headings out in
  order, then the summary and the last card's conclusion. Report:
  - **a gap:** someone who accepted every heading would still not have to
    accept the conclusion. Say what premise is missing. A remedy needs a
    heading that shows it would work, not only that the problem is real;
  - **a spare step:** a heading the conclusion doesn't need. Say what to cut;
  - **a step that argues against the conclusion:** a heading or its evidence
    that undercuts the remedy (a card showing that sanctions don't work, in
    a case that relies on them).
- **Then check each step, against its heading only.**
  - **Sufficient:** do the step's cited facts, read at face value, establish
    the heading at the confidence it states? If the heading claims more than
    the facts show, say so, and say what heading the facts would support.
  - **In context:** is every judging number shown against something (other
    countries per head, the same place's past)? Is anything left out of a
    comparison without a reason given?
  - **On point:** does every sentence serve this heading? Name any that argue
    a different point, belong to the topic's other viewpoints, or could be
    cut without weakening the step.
  - **Visual:** does the card's chart, at the observations it names, plainly
    show the heading's claim, rather than something next to it?
  - **Consistent:** does any figure here look as if it contradicts a figure
    on another card? Each pair must be reconciled in the text, and several
    measures of one thing belong on one chart and one card.
- **Flag fudges.** A weasel word, a caveat that leaves the heading
  unestablished, or a sentence that gestures at the heading without stating
  the fact that supports it is a failure of the step, not a fix for it.
- **Do not research or edit.** Change no files. Where a step needs evidence
  the topic lacks, say what evidence would settle it.
- **Reply** with chain findings first, then step findings by card, each with
  the heading, the exact sentence, what is wrong, and the fix if there is an
  honest one: the replacement sentence or heading, what to cut, or the
  evidence needed. Mark any finding for which you see no honest fix. End by
  saying whether the conclusion holds as written, holds with the fixes, or
  cannot be reached from the evidence the topic has.
