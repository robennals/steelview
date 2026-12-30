# Brief: making each card's visual prove its heading (2026-12-30)

An independent audit found that many cards in the five Iran viewpoints have a
chart that shows only part of their heading, or something beside it. The
editor (Rob) asked for every one to be fixed. You own one viewpoint's fixes.

## The rule

The editor's words: "The chart should be clearly in support of the heading,
not 'off topic' or 'tangentially related'." A reader who looks only at the
heading and the visual, ignoring the text, should be mostly convinced the
heading is true, and curious enough to open the chart. Charts are the star of
the show: put every number in context, over time (long enough to show what
normal looked like) and across countries.

- Quotes cards suit only predictions, or claims about what someone said or
  judged. Otherwise use a chart.
- If honest data can't show the heading, say so in your report and propose a
  narrower heading. Never change a heading yourself: headings are the editor's
  (`steps.md`).
- The card's text argues its heading and nothing else. Our own sentences have
  at most one comma (quoted words keep theirs). No "this, not that"
  constructions. Plain, terse English. Each card concedes the strongest point
  against it ("Yes, …. But …").
- Every quote must back its claim on its own, quoted exactly from the source
  page you fetched. Never fill facts from memory: this is late 2026 and much
  is beyond what you know. Fetch and read sources.

## New chart features you can use

A series chart's (and a period timeline's) `events` entries now take two
optional fields (`lib/content/schema.ts`, `seriesEventSchema`):

- `onCard: "War begins"`: up to 24 characters, drawn on the plot itself, in the
  card's preview as well as the full chart. Use it for the two to four events
  the heading rests on. Keep it short; on a phone only the first few fit.
  Events without it stay in the numbered key of the full chart only.
- `until: 2018-05`: makes the event a shaded span from `period` to `until`
  (a deal in force, a blockade, a spell of sanctions).

The drawing code for these is being written now, in parallel with you. Until
it lands, the site won't show them: write them into the data anyway.

## How to work

- Read `AGENTS.md`, `content/AUTHORING.md` (especially "## Charts", "### Pick
  the form by the chart's job", "### Lead with the data", the citation rules)
  and `content/WORKFLOW.md` stage 6.
- Look at existing charts in `charts/` and `extra-charts/` for shape examples,
  and at the research notes in `content/drafts/us-iran-war/`.
- Source data files live in the main checkout's git-ignored `datasets/`
  folder (see `content/SOURCE-FILES.md`). Never commit one.
- Edit only the files your prompt says you own, plus new chart and quote files
  you create (new file names must not collide with others; prefix new chart
  ids sensibly). Moving a now-unused chart or quote to `extra-charts/` or
  `extra-quotes/` is fine, but only if nothing else cites it.
- Other agents are editing other viewpoints in this same checkout at the same
  time. Don't run `pnpm check`, `pnpm build`, the E2E tests or a server, and
  don't commit. Check your work with
  `node_modules/.bin/tsx scripts/check-integrity.ts` and
  `node_modules/.bin/tsx scripts/check-figures.ts` (run outside the sandbox if
  they fail there). Problems in files you don't own are someone else's: ignore
  them.
- When a card is done and you've checked its text against its evidence,
  re-stamp it: `node_modules/.bin/tsx scripts/stamp-viewpoint.ts
  us-iran-war/<id> "<heading>"`. Keep `draft: ai` in the viewpoint's
  frontmatter.
- Use `mktemp` for any temp file.

## Report

For each card you were given: what the visual is now, why it proves the
heading, what data you added and from where, any text change, and anything you
couldn't do. List decisions you made that the editor should review, each with
the alternative you rejected. Keep it under about 1,000 words.
