import { familyOf } from "./problem-families.js";
import { DEFAULT_NOTICE_SETTINGS, readNoticeSettings, type NoticeSettings } from "./learn-notices.js";

/**
 * Learn's settings (TUF-PARITY-PLAN §4 TP0 lane D, migration 0097): what a practice site's Learn shows and how its
 * engagement rules count, set by staff in the console ("Learn settings") and read by every learner's Learn.
 *
 * - `screens`: each side-bar screen of Learn (web `screens.ts`, `LEARN_SCREENS`) is on, off or "Soon", in the
 *   order the side bar lists them (within their group), and may need a signed-in learner.
 * - `launch`: the launch shell (web `launch.ts`): Aaj is the course's day, the account card has no profile, a
 *   lesson's way on is Courses.
 * - `freezesPerMonth`: days off a learner may take in a calendar month without breaking their streak.
 * - `coins`: what each step pays, and the day's cap (milestones are outside the cap and stay as they are until the
 *   rewards migration, 0101).
 * - `socialProofFloor`: a public count ("N online now", "plans made", the headline numbers) is hidden below it
 *   (DESIGN-SYSTEM §9: real numbers only).
 * - TP1 (no migration: a stored setting without them reads their defaults):
 *   - `reading.hinglish`: content may be read in Hinglish (the EN / Hinglish switch); off, English only.
 *   - `levelNames`: what Learn calls the three difficulties (English UI; never another platform's names).
 *   - `patterns`: the patterns the practice page groups problems by, each with the tag words that mean it.
 *   - `promos`: up to 6 cards (Aaj, practice, ...) with a real count from `GET /counts`, hidden under the floor and
 *     when the screen they point at is off.
 *   - `popularTopics`: the dashboard's topics in the order staff want; empty, Learn picks them from use.
 *   - `video.hosts`: the hosts a lesson's or a problem's video may be played from inside Learn; any other opens
 *     as a link.
 *   - `peerSolutions`: whether learners may list their accepted code for others (off until the owner says).
 *   - `supportEmail`: where "Report a mistake" writes to; null hides it.
 * - TP2-TP8 (docs/learn/launch/tp-all/SEAM.md): `features`: the parts of Learn that are not a screen of their own (a
 *   tab, a card, a panel, a public page), each off until staff turn it on. A feature that is off is refused by the
 *   API too (403 `off`), never only hidden.
 * - `notices` (0112): which news goes to a learner by e-mail and push, and how many messages a day; each learner chooses
 *   among the kinds that are on.
 *
 * `DEFAULT_LEARN_CONFIG` is exactly what Learn did before the setting existed: launch mode, Aaj + Courses +
 * Contests on and every other screen off, 2 freezes a month, the coins of `api/src/prep.ts`. A site that never saved
 * the setting, a stored value from an older shape, and a Learn that cannot reach the API all read it (normalized).
 *
 * Pure and shared: the API checks and serves it, the console edits it, Learn reads it.
 */

/** Learn's side-bar screens, in the side bar's own order (web `LEARN_SCREENS`; screens.test.ts keeps the two the same). */
export const LEARN_SCREEN_IDS = [
  "aaj",
  "plan",
  "revision",
  "daily",
  "courses",
  "roadmap",
  "core-cs",
  "ai-track",
  "blog",
  "practice",
  "ml",
  "web",
  "study-plans",
  "sheet",
  "sql",
  "aptitude",
  "potd",
  "ai-drill",
  "contests",
  "leaderboard",
  "companies",
  "experiences",
  "build",
  "interview",
  "pramaan",
  "profile",
  "jobs",
  "achievements",
  "ide",
  "hall-of-fame",
  "pricing",
  "referral",
  "help",
  "lists",
  "notes",
  "saved-code",
  "reports",
  "posts",
  "community",
  "account",
] as const;

export type LearnScreenId = (typeof LEARN_SCREEN_IDS)[number];

/**
 * The parts of Learn that are not a screen of their own, each with a switch in the console ("Learn settings", Features).
 * Every one but those of FEATURES_ON is off until staff turn it on, and the API refuses what is off. A lane adds an id on its own lines
 * (docs/learn/launch/tp-all/SEAM.md); the console names it in `LearnFeatures.tsx`.
 */
