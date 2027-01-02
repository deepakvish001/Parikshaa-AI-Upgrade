import { accepts, normalise, type Checker, type RunRequest, type RunResult, type TestResult } from "@parikshaa/runner";
import { encodeProject, projectLanguagesOf, projectSetup, projectTests, projectVerdicts, projectVersions, serverRunOf, WEB_LANGUAGE, type StoredTests, type WebFiles } from "@parikshaa/core";
import type { ContentType, GateMode, GateProblem } from "@parikshaa/store";
import { fillsWithin, ITEM_LIMITS } from "./content-limits.js";
import { bruteHeldTo, webCheck, webRun, webVersions } from "./content-rules.js";
import { labGate, type LabBuilt } from "./content-lab.js";
import type { ContentChecker, DesignItem, DsaItem, LabItem, LessonItem, McqItem, Project2Item, SqlItem, WebItem } from "./content/types.js";
import { isProject2 } from "./content/schema-file.js";

/**
 * Gates 3–11 of a content upload, on the code runner (docs/content/
 * CONTENT-FORMAT.md §11): what only running the item's programs can show.
 *
 * Producing steps (a generator's test input, the Python reference's expected
 * output, an SQL reference's rows, an MCQ solver's answer) ask the runner for
 * each test's whole output (`fullOutput`). Judging steps run every solution
 * against every test, as a learner's would be. An item's runs go one after
 * another, in the judge's content lane (PLAN P16): behind every learner's
 * program, and on the own runner, never Judge0 (D26). Between steps the gates
 * call `heartbeat`, so the worker can say it is still on the item and stop
 * when the item is no longer its own.
 *
 * With `mode: "produce"` (repository content its lane has validated already,
 * imported by content-import-cli.ts; never a console upload) only the
 * producing steps run: the tests and expected outputs publishing needs, and an
 * MCQ's solver. Every report says so (`NOT_CHECKED.produce`).
 *
 * Not checked yet, and said so in every report it applies to: mutation
 * (gate 10), the time-limit gate (PROBLEM-STANDARD §4c) and a starter's
 * reading time, variant sets after the first for DSA and SQL, and the runner
 * gates of old projects (`project@1`) and LLD katas (the platform has no page for them yet).
 */

export type Run = (request: RunRequest) => Promise<RunResult>;

export interface GateOptions {
  /** "full" (default) runs every gate; "produce" only the producing steps (see above). */
  readonly mode?: GateMode;
  /**
   * Called before each request to the runner: between gate steps, and
   * between the batches of one. It may throw to stop the gates (the worker's
   * claim on the item is gone); what it throws comes out of `runGates`.
   */
  readonly heartbeat?: () => Promise<void>;
}

/** A test the gates made, with the expected output the reference gave. */
export interface BuiltTest {
  readonly id: string;
  readonly group: string;
  readonly hidden: boolean;
  readonly input: string;
  readonly expected: string;
  readonly explanation?: string;
}

/**
 * What the gates made that publishing needs. As kept with a draft, a set of
 * tests over 64 KiB is in storage: `storedTests` names it, in place of
 * `tests` (test-sets.ts). The gates themselves always give `tests`.
 */
export interface Built {
  /** DSA and SQL: the tests, expected outputs filled in. */
  readonly tests?: readonly BuiltTest[];
  /** DSA and SQL, as kept: the tests' reference in storage, with the samples. */
  readonly storedTests?: StoredTests;
  /**
   * As kept: the SHA-256 of a stored set that was read back whole when an earlier version with it went live. Publishing
   * then asks storage only whether it is there still (an object never changes under its name).
   */
  readonly testsReadBack?: string;
  /** A lab: what our answer makes in each activity's variable, on the learner's table and on the second one. */
  readonly lab?: LabBuilt;
  /** MCQ: the values the solver derived for the default set, for the {{name}} in its text. */
  readonly values?: Readonly<Record<string, unknown>>;
}

export interface GateOutcome {
  readonly problems: GateProblem[];
  readonly warnings: string[];
  readonly built: Built;
}

const MIB = 1024 * 1024;
/** Most of a run's tests by size, and how long one request may take, so no request outlasts the runner client's patience. */
const BATCH_BYTES = 40 * MIB;
const BATCH_MS = 90_000;
const PRODUCE_MS = 10_000;
const PRODUCE_MB = 512;

/**
 * The most a test's input or expected output may be: the runner takes 1 MiB
 * until large tests travel by hash from storage (plan D25, P37; VF2).
 */
