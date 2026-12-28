import { readFileSync } from "node:fs";
import { expect, test, type Page } from "@playwright/test";
import { SEED, asked, finding, metric, onSite, type Fetched } from "./lib.js";
import { as, learner, post } from "./learner.js";
import { pick, readRepo, seeded, STAGES, type RepoProblem } from "./sample.js";
import { TRACE_GAPS } from "./trace-gaps.js";

/**
 * T3, the judge on staging (STAGING-FINISH §9; GO-LIVE C3): real submissions
 * from a learner, each judged as a learner's is, against what the repository
 * says they must get.
 *
 *   - one DSA problem a stage (by the seed): the reference in C++, Java and
 *     Python Accepted; the repository's own wrong solution Wrong answer; an
 *     endless loop Time limit; a syntax error Compile error;
 *   - the 14 custom-checker problems (S4 constructive-basics): the reference
 *     Accepted (another valid answer than the sample's is fine) and a near
 *     miss Wrong answer;
 *   - the 3 anti-hash problems (S4 hashing-pitfalls): the splitmix reference
 *     Accepted, the plain unordered_map Time limit (only while the runner's
 *     libstdc++ has the bucket primes the tests were made for, g++ 13.3);
 *   - a problem whose tests are in storage (canteen-queue-rotation) Accepted;
 *   - the 3 problems with the most tests (53, 50, 49): the Java and Python
 *     references Accepted inside the submission's time budget (practice.ts
 *     SUBMIT_WALL_MS, `SUBMIT_BUDGET_MS` here). Every submission's time, from
 *     the learner's side and without the waits below, is a metric
 *     (`judge.ms.<problem>.<what>`); one of these past half the budget is a
 *     finding: the budget is then too close to what a right program needs.
 *
 * Every verdict also keeps its hidden tests hidden: no input, expected output
 * or program output of a hidden case comes back. Once a problem is solved
 * (~24 of them) its editorial opens, with its dry runs (3A): never a raw marker
 * without `embeds=1`; with it, a marker for each dry run served and none for
 * one not served; no more than the repository's. With STAGING_EXPECT_VISUALS=1,
 * exactly the repository's, but for a problem whose trace the harness does not
 * build yet (trace-gaps.ts: ~28 of S0-S5's, CONTENT-TODO Kaam 3, the owner's),
 * which shows its alt text, reported as a finding.
 * ~76 submissions on the one runner, one at a time, from one learner kept for
 * the run: one the submit limit or a busy judge turns away is sent again after
 * the wait it asks for (`judged`). STAGING_T3=1 only, at night IST.
 */

test.describe.configure({ mode: "default", retries: 0 });
test.skip(!asked("STAGING_T3"), "Submits ~76 programs to staging's judge: run with STAGING_T3=1 (at night IST)");

type Status = "passed" | "wrong_answer" | "time_limit" | "compile_error";

interface Submission {
  readonly group: string;
  readonly problem: string;
  readonly language: string;
  readonly what: string;
  readonly source: string;
  readonly expect: Status;
}

/**
 * What practice.ts gives one Submit on the runner (`SUBMIT_WALL_MS`: its compile and tests, a test starting only while
 * its whole limit fits). Kept here as a number: the staging run does not load the API's code.
 */
const SUBMIT_BUDGET_MS = 60_000;
/** How many of the problems with the most tests are judged in Java and Python (the slow starts). */
const MANY_TESTS = 3;

/** Never ends: the volatile keeps the compiler from removing the loop. */
const ENDLESS = "int main() { volatile unsigned long long x = 0; for (;;) x = x + 1; }\n";
const BROKEN = "int main( { return 0; }\n";

const read = (file: string): string => readFileSync(file, "utf8");
const reference = (p: RepoProblem, lang: string) => p.solutions.find((s) => s.role === "reference" && s.lang === lang);
const wrong = (p: RepoProblem, verdict: string, lang?: string) => p.solutions.find((s) => s.role === "wrong" && s.expect === verdict && (lang === undefined || s.lang === lang));