export const LEARN_FEATURE_IDS = [
  // ---- Lane A ----
  "streakPanel",
  "rewards",
  "whatsNew",
  // ---- Lane B ----
  "leaderboard",
  "discussion",
  // ---- Lane C ----
  "planWizard",
  "taskBar",
  // ---- Lane D ----
  "publicProfile",
  "smartLists",
  // ---- Lane E ----
  "reportProblem",
  "outageCard",
  "loginHistory",
  "oneDevice",
  // ---- Lane F ----
  "contestRating",
  "contestVirtual",
  "contestOneList",
  "contestShell",
  // ---- Lane G ----
  "moduleQuizzes",
  // ---- The plan page and Practice in the course's order ----
  "courseOrder",
  "planPage",
  // ---- The timed tests at the end of a stage ----
  "stageTests",
  // ---- Code Studio: web problems (migration 0123 reads this id too: a learner sees none while it is off) ----
  "webStudio",
  // Web problems whose answer is a Node program (migration 0124 reads this id; `webStudio` has to be on too).
  "serverStudio",
  // ---- Lane H ----
  "landing",
  "termsPage",
  "privacyPage",
  "refundPage",
  // ---- end lanes ----
] as const;

/** The features that are on until staff turn them off (owner, 24 Dec 2026): a setting saved before them reads as on. */
export const FEATURES_ON: ReadonlySet<string> = new Set(["courseOrder", "planPage", "stageTests"]);

export type LearnFeatureId = (typeof LEARN_FEATURE_IDS)[number];
export type LearnFeatures = Readonly<Record<LearnFeatureId, boolean>>;

/** On: shown and opens. Soon: shown with a "Soon" mark, its page says it is coming. Off: not shown; its address opens the home screen. */
export const SCREEN_STATES = ["on", "soon", "off"] as const;
export type ScreenState = (typeof SCREEN_STATES)[number];

export interface LearnScreenSetting {
  readonly id: LearnScreenId;
  readonly state: ScreenState;
  /** Signed out, the screen asks the learner to sign in instead of showing itself. */
  readonly signIn: boolean;
}

export interface CoinRules {
  readonly checkin: number;
  readonly solveEasy: number;
  readonly solveMedium: number;
  readonly solveHard: number;
  /** A question with one answer, right the first time it is answered. */
  readonly mcq: number;
  readonly potd: number;
  readonly lesson: number;
  /** A sprint's quiz passed. */
  readonly quiz: number;
  readonly module: number;
  readonly track: number;
  /** The most a learner earns in a day, milestones aside. */
  readonly dailyCap: number;
}

/** What Learn calls the three difficulties; the problem bank keeps easy, medium and hard. */
export interface LevelNames {
  readonly easy: string;
  readonly medium: string;
  readonly hard: string;
}

/** A pattern the practice page groups problems by, and the tag words (slugs) that mean it. */
export interface PatternSetting {
  readonly name: string;
  readonly words: readonly string[];
}

/** The real count a promo card may show (GET /practice/:site/counts), through the floor. */
export const PROMO_COUNTS = ["plans", "learners", "problemsSolved"] as const;
export type PromoCount = (typeof PROMO_COUNTS)[number];

/** A card on Learn pointing at a screen: English words, an action, maybe one real count. */
export interface PromoSetting {
  readonly id: string;
  readonly enabled: boolean;
  /** The screen it sits on and points at; hidden while that screen is off. */
  readonly screen: LearnScreenId;
  readonly title: string;
  readonly body: string;
  /** `to`: a Learn address (`plan`, `practice?topic=dp`), never another site. */
  readonly cta: { readonly label: string; readonly to: string } | null;
  readonly count: PromoCount | null;
}

/** A topic the dashboard lists, by its tag, with the words Learn shows for it. */
export interface PopularTopic {
  readonly tag: string;
  readonly label: string;
}

export const PEER_SOLUTION_STATES = ["off", "on"] as const;
export type PeerSolutionState = (typeof PEER_SOLUTION_STATES)[number];

export interface LearnConfig {
  readonly launch: boolean;
  /** Every screen of LEARN_SCREEN_IDS once, in the side bar's order. */
  readonly screens: readonly LearnScreenSetting[];
  readonly freezesPerMonth: number;
  readonly coins: CoinRules;
  readonly socialProofFloor: number;
  readonly reading: { readonly hinglish: boolean };
  readonly levelNames: LevelNames;
  readonly patterns: readonly PatternSetting[];
  readonly promos: readonly PromoSetting[];
  readonly popularTopics: readonly PopularTopic[];
  readonly video: { readonly hosts: readonly string[] };
  readonly peerSolutions: PeerSolutionState;
  readonly supportEmail: string | null;
  readonly features: LearnFeatures;
  /** What a learner may be told by e-mail and push (learn-notices.ts), and how many messages a day. */
  readonly notices: NoticeSettings;
}