export const RUNNER_TEST_BYTES = MIB;
/** A size over 1 MiB in MiB, never reading as 1.0: "2.3", "1.04", "just over 1". */
const overOne = (bytes: number) => {
  const n = bytes / MIB;
  return Number(n.toFixed(1)) > 1 ? n.toFixed(1) : Number(n.toFixed(2)) > 1 ? n.toFixed(2) : "just over 1";
};
/** "test x is 2.3 MiB; the runner takes at most 1 MiB until P37". */
export const overRunnerLimit = (what: string, bytes: number): string => `${what} is ${overOne(bytes)} MiB; the runner takes at most 1 MiB until P37`;
const tooLarge = (text: string) => Buffer.byteLength(text) > RUNNER_TEST_BYTES;

export const NOT_CHECKED = {
  mutation: "not checked yet: mutation (gate 10), whether the tests kill small changes to the Python reference",
  timeLimit: "not checked yet: the time-limit gate (PROBLEM-STANDARD §4c), and whether a starter reads the largest input within 20% of the time limit",
  variants: (sets: number) => `not checked yet: variant sets 2 to ${sets}; only the first set (the default) went through the gates`,
  project: "not checked yet: the runner gates of a project (its starter fails and its solution passes): Learn has no project page yet",
  kata: "not checked yet: the runner gates of an LLD kata (starters, solutions, the change request): Learn has no kata page yet",
  expectedFrom: "not used yet: expected_from cpp (plan P35g); the Python reference made the expected outputs, as for every problem",
  produce:
    "gates: produce only (repository import): the runner made the tests and expected outputs (generators and the Python reference); the input validator, the other references, the brute, the wrong solutions, the starters and a lesson's code and hands-on tasks were not run again here: the content lane's validator ran them",
} as const;

class NoRunner extends Error {}
/** An item's programs printed more than the server can hold of one (ITEM_LIMITS.made). */
class PrintedTooMuch extends Error {}

const verdicts: Record<string, string> = { passed: "OK", wrong_answer: "WA", time_limit: "TLE", memory_limit: "MLE", runtime_error: "RE", output_limit: "OLE", checker_error: "CHECKER" };
const lastLine = (text: string) => text.trim().split("\n").pop()?.slice(0, 200) ?? "";
const allPassed = (r: RunResult) => r.compiled && r.tests.every((t) => t.status === "passed");
function summarise(r: RunResult): string {
  if (!r.compiled) return `does not compile: ${r.compileOutput.split("\n").slice(0, 4).join(" | ").slice(0, 400)}`;
  const bad = r.tests.filter((t) => t.status !== "passed");
  const shown = bad.slice(0, 4).map((t) => `${t.id} ${verdicts[t.status] ?? t.status}${t.stderr.trim() === "" ? "" : ` (${lastLine(t.stderr)})`}`);
  return `${r.tests.length - bad.length}/${r.tests.length} passed; ${shown.join(", ")}${bad.length > 4 ? ", …" : ""}`;
}

const runChecker = (c: ContentChecker | undefined): Checker | undefined => (c === undefined || c.kind === "exact" ? undefined : (c as Checker));
/** Whether a literal expected output agrees with the reference's, as the item's checker would judge it. */
function agrees(checker: ContentChecker | undefined, given: string, made: string): boolean {
  if (checker === undefined || checker.kind === "custom") return normalise(given) === normalise(made);
  return accepts(checker as Exclude<Checker, { kind: "custom" }>, given, made);
}

/** Every string's {{name}} filled from the default set: the item the gates check. */
export function defaultSet<T>(item: T): T {
  const variants = (item as { variants?: { params: { name: string }[]; sets: Record<string, unknown>[] } }).variants;
  if (variants === undefined) return item;
  const set = variants.sets[0] ?? {};
  const names = new Set(variants.params.map((p) => p.name));
  const sub = (x: unknown): unknown =>
    typeof x === "string"
      ? x.replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, name: string) => (names.has(name) && name in set ? String(set[name]) : m))
      : Array.isArray(x)
        ? x.map(sub)
        : x !== null && typeof x === "object"
          ? Object.fromEntries(Object.entries(x).map(([k, v]) => [k, k === "variants" ? v : sub(v)]))
          : x;
  return sub(item) as T;
}

/**
 * The runner, for the gates: tests split into requests the runner takes (100
 * tests, 40 MiB, about 90 seconds of running each), the results joined.
 */
export class Runner {
  /** Characters kept of what the item's programs printed: one runner goes with one item. */
  #made = 0;

  constructor(
    readonly run: Run | null,
    readonly heartbeat: () => Promise<void> = async () => undefined,
  ) {}

