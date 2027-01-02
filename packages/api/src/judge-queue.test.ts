import { afterEach, describe, expect, it, vi } from "vitest";
import { RunnerUnavailable, type CodeRunner, type RunRequest, type RunResult } from "@parikshaa/runner";
import { CONTENT_LANE_DEFAULTS, ContentLaneBusy, JudgeBusy, JudgeQueue, judgeSettingsFromEnv, LEARNER_AT_ONCE, PROOF_LANE_DEFAULTS, ProofLaneBusy, wholeNumberSetting } from "./judge-queue.js";

/** The judge's queue against a runner the test finishes by hand. */

function heldRunner() {
  const started: string[] = [];
  const pending = new Map<string, { resolve: (r: RunResult) => void; reject: (e: Error) => void }>();
  const runner: CodeRunner = {
    run: (request: RunRequest) =>
      new Promise<RunResult>((resolve, reject) => {
        started.push(request.source);
        pending.set(request.source, { resolve, reject });
      }),
  };
  const finish = (source: string) => pending.get(source)!.resolve({ compiled: true, tests: [] });
  const fail = (source: string) => pending.get(source)!.reject(new Error("runner fell over"));
  return { runner, started, finish, fail };
}

const program = (source: string) => ({ language: "python", source, tests: [] }) as unknown as RunRequest;
const settle = () => new Promise((r) => setTimeout(r, 0));

afterEach(() => {
  vi.useRealTimers();
});

describe("the proof lane", () => {
  it("waits behind every learner, leaves them a slot, and runs one at a time", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 2 });
    for (const [source, lane] of [["p1", "practice"], ["q1", "proof"], ["q2", "proof"], ["p2", "practice"], ["p3", "practice"]] as const) void judge.run(program(source), lane);
    await settle();
    // One slot is free after p1, but it is the next learner's: q1 waits, and p2 takes it at once.
    expect(started).toEqual(["p1", "p2"]);
    finish("p1");
    await settle();
    expect(started).toEqual(["p1", "p2", "p3"]);
    finish("p2");
    await settle();
    expect(started).toEqual(["p1", "p2", "p3"]);
    finish("p3");
    await settle();
    expect(started).toEqual(["p1", "p2", "p3", "q1"]);
    // While a question's program runs, a learner's starts beside it at once.
    void judge.run(program("p4"), "practice");
    await settle();
    expect(started.at(-1)).toBe("p4");
    finish("q1");
    finish("p4");
    await settle();
    expect(started.at(-1)).toBe("q2");
    finish("q2");
    await settle();
    expect(judge.stats().running).toBe(0);
  });

  it("runs on a judge with one slot, and gives up quietly when its wait runs out", async () => {
    vi.useFakeTimers();
    const { runner, started } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1 });
    void judge.run(program("q1"), "proof");
    const late = judge.run(program("q2"), "proof").catch((e: Error) => e);
    await vi.advanceTimersByTimeAsync(PROOF_LANE_DEFAULTS.waitMs + 1);
    expect(started).toEqual(["q1"]);
    expect(await late).toBeInstanceOf(ProofLaneBusy);
    expect(await late).not.toBeInstanceOf(JudgeBusy);
  });
});

