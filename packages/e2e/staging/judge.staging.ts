import { readFileSync } from "node:fs";
import { expect, test } from "@playwright/test";
import { SEED, asked, finding, metric, onSite } from "./lib.js";
import { learner, post } from "./learner.js";
import { pick, readRepo, seeded, STAGES, type RepoProblem } from "./sample.js";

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
 *   - a problem whose tests are in storage (canteen-queue-rotation) Accepted.
 *
 * Every verdict also keeps its hidden tests hidden: no input, expected output
 * or program output of a hidden case comes back. ~70 submissions on the one
 * runner, one at a time: STAGING_T3=1 only, at night IST.
 */

test.describe.configure({ mode: "default", retries: 0 });
test.skip(!asked("STAGING_T3"), "Submits ~70 programs to staging's judge: run with STAGING_T3=1 (at night IST)");

type Status = "passed" | "wrong_answer" | "time_limit" | "compile_error";

interface Submission {
  readonly group: string;
  readonly problem: string;
  readonly language: string;
  readonly what: string;
  readonly source: string;
  readonly expect: Status;
}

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
  const stored = repo.problems.find((p) => p.slug === "canteen-queue-rotation");
  const storedRef = stored === undefined ? undefined : reference(stored, "cpp");
  if (storedRef !== undefined) out.push({ group: "tests in storage", problem: "canteen-queue-rotation", language: "cpp", what: "reference (cpp)", source: read(storedRef.file), expect: "passed" });
  return out;
}

interface Verdict {
  readonly status: string;
  readonly passed: number;
  readonly total: number;
  readonly cases: readonly { readonly visible: boolean; readonly input: string | null; readonly expectedOutput: string | null; readonly stdout: string | null }[];
}

const all = submissions();

test("the judge's plan: one problem a stage, the 14 custom checkers, the 3 anti-hash problems, tests in storage", () => {
  metric("submissions", all.length);
  expect(new Set(all.filter((s) => s.group.endsWith("basics")).map((s) => s.group)).size, "a problem in every stage").toBe(STAGES.length);
  expect(new Set(all.filter((s) => s.group === "custom checker").map((s) => s.problem)).size).toBe(14);
  expect(new Set(all.filter((s) => s.group === "anti-hash").map((s) => s.problem)).size).toBe(3);
  expect(all.some((s) => s.group === "tests in storage")).toBe(true);
});

for (const s of all) {
  test(`${s.group}: ${s.problem}, ${s.what} → ${s.expect}`, async ({ page }) => {
    test.setTimeout(240_000);
    await onSite(page);
    const me = await learner(page);
    const got = await post(page, `/problems/${s.problem}/submit`, me.token, { answer: s.source, language: s.language });
    expect(got.status, got.text.slice(0, 300)).toBe(200);
    const verdict = JSON.parse(got.text) as Verdict;
    metric(`verdict.${s.problem}.${s.what}`, `${verdict.status} ${verdict.passed}/${verdict.total}`);
    const leaked = verdict.cases.filter((c) => !c.visible && (c.input !== null || c.expectedOutput !== null || c.stdout !== null));
    if (leaked.length > 0) finding(`${s.problem}: ${leaked.length} hidden case(s) came back with their content`);
    expect(leaked.length, "hidden cases come back as a verdict only").toBe(0);
    if (s.group === "anti-hash" && s.expect === "time_limit" && verdict.status === "passed") {
      finding(`${s.problem}: the plain unordered_map passed; the runner's libstdc++ may not use g++ 13.3's bucket primes (content/launch/S4/LOG.md, hashing-pitfalls)`);
    }
    expect(verdict.status).toBe(s.expect);
  });
}

test("a lesson's code runs (lane 3D)", () => {
  test.skip(true, "waiting: running a lesson's code block is lane 3D's");
});
