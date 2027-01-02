import type { CourseCard, LearnConfig, OwnFamily, SheetCard } from "@parikshaa/core";
import { LearnCatalogStore, LearnCountsStore, LearnLabsStore, LearnProjectsStore, LearnStageTestsStore, type PracticeSite, type CountedSample } from "@parikshaa/store";
import { FAMILY_TRACKS } from "./content/family-tracks.js";
import { LearnCatalog } from "./learn-catalog.js";
import type { LearnContests } from "./learn-contests.js";
import type { LaneBase } from "./learn-lane-base.js";
import type { HomeCard, HomeLive, HomeProjects, HomeTone, HomeTrack } from "./public-home.js";
import { learnHref } from "./public-html.js";
import { familySlugs } from "./problem-families.js";
import { TUTOR_COMING_SOON } from "./sahayak.js";

/**
 * What the home page draws of the site itself (public-home.ts): each kind of problem with its path, its courses, a plan's
 * first problems, the companies it has rounds in the style of, its projects and labs, its question counts, the next
 * contest and the stages. All of it is read; a part that cannot be
 * read just now is left out and the log says which, so the page itself always opens.
 */

/** The mock's six (docs/learn/mock-v8), the first ones a site has; others follow in the catalogue's order. */
const FIRST_COURSES = ["learn-python", "learn-java", "learn-cpp", "learn-javascript", "learn-c", "learn-pandas", "dsa-cpp", "cp-cpp", "track-cpp", "dsa-java", "sql"];
const COURSES = 6;
/** Whose first problems stand on the home page: the first of these the site has, else its first sheet. */
const FIRST_PLANS = ["interview-75", "interview-150", "first-50"];
const PLAN_ROWS = 6;
const COMPANY_TRACK = "company-mocks";
const MAIN_TRACK = "dsa-cp";
const MAX_ROUNDS = 28;
const NUMBERS = 4;

/** The drawing and the colour of a course (web learn/catalog-look.ts has the same pairs). */
const LOOKS: Readonly<Record<string, readonly [picture: string, tone: HomeTone]>> = {
  "track-cpp": ["rocket", "blue"],
  "track-java": ["rocket", "red"],
  "dsa-cpp": ["dsa-cpp", "blue"],
  "dsa-java": ["dsa-java", "red"],
  "cp-cpp": ["icpc", "red"],
  "cp-java": ["cp", "gold"],
  sql: ["dbms", "blue"],
  "learn-pandas": ["pandas", "violet"],
  "learn-numpy": ["numpy", "violet"],
};
const BY_LANG: Readonly<Record<string, readonly [string, HomeTone]>> = { c: ["c", "sky"], cpp: ["cpp", "blue"], java: ["java", "red"], python: ["python", "sky"], javascript: ["js", "gold"] };
const look = (c: Pick<CourseCard, "slug" | "codeLang">) => LOOKS[c.slug] ?? BY_LANG[c.codeLang ?? ""] ?? (["books", "violet"] as const);
const PLAN_LOOK: Readonly<Record<string, string>> = { "interview-75": "p75", "interview-150": "p150", "first-50": "first" };

/** The stages in English; the curriculum's own titles are in Hinglish. */
const STAGES: Readonly<Record<string, string>> = {
  S0: "Getting started",
  S1: "Foundations 1",
  S2: "Foundations 2",
  S3: "The language's library",
  S4: "Arrays, hashing and searching",
  S5: "Recursion, lists, stacks and heaps",
  S6: "Trees and graphs",
  S7: "Dynamic programming",
  S8: "Interview mastery",
  S9: "Pupil to Specialist",
  S10: "Specialist to Expert",
  S11: "Expert to Candidate Master",
  S12: "Contest craft and ICPC",
  S13: "Candidate Master to Master",
};

/** "Learn Python by solving" under a heading that says it already: "Python"; and its count stands on a line of its own. */
const shortTitle = (title: string) => title.replace(/^(?:Learn )?(.+) by solving$/, "$1");
const withoutCount = (sub: string) => sub.replace(/^[\d,]+ problems: (.)/, (_, c: string) => c.toUpperCase());

