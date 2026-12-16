import type { CatalogIndex, CatalogStats, CourseCard, CourseDetail, HubView, SearchResults, SheetCard, SheetItem, SheetView } from "@parikshaa/core/browser";
import type { PeerSolutionPage, PopularTopic, Problem, Progress, PublicCounts } from "../practice/client.ts";

/**
 * TP1's fixtures (docs/learn/launch/tp1/TP1-PLAN.md §3 S0b): what the fake API (fake-api.tsx) answers for every TP1
 * route by default, so each lane builds its screens against the final shapes before its backend is real. English
 * with a Hinglish overlay where the content has one (`bilingual`); never a made-up count shown as real: the counts
 * come in a pair, above and below the floor.
 *
 * Tests only: imported by fake-api.tsx, never by a screen.
 */

const stats = (s: Partial<CatalogStats> = {}): CatalogStats => ({ sections: 13, modules: 2, lessons: 4, problems: 6, quizzes: 3, minutes: 300, ...s });

const card = {
  group: "track",
  codeLang: "cpp",
  tone: "pen",
  motif: "grid",
  badge: null,
  track: "dsa-cp",
  progress: { done: 3, total: 10 },
  live: true,
  textLanguage: "en",
  textLanguages: ["en", "hi-Latn"],
  pinnable: true,
} as const;

export const COURSE_TRACK_CPP: CourseCard = {
  ...card,
  kind: "course",
  slug: "track-cpp",
  title: "C++, DSA and CP",
  subtitle: "All 13 stages in C++: from your first program to interviews, contests and ICPC.",
  label: "C++ · DSA · CP",
  stats: stats(),
  from: "S0",
  to: "S12",
  default: true,
};

export const COURSE_CPP: CourseCard = {
  ...card,
  kind: "course",
  slug: "cpp",
  group: "lang",
  tone: "coin",
  title: "C++ from zero",
  subtitle: "From your first program to STL, complexity and a first contest, with C++ code only.",
  label: "C++",
  stats: stats({ sections: 4, modules: 1, lessons: 2, problems: 3, quizzes: 1, minutes: 120 }),
  progress: { done: 3, total: 5 },
  from: "S0",
  to: "S3",
  default: false,
};

/** A course with nothing published yet: not listed by Learn. */
export const COURSE_DSA_CPP: CourseCard = {
  ...card,
  kind: "course",
  slug: "dsa-cpp",
  group: "dsa",
  tone: "teal",
  title: "DSA in C++",
  subtitle: "Array techniques to trees, graphs, DP and interview rounds, in C++.",
  label: "DSA · C++",
  stats: stats({ sections: 5, modules: 0, lessons: 0, problems: 0, quizzes: 0, minutes: 0 }),
  progress: { done: 0, total: 0 },
  live: false,
  from: "S4",
  to: "S8",
  default: false,
};

export const SHEET_CARD: SheetCard = {
  ...card,
  kind: "sheet",
  slug: "dsa-cp",
  group: "sheet",
  codeLang: null,
  tone: "teal",
  motif: "lines",
  title: "DSA and CP sheet",
  subtitle: "Every published lesson and problem of the course, module by module.",
  label: "Sheet",
  stats: stats({ sections: 2, modules: 4, lessons: 2, problems: 6, quizzes: 1, minutes: 260 }),
  progress: { done: 3, total: 8 },
};

export const CATALOG: CatalogIndex = {
  hubs: [{ slug: "learn", title: "Courses", subtitle: "Pick a path: a language first, then DSA, then competitive programming.", roadmaps: [{ slug: "dsa-cp", title: "DSA and CP" }] }],
  courses: [COURSE_TRACK_CPP, COURSE_CPP, COURSE_DSA_CPP],
  sheets: [SHEET_CARD],
  default: "track-cpp",
};

