import { appendFileSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import type { FullConfig, FullResult, Reporter, Suite, TestCase, TestResult } from "@playwright/test/reporter";

/**
 * The staging run in numbers (docs/learn/launch/STAGING-ACCEPTANCE.md, "Record"):
 * each tier's passed, failed and waiting tests, the numbers the checks
 * reported (`metric()` in lib.ts), what they found (`finding()`), and the one
 * row to add to the record. Written to `<outputFile>.json` and `.md`, and to
 * the GitHub run's summary when there is one.
 */

interface Row {
  readonly tier: string;
  readonly title: string;
  readonly outcome: "passed" | "failed" | "skipped" | "flaky";
  readonly ms: number;
  readonly why: string;
  readonly metrics: Record<string, string>;
  readonly findings: string[];
  readonly error: string;
}

const TIERS = ["t0", "t1", "t2", "t3", "t4", "t5"] as const;

/**
 * The run's numbers: a number one test reports is kept as it is; one that
 * many report (T2's `page.loadMs` from every page) becomes how many, the
 * median, the largest and the sum.
 */
function gather(rows: readonly Row[]): Record<string, string> {
  const all = new Map<string, string[]>();
  for (const r of rows) for (const [k, v] of Object.entries(r.metrics)) all.set(k, [...(all.get(k) ?? []), v]);
  const out: Record<string, string> = {};
  for (const [k, values] of all) {
    const numbers = values.map(Number);
    if (values.length === 1 || numbers.some((n) => !Number.isFinite(n))) {
      out[k] = values.at(-1)!;
      continue;
    }
    const sorted = [...numbers].sort((a, b) => a - b);
    out[k] = `n=${sorted.length} median=${sorted[Math.floor(sorted.length / 2)]!} max=${sorted.at(-1)!} sum=${sorted.reduce((a, b) => a + b, 0)}`;
  }
  return out;
}

export default class StagingReporter implements Reporter {
  readonly #outputFile: string;
  readonly #rows = new Map<string, Row>();
  #started = new Date();
  #base = "";

  constructor(options: { outputFile?: string } = {}) {
    this.#outputFile = options.outputFile ?? "test-results/staging-summary";
  }

  onBegin(config: FullConfig, _suite: Suite): void {
    this.#started = new Date();
    this.#base = String(config.projects[0]?.use.baseURL ?? "");
  }

  onTestEnd(test: TestCase, result: TestResult): void {
    const annotations = [...test.annotations, ...(result.annotations ?? [])];
    const seen = new Set<string>();
    const metrics: Record<string, string> = {};
    const findings: string[] = [];
    let why = "";
    for (const a of annotations) {
      const key = `${a.type}\u0000${a.description ?? ""}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const text = a.description ?? "";
      if (a.type === "metric") {
        const at = text.indexOf("=");
        if (at > 0) metrics[text.slice(0, at)] = text.slice(at + 1);
      } else if (a.type === "finding") findings.push(text);
      else if (a.type === "skip" || a.type === "fixme") why = text;
    }
    const outcome = test.outcome();
    this.#rows.set(test.id, {
      tier: test.parent.project()?.name ?? "",
      title: test.titlePath().slice(3).join(" › ") || test.title,
      outcome: outcome === "expected" ? "passed" : outcome === "unexpected" ? "failed" : outcome,
      ms: result.duration,
      why,
      metrics,
      findings,
      error: (result.error?.message ?? "").replace(/\u001b\[[0-9;]*m/g, "").split("\n").slice(0, 6).join("\n"),
    });
  }

  onEnd(result: FullResult): void {
    const rows = [...this.#rows.values()];
    const metrics = gather(rows);
    const tiers = Object.fromEntries(
      TIERS.map((t) => {
        const mine = rows.filter((r) => r.tier === t);
        return [
          t,
          {
            tests: mine.length,
            passed: mine.filter((r) => r.outcome === "passed" || r.outcome === "flaky").length,
            failed: mine.filter((r) => r.outcome === "failed").length,
            skipped: mine.filter((r) => r.outcome === "skipped").length,
          },
        ];
      }),
    );
    const run = process.env["GITHUB_RUN_ID"] === undefined ? "" : `${process.env["GITHUB_SERVER_URL"] ?? "https://github.com"}/${process.env["GITHUB_REPOSITORY"] ?? ""}/actions/runs/${process.env["GITHUB_RUN_ID"]}`;
    const short = (sha: string | undefined): string => (sha === undefined || sha === "" ? "?" : sha.slice(0, 8));
    const cell = (t: (typeof TIERS)[number]): string => {
      const n = tiers[t]!;
      if (n.tests === 0) return "not run";
      return `${n.failed === 0 ? "pass" : "FAIL"} ${n.passed}/${n.tests - n.skipped}${n.skipped > 0 ? ` (+${n.skipped} waiting)` : ""}`;
    };
    const date = this.#started.toISOString().slice(0, 16).replace("T", " ");
    const record = `| ${date} UTC | ${short(metrics["webSha"])} | ${short(metrics["apiSha"])} | ${TIERS.map(cell).join(" | ")} | ${run === "" ? "local" : `[run](${run})`} |`;

    const summary = { base: this.#base, startedAt: this.#started.toISOString(), status: result.status, durationMs: Date.now() - this.#started.getTime(), tiers, metrics, record, run, tests: rows };
    const md: string[] = [
      `# Staging acceptance: ${this.#base}`,
      "",
      `${result.status} · ${date} UTC · ${Math.round(summary.durationMs / 1000)} s${run === "" ? "" : ` · ${run}`}`,
      "",
      "| Date | Web | API | T0 | T1 | T2 | T3 | T4 | T5 | Run |",
      "|---|---|---|---|---|---|---|---|---|---|",
      record,
      "",
      "## Numbers",
      "",
      ...Object.entries(metrics).map(([k, v]) => `- ${k}: ${v}`),
      "",
    ];
    for (const t of TIERS) {
      const mine = rows.filter((r) => r.tier === t);
      if (mine.length === 0) continue;
      md.push(`## ${t.toUpperCase()}`, "");
      for (const r of mine) {
        const mark = r.outcome === "failed" ? "✗" : r.outcome === "skipped" ? "…" : "✓";
        md.push(`- ${mark} ${r.title}${r.outcome === "skipped" && r.why !== "" ? `: ${r.why}` : ""}`);
        if (r.outcome === "failed" && r.error !== "") md.push("", "  ```", ...r.error.split("\n").map((l) => `  ${l}`), "  ```");
        for (const f of r.findings) md.push(`  - ${f.replaceAll("\n", "\n    ")}`);
      }
      md.push("");
    }
    const out = resolve(this.#outputFile);
    mkdirSync(dirname(out), { recursive: true });
    writeFileSync(`${out}.json`, `${JSON.stringify(summary, null, 2)}\n`);
    writeFileSync(`${out}.md`, `${md.join("\n")}\n`);
    const step = process.env["GITHUB_STEP_SUMMARY"];
    if (step !== undefined && step !== "") appendFileSync(step, `${md.join("\n")}\n`);
    process.stdout.write(`\nStaging summary: ${out}.md\n${record}\n`);
  }

  printsToStdio(): boolean {
    return false;
  }
}
