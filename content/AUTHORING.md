# Authoring a Steelview topic

## What this is for

The goal of this project is to avoid misleading arguments and ground stuff in
context.

Comparing across time and space makes numbers more meaningful.

**The visualizations are what make this site work.** A viewpoint is partly a way
in to the most informative ones. Covering several viewpoints is also how we make
sure we hold the data each side would cite, rather than picking the data that
suits one of them.

Everything below is machinery serving those aims. Where a rule here
does not cover the case in front of you, reason from them: does this make the
argument harder to mislead with, and does it give the reader something to
compare against?

That is also the test for the rules themselves. The status rubric, the
required body, the full-range time series, the quoted source behind every
figure — each exists because a specific way of misleading with true numbers
had to be closed off. When you find yourself wanting an exception, work out
which failure the rule was closing and whether your case reopens it.

**Scope.** This document covers writing content. The content model, the page
design and the milestone plan live in
[`docs/superpowers/specs/2026-08-18-steelview-design.md`](../docs/superpowers/specs/2026-08-18-steelview-design.md);
the file layout and command list live in [`README.md`](../README.md). Where
this document and the spec disagree about authoring, this one wins.

**Process.** The stages a human and an agent go through to produce a topic —
outline, candidate data, charts, viewpoints — are in
[`WORKFLOW.md`](WORKFLOW.md). This document is the standard each stage's
output must meet.

