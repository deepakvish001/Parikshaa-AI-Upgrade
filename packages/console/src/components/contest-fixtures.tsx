import type { ReactNode } from "react";
import { render } from "@testing-library/react";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ToastProvider } from "@parikshaa/brand/ui";
import axe from "axe-core";
import { vi } from "vitest";
import { PROCTORING_PRESETS } from "@parikshaa/core/browser";
import type { ProctoringView, WhoAmI } from "../api.ts";
import type { CandidateRecord, CaseSummary, Contest, ContestApi, ContestSummary, IntegrityCase, LiveWall, Registrations, SimilarityPair, StaffBoard, StaffSubmissionDetail } from "../contest-api.ts";
import { canOf, type ContestCan } from "./ContestKit.tsx";

/**
 * What the contest pages' tests share (lane C4): one contest at each stage, the accounts of each role as /auth/me
 * gives them, a fake ContestApi whose every call is a spy, and the axe check the console's other tests use.
 */

/** The permissions each role has (api/src/staff-auth.ts GRANTS), for a person with two-step sign-in on. */
export const ROLE_PERMISSIONS = {
  owner: [
    "exam:read",
    "exam:write",
    "attempt:start",
    "attempt:read",
    "attempt:review",
    "attempt:grade",
    "attempt:void",
    "attempt:extend",
    "org:manage",
    "content:read",
    "content:edit",
    "content:publish",
    "contest:read",
    "contest:export",
    "contest:export_evidence",
    "integrity:decide",
  ],
  invigilator: ["exam:read", "attempt:start", "attempt:read", "attempt:extend", "contest:read"],
  reviewer: ["exam:read", "attempt:read", "attempt:review", "attempt:grade", "attempt:void", "content:read", "contest:read", "contest:export", "contest:export_evidence", "integrity:decide"],
  viewer: ["exam:read", "attempt:read", "attempt:review", "contest:read"],
  content_editor: ["content:read", "content:edit", "contest:read"],
  content_reviewer: ["content:read", "content:publish", "contest:read", "contest:export"],
} as const;
export type Role = keyof typeof ROLE_PERMISSIONS;

/** An account of a role; `oneStep` moves what needs two-step sign-in to waiting (§5.1). */
export function who(role: Role, options: { readonly oneStep?: boolean; readonly id?: string; readonly name?: string } = {}): WhoAmI {
  const twoStep = new Set(["content:publish", "contest:export", "contest:export_evidence", "integrity:decide"]);
  const all: readonly string[] = ROLE_PERMISSIONS[role];
  return {
    kind: "user",
    id: options.id ?? `u-${role}`,
    name: options.name ?? `Asha (${role})`,
    email: `${role}@acme.test`,
    role: role as WhoAmI["role"],
    organisation: { id: "acme", name: "Acme" },
    permissions: options.oneStep === true ? all.filter((p) => !twoStep.has(p)) : all,
    waitingOnTwoFactor: options.oneStep === true ? all.filter((p) => twoStep.has(p)) : [],
    twoStepOn: false,
    mustEnrol2fa: false,
  };
}

export const canFor = (role: Role, options: Parameters<typeof who>[1] = {}): ContestCan => canOf(who(role, options));

const START = "2027-01-10T04:30:00.000Z"; // 10:00 am IST
const END = "2027-01-10T06:30:00.000Z";

export function contest(overrides: Partial<Contest> = {}): Contest {
  return {
    id: "c1",
    examId: "e1",
    slug: "weekly-1",
    title: "Weekly Round 1",
    description: "",
    visibility: "listed",
    rated: true,
    registrationOpensAt: null,
    registrationClosesAt: null,
    lobbyMinutes: 30,
    startsAt: START,
    endsAt: END,
    lateEntryMinutes: 15,
    scoring: "icpc",
    penaltyMinutes: 20,
    wrongPenaltyPoints: 0,
    freezeMinutes: 30,
    results: "after_review",
    feedback: "first_failure",
    maxSubmitsPerProblem: 50,
    languages: ["cpp", "java", "python"],
    preset: "strict",
    proctoring: PROCTORING_PRESETS.strict,
    eligibility: { kind: "open" },
    capacity: null,
    adultsOnly: false,
    appealDays: 7,
    mediaKeepDays: 90,
    identityReviewTop: 100,
    state: "draft",
    lab: { networks: [], startTogether: false },
    pausedAt: null,
    lobbyOpensAt: "2027-01-10T04:00:00.000Z",
    problems: [
      { letter: "A", questionId: "q_aaaaaaaaaaaaaaaaaaaaaa", title: "Two Sum", sourceProblemId: "p1", sourceStamp: null, points: 100, groups: [], checkedAt: "2027-01-01T10:00:00.000Z", testCount: 24, hinglish: true, position: 0 },
      { letter: "B", questionId: "q_bbbbbbbbbbbbbbbbbbbbbb", title: "Grid Paths", sourceProblemId: "p2", sourceStamp: null, points: 100, groups: [], checkedAt: null, testCount: 40, hinglish: false, position: 1 },
    ],
    registrations: { registered: 312, checked: 280, entered: 0, withdrawn: 4, disqualified: 0 },
    checklist: [
      { item: "problems", ok: true, message: "Two problems" },
      { item: "start_ahead", ok: false, message: "The start must be at least 30 minutes away" },
    ],
    minReviewers: 3,
    createdBy: "Asha",
    createdAt: "2026-12-01T10:00:00.000Z",
    updatedAt: "2026-12-08T10:00:00.000Z",
    scheduledBy: null,
    scheduledAt: null,
    endedBy: null,
    endedAt: null,
    endReason: null,
    resultsPublishedBy: null,
    resultsPublishedAt: null,
    ...overrides,
  };
}

