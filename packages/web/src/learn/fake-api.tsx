import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { render } from "@testing-library/react";
import { vi } from "vitest";
import type { ContestSummary, Home, Note, PlanTask, PlusOverview, ProblemList, Revision, Submission, TextLanguage, TrackView, VisualSummary } from "../practice/client.ts";
import { LearnApp } from "./LearnApp.tsx";
import type { LearnFeatureId } from "@parikshaa/core/browser";
import { ACCOUNT_ROUTES } from "./fixtures-account.ts";
import { BADGES_ROUTES } from "./fixtures-badges.ts";
import { COINS_ROUTES } from "./fixtures-coins.ts";
import { CONTESTS_ROUTES } from "./fixtures-contests.ts";
import { PLANNER_ROUTES } from "./fixtures-planner.ts";
import { PUBLIC_ROUTES } from "./fixtures-public.ts";
import { SOCIAL_ROUTES } from "./fixtures-social.ts";
import { SPACE_ROUTES } from "./fixtures-space.ts";
import { TOOLS_ROUTES } from "./fixtures-tools.ts";
import { AI_WORK_ROUTES } from "./fixtures-ai-work.ts";
import { PROOF_ROUTES } from "./fixtures-proof.ts";
import { LAUNCH_COURSE_ROUTES } from "./fixtures-courses.ts";
import { CATALOG, CATALOG_HG, COUNTS_BELOW, COURSE_DETAIL, HUB, PREDICT_ANSWER, PROBLEM_EXTRAS, PROBLEM_EXTRAS_HG, PROGRESS, SEARCH, SHEET, SOLUTIONS, TOPICS } from "./fixtures-tp1.ts";

/**
 * For Learn's tests: a fake of the practice site's API that answers and
 * records every request, a learner's day to answer with, and the app rendered
 * as main.tsx renders it (inside the app's query client).
 */

export const SITE = "demo";
export const SESSION = `parikshaa.practice.${SITE}.session`;

interface FakeAnswer {
  readonly status?: number;
  readonly body: unknown;
  readonly headers?: Readonly<Record<string, string>>;
}
export type Handler = (url: URL) => FakeAnswer | Promise<FakeAnswer>;
/** The host stopping a call to check the browser first. */
export const CHECK: FakeAnswer = { status: 403, body: null, headers: { "x-vercel-mitigated": "challenge" } };
export interface FakeApi {
  readonly routes: Record<string, Handler>;
  readonly calls: { method: string; path: string; auth: string | null; body?: unknown }[];
}

export const task = (id: string, title: string, kind: PlanTask["kind"], done = false, extra: Partial<PlanTask> = {}): PlanTask => ({
  id,
  day: "2026-10-27",
  sprint: 2,
  kind,
  title,
  estMinutes: 30,
  done,
  movedFrom: null,
  link: null,
  difficulty: null,
  ...extra,
});

export const TODAY: readonly PlanTask[] = [
  task("t1", "Stack: the LIFO idea", "learn", true, { link: { kind: "lesson", slug: "stack-lifo" }, estMinutes: 25 }),
  task("t2", "Pair with target sum", "practice", false, { link: { kind: "problem", slug: "pair-sum" }, difficulty: "medium" }),
  task("t3", "Valid brackets", "practice", false, { link: { kind: "problem", slug: "valid-brackets" }, difficulty: "easy", estMinutes: 35, movedFrom: "2026-10-26" }),
  task("t4", "Revise: two pointers", "revise", false, { estMinutes: 15 }),
  task("t5", "Update my resume", "custom", false, { estMinutes: 25 }),
];

export const HOME: Home = {
  name: "Aarav Sharma",
  today: "2026-10-27",
  streak: 12,
  longestStreak: 20,
  coins: 340,
  checkin: 1,
  dueCards: 6,
  focusMinutesToday: 25,
  potd: { day: "2026-10-27", slug: "koko", title: "Koko eating bananas", difficulty: "medium", solved: false, solvedThatDay: false },
  plan: {
    track: { slug: "dsa", title: "DSA for placements" },
    startedAt: "2026-09-20T05:00:00.000Z",
    finishOn: "2026-12-16",
    deadline: "2026-12-18",
    sprint: 2,
    sprints: [
      { sprint: 1, from: "2026-09-20", to: "2026-10-25", tasks: 30, done: 30 },
      { sprint: 2, from: "2026-10-26", to: "2026-11-01", tasks: 12, done: 3 },
    ],
    today: TODAY,
    moved: 1,
  },
  continue: null,
  solved: 41,
  frozenToday: false,
  freezesLeft: 1,
};