/** The screens launch mode showed before this setting (web `launch.ts`, owner 30 Nov and 15 Dec 2026). */
const LAUNCH_ON: ReadonlySet<string> = new Set(["aaj", "courses", "contests"]);

export const DEFAULT_COINS: CoinRules = {
  checkin: 1,
  solveEasy: 10,
  solveMedium: 15,
  solveHard: 20,
  mcq: 2,
  potd: 5,
  lesson: 5,
  quiz: 20,
  module: 100,
  track: 1000,
  dailyCap: 300,
};

/** The patterns of Prep blueprint F14 (until TP1 in api/src/patterns.ts): the default staff start from. */
export const DEFAULT_PATTERNS: readonly PatternSetting[] = [
  { name: "Two pointers", words: ["two-pointers", "two-pointer"] },
  { name: "Sliding window", words: ["sliding-window", "window"] },
  { name: "Binary search", words: ["binary-search", "binary-search-on-answer"] },
  { name: "Prefix sums", words: ["prefix-sums", "prefix-sum", "prefix", "difference-array", "range-queries", "sparse-table", "fenwick-tree", "segment-tree"] },
  { name: "Hashing and counting", words: ["hashing", "hash", "hash-map", "hashmap", "counting", "frequency"] },
  { name: "Stacks and queues", words: ["stack", "monotonic-stack", "queue", "deque", "monotonic-queue"] },
  { name: "Heaps", words: ["heap", "heaps", "priority-queue", "median"] },
  { name: "Sorting", words: ["sorting", "sort", "merge-sort", "intervals"] },
  { name: "Greedy", words: ["greedy"] },
  { name: "Dynamic programming", words: ["dynamic-programming", "dp", "knapsack", "kadane", "memoization"] },
  { name: "Graphs", words: ["graphs", "graph", "bfs", "dfs", "dijkstra", "shortest-paths", "topological-sort", "union-find", "grids"] },
  { name: "Trees", words: ["trees", "tree", "binary-tree", "bst", "trie"] },
  { name: "Recursion and backtracking", words: ["recursion", "backtracking"] },
  { name: "Linked lists", words: ["linked-list", "linked-lists"] },
  { name: "Math", words: ["math", "number-theory", "gcd", "modular-arithmetic", "combinatorics"] },
  { name: "Bit manipulation", words: ["bit-manipulation", "bits", "bitmask"] },
  { name: "Strings", words: ["strings", "string"] },
];

/** Videos play inside Learn from these hosts only (owner question TP1 §17.1: the privacy-friendly players). */
export const DEFAULT_VIDEO_HOSTS: readonly string[] = ["www.youtube-nocookie.com", "player.vimeo.com"];

export const DEFAULT_LEARN_CONFIG: LearnConfig = {
  launch: true,
  screens: LEARN_SCREEN_IDS.map((id) => ({ id, state: LAUNCH_ON.has(id) ? "on" : "off", signIn: false })),
  freezesPerMonth: 2,
  coins: DEFAULT_COINS,
  // Owner's decision pending (TUF-PARITY-PLAN §6 item 7); nothing shows a public count yet.
  socialProofFloor: 50,
  reading: { hinglish: true },
  levelNames: { easy: "Easy", medium: "Medium", hard: "Hard" },
  patterns: DEFAULT_PATTERNS,
  promos: [],
  popularTopics: [],
  video: { hosts: DEFAULT_VIDEO_HOSTS },
  // Built but off until the owner turns it on (DPDP: learners under 18; TP1 §17.2).
  peerSolutions: "off",
  supportEmail: null,
  features: Object.fromEntries(LEARN_FEATURE_IDS.map((id) => [id, FEATURES_ON.has(id)])) as Record<LearnFeatureId, boolean>,
  notices: DEFAULT_NOTICE_SETTINGS,
};

/** The bounds a saved setting is held to. */
export const LEARN_CONFIG_LIMITS = {
  freezesPerMonth: { min: 0, max: 31 },
  coin: { min: 0, max: 100_000 },
  socialProofFloor: { min: 0, max: 1_000_000 },
  levelName: 24,
  patterns: 40,
  patternName: 40,
  patternWords: 40,
  word: 40,
  promos: 6,
  promoId: 40,
  promoTitle: 80,
  promoBody: 240,
  ctaLabel: 40,
  ctaTo: 200,
  popularTopics: 12,
  topicLabel: 40,
  videoHosts: 10,
  supportEmail: 200,
} as const;

