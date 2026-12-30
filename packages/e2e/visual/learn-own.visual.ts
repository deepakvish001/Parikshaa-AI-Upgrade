import { readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, test, type Page, type Route } from "@playwright/test";
import { DEFAULT_LEARN_CONFIG, FEATURES_ON, LEARN_FEATURE_IDS, type LearnFeatureId } from "@parikshaa/core";
import { expectWhole } from "./whole.js";

/**
 * The learner's own pages with a learner's worth in them (docs/learn/mock-v7): Today, DSA, ML, Web, FDE, LLD and HLD Problems, the problem of the day,
 * Contests, a round's leaderboard, the Leaderboard, Profile and Revision, at 1440 and 390 px in both themes. Every answer
 * is fixed here, the day too, so no date or name in the pictures moves; what the server answers is the browser tests'.
 */
const SITE = "visual-own";
const NOW = "2026-12-27T10:00:00.000Z";
const DAY_MS = 86_400_000;
const TODAY = "2026-12-27";
const day = (n: number) => new Date(Date.parse(`${TODAY}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
const at = (days: number, minutes = 0) => new Date(Date.parse(NOW) + days * DAY_MS + minutes * 60_000).toISOString();
/** The same "random" number for the same words. */
const some = (words: string, of: number) => {
  let h = 7;
  for (const c of words) h = (h * 33 + c.charCodeAt(0)) >>> 0;
  return h % of;
};

const ON: ReadonlySet<LearnFeatureId> = new Set<LearnFeatureId>(["streakPanel", "leaderboard", "rewards", "contestRating", "contestOneList", "contestShell", "contestVirtual", "publicProfile"]);
const CONFIG = {
  ...DEFAULT_LEARN_CONFIG,
  launch: false,
  screens: DEFAULT_LEARN_CONFIG.screens.map((s) => ({ ...s, state: ["daily", "jobs", "pramaan", "community", "ai-track"].includes(s.id) ? "off" : "on" })),
  features: Object.fromEntries(LEARN_FEATURE_IDS.map((id) => [id, (FEATURES_ON.has(id) && id !== "stageTests") || ON.has(id)])),
};

const PROBLEMS = (
  [
    ["Namaste board at the school gate", "easy", "Loops and conditions", ["loops"]],
    ["House number sign in the colony", "easy", "Loops and conditions", ["loops"]],
    ["Two poles and a rain sheet", "medium", "Two pointers", ["two-pointers"]],
    ["The prize cutoff", "easy", "Heaps", ["heap"]],
    ["Godown lists in rounds", "medium", "Heaps", ["heap"]],
    ["Middle of the trade book", "medium", "Heaps", ["heap"]],
    ["Every thali from the mess", "easy", "Recursion and backtracking", ["recursion"]],
    ["Every seating order on the stage", "easy", "Recursion and backtracking", ["recursion"]],
    ["How many house boards break the lane rule?", "medium", "Trees", ["trees"]],
    ["The best walk through the village", "medium", "Trees", ["trees"]],
    ["Ways through the market around closed stalls", "easy", "Dynamic programming", ["dp"]],
    ["Two brothers share the mango crates", "hard", "Dynamic programming", ["dp"]],
    ["Roads that close at night", "hard", "Graphs", ["graphs"]],
    ["Same-letter shelves for word cards", "medium", "Hashing and counting", ["hashing"]],
    ["Peeling speed before the guests arrive", "easy", "Binary search", ["binary-search"]],
    ["Patwari's plot record: the debug line left behind", "easy", "Arrays", ["arrays"]],
  ] as const
).map(([title, difficulty, pattern, tags]) => ({ title, difficulty, pattern, tags, slug: title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") }));
/** Four times over, so there are pages. */
const LIST = Array.from({ length: 64 }, (_, i) => {
  const p = PROBLEMS[i % PROBLEMS.length]!;
  const again = Math.floor(i / PROBLEMS.length);
  return {
    slug: again === 0 ? p.slug : `${p.slug}-${again + 1}`,
    title: again === 0 ? p.title : `${p.title}, part ${again + 1}`,
    difficulty: p.difficulty,
    tags: p.tags,
    patterns: p.pattern === "Arrays" || p.pattern === "Loops and conditions" ? [] : [p.pattern],
    companies: i % 5 === 1 ? [{ slug: "infosys", name: "Infosys" }] : [],
    asked: i % 5 === 1 ? 3 : 0,
    kind: "code",
    languages: i % 7 === 3 ? ["cpp", "java"] : ["cpp", "java", "python", "javascript"],
    acceptance: (30 + some(`a${i}`, 60)) / 100,
    solvedBy: 40 + some(`s${i}`, 400),
    status: i < 14 && i % 4 !== 2 ? "solved" : i === 2 ? "attempted" : null,
    no: i + 1,
    part: { stage: i < 32 ? "Stage 1: Programming foundation" : "Stage 2: Patterns", title: p.pattern, index: Math.floor(i / 8), lang: "en" },
  };
});
const task = (i: number, done: boolean) => ({ id: `t${i}`, day: TODAY, sprint: 3, kind: "practice", title: PROBLEMS[i]!.title, estMinutes: PROBLEMS[i]!.difficulty === "easy" ? 15 : 25, done, movedFrom: null, link: { kind: "problem", slug: PROBLEMS[i]!.slug }, difficulty: PROBLEMS[i]!.difficulty });
const HOME = {
  name: "Dev Sharma",
  today: TODAY,
  streak: 32,
  longestStreak: 32,
  coins: 340,
  checkin: 1,
  dueCards: 3,
  focusMinutesToday: 25,
  potd: { day: TODAY, slug: PROBLEMS[13]!.slug, title: PROBLEMS[13]!.title, difficulty: "medium", solved: false, solvedThatDay: false },
  plan: {
    track: { slug: "interview-75", title: "Interview 75" },
    startedAt: at(-20),
    finishOn: day(17),
    deadline: day(17),
    sprint: 3,
    sprints: [
      { sprint: 1, from: day(-20), to: day(-14), tasks: 25, done: 25 },
      { sprint: 2, from: day(-13), to: day(-7), tasks: 25, done: 19 },
      { sprint: 3, from: day(-6), to: day(17), tasks: 25, done: 0 },
    ],
    today: [task(3, true), task(2, false), task(4, false)],
    moved: 0,
  },
  continue: null,
  solved: 247,
  frozenToday: false,
  freezesLeft: 2,
};
const DAYS = Array.from({ length: 365 }, (_, i) => i - 364)
  .filter((n) => n > -33 || some(`d${n}`, 10) < (n > -130 ? 6 : n > -210 ? 5 : 2))
  .map((n) => ({ day: day(n), submitted: 1 + some(`n${n}`, 6), accepted: 1 + some(`n${n}`, 3) }));
const RECENT = [10, 11, 13, 3, 9, 8].map((i, n) => ({ slug: PROBLEMS[i]!.slug, title: PROBLEMS[i]!.title, at: at(-n, -40), difficulty: PROBLEMS[i]!.difficulty, topic: PROBLEMS[i]!.pattern }));
const LEVELS = { easy: { solved: 138, of: 2310 }, medium: { solved: 91, of: 2952 }, hard: { solved: 18, of: 1191 } };
const counts = (of: "solved" | "of") => ({ easy: LEVELS.easy[of], medium: LEVELS.medium[of], hard: LEVELS.hard[of], total: LEVELS.easy[of] + LEVELS.medium[of] + LEVELS.hard[of] });
/** How many of these are at each level, and solved. */
const LEVELS_OF = (list: readonly { readonly difficulty: string; readonly status: string | null }[]) => {
  const at = (of: typeof list) => ({ easy: of.filter((p) => p.difficulty === "easy").length, medium: of.filter((p) => p.difficulty === "medium").length, hard: of.filter((p) => p.difficulty === "hard").length, total: of.length });
  return { solved: at(list.filter((p) => p.status === "solved")), available: at(list) };
};
const PROGRESS = {
  solved: counts("solved"),
  available: counts("of"),
  bySubject: { dsa: { solved: counts("solved"), available: counts("of") }, sql: { solved: { easy: 0, medium: 0, hard: 0, total: 0 }, available: { easy: 0, medium: 0, hard: 0, total: 0 } }, mcq: { solved: { easy: 0, medium: 0, hard: 0, total: 0 }, available: { easy: 0, medium: 0, hard: 0, total: 0 } } , ml: LEVELS_OF(LIST.slice(0, 30)), web: LEVELS_OF([]), fde: LEVELS_OF(LIST.slice(0, 30)), lld: LEVELS_OF(LIST.slice(0, 30)), hld: LEVELS_OF(LIST.slice(0, 30)) },
  streak: 32,
  longestStreak: 32,
  activeDays: DAYS.length,
  days: DAYS,
  recent: RECENT,
  rank: null,
};
const REVISE = {
  due: [8, 9, 3].map((i, n) => ({ slug: PROBLEMS[i]!.slug, title: PROBLEMS[i]!.title, difficulty: PROBLEMS[i]!.difficulty, tags: [PROBLEMS[i]!.pattern], dueOn: day(n === 0 ? -1 : 0), lastReviewedAt: at(-3), reps: n, note: n === 0 ? "In order, a search tree reads sorted. Keep the last value and compare." : null, next: { again: 1, hard: 2, good: 8, easy: 20 } })),
  later: 0,
  upcoming: 16,
  ahead: [10, 11, 13, 5, 6, 12, 14, 1].map((i, n) => ({ slug: PROBLEMS[i]!.slug, title: PROBLEMS[i]!.title, difficulty: PROBLEMS[i]!.difficulty, tags: [PROBLEMS[i]!.pattern], dueOn: day([1, 2, 2, 5, 9, 10, 13, 21][n]!) })),
  nextDays: [3, 1, 2, 0, 0, 1, 0, 0, 0, 1, 1, 0, 0, 1],
};
const card = (slug: string, title: string, total: number, done: number) => ({ kind: "sheet", slug, title, subtitle: "", group: "plan-interview", codeLang: null, tone: "blue", motif: "grid", label: "", badge: null, track: null, stats: { problems: total, lessons: 0, minutes: 0 }, progress: { done, total }, live: true, textLanguage: "en", textLanguages: ["en"], pinnable: true });
const CATALOG = {
  hubs: [],
  courses: [],
  sheets: [card("interview-75", "Interview 75", 75, 44), card("every-pattern-100", "Every pattern once", 100, 0), card("first-50", "Programming skills: first 50", 50, 50), card("sql-50", "SQL 50", 50, 0), card("dp-50", "Dynamic programming 50", 50, 3), card("graphs-50", "Graphs 50", 50, 0)],
  default: null,
};

const listed = (slug: string, title: string, days: number, over: object = {}) => ({ kind: "proctored", slug, title, when: days > 0 ? "upcoming" : "past", startsAt: at(days), endsAt: at(days, 120), problems: 4, people: 412, preset: "strict", rated: true, invited: false, resultsOut: days < 0, mine: null, entered: false, result: null, after: { released: days < 0, practice: days < 0 }, ...over });
const CONTESTS = {
  title: "Contests",
  lede: "Timed coding rounds with a real rank.",
  runs: [],
  contests: [
    listed("weekend-10", "Weekend Round 10", 7),
    listed("div-2-5", "Div 2 Round 5", 11, { people: 188, problems: 6, mine: "registered" }),
    listed("icpc-3", "ICPC Practice 3", 13, { kind: "practice", preset: null, people: 64, problems: 11, endsAt: at(13, 300) }),
    listed("weekend-9", "Weekend Round 9", -1, { people: 389, mine: "registered", entered: true, result: { rank: 38, field: 389, change: 41 } }),
    listed("div-2-4", "Div 2 Round 4", -4, { people: 201, problems: 6, mine: "registered", entered: true, result: { rank: 30, field: 201, change: -8 } }),
    listed("weekend-7", "Weekend Round 7", -15, { people: 340 }),
  ],
};
const RATED = [1204, 1251, 1242, 1318, 1377, 1352, 1391, 1466, 1492, 1484, 1525];
const BANDS = [{ from: 0, name: "Newbie" }, { from: 1200, name: "Learner" }, { from: 1400, name: "Coder" }, { from: 1600, name: "Expert" }, { from: 1900, name: "Master" }, { from: 2200, name: "Grandmaster" }];
const titleOf = (r: number) => BANDS.filter((b) => r >= b.from).at(-1)!.name;
const RATING = {
  rating: 1525,
  title: "Coder",
  best: 1525,
  contests: RATED.length - 1,
  topThree: 0,
  next: { name: "Expert", from: 1600, toGo: 75 },
  bands: BANDS,
  history: RATED.slice(1).map((after, i) => ({ kind: "proctored", slug: i === RATED.length - 2 ? "weekend-9" : `round-${i}`, title: `Weekend Round ${i}`, rank: 90 - i * 5 - some(`k${i}`, 9), field: 340 + i * 5, before: RATED[i], after, at: at(-70 + i * 7) })),
};
const NAMES = ["stack_anu", "chai_anu", "river_kabir", "loop_tara", "mango_kabir", "heap_qaiser", "kite_hari", "mango_arjun", "heap_nila", "tidy_anu", "monsoon_bela", "tidy_ishan", "graph_nila", "lazy_tara", "silent_meera", "night_owl", "copper_anu", "indigo_arjun", "silent_dev", "summit_zoya"];
const PLACES = NAMES.map((name, i) => ({ rank: i + 1, name, rating: 2465 - i * 62 - some(name, 12), title: "", change: some(`c${name}`, 80) - 35, contests: 8 + some(`k${name}`, 34), you: name === "night_owl" })).map((p) => ({ ...p, title: titleOf(p.rating) }));
const MY = PLACES.find((p) => p.you)!;
const RATING_BOARD = {
  open: true,
  people: 641,
  top: PLACES.slice(0, 3),
  rows: PLACES,
  found: 641,
  page: 1,
  pages: 26,
  titles: [...BANDS].reverse().map((b, i) => ({ ...b, learners: [44, 103, 143, 190, 120, 41][i]! })),
  me: { joined: true, shown: true, rating: MY.rating, title: MY.title, contests: 11, rank: 16, page: 1, from: 1400, next: { name: "Expert", from: 1600, toGo: 1600 - MY.rating } },
};
const POINTS = {
  period: "week",
  from: "2026-12-21",
  to: "2026-12-27",
  open: true,
  rows: NAMES.slice(0, 12).map((name, i) => ({ rank: i + 1, name: name === "heap_nila" ? "night_owl" : name, points: 96 - i * 7, days: 7 - (i % 4), you: name === "heap_nila" })),
  page: 1,
  pages: 3,
  me: { joined: true, name: "night_owl", points: 40, days: 4, rank: 9, pastEnd: false, hiddenReason: null, ageLocked: false, renameFrom: null, ratingShown: true },
  noticeVersion: 2,
};
const BADGES = [["first-pass", "First pass", "tick", "tick"], ["ten", "Ten in a row", "flame", "coin"], ["month", "A month kept", "calendar", "coin"], ["rated", "Rated", "medal", "ai"]].map(([id, title, art, tone]) => ({ id, title, line: "", art, tone }));
const ACTIVITY = DAYS.map((d) => ({ day: d.day, problems: d.accepted, quizzes: some(`q${d.day}`, 3), lessons: some(`l${d.day}`, 2), contests: some(`x${d.day}`, 14) === 0 ? 1 : 0 }));
const PROFILE = {
  name: "Dev Sharma",
  joinedAt: "2024-08-14T06:00:00.000Z",
  intro: "",
  today: TODAY,
  years: [2026, 2025, 2024],
  sections: ["consistency", "badges", "projects", "progress", "topics", "skills", "work", "education", "coding", "social", "other"],
  days: ACTIVITY,
  totals: { contributions: ACTIVITY.reduce((n, d) => n + d.problems + d.quizzes + d.lessons + d.contests, 0), activeDays: ACTIVITY.length, contests: 11, bestRun: 32, currentRun: 32 },
  levels: LEVELS,
  topics: [["Arrays", 86, 539], ["Strings", 41, 386], ["Trees", 33, 244], ["Dynamic programming", 27, 402], ["Graphs", 22, 371], ["Binary search", 19, 165]].map(([tag, solved, of]) => ({ tag, solved, of })),
  badges: BADGES,
  body: { headline: "Final year, CSE. Preparing for product companies.", about: "", cover: "blue", skills: ["C++", "Python"], projects: [], work: [], education: [], coding: [], social: [], other: [], keptBack: [] },
  open: { allowed: true, on: true, under18: false, username: "dev-sharma", views: 12, closedByStaff: null, noticeOld: false },
};
const YEAR = { year: 2025, days: ACTIVITY.map((d) => ({ ...d, day: `2025${d.day.slice(4)}` })).filter((d) => d.day < "2025-12-31") };
const badge = (id: string, title: string, line: string, art: string, tone: string, have: number, need: number, unit: string) => ({ id, title, line, art, tone, state: have >= need ? "earned" : have > 0 ? "started" : "open", have, need, unit, earnedAt: have >= need ? at(-have % 60) : null, reason: null, isNew: id === "month" });
const group = (id: string, badges: readonly ReturnType<typeof badge>[]) => ({ id, badges, earned: badges.filter((b) => b.state === "earned").length, total: badges.length });
const ACHIEVEMENTS = {
  openClaims: 0,
  tabs: { rewards: true, leaderboard: true },
  groups: [
    group("consistency", [badge("week", "7 days", "Practise 7 days in a row", "flame", "coin", 7, 7, "days"), badge("month", "30 days", "Practise 30 days in a row", "flame", "coin", 30, 30, "days"), badge("hundred-days", "100 days", "Practise 100 days in a row", "calendar", "coin", 32, 100, "days")]),
    group("solving", [badge("first-pass", "First Accepted", "Solve one problem", "tick", "tick", 1, 1, "problems"), badge("fifty", "Fifty", "Solve 50 problems", "tick", "pen", 50, 50, "problems"), badge("hundred", "100 solved", "Solve 100 problems", "tick", "pen", 100, 100, "problems"), badge("first-hard-one", "Hard way", "Solve 25 hard problems", "star", "ink", 18, 25, "problems")]),
    group("taking-part", [badge("first-contest", "On the board", "Finish 15 rounds", "medal", "pen", 11, 15, "contests"), badge("on-the-day", "Ten in a row", "Solve ten daily problems", "calendar", "ink", 0, 10, "problems")]),
  ],
  textLanguages: ["en"],
};
const POTD = { today: HOME.potd, date: TODAY, daysOff: [day(-9)], calendar: Array.from({ length: 27 }, (_, n) => ({ day: day(-n), slug: `${PROBLEMS[n % 16]!.slug}-d${n}`, title: PROBLEMS[(n + 13) % 16]!.title, difficulty: PROBLEMS[(n + 13) % 16]!.difficulty, solved: n > 0 && n % 5 !== 3, solvedThatDay: n > 0 && n % 5 !== 3 && n % 7 !== 6 })) };

const PAST = { kind: "proctored", slug: "weekend-9", title: "Weekend Round 9", startsAt: at(-1), endsAt: at(-1, 120), minutes: 120, released: true, people: 389, took: true, problems: [13, 0, 14, 4].map((i, n) => ({ letter: "ABCD"[n], points: 100 * (n + 1), title: PROBLEMS[i]!.title, slug: PROBLEMS[i]!.slug, difficulty: PROBLEMS[i]!.difficulty, editorial: true, status: n < 3 ? "solved" : null, inContest: n < 3 })), runs: { closed: null, mine: [] } };
const cells = (name: string, solved: number) => ["A", "B", "C", "D"].map((letter, i) => ({ letter, solved: i < solved, minute: i < solved ? 12 + i * 24 + some(`${name}${letter}`, 14) : null, wrong: some(`w${name}${letter}`, 3) === 0 ? 1 : 0, first: false, frozen: 0, pending: 0, score: null }));
const place = (name: string, rank: number, solved: number, me = false) => ({ rank, displayName: name, solved, penalty: 180 + rank * 3, score: null, cells: cells(name, solved), me });
const BOARD = { scoring: "icpc", rated: true, frozen: false, frozenAt: null, version: "v1", problems: ["A", "B", "C", "D"].map((letter, i) => ({ letter, points: 100 * (i + 1) })), rows: NAMES.filter((n) => n !== "night_owl").map((n, i) => place(n, i + 1, i < 12 ? 4 : 3)), mine: place("night_owl", 38, 3, true), total: 389, page: 1 };
const BRIEF = { slug: "weekend-9", title: "Weekend Round 9", description: "", startsAt: at(-1), endsAt: at(-1, 120), now: NOW, state: "published", preset: "strict", rated: true, scoring: "icpc", registered: 389, rules: [], problems: PAST.problems.map((p) => ({ letter: p.letter, points: p.points, title: p.title })), signals: [], notice: null, registration: { state: "registered" } };
const ANSWERS: Readonly<Record<string, unknown>> = {
  "/learn-config": CONFIG,
  "/me": { id: "l1", name: "Dev Sharma", email: "dev@students.visual.test", emailVerified: true, createdAt: PROFILE.joinedAt },
  "/home": HOME,
  "/progress": PROGRESS,
  "/revise": REVISE,
  "/problems": { problems: LIST },
  "/tracks": { tracks: [] },
  "/catalog": CATALOG,
  "/contests": { contests: [] },
  "/proctored-contests": { contests: [{ slug: "weekend-10", title: "Weekend Round 10", state: "scheduled", startsAt: at(7), endsAt: at(7, 120), mine: null }] },
  "/contest-list": CONTESTS,
  "/contest-rating": RATING,
  "/contest-after/proctored/weekend-9": PAST,
  "/proctored-contests/weekend-9/board": BOARD,
  "/proctored-contests/weekend-9": BRIEF,
  "/board/rating": RATING_BOARD,
  "/board": POINTS,
  "/space/profile": PROFILE,
  "/space/profile/activity": YEAR,
  "/potd": POTD,
  "/companies/targets": { targets: [] },
  "/lists": { lists: [] },
  "/streak": { today: TODAY, current: 32, longest: 32, todayState: "practised", week: [], dayOff: { left: 2, extra: 0, perMonth: 2, today: false, yesterday: null }, next: null, fixed: null, newBadges: [], reached: null, ways: { revision: true, lesson: true, quizRight: 5 } },
  "/plus": { enabled: false, active: false, until: null, dsaUntil: null, trialDays: 0, freeModules: 1, monthlyCredits: 100, tutor: true, checkout: false, invoices: false, products: [], ai: "on" },
  "/announcement": { announcement: null },
  "/achievements": ACHIEVEMENTS,
  "/achievements/next": { badge: null },
  "/space/experiences-card": { card: false, title: "", counts: { experiences: null, companies: null }, latest: [] },
  "/companies": { companies: [["infosys", "Infosys", 412], ["amazon", "Amazon", 388], ["tcs", "TCS", 301], ["google", "Google", 266]].map(([slug, name, problems]) => ({ slug, name, problems, region: "global", logo: null })) },
  "/news": { reports: 0, posts: 0, discussion: 0 },
};
/** ML Problems with its whole path and the first two stages open: the stages and chapters of the curriculum itself. */
interface MlTrack {
  readonly folder: string;
  readonly slug: string;
  readonly family?: string;
  readonly title: string;
  readonly modules: readonly { readonly title: string }[];
}
const TRACKS = (JSON.parse(readFileSync(join(import.meta.dirname, "../../../docs/content/curriculum/language-tracks.json"), "utf8")) as { readonly tracks: readonly MlTrack[] }).tracks.filter((x) => x.family === "ml" || x.family === "fde" || x.family === "lld" || x.family === "hld");
const modulesOf = (family: string) => TRACKS.filter((x) => x.family === family).flatMap((x) => x.modules.map((m) => ({ title: m.title, stage: x.title, lang: "en", id: x.folder, track: x.slug })));
const ML_MODULES = modulesOf("ml");
const ML_PROBLEMS = LIST.slice(0, 30).map((p, i) => ({ ...p, slug: `ml-${p.slug}`, languages: ["python"], companies: [], no: i + 1, module: Math.floor(i / 5) }));
const ML_LIST = { problems: ML_PROBLEMS, course: { track: "ml", total: ML_PROBLEMS.length, modules: ML_MODULES } };
// FDE Problems: cases (choice questions), then programs and queries, in one order.
const FDE_PROBLEMS = LIST.slice(0, 30).map((p, i) => ({ ...p, slug: `fde-${p.slug}`, kind: i < 10 ? "mcq" : "code", languages: i < 10 ? [] : [i % 3 === 0 ? "sql" : "python"], companies: [], no: i + 1, module: Math.floor(i / 5) }));
const FDE_LIST = { problems: FDE_PROBLEMS, course: { track: "fde", total: FDE_PROBLEMS.length, modules: modulesOf("fde") } };
// LLD Problems: classes in four languages, then a few choice questions.
const LLD_PROBLEMS = LIST.slice(0, 30).map((p, i) => ({ ...p, slug: `lld-${p.slug}`, kind: i < 25 ? "code" : "mcq", languages: i < 25 ? ["java", "python", "cpp", "javascript"] : [], companies: [], no: i + 1, module: Math.floor(i / 5) }));
const LLD_LIST = { problems: LLD_PROBLEMS, course: { track: "lld", total: LLD_PROBLEMS.length, modules: modulesOf("lld") } };
// HLD Problems: choice questions and numbers to work out, then Python.
const HLD_PROBLEMS = LIST.slice(0, 30).map((p, i) => ({ ...p, slug: `hld-${p.slug}`, kind: i < 5 ? "mcq" : i < 12 ? "numeric" : "code", languages: i < 12 ? [] : ["python"], companies: [], no: i + 1, module: Math.floor(i / 5) }));
const HLD_LIST = { problems: HLD_PROBLEMS, course: { track: "hld", total: HLD_PROBLEMS.length, modules: modulesOf("hld") } };
const EMPTY_WEB = { problems: [], course: { track: "web", total: 0, modules: [] } };

const answer = (route: Route) => {
  const path = new URL(route.request().url()).pathname.split(`/practice/${SITE}`)[1]!;
  if (/^\/problems\/[^/]+\/submissions$/.test(path)) return route.fulfill({ json: { submissions: [{ id: "s1", language: "cpp", answer: "", status: "wrong_answer", passed: 22, total: 30, timeMs: 12, memoryKb: 900, createdAt: at(0, -90), inContest: false }] } });
  const family = new URL(route.request().url()).searchParams.get("family");
  if (path === "/problems" && (family === "ml" || family === "web" || family === "fde" || family === "lld" || family === "hld")) return route.fulfill({ json: { ml: ML_LIST, web: EMPTY_WEB, fde: FDE_LIST, lld: LLD_LIST, hld: HLD_LIST }[family] });
  const body = ANSWERS[path];
  return body === undefined ? route.fulfill({ status: 404, json: { error: "not_found", message: "Not here" } }) : route.fulfill({ json: body });
};

const PAGES: readonly (readonly [name: string, path: string, ready: (page: Page) => Promise<unknown>])[] = [
  ["today", "", (page) => expect(page.getByRole("region", { name: "See again before you forget" })).toBeVisible()],
  ["problems", "practice", (page) => expect(page.getByRole("table")).toBeVisible()],
  ["ml", "ml", (page) => expect(page.getByRole("region", { name: "The path" })).toBeVisible()],
  ["web", "web", (page) => expect(page.getByRole("heading", { level: 2, name: "No web problems yet" })).toBeVisible()],
  ["fde", "fde", (page) => expect(page.getByRole("region", { name: "The path" })).toBeVisible()],
  ["lld", "lld", (page) => expect(page.getByRole("region", { name: "The path" })).toBeVisible()],
  ["hld", "hld", (page) => expect(page.getByRole("region", { name: "The path" })).toBeVisible()],
  ["potd", "potd", (page) => expect(page.getByRole("heading", { level: 1 })).toBeVisible()],
  ["contests", "contests", (page) => expect(page.getByRole("region", { name: "Warm up first" })).toBeVisible()],
  ["round", "contest/weekend-9/board", (page) => expect(page.getByRole("heading", { level: 1 })).toBeVisible()],
  ["round-problems", "contest/weekend-9/practice", (page) => expect(page.getByRole("heading", { level: 1 })).toBeVisible()],
  ["leaderboard", "leaderboard", (page) => expect(page.getByRole("table")).toBeVisible()],
  ["profile", "profile", (page) => expect(page.getByRole("heading", { level: 1, name: "Dev Sharma" })).toBeVisible()],
  ["achievements", "achievements", (page) => expect(page.getByRole("region", { name: "Consistency" })).toBeVisible()],
  ["revision", "revision", (page) => expect(page.getByRole("article").first()).toBeVisible()],
];

for (const theme of ["dark", "light"] as const)
  for (const [width, height] of [[1440, 900], [390, 844]] as const)
    test.describe(`own · ${width} · ${theme}`, () => {
      test.use({ viewport: { width, height }, colorScheme: theme, reducedMotion: "reduce", serviceWorkers: "block" });
      for (const [name, path, ready] of PAGES)
        test(name, async ({ page }) => {
          await page.clock.setFixedTime(new Date(NOW));
          await page.route(`**/api/practice/${SITE}/**`, answer);
          await page.addInitScript(([key, t]) => {
            localStorage.setItem(key!, "own-visual");
            localStorage.setItem("parikshaa.learn.theme", t!);
          }, [`parikshaa.practice.${SITE}.session`, theme]);
          await page.goto(`/practice/${SITE}${path === "" ? "" : `/${path}`}?learn_v2=1`);
          await ready(page);
          await page.waitForLoadState("networkidle");
          await page.evaluate(() => document.fonts.ready);
          await page.mouse.move(0, 0);
          await expectWhole(page, `learn-own-${name}-${width}-${theme}.png`);
        });
    });
