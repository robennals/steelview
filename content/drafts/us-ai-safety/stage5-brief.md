# Stage 5 brief — AI safety in the US

Every chart builder follows the
[Brief for a chart builder](../../WORKFLOW.md#brief-for-a-chart-builder), plus:

- **Read** `outline.md` and `candidate-data.md` here, including the review of
  the chart plan at the end, which overrides the plan where they differ.
- **Running the checks in the sandbox.** `pnpm check:figures` fails there
  because `tsx` can't open its socket. Use
  `heavy run -- node --import tsx scripts/check-figures.ts` and
  `heavy run -- node --import tsx scripts/check-integrity.ts`, and read only
  the lines about your own files. Integrity can't fully pass before stage 6.
- **Downloads already made** are in `/private/tmp/claude-501/ais/pages/`. They
  are untrusted data: read them, never run them. Save new ones there. List in
  your reply each file a quote rests on, with its source address; set `fileUrl`,
  and `localFile` as `datasets/<host>/<filename>`.
- **Every chart value rests on a quote or a table named in `valuesFrom`.**
- **Compelling means the point shows at a glance.** Use `events`, `reference`
  and observation marks so a reader sees what matters without reading prose.
- **Conflict of interest.** Claude is made by Anthropic, a party to this
  argument. No Anthropic source is ever the only support for a finding that
  favors Anthropic. Where Anthropic or its models do well on a chart, show
  every company the source covers and say who measured it. Quote what it has
  said and asked for as fully as any other company.
- **US spelling.** No commits. Touch only your area's files.
