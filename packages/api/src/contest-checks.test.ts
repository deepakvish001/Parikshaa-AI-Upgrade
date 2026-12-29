import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { MARK_ALPHABET, type CodeQuestion, type CodeTest } from "@parikshaa/core";
import type { CodeRunner, RunRequest } from "@parikshaa/runner";
import { contestWorld, WORLD_SITE, type ContestWorld } from "./testing/contest-world.js";

/**
 * A contest that gives each candidate an order and a page code of their own (docs/learn/PROOF-BUILD.md, P3): set in
 * the wizard while Learn's settings allow it, dealt once, the same for the judge and the board whoever asks, and
 * nothing at all of a contest that has none of it on.
 */

const START = Date.parse("2027-01-10T10:00:00Z");
const END = START + 2 * 60 * 60_000;
const NAMES = ["Asha", "Bala", "Chitra", "Dev", "Esha", "Farid"];

const asked: RunRequest[] = [];
/** FAIL:<test id> in the source fails that test; every other test passes. Prints which test it ran. */
const runner: CodeRunner = {
  run: async (request) => {
    asked.push(request);
    const fails = /FAIL:([\w-]+)/.exec(request.source)?.[1];
    return { compiled: true, tests: request.tests.map((t) => ({ id: t.id, status: t.id === fails ? ("wrong_answer" as const) : ("passed" as const), timeMs: 5, memoryKb: 900, stdout: `ran ${t.input}`, stderr: "" })) };
  },
};
const sample = (n: number, explanation = `Why ${n}`): CodeTest => ({ id: `s${n}`, input: `in-${n}`, expected: `out-${n}`, hidden: false, weight: 1, explanation });
const hidden = (n: number): CodeTest => ({ id: `h${n}`, input: `SECRET-${n}`, expected: `SECRET-OUT-${n}`, hidden: true, weight: 1 });
const question = (slug: string, stem = `Solve ${slug}.`): CodeQuestion => ({
  id: slug as never, kind: "code", stem, maxScore: 100, rubric: [], language: "python", languages: ["python"], tests: [sample(1), sample(2), sample(3), hidden(4), hidden(5)],
});

interface View {
  readonly mark?: string;
  readonly problems: readonly { readonly letter: string; readonly points: number; readonly question: { readonly samples: readonly { readonly input: string; readonly explanation: string }[] } | null }[];
}

