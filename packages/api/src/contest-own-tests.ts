import { limitsFor, questionId as toQuestionId, timesAlike, unlike, type CodeQuestion, type CodeTest, type Exam, type OrgId, type TestStatusName } from "@parikshaa/core";
import { RunnerUnavailable, type RunRequest } from "@parikshaa/runner";
import { staffScope, type ContestChecksStore, type ContestStore, type OwnTestsContest, type SetMeasure } from "@parikshaa/store";
import { Runner, runGates, type Run } from "./content-gates.js";
import type { DsaItem, DsaSolution } from "./content/types.js";
import { reseeded } from "./contest-reseed.js";
import type { SweepHook } from "./contest-sweep.js";
import { TestsUnavailable, type TestSets } from "./test-sets.js";

/**
 * Hidden tests that differ between a contest's candidates and are as hard for each of them (docs/learn/PROOF-BUILD.md,
 * lane P3; migration 0127).
 *
 * A problem that came from an upload with a test generator gets a few more sets of hidden tests, from the same
 * generator with other seeds. A set is kept only when it holds up as the problem's own tests did, and is alike:
 *
 * - every gate of a content upload passes on it (content-gates.ts): each input is within the constraints, every
 *   reference solution passes, the brute force agrees, and every wrong solution still fails the way it should;
 * - the same tests by id and place, the examples and written tests word for word, the large inputs as long, the answers
 *   as varied (core `unlike`);
 * - each reference solution's slowest test takes about as long on it as on the problem's own (core `timesAlike`).
 *
 * All of it happens before the lobby opens: from then nothing is made and nothing made late is kept, and candidates are
 * dealt the sets there are (contest-papers.ts), the problem's own among them. A problem with no generator, or whose sets
 * do not come out alike, keeps one set for everyone, and staff read why.
 *
 * The programs run in the judge's content lane, behind every learner's, one problem at a time in each process.
 */

/** Sets made for a problem beside its own tests. */
export const OWN_SETS = 5;
/** All of a contest's sets together, raw: well inside the judge's cache of stored tests (test-sets.ts CACHE_BYTES), so a contest's rush reads each set once. */
export const OWN_SETS_BYTES = 96 * 1024 * 1024;
/** Tries at a set before it is given up. */
const SET_TRIES = 2;
/** How often a worker says it is still on a problem. */
const BEAT_MS = 5_000;
/** The judge away: wait this long before asking again. */
const AWAY_MS = 5 * 60_000;

/** The problem is no longer this worker's to do. */
class Stopped extends Error {}

export interface OwnTestsOptions {
  readonly store: ContestChecksStore;
  readonly contests: Pick<ContestStore, "problems">;
  readonly exam: (orgId: OrgId, examId: string) => Promise<Exam | null>;
  readonly tests: TestSets;
  readonly organisations: () => Promise<readonly OrgId[]>;
  /** The judge's content lane; null: this server has no runner for it. */
  readonly run: Run | null;
  readonly now?: () => number;
  readonly newId?: () => string;
  readonly warn: (line: string) => void;
}

/** The ids of an item's tests that a generator writes, numbered as the gates number them (content-gates.ts). */
function generatedIds(item: DsaItem): ReadonlySet<string> {
  const numbered = new Map<string, number>();
  const out = new Set<string>();
  for (const g of item.test_plan) {
    const count = (made: boolean) => {
      const n = (numbered.get(g.group) ?? 0) + 1;
      numbered.set(g.group, n);
      if (made) out.add(`${g.group}-${n}`);
    };
    for (const _ of g.tests ?? []) count(false);
    if (g.gen !== undefined) for (const _ of g.args ?? []) count(true);
  }
  return out;
}

const bytesOf = (tests: readonly CodeTest[]) => tests.reduce((n, t) => n + Buffer.byteLength(t.input) + Buffer.byteLength(t.expected), 0);

export class OwnTests {
  readonly #o: Required<OwnTestsOptions>;
  #working: Promise<void> | null = null;
  #awayUntil = 0;

  constructor(options: OwnTestsOptions) {
    this.#o = { now: () => Date.now(), newId: () => crypto.randomUUID(), ...options };
  }

  /** The contest sweep's part: a tick starts the work when none is under way here, and never waits for it. */
  sweepHook(): SweepHook {
    return { name: "own tests", tick: async () => void this.start() };
  }