/** The catalog's Hinglish (`bilingual(CATALOG, CATALOG_HG)`). */
export const CATALOG_HG: Partial<CatalogIndex> = {
  hubs: [{ ...CATALOG.hubs[0]!, subtitle: "Raasta chuno: pehle ek bhasha, phir DSA, phir competitive programming.", roadmaps: [{ slug: "dsa-cp", title: "DSA aur CP" }] }],
  courses: [
    { ...COURSE_TRACK_CPP, title: "C++, DSA aur CP", textLanguage: "hi-Latn" },
    { ...COURSE_CPP, title: "C++ shuru se", textLanguage: "hi-Latn" },
    { ...COURSE_DSA_CPP, title: "DSA, C++ me", textLanguage: "hi-Latn" },
  ],
};

export const HUB: HubView = {
  hub: { slug: "learn", title: "Courses", subtitle: CATALOG.hubs[0]!.subtitle, textLanguage: "en" },
  roadmaps: [{ slug: "dsa-cp", title: "DSA and CP" }],
  roadmap: {
    slug: "dsa-cp",
    title: "DSA and CP",
    subtitle: "From your first program to interviews, contests and ICPC.",
    steps: [
      { id: "step-dsa-cp-1", title: "Start with a language", subtitle: "C++ or Java from zero.", optional: false, badge: null, cards: [COURSE_CPP] },
      {
        id: "step-dsa-cp-2",
        title: "Learn DSA",
        subtitle: "Array techniques to graphs and DP.",
        optional: false,
        badge: null,
        cards: [COURSE_DSA_CPP, SHEET_CARD, { kind: "widget", widget: { type: "topics", tags: ["arrays", "dp"] } }],
      },
      { id: "step-dsa-cp-3", title: "Compete", subtitle: "Codeforces 1300 to 2200.", optional: true, badge: "plus", cards: [{ kind: "widget", widget: { type: "link", href: "contests", label: "See contests" } }] },
    ],
  },
  // Below the floor: hidden, never made up.
  counts: { learners: null, problems: 180, lessons: 60 },
};

export const COURSE_DETAIL: CourseDetail = {
  ...COURSE_TRACK_CPP,
  body: "## About\n\nThirteen stages, one language: C++.",
  faq: [{ q: "Do I need to know C++ already?", a: "No. Stage S0 starts from your first program." }],
  sections: [
    { id: "course-track-cpp-s0", stage: "S0", title: "Getting started: from zero to your first program", plannedChapters: ["how-to-learn-coding", "what-is-a-program"], modules: ["s0-welcome"] },
    { id: "course-track-cpp-s1", stage: "S1", title: "Foundations 1: variables, input, decisions and loops", plannedChapters: ["variables-and-data-types"], modules: ["s1-variables"] },
  ],
  langOnly: { "cpp-interview-deep-dive": "cpp", "java-interview-deep-dive": "java", "java-for-cpp-learners": "java", "cpp-for-java-learners": "cpp" },
};

const item = (slug: string, title: string, extra: Partial<SheetItem> = {}): SheetItem => ({
  kind: "problem",
  slug,
  title,
  difficulty: "easy",
  estMinutes: 20,
  status: null,
  locked: false,
  languages: ["cpp", "java", "python"],
  quiz: 0,
  tier: 1,
  extras: { video: null, links: [] },
  ...extra,
});