describe("an order and a page code of each candidate's own", () => {
  let w: ContestWorld;
  const attempts: Record<string, { token: string; attemptId: string }> = {};
  const contest = (slug: string, more: object = {}) => ({ slug, title: slug, startsAt: new Date(START).toISOString(), endsAt: new Date(END).toISOString(), preset: "standard", rated: false, languages: ["python"], ...more });
  const setUp = async (slug: string, more: object = {}) => {
    const { id } = await w.ok<{ id: string }>("POST", "/contests", w.owner, contest(slug, more), 201);
    const letters = ["A", "B", "C", "D"];
    const items = [];
    for (const letter of letters) items.push({ letter, points: 100, problemId: await w.addProblem(`${slug}-${letter.toLowerCase()}`, question(`${slug}-${letter}`, letter === "D" ? "Look at the second example." : undefined)) });
    await w.ok("POST", `/contests/${id}/problems`, w.owner, { problems: items });
    await w.ok("POST", `/contests/${id}/schedule`, w.owner);
    return id;
  };
  const view = (name: string) => w.ok<View>("GET", "/attempts/me/contest", attempts[name]!.token);

  beforeAll(async () => {
    w = await contestWorld({ runner, at: START - 2 * 60 * 60_000, learners: NAMES });
  });
  afterAll(() => w.close());

  it("is offered only while Learn's settings allow it, and never once the lobby has opened", async () => {
    const checks = { order: true, watermark: true, hiddenNumbers: false, codeQuestions: false };
    const res = await w.call("POST", "/contests", w.owner, contest("cup", { checks }));
    expect([res.statusCode, res.json()]).toMatchObject([409, { error: "checks_off" }]);
    // Saying "all off" asks for nothing.
    const plain = await w.ok<{ checks: object }>("POST", "/contests", w.owner, contest("off", { checks: { order: false, watermark: false, hiddenNumbers: false, codeQuestions: false } }), 201);
    expect(plain.checks).toEqual({ order: false, watermark: false, hiddenNumbers: false, codeQuestions: false });
    await w.allowChecks(true);
    const id = await setUp("cup", { checks });
    const plainId = await setUp("plain");
    w.clock.now = START - 10 * 60_000;
    const seen = (await w.ok<{ updatedAt: string }>("GET", `/contests/${id}`, w.owner)).updatedAt;
    const late = await w.call("PUT", `/contests/${id}`, w.owner, { seen, checks: { ...checks, watermark: false } });
    expect([late.statusCode, late.json()]).toMatchObject([409, { error: "problems_locked" }]);
    const plainSeen = (await w.ok<{ updatedAt: string }>("GET", `/contests/${plainId}`, w.owner)).updatedAt;
    expect((await w.call("PUT", `/contests/${plainId}`, w.owner, { seen: plainSeen, checks })).statusCode).toBe(409);
  });

  it("is told in the rules, only where it is on", async () => {
    const rules = async (slug: string) => (await w.ok<{ rules: string[] }>("GET", `${WORLD_SITE}/proctored-contests/${slug}`, w.learners["Asha"]!)).rules.join("\n");
    expect(await rules("cup")).toMatch(/in an order of their own\. Every problem has the same letter and points for everyone/);
    expect(await rules("plain")).not.toMatch(/order of their own|page code|questions about your own/);
  });

  it("is dealt on entering, the same on every load, letters and points unchanged", async () => {
    for (const name of NAMES) attempts[name] = await w.enter(name, "cup");
    // Before the start: the order and the code, and nothing of a problem.
    const waiting = await view("Asha");
    expect(waiting.problems.map((p) => p.question)).toEqual([null, null, null, null]);
    w.clock.now = START + 60_000;
    const orders = new Set<string>();
    const examples = new Set<string>();
    const marks = new Set<string>();
    for (const name of NAMES) {
      const v = await view(name);
      expect(await view(name)).toMatchObject({ mark: v.mark, problems: v.problems.map((p) => ({ letter: p.letter })) });
      expect(v.problems.map((p) => p.letter).sort()).toEqual(["A", "B", "C", "D"]);
      expect(v.problems.every((p) => p.points === 100)).toBe(true);
      expect([...v.mark!].every((c) => MARK_ALPHABET.includes(c))).toBe(true);
      marks.add(v.mark!);
      orders.add(v.problems.map((p) => p.letter).join(""));
      for (const p of v.problems) {
        const inputs = p.question!.samples.map((s) => s.input);
        expect([...inputs].sort()).toEqual(["in-1", "in-2", "in-3"]);
        // Each example keeps its own explanation.
        expect(p.question!.samples.map((s) => s.explanation)).toEqual(inputs.map((i) => `Why ${i.slice(3)}`));
        // The one whose text names an example by its place keeps the problem's order.
        if (p.letter === "D") expect(inputs).toEqual(["in-1", "in-2", "in-3"]);
        else examples.add(inputs.join());
      }
    }
    expect(marks.size).toBe(NAMES.length);
    expect(orders.size).toBeGreaterThan(1);
    expect(examples.size).toBeGreaterThan(1);
  });

  it("runs the judge's tests in one order for everyone, and tells a test's number as the candidate's page counts", async () => {
    for (const name of NAMES) {
      const token = attempts[name]!.token;
      const inputs = (await view(name)).problems.find((p) => p.letter === "A")!.question!.samples.map((s) => s.input);
      const run = await w.ok<{ results: { input: string }[] }>("POST", "/attempts/me/contest/run", token, { letter: "A", language: "python", source: "x" });
      expect(run.results.map((r) => r.input)).toEqual(inputs);
      asked.length = 0;
      const failed = await w.ok<{ verdict: string; firstFailed: number; samples: { number: number; input: string }[] }>("POST", "/attempts/me/contest/submit", token, { letter: "A", language: "python", source: "FAIL:s2" });
      expect(asked.at(-1)!.tests.map((t) => t.id)).toEqual(["s1", "s2", "s3", "h4", "h5"]);
      expect(failed).toMatchObject({ verdict: "wrong_answer", firstFailed: inputs.indexOf("in-2") + 1 });
      for (const s of failed.samples) expect(inputs[s.number - 1]).toBe(s.input);
      const deep = await w.ok<{ firstFailed: number }>("POST", "/attempts/me/contest/submit", token, { letter: "A", language: "python", source: "FAIL:h5" });
      expect(deep.firstFailed).toBe(5);
      const own = await w.ok<{ submissions: { firstFailed: number }[] }>("GET", "/attempts/me/contest/submissions?letter=A", token);
      expect(own.submissions.map((s) => s.firstFailed).sort()).toEqual([inputs.indexOf("in-2") + 1, 5].sort());
      await w.ok("POST", "/attempts/me/contest/submit", token, { letter: "A", language: "python", source: "right" });
    }
    // The same work, the same standing: the order each saw moved nobody.
    const board = await w.ok<{ rows: { solved: number; penalty: number; rank: number }[]; problems: { letter: string }[] }>("GET", "/attempts/me/contest/board", attempts["Asha"]!.token);
    expect(board.problems.map((p) => p.letter)).toEqual(["A", "B", "C", "D"]);
    expect(board.rows).toHaveLength(NAMES.length);
    expect(new Set(board.rows.map((r) => `${r.rank} ${r.solved} ${r.penalty}`)).size).toBe(1);
  });

  it("tells a reviewer whose page a code is, and what each was given; nobody else, and always on the record", async () => {
    const id = (await w.ok<{ contests: { id: string; slug: string }[] }>("GET", "/contests", w.owner)).contests.find((c) => c.slug === "cup")!.id;
    const asha = attempts["Asha"]!;
    const v = await view("Asha");
    const mark = v.mark!;
    const find = (code: string) => w.ok<{ code: string; matches: { attemptId: string; displayName: string; learnerEmail: string; off: number }[] }>("GET", `/contests/${id}/checks/find?code=${encodeURIComponent(code)}`, w.owner);
    const found = await find(` ${mark.slice(0, 3).toLowerCase()} ${mark.slice(3)}`);
    expect(found.matches[0]).toMatchObject({ attemptId: asha.attemptId, displayName: "Asha", learnerEmail: "asha@example.com", off: 0 });
    // One character read wrong: offered as close, never as found.
    const wrong = `${mark.slice(0, 5)}${mark[5] === "A" ? "C" : "A"}`;
    expect((await find(wrong)).matches.find((m) => m.attemptId === asha.attemptId)?.off).toBe(1);
    expect((await w.call("GET", `/contests/${id}/checks/find?code=K7`, w.owner)).statusCode).toBe(422);
    const logged = await w.asOwner<{ detail: { found: string[] } }>(`SELECT detail FROM audit_log WHERE action = 'contest.page_code_looked_up' ORDER BY at`);
    expect(logged[0]!.detail.found).toEqual([asha.attemptId]);
    const given = await w.ok<{ mark: string; letters: string[]; examples: { letter: string; order: number[] }[]; sets: unknown[] }>("GET", `/contests/${id}/checks/candidates/${asha.attemptId}`, w.owner);
    expect(given).toMatchObject({ mark: `${mark.slice(0, 3)}-${mark.slice(3)}`, letters: v.problems.map((p) => p.letter), sets: [], questions: { state: "not_asked", items: null } });
    const inputs = v.problems.find((p) => p.letter === "A")!.question!.samples.map((s) => Number(s.input.slice(3)));
    expect(given.examples.find((e) => e.letter === "A")?.order).toEqual(inputs);
    const overview = await w.ok<{ candidates: { mark: string }[] }>("GET", `/contests/${id}/checks`, w.owner);
    expect(overview.candidates).toHaveLength(NAMES.length);
    for (const url of [`/contests/${id}/checks`, `/contests/${id}/checks/find?code=${mark}`, `/contests/${id}/checks/candidates/${asha.attemptId}`]) {
      for (const token of [asha.token, w.learners["Bala"]!]) expect((await w.call("GET", url, token)).statusCode, url).toBeGreaterThanOrEqual(401);
    }
    expect((await w.call("GET", `/contests/${id}/checks/candidates/nobody`, w.owner)).statusCode).toBe(404);
  });

  it("leaves a contest without the checks as it was: no code, the problems' own order, and no row of its own", async () => {
    const entered = await w.enter("Asha", "plain");
    const v = await w.ok<View>("GET", "/attempts/me/contest", entered.token);
    expect("mark" in v).toBe(false);
    expect(v.problems.map((p) => p.letter)).toEqual(["A", "B", "C", "D"]);
    for (const p of v.problems) expect(p.question!.samples.map((s) => s.input)).toEqual(["in-1", "in-2", "in-3"]);
    expect(await w.asOwner(`SELECT 1 FROM contest_papers WHERE attempt_id = $1`, [entered.attemptId])).toEqual([]);
    expect(await w.asOwner(`SELECT count(*)::int AS n FROM contest_papers`)).toEqual([{ n: NAMES.length }]);
  });
});
