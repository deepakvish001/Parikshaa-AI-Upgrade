#!/usr/bin/env node
/**
 * The content validator's JSON report as a short Markdown page: the nightly content run's summary
 * (.github/workflows/content-nightly.yml, plan P00b).
 *
 *   node scripts/content-validate.mjs content/samples --mutate --json > report.json
 *   node scripts/content-report.mjs report.json >> "$GITHUB_STEP_SUMMARY"
 *
 * How many items pass, by type; every failing item with its errors; the weakest tests by mutation score; every
 * warning. Given a path it exits 0 whatever the report says: whether the run failed is the validator's exit code. A
 * missing, empty or unreadable report (the validator stopped before it wrote one) says so instead.
 */
import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

/** At most this many errors per failing item, and lines in the mutation table. */
const MAX_ERRORS = 5;
const MAX_MUTATION_ROWS = 10;

/** One line of report text, safe in a Markdown table cell and a list item. */
const cell = (text) => String(text).replace(/\s+/g, " ").replace(/\|/g, "\\|").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const killedShare = (stat) => {
  const m = /^(\d+)\/(\d+)$/.exec(String(stat));
  return m === null || Number(m[2]) === 0 ? null : Number(m[1]) / Number(m[2]);
};

/** @param {{ global?: string[], items?: Array<{ type: string, slug: string, skipped?: boolean, errors?: string[], warnings?: string[], stats?: Record<string, unknown> }> }} report */
export function summarize(report) {
  const global = report.global ?? [];
  const done = (report.items ?? []).filter((r) => r.skipped !== true);
  const failed = done.filter((r) => (r.errors ?? []).length > 0);
  const lines = [];
  const verdict = failed.length === 0 && global.length === 0 ? "all pass" : "FAILED";
  lines.push(`### Content run: ${done.length - failed.length}/${done.length} items pass (${verdict})`, "");

  if (global.length > 0) {
    lines.push(`**Bundle errors (${global.length})**`, "");
    for (const g of global) lines.push(`- ${cell(g)}`);
    lines.push("");
  }

  const byType = new Map();
  for (const r of done) {
    const t = byType.get(r.type) ?? { pass: 0, all: 0 };
    t.all++;
    if ((r.errors ?? []).length === 0) t.pass++;
    byType.set(r.type, t);
  }
  if (byType.size > 0) {
    lines.push("| Type | Pass | Items |", "|---|---:|---:|");
    for (const [type, t] of [...byType].sort(([a], [b]) => a.localeCompare(b))) lines.push(`| ${cell(type)} | ${t.pass} | ${t.all} |`);
    lines.push("");
  }

  if (failed.length > 0) {
    lines.push(`**Failing (${failed.length})**`, "");
    for (const r of failed) {
      const errors = r.errors ?? [];
      lines.push(`- \`${cell(r.type)} ${cell(r.slug)}\``);
      for (const e of errors.slice(0, MAX_ERRORS)) lines.push(`  - ${cell(e)}`);
      if (errors.length > MAX_ERRORS) lines.push(`  - … and ${errors.length - MAX_ERRORS} more`);
    }
    lines.push("");
  }

  const scored = done
    .map((r) => ({ r, share: killedShare(r.stats?.mutation) }))
    .filter((x) => x.share !== null)
    .sort((a, b) => a.share - b.share || a.r.slug.localeCompare(b.r.slug));
  if (scored.length > 0) {
    lines.push(`**Mutation: the weakest tests (${Math.min(scored.length, MAX_MUTATION_ROWS)} of ${scored.length})**`, "");
    lines.push("| Item | Mutants killed |", "|---|---:|");
    for (const { r } of scored.slice(0, MAX_MUTATION_ROWS)) lines.push(`| ${cell(r.slug)} | ${cell(r.stats.mutation)} |`);
    lines.push("");
  }

  const warned = done.filter((r) => (r.warnings ?? []).length > 0);
  if (warned.length > 0) {
    lines.push(`<details><summary>Warnings (${warned.length} items)</summary>`, "");
    for (const r of warned) for (const w of r.warnings) lines.push(`- \`${cell(r.slug)}\`: ${cell(w)}`);
    lines.push("", "</details>", "");
  }
  return lines.join("\n");
}

export function summarizeFile(path) {
  let text;
  try {
    text = readFileSync(path, "utf8");
  } catch {
    return `### Content run: no report\n\nThe validator wrote no report (${cell(path)} is missing): see the step's log.\n`;
  }
  if (text.trim() === "") return "### Content run: no report\n\nThe report is empty: the validator stopped before it finished (exit code 2 is a usage or setup error). See the step's log.\n";
  try {
    return summarize(JSON.parse(text));
  } catch {
    return "### Content run: unreadable report\n\nThe report is not the validator's JSON. See the step's log.\n";
  }
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const path = process.argv[2];
  if (path === undefined) {
    process.stderr.write("usage: node scripts/content-report.mjs <report.json>\n");
    process.exit(2);
  }
  process.stdout.write(summarizeFile(path));
}