/** A two-level sheet: two sections of two sub-sections each; a lesson, problems of each level, done and not, one locked. */
export const SHEET: SheetView = {
  ...SHEET_CARD,
  body: "Work down the list, or open **Focus mode** for one item at a time.",
  faq: [{ q: "In what order?", a: "Top to bottom; skip what you know." }],
  opening: "list",
  levels: [
    { tier: 1, label: "Warm-up", done: 2, total: 3 },
    { tier: 2, label: "Steady", done: 0, total: 3 },
    { tier: 3, label: "Stretch", done: 0, total: 1 },
  ],
  sections: [
    {
      id: "sheet-dsa-cp-s0",
      title: "Getting started",
      done: 2,
      total: 4,
      subsections: [
        {
          id: "sheet-dsa-cp-s0-m1",
          title: "How to learn",
          done: 2,
          total: 2,
          items: [
            item("how-to-learn-coding", "How to learn coding", { kind: "lesson", difficulty: null, estMinutes: 15, status: "done", languages: [], quiz: 3, tier: null }),
            item("hello-world", "Hello, world", { status: "done", extras: { video: { url: "https://www.youtube-nocookie.com/embed/abc" }, links: [] } }),
          ],
        },
        {
          id: "sheet-dsa-cp-s0-m2",
          title: "Output format",
          done: 0,
          total: 2,
          items: [item("exact-output", "Exact output"), item("sum-two", "Sum of two", { difficulty: "medium", tier: 2, status: "attempted" })],
        },
      ],
    },
    {
      id: "sheet-dsa-cp-s4",
      title: "DSA 1: array techniques",
      done: 1,
      total: 4,
      subsections: [
        { id: "sheet-dsa-cp-s4-m1", title: "Prefix sums", done: 1, total: 2, items: [item("range-sum", "Range sum", { status: "done" }), item("subarray-k", "Subarray sum equals K", { difficulty: "medium", tier: 2 })] },
        {
          id: "sheet-dsa-cp-s4-m2",
          title: "Two pointers",
          done: 0,
          total: 2,
          items: [
            item("pair-sum", "Pair with target sum", { difficulty: "medium", tier: 2, extras: { video: null, links: [{ href: "https://example.com/two-pointers", label: "Notes" }] } }),
            item("trap-rain", "Trapping rain water", { difficulty: "hard", tier: 3, locked: true }),
          ],
        },
      ],
    },
  ],
  online: null,
  next: { kind: "problem", slug: "exact-output", title: "Exact output" },
};

/** A problem with every extra, in English (its Hinglish: PROBLEM_EXTRAS_HG). */
export const PROBLEM_EXTRAS: Problem = {
  slug: "two-sum",
  title: "Two sum",
  difficulty: "easy",
  tags: ["arrays", "hashing"],
  question: {
    id: "q-two-sum",
    kind: "code",
    stem: "Find two positions whose values add up to **target**.",
    maxScore: 1,
    translations: {},
    images: [],
    passage: null,
    language: "cpp",
    languages: ["cpp", "java", "python"],
    starter: "int main() {}\n",
    starters: { cpp: "int main() {}\n", java: "class Main {}\n", python: "# read n\n" },
    function: null,
    inputFormat: "n, then n numbers, then target.",
    outputFormat: "Two positions.",
    constraints: "2 ≤ n ≤ 10⁵",
    aiAssist: false,
    samples: [{ input: "2\n2 7\n9\n", output: "0 1\n", explanation: "2 + 7 = 9" }],
  } as unknown as Problem["question"],
  editorial: "Keep a map from value to index.",
  editorialLocked: false,
  acceptance: 0.52,
  solvedBy: 230,
  status: "solved",
  contest: null,
  level: "L1",
  companies: [{ slug: "acme", name: "Acme" }],
  hints: ["Think of a map from value to index.", "One pass is enough."],
  hintCount: 2,
  predict: { input: "nums = [2, 7], target = 9", options: ["[0, 1]", "[1, 0]", "[]", "[2, 7]"] },
  doubts: [{ q: "Can the same element be used twice?", a: "No." }],
  facts: ["One of the most asked warm-ups."],
  followUps: [{ q: "What if the array is sorted?", a: "Two pointers, O(1) space." }],
  approaches: [
    { name: "Brute force", time: "O(n²)", space: "O(1)", summary: "Try every pair." },
    { name: "Optimal", time: "O(n)", space: "O(n)", summary: "Keep what you have seen in a hash map." },
  ],
  video: { url: "https://www.youtube-nocookie.com/embed/two-sum" },
  similar: [{ slug: "three-sum", title: "Three sum", difficulty: "medium", status: null }],
  reactions: { up: 120, mine: 1 },
  isPotd: true,
};

