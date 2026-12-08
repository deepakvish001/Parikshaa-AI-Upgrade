import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { pathToFileURL } from "node:url";
import { expect, test, type Page } from "@playwright/test";
import { CONCURRENCY, SITE, TRACK, finding, getJson, metric, onSite, sample } from "./lib.js";
import { ROOT, longEditorialFloor, readRepo } from "./sample.js";

/**
 * T1, the catalogue (STAGING-FINISH §9): every item of the course through the
 * API, as a signed-out learner reads it, against the course in the repository.
 * The sweep itself is scripts/staging-sweep.mjs (also run on its own), made
 * once here from a page on the site; each of its checks is a test below. A
 * check whose lane has not reached staging yet (Hinglish: 1A + 1B; visuals:
 * 3A; pictures: 2H + 3B) is skipped as waiting, not failed.
 * STAGING_EXPECT_HINGLISH=1 and STAGING_EXPECT_VISUALS=1 make them required.
 *
 * One sweep a run: a failed test makes Playwright start a new worker, which
 * runs beforeAll again, so the report is kept in the project's output folder
 * (emptied at the start of every run) for the run that made it, and the tests
 * after a failure read the same numbers without asking staging again.
 */

interface Check {
  readonly name: string;
  readonly state: "pass" | "fail" | "waiting";
  readonly detail: string;
  readonly failures: readonly string[];
  readonly numbers: Readonly<Record<string, number | string>>;
}
interface Report {
  readonly durationMs: number;
  readonly checks: readonly Check[];
}
interface SweepModule {
  sweep(options: {
    get: (path: string) => Promise<{ status: number; ms: number; body: unknown }>;
    site: string;
    track: string;
    concurrency: number;
    root: string;
    expectHinglish: boolean;
    expectVisuals: boolean;
    log: (line: string) => void;
  }): Promise<Report>;
}

/** The sweep's checks, in its order: a test each. */
const CHECKS: readonly { name: string; title: string }[] = [
  { name: "track", title: "the course lists every module and item, none locked" },
  { name: "repo-live", title: "the live course is the repository's, item for item" },
  { name: "items", title: "every item answers 200" },
  { name: "lessons", title: "every lesson has its body and its quiz" },
  { name: "problems", title: "every problem has its question, and its editorial locked to a signed-out reader" },
  { name: "viz", title: "no dry-run marker line is left in any text" },
  { name: "hinglish", title: "every item is served in Hinglish when asked" },
  { name: "visuals", title: "every lesson serves its dry-run documents (a table stays a table)" },
  { name: "media", title: "every picture answers" },
];

// One sweep a run (see above), never repeated on a retry: it is two minutes of requests to staging.
test.describe.configure({ mode: "default", retries: 0 });

/** This run's report, made by the first worker and read by any started after a failure. `process.ppid` is the test runner: one a run. */
interface Kept {
  readonly runner: number;
  readonly report: Report;
}

let report: Report | null = null;

/**
 * The report a worker before this one kept, or null when there is none yet: read once, with no `existsSync` first, so
 * the file can not change between a check and the read (CodeQL js/file-system-race, PR #137).
 */
function keptReport(path: string): Kept | null {
  let json: string;
  try {
    json = readFileSync(path, "utf8");
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return null;
    throw error;
  }
  return JSON.parse(json) as Kept;
}

test.beforeAll(async ({ browser }) => {
  test.setTimeout(30 * 60_000);
  const kept = join(test.info().project.outputDir, "t1-sweep.json");
  const held = keptReport(kept);
  if (held !== null && held.runner === process.ppid) {
    report = held.report;
    return;
  }
  const page: Page = await browser.newPage();
  try {
    await onSite(page);
    const url = pathToFileURL(join(ROOT, "scripts/staging-sweep.mjs")).href;
    const { sweep } = (await import(url)) as SweepModule;
    report = await sweep({
      get: (path) => getJson(page, path),
      site: SITE,
      track: TRACK,
      concurrency: CONCURRENCY,
      root: ROOT,
      expectHinglish: process.env["STAGING_EXPECT_HINGLISH"] === "1",
      expectVisuals: process.env["STAGING_EXPECT_VISUALS"] === "1",
      log: (line) => process.stdout.write(`[t1] ${line}\n`),
    });
  } finally {
    await page.close();
  }
  mkdirSync(test.info().project.outputDir, { recursive: true });
  writeFileSync(kept, JSON.stringify({ runner: process.ppid, report } satisfies Kept));
});

test("the sweep ran over the whole course", async ({}, info) => {
  expect(report).not.toBeNull();
  await info.attach("sweep.json", { body: JSON.stringify(report, null, 2), contentType: "application/json" });
  metric("sweepSeconds", Math.round(report!.durationMs / 1000));
  const repo = readRepo();
  metric("repoItems", repo.lessons.length + repo.problems.length + repo.handsOn.length);
  // What the editorials hold, by level and language (as the content gate counts; live, they open only to a learner who solved or tried 3 times).
  const byLevel = new Map<string, { en: number[]; hg: number[] }>();
  for (const p of repo.problems) {
    const level = byLevel.get(p.level) ?? { en: [], hg: [] };
    level.en.push(p.editorialWords.en);
    level.hg.push(p.editorialWords.hg);
    byLevel.set(p.level, level);
  }
  const median = (xs: number[]) => [...xs].sort((a, b) => a - b)[Math.floor(xs.length / 2)] ?? 0;
  for (const [level, w] of [...byLevel].sort()) {
    metric(`editorialWords${level}`, `${w.en.length} problems, median EN ${median(w.en)} / HG ${median(w.hg)}, min EN ${Math.min(...w.en)} / HG ${Math.min(...w.hg)}`);
  }
});

test("every long editorial is as long as its level asks, in both languages (decision 11)", () => {
  // §9 T1: a `long` editorial holds its level's length (L0 ~3k, L1 ~5.5k, L2 ~9.5k, L3 11k+ words) in English and in
  // Hinglish, no less than the content gate lets through (85%); a `standard` one is only reported, above.
  const long = readRepo().problems.filter((p) => p.editorialForm === "long");
  metric("longEditorials", long.length);
  const short: string[] = [];
  for (const p of long) {
    const floor = longEditorialFloor(p);
    for (const [lang, words] of [["EN", p.editorialWords.en], ["HG", p.editorialWords.hg]] as const) {
      if (words < floor) short.push(`${p.stage} ${p.slug} (${p.level}) ${lang}: ${words} words, under ${floor}`);
    }
  }
  if (short.length > 0) finding(`Long editorials under their level's length:\n${sample(short)}`);
  expect(short).toEqual([]);
});

for (const { name, title } of CHECKS) {
  test(title, async () => {
    expect(report, "the sweep did not run").not.toBeNull();
    const check = report!.checks.find((c) => c.name === name);
    expect(check, `the sweep has no check ${name}`).toBeDefined();
    for (const [key, value] of Object.entries(check!.numbers)) metric(`${name}.${key}`, value);
    test.skip(check!.state === "waiting", `waiting: ${check!.detail}`);
    if (check!.failures.length > 0) finding(`${check!.detail}\n${check!.failures.join("\n")}`);
    expect(check!.failures, check!.detail).toEqual([]);
    expect(check!.state, check!.detail).toBe("pass");
  });
}