  async all(request: RunRequest): Promise<RunResult> {
    if (this.run === null) throw new NoRunner();
    const timeMs = Math.min(10_000, Math.max(100, Math.round(request.limits?.timeMs ?? 2000)));
    const perBatch = Math.max(1, Math.min(100, Math.floor(BATCH_MS / (timeMs + 250))));
    const batches: (typeof request.tests)[number][][] = [];
    let batch: (typeof request.tests)[number][] = [];
    let size = 0;
    for (const t of request.tests) {
      const bytes = t.input.length + t.expected.length;
      if (batch.length > 0 && (batch.length >= perBatch || size + bytes > BATCH_BYTES)) {
        batches.push(batch);
        batch = [];
        size = 0;
      }
      batch.push(t);
      size += bytes;
    }
    if (batch.length > 0 || request.tests.length === 0) batches.push(batch);
    const results: TestResult[] = [];
    for (const tests of batches) {
      await this.heartbeat();
      const r = await this.run({ ...request, tests, limits: { timeMs, memoryMb: Math.min(1024, Math.max(32, request.limits?.memoryMb ?? 256)) } });
      if (!r.compiled) return r;
      if (request.fullOutput === true) for (const t of r.tests) this.#made += t.stdout.length;
      if (this.#made > ITEM_LIMITS.made) throw new PrintedTooMuch();
      results.push(...r.tests);
    }
    return { compiled: true, tests: results };
  }

  /** Each input's whole standard output: ok when the program finished well (exit 0, in time, within its output). */
  async produce(language: RunRequest["language"], source: string, inputs: readonly { readonly id: string; readonly input: string }[], timeMs = PRODUCE_MS): Promise<Map<string, { ok: boolean; stdout: string; why: string }>> {
    const out = new Map<string, { ok: boolean; stdout: string; why: string }>();
    if (inputs.length === 0) return out;
    const r = await this.all({ language, source, tests: inputs.map((i) => ({ id: i.id, input: i.input, expected: "" })), limits: { timeMs, memoryMb: PRODUCE_MB }, fullOutput: true });
    if (!r.compiled) {
      for (const i of inputs) out.set(i.id, { ok: false, stdout: "", why: `does not compile: ${lastLine(r.compileOutput)}` });
      return out;
    }
    for (const t of r.tests) {
      const ok = t.status === "passed" || t.status === "wrong_answer";
      out.set(t.id, { ok, stdout: t.stdout, why: ok ? "" : `${verdicts[t.status] ?? t.status}${t.stderr.trim() === "" ? "" : `: ${lastLine(t.stderr)}`}` });
    }
    return out;
  }
}

function wrongMatches(expect: string, r: RunResult): boolean {
  if (!r.compiled) return expect === "FAIL" || expect === "RE";
  const statuses = new Set(r.tests.map((t) => t.status));
  const by: Record<string, boolean> = {
    WA: statuses.has("wrong_answer"),
    TLE: statuses.has("time_limit"),
    RE: statuses.has("runtime_error"),
    MLE: statuses.has("memory_limit") || statuses.has("runtime_error"),
    FAIL: [...statuses].some((s) => s !== "passed"),
  };
  return by[expect] ?? false;
}

// --- DSA ---------------------------------------------------------------------------------------

/** A test as the item's plan gives it: its input empty when a generator makes it (`PlannedAsk`). */
export interface PlannedTest {
  readonly id: string;
  readonly group: string;
  readonly hidden: boolean;
  readonly brute: boolean;
  input: string;
  readonly given?: string;
  readonly explanation?: string;
}

/** A test a generator makes: which, with what input, and its place among the tests. */
export interface PlannedAsk {
  readonly gen: string;
  readonly id: string;
  readonly input: string;
  readonly at: number;
}

/** A DSA problem's tests, in order, as its plan names them: literal ones as given, generated ones to ask for. `item` is the default set's. */
export function plannedTests(item: Pick<DsaItem, "test_plan">): { readonly tests: PlannedTest[]; readonly asks: PlannedAsk[] } {
  const tests: PlannedTest[] = [];
  const asks: PlannedAsk[] = [];
  // A group may come in parts (one held to the brute force, one too large for it): numbered on from part to part, as an
  // id is unique in a problem.
  const numbered = new Map<string, number>();
  const nextId = (group: string): string => {
    const n = (numbered.get(group) ?? 0) + 1;
    numbered.set(group, n);
    return `${group}-${n}`;
  };
  for (const g of item.test_plan) {
    const brute = bruteHeldTo(g);
    for (const t of g.tests ?? []) {
      tests.push({ id: nextId(g.group), group: g.group, hidden: g.hidden, brute, input: t.input, ...(t.expected === undefined ? {} : { given: t.expected }), ...(t.explanation === undefined ? {} : { explanation: t.explanation }) });
    }
    if (g.gen !== undefined) {
      for (const args of g.args ?? []) {
        const id = nextId(g.group);
        asks.push({ gen: g.gen, id, input: `${args.join(" ")}\n`, at: tests.length });
        tests.push({ id, group: g.group, hidden: g.hidden, brute, input: "" });
      }
    }
  }
  return { tests, asks };
}

async function dsa(original: DsaItem, runner: Runner, out: GateOutcome, mode: GateMode) {
  const item = defaultSet(original);
  const problem = (gate: string, message: string) => out.problems.push({ gate, message });
  if (original.expected_from === "cpp") out.warnings.push(NOT_CHECKED.expectedFrom);
  const unordered = item.checker?.kind === "unordered";
  const gens = new Map((item.generators ?? []).map((g) => [g.name, g]));
  const { tests, asks } = plannedTests(item);
  for (const [name, gen] of gens) {
    const mine = asks.filter((a) => a.gen === name);
    const made = await runner.produce("python", gen.src, mine);
    for (const a of mine) {
      const m = made.get(a.id)!;
      if (!m.ok) problem("generator", `generator ${name} with "${a.input.trim()}" failed: ${m.why}`);
      else tests[a.at]!.input = m.stdout;
    }
  }
  if (out.problems.length > 0) return;
  for (const t of tests) if (tooLarge(t.input)) problem("generator", overRunnerLimit(`test ${t.id}`, Buffer.byteLength(t.input)));
  if (out.problems.length > 0) return;

  // Gate 3: every input within the constraints.
  if (mode === "produce") {
    /* the lane's validator ran it */
  } else if (item.validator !== undefined) {
    const checked = await runner.produce("python", item.validator.src, tests);
    for (const t of tests) {
      const c = checked.get(t.id)!;
      if (!c.ok) problem("constraints", `test ${t.id} breaks the constraints (validator): ${c.why}`);
    }
    if (out.problems.length > 0) return;
  } else out.warnings.push("no validator: the test inputs were not checked against the constraints");

  // Gate 4a: the Python reference makes the expected outputs.
  const reference = item.solutions.find((s) => s.role === "reference" && s.lang === "python")!;
  const made = await runner.produce("python", reference.src, tests);
  const built: BuiltTest[] = [];
  for (const t of tests) {
    const m = made.get(t.id)!;
    if (!m.ok) {
      problem("reference", `the Python reference fails on ${t.id}: ${m.why}`);
      continue;
    }
    if (tooLarge(m.stdout)) problem("reference", overRunnerLimit(`test ${t.id}'s expected output`, Buffer.byteLength(m.stdout)));
    if (t.given !== undefined && !agrees(unordered ? { kind: "unordered" } : item.checker, t.given, m.stdout)) problem("reference", `test ${t.id}: the expected output given differs from the Python reference's`);
    built.push({ id: t.id, group: t.group, hidden: t.hidden, input: t.input, expected: m.stdout, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) });
  }
  if (out.problems.length > 0) return;
  if (mode === "produce") {
    if (original.variants !== undefined) out.warnings.push(NOT_CHECKED.variants(original.variants.sets.length));
    (out as { built: Built }).built = { tests: built };
    return;
  }