export const summary = (c: Contest, overrides: Partial<ContestSummary> = {}): ContestSummary => ({
  id: c.id,
  slug: c.slug,
  title: c.title,
  state: c.state,
  startsAt: c.startsAt,
  endsAt: c.endsAt,
  preset: c.preset,
  rated: c.rated,
  visibility: c.visibility,
  problems: c.problems.length,
  registered: c.registrations.registered,
  openCases: 0,
  pausedAt: c.pausedAt,
  ...overrides,
});

export const registrations: Registrations = {
  total: 2,
  page: 1,
  counts: { registered: 2, checked: 1, entered: 1, withdrawn: 0, disqualified: 0 },
  registrations: [
    {
      id: "r1",
      learnerId: "l1",
      learnerName: "Ravi Kumar",
      learnerEmail: "ravi@college.edu.in",
      displayName: "ravi_k",
      state: "registered",
      adultDeclared: true,
      birthYear: null,
      guardian: "none",
      eligibilityBasis: "open",
      registeredAt: "2026-12-20T10:00:00.000Z",
      withdrawnAt: null,
      checkedAt: "2027-01-09T10:00:00.000Z",
      checkResult: { ok: true },
      attemptId: "a1",
      attemptState: "in_progress",
      device: { state: "active", lastSeenAt: "2027-01-10T05:00:00.000Z" },
      ip: "203.0.113.7",
      disqualifiedBy: null,
      disqualifiedAt: null,
      disqualifiedReason: null,
    },
    {
      id: "r2",
      learnerId: "l2",
      learnerName: "Meena S",
      learnerEmail: "meena@college.edu.in",
      displayName: "meena",
      state: "registered",
      adultDeclared: false,
      birthYear: 2010,
      guardian: "given",
      eligibilityBasis: "open",
      registeredAt: "2026-12-21T10:00:00.000Z",
      withdrawnAt: null,
      checkedAt: null,
      checkResult: null,
      attemptId: null,
      attemptState: null,
      device: null,
      ip: null,
      disqualifiedBy: null,
      disqualifiedAt: null,
      disqualifiedReason: null,
    },
  ],
};

export const wall: LiveWall = {
  now: "2027-01-10T05:00:30.000Z",
  state: "live",
  pausedAt: null,
  endsAt: END,
  stats: { live: 2, submissionsPerSecond: 1.5, judgeQueue: 3, judgeP95Ms: 2100, errors: 0, openFlags: 1 },
  total: 2,
  page: 1,
  tiles: [
    {
      attemptId: "a1",
      registrationId: "r1",
      displayName: "ravi_k",
      learnerName: "Ravi Kumar",
      status: "away",
      lastSeenAt: "2027-01-10T05:00:00.000Z",
      device: { visible: false, fullscreen: false },
      latest: { snapshot: { id: "m1", takenAt: "2027-01-10T05:00:00.000Z" }, screen: { id: "m2", takenAt: "2027-01-10T05:00:00.000Z" } },
      counts: { no_face: 2, tab_hidden: 5, camera_on: 1 },
      letter: "B",
      solved: 1,
      score: null,
      unackedWarnings: 1,
      paused: false,
      openCases: 1,
      attention: true,
    },
    {
      attemptId: "a2",
      registrationId: "r3",
      displayName: "priya",
      learnerName: "Priya N",
      status: "online",
      lastSeenAt: "2027-01-10T05:00:25.000Z",
      device: null,
      latest: {},
      counts: {},
      letter: "A",
      solved: 2,
      score: null,
      unackedWarnings: 0,
      paused: false,
      openCases: 0,
      attention: false,
    },
  ],
};

