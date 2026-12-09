import { afterEach, describe, expect, it } from "vitest";
import type { SqlExecutor } from "@parikshaa/store";
import { contestStores, examContestOptions } from "./contest-wiring.js";

/** What the exam service is given for contest mode (docs/learn/CONTEST.md §5.5; lane C1a). */

const stores = contestStores({} as SqlExecutor);
const saved = { ...process.env };

afterEach(() => {
  for (const name of ["JUDGE_CONCURRENCY", "JUDGE_WAIT_MS", "JUDGE_QUEUE_MAX"]) {
    if (saved[name] === undefined) delete process.env[name];
    else process.env[name] = saved[name];
  }
});

describe("examContestOptions", () => {
  it("gives the contest's judge the judge's settings: those passed, or the environment's", () => {
    expect(examContestOptions(stores, { concurrency: 3, waitMs: 5_000, maxWaiting: 10, content: { concurrency: 2 } }).judgeOptions).toEqual({ concurrency: 3, waitMs: 5_000, maxWaiting: 10 });
    process.env["JUDGE_CONCURRENCY"] = "4";
    process.env["JUDGE_WAIT_MS"] = "30000";
    process.env["JUDGE_QUEUE_MAX"] = "500";
    expect(examContestOptions(stores).judgeOptions).toEqual({ concurrency: 4, waitMs: 30_000, maxWaiting: 500 });
    delete process.env["JUDGE_CONCURRENCY"];
    delete process.env["JUDGE_WAIT_MS"];
    delete process.env["JUDGE_QUEUE_MAX"];
    // Unset: the queue's own defaults.
    expect(examContestOptions(stores).judgeOptions).toEqual({});
  });
});