  // Gates 4b–6: every solution judged as a learner's would be.
  const judge = (subset: readonly typeof tests[number][]) => subset.map((t) => ({ id: t.id, input: t.input, expected: built.find((b) => b.id === t.id)!.expected }));
  const timeOf = (lang: string) => item.limits.time_ms[lang as keyof typeof item.limits.time_ms] ?? 2000;
  const checker = runChecker(item.checker);
  for (const s of item.solutions) {
    const subset = s.role === "brute" ? tests.filter((t) => t.brute) : tests;
    const timeMs = s.role === "brute" ? Math.max(timeOf(s.lang), 5000) : timeOf(s.lang);
    const r = await runner.all({ language: s.lang, source: s.src, tests: judge(subset), limits: { timeMs, memoryMb: item.limits.memory_mb }, ...(checker === undefined ? {} : { checker }) });
    if (s.role === "wrong") {
      if (allPassed(r)) problem("wrong", `the wrong solution (${s.lang}, ${s.why ?? "no reason given"}) passes every test: the tests are too weak to catch it`);
      else if (!wrongMatches(s.expect ?? "FAIL", r)) problem("wrong", `the wrong solution (${s.lang}, ${s.why ?? "no reason given"}) fails, but not with ${s.expect}: ${summarise(r)}`);
    } else if (!allPassed(r)) problem(s.role, `the ${s.role} (${s.lang}) does not pass: ${summarise(r)}`);
    else if (s.role === "reference" && r.compiled) {
      const slowest = Math.max(0, ...r.tests.map((t) => t.timeMs));
      const share = s.lang === "cpp" || s.lang === "c" ? 0.25 : 0.5;
      if (slowest > timeOf(s.lang) * share) out.warnings.push(`the reference (${s.lang}) takes ${slowest} ms on its slowest test, over ${share * 100}% of its time limit`);
    }
  }