describe("the judge's queue", () => {
  it("runs no more than its limit at once, and a contest's programs before practice's, each in order", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 2 });
    const done: string[] = [];
    const send = (source: string, lane: "contest" | "practice") => judge.run(program(source), lane).then(() => done.push(source));
    void send("p1", "practice");
    void send("p2", "practice");
    void send("p3", "practice");
    void send("p4", "practice");
    void send("c1", "contest");
    void send("c2", "contest");
    await settle();
    expect(started).toEqual(["p1", "p2"]);
    expect(judge.stats()).toMatchObject({ running: 2, waiting: { contest: 2, practice: 2 } });

    finish("p1");
    await settle();
    expect(started).toEqual(["p1", "p2", "c1"]);
    finish("p2");
    finish("c1");
    await settle();
    expect(started).toEqual(["p1", "p2", "c1", "c2", "p3"]);
    finish("c2");
    finish("p3");
    await settle();
    finish("p4");
    await settle();
    expect(started).toEqual(["p1", "p2", "c1", "c2", "p3", "p4"]);
    expect(done).toHaveLength(6);
    expect(judge.stats()).toMatchObject({ running: 0, waiting: { contest: 0, practice: 0 }, served: { contest: 2, practice: 4 }, refused: 0 });
  });

  it("lets one practice program through after every four contest programs in a row", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1 });
    const all = [judge.run(program("first"), "practice")];
    for (const n of [1, 2, 3, 4, 5, 6]) all.push(judge.run(program(`c${n}`), "contest"));
    for (const n of [1, 2]) all.push(judge.run(program(`p${n}`), "practice"));
    await settle();
    for (let i = 0; i < 9; i++) {
      finish(started.at(-1)!);
      await settle();
    }
    await Promise.all(all);
    expect(started).toEqual(["first", "c1", "c2", "c3", "c4", "p1", "c5", "c6", "p2"]);
  });

  it("turns one away at once when the queue is full", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, maxWaiting: 1 });
    const first = judge.run(program("a"), "practice");
    const second = judge.run(program("b"), "contest");
    await expect(judge.run(program("c"), "contest")).rejects.toMatchObject({ name: "JudgeBusy", reason: "queue_full" });
    finish("a");
    await first;
    await settle();
    finish("b");
    await second;
    expect(started).toEqual(["a", "b"]);
    expect(judge.stats().refused).toBe(1);
  });

  it("says before a run whether it would be turned away at once: a full queue, not a free slot or room to wait", async () => {
    const { runner, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, maxWaiting: 1 });
    expect(() => judge.refuseIfFull()).not.toThrow();
    const first = judge.run(program("a"), "practice");
    // The slot is taken; one may wait.
    expect(() => judge.refuseIfFull()).not.toThrow();
    const second = judge.run(program("b"), "practice");
    expect(() => judge.refuseIfFull()).toThrow(JudgeBusy);
    expect(judge.stats().refused).toBe(1);
    await settle();
    finish("a");
    await first;
    await settle();
    expect(() => judge.refuseIfFull()).not.toThrow();
    finish("b");
    await second;
  });

  it("gives up on one that waits too long, and it never runs", async () => {
    vi.useFakeTimers();
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, waitMs: 5_000 });
    const first = judge.run(program("a"), "practice");
    const late = judge.run(program("b"), "practice");
    const caught = late.catch((e: unknown) => e);
    await vi.advanceTimersByTimeAsync(5_001);
    const error = await caught;
    expect(error).toBeInstanceOf(JudgeBusy);
    expect((error as JudgeBusy).reason).toBe("waited_too_long");
    finish("a");
    await first;
    await vi.advanceTimersByTimeAsync(10);
    expect(started).toEqual(["a"]);
    expect(judge.stats()).toMatchObject({ running: 0, waiting: { practice: 0 }, refused: 1 });
  });

  it("frees the slot of a program whose run failed", async () => {
    const { runner, started, fail, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1 });
    const first = judge.run(program("a"), "practice");
    const second = judge.run(program("b"), "practice");
    await settle();
    fail("a");
    await expect(first).rejects.toThrow("runner fell over");
    await settle();
    expect(started).toEqual(["a", "b"]);
    finish("b");
    await second;
    expect(judge.stats().running).toBe(0);
  });
});

