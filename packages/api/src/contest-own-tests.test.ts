import { afterAll, beforeAll, beforeEach, describe, expect, it } from "vitest";
import type { CodeQuestion, CodeTest } from "@parikshaa/core";
import { RunnerUnavailable, type CodeRunner, type RunRequest } from "@parikshaa/runner";
import { ContestChecksStore, staffScope } from "@parikshaa/store";
import { runGates } from "./content-gates.js";
import type { DsaItem } from "./content/types.js";
import { OWN_SETS } from "./contest-own-tests.js";
import { reseeded, seedArgument } from "./contest-reseed.js";
import { dsaItem, fakeRunner, SUM } from "./testing/content-fixtures.js";
import { contestWorld, type ContestWorld } from "./testing/contest-world.js";

/**
 * Hidden tests that differ between candidates and are as hard for each (docs/learn/PROOF-BUILD.md, P3): made from the
 * problem's generator with other seeds, kept only when they pass every gate of an upload and measure alike, before the
 * lobby opens and never after; dealt with the paper, and the ones a candidate is judged on every time.
 */

const item = dsaItem() as unknown as DsaItem;

describe("which argument is a generator's seed", () => {
  it("is read from how the generator uses it", () => {
    expect(seedArgument("rng = random.Random(A[0])\nprint(1)")).toBe(0);
    expect(seedArgument("seed, n, q, maxv = map(int, args[:4])\nrng = random.Random(seed)\n")).toBe(0);
    expect(seedArgument("n, seed = map(int, sys.stdin.readline().split())\nrandom.seed(seed)\n")).toBe(1);
    expect(seedArgument(SUM.generator)).toBe(1);
    expect(seedArgument("seed = int(args[2])\nrng = random.Random(seed)  # the last\n")).toBe(2);
    expect(seedArgument("rng = random.Random(int(args[0]))\n")).toBe(0);
    expect(seedArgument("seed, n = sys.stdin.readline().split()\nrng = random.Random(int(seed))\n")).toBe(0);
  });

  it("is not guessed", () => {
    for (const src of ["print(5)", "rng = random.Random(7)\n", "rng = random.Random(n * 3 + k)\n", "rng = random.Random(seed)\n", "a, b = f(x), g(y)\nrng = random.Random(b)\n"]) expect(seedArgument(src), src).toBeNull();
  });

  it("is all that changes, and only in hidden generated tests", () => {
    const made = reseeded(item, () => 5040);
    if (!("item" in made)) throw new Error(made.none);
    expect(made.changed).toBe(13);
    const group = (i: DsaItem, name: string) => i.test_plan.find((g) => g.group === name)!;
    expect(group(made.item, "random_large").args).toEqual([[2000, 5041], [3000, 5042], [4000, 5043]]);
    for (const name of ["samples", "minimal", "boundary", "edge", "anti"]) expect(group(made.item, name)).toEqual(group(item, name));
    expect(reseeded({ ...item, test_plan: item.test_plan.filter((g) => g.gen === undefined) })).toEqual({ none: "It has no test generator" });
  });
});

const START = Date.parse("2027-02-01T10:00:00Z");
const EARLY = START - 6 * 60 * 60_000;

