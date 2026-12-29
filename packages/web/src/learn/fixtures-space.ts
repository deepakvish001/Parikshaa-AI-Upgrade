import type { ActivityDay } from "@parikshaa/core/browser";
import type { CompaniesPage, CompanyView, ExperienceItem, ExperiencesPage, ExperienceView, ListsPage, ListView, MyProfile, OpenProfile, PostsPage } from "./api-space.ts";
import type { Handler } from "./fake-api.tsx";

/** Lane D's answers in the tests' fake API (docs/learn/launch/tp-all/SEAM.md): `"GET /practice/demo/…"`. fake-api.tsx spreads them in. */

export const RECIPE = { id: "finish", title: "Tried, not solved", what: "Problems you have not passed yet.", rule: { status: "tried", levels: [], topics: [], company: null, window: "all", daysAgo: 0, order: "longest_ago", limit: 25 } } as const;
export const SPACE_LISTS: ListsPage = {
  intro: "Problems you put together.",
  lists: [
    { id: "b1", name: "Bookmarks", note: "", smart: false, problems: 2, quizzes: 1, solved: 1, at: "2026-10-20T10:00:00Z" },
    { id: "a1", name: "Acme test", note: "Sunday round", smart: false, problems: 0, quizzes: 0, solved: 0, at: "2026-10-21T10:00:00Z" },
    { id: "s1", name: "Left over", note: "", smart: true, problems: 1, quizzes: 0, solved: 0, at: "2026-10-22T10:00:00Z" },
  ],
  recipes: [RECIPE],
};
export const SPACE_LIST: ListView = {
  id: "b1",
  name: "Bookmarks",
  note: "",
  fixed: true,
  rule: null,
  problems: [
    { slug: "pair-sum", title: "Pair sum", difficulty: "easy", tags: ["arrays", "hashing"], status: "solved", lastAt: "2026-10-20T10:00:00Z" },
    { slug: "lru-cache", title: "LRU cache", difficulty: "medium", tags: ["design"], status: "new", lastAt: null },
  ],
  quizzes: [{ slug: "big-o", title: "Big O walk", difficulty: "easy", tags: ["theory"], status: "new", lastAt: null }],
  locked: 0,
};
const ACME: ExperienceItem = { id: "e-1", company: { slug: "acme", name: "Acme" }, role: "SDE intern", interviewed: "2026-09", verdict: "offer", rounds: ["Coding", "HR"], excerpt: "Two sum, then its follow-up", author: "Anonymous", votes: 4, mine: false, at: "2026-10-01T10:00:00Z" };
export const SPACE_COMPANIES: CompaniesPage = {
  title: "Prepare for a company",
  intro: "What each company was reported asking.",
  windows: ["30", "60", "90", "all"],
  first: "90",
  companies: [
    { slug: "beta", name: "Beta", region: "india", logo: null, target: false, experiences: 0, problems: { "30": 3, "60": 3, "90": 3, all: 3 } },
    { slug: "acme", name: "Acme", region: "global", logo: null, target: true, experiences: 2, problems: { "30": 0, "60": 2, "90": 5, all: 9 } },
  ],
};
export const SPACE_COMPANY: CompanyView = {
  slug: "acme",
  name: "Acme",
  about: "Makes things.",
  region: "global",
  logo: null,
  target: false,
  window: "90",
  windows: ["30", "60", "90", "all"],
  counts: { "30": 0, "60": 2, "90": 2, all: 9 },
  solved: 1,
  problems: SPACE_LIST.problems.map((p, i) => ({ ...p, times: 3 - i, lastAsked: "2026-09-01" })),
  locked: 0,
  levels: { easy: 1, medium: 1, hard: 0 },
  topics: [{ tag: "arrays", problems: 1 }],
  experiences: { total: 1, items: [ACME] },
};
export const SPACE_EXPERIENCES: ExperiencesPage = {
  title: "Interview experiences",
  intro: "Round by round.",
  rounds: ["Coding", "HR"],
  guide: ["Say what was asked."],
  companies: [{ slug: "acme", name: "Acme", n: 13 }],
  counts: { experiences: null, companies: null },
  total: 13,
  items: [ACME, { ...ACME, id: "e-2", role: "Analyst", verdict: "reject", votes: 0, author: "Ravi" }],
};
export const SPACE_EXPERIENCE: ExperienceView = {
  id: "e-1",
  company: ACME.company,
  role: ACME.role,
  interviewed: ACME.interviewed,
  verdict: ACME.verdict,
  rounds: ACME.rounds,
  author: ACME.author,
  votes: 4,
  mine: false,
  at: ACME.at,
  status: "published",
  tips: "Talk **aloud**.",
  voted: false,
  flagged: false,
  parts: [
    { kind: "Coding", asked: "Two sum, then its follow-up", problems: [{ slug: "pair-sum", title: "Pair sum", difficulty: "easy" }] },
    { kind: "HR", asked: "Why us?", problems: [] },
  ],
};
export const SPACE_POSTS: PostsPage = {
  intro: "What you wrote for others.",
  counts: { experience: 2, solution: 1, comment: 0, story: 0 },
  posts: [
    { kind: "experience", id: "e-9", title: "Acme, SDE intern", text: "Two sum", status: "pending", at: "2026-10-22T10:00:00Z", problem: null, anonymous: false },
    { kind: "experience", id: "e-1", title: "Beta, Analyst", text: "Joins", status: "published", at: "2026-10-01T10:00:00Z", problem: null, anonymous: true },
    { kind: "solution", id: "share-1", title: "Pair sum", text: "cpp", status: "published", at: "2026-09-01T10:00:00Z", problem: "pair-sum", anonymous: false },
  ],
};
const day = (at: string, over: Partial<ActivityDay>): ActivityDay => ({ day: at, problems: 0, quizzes: 0, lessons: 0, contests: 0, ...over });
export const SPACE_PROFILE: MyProfile = {
  name: "Aarav Sharma",
  joinedAt: "2026-03-01T10:00:00Z",
  intro: "What you did here.",
  today: "2026-10-27",
  sections: ["consistency", "badges", "projects", "progress", "topics", "skills", "work", "education", "coding", "social", "other"],
  body: { headline: "Third year, CSE", about: "", cover: "leaf", skills: ["C++"], projects: [], work: [{ place: "Acme", role: "Intern", from: "2026-05", to: null, what: "" }], education: [], coding: [{ label: "Judge", url: "https://judge.example.com/aarav" }], social: [], other: [], keptBack: [], listed: false },
  years: [2026, 2025],
  days: [day("2026-10-25", { problems: 2 }), day("2026-10-26", { problems: 1, contests: 1 }), day("2026-10-27", { lessons: 1 }), day("2026-02-03", { problems: 1 })],
  totals: { contributions: 6, activeDays: 4, bestRun: 14, currentRun: 12, contests: 1 },
  levels: { easy: { solved: 3, of: 40 }, medium: { solved: 1, of: 60 }, hard: { solved: 0, of: 20 } },
  topics: ["arrays", "graphs", "strings", "trees", "dp", "math", "greedy"].map((tag, i) => ({ tag, solved: i === 0 ? 4 : 0, of: 10 })),
  badges: [
    { id: "first-pass", title: "First pass", line: "Your first problem accepted", art: "tick", tone: "tick" },
    { id: "warm-start", title: "Warm start", line: "Three days in a row", art: "sprout", tone: "coin" },
  ],
  open: { allowed: false, on: false, under18: false, username: null, views: 0, closedByStaff: null, noticeOld: false },
};
export const SPACE_OPEN: OpenProfile = { ...SPACE_PROFILE, username: "aarav", sections: ["badges", "skills", "projects", "topics"], days: [], totals: null, levels: null };

