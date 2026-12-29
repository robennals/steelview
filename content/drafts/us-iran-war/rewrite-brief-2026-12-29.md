# Brief: rewrite one Iran viewpoint to the editor's steps

Five writers work at once, one per viewpoint, in the same worktree. Each
writes one viewpoint so it follows `content/topics/us-iran-war/steps.md`
exactly, and so each card convinces a reader of its heading.

## Read first

- `content/topics/us-iran-war/steps.md`: your viewpoint's name and steps.
  These are the editor's. Your `.md` file's `name:` and its `###` headings
  must match them word for word (drop the step's closing full stop). If the
  evidence can't support a step as worded, don't change it: say so in your
  report, with the wording you'd suggest.
- Your viewpoint's vetting report, `content/drafts/us-iran-war/alignment-2026-12-29-<slug>.md`:
  evidence for and against each step, the planned chart, holders, best articles.
- `content/AUTHORING.md`: "Viewpoints" (from line ~1563), "Charts" (~587),
  "Prose style" (~2645) and the "Checklist". `content/WORKFLOW.md` stage 6
  ("Write the viewpoints", ~line 498) and its review checks.
- An existing viewpoint as a worked example: `viewpoints/deal-now.md` and
  `deal-now.links.yaml`.

## Rules the editor has set (from his corrections)

- **A card argues its heading and nothing else.** A sentence that argues
  another step belongs in that step, or is cut.
- **Heading plus visual should convince.** A reader who sees only the
  heading and the chart or quotes should be mostly convinced, and curious
  enough to open it. Pick the visual first.
- **An effect chart shows the whole range**: enough time before the event
  to show what normal looked like, with the events marked.
- **Every quote, alone, shows its claim.** Read each cited quote with only
  its `claim:` beside it. A quote that states a study's scope, or is about a
  different case, fails. Give quote citations a stand-alone `claim:` that
  needs no context ("Experts see no way to enrich Iran's uranium to bomb
  grade", not "…to enrich it").
- **Quote exactly.** Copy words from the fetched page. Never quote from memory.
- **Our own sentences have at most one comma.** A sentence needing more is
  usually two. Quoted words keep their commas.
- **Plain, terse, approachable English.** No "this, not that" constructions
  ("a delay, not an end"), no stiff phrases ("relatively little more work").
  Say what a thing is before referring to it.
- **Be fair.** Concede the strongest evidence against a step in the card's
  text where a hostile reader would raise it, and answer it.
- Any edit to a viewpoint's text sets `draft: ai` in its frontmatter.

## Holders

Put the holders from your vetting report into the links file's `position`:
`who` (full: role and where), `name` (name alone, for the "Held by" line;
best-known first), `date`, `url`, `words` (exact, from the fetched page),
and `differs` where their view differs from the viewpoint. `asks` is the
last step's request in one sentence. Re-fetch any holder page you quote.

## Charts and quotes

- Charts live in `charts/` (used) and `extra-charts/` (unused); quotes in
  `quotes/` and `extra-quotes/`. Reuse what exists before making new ones.
  To use an item from `extra-*`, `git mv` it to the used folder (check
  first that no other writer already moved it).
- New quote files: `quotes/<publisher>-<year>-<slug>.yaml`, following the
  existing files. New chart files follow the existing chart types and
  `AUTHORING.md` "Charts". If a chart needs a chart type or code that
  doesn't exist, don't write code: use the best existing type, and describe
  the need in your report.
- Use the `chart-form-review` skill on any chart you add or change.
- Raw data files go in `/Users/robennals/.bb/thread-storage/thr_6bg3v66i7i/datasets/`,
  never in the repo.

## What not to touch

Other writers are editing at the same time. Don't edit:

- any other viewpoint's files, `cruxes/`, `topic.md`, `data-still-needed.yaml`,
  `steps.md`, the docs, or any code;
- git state: no commits, stashes, checkouts, resets or branch changes.

Moving a chart or quote your viewpoint stops using into `extra-*` is the
integrator's job, since another viewpoint may use it. List them in your report.

## Checking your work

- Run the content checks without the sandbox (tsx needs a local pipe):
  `node_modules/.bin/tsx scripts/check-integrity.ts` and
  `node_modules/.bin/tsx scripts/check-figures.ts`, and read only the lines
  about your viewpoint and the charts and quotes you added. Other viewpoints
  will show problems while their writers work; ignore those.
- Don't run `pnpm check`, the build, the E2E tests or a dev server. The
  integrator runs those once all five are done.
- When each card's claims are checked against its quotes, stamp it:
  `node_modules/.bin/tsx scripts/stamp-viewpoint.ts us-iran-war/<id> summary "<heading>" …`,
  and `… --position` once `asks` is compared with the holders' words.
- Before stamping, review your own text as a hostile reader would, and run
  the blind heading test from WORKFLOW.md stage 6 (read only the headings:
  do they add up to the conclusion?).

## Report back (10–25 lines)

- Each step: its visual, and anything weak or unsupported.
- New and moved charts and quotes; charts and quotes you stopped using.
- Step wordings you think the editor should change, with the reason.
- Crux changes needed (which cruxes your viewpoint should now appear in).
- Anything you could not verify.

## Added by the editor while the writers worked

- **The data and charts are the star of the show.** Make each card's visual
  as strong as it can be, and put every number in context: over time (a
  long enough run to show what normal looked like) and across countries
  (how Iran compares with its region, with other dictatorships, or with
  the world). A lone number or a short window is rarely enough. If the best
  context needs data you don't have, find it.
- **Run the full review before stamping.** For each card: the text argues
  its heading and nothing else; the heading plus the visual convince alone;
  each quote alone shows its claim; the hostile-reader review; the blind
  heading test; the comma and plain-English rules. Report what each review
  changed.

## Carried over from PR #138 ("Press Iran to change, not to fall")

The editor reviewed that work closely. His corrections there apply to every
viewpoint in this topic:

- **Don't cite GAMAAN's opt-in online polls.** The editor found them too
  easy to dismiss: "everything we say should seem bulletproof". Use phone
  polls (CISSM, Gallup) and the NBER study instead.
- **A bad-sounding number needs a comparison to mean anything.** "34% approve
  of their rulers" sounds bad until you see the US is about the same. Show a
  number is anomalous before resting an argument on it.
- **Executions are a weak measure of how bad Iran is.** Most are for drug
  crimes, and they are about a tenth of Iran's road deaths. Killings of
  protesters are more telling: they show both a violent government and a
  people who want change. Where a step says how harsh Iran's rulers are,
  show several measures in one chart a reader can switch between (killings
  of protesters, executions, civilians killed by the government), across
  countries and over time. A killing without a trial is no better than an
  execution.
- **Wealth and schooling don't reliably predict democracy**, and better
  government, not "democracy" as a label, is what matters to the argument.
- **Every factual claim across a viewpoint must agree.** Where there are
  several measures of one thing, show them in the same chart and cite them
  in the same place.
- **Don't fudge.** If a card can't honestly back its heading, don't use weasel
  words to half-defend it: report it to the integrator for the editor.
- PR #138's charts (`iran-rankings`, `governance-by-regime-type`,
  `how-autocracies-ended`, `rally-after-strikes`, the crackdown-deaths
  comparison) and its estimate-range features (row notes, named axis ends
  "Worst"/"Best", previews cut to eight rows) are available to every writer.