function submissions(): Submission[] {
  const repo = readRepo();
  const random = seeded(`judge:${SEED}`);
  const out: Submission[] = [];
  const three = ["cpp", "java", "python"] as const;
  for (const stage of STAGES) {
    const candidates = repo.problems.filter(
      (p) => p.stage === stage && p.checker === "exact" && three.every((l) => p.languages.includes(l) && reference(p, l) !== undefined) && wrong(p, "WA") !== undefined,
    );
    const p = pick(candidates, 1, random)[0];
    if (p === undefined) continue;
    for (const l of three) out.push({ group: `${stage} basics`, problem: p.slug, language: l, what: `reference (${l})`, source: read(reference(p, l)!.file), expect: "passed" });
    const w = wrong(p, "WA")!;
    out.push({ group: `${stage} basics`, problem: p.slug, language: w.lang, what: `wrong (${w.lang})`, source: read(w.file), expect: "wrong_answer" });
    out.push({ group: `${stage} basics`, problem: p.slug, language: "cpp", what: "endless loop (cpp)", source: ENDLESS, expect: "time_limit" });
    out.push({ group: `${stage} basics`, problem: p.slug, language: "cpp", what: "syntax error (cpp)", source: BROKEN, expect: "compile_error" });
  }
  for (const p of repo.problems.filter((x) => x.chapter === "constructive-basics" && x.checker === "custom")) {
    const ref = reference(p, "cpp");
    const near = wrong(p, "WA");
    if (ref !== undefined) out.push({ group: "custom checker", problem: p.slug, language: "cpp", what: "reference (cpp)", source: read(ref.file), expect: "passed" });
    if (near !== undefined) out.push({ group: "custom checker", problem: p.slug, language: near.lang, what: `near miss (${near.lang})`, source: read(near.file), expect: "wrong_answer" });
  }
  for (const p of repo.problems.filter((x) => x.slug.endsWith("-anti-hash"))) {
    const ref = reference(p, "cpp");
    const slow = wrong(p, "TLE", "cpp");
    if (ref !== undefined) out.push({ group: "anti-hash", problem: p.slug, language: "cpp", what: "splitmix reference (cpp)", source: read(ref.file), expect: "passed" });
    if (slow !== undefined) out.push({ group: "anti-hash", problem: p.slug, language: "cpp", what: "plain unordered_map (cpp)", source: read(slow.file), expect: "time_limit" });
  }
  // The most tests, so the most starts of a JVM or an interpreter: what the submission's time budget must hold.
  const many = repo.problems
    .filter((p) => p.checker === "exact" && (["java", "python"] as const).every((l) => p.languages.includes(l) && reference(p, l) !== undefined))
    .sort((a, b) => b.tests - a.tests || a.slug.localeCompare(b.slug))
    .slice(0, MANY_TESTS);
  for (const p of many) {
    for (const l of ["java", "python"] as const) out.push({ group: "many tests", problem: p.slug, language: l, what: `reference (${l}, ${p.tests} tests)`, source: read(reference(p, l)!.file), expect: "passed" });
  }
  const stored = repo.problems.find((p) => p.slug === "canteen-queue-rotation");
  const storedRef = stored === undefined ? undefined : reference(stored, "cpp");
  if (storedRef !== undefined) out.push({ group: "tests in storage", problem: "canteen-queue-rotation", language: "cpp", what: "reference (cpp)", source: read(storedRef.file), expect: "passed" });
  return out;
}

interface Verdict {
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  /** Why the judge stopped before the last test (practice.ts SUBMIT_STOP): `failures`, `wall`; null when every test ran. */
  readonly stopped?: string | null;
  readonly cases: readonly { readonly visible: boolean; readonly input: string | null; readonly expectedOutput: string | null; readonly stdout: string | null }[];
}