export const SPACE_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/space/companies": () => ({ body: SPACE_COMPANIES }),
  "GET /practice/demo/space/companies/acme": (url) => ({ body: { ...SPACE_COMPANY, window: url.searchParams.get("window") ?? "90" } }),
  "GET /practice/demo/space/experiences": () => ({ body: SPACE_EXPERIENCES }),
  "GET /practice/demo/space/experiences/card": () => ({ body: { card: true, title: "Interview experiences", counts: { experiences: 120, companies: null }, latest: [{ id: "e-1", company: ACME.company, role: ACME.role, verdict: "offer", rounds: 2 }] } }),
  "GET /practice/demo/space/experiences/e-1": () => ({ body: SPACE_EXPERIENCE }),
  "GET /practice/demo/space/experiences/draft": () => ({ body: { body: null, updatedAt: null } }),
  "PUT /practice/demo/space/experiences/draft": () => ({ body: { updatedAt: "2026-10-27T10:00:00Z" } }),
  "GET /practice/demo/space/posts": () => ({ body: SPACE_POSTS }),
  "GET /practice/demo/space/profile": () => ({ body: SPACE_PROFILE }),
  "GET /practice/demo/space/profile/activity": (url) => {
    const year = Number(url.searchParams.get("year"));
    return { body: { year, days: year === 2025 ? [day("2025-03-01", { problems: 4 }), day("2025-03-02", { lessons: 1 })] : SPACE_PROFILE.days } };
  },
};
/** The lists' own page: its tests add these, since without them the older page shows (LearnLists.tsx says when). */
export const SPACE_LIST_ROUTES: Readonly<Record<string, Handler>> = {
  "GET /practice/demo/space/lists": () => ({ body: SPACE_LISTS }),
  "GET /practice/demo/space/lists/b1": () => ({ body: SPACE_LIST }),
};