export const PROBLEM_EXTRAS_HG: Partial<Problem> = {
  title: "Do number ka jod",
  hints: ["Value se index ka map socho.", "Ek hi pass kaafi hai."],
  doubts: [{ q: "Kya ek hi element do baar le sakte hain?", a: "Nahi." }],
  facts: ["Sabse zyada pooche jaane wale warm-up me se ek."],
  followUps: [{ q: "Agar array sorted ho to?", a: "Two pointers, O(1) space." }],
};

/** The predict answer for PROBLEM_EXTRAS (POST …/predict). */
export const PREDICT_ANSWER = { answer: 0, why: "2 + 7 = 9 at indices 0 and 1." } as const;

export const SEARCH: SearchResults = {
  q: "sum",
  groups: [
    { type: "course", items: [{ slug: "dsa-cp", title: "DSA and CP sheet", kind: "sheet", path: "sheet/dsa-cp" }] },
    { type: "lesson", items: [{ slug: "prefix-sums", title: "Prefix sums", minutes: 15, path: "lessons/prefix-sums" }] },
    {
      type: "problem",
      items: [
        { slug: "two-sum", title: "Two sum", difficulty: "easy", kind: "code", status: "solved", path: "problems/two-sum" },
        { slug: "range-sum", title: "Range sum", difficulty: "easy", kind: "code", status: null, path: "problems/range-sum" },
      ],
    },
    { type: "topic", items: [{ name: "Prefix sums", problems: 24, path: "practice?topic=prefix-sums" }] },
    { type: "company", items: [{ slug: "acme", name: "Acme", problems: 12, path: "companies/acme" }] },
  ],
};

/** Counts at and above the floor (50), and the same site below it (each null). */
export const COUNTS_ABOVE: PublicCounts = { learners: 1240, plans: 310, problemsSolved: 8800, problems: 1990, lessons: 284 };
export const COUNTS_BELOW: PublicCounts = { learners: null, plans: null, problemsSolved: null, problems: 120, lessons: 60 };

export const TOPICS: readonly PopularTopic[] = [
  { tag: "arrays", label: "Arrays", problems: 120, lessons: 8, minutes: 600, solvedLast30d: 540, path: "practice?topic=arrays" },
  { tag: "dp", label: "Dynamic programming", problems: 90, lessons: 12, minutes: 900, solvedLast30d: null, path: "practice?topic=dp" },
];

const level = (easy: number, medium: number, hard: number) => ({ easy, medium, hard, total: easy + medium + hard });

export const PROGRESS: Progress = {
  solved: level(30, 12, 2),
  available: level(400, 300, 100),
  bySubject: {
    dsa: { solved: level(20, 10, 2), available: level(300, 250, 90) },
    sql: { solved: level(5, 2, 0), available: level(50, 30, 10) },
    mcq: { solved: level(5, 0, 0), available: level(50, 20, 0) },
  },
  streak: 12,
  longestStreak: 20,
  activeDays: 40,
  days: [{ day: "2026-10-27", accepted: 2, submitted: 3 }],
  recent: [{ slug: "two-sum", title: "Two sum", at: "2026-10-27T09:00:00Z" }],
  rank: 18,
};

export const SOLUTIONS: PeerSolutionPage = {
  solutions: [
    { id: "share-000002", author: "neha_codes", language: "cpp", source: "int main() { /* map */ }\n", createdAt: "2026-10-26T10:00:00Z", up: null },
    { id: "share-000001", author: "Ravi", language: "java", source: "class Main { /* map */ }\n", createdAt: "2026-10-25T10:00:00Z", up: 64 },
  ],
  next: null,
};