describe("the content lane (P16)", () => {
  it("waits while practice runs and never fails: past practice's wait, and with practice's queue full", async () => {
    vi.useFakeTimers();
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, maxWaiting: 1, waitMs: 60_000 });
    const first = judge.run(program("p1"), "practice");
    const gate = judge.run(program("k1"), "content");
    const gateDone = gate.then(() => "ran", (e: unknown) => e);
    const late = judge.run(program("p2"), "practice").catch((e: unknown) => e);
    // Practice's queue is full (one waits), and the content lane does not count against it.
    await expect(judge.run(program("p3"), "practice")).rejects.toMatchObject({ name: "JudgeBusy", reason: "queue_full" });
    expect(judge.stats().waiting).toEqual({ contest: 0, practice: 1, content: 1 });

    await vi.advanceTimersByTimeAsync(60_001);
    expect(await late).toMatchObject({ name: "JudgeBusy", reason: "waited_too_long" });
    // Twenty minutes on, the content program still waits.
    await vi.advanceTimersByTimeAsync(20 * 60_000);
    expect(judge.stats()).toMatchObject({ waiting: { content: 1 }, content: { refused: 0 } });
    finish("p1");
    await first;
    await vi.advanceTimersByTimeAsync(1);
    expect(started).toEqual(["p1", "k1"]);
    finish("k1");
    expect(await gateDone).toBe("ran");
    expect(judge.stats()).toMatchObject({ running: 0, served: { practice: 1, content: 1 }, refused: 2, content: { running: 0, refused: 0, ownRunner: false } });
  });

  it("never goes ahead of contest or practice on the learners' runner, and holds no more than its own share of it", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 2, content: { concurrency: 1 } });
    const all = [judge.run(program("k1"), "content"), judge.run(program("k2"), "content")];
    await settle();
    // One content program at once, though a slot is free.
    expect(started).toEqual(["k1"]);
    all.push(judge.run(program("p1"), "practice"));
    await settle();
    // A learner gets the free slot at once.
    expect(started).toEqual(["k1", "p1"]);
    all.push(judge.run(program("c1"), "contest"), judge.run(program("p2"), "practice"));
    await settle();
    finish("k1");
    await settle();
    // The slot content freed goes to the contest, not to the next content program.
    expect(started).toEqual(["k1", "p1", "c1"]);
    finish("p1");
    await settle();
    expect(started).toEqual(["k1", "p1", "c1", "p2"]);
    finish("c1");
    await settle();
    // Only now, with no learner waiting, does content get a slot again.
    expect(started).toEqual(["k1", "p1", "c1", "p2", "k2"]);
    finish("p2");
    finish("k2");
    await Promise.all(all);
    expect(judge.stats()).toMatchObject({ running: 0, waiting: { contest: 0, practice: 0, content: 0 }, served: { contest: 1, practice: 2, content: 2 } });
  });

  it("has its own slots on a runner of its own, and leaves the learners' alone", async () => {
    const learners = heldRunner();
    const own = heldRunner();
    const judge = new JudgeQueue(learners.runner, { concurrency: 1, content: { concurrency: 2, runner: own.runner } });
    const all = [judge.run(program("p1"), "practice"), judge.run(program("p2"), "practice")];
    all.push(judge.run(program("k1"), "content"), judge.run(program("k2"), "content"), judge.run(program("k3"), "content"));
    await settle();
    expect(learners.started).toEqual(["p1"]);
    expect(own.started).toEqual(["k1", "k2"]);
    expect(judge.stats()).toMatchObject({ running: 1, waiting: { practice: 1, content: 1 }, content: { running: 2, ownRunner: true } });
    own.finish("k1");
    await settle();
    expect(own.started).toEqual(["k1", "k2", "k3"]);
    expect(learners.started).toEqual(["p1"]);
    learners.finish("p1");
    await settle();
    learners.finish("p2");
    own.finish("k2");
    own.finish("k3");
    await Promise.all(all);
    expect(judge.stats()).toMatchObject({ running: 0, content: { running: 0 }, served: { practice: 2, content: 3 } });
  });

  it("shares the learners' runner one program at a time unless told otherwise, through content's own client, in the same slots", async () => {
    const learners = heldRunner();
    // Content's client for the same runner: its own timeout (sharedContentClientFromEnv), not its own slots.
    const client = heldRunner();
    const judge = new JudgeQueue(learners.runner, { concurrency: 2, content: { client: client.runner } });
    expect(judge.contentConcurrency).toBe(CONTENT_LANE_DEFAULTS.sharedConcurrency);
    const all = [judge.run(program("k1"), "content"), judge.run(program("k2"), "content")];
    await settle();
    // One content program at once, though a slot is free, and through content's client.
    expect(client.started).toEqual(["k1"]);
    expect(learners.started).toEqual([]);
    all.push(judge.run(program("p1"), "practice"), judge.run(program("p2"), "practice"));
    await settle();
    // It holds one of the two slots: one learner runs, the other waits for it.
    expect(learners.started).toEqual(["p1"]);
    expect(judge.stats()).toMatchObject({ running: 2, waiting: { practice: 1, content: 1 }, content: { running: 1, ownRunner: false } });
    client.finish("k1");
    await settle();
    expect(learners.started).toEqual(["p1", "p2"]);
    expect(client.started).toEqual(["k1"]);
    learners.finish("p1");
    await settle();
    expect(client.started).toEqual(["k1", "k2"]);
    learners.finish("p2");
    client.finish("k2");
    await Promise.all(all);
    expect(judge.stats()).toMatchObject({ running: 0, served: { practice: 2, content: 2 } });
    // Two at once on a runner of its own; what CONTENT_GATE_CONCURRENCY says on either.
    expect(new JudgeQueue(learners.runner, { content: { runner: client.runner } }).contentConcurrency).toBe(CONTENT_LANE_DEFAULTS.concurrency);
    expect(new JudgeQueue(learners.runner, judgeSettingsFromEnv({ CONTENT_GATE_CONCURRENCY: "3" })).contentConcurrency).toBe(3);
  });

  it("when it has no room, says so with ContentLaneBusy, never JudgeBusy, so the worker tries again", async () => {
    vi.useFakeTimers();
    const { runner, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, content: { maxWaiting: 1 } });
    const first = judge.run(program("p1"), "practice");
    const waits = judge.run(program("k1"), "content").catch((e: unknown) => e);
    const full = await judge.run(program("k2"), "content").catch((e: unknown) => e);
    expect(full).toBeInstanceOf(ContentLaneBusy);
    expect(full).toBeInstanceOf(RunnerUnavailable);
    expect(full).not.toBeInstanceOf(JudgeBusy);
    expect((full as ContentLaneBusy).reason).toBe("queue_full");
    await vi.advanceTimersByTimeAsync(CONTENT_LANE_DEFAULTS.waitMs - 1);
    expect(judge.stats().waiting.content).toBe(1);
    await vi.advanceTimersByTimeAsync(2);
    expect(await waits).toMatchObject({ name: "ContentLaneBusy", reason: "waited_too_long" });
    finish("p1");
    await first;
    expect(judge.stats()).toMatchObject({ refused: 0, content: { refused: 2 } });

    const none = new JudgeQueue(runner, { content: { runner: null } });
    expect(none.contentReady).toBe(false);
    await expect(none.run(program("k3"), "content")).rejects.toMatchObject({ name: "ContentLaneBusy", reason: "no_runner" });
  });
});