  // Gate 7: every starter compiles and does not pass already.
  const shown = tests.filter((t) => t.group === "samples" || t.group === "minimal");
  for (const [lang, src] of Object.entries(item.starters)) {
    if (src === undefined) continue;
    const r = await runner.all({ language: lang as RunRequest["language"], source: src, tests: judge(shown), limits: { timeMs: timeOf(lang), memoryMb: item.limits.memory_mb }, ...(checker === undefined ? {} : { checker }) });
    if (!r.compiled) problem("starter", `the starter (${lang}) does not compile: ${summarise(r)}`);
    else if (allPassed(r)) problem("starter", `the starter (${lang}) already passes the samples`);
  }
  out.warnings.push(NOT_CHECKED.mutation, NOT_CHECKED.timeLimit);
  if (original.variants !== undefined) out.warnings.push(NOT_CHECKED.variants(original.variants.sets.length));
  (out as { built: Built }).built = { tests: built };
}

// --- SQL ---------------------------------------------------------------------------------------

async function sql(original: SqlItem, runner: Runner, out: GateOutcome, mode: GateMode) {
  const item = defaultSet(original);
  const problem = (gate: string, message: string) => out.problems.push({ gate, message });
  const rows = new Map<string, string>();
  for (const d of item.datasets) {
    if (d.gen === undefined) {
      rows.set(d.id, d.rows_sql ?? "");
      continue;
    }
    const g = (await runner.produce("python", d.gen.src, [{ id: d.id, input: `${d.gen.args ?? ""}\n` }])).get(d.id)!;
    if (!g.ok) problem("generator", `dataset ${d.id}: its generator failed: ${g.why}`);
    else rows.set(d.id, g.stdout);
  }
  if (out.problems.length > 0) return;
  const inputs = item.datasets.map((d) => ({ id: d.id, input: `${item.schema_sql.trim()}\n${rows.get(d.id) ?? ""}` }));
  for (const i of inputs) if (tooLarge(i.input)) problem("generator", overRunnerLimit(`test ${i.id}`, Buffer.byteLength(i.input)));
  if (out.problems.length > 0) return;
  const made = await runner.produce("sql", item.reference, inputs, 5000);
  const unordered = !item.order_matters;
  const built: BuiltTest[] = [];
  for (const d of item.datasets) {
    const m = made.get(d.id)!;
    if (!m.ok) {
      problem("reference", `the reference fails on dataset ${d.id}: ${m.why}`);
      continue;
    }
    // Its rows are the test's expected output, which every learner's run sends to the runner.
    if (tooLarge(m.stdout)) problem("reference", overRunnerLimit(`test ${d.id}'s expected output`, Buffer.byteLength(m.stdout)));
    if (d.expected !== undefined && !agrees(unordered ? { kind: "unordered" } : undefined, d.expected, m.stdout)) problem("reference", `dataset ${d.id}: the expected rows given differ from the reference's`);
    if (d.purpose === "empty" && normalise(m.stdout) !== "" && !/COUNT|SUM|TOTAL|COALESCE/i.test(item.reference)) out.warnings.push(`dataset ${d.id} (empty) gives rows`);
    built.push({ id: d.id, group: d.purpose, hidden: d.hidden, input: inputs.find((i) => i.id === d.id)!.input, expected: m.stdout });
  }
  if (out.problems.length > 0) return;
  const distinct = new Set(built.map((t) => normalise(t.expected)));
  if (distinct.size < Math.min(3, built.length)) out.warnings.push(`only ${distinct.size} different expected outputs across the datasets`);
  if (mode === "produce") {
    (out as { built: Built }).built = { tests: built };
    return;
  }
  const tests = built.map((t) => ({ id: t.id, input: t.input, expected: t.expected }));
  const checker: Checker | undefined = unordered ? { kind: "unordered" } : undefined;
  const judge = (source: string, subset = tests) => runner.all({ language: "sql", source, tests: subset, limits: { timeMs: 5000, memoryMb: 256 }, ...(checker === undefined ? {} : { checker }) });
  for (const [i, q] of [item.reference, ...(item.alternatives ?? [])].entries()) {
    const r = await judge(q);
    if (!allPassed(r)) problem("reference", `${i === 0 ? "the reference" : `alternative ${i}`} does not pass: ${summarise(r)}`);
  }
  for (const w of item.wrong) {
    if (allPassed(await judge(w.src))) problem("wrong", `the wrong query (${w.why}) passes every dataset: add a dataset that catches it`);
  }
  const starter = await judge(item.starter.trim() === "" ? "SELECT 1;" : item.starter, tests.slice(0, 2));
  if (allPassed(starter)) problem("starter", "the starter already passes");
  if (original.variants !== undefined) out.warnings.push(NOT_CHECKED.variants(original.variants.sets.length));
  (out as { built: Built }).built = { tests: built };
}

