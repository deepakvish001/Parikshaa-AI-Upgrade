import { fireEvent, screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { afterEach, describe, expect, it, vi } from "vitest";
import type { AiInterviewDetail, AttemptReview, CandidateReport, CodePlayback } from "../api.ts";
import type { Application, RoundResult, SharedLearn } from "./hire-api.ts";
import { application, JOB, openHiring, refusal, violations, type Routes } from "./hire-fixtures.tsx";

/** What stands behind an applicant's marks: the test's answers and how they came, the AI interview, and a shared Learn record. */

const user = userEvent.setup();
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
  standing: { percentile: 80, rank: 3, graded: 12, meanPercent: 55 },
} as unknown as CandidateReport;
const PLAYBACK: { questions: readonly CodePlayback[] } = {
  questions: [
    {
      questionId: "q2",
      ops: [
        { t: 1000, at: 0, del: 0, ins: "return" },
        { t: 181_000, at: 6, del: 0, ins: " waiting", paste: true },
      ] as unknown as CodePlayback["ops"],
      pastes: [{ t: 181_000, chars: 8 }],
      largePastes: 0,
    },
  ],
};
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
const HELD: AiInterviewDetail = {
  id: "ai-1",
  title: "AI interview",
  roleId: null,
  job: "",
  seniority: "junior",
  questions: 4,
  minutes: 20,
  candidateRef: "ADEV",
  candidateName: "Dev Sharma",
  candidateEmail: null,
  resume: null,
  status: "done",
  startedAt: "2026-12-28T05:00:00.000Z",
  endedAt: "2026-12-28T05:28:00.000Z",
  assessment: {
    criteria: [
      { name: "Problem solving", score: 4, evidence: ["I would send the same request twice with one key"] },
      { name: "Code quality", score: 0, evidence: [] },
    ],
    summary: "Finds the cause before changing anything.",
    concerns: ["Did not speak of queues"],
  },
  scorecard: null,
  decidedBy: null,
  decidedAt: null,
  createdBy: "u",
  createdAt: "2026-12-27T05:00:00.000Z",
  hireApplication: "dev",
  link: "",
  transcriptIntact: true,
  turns: [
    { seq: 1, speaker: "interviewer", kind: "question", body: "How would you prove it happens?", code: null, language: null, at: "2026-12-28T05:00:00.000Z", hash: "a" },
    { seq: 2, speaker: "candidate", kind: "answer", body: "I would send the same request twice.", code: "post(key)", language: "js", at: "2026-12-28T05:02:00.000Z", hash: "b" },
  ],
};
const routes: Routes = {
  "GET /hire/jobs/job-be": JOB,
  "GET /attempts/att-1/report": REPORT,
  "GET /attempts/att-1/playback": PLAYBACK.questions,
  "GET /attempts/att-1/review": REVIEW,
  "GET /ai-interviews": [{ ...HELD, id: "old", status: "cancelled", createdAt: "2026-12-28T05:00:00.000Z" }, { ...HELD, id: "other", hireApplication: "aanya" }, HELD],
  "GET /ai-interviews/ai-1": HELD,
};
const open = (tab: string, a: Application = SAT, more: Routes = {}, me = {}) => openHiring(`?hire=job-be&application=dev&tab=${tab}`, { ...routes, "GET /hire/applications/dev": a, ...more }, me);
const box = async (name: string) => within(await screen.findByRole("region", { name }));