type OwnTrack = Pick<HomeTrack, "id" | "name" | "tone" | "asked" | "line"> & { readonly screen: string };
/** The kinds of problems, in the order the home page has them, and the screen each opens. The counts and titles are the site's. */
const DSA: OwnTrack = { id: "dsa", screen: "practice", name: "DSA", tone: "blue", asked: "Online tests and coding rounds", line: "Arrays to graphs and dynamic programming, then contest level." };
const SQL: OwnTrack = { id: "sql", screen: "sql", name: "SQL", tone: "orange", asked: "Data, analyst and backend rounds", line: "From a first SELECT to window functions. The judge runs your query on hidden tables." };
const SQL_TRACK = "sql";
const FAMILIES: Readonly<Record<OwnFamily, OwnTrack>> = {
  lld: { id: "lld", screen: "lld", name: "Low-level design", tone: "navy", asked: "Machine coding and design rounds", line: "Classes that work together, SOLID, the patterns, then whole small systems." },
  hld: { id: "hld", screen: "hld", name: "System design", tone: "gold", asked: "System design rounds", line: "Scope, numbers, data, cache and queues, and designs that a simulator runs." },
  web: { id: "web", screen: "web", name: "Web", tone: "teal", asked: "Frontend and full-stack rounds", line: "HTML, CSS, React, Node, Express and MongoDB: pages and servers to build and mend." },
  ml: { id: "ml", screen: "ml", name: "Machine learning", tone: "violet", asked: "ML and AI engineer rounds", line: "Built by hand: from your first array to transformers and research papers." },
  fde: { id: "fde", screen: "fde", name: "Forward deployed", tone: "pink", asked: "FDE rounds: code, data and customer cases", line: "The engineer who sits with the customer: messy data, APIs, AI apps and cases." },
};
const LEVELS = ["easy", "medium", "hard"] as const;

const LEAD_PROJECT = "prj-seat-hold";
/** One of each kind, the first ones a site has; others follow in the site's order. */
const FIRST_PROJECTS = ["prj-lru-cache-service", "prj-never-logs-out", "prj-exam-seating", "prj-asks-first"];
const PROJECT_CARDS = 4;
const SAMPLE_LAB = "lab-mandi-prices";

/** The sections of quiz questions, by the tag a question carries. */
const SUBJECTS = [
  ["aptitude-quant", "Quantitative aptitude", "Numbers, percentages, speed, work and chance.", "math", "violet", "aptitude"],
  ["aptitude-logical", "Reasoning", "Series, codes, seating and puzzles.", "patterns", "green", "aptitude"],
  ["aptitude-verbal", "Verbal ability", "Reading, grammar and words.", "book", "orange", "aptitude"],
  ["cs-dbms", "DBMS", "Tables, keys, SQL joins, normal forms and transactions.", "dbms", "blue", "core-cs"],
  ["cs-cn", "Computer networks", "Layers, addresses, TCP, DNS and HTTP.", "cn", "sky", "core-cs"],
  ["cs-os", "Operating systems", "Processes, scheduling, locks and memory.", "os", "teal", "core-cs"],
] as const satisfies readonly (readonly [tag: string, title: string, sub: string, picture: string, tone: HomeTone, screen: string])[];

const count = (n: number) => new Intl.NumberFormat("en-IN").format(n);
const problemsOf = (c: CourseCard | SheetCard) => (c.stats.problems === 0 ? (c.stats.quizzes === 0 ? "" : `${count(c.stats.quizzes)} questions`) : `${count(c.stats.problems)} problems`);
export const companySlug = (company: string): string => company.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/** Seat Hold with its checks, and one of each other kind; on a site with none of these, its own first ones. */
function projectsOf(all: Awaited<ReturnType<LearnProjectsStore["projects"]>>, href: (to: string) => string): HomeProjects | null {
  if (all.length === 0) return null;
  const to = (id: string) => href(`build/${id.replace(/^prj-/, "")}`);
  const lead = all.find((p) => p.id === LEAD_PROJECT);
  const place = (id: string) => (FIRST_PROJECTS.includes(id) ? FIRST_PROJECTS.indexOf(id) : FIRST_PROJECTS.length);
  return {
    total: all.length,
    href: href("build"),
    lead: lead === undefined ? null : { title: lead.title, summary: lead.summary, href: to(lead.id) },
    cards: all.filter((p) => p !== lead).sort((a, b) => place(a.id) - place(b.id)).slice(0, PROJECT_CARDS).map((p) => ({ title: p.title, summary: p.summary, href: to(p.id), kind: p.kind, minutes: p.minutes, level: p.difficulty })),
  };
}

