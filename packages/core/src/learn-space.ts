/**
 * My Space, profile, companies and experiences (TP4): the shapes and pure rules the API, the console and Learn share. Lane D's own file (migration 0110;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 */

// --- the profile ----------------------------------------------------------------------------------------

/** The profile's sections, in the order a site starts with. Main column first, then the side column. */
export const PROFILE_SECTION_IDS = ["proof", "consistency", "contests", "badges", "built", "projects", "progress", "topics", "skills", "work", "education", "coding", "social", "other"] as const;
export type ProfileSectionId = (typeof PROFILE_SECTION_IDS)[number];
/** Shown to others only on `/u/<username>`, and only once the owner agreed to the words that name them: the version of the notice that first did. */
export const PROFILE_PAGE_NOTICE: Readonly<Partial<Record<ProfileSectionId, number>>> = { proof: 2, contests: 2, built: 3 };
/** Which column a section stands in. */
export const PROFILE_MAIN: readonly ProfileSectionId[] = ["consistency", "badges", "projects"];

export const PROFILE_COVERS = ["paper", "ink", "marigold", "leaf", "river", "dusk"] as const;
export type ProfileCover = (typeof PROFILE_COVERS)[number];

export interface ProfileProject {
  readonly title: string;
  readonly what: string;
  readonly link: string;
  readonly tech: readonly string[];
}
export interface ProfileWork {
  readonly place: string;
  readonly role: string;
  /** YYYY-MM. */
  readonly from: string;
  /** YYYY-MM; null: still there. */
  readonly to: string | null;
  readonly what: string;
}
export interface ProfileStudy {
  readonly place: string;
  readonly course: string;
  readonly from: string;
  readonly to: string | null;
}
export interface ProfileLink {
  readonly label: string;
  readonly url: string;
}
/** What a learner writes about themselves. */
export interface ProfileBody {
  readonly headline: string;
  readonly about: string;
  readonly cover: ProfileCover;
  readonly skills: readonly string[];
  readonly projects: readonly ProfileProject[];
  readonly work: readonly ProfileWork[];
  readonly education: readonly ProfileStudy[];
  readonly coding: readonly ProfileLink[];
  readonly social: readonly ProfileLink[];
  readonly other: readonly ProfileLink[];
  /** Sections the learner keeps from others when their profile is open. */
  readonly keptBack: readonly ProfileSectionId[];
  /** A search engine may list the open page. Off until the learner says so. */
  readonly listed: boolean;
}

export const PROFILE_LIMITS = { headline: 80, about: 400, skills: 30, skill: 30, projects: 8, work: 10, education: 6, links: 8, name: 100, what: 400, url: 300, label: 40, tech: 8 } as const;

export const EMPTY_PROFILE: ProfileBody = { headline: "", about: "", cover: "paper", skills: [], projects: [], work: [], education: [], coding: [], social: [], other: [], keptBack: [], listed: false };

/** The words a learner agrees to when they open their profile; a new version asks again. 3: the projects they did here (`built`), where a site has them. */
export const PROFILE_NOTICE_VERSION = 3;

const record = (value: unknown): Readonly<Record<string, unknown>> => (typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Readonly<Record<string, unknown>>) : {});
const list = (value: unknown): readonly unknown[] => (Array.isArray(value) ? value : []);
const text = (value: unknown, max: number): string => (typeof value === "string" ? value.trim().slice(0, max) : "");
const MONTH = /^\d{4}-(0[1-9]|1[0-2])$/;
const month = (value: unknown): string | null => (typeof value === "string" && MONTH.test(value) ? value : null);

/** An address a profile may link to: https, with a host, and no name or password in it. */
export function profileUrl(value: unknown): string | null {
  const raw = text(value, PROFILE_LIMITS.url + 1);
  if (raw === "" || raw.length > PROFILE_LIMITS.url) return null;
  let url: URL;
  try {
    url = new URL(raw);
  } catch {
    return null;
  }
  return url.protocol === "https:" && url.hostname.includes(".") && url.username === "" && url.password === "" ? url.href : null;
}

const words = (value: unknown, most: number, max: number): readonly string[] => {
  const seen = new Set<string>();
  const out: string[] = [];
  for (const raw of list(value)) {
    const word = text(raw, max);
    if (word === "" || seen.has(word.toLowerCase())) continue;
    seen.add(word.toLowerCase());
    out.push(word);
    if (out.length === most) break;
  }
  return out;
};

const links = (value: unknown): readonly ProfileLink[] =>
  list(value)
    .flatMap((raw) => {
      const r = record(raw);
      const url = profileUrl(r["url"]);
      return url === null ? [] : [{ label: text(r["label"], PROFILE_LIMITS.label) || new URL(url).hostname, url }];
    })
    .slice(0, PROFILE_LIMITS.links);