describe("the test", () => {
  it("shows each question with its marks, its answer behind it, and the whole report a press away", async () => {
    const { container } = open("test");
    const test = await box("Online test");
    expect(test.getByText("41 min, ahead of 80% of the 12 marked so far, AI help only where a question says so")).toBeInTheDocument();
    const rows = test.getAllByRole("row").slice(1);
    expect(rows.map((r) => within(r).getAllByRole("cell").slice(1).map((c) => c.textContent))).toEqual([
      ["at 1:00", "10 of 10"],
      ["1:00 to 26:00", "33.33 of 355 of 6 tests pass"],
      ["-", "Not marked"],
    ]);
    expect(test.getByText("One slow query")).toBeInTheDocument();
    await user.click(test.getByText("One slow query"));
    expect(test.getByText("There is no index on the shop.")).toBeVisible();
    expect(test.getByRole("link", { name: "Full report" })).toHaveAttribute("href", "?report=att-1");
    await box("How the code was written");
    expect(await violations(container)).toEqual([]);
  });
  it("plays how the code was written, and jumps to a paste", async () => {
    open("test");
    const written = await box("How the code was written");
    expect(written.getByText("2 edits, longest pause 3 minutes, 1 paste")).toBeInTheDocument();
    const code = written.getByRole("group", { name: "The code at this moment" });
    expect(code).toHaveTextContent("return waiting");
    const slider = written.getByRole("slider", { name: "Moment in the writing" });
    fireEvent.change(slider, { target: { value: "1" } });
    expect(code.textContent).toBe("return");
    expect(slider).toHaveAttribute("aria-valuetext", "0:00, edit 1 of 2");
    await user.click(written.getByRole("button", { name: "Paste at 3:00, 8 characters" }));
    expect(code).toHaveTextContent("return waiting");
    await user.click(written.getByRole("button", { name: "Play" }));
    expect(written.getByRole("button", { name: "Pause" })).toBeInTheDocument();
    await waitFor(() => expect(written.getByRole("button", { name: "Play" })).toBeInTheDocument());
    expect(code).toHaveTextContent("return waiting");
  });
  it("shows what was asked of the assistant, and their own words on their code", async () => {
    open("test");
    const asked = await box("How the assistant was used");
    expect(asked.getAllByText("Two payouts for one tap")).toHaveLength(1);
    expect(asked.getByText("Write the change")).toBeInTheDocument();
    const own = await box("Their own code, in their words");
    expect(own.getByText('"A shop closer than the gap waits."')).toBeInTheDocument();
    expect(own.getByText("Fits their code")).toBeInTheDocument();
  });
  it("says so when there is nothing: no test in the job, not sent, not begun, refused", async () => {
    const none = open("test", application());
    expect(await screen.findByText("Dev has not taken the test yet.")).toBeInTheDocument();
    none.unmount();
    const sent = open("test", application({ results: [result("r2", { status: "invited", score: null })] }));
    expect(await screen.findByText("Dev has not started the test. It was sent on 27 Dec.")).toBeInTheDocument();
    sent.unmount();
    const without = open("test", application(), { "GET /hire/jobs/job-be": { ...JOB, rounds: JOB.rounds.filter((r) => r.kind !== "assessment") } });
    expect(await screen.findByText("This job has no online test.")).toBeInTheDocument();
    without.unmount();
    open("test", SAT, { "GET /attempts/att-1/report": () => refusal(404, "not_found", "No such attempt") });
    expect(await screen.findByRole("alert")).toHaveTextContent("No such attempt");
  });
  it("shows only the marks to one who may not open the answers", async () => {
    const { calls } = open("test", SAT, {}, { permissions: ["hire:review", "hire:decide"] });
    const test = await box("Online test");
    expect(test.getByText("SQL")).toBeInTheDocument();
    expect(test.getByText("90%")).toBeInTheDocument();
    expect(calls.some((c) => c.path.startsWith("/attempts"))).toBe(false);
  });
});