describe("a problem's other sets of hidden tests", () => {
  let w: ContestWorld;
  let store: ContestChecksStore;
  let question: CodeQuestion;
  let base: readonly CodeTest[];
  let away = false;
  /** What a program takes on a set that is not the problem's own. */
  let slowOnOthers = 5;
  const fake = fakeRunner();
  const judged: RunRequest[] = [];
  const runner: CodeRunner = {
    run: async (request) => {
      if (away) throw new RunnerUnavailable("away");
      const candidate = request.source.startsWith("candidate");
      if (candidate) judged.push(request);
      const r = await fake.run(candidate ? { ...request, source: SUM.python } : request);
      if (!r.compiled) return r;
      const other = base !== undefined && request.tests.length === base.length && request.tests.some((t, i) => t.input !== base[i]!.input);
      return { ...r, tests: r.tests.map((t) => ({ ...t, timeMs: other && request.source === SUM.cpp ? slowOnOthers : 5 })) };
    },
  };
  const NAMES = Array.from({ length: 12 }, (_, i) => `Learner${i}`);
  let made = 0;
  const put = async (slug: string, content: DsaItem | null, q: CodeQuestion = question) => {
    const id = await w.addProblem(slug, { ...q, id: slug as never });
    if (content !== null) {
      await w.asOwner(`INSERT INTO content_uploads (org_id, id, bundle_id, bundle_version, title, file_name, bytes, created_by_id, created_by_name) VALUES ('org-w', 'up', 'b', 1, 't', 'f', 1, 's', 's') ON CONFLICT DO NOTHING`);
      await w.asOwner(`INSERT INTO content_items (org_id, namespace, slug, type, title, version, hash, item, upload_id, problem_id) VALUES ('org-w', 'problem', $1, 'dsa-problem', 't', 1, repeat('a', 64), $2::jsonb, 'up', $3)`, [slug, JSON.stringify(content), id]);
    }
    return id;
  };
  const cup = async (contents: readonly (readonly [DsaItem | null, CodeQuestion?])[], checks: object = { hiddenNumbers: true }) => {
    const slug = `cup-${++made}`;
    const all = { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false, ...checks };
    const { id } = await w.ok<{ id: string }>("POST", "/contests", w.owner, { slug, title: slug, startsAt: new Date(START).toISOString(), endsAt: new Date(START + 3_600_000).toISOString(), preset: "standard", rated: false, languages: ["python"], checks: all }, 201);
    const problems = [];
    for (const [i, [content, q]] of contents.entries()) problems.push({ letter: "ABCDEF"[i]!, points: 100, problemId: await put(`${slug}-${i}`, content, q) });
    await w.ok("POST", `/contests/${id}/problems`, w.owner, { problems });
    return { id, slug };
  };
  type Row = { letter: string; questionId: string; ownTests?: { state: string; sets: number; reason: string | null } };
  const rows = async (id: string) => (await w.ok<{ problems: Row[] }>("GET", `/contests/${id}`, w.owner)).problems;
  const make = () => w.contests.ownTests!.start();

  beforeAll(async () => {
    const built = (await runGates("dsa-problem", item, fake.run)).built.tests!;
    base = built.map((t) => ({ id: t.id, input: t.input, expected: t.expected, hidden: t.hidden, weight: 1, ...(t.explanation === undefined ? {} : { explanation: t.explanation }) }));
    question = { id: "x" as never, kind: "code", stem: "Add the list up.", maxScore: 100, rubric: [], language: "python", languages: ["python", "cpp"], limits: { timeMs: 3000, memoryMb: 256 }, tests: base };
    w = await contestWorld({ runner, at: EARLY, learners: NAMES });
    store = new ContestChecksStore(w.sql);
    await w.allowChecks(true);
  });
  afterAll(() => w.close());
  beforeEach(() => {
    w.clock.now = EARLY;
    away = false;
    slowOnOthers = 5;
    judged.length = 0;
  });

  it("are made from its generator: other numbers, the same shape, each answer the references' own", async () => {
    const { id } = await cup([[item]]);
    expect((await rows(id))[0]!.ownTests).toEqual({ state: "waiting", sets: 0, reason: null });
    await make();
    const [a] = await rows(id);
    expect(a!.ownTests).toEqual({ state: "ready", sets: OWN_SETS, reason: null });
    const inputs = new Set([JSON.stringify(base.map((t) => t.input))]);
    for (let n = 1; n <= OWN_SETS; n++) {
      const kept = await store.ownSet(staffScope(w.org), id, a!.questionId, n);
      if (kept === null || !("tests" in kept)) throw new Error(`Set ${n} is not kept inline`);
      const { tests } = kept;
      expect(tests.map((t) => [t.id, t.hidden, t.weight])).toEqual(base.map((t) => [t.id, t.hidden, t.weight]));
      for (const [i, t] of tests.entries()) {
        const numbers = t.input.split(/\s+/).filter(Boolean).map(Number);
        expect(Number(t.expected)).toBe(numbers.slice(1, 1 + numbers[0]!).reduce((x, y) => x + y, 0));
        if (!t.id.startsWith("random")) expect(t).toEqual(base[i]);
        else expect(numbers[0]).toBe(Number(base[i]!.input.split(/\s+/)[0]));
      }
      inputs.add(JSON.stringify(tests.map((t) => t.input)));
    }
    expect(inputs.size).toBe(OWN_SETS + 1);
    // Nothing is left to do, and nothing is done twice.
    const before = fake.requests.length;
    await make();
    expect(fake.requests.length).toBe(before);
  });

  it("are none, with why, for a problem that cannot have them as hard", async () => {
    const { validator: _, ...unchecked } = item;
    const lucky = { ...item, solutions: [...item.solutions, { role: "wrong" as const, lang: "python" as const, src: SUM.brute, expect: "WA" as const, why: "passes" }] };
    const { id } = await cup([
      [null],
      [{ ...item, test_plan: item.test_plan.filter((g) => g.gen === undefined) }],
      [unchecked],
      [lucky],
      [item, { ...question, tests: base.map((t) => (t.id === "edge-1" ? { ...t, input: "2\n9 9\n", expected: "18\n" } : t)) }],
    ]);
    await make();
    const reasons = (await rows(id)).map((p) => [p.ownTests!.state, p.ownTests!.reason]);
    expect(reasons.map(([state]) => state)).toEqual(["none", "none", "none", "none", "none"]);
    expect(reasons.map(([, reason]) => reason)).toEqual([
      expect.stringContaining("did not come from an uploaded problem"),
      "It has no test generator",
      expect.stringContaining("no validator"),
      expect.stringContaining("passes every test"),
      expect.stringContaining("changed after it was copied"),
    ]);
  });

  it("are not kept when a reference solution takes much longer on them", async () => {
    slowOnOthers = 900;
    const { id } = await cup([[item]]);
    await make();
    expect((await rows(id))[0]!.ownTests).toMatchObject({ state: "none", reason: expect.stringContaining("different time") });
  });

  it("wait while the judge is away, and are never made or kept once the lobby has opened", async () => {
    const { id } = await cup([[item]]);
    away = true;
    await make();
    expect((await rows(id))[0]!.ownTests).toMatchObject({ state: "waiting", sets: 0 });
    away = false;
    w.clock.now = START - 30 * 60_000;
    const before = fake.requests.length;
    await make();
    expect(fake.requests.length).toBe(before);
    expect((await rows(id))[0]!.ownTests).toMatchObject({ state: "waiting", sets: 0 });
  });

  it("are not made for a contest whose switch is off", async () => {
    w.clock.now = EARLY + 60 * 60_000;
    const { id } = await cup([[item]], { order: true });
    await make();
    expect("ownTests" in (await rows(id))[0]!).toBe(false);
    expect((await store.ownTests(staffScope(w.org), id)).size).toBe(0);
  });

  it("judge each candidate on the set they were dealt, every time, and tell them nothing of it", async () => {
    w.clock.now = EARLY + 90 * 60_000;
    const { id, slug } = await cup([[item], [null]]);
    await make();
    const view = await w.ok<{ checklist: { item: string; ok: boolean; message: string }[] }>("GET", `/contests/${id}`, w.owner);
    expect(view.checklist.find((c) => c.item === "own_tests")).toMatchObject({ ok: true, message: expect.stringContaining("ready for 1 problem(s), being made for 0, one set for everyone in 1") });
    await w.ok("POST", `/contests/${id}/schedule`, w.owner);
    w.clock.now = START - 20 * 60_000;
    const attempts = [];
    for (const name of NAMES) attempts.push(await w.enter(name, slug));
    w.clock.now = START + 60_000;
    const sets = new Map<string, string>();
    for (const a of attempts) {
      judged.length = 0;
      const send = (letter: string) => w.ok<{ verdict: string; total: number }>("POST", "/attempts/me/contest/submit", a.token, { letter, language: "python", source: "candidate" });
      const first = await send("A");
      expect(first).toMatchObject({ verdict: "accepted", total: base.length });
      await send("A");
      await send("B");
      const seen = judged.map((r) => JSON.stringify(r.tests.map((t) => t.input)));
      expect(judged.every((r) => r.tests.map((t) => t.id).join() === base.map((t) => t.id).join())).toBe(true);
      expect(seen[1]).toBe(seen[0]);
      expect(seen[2]).toBe(JSON.stringify(base.map((t) => t.input)));
      sets.set(a.attemptId, seen[0]!);
      const given = await w.ok<{ sets: { letter: string; set: number }[] }>("GET", `/contests/${id}/checks/candidates/${a.attemptId}`, w.owner);
      expect(given.sets.length === 0).toBe(seen[0] === seen[2]);
      expect(JSON.stringify(await w.ok("GET", "/attempts/me/contest", a.token))).not.toMatch(/ownTests|"sets?"/);
    }
    expect(new Set(sets.values()).size).toBeGreaterThan(1);
    // Judged again by staff: on the same set as before.
    judged.length = 0;
    await w.ok("POST", `/contests/${id}/problems/A/rejudge`, w.owner, { reason: "Checking the judge" }, 202);
    for (let i = 0; i < 200 && judged.length < 2 * attempts.length; i++) await new Promise((r) => setTimeout(r, 25));
    expect(judged.map((r) => JSON.stringify(r.tests.map((t) => t.input))).sort()).toEqual([...sets.values()].flatMap((s) => [s, s]).sort());
    const overview = await w.ok<{ problems: { state: string; sets: { times: { language: string; ownMs: number; ms: number }[] }[] }[] }>("GET", `/contests/${id}/checks`, w.owner);
    expect(overview.problems[0]!.sets).toHaveLength(OWN_SETS);
    expect(overview.problems[0]!.sets[0]!.times.map((t) => t.language).sort()).toEqual(["c", "cpp", "java", "javascript", "python"]);
  });
});