const all = submissions();
const visualsOf = new Map(readRepo().problems.map((p) => [p.slug, p.visuals]));
/** STAGING_EXPECT_VISUALS=1: the editorial's dry runs are checked even while the API serves none (`visuals: []`, before 3A). */
const EXPECT_VISUALS = process.env["STAGING_EXPECT_VISUALS"] === "1";
/** A marker in Markdown: `[[visual:<id>]]` or `[[img:<key>]]` (core content-markers.ts). */
const RAW_MARKER = /\[\[(?:visual|img):/;

/**
 * A submission, sent again while staging asks to wait: the learner's submit limit (429 `too_many_runs`: 10 at once,
 * then one every 5 s) and a busy judge (503 `judge_busy`, Retry-After 30). Both refuse before anything is judged or
 * recorded, so sending again is safe. How long it waited goes into the report.
 */
async function judged(page: Page, token: string, s: Submission): Promise<{ got: Fetched; waitedMs: number }> {
  let waitedMs = 0;
  for (let attempt = 1; ; attempt += 1) {
    const got = await post(page, `/problems/${s.problem}/submit`, token, { answer: s.source, language: s.language });
    const error = /"error"\s*:\s*"([a-z_]+)"/.exec(got.text)?.[1];
    const wait = (got.status === 429 && error === "too_many_runs") || (got.status === 503 && error === "judge_busy");
    if (!wait || attempt === 8) return { got, waitedMs };
    const asked = Number.parseInt(got.retryAfter ?? "", 10);
    const ms = Number.isFinite(asked) && asked > 0 ? Math.min(asked, 60) * 1_000 : 6_000;
    await page.waitForTimeout(ms);
    waitedMs += ms;
  }
}

test("the judge's plan: one problem a stage, the 14 custom checkers, the 3 anti-hash problems, tests in storage, the most tests", () => {
  metric("submissions", all.length);
  expect(new Set(all.filter((s) => s.group.endsWith("basics")).map((s) => s.group)).size, "a problem in every stage").toBe(STAGES.length);
  expect(new Set(all.filter((s) => s.group === "custom checker").map((s) => s.problem)).size).toBe(14);
  expect(new Set(all.filter((s) => s.group === "anti-hash").map((s) => s.problem)).size).toBe(3);
  expect(all.some((s) => s.group === "tests in storage")).toBe(true);
  expect(all.filter((s) => s.group === "many tests")).toHaveLength(2 * MANY_TESTS);
  // Each known gap is a problem of the repository with a dry run: a slug renamed or fixed away is taken off the list.
  const repo = new Map(readRepo().problems.map((p) => [p.slug, p.visuals]));
  expect([...TRACE_GAPS].filter((slug) => (repo.get(slug) ?? 0) === 0), "trace-gaps.ts names repository problems with a dry run").toEqual([]);
});

for (const s of all) {
  test(`${s.group}: ${s.problem}, ${s.what} → ${s.expect}`, async ({ page }) => {
    test.setTimeout(240_000);
    await onSite(page);
    const me = await learner(page, "judge");
    const started = Date.now();
    const { got, waitedMs } = await judged(page, me.token, s);
    // The submission's own time as the learner waits for it (through the proxy), the waits for the limit aside.
    const tookMs = Date.now() - started - waitedMs;
    metric(`judge.ms.${s.problem}.${s.what}`, tookMs);
    if (waitedMs > 0) metric("judge.waitedMs", waitedMs);
    expect(got.status, got.text.slice(0, 300)).toBe(200);
    const verdict = JSON.parse(got.text) as Verdict;
    metric(`verdict.${s.problem}.${s.what}`, `${verdict.status} ${verdict.passed}/${verdict.total}${typeof verdict.stopped === "string" ? ` (stopped: ${verdict.stopped})` : ""}`);
    const leaked = verdict.cases.filter((c) => !c.visible && (c.input !== null || c.expectedOutput !== null || c.stdout !== null));
    if (leaked.length > 0) finding(`${s.problem}: ${leaked.length} hidden case(s) came back with their content`);
    expect(leaked.length, "hidden cases come back as a verdict only").toBe(0);
    if (s.group === "anti-hash" && s.expect === "time_limit" && verdict.status === "passed") {
      finding(`${s.problem}: the plain unordered_map passed; the runner's libstdc++ may not use g++ 13.3's bucket primes (content/launch/S4/LOG.md, hashing-pitfalls)`);
    }
    if (s.group === "many tests" && tookMs > SUBMIT_BUDGET_MS / 2) {
      finding(`${s.problem}: the ${s.what} took ${(tookMs / 1000).toFixed(1)} s of the ${SUBMIT_BUDGET_MS / 1000} s a submission gets (practice.ts SUBMIT_WALL_MS): a slower right program may get a time limit it did not earn`);
    }
    expect(verdict.status).toBe(s.expect);

    // Solved: the editorial opens, with its dry runs (§9: a player in every editorial; 3A serves them, 3C draws them).
    // Each problem a reference solves (one a stage, the custom checkers, anti-hash, tests in storage), once: its C++.
    if (s.expect === "passed" && s.language === "cpp") {
      const view = await as(page, me.token, "GET", `/problems/${s.problem}`);
      expect(view.status).toBe(200);
      const body = JSON.parse(view.text) as { editorial: string | null; editorialLocked: boolean; visuals?: readonly { readonly key?: unknown; readonly kind?: unknown }[] };
      // The editorial's: its scene comes with the statement, locked or not.
      const dryRuns = (body.visuals ?? []).filter((v) => v.kind !== "scene");
      expect(body.editorialLocked === false && typeof body.editorial === "string" && body.editorial !== "", "the editorial opens once solved").toBe(true);
      // A reader without the player (the old practice pages) gets each marker as its alt text (3B, VF17).
      expect(RAW_MARKER.test(body.editorial ?? ""), "no raw marker without embeds=1").toBe(false);
      const want = visualsOf.get(s.problem) ?? 0;
      // An absent or empty visuals[] (lane 2C serves the field, 3A fills it) is waiting, unless asked for.
      const served = dryRuns.length;
      if (served === 0 && !EXPECT_VISUALS) {
        metric("editorialVisualsWaiting", 1);
        return;
      }
      expect(served, "no more dry runs than the repository's").toBeLessThanOrEqual(want);
      if (served < want) {
        metric("editorialVisualsAsText", want - served);
        // Asked for, only a known gap may serve fewer: else the visuals write or the re-projection did not reach it.
        const known = TRACE_GAPS.has(s.problem);
        if (known || !EXPECT_VISUALS) finding(`${s.problem}: ${served} of its ${want} dry runs served; the rest show their alt text (${known ? "a trace the harness does not build yet: CONTENT-TODO Kaam 3" : "not a known gap"})`);
        else expect(served, `${s.problem}: every dry run the repository has, served (not a known gap: trace-gaps.ts)`).toBe(want);
      }
      // Learn's page asks for the markers (embeds=1): one for each dry run served, and none without its dry run.
      const drawn = await as(page, me.token, "GET", `/problems/${s.problem}?embeds=1`);
      expect(drawn.status).toBe(200);
      const editorial = (JSON.parse(drawn.text) as { editorial: string | null }).editorial ?? "";
      const marked = [...new Set([...editorial.matchAll(/\[\[visual:([a-z0-9-]+)\]\]/g)].map((m) => m[1]!))].sort();
      const keys = [...new Set(dryRuns.map((v) => String(v.key)))].sort();
      expect(marked, "a marker for each dry run served, and none for one not served").toEqual(keys);
    }
  });
}