/** A stored or sent profile as it is used: known keys, within the limits; anything else is left out. */
export function normalizeProfile(input: unknown): ProfileBody {
  const r = record(input);
  const cover = PROFILE_COVERS.find((c) => c === r["cover"]) ?? EMPTY_PROFILE.cover;
  return {
    headline: text(r["headline"], PROFILE_LIMITS.headline),
    about: text(r["about"], PROFILE_LIMITS.about),
    cover,
    skills: words(r["skills"], PROFILE_LIMITS.skills, PROFILE_LIMITS.skill),
    projects: list(r["projects"])
      .flatMap((raw) => {
        const p = record(raw);
        const title = text(p["title"], PROFILE_LIMITS.name);
        return title === "" ? [] : [{ title, what: text(p["what"], PROFILE_LIMITS.what), link: profileUrl(p["link"]) ?? "", tech: words(p["tech"], PROFILE_LIMITS.tech, PROFILE_LIMITS.skill) }];
      })
      .slice(0, PROFILE_LIMITS.projects),
    work: list(r["work"])
      .flatMap((raw) => {
        const w = record(raw);
        const place = text(w["place"], PROFILE_LIMITS.name);
        const from = month(w["from"]);
        return place === "" || from === null ? [] : [{ place, role: text(w["role"], PROFILE_LIMITS.name), from, to: month(w["to"]), what: text(w["what"], PROFILE_LIMITS.what) }];
      })
      .slice(0, PROFILE_LIMITS.work),
    education: list(r["education"])
      .flatMap((raw) => {
        const e = record(raw);
        const place = text(e["place"], PROFILE_LIMITS.name);
        const from = month(e["from"]);
        return place === "" || from === null ? [] : [{ place, course: text(e["course"], PROFILE_LIMITS.name), from, to: month(e["to"]) }];
      })
      .slice(0, PROFILE_LIMITS.education),
    coding: links(r["coding"]),
    social: links(r["social"]),
    other: links(r["other"]),
    keptBack: PROFILE_SECTION_IDS.filter((id) => list(r["keptBack"]).includes(id)),
    listed: r["listed"] === true,
  };
}

// --- the year of activity -------------------------------------------------------------------------------

/** One day a learner did something, India's date. Days with nothing are left out. */
export interface ActivityDay {
  readonly day: string;
  /** Code problems solved that day (each problem once a day). */
  readonly problems: number;
  readonly quizzes: number;
  readonly lessons: number;
  readonly contests: number;
}
const DAY_MS = 86_400_000;

export interface ActivityTotals {
  /** Everything counted in the window. */
  readonly contributions: number;
  readonly activeDays: number;
  readonly contests: number;
}
/** With the learner's streak, as the flame and Achievements count it (a day off does not break it): not worked out from the days here. */
export interface ProfileTotals extends ActivityTotals {
  readonly bestRun: number;
  readonly currentRun: number;
}

export function activityTotals(days: readonly ActivityDay[]): ActivityTotals {
  const active = new Set(days.filter((d) => d.problems + d.quizzes + d.lessons + d.contests > 0).map((d) => d.day));
  const sum = (of: (d: ActivityDay) => number) => days.reduce((n, d) => n + of(d), 0);
  return { contributions: sum((d) => d.problems + d.quizzes + d.lessons + d.contests), activeDays: active.size, contests: sum((d) => d.contests) };
}

// --- smart lists ----------------------------------------------------------------------------------------

export const SMART_STATUS = ["any", "unsolved", "tried", "solved", "saved"] as const;
export type SmartStatus = (typeof SMART_STATUS)[number];
export const SMART_ORDERS = ["usual", "easy_first", "hard_first", "most_asked", "longest_ago"] as const;
export type SmartOrder = (typeof SMART_ORDERS)[number];
export const COMPANY_WINDOWS = ["30", "60", "90", "all"] as const;
export type CompanyWindow = (typeof COMPANY_WINDOWS)[number];
type Level = "easy" | "medium" | "hard";
const LEVELS: readonly Level[] = ["easy", "medium", "hard"];

/** A list that fills itself: which code problems, in what order, how many. Read again each time it is opened. */
export interface SmartRule {
  /** `tried`: submitted to and not solved. `saved`: in one of the learner's own lists. */
  readonly status: SmartStatus;
  /** Empty: every level. */
  readonly levels: readonly Level[];
  /** Problem tags; empty: every topic. */
  readonly topics: readonly string[];
  /** A company's slug: only what it was reported asking within `window`. */
  readonly company: string | null;
  readonly window: CompanyWindow;
  /** Solved, or last tried, at least this many days ago (to do again); 0: whenever. */
  readonly daysAgo: number;
  readonly order: SmartOrder;
  readonly limit: number;
}
export const SMART_LIMIT = { min: 1, max: 100, usual: 25 } as const;