**Enforcement.** Some rules below fail `pnpm build`. Most are editorial
judgement with nothing behind them but review. [What the build
enforces](#what-the-build-enforces) lists which is which. Read it before you
assume a mistake would have been caught.

---

## The shape of a topic

A topic is one argument, not one subject area. UK immigration and US
immigration are separate topics: different numbers, different legal
machinery, different viewpoints. Merging them produces facts that are true in
one place and false in the other.

Pick subjects people get angry about. A topic where the evidence quietly
settles it proves nothing about whether this format works. The disagreement
should be real, the sides should be talking past each other, and the reader
should arrive already holding a position.

Seven kinds of thing, all under `content/topics/<slug>/`:

| Kind | What it is |
| --- | --- |
| **Chart** | `charts/<id>.md`: one time series, comparison or figure that a viewpoint's card shows, with the quotes it draws on and the observations made about it. |
| **Extra chart** | `extra-charts/<id>.md`: a chart in the same format that no card shows yet, kept to the same standard so a viewpoint can take it up. |
| **Quote** | `quotes/<id>.yaml`: one passage in a source's own words, with where to find it. A viewpoint's citation names the quotes that back what it says; a chart names the quotes it draws on. |
| **Extra quote** | `extra-quotes/<id>.yaml`: a quote nothing uses yet, kept for later. |
| **Observation** | An addressable finding about a chart, explaining what to notice and why. A card names the observations its chart opens at and picks out. |
| **Viewpoint** | One side of the argument, written as well as it can be written: a short lead, then a slideshow of cards, each one point shown by at most one visual, whose points add up to its title, in plain language, citing inline the quotes it rests on and concedes. |
| **Crux** | A tension at the heart of a disagreement between viewpoints: principles in conflict, different predictions, or missing data. |

Beside them, `topic.md` holds the topic's title, dates, tags and home-page
preview charts, and `data-still-needed.yaml` lists the measurements the
evidence still lacks, by area.

**What a reader sees.** A topic page is its viewpoints, then its cruxes. The
only charts on it are the ones the viewpoints' cards are made with, each of
which opens in full over the page, and the topic's one chart of quotes: every
quote in `quotes/`, in a list a reader can narrow. A chart has no page of its
own. **No pop-up holds text of ours.** A cited claim shows as plain text with a
small footnote marker, which opens the quotes it cites: each source's own
words, its title linked to the source, its publisher and date, then a link to
the whole list of quotes. In each quote the sentences that state a figure the
claim states are highlighted, or failing that the one sentence sharing most
words with it (`lib/content/quote-highlight.ts`), so cite the quote that says
the thing, in the words the claim uses. So the argument has to be made by the
card's words and its graph.

The filename is the id. **Ids are permanent.** A chart's id and an
observation's form an address on the topic page
(`/topics/uk-immigration#uk-migration--late-1990s-rise`) that opens the chart
there; a quote's id is what a citation names (`#quote-<id>`). Renaming a file
or a section breaks every inbound link from outside the repo, so a rename
needs a redirect, not just a find-and-replace. A chart's `formerly`
(`<report>/<chart>`) is one such redirect: it keeps the addresses the chart
had when the topic's charts were grouped into reports.

Reading order is not yours to set. Viewpoints come in a random order on the
topic page, so none is always read first, and are otherwise listed by name.
Charts are read only on the cards that show them.

---

## Data

### Charts, Quotes and Their Extras

A **chart** is one graph or table: a time series with its readings, a
comparison, or a figure such as a map, timeline or table of rulings. Its file
holds the chart, the ids of the quotes it draws on and the **observations** that
explain findings in it. A **quote** is one passage of a source, in its own
words, in a file of its own ([Sourcing](#sourcing)). Readers meet charts on the
cards made with them, and quotes behind each claim's footnote and in the
topic's one list of quotes.

**`charts/` and `quotes/` hold what the topic uses; `extra-charts/` and
`extra-quotes/` hold the rest.** A chart belongs in `charts/` when a viewpoint's
card or a home-page preview shows it. A quote belongs in `quotes/` when a
viewpoint cites it, a card shows it, or a chart in `charts/` draws on it.
Everything else goes in the extra folders; an extra chart may draw on quotes in
either. `check:integrity` fails on anything in the wrong folder: move the file,
keeping its name, when what uses it changes. Do not delete a chart or a quote
because no viewpoint uses it. A viewpoint or crux the editor sets aside goes in
`extra-viewpoints/` or `extra-cruxes/`, which neither the site nor the checks
read, so recheck its citations before bringing it back. Evidence gathered to answer a question one side
raises is kept in the extra folders, held to every rule the rest meets, and
**read it before researching anew** when choosing what a viewpoint should cite
or show.

Lead each chart with a short title and subtitle, then show the data with time,
place and relevant group comparisons. Put the observations in the chart's file,
under the chart they explain. Keep methods, useful subtleties and sources in
their own expandos.

**Cite quotes, and say what in them backs the claim.** When a viewpoint makes a
factual assertion, its citation names the quotes that state it — one quote, or
the few that between them say what the pill says — and, for each, the exact
words of it the claim rests on. The reader sees the claim with a footnote
marker, which opens just those quotes with those words picked out, and from
them the whole list. A table quote is shown cut to its header row and the rows
the chosen words fall in. A claim about data a card's chart already draws may
cite that chart instead, at the observation that shows it; its marker opens the
chart there. No citation opens a chart no card shows.

**A card names what its chart picks out.** A card made with a chart names it by
an observation, `#chart-<id>/<observation>`, and the chart opens at that
observation with the rows it marks picked out. Name further observations,
`#chart-<id>/<observation>,<observation>`, when the card's point rests on two
findings of one chart, such as two cases on one timeline. A card made with
quotes names them, `#quote-<id>,…`: the topic's chart of quotes, showing those
quotes, headed with the question they share. The observation's own text is
never shown beside the viewpoint.

A point about the same plotted data belongs in that chart's observations, not in
a second chart. A chart may link to another chart in its own text, including one
in `extra-charts/`, for a reader of the files; on the page, its text is read
beside the chart, without links.

**Compatibility terminology.** The code still calls a chart file a `Fact`
(`topic.facts` holds `charts/` and the chart of quotes, `topic.extraCharts`
holds `extra-charts/`), and its chart is the one entry of `additionalSeries`,
`comparisons` or `figures`, under the file's id. In product copy, use
**chart**, **quote** and **observation**.

### A Card's Chart Carries Its Own Context

There is no Data section to set a chart beside contrasting datasets, so the
chart a card is made with must do it itself, in its full version: the version
that opens over the page, with every reading behind its "Show as" switch.
Before a chart goes on a card, check that its full version shows what keeps it
from misleading on its own — the full time range, other countries or places,
the subgroups or rates that cut the other way — as further readings, lines or
comparison rows. If it cannot, add them to the chart rather than leaving the
contrast in a chart no card shows. The cruxes draw out what the contrast means
for each side.

**Show the full context even when it appears to weaken the case.** The goal of a
visualization is to be maximally honest, whichever viewpoint it sits in. A reader
should be able to see from it where things are more subtle than the card says.
Never shorten a date range, drop a row or leave out a comparison because it helps
the other side.

**Make the other framings easy to reach.** In its full version, a chart should
often lead on to related views of the same data that frame it differently, such
as a rate beside a count or another starting point, including views that cut
against the viewpoint that sent the reader there.

### The Charts Must Answer All Viewpoints’ Questions

The topic's charts, in `charts/` and `extra-charts/` together, serve the topic
rather than a particular viewpoint. Their scope is the combined set of relevant
empirical questions raised by all the viewpoints. Collect the analyses,
breakdowns and comparisons needed to answer those questions, including evidence
that challenges each side’s preferred interpretation. This shared requirement
is what makes the evidence comprehensive.

Before considering the evidence complete:

- Review every viewpoint’s claims and identify the measures, time periods,
  populations and comparisons needed to examine them.
- Check that each relevant question has a chart or a quote that answers it, or a
  clear account of unavailable evidence in `data-still-needed.yaml`. Retain
  relevant breakdowns even when they weaken a side's case: in `extra-charts/` or
  `extra-quotes/` if no viewpoint uses them.
- Show changes over time, international comparisons and meaningful subgroups;
  distinguish aggregate effects from their distribution, counts from rates,
  and correlation from evidence of causation where these distinctions matter.
- Apply the same standards of sourcing, uncertainty and methodological scrutiny
  to evidence congenial to either side. Present supported conclusions plainly;
  neutrality does not mean equal weight for claims with unequal evidence.
- Revisit coverage when a viewpoint adds a substantive empirical question.
  Prefer adding a reading, line or row to an existing chart over a new chart
  designed around that viewpoint’s preferred conclusion.

Observations state what the evidence shows, its limits and plausible explanations.
Viewpoints make the value judgments and policy arguments. A chart should not
select its data or title to advance one of those arguments.

### Verdicts

A `claimCheck` figure sets a well-known claim against the evidence and gives
it one of five verdicts: `well-supported`, `contested`, `not-supported`,
`complicated`, `unknown`. The same tests decide how far an observation may go.

**The 90% test.** A claim is `well-supported` if roughly 90% of people who
looked carefully at the evidence would agree it is established, and
`not-supported` if roughly 90% would agree the evidence runs against it.
Whether people *do* agree is irrelevant — the test is about what careful
examination yields, not about what is popular.

**Narrow before you contest.** The default move on a claim that looks
contested is to narrow it until it clears the 90% bar. "Immigration lowers
wages" is contested. "Migration has not been a major determinant of
UK-born workers' wages, though the effect is mildly negative for lower-paid
workers and mildly positive for higher-paid ones" is well-supported, and more
useful to both sides than the contested version. An observation states the
narrowed claim. Where the open remainder is what the sides are divided over,
name that tension in a crux.

**`contested` is reserved.** Use it only where the disagreement is central to
what the sides are arguing about and a reader needs to understand why the
evidence points both ways, with sources on both sides.

**Prefer an affirmative restatement to a negation.** Stating a myth in order
to deny it repeats the myth and spends the heading on someone else's framing.
Before writing `not-supported`, try to write the positive claim that displaces
it — usually the same sources support it. A finding such as this does the job:
"Of the 813,000 people who moved to the UK long-term in 2025, about 46,500 were
detected arriving by illegal routes — 5.7% — while study was the largest single
reason for non-EU+ arrivals at 47%". A reader who holds the opposite belief
gets it answered without seeing it restated first.

**`complicated`, `unknown` and `not-supported` exist for the "what about X"**
a reader has heard repeatedly and expects the page to address: true only
under a definition most people do not hold (`complicated`), genuinely
unsettled (`unknown`), or contrary to the evidence (`not-supported`).

### Readability

A chart is read on a screen, often on a phone, by someone checking one claim.
It has to be easy to take in at a glance.

- **No paragraph longer than four lines** at reading width — about 60 words.
  Split it, or turn it into a short list.
- **Statistics live in the visualizations.** A number belongs in a chart,
  table or key-figure display, where it sits beside its comparisons. Prose
  says what to notice in the chart, not what its values are. State a figure
  in prose only when it is the point of the sentence and is shown nowhere
  else — and then one or two per paragraph at most. If a finding needs
  several numbers, it needs a chart.
- **Dated events go on the timeline.** When a law, policy or event bears on a
  movement in a series, add it to the series' `events`: it appears as a
  numbered marker under the chart, on a dotted line up through the plot, and
  choosing the number shows that one event. Do not
  narrate the sequence of changes in a block of text.
- **Observations are short, and can be seen on the chart.** A summary heading
  that states the claim in one line, then one to three short sentences and their
  footnotes, at most about 350 characters. Longer qualifications go in Subtleties
  or a chart's More, both folded away. Keep whatever a reader needs to weigh the
  finding in the observation itself, on every side of it. Opened over the topic
  page, a chart shows its observations one at a time between its title and its graph, as the heading alone until opened and
  without their footnotes, followed by that chart's Subtleties, marked as such.
  So each observation must make sense on its own
  beside its chart, and a chart should carry a few observations, not a dozen.
  An observation says what a reader can see in the plotted data of its own chart,
  and nothing else: its heading and every number in it can be checked by looking.
  A rolling-year figure does not go on a calendar-year chart, and arrivals do not
  go on a chart of net migration. A claim that belongs to another chart goes on that
  chart; if no chart shows it, it needs a dataset of its own, and is a Subtlety until
  it has one. A cause is not visible in data: a dated one is an entry in the
  series' `events`, and the rest is a Subtlety, as is background on what is measured.
  A plotted value with no quote stays out of the prose, as every figure must; a mark
  with `at` shows it on the chart instead.
  Each observation names what it is about in `observationMarks`; see "Marks".

### A chart file

A chart file is frontmatter, then a body that holds the chart's text:

```markdown
---
formerly: removals-and-what-stops-them/return-costs   # only on a chart that had another address
sources:                                              # the quotes the chart and its text cite, numbered from 1
  - migration-observatory-home-office-prefers-voluntary   # quotes/migration-observatory-home-office-prefers-voluntary.yaml
figure:                                               # or series:, or comparison: — exactly one, with no id
  kind: barChart
  title: Average cost of a return
  subtitle: Enforced and voluntary, UK, 2024/25
  sources: [1]
  items: …
observationMarks:
  voluntary-returns-far-cheaper: { rows: [Enforced return, Voluntary return] }
---
## Observations {#return-costs--observations-return-costs}

### A voluntary return cost £4,300 on average, an enforced one £48,800 {#return-costs--voluntary-returns-far-cheaper}

An enforced return cost an average of £48,800 in 2024/25, against £4,300 for a voluntary one. [1](#source-return-costs-1)
```

The chart takes the file's name as its id. **Everything in a body sits on the
chart**: an `## Observations`, `## Subtleties` or `## More` group addressed to
the chart (`{#<id>--observations-<id>}`) or, for a series, to one of its
readings (`{#<id>--observations-<reading>}`). Text before the first group fails
validation. What a chart covers and as of when goes in its More. A table of
texts or rulings is a `dataTable` figure, or a `timeline` for dated events, not
a markdown table in the body. A measurement that would materially improve the
evidence, but is not published in a usable form, goes in the topic's
`data-still-needed.yaml`, with a specific `measure` and a short explanation of
`why` it matters, under the `area` it belongs to. It is an explicit statement
of what the evidence cannot establish, not a place for generic research wishes.

**Every chart ends in a sources row.** One line, "Sources: Home Office, ONS and 2
more", that opens to each source's title, publisher, date, link and quote. It
lists what the chart draws and every quote its observations, Subtleties and More
text cite. A chart's `sources` list the ids of the quotes it cites, in
`quotes/` or `extra-quotes/`; a series, reading or line names its own source
the same way, `source: <id>`. Two charts resting on one passage name the same
quote file: never copy a quote. `#source-<chart>-<n>` opens the row.

**Each chart has one More**, one line until opened: the description in full, a
list of the chart's observations and Subtleties that goes straight to any of
them, its More text, and About this data.

**Graphs provide the context.** Show change over time and comparisons between
countries wherever these are meaningful. Missing comparisons need a specific,
defensible reason, documented in the chart note or an addressable Subtlety:
for example, a one-off measurement or incompatible national definitions. Country
comparison is not required for topics that cannot sensibly be sliced by country;
use the relevant groups instead. Lack of effort is not a reason. Search for data
before claiming it is unavailable, and offer the closest useful comparison with
its limits made explicit. Similarity or rarity alone does not make something
good or bad. Never substitute a related measure for the one the claim is about:
applications are not arrivals, and stocks are not flows.

**Important sub-slices belong in the opening graphs.** If a slice is central to
the argument—especially if a viewpoint cites it—show it there rather than hiding
it inside a Subtlety. Link the viewpoint pill directly to its chart. A secondary
slice may stay in Subtleties until its importance warrants promotion.

**Subtleties are observations of their chart.** They stay under `## Subtleties`,
so they can be split out later, but a reader steps through them in the observation
bar after the chart's Observations, links open them, and a viewpoint step citing
one shows its chart. So every Subtlety is attached to a chart, and it must read
properly there.

**Observations and Subtleties are scannable disclosures.** Write a short `###`
summary under `## Observations` or `## Subtleties`, followed by the detail and
citations. Both render as native expandos, collapsed by default. Their stable
finding IDs let links open, scroll to and highlight a specific item. Let summary
lines wrap on narrow screens rather than truncate meaning. Observations help
readers interpret the charts; Subtleties qualify the conclusions they can draw.

Use a consistent editorial hierarchy. The article title is the largest type.
Major section labels (Observations, Subtleties, Sources) use uppercase sans-serif,
letter spacing, a dividing rule and generous space before them. Finding headings
use sentence-case serif type, larger than body text and moderately bold. Keep
paragraphs regular weight at body size; reserve bold for short emphasis. Chart
descriptions are minor subtitles: smaller, regular-weight sans-serif in secondary
text color beneath the chart title. Chart titles use sans-serif, with smaller uppercase reading
labels and quiet source credits. Never give every heading level the same style.

The design references are [LessWrong](https://www.lesswrong.com/),
[Substack](https://substack.com/) and
[Our World in Data](https://ourworldindata.org/population-growth): borrow their
attention to reading measure, whitespace and distinct editorial/chart typography.
Check long and short charts both on their card and opened in full, on desktop
and mobile. Hierarchy must survive without relying on bold everywhere.

Long explanations of sourcing, collation, derivation and methodology belong in
an expando, normally the chart's **About this data**. This includes “derived,
not published”, denominator provenance, coverage details and calculation steps.
Keep material interpretive caveats
visible beside affected claims. The explanation of why a curve rose or fell is
reader-facing Observations, not methodology to hide.

Every body must explain what is measured and excluded, how it compares over time
and across countries, how confident to be, and what it is commonly mistaken for.

### Addressable findings and source footnotes

One chart may carry several findings. Give each a stable section ID:

```markdown
## Observations {#arrivals--observations-arrivals}

### Why arrivals fell {#arrivals--why-arrivals-fell}

The factual explanation. [1](#source-arrivals-1)

## Subtleties {#arrivals--subtleties-arrivals}
```

A card made with the chart names it as `#chart-arrivals/why-arrivals-fell`, and
the chart opens at that finding. Keep IDs when rewriting headings, and when prose becomes a figure, list
its old IDs in the figure's `replaces` (see [Figures](#figures)) so existing
links still land.

A chart has no page of its own; an old `/topics/<topic>/facts/<fact>` URL
redirects to its topic (`next.config.ts`). On the topic page,
`#<chart>--chart-<id>` opens a card's chart in full (`<id>` is the chart's id
or one of its series' readings), and `#<chart>--<observation>` opens the chart
that observation is about. Old anchors listed in `replaces`, `movedAnchors` and
`formerly` also work. Only a chart a card is made with, and the chart of quotes
(`#quotes--chart-quotes`), have an address: any other is not on the page.

Footnote-link each sourced statement or number in a chart's text where it
appears, rather than leaving readers to infer which reference supports it.
Source numbers follow the chart file's `sources`, then the series source, then
each reading's additional source, then each line's. Update footnotes if that
order changes.

---

## Sourcing

### What needs a source

The sourcing rule is about the world, not about sentences. It does not mean
every assertion anywhere needs a citation — it means every claim about the
world that a reader could reasonably challenge needs one.

**The test is world versus logic.** Ask what kind of statement it is:

- **Analytic** — logic, definitions, or arithmetic on figures already cited
  elsewhere on the page. It does not need its own source, because there is
  nothing to check beyond the reasoning itself. If the reasoning is
  arithmetic, show the derivation where you make the claim (as with the
  share-of-population reading above) so a reader can follow it rather than
  take it on trust.
- **Empirical** — a claim about the world that could be false: a number, a
  trend, a fact about what has or has not been studied, a state of affairs. If
  a reader could reasonably ask "is that actually true? what is the number?",
  it needs a real fact behind it, not a sentence that merely sounds
  reasonable.

Three worked examples, all real cases from a style pass on `uk-immigration`:

- *"A shortage at a given wage is not the same thing as a shortage."*
  Analytic — it is a definitional point about what the word "shortage" means
  once a price is specified, true by the meaning of the terms. It stands on
  its own.
- *"Everyone uses the NHS from day one, whatever they pay in."* Looks like
  background colour, but it is empirical and genuinely contestable — the
  immigration health surcharge means some new arrivals do pay in specifically
  for NHS access before using it. Needs a fact.
- *"No UK study of the effect on rents exists."* Empirical: it is a claim
  about the state of a literature, not a logical point, and literatures move
  — a claim like this goes stale the day someone publishes the study. It
  needs a source, and if no source can be found to support it as current, it
  goes.

**The failure runs in both directions.** An empirical claim phrased as though
it were common sense is exactly what this rule exists to catch — "obviously
most people who come here stay" is a claim about actual retention rates
wearing the grammar of a truism. Sounding self-evident is not the same as
being analytic; check what kind of statement it is, not how confident it
sounds.

**Why the line matters.** If every sentence needs a citation, two things go
wrong, both against the point of the sourcing rule: authors pad prose with
links that carry no real evidentiary weight just to clear the bar, or they
stop writing the connective reasoning — "and therefore", "which is not the
same as" — that makes a fact comprehensible, because writing it risks
tripping the same rule. Either way the sourcing gate stops meaning anything:
a page where everything has a citation, useful or not, teaches a reader to
stop checking them.

**Nothing should be presented as a fact without a quoted source.** Every claim
a viewpoint makes about the world cites a quote, and every chart cites at least
one, in `charts/` and `extra-charts/` alike; the build requires both.

**A quote is one file**, `quotes/<id>.yaml` or `extra-quotes/<id>.yaml`:

```yaml
quote: >-
  The Home Office prefers voluntary returns, partly because they are much cheaper. …
stance: supports
title: Deportation and returns of unauthorised migrants from the UK
url: https://migrationobservatory.ox.ac.uk/resources/briefings/returns-of-unauthorised-migrants-from-the-uk/
publisher: 'The Migration Observatory, University of Oxford'
date: '2026-03-31'
```

`quote`, `stance` (`supports` / `contests` / `complicates`), `title`, `url`,
`publisher` and `date` are required; `fileUrl`, `localFile` and `quoteUnit`
are optional, below. The quote is the load-bearing field: it is what a reader
checks the claim against without leaving the page. A quote credits its
publisher, unless someone the reader should see named said it: then it gives
the `speaker`, and optionally their `role`, the `context` it was said in, the
`question` it answers (what the list of quotes can be narrowed to), the
`position` it speaks for, and for words not in English their `lang` and a
`translation`. **Name a quote file `<publisher>-<year>-<what it says>`**: a
short slug for who said it (the publisher, or the speaker), the year of its
`date`, and three to six words saying what it says or shows — its finding, not
its opening words (`home-office-2025-sponsor-licence-revocations-doubled`).
The `title` stays the source document's own, since a reader sees and follows
it. Reuse an existing quote rather than copy one: a passage several charts or
claims rest on is one file. The schema is strict (`quoteFileSchema`).

**`url` must be a page a reader can open and see for themselves.** Never point
it at a spreadsheet, CSV, zip, Word document, raw XML or JSON, or an API
query: link the publisher's page for that data, where the table is shown or
listed, and name the table or sheet in the `title`. A PDF is fine, because it
opens in the browser. The build rejects a `url` that is a data file.

Record the data file itself in two optional fields that readers never see:
`fileUrl` is the exact file or query you read, and `localFile` is our copy.
**Never commit a data file.** [`SOURCE-FILES.md`](SOURCE-FILES.md) says where the
copies are, why they aren't in this repo, and how to add one.

**Never write a quote from memory.** Fetch the page and copy verbatim,
including the publisher's own wording and punctuation. Get the publisher and
date right — a wrong date on a citation is exactly what this project is
judged on, which is why the schema validates the date shape down to the month
range rather than accepting any string.

**Keep the source's layout.** Readers see a quote in a pop-up, and a list or a
table run into one line, or several paragraphs run into one, is hard to read.
Write the quote as a literal block (`quote: |-`) and keep its structure with
these marks, which `components/topic/quote-text.tsx` lays out: a blank line
between paragraphs, `- ` at the start of each bullet, and ` | ` between the
cells of a table's rows, its first row the header. Each paragraph, bullet or
row is one line; don't hard-wrap inside one. The marks are layout, not words:
F11 and `pnpm check:figures` ignore them, and the words must still be the
source's, in its order. A quote that is one paragraph stays one line.

**Cut around a key passage, never into it.** A reader sees a claim's source
quotes with the passage the claim rests on highlighted, so they need to see
what it is answering. Keep the whole sentence a key passage is in, and the
sentence before and after it, before you cut anything with `…`; an ellipsis
that runs straight up to the passage leaves the reader guessing at its context.
Cut whole stretches that don't bear on the claim, not the lead-in to one that does.

**Every prose figure must be sourced or reproducibly derived.**
`pnpm check:figures` checks prose numbers against source quotes and
validated `derivedFigures` calculations. A chart's figures must be in that
chart's own quotes; a viewpoint's or the topic intro's must be in the
quotes it cites (inline `#quote-` links) or the quotes of the charts its cards
show. Money in `£`, `$` or `€` and percentages written
`%`, "percent" or "per cent" are all checked, and the forms match each other
("1.4 percent" matches a quoted "1.4%", "1.0%" matches "1%"). Prose may round
a quoted figure, and is matched to it at the precision it is written to
("about 5%" matches 5.2%); a bound ("under 1%", "more than 200") matches a
quoted figure on its side of it, within a factor of ten. A range's scale
word applies to both ends ("$2–3 billion" matches a quoted "$2 billion" and
"$3 billion"). When a quote is a table of bare numbers whose unit the source
gives in a heading, set `quoteUnit: $` or `quoteUnit: '%'` on that source; the
check then reads those numbers in that unit. A quote's spelled-out small
percentage ("one percent") matches its digits, and a thousands group set with
a non-breaking space ("1 000") is one number, so keep that space when quoting.
Never spell out a figure in prose to get past the check: source it, or leave
it out. A passing check
does not establish that the citation supports the meaning, scope or causal
interpretation.

**Every chart value must be traceable too.** `pnpm check:figures` also
audits the numbers charts draw: each `series` point must be in the series
`source` quote or, for a reading with its own `source`, that reading's quote;
each `comparisons` and component-figure value — and each group value of a
grouped comparison — in the quotes of the sources it cites, by the same
numbering the footnotes use (a series source counts); or be a verified
`derivedFigures` entry in the same chart file.
Values read from a table no quote can hold go through `valuesFrom` on the
reading or comparison, naming the table ("EAVS 2024 Overview Table 1"); the
check then counts them as resting on that table. The chart-value audit is
advisory for now: it lists untraced values and exits 0, and
`pnpm check:figures --strict-values` fails on them.

**Derived figures: quote the inputs and document the calculation.**
`derivedFigures` supports `ratio-percent`, `complement-percent`, `series-mean` and
`fall-from-yearly-percent` (an `amount` over some `days`, against the same days'
share of an earlier `yearly` figure).
The audit checks the arithmetic and inputs; a derivation whose input is not in
the chart's quotes is reported as an unmatched figure (and the prose using it
is unmatched too), while a wrong result fails outright. Readers should be able to reproduce
it from the collapsed methodology explanation. For a rate per head of population,
source the denominator and explain its vintages there. Absolute counts
and population shares answer different questions; neither substitutes for the
other. Do not let lengthy collation notes crowd out the evidence.

**An honest gap beats a plausible number.** Where no official statistic
measures something readers have seen figures for, say so, cite the source that
says so, and say what the figures in circulation actually count. If no
statistic records the religion of people arriving in a country, for example,
any yearly figure a reader has seen is a census cross-tabulation or a count of
arrivals from certain countries relabelled. The absence is itself context.

---

## Charts

<a id="pick-the-form"></a>
### Pick the form by the chart's job

Decide what the chart is for before anything else, then draw it in the form
that job calls for. The `chart-form-review` skill
(`.claude/skills/chart-form-review/`) checks a set of charts against this
table and the line styles below.

| The chart's job | Draw it as | Not as |
| --- | --- | --- |
| **One measure changing over time**, at any cadence, even with only two or three dates | `series`: time runs left to right and the gaps between dates are real gaps | bars, one per date: the gaps vanish and the time order reads as a ranking |
| **Parts of a whole changing over time** (outcomes of each year's claims) | `series` with a `stacked: true` reading, in counts | one `compositionBar` row per year |
| **A few related measures over time** (two counters, two kinds of election) | lines on one `series` plot; merge the charts ([merge charts](#merge-charts)) | separate charts, or paired bars by year |
| **More than about four lines** | `smallMultiples`, or readings behind "Show as" | one plot of crossing lines |
| **Change between two dates across many items** (each country, 2019 and 2025) | `barChart` with `series` and `style: dumbbell` | a line per item |
| **Comparing or ranking items at one time** | horizontal bars (`barChart` or `comparison`), ranked by value; items with an order of their own (age bands, arrival decades, income levels) keep it, `sort: none` | a line, which implies the items lie on a continuum |
| **Two or three measures for each item, or the same question asked of each group** (both parties' support for each policy) | `barChart` with `series` and `style: dumbbell`, one row per item, so what is compared sits side by side; paired bars when each measure is a size counted from zero; `scatterPlot` when the question is whether the two go together | two charts the reader must line up by eye |
| **Parts of a whole at one time, or across groups** | `compositionBar` | a pie |
| **Estimates with uncertainty, or counters that disagree** | `estimateRange` | bars of the central figures |
| **Where something happens**, when the geography itself matters | `map`; otherwise ranked bars | a map that only decorates a ranking |
| **One to six headline numbers** with no comparison to draw | `keyFigures` | a chart with one bar |
| **Dated events with no values** | `timeline`, or `periodTimeline` for spans | prose, or a bar per event |
| **Texts, rulings or qualities** | `dataTable` | a chart |
| **A breakdown readers should explore** | `sliceExplorer` | many near-identical bar charts |

**Rows that are all dates are a time series.** The build rejects a
`comparison`, `barChart` or `compositionBar` whose every row label is a date
or a period ("2024", "March 2026", "2022-23", "Year to June 2025"). Draw it as
a `series`. Only when the dates are not points on one timeline, set
`notATimeSeries:` on the figure with the reason.

<a id="line-styles"></a>
### What a line's stroke means

A line chart uses each stroke for one thing only, and the chart says what each
one it uses means, in its key:

- **Solid** is a measured value.
- **Dotted** is a value nobody has measured yet: an estimate, a provisional
  figure (`status: estimate` or `provisional`), or a forecast (`forecast`,
  which also shades its zone). A year not yet over is `provisional`.
- **Dashed** means only that the line crosses a measurement change: the
  source, or how it measures, changed between the two points. Every dash ends
  in the change's numbered square, the same number as its marker under the
  chart. A dash never tells lines apart; lines differ by colour and by the
  shape of their markers.
- **A dot on every value** is drawn by the chart when a line has few enough
  points (30 or fewer in view) to show them apart. It shows which periods
  were measured, so a reader does not take the line between two dots for
  data. Do not fill in missing years to make a line look complete.

**A measurement change belongs to the lines it changed.** A series `breaks`
entry applies to every line unless it names some in `lines:`. Name them
whenever a line comes from another source, or another part of the source, that
did not change: a presidential-turnout series that changes source in 2017
does not dash the parliamentary line beside it. A break is a change in how
something is measured; a part year or a provisional figure is not one, and is
a point `status` instead.

<a id="chart-emphasis"></a>
### Draw what the reader should see

**Plot the quantity the claim is about.** If the point is that votes got
closer and then flipped, plot the margin, not two lines of totals. Keep the
totals as another reading.

**Draw a threshold as a line, not a row.** A limit, a target or the votes a
bill needs is a `reference` (`{value: 60, label: '60 needed to end debate'}`)
on the comparison, bar chart or series reading. It is drawn across every value
and listed in the table. A row or a second flat line for it looks like data.

**Highlight one thing, or nothing.** `highlight` turns a row strong blue and
every other row pale, so use it only for the row the chart is about. A small
group that shares one property the chart is about may be highlighted together.
If no row matters more than the others, leave it out.

**A colour means one thing everywhere.** Lines and measures take the shared
colours in order. Set `color` only when a colour has a meaning of its own:

- `blue` for US Democrats and `red` for Republicans, on every chart that
  compares them, with `grey` for everyone together.
- `grey` for a line that is there only as context, when the chart is about
  another line: other countries beside the UK. The lines an observation
  compares are never grey.

The chart names lines at their ends, and shows a legend only where the names
do not fit, or a line has a glossary term or its own range. Keep line names
short, about 20 characters, so they fit. Areas and bars are flat colour;
patterns appear only in print and high-contrast themes.

**Print each number once.** Do not set `shareTotal` on values that are already
percentages of the whole (the build rejects it).

Time series use `series`. Snapshot bars use `comparison`, with a `title`, `description`, `unit` (`count`, `percent`, `pounds`), `valueLabel`,
numbered `sources`, and `items` containing `label` and `value`. Optional `highlight`
marks the subject country; `detail` holds what a short label leaves out (see
[row labels](#row-labels)); `note` contains collapsed methodology. Values share a
zero baseline and signed values extend on the correct side of it. Label scope and
period in the visible description. Source indexes reuse the chart file's citation list.

**A chart has a short title, and a subtitle for the rest.** The title is a
few plain words a reader takes in at a glance: “US military deaths”,
“Executions per year in Iran”, “House votes to end the war”. The `subtitle`
carries the context the title is too short for: the period, which cases are
compared, and the source when the reader needs it to trust the number (“As
counted by the group Iran Human Rights (IHRNGO), 2008–2025”). Both show
wherever the chart does, previews included, so keep the subtitle to one line
on a phone, about 70 characters. Every chart and figure with a title takes a
`subtitle`.

**Every chart stands alone.** A reader can land on any chart with no context,
seeing only its title and subtitle. Together they say what is measured, where
and when. The first sentence of the `description` then says, in at most 130
characters, what the chart shows and, where the title names a programme, law,
visa route, body or term of art, what that thing is, without repeating the
subtitle. It says what is shown, not what it finds; findings belong in
observations. Everything else follows in later sentences, one click away.
Support the introduction from the chart's own sources.

<a id="context-on-the-chart"></a>
**Every chart carries its own context.** A reader who sees only one chart, as
a reader of a viewpoint step does, must not come away with a simpler story
than the topic's charts together tell. So whatever is needed to make sense of
a chart goes on that chart, not on another one:

- **Other times:** the long run, not only the years that make the point.
- **Other places:** the comparable countries or areas, per head as well as in
  total (see [Comparing across space](#comparing-across-space)).
- **Other ways of showing the same data:** a count and its rate, a total and
  its per-head figure, money and real terms. These are a series' `readings`,
  behind its "Show as" switch.
- **The other numbers it needs:** the denominator, the base rate, the size of
  the whole, or the measure that runs the other way, such as a stock beside a
  flow.

The test: if a chart could leave a reader with a conclusion that another chart
would correct, the correction belongs on this chart, as another
reading, line or comparator. Context that cannot be drawn, such as a
definition, a source's limits or an unmeasured gap, goes in the chart's
Subtleties or More.

<a id="merge-charts"></a>
**Merge charts that share a form and give each other context.** Two charts
are one chart when both hold: they are drawn the same way (two time series
over overlapping years, or two bar charts of the same items), and one is
context for the other, in any of the ways above. Merge them, in the first of
these ways that fits:

1. **Lines on one plot**, when both are in the same unit: the UK and the EU
   average, or two counters of the same thing. Two measures of growth in one
   thing, such as a total and its per-head figure, are made the same unit
   this way: the percentage change since a shared year. See
   [Show things together](#show-things-together).
2. **A reading drawn `alongside`**, against a second axis, when the units
   differ, cannot share a scale, and one plot answers one question: a count
   and its rate.
3. **Readings behind the "Show as" switch**, when seeing both at once would
   crowd the plot or mislead: more than two measures, or ones only loosely
   related.

Charts drawn in different ways stay separate even when related, such as a
time series beside a one-year ranking of countries. So does a chart that
answers a different question from the same data. Link from an observation on
one to the other instead. A merge keeps every observation and every old
address (`movedAnchors`), so no link breaks. Bar charts, tables and other
figures cannot merge this way yet: until they have the same controls, keep
them separate and say in an observation which chart supplies their context.

**Say what a chart covers, and where.** Readers assume a chart in a UK topic
is about the UK, so one about anywhere else names the place in its title or
subtitle: “Australia: asylum-seeker boat arrivals”. A chart narrower than the
topic's country names its area (“England and Wales”, “Great Britain”). The
topic's own country may stay unnamed only where nothing else could be meant;
in a chart that mixes countries, name it. Tables and timelines follow the
same rule. A title must also make sense without its neighbours, so no “the
other studies” or “the same era”, and name the subject, not the finding.

**Every number's unit is clear without a unit line.** Charts draw no
separate line naming the unit, so the reader must get it from one of three
places. The title, when it says what is counted (“US military deaths”,
“Executions per year in Iran”). The numbers themselves: “%” and “£” are printed
on them, and a line chart reading's short `tickUnit` (“kg”) is written after
every axis number (“500 kg”), except “$”, which goes before it (“$500”). Or
the subtitle, for a unit or scale the title
does not carry (“US$ billions, not adjusted for inflation”; “Percentage
points”; “Share of returned mail ballots”). `valueLabel` still says exactly
what is measured: a data panel's More shows it as “Measured: …”, and tables use
it as the column heading. Scatter plots and line charts with a
second axis name both axes (“Left: … Right: …”, or each line's unit when both
axes are on the left), and small multiples state
their scale, since a title cannot.

**Never write “k” beside a unit that already has a prefix.** Readers see one
“k” in “10k kg” and take it for 10 kg, missing the thousand. Axis numbers under
100,000 are written in full for this reason (“10,000 kg”); in prose and labels,
write the number in full or move to a bigger unit (“10 tonnes”).

<a id="row-labels"></a>
**A row label is one short title.** On a `barChart`, a `comparisons` chart or an
`estimateRange`, keep each row's `label` to about 40 characters: the plain name
of the row and nothing else (validation refuses more than 60). Period, sample
size, coverage, sub-categories and full wording go in the row's `detail` (on an
estimate, in `note`). The row then opens to show them, under the row at full
width, and the table prints them in a Detail column; previews show only the title.
Titles must stay unambiguous within their chart, in plain English, with no
unexplained abbreviations. A caveat a reader needs to read the row correctly
stays in the title ("recorded only", "statewide"), and one that matters across
the chart also goes in the `description`, since a reader may never open a row.
If a description used to say something is "in each label", make it say the row
opens to show it.

**Give a named row a subtitle only when the name needs one.** A `comparisons`
row may take a `subtitle`, drawn as a grey line under its name, which is then
bold. Use it when the name alone does not say what the row is: “Operation Iraqi
Freedom” needs “Iraq, 2003–2010”. A row that is plainly what it says (“Texas”,
“Germany”) stays a one-line label. Unlike `detail`, a subtitle always shows,
previews included, so keep it to a few words.

**A chart's thumbnail has the chart's shape.** The miniature on a viewpoint's
steps and a closed home-page row stands for the chart,
so it is drawn from the same layout: horizontal bars for a bar chart, columns
only where the chart itself is drawn as columns (a long preview), lines for a
series. A new chart kind gets a thumbnail of its own shape, never a borrowed one.

**Charts are shared product primitives, not topic-specific artwork.** Use the
existing `SeriesChart` and `ComparisonChart` data shapes, and the [figure](#figures)
kinds, for every chart. If a
new visual capability is genuinely needed, add it to the reusable chart component,
its schema and its tests so it works for every topic; do not add a topic-specific
renderer, CSS branch or inline SVG to one chart. Labels for grouped bars
belong in `groupLabel` and `allGroupsLabel`, rather than being assumed by the UI.
Linked line/legend highlighting is likewise a shared `SeriesHighlight` behavior,
available to every series chart and usable with a mouse or keyboard focus.

**Every time series has years on its x-axis.** All time-series data renders
through `SeriesChart`; it derives visible year ticks from the declared coverage
and the actual dates in the source. Do not replace that axis with undated point
positions, hide it for a compact layout, or build a one-off time chart. For a
short annual run the component labels every year; for a longer run it labels
readable interval years and always names both ends of the source range.

### Selection is part of the evidence, not decoration

**A breakdown must never feel editorially selective.** For a categorical
dimension, start from the source's complete published distribution. Show the
largest source-defined categories in descending order until the residual is no
longer the largest displayed category, then put every remaining category into a
clearly named residual such as “Other non-EU+”. This prevents “Other” from
being a larger, unexplained bucket than any category the reader can inspect.
Do not elevate a smaller category because it makes a preferred story look
stronger. If the chart genuinely needs a named smaller category (for example,
a distinct legal route), say why in the chart note and retain the residual so
the reader can see what was left out.

The denominator and the selection rule must be visible. A category included in
one displayed period cannot disappear from another merely because it later
falls in rank. Where the source itself publishes only a top-N table, name that
limit and make the residual the difference between its published total and every
named category; never imply that the named categories are exhaustive when they
are not. If the published top-N cannot shrink the residual below the largest
named category, show that limitation instead of inventing regional totals.

**Country comparisons must not be cherry-picked.** Use the complete set of
comparable countries supplied by the source dataset, using its own definitions,
year and denominator. If that set is too large for a compact bar chart, the
chart may emphasize the subject country and show its rank, but the full source
set must remain available in the chart's Table view. Never select only the
neighbours that flatter or discredit the subject. If a source offers several
legitimate comparator universes (for example, EU and OECD), state which one is
used and why before displaying any countries.

For facts about numbers, show the trend over time. It's very easy to give a
misleading picture by cherry picking dates; harder if we require always
showing a time series. In general, try to have a graph for any stat that
could reasonably vary over time. A snapshot of a number that varies says in
its More why it has no series.

**The series must span the full range the source publishes**, not a window
you chose. `coverage.from` and `coverage.to` declare that range, and
`lib/content/validate.ts` fails the build unless every line begins and ends
exactly there. Trimming to a flattering window is then impossible without
also lying about what the source publishes, which is a lie a reader can check
against the cited workbook. `immigration-against-the-long-run` runs 1964 to
2025, all 62 points, because that is where the ONS method starts.

**Comparable measures from sources with different ranges share one axis.**
Give a line its own `coverage` when its source publishes a different range
from the others — Brent daily from May 1987 beside WTI from 1986, or Amnesty's
Iran count beside IHRNGO's from 2008. That line must then run the whole of its
own range, and the series `coverage` must be exactly the union of the lines'
ranges, so the axis is never stretched past the data. The legend names the
line's range ("Brent (from May 1987)"), and the table marks the years outside
it "—". Do not split such measures into separate charts to avoid the rule.

**A dense series can focus on a short period without dropping the rest.**
Daily Brent has over 9,000 points across 39 years, so a six-month shock is a
sliver of the plot. Add `focus` with a `from` date, an optional `to` (it
defaults to `coverage.to`) and a `label` for the switch ("Last 12 months").
The chart then draws a small strip of the full range with the window
outlined, says in words which period the plot shows, and draws the window at
readable scale; a switch shows the full range instead, and the table still
holds every value. The window must lie inside the coverage and hold at least
two points of some line. Events outside it have no marker there; a line under
the chart counts them, and Full range shows them. `focus` is for reading the recent past
closely, never for hiding the rest: the coverage rule is unchanged.

**A series carries its own quoted source**, in the same shape as a chart file's
sources, because a chart is a factual assertion like any other. A reading
that rests on a different dataset — a derived denominator — carries a second
source of its own.

**Events are marked, not narrated.** The `events` array on a series takes a
period, a short label, an optional one-sentence note and the number of the
fact citation that dates it. Each event becomes a numbered marker under the
chart, on a dotted line running up through the plot at its date, and the
number opens a card with that one event. An event marks when something
happened; it does not claim the movement beside it was caused by it — that
claim, if the evidence supports one, belongs in an observation with its
source. A change in how the data was *measured* is a break, not an event.

**Name the events the point rests on.** A card's chart is a preview, which
draws no numbered markers, so a reader of the card can't see an event unless
it is named on the chart. Give the two to four events the card's heading rests
on an `onCard` name (up to 24 characters: "War begins", "US leaves deal"). A
line chart draws it at the top of the plot over a dashed line, in the card and
the full chart; a period timeline lists it under its events row. Names that
would collide are dropped, the later first, and a phone has room for fewer, so
keep them short and few. `until` turns an event into a spell (a deal in force,
a blockade), shaded from `period` to `until`. A spell stays shaded when its
name is dropped, so a reader never sees only some of them; say in the subtitle
what the shading marks.

**Definitional discontinuities are marked, not smoothed.** The `breaks` array
takes a period, a short label and a note in the source's own terms.
`immigration-against-the-long-run` marks three: LTIM replacing IPS-alone in
1991, administrative data backdated to 2012, and the June 2021 method change.
The line still runs through them; the reader is told what changed. Each break
is marked just as an event is, numbered in the same date order with its card,
in its own amber square and named "Measurement change", so it is never read
as something that happened in the world.

**Estimates and forecasts are drawn, not dropped.** When a source mixes
history with estimates, provisional values or forecasts, run the series to
the source's end and give each such point a `status`: `estimate`,
`provisional` or `forecast` (absent means measured). Estimates and provisional
values are dotted with hollow markers; forecasts sit in a shaded zone labelled
Forecast; the table adds "(est.)", "(prov.)" or "(forecast)". Forecasts must be
a line's last points, and a series with any forecast needs a `coverage.note`
naming the forecast's vintage ("EIA STEO, October 2026").

**When measurement stops, say so on the chart.** If a series ends because
nobody has measured since — not because the source ends — add
`notMeasuredSince` with a short `label` (48 characters at most), a `note` in
the source's terms, the numbered `source` that says so, and optionally `until`
(it defaults to the topic's `lastUpdated`, and may not be later). The chart
hatches the gap from the last point to `until`, writes a key line under the
plot, and adds a Method Changes entry the key line links to. It has no single
date to mark, so it is the one measurement note kept there. Events may fall
inside the band.

<a id="show-things-together"></a>
**Show things together where they read together.** Before reaching for a
switch, ask whether the reader should see both at once. A total and its
per-head figure, or a count and its rate, usually should: the point is the
gap between them, and a switch hides one while the reader looks at the other.

**Growth in one thing goes on one axis.** A total and its per-head figure are
compared by how fast each grew, and two axes cannot show that: where each line
sits depends on how its axis happens to be scaled, so the faster-growing line
can look the flatter. Instead, make the first reading the percentage change
since a year both lines cover, as `unit: percent`, with both lines on it. Its
`note` says the values are derived and how. Each measure in its own units
follows as a further reading behind the "Show as" switch, so readers can still
read the amounts. UK GDP is the example: "Growth since 1955", then "GDP per
head, £" and "Total GDP, £ billion".

**Two axes only for measures that cannot share a scale**, such as a count and
its rate. Give the first reading `alongside: <reading-id>` to draw the second
on its plot, against a second axis. Then:

- **Both axes share the gridlines**, and both start at zero when nothing goes
  below it, so neither axis can be stretched to make a crossing or a gap that
  is not in the data.
- **Each axis is in its line's colour.** An axis read by one line takes that
  line's colour, and hovering the line lights up its axis.
- **Every line on the plot has its own name.** The second axis is on the right
  by default; its lines are keyed "(right axis)", and the label above the graph
  names both axes' units. With `alongsideAxis: left` it stands left of the
  first, further out, so the reader sees both scales together; the label above
  the graph then names each unit by its line, in the line's colour.
- **One plot, one view:** the reading drawn alongside is not a "Show as" choice
  of its own, and its observations are read on the plot that draws it.

Draw two readings together only when one plot answers one question: the
total against the per-head figure, not the per-head figure against something
measured in another year. More than two measures, or two that are only loosely
related, stay separate views behind the switch.

**Stacked panels for lines that share no sensible scale.** When some lines
are a hundred times others, as 440 kg of 60% uranium is beside a ten-tonne
total, one axis flattens the small lines along the bottom. Give the reading
`panels: true`: each line is drawn in a panel of its own, stacked one above
another, each with its own value axis, under one time axis and one set of
events, whose names sit once above the top panel and whose lines run down
through all of them. Lines naming the same `panel` share one, titled with
that name; a line naming none is titled with its own name. The full chart
lets the reader choose which panels to show. Panels are for parts or
companions of one measure in one unit; two units are a reading drawn
`alongside`. A panelled reading has no `reference` and no reading alongside.

**Several readings, one chart, a "Show as" switch.** A `series` carries one
or more `readings`: the same data counted in people and as a share of the
population, in money and in real terms, as a number and as a rate. A raw
count in a growing population is its own misleading framing, and a share
alone hides that the growth is mostly in the numerator, so both belong on the
chart. A series with several readings is one chart, which shows one reading
at a time under a "Show as" switch. So that the switch cannot ship the
flattering half:

- **Every reading is one click away.** The data panel draws the switch. A
  viewpoint step's chart and the home-page carousel draw the one plot they
  cite, and are clicked as a whole to open the panel, so a switch there would
  do nothing; that is one more reason to draw a reading the step needs
  `alongside` the one it cites.
- **The observations walk through every reading.** A chart's observations
  are read reading by reading, in reading order, and stepping to an
  observation shows the reading it is about. Choosing a reading moves to its
  first observation.
- **A link opens the reading it is about.** A link to an observation, or to
  `#<chart>--chart-<reading>`, opens the chart on that reading.
- **Order readings by the chart's argument, not a side's.** The first reading
  is the one the chart's first observation needs. The reading that qualifies
  it comes next, never left for a separate chart.

To merge two series into one, move the second's reading into the first,
giving it the second's `source` as the reading's own `source`. Keep its
Observations group, which is filed under the reading id and so moves with it.
Give a line that starts later its own `coverage`. Map the old chart's address
to the reading in `movedAnchors` (`chart-<old-id>: <reading-id>`), so links
to it still open that reading. A merge renumbers no sources when the second
series came straight after the first and has only its series `source`.
Otherwise renumber the footnotes, as for any change to source order.

Every reading draws the series' event and measurement-change markers, each
opening its own card, and its not-measured band, which is explained once, in
Method Changes.

A reading's `label` names it on the "Show as" switch, and is a subheading
where the readings are drawn one after another, without the switch. It never
stands in for the title: the series `title` is what says what the chart covers
and where, so a merged series' title names every reading it carries.

<a id="comparing-across-space"></a>
**Comparing across space.** Where a stat is per-country, compare to
comparable countries. Comparator choice is the cross-sectional form of date
cherry-picking, so it gets the same discipline:

- use **the source's own comparator set**, not a subset you assembled;
- give **per head as well as absolute**, since a big country is bigger at
  everything;
- show **where the subject sits in the full distribution**, not only against
  the two neighbours that make the point.

A claim line can do all three in one sentence: "the highest number on record,
but per head of population only the seventeenth-largest of the 31 countries
compared". Time and space together, and the position in the distribution
given as a rank rather than as two flattering neighbours.

**Charts follow the concrete opening finding**, ahead of the detailed context
and Subtleties.

**Narrate the major movements.** When a graph has an obvious spike, drop,
reversal, plateau or change of pace, explain what happened at each important
turning point in concise, dated Observations directly beneath the relevant graph.
Do not merely repeat its values. For migration, explain the expansion of study,
care and humanitarian routes behind the spike, then the recruitment slowdown and
restrictions behind the decline. Distinguish fewer arrivals from more departures;
the explanation can change between years even while the line keeps falling.

Source these explanations at the point of use. Separate a measured contribution
from a causal explanation, and a supported cause from a plausible hypothesis.
Check policy dates: a later restriction cannot explain an earlier turn. Note
lags and incomplete effects when relevant. Do not manufacture a story for every
small wiggle; if a major movement has no established explanation, say what is
unknown. Mark measurement changes as `breaks` so readers do not mistake them for events.

### Home-page order

The home page lists topics newest first, by `firstPublished` in `topic.md`
(`YYYY-MM-DD`), and the first row starts open. Topics published on the same day
fall back to alphabetical order of their folder names. Set `firstPublished` once,
when the topic first goes up, and leave it alone afterwards: unlike
`lastUpdated`, it does not move when the topic is revised.

### Home-page preview charts

Each topic's row on the home page opens onto a carousel of a few of its
charts, listed in `previewCharts` in `topic.md` by `chart`: the id of a chart
in `charts/` that is a series, a comparison or a graph-like figure (see below).
Each slide is one chart: for a series with several readings, add `reading` to name
the one the slide draws (default: the first). The full chart, a click away,
offers every reading behind its "Show as" switch, and holds everything a slide leaves out — a slide
is only the chart's title, its subtitle and the graph. The slide's title opens
the topic page with that chart in full over it, as a viewpoint's card does
(`#<chart>--chart-<chart>`). **Every preview chart is one a viewpoint's card is
made with**, since those are the only charts on the topic page. The
carousel is the first evidence many readers see, so choosing it is choosing
what the topic looks like — and a carousel that mostly backs one side has
failed however good it looks. Choose by these rules:

1. **The first chart shows the magnitude of the issue** — whether this is a
   big or a small problem — before anything about its nature, whichever
   viewpoint its data happens to help.
2. **Every viewpoint is represented by at least one chart that is among its
   strongest evidence.** One chart can represent several viewpoints; add no
   extra chart when one already serves.
3. **Prefer charts that also give a good overview of the topic**, even over a
   slightly stronger but narrower chart.
4. **Keep the set small** — about four.

The carousel never labels a chart as evidence for a viewpoint: a chart usually
bears on several. The build checks that every preview chart is on a card, and
the mechanical half of rule 2 — every viewpoint must cite, inline, at least
one preview chart — and leaves "strongest", magnitude and
overview to you.

**Figures in previews.** A slide can draw these figure kinds: `barChart`
(paired and dumbbell bars too, with their series key), `compositionBar`,
`estimateRange`, `scatterPlot`, `map` (and its older spellings `tileMap`
and `geoMap`), `timeline`, `periodTimeline`, `keyFigures`, `smallMultiples`
(every panel) and `sliceExplorer` — its opening cut, with the status line
that says what is shown and what is added together, and no controls. A map
is drawn in its `default` view, with no Map / Tiles switch. Each is drawn by its own
component in a compact form — the title, linked to the full figure, and the
graph: every item, area, event and period, with the key where colours or
shapes need one, but no description, Graph/Table switch, filters, method
key, notes or sources. Long figures are clamped to the slide's fixed height: over six rows become thin one-line rows, a bar chart of more than
twelve exact values becomes ranked columns (as a long comparison does), and a
timeline draws every event as a marker on its time axis, with cards for at
most three: the events the slide's claim picks out, else its major events,
else its latest. Only an estimate range is cut: with more than eight rows in
its view, it shows the rows the card's observations mark, then its first
rows, up to eight in all (every marked row, if there are more), and says
"8 of 34 shown · See all" under them; the full chart has them all. So keep a
long estimate range's rows in a meaningful order, such as largest first. Text figures — `dataTable`, `quotes` (and `quoteComparison`), `pullQuote`,
`claimCheck`, `caveatList` — have no graph, and the build rejects them. Each kind's thumbnail on a closed row is drawn from the
same layout; kinds set as type, such as `keyFigures`, thumbnail as plain rows.

### Figures

A chart file's `figure:` can be any component from the component library —
tables, key figures, timelines, maps, bars, estimate ranges, quotes, claim
checks, caveats. The examples below are written as entries of a `figures:`
list, as `lib/content/__fixtures__/figure-examples.md` holds them; in a chart
file, an entry is the `figure:` itself, without its `- ` and its `id`, which
is the file's name.

**Kinds.** Each figure has a `kind`, which decides the component it draws
(see Storybook for each one's look):

| Kind | Renders |
| --- | --- |
| `dataTable` | a sortable table, or its rows as cards with `layout`; a cell may be `{ value, sources }` to footnote it; a column may be `format: date`. Up to 15 rows show in full; a longer table shows its first 10 in its default order, then "Show all N rows". More than three columns run past the text column on a wide screen (`width: wide`, the default there; `width: text` keeps it in the column). Like every chart's Table view it never scrolls sideways: text is cut to one line, columns a phone has no room for are left out, and a row opens to show it all, so keep the first words of a cell the ones that matter |
| `keyFigures` | one to six headline numbers, each with a `period` and its own `source` (or `sources`); `qualifier: more than` for a bound |
| `timeline` | dated events in `categories`, each with its own `source` (or `sources`); a date may be a decade (`1850s`) or a circa year (`c. 1888`) |
| `periodTimeline` | spans per row, with point `events`; a period or event may cite its own `sources`. A period with no `to` runs to the axis end: the topic's `lastUpdated` unless the figure sets `to`. It reads "still in force" when the axis ends on `lastUpdated`, and "no end by <axis end>" when the data stops earlier (`to: '2017-06'`). A label goes inside its bar if it fits, else just right of it if that part of the row is free, else only in the legend, the hover-and-focus readout and the table — so keep labels short and name categories in `categories`. Spans under 18 months get month ticks. It is also the form for a collection of things that happened over time, each with a summary, optionally counted by category ([below](#past-cases)) |
| `map` | one dataset over a preset's areas, drawn both in real shapes and as tiles from one legend, with a Map / Tiles / Table switch; shaded by a number or by a category. `preset: us-states`, `europe`, `uk-regions` or `world`; `default: map` (the default) or `tiles` picks the view shown first, which is also what a reader without JavaScript sees beside the table. Optional enlarged `insets` for the real-shape view, for a single small area a reader must see at once; both views already zoom to an area when it is clicked, so a world map needs none. See "A map draws every area twice" below |
| `tileMap`, `geoMap` | older spellings of `map`, still accepted: `tileMap` with `map: us-states`, `europe-countries` or `uk-regions` is a `map` with `default: tiles`; `geoMap` with `regions: world`, `europe` or `uk-itl1` is a `map` with `default: map` (`uk-itl1` is `uk-regions`). New figures use `map` |
| `barChart` | bars in any format, dollars included: one `value` a row, or with `series` (two or more measures in the same unit) a `values` map a row, drawn as paired bars (`style: paired`, the default) or, for two or three, a `dumbbell`; never stacked; a row may carry a `detail`, and a one-`value` row the `cases` it counts: groups of `{heading, cases: [{name, text}]}`, one line a case, listed when the row is opened |
| `compositionBar` | the parts of a whole, one bar per row; a row from another counter cites its own `source` (or `sources`); the parts must add up (`unit: percent`, or a row `total`) |
| `estimateRange` | estimates with ranges; omit `high` for "at least", `low` for "at most" or an upper confidence bound quoted alone (drawn as a short dashed tail, and not called "includes no effect" unless the bound settles it), `estimate` for range only; `nullValue: null` for costs; `itemLabel` heads the row column (default "Estimate"); a row prints its name, the plot and its central estimate (or its range, if that is all there is), and opens to show the `year`, full interval, `asPublished`, `note` and sources; with a fixed `domain`, marks past it sit at the edge with an arrowhead; an `about` estimate is drawn hollow. `axis: log` spaces multiples by ratio (needs a positive `nullValue`, 1 for ratios). With `switchGroups`, the rows' `group`s become a dropdown named `groupLabel` that shows one group at a time — several comparisons on one measure in one chart — while the table lists every row; `defaultGroup` picks the first shown, and `pointLabel` renames the dot in the key. A row's `annotation` is a few words (at most 24 characters) set under its figure and after it in the table — "177th of 180", "tied worst of 38" — and stays in a compact preview, where the figure does not. `axisEnds: [Worst, Best]` names the axis's low and high ends, under them, where the direction is not obvious from the numbers |
| `sliceExplorer` | tidy `rows` × `dimensions` × `measures` that a reader breaks down, filters and splits (votes by roll call × party × position); a dimension that must never be added together — separate votes or polls — is `combinable: false`. Every row is also listed under "All N rows of the data" |
| `smallMultiples` | one small line per item (`panels`, each a `name` and `points`), on one shared scale unless `independentScales`; every panel runs across the figure's `coverage`, or its own; `highlight` marks the panel the text is about, and a panel may cite its own `source` |
| `scatterPlot` | two measures per area plotted against each other, every point labelled (`label`, one to four characters) and named; optional `groups` and `highlight` |
| `quotes` | two or more quotes answering one `question`: up to four side by side in the order written, more as a list in date order a reader can filter by category and speaker. In a topic page's data panel, a collection of quotes lists every quote on the topic, filterable by question as well (every quote listed with JavaScript off). A quote may name a `stance` from the figure's `categories` (with `categoryLabel` naming the filter), and a quote not in English gives its `lang` and a `translation`, shown beside it. `quoteComparison`, the kind's earlier name, still parses as `quotes` |
| `pullQuote` | one quote set apart |
| `claimCheck` | a well-known claim, quoted, set against the evidence, with a link to the chart that sets it out |
| `caveatList` | what the figures above do not show |

<a id="past-cases"></a>
**A collection of things that happened over time, each with a line of
summary, is a `periodTimeline`** — past cases in different countries and what
became of each, say. One row per thing: its bars are the periods (the years of
the work). The timeline shows only each row's name and bars; selecting a row
opens its `summary` (what came of it: why it stopped), then its `detail`, then
the row's `sources`. The Table view lists one line per period, and its rows
open to the same words. Only a card's preview, where nothing opens, sets the
summary under the row. Keep the rows quiet: no labels or colours the summaries
already carry, and no `events` that belong in one row's summary.
`highlight: true` sets the one row the text is about in strong type, a little
apart.

To say how often each thing happened, give each row a `category` from
`categories`: a count view then shows how many rows fall in each, every row
named, counted from the rows themselves. `countLabel` names it ("Why they
stopped"), and `defaultView: count` puts it first and in the card's preview;
the timeline is the second view. A row with no category, such as a case still
going, is listed under the counts with its summary, so the case the text is
about stays in view. Order the rows so the point shows: grouped by category,
the highlighted case last.

```yaml
countLabel: Why they stopped
defaultView: count
rows:
  - label: Libya
    category: sanctions-deal
    summary: Gave up its program in 2003, after years of sanctions and a US offer to lift them.
    detail: In December 2003 Gaddafi gave up Libya's weapons programs…
    sources: [9]
    periods:
      - {from: '1970', to: 2003-12, category: program, label: Weapons work}
  - label: Iran
    highlight: true
    summary: Never given up. Its program went on under UN sanctions from 2006 and the 2015 deal…
    sources: [12, 13]
    periods:
      - {from: '1984', category: program, label: Restarted 1984}
```

Every component figure takes `id`, `title`, a one-sentence `description` (the
visible orientation and the screen-reader text), `sources`, an optional `note`
for About this data, and an optional `valuesFrom`. The quote, claim and caveat
kinds have their own shapes; `lib/content/__fixtures__/figure-examples.md` has
a worked example of every kind.

```yaml
figures:
  - kind: comparison
    id: senate-votes
  - kind: dataTable
    id: federal-laws        # its "## Observations {#…--observations-federal-laws}" attaches here
    title: Federal voting laws and bills on registration and ID, 1965–2026
    description: The federal laws in force on registration and ID, and the main bills since 2021.
    caption: One row per law, bill or ruling
    columns:
      - { key: year, label: Year, format: text }
      - { key: measure, label: 'Law, bill or ruling', rowHeader: true }
      - { key: status, label: Status, sortable: false }
    defaultSort: { key: year, direction: ascending }
    rows:
      - year: '2025'
        measure: SAVE Act (Republican)
        status: { value: 'Passed House, 220–208, 10 Apr 2025', sources: [24] }
  - kind: section
    id: freedom-to-vote-act-provisions
```

**A `dataTable` a reader reads rather than compares is set as cards.** When a
row's cells run to sentences or quote a source (rulings, laws, studies), add
`layout: cards`, or `layout: timeline` if the rows run in order of time. Keep a
table when the reader compares a column: numbers, or short values side by side.
The row header is the card's title; `leadColumn` is its main text; `dateColumn`,
if the title does not already carry the date, is printed above the title; every
other column is a labelled line, omitted where the cell is empty. Words in
quotation marks are set apart from the summary around them, so keep a source's
words in quotation marks. Cards do not sort: a timeline's rows must be written
in order, or given a `defaultSort`.

```yaml
  - kind: dataTable
    id: holdings
    title: 'Who may set the rules: what the courts say'
    description: The main rulings, oldest first.
    caption: One card per ruling
    layout: timeline
    leadColumn: says
    dateColumn: date
    columns:
      - { key: case, label: Case, rowHeader: true }
      - { key: date, label: Date, format: text }
      - { key: says, label: What it says, sortable: false }
    rows:
      - case: Arizona v. Inter Tribal Council
        date: 17 Jun 2013
        says: { value: 'Congress''s power is "paramount"', sources: [3] }
```

**A data panel draws every figure in full**, as it does a chart: its controls,
the graph filling the space, the description and About this data folded into one
line, its Observations above the graph and its sources row at the foot. So a figure's `description` opens with the same free-standing
first sentence as a chart's.

**Sources are the chart file's own numbered citations**, exactly as for a
`comparison`: `sources: [5]` is the file's fifth citation. A figure's
source line lists its `sources` and every item-level citation (a key
figure's, an event's, a table cell's, an estimate's, a composition row's, a
quote's), deduplicated, in ascending order, each a link to the quoted
reference. Every figure but a `caveatList` needs at least one citation.

**A card shows a graph-like figure compactly.** A graph-like figure's card is
its compact [preview](#home-page-preview-charts); a card of quotes shows the
quotes it names. Its description and About this data wait in its full
version, opened over the page, with its sources row under it. Only graph-like
figures can be home-page preview charts.

**Series sources are numbered after the file's.** A chart file with N
`sources` numbers its `series`' own `source` N+1, then the series' reading
sources, then its line sources. So a `[7](#source-…-7)` link in the body, or a
series event's `source: 7`, can point at the series' own source. Adding,
removing or reordering a reading's or line's `source`, or a file source,
renumbers every citation after it: re-check them all (`pnpm check:integrity` catches a
number past the end, not one that now names a different source).

**An item may rest on several sources.** Wherever an item takes `source: 5`
— a key figure, a timeline event, a period or point event, an estimate, a
composition row, a quote, a series event — it may instead take
`sources: [5, 9]`. `source: 5` means `sources: [5]`; give one or the other,
not both. The item's footnotes list every citation (`[5] [9]`), every number
is checked against the file's sources, and `check:figures` may trace the
item's numbers to any of them. A quote citing several sources need only
appear verbatim in one of their quotes.

**A series line may name its own source.** A line from a different
publisher from the rest of its reading — a second country's statistics office
— takes `source:` with a full source object, as a reading does. It is
numbered after the series' and readings' own sources, credited in the
reading's source line, and the chart-value audit traces that line's points to
its quote as well as the reading's.

**Observations attach by id.** A chart's DOM id is `<id>--chart-<id>`, where
`<id>` is the file's name. A card names its observations, not the
chart. `## Observations {#<id>--observations-<id>}` and
`## Subtleties {#<id>--subtleties-<id>}` are stepped through in the chart's
observation bar, and `## More {#<id>--more-<id>}` is read in its More. A
series' groups name one of its readings instead (`{#<id>--observations-<reading>}`),
not the series. Any other group would be shown on no slide, so it fails
validation.

**Moved sections keep their anchors.** A `###` keeps its id wherever it goes. An
`##` anchor that no longer exists goes in the chart file's `movedAnchors`, old
anchor to the reading or chart id it now sits under, or in a figure's `replaces`
if it became that figure:

```yaml
movedAnchors:
  tanker-war: hormuz-transits
```

**Marks.** `observationMarks` in a chart file's frontmatter says what each
observation is about, by observation id. It is picked out on the chart when a
reader opens the observation in a data panel, or follows a link to it, and
everything else recedes. A chart only looks different from normal because of
something the reader did: a closed observation is just its heading, and the
whole chart stays at full strength under it.

```yaml
observationMarks:
  latest-fall: {lines: [Immigration], from: '2024', to: '2025'} # a region of some lines
  pandemic-dip: {lines: [Net migration], at: '2020'}            # a point, labelled with its value
  asylum-net-steady: {lines: [Asylum]}                          # some lines
  uk-mid-table-per-head: {rows: [United Kingdom]}               # rows of any chart below
  whole-picture: {whole: true}                                  # the entire chart; nothing recedes
```

Marks are checked against the chart: every line, period and row must be on it.
A `rows` entry names, exactly as written in the figure:

| Figure | A row is |
| --- | --- |
| `comparison`, `barChart` (paired and dumbbell too) | an item's `label` |
| `dataTable`, with or without `layout` | its row header |
| `compositionBar`, `periodTimeline` | a row's `label` |
| `estimateRange` | an estimate's `label` |
| `smallMultiples` | a panel's `name` |
| `timeline` | an event's `title` |
| `map` | an area id, picked out in both the shapes and the tiles |

Other kinds of figure cannot show marks yet, so an observation on one has no
`observationMarks` entry and only its bar shows.

**Every observation must have a mark.** Selecting an observation is how a reader
sees the data behind it, and a card opens its chart at the observation it names.
`check:integrity` fails on any observation or Subtlety with no mark, on a chart
that can show them. Use `whole` only when an observation really is about all of
its chart.

**A composition adds up.** A `compositionBar` row's parts must sum to the
row's stated `total` (optional) or, without one, to 100 when the figure has
`unit: percent` — within what rounding explains: half a unit in each part's
last published place (three parts at one decimal may miss by 0.15). Otherwise
the build fails with the row, the sum and the expected total, because a bar
is drawn from its parts and would hide a missing or double-counted part.
Bars of counts share one scale, so a bar's length is its row's total and two
bars of the same length always stand for the same amount; with
`unit: percent` every bar is a whole and drawn full length. With
`unit: percent` the labels and table print the source's percentages as
published (33.3% stays 33.3%); widths stay proportional. Without a `unit`
nothing is checked unless a row states a `total`.

**Dates are as precise as the source.** A `dataTable` column with
`format: date` holds `YYYY`, `YYYY-MM` or `YYYY-MM-DD` cells, prints them as
"2026", "Jun 2026", "12 Jun 2026", and sorts by date, a coarser date before
the finer dates inside it ("2026" heads the rows of 2026). An unquoted YAML
date in a cell stays a date. A `timeline` event the source dates only
roughly takes `date: 1850s` (a decade) or `date: c. 1888` (circa a year): it
is shown as written under its own heading, placed at the decade's start or
the year, before the exact dates it covers. A span of decades
(`1880s–1890s`) is not accepted — that is a period, so use a
`periodTimeline`.

**A number keeps the source's qualification.** Wherever a figure takes a
number — a table's numeric cell, a key figure, a bar, a composition part, a
map datum, a scatter coordinate, a central estimate — it may instead take
the number as the source qualifies it:

```yaml
value: 159                                                     # exact
value: { value: 159, qualifier: at least, asPublished: At least 159 }
value: { low: 4, high: 6, asPublished: "4–6%" }                # a published range
```

`qualifier` is one of `about`, `nearly` (approximations), `at least`, `more
than`, `over` (lower bounds) and `at most`, `fewer than`, `under` (upper
bounds). A range has `low` and `high` and no `value`, and runs upwards. In a
table the cell object is the same, with `sources` beside it if the cell has
footnotes; on a map it may keep its `label`. A key figure's older
`qualifier:` beside a bare `value` still works — give it in one place only.
A scatter coordinate takes a qualifier but not a range: a dot at a range's
midpoint would claim a figure the source never gave.

Each kind draws the qualification, never only the number:

| Kind | Bound up (`at least`, `more than`, `over`) | Bound down (`at most`, `fewer than`, `under`) | `about`, `nearly` | Range |
| --- | --- | --- | --- | --- |
| `dataTable` | the published wording; sorts by the number | same | same | "4–6", or the wording; sorts by the midpoint |
| `keyFigures` | the word before the number | same | same | "4–6%" |
| `barChart` | bar to the value, open arrowhead pointing right | arrowhead pointing left | dotted end | bar to `low`, whisker to `high` |
| `barChart` dumbbell | the dot, an open arrowhead right of it | an arrowhead left of it | dotted ring round the dot | a capsule from `low` to `high` |
| maps (numeric) | colour of the value, ▲ on the tile, stipple | ▼, stipple | stipple | colour of the midpoint, stipple |

A legend line explains each mark that appears, and only those. The
published wording (`asPublished`) is what a reader sees wherever the number
is read as text — a table cell, a readout, a map's table, a bar chart's
table view — when the value is qualified; on an exact value it is only what
`check:figures` looks for, so a fragment such as "(76%)" never replaces a
number that says the same thing. Labels set as graphics (a bar's value, a
key figure, a tile) use the short form, "at least 159".

**Two measures per row are paired, never stacked.** A `barChart` with
`series` gives each row `values` by series key — every key, `null` where the
source publishes no figure (it prints "—" and draws nothing). Paired bars
sit one under another, each from zero, with each figure at the end of its
bar; a `dumbbell` draws a ring for the first measure, a disc for the second
and a diamond for a third, joined by a line. It suits a before-and-after, or
one question asked of several groups.
When the measures' dates differ by row, a dumbbell row labels its ends by
series key (`labels: { earlier: 1958, latest: 1964 }`), shown before each
figure and in the table. A dumbbell's figures sit side by side, each after its
measure's mark; the table has one column per measure. Rows keep the order
written unless `sort: value`, which ranks by the first series. Values may be
qualified; a range in a dumbbell is a capsule from low to high.

```yaml
  - kind: barChart
    id: hours-to-count
    title: Hours to count 95% of the presidential vote, 2020 and 2024
    description: Hours after polls closed until 95% of the vote had been reported.
    valueLabel: Hours
    categoryLabel: State
    sources: [10]
    series:
      - { key: y2020, label: '2020' }
      - { key: y2024, label: '2024' }
    items:
      - { label: Arizona, values: { y2020: 73, y2024: 147 } }
      - { label: Nevada, values: { y2020: 159, y2024: 51 } }
```

**A slice explorer never adds what does not add up.** `rows` are tidy: one
per combination of dimension values, a string (or number) for every
dimension and a number for each measure. The reader picks what the bars are
(`defaultBreakdown`), may split each bar by a second dimension
(`defaultSplit`, stacked or `splitLayout: grouped`) and filters the rest;
the status line says what has been added together or averaged
(`aggregation: mean` for rates). Mark a dimension `combinable: false` when
the sum across its values is a true number that measures nothing — the yes
votes of six roll calls, the approval shares of two polls: unless the bars
are its values, the reader sees one of them at a time (`defaultFilters`
picks which, else the first), and it is never offered as a split. The
build fails on a repeated combination (it would be counted twice), a value
outside a dimension's `values`, a listed value no row has, and defaults that
name nothing or draw no bars.

```yaml
  - kind: sliceExplorer
    id: war-powers-votes
    title: Votes on resolutions to end the Iran war, by party, 2026
    description: How each party voted on each House and Senate war-powers resolution.
    sources: [6]
    dimensions:
      - { key: vote, label: Roll call, plural: roll calls, combinable: false }
      - { key: party, label: Party, plural: parties }
      - { key: position, label: Position, plural: positions, values: ['Yes', 'No'] }
    measures:
      - { key: members, label: Members voting, format: { unit: count } }
    defaultBreakdown: party
    defaultSplit: position
    rows:
      - { vote: 'House, 15 Sep 2026', party: Republican, position: 'Yes', members: 7 }
      - { vote: 'House, 15 Sep 2026', party: Republican, position: 'No', members: 203 }
```

**Small multiples are series.** A `smallMultiples` figure declares the
`coverage` its source publishes, like a series, and every panel's points run
forwards from its first period to its last — exactly across that range, so
no panel is the stretch that suits the argument. A panel whose source
publishes less gives its own `coverage` inside the figure's (and then the
figure's is the union of the panels'); its `coverage.note` is shown in About
this data beside its name. Panels share one y-scale: set
`independentScales: true` only when the text is about shape, not size, and
say so in `description`.

```yaml
  - kind: smallMultiples
    id: chokepoint-traffic
    title: Ships a day through each PortWatch chokepoint, 2025–2026
    description: Monthly means of daily ship counts, all on one scale.
    valueLabel: Ships a day, monthly average
    periodLabel: Month
    format: { unit: number, decimals: 0 }
    sources: [25]
    coverage: { from: '2025-01', to: '2026-09', note: Our monthly means of PortWatch's daily counts. }
    panels:
      - name: Strait of Hormuz
        highlight: true
        points: [{ period: '2025-01', value: 103 }, …, { period: '2026-09', value: 4 }]
```

**Old links survive a conversion.** When a figure replaces prose that had
its own anchors — a bulleted list headed `### The laws {#<chart>--laws-list}`
turned into a `dataTable` — list them in the figure's `replaces`:

```yaml
  - kind: dataTable
    id: federal-laws
    replaces: [laws-list]     # #chart-<chart>/laws-list now lands on this table
```

Each becomes an empty anchor just before the figure, so links written as
`#chart-<chart>/laws-list` scroll to the figure and highlight it, and the
validator accepts them as link targets. Remove the heading from the body:
an anchor may not be both replaced and still in the body, name a chart
(`chart-<id>`), or be replaced by two figures.

**Numbers stay traceable.** `asPublished` on a value gives the figure in the
source's own words ("more than 7,200", "8.8%"); `check:figures` looks for that
text in the quote instead of the number. A range without its own wording
must have both ends quoted. `valuesFrom` on a figure — and on a
series reading or a comparison — names the published table its values are read
from when no quote can hold them all ("EAVS 2024 Overview Table 1"); it is
shown in About this data, for series and comparisons as for component figures.
A series line's own `coverage.note` is shown there too, beside the line's name.

**A claim check links to the evidence.** `evidence: { fact, section, label }`
names a chart in `charts/` (in the `fact` field) and, optionally, where on it to
land. `section` may name what an inline `#chart-<chart>/<section>` citation
may: `chart-<id>` for the chart or one of its series' readings, or the id of
any body heading written `{#<chart>--<id>}` (`### Why arrivals fell
{#arrivals--why-arrivals-fell}` is `section: why-arrivals-fell`).

**Quotes are verbatim.** A quote file's `quote` is the source's words, copied.
A `claimCheck` claim must appear in a cited source's `quote`. Mark an
omission with "…"; each fragment between omissions is checked on its own,
ignoring case, curly quotes and spacing. A quote not in English is checked
in its own language; its `translation` is our words (or a named
translator's — say whose in it), audited as prose, and never set in
quotation marks.

**Quotes live in quote files, not in charts.** A chart file holds no `quotes`
figure: the topic's one chart of quotes is made from `quotes/`, with each
quote's `speaker`, `question` and `position` as its filters, and a card names
the quotes it shows. The `quotes` and `pullQuote` kinds remain for the
component library and its fixtures.

**A map shows a number or a category, never both.** A numeric map gives
`data` (area id → number, or `{ value, asPublished }`) and `valueLabel`, with
optional `format`, `scale`, `steps`, `domain` or `breaks`. A categorical map
shows a rule or status per area — the ID rule each state enforces — without
coding it as a number, which would imply a false order:

```yaml
  - kind: map
    id: voter-id-rules
    title: ID asked of voters at the polls, by state, 2026
    description: The rule each state enforces when a voter arrives at the polls.
    preset: us-states
    default: tiles           # open on the tiles; `map` (the default) opens on real shapes
    areaLabel: State
    categoryLabel: ID asked of voters at the polls
    sources: [2]
    categories:              # two to six, in legend order
      - { id: strict-photo, label: Strict photo ID, mark: SP }   # mark: 1–3 characters shown in the key and the table; tiles print names, their tint says the category
      - { id: none, label: No document requested, mark: "—" }
    areas:                   # area id → category, or { category, note }
      AR: { category: strict-photo, note: A free voter ID card is issued on request }
      GA: strict-photo
      CA: none
```

Category ids and marks are unique, and every area names one of the
`categories`. Fills follow the list order, and each tile prints its category's mark, so put the category the
figure is about first. A large remainder that is not the point of the figure
("Not on the list", 38 states) takes `quiet: true`: a plain neutral fill, so it
recedes instead of taking a strong colour. A map has at most one.

**A map draws every area twice.** Each preset is a set of areas with a tile
and a shape apiece, and both views draw all of them, so a reader can always
point at a small one:

| `preset` | Areas (ids) | Real-shape view | Tile view |
| --- | --- | --- | --- |
| `us-states` | the 50 states and DC (USPS codes), plus `PR`, `VI`, `GU`, `AS`, `MP` once the figure names one | Alaska and Hawaii moved below the 48, as usual; DC and the territories are dots | Alaska, California and Texas span several cells; the territories are a row under the states |
| `europe` | the EU27, the four EFTA states and the UK (ISO two-letter codes, `GB` for the UK, `GR` for Greece) | cropped to Europe, other countries drawn plainly as context; Liechtenstein and Malta also have dots | one tile each |
| `uk-regions` | the twelve ITL1 regions (slugs such as `london`) | ONS outlines | one tile each |
| `world` | the 197 sovereign states: UN members, Palestine, Vatican City, Kosovo, Taiwan (ISO two-letter codes) | Mercator, from Cape Horn to the Arctic islands; the 29 states too small for the outlines are dots; Greenland, Western Sahara and the other territories are drawn plainly as context, not as areas | one tile per state, sized by the country's area down to one cell, in a world-shaped grid with real gaps for the oceans and seas. Tiles print their code and a mark or ▲/▼ until zoomed in, then their value; the readout and table give it at any zoom |

Clicking an area in either view zooms to it with its neighbours in view, and
the view has zoom buttons. The table is one list with a row per area, sorted
and filtered by any of its columns.

A number the source qualifies keeps its colour in both views, gains ▲ or ▼
(on its tile, or at its centre on the shapes) and a stipple; the legend
explains each mark that appears.

**A map with gaps says why.** An area with no datum or category reads "No
data"; unexplained, a gap looks like a selection, so a map that leaves out
any area of its preset needs a `note` saying why. A world map of a dozen
countries therefore always has a note. The US territories count only once
the figure names one: a map of the 50 states and DC needs no note about
Guam, but one that gives Puerto Rico must explain the other four.

**A scatter plot's points are named and checked.** Each point has a unique
slug `id`, a short `label` printed beside it, a `name` for the readout and
table, `x` and `y`, and optionally a `group` (one of `groups`), a `note`, and
`xAsPublished`/`yAsPublished` for `check:figures`. An axis `domain`, if given,
must cover every point, and `highlight` names point ids.

---

## Viewpoints

### Names

Every viewpoint has a `name`: a few words its holders would accept, shown
wherever the viewpoint is named — its row on the topic page, the home page, a
crux column, readers' suggestions. It is often the file's id in words, but
need not be. Keep it in the viewpoint's own spirit: "Keep our word", not
"Pro-migrant".

### Summaries

A viewpoint's summary is the text before its first `###` heading, shown under
its name. It is a one-line proposition someone would actually say, not a
keyword label. "Open and welcoming" is a label. "Immigration makes Britain
better off, and we should welcome it" is a claim.

**The set should match what people actually argue**, not an analyst's
taxonomy of why they argue it. The question is not "what are the possible
positions in this space" but "what does someone say, at length, when they are
making this case". If no real person would say the summary out loud, the
viewpoint is a category rather than a view.

### The bar

Fairness is not the bar. A partisan reading their own viewpoint should find
it **better argued than the version they would have written themselves** —
resting on firmer facts than the ones they had to hand, reaching for the
strongest available support rather than the most familiar. Reading the other
viewpoints, they should find them recognisable rather than caricatured.

Where a viewpoint reads as less strident than its holder would put it, that
must trace to something they would concede on reflection: it declines to lean
on a claim they thought was established but which turns out to be contested
or unsupported, or it grants a well-supported fact that cuts against them and
which they cannot honestly deny. Toning down for comfort is not one of the
permitted reasons.

**The test is a reader with no view.** Reading any one viewpoint, they should
think it plainly right and backed by data. Reading the next, they should think
the same, and so learn that every side has a strong case.

**A balanced, inoffensive viewpoint is a failure.** Each must have real
argumentative force. If every viewpoint on the page sounds equally reasonable
and equally mild, nothing has been steelmanned; the page has just been
sanded.

### Ask for what real people want

**A viewpoint argues for what its real holders argue for, with a better case
than they usually make.** The evidence can be stronger, the reasoning tighter
and the claims easier to defend. What it asks for stays theirs. A position
nobody holds is not a steelman, however easy it is to defend.

- **Match what a real share of supporters want.** They won't all want the same
  thing, so pick a version that a good number of them ask for, not a blend that
  none of them would sign.
- **The freedom is in the facts and sources.** The argument may differ from the
  one supporters usually make, where that makes it stronger and easier to defend.
- **Never claim more than we can back up** at the confidence the text states. If
  the usual argument can't be backed up, find a better one for the same request.
- **Go with what real supporters want, by default.** That covers what they ask
  for and the core moral reason they give. If nobody asks for something, the
  viewpoint doesn't either, however sensible it sounds.
- **Moderate only when it is clearly needed,** because the facts cut hard against
  the usual position, never because the other side finds it wrong or immoral.
  Then take a position that real, more moderate supporters hold. Go beyond that
  only when the editor asks for it.
- **The editor approves every such change,** and it is recorded in
  `approvedDeviations`, in the editor's words. If the usual position has a cost,
  first try conceding it briefly and saying why it is worth paying.
- **Stay on this topic.** A viewpoint talks only about what its topic covers,
  even if a bill it backs goes further or its supporters want other things too.
  Back the part that belongs here: "Congress should pass the SAVE America Act's
  rules on citizenship and ID", not its limits on mail voting, which have their
  own topic.
- **Stay on the core point.** Within the topic, leave out related opinions that
  the same people hold. A viewpoint about stopping an Iranian bomb doesn't need
  its supporters' views on shipping. A crux may be broader.
- **Don't make another viewpoint's case.** Some overlap is fine, but a card
  that largely repeats another viewpoint's argument (Iran's plots abroad in a
  case about how Iran treats its own people, when the case against an Iranian
  bomb already makes it) usually means the viewpoint has drifted off its own
  point, or that the viewpoints are not cleanly divided. Cut the card, or raise
  the overlap with the editor if it seems to be in the division itself.

The links file records this in `position`: what the viewpoint asks for, two or
three real holders with their own words, and any departure the editor has
approved.

```yaml
position:
  asks: "<what its last card asks for, in one sentence>"
  holders:
    - who: "<a named person or group, with their role and where they said it>"
      name: "<their name alone, for the line under the summary>"
      date: "2026-04-20"
      url: "https://…"
      words: "<their exact words on what they want done>"
      differs: "<how their view differs from the viewpoint's, if it does>" # optional
  approvedDeviations: # only where the editor has approved one
    - date: "2026-05-14"
      differs: "<how the text departs from its holders, or from a rule here>"
      approved: "<what the editor said>"
  textHash: "…" # set by pnpm stamp:viewpoint <topic>/<viewpoint> --position
```

Readers see the holders. A "Held by" line under the summary names the first
two (each name once) and counts the rest, and opens each holder's words, with
how their view differs and a link to where they said it. So list the holders
best known to readers first, and give every holder whose view differs a
`differs` note rather than burying it in `who`.

`check:integrity` fails when the summary or last card changes until someone has
compared it with the holders' words again. Only the editor can approve a
departure, and an agent records one only after the editor has.

### Lead with the data

A viewpoint is read as a slideshow of cards, one per section, each making one
point of the argument with the evidence for it. A card is three things:

- **The heading: the point.** One sentence making one point of the argument,
  in about twelve words and never over fifteen ([Write an argument someone can follow](#write-an-argument-someone-can-follow)).
- **The text: short paragraphs, and bullets where the points are parallel.**
  About 40 to 120 words that complete the step: open with the point, give the
  data it rests on, as pills, say what it shows for the argument, and make any
  concession the point needs to be fair. **No paragraph or bullet runs past
  about four lines (60 words)**; split a long one, or turn its parallel points
  into bullets. Use bullets for parallel items (several studies, places,
  groups or costs), each opening with a short bold summary where that helps
  (`- **Trust makes regions richer.** In Europe, …`), or with its own opening
  words in bold. Use short paragraphs for a chain of reasoning, where each
  step leans on the last. The text sits under the heading, and nothing is
  hidden behind it. **The argument must hold together**: keep every premise
  the step's conclusion needs, even if the text runs longer. "Iran had enough
  uranium for a bomb" proves nothing without "enriching uranium is the hard
  part of making one". Brevity gives way to a complete argument, never the
  other way round.
- **One visual: a graph, or quotes.** The links file names it
  (`visual.cite`). It fills the rest of the card.

That combination is the whole card: a reader who reads the headings and text,
card after card, gets the whole argument, and sees on each card the data that
backs it. **A card's text and visual argue its heading and nothing else.** A
sentence that argues the next step belongs in that step, or is cut. What a doubting reader needs goes in the text, briefly, and the rest
goes. The quotes behind each claim's footnote marker, and the whole list of
quotes they lead to, are the way on to more.
`check:integrity` fails on a paragraph or bullet over 60 words, the summary's
included (rule M5), and warns on a card with a visual over 120 words. Over that, the card usually makes two points
(split it) or repeats figures its visual shows (cut them); do not get under
the limit by dropping a premise or a concession. A card of text, with no
visual, such as the conclusion, may run longer, in a few short paragraphs.

**Choose the visual first.** For each step, pick the graph that shows the
step's claim on its face, then write the text around it. A reader who sees
only the heading and the visual should be mostly convinced, and curious
enough to open the visual. **The visual must show the heading's own claim.**
A chart on a related point fails, however good it is; so does one that shows
only half of a two-part heading. A graph is the
default, named by the observation that shows the point
(`#chart-<id>/<observation>`). Quotes are for a point that rests on what people
with standing have said, such as a government's own statement: the card names
the quotes it shows (`#quote-<id>,…`), and every quote on the topic opens from
it as one list a reader can narrow to one question. If no chart, in `charts/` or
`extra-charts/`, shows the claim, that is a gap to raise at stage 5, or a sign
the step is not a data claim.

**A table is never a card's visual.** A table, a timeline set as type or a
passage of text reads as more text, which the card already gives. A card with
no visual is a card of text, which is right for a value, a legal reading or the
conclusion, and should otherwise be rare. Name the visual that shows the point
the text makes: "The economy grew, but people did not get richer" is shown by
GDP per head, not total GDP, or the reader sees total GDP rising beside a claim
about people's incomes.

**One visual, one card.** Two cards may not show the same graph or collection
of quotes: the reader would be shown the same evidence twice as if it were new.
Two points that need the same graph are one point; merge them.
`check:integrity` fails on a repeat (rule M4).

**Evidence that is not a number still gets a visual.** A court ruling or a law
is shown as a `dataTable`, `timeline` or `periodTimeline` figure, with its
observations attached by id; a statement is a quote, shown on a card of quotes.
A step that rests on a table or a timeline is a card of text. Do not leave such
a record as a table in the body: there it has no place in the walkthrough.

**Everything a viewpoint says must be true.** A steelman makes its case only
from true statements, and each is one of three things:

- a fact, backed by evidence it cites;
- a value judgment, stated as one ("Britain has an obligation to people in
  danger");
- what follows from what it cites, including a conditional ("if limits inside
  the Convention would fail, leaving is the way to make them hold").

Where a fact is contested, a viewpoint may rest on a citable source it can
defend as trustworthy, named in the claim ("the Home Office says"). The dispute
is then about how far to trust that source, or what the real answer is, and
belongs in a crux. In practice:

- **Nothing unsourced.** No claim about cause, motive or what people know
  without a source that shows it. A pattern that fits a cause is not evidence
  of the cause: if the chart says its data "is not a test of cause", the
  viewpoint cannot claim one.
- **A surprising claim needs a second source.** If a claim would surprise an
  informed reader and rests on one weak source, such as a radio script or an
  advocacy group's summary, find a second source that reached it independently.
  If none turns up, or better sources disagree, cut the claim. "The House
  passed a bill banning all-mail voting" rested on one radio script, and
  better sources contradicted it.
- **No predictions or comparisons the evidence does not make.** Say what has
  happened, or state the conditional.
- **Headings and lines are claims too.** The rule covers every sentence, not
  only the pills. A claim the card's own visual shows is backed by it, and
  needs no pill of its own
  ([Citations](#citations)).

**Show the whole range, and claim only what it shows.** A chart shows every
period its data covers; never cut a range to the years that fit a claim. A
claim that holds for only part of the range says which part and what the rest
shows ("over half up to 2013, under a third every year since 2015"). If the
whole range does not support it, the claim goes. A chart of an event's effect
runs long enough to show what normal looked like before it, with the causes
marked; where trackers disagree, draw each as its own line.

**Every link is backed by the quotes it opens.** A reader sees the claim, the
card's graph and the quotes behind its footnote marker, and nothing else of
ours. So a citation passes only if the quotes it names say it: every part of
the claim, for the same place, period and measure, with matching numbers. Say
which measure: "refused or withdrawn" is not "refused". The card's chart shows
the card's point on its face, in the part its named observations pick out:
the plotted values, a row's text or an event. Text in the observation's
explanation does not count, nor does the chart's title.

If no quote says the claim, find the source that does and add its passage as a
quote; if none does, say what the evidence does show. Argument is not linked.
`check:integrity` fails on a citation of a chart, or of a quote not in
`quotes/`, and `check:figures` on a figure the cited quotes do not state. Neither
can judge whether a quote says what the claim says: read each footnote on the
page.

**Leave definitions to the chart.** Do not stop the argument to define a term
the chart draws. Give the chart's line a `glossary` entry instead, and its
legend opens the definition:

```yaml
lines:
  - name: Net migration
    glossary: net-migration
```

The entry must exist in `lib/content/glossary.ts`, or the build fails.

### Write an argument someone can follow

A viewpoint is a short persuasive argument in plain English. Its job is to make
the opening proposition compelling. The charts hold the detailed evidence;
the viewpoint explains why that evidence gives someone a reason to act.

**A viewpoint is a tree: a summary, then a sequence of headed sections whose
headings add up to it.** The summary states the belief or choice being
defended, in one sentence. Then give usually four to six sections, each headed with an `###` heading. Each
heading is one simple claim in the argument, stated as a sentence the holder would say
— "Iran had brought itself within reach of a bomb", not "The nuclear
programme". Read in order without the text beneath them, the headings should
make the whole case: someone who accepted every heading should accept the
summary. A reader skimming the headings gets the argument; a reader who doubts
one reads the section beneath it.

**One simple point per heading.** Aim for about twelve words. A heading that
joins two claims with ", and", ", but" or ", so" usually needs only one of
them: "Driver's license records aren't reliable proof of citizenship". Put the
other in the text, or in a card of its own. Never put a rival's point in the
heading and leave the text to answer it.

**Test each heading: could it be a chart's title?** "Australia's boat arrivals
fell to almost none once boats were turned back" could; it reports a finding.
The heading says what the finding shows for this argument: "Australia's boats
stopped once it began turning them back". A heading that only reports data
belongs on the chart as an observation; in the viewpoint, the visual under it
carries the data. The last heading is the conclusion, and reads as one:
"So Britain should …".

**Complete the chain, and test every link.** The headings must cover, in
order: what is happening, and why it is bad (or good and under threat); what
causes it, where the remedy depends on the cause; and why the remedy would
work, better than the obvious alternatives. A remedy that needs another side
to agree, such as a deal, says what it offers them and why they would accept
it. Showing only that a remedy is possible or lawful, without first showing
the problem it solves, leaves out the first link. Then put each link to the
objection a doubting reader would raise first, and answer it in that step:

- **Measure the whole problem.** A claim that a measure reduced a problem must
  show the problem's total fell, not only one channel of it, which may simply
  have moved to another.
- **Show how a result was reached.** A measure can hit its target in a way
  that defeats the point; say which way it was reached.
- **Account for the obvious causes.** A claim that one thing drove a change
  must reckon with the causes a reader will think of first.
- **Read the latest data.** If recent figures move against a step, say what
  they show and why the step still holds.

```markdown
A regime with Iran's record could not be allowed the one weapon that would put
it beyond punishment. …

### Iran had brought itself within reach of a bomb

Iran is [the only state without nuclear weapons enriching uranium to 60%](#quote-…), …

### Iran had not earned the benefit of the doubt
…
```

Under each heading, write the text, as
[Lead with the data](#lead-with-the-data) describes: short paragraphs, and
bullets only for parallel points. The text completes the step, names the data behind it and says
why it matters. Deal with the strongest relevant difficulty in the
section it bears on, rather than collecting objections at the end. The last
section states the policy or judgment the earlier sections support, and its
heading says what that is. A sequence of unrelated true headings is not an
argument, however good its citations.

**Write so a middle-school reader can follow every sentence.** Many readers
find long or complicated sentences hard, and a viewpoint that loses them has
failed however good its argument. In practice:

- **One idea per sentence.** Aim for about 10–20 words, and split anything
  over about 25. Prefer two sentences to one joined by "and", "which" or a
  dash. But link them: a run of clipped sentences is as hard to follow as one
  long one ([Prose style](#prose-style)).
- **Say who did what.** "Iran has attacked its enemies for decades", not "a
  regime with Iran's record". Avoid nouns standing in for actions or
  histories ("its record", "the capability", "leverage").
- **Everyday words.** "Overthrow", not "imposed regime change"; "rebuild",
  not "reconstitute"; "cleaned up", not "sanitised". Explain a term the
  argument needs where no chart can: "Sanctions are limits on a country's
  trade and money." A term a chart draws is defined from its legend
  ([Lead with the data](#lead-with-the-data)).
- **Name sources plainly.** A reader may not know an acronym, and some
  mislead ("ISIS" here is a nuclear-research institute). Write "a leading
  group of nuclear experts" or "experts at two US research groups" in the
  viewpoint; the chart names them in full.
- **One meaning on first reading.** A reader should never have to go back
  and choose between two readings: which word is the verb, what "it" or
  "this" refers to, whether a number is a count or a share, or who holds
  the view. If a sentence could be taken two ways, rewrite it so only the
  one you mean fits.
- **Read it aloud.** If a sentence needs a second reading, rewrite it.
- **Sound like a person, not a machine.** The voice is the editor's on
  [Messy Progress](https://messyprogress.substack.com)
  ([The voice](#the-voice)).

**Every sentence must earn its place in the argument.** Short is not enough;
each sentence should carry something the argument needs, and say it in as few
words as possible.

- **Claim first, then why.** Open a section with the sentence that makes its
  point, then give the facts that support it. "US intelligence judged Iran
  was probably less than a week from enough uranium for a bomb. That is
  because Iran had already done most of the hard work" — then the evidence.
- **Say why a fact matters.** A figure means nothing until the reader knows
  what it is measured against. Before "Iran enriches uranium to 60%", say
  what enrichment is, that it is the hardest step towards a bomb, and what
  power plants and bombs need. A stock "more than doubled" needs its period
  inside the pill: "in the seven months before the strikes".
- **Name what matters, not a stand-in for it.** "Hid the evidence", not
  "cleaned up the sites"; "worked best long before a country was close to a
  bomb", not "the things that made past strikes work". If a phrase makes the
  reader ask "meaning what?", replace it with the answer from the chart.
- **State the real stake.** Name the consequence the holder actually fears.
  The danger of an Iranian bomb is not that "no one could punish it"; it is
  that other countries would fear striking back, so Iran could attack more
  freely, and that it might one day use the bomb.
- **Answer the reader's obvious question.** If a reader would ask "is there an
  innocent reason for this?", the section should answer it, with evidence.
- **Connect each sentence to the one before.** Within a paragraph, each
  sentence should follow from the last. Split two unrelated facts into two
  sentences rather than joining them with "and".

Use familiar words and concrete consequences. Prefer “contributes more in taxes
than it receives in public spending” to “fiscally positive”. Explain the step
from evidence to conclusion: a projected tax contribution gives a reason to
welcome a worker; it does not, by itself, settle every immigration policy.
A principle supplies a value judgment, not empirical proof.

**Use numbers only when the number matters to the reasoning.** In a viewpoint,
“arrivals remain much higher than in the 1990s” will usually do more useful work
than a string of annual totals. Keep the exact measure, dates, denominators and
comparisons in the linked chart. Retain a number when a threshold, magnitude
or comparison is necessary to understand the conclusion. “Large” and “small”
are still factual claims: they need a defensible baseline and evidence.

Keep qualifications that change the meaning beside the claim: “projected”,
“among lower-paid workers”, “in England and Wales”. Move methodological detail
that does not change the argument into the chart. Never simplify a projection
into a certainty, a correlation into a cause, or one subgroup into everyone.
For legal claims, distinguish an obligation to hear a claim from an obligation
to grant protection; everyday wording must preserve the actual scope of the law.

Aim for four to six sections: a heading of up to about fifteen words and
text of about 40 to 120 words, and never over 120, so a viewpoint runs to about
300–600 words. Keep the text short so the visual stays the focus. These are editing defaults, not
quotas. Use fewer words when they suffice. Six sections
is the target, not a hard limit. Past it, headings tend to read as a list of
points rather than an argument, so first merge the claims that make the same
step. But never cut or merge away a step the argument needs to reach the
target: a seventh section is better than a missing link, such as a case that
says what is happening and not why it is bad. Use `###` headings only,
never bold mini-headings or nested levels (a bold summary opening a bullet is
not a heading). The summary should give the central
reason and direction in one or two natural sentences, at most 60 words, rather
than compressing the evidence inventory.

### Make it read as one argument

A draft can obey every rule above and still read as a list of facts with
caveats attached. These are the steps that turn such a draft into an argument a
person would make. Use them when drafting, and when asked to make a viewpoint
more readable or more persuasive.

**Each section answers the question the last one raised.** Write down, for each
section, the question a reader has in mind when they reach it: what is
happening? Why is that bad? Why does it keep happening? Can it be fixed? Has
that worked anywhere? So what should be done? A section whose question nobody
would ask at that point is in the wrong place, or does not belong. A question
with no section is a missing step. The step most often dropped is "why is that
bad?": "record numbers are arriving" is not a problem until the argument says
what harm follows.

**Open each section with its point in plain words, then give the figures.** The
first sentence says what the section will show, so the reader knows what each
number is for.

> Before: Up to 2013, over a quarter of each year's asylum claims ended with
> the person recorded as returned. Since 2015, under one in seven have.
>
> After: An asylum system only works if a refusal means leaving. In Britain it
> usually does not. Up to 2013, over a quarter of each year's asylum claims
> ended with the person recorded as returned. Since 2015 it has been under one
> in seven.

**Stop when the point is made.** A section needs no closing line. Add one only
where the reader would not see what the evidence shows, and then say it as an
ordinary sentence: "So removing people is much harder than refusing them." If it
would fit on a placard, it is a slogan; cut it
([Prose style](#prose-style)).

**Tell it in order, with no missing steps.** Say what something is and why it
matters before giving its number, and tell events in the order they happened.
"Its stock more than doubled" means nothing to a reader who has not been told
what the stock is for. If a reader has to work out how one sentence leads to
the next, a sentence is missing.

**Cut the weaker fact.** A card with two strong facts is more convincing than
one with two strong facts and three weak ones. Drop a fact that needs a long
explanation, that repeats a point, that is only somebody's opinion, or that
could be squeezed in only as a clause. Two things are never cut as "weak": the
strongest evidence against the card's point, and a qualification that keeps a
sentence true. List what was cut in the card's notes, for the editor.

**Give scale by comparison.** One comparison does more than three totals:
"Small boats have brought between 29,000 and 46,000 people a year. In 2022
alone, Britain gave a safe route to six times as many people as came by boat." Cut a figure that
repeats a point the section has already made.

**No weasel words.** State what is true, plainly. If a claim turns out false,
cut it or replace it with the true claim; never soften it into something vague
that leaves the false reading open. Use one certainty word at most, an everyday
one, and match it to the evidence:

| The evidence | Write | Example |
| --- | --- | --- |
| Strong: official counts, court findings, studies that agree | no qualifier | "Turnout rose in all three states." |
| Points one way but does not settle it | "probably", "likely" | "The deal is probably a big reason the numbers stayed low." |
| Thin: one study, a disputed one, or a parallel from elsewhere | "may", "might", "could" | "A bomb could make Iran even more dangerous." |
| None: a belief the holders share | "we think" | "We think the extra votes are worth that risk." |

Hedging a well-supported claim misleads as much as overstating a weak one. Say
"one study found" where the claim rests on one study. Don't write "plausibly",
"arguably", "it is possible that" or "this case holds". Use "we think" sparingly,
only where a reader might mistake a belief for a finding; a plain statement of
value ("Every citizen should have an equal voice") needs no marker. When
checking links, check that the certainty word matches its citation: "probably"
needs evidence that points that way, not a source that only calls it possible.

**Say what we don't know, then take a position.** "Nobody knows how much
pressure goes unseen. We think the extra votes are worth that risk." Never hand
the question back with "readers must judge": a viewpoint has a view.

**Answer every caveat, or cut it.** A fact that cuts against the case, left
standing with no reply, reads as the author losing the thread. Give the reply
in the same sentence
([Concessions and an independent voice](#concessions-and-an-independent-voice)).
If the viewpoint has no honest reply, the caveat is a real weakness: say so
once, in the conclusion, with what would have to be true for the case to hold.
If it comes down to a hopeful prediction or assumption, put the doubt in a crux.
Where the assumption is core to the point, also state what the viewpoint expects
("We think Iran would take that trade, because…").
"The government plans a few hundred places at first. At that scale, 'help them
there' is only a polite way of saying no."

**Argue for the remedy; do not assume it.** A viewpoint that says a route
should reopen, or a rule should change, must say why that is right, not only
that it happened. Then check that each piece of evidence supports this
viewpoint's own claim and not a neighbouring one. Family reunion visas go to
the relatives of refugees, who need not be refugees themselves, so they cannot
carry an argument about how a refugee reaches Britain.

**Tell the causal story the dates allow.** Where the argument says why
something happened, ask what a thoughtful holder of the view would say caused
it, then check the order of events in the charts. "Boats rose because Britain
closed its safe routes" fails if the routes closed after the boats rose. The
true story is often the stronger one: asylum claims rising with wars abroad
also shows that the people making them are fleeing real danger.

**Meet the other viewpoints' best points without naming them.** List the two
or three strongest claims each rival viewpoint makes. For each, the text should
either grant it and say why the conclusion stands, or give the fact that
answers it. Against "everyone on a boat has already reached a safe country",
the reply is "few refugees can reach an island without crossing another country
first. If each had to stop in the first safe country they reached, Britain
would protect almost no one who came overland." The sentence stands alone; a reader who has seen
the other viewpoint recognises what it answers. Where there is nothing sourced
to answer with, stay silent and tell the editor, rather than assert.

**End on the conclusion.** The last section says what to do, deals honestly
with what makes it hard, and stops on the sentence the holder would want
remembered. No leftover caveats after it: each belongs in the section it bears
on.

**Rewrite from the charts, and list what has no data.** A readability pass
uses the facts the topic's charts already hold, in `charts/` and
`extra-charts/`; look them up there, and do not start new research. Where the
argument needs a premise the charts lack, write
it, keep it modest, and list it for the editor as needing research
([Research-needed citations](#research-needed-citations)). Say which listed
premises the argument would fall without.

**Then read it as its reader would.** Read the whole viewpoint aloud, start to
finish, without the charts. Someone with no view should finish it thinking the
case is plainly right and rests on data. If they would finish every viewpoint
on the page thinking that, the page has done its job.

### Survive a hostile reader

A viewpoint is a steelman, so it should be bulletproof. Picture a reader who
holds another view and reads looking for holes. Every obvious attack should
bounce off, leaving only the disagreements the cruxes name. Woolly wording
gives that reader a reason to dismiss the whole case. These rules are what
such a reader finds first. The stage 6 review
([Brief for a hostile reader](WORKFLOW.md#brief-for-a-hostile-reader)) checks
each viewpoint against them.

**Name the baseline behind every loaded word.** "Underfunded",
"underinvestment", "cheap labour" and "low pay" each claim that something is
below a standard. Say which standard: other countries, the past, or the past
adjusted for an ageing population. "Investment" must say what it covers:
public spending, infrastructure, or all of it. If no baseline shows the
shortfall, drop the word and say what the evidence does show.

**Compare fairly.** A comparison has to be fair to a reader who wants it to
fail:

- **Show every judging number against something.** A figure used to say that
  something is bad, large, rising or unusual means nothing alone. "Iran's
  government kills people who protest" is true of many governments. Show it
  against other countries, per head, and against the same country's own past,
  and let the step's claim be only what that comparison shows. Where there are
  several fair ways to measure it (formal executions, killings of protesters
  in the street, all civilians killed by the state), the card's chart shows
  them all, and the text claims only what holds across them, or says which
  measure it rests on.
- **Say why anything is left out.** An exclusion such as "not counting China"
  reads as a trick unless the text says why, and shows that the point survives
  putting the excluded case back at a fair estimate.
- **Is this country unusual?** If most comparable countries do the same
  thing, it is probably a shared, structural cause, not one country's policy
  choice. Check before blaming a national decision. The same goes for one
  state against the others.
- **Compare with the typical case.** Measure against the median or average of
  comparable countries, not one country that happens to suit the point. If
  you name one country, check it is not an outlier.
- **Is the gap big enough to matter?** A difference of a few percent may be
  noise. Say why the size of the gap matters, or leave it out.
- **Do several studies measure the same thing?** Chart every one we can find,
  with its range, and have every viewpoint that uses them give the same range:
  "between about 2 and 8 points", not the one study that suits it. If some
  measure a different group or period, say so on the chart.

**Concede the true part, and measure it.** Do not deny an effect a reader can
see for themselves. More people need more homes. Say how much of the change
each cause explains: immigration, natural growth, smaller households, people
crowding into a few places. Then argue about the response: "immigration added
to demand, and Britain did not build the homes to meet it". An argument that
claims only what is true is harder to attack than one that claims more.

**Rule out the explanation a doubter would offer.** Before using a pattern as
evidence, ask how a doubter would explain it away. "House prices doubled in
London and in the North East alike, so immigration is not the cause" fails
if prices doubled everywhere, or if people priced out of London moved north
and pushed prices up there. Use the evidence only if it survives those
explanations.

**State the premise everything rests on, early.** If the argument only works
when something is true, such as most migrants coming to work in care, make
that its own step near the start, with its evidence. Do the same for any
cause the argument relies on. Say that licences were cancelled *for abuse*,
that the skill bar fell *below A-level*, that visas were *used to claim
asylum*. Do not leave the reader to infer it.

**One conclusion. A step that argues another belongs in another viewpoint.**
Test each step: does the conclusion need it? A true and relevant point that
argues for a different conclusion, such as treating migrants fairly, inside a
viewpoint about underinvestment, goes elsewhere, or is cut. So does a point
the conclusion does not depend on, such as how long settlement takes, in a
viewpoint about whom to admit.

**The facts in a viewpoint must agree, and must help it.** Every factual claim
in a viewpoint should read as compatible with every other, across cards as well
as within one: "at least 7,000 killed" on one card and "35 executed" on the
next look contradictory unless the text says the first is people shot in the
street and the second people hanged after trials. Where there are several
measures of one thing (two groups' counts, a government's figure and a rights
group's), one chart shows them together and one card states them, rather than
each turning up in a different place. Read each step's facts
together. Two facts that seem to contradict each other ("spends more than
average" and "spends less than others") must be reconciled in the text. A fact
that undercuts the step ("spending kept pace") must be answered or cut. Where
a figure could mean two things, say which: did care vacancies stay low
because more British workers took the jobs, or because fewer people work in
care?

**The remedy must survive the step's own evidence.** Do not propose a fix the
evidence argues against: "raise pay" does not follow from the lowest vacancy
rate in ten years. Nor is a fix that would apply to any problem enough:
raising pay everywhere only raises prices. Say why this remedy fits this
problem.

#### The remedy answers the first practical question

If a doubter would ask "but how?" or "then what?", the conclusion answers, as
long as its holders have an answer. "Speed up returns" needs a word on how.
"Don't remove voters who stay silent" needs a word on what happens to them.
Look up what holders say; don't make up an answer for them.

If holders leave it vague, or simply expect it to work out, the text can too.
Say what they expect ("we think Iran would agree"), and put the doubt in a
crux. Leave out detail that belongs to another topic: a case about immigration
can say "build more homes" without saying how.

**A concession goes in the text.** Readers see the text and its sources, not
the links file's notes. If a fair reader who learned of a weakness would feel
misled about the card's main point, answer it in the text or narrow the claim.
Smaller limits stay in the notes: a card that lists every caveat is hard to
read and makes no point.

**Words must not change what is measured.** "Lets in fewer skilled workers"
and "lets in workers of lower average skill" are different claims. Use the
one the data supports.

### Concessions and an independent voice

**A step argues its own point.** Someone who read a step without its heading
should be able to say what the heading was. So:

- **Open with the point,** and the best evidence for it, never with the case
  against it.
- **Concede what readers will already have in mind.** Concede a fact when it is
  well known, often cited against this very point, and would make the point look
  weak or ignorant if left out. A step on arrest rates by race has to
  acknowledge differences in crime rates. "Iran was close to a bomb" has to
  acknowledge that US intelligence judged it wasn't building one.
- **Leave out the other side's separate arguments.** An objection to something
  the step isn't arguing belongs in a crux or a rival viewpoint. A step on the
  danger of an Iranian bomb needn't mention that Congress never voted for the
  war. When in doubt, be brief and leave the disagreement to a crux.
- **Concede briefly.** Usually a sentence or two: say that the contrary fact is
  real, then give a reason why it isn't enough to change the point.
- **End on the point,** not on a doubt.
- **The conclusion follows the same rule.** It argues for the remedy. Name the
  real costs that its supporters accept, in a sentence or two, and say what
  outweighs them. Leaving them out looks evasive; setting them out in detail is
  the rival viewpoints' job.

**When in doubt, choose the simpler text.** It has to pass two tests, and beyond
them detail is a cost:

1. Everything it says is true, or qualified as far as the evidence needs
   ("probably", "may").
2. Any obvious counter-argument that a reader from another side will likely know
   is mentioned briefly, with a reasonable reason why it doesn't defeat the
   point.

Cutting concessions is not a license to mislead. Everything the step says must
still be true, backed by its evidence, and what holders of the view really
argue. Keep any fact without which a fair reader would feel misled about the
step's main point. If the point can't stand beside that fact, change the point
rather than pile up caveats under it.

"US intelligence judged that Iran wasn't building a bomb" once opened with how
close Iran was to having bomb-grade uranium, and spent most of its words on
reasons to worry. It now opens with the intelligence judgment and what UN
inspectors found, concedes in one paragraph how close Iran was, and ends on why
there was still time to negotiate.

**Could this be published standalone, elsewhere, unchanged?** Do not mention
other viewpoints, the site, the data presentation or the act of steelmanning.
Delete phrases such as “this argument must concede”, “the evidence should be
stated honestly”, “neither side should claim” and “the moral case should be
stated openly”. Make the case itself.

**Concede once, plainly, then say why it does not stop the argument.** A fact
that cuts against the viewpoint must never read as though it supports it. State
it in a sentence of its own, usually as "Yes, X. But Y.", with its year when the
date matters. Then give the reason it does not change the conclusion, ideally
backed by evidence:

> Yes, [US intelligence judged in 2025 that Iran was not building a
> bomb](#quote-…). But [it also warned that pressure to build one was probably
> growing](#quote-…).

rather than

> While US intelligence judged in 2025 that Iran was not building a bomb, though
> pressure to build one had probably grown, inspectors could not vouch for it.

The second packs the concession, its answer and a new point into one sentence.
Vary the opening: "Yes" on every card is a tic of its own, and "But" alone often
does the job. Keep the answer in the sentence straight after, so the concession
is never left standing alone.

Integrate a real concession where it affects the proposed choice. Explain how
the policy responds, or why the benefit is still worth the cost. For example:

> Immigration adds to housing pressure where building cannot respond.
> Welcoming more people therefore carries a responsibility to provide more
> homes and infrastructure.

Link the factual premise to its observation in the finished version. Do not
append a catalogue of every possible objection. Frontmatter is an evidence
index; its existence does not require every listed item to become a paragraph.
A concession should sharpen the decision, not dissolve the viewpoint into a
neutral summary of the evidence. The final section should follow from the reasons given.

### The voice

Viewpoints should read as if the editor wrote them. The model is his own
writing on [Messy Progress](https://messyprogress.substack.com): calm, plain and
direct, like a thoughtful friend explaining something they know well.

- **Explain, don't compress.** Write "Asylum seekers can't work for their first
  year", not "work bans apply for twelve months". Give the reader the linking
  words: "because", "so", "but", "that's down from".
- **Use contractions** where they are natural: "can't", "isn't", "doesn't".
- **Facts flat, opinions marked.** State facts without fuss, and mark a belief
  with "we think".
- **Say who did what.** "A software error registered about 6,600 people", not
  "erroneous registrations occurred".
- **Be fair to the people who disagree.** Give their reason in words they would
  accept, then answer it. Never sneer.
- **No drama.** No slogans, rhetorical questions stacked for effect, or
  exclamation marks. No dashes as punctuation, and few semicolons.
- **Use the topic's own English.** US topics use US spelling and words
  ("license", "gas", "program"); UK topics use British ones ("licence",
  "petrol", "programme"). This covers viewpoints, cruxes, charts and their
  labels. Quotes, titles of publications and names of organizations keep their
  own spelling, and so do ids.

Before and after, from the voter ID topic:

> Before: Checking records works only as well as the records. … But its licence
> office marked everyone licensed before 1996 as a citizen without seeing any,
> so at least 218,000 voters were recorded as citizens with no proof on file; by
> October 2024, two had been found to be non-citizens. … A licence record is
> only as good as the office behind it.
>
> After: Some states use driver's license records to check whether a voter is a
> citizen. Those records can be badly wrong. … But the office marked everyone
> licensed before 1996 as a citizen without checking. At least 218,000 voters
> ended up recorded as citizens with no proof on file. By October 2024, two of
> them had been found to be non-citizens.

The aim is that someone who holds the view thinks "yes, that's what I think, put
better than I've seen it put". Someone who doesn't should see why a sensible
person would think it. Both should finish a little less certain, because the
evidence is less one-sided than they expected.

### A repeatable writing workflow

Use this sequence when asked to create or improve viewpoints on any topic:

1. **Define the real disagreement.** Identify propositions people would actually
   defend. Give each a distinct central reason, not merely different adjectives
   for the same conclusion. Check that summaries do not promise an unsupported
   historical or causal claim.
2. **Sketch the argument as headings.** For each proposition, write the four
   to six claims that together establish it: central value → factual premises
   → why those premises matter → strongest relevant cost or objection →
   response → conclusion. Each claim becomes a section heading. Read the
   headings alone: do they add up to the summary? Name the values that actually
   do work. Do not force every value into every essay.
3. **Draft for reading.** Under each heading, write a short prose paragraph or
   two using the best available evidence, with qualitative factual phrases
   where exact numbers add little. Read it without the links: does it still
   make a coherent, persuasive case? Remove any section whose deletion makes no
   difference to the conclusion.
4. **Revise for force and honesty.** Check that each section supports its
   heading, each heading supports the summary, and concessions lead somewhere.
   Read aloud for jargon, cumbersome sentences, repeated caveats and statistics
   that interrupt the thought. Revise the summary after the body.
5. **Audit the evidence.** Inventory every empirical premise, including those
   in the summary. Map each to a specific **Observation** of a neutral
   chart, or mark it `#needed` for the research queue. Check each
   observation against real, credible sources.
   Prefer official statistics, primary research and authoritative legal texts
   as appropriate. Check scope, date, comparison and uncertainty. A plausible
   phrase or a resolving link is not proof of support. Expand the shared chart,
   narrow the claim or remove it when support is missing; never invent support
   to preserve a pleasing argument.
6. **Wire and review.** Link factual phrases to those observations. Align
   frontmatter, preserving permanent IDs. Check rendered reading flow and that
   each link highlights the intended observation. Run the content checks, then
   reread the essay as prose.

**An explicitly requested argument-first pass may stop before the full evidence
audit.** Keep useful existing links and mark unresolved empirical premises with
`#needed`; do not present them as verified. Avoid adding speculative facts just
to make an argument sound stronger. The later audit is required before calling a
new topic fully sourced. It must preserve readable prose rather than turn the
essay back into a string of source notes.

The finished evidence chain is: **viewpoint claim → chart Observation → credible
source or dataset**. An empirical argument needs an observation that actually
states its premise. A missing observation is work to finish on the chart, not
permission to bury the
premise in a chart or leave it supported only by an external link.

### A viewpoint's text and its links

A viewpoint is two files beside each other in `viewpoints/`:

- **`<id>.md` is the text**, and the editor's: frontmatter of `name` alone,
  then the summary and one `###` section per card, as plain prose with no
  links in it. While the text is an agent's draft
  its frontmatter has `draft: ai`, and the topic page labels it "AI draft".
  The editor takes a viewpoint over by rewriting the text and deleting that
  line. **Any agent edit to the text, however small, puts `draft: ai` back.**
- **`<id>.links.yaml` is the agent's**: `position`, what the viewpoint asks for
  and who really wants it
  ([Ask for what real people want](#ask-for-what-real-people-want)); for each card (matched by its
  heading), the citations, each a phrase of the text and the quotes it links
  to; each card's `visual`, the graph or quotes it is made with
  (`#chart-<id>/<observation>` or `#quote-<id>,…`), with its `kind` and
  `title`; and a
  `verification`, for the summary and each card, recording whether the agent
  has checked that passage's claims against what they cite, against a hash of
  the text it checked, with `notes` to the editor. The summary has no
  citations: it is shown in the row's head, which a reader clicks to open, so
  the cards cite what it claims and its check records that they do. The
  format is in `lib/content/viewpoint-links.ts`.

**The editor can direct a card's visual from the text file**, in a `vis` block
of as many lines as needed:

````markdown
```vis
Show what followed each kind of ending: outside force, coups, elections.
```
````

It is optional, and never shown on the page or counted as part of the text.
The agent makes the card's visual show what the block asks for, or tells the
editor why it can't, and leaves the block where it is. A figure in it is
checked like any other before it goes on a chart. `pnpm show:card` prints it
with the card.

The loader joins the two, so the rest of this guide's "pills" and "links" are
the citations in the links file, shown on the page as before. A citation whose
phrase the text no longer contains renders as plain prose, and an edited
passage is no longer verified; `pnpm check:integrity` fails on both, so nothing
is published that has not been cited and checked as it now reads. A link typed
into the text file is an error too: citations go in the links file.

### Citations

There are no `citesFacts`, `acknowledges` or `setsAside` lists. The citations
themselves show what the argument builds on, concedes or sets aside. A citation
is a phrase, the quotes that back it, and the words of each that do:

```yaml
citations:
  - phrase: a hotel place cost between £127 and £148 per person per night
    quotes:
      - id: national-audit-office-2025-hotel-cost-per-night
        highlight: "between £127 and £148 per person per night"
  - phrase: three states ended their extra days for late ballots in 2025
    href: "#chart-deadlines-for-mail-ballots-to-arrive/<observation>"
```

- **`highlight` is the quote's own words**, copied from its file: a string, or
  a list when the claim rests on several passages. `…` stands for words left
  out between two parts. For a table, highlight the row the claim reads, as
  written (`United Kingdom | 49 | 13 | 1 | 63`).
- **Every figure the phrase states must be in its highlights**, though it may
  be rounded for readability: "about 5%" for a quoted 5.2%, "46,000" for
  45,755, "under 1%" for 0.65%. Readability matters more than the last
  digit, but the rounding must not change the point. The highlights must say
  what the phrase says: its place, period, measure and scope. If no quote does, change the claim to what the evidence says, or find
  the quote that says it; never leave a claim the highlights do not back.
- **A card of quotes shows the same words picked out**, and cuts a quote
  longer than 280 characters to the sentences around them. For a quote the
  card shows but no citation of it names, give the words under the visual's
  `highlights`, by quote id; a long quote with neither is shown whole, which
  buries the point.
- **A chart citation** (`href: "#chart-<id>/<observation>"`) names a chart a
  card shows, at an observation whose marks pick out what the claim reads off
  it. Use it for a claim about data that chart draws, instead of citing the
  table it is drawn from.
- **Each claim stands alone in the list of every quote.** That list shows a
  quote under the sentence its phrase is in, without the sentences around it.
  Where that sentence leans on them ("it", "the strikes", "They visited"), give
  the citation a `claim:` that says the same thing on its own, with its place
  and time: "Since the 2025 strikes, Iran has had no known way to make
  weapons-grade uranium." The claim must say no more than the highlights
  back, and stays short: one comma at most.

A citation of a quote in `extra-quotes/` fails `check:integrity`: move the
quote to `quotes/` when a viewpoint starts to cite it, and back when nothing
uses it.

Every empirical assertion in viewpoint prose **and summaries** should be a
pill citing the quotes that state it, including non-numeric statements and key
premises that are not obviously true. Link the relevant phrase each time it appears; a list at the
bottom is not a substitute. Include essential qualifications inside the pill.
Values, preferences and purely logical reasoning remain ordinary prose.

**What the card's visual shows needs no further citation.** The card's graph
or quotes, with their sources, sit beside every sentence of the line. A claim a
reader can read off that visual —
a later year on the same line, another bar, the trend across the whole range, a
second quote on a card of quotes — is already backed on the card, so leave it
as plain prose. Cite only what the visual does not show: another chart's data,
a figure from a source the visual does not draw, or a premise from elsewhere.
The visual must really show the claim, by the standard of
[Every link is backed by the quotes it opens](#lead-with-the-data): the same place,
period and measure, and matching numbers. A card of text has no visual, so
every empirical claim in it is still a pill.

**Keep pill text to the point the argument needs.** The quotes and the card's
chart hold the exact figures, dates, sources and method, so the pill does not
need to restate them. Write the claim as the argument uses it:

> [Official estimates of the war's cost have nearly doubled](#quote-…)

rather than

> [Official estimates of the war's cost have risen from about \$25 billion to \$47.1 billion](#quote-…)

Keep a qualification inside the pill when dropping it would change what the
claim says: whose assessment it is ("in ISW/CTP's assessment"), how firm it is
("reportedly", "by one minimum count"), or which sample it describes ("in
GAMAAN's online survey"). Check every paraphrase against the quotes it links
to: "nearly doubled" must be true of their figures, and a
paraphrase must not shift a date, scope or comparison.

### Research-needed citations

An argument-first draft may contain an empirical premise that deserves research
but has no quote yet. Cite the exact claim as `#needed` in the
links file:

```yaml
citations:
  - phrase: integration succeeds at different rates
    href: "#needed"
```

The mark is for the research queue, not for readers: the page renders the
claim as plain prose, with no link, pill or popup. It is never styled as a data
citation, so an unverified premise cannot be mistaken for evidence, and it is
not counted as a citation or a viewpoint relationship.

Also list the claim, exactly as its phrase reads, in the links file's
`researchNeeded`. That list is where the research queue is read from, since
nothing on the page shows it:

```yaml
researchNeeded:
  - "integration succeeds at different rates"
```

`pnpm check:integrity` fails if a `#needed` citation is missing from the list,
or the list names a claim no citation carries. Remove both together once a
quote supports the claim and the citation points at it instead.

Use it for a concrete empirical claim that a future quote or chart could confirm,
qualify or disprove. Link the claim itself, not a vague sentence such as “more
research is needed.” Do not use it for values, policy preferences, logic, or a
fact already supported by a quote. It is a research queue: when evidence
is found, replace it with the quotes that state it and the words of each that do. When
evidence cuts the other way or
cannot be found, rewrite or remove the premise.

### Values

State the value an argument rests on in the viewpoint's own words, at the
point where it is applied: "Every citizen should have an equal voice." Do not
link it; principles are not items of their own, and `check:integrity` fails on
a `#principle-` link. Name a value, not a disguised prediction: "Freedom to
cooperate and exchange" is a value; "Open exchange always makes everyone
richer" is an empirical claim and needs an observation. The surrounding prose
must explain how the value applies. Where two viewpoints weigh the same values
differently, that is a crux ([Cruxes](#cruxes)), not a sentence in either
viewpoint.

---

## Cruxes

A crux names **a tension at the heart of the disagreement between viewpoints**,
and says why it divides them. It is short, even-handed and sympathetic to
everyone involved. **It does not try to resolve the tension.** Evidence belongs
in the data and argument belongs in the viewpoints; a crux tells the reader
where the sides pull apart and leaves it there.

Every crux is one of three kinds, labelled on its card. A topic will usually
have all three, so if one is missing, look for it:

| Label | `kind` | The sides differ over |
| --- | --- | --- |
| Tension between principles | `tradeoff`, `priority` | Which of two goods to give up, or which comes first. |
| Different predictions | `prediction` | What will happen in the future. |
| Missing data | `assumption` | Something true now that nobody has the data to establish. |

Use `tradeoff` when the question is how much of one good to give up for another,
and `priority` when one principle or obligation simply comes first. The split
between `prediction` and `assumption` is whether time would tell: a prediction
waits on events, while missing data waits on someone measuring what is already
there.

A crux has a title, a tension and one short position per viewpoint:

```yaml
title: "Prosperity and a shared way of life"
tension: "Most people want a country that is both thriving and recognisably itself. More immigration can add to the first while changing the second faster."
kind: tradeoff
divides: [cultural-cost, open-and-build]
positions:
  - viewpoint: cultural-cost
    holds: "A shared way of life is slow to build and cannot be bought back once lost."
  - viewpoint: open-and-build
    holds: "People free to work together leave everyone better off, and cultures have always changed."
```

A crux has no body. The build rejects one, so the frontmatter is the whole crux.

**The title says what is at issue, not a position on it.** For a tension between
principles, name goods both sides would recognise as good: "Voters' say and
promises kept", not "Can Parliament break its word?" It is usually two things
joined by "and". Three is fine when three are really in play: "Membership,
contribution and need". For a prediction or missing data, say what is in doubt,
without a question mark: "Whether people arriving now will integrate".

**The tension is one or two sentences, 45 words at most.** Say what people want
and why they cannot fully have all of it. Open with what is shared where you
can: "Everyone wants older and disabled people looked after, and care work that
pays enough to attract people here." Do not say which side has the better case,
which way the evidence leans, or what would settle it. The build rejects figures
and links in a tension, so evidence cannot creep in.

**Each position is one sentence of 25 words at most, saying what that viewpoint
is protecting or expects.** Write it as that viewpoint would state it, so that
its holders would nod rather than wince. `divides` lists at least two viewpoints
and every one of them needs a `position`; the build enforces both, and that no
position is given for a viewpoint not in `divides`. A viewpoint may reject the
framing, and its position says so: "Income per head turns on who comes, so the
number alone decides little." Each position is headed by its viewpoint's
`name`.

**Each position is compatible with its viewpoint.** It must not contradict the
viewpoint's text or its positions on other cruxes, and its holders must really
believe it. The text doesn't have to state it. Never add a step, sentence or
concession to a viewpoint just so that it matches a crux: ticking every box
scatters the argument, and clarity and simplicity matter more. The position
should still answer the question the crux asks. Check again whenever a
viewpoint's text changes.

**A prediction or missing-data crux still does not argue the facts.** Say why the
doubt matters to people, and name what is unknown without weighing the evidence.
A gap in the data on which nothing depends is not a crux; record it in the
topic's `data-still-needed.yaml` instead.

**A crux restating a viewpoint's conclusion is not a crux.** "Is immigration good
for Britain?" is the argument, not a crux of it.

---

## Prose style

One failure mode has a name here: **LLM-speak**. It is prose that sounds
like insight and carries none, and it is the fastest way to lose a reader who
came to check numbers. Nine forms, each with the fix.

**1. Self-referential commentary about the page, or about a claim's own
importance.**

> Before: The complicating sources matter more than they look.
>
> After: The Migration Advisory Committee's own review puts immigration at
> 4–6% of the house-price rise.

The "before" tells the reader to be impressed and gives them nothing to be
impressed by. Say the thing.

**2. Portentous standalone one-liners used for rhythm.** A short sentence
alone on its own line, doing emphasis rather than work. Short sentences are
not the problem: a viewpoint should be written in them. The problem is a
sentence that carries no information.

> Before: The numbers are not the argument. They never were.
>
> After: Gross is at a historic high; net is back to something like a 2010s
> level. Which one is meant has to be said.

**3. "Not just X, but Y."** Also "It isn't only X — it's Y", and every other
construction whose job is to make an ordinary claim feel escalating.

> Before: This is not just a fiscal question, but a question about consent.
>
> After: The fiscal result and the consent question come apart: a route can
> pay for itself and still never have been put to anyone.

**4. Hedge stacks.** Two or more hedges on one claim, which reads as evasion
and defeats the point of the status label.

> Before: It seems likely that immigration may have had some modest effect on
> housing costs, at least in some areas.
>
> After: The MAC-commissioned review puts immigration at roughly 4–6% of the
> total rise in UK house prices over three decades.

Replace vague hedge stacks with precise scope and evidence status. Keep any
qualification necessary for the sentence to remain true beside the assertion.

**5. Precision in the wrong place.** A chart needs exact quantities and their
context; a viewpoint usually needs the meaning of the comparison.

> Viewpoint: Annual arrivals remain far above the levels typical of the 1990s,
> even after falling sharply from their recent peak.
>
> Linked chart: Give the annual totals, historical baseline, population-adjusted
> comparison, dates and sources in the relevant Observation and graph.

Do not strip useful precision from charts, and do not import every chart's
number into the argument. Keep a number in the viewpoint only when the reader
needs it to understand the reason being offered.

**6. Unsourced empirical claims dressed as commentary.** The most damaging of
the six.

> Before: Every other number on this page sits inside this one, and it is
> almost never given with a baseline.
>
> After: [drop it, or source it] — e.g. the ONS release gives the
> year-on-year change and not the level, so the level has to be looked up
> separately.

"It is almost never given with a baseline", "people often assume", "the
public tends to hear this as" — each is an empirical claim about the world
with no source behind it, and each slips past the sourcing rule by not
looking like a claim. `check:figures` will not catch them, because they
contain no figure. Either find the survey and quote it, or cut the sentence.

**7. Slogans.** Neat, balanced lines that sound quotable, usually closing a
paragraph. They assert the point again instead of supporting it.

> Before: A licence record is only as good as the office behind it.
>
> After: [cut it: the card has already shown the records were wrong]

> Before: So a decision that is right the first time is both the fair one and
> the cheap one.
>
> After: Better decisions would probably save money too.

**8. Machine tics.** Each is harmless once and a giveaway in bulk:

- **Stock words**: "crucial", "pivotal", "key", "robust", "landscape",
  "underscore", "highlight", "showcase", "foster", "leverage", "navigate",
  "nuanced", "multifaceted", "testament", "notably", "moreover",
  "ultimately".
- **Threes**: three adjectives, clauses or examples because three sounds
  complete. Give as many as there are.
- **Contrast for effect**: "not X, but Y", "X rather than Y" and "It's not
  about X. It's about Y.", where nobody had claimed X.
- **Fancy verbs for "is" and "has"**: "serves as", "stands as", "represents",
  "boasts".
- **A comment tacked on with "-ing"**: "…, highlighting the need for reform".
- **Vague crowds**: "experts say", "critics argue", "many believe". Say who, or
  how many studies.
- **Telegram style**: sentences with the small words squeezed out, or a figure
  dropped in after a comma or semicolon with no verb.

**9. Stiff wording.** Roundabout phrases where everyday words would do.

> Before: Getting from 60% to 90% takes relatively little more work.
>
> After: Its centrifuges could have made enough 90% uranium for a bomb in
> under a week.

Write tersely and plainly, as you would explain it to a friend. A sentence
that needs more than one comma is usually two sentences, or a list: split it.
The rule is for our own words: a source's words, quoted, keep their commas.

**The general test.** Read the sentence and ask what a reader now knows that
they did not know before. If the answer is "that the author finds this
significant", cut it.

---

## What the build enforces

Run `pnpm build` (or `pnpm test:unit` for the validator alone) and
`pnpm check:figures`. Both run in CI. Everything in this table fails one of
them.

| Rule | Where |
| --- | --- |
| Frontmatter shape, field types, URL and date formats | `lib/content/schema.ts` |
| Every cross-referenced id resolves to a real item | `lib/content/validate.ts` (`validateTopic`) |
| Every chart, in `charts/` or `extra-charts/`, has at least one source, and every rule on a chart holds for an extra chart too | `lib/content/validate.ts` (`chartErrors`) |
| A chart file holds exactly one `series`, `comparison` or `figure`, with no `id`, and no report-level field | `lib/content/schema.ts` (`chartFileSchema`) |
| Every chart in `charts/` is previewed or on a card, and none in `extra-charts/` is; every quote in `quotes/` is cited, on a card or drawn on by a chart in `charts/`, and none in `extra-quotes/` is | `lib/content/validate.ts` (`placementErrors`), run by `pnpm check:integrity` |
| A quote file has its required fields and no others; every quote id a chart names exists | `lib/content/schema.ts` (`quoteFileSchema`), `lib/content/load.ts` |
| No chart file takes the id `quotes`, the topic's chart of quotes | `lib/content/validate.ts`, `validateTopic` |
| Every crux divides ≥2 viewpoints and positions each one | `lib/content/schema.ts`, `lib/content/validate.ts` (`validateTopic`) |
| A crux has a tension and no body; its tension is ≤45 words with no figures or links; each position is ≤25 words | `lib/content/validate.ts`, `tensionErrors` |
| No body links to `#principle-…`: values are stated in prose and weighed in cruxes | `lib/content/validate.ts`, `citationErrors` |
| Topic has ≥1 chart and ≥2 viewpoints | `lib/content/validate.ts`, `validateTopic` |
| Series lines span the declared coverage (or the line's own `coverage`) exactly, end to end; the series coverage is the union of its lines' | `lib/content/validate.ts`, `seriesErrors` |
| Series points strictly ascending, no repeats | `lib/content/validate.ts`, `seriesErrors` |
| Series breaks fall inside the declared coverage, and a break's `lines` name lines the chart draws | `lib/content/validate.ts`, `seriesErrors` |
| A `comparison`, `barChart` or `compositionBar` whose rows are all dates is a `series` instead, unless it says why in `notATimeSeries` | `lib/content/validate.ts`, `datedRowsErrors` |
| Forecast points are each line's tail, and need a `coverage.note` | `lib/content/validate.ts`, `seriesErrors` |
| A series `focus` lies inside the coverage, runs forwards and holds two points of some line | `lib/content/validate.ts`, `seriesErrors` |
| A `notMeasuredSince` band ends after the last point and not after `lastUpdated`, and cites a real source | `lib/content/validate.ts`, `seriesErrors` |
| A viewpoint's citations name quotes in `quotes/`, or a chart a card shows at one of its observations; a chart's links to another chart resolve to it and a section of it | `lib/content/validate.ts`, `citationErrors` |
| Every quote a citation names has a highlight; each highlight is the quote's own words; together they hold every figure the claim states, allowing for rounding | `lib/content/validate.ts`, `highlightErrors`, run by `pnpm check:integrity` |
| A card's visual is a graph on a chart in `charts/` at observations of it, or quotes in `quotes/`; its `kind` and `title` match | `lib/content/walkthrough.ts` (`cardVisualErrors`), `lib/content/validate.ts` (`citationTargetErrors`) |
| Figure shapes: known `kind`, slug ids, `currency` only with unit `currency`, ≥2 table columns, a map's `data` and `valueLabel` (or its categories), a known `preset` and `default` view; `tileMap` and `geoMap` read as `map` | `lib/content/schema.ts` (`figureSchema`) |
| Qualified numbers: a known `qualifier`, ranges with `low` ≤ `high` and no `value`, no unknown keys, no range on a scatter point | `lib/content/schema.ts` (`figureNumberSchema`) |
| A key figure gives its qualifier in its `value` or beside it, not both | `lib/content/validate.ts` (F8) |
| Figure ids are unique and do not reuse a series, reading or comparison id; a `replaces` anchor is not still in the body, not a chart id, and replaced once | `lib/content/validate.ts` (`figureErrors`, F1) |
| Every figure citation — every number of every item's `sources` — is one of the chart file's numbered sources, and every figure but a caveat list has one; an item gives `source` or `sources`, not both | `lib/content/validate.ts` (F2, F5), `lib/content/schema.ts` |
| A series event's `sources` are the chart file's numbered sources | `lib/content/validate.ts`, `seriesErrors` |
| An Observations or Subtleties group addressed to an id names the chart or one of its readings, unless its id is plainly not meant for one | `lib/content/validate.ts` (`observationGroupErrors`) |
| Table columns, rows, sort and highlight agree; numeric columns hold numbers | `lib/content/validate.ts` (F6) |
| Timeline categories exist and periods run forwards (an approximate date counted at its placement); period-timeline events fall on its axis | `lib/content/validate.ts` (F7) |
| A timeline date is a partial date, a decade or a circa year | `lib/content/schema.ts` |
| A `format: date` column holds only YYYY, YYYY-MM or YYYY-MM-DD dates | `lib/content/validate.ts` (F6) |
| At most six key figures | `lib/content/validate.ts` (F8) |
| Map areas belong to the preset (the US territories and the world's small states included), insets enlarge an area the map draws, breaks ascend, and a gap among the areas drawn is explained in `note` | `lib/content/validate.ts` (F9) |
| Bars (a range's high end included) fit `domainMax`; composition rows use known categories, have no negative part and total more than zero; estimates run low ≤ estimate ≤ high inside `domain` | `lib/content/validate.ts` (F10) |
| A bar chart's rows give `value`, or with `series` a `values` map naming every series (`null` for none) and at least one number; `style` only with `series`; a dumbbell has two or three series and only it labels ends, by series key | `lib/content/schema.ts`, `lib/content/validate.ts` (F10, `pairedBarErrors`) |
| A slice explorer's rows name every dimension, no combination twice, values within a dimension's `values` (each used), numbers for measures; its defaults exist, never split by a `combinable: false` dimension or pick two of its values, and draw at least one bar | `lib/content/validate.ts` (`sliceErrors`) |
| Small-multiple panels have unique names and points that run forwards across the figure's coverage, or their own inside it; the figure's coverage is the union of the panels' own | `lib/content/validate.ts` (`smallMultiplesErrors`) |
| A composition row sums to its `total`, or to 100 with `unit: percent`, within half a unit in each part's last published place | `lib/content/validate.ts` (F10, `compositionSumError`) |
| Quotes and claim-check claims appear verbatim in the quote of one of their cited sources | `lib/content/validate.ts` (F11) |
| A `quotes` figure has two or more quotes; a `stance` names one of its `categories`, category ids are unique and each has a quote | `lib/content/schema.ts`, `lib/content/validate.ts` (`kindErrors`) |
| A claim check's evidence names a chart in `charts/`, and a section on it | `lib/content/validate.ts` (F12) |
| Every prose figure is quoted in a source the item may use (a chart's own quotes; a viewpoint's cited quotes and its cards' charts' quotes) or has a validated derivation | `scripts/check-figures.ts`, `scripts/derived-figures.ts` |
| A topic has at least one unique tag and at least one preview chart | `lib/content/schema.ts` |
| Preview charts (and any named `reading`) resolve to a chart or a graph-like figure, appear once, are each on a viewpoint's card, and every viewpoint shows one on a card or cites a quote one draws on; text figures are rejected | `lib/content/validate.ts` (`previewChartErrors`) |
| Series and comparison prose (advisory): a figure in a series' or comparison's title, description, notes or labels is quoted like a component figure's | `scripts/check-figures.ts`, `lib/content/figure-text.ts` (`chartProse`) |
| Chart values (advisory): a qualified value by its `asPublished`, both ends of a range, against any of the item's sources | `scripts/check-figures.ts`, `lib/content/figure-text.ts` |
| A viewpoint shows each graph, or each set of quotes, on one card only (M4) | `lib/content/walkthrough.ts` (`repeatedCardVisualErrors`), run by `pnpm check:integrity` |
| No paragraph or bullet of a viewpoint, its summary included, is over 60 words (M5) | `lib/content/walkthrough.ts` (`longParagraphErrors`), run by `pnpm check:integrity` |
| Card length (advisory): a card made with a graph or quotes is at most 120 words | `lib/content/walkthrough.ts` (`longCardWarnings`), run by `pnpm check:integrity` |
| A card's `visual` in the links file resolves to a graph or quotes, and its `kind` and `title` are that chart's | `lib/content/walkthrough.ts` (`cardVisualErrors`), run by `pnpm check:integrity` |
| A viewpoint's cards and its links-file entries match one to one by heading, no heading used twice; every cited phrase is in the text, and every passage is verified as it now reads | `lib/content/viewpoint-links.ts` (`joinViewpoint`), run by `pnpm check:integrity` |
| A viewpoint names at least one real holder with their words, and its `position` was compared with its summary and last card as they now read | `lib/content/viewpoint-links.ts` (`positionProblem`), run by `pnpm check:integrity` |

**Everything else in this document is editorial judgement with no safety net.**
Nothing checks that a verdict is correct under the 90% test, that a claim is
phrased as strongly as it truly can be, that a body covers all four
obligations, that a quote was copied rather than recalled, that a series was
chosen where one was available, that comparators are the source's own, that a
viewpoint is the strongest version of itself, that concessions read in the
flow, or that the prose is free of the eight patterns above. Those are caught
in review or not at all.

**Not yet enforced.**

- **An untraced chart value is an advisory, not an error, unless
  `--strict-values` is given.** `check:figures` lists it and exits 0.

---

## Checklist

Run this before opening a pull request.

**Every chart**

- [ ] Its form fits its job ([Pick the form by the chart's job](#pick-the-form)):
      change over time is a line; the `chart-form-review` skill has been run
      over the topic's charts.
- [ ] On a line chart, a dash is only a measurement change, ending in its
      numbered square, and each break names the `lines:` it applies to when
      not all of them ([What a line's stroke means](#line-styles)).
- [ ] It is in `charts/` if a card or a preview shows it, and in
      `extra-charts/` otherwise.
- [ ] Each observation states a claim narrowed until it clears the 90% test;
      a negation is restated as the positive finding that displaces it.
- [ ] Its description opens with a free-standing sentence of at most
      130 characters saying what is shown, explaining anything its title names.
- [ ] Its title is a few plain words, with a subtitle for the period, cases
      and source; read alone, title and subtitle say what it covers and
      where: another country is named, an area narrower than the topic's
      country is named, and it needs no neighbouring chart to make sense.
- [ ] Every number's unit is clear from the title, the numbers (`tickUnit`)
      or the subtitle, with no unit line; no "k" beside a unit like "kg".
- [ ] Every observation fits about three lines (350 characters).
- [ ] No paragraph longer than four lines. Numbers sit in charts, tables or
      key figures, not recited in prose; dated events are `events` on the
      series, not narrated.
- [ ] It shows trends and meaningful international comparisons; missing
      comparisons have specific, defensible reasons.
- [ ] Important sub-slices, especially those a viewpoint's card rests on, are
      drawn on the chart, with an observation that picks them out.
- [ ] Each Observation and Subtlety is a short, collapsed summary with details
      and citations on expansion.
- [ ] Observations identifies important patterns, country differences and
      discontinuities; substantial movements have reasonable explanations with
      citations where available and causal uncertainty made explicit.
- [ ] If a material measurement is unavailable, `data-still-needed.yaml` names
      the exact measure and why it would improve the evidence; absence is
      never presented as evidence of absence.
- [ ] Title, uppercase section labels, finding headings and chart labels have
      distinct roles. Body and chart descriptions use regular weight; spacing
      separates sections and bold is selective.
- [ ] Long sourcing, derivation and collation explanations are collapsed.
- [ ] Footnotes sit beside each assertion, and every footnote reaches the
      right source in the file's `sources`.
- [ ] Multiple findings have stable ids a card can open the chart at.
- [ ] Its text covers what it measures and does not; how it compares across
      time and space; how confident to be; what it is commonly mistaken for,
      stated concretely.
- [ ] Every quote it names is a file in `quotes/` (or `extra-quotes/` for an
      extra chart), fetched and copied verbatim, with the right publisher and
      date. None written from memory, and none a copy of an existing quote.
- [ ] Every figure is quoted or has a validated derivation (`pnpm check:figures`).
- [ ] A number that varies over time is a series, or its More says why none
      exists.
- [ ] Series spans the source's full published range, marks its
      discontinuities, and carries its own source; derived readings show
      their derivation and source their denominator.
- [ ] Per-country stat compares against the source's own comparator set, per
      head as well as absolute.

**Every viewpoint**

- [ ] Summary is a proposition someone would say aloud, not a keyword label.
- [ ] A partisan would find it better argued than their own version, and
      would recognise themselves in it.
- [ ] It has real argumentative force. It is not merely inoffensive.
- [ ] It asks for what its real holders ask for, by their own words in
      `position`, and any departure is one the editor approved and is recorded
      there ([Ask for what real people want](#ask-for-what-real-people-want)).
- [ ] A one-sentence summary, then usually four to six `###` sections, and more
      only where each is a step the argument needs; the headings alone add up
      to the summary, and the last states the conclusion.
- [ ] Each section is short paragraphs, with bullets only for parallel
      points, no paragraph or bullet over 60 words, and advances the argument
      for its heading.
- [ ] Read on the topic page, every step's chart shows that step's claim, and
      its first chart-backed citation is the one that picks it.
- [ ] No definition of a term the step's chart draws: its legend has a
      `glossary` entry instead.
- [ ] Pill text states the point the argument needs; exact figures, dates and
      sources stay in the quotes and on the chart unless the reasoning depends
      on them.
- [ ] Plain English a middle-school reader can follow: short sentences, one
      idea each, everyday words, sources named plainly; no statistics
      inventory or methodological detours.
- [ ] Exact numbers appear only where necessary to understand the reasoning.
- [ ] Each section answers the question the one before raised, including
      "why is that bad?"; each opens with its point; every caveat has a reply;
      nothing follows the conclusion
      ([Make it read as one argument](#make-it-read-as-one-argument)).
- [ ] It meets the strongest points of the other viewpoints, without naming
      them.
- [ ] A hostile-reader review has run, and the editor has settled each of its
      findings ([Survive a hostile reader](#survive-a-hostile-reader)).
- [ ] An argument review has passed since the last change: the headings make
      the conclusion hold with no spare or missing step, each step's text
      establishes its heading from cited facts shown in context, and each
      visual shows its heading's claim. Anything it found with no honest fix
      went to the editor
      ([Brief for an argument reviewer](WORKFLOW.md#brief-for-an-argument-reviewer)).
- [ ] A fresh agent, shown each step without its heading, names the same point
      the heading makes (the blind heading test in
      [`WORKFLOW.md`](WORKFLOW.md#6-write-the-viewpoints)).
- [ ] The conclusion follows from the reasons, with a concrete choice or judgment.
- [ ] The values it applies are stated in its own words, not linked.
- [ ] Each empirical premise cites the quotes from credible sources that state
      it; otherwise it is marked `#needed` and explicitly queued for research.
- [ ] Where it is milder than a partisan would put it, that traces to
      something they would concede.
- [ ] Could be published standalone elsewhere, unchanged. No sentence refers
      to this page, to other viewpoints, or to what people commonly get
      wrong.
- [ ] Each heading makes one simple point, in about twelve words.
- [ ] It reads as the editor's own writing ([The voice](#the-voice)): no
      slogans, no telegram style, and the topic's own English.
- [ ] Each certainty word matches its evidence, there is one at most per
      claim, and no question is handed back to the reader.
- [ ] Weaker facts are cut, and listed in the card's notes; the strongest
      evidence against each point is still there.
- [ ] Each step, and the conclusion, opens with its own point, concedes
      briefly, and ends on its point. None spends more words on the other side
      than on its own.
- [ ] Concessions land in the flow of the argument, each said once, and
      say straight away why they do not change the conclusion. They cite the
      counter-point that contextualises them. No "what this view concedes"
      section.
- [ ] Every empirical assertion in prose and summaries is a pill citing the
      quotes that state it, is shown by its card's own visual, or is marked
      `#needed` (shown as plain prose) until the evidence audit is complete.
- [ ] Each card names its visual: a chart at the observations that show its
      point, or the quotes it rests on.

**Every crux**

- [ ] Title says what is at issue without taking a side: goods both sides would
      recognise, or what is in doubt. It is not a restatement of a conclusion.
- [ ] Tension says why it divides people, in 45 words or fewer, and resolves
      nothing: no verdict, no evidence, no account of what would settle it.
- [ ] `kind` is right: prediction, assumption, tradeoff or priority.
- [ ] Each position is written as that viewpoint would state it, in 25 words
      or fewer, including rejecting the framing where that is the honest answer.
- [ ] Each position is compatible with its viewpoint's text and its other crux
      positions, and is something its holders believe.
- [ ] The topic has cruxes of all three kinds, or a reason it does not.

**Whole topic**

- [ ] The charts and quotes, with their extra folders, answer every
      viewpoint's empirical questions, including those that cut against it.
- [ ] Viewpoint set matches what people actually argue and spans the real
      distribution.
- [ ] Viewpoint `order` alternates across the spectrum and groups no side
      together.
- [ ] Prose is free of all eight LLM-speak patterns. Read it once looking only
      for those.
- [ ] `topic.md` `lastUpdated` is today.
- [ ] `pnpm build`, `pnpm lint`, `pnpm test:unit` and `pnpm check:figures`
      all pass.

---

## Policy

**No bylines.** Viewpoints carry no attributed author. One editorial voice
drafts all of them for a topic, which is what makes it possible to hold every
viewpoint to the same standard. The claim the site makes is not neutrality by
abstention; it is that one party wrote all sides as well as they could be
written, and can be judged on whether they succeeded.

**Every comment gets one of two responses.** A comment is either *factored
in* — the content changes, the comment is badged as incorporated, and the
commenter is credited — or it is *answered*, publicly, with why not. Silence
is not an option: the only mechanism guaranteeing that the viewpoint set
covers the real distribution of opinion is readers saying what is missing,
and that loop dies the first time a comment is ignored. The reply and badge
UI ship in a later milestone; the commitment holds now.

**Licensing.** Content in `content/` is CC BY 4.0 — see
[`content/LICENSE`](LICENSE), attributed to the project (no bylines), not to
an author. Quoted sources carry their own terms — quotation for this purpose
is fair dealing, and the quote, publisher, date and URL on every source are
what make that defensible. Reproduce, do not relicense. `LICENSE` at the repo
root covers the code separately (MIT).

### Glossary Popups

Use `[gross arrivals](#glossary-gross-arrivals)` or
`[net migration](#glossary-net-migration)` for terminology that could interrupt a
reader, or a line's `glossary` field to open the definition from a chart's
legend. Definitions live in `lib/content/glossary.ts`; reuse the same definition
across charts. Unknown glossary IDs fail rendering. Keep each definition short,
plain and specific about the measurement; factual claims needing evidence belong
in a linked chart rather than a glossary. Explain the term without opening another
definition. The native popup works above a data panel, dismisses on Escape or an
outside click, and has a close button. It works without JavaScript.

**Explain a technical amount so a reader can judge it.** When a chart counts
something technical, such as kilograms of enriched uranium, the number alone
leaves a reader with two questions:

- **What does the term mean?** What percentage counts as “enriched”? Answer
  this in the term's pop-up definition: natural uranium is about 0.7% U-235,
  anything above that counts as enriched, power reactors use 3–5%, and weapons
  about 90%.
- **Is this amount a lot?** How much would it take to make a weapon? Answer
  this in the chart's subtitle or description, with a source, since a pop-up
  definition cannot cite one.

### Show the Parts of a Total

When a chart includes a total and component lines, show every part needed to add
up to that total. Combine minor components into a clearly named remainder if
necessary; do not leave an unexplained gap. Use the same dates, units and coverage
for every component. Explain any derived subtraction under “About this data” and
verify the sum for every period. For example, detected illegal arrivals are split
into small-boat and non-boat detected arrivals; “non-boat” here does not include
legal immigration. If components overlap, do not present them as an additive
breakdown.

**Show the part that matters, not just the total.** When a total mixes a
harmless part with a worrying one, readers assume all of it is the worrying
kind. Iran's enriched uranium totalled almost ten tonnes, which reads as ten
tonnes of bomb material, but only 441 kg of it was enriched to 60%; the rest
was enriched to 20% or less. So chart the worrying part on its own, or break
the total into its parts, and say in the total's description what it is made of.

### Keep Observations With Their Graph

A chart's observations are in its own file, inside an Observations expando that
starts closed. Each individual observation is also an expando, so readers choose
how far to drill down. For the `people` reading of the series in
`charts/migration.md`, write `## Observations {#migration--observations-people}`.
For the comparison in `charts/international.md`, write
`## Observations {#international--observations-international}`. Keep the `###`
observation IDs stable when moving existing content, so viewpoint pills keep
opening the same evidence.

Subtleties is optional. Omit it when the contents merely repeat the finding,
describe an obvious chart feature, or explain routine methodology. Keep necessary
measurement caveats with the graph (briefly visible if they change its meaning,
otherwise in About this data). Reserve Subtleties for a surprising, consequential
qualification worth the reader's attention.

### Keep Observations Off the Plot

Do not overlay observation circles on the plotted data. Observations belong in
the collapsed Observations group beneath the graph, with expandable summaries
and stable IDs for direct links. Measurement changes are marked under the graph
from the `series.breaks` metadata. Keep dashed segments along the data series where
methods change, so incompatible measurements do not appear to be a continuous trend.

### Nationality Breakdowns and Selectable Country Comparisons

If an argument distinguishes groups of people, such as EU from non-EU
nationals, show those groups as series in the main charts. Keep a country's own nationals separate rather than folding
returnees into a foreign-national group. Say whether the grouping is nationality,
birthplace or previous residence; they cannot be substituted for one another.
Show changes in a group's membership visibly, such as EU against EU+ (the EU
plus EFTA). Country comparisons should use a consistent grouping and common
year. Use the same per-head measure for each country, and disclose differences
in denominator timing and in who is counted.

A comparison can define `groups`, a `defaultGroup` index, and a `values` array on
every item in the same group order. The default can show the slice the argument
concerns. Readers can switch groups or select All arrivals to see a stacked total;
the full table remains available without JavaScript. Components must sum to the
total. Keep unknown citizenship and statelessness identifiable. If published
rounded components do not add to the rounded total, label the adjustment and
explain it—do not quietly count it as a measured group of migrants.

Name both dimensions of the breakdown table. `itemLabel` says what each bar is
("Country", "Method") and heads the table's first column; without it the column
reads "Category". `groupLabel` says what the groups are ("nationality", "whether
an ID check would reach it") and goes in the table's caption, "{title}, by
{groupLabel}".

### Measurement Changes Are Marked on the Graph

Keep Observations focused on patterns in the data and explanations of real-world
events. Changes in measurement, definitions or coverage go in the series'
`breaks`, which draws each as a marker of its own colour and shape with a card
giving its date, label and note, citing the series source. A reader finds them
where the line changes, not in a list elsewhere: each line the change applies
to is dashed across it, ending in the marker's number
([What a line's stroke means](#line-styles)).

Do not repeat these under About this data; reserve that expando for general
collation, calculations and coverage notes. A "not measured since" band spans a
period rather than a date, so it keeps its **Method Changes** expando.

### One Chart Can Carry Several Observations

A statistic or trend already shown by a chart belongs in an observation of that
chart, not in another chart. Viewpoint pills can link directly to that
observation. Preserve old URLs with redirects when merging charts.

For a reading's subtleties, use `## Subtleties {#migration--subtleties-people}`
for the `people` reading (or the chart's own id). Only include useful
qualifications. The renderer places this expando after that reading's
Observations. General collation notes stay in About this data.

A nationality shift, peak, decline, or explanation of a displayed pattern is
normally an observation, even when a viewpoint cites it as a key argument. Make
a separate chart only when it answers a distinct question, rather than
reinterpreting the same data. A dataset with its own coverage, method and
source is its own chart file.

When an observation attributes a major movement to a particular country or
route, show that contribution separately on the chart where the
source allows. Keep the remaining category exclusive of the highlighted slice,
and show both parts when showing their total. If the slice has a shorter
published history, retain the long-run chart and add a clearly dated breakdown;
never fill unavailable earlier values with zero. Distinguish nationality from
visa route, and document coverage differences and subtraction in About this data.
