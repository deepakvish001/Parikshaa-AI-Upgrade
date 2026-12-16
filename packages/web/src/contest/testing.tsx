import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { configure, render } from "@testing-library/react";
import axe from "axe-core";
import type { ReactNode } from "react";
import { vi } from "vitest";
import { PROCTORING_PRESETS, type CandidateQuestion } from "@parikshaa/core/browser";
import type { AttemptProblem, BoardRow, ContestAttempt, ContestBrief, ContestCard, ContestNotice, ContestResult, PublicBoard } from "./client.ts";
import { ContestApp } from "./ContestApp.tsx";

/**
 * For the contest pages' tests (lane C3): a fake of the contest's API that answers and records every request, the
 * contest's data to answer with, the page width (the panes and the desktop-only blocks follow `matchMedia`), axe, and
 * the app rendered as PracticeRoot renders it, inside a query client without retries.
 */

/**
 * These tests walk whole pages (the lobby's steps, the workspace with its editor, axe over each): seconds apiece on an
 * idle machine, several times that when the full suite shares the machine. Waiting longer changes nothing when they
 * pass; it only keeps a busy machine from failing them. Every file that imports this module gets it (vitest isolates
 * files).
 */
vi.setConfig({ testTimeout: 30_000 });
configure({ asyncUtilTimeout: 5_000 });

export const SITE = "demo";
export const SESSION_KEY = `parikshaa.practice.${SITE}.session`;
export const SLUG = "weekly-13";
/** "Now" in these tests: a Sunday evening in IST, an hour before the contest. */
export const NOW = Date.parse("2026-12-13T13:30:00.000Z");
/**
 * The day the brief's tests were written, four days before the contest: a page that counts down in days, a lobby still
 * to open. A test that reads the countdown sets the page's clock here ({@link useTestClock}), so it does not depend on
 * the day the suite runs (these failed once 13 Dec 2026 had passed).
 */
export const WRITTEN = NOW - 4 * 86_400_000;

/** The page's `Date` starts at `start` and runs on in real time; timers stay real (userEvent and the queries use them). */
export function useTestClock(start: number = WRITTEN): void {
  vi.useFakeTimers({ now: start, toFake: ["Date"], shouldAdvanceTime: true });
}

export type Handler = (url: URL, body: unknown, headers: Record<string, string>) => { status?: number; body?: unknown } | Promise<{ status?: number; body?: unknown }>;
export interface FakeApi {
  readonly routes: Record<string, Handler>;
  readonly calls: { method: string; path: string; auth: string | null; device: string | null; body?: unknown }[];
}

export function fakeApi(routes: Record<string, Handler> = {}): FakeApi {
  const api: FakeApi = {
    calls: [],
    routes: {
      [`GET /practice/${SITE}/sign-in-options`]: () => ({ body: { google: true, requireVerified: true } }),
      [`GET /practice/${SITE}/me`]: () => ({ body: { id: "l1", name: "Asha Kumari", email: "asha@example.com", emailVerified: true } }),
      ...routes,
    },
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const url = new URL(input, "http://localhost");
      const path = decodeURIComponent(url.pathname.replace(/^\/api/, ""));
      const method = init.method ?? "GET";
      const headers = (init.headers ?? {}) as Record<string, string>;
      const body = typeof init.body === "string" ? (JSON.parse(init.body) as unknown) : init.body;
      api.calls.push({ method, path, auth: headers["authorization"] ?? null, device: headers["x-parikshaa-device"] ?? null, ...(body === undefined ? {} : { body }) });
      const handler = api.routes[`${method} ${path}`];
      const answer = handler === undefined ? { status: 404, body: { error: "not_found" } } : await handler(url, body, headers);
      const status = answer.status ?? 200;
      return new Response(status === 204 ? null : JSON.stringify(answer.body ?? {}), { status, headers: { "content-type": "application/json" } });
    }),
  );
  return api;
}