export const WRONG: Submission = { id: "s1", language: "cpp", answer: "", status: "wrong_answer", passed: 22, total: 30, timeMs: 12, memoryKb: 900, createdAt: "2026-10-27T10:00:00Z", inContest: false };

export const CONTESTS: readonly ContestSummary[] = [
  { slug: "weekly-12", title: "Weekly Round 12", startsAt: "2026-10-25T14:30:00Z", endsAt: "2026-10-25T16:00:00Z", problems: 3, state: "ended" },
  { slug: "weekly-14", title: "Weekly Round 14", startsAt: "2026-11-08T14:30:00Z", endsAt: "2026-11-08T16:00:00Z", problems: 3, state: "upcoming" },
  { slug: "weekly-13", title: "Weekly Round 13", startsAt: "2026-11-01T14:30:00Z", endsAt: "2026-11-01T16:00:00Z", problems: 3, state: "upcoming" },
];

/** Today's revision (K2-3): one card with the learner's note, one without. */
export const REVISION: Revision = {
  due: [
    {
      slug: "pair-sum",
      title: "Pair with target sum",
      difficulty: "medium",
      tags: ["two pointers", "arrays"],
      dueOn: "2026-10-27",
      lastReviewedAt: null,
      reps: 0,
      note: "Sort, then move **two pointers** inward.\n\n```cpp\nlong long sum = (long long)a[L] + a[R];\n```\n\n<img src=x onerror=alert(1)>",
      next: { again: 1, hard: 1, good: 3, easy: 7 },
    },
    { slug: "valid-brackets", title: "Valid brackets", difficulty: "easy", tags: ["stack"], dueOn: "2026-10-27", lastReviewedAt: "2026-10-21T10:00:00Z", reps: 2, note: null, next: { again: 1, hard: 6, good: 13, easy: 16 } },
  ],
  later: 0,
  upcoming: 4,
};

/** The learner's lists (K2-3): bookmarks first, then one of their own. */
export const LISTS: readonly ProblemList[] = [
  { name: "Bookmarks", solved: 1, problems: [{ slug: "koko", title: "Koko eating bananas", difficulty: "medium", solved: true }, { slug: "pair-sum", title: "Pair with target sum", difficulty: "medium", solved: false }] },
  { name: "Before Infosys OA", solved: 0, problems: [{ slug: "valid-brackets", title: "Valid brackets", difficulty: "easy", solved: false }] },
];

/** The learner's notes (K2-3), newest first: on a problem, a topic and a lesson. */
export const NOTES: readonly Note[] = [
  { kind: "problem", ref: "pair-sum", title: "Pair with target sum", body: "1. Sort first.\n2. Cast before adding: `(long long)a + b`.\n\n<script>alert(1)</script>", updatedAt: "2026-10-25T09:00:00Z" },
  { kind: "topic", ref: "overflow-checklist", title: "Overflow checklist", body: "Test with **2^30 + 2^30** before submitting.", updatedAt: "2026-10-20T09:00:00Z" },
  { kind: "lesson", ref: "stack-lifo", title: "Stack: the LIFO idea", body: "Last in, first out.", updatedAt: null },
];

/** A track (K2-4): a module done, one under way (a lesson, a problem tried), one locked behind Plus. */
export const DSA: TrackView = {
  slug: "dsa",
  title: "DSA for placements",
  description: "Sorting, searching and **graphs**.",
  items: 5,
  done: 2,
  modules: [
    {
      title: "Sorting",
      done: 2,
      items: [
        { kind: "lesson", slug: "stable-sorting", title: "Stable sorting", difficulty: null, estMinutes: 15, status: "done", locked: false },
        { kind: "problem", slug: "sort-colours", title: "Sort colours", difficulty: "easy", estMinutes: 20, status: "done", locked: false, languages: ["cpp"] },
      ],
    },
    {
      title: "Searching",
      done: 0,
      items: [
        { kind: "lesson", slug: "binary-search", title: "Searching a sorted array", difficulty: null, estMinutes: 20, status: null, locked: false },
        { kind: "problem", slug: "pair-sum", title: "Pair with target sum", difficulty: "medium", estMinutes: 30, status: "attempted", locked: false, languages: ["cpp"] },
      ],
    },
    { title: "Graphs", done: 0, items: [{ kind: "problem", slug: "bellman", title: "Shortest paths", difficulty: "hard", estMinutes: 40, status: null, locked: true, languages: ["cpp"] }] },
  ],
};

