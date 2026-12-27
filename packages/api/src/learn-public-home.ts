import type { CourseCard, LearnConfig, SheetCard } from "@parikshaa/core";
import { LearnCatalogStore, LearnCountsStore, LearnStageTestsStore, type PracticeSite } from "@parikshaa/store";
import { LearnCatalog } from "./learn-catalog.js";
import type { LearnContests } from "./learn-contests.js";
import type { LaneBase } from "./learn-lane-base.js";
import type { HomeCard, HomeLive, HomeTone } from "./public-home.js";
import { learnHref } from "./public-html.js";
import { TUTOR_COMING_SOON } from "./sahayak.js";

/**
 * What the home page draws of the site itself (public-home.ts): its courses, a plan's first problems, the companies it has
 * rounds in the style of, its question counts, the next contest and the stages. All of it is read; a part that cannot be
 * read just now is left out and the log says which, so the page itself always opens.
 */

/** The mock's six (docs/learn/mock-v7, `V.crs`), the first ones a site has; others follow in the catalogue's order. */
const FIRST_COURSES = ["learn-cpp", "learn-java", "learn-python", "learn-javascript", "dsa-cpp", "cp-cpp", "track-cpp", "dsa-java", "learn-c", "sql"];
const COURSES = 6;
/** Whose first problems stand on the home page: the first of these the site has, else its first sheet. */
const FIRST_PLANS = ["interview-75", "interview-150", "first-50"];
const PLAN_ROWS = 6;
const COMPANY_TRACK = "company-mocks";
const MAIN_TRACK = "dsa-cp";
const MAX_ROUNDS = 28;

/** The drawing and the colour of a course (web learn/catalog-look.ts has the same pairs). */
const LOOKS: Readonly<Record<string, readonly [picture: string, tone: HomeTone]>> = {
  "track-cpp": ["rocket", "blue"],
  "track-java": ["rocket", "red"],
  "dsa-cpp": ["dsa-cpp", "blue"],
  "dsa-java": ["dsa-java", "red"],
  "cp-cpp": ["icpc", "red"],
  "cp-java": ["cp", "gold"],
  sql: ["dbms", "blue"],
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

export class PublicHome {
  readonly #base: LaneBase;
  readonly #catalog: LearnCatalog;
  readonly #counts: LearnCountsStore;
  readonly #tests: LearnStageTestsStore;
  readonly #contests: Pick<LearnContests, "list"> | null;

  constructor(base: LaneBase, contests: Pick<LearnContests, "list"> | null) {
    this.#base = base;
    this.#catalog = new LearnCatalog({ prep: base.prep, store: new LearnCatalogStore(base.sql) });
    this.#counts = new LearnCountsStore(base.sql);
    this.#tests = new LearnStageTestsStore(base.sql);
    this.#contests = contests;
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
    const [index, problems, tests, quiz, contest, stages] = await Promise.all([
      this.#part("the courses", () => this.#catalog.index(site, null, { textLang: "en" }), null),
      this.#part("the problem count", async () => (await this.#counts.counts(orgId)).problems, 0),
      this.#part("the company rounds", async () => (on("interview") && config.features.stageTests ? (await this.#tests.tests(orgId)).filter((t) => t.kind === "contest" && t.track === COMPANY_TRACK) : []), []),
      this.#part("the quiz questions", () => this.#counts.quizCounts(orgId, SUBJECTS.map(([tag]) => tag)), new Map<string, number>()),
      this.#part("the next contest", async () => (this.#contests !== null && on("contests") ? ((await this.#contests.list(site, null)).contests.find((c) => c.when !== "past" && !c.invited) ?? null) : null), null),
      this.#part("the stages", () => this.#catalog.stageCounts(site, MAIN_TRACK), []),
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
    return {
      numbers: [
        { n: on("practice") ? problems : 0, what: "problems, in learning order", tone: "blue" as const },
        { n: tests.length, what: "timed company rounds", tone: "red" as const },
        { n: questions, what: "aptitude and CS questions", tone: "violet" as const },
        { n: written.length, what: "stages, from zero to ICPC", tone: "green" as const },
      ].filter((x) => x.n > 0),
      plan: await this.#part("the plan", () => this.#plan(site, index?.sheets ?? [], on), null),
      courses: courses.map((c) => {
        const [picture, tone] = look(c);
        return { title: c.title, sub: c.subtitle, href: href(`course/${c.slug}`), picture, tone, note: problemsOf(c) };
      }),
      rounds: companies.slice(0, MAX_ROUNDS).map((name) => ({ name, href: href(`interview/${companySlug(name)}`) })),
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
