/**
 * A first pass for the chart-form-review skill: lists every chart in the
 * topics given (default: all) with its form and the shape of its data, and
 * flags what the rules in AUTHORING.md ("Pick the form by the chart's job",
 * "What a line's stroke means") say to look at. A flag is a question for the
 * reviewer, not a verdict; the build catches only the certain cases.
 *
 *   node --import tsx .claude/skills/chart-form-review/inventory.ts [topic ...] [--used]
 *
 * `--used` limits it to charts/ (what the cards show), skipping extra-charts/.
 */
import fs from 'node:fs';
import path from 'node:path';
import { parse } from 'yaml';
import { DATED_LABEL } from '@/lib/content/validate';
import { comparePeriods } from '@/lib/content/period';

type Line = { name: string; points: Array<{ period: string; status?: string }>; source?: unknown };
type Reading = { id: string; lines: Line[]; stacked?: boolean; alongside?: string };
type Break = { period: string; label: string; note?: string; lines?: string[] };
type Series = { readings: Reading[]; breaks?: Break[]; coverage: { from: string; to: string } };
type Row = { label: string };
type Bar = { kind: string; items?: Row[]; rows?: Row[]; sort?: string; notATimeSeries?: string; series?: unknown[] };

const args = process.argv.slice(2);
const usedOnly = args.includes('--used');
const root = 'content/topics';
const topics = args.filter(a => !a.startsWith('--'));
const chosen = topics.length > 0 ? topics : fs.readdirSync(root).filter(t => fs.statSync(path.join(root, t)).isDirectory());

const ORDINAL = /\b(aged?|under \d|\d+ and over|or more|decile|quintile|percentile|band)\b|^\d+\s*(?:[–-]|to)\s*\d+\b/i;
const NOT_A_CHANGE = /part[- ]year|partial|provisional|preliminary|January to|to date|so far/i;

function flagsForSeries(s: Series): string[] {
  const flags: string[] = [];
  const names = new Set(s.readings.flatMap(r => r.lines.map(l => l.name)));
  for (const r of s.readings) {
    const own = r.lines.length + (r.alongside ? 1 : 0);
    if (!r.stacked && own > 4) flags.push(`reading "${r.id}" draws ${own} lines on one plot: small multiples, or readings behind "Show as"?`);
    if (r.alongside) flags.push(`reading "${r.id}" has a second axis: could one unit (an index, a share) do?`);
    for (const l of r.lines) {
      if (l.points.length === 2) flags.push(`line "${l.name}" has two points: does the source publish the years between? If not, say so in the coverage note`);
    }
  }
  for (const b of s.breaks ?? []) {
    if (names.size > 1 && !b.lines) flags.push(`break "${b.label}" dashes all ${names.size} lines: did every one change? If not, name them in \`lines:\``);
    if (NOT_A_CHANGE.test(b.label)) flags.push(`break "${b.label}" reads like a part year or provisional figure: that is a point \`status\`, not a measurement change`);
  }
  return flags;
}

function flagsForBars(b: Bar): string[] {
  const rows = b.items ?? b.rows ?? [];
  const labels = rows.map(r => r.label);
  const dated = labels.filter(l => DATED_LABEL.test(l)).length;
  const flags: string[] = [];
  if (rows.length === 1) flags.push('one row: a key figure, or bars with something to compare it to?');
  if (dated === rows.length && rows.length >= 2) {
    flags.push(b.notATimeSeries ? `rows are all dates, kept as bars because: "${b.notATimeSeries}" — is that right?` : 'rows are all dates: a series (the build rejects this)');
  } else if (dated >= 2 && dated / rows.length >= 0.5) {
    flags.push(`${dated} of ${rows.length} rows are dates: is part of this a time series hiding among other rows?`);
  }
  if (b.kind !== 'compositionBar' && b.sort !== 'none' && labels.filter(l => ORDINAL.test(l)).length >= Math.max(2, rows.length / 2)) {
    flags.push('rows look ordered (age bands, ranges): keep their own order with `sort: none`');
  }
  return flags;
}

for (const topic of chosen) {
  for (const folder of usedOnly ? ['charts'] : ['charts', 'extra-charts']) {
    const dir = path.join(root, topic, folder);
    if (!fs.existsSync(dir)) continue;
    for (const file of fs.readdirSync(dir).filter(f => f.endsWith('.md')).sort()) {
      const front = parse(fs.readFileSync(path.join(dir, file), 'utf8').split(/^---$/m)[1] ?? '') ?? {};
      let shape: string;
      let flags: string[];
      if (front.series) {
        const s = front.series as Series;
        const lines = new Set(s.readings.flatMap(r => r.lines.map(l => l.name))).size;
        const most = Math.max(...s.readings.flatMap(r => r.lines.map(l => l.points.length)));
        const span = [s.coverage.from, s.coverage.to].sort(comparePeriods).join('–');
        shape = `series, ${lines} line${lines === 1 ? '' : 's'}, up to ${most} points, ${span}, ${(s.breaks ?? []).length} break(s)`;
        flags = flagsForSeries(s);
      } else if (front.comparison || front.figure) {
        const b = (front.comparison ? { kind: 'comparison', ...front.comparison } : front.figure) as Bar;
        const rows = b.items ?? b.rows;
        shape = `${b.kind}${rows ? `, ${rows.length} rows` : ''}`;
        flags = ['comparison', 'barChart', 'compositionBar'].includes(b.kind) ? flagsForBars(b) : [];
      } else {
        continue;
      }
      console.log(`${flags.length ? '?' : ' '} ${topic}/${folder}/${file} — ${shape}`);
      for (const flag of flags) console.log(`    - ${flag}`);
    }
  }
}