  /** Make what is to be made, in every organisation; the same work for all who ask while it runs. */
  start(): Promise<void> {
    if (this.#working !== null) return this.#working;
    if (this.#o.now() < this.#awayUntil) return Promise.resolve();
    const working = this.#all()
      .catch((error: unknown) => this.#o.warn(`own tests: ${error instanceof Error ? error.message : String(error)}`))
      .finally(() => (this.#working = null));
    this.#working = working;
    return working;
  }

  async #all(): Promise<void> {
    for (const orgId of await this.#o.organisations()) {
      for (;;) {
        const claim = this.#o.newId();
        const next = await this.#o.store.claimOwnTests(orgId, claim, OWN_SETS, new Date(this.#o.now()));
        if (next === null) break;
        if (!(await this.#one(orgId, next, claim))) return;
      }
    }
  }

  /** One problem, from its claim to ready or none. False: the judge is away, and the problem waits. */
  async #one(orgId: OrgId, at: OwnTestsContest, claim: string): Promise<boolean> {
    const { store } = this.#o;
    const date = () => new Date(this.#o.now());
    try {
      await store.finishOwnTests(at, claim, await this.#make(orgId, at, claim), date());
      return true;
    } catch (error) {
      if (error instanceof Stopped) return true;
      if (error instanceof RunnerUnavailable || error instanceof TestsUnavailable) {
        await store.releaseOwnTests(at, claim, date());
        this.#awayUntil = this.#o.now() + AWAY_MS;
        this.#o.warn(`own tests: ${at.contestId}/${at.questionId} waits: ${error.message}`);
        return false;
      }
      this.#o.warn(`own tests: ${at.contestId}/${at.questionId}: ${error instanceof Error ? error.message : String(error)}`);
      await store.finishOwnTests(at, claim, "Making them failed on the server", date());
      return true;
    }
  }

  /** Make a problem's sets; why there are none or fewer than wanted, or null. */
  async #make(orgId: OrgId, at: OwnTestsContest, claim: string): Promise<string | null> {
    const { store } = this.#o;
    if (this.#o.run === null) return "This server has no code runner for checking tests";
    const item = at.sourceProblemId === null ? null : ((await store.itemOfProblem(orgId, at.sourceProblemId)) as DsaItem | null);
    if (item === null) return "It has no test generator: it did not come from an uploaded problem";
    if (item.validator === undefined) return "Its inputs cannot be checked against the constraints: it has no validator";
    const first = reseeded(item);
    if ("none" in first) return first.none;
    const exam = await this.#o.exam(orgId, at.examId);
    const question = exam?.questions.find((q) => q.id === toQuestionId(at.questionId));
    if (question?.kind !== "code" || question.signature !== undefined) return "It is not answered with a whole program";
    const base = await this.#o.tests.testsOf(orgId, question);
    const problems = (await this.#o.contests.problems(staffScope(orgId), at.contestId)).length;
    const room = Math.floor(OWN_SETS_BYTES / Math.max(1, problems) / Math.max(1, bytesOf(base)));
    const wanted = Math.min(at.wanted, room);
    if (wanted < 1) return "Its tests are too large to keep more than one set of them";

    let beaten = 0;
    const heartbeat = async () => {
      const now = this.#o.now();
      if (now - beaten < BEAT_MS) return;
      if (!(await store.beatOwnTests(at, claim, new Date(now)))) throw new Stopped();
      beaten = now;
    };
    const runner = new Runner(this.#o.run, heartbeat);
    const own = await this.#times(runner, item, question, base);
    if (own === null) return "Its reference solutions do not pass the tests the contest has";

    const generated = generatedIds(item);
    const why = new Map<string, number>();
    let kept = 0;
    // Its starters were checked when it was uploaded, and no set of tests changes them.
    const plain: DsaItem = { ...item, starters: {} };
    for (let n = 1; n <= wanted; n++) {
      for (let i = 0; i < SET_TRIES; i++) {
        const made = await this.#set(runner, plain, question, base, generated, own, heartbeat);
        if ("why" in made) {
          why.set(made.why, (why.get(made.why) ?? 0) + 1);
          continue;
        }
        const keep = await this.#o.tests.keep(orgId, made.tests, heartbeat);
        if (!(await store.addOwnSet(at, claim, n, keep, made.measured, new Date(this.#o.now())))) throw new Stopped();
        kept += 1;
        break;
      }
      // The first came to nothing twice: the rest would not fare better, and the judge has other work.
      if (n === 1 && kept === 0) break;
    }
    if (kept === at.wanted) return null;
    const reasons = [...why].sort((a, b) => b[1] - a[1]).map(([text]) => text);
    if (kept === 0) return `Other tests from its generator were not as hard as its own: ${reasons[0] ?? "unknown"}`;
    return wanted < at.wanted && reasons.length === 0 ? `${kept} of ${at.wanted}: its tests are large` : `${kept} of ${at.wanted}: the others were not as hard as its own (${reasons[0] ?? "unknown"})`;
  }

  /** One more set, checked; or why it does not do. */
  async #set(
    runner: Runner,
    item: DsaItem,
    question: CodeQuestion,
    base: readonly CodeTest[],
    generated: ReadonlySet<string>,
    own: ReadonlyMap<string, number>,
    heartbeat: () => Promise<void>,
  ): Promise<{ readonly tests: readonly CodeTest[]; readonly measured: SetMeasure } | { readonly why: string }> {
    const next = reseeded(item);
    if ("none" in next) return { why: next.none };
    // The gates judge every reference solution on the set: how long each took is read as they do, not run again.
    const references = new Map(item.solutions.filter((s) => s.role === "reference").map((s) => [s.src, s.lang as string]));
    const seen = new Map<string, number>();
    const run: Run = async (request) => {
      const result = await this.#o.run!(request);
      const language = references.get(request.source);
      if (language !== undefined && request.fullOutput !== true && result.compiled) seen.set(language, Math.max(seen.get(language) ?? 0, ...result.tests.map((t) => t.timeMs)));
      return result;
    };
    const out = await runGates("dsa-problem", next.item, run, { heartbeat });
    if (out.problems.length > 0) return { why: out.problems[0]!.message.slice(0, 200) };
    const made = out.built.tests ?? [];
    const changed = made.find((t, i) => !generated.has(t.id) && (t.id !== base[i]?.id || t.input !== base[i]?.input));
    if (changed !== undefined) return { why: "the problem was changed after it was copied into the contest" };
    const different = unlike(base, made);
    if (different !== null) return { why: different };
    // The place, the weight and the words of each test stay; only its input and answer are new.
    const tests = base.map((b, i): CodeTest => (generated.has(b.id) ? { ...b, input: made[i]!.input, expected: made[i]!.expected } : b));
    // A slow moment on the machine is not a harder set: measured once more before it is given up.
    for (let i = 0; i < 2; i++) {
      const times = i === 0 && seen.size === own.size ? seen : await this.#times(runner, item, question, tests, 1);
      if (times === null) return { why: "a reference solution does not pass it" };
      const slower = [...times].find(([language, ms]) => !timesAlike(own.get(language) ?? ms, ms));
      if (slower === undefined) {
        return { tests, measured: { bytes: bytesOf(tests), baseBytes: bytesOf(base), times: [...times].map(([language, ms]) => ({ language, baseMs: own.get(language) ?? ms, ms })) } };
      }
    }
    return { why: "a reference solution takes a different time on it" };
  }

  /** Each reference solution's slowest test, in ms, the quickest of `rounds` runs; null when one does not pass. */
  async #times(runner: Runner, item: DsaItem, question: CodeQuestion, tests: readonly CodeTest[], rounds = 2): Promise<ReadonlyMap<string, number> | null> {
    const out = new Map<string, number>();
    for (const s of item.solutions.filter((x): x is DsaSolution => x.role === "reference")) {
      let best = Number.POSITIVE_INFINITY;
      for (let i = 0; i < rounds; i++) {
        const r = await runner.all({
          language: s.lang as RunRequest["language"],
          source: s.src,
          tests: tests.map((t) => ({ id: t.id, input: t.input, expected: t.expected })),
          limits: limitsFor(question, s.lang),
          ...(question.checker === undefined ? {} : { checker: question.checker }),
        });
        if (!r.compiled || r.tests.some((t) => (t.status as TestStatusName) !== "passed")) return null;
        best = Math.min(best, Math.max(0, ...r.tests.map((t) => t.timeMs)));
      }
      out.set(s.lang, best);
    }
    return out;
  }
}
