import { Fragment, type ExoticComponent, type ReactNode } from "react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render, type RenderResult } from "@testing-library/react";
import { ToastProvider } from "@parikshaa/brand/ui";
import axe from "axe-core";
import { ConsoleError, type ConsoleClient, type WhoAmI } from "../api.ts";
import type { Application, Job, JobSummary, Pipeline, PipelineRow, Round } from "./hire-api.ts";
import { HireApp } from "./HireApp.tsx";

/**
 * For Hiring's tests: a company, a job of six rounds and its applicants, and Hiring drawn at an address against a stub of
 * the server that answers by path. Used by tests alone.
 */

export const ALL = ["hire:manage", "hire:review", "hire:decide", "hire:offer", "attempt:start", "attempt:review", "exam:read", "exam:write", "staff:manage"];
export const ME: WhoAmI = {
  kind: "user",
  id: "u-nisha",
  name: "Nisha Rao",
  email: "nisha@tarang.example",
  role: "owner",
  organisation: { id: "tarang", name: "Tarang Systems", publicId: "TRNG2345", kind: "company" },
  permissions: ALL,
  mustEnrol2fa: false,
};

export const ROUNDS: readonly Round[] = [
  { id: "r1", position: 0, kind: "screen", title: "Resume screening", config: {} },
  { id: "r2", position: 1, kind: "assessment", title: "Online test", config: { daysToComplete: 3, examId: "exam-1", aiRule: "limited" } },
  { id: "r3", position: 2, kind: "ai_interview", title: "AI interview", config: { questions: 4, minutes: 20, passRating: 3, aiRule: "allowed" } },
  { id: "r4", position: 3, kind: "interview", title: "Live interview", config: { minutes: 60, panel: [], passRating: 3 } },
  { id: "r5", position: 4, kind: "final_check", title: "Final check", config: { minutes: 15, panel: [] } },
  { id: "r6", position: 5, kind: "offer", title: "Offer", config: {} },
];
export const JOB: Job = {
  id: "job-be",
  title: "Backend engineer",
  roleId: null,
  department: "",
  location: "Bengaluru",
  workMode: "hybrid",
  employment: "full_time",
  expMin: 1,
  expMax: 3,
  ctcMinLpa: 14,
  ctcMaxLpa: 20,
  showCtc: true,
  openings: 3,
  skillsMust: ["Node.js", "PostgreSQL"],
  skillsNice: ["Queues"],
  description: "You will own the service that settles payments to 40,000 shops every night.",
  questions: [{ id: "q1", text: "Can you work from Bengaluru three days a week?", kind: "yes_no", required: true }],
  noteToCandidates: "",
  rejectionLine: "",
  contactEmail: "hire@tarang.example",
  applyBy: null,
  autoScreen: false,
  screenThreshold: 60,
  screenDailyMax: 200,
  maxApplicants: null,
  reapplyAfterDays: 90,
  reviewSlaDays: 2,
  listed: true,
  managers: [],
  status: "open",
  heldReason: null,
  takenDown: null,
  publicCode: "ABC234",
  createdBy: "u-nisha",
  createdAt: "2026-12-17T05:00:00.000Z",
  updatedAt: "2026-12-17T05:00:00.000Z",
  publishedAt: "2026-12-17T06:00:00.000Z",
  closedAt: null,
  rounds: ROUNDS,
};
export const summary = (patch: Partial<JobSummary> = {}): JobSummary => ({
  id: JOB.id,
  title: JOB.title,
  status: "open",
  publicCode: "ABC234",
  location: "Bengaluru",
  openings: 3,
  createdAt: JOB.createdAt,
  publishedAt: JOB.publishedAt,
  applicants: 4,
  active: 3,
  hired: 0,
  newToday: 1,
  byRound: { r1: 1, r2: 2 },
  ...patch,
});
export const row = (id: string, name: string, patch: Partial<PipelineRow> = {}): PipelineRow => ({
  id,
  ref: `A${id.toUpperCase()}`,
  name,
  status: "active",
  overall: null,
  rejectReason: null,
  roundId: "r1",
  roundSince: "2026-12-27T05:00:00.000Z",
  pastSla: false,
  createdAt: "2026-12-26T05:00:00.000Z",
  decidedAt: null,
  source: "link",
  sourceTag: null,
  current: { status: "pending", score: null },
  rounds: { r1: { status: "pending", score: null } },
  screening: null,
  integrity: { level: "not_checked", verdict: null },
  unread: false,
  ...patch,
});
export const ROWS: readonly PipelineRow[] = [
  row("dev", "Dev Sharma", { sourceTag: "linkedin", screening: { status: "done", score: 78, recommendation: "advance" }, overall: 78 }),
  row("aanya", "Aanya Iyer", {
    roundId: "r2",
    current: { status: "done", score: 84 },
    rounds: { r1: { status: "passed", score: null }, r2: { status: "done", score: 84 } },
    screening: { status: "done", score: 81, recommendation: "advance" },
    overall: 83,
    integrity: { level: "review", verdict: null },
    pastSla: true,
  }),
  row("rohan", "Rohan Khan", { roundId: "r2", current: { status: "invited", score: null }, rounds: { r1: { status: "passed", score: null }, r2: { status: "invited", score: null } } }),
  row("meera", "Meera Patil", { status: "rejected", rejectReason: "skills", decidedAt: "2026-12-28T05:00:00.000Z", current: { status: "failed", score: null } }),
];
export const pipelineOf = (rows: readonly PipelineRow[] = ROWS, patch: Partial<Pipeline> = {}): Pipeline => {
  const active = rows.filter((r) => r.status === "active");
  const tally = (keys: readonly string[]) => Object.fromEntries([...new Set(keys)].map((k) => [k, keys.filter((x) => x === k).length]));
  return {
    job: { id: JOB.id, title: JOB.title, status: "open", reviewSlaDays: 2, rounds: ROUNDS },
    rows,
    total: rows.length,
    counts: { byRound: tally(active.map((r) => r.roundId ?? "")), byStatus: tally(rows.map((r) => r.status)), pastSla: rows.filter((r) => r.pastSla).length },
    ...patch,
  };
};
export const application = (patch: Partial<Application> = {}): Application => ({
  id: "dev",
  jobId: JOB.id,
  ref: "ADEV",
  name: "Dev Sharma",
  status: "active",
  overall: 78,
  rejectReason: null,
  roundId: "r1",
  roundSince: "2026-12-27T05:00:00.000Z",
  createdAt: "2026-12-26T05:00:00.000Z",
  decidedAt: null,
  source: "link",
  sourceTag: "linkedin",
  aiOptOut: false,
  deviceReady: true,
  results: [{ roundId: "r1", status: "pending", score: null, detail: {}, invitedAt: null, completedAt: null, attemptId: null, decidedBy: null, decidedAt: null }],
  screening: { status: "done", score: 78, recommendation: "advance" },
  integrity: { level: "not_checked", verdict: null },
  unread: false,
  timeline: [{ id: "e1", at: "2026-12-26T05:00:00.000Z", kind: "applied", roundId: "r1", by: "candidate", text: null, candidateVisible: true }],
  contact: {
    email: "dev@example.com",
    phone: "+919876543210",
    referrer: null,
    profile: { headline: "Backend developer", location: "Pune", experienceYears: 1, noticeDays: 30, skills: ["Node.js", "Git"], links: { github: "https://github.com/example" } },
    answers: { q1: "yes" },
    resume: { name: "dev.pdf", type: "pdf", text: "Built the hostel mess API in Node and Express, 340 weekly users." },
    resumeDownload: true,
  },
  reading: {
    at: "2026-12-26T05:10:00.000Z",
    model: "fake",
    status: "done",
    reason: null,
    score: 78,
    recommendation: "advance",
    result: {
      skills: [
        { skill: "Node.js", must: true, level: "strong", quotes: ["Built the hostel mess API in Node and Express", "340 weekly users"], unverified: false },
        { skill: "PostgreSQL", must: true, level: "none", quotes: [], unverified: true },
        { skill: "Queues", must: false, level: "none", quotes: [], unverified: false },
      ],
      experienceYears: 1,
      experienceFit: "within",
      answered: { given: 1, asked: 1 },
      flags: [{ kind: "vague", detail: "Team size is not said" }],
      signs: [],
      summary: "One year of Node work on a hostel app.",
    },
  },
  ...patch,
});