describe("the queue's settings from the environment (main.ts)", () => {
  it("leaves each default when unset or empty, and takes whole numbers", () => {
    expect(judgeSettingsFromEnv({})).toEqual({ content: {} });
    expect(judgeSettingsFromEnv({ JUDGE_CONCURRENCY: "", CONTENT_GATE_CONCURRENCY: " " })).toEqual({ content: {} });
    expect(judgeSettingsFromEnv({ JUDGE_CONCURRENCY: "6", JUDGE_QUEUE_MAX: "0", JUDGE_WAIT_MS: "30000", CONTENT_GATE_CONCURRENCY: " 3 " })).toEqual({
      concurrency: 6,
      maxWaiting: 0,
      waitMs: 30_000,
      content: { concurrency: 3 },
    });
    // What the queue does with them: the content lane's concurrency is the worker's items in flight.
    expect(new JudgeQueue(heldRunner().runner, judgeSettingsFromEnv({ CONTENT_GATE_CONCURRENCY: "3" })).contentConcurrency).toBe(3);
    // Unset, on the learners' runner: one at a time.
    expect(new JudgeQueue(heldRunner().runner, judgeSettingsFromEnv({})).contentConcurrency).toBe(CONTENT_LANE_DEFAULTS.sharedConcurrency);
  });

  it("stops the server at boot on a value that is not a whole number, rather than leave the judge with no slots", () => {
    const wrong: [string, string][] = [
      ["CONTENT_GATE_CONCURRENCY", "two"],
      ["CONTENT_GATE_CONCURRENCY", "0"],
      ["CONTENT_GATE_CONCURRENCY", "1.5"],
      ["JUDGE_CONCURRENCY", "-1"],
      ["JUDGE_WAIT_MS", "0"],
      ["JUDGE_QUEUE_MAX", "lots"],
    ];
    for (const [name, value] of wrong) {
      expect(() => judgeSettingsFromEnv({ [name]: value }), `${name}=${value}`).toThrow(new RegExp(`^${name} must be a whole number`));
    }
    expect(wholeNumberSetting({ X: "12" }, "X", 1)).toBe(12);
    expect(wholeNumberSetting({}, "X", 1)).toBeUndefined();
  });
});

describe("a learner's own programs", () => {
  it.each(["practice", "contest"] as const)("take turns with everyone else's in the %s lane, whoever sent more", async (lane) => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1 });
    for (const source of ["a1", "a2", "a3", "a4"]) void judge.run(program(source), lane, "asha", LEARNER_AT_ONCE);
    void judge.run(program("b1"), lane, "bala", LEARNER_AT_ONCE);
    void judge.run(program("c1"), lane, "chitra", LEARNER_AT_ONCE);
    await settle();
    for (const source of ["a1", "a2", "b1", "c1", "a3"]) {
      finish(source);
      await settle();
    }
    expect(started).toEqual(["a1", "a2", "b1", "c1", "a3", "a4"]);
  });

  it("have two slots at most, in both lanes together, and the others go to whoever waits", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 4 });
    const send = (source: string, lane: "practice" | "contest", key: string) => void judge.run(program(source), lane, key, LEARNER_AT_ONCE);
    send("a1", "practice", "asha");
    send("a2", "contest", "asha");
    send("a3", "practice", "asha");
    send("a4", "contest", "asha");
    send("b1", "practice", "bala");
    await settle();
    expect(started).toEqual(["a1", "a2", "b1"]);
    expect(judge.stats()).toMatchObject({ running: 3, waiting: { contest: 1, practice: 1 } });
    send("c1", "contest", "chitra");
    await settle();
    expect(started).toEqual(["a1", "a2", "b1", "c1"]);
    finish("a1");
    await settle();
    finish("a2");
    await settle();
    expect(started.slice(4).sort()).toEqual(["a3", "a4"]);
  });
});

