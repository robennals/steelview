# Steelview

Steelview presents all sides of a divisive news issue on one page: the data
and what it shows, the strongest version of each major viewpoint,
the moral principles underneath them, and the specific reasons the sides
disagree. Each viewpoint is steelmanned — written so that a partisan reading
their own position finds it better argued than the version they would have
written themselves, and reads the others as recognisable rather than
caricatured. A reader who arrives holding one view should leave able to state
the other views in a form their holders would endorse.

Topic pages are statically rendered. Readers can also add to them: each
viewpoint ends with a "Readers’ suggestions" slide of suggestions for
strengthening it, each crux has a discussion, and the viewpoints list ends
with a way to suggest a missing one. See [Reader feedback](#reader-feedback).

## Deployment

The site is served from [steelview.org](https://steelview.org) by the
`steelview` Vercel project, which builds on Node 26. Every push to `main`
deploys to production. `www.steelview.org` redirects permanently to
`steelview.org`, the one address canonical URLs and the sitemap use (see
`lib/site.ts`).

## Commands

```bash
pnpm dev        # dev server at localhost:3000
pnpm test:unit  # node:test via tsx — content validation and pure logic
pnpm test:e2e   # Playwright — builds the app if its sources changed, serves it on a free port, then drives it in a browser
pnpm lint       # eslint
pnpm check:integrity # publication-time cross-item and editorial integrity checks
pnpm check:figures  # audits figures asserted in prose against the quoted sources
pnpm build      # production build
pnpm db:generate # write a migration after changing lib/db/schema.ts
pnpm db:migrate  # apply migrations to the database in .env.local
```

## Reader feedback

Readers sign in as on ACX Reviews: with Google, or a six-digit PIN emailed
through Resend (`auth.ts`, `lib/auth/`). What they write is kept in Neon
Postgres (`lib/db/schema.ts`), never in `content/`. Topic pages stay static
and fetch their feedback from `/api/topics/<slug>/feedback` once loaded; every
write is checked against the topic's content, so it can only be about a
viewpoint, card or crux that exists.

It needs these variables, which `vercel env pull` writes to `.env.local`:
`DATABASE_URL` (and `DATABASE_URL_UNPOOLED` for migrations), `AUTH_SECRET`,
`GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`, `RESEND_TOKEN`, `RESEND_FROM`
and `ANTHROPIC_API_KEY`.
Without `DATABASE_URL` and `AUTH_SECRET` the site still renders, with no
sign-in, and says posting is switched off. The browser tests run that way on
purpose (`playwright.config.ts`), so they never touch the live database.

Every post is checked first by Claude Haiku 5.5 (`lib/feedback/moderate.ts`),
which blocks only slurs and dehumanizing language, attacks on readers or
private individuals, threats, spam, sexual content and posts with nothing to do
with the topic — never disagreement. A blocked post is not stored, and its
writer sees why. If the check cannot run, the post goes up with `moderation`
set to `unchecked`, so an editor can find it.

Readers can sign in from any feedback view without writing first, and edit or
delete what they wrote. An edit is checked again and marked edited; a suggestion
can be edited only while it is open. A deleted comment that others have replied
to stays as "Deleted by its writer", so the replies keep their place.

There is no editor interface yet. An editor marks a suggestion
`incorporated` or `answered` (with an `answer`), or hides a suggestion or
comment by setting its `hidden_at`, directly in the database.

## Content

Charts, quotes, viewpoints and cruxes belong to a topic:

```
content/
  topics/
    uk-immigration/
      topic.md
      charts/
      extra-charts/
      quotes/
      extra-quotes/
      viewpoints/
      cruxes/
      data-still-needed.yaml
```

- **`charts/`** holds one file per chart a viewpoint's card or a home-page
  preview shows. Each file names the quotes it draws on, holds exactly one
  `series`, `comparison` or `figure`, and has a body of observations about
  that chart.
- **`quotes/`** holds one `<id>.yaml` per quote: a source's own words, with its
  title, link, publisher and date. A viewpoint's citation names the quotes that
  back a claim; its footnote shows them and leads to the topic's one chart of
  quotes, which lists them all.
- **`extra-charts/` and `extra-quotes/`** hold charts and quotes in the same
  format that nothing uses yet, checked like the rest, for an agent to consult
  when choosing what a viewpoint should show or cite. The build fails on a
  chart or quote in the wrong folder.
- **`data-still-needed.yaml`** lists measurements that would improve the
  evidence but are not yet published in a usable form.

Principles are not content items of their own. A viewpoint states the values
it rests on in its own prose, and where viewpoints weigh those values
differently, a crux (`kind: tradeoff` or `priority`) names the tension.

The filename is the item's id, and the id is permanent — a citation names a
quote by it (`#quote-<id>`), a card names a chart and observation
(`#chart-net-migration/peak`), and a chart's id forms its address on the topic
page (`/topics/uk-immigration#net-migration--peak`), so renaming a file breaks
every link to it. A chart split out of an older multi-chart report records it
as `formerly: <report>/<chart>`, which keeps the old addresses working. A chart
file is YAML frontmatter (the structured fields) plus a markdown body (the
prose); a quote file is YAML. The code still calls a chart file a `Fact`.

File order decides nothing a reader sees. **Viewpoints have no order.** A
topic's page shuffles them once loaded, so that none is always read first; the
home page, and a topic's page before it loads, list them by name.

## Content validation and publication checks

`lib/content/load.ts` always rejects malformed frontmatter and files that
cannot be rendered. Cross-item integrity runs only when explicitly requested
with `pnpm check:integrity`, so a dev server and ordinary CI remain useful
while content is part-way through an edit. Run that command before publishing. Beyond
the zod schema shape, it enforces and unit-tests these rules:

- Every crux's `divides` and `positions[].viewpoint` resolve to real
  viewpoints, and it gives a position for each viewpoint it divides. A crux
  has a tension and no body, and stays within the limits in
  `content/AUTHORING.md`.
- Every chart needs at least one source — nothing is presented as a fact
  without a quoted source — and every source footnote in its body resolves.
- Every citation names quotes in `quotes/`, with the words of each that back
  it, which must hold every figure the claim states; or a chart a card shows,
  at one of its observations. Every card's visual names a chart in `charts/`
  at an observation of it, or quotes in `quotes/`.
- Every chart in `charts/` is shown by a preview or a card, and none in
  `extra-charts/` is; every quote in `quotes/` is cited, shown on a card or
  drawn on by a chart in `charts/`, and none in `extra-quotes/` is. Extra
  charts are held to the same per-chart checks.
- Every preview chart is on a viewpoint's card, and every viewpoint shows a
  preview chart on a card or cites a quote one draws on.
- A topic needs at least 1 chart and at least 2 viewpoints.
- No body links to `#principle-…`: principles are not linked items.
- A viewpoint's text and its `.links.yaml` agree, and every passage has been
  checked against its evidence as it now reads.

The full list, with charts and figures, is the table in
`content/AUTHORING.md`, "What the build enforces".

`pnpm check:figures` extends the sourcing rule to prose: a money, percentage
or thousands figure asserted in any markdown body must appear in a quoted
source on the same topic. It runs in CI.

## Adding a topic

**Follow [`content/WORKFLOW.md`](content/WORKFLOW.md)** — the seven stages a
human editor and an agent go through to produce a topic, from choosing it to
publishing, with the review points between them.

**Read [`content/AUTHORING.md`](content/AUTHORING.md) first.** It is the
authoring guide: how to build a chart and its observations,
the sourcing and time-series rules, what makes a viewpoint a steelman and
how it is laid out and worded, the prose patterns to avoid, which rules the build enforces and which are
editorial judgement, and a checklist to run before opening a PR.

Data files behind our sources are kept outside this repo, because we don't hold
the rights to many of them. [`content/SOURCE-FILES.md`](content/SOURCE-FILES.md)
says where they are.

Then add a new directory under `content/topics/`, following the structure
above, and run `pnpm check:integrity` and `pnpm check:figures` before
publishing to check the new content validates.

## Licence

Code is MIT — see [`LICENSE`](LICENSE). Editorial content under `content/`
is CC BY 4.0 — see [`content/LICENSE`](content/LICENSE), which also states
the boundary: the quoted source material inside each chart file is not Steelview's
to license and carries its own terms.

### Viewpoint format

A viewpoint's file is its `name` in frontmatter, a one-sentence summary, then
four to six `###` sections, read on the topic page as a walkthrough with one
chart per section. Each heading is one claim, and read alone the headings make
the whole case for the summary; two or three short
sentences under each say what to notice in the chart, whose choice follows from
the section's first citation. It is written for a middle-school
reader: short sentences, everyday words, citation text that states the point
and leaves figures and sources to the chart it opens, and concessions that
open with "While" and say why they do not change the conclusion.
[`content/AUTHORING.md`](content/AUTHORING.md#write-an-argument-someone-can-follow)
is the full specification; `us-iran-war` is the model for how headings build an
argument.

### Evidence in viewpoints and charts

The [authoring guide](content/AUTHORING.md#charts) is the
authoritative specification for titles, detailed findings, linked pills, graph
narratives, context, subtleties, source footnotes and collapsed methodology.
Use its checklist when adding or revising charts and viewpoints.

If bundled Chromium cannot run locally, browser tests can use installed Chrome:
`PLAYWRIGHT_CHANNEL=chrome pnpm test:e2e`.