export class PublicHome {
  readonly #base: LaneBase;
  readonly #catalog: LearnCatalog;
  readonly #counts: LearnCountsStore;
  readonly #tests: LearnStageTestsStore;
  readonly #contests: Pick<LearnContests, "list"> | null;
  readonly #projects: LearnProjectsStore;
  readonly #labs: LearnLabsStore;

  constructor(base: LaneBase, contests: Pick<LearnContests, "list"> | null) {
    this.#base = base;
    this.#catalog = new LearnCatalog({ prep: base.prep, store: new LearnCatalogStore(base.sql) });
    this.#counts = new LearnCountsStore(base.sql);
    this.#tests = new LearnStageTestsStore(base.sql);
    this.#contests = contests;
    this.#projects = new LearnProjectsStore(base.sql);
    this.#labs = new LearnLabsStore(base.sql);
  }

  async #part<T>(what: string, read: () => Promise<T>, without: T): Promise<T> {
    try {
      return await read();
    } catch (error) {
      this.#base.warn(`Home page: ${what} was left out (${error instanceof Error ? error.name : typeof error})`);
      return without;
    }
  }

  async live(site: PracticeSite, config: LearnConfig): Promise<HomeLive> {
    const { orgId, slug } = site;
    const on = (id: string) => config.screens.some((s) => s.id === id && s.state === "on");
    const href = (to: string) => learnHref(slug, to);
    const now = this.#base.now();
    const families = (Object.keys(FAMILIES) as OwnFamily[]).filter((f) => on(FAMILIES[f].screen));
    const [index, problems, tests, quiz, contest, stages, kinds, projects, labs] = await Promise.all([
      this.#part("the courses", () => this.#catalog.index(site, null, { textLang: "en" }), null),
      this.#part("the problem count", async () => (await this.#counts.counts(orgId)).problems, 0),
      this.#part("the company rounds", async () => (on("interview") && config.features.stageTests ? (await this.#tests.tests(orgId)).filter((t) => t.kind === "contest" && t.track === COMPANY_TRACK) : []), []),
      this.#part("the quiz questions", () => this.#counts.quizCounts(orgId, SUBJECTS.map(([tag]) => tag)), new Map<string, number>()),
      this.#part("the next contest", async () => (this.#contests !== null && on("contests") ? ((await this.#contests.list(site, null)).contests.find((c) => c.when !== "past" && !c.invited) ?? null) : null), null),
      this.#part("the stages", () => this.#catalog.stageCounts(site, MAIN_TRACK), []),
      this.#part("the kinds of problems", () => this.#counts.trackProblems(orgId, [...families.flatMap(familySlugs), ...(on("sql") ? [SQL_TRACK] : [])]), { modules: [], samples: [] }),
      this.#part("the projects", async () => (on("build") && config.features.projects ? await this.#projects.projects(orgId) : []), []),
      this.#part("the labs", async () => (on("labs") ? await this.#labs.labs(orgId) : []), []),
    ]);
    const subjects: HomeCard[] = SUBJECTS.flatMap(([tag, title, sub, picture, tone, screen]) => {
      const n = quiz.get(tag) ?? 0;
      return n === 0 || !on(screen) ? [] : [{ title, sub, picture, tone, href: href(screen), note: `${count(n)} questions` }];
    });
    const questions = SUBJECTS.reduce((sum, [tag, , , , , screen]) => sum + (on(screen) ? (quiz.get(tag) ?? 0) : 0), 0);
    const live = (index?.courses ?? []).filter((c) => c.live && problemsOf(c) !== "");
    const place = (c: CourseCard) => (FIRST_COURSES.includes(c.slug) ? FIRST_COURSES.indexOf(c.slug) : FIRST_COURSES.length);
    const courses = [...live].sort((a, b) => place(a) - place(b)).slice(0, COURSES);
    const companies = [...new Set(tests.map((t) => t.afterModule))];
    const written = stages.some((s) => s.problems > 0) ? stages : [];
    const stageRows = written.map((s) => ({ title: STAGES[s.id] ?? s.id, problems: s.problems })).filter((s) => s.problems > 0);
    const plan = await this.#part("the plan", () => this.#plan(site, index?.sheets ?? [], on), null);
    const rowsOf = (samples: readonly CountedSample[]) =>
      LEVELS.flatMap((level) => samples.filter((s) => s.difficulty === level).slice(0, 1)).map((s) => ({ title: s.title, href: href(`problems/${s.slug}`), level: s.difficulty }));
    const kind = ({ screen, ...own }: OwnTrack, path: HomeTrack["path"], rows: HomeTrack["rows"]): HomeTrack[] => {
      const total = path.reduce((sum, p) => sum + p.problems, 0);
      return total === 0 ? [] : [{ ...own, href: href(screen), total, path, rows }];
    };
    const family = (f: OwnFamily): HomeTrack[] =>
      !families.includes(f) ? [] : kind(
        FAMILIES[f],
        FAMILY_TRACKS[f].map((t) => ({ title: t.title, problems: kinds.modules.filter((m) => m.track === t.slug).reduce((sum, m) => sum + m.problems, 0) })).filter((s) => s.problems > 0),
        // The path's first easy one, its first medium one and its first hard one.
        rowsOf(familySlugs(f).flatMap((slug) => kinds.samples.filter((s) => s.track === slug))),
      );
    const sqlTrack = kind(SQL, kinds.modules.filter((m) => m.track === SQL_TRACK).map((m) => ({ title: m.title, problems: m.problems })), rowsOf(kinds.samples.filter((s) => s.track === SQL_TRACK)));
    return {
      tracks: [...(on("practice") ? kind(DSA, stageRows, (plan?.rows ?? []).slice(0, LEVELS.length)) : []), ...family("lld"), ...family("hld"), ...sqlTrack, ...family("web"), ...family("ml"), ...family("fde")],
      projects: projectsOf(projects, href),
      labs: labs.length === 0 ? null : { total: labs.length, sample: labs.some((l) => l.id === SAMPLE_LAB) ? href("labs/mandi-prices") : null },
      ai: on("ai-track"),
      battles: on("battles"),
      numbers: [
        { n: on("practice") ? problems : 0, what: "problems to solve", tone: "blue" as const },
        { n: tests.length, what: "timed company rounds", tone: "red" as const },
        { n: labs.length, what: "data labs in a notebook", tone: "teal" as const },
        { n: projects.length, what: "projects with hidden checks", tone: "gold" as const },
        { n: questions, what: "aptitude and CS questions", tone: "violet" as const },
        { n: written.length, what: "stages, from zero to ICPC", tone: "green" as const },
      ].filter((x) => x.n > 0).slice(0, NUMBERS),
      plan,
      courses: courses.map((c) => {
        const [picture, tone] = look(c);
        return { title: shortTitle(c.title), sub: withoutCount(c.subtitle), href: href(`course/${c.slug}`), picture, tone, note: problemsOf(c) };
      }),
      rounds: companies.slice(0, MAX_ROUNDS).map((name) => ({ name, href: href(`interview/${companySlug(name)}`), minutes: tests.filter((t) => t.afterModule === name).map((t) => t.minutes) })),
      subjects,
      contest: contest === null ? null : { title: contest.title, startsAt: contest.startsAt, endsAt: contest.endsAt, problems: contest.problems, href: href(contest.kind === "proctored" ? `contest/${contest.slug}` : "contests") },
      stages: written.map((s) => ({ title: STAGES[s.id] ?? s.id, problems: s.problems })),
      stagesHref: href(on("roadmap") ? "roadmap" : "courses"),
      sahayak: TUTOR_COMING_SOON ? "soon" : "on",
      now,
    };
  }

  /** The first problems of a study plan, as a learner without an account sees them. */
  async #plan(site: PracticeSite, sheets: readonly SheetCard[], on: (id: string) => boolean): Promise<HomeLive["plan"]> {
    const slug = FIRST_PLANS.find((p) => sheets.some((s) => s.slug === p && s.live)) ?? sheets.find((s) => s.live)?.slug;
    if (slug === undefined) return null;
    const sheet = await this.#catalog.sheet(site, slug, null, { textLang: "en" });
    const items = sheet.sections.flatMap((s) => s.subsections.flatMap((x) => x.items)).filter((i) => i.kind === "problem");
    return {
      title: sheet.title,
      picture: PLAN_LOOK[slug] ?? "patterns",
      total: items.length,
      href: learnHref(site.slug, `sheet/${slug}`),
      rows: on("practice") || on("sheet") || on("study-plans") ? items.slice(0, PLAN_ROWS).map((i) => ({ title: i.title, href: learnHref(site.slug, `problems/${i.slug}`), level: i.difficulty })) : [],
    };
  }
}