/** What the site has on (K2-6): the tutor with AI on (a paid plan), no Plus for sale, 100 free credits a month. */
export const PLUS: PlusOverview = { enabled: false, active: false, until: null, dsaUntil: null, trialDays: 0, freeModules: 1, monthlyCredits: 100, tutor: true, checkout: false, invoices: false, products: [], ai: "on" };

/** The launch (tracker row 142t): AI is "Coming soon in paid plan", everything else free. */
export const PLUS_SOON: PlusOverview = { ...PLUS, ai: "soon" };

/**
 * An answer in the reading language asked for (tracker row 142q), as the API gives it: without `?textLang` the base
 * and nothing more; with it, `textLanguage` (the one served) and `textLanguages` (the ones it has), and the Hinglish
 * laid over the base when it is asked for and there is one.
 */
export function inTextLang<T extends object>(url: URL, base: T, hinglish?: Partial<T>): T & { readonly textLanguage?: TextLanguage; readonly textLanguages?: readonly TextLanguage[] } {
  const asked = url.searchParams.get("textLang");
  if (asked === null) return base;
  const languages: readonly TextLanguage[] = hinglish === undefined ? ["en"] : ["en", "hi-Latn"];
  return asked === "hi-Latn" && hinglish !== undefined ? { ...base, ...hinglish, textLanguage: "hi-Latn", textLanguages: languages } : { ...base, textLanguage: "en", textLanguages: languages };
}

/**
 * A dry run as a problem's or lesson's view lists it (P25a), from its doc (a fixture of `@parikshaa/brand/dryrun-fixtures`
 * in the tests): its alt, size and frames; the hash names the doc.
 */
export function visualOf(
  key: string,
  doc: { readonly alt: VisualSummary["alt"]; readonly size: { readonly w: number; readonly h: number }; readonly frames: readonly unknown[] },
  extra: Partial<VisualSummary> = {},
): VisualSummary {
  return { key, kind: "dry-run", source: "trace", alt: doc.alt, size: { w: doc.size.w, h: doc.size.h }, frames: doc.frames.length, hash: `hash-${key}`, takenDown: false, ...extra };
}

/** A dry run's doc as its route answers it (`GET …/visuals/<key>`). */
export const visualDoc = (summary: VisualSummary, doc: unknown): Handler => () => ({ body: { key: summary.key, kind: summary.kind, source: summary.source, hash: summary.hash, doc } });

/** A route answering in the reading language asked for (`inTextLang`). */
export const bilingual =
  <T extends object>(base: T, hinglish?: Partial<T>): Handler =>
  (url) => ({ body: inTextLang(url, base, hinglish) });