const whole = (value: unknown, min: number, max: number, usual: number): number => (typeof value === "number" && Number.isFinite(value) ? Math.min(max, Math.max(min, Math.round(value))) : usual);
const SLUG = /^[a-z0-9][a-z0-9-]{0,79}$/;

export function normalizeSmartRule(input: unknown): SmartRule {
  const r = record(input);
  return {
    status: SMART_STATUS.find((s) => s === r["status"]) ?? "unsolved",
    levels: LEVELS.filter((l) => list(r["levels"]).includes(l)),
    topics: words(r["topics"], 10, 60),
    company: typeof r["company"] === "string" && SLUG.test(r["company"]) ? r["company"] : null,
    window: COMPANY_WINDOWS.find((w) => w === r["window"]) ?? "all",
    daysAgo: whole(r["daysAgo"], 0, 365, 0),
    order: SMART_ORDERS.find((o) => o === r["order"]) ?? "usual",
    limit: whole(r["limit"], SMART_LIMIT.min, SMART_LIMIT.max, SMART_LIMIT.usual),
  };
}

export interface SmartProblem {
  readonly id: string;
  readonly difficulty: Level;
  readonly tags: readonly string[];
}
/** What a rule is worked out from: the learner's own standing, and the company's reports when the rule names one. */
export interface SmartState {
  readonly solved: ReadonlySet<string>;
  readonly tried: ReadonlySet<string>;
  readonly saved: ReadonlySet<string>;
  /** The learner's last submission to each problem, in milliseconds. */
  readonly lastAt: ReadonlyMap<string, number>;
  /** How often the rule's company was reported asking each problem in its window; null when the rule names no company. */
  readonly asked: ReadonlyMap<string, number> | null;
  readonly now: number;
}

/** The problems a rule means, from the site's published code problems in their usual order. */
export function smartPick<P extends SmartProblem>(rule: SmartRule, pool: readonly P[], state: SmartState): readonly P[] {
  const topics = new Set(rule.topics.map((t) => t.toLowerCase()));
  const picked = pool.filter((p) => {
    if (rule.levels.length > 0 && !rule.levels.includes(p.difficulty)) return false;
    if (topics.size > 0 && !p.tags.some((t) => topics.has(t.toLowerCase()))) return false;
    if (rule.company !== null && !(state.asked?.has(p.id) ?? false)) return false;
    if (rule.status === "unsolved" && state.solved.has(p.id)) return false;
    if (rule.status === "solved" && !state.solved.has(p.id)) return false;
    if (rule.status === "tried" && (!state.tried.has(p.id) || state.solved.has(p.id))) return false;
    if (rule.status === "saved" && !state.saved.has(p.id)) return false;
    if (rule.daysAgo > 0) {
      const last = state.lastAt.get(p.id);
      if (last === undefined || state.now - last < rule.daysAgo * DAY_MS) return false;
    }
    return true;
  });
  const level = (p: P) => LEVELS.indexOf(p.difficulty);
  const by: Readonly<Record<SmartOrder, (a: P, b: P) => number>> = {
    usual: () => 0,
    easy_first: (a, b) => level(a) - level(b),
    hard_first: (a, b) => level(b) - level(a),
    most_asked: (a, b) => (state.asked?.get(b.id) ?? 0) - (state.asked?.get(a.id) ?? 0),
    longest_ago: (a, b) => (state.lastAt.get(a.id) ?? Infinity) - (state.lastAt.get(b.id) ?? Infinity) || 0,
  };
  // Array.sort keeps the pool's order among equals.
  return [...picked].sort(by[rule.order]).slice(0, rule.limit);
}

/** The recipes a site starts with, until staff change them. */
export const DEFAULT_RECIPES: readonly { readonly id: string; readonly title: string; readonly what: string; readonly rule: SmartRule }[] = [
  { id: "finish", title: "Tried, not solved", what: "Problems you submitted to and have not passed yet.", rule: normalizeSmartRule({ status: "tried", order: "longest_ago", limit: 25 }) },
  { id: "again", title: "Solve again", what: "Solved over 30 days ago, the oldest first.", rule: normalizeSmartRule({ status: "solved", daysAgo: 30, order: "longest_ago", limit: 20 }) },
  { id: "easy-start", title: "Easy ones left", what: "Easy problems you have not solved.", rule: normalizeSmartRule({ status: "unsolved", levels: ["easy"], limit: 25 }) },
  { id: "hard-push", title: "Hard ones left", what: "Hard problems you have not solved.", rule: normalizeSmartRule({ status: "unsolved", levels: ["hard"], limit: 15 }) },
  { id: "saved-left", title: "Saved, still to do", what: "Everything in your lists that you have not solved.", rule: normalizeSmartRule({ status: "saved", order: "easy_first", limit: 50 }) },
];