const SLUG = /^[a-z0-9][a-z0-9-]*$/;
const HOST = /^(?=.{1,253}$)([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/;
const EMAIL = /^[^\s@<>()",;:]+@([a-z0-9]([a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}$/i;
/** A Learn address: a screen and maybe a sub-route and a query, never a scheme, another host or a path up. */
const LEARN_TO = /^[a-z][a-z0-9-]*(\/[a-z0-9][a-z0-9-]*)*(\?[a-zA-Z0-9=&_.+-]*)?$/;

const COIN_KEYS = Object.keys(DEFAULT_COINS) as readonly (keyof CoinRules)[];

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const isScreenId = (value: unknown): value is LearnScreenId => typeof value === "string" && (LEARN_SCREEN_IDS as readonly string[]).includes(value);
const isState = (value: unknown): value is ScreenState => typeof value === "string" && (SCREEN_STATES as readonly string[]).includes(value);
const whole = (value: unknown, min: number, max: number): number | null =>
  typeof value === "number" && Number.isInteger(value) && value >= min && value <= max ? value : null;

const text = (value: unknown, max: number, min = 1): string | null =>
  typeof value === "string" && value.trim().length >= min && value.length <= max && value === value.trim() ? value : null;

type TP1Key = "reading" | "levelNames" | "patterns" | "promos" | "popularTopics" | "video" | "peerSolutions" | "supportEmail" | "features" | "notices";
type Reader<K extends TP1Key> = (value: unknown, problems: string[]) => LearnConfig[K] | null;

const L = LEARN_CONFIG_LIMITS;

const readReading: Reader<"reading"> = (value, problems) => {
  if (isRecord(value) && typeof value["hinglish"] === "boolean") return { hinglish: value["hinglish"] };
  problems.push("reading.hinglish: on or off");
  return null;
};

const readLevelNames: Reader<"levelNames"> = (value, problems) => {
  const out: Partial<Record<keyof LevelNames, string>> = {};
  const raw = isRecord(value) ? value : {};
  for (const key of ["easy", "medium", "hard"] as const) {
    const name = text(raw[key], L.levelName);
    if (name === null) problems.push(`levelNames.${key}: 1 to ${L.levelName} characters`);
    else out[key] = name;
  }
  if (out.easy === undefined || out.medium === undefined || out.hard === undefined) return null;
  const names = [out.easy, out.medium, out.hard].map((n) => n.toLowerCase());
  if (new Set(names).size < 3) {
    problems.push("levelNames: three different names");
    return null;
  }
  return { easy: out.easy, medium: out.medium, hard: out.hard };
};

const readPatterns: Reader<"patterns"> = (value, problems) => {
  if (!Array.isArray(value) || value.length > L.patterns) {
    problems.push(`patterns: a list of at most ${L.patterns}`);
    return null;
  }
  const out: PatternSetting[] = [];
  const names = new Set<string>();
  for (const [i, pattern] of value.entries()) {
    const name = isRecord(pattern) ? text(pattern["name"], L.patternName) : null;
    const words = isRecord(pattern) && Array.isArray(pattern["words"]) ? pattern["words"] : null;
    if (name === null) problems.push(`patterns[${i}].name: 1 to ${L.patternName} characters`);
    else if (names.has(name.toLowerCase())) problems.push(`patterns: ${name} is listed twice`);
    if (words === null || words.length === 0 || words.length > L.patternWords || !words.every((w) => typeof w === "string" && w.length <= L.word && SLUG.test(w)))
      problems.push(`patterns[${i}].words: 1 to ${L.patternWords} tag words (a-z, 0-9, -)`);
    else if (name !== null && !names.has(name.toLowerCase())) out.push({ name, words: [...new Set(words as string[])] });
    if (name !== null) names.add(name.toLowerCase());
  }
  return out.length === value.length ? out : null;
};

const readPromos: Reader<"promos"> = (value, problems) => {
  if (!Array.isArray(value) || value.length > L.promos) {
    problems.push(`promos: a list of at most ${L.promos}`);
    return null;
  }
  const out: PromoSetting[] = [];
  const ids = new Set<string>();
  for (const [i, promo] of value.entries()) {
    const before = problems.length;
    if (!isRecord(promo)) {
      problems.push(`promos[${i}]: not a card`);
      continue;
    }
    const id = typeof promo["id"] === "string" && promo["id"].length <= L.promoId && SLUG.test(promo["id"]) ? promo["id"] : null;
    if (id === null) problems.push(`promos[${i}].id: 1 to ${L.promoId} characters (a-z, 0-9, -)`);
    else if (ids.has(id)) problems.push(`promos: ${id} is listed twice`);
    if (id !== null) ids.add(id);
    if (typeof promo["enabled"] !== "boolean") problems.push(`promos[${i}].enabled: on or off`);
    if (!isScreenId(promo["screen"])) problems.push(`promos[${i}].screen: a screen of Learn`);
    const title = text(promo["title"], L.promoTitle);
    if (title === null) problems.push(`promos[${i}].title: 1 to ${L.promoTitle} characters`);
    const body = text(promo["body"], L.promoBody, 0);
    if (body === null) problems.push(`promos[${i}].body: at most ${L.promoBody} characters`);
    const cta = promo["cta"];
    let readCta: PromoSetting["cta"] = null;
    if (cta !== null && cta !== undefined) {
      const label = isRecord(cta) ? text(cta["label"], L.ctaLabel) : null;
      const to = isRecord(cta) && typeof cta["to"] === "string" && cta["to"].length <= L.ctaTo && LEARN_TO.test(cta["to"]) ? cta["to"] : null;
      if (label === null) problems.push(`promos[${i}].cta.label: 1 to ${L.ctaLabel} characters`);
      if (to === null) problems.push(`promos[${i}].cta.to: a Learn address such as plan or practice?topic=dp`);
      if (label !== null && to !== null) readCta = { label, to };
    }
    const count = promo["count"] ?? null;
    if (count !== null && !(PROMO_COUNTS as readonly unknown[]).includes(count)) problems.push(`promos[${i}].count: ${PROMO_COUNTS.join(", ")} or none`);
    if (problems.length === before)
      out.push({ id: id!, enabled: promo["enabled"] as boolean, screen: promo["screen"] as LearnScreenId, title: title!, body: body!, cta: readCta, count: count as PromoCount | null });
  }
  return out.length === value.length ? out : null;
};

const readPopularTopics: Reader<"popularTopics"> = (value, problems) => {
  if (!Array.isArray(value) || value.length > L.popularTopics) {
    problems.push(`popularTopics: a list of at most ${L.popularTopics}`);
    return null;
  }
  const out: PopularTopic[] = [];
  const tags = new Set<string>();
  for (const [i, topic] of value.entries()) {
    const tag = isRecord(topic) && typeof topic["tag"] === "string" && topic["tag"].length <= L.word && SLUG.test(topic["tag"]) ? topic["tag"] : null;
    const label = isRecord(topic) ? text(topic["label"], L.topicLabel) : null;
    if (tag === null) problems.push(`popularTopics[${i}].tag: a tag word (a-z, 0-9, -)`);
    else if (tags.has(tag)) problems.push(`popularTopics: ${tag} is listed twice`);
    if (label === null) problems.push(`popularTopics[${i}].label: 1 to ${L.topicLabel} characters`);
    if (tag !== null && label !== null && !tags.has(tag)) out.push({ tag, label });
    if (tag !== null) tags.add(tag);
  }
  return out.length === value.length ? out : null;
};

const readVideo: Reader<"video"> = (value, problems) => {
  const hosts = isRecord(value) ? value["hosts"] : null;
  if (!Array.isArray(hosts) || hosts.length > L.videoHosts || !hosts.every((h) => typeof h === "string" && HOST.test(h))) {
    problems.push(`video.hosts: at most ${L.videoHosts} host names such as www.youtube-nocookie.com`);
    return null;
  }
  return { hosts: [...new Set(hosts as string[])] };
};

const readPeerSolutions: Reader<"peerSolutions"> = (value, problems) => {
  if ((PEER_SOLUTION_STATES as readonly unknown[]).includes(value)) return value as PeerSolutionState;
  problems.push("peerSolutions: on or off");
  return null;
};

const readSupportEmail: Reader<"supportEmail"> = (value, problems) => {
  if (value === null) return null;
  if (typeof value === "string" && value.length <= L.supportEmail && EMAIL.test(value)) return value;
  problems.push("supportEmail: an email address, or none");
  return null;
};

/** A feature the setting does not name (one added since it was saved) is as it starts (off, but for FEATURES_ON); one Learn no longer has is dropped. */
const readFeatures: Reader<"features"> = (value, problems) => {
  if (!isRecord(value)) {
    problems.push("features: each on or off");
    return null;
  }
  const out: Record<string, boolean> = {};
  for (const id of LEARN_FEATURE_IDS) {
    const on = value[id];
    if (on !== undefined && typeof on !== "boolean") problems.push(`features.${id}: on or off`);
    out[id] = on === undefined ? FEATURES_ON.has(id) : on === true;
  }
  return out as Record<LearnFeatureId, boolean>;
};

const TP1_READERS: { readonly [K in TP1Key]: Reader<K> } = {
  reading: readReading,
  levelNames: readLevelNames,
  patterns: readPatterns,
  promos: readPromos,
  popularTopics: readPopularTopics,
  video: readVideo,
  peerSolutions: readPeerSolutions,
  supportEmail: readSupportEmail,
  features: readFeatures,
  notices: readNoticeSettings,
};

/**
 * The TP1 keys of a setting: each one it has, read, or the default when it has none or a wrong one; `problems`
 * names the wrong ones. A setting saved before TP1 has none of them and is right as it is.
 */
function readTP1(input: Record<string, unknown>, problems: string[]): Pick<LearnConfig, TP1Key> {
  const out: Record<string, unknown> = {};
  for (const key of Object.keys(TP1_READERS) as TP1Key[]) {
    if (!(key in input)) {
      out[key] = DEFAULT_LEARN_CONFIG[key];
      continue;
    }
    const before = problems.length;
    const read = (TP1_READERS[key] as Reader<TP1Key>)(input[key], problems);
    out[key] = problems.length === before ? read : DEFAULT_LEARN_CONFIG[key];
  }
  return out as Pick<LearnConfig, TP1Key>;
}

/**
 * What is wrong with a setting a person saves, in words the console shows; empty when it is right. Stricter than
 * `normalizeLearnConfig`: every screen once, every number whole and in bounds, at least one screen on.
 */
export function learnConfigProblems(input: unknown): readonly string[] {
  if (!isRecord(input)) return ["The setting is not an object"];
  const problems: string[] = [];
  if (typeof input["launch"] !== "boolean") problems.push("launch: on or off");
  const screens = input["screens"];
  if (!Array.isArray(screens)) problems.push("screens: a list of every screen");
  else {
    const seen = new Set<string>();
    for (const [i, screen] of screens.entries()) {
      if (!isRecord(screen) || !isScreenId(screen["id"])) {
        problems.push(`screens[${i}]: not a screen of Learn`);
        continue;
      }
      if (seen.has(screen["id"])) problems.push(`screens: ${screen["id"]} is listed twice`);
      seen.add(screen["id"]);
      if (!isState(screen["state"])) problems.push(`screens: ${screen["id"]} is on, soon or off`);
      if (typeof screen["signIn"] !== "boolean") problems.push(`screens: ${screen["id"]} needs sign-in or not`);
    }
    const missing = LEARN_SCREEN_IDS.filter((id) => !seen.has(id));
    if (missing.length > 0) problems.push(`screens: ${missing.join(", ")} missing`);
    if (!screens.some((s) => isRecord(s) && s["state"] === "on")) problems.push("screens: at least one screen is on");
  }
  const f = LEARN_CONFIG_LIMITS.freezesPerMonth;
  if (whole(input["freezesPerMonth"], f.min, f.max) === null) problems.push(`freezesPerMonth: a whole number from ${f.min} to ${f.max}`);
  const coins = input["coins"];
  if (!isRecord(coins)) problems.push("coins: the coin rules");
  // `mcq` came later (TP2): a setting saved by a page opened before reads as the default.
  else for (const key of COIN_KEYS) if (!(key === "mcq" && coins[key] === undefined) && whole(coins[key], LEARN_CONFIG_LIMITS.coin.min, LEARN_CONFIG_LIMITS.coin.max) === null) problems.push(`coins.${key}: a whole number from 0 to ${LEARN_CONFIG_LIMITS.coin.max}`);
  const p = LEARN_CONFIG_LIMITS.socialProofFloor;
  if (whole(input["socialProofFloor"], p.min, p.max) === null) problems.push(`socialProofFloor: a whole number from ${p.min} to ${p.max}`);
  readTP1(input, problems);
  return problems;
}

/**
 * Any stored or served value as a whole setting: what it has right is kept, the rest is the default. A screen it
 * does not list (one added to Learn after it was saved) comes after the ones it lists, as the default has it; a
 * screen it names that Learn no longer has is dropped. "Study plans" was one page with Practice until it had its own: a
 * setting saved before it has it after Practice, on, soon or off as Practice is. "ML Problems" and "Web Problems" came
 * after Problems too (28 Dec 2026): a setting saved before has them after it, off until staff turn each on; the leaderboard, a tab of Achievements
 * until it had its own, after Contests as Achievements is (it shows while its feature is on too, `leaderboardShows`). Never throws: null, a string, an older shape all give a setting.
 */
export function normalizeLearnConfig(input: unknown): LearnConfig {
  if (!isRecord(input)) return DEFAULT_LEARN_CONFIG;
  const screens: LearnScreenSetting[] = [];
  const seen = new Set<string>();
  if (Array.isArray(input["screens"])) {
    for (const screen of input["screens"]) {
      if (!isRecord(screen) || !isScreenId(screen["id"]) || seen.has(screen["id"])) continue;
      const fallback = DEFAULT_LEARN_CONFIG.screens.find((s) => s.id === screen["id"])!;
      seen.add(screen["id"]);
      screens.push({
        id: screen["id"],
        state: isState(screen["state"]) ? screen["state"] : fallback.state,
        signIn: typeof screen["signIn"] === "boolean" ? screen["signIn"] : fallback.signIn,
      });
    }
  }
  const practice = screens.findIndex((s) => s.id === "practice");
  if (practice !== -1 && !seen.has("study-plans")) {
    seen.add("study-plans");
    screens.splice(practice + 1, 0, { ...screens[practice]!, id: "study-plans" });
  }
  // Off: the page waits for its problems, and staff say when it opens.
  for (const [id, after] of [["ml", "practice"], ["web", "ml"]] as const) {
    if (seen.has(id)) continue;
    const place = screens.findIndex((s) => s.id === after);
    if (place === -1) continue;
    seen.add(id);
    screens.splice(place + 1, 0, { id, state: "off", signIn: screens[place]!.signIn });
  }
  const contests = screens.findIndex((s) => s.id === "contests");
  const achievements = screens.find((s) => s.id === "achievements");
  if (achievements !== undefined && !seen.has("leaderboard")) {
    seen.add("leaderboard");
    screens.splice(contests === -1 ? screens.length : contests + 1, 0, { ...achievements, id: "leaderboard" });
  }
  for (const fallback of DEFAULT_LEARN_CONFIG.screens) if (!seen.has(fallback.id)) screens.push(fallback);
  // Nothing on would leave Learn empty: the default's screens instead.
  const shown = screens.some((s) => s.state === "on") ? screens : DEFAULT_LEARN_CONFIG.screens;
  const rawCoins = isRecord(input["coins"]) ? input["coins"] : {};
  const coins = Object.fromEntries(COIN_KEYS.map((key) => [key, whole(rawCoins[key], LEARN_CONFIG_LIMITS.coin.min, LEARN_CONFIG_LIMITS.coin.max) ?? DEFAULT_COINS[key]])) as unknown as CoinRules;
  const f = LEARN_CONFIG_LIMITS.freezesPerMonth;
  const p = LEARN_CONFIG_LIMITS.socialProofFloor;
  return {
    launch: typeof input["launch"] === "boolean" ? input["launch"] : DEFAULT_LEARN_CONFIG.launch,
    screens: shown,
    freezesPerMonth: whole(input["freezesPerMonth"], f.min, f.max) ?? DEFAULT_LEARN_CONFIG.freezesPerMonth,
    coins,
    socialProofFloor: whole(input["socialProofFloor"], p.min, p.max) ?? DEFAULT_LEARN_CONFIG.socialProofFloor,
    ...readTP1(input, []),
  };
}

/** Whether a feature is on for this site (`features`). */
export const featureOn = (config: Pick<LearnConfig, "features">, id: LearnFeatureId): boolean => config.features[id];

/** The leaderboard's page needs its screen and its feature: a site that has not opened the board has nothing to show there. */
export const leaderboardShows = (config: Pick<LearnConfig, "features" | "screens">): boolean => config.features.leaderboard && config.screens.some((s) => s.id === "leaderboard" && s.state === "on");

/** A problem's level in Learn's words (`levelNames`). */
export const levelName = (difficulty: "easy" | "medium" | "hard", config: Pick<LearnConfig, "levelNames">): string => config.levelNames[difficulty];

/** A tag as a slug: lower case, words joined by "-" (how patterns and the dashboard's popular topics name a tag). */
export const tagSlug = (tag: string): string =>
  tag
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** The patterns a problem's tags name, in the setting's order (`patterns`; api/src/patterns.ts before TP1). */
export function patternsOfTags(tags: readonly string[], patterns: readonly PatternSetting[] = DEFAULT_PATTERNS): readonly string[] {
  const slugs = tags.map(tagSlug);
  return patterns.filter((p) => p.words.some((w) => slugs.includes(w))).map((p) => p.name);
}

/** What a problem may be about that is no pattern: said beside staff's patterns wherever a learner reads topics. */
const PLAIN_TOPICS: readonly PatternSetting[] = [
  { name: "Arrays", words: ["arrays", "array"] },
  { name: "Loops and conditions", words: ["loops", "for-loop", "while-loop", "nested-loops", "if-else", "conditions"] },
  { name: "Functions", words: ["functions"] },
  { name: "Simulation", words: ["simulation"] },
];

/** Tags for whoever writes and plans the problems: a stage, a subject, a language, a kind of set. No topic a learner would look for. */
const NOT_A_TOPIC = /^(?:s\d{1,2}|dsa|cp|sql|java|c|c\+\+|cpp|python|javascript|revision|stretch|ladder-.*)$/i;
/** A problem's tags without those. */
export const readableTags = (tags: readonly string[]): readonly string[] => tags.filter((tag) => !NOT_A_TOPIC.test(tag));

/** What ML and web writers shorten: written in capitals in a topic's name. */
const CAPITALS = /\b(?:ab|ai|api|auc|bfs|bleu|bpe|cnn|css|ctc|dom|dqn|elo|em|gan|gmm|gpt|gpu|gru|html|http|iou|iqr|js|kl|knn|kv|llm|lora|lstm|mae|map|mcmc|mdp|ml|mlp|moe|mse|ndcg|nlp|nms|pca|ppo|rag|rl|rlhf|rnn|roc|rmse|sgd|svd|svm|ui|url|vae)\b/g;
/** A tag of an ML or a web problem as a name: `linear-algebra` is "Linear algebra", `pca` "PCA". */
const topicWords = (tag: string): string => {
  const words = tag.trim().toLowerCase().replace(/[-_\s]+/g, " ").replace(CAPITALS, (w) => w.toUpperCase());
  return words.charAt(0).toUpperCase() + words.slice(1);
};

/**
 * A problem's topics as every page says them, each once: `names` (its patterns, by staff's list) and the plain ones. An
 * SQL problem's subjects (joins, grouping) are named by no list, so its tags stand beside the names; so are an ML or a web problem's (told by its slug), its tags being its chapter's plain topics. Of any other problem, tags also say its stage (`s1`), its types (`64-bit`) and
 * what to watch for, which are no topics.
 */
export function topicsToRead(problem: { readonly slug?: string; readonly tags: readonly string[]; readonly languages?: readonly string[] }, names: readonly string[]): readonly string[] {
  if (problem.slug !== undefined && familyOf(problem.slug) !== "dsa") return [...new Set(readableTags(problem.tags).filter((tag) => !/^(?:m\d{1,2}|ml|web|numpy)$/i.test(tag)).map(topicWords))];
  const named = [...new Set([...names, ...patternsOfTags(problem.tags, PLAIN_TOPICS)])];
  if (problem.languages?.includes("sql") !== true && !problem.tags.includes("sql")) return named;
  const said = new Set(named.map(tagSlug));
  return [...new Set([...named, ...readableTags(problem.tags).filter((tag) => !said.has(tagSlug(tag)))])];
}

/** The one topic a list has room for beside a problem's name: the first of those, by the list every site starts with. */
export const topicToRead = (problem: { readonly slug?: string; readonly tags: readonly string[]; readonly languages?: readonly string[] }): string | undefined => topicsToRead(problem, patternsOfTags(problem.tags))[0];

/**
 * May a video play inside Learn: https, a host in `video.hosts` that is also one of `DEFAULT_VIDEO_HOSTS`; anything
 * else opens as a link. The page's content security policy lets frames come from the default hosts only (api
 * `page-headers.ts`, `VIDEO_FRAME_ORIGINS`): a host the admin adds beyond them would play nothing (a frame the
 * browser blocks), so it opens as a link until that policy is widened with it.
 */
export function videoEmbeddable(url: string, config: Pick<LearnConfig, "video">): boolean {
  try {
    const u = new URL(url);
    return u.protocol === "https:" && u.username === "" && u.password === "" && u.port === "" && config.video.hosts.includes(u.hostname) && DEFAULT_VIDEO_HOSTS.includes(u.hostname);
  } catch {
    return false;
  }
}

/** A count to show publicly, or null below the floor (DESIGN-SYSTEM §9: real numbers, hidden while small). */
export const socialProof = (count: number, config: Pick<LearnConfig, "socialProofFloor">): number | null => (count >= config.socialProofFloor && count > 0 ? count : null);

// TP1 lanes: helpers over the TP1 keys above, each lane in its own block (a new key is the coordinator's: TP1-PLAN §0.8).
// ---- TP1 L4a ----
// ---- end L4a ----
// ---- TP1 L5a ----
// ---- end L5a ----
// ---- TP1 L5b ----
// ---- end L5b ----
