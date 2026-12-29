import { screen, within } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AttemptReview, CandidateReport } from "../api.ts";
import type { Application, RoundResult, SharedLearn } from "./hire-api.ts";
import { application, JOB, openHiring, refusal, violations, type Routes } from "./hire-fixtures.tsx";

/** What stands behind an applicant's marks: what was asked of the assistant in the test, and a shared Learn record. */

afterEach(() => {
  vi.useRealTimers();
  vi.restoreAllMocks();
  window.history.replaceState(null, "", "/");
});

const result = (roundId: string, patch: Partial<RoundResult> = {}): RoundResult => ({ roundId, status: "done", score: 74, detail: {}, invitedAt: "2026-12-27T05:00:00.000Z", completedAt: "2026-12-28T05:00:00.000Z", attemptId: null, decidedBy: null, decidedAt: null, ...patch });
const SAT = application({ roundId: "r3", results: [result("r2", { attemptId: "att-1", detail: { durationMs: 41 * 60_000, sections: [{ title: "SQL", percent: 90 }] } }), result("r3", { detail: { rating: 3.5, ratedBy: "ai" } })] });
const question = { language: null, tests: null, saves: 1, firstSavedMs: 60_000, lastSavedMs: 60_000 };
const REPORT = {
  questions: [
    { ...question, id: "q1", stem: "# One slow query\nWhy is it slow?", kind: "short", maxScore: 10, score: 10, answer: "There is no index on the shop." },
    { ...question, id: "q2", stem: "Settle the shops in turn", kind: "code", maxScore: 35, score: 33.333, answer: "return waiting", language: "javascript", tests: { passed: 5, total: 6 }, saves: 4, lastSavedMs: 1_560_000 },
    { ...question, id: "q3", stem: "Two payouts for one tap", kind: "ai_fluency", maxScore: 40, score: null, answer: null, saves: 0, firstSavedMs: null, lastSavedMs: null },
  ],
  vivas: [],
  voidReason: null,
  exam: { title: "Backend test" },
  result: { state: "graded", percent: 74, total: 63, maxTotal: 85, durationMs: 2_460_000, submittedAt: null },
  aiUse: [{ questionId: "q3", prompts: 2 }],
  standing: { percentile: 80, rank: 3, graded: 12, meanPercent: 55 },
} as unknown as CandidateReport;
const REVIEW: AttemptReview = {
  state: "graded",
  total: 43,
  voidReason: null,
  vivas: [{ probeId: "p1", questionId: "q2", prompt: "Why does only the last position matter?", rationale: "", reply: "A shop closer than the gap waits.", latencyMs: 4000, verdict: "consistent", confidence: 0.9, reasoning: "Names the rule it wrote" }],
  assists: [
    { questionId: "q3", prompt: "Why a second payout?", reply: "Every call inserts a row.", code: "insert()", at: 1 },
    { questionId: "q3", prompt: "Write the change", reply: "Here it is.", code: null, at: 2 },
  ],
};
const routes: Routes = {
  "GET /hire/jobs/job-be": JOB,
  "GET /attempts/att-1/report": REPORT,
  "GET /attempts/att-1/playback": [],
  "GET /attempts/att-1/proctoring": refusal(404, "not_found", "Not watched"),
  "GET /attempts/att-1/review": REVIEW,
};
const open = (tab: string, a: Application = SAT, more: Routes = {}, me = {}) => openHiring(`?hire=job-be&application=dev&tab=${tab}`, { ...routes, "GET /hire/applications/dev": a, ...more }, me);
const box = async (name: string) => within(await screen.findByRole("region", { name }));

describe("the test", () => {
  it("shows what was asked of the assistant, under its question", async () => {
    const { container } = open("test");
    const asked = await box("How the assistant was used");
    expect(asked.getAllByRole("listitem").map((l) => l.textContent)).toEqual(["Question 3Why a second payout?Every call inserts a row.", "Write the changeHere it is."]);
    expect(await violations(container)).toEqual([]);
  });
});

describe("a Learn record", () => {
  const RECORD: SharedLearn = {
    shared: true,
    record: { solved: { total: 212, easy: 120, medium: 80, hard: 12 }, contests: { rating: 1540, title: "Specialist", taken: 6 }, proof: null, projects: [{ title: "Mess menu", what: "A hostel's menu and meal counts", url: "https://example.com/mess" }] },
  };
  it("is there while they share it, and nothing is said when they do not", async () => {
    const shown = open("overview", application(), { "GET /hire/applications/dev/integrity": refusal(404, "not_found", "x"), "GET /hire/applications/dev/learn-record": RECORD });
    const learn = await box("Their record in Parikshaa Learn");
    expect(learn.getAllByRole("listitem").map((l) => l.textContent)).toEqual(["Problems solved120 easy, 80 medium, 12 hard212", "ContestsSpecialist, 6 contests taken1,540", "Mess menuA hostel's menu and meal countsSee it: Mess menu (opens in a new tab)"]);
    expect(await violations(shown.container)).toEqual([]);
    shown.unmount();
    open("overview", application(), { "GET /hire/applications/dev/integrity": refusal(404, "not_found", "x"), "GET /hire/applications/dev/learn-record": { shared: false } });
    await box("About them");
    expect(screen.queryByText(/Parikshaa Learn/)).not.toBeInTheDocument();
  });
});