// --- what staff set -------------------------------------------------------------------------------------

export interface SpaceSettings {
  readonly profile: {
    readonly intro: string;
    readonly sections: readonly { readonly id: ProfileSectionId; readonly on: boolean }[];
  };
  readonly lists: { readonly intro: string };
  readonly posts: { readonly intro: string };
  readonly companies: {
    readonly title: string;
    readonly intro: string;
    readonly windows: readonly CompanyWindow[];
    /** The window a page opens on; one of `windows`. */
    readonly first: CompanyWindow;
  };
  readonly experiences: {
    readonly title: string;
    readonly intro: string;
    /** The card on the home page, and how many write-ups it names (0: the counts alone). */
    readonly card: boolean;
    readonly cardCount: number;
    /** The kinds of round the form offers. */
    readonly rounds: readonly string[];
    /** What a good write-up has, beside the form. */
    readonly guide: readonly string[];
  };
}

export const DEFAULT_SPACE_SETTINGS: SpaceSettings = {
  profile: { intro: "What you did here, and what you want others to know.", sections: PROFILE_SECTION_IDS.map((id) => ({ id, on: true })) },
  lists: { intro: "Problems you put together: for a company's test, a weak topic, a Sunday's revision." },
  posts: { intro: "Everything you wrote for others, and where it stands." },
  companies: { title: "Prepare for a company", intro: "What each company was reported asking, most asked first.", windows: ["30", "60", "90", "all"], first: "90" },
  experiences: {
    title: "Interview experiences",
    intro: "Round by round, from people who sat the interview. Our team reads each one before it is shown.",
    card: true,
    cardCount: 3,
    rounds: ["Online test", "Coding", "System design", "Core subjects", "Managerial", "HR"],
    guide: ["Say what was asked in each round, as closely as you remember.", "Link the problems on this site that match.", "Say what you would do differently.", "Leave out interviewers' names and phone numbers."],
  },
};

const said = (value: unknown, max: number, usual: string): string => (typeof value === "string" ? value.trim().slice(0, max) || usual : usual);
/** A line staff may leave out: empty stays empty. */
const line = (value: unknown, max: number, usual: string): string => (typeof value === "string" ? value.trim().slice(0, max) : usual);

/** A stored or sent setting as it is used: every section once, known windows only, words within their limits. */
export function normalizeSpaceSettings(input: unknown): SpaceSettings {
  const d = DEFAULT_SPACE_SETTINGS;
  const r = record(input);
  const profile = record(r["profile"]);
  const companies = record(r["companies"]);
  const experiences = record(r["experiences"]);
  const sections: { id: ProfileSectionId; on: boolean }[] = [];
  for (const raw of list(profile["sections"])) {
    const s = record(raw);
    const id = PROFILE_SECTION_IDS.find((x) => x === s["id"]);
    if (id !== undefined && !sections.some((x) => x.id === id)) sections.push({ id, on: s["on"] !== false });
  }
  for (const s of d.profile.sections) if (!sections.some((x) => x.id === s.id)) sections.push({ ...s });
  const asked = COMPANY_WINDOWS.filter((w) => list(companies["windows"]).includes(w));
  const windows = asked.length === 0 ? d.companies.windows : asked;
  const rounds = words(experiences["rounds"], 12, 40);
  return {
    profile: { intro: line(profile["intro"], 200, d.profile.intro), sections },
    lists: { intro: line(record(r["lists"])["intro"], 200, d.lists.intro) },
    posts: { intro: line(record(r["posts"])["intro"], 200, d.posts.intro) },
    companies: {
      title: said(companies["title"], 80, d.companies.title),
      intro: line(companies["intro"], 200, d.companies.intro),
      windows,
      first: windows.find((w) => w === companies["first"]) ?? (windows.includes(d.companies.first) ? d.companies.first : windows[0]!),
    },
    experiences: {
      title: said(experiences["title"], 80, d.experiences.title),
      intro: line(experiences["intro"], 300, d.experiences.intro),
      card: experiences["card"] !== false,
      cardCount: whole(experiences["cardCount"], 0, 6, d.experiences.cardCount),
      rounds: rounds.length === 0 ? d.experiences.rounds : rounds,
      guide: Array.isArray(experiences["guide"]) ? words(experiences["guide"], 8, 200) : d.experiences.guide,
    },
  };
}