// --- web problems ------------------------------------------------------------------------------

/** A check's own time on the judge, its page's opening included. */
const WEB_CHECK_MS = 10_000;

/** What the judge said of the first check that failed: its message in English, else its status. */
function webWhy(r: RunResult): string {
  if (!r.compiled) return r.compileOutput.slice(0, 300);
  const bad = r.tests.filter((t) => t.status !== "passed");
  const said = (stdout: string) => {
    try {
      const message = (JSON.parse(stdout) as { message?: { en?: unknown } }).message?.en;
      return typeof message === "string" ? message : "";
    } catch {
      return "";
    }
  };
  return bad.slice(0, 4).map((t) => `${t.id} ${verdicts[t.status] ?? t.status}${said(t.stdout) === "" ? lastLine(t.stderr) && ` (${lastLine(t.stderr)})` : ` (${said(t.stdout)})`}`).join(", ");
}

/**
 * A web problem's checks are its tests: nothing makes them. In "full" the reference passes every one, the starter and
 * each wrong answer fail one, on the web judge, as a learner's Submit runs them.
 */
async function web(item: WebItem, runner: Runner, out: GateOutcome, mode: GateMode) {
  const problem = (gate: string, message: string) => out.problems.push({ gate, message });
  const built: BuiltTest[] = item.checks.map((c) => ({ id: c.id, group: c.hidden ? "hidden" : "shown", hidden: c.hidden, input: JSON.stringify(webCheck(c)), expected: "" }));
  (out as { built: Built }).built = { tests: built };
  if (mode === "produce") return;
  const tests = built.map((t) => ({ id: t.id, input: t.input, expected: t.expected }));
  const judge = (files: WebFiles) => runner.all({ language: WEB_LANGUAGE, source: encodeProject(files, webRun(item)), tests, limits: { timeMs: WEB_CHECK_MS, memoryMb: 1024 } });
  // The judge leaves checks undone when a page hangs or its time runs out: that is no pass.
  const passes = (r: RunResult) => allPassed(r) && r.compiled && r.tests.length === tests.length;
  const files = webVersions(item);
  const reference = await judge(files.reference);
  if (!passes(reference)) problem("reference", `the reference does not pass: ${webWhy(reference) || "the judge's time ran out before every check was done"}`);
  if (passes(await judge(files.starter))) problem("starter", "the starter already passes every check");
  const hidden = new Set(built.filter((t) => t.hidden).map((t) => t.id));
  let caughtHidden = false;
  for (const w of files.wrong) {
    const r = await judge(w.files);
    if (passes(r)) problem("wrong", `the wrong answer ${w.id} (${w.why}) passes every check: add a check that catches it`);
    else if (r.compiled && r.tests.some((t) => hidden.has(t.id) && t.status !== "passed")) caughtHidden = true;
  }
  if (!caughtHidden) out.warnings.push("wrong: no wrong answer fails a hidden check: hidden checks should catch what the shown ones let through");
}

// --- projects ----------------------------------------------------------------------------------

/** How often a project's reference is run: a check that passes only sometimes would cost a learner points for nothing. */
const REFERENCE_TIMES = 3;
/** Over this a learner waits too long for a Submit's points; it is the judge's own time, so a slow machine is only warned of. */
const PROJECT_SUBMIT_MS = 20_000;

/**
 * A project (`project@2`) in each of its languages, on the web judge: the reference gets all the points every time, the
 * starter few, and each wrong answer loses the groups it is said to lose and no other.
 */
async function project2(item: Project2Item, runner: Runner, out: GateOutcome, mode: GateMode) {
  if (mode === "produce") return;
  const tests = projectTests(item.groups).map(({ id, input }) => ({ id, input, expected: "" }));
  for (const language of projectLanguagesOf(item)) {
    const side = item.languages[language]!;
    const run = serverRunOf(projectSetup(item, side));
    const judge = (files: WebFiles) => runner.all({ language: WEB_LANGUAGE, source: encodeProject(files, run), tests, limits: { timeMs: WEB_CHECK_MS, memoryMb: 1024 } });
    const held = async (gate: string, files: WebFiles, what: Parameters<typeof projectVerdicts>[1]): Promise<RunResult | null> => {
      const r = await judge(files);
      const passed = new Set(r.compiled ? r.tests.filter((t) => t.status === "passed").map((t) => t.id) : []);
      const problems = projectVerdicts(item, what, passed);
      for (const m of problems) out.problems.push({ gate, message: `${language}: ${m}${what === "reference" ? ` (${webWhy(r) || "the judge's time ran out before every check was done"})` : ""}` });
      return problems.length === 0 ? r : null;
    };
    const { starter, reference, wrong } = projectVersions(item, side);
    let slowest = 0;
    for (let i = 0; i < REFERENCE_TIMES; i++) {
      const r = await held("reference", reference, "reference");
      if (r === null) break;
      if (r.compiled) slowest = Math.max(slowest, r.tests.reduce((n, t) => n + t.timeMs, 0));
    }
    if (slowest > PROJECT_SUBMIT_MS) out.warnings.push(`${language}: a Submit takes ${(slowest / 1000).toFixed(1)} s here, over ${PROJECT_SUBMIT_MS / 1000}: fewer checks, or fewer waits`);
    await held("starter", starter, "starter");
    for (const w of wrong) await held("wrong", w.files, w);
  }
}