/** What the stub answers a request with: a value, or a ConsoleError to throw. By `"GET /hire/jobs"`, without the query. */
export type Routes = Readonly<Record<string, unknown | ((call: { readonly path: string; readonly body: unknown }) => unknown)>>;
export interface Call {
  readonly key: string;
  readonly path: string;
  readonly body: unknown;
}

export const refusal = (status: number, code: string, message: string, problems: readonly string[] = []): ConsoleError =>
  new ConsoleError(status, code, problems.map((p) => ({ path: "", message: p })), message);

/** Hiring at `address` (`?hire=…`), against `routes`; `calls` is all that was asked, in order. */
export function openHiring(address: string, routes: Routes, me: Partial<WhoAmI> = {}, Wrap: ExoticComponent<{ children?: ReactNode }> = Fragment): RenderResult & { readonly calls: Call[] } {
  window.history.replaceState(null, "", `/console/${address}`);
  const calls: Call[] = [];
  const answer = async (path: string, init: RequestInit = {}) => {
    const key = `${init.method ?? "GET"} ${path.split("?")[0]}`;
    const body = typeof init.body === "string" ? (JSON.parse(init.body) as unknown) : undefined;
    calls.push({ key, path, body });
    // Most applicants have been asked nothing, and most tests here have nothing to look at.
    if (!(key in routes) && key.endsWith("/questions") && key.startsWith("GET")) return { questions: [] };
    if (!(key in routes) && key.endsWith("/integrity/timeline")) return { timeline: null };
    if (!(key in routes)) throw new Error(`no stub for ${key}`);
    const given = routes[key];
    const out: unknown = typeof given === "function" ? (given as (call: { path: string; body: unknown }) => unknown)({ path, body }) : given;
    if (out instanceof Error) throw out;
    return out;
  };
  const client = {
    request: answer,
    download: (path: string) => answer(path, { method: "DOWNLOAD" }),
    listStaff: () => answer("/staff"),
    listExams: () => answer("/exams"),
    me: () => Promise.resolve({ ...ME, ...me }),
    interviews: () => answer("/interviews"),
    interview: (id: string) => answer(`/interviews/${id}`),
    interviewCall: (id: string) => ({ view: () => answer(`/hire/interviews/${id}/video`) }),
    report: (id: string) => answer(`/attempts/${id}/report`),
    proctoring: (id: string) => answer(`/attempts/${id}/proctoring`),
    playback: (id: string) => answer(`/attempts/${id}/playback`),
    aiInterviews: () => answer("/ai-interviews"),
    aiInterview: (id: string) => answer(`/ai-interviews/${id}`),
    decideAiInterview: (id: string, card: unknown) => answer(`/ai-interviews/${id}/scorecard`, { method: "POST", body: JSON.stringify(card) }),
    reassessAiInterview: (id: string) => answer(`/ai-interviews/${id}/assess`, { method: "POST" }),
    scoreInterview: (id: string, card: unknown) => answer(`/interviews/${id}/scorecard`, { method: "POST", body: JSON.stringify(card) }),
    photoUrl: (attemptId: string, id: string) => (routes["photoUrl"] as (attemptId: string, id: string) => Promise<string>)(attemptId, id),
    review: (id: string) => answer(`/attempts/${id}/review`),
    safeBrowser: (id: string) => answer(`/exams/${id}/safe-browser`),
    billing: () => answer("/billing"),
    jobRoles: () => answer("/job-tests/roles"),
    jobDraft: (body: unknown) => answer("/job-tests/draft", { method: "POST", body: JSON.stringify(body) }),
    createJobTest: (body: unknown) => answer("/job-tests", { method: "POST", body: JSON.stringify(body) }),
  } as unknown as ConsoleClient;
  const view = render(
    <Wrap>
      <QueryClientProvider client={new QueryClient({ defaultOptions: { queries: { retry: false } } })}>
        <ToastProvider>
          <HireApp client={client} me={{ ...ME, ...me }} />
        </ToastProvider>
      </QueryClientProvider>
    </Wrap>,
  );
  return { ...view, calls };
}

/** WCAG A and AA, by axe; contrast and target size need a laid-out page (the browser's own check has them). */
export async function violations(container: Element = document.body): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