export function candidate(overrides: Partial<CandidateRecord> = {}): CandidateRecord {
  return {
    attempt: { id: "a1", state: "in_progress", startedAt: "2027-01-10T04:30:00.000Z", expiresAt: END, submittedAt: null },
    registration: registrations.registrations[0]!,
    identity: { accountName: "Ravi Kumar", selfie: { id: "s1", takenAt: "2027-01-10T04:10:00.000Z" }, id: { id: "s2", takenAt: "2027-01-10T04:11:00.000Z" }, decision: "pending" },
    media: [
      { id: "m1", kind: "snapshot", takenAt: "2027-01-10T05:00:00.000Z", trigger: "interval", bytes: 20_000 },
      { id: "m2", kind: "screen", takenAt: "2027-01-10T05:00:00.000Z", trigger: "event:blur", bytes: 90_000 },
    ],
    events: [
      { id: "e1", kind: "tab_hidden", at: "2027-01-10T04:50:00.000Z", source: "page", detail: { awayMs: 4000 } },
      { id: "e2", kind: "no_face", at: "2027-01-10T04:55:00.000Z", source: "page", detail: null },
      { id: "e3", kind: "network_changed", at: "2027-01-10T04:56:00.000Z", source: "server", detail: null },
    ],
    counts: { tab_hidden: 5, no_face: 2 },
    submissions: [
      { id: "s-1", seq: 7, letter: "A", at: "2027-01-10T04:45:00.000Z", language: "cpp", verdict: "wrong_answer", passed: 3, total: 24, score: null, afterEnd: false, voidedAt: null },
      { id: "s-2", seq: 9, letter: "A", at: "2027-01-10T04:52:00.000Z", language: "cpp", verdict: "accepted", passed: 24, total: 24, score: null, afterEnd: false, voidedAt: null },
    ],
    devices: [{ state: "active", firstSeenAt: "2027-01-10T04:00:00.000Z", lastSeenAt: "2027-01-10T05:00:00.000Z", ipHmac: "a1b2c3", uaHash: "d4e5f6", switches: 1, status: null }],
    origins: [{ ip: "203.0.113.7", userAgent: "Chrome 131 on Windows", firstSeenAt: "2027-01-10T04:00:00.000Z" }],
    eye: null,
    warnings: [{ id: "w1", attemptId: "a1", preset: "eyes", message: "Please keep your eyes on your own screen.", sentBy: "Inv", sentAt: "2027-01-10T04:58:00.000Z", ackedAt: null }],
    pauses: [],
    clarifications: [],
    ...overrides,
  };
}

export const submission: StaffSubmissionDetail = {
  id: "s-2",
  seq: 9,
  attemptId: "a1",
  displayName: "ravi_k",
  letter: "A",
  questionId: "q_aaaaaaaaaaaaaaaaaaaaaa",
  at: "2027-01-10T04:52:00.000Z",
  language: "cpp",
  codeSha256: "a".repeat(64),
  verdict: "accepted",
  passed: 24,
  total: 24,
  score: null,
  verdicts: "A".repeat(24),
  timesMs: Array.from({ length: 24 }, () => 12),
  maxTimeMs: 40,
  maxMemoryKb: 4096,
  firstFailed: null,
  stoppedEarly: false,
  runnerMs: 500,
  afterEnd: false,
  judgedAt: "2027-01-10T04:52:02.000Z",
  voidedAt: null,
  voidedBy: null,
  voidReason: null,
  source: "#include <bits/stdc++.h>\nint main() {\n  int n; std::cin >> n;\n  for (int i = 0; i < n; i++) { std::cout << i * 2 << '\\n'; }\n}\n",
  cases: [
    { number: 1, visible: true, status: "passed", timeMs: 3, memoryKb: 1024 },
    { number: 2, visible: false, status: "passed", timeMs: 12, memoryKb: 2048 },
  ],
};