describe("a proctored contest's lane (docs/learn/CONTEST.md §5.5)", () => {
  it("takes turns by attempt, and runs one program of an attempt at a time", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 2 });
    const send = (source: string, key: string) => void judge.run(program(source), "contest", key);
    send("a1", "A");
    send("a2", "A");
    send("a3", "A");
    send("b1", "B");
    send("c1", "C");
    await settle();
    // A's second waits for its first, although a slot is free: B goes.
    expect(started).toEqual(["a1", "b1"]);
    finish("b1");
    await settle();
    expect(started).toEqual(["a1", "b1", "c1"]);
    finish("a1");
    await settle();
    expect(started).toEqual(["a1", "b1", "c1", "a2"]);
    send("b2", "B");
    finish("c1");
    await settle();
    // A's third waits on A's second; B's comes in its turn.
    expect(started).toEqual(["a1", "b1", "c1", "a2", "b2"]);
    finish("a2");
    await settle();
    expect(started).toEqual(["a1", "b1", "c1", "a2", "b2", "a3"]);
    expect(judge.stats().waiting.contest).toBe(0);
  });

  it("keeps a practice contest's programs, which have no key, in the order they came", async () => {
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1 });
    void judge.run(program("x1"), "contest");
    void judge.run(program("x2"), "contest");
    void judge.run(program("x3"), "contest");
    await settle();
    finish("x1");
    await settle();
    finish("x2");
    await settle();
    expect(started).toEqual(["x1", "x2", "x3"]);
  });

  it("gives up on a keyed program that waited too long, and never runs it", async () => {
    vi.useFakeTimers();
    const { runner, started, finish } = heldRunner();
    const judge = new JudgeQueue(runner, { concurrency: 1, waitMs: 1000 });
    void judge.run(program("a1"), "contest", "A");
    const second = judge.run(program("a2"), "contest", "A");
    const refused = expect(second).rejects.toBeInstanceOf(JudgeBusy);
    await vi.advanceTimersByTimeAsync(1001);
    await refused;
    finish("a1");
    await vi.advanceTimersByTimeAsync(1);
    expect(started).toEqual(["a1"]);
    expect(judge.stats()).toMatchObject({ waiting: { contest: 0 }, refused: 1 });
  });

  it("does not slow anyone else down when one attempt submits programs that never end (the adversarial judge)", async () => {
    // A fake runner: each program takes its time on a fake clock. The hostile attempt's run 30 s (a 100-test problem
    // stopped by its wall budget), everyone else's 200 ms. JUDGE_CONCURRENCY 4.
    vi.useFakeTimers();
    const runner: CodeRunner = {
      run: (request: RunRequest) => new Promise<RunResult>((resolve) => setTimeout(() => resolve({ compiled: true, tests: [] }), request.source === "sleep" ? 30_000 : 200)),
    };
    const verdictTimes = async (hostile: boolean): Promise<number[]> => {
      const judge = new JudgeQueue(runner, { concurrency: 4, waitMs: 10 * 60_000 });
      const times: number[] = [];
      const start = Date.now();
      if (hostile) for (let i = 0; i < 40; i++) void judge.run(program("sleep"), "contest", "hostile").catch(() => undefined);
      for (let i = 0; i < 200; i++) {
        const at = start + i * 100;
        setTimeout(() => {
          void judge.run(program(`ok-${i}`), "contest", `attempt-${i % 50}`).then(() => times.push(Date.now() - at));
        }, i * 100);
      }
      await vi.advanceTimersByTimeAsync(30 * 60_000);
      return times;
    };
    const p95 = (times: number[]) => [...times].sort((a, b) => a - b)[Math.floor(times.length * 0.95)]!;
    const calm = await verdictTimes(false);
    const attacked = await verdictTimes(true);
    expect(calm).toHaveLength(200);
    expect(attacked).toHaveLength(200);
    // One slot of four held by the hostile attempt at a time: everyone else's p95 stays as it was.
    expect(p95(attacked)).toBeLessThanOrEqual(p95(calm) + 400);
  });
});