// --- MCQ ---------------------------------------------------------------------------------------

/** The variant sets: each set's values, every string of the item filled from them. */
function expand<T>(item: T): { index: number; values: Record<string, unknown>; item: T }[] {
  const variants = (item as { variants?: { sets: Record<string, unknown>[] } }).variants;
  if (variants === undefined) return [{ index: 0, values: {}, item }];
  return variants.sets.map((set, index) => ({ index, values: set, item: defaultSet({ ...(item as object), variants: { ...variants, sets: [set] } } as T) }));
}

async function mcq(item: McqItem, runner: Runner, out: GateOutcome) {
  if (item.solver === undefined) return;
  const problem = (message: string) => out.problems.push({ gate: "solver", message });
  for (const { index, values, item: it } of expand(item)) {
    const tag = item.variants === undefined ? "" : ` [set ${index + 1}]`;
    const ran = (await runner.produce("python", it.solver!, [{ id: "solve", input: JSON.stringify(values) }])).get("solve")!;
    if (!ran.ok) {
      problem(`the solver fails: ${ran.why}${tag}`);
      continue;
    }
    let got: { answer?: unknown; values?: Record<string, unknown> };
    try {
      got = JSON.parse(ran.stdout.trim().split("\n").pop() ?? "") as typeof got;
    } catch {
      problem(`the solver's output is not one line of JSON: ${ran.stdout.slice(0, 80)}${tag}`);
      continue;
    }
    const derived = got.values ?? {};
    const shortcut = (it as { shortcut?: string }).shortcut;
    if (!fillsWithin([it.stem, it.explanation, ...(shortcut === undefined ? [] : [shortcut]), ...(it.options ?? []), ...(it.passage === undefined ? [] : [it.passage.text])], derived)) {
      problem(`the values the solver prints are too long for a question${tag}`);
      continue;
    }
    const fill = (s: string) => s.replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, n: string) => (n in derived ? String(derived[n]) : m));
    const left = [it.stem, it.explanation, ...(it.options ?? [])].map(fill).join("\n").match(/\{\{[a-z][a-z0-9_]*\}\}/);
    if (left !== null) problem(`${left[0]} is not filled for this set (a parameter, or a value the solver prints)${tag}`);
    if (index === 0) (out as { built: Built }).built = { values: derived };
    if (it.kind === "numeric") {
      if (typeof got.answer !== "number") problem(`the solver's answer is not a number${tag}`);
      else if (index === 0 && Math.abs(got.answer - (it.answer ?? Number.NaN)) > Math.max(it.tolerance ?? 0, 1e-9)) problem(`the solver says ${got.answer}, the key is ${it.answer}${tag}`);
      continue;
    }
    const options = (it.options ?? []).map(fill);
    if (new Set(options).size !== options.length) problem(`the options repeat for this set: ${options.join(" | ")}${tag}`);
    const keyed = options[it.correct ?? 0] ?? "";
    if (String(got.answer).trim() !== keyed.trim()) problem(`the solver says "${String(got.answer)}", the key is "${keyed}"${tag}`);
  }
}

// --- lessons ------------------------------------------------------------------------------------

/** A lesson's literal tests and code input within the runner's 1 MiB: checked in every mode, since nothing has to run. */
function lessonSizes(item: LessonItem, out: GateOutcome) {
  for (const s of item.sections) {
    for (const c of s.code ?? []) {
      for (const [what, text] of [["stdin", c.stdin], ["expected_output", c.expected_output]] as const) {
        if (text !== undefined && tooLarge(text)) out.problems.push({ gate: "code", message: overRunnerLimit(`the code block in "${s.heading}" (${c.lang}): its ${what}`, Buffer.byteLength(text)) });
      }
    }
  }
  for (const h of item.hands_on ?? []) {
    for (const t of h.tests) {
      if (tooLarge(t.input)) out.problems.push({ gate: "hands-on", message: overRunnerLimit(`hands_on ${h.id}: test ${t.id}`, Buffer.byteLength(t.input)) });
      if (tooLarge(t.expected)) out.problems.push({ gate: "hands-on", message: overRunnerLimit(`hands_on ${h.id}: test ${t.id}'s expected output`, Buffer.byteLength(t.expected)) });
    }
  }
}

