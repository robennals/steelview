---
name: chart-form-review
description: Use when building, converting or reviewing Steelview charts (content/topics/*/charts and extra-charts), before a stage-5 gate or a pull request that adds or changes charts, or when asked whether a chart uses the right kind of graph. Checks each chart's form against its data (time series as lines, rankings as bars, and so on) and that line styles (dashes, dots) mean one thing each and are explained.
---

# Chart form review

A chart's form must fit its job. A time series drawn as horizontal bars hides
the gaps between dates and reads like a ranking; a dash that means three
different things means nothing. The build catches only the certain case (bar
charts whose rows are all dates). This review catches the rest.

The rules are in `content/AUTHORING.md`:
- [Pick the form by the chart's job](../../../content/AUTHORING.md#pick-the-form)
- [What a line's stroke means](../../../content/AUTHORING.md#line-styles)

Read both before starting. They win over anything here.

## 1. Take the inventory

```bash
heavy run -- node --import tsx .claude/skills/chart-form-review/inventory.ts [topic ...] [--used]
```

It lists every chart with its form and data shape, and puts `?` beside the
ones with something to look at. `--used` keeps to `charts/` (what the cards
show). A flag is a question, not a verdict.

## 2. Review each chart

For every chart in scope, flagged or not, open the file and answer these. Look
at the data, not the current form.

**What is its job?** Name it in one phrase ("one measure over time", "ranking
countries in 2025", "parts of each year's total"), then find the form in the
AUTHORING.md table. If the chart is in another form, that is a finding.
Common misfits:
- Dates as bar rows, including two or three of them, months, financial years,
  "Year to June", or dates hidden in longer labels ("April 2026 (blockade
  from 13 April)"). This is a `series`, with the dated happening as an `event`.
- One `compositionBar` row per year: a `stacked: true` series in counts.
- Related bar charts or a separate small chart that belong as another line on
  an existing series (merge them; see AUTHORING.md "Merge charts").
- Paired bars by year for two counters: two lines.
- More than about four lines on one plot: `smallMultiples` or "Show as".
- A one-row bar chart: `keyFigures`, or add what it should be compared with.
- Ordered categories (age bands, decades of arrival, income bands) ranked by
  value: `sort: none`.
- A second axis that one unit could replace (an index from a shared year).
- A line through categories that are not on a continuum: bars.

**Do its line styles each mean one thing, and does the chart say what?**
- Dashes only where a line crosses a measurement change (`breaks`). Each
  break names the `lines:` it changed when not all of them; check every
  multi-line chart's breaks against their notes.
- A part year, a provisional or a preliminary figure is a point `status`
  (`provisional`), drawn dotted, never a break.
- Estimates and forecasts carry `status`, so they are dotted and keyed.

**Are the dates honest?**
- A sparse line shows a dot on each value (automatic at 30 points or fewer).
  Missing years are left out, never filled in, and the coverage note says
  which are missing and why.
- A two-point line: check whether the source publishes the years between. If
  it does, plot them; if not, say so in the coverage note.
- `notATimeSeries` on a bar chart: is the reason true? Dates that are points
  on one timeline are a series whatever the reason says.

## 3. Look at it rendered

Forms are judged by eye too. Start the site (`heavy serve` with `next dev`, as
in the `run` skill) and open each changed chart in a viewpoint card's pop-up
(`/topics/<topic>#<chart>--chart-<chart>`), at a narrow and a wide width.
Check that the line-style key under the plot names every style the plot uses,
and that dots, dashes and numbered squares do not collide with labels.

## 4. Report

For each chart: its job, its current form, the form the rules call for, and
the change, most important first (cards before extra charts). Say what you
fixed and what needs a human decision, with the reason. When converting,
follow AUTHORING.md's chart-file rules: a reading's id differs from the
chart's, the Observations anchor moves to the new reading id, `observationMarks`
use `lines`/`from`/`to`/`at`, and a card's `kind:` in the viewpoint's
`.links.yaml` changes to `series`. Then run
`heavy run -- node --import tsx scripts/check-integrity.ts` and
`heavy run -- node --import tsx scripts/check-figures.ts`.