/** A signed-in learner's day, answered by the fake API; each test changes what it needs. */
export function fakeApi(): FakeApi {
  const api: FakeApi = {
    calls: [],
    routes: {
      "GET /practice/demo": () => ({ body: { slug: "demo", title: "Demo Practice", welcome: "" } }),
      "GET /practice/demo/sign-in-options": () => ({ body: { google: false, requireVerified: false } }),
      "GET /practice/demo/me": () => ({ body: { id: "l1", name: "Aarav Sharma", email: "aarav@example.com", emailVerified: true } }),
      "GET /practice/demo/home": () => ({ body: HOME }),
      "GET /practice/demo/companies/targets": () => ({ body: { targets: [{ slug: "infosys", name: "Infosys", readiness: { solved: 31, of: 50, percent: 62 } }] } }),
      "GET /practice/demo/contests": () => ({ body: { contests: CONTESTS } }),
      "GET /practice/demo/proctored-contests": () => ({ body: { contests: [] } }),
      "GET /practice/demo/problems/pair-sum/submissions": () => ({ body: { submissions: [WRONG] } }),
      "GET /practice/demo/revise": () => ({ body: REVISION }),
      "GET /practice/demo/lists": () => ({ body: { lists: LISTS } }),
      "GET /practice/demo/notes": () => ({ body: { notes: NOTES } }),
      // Sahayak (K2-6): the tutor on, and the learner's credits.
      "GET /practice/demo/plus": () => ({ body: PLUS }),
      "GET /practice/demo/credits": () => ({ body: { balance: 85, history: [] } }),
      // Learn's announcement (0098): none, unless a test sets one.
      "GET /practice/demo/announcement": () => ({ body: { announcement: null } }),
      // TP1 (fixtures-tp1.ts): the catalog, a problem with every extra, search, counts below the floor, topics,
      // progress by subject, peer solutions. A test sets its own where it needs another answer.
      "GET /practice/demo/catalog": bilingual(CATALOG, CATALOG_HG),
      "GET /practice/demo/catalog/hubs/learn": bilingual(HUB),
      "GET /practice/demo/catalog/courses/track-cpp": bilingual(COURSE_DETAIL),
      "GET /practice/demo/catalog/sheets/dsa-cp": bilingual(SHEET),
      "GET /practice/demo/problems/two-sum": bilingual(PROBLEM_EXTRAS, PROBLEM_EXTRAS_HG),
      "POST /practice/demo/problems/two-sum/predict": () => ({ body: { correct: false, ...PREDICT_ANSWER } }),
      "PUT /practice/demo/problems/two-sum/reaction": () => ({ body: { up: 121, mine: 1 } }),
      "GET /practice/demo/problems/two-sum/solutions": () => ({ body: SOLUTIONS }),
      "POST /practice/demo/problems/two-sum/solutions": () => ({ status: 201, body: SOLUTIONS.solutions[0] }),
      "DELETE /practice/demo/problems/two-sum/solutions/share-000002": () => ({ status: 204, body: null }),
      "PUT /practice/demo/lessons/how-to-learn-coding/reaction": () => ({ body: { up: null, mine: -1 } }),
      "GET /practice/demo/search": (url) => {
        const q = (url.searchParams.get("q") ?? "").trim();
        return q === "" ? { status: 400, body: { error: "invalid_query" } } : { body: { ...SEARCH, q } };
      },
      "GET /practice/demo/counts": () => ({ body: COUNTS_BELOW }),
      "GET /practice/demo/topics": () => ({ body: { topics: TOPICS } }),
      "GET /practice/demo/progress": () => ({ body: PROGRESS }),
      // TP2 to TP8's lanes, each from its own file (docs/learn/launch/tp-all/SEAM.md).
      ...BADGES_ROUTES,
    ...COINS_ROUTES,
      ...SOCIAL_ROUTES,
      ...PLANNER_ROUTES,
      ...SPACE_ROUTES,
      ...ACCOUNT_ROUTES,
      ...CONTESTS_ROUTES,
      ...TOOLS_ROUTES,
      ...AI_WORK_ROUTES,
      ...PROOF_ROUTES,
      ...PUBLIC_ROUTES,
      // ---- TP1 L2a ----
      // Every launch course's page with its stages (fixtures-courses.ts), as a site with no catalog of its own serves
      // them: a lesson, a problem or an editorial read in a course (`?course=`) lays the course out from it.
      ...LAUNCH_COURSE_ROUTES,
      // ---- end L2a ----
      // ---- TP1 L2b ----
      // ---- end L2b ----
      // ---- TP1 L3 ----
      // ---- end L3 ----
      // ---- TP1 L4b ----
      // ---- end L4b ----
      // ---- TP1 L5a ----
      // ---- end L5a ----
      // ---- TP1 L5b ----
      // ---- end L5b ----
    },
  };
  vi.stubGlobal(
    "fetch",
    vi.fn(async (input: string, init: RequestInit = {}) => {
      const url = new URL(input, "http://localhost");
      const path = decodeURIComponent(url.pathname.replace(/^\/api/, ""));
      const method = init.method ?? "GET";
      const headers = (init.headers ?? {}) as Record<string, string>;
      api.calls.push({ method, path, auth: headers["authorization"] ?? null, ...(typeof init.body === "string" ? { body: JSON.parse(init.body) as unknown } : {}) });
      const handler = api.routes[`${method} ${path}`];
      const { status = 200, body, headers: more }: FakeAnswer = handler === undefined ? { status: 404, body: { error: "not_found" } } : await handler(url);
      // A 204 has no body (fetch refuses one), as the server sends it.
      return new Response(status === 204 ? null : JSON.stringify(body), { status, headers: { "content-type": "application/json", ...more } });
    }),
  );
  return api;
}

/**
 * Learn as main.tsx renders it: inside the app's query client (no retries, as there).
 * The screens' own tests run the full app (`launch: false`); launch mode's tests pass
 * `launch: true`, or `launch: "switch"` to let the switch and the address decide (launch.ts).
 */
export function renderLearn(site = SITE, { launch = false, features = [] }: { readonly launch?: boolean | "switch"; readonly features?: readonly LearnFeatureId[] } = {}) {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } });
  return render(
    <QueryClientProvider client={queryClient}>
      <LearnApp site={site} {...(launch === "switch" ? {} : { launch, features })} />
    </QueryClientProvider>,
  );
}