async function lesson(item: LessonItem, runner: Runner, out: GateOutcome) {
  for (const s of item.sections) {
    for (const c of s.code ?? []) {
      if (c.expected_output === undefined) continue;
      const r = await runner.all({ language: c.lang as RunRequest["language"], source: c.src, tests: [{ id: "run", input: c.stdin ?? "", expected: c.expected_output }], limits: { timeMs: 3000, memoryMb: 256 } });
      if (!allPassed(r)) out.problems.push({ gate: "code", message: `the code block in "${s.heading}" (${c.lang}) does not print its expected_output: ${summarise(r)}` });
    }
  }
  for (const h of item.hands_on ?? []) {
    const tests = h.tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected }));
    const checker = runChecker(h.checker);
    const run = (source: string) => runner.all({ language: h.lang, source, tests, limits: { timeMs: 3000, memoryMb: 256 }, ...(checker === undefined ? {} : { checker }) });
    const solution = await run(h.solution);
    if (!allPassed(solution)) out.problems.push({ gate: "hands-on", message: `hands_on ${h.id}: the solution does not pass: ${summarise(solution)}` });
    const starter = await run(h.starter);
    if (!starter.compiled) out.problems.push({ gate: "hands-on", message: `hands_on ${h.id}: the starter does not compile: ${summarise(starter)}` });
    else if (allPassed(starter)) out.problems.push({ gate: "hands-on", message: `hands_on ${h.id}: the starter already passes every test` });
  }
}

// --- system design ------------------------------------------------------------------------------

async function design(item: DesignItem, runner: Runner, out: GateOutcome) {
  for (const e of item.estimates ?? []) {
    if (e.solver === undefined) continue;
    const ran = (await runner.produce("python", e.solver, [{ id: e.id, input: "{}" }])).get(e.id)!;
    const got = Number(ran.stdout.trim().split("\n").pop());
    if (!ran.ok || !Number.isFinite(got)) out.problems.push({ gate: "solver", message: `estimate ${e.id}: the solver failed${ran.why === "" ? "" : `: ${ran.why}`}` });
    else if (Math.abs(got - e.answer) > Math.abs(e.answer) * 1e-9 + 1e-9) out.problems.push({ gate: "solver", message: `estimate ${e.id}: the solver says ${got}, the answer is ${e.answer}` });
  }
  if (item.mode === "lld") out.warnings.push(NOT_CHECKED.kata);
}

/**
 * The runner's gates for one item that passed gates 1–2. Throws
 * RunnerUnavailable when the runner cannot be reached, so the item waits for
 * another try; with no runner configured at all, an item that needs one fails.
 */
export async function runGates(type: ContentType, item: unknown, run: Run | null, options: GateOptions = {}): Promise<GateOutcome> {
  const mode = options.mode ?? "full";
  const out: GateOutcome = { problems: [], warnings: mode === "produce" ? [NOT_CHECKED.produce] : [], built: {} };
  const runner = new Runner(run, options.heartbeat);
  try {
    if (type === "dsa-problem") await dsa(item as DsaItem, runner, out, mode);
    else if (type === "sql-problem") await sql(item as SqlItem, runner, out, mode);
    else if (type === "web-problem") await web(item as WebItem, runner, out, mode);
    else if (isProject2(item)) await project2(item as Project2Item, runner, out, mode);
    else if (type === "mcq") await mcq(item as McqItem, runner, out);
    else if (type === "lesson") {
      lessonSizes(item as LessonItem, out);
      if (mode === "full" && out.problems.length === 0) await lesson(item as LessonItem, runner, out);
    }
    else if (type === "lab") {
      const lab = await labGate(item as LabItem, runner, out.problems, mode);
      if (lab !== null) (out as { built: Built }).built = { lab };
    }
    else if (type === "system-design") await design(item as DesignItem, runner, out);
    else out.warnings.push(NOT_CHECKED.project);
  } catch (error) {
    if (error instanceof PrintedTooMuch) {
      out.problems.push({ gate: "size", message: `the item's programs print more than ${ITEM_LIMITS.made / MIB} MiB together (its tests' inputs and expected outputs): use fewer or smaller tests` });
      return out;
    }
    if (!(error instanceof NoRunner)) throw error;
    out.problems.push({
      gate: "runner",
      message: type === "web-problem" || isProject2(item) ? "No web judge is set up on this server, so this item's checks could not be run. Set WEB_RUNNER_URL (packages/webjudge) and upload it again." :
        "No code runner is set up on this server for content checks, so this item's programs could not be run. Set CONTENT_RUNNER_URL or RUNNER_URL (the own runner: content checks never run on Judge0) and upload it again.",
    });
  }
  return out;
}