export const board: StaffBoard = {
  scoring: "icpc",
  rated: true,
  version: "v1",
  problems: [
    { letter: "A", points: 100 },
    { letter: "B", points: 100 },
  ],
  total: 3,
  page: 1,
  rows: [
    {
      rank: 1,
      attemptId: "a2",
      displayName: "priya",
      learnerName: "Priya N",
      learnerEmail: "priya@x.test",
      solved: 2,
      penalty: 71,
      score: null,
      lastSolveMinute: 40,
      cells: [
        { letter: "A", solved: true, minute: 11, wrong: 0, pending: 0, frozen: 0, score: null, first: true },
        { letter: "B", solved: true, minute: 40, wrong: 1, pending: 0, frozen: 0, score: null, first: false },
      ],
      setAside: null,
      setAsideReason: null,
      afterEnd: 0,
    },
    {
      rank: 2,
      attemptId: "a1",
      displayName: "ravi_k",
      learnerName: "Ravi Kumar",
      learnerEmail: "ravi@college.edu.in",
      solved: 1,
      penalty: 42,
      score: null,
      lastSolveMinute: 22,
      cells: [
        { letter: "A", solved: true, minute: 22, wrong: 1, pending: 0, frozen: 0, score: null, first: false },
        { letter: "B", solved: false, minute: null, wrong: 3, pending: 0, frozen: 0, score: null, first: false },
      ],
      setAside: null,
      setAsideReason: null,
      afterEnd: 1,
    },
    {
      rank: null,
      attemptId: "a9",
      displayName: "alt_account",
      learnerName: "Someone",
      learnerEmail: "alt@x.test",
      solved: 2,
      penalty: 30,
      score: null,
      lastSolveMinute: 20,
      cells: [],
      setAside: "disqualified",
      setAsideReason: "Two accounts",
      afterEnd: 0,
    },
  ],
};

export const pair: SimilarityPair = {
  letter: "A",
  a: { submissionId: "s-2", attemptId: "a1", displayName: "ravi_k", language: "cpp", verdict: "accepted", at: "2027-01-10T04:52:00.000Z", afterEnd: false },
  b: { submissionId: "s-5", attemptId: "a2", displayName: "priya", language: "cpp", verdict: "accepted", at: "2027-01-10T04:41:00.000Z", afterEnd: false },
  similarity: 0.86,
  shared: 31,
  kind: "copy",
  decision: "pending",
  decidedBy: null,
  decidedAt: null,
  reason: null,
  foundAt: "2027-01-10T07:00:00.000Z",
};

export const caseSummary: CaseSummary = {
  id: "k1",
  contestId: "c1",
  attemptId: "a1",
  displayName: "ravi_k",
  kind: "no_face",
  round: 1,
  severity: "high",
  origin: "rule",
  summary: "No face seen for 6 minutes in all",
  state: "open",
  openedAt: "2027-01-10T06:35:00.000Z",
  decidedAt: null,
  countersignedAt: null,
  appealDeadline: null,
  notifiedAt: null,
  notifyTries: 0,
  finalAt: null,
};

export function integrityCase(overrides: Partial<IntegrityCase> = {}): IntegrityCase {
  return {
    ...caseSummary,
    examId: "e1",
    learnerId: "l1",
    rule: "no_face.high",
    evidence: [
      { type: "event", id: "e2", at: "2027-01-10T04:55:00.000Z" },
      { type: "media", id: "m1", at: "2027-01-10T05:00:00.000Z" },
    ],
    evidenceUntil: "2027-07-09T06:30:00.000Z",
    history: [],
    openedBy: null,
    decidedBy: null,
    decisionReason: null,
    countersignedBy: null,
    appeal: null,
    minReviewers: 3,
    singleReview: false,
    ...overrides,
  };
}

type Api = { readonly [K in keyof ContestApi]: ReturnType<typeof vi.fn> };