describe("the AI interview", () => {
  it("shows what was measured in the candidate's words, beside all that was said", async () => {
    const { container } = open("ai");
    const measured = await box("What was measured");
    expect(measured.getAllByRole("listitem").slice(0, 2).map((l) => l.textContent)).toEqual(['Problem solving"I would send the same request twice with one key"4 of 5', "Code qualityNothing said that shows it.-"]);
    expect(measured.getByText("Did not speak of queues")).toBeInTheDocument();
    const said = await box("The conversation");
    expect(said.getByText("28 min")).toBeInTheDocument();
    expect(said.getAllByRole("listitem")).toHaveLength(2);
    expect(await violations(container)).toEqual([]);
  });
  it("takes a person's agreement: the AI's marks, changed where they are not theirs", async () => {
    const card = { criteria: [{ name: "Problem solving", score: 5 }], recommendation: "yes" as const, summary: "Clear thinking" };
    const { calls } = open("ai", SAT, { "POST /ai-interviews/ai-1/scorecard": { ...HELD, scorecard: card, decidedBy: "Nisha Rao", decidedAt: "2026-12-29T05:00:00.000Z" } });
    await user.click(await screen.findByRole("button", { name: "I agree" }));
    const ask = within(await screen.findByRole("dialog", { name: "Agree with these marks" }));
    expect(ask.getByRole("button", { name: "Problem solving: 4 of 5" })).toHaveAttribute("aria-pressed", "true");
    expect(ask.getByRole("button", { name: "Save" })).toBeDisabled();
    await user.click(ask.getByRole("button", { name: "Problem solving: 5 of 5" }));
    await user.click(ask.getByRole("button", { name: "Yes" }));
    await user.type(ask.getByLabelText("What you saw"), "Clear thinking");
    expect(await violations()).toEqual([]);
    await user.click(ask.getByRole("button", { name: "Save" }));
    expect(await screen.findByText("Saved. These marks count now.")).toBeInTheDocument();
    expect(calls.find((c) => c.key.endsWith("/scorecard"))?.body).toEqual(card);
    const measured = await box("What was measured");
    expect(measured.getByText("Scored by Nisha Rao on 29 Dec")).toBeInTheDocument();
    expect(measured.getByText("The AI's draft was 4 of 5.")).toBeInTheDocument();
    expect(measured.queryByRole("button", { name: "I agree" })).not.toBeInTheDocument();
  });
  it("keeps one's own marks when the server refuses them", async () => {
    open("ai", SAT, { "POST /ai-interviews/ai-1/scorecard": () => refusal(409, "invalid_state", "Score the interview once it has finished") });
    await user.click(await screen.findByRole("button", { name: "Give my own marks" }));
    const ask = within(await screen.findByRole("dialog", { name: "Your marks" }));
    expect(ask.queryByRole("button", { pressed: true })).not.toBeInTheDocument();
    await user.click(ask.getByRole("button", { name: "Code quality: 3 of 5" }));
    await user.click(ask.getByRole("button", { name: "No" }));
    await user.click(ask.getByRole("button", { name: "Save" }));
    expect(await ask.findByRole("alert")).toHaveTextContent("Score the interview once it has finished");
    expect(ask.getByRole("button", { name: "Code quality: 3 of 5" })).toHaveAttribute("aria-pressed", "true");
  });
  it("asks for the reading again when there is none, and warns of a changed transcript", async () => {
    const unread = { ...HELD, assessment: null, transcriptIntact: false };
    open("ai", SAT, { "GET /ai-interviews/ai-1": unread, "POST /ai-interviews/ai-1/assess": HELD });
    expect(await screen.findByText("This was changed after it was written. Do not decide by it.")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Have the AI read it" }));
    expect(await screen.findByText("Finds the cause before changing anything.")).toBeInTheDocument();
  });
  it("lets one who only looks read, not mark", async () => {
    open("ai", SAT, {}, { permissions: ["hire:review", "attempt:read", "attempt:review"] });
    await box("What was measured");
    expect(screen.queryByRole("button", { name: "I agree" })).not.toBeInTheDocument();
  });
  it("says so when there is none to read", async () => {
    const none = open("ai", SAT, { "GET /ai-interviews": [] });
    expect(await screen.findByText("Dev has not had the AI interview yet.")).toBeInTheDocument();
    none.unmount();
    const waiting = open("ai", SAT, { "GET /ai-interviews/ai-1": { ...HELD, status: "invited", turns: [], assessment: null } });
    expect(await screen.findByText("Dev has not started the AI interview. It was sent on 27 Dec.")).toBeInTheDocument();
    waiting.unmount();
    open("ai", SAT, {}, { permissions: ["hire:review", "hire:decide"] });
    expect(await screen.findByText("Rated 3.5 of 5. What was said opens for a recruiter or a reviewer.")).toBeInTheDocument();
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