/** Every media query answered as at this width: `(max-width: N px)` and `(min-width: N px)`. */
export function setWidth(px: number): void {
  Object.defineProperty(window, "innerWidth", { configurable: true, value: px });
  window.matchMedia = vi.fn((query: string) => {
    const max = /max-width:\s*(\d+)px/.exec(query);
    const min = /min-width:\s*(\d+)px/.exec(query);
    const matches = (max === null || px <= Number(max[1])) && (min === null || px >= Number(min[1])) && (max !== null || min !== null);
    return { matches, media: query, onchange: null, addEventListener: () => undefined, removeEventListener: () => undefined, addListener: () => undefined, removeListener: () => undefined, dispatchEvent: () => false };
  }) as unknown as typeof window.matchMedia;
}

export async function violations(container: Element): Promise<string[]> {
  const result = await axe.run(container, {
    runOnly: { type: "tag", values: ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"] },
    rules: { "color-contrast": { enabled: false }, "target-size": { enabled: false } },
    resultTypes: ["violations"],
  });
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

export const at = (path: string) => window.history.replaceState(null, "", `/practice/${SITE}/${path}`);

export function wrap(children: ReactNode) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } });
  return <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>;
}

export function renderApp() {
  return render(wrap(<ContestApp site={SITE} />));
}

const iso = (ms: number) => new Date(ms).toISOString();

export const STARTS = NOW + 60 * 60_000;
export const ENDS = STARTS + 90 * 60_000;

export const CARD: ContestCard = {
  slug: SLUG,
  title: "Weekly Round 13",
  state: "scheduled",
  startsAt: iso(STARTS),
  endsAt: iso(ENDS),
  problems: 4,
  registered: 4210,
  preset: "strict",
  rated: true,
  eligibilityKind: "open",
  mine: null,
};

export const NOTICE: ContestNotice = {
  version: 2,
  hash: "a".repeat(64),
  controllerName: "Parikshaa",
  purpose: "To run a fair contest and review anything that looks wrong.",
  retentionDays: 90,
  grievance: { name: "Grievance officer", email: "privacy@example.com" },
  collected: ["Your name and email."],
  rights: ["See what is held about you."],
  translations: { hi: { collected: ["आपका नाम और ईमेल।"], rights: ["आपके बारे में रखी जानकारी देखें।"] } },
  contest: {
    lines: ["Your whole screen, shared for the whole contest."],
    automatic: [],
    hi: { lines: ["पूरी प्रतियोगिता के दौरान आपकी पूरी स्क्रीन साझा होगी।"], automatic: [] },
  },
};

export function brief(extra: Partial<ContestBrief> = {}): ContestBrief {
  return {
    slug: SLUG,
    title: "Weekly Round 13",
    description: "Four problems, ninety minutes.",
    state: "scheduled",
    startsAt: iso(STARTS),
    endsAt: iso(ENDS),
    lobbyOpensAt: iso(STARTS - 30 * 60_000),
    lateEntryUntil: iso(STARTS + 15 * 60_000),
    registrationOpensAt: null,
    registrationClosesAt: iso(STARTS),
    scoring: "icpc",
    penaltyMinutes: 20,
    wrongPenaltyPoints: 0,
    freezeMinutes: 30,
    results: "after_review",
    feedback: "first_failure",
    maxSubmitsPerProblem: 50,
    languages: ["cpp", "python"],
    rated: true,
    preset: "strict",
    proctoring: PROCTORING_PRESETS.strict,
    problems: ["A", "B", "C", "D"].map((letter, i) => ({ letter, points: 100 * (i + 1), title: null })),
    rules: ["ICPC scoring: 20 penalty minutes for each wrong try on a problem you solve.", "Sahayak is off from start to end."],
    rulesVersion: "b".repeat(64),
    signals: [
      { key: "camera", label: "Your camera, with a photo every minute" },
      { key: "screen", label: "Your whole screen, with a picture every two minutes" },
      { key: "fullscreen", label: "Full screen, and each time you leave it" },
    ],
    notice: NOTICE,
    eligibility: { kind: "open", eligible: true },
    adultsOnly: false,
    capacity: null,
    registered: 4210,
    registrationOpen: true,
    registration: null,
    ...extra,
  };
}