/** A ContestApi whose every call is a spy answering from the fixtures; a test overrides what it needs. */
export function fakeApi(overrides: Partial<Record<keyof ContestApi, (...args: never[]) => unknown>> = {}): ContestApi & Api {
  const c = contest();
  const base: Record<string, (...args: never[]) => unknown> = {
    list: async () => [summary(c)],
    create: async () => c,
    get: async () => c,
    update: async () => c,
    addProblems: async () => c,
    setProblem: async () => c,
    removeProblem: async () => undefined,
    startPin: async () => ({ pin: "482913", required: true }),
    mcqs: async () => ({ mcqs: [], locked: false }),
    checkProblem: async () => ({ compiled: true, compileOutput: null, verdict: "accepted", passed: 2, total: 2, cases: [], checkedAt: "2027-01-01T00:00:00.000Z" }),
    rejudge: async () => ({ queued: 3 }),
    schedule: async () => ({ ...c, state: "scheduled" }),
    unschedule: async () => c,
    sendInvites: async () => ({ sent: 0, failed: 0, mailer: true, queued: 0 }),
    cancel: async () => ({ ...c, state: "cancelled" }),
    postpone: async () => c,
    registrations: async () => registrations,
    disqualify: async () => undefined,
    letGuardianBeAsked: async () => undefined,
    live: async () => wall,
    announce: async () => ({ id: "n1", message: "x", authorName: "Inv", at: wall.now }),
    warn: async () => candidate().warnings[0],
    pause: async () => ({ ...c, state: "live", pausedAt: wall.now }),
    resume: async () => ({ ...c, state: "live" }),
    pauseAttempt: async () => undefined,
    resumeAttempt: async () => undefined,
    extend: async () => ({ ...c, state: "live" }),
    extendAttempt: async () => ({ expiresAt: END }),
    reopen: async () => ({ expiresAt: END }),
    end: async () => ({ ...c, state: "ended" }),
    voidAttempt: async () => undefined,
    candidate: async () => candidate(),
    clarifications: async () => [],
    answer: async () => undefined,
    board: async () => board,
    submissions: async () => [],
    submission: async () => submission,
    voidSubmission: async () => undefined,
    judge: async () => ({ concurrency: 4, running: 2, waiting: { contest: 3 }, served: { contest: 40 }, refused: 0, pending: 3, oldestPendingAt: null, submissionsPerSecond: 1.5, verdictP95Ms: 2100 }),
    publishResults: async () => ({ ...c, state: "published" }),
    similarity: async () => [pair],
    runSimilarity: async () => ({ pairs: 1, added: 0 }),
    decidePair: async () => undefined,
    cases: async () => [caseSummary],
    openCase: async () => integrityCase(),
    case: async () => integrityCase(),
    decide: async () => integrityCase({ state: "confirmed" }),
    countersign: async () => integrityCase({ state: "confirmed" }),
    decideAppeal: async () => integrityCase({ state: "upheld" }),
    reviewers: async () => ({ minReviewers: 3, eligible: 3 }),
    setReviewers: async (n: never) => ({ minReviewers: n, eligible: 3 }),
    file: async () => new Blob(["x"]),
    candidateReport: async () => new Blob(["%PDF"]),
    requestExport: async () => ({}),
    checksAllowed: async () => ({ on: false, codeQuestions: false }),
    exports: async () => [],
    exportJob: async () => ({}),
    exportLink: async () => ({ url: "/x", expiresAt: wall.now }),
    deleteExport: async () => undefined,
  };
  const all = { ...base, ...overrides };
  return Object.fromEntries(Object.entries(all).map(([k, f]) => [k, vi.fn(f)])) as unknown as ContestApi & Api;
}

/** The identity part of an attempt's proctoring record (GET /attempts/:id/proctoring), photos taken; `review` once decided. */
export function proctoringView(review: { readonly outcome: "verified" | "rejected"; readonly reason: string } | null = null, asked = true): ProctoringView {
  return {
    policy: { identity: asked, snapshotEverySeconds: 60, browserEvents: true },
    identity: {
      selfie: asked ? { id: "s1", kind: "selfie", takenAt: "2027-01-10T04:10:00.000Z", sha256: "aa" } : null,
      id: asked ? { id: "s2", kind: "id", takenAt: "2027-01-10T04:11:00.000Z", sha256: "bb" } : null,
      capturedAt: asked ? Date.parse("2027-01-10T04:11:00.000Z") : null,
      review: review === null ? null : { ...review, decidedBy: "Asha (owner)", at: Date.parse("2027-01-10T07:00:00.000Z") },
      matchesLedger: true,
    },
    snapshots: [],
    events: [],
  };
}

/** A ConsoleClient as the contest pages use it beyond ContestApi: photos, identity, playback, the practice bank. */
export function fakeClient(overrides: Record<string, (...args: never[]) => unknown> = {}) {
  const base: Record<string, (...args: never[]) => unknown> = {
    photoUrl: async () => "blob:photo",
    proctoring: async () => ({ policy: null, identity: { selfie: null, id: null, capturedAt: null, review: null, matchesLedger: true }, snapshots: [], events: [] }),
    playback: async () => [],
    practiceProblems: async () => [],
    practiceContests: async () => [],
    classes: async () => [],
    me: async () => who("owner"),
  };
  return Object.fromEntries(Object.entries({ ...base, ...overrides }).map(([k, f]) => [k, vi.fn(f)])) as never;
}

export function renderWith(ui: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <ToastProvider>{ui}</ToastProvider>
    </QueryClientProvider>,
  );
}

/** axe's WCAG A and AA rules; the two that need a laid-out page are left to the browser checks (kit.test.tsx). */
export async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
