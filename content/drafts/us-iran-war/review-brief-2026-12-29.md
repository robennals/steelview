# Brief: independent review of one rewritten Iran viewpoint

You did not write this viewpoint. Review it as the editor would, fix what you
find, and report. Read `rewrite-brief-2026-12-29.md` (same folder) first: its
rules, its "Added by the editor" section and its "Carried over from PR #138"
section all apply, and so do its limits on what you may touch.

## What to check, card by card

1. **Heading plus visual.** Look at the card's screenshot (folder below). Does
   the heading plus the chart or quotes, alone, mostly convince? Is the chart
   readable at a glance, with no empty stretches, odd labels, gaps or
   misleading scales? Does it put the numbers in context over time and
   across countries? Open the chart file and check its values against its
   quotes.
2. **The text argues its heading and nothing else.** Cut or move anything
   that argues another step.
3. **The text backs the heading fully.** If the evidence supports less than
   the heading says, don't paper over it with weasel words: report it, with
   the wording the evidence does support.
4. **Every quote, alone, shows its claim.** For each citation, read the quote
   with only its `claim:` beside it.
5. **Quotes are exact.** For every quote file this viewpoint cites that is new
   since commit 2e52bb95 (`git diff --name-only --diff-filter=A 2e52bb95 -- content/topics/us-iran-war/quotes`
   plus files moved in from extra-quotes), fetch the source page and compare
   the quoted words character for character. Fix, replace, or report any
   that differ. Some were gathered with a tool that summarises pages.
6. **Hostile reader.** What would someone who holds an opposing viewpoint say
   is unfair, missing or wrong? Fix what's fair.
7. **Writing.** At most one comma in our own sentences; no "this, not that";
   plain words; a card opens with its point.
8. **Blind heading test.** Read only the headings: do they add up to the
   conclusion with no gaps and nothing unnecessary?
9. **Holders.** Each holder's words are exact and fit; `differs` is honest.

## Limits

- Edit only this viewpoint's `.md` and `.links.yaml`, and charts and quotes
  this viewpoint alone uses. Before editing a chart, grep the other
  viewpoints' links files for its id. If another viewpoint uses it, change it
  only in ways that keep it right for them too, and say so.
- Don't change a `###` heading or the `name`: those are the editor's. Report
  wording the evidence can't support.
- No git commits, stashes or checkouts. No dev server or build. Run the
  checks without the sandbox: `node_modules/.bin/tsx scripts/check-integrity.ts`
  and `node_modules/.bin/tsx scripts/check-figures.ts`.
- Re-stamp what you change once it's checked:
  `node_modules/.bin/tsx scripts/stamp-viewpoint.ts us-iran-war/<id> "<heading>" …`
  (and `--position` if you change the summary, conclusion or holders).

## Report (15–25 lines)

Per card: what you changed, and what still falls short. Quotes that were not
exact, and what you did. Headings the evidence can't support, with suggested
wording. Chart problems you fixed and any you couldn't.