export const REGISTERED = {
  id: "r1",
  state: "registered" as const,
  displayName: "Asha K",
  adultDeclared: true,
  birthYear: null,
  registeredAt: iso(NOW - 86_400_000),
  withdrawnAt: null,
  checkedAt: null,
  checkOk: null,
  entered: false,
  guardian: null,
};

export function problem(letter: string, extra: Partial<AttemptProblem> = {}): AttemptProblem {
  return {
    letter,
    points: 100,
    groups: [],
    submitsLeft: 50,
    hinglish: { stem: `Pair dhoondho ${letter}\n\nDo positions batao jinka jod **target** ho.`, inputFormat: "Pehli line me `n`.", outputFormat: null, constraints: null, sampleExplanations: ["4 + 6 = 10"] },
    question: {
      id: `q_${letter.repeat(22)}`,
      kind: "code",
      stem: `Pair with target sum ${letter}\n\nFind two positions whose values add up to **target**.`,
      maxScore: 100,
      translations: {},
      images: [],
      passage: null,
      language: "python",
      languages: ["python", "cpp"],
      starter: "# read input\n",
      starters: { python: "# read input\n", cpp: "int main() {}\n" },
      function: null,
      inputFormat: "The first line holds `n`.",
      outputFormat: "Two positions, or -1.",
      constraints: "2 ≤ n ≤ 2 · 10⁵",
      aiAssist: false,
      limits: { timeMs: 1000, memoryMb: 256 },
      samples: [{ input: "6\n1 3 4 6 8 11\n10\n", output: "2 3\n", explanation: "4 + 6 = 10" }],
    } as unknown as CandidateQuestion,
    ...extra,
  };
}

export function attempt(extra: Partial<ContestAttempt> = {}): ContestAttempt {
  return {
    attemptId: "at1",
    state: "in_progress",
    contest: { slug: SLUG, title: "Weekly Round 13", scoring: "icpc", feedback: "first_failure", results: "after_review", freezeMinutes: 30, penaltyMinutes: 20, maxSubmitsPerProblem: 50, languages: ["cpp", "python"], rated: true },
    now: iso(Date.now()),
    revealAt: iso(Date.now() - 60_000),
    endsAt: iso(Date.now() + 90 * 60_000),
    started: true,
    paused: false,
    frozen: false,
    problems: [problem("A"), problem("B")],
    standing: null,
    warnings: [],
    eye: null,
    policy: PROCTORING_PRESETS.strict,
    identityCaptured: true,
    ...extra,
  };
}

export const row = (rank: number, name: string, me = false, extra: Partial<BoardRow> = {}): BoardRow => ({
  rank,
  displayName: name,
  solved: 2,
  penalty: 51,
  score: null,
  me,
  cells: [
    { letter: "A", solved: true, minute: 9, wrong: 0, pending: 0, frozen: 0, score: null, first: rank === 1 },
    { letter: "B", solved: true, minute: 31, wrong: 2, pending: 0, frozen: 0, score: null, first: false },
  ],
  ...extra,
});

export function board(extra: Partial<PublicBoard> = {}): PublicBoard {
  return {
    scoring: "icpc",
    rated: true,
    frozen: false,
    frozenAt: null,
    version: "7",
    problems: [
      { letter: "A", points: 100 },
      { letter: "B", points: 100 },
    ],
    rows: [row(1, "Ishita R"), row(2, "Kabir S")],
    mine: row(640, "Asha K", true, { solved: 1 }),
    total: 3980,
    page: 1,
    ...extra,
  };
}

export function result(extra: Partial<ContestResult> = {}): ContestResult {
  return {
    slug: SLUG,
    title: "Weekly Round 13",
    state: "reviewing",
    rated: true,
    provisional: true,
    rank: 512,
    of: 3980,
    solved: 3,
    penalty: 112,
    score: null,
    problems: [
      { letter: "A", title: "Balanced split", points: 100, solved: true, minute: 9, wrong: 0, score: null, editorial: "balanced-split" },
      { letter: "B", title: "Pair with target sum", points: 100, solved: false, minute: null, wrong: 3, score: null, editorial: null },
    ],
    inReview: 1,
    integrity: [],
    ...extra,
  };
}
