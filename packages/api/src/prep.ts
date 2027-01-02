import { fitsRole, ROLE_SLUGS, type PrepRole } from "./prep-roles.js";
import { createHash, randomBytes } from "node:crypto";
import { candidateQuestion, DEFAULT_LEARN_CONFIG, familyOf, isPlanTrack, PLANNER_LIMITS, plannerOn, scoreDeterministic, socialProof, topicToRead, type LearnConfig, type OrgId, type TextLanguage } from "@parikshaa/core";
import {
  practiceLearner,
  practiceStaff,
  type Difficulty,
  type Grade,
  type Learner,
  type Lesson,
  type MediaUse,
  type NoteKind,
  type PlanLevel,
  type PracticeProblem,
  type PracticeSite,
  type PracticeStore,
  type PrepStore,
  type Task,
  type TaskDraft,
  type Track,
} from "@parikshaa/store";
import {
  languagesOf,
  lessonMediaAccess,
  localizeLesson,
  localizeProblem,
  localizeTrack,
  NO_EMBEDS,
  questionFigures,
  questionTexts,
  seoOf,
  servedMarkdown,
  servedQuestion,
  titleIn,
  titleLanguages,
  VisualDocs,
  type LearnMedia,
  type MediaAccess,
  type PageMedia,
  type VisualAnswer,
} from "./content-view.js";
import { publishedTracks, type PublishedTracks, type StampedCache } from "./published-content.js";
import { editorialPrograms } from "./editorial-code.js";
import { progressOf } from "./learn-catalog.js";
import type { LearnerStep } from "./learn-lane-base.js";
import { EDITORIAL_AFTER_FAILURES, PracticeError, istDay, refuseReserved, slugOf, streaks, type People, type ReadingOptions } from "./practice.js";
import { addDays, countStudyDays, daysBetween, generatePlan, reschedule, review, studyDays, type PlanItem } from "./prep-plan.js";
import type { PrepPlus } from "./prep-plus.js";

/**
 * Prep (ROADMAP §16): the practice site as a place to prepare, not only a
 * problem set. Tracks lead through lessons and problems; a study plan puts
 * them on days and moves what was missed; solved problems come back for
 * revision; coins and a streak reward keeping at it.
 *
 * Everything a learner reads here is theirs or published. Rewards are paid by
 * the server alone, each under a key that makes paying it twice a no-op.
 */

/**
 * What each thing pays, by default: a site's own rules are Learn's settings (0097, core learn-config.ts, whose
 * DEFAULT_COINS equal these; learn-settings.test.ts keeps them so). Modules and tracks are outside the daily cap; what a
 * streak pays is the site's milestones (0101, learn-streak.ts).
 */
export const COINS = {
  checkin: 1,
  solve: { easy: 10, medium: 15, hard: 20 } as Record<Difficulty, number>,
  potd: 5,
  lesson: 5,
  /** A question with one answer (multiple choice, or a number), right the first time it is answered. */
  mcq: 2,
  /** A sprint's quiz passed. */
  quiz: 20,
  module: 100,
  track: 1000,
} as const;
export const DAILY_COIN_CAP = 300;
/**
 * A module pays once this long has passed since its first item was done, and a track once the learner has finished
 * something new on this many days since its first (or as many as it has items): marked done by a script, neither pays at
 * once. Both are looked at again on every new solve or lesson, and on the dashboard, so nobody loses them.
 */
export const MODULE_WAIT_MS = 30 * 60_000;
export const TRACK_DAYS = 7;
/** Days off a learner may take in a calendar month without breaking their streak, by default (Learn's settings, 0097). */
export const FREEZES_PER_MONTH = 2;
/** A sprint's quiz is passed at this share right, in percent; below it, what was missed comes back as revision. */
export const QUIZ_PASS_PERCENT = 70;
/** Questions in a sprint's quiz at most. */
export const QUIZ_QUESTIONS = 10;
// Paid outside the daily cap: milestones, a published interview experience, a contest rank, and coins a cancelled order gives back.
const MILESTONES = ["module", "track", "streak", "milestone", "experience", "store_refund", "grant", "contest_rank"];
/** Questions a lesson's quiz asks at most. */
export const LESSON_QUIZ_MAX = 10;
/** Solutions one learner may share in a day. */
export const SHARES_PER_DAY = 20;
/** Tasks of their own a learner may put in one plan, done ones among them. */
const OWN_TASKS = 500;
/** Cards shown for revision in a day, oldest first; the rest wait. */
export const REVISE_PER_DAY = 15;
/** Cards named ahead of their day, and the days counted. */
const REVISE_AHEAD = 24;
const REVISE_DAYS = 14;
const LIST_NAME = /^[\p{L}\p{N} _\-'&()]{1,60}$/u;
/**
 * The languages a lesson's code may be run in (lane 2C): the runner's, but SQL, whose lesson code has no tables to run
 * on. A lesson offers those of them its fenced code blocks are in.
 */
export const LESSON_RUN_LANGUAGES: readonly string[] = ["python", "javascript", "c", "cpp", "java"];

/** The languages of a lesson's runnable code: each language one of its fenced blocks is in (not one marked `no-check`), in order. */
export const lessonCodeLanguages = (body: string): readonly string[] => [...new Set(editorialPrograms(body, LESSON_RUN_LANGUAGES).map((p) => p.language))];

export interface ItemView {
  readonly kind: "problem" | "lesson";
  readonly slug: string;
  readonly title: string;
  readonly difficulty: Difficulty | null;
  readonly estMinutes: number;
  readonly status: "done" | "attempted" | null;
  /** A lesson that needs Plus, for a learner who does not hold it. */
  readonly locked: boolean;
  /** A code problem's languages (`sql` for an SQL one); empty for a lesson and any other problem. */
  readonly languages: readonly string[];
  /** A lesson's quiz questions (0 for none); absent on a problem. */
  readonly quiz?: number;
  /** A problem's chapter in the track's curriculum, only while that chapter's lesson is not published (then the lesson before it says it). */
  readonly chapter?: string;
  /** What a problem is about, where its tags say: "Two pointers". */
  readonly topic?: string;
  /** The day (IST) the learner first solved it, or finished the lesson. */
  readonly doneOn?: string;
  /** Asked with a reading language (`textLang`) only: the reading languages the item has (its title is in the one asked for where it has it). */
  readonly textLanguages?: readonly TextLanguage[];
}

export interface Reward {
  readonly coins: number;
  readonly reasons: readonly string[];
}

const NONE: Reward = { coins: 0, reasons: [] };

/** Who keeps the streak (learn-streak.ts). */
export interface StreakSource {
  /** `keptToday`: today counts already, or was taken off. */
  shown(orgId: OrgId, learnerId: string): Promise<{ readonly current: number; readonly longest: number; readonly keptToday: boolean }>;
  daysOffLeft(orgId: OrgId, learnerId: string): Promise<{ readonly month: number; readonly extra: number }>;
  /** Refuses (PracticeError) a day that needs none, or with none left. */
  takeDayOff(orgId: OrgId, learnerId: string, which: "today" | "yesterday"): Promise<{ readonly day: string; readonly left: number }>;
}

/** The site's published tracks and what they name (alike for everyone), and one learner's own standing. */
interface State extends PublishedTracks {
  /** What is solved, with the day it first was. */
  readonly solved: ReadonlyMap<string, string>;
  readonly attempted: ReadonlySet<string>;
  readonly lessonsDone: ReadonlyMap<string, string>;
  readonly progress: { readonly days: readonly { readonly day: string; readonly accepted: number }[] };
  /** IST days on which a lesson was finished. */
  readonly doneDays: readonly string[];
  /** Days taken off on purpose. */
  readonly frozen: ReadonlySet<string>;
}

/** What a plan is made from: and, to plan only part of the track, how many of its remaining items. */
type PlanRequest = {
  track: string;
  level: string;
  deadline: string;
  dailyMinutes: number;
  weekendMinutes?: number | null | undefined;
  offDays: readonly number[];
  upTo?: number | undefined;
  role?: string | null | undefined;
};

/** Problems on the role's topics that join a plan from outside its track. */
export const ROLE_EXTRAS = 8;

const levels: readonly PlanLevel[] = ["beginner", "intermediate", "advanced"];
const DAY = /^\d{4}-\d{2}-\d{2}$/;

/**
 * The language a problem read for `want` is served in (content-view.ts `localizeProblem`): `want` when it has a text
 * in it, else its own.
 */
const servedIn = (problem: PracticeProblem, want: TextLanguage | undefined): TextLanguage => {
  const base = problem.textLanguage ?? "en";
  return want !== undefined && languagesOf(base, problem.translations).includes(want) ? want : base;
};

/** A change of a plan the planner made: new hours, days off or a finish date, its open tasks laid out again (learn-planner.ts). */
type SprintPlanChange = (site: PracticeSite, learner: Learner, change: { deadline?: string; dailyMinutes?: number; weekendMinutes?: number | null; offDays?: readonly number[] }) => Promise<unknown>;

/** What a question got wrong in a sprint's quiz is called as a task; `taskTitle` keeps it before the item's own title. */
const REVISE = "Revise: ";
/** A task's title with its item's own part in another language. */
export const taskTitle = (title: string, inLanguage: (own: string) => string): string => (title.startsWith(REVISE) ? `${REVISE}${inLanguage(title.slice(REVISE.length))}` : inLanguage(title));

/** The day an item was done, left out while it is not. */
const dayOf = (day: string | undefined): { readonly doneOn?: string } => (day === undefined ? {} : { doneOn: day });

/** What a problem is about in a word or two, left out where its tags name no topic. */
const topicOf = (p: { readonly tags: readonly string[]; readonly languages: readonly string[] }): { readonly topic?: string } => {
  const topic = topicToRead(p);
  return topic === undefined ? {} : { topic };
};

const isPass = (score: number, total: number): boolean => score * 100 >= QUIZ_PASS_PERCENT * total;

export class PrepService {
  readonly #practice: PracticeStore;
  readonly #store: PrepStore;
  readonly #now: () => number;
  #people: People = async () => new Map();
  readonly #plus: PrepPlus | null;
  readonly #companyProblems: (site: PracticeSite, learner: Learner) => Promise<readonly string[]>;
  readonly #planLate: (site: PracticeSite, learner: Learner, plan: { finishOn: string; deadline: string }) => Promise<void>;
  readonly #warn: (line: string) => void;
  /** Tracks already warned of, each with the count it was warned at: a page is read often, the log hears once. */
  readonly #warned = new Map<string, number>();
  /** The published tracks with their problems, lessons and quizzes: every learner's alike, kept while none changed (published-content.ts). */
  readonly #published: StampedCache<PublishedTracks>;
  /** The lessons' dry runs and other visuals, read once the lesson is open to the learner (content-view.ts). */
  readonly #visuals: VisualDocs;
  /** Learn's pictures (plan P23), listed once the lesson is open to the learner; null: none, each marker its alt. */
  readonly #media: LearnMedia | null;
  /** Learn's settings (0097), read for the site's rules. */
  readonly #learnConfig: (orgId: OrgId) => Promise<LearnConfig>;

  /** Told what a learner finishes (learn-lanes.ts), until `useSteps`: nobody. */
  #steps: ((step: LearnerStep) => Promise<void>) | null = null;
  /** Changes a plan the planner made, from the older plan page while the planner is off (learn-lanes.ts, Lane C), until `useSprintPlans`: nobody. */
  #sprintPlan: SprintPlanChange | null = null;
  #streaks: StreakSource | undefined;

  constructor(options: {
    practice: PracticeStore;
    store: PrepStore;
    plus?: PrepPlus | null;
    /** The learner's target companies' unsolved problems, most asked first: a plan puts them in its last days. */
    companyProblems?: (site: PracticeSite, learner: Learner) => Promise<readonly string[]>;
    /** Told when a plan's finish date has just slipped past its deadline (once a week at most): an email goes out. */
    planLate?: (site: PracticeSite, learner: Learner, plan: { finishOn: string; deadline: string }) => Promise<void>;
    /** Told when a track names items a learner cannot be shown (missing or not published): the server's log. */
    warn?: (line: string) => void;
    now?: () => number;
    /** Learn's pictures (content-view.ts); the same as the practice service's. */
    media?: LearnMedia | null;
    /** Learn's settings (0097): the freezes a month and the coins each step pays. Absent: the defaults (COINS, FREEZES_PER_MONTH). */
    settings?: (orgId: OrgId) => Promise<LearnConfig>;
  }) {
    this.#practice = options.practice;
    this.#media = options.media ?? null;
    this.#learnConfig = options.settings ?? (async () => DEFAULT_LEARN_CONFIG);
    this.#store = options.store;
    this.#plus = options.plus ?? null;
    this.#companyProblems = options.companyProblems ?? (async () => []);
    this.#planLate = options.planLate ?? (async () => undefined);
    this.#warn = options.warn ?? (() => undefined);
    this.#now = options.now ?? (() => Date.now());
    this.#published = publishedTracks(this.#practice, this.#store, this.#now);
    this.#visuals = new VisualDocs(options.practice.visuals);
  }

  /**
   * Lessons that need Plus, for this learner: with Plus on and not held, those
   * found only past each track's free modules. Empty otherwise.
   */
  async #locked(site: PracticeSite, learner: Learner | null, tracksOf?: readonly Track[]): Promise<ReadonlySet<string>> {
    if (this.#plus === null) return new Set();
    const status = await this.#plus.learnAccess(site, learner);
    if (status.active) return new Set();
    const { freeModules } = await this.#plus.settings(site.orgId);
    const tracks = tracksOf ?? (await this.#published.of(site.orgId)).tracks;
    const free = new Set<string>();
    const paid = new Set<string>();
    for (const t of tracks) {
      t.modules.forEach((m, i) => {
        for (const item of m.items) if (item.lessonId !== null) (i < freeModules ? free : paid).add(item.lessonId);
      });
    }
    return new Set([...paid].filter((id) => !free.has(id)));
  }

  /** Whether a lesson comes with Plus and this learner has none (its discussion would quote it: learn-discussion.ts). */
  async lessonLocked(site: PracticeSite, learner: Learner, lessonId: string): Promise<boolean> {
    return (await this.#locked(site, learner, await this.#store.tracks(practiceLearner(site.orgId, learner.id)))).has(lessonId);
  }

  /** The site's streak and coin rules (Learn's settings, 0097). */
  #rules(site: Pick<PracticeSite, "orgId">): Promise<LearnConfig> {
    return this.#learnConfig(site.orgId);
  }

  /** A study plan needs Plus when the site sells it. */
  async #planAllowed(site: PracticeSite, learner: Learner): Promise<void> {
    if (this.#plus === null) return;
    if (!(await this.#plus.learnAccess(site, learner)).active) throw new PracticeError("plus_required", "A study plan comes with Plus");
  }

  #today(): string {
    return istDay(this.#now());
  }

  // --- what a learner has done -----------------------------------------------------------

  /**
   * The site's published tracks and what they name, as every learner reads them (kept: published-content.ts), with
   * this learner's own standing, read each time (nothing of it for a visitor).
   */
  async #state(site: PracticeSite, learner: Learner | null): Promise<State> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [published, progress, done, frozen] = await Promise.all([
      this.#published.of(site.orgId),
      this.#practice.progress(scope),
      this.#store.lessonsDone(scope),
      this.#store.freezes(scope),
    ]);
    // Every problem the tracks name, wherever it stands: a list of the site's problems once stopped at 2,000 and
    // dropped the rest from every track without a word (staging, 3 Dec 2026: dsa-cp showed 1,366 of its 1,990 items).
    return {
      ...published,
      solved: new Map(progress.solved.map((s) => [s.problemId, istDay(Date.parse(s.at))])),
      attempted: new Set(progress.attempted),
      lessonsDone: new Map(done.map((d) => [d.lessonId, istDay(Date.parse(d.at))])),
      progress,
      doneDays: done.map((d) => istDay(Date.parse(d.at))),
      frozen: new Set(frozen),
    };
  }

  #items(track: Track, state: State, locked: ReadonlySet<string> = new Set()) {
    const missing: string[] = [];
    const modules = track.modules.map((m) => ({
      title: m.title,
      place: state.places.get(m.id),
      items: m.items.flatMap((item): (ItemView & { id: string })[] => {
        if (item.problemId !== null) {
          const p = state.problems.get(item.problemId);
          if (p === undefined) {
            missing.push(`problem ${item.problemId}`);
            return [];
          }
          return [
            {
              id: p.id,
              kind: "problem",
              slug: p.slug,
              title: p.title,
              difficulty: p.difficulty,
              estMinutes: { easy: 20, medium: 40, hard: 60 }[p.difficulty],
              status: state.solved.has(p.id) ? "done" : state.attempted.has(p.id) ? "attempted" : null,
              locked: false,
              languages: p.languages,
              ...topicOf(p),
              ...dayOf(state.solved.get(p.id)),
              ...(state.places.get(m.id)?.chapters.has(p.id) === true ? { chapter: state.places.get(m.id)!.chapters.get(p.id)! } : {}),
            },
          ];
        }
        const l = item.lessonId === null ? undefined : state.lessons.get(item.lessonId);
        if (l === undefined) {
          missing.push(`lesson ${item.lessonId ?? "(none)"}`);
          return [];
        }
        return [
          {
            id: l.id,
            kind: "lesson",
            slug: l.slug,
            title: l.title,
            difficulty: null,
            estMinutes: l.estMinutes,
            status: state.lessonsDone.has(l.id) ? "done" : null,
            locked: locked.has(l.id),
            languages: [],
            quiz: state.quizzes.get(l.id) ?? 0,
            ...dayOf(state.lessonsDone.get(l.id)),
          },
        ];
      }),
    }));
    this.#dropped(track, missing);
    return modules;
  }

  /**
   * A track item a learner cannot be shown is left out of the page, but not
   * without a word: a cap once hid 624 of dsa-cp's 1,990 items with none
   * (staging, 3 Dec 2026). Once per track and count, so a page read often
   * logs once; again when the count changes.
   */
  #dropped(track: Track, missing: readonly string[]) {
    if (missing.length === 0) {
      this.#warned.delete(track.id);
      return;
    }
    if (this.#warned.get(track.id) === missing.length) return;
    this.#warned.set(track.id, missing.length);
    const stored = track.modules.reduce((n, m) => n + m.items.length, 0);
    const named = missing.slice(0, 5).join(", ") + (missing.length > 5 ? ` and ${missing.length - 5} more` : "");
    this.#warn(`Track ${track.slug} (${track.id}) shows ${stored - missing.length} of its ${stored} items: ${missing.length} name a problem or lesson that is missing or not published (${named})`);
  }

  // --- tracks and lessons -------------------------------------------------------------------

  /**
   * A track's items' titles in a reading language (plan P21): a problem's and a lesson's, each in the language asked
   * for where it has one, from the titles kept with the tracks (published-content.ts).
   */
  #itemTitle(item: ItemView & { id: string }, state: State, want: TextLanguage): ItemView & { id: string } {
    const titles = (item.kind === "problem" ? state.problemTitles : state.lessonTitles).get(item.id);
    return { ...item, title: titleIn(titles, item.title, want), textLanguages: titleLanguages(titles) };
  }

  /** The tracks. With a reading language (`textLang`, plan P21), each one's title and description in it where it has them, and its languages. */
  async tracks(site: PracticeSite, learner: Learner | null, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const state = await this.#state(site, learner);
    // Study plans and the company mocks are the catalog's and the timed tests', never a course to pick.
    // ML's and web's tracks stand last: a page that opens the first one opens a DSA or language one.
    return dsaFirst(state.tracks).filter((t) => !isPlanTrack(t.slug)).map((t) => {
      const items = this.#items(t, state).flatMap((m) => m.items);
      const shown = want === undefined ? null : localizeTrack(t, want);
      const track = shown?.value ?? t;
      return {
        slug: t.slug,
        title: track.title,
        description: track.description,
        modules: t.modules.length,
        items: items.length,
        done: items.filter((i) => i.status === "done").length,
        progress: progressOf(items),
        ...(shown === null ? {} : { textLanguage: shown.served, textLanguages: shown.available }),
      };
    });
  }

  /**
   * A track, module by module. With a reading language (`textLang`, plan P21), its title, description, modules' and
   * items' titles in it where they have one, and the track's languages; without, exactly as before.
   */
  async track(site: PracticeSite, slug: string, learner: Learner | null, reading: ReadingOptions = {}) {
    const track = (await this.trackReader(site, learner, reading)).track(slug);
    if (track === null) throw new PracticeError("not_found", "No such track");
    return track;
  }

  /**
   * The published tracks as `track` answers them, for a page that shows several (Learn's catalog): what they name, the
   * learner's standing and their Plus locks are read once for all of them.
   */
  async trackReader(site: PracticeSite, learner: Learner | null, reading: ReadingOptions = {}) {
    const state = await this.#state(site, learner);
    const locked = await this.#locked(site, learner, state.tracks);
    return { slugs: state.tracks.map((t) => t.slug), track: (slug: string) => this.#trackView(slug, state, locked, reading) };
  }

  #trackView(slug: string, state: State, locked: ReadonlySet<string>, reading: ReadingOptions) {
    const want = reading.textLang;
    const found = state.tracks.find((t) => t.slug === slug);
    if (found === undefined) return null;
    const shown = want === undefined ? null : localizeTrack(found, want);
    const track = shown?.value ?? found;
    const modules = this.#items(track, state, locked).map((m) => ({ title: m.title, ...(m.place === undefined ? {} : { slug: m.place.slug }), items: m.items.map((i) => (want === undefined ? i : this.#itemTitle(i, state, want))).map(({ id: _, ...item }) => item) }));
    const items = modules.flatMap((m) => m.items);
    return {
      slug: track.slug,
      title: track.title,
      description: track.description,
      items: items.length,
      done: items.filter((i) => i.status === "done").length,
      progress: progressOf(items),
      modules: modules.map((m) => ({ ...m, done: m.items.filter((i) => i.status === "done").length, progress: progressOf(m.items) })),
      ...(shown === null ? {} : { textLanguage: shown.served, textLanguages: shown.available }),
    };
  }

  /**
   * A lesson as a learner may see it. With a reading language (`textLang`, plan P21), its title, body and quiz in
   * that language where they have one, and which was served: put through content-view.ts first, so the Plus lock
   * below blanks the body in every language alike. Without, exactly as before.
   */
  async lesson(site: PracticeSite, slug: string, learner: Learner | null, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const found = await this.#store.lessonBySlug(scope, slug, { withTranslations: want !== undefined, withSeo: true });
    if (found === null) throw new PracticeError("not_found", "No such lesson");
    const localized = want === undefined ? null : localizeLesson(found, want);
    const lesson = localized?.value ?? found;
    const done = learner === null ? false : (await this.#store.lessonsDone(scope)).some((d) => d.lessonId === lesson.id);
    const locked = (await this.#locked(site, learner)).has(lesson.id);
    const [quiz, visuals] = locked ? [[], []] : await Promise.all([this.#quiz(site, lesson.id, want), this.#visuals.list(site.orgId, { kind: "lesson", id: lesson.id })]);
    // A locked lesson is named, and its length given, so a learner knows what Plus would open.
    const body = locked ? "" : lesson.body;
    const lang = localized?.served ?? found.textLanguage ?? "en";
    // Asked as candidates see questions: no answer in them. Each in the language it was served in.
    const asked = quiz.map((p) => ({ problem: p, question: candidateQuestion(p.question), lang: servedIn(p, want) }));
    // Its pictures and its quiz's, signed, open with the lesson (F3-A1, A2): none while it needs Plus.
    const access = lessonMediaAccess(!locked);
    const [media, quizMedia] = await Promise.all([
      this.#pictures(site, { kind: "lesson", id: lesson.id }, [body], access, learner, lang),
      Promise.all(asked.map((q) => this.#pictures(site, { kind: "problem", id: q.problem.id }, questionTexts(q.question), access, learner, q.lang, questionFigures(q.question)))),
    ]);
    // Last, after the lock (D9): the markers of what is listed for a reader that draws them, else each one's alt.
    const embeds = reading.embeds === true;
    return {
      slug: lesson.slug,
      title: lesson.title,
      body: servedMarkdown(body, { visuals, media }, lang, embeds),
      videoUrl: locked || lesson.videoUrl === "" ? null : lesson.videoUrl,
      estMinutes: lesson.estMinutes,
      done,
      locked,
      quiz: asked.map((q, i) => ({
        slug: q.problem.slug,
        title: q.problem.title,
        question: servedQuestion(q.question, (md) => servedMarkdown(md, { visuals: [], media: quizMedia[i]! }, q.lang, embeds)),
        media: quizMedia[i]!.list,
      })),
      // Its dry runs open with the lesson (plan P22): none while it needs Plus.
      visuals,
      media: media.list,
      seo: seoOf(found),
      // TP1 L4a (migration 0100): its likes through the site's floor, and the learner's own.
      reactions: await this.#lessonReactions(site, learner, lesson.id),
      ...(localized === null ? {} : { textLanguage: localized.served, textLanguages: localized.available }),
    };
  }

  /** A lesson's likes through the site's floor (null below it; a dislike count is never shown), and the learner's own (TP1 L4a). */
  async #lessonReactions(site: PracticeSite, learner: Learner | null, lessonId: string): Promise<{ readonly up: number | null; readonly mine: -1 | 0 | 1 }> {
    const reactions = this.#practice.reactions;
    const [likes, mine, config] = await Promise.all([
      reactions.likes(site.orgId, "lesson", lessonId),
      learner === null ? (0 as const) : reactions.mine(site.orgId, learner.id, "lesson", lessonId),
      this.#learnConfig(site.orgId),
    ]);
    return { up: socialProof(likes, config), mine };
  }

  /** An owner's pictures on a lesson's page (content-view.ts `LearnMedia.page`); none without pictures set up. */
  #pictures(
    site: PracticeSite,
    owner: { readonly kind: "lesson" | "problem"; readonly id: string },
    texts: readonly (string | null)[],
    access: (use: MediaUse) => MediaAccess,
    learner: Learner | null,
    lang: TextLanguage,
    figures: readonly string[] = [],
  ): Promise<PageMedia> {
    return this.#media === null ? Promise.resolve(NO_EMBEDS.media) : this.#media.page(site.orgId, owner, texts, access, learner?.id ?? null, lang, figures);
  }

  /**
   * Markdown served with no page around it (a quiz's explanation, a sprint quiz's question): each marker as its alt
   * text, never a raw one. The alts are read only when it names a picture.
   */
  async #plain(site: PracticeSite, problem: PracticeProblem, texts: readonly string[], lang: TextLanguage): Promise<(md: string) => string> {
    const media = await this.#pictures(site, { kind: "problem", id: problem.id }, texts, () => null, null, lang);
    return (md) => servedMarkdown(md, { visuals: [], media }, lang, false);
  }

  /**
   * A lesson the learner may read, or a refusal: not found (not published), or `plus_required` while it needs Plus
   * this learner does not hold. The lock of everything a lesson serves beside its body: its visuals and its code's runs.
   */
  async #open(site: PracticeSite, learner: Learner | null, slug: string): Promise<Lesson> {
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const lesson = await this.#store.lessonBySlug(scope, slug);
    if (lesson === null) throw new PracticeError("not_found", "No such lesson");
    if ((await this.#locked(site, learner)).has(lesson.id)) throw new PracticeError("plus_required", "This lesson comes with Plus");
    return lesson;
  }

  /**
   * One of a lesson's visuals: its doc (plan P22), behind the lesson's own lock (`plus_required` while it needs Plus);
   * `unchanged` when `ifNoneMatch` names its hash. Not found: no such lesson, visual, or one staff hid.
   */
  async visual(site: PracticeSite, slug: string, key: string, learner: Learner | null, options: { readonly ifNoneMatch?: string } = {}): Promise<VisualAnswer> {
    const lesson = await this.#open(site, learner, slug);
    const answer = await this.#visuals.answer(site.orgId, { kind: "lesson", id: lesson.id }, key, options.ifNoneMatch);
    if (answer === null) throw new PracticeError("not_found", "No such visual");
    return answer;
  }

  /**
   * The languages a learner may run a lesson's code in (`POST …/lessons/:lesson/run`, lane 2C): those its code is in,
   * behind the lesson's lock. A lesson with no code to run is refused (`not_practicable`).
   */
  async lessonRunLanguages(site: PracticeSite, learner: Learner, slug: string): Promise<readonly string[]> {
    const lesson = await this.#open(site, learner, slug);
    const languages = lessonCodeLanguages(lesson.body);
    if (languages.length === 0) throw new PracticeError("not_practicable", "This lesson has no code to run");
    return languages;
  }

  /**
   * A lesson's quiz: its problems shown to learners that can still be checked
   * at once. A hidden one stays in the quiz's list but is not asked, so a quiz
   * drafted with problems not shown yet (an editor's step) asks them once
   * someone who may publish shows them, and a problem taken down leaves every
   * quiz at once (VS6, D32). Read in the staff scope for the answer keys. In a
   * reading language (`want`), each question's texts in it where it has them:
   * options by position, so an answer means the same in every language.
   */
  async #quiz(site: PracticeSite, lessonId: string, want?: TextLanguage): Promise<readonly PracticeProblem[]> {
    const ids = await this.#store.lessonQuiz(practiceStaff(site.orgId), lessonId);
    if (ids.length === 0) return [];
    const byId = new Map((await this.#practice.problemsByIds(practiceStaff(site.orgId), ids, { withTranslations: want !== undefined })).map((p) => [p.id, p]));
    return ids
      .map((id) => byId.get(id))
      .filter((p): p is PracticeProblem => p !== undefined && p.published && (p.question.kind === "mcq" || p.question.kind === "numeric"))
      .map((p) => (want === undefined ? p : localizeProblem(p, want).value));
  }

  /**
   * Hand in a lesson's quiz: each answer checked, the right one shown for a
   * wrong one, and each question got wrong due for revision today. With
   * `asked`, only those of its questions are checked (a Learn course in one
   * language asks only its own); the rest are neither scored nor sent to
   * revision.
   */
  async takeLessonQuiz(site: PracticeSite, learner: Learner, slug: string, answers: Readonly<Record<string, string>>, asked?: readonly string[], reading: ReadingOptions = {}) {
    const scope = practiceLearner(site.orgId, learner.id);
    const lesson = await this.#store.lessonBySlug(scope, slug);
    if (lesson === null) throw new PracticeError("not_found", "No such lesson");
    if ((await this.#locked(site, learner)).has(lesson.id)) throw new PracticeError("plus_required", "This lesson comes with Plus");
    // In a reading language, the right answer and its explanation in it: checked by position, the same in every language.
    const whole = await this.#quiz(site, lesson.id, reading.textLang);
    if (whole.length === 0) throw new PracticeError("invalid", "This lesson has no quiz");
    const quiz = asked === undefined ? whole : whole.filter((p) => asked.includes(p.slug));
    if (quiz.length === 0) throw new PracticeError("invalid", "None of these questions is in this lesson's quiz");
    await this.#refuseInContest(site, quiz);
    const today = this.#today();
    const cards = new Map((await this.#store.cards(scope)).map((c) => [c.problemId, c]));
    const results = [];
    let revise = 0;
    for (const p of quiz) {
      const score = scoreDeterministic(p.question, answers[p.slug] ?? "");
      const right = score !== null && score.score >= p.question.maxScore;
      if (!right) {
        const card = cards.get(p.id);
        if (card === undefined) await this.#store.addCard(scope, p.id, today);
        else if (card.dueOn > today) await this.#store.saveCard(scope, { ...card, dueOn: today });
        revise++;
      }
      results.push({ slug: p.slug, right, ...(await this.#checked(site, p, reading.textLang)) });
    }
    await this.#store.answersShown(scope, quiz.map((p) => p.id), new Date(this.#now()));
    return { score: results.filter((r) => r.right).length, total: results.length, results, revise };
  }

  /** A quiz says which answer is right: not while a contest with one of its questions runs (PracticeService.lockedProblems). */
  async #refuseInContest(site: PracticeSite, quiz: readonly { readonly id: string }[]): Promise<void> {
    const locked = await this.lockedProblems?.(site.orgId);
    if (locked !== undefined && quiz.some((p) => locked.has(p.id))) throw new PracticeError("contest_running", "A contest with one of these questions is running. The quiz opens again when it ends");
  }

  /** Solutions are neither shared nor read while a contest with the problem runs, practice or proctored; nor when the contests cannot be read. */
  async #solutionsShut(orgId: OrgId, problemId: string): Promise<boolean> {
    try {
      return (await this.lockedProblems?.(orgId))?.has(problemId) ?? false;
    } catch {
      return true;
    }
  }

  /** The problems of the contests running now, practice and proctored, set where the practice service is made. Null: none are looked for. */
  lockedProblems: ((orgId: OrgId) => Promise<ReadonlySet<string>>) | null = null;

  /** A checked question's right answer and why, in the reading language where it has it. Shown once answered, so a wrong answer teaches something. */
  async #checked(site: PracticeSite, own: PracticeProblem, want: TextLanguage | undefined): Promise<{ readonly answer: string; readonly explanation: string }> {
    const p = want === undefined ? own : localizeProblem(own, want).value;
    const q = p.question;
    const answer = q.kind === "mcq" ? (q.correctIndices ?? [q.correctIndex]).map((i) => q.options[i] ?? "").join(", ") : q.kind === "numeric" ? String(q.expected) : "";
    // As text, with each marker its alt: the answers have no page to draw a picture in.
    const plain = await this.#plain(site, p, [answer, p.editorial], servedIn(own, want));
    return { answer: plain(answer), explanation: plain(p.editorial) };
  }

  async completeLesson(site: PracticeSite, learner: Learner, slug: string): Promise<Reward> {
    const scope = practiceLearner(site.orgId, learner.id);
    const lesson = await this.#store.lessonBySlug(scope, slug);
    if (lesson === null) throw new PracticeError("not_found", "No such lesson");
    if ((await this.#locked(site, learner)).has(lesson.id)) throw new PracticeError("plus_required", "This lesson comes with Plus");
    const first = await this.#store.markLessonDone(scope, lesson.id, new Date(this.#now()));
    await this.#store.completeItem(scope, lesson.id, new Date(this.#now()));
    if (!first) return NONE;
    const rewards = [await this.#pay(site, learner, "lesson", (await this.#rules(site)).coins.lesson, `lesson:${lesson.id}`)];
    rewards.push(...(await this.#milestones(site, learner)));
    await this.#steps?.({ kind: "lesson", site, learner, refId: lesson.id, first: true, at: new Date(this.#now()) });
    return merge(rewards);
  }

  /**
   * Who is told what a learner finishes: the streak, the badges, the leaderboard, the plan (learn-lanes.ts, which
   * catches what they throw).
   */
  useSteps(told: (step: LearnerStep) => Promise<void>): void {
    this.#steps = told;
  }

  /** Who changes a plan the planner made (Lane C). */
  useSprintPlans(change: SprintPlanChange): void {
    this.#sprintPlan = change;
  }

  /** Items' titles in a reading language, for the planner's tasks: the title given where an item has none in it. */
  async titlesIn(site: PracticeSite, want: TextLanguage): Promise<(kind: "problem" | "lesson", id: string, title: string) => string> {
    const { problemTitles: problems, lessonTitles: lessons } = await this.#published.of(site.orgId);
    return (kind, id, title) => titleIn((kind === "problem" ? problems : lessons).get(id), title, want);
  }

  /** The one source of a learner's streak and days off (TP2, learn-streak.ts). */
  useStreaks(streaks: StreakSource): void {
    this.#streaks = streaks;
  }

  // --- rewards ------------------------------------------------------------------------------------

  async #pay(site: Pick<PracticeSite, "orgId">, learner: Pick<Learner, "id">, rule: string, amount: number, key: string): Promise<Reward> {
    // A step staff set to pay nothing: the ledger takes no row of 0.
    if (amount <= 0) return NONE;
    const at = new Date(this.#now());
    if (MILESTONES.includes(rule)) return (await this.#store.award(site.orgId, learner.id, { rule, amount, key }, at)) ? { coins: amount, reasons: [rule] } : NONE;
    const cap = { since: new Date(Date.parse(`${this.#today()}T00:00:00+05:30`)), max: (await this.#rules(site)).coins.dailyCap, except: MILESTONES };
    const paid = await this.#store.awardCapped(site.orgId, learner.id, { rule, amount, key }, at, cap);
    return paid > 0 ? { coins: paid, reasons: [rule] } : NONE;
  }

  /** All of a project's points for the first time (learn-projects.ts): what a hard problem pays, once, inside the day's cap. */
  async projectDone(site: Pick<PracticeSite, "orgId">, learner: Pick<Learner, "id">, projectId: string, withAi = false): Promise<Reward> {
    const { solveHard } = (await this.#rules(site)).coins;
    return this.#pay(site, learner, "project", withAi ? Math.ceil(solveHard / 2) : solveHard, `project:${projectId}`);
  }

  /** Modules and tracks finished, each paid once, when its wait is over (MODULE_WAIT_MS, TRACK_DAYS). */
  async #milestones(site: PracticeSite, learner: Learner, read?: State): Promise<Reward[]> {
    const state = read ?? (await this.#state(site, learner));
    const { coins } = await this.#rules(site);
    const done: { readonly rule: "module" | "track"; readonly key: string; readonly items: readonly (ItemView & { readonly id: string })[] }[] = [];
    for (const track of state.tracks) {
      const modules = this.#items(track, state);
      for (const [i, m] of modules.entries()) {
        if (m.items.length > 0 && m.items.every((x) => x.status === "done")) done.push({ rule: "module", key: `module:${track.modules[i]!.id}`, items: m.items });
      }
      const all = modules.flatMap((m) => m.items);
      if (all.length > 0 && all.every((x) => x.status === "done")) done.push({ rule: "track", key: `track:${track.id}`, items: all });
    }
    const owed = done.filter((d) => coins[d.rule] > 0);
    const paid = await this.#store.paidKeys(site.orgId, learner.id, owed.map((d) => d.key));
    const rewards: Reward[] = [];
    for (const { rule, key, items } of owed) {
      if (paid.has(key)) continue;
      const ids = (kind: ItemView["kind"]) => items.filter((x) => x.kind === kind).map((x) => x.id);
      const begun = await this.#store.begun(site.orgId, learner.id, { problems: ids("problem"), lessons: ids("lesson") });
      if (begun === null || (rule === "module" ? Date.parse(begun.at) + MODULE_WAIT_MS > this.#now() : begun.days < Math.min(TRACK_DAYS, items.length))) continue;
      rewards.push(await this.#pay(site, learner, rule, coins[rule], key));
    }
    return rewards;
  }

  /** The learner's streak, from the ledger (learn-streak.ts); without one, worked out from the days read. */
  async #streak(site: PracticeSite, learner: Learner, state: State) {
    if (this.#streaks !== undefined) return this.#streaks.shown(site.orgId, learner.id);
    const days = [...state.progress.days, ...state.doneDays.map((day) => ({ day, accepted: 1 }))];
    const today = this.#today();
    return { ...streaks(days, today, state.frozen), keptToday: state.frozen.has(today) || days.some((d) => d.day === today && d.accepted > 0) };
  }

  /**
   * After a submission is judged: a first solve pays coins (and the day's
   * problem a bonus), completes its plan task and becomes a revision card.
   * A solve that came once the solution was open pays half: the tutor's worked one, the editorial after enough wrong
   * tries or once a battle on the problem is over, or a past contest's released one that they read. A question with one answer pays a little, and only when its first answer is right and nothing told the learner
   * that answer before (a lesson's or a sprint's quiz, a set handed in, a contest's result or its released editorial, the tutor's worked one).
   */
  async afterSubmit(site: PracticeSite, learner: Learner, problemSlug: string, verdict: { readonly status: string; readonly firstSolve: boolean }): Promise<Reward> {
    if (verdict.status !== "passed") return NONE;
    const scope = practiceLearner(site.orgId, learner.id);
    const problem = await this.#practice.problemBySlug(practiceStaff(site.orgId), problemSlug);
    if (problem === null) return NONE;
    await this.#store.completeItem(scope, problem.id, new Date(this.#now()));
    const step = { kind: "solve", site, learner, refId: problem.id, question: problem.question.kind, difficulty: problem.difficulty, at: new Date(this.#now()) } as const;
    if (!verdict.firstSolve) {
      await this.#steps?.({ ...step, first: false });
      return NONE;
    }
    const today = this.#today();
    await this.#store.addCard(scope, problem.id, addDays(today, 1));
    const quiz = problem.question.kind !== "code";
    const tries = await this.#store.tries(site.orgId, learner.id, problem.id);
    // The editorial's own lock (practice.ts #editorialOpen): shut while a contest runs.
    const read = !quiz && problem.editorial.trim() !== "" && (tries.battled || (tries.wrong >= EDITORIAL_AFTER_FAILURES && !tries.inContest));
    const shown = read || (!quiz && tries.shown) || (this.#plus !== null && (await this.#plus.store.tutorHistory(scope, { problemId: problem.id })).some((e) => e.mode === "hint" && (e.hintLevel ?? 0) >= 4));
    const { coins } = await this.#rules(site);
    const full = { easy: coins.solveEasy, medium: coins.solveMedium, hard: coins.solveHard }[problem.difficulty];
    const solve = shown ? Math.floor(full / 2) : full;
    // What the learner was told is marked right like any other, and pays nothing: not as the day's problem either.
    const told = quiz && (tries.shown || shown);
    const rewards = [quiz ? (told || tries.wrong > 0 ? NONE : await this.#pay(site, learner, "mcq", coins.mcq, `solve:${problem.id}`)) : await this.#pay(site, learner, shown ? "solve_after_solution" : "solve", solve, `solve:${problem.id}`)];
    const [potd] = await this.#store.potd(scope, today, today);
    if (potd?.problemId === problem.id && !told) rewards.push(await this.#pay(site, learner, "potd", coins.potd, `potd:${today}`));
    rewards.push(...(await this.#milestones(site, learner)));
    await this.#steps?.({ ...step, first: true, potd: potd?.problemId === problem.id });
    return merge(rewards);
  }

  // --- the dashboard ------------------------------------------------------------------------------

  /** With a reading language (`textLang`), its content's titles in it where they have one. */
  async home(site: PracticeSite, learner: Learner, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const today = this.#today();
    const rules = await this.#rules(site);
    const checkin = await this.#pay(site, learner, "checkin", rules.coins.checkin, `checkin:${today}`);
    const scope = practiceLearner(site.orgId, learner.id);
    const [state, coins, cards, potd, focus] = await Promise.all([
      this.#state(site, learner),
      this.#store.coins(scope, 0),
      this.#store.cards(scope),
      this.potd(site, learner, undefined, reading),
      this.#store.focusByDay(scope, today),
    ]);
    const { current, longest, keptToday } = await this.#streak(site, learner, state);
    // A module or a track whose wait has passed since its last item.
    const waited = merge(await this.#milestones(site, learner, state));
    const plan = await this.plan(site, learner, reading);
    const continuing = dsaFirst(state.tracks)
      .map((t) => {
        const items = this.#items(t, state).flatMap((m) => m.items);
        const next = items.find((i) => i.status !== "done");
        const title = want === undefined ? t.title : localizeTrack(t, want).value.title;
        return { slug: t.slug, title, items: items.length, done: items.filter((i) => i.status === "done").length, progress: progressOf(items), next: next === undefined ? null : { kind: next.kind, slug: next.slug, title: want === undefined ? next.title : this.#itemTitle(next, state, want).title } };
      })
      .filter((t) => t.items > 0 && t.done < t.items);
    const active = plan === null ? undefined : continuing.find((t) => t.slug === plan.track.slug);
    return {
      name: learner.name,
      today,
      streak: current,
      longestStreak: longest,
      coins: coins.balance + waited.coins,
      checkin: checkin.coins,
      dueCards: Math.min(REVISE_PER_DAY, cards.filter((c) => c.dueOn <= today).length),
      focusMinutesToday: Math.round((focus[0]?.seconds ?? 0) / 60),
      potd: potd.today,
      plan: plan === null ? null : { track: plan.track, startedAt: plan.startedAt, finishOn: plan.finishOn, deadline: plan.deadline, sprint: plan.sprint, sprints: plan.sprints, today: plan.today, moved: plan.moved },
      // An ML or web track is gone on with once begun, and never put in front of a learner who has not.
      continue: active ?? continuing.find((t) => familyOf(t.slug) === "dsa" || t.done > 0) ?? null,
      solved: state.solved.size,
      frozenToday: state.frozen.has(today),
      todayKept: keptToday,
      freezesLeft: this.#streaks !== undefined ? await this.#streaks.daysOffLeft(site.orgId, learner.id).then((l) => l.month + l.extra) : Math.max(0, rules.freezesPerMonth - [...state.frozen].filter((d) => d.slice(0, 7) === today.slice(0, 7)).length),
    };
  }

  /**
   * What a reminder says: the day's tasks still open, the cards due, the
   * streak. Read without paying the day's check-in: opening the email is not
   * opening the dashboard.
   */
  async digest(site: PracticeSite, learner: Learner) {
    const today = this.#today();
    const [state, cards, plan] = await Promise.all([this.#state(site, learner), this.#store.cards(practiceLearner(site.orgId, learner.id)), this.plan(site, learner)]);
    return {
      today,
      tasks: (plan?.today ?? []).filter((t) => !t.done).map((t) => ({ title: t.title, estMinutes: t.estMinutes })),
      dueCards: Math.min(REVISE_PER_DAY, cards.filter((c) => c.dueOn <= today).length),
      streak: (await this.#streak(site, learner, state)).current,
    };
  }

  // --- a day off ----------------------------------------------------------------------------------

  /**
   * Take today off (or, until midnight, yesterday): the streak neither grows
   * nor breaks, no reminder goes, and today's open tasks move on to the days
   * ahead.
   */
  async freeze(site: PracticeSite, learner: Learner, which: "today" | "yesterday" = "today") {
    const scope = practiceLearner(site.orgId, learner.id);
    const today = this.#today();
    const { day, left } = await this.#dayOff(site, learner, which);
    let moved = 0;
    const plan = await this.#store.activePlan(scope);
    // The planner's own plan is left alone while the planner is on, as `plan` does: it shows what was missed, and the learner adjusts.
    if (plan !== null && which === "today" && !(plan.mode === "sprints" && plannerOn(await this.#rules(site)))) {
      // As if today were already over.
      const { moves } = reschedule(await this.#store.tasks(scope, plan.id), addDays(today, 1), plan.dailyMinutes, plan.offDays, plan.weekendMinutes);
      await this.#store.moveTasks(scope, moves);
      moved = moves.length;
    }
    return { day, freezesLeft: left, moved };
  }

  async #dayOff(site: PracticeSite, learner: Learner, which: "today" | "yesterday"): Promise<{ readonly day: string; readonly left: number }> {
    if (this.#streaks === undefined) throw new PracticeError("unavailable", "Days off are not open on this server");
    return this.#streaks.takeDayOff(site.orgId, learner.id, which);
  }

  // --- the end of a sprint ----------------------------------------------------------------------

  /**
   * The questions a sprint's quiz asks, ten at most: those the sprint practised that can be checked at once, then those of
   * its lessons' own quizzes, a question of each lesson in turn. Published ones only, and none of a lesson that needs
   * Plus this learner does not hold.
   */
  async #sprintQuestions(site: PracticeSite, learner: Learner, tasks: readonly Pick<Task, "kind" | "itemId">[]): Promise<readonly string[]> {
    const itemsOf = (kind: Task["kind"]) => [...new Set(tasks.flatMap((t) => (t.kind === kind && t.itemId !== null ? [t.itemId] : [])))];
    const { briefs, quizzes } = await this.#published.of(site.orgId);
    const asks = new Set(briefs.flatMap((p) => (p.kind === "mcq" || p.kind === "numeric" ? [p.id] : [])));
    const picked = new Set(itemsOf("practice").filter((id) => asks.has(id)));
    const read = picked.size >= QUIZ_QUESTIONS ? [] : itemsOf("learn").filter((id) => (quizzes.get(id) ?? 0) > 0);
    if (read.length > 0) {
      const locked = await this.#locked(site, learner);
      const lists = [...(await this.#store.lessonQuizzes(practiceLearner(site.orgId, null), read.filter((id) => !locked.has(id)))).values()];
      for (let i = 0; lists.some((l) => l.length > i); i++) for (const l of lists) if (l[i] !== undefined && asks.has(l[i]!)) picked.add(l[i]!);
    }
    return [...picked].slice(0, QUIZ_QUESTIONS);
  }

  /** A sprint's quiz for its closing card: how many questions, and the best sitting so far. */
  async sprintQuizCard(site: PracticeSite, learner: Learner, planId: string, sprint: number, tasks: readonly Pick<Task, "kind" | "itemId">[]) {
    const [ids, sittings] = await Promise.all([this.#sprintQuestions(site, learner, tasks), this.#store.sprintQuizzes(practiceLearner(site.orgId, learner.id), planId)]);
    if (ids.length === 0) return null;
    const best = sittings.filter((q) => q.sprint === sprint).sort((a, b) => b.score / b.total - a.score / a.total)[0];
    return { questions: ids.length, best: best === undefined ? null : { score: best.score, total: best.total, passed: isPass(best.score, best.total) } };
  }

  async #sprint(site: PracticeSite, learner: Learner, sprint: number, want?: TextLanguage) {
    const scope = practiceLearner(site.orgId, learner.id);
    const plan = await this.#store.activePlan(scope);
    if (plan === null) throw new PracticeError("not_found", "No study plan");
    const tasks = (await this.#store.tasks(scope, plan.id)).filter((t) => t.sprint === sprint);
    if (tasks.length === 0) throw new PracticeError("not_found", "No such sprint");
    const today = this.#today();
    // The sprint's days as planned: work missed is moved on, but the sprint still ends when it
    // was meant to; and the revision a quiz sent back does not keep it open.
    const lastDay = tasks
      .filter((t) => !(t.kind === "revise" && t.itemId !== null))
      .map((t) => t.rescheduledFrom ?? t.day)
      .sort()
      .at(-1)!;
    // Open once its work is done, or its days are over.
    const open = tasks.every((t) => t.doneAt !== null) || today > lastDay;
    const ids = await this.#sprintQuestions(site, learner, tasks);
    const problems = new Map((await this.#practice.problemsByIds(practiceStaff(site.orgId), ids, { withTranslations: want !== undefined })).map((p) => [p.id, p]));
    const asked = ids.map((id) => problems.get(id)).filter((p): p is PracticeProblem => p !== undefined);
    return { scope, plan, tasks, today, open, asked };
  }

  /** A sprint's quiz: the sprint's questions that can be checked at once, when the sprint is done. In the reading language (`textLang`) where they have it. */
  async sprintQuiz(site: PracticeSite, learner: Learner, sprint: number, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const { scope, plan, open, asked } = await this.#sprint(site, learner, sprint, want);
    const sittings = (await this.#store.sprintQuizzes(scope, plan.id)).filter((q) => q.sprint === sprint);
    // Each question as text, each marker its alt: a sprint's quiz has no page to draw a picture in.
    const questions = open
      ? await Promise.all(
          asked.map(async (own) => {
            const p = want === undefined ? own : localizeProblem(own, want).value;
            const lang = servedIn(own, want);
            const question = candidateQuestion(p.question);
            const plain = await this.#plain(site, p, questionTexts(question), lang);
            return { slug: p.slug, title: p.title, question: servedQuestion(question, plain), textLanguage: lang };
          }),
        )
      : [];
    return {
      sprint,
      open,
      passPercent: QUIZ_PASS_PERCENT,
      questions,
      count: asked.length,
      sittings: sittings.map((q) => ({ score: q.score, total: q.total, passed: isPass(q.score, q.total), takenAt: q.takenAt })),
    };
  }

  /**
   * Hand in a sprint's quiz: each answer checked, and the right one shown. Passed, it pays once; below the pass mark,
   * each question got wrong is due for revision today and comes back as a task on the next study day.
   *
   * A plan of the planner's is left as it stands (its sprints are closed by their learner, and a quiz never opens one
   * again): every question got wrong is due for revision, passed or not. It pays a pass of the first sitting alone, as
   * the answers are shown after it, and the same questions once, whatever plan they come in.
   */
  async takeSprintQuiz(site: PracticeSite, learner: Learner, sprint: number, answers: Readonly<Record<string, string>>, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const { scope, plan, tasks, today, open, asked } = await this.#sprint(site, learner, sprint, want);
    const sprints = plan.mode === "sprints";
    if (!open) throw new PracticeError("invalid", "The quiz opens when the sprint's work is done, or its days are over");
    if (asked.length === 0) throw new PracticeError("invalid", "This sprint has no questions that can be checked at once");
    await this.#refuseInContest(site, asked);
    const results: Record<string, boolean> = {};
    for (const p of asked) {
      const score = scoreDeterministic(p.question, answers[p.slug] ?? "");
      results[p.id] = score !== null && score.score >= p.question.maxScore;
    }
    const score = Object.values(results).filter(Boolean).length;
    const passed = isPass(score, asked.length);
    const first = !sprints || !(await this.#store.sprintQuizzes(scope, plan.id)).some((q) => q.sprint === sprint);
    const before = passed && first ? await this.#store.passedQuestions(scope, QUIZ_PASS_PERCENT) : new Set<string>();
    await this.#store.addSprintQuiz(scope, plan.id, { sprint, score, total: asked.length, results }, new Date(this.#now()));
    // It names the ones got wrong, and may be taken again: which answer is right is known from here.
    await this.#store.answersShown(scope, asked.map((p) => p.id), new Date(this.#now()));
    const wrong = asked.filter((p) => !results[p.id]);
    let revise = 0;
    if (wrong.length > 0 && (sprints || !passed)) {
      const cards = new Map((await this.#store.cards(scope)).map((c) => [c.problemId, c]));
      const next = studyDays(addDays(today, 1), plan.offDays).next().value as string;
      const all = await this.#store.tasks(scope, plan.id);
      let position = Math.max(-1, ...all.filter((t) => t.day === next).map((t) => t.position));
      const onDay = all.find((t) => t.day === next)?.sprint ?? sprint;
      for (const p of wrong) {
        const card = cards.get(p.id);
        if (card === undefined) await this.#store.addCard(scope, p.id, today);
        else if (card.dueOn > today) await this.#store.saveCard(scope, { ...card, dueOn: today });
        if (!sprints) await this.#store.addTask(scope, plan.id, { day: next, sprint: onDay, position: ++position, kind: "revise", itemId: p.id, title: `${REVISE}${p.title}`, estMinutes: 15 });
        revise++;
      }
    }
    // The same questions pay once, whatever plan they come in and whichever of them: a plan can be made again, and its answers are known by then.
    const key = `quiz:set:${createHash("sha256").update(asked.map((p) => p.id).sort().join("|")).digest("hex").slice(0, 32)}`;
    const reward = passed && first && asked.some((p) => !before.has(p.id)) ? await this.#pay(site, learner, "quiz", (await this.#rules(site)).coins.quiz, key) : NONE;
    const shown = await Promise.all(asked.map(async (own) => ({ slug: own.slug, right: results[own.id]!, ...(await this.#checked(site, own, want)) })));
    return { score, total: asked.length, passed, wrong: wrong.map((p) => p.slug), revise, reward, results: shown };
  }

  /** A sprint's revision notes: the learner's own notes on its lessons and problems, in the order they came. */
  async sprintNotes(site: PracticeSite, learner: Learner, sprint: number) {
    const { scope, tasks } = await this.#sprint(site, learner, sprint);
    const staff = practiceStaff(site.orgId);
    const [problems, lessons, notes] = await Promise.all([
      this.#practice.problemBriefsByIds(staff, tasks.flatMap((t) => (t.itemId === null ? [] : [t.itemId]))),
      this.#store.lessonBriefs(staff),
      this.#store.notes(scope),
    ]);
    const problemOf = new Map(problems.map((p) => [p.id, p]));
    const lessonOf = new Map(lessons.map((l) => [l.id, l]));
    const noteOf = new Map(notes.map((n) => [`${n.refKind}:${n.refId}`, n]));
    const seen = new Set<string>();
    const items = [];
    for (const t of [...tasks].sort((a, b) => a.day.localeCompare(b.day) || a.position - b.position)) {
      if (t.itemId === null || seen.has(t.itemId)) continue;
      seen.add(t.itemId);
      const p = problemOf.get(t.itemId);
      const l = lessonOf.get(t.itemId);
      if (p !== undefined) items.push({ kind: "problem" as const, slug: p.slug, title: p.title, note: noteOf.get(`problem:${p.id}`)?.body ?? null });
      else if (l !== undefined) items.push({ kind: "lesson" as const, slug: l.slug, title: l.title, note: noteOf.get(`lesson:${l.id}`)?.body ?? null });
    }
    return { sprint, items };
  }

  // --- the plan ------------------------------------------------------------------------------------

  #settings(input: { deadline: string; dailyMinutes: number; weekendMinutes?: number | null | undefined; offDays: readonly number[] }) {
    const today = this.#today();
    if (!DAY.test(input.deadline) || input.deadline < addDays(today, 6)) throw new PracticeError("invalid", "A deadline is a date at least a week away");
    if (input.deadline > addDays(today, 3 * 365)) throw new PracticeError("invalid", "A deadline is within three years");
    const minutes = (m: number) => Number.isInteger(m) && m >= 15 && m <= 720;
    if (!minutes(input.dailyMinutes)) throw new PracticeError("invalid", "Study 15 minutes to 12 hours a day");
    const weekendMinutes = input.weekendMinutes ?? null;
    if (weekendMinutes !== null && !minutes(weekendMinutes)) throw new PracticeError("invalid", "Study 15 minutes to 12 hours on a weekend day");
    const offDays = [...new Set(input.offDays)].sort();
    if (offDays.some((d) => !Number.isInteger(d) || d < 0 || d > 6)) throw new PracticeError("invalid", "Days off are 0 (Sunday) to 6 (Saturday)");
    if (offDays.length >= 7) throw new PracticeError("invalid", "Leave at least one day a week to study");
    return { today, deadline: input.deadline, dailyMinutes: input.dailyMinutes, weekendMinutes, offDays };
  }

  #planInput(input: { track: string; level: string; deadline: string; dailyMinutes: number; weekendMinutes?: number | null | undefined; offDays: readonly number[]; role?: string | null | undefined }) {
    if (!levels.includes(input.level as PlanLevel)) throw new PracticeError("invalid", "A level is beginner, intermediate or advanced");
    const role = input.role ?? null;
    if (role !== null && !ROLE_SLUGS.includes(role)) throw new PracticeError("invalid", `A role is one of ${ROLE_SLUGS.join(", ")}`);
    return { ...this.#settings(input), level: input.level as PlanLevel, role };
  }

  /**
   * The track's items not yet done, in order. With a role, each module's
   * problems on its topics come before the module's others; lessons keep
   * their places, and modules their order.
   */
  #remaining(track: Track, state: State, role: string | null = null): PlanItem[] {
    const fits = (id: string) => {
      const p = state.problems.get(id);
      return p !== undefined && fitsRole(role, p);
    };
    return this.#items(track, state)
      .flatMap((m) => {
        const left = m.items.filter((i) => i.status !== "done");
        const problems = left.filter((i) => i.kind === "problem");
        const ordered = [...problems.filter((i) => fits(i.id)), ...problems.filter((i) => !fits(i.id))];
        return left.map((i) => (i.kind === "problem" ? ordered.shift()! : i));
      })
      .map((i) => ({ itemId: i.id, kind: i.kind === "lesson" ? "learn" : "practice", title: i.title, minutes: i.kind === "lesson" ? i.estMinutes : null, difficulty: i.difficulty }));
  }

  /**
   * Up to ROLE_EXTRAS of the site's problems on the role's topics, not in the
   * plan and not solved, easiest first: one a day through the middle of the
   * plan, after the day's own work.
   */
  async #withRole(site: PracticeSite, learner: Learner, state: State, role: string | null, tasks: readonly TaskDraft[]): Promise<readonly TaskDraft[]> {
    if (role === null || tasks.length === 0) return tasks;
    const order = { easy: 0, medium: 1, hard: 2 } as const;
    // Any problem of DSA Problems may be one, never an ML or web one: every one the learner may read, as a brief (no cap).
    const extras = state.briefs
      .filter((p) => familyOf(p.slug) === "dsa" && !tasks.some((t) => t.itemId === p.id) && !state.solved.has(p.id) && fitsRole(role, p))
      .sort((a, b) => order[a.difficulty] - order[b.difficulty] || a.title.localeCompare(b.title))
      .slice(0, ROLE_EXTRAS);
    if (extras.length === 0) return tasks;
    const days = [...new Set(tasks.map((t) => t.day))].sort();
    const middle = days.slice(Math.floor(days.length * 0.35), Math.max(Math.floor(days.length * 0.35) + 1, Math.floor(days.length * 0.7)));
    const out = [...tasks];
    extras.forEach((p, i) => {
      const day = middle[i % middle.length]!;
      const onDay = out.filter((t) => t.day === day);
      out.push({
        day,
        sprint: onDay[0]?.sprint ?? Math.max(...tasks.map((t) => t.sprint)),
        position: Math.max(-1, ...onDay.map((t) => t.position)) + 1,
        kind: "practice",
        itemId: p.id,
        title: p.title,
        estMinutes: { easy: 20, medium: 40, hard: 60 }[p.difficulty],
      });
    });
    return out;
  }

  async #planFor(site: PracticeSite, learner: Learner, input: PlanRequest) {
    const { today, level, offDays, weekendMinutes, role } = this.#planInput(input);
    const state = await this.#state(site, learner);
    const track = state.tracks.find((t) => t.slug === input.track);
    if (track === undefined) throw new PracticeError("not_found", "No such track");
    const all = this.#remaining(track, state, role);
    if (input.upTo !== undefined && (!Number.isInteger(input.upTo) || input.upTo < 1)) throw new PracticeError("invalid", "Plan at least one item");
    const items = input.upTo === undefined ? all : all.slice(0, input.upTo);
    const outcome = generatePlan({ items, level, start: today, deadline: input.deadline, dailyMinutes: input.dailyMinutes, weekendMinutes, offDays });
    return { track, level, offDays, weekendMinutes, role, state, outcome, of: all.length };
  }

  /** What a plan would be, before it is started. */
  async previewPlan(site: PracticeSite, learner: Learner, input: PlanRequest) {
    await this.#planAllowed(site, learner);
    const { track, outcome, of } = await this.#planFor(site, learner, input);
    const work = outcome.tasks.filter((t) => t.kind !== "revise");
    const neededMinutes = outcome.studyDaysToDeadline === 0 ? null : Math.ceil(outcome.totalMinutes / outcome.studyDaysToDeadline / 0.8 / 5) * 5;
    return {
      track: { slug: track.slug, title: track.title },
      tasks: outcome.tasks.filter((t) => t.kind !== "revise").length,
      totalMinutes: outcome.totalMinutes,
      finishOn: outcome.finishOn,
      deadline: input.deadline,
      fits: outcome.fits,
      sprints: sprintSummary(outcome.tasks),
      // When it does not fit: how much a day it would take to finish in time.
      dailyMinutesToFit: outcome.fits || neededMinutes === null ? null : Math.min(720, Math.max(input.dailyMinutes + 5, neededMinutes)),
      // The third way when it does not fit: plan only the items that fit by the deadline, in the track's order.
      itemsThatFit: outcome.fits ? null : { items: work.filter((t) => t.day <= input.deadline).length, of },
    };
  }

  async startPlan(site: PracticeSite, learner: Learner, input: PlanRequest & { goal?: string | undefined }) {
    await this.#planAllowed(site, learner);
    const { track, level, offDays, weekendMinutes, role, state, outcome } = await this.#planFor(site, learner, input);
    const goal = (input.goal ?? "").trim().slice(0, 200);
    const tasks = await this.#withCompanies(site, learner, await this.#withRole(site, learner, state, role, outcome.tasks));
    await this.#store.startPlan(
      practiceLearner(site.orgId, learner.id),
      { trackId: track.id, level, deadline: input.deadline, dailyMinutes: input.dailyMinutes, weekendMinutes, offDays, goal, role },
      tasks,
    );
    return (await this.plan(site, learner))!;
  }

  /**
   * The target companies' problems, in the plan's last 30% of study days: one
   * a day, in turn, after the day's own work. Problems the track already has
   * are left where they are.
   */
  async #withCompanies(site: PracticeSite, learner: Learner, tasks: readonly TaskDraft[]): Promise<readonly TaskDraft[]> {
    const ids = (await this.#companyProblems(site, learner)).filter((id) => !tasks.some((t) => t.itemId === id));
    if (ids.length === 0 || tasks.length === 0) return tasks;
    const problems = new Map((await this.#practice.problemBriefsByIds(practiceStaff(site.orgId), ids)).map((p) => [p.id, p]));
    const days = [...new Set(tasks.map((t) => t.day))].sort();
    const tail = days.slice(Math.floor(days.length * 0.7));
    const out = [...tasks];
    ids.forEach((id, i) => {
      const p = problems.get(id);
      if (p === undefined) return;
      const day = tail[i % tail.length]!;
      const onDay = out.filter((t) => t.day === day);
      out.push({
        day,
        sprint: onDay[0]?.sprint ?? Math.max(...tasks.map((t) => t.sprint)),
        position: Math.max(-1, ...onDay.map((t) => t.position)) + 1,
        kind: "practice",
        itemId: p.id,
        title: p.title,
        estMinutes: { easy: 20, medium: 40, hard: 60 }[p.difficulty],
      });
    });
    return out;
  }

  /**
   * Change a running plan's deadline, minutes or days off. What is done stays
   * done; the track's remaining items are laid out again from today, in new
   * sprints after the ones begun, so a sprint's quiz keeps its questions.
   */
  async changePlan(site: PracticeSite, learner: Learner, change: { deadline?: string; dailyMinutes?: number; weekendMinutes?: number | null; offDays?: readonly number[] }) {
    const scope = practiceLearner(site.orgId, learner.id);
    const plan = await this.#store.activePlan(scope);
    if (plan === null) throw new PracticeError("not_found", "There is no plan to change");
    // The planner's own (learn-planner.ts): its subjects are not one track's, so laying a track out again would lose them.
    if (plan.mode === "sprints") {
      if (this.#sprintPlan === null || plannerOn(await this.#rules(site))) throw new PracticeError("invalid", "This plan is changed from its own page");
      await this.#sprintPlan(site, learner, change);
      return (await this.plan(site, learner))!;
    }
    const settings = this.#settings({
      deadline: change.deadline ?? plan.deadline,
      dailyMinutes: change.dailyMinutes ?? plan.dailyMinutes,
      weekendMinutes: change.weekendMinutes === undefined ? plan.weekendMinutes : change.weekendMinutes,
      offDays: change.offDays ?? plan.offDays,
    });
    const state = await this.#state(site, learner);
    const track = state.tracks.find((t) => t.id === plan.trackId);
    if (track === undefined) throw new PracticeError("not_found", "The plan's track is gone");
    const tasks = await this.#store.tasks(scope, plan.id);
    const kept = tasks.filter((t) => t.doneAt !== null || t.kind === "custom" || (t.kind === "revise" && t.itemId !== null));
    const begun = Math.max(0, ...tasks.filter((t) => t.doneAt !== null || t.day < settings.today).map((t) => t.sprint));
    const outcome = generatePlan({ ...settings, items: this.#remaining(track, state, plan.role), level: plan.level, start: settings.today });
    // Role problems already in the plan, done or kept, are not added twice.
    const withRole = (await this.#withRole(site, learner, state, plan.role, outcome.tasks)).filter((t) => !kept.some((k) => k.itemId !== null && k.itemId === t.itemId));
    const laid = (await this.#withCompanies(site, learner, withRole)).map((t) => ({ ...t, sprint: t.sprint + begun, title: t.kind === "revise" && t.itemId === null ? `Sprint ${t.sprint + begun} revision` : t.title }));
    // A task kept for today goes first; new ones follow it on the same day.
    const after = new Map<string, number>();
    for (const t of kept.filter((k) => k.doneAt === null)) after.set(t.day, Math.max(after.get(t.day) ?? -1, t.position));
    await this.#store.replan(
      scope,
      plan.id,
      { deadline: settings.deadline, dailyMinutes: settings.dailyMinutes, weekendMinutes: settings.weekendMinutes, offDays: settings.offDays },
      laid.map((t) => ({ ...t, position: t.position + (after.get(t.day) ?? -1) + 1 })),
    );
    return (await this.plan(site, learner))!;
  }

  async archivePlan(site: PracticeSite, learner: Learner): Promise<void> {
    await this.#store.archivePlan(practiceLearner(site.orgId, learner.id));
  }

  /**
   * The active plan, after moving on whatever was left undone on days gone by. With a reading language (`textLang`), its
   * track's and its tasks' titles in it where they have one; a plan itself keeps the titles it was made with.
   */
  async plan(site: PracticeSite, learner: Learner, reading: ReadingOptions = {}) {
    const want = reading.textLang;
    const scope = practiceLearner(site.orgId, learner.id);
    const plan = await this.#store.activePlan(scope);
    if (plan === null) return null;
    const today = this.#today();
    let tasks = await this.#store.tasks(scope, plan.id);
    // The planner's plan keeps what was missed until the learner adjusts it or takes a break (learn-planner.ts); with the planner off, it moves on by itself as every plan did.
    const waits = plan.mode === "sprints" && plannerOn(await this.#rules(site));
    const { moves } = waits ? { moves: [] } : reschedule(tasks, today, plan.dailyMinutes, plan.offDays, plan.weekendMinutes);
    if (moves.length > 0) {
      await this.#store.moveTasks(scope, moves);
      tasks = await this.#store.tasks(scope, plan.id);
    }
    const lastDay = tasks.length === 0 ? today : [...tasks].sort((a, b) => b.day.localeCompare(a.day))[0]!.day;
    // Running past the deadline: the learner hears it, once a week at most.
    if (moves.length > 0 && lastDay > plan.deadline && (await this.#store.noteLate(scope, plan.id, today))) {
      await this.#planLate(site, learner, { finishOn: lastDay, deadline: plan.deadline });
    }
    const { tracks } = await this.#published.of(site.orgId);
    const found = tracks.find((t) => t.id === plan.trackId);
    const track = found === undefined || want === undefined ? found : localizeTrack(found, want).value;
    const open = tasks.filter((t) => t.doneAt === null);
    const finishOn = tasks.length === 0 ? today : [...tasks].sort((a, b) => b.day.localeCompare(a.day))[0]!.day;
    const todays = tasks.filter((t) => t.day === today);
    const current = todays[0]?.sprint ?? open[0]?.sprint ?? Math.max(0, ...tasks.map((t) => t.sprint));
    return {
      track: { slug: track?.slug ?? "", title: track?.title ?? (plan.mode === "sprints" ? plan.name : "Track") },
      level: plan.level,
      deadline: plan.deadline,
      dailyMinutes: plan.dailyMinutes,
      weekendMinutes: plan.weekendMinutes,
      offDays: plan.offDays,
      goal: plan.goal,
      role: plan.role as PrepRole | null,
      startedAt: plan.createdAt,
      finishOn,
      onTrack: finishOn <= plan.deadline,
      daysLeft: Math.max(0, daysBetween(today, plan.deadline)),
      studyDaysLeft: countStudyDays(today, plan.deadline, plan.offDays),
      done: tasks.filter((t) => t.doneAt !== null).length,
      total: tasks.length,
      sprint: current,
      sprints: sprintSummary(tasks),
      moved: moves.length,
      today: await this.#taskViews(site, todays, want),
      upcoming: await this.#taskViews(site, tasks.filter((t) => t.day > today).slice(0, 40), want),
      completed: await this.#taskViews(site, tasks.filter((t) => t.doneAt !== null).sort((a, b) => b.doneAt!.localeCompare(a.doneAt!)).slice(0, 40), want),
    };
  }

  async #taskViews(site: PracticeSite, tasks: readonly Task[], want?: TextLanguage) {
    if (tasks.length === 0) return [];
    const titled = want === undefined ? null : await this.titlesIn(site, want);
    const scope = practiceStaff(site.orgId);
    const [problems, lessons] = await Promise.all([this.#practice.problemBriefsByIds(scope, tasks.flatMap((t) => (t.itemId === null ? [] : [t.itemId]))), this.#store.lessonBriefs(scope)]);
    const problemOf = new Map(problems.map((p) => [p.id, p]));
    const lessonOf = new Map(lessons.map((l) => [l.id, l]));
    return tasks.map((t) => {
      const p = t.itemId === null ? undefined : problemOf.get(t.itemId);
      const l = t.itemId === null ? undefined : lessonOf.get(t.itemId);
      // A question with one answer is a quiz in every plan, one of before the planner too.
      const quiz = t.quiz || (p !== undefined && (p.kind === "mcq" || p.kind === "numeric"));
      return {
        id: t.id,
        day: t.day,
        sprint: t.sprint,
        kind: t.kind,
        quiz,
        title: titled === null || t.itemId === null || (p === undefined && l === undefined) ? t.title : taskTitle(t.title, (own) => titled(p !== undefined ? "problem" : "lesson", t.itemId!, own)),
        estMinutes: t.estMinutes,
        done: t.doneAt !== null,
        movedFrom: t.rescheduledFrom,
        link: p !== undefined ? { kind: "problem" as const, slug: p.slug } : l !== undefined ? { kind: "lesson" as const, slug: l.slug } : null,
        difficulty: quiz ? null : (p?.difficulty ?? null),
      };
    });
  }

  async addTask(site: PracticeSite, learner: Learner, input: { title: string; estMinutes: number; day?: string }) {
    const scope = practiceLearner(site.orgId, learner.id);
    const plan = await this.#store.activePlan(scope);
    if (plan === null) throw new PracticeError("not_found", "Start a plan first");
    const title = input.title.trim();
    if (title.length < 1 || title.length > 200) throw new PracticeError("invalid", "A task is 1 to 200 characters");
    if (!Number.isInteger(input.estMinutes) || input.estMinutes < 1 || input.estMinutes > 600) throw new PracticeError("invalid", "A task takes 1 to 600 minutes");
    const today = this.#today();
    const day = input.day ?? today;
    if (!DAY.test(day) || day < today) throw new PracticeError("invalid", "A task is for today or a day to come");
    if (day > addDays(today, PLANNER_LIMITS.maxDays)) throw new PracticeError("invalid", "Choose a day within three years");
    const tasks = await this.#store.tasks(scope, plan.id);
    if (tasks.filter((t) => t.kind === "custom").length >= OWN_TASKS) throw new PracticeError("limit_reached", `A plan holds ${OWN_TASKS} tasks of your own, and yours has them`);
    const sameDay = tasks.filter((t) => t.day === day);
    const sprint = sameDay[0]?.sprint ?? tasks.filter((t) => t.day <= day).at(-1)?.sprint ?? 1;
    await this.#store.addTask(scope, plan.id, { day, sprint, position: sameDay.length, kind: "custom", itemId: null, title, estMinutes: input.estMinutes });
  }

  async setTaskDone(site: PracticeSite, learner: Learner, id: string, done: boolean): Promise<void> {
    if (!(await this.#store.setTaskDone(practiceLearner(site.orgId, learner.id), id, done ? new Date(this.#now()) : null))) throw new PracticeError("not_found", "No such task");
  }

  async startFocus(site: PracticeSite, learner: Learner, taskId: string | null) {
    const id = await this.#store.startFocus(practiceLearner(site.orgId, learner.id), taskId, new Date(this.#now()));
    return { id, startedAt: new Date(this.#now()).toISOString() };
  }

  async stopFocus(site: PracticeSite, learner: Learner, id: string) {
    const seconds = await this.#store.stopFocus(practiceLearner(site.orgId, learner.id), id, new Date(this.#now()));
    if (seconds !== null) return { seconds };
    // Ended already: a task's clock started since (learn-planner-store.ts `timer`), and the time counts there from then on.
    const counted = await this.#store.endedFocus(practiceLearner(site.orgId, learner.id), id);
    if (counted === null) throw new PracticeError("not_found", "No such focus session");
    return { seconds: counted };
  }

  async focusWeek(site: PracticeSite, learner: Learner) {
    const today = this.#today();
    const days = await this.#store.focusByDay(practiceLearner(site.orgId, learner.id), addDays(today, -6));
    return { days: Array.from({ length: 7 }, (_, i) => addDays(today, i - 6)).map((day) => ({ day, minutes: Math.round((days.find((d) => d.day === day)?.seconds ?? 0) / 60) })) };
  }

  // --- revision ------------------------------------------------------------------------------------

  async revision(site: PracticeSite, learner: Learner) {
    const scope = practiceLearner(site.orgId, learner.id);
    const today = this.#today();
    const [cards, notes] = await Promise.all([this.#store.cards(scope), this.#store.notes(scope)]);
    const problemOf = new Map((await this.#practice.problemBriefsByIds(scope, cards.map((c) => c.problemId))).map((p) => [p.id, p]));
    const noteOf = new Map(notes.filter((n) => n.refKind === "problem").map((n) => [n.refId, n.body]));
    const due = cards.filter((c) => c.dueOn <= today && problemOf.has(c.problemId));
    const at = new Date(this.#now()).toISOString();
    // What each grade would set, so a learner sees it before choosing (Learn's revision, K2-3).
    const days = (c: (typeof cards)[number], grade: Grade) => review(c, grade, today, at).intervalDays;
    const ahead = cards.filter((c) => c.dueOn > today && problemOf.has(c.problemId)).sort((a, b) => a.dueOn.localeCompare(b.dueOn) || a.problemId.localeCompare(b.problemId));
    const on = (n: number) => new Date(Date.parse(`${today}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);
    return {
      due: due.slice(0, REVISE_PER_DAY).map((c) => {
        const p = problemOf.get(c.problemId)!;
        return {
          slug: p.slug,
          title: p.title,
          difficulty: p.difficulty,
          tags: p.tags,
          dueOn: c.dueOn,
          lastReviewedAt: c.reviewedAt,
          reps: c.reps,
          note: noteOf.get(p.id) ?? null,
          next: { again: days(c, "again"), hard: days(c, "hard"), good: days(c, "good"), easy: days(c, "easy") },
        };
      }),
      later: Math.max(0, due.length - REVISE_PER_DAY),
      upcoming: cards.filter((c) => c.dueOn > today).length,
      ahead: ahead.slice(0, REVISE_AHEAD).map((c) => {
        const { slug, title, difficulty, tags } = problemOf.get(c.problemId)!;
        return { slug, title, difficulty, tags, dueOn: c.dueOn };
      }),
      // How many come back on each of the next days, from today's own.
      nextDays: Array.from({ length: REVISE_DAYS }, (_, n) => (n === 0 ? due.length : ahead.filter((c) => c.dueOn === on(n)).length)),
    };
  }

  async grade(site: PracticeSite, learner: Learner, problemSlug: string, grade: string) {
    if (!["again", "hard", "good", "easy"].includes(grade)) throw new PracticeError("invalid", "A grade is again, hard, good or easy");
    const scope = practiceLearner(site.orgId, learner.id);
    const problem = await this.#practice.problemBySlug(scope, problemSlug);
    const card = problem === null ? undefined : (await this.#store.cards(scope)).find((c) => c.problemId === problem.id);
    if (card === undefined) throw new PracticeError("not_found", "Nothing to revise for that problem");
    const next = review(card, grade as Grade, this.#today(), new Date(this.#now()).toISOString());
    await this.#store.saveCard(scope, next);
    return { dueOn: next.dueOn, intervalDays: next.intervalDays };
  }

  // --- saved lists -------------------------------------------------------------------------------------

  async lists(site: PracticeSite, learner: Learner) {
    const scope = practiceLearner(site.orgId, learner.id);
    const [saved, progress] = await Promise.all([this.#store.saved(scope), this.#practice.progress(scope)]);
    const problemOf = new Map((await this.#practice.problemBriefsByIds(scope, saved.map((s) => s.problemId))).map((p) => [p.id, p]));
    const solved = new Set(progress.solved.map((s) => s.problemId));
    const names = [...new Set(["Bookmarks", ...saved.map((s) => s.list)])];
    return names.map((name) => {
      const problems = saved
        .filter((s) => s.list === name)
        .flatMap((s) => {
          const p = problemOf.get(s.problemId);
          return p === undefined ? [] : [{ slug: p.slug, title: p.title, difficulty: p.difficulty, solved: solved.has(p.id) }];
        });
      return { name, problems, solved: problems.filter((p) => p.solved).length };
    });
  }

  async #problem(site: PracticeSite, learner: Learner, slug: string): Promise<PracticeProblem> {
    const problem = await this.#practice.problemBySlug(practiceLearner(site.orgId, learner.id), slug);
    if (problem === null) throw new PracticeError("not_found", "No such problem");
    return problem;
  }

  async save(site: PracticeSite, learner: Learner, list: string, slug: string): Promise<void> {
    const name = list.trim();
    if (!LIST_NAME.test(name)) throw new PracticeError("invalid", "A list's name is 1 to 60 letters, digits and spaces");
    const scope = practiceLearner(site.orgId, learner.id);
    const saved = await this.#store.saved(scope);
    if (!saved.some((s) => s.list === name) && new Set(saved.map((s) => s.list)).size >= 30) throw new PracticeError("invalid", "Keep 30 lists at most");
    if (saved.filter((s) => s.list === name).length >= 500) throw new PracticeError("invalid", "A list holds 500 problems at most");
    await this.#store.save(scope, name, (await this.#problem(site, learner, slug)).id);
  }

  async unsave(site: PracticeSite, learner: Learner, list: string, slug: string): Promise<void> {
    await this.#store.unsave(practiceLearner(site.orgId, learner.id), list.trim(), (await this.#problem(site, learner, slug)).id);
  }

  // --- notes -----------------------------------------------------------------------------------------

  async notes(site: PracticeSite, learner: Learner) {
    const scope = practiceLearner(site.orgId, learner.id);
    const [notes, lessons] = await Promise.all([this.#store.notes(scope), this.#store.lessonBriefs(scope)]);
    const problemOf = new Map((await this.#practice.problemBriefsByIds(scope, notes.flatMap((n) => (n.refKind === "problem" ? [n.refId] : [])))).map((p) => [p.id, p]));
    const lessonOf = new Map(lessons.map((l) => [l.id, l]));
    return notes.map((n) => ({
      kind: n.refKind,
      ref: n.refKind === "problem" ? (problemOf.get(n.refId)?.slug ?? n.refId) : n.refKind === "lesson" ? (lessonOf.get(n.refId)?.slug ?? n.refId) : n.refId,
      title: n.title,
      body: n.body,
      updatedAt: n.updatedAt,
    }));
  }

  /**
   * A track's notes in the track's order, module by module, to print as one
   * document; and the learner's topic notes after them. Only what has a note.
   */
  async noteBook(site: PracticeSite, learner: Learner, trackSlug: string) {
    const state = await this.#state(site, learner);
    const track = state.tracks.find((t) => t.slug === trackSlug);
    if (track === undefined) throw new PracticeError("not_found", "No such track");
    const notes = await this.#store.notes(practiceLearner(site.orgId, learner.id));
    const noteOf = new Map(notes.map((n) => [`${n.refKind}:${n.refId}`, n]));
    const modules = this.#items(track, state)
      .map((m) => ({
        title: m.title,
        notes: m.items.flatMap((i) => {
          const note = noteOf.get(`${i.kind}:${i.id}`);
          return note === undefined || note.body.trim() === "" ? [] : [{ kind: i.kind, slug: i.slug, title: i.title, body: note.body }];
        }),
      }))
      .filter((m) => m.notes.length > 0);
    const topics = notes.filter((n) => n.refKind === "topic" && n.body.trim() !== "").map((n) => ({ title: n.title, body: n.body }));
    return { track: { slug: track.slug, title: track.title }, modules, topics };
  }

  /** The stored reference: a problem's or a lesson's id, or a topic's own name. */
  async #ref(site: PracticeSite, learner: Learner, kind: string, ref: string): Promise<{ kind: NoteKind; id: string; title: string }> {
    const scope = practiceLearner(site.orgId, learner.id);
    if (kind === "problem") {
      const p = await this.#problem(site, learner, ref);
      return { kind, id: p.id, title: p.title };
    }
    if (kind === "lesson") {
      const l = await this.#store.lessonBySlug(scope, ref);
      if (l === null) throw new PracticeError("not_found", "No such lesson");
      return { kind, id: l.id, title: l.title };
    }
    if (kind === "topic") {
      const topic = slugOf(ref);
      if (topic.length < 1 || topic.length > 80) throw new PracticeError("invalid", "A topic is named in 1 to 80 characters");
      return { kind, id: topic, title: ref.trim().slice(0, 160) || topic };
    }
    throw new PracticeError("invalid", "A note is on a problem, a lesson or a topic");
  }

  async note(site: PracticeSite, learner: Learner, kind: string, ref: string) {
    const r = await this.#ref(site, learner, kind, ref);
    const note = (await this.#store.notes(practiceLearner(site.orgId, learner.id))).find((n) => n.refKind === r.kind && n.refId === r.id);
    return { kind: r.kind, ref, title: note?.title ?? r.title, body: note?.body ?? "", updatedAt: note?.updatedAt ?? null };
  }

  async saveNote(site: PracticeSite, learner: Learner, kind: string, ref: string, input: { title?: string; body: string }) {
    const r = await this.#ref(site, learner, kind, ref);
    if (input.body.length > 50_000) throw new PracticeError("invalid", "A note is 50,000 characters at most");
    const title = (input.title ?? r.title).trim().slice(0, 160) || r.title;
    const scope = practiceLearner(site.orgId, learner.id);
    if (input.body.trim() === "") {
      await this.#store.deleteNote(scope, r.kind, r.id);
      return { kind: r.kind, ref, title, body: "", updatedAt: null };
    }
    const existing = await this.#store.notes(scope);
    if (!existing.some((n) => n.refKind === r.kind && n.refId === r.id) && existing.length >= 2000) throw new PracticeError("invalid", "Keep 2,000 notes at most");
    const saved = await this.#store.saveNote(scope, { refKind: r.kind, refId: r.id, title, body: input.body });
    // A note on a problem is something to come back to: it gets a revision card, if it has none.
    if (r.kind === "problem") await this.#store.addCard(scope, r.id, addDays(this.#today(), 1));
    return { kind: r.kind, ref, title: saved.title, body: saved.body, updatedAt: saved.updatedAt };
  }

  // --- the problem of the day ---------------------------------------------------------------------------

  /**
   * Today's problem and a calendar: the last 30 days, or one month's days up
   * to today (`month`, YYYY-MM), newest first; with today's date and the
   * learner's days off in that range, so a month can be drawn whole.
   */
  /** Today's problem of the day's id, or null (a problem page's "Problem of the day" tag). */
  async potdToday(site: PracticeSite): Promise<string | null> {
    const today = this.#today();
    const [potd] = await this.#store.potd(practiceLearner(site.orgId, null), today, today);
    return potd?.problemId ?? null;
  }

  async potd(site: PracticeSite, learner: Learner | null, month?: string, reading: ReadingOptions = {}) {
    const today = this.#today();
    let from = addDays(today, -29);
    let to = today;
    if (month !== undefined) {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(month)) throw new PracticeError("invalid", "A month is written YYYY-MM");
      const [y, m] = month.split("-").map(Number) as [number, number];
      from = `${month}-01`;
      const last = new Date(Date.UTC(y, m, 0)).toISOString().slice(0, 10);
      to = last < today ? last : today;
    }
    const scope = practiceLearner(site.orgId, learner?.id ?? null);
    const [days, todays, progress, frozen] = await Promise.all([
      from <= to ? this.#store.potd(scope, from, to) : Promise.resolve([]),
      to < today ? this.#store.potd(scope, today, today) : Promise.resolve([]),
      this.#practice.progress(scope),
      learner === null ? Promise.resolve([] as readonly string[]) : this.#store.freezes(scope),
    ]);
    const problemOf = new Map((await this.#practice.problemBriefsByIds(scope, [...days, ...todays].map((d) => d.problemId))).map((p) => [p.id, p]));
    const solvedOn = new Map(progress.solved.map((s) => [s.problemId, istDay(Date.parse(s.at))]));
    const titled = reading.textLang === undefined ? null : await this.titlesIn(site, reading.textLang);
    const view = (d: { day: string; problemId: string }) => {
      const p = problemOf.get(d.problemId);
      if (p === undefined) return null;
      const solved = solvedOn.get(p.id);
      return { day: d.day, slug: p.slug, title: titled?.("problem", p.id, p.title) ?? p.title, difficulty: p.difficulty, solved: solved !== undefined, solvedThatDay: solved === d.day };
    };
    const calendar = days.map(view).filter((d): d is NonNullable<typeof d> => d !== null);
    const now = [...calendar, ...todays.map(view)].find((d) => d?.day === today) ?? null;
    const daysOff = [...new Set(frozen)].filter((d) => d >= from && d <= to).sort();
    return { today: now, calendar: calendar.reverse(), date: today, daysOff };
  }

  // --- coins -----------------------------------------------------------------------------------------------

  async coins(site: PracticeSite, learner: Learner) {
    const { balance, history } = await this.#store.coins(practiceLearner(site.orgId, learner.id), 100);
    return { balance, dailyCap: (await this.#rules(site)).coins.dailyCap, history: history.map(({ rule, amount, createdAt }) => ({ rule, amount, at: createdAt })) };
  }

  /** Where titles and usernames come from (Prep's ratings and profiles), once that service exists. */
  usePeople(people: People): void {
    this.#people = people;
  }

  // --- staff: content ---------------------------------------------------------------------------------------

  async staffTracks(orgId: OrgId) {
    return this.#store.tracks(practiceStaff(orgId));
  }

  async saveTrack(
    orgId: OrgId,
    id: string | null,
    input: {
      title: string;
      slug?: string | undefined;
      description: string;
      position?: number | undefined;
      published: boolean;
      modules: readonly { title: string; items: readonly { problemId?: string | undefined; lessonId?: string | undefined }[] }[];
    },
  ) {
    const title = input.title.trim();
    if (title.length < 1 || title.length > 160) throw new PracticeError("invalid", "A title is 1 to 160 characters");
    const slug = input.slug ?? slugOf(title);
    if (!/^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/.test(slug)) throw new PracticeError("invalid", "An address is lowercase letters, digits and dashes");
    if (input.modules.length > 60) throw new PracticeError("invalid", "A track has 60 modules at most");
    const scope = practiceStaff(orgId);
    const named = input.modules.flatMap((m) => m.items.flatMap((i) => (i.problemId === undefined ? [] : [i.problemId])));
    const [problems, lessons] = await Promise.all([this.#practice.problemBriefsByIds(scope, named), this.#store.lessonBriefs(scope)]);
    refuseReserved(problems);
    const problemIds = new Set(problems.map((p) => p.id));
    const lessonIds = new Set(lessons.map((l) => l.id));
    const modules = input.modules.map((m) => {
      const moduleTitle = m.title.trim();
      if (moduleTitle.length < 1 || moduleTitle.length > 160) throw new PracticeError("invalid", "A module's title is 1 to 160 characters");
      if (m.items.length > 200) throw new PracticeError("invalid", "A module has 200 items at most");
      return {
        title: moduleTitle,
        items: m.items.map((item) => {
          if (item.problemId !== undefined && item.lessonId === undefined) {
            if (!problemIds.has(item.problemId)) throw new PracticeError("invalid", "Every problem must be one of the site's");
            return { problemId: item.problemId };
          }
          if (item.lessonId !== undefined && item.problemId === undefined) {
            if (!lessonIds.has(item.lessonId)) throw new PracticeError("invalid", "Every lesson must be one of the site's");
            return { lessonId: item.lessonId };
          }
          throw new PracticeError("invalid", "An item is a problem or a lesson");
        }),
      };
    });
    const existing = await this.#store.tracks(scope);
    try {
      const saved = await this.#store.saveTrack(orgId, id, {
        slug,
        title,
        description: input.description,
        position: input.position ?? (id === null ? existing.length : (existing.find((t) => t.id === id)?.position ?? 0)),
        published: input.published,
        modules,
      });
      if (saved === null) throw new PracticeError("not_found", "No such track");
      return (await this.#store.tracks(scope)).find((t) => t.id === saved)!;
    } catch (error) {
      if ((error as Error).name === "PrepSlugTaken") throw new PracticeError("slug_taken", "Another track uses that address");
      throw error;
    }
  }

  // --- shared solutions ----------------------------------------------------------------------------

  /**
   * Share a solution read-only: the code, at a link. Never during a contest
   * that includes the problem, and never a test: only what the learner wrote.
   */
  async shareCode(site: PracticeSite, learner: Learner, slug: string, input: { language: string; source: string }) {
    const problem = await this.#problem(site, learner, slug);
    if (problem.question.kind !== "code") throw new PracticeError("invalid", "Only code is shared");
    const source = input.source;
    if (source.trim() === "" || source.length > 65_536) throw new PracticeError("invalid", "Share 1 to 65,536 characters of code");
    const now = this.#now();
    if (await this.#solutionsShut(site.orgId, problem.id)) throw new PracticeError("invalid", "Code for this problem cannot be shared while a contest that includes it runs");
    if ((await this.#store.sharesSince(site.orgId, learner.id, new Date(now - 86_400_000))) >= SHARES_PER_DAY) throw new PracticeError("too_many_runs", `Share up to ${SHARES_PER_DAY} solutions a day`);
    const id = randomBytes(9).toString("base64url");
    await this.#store.addShare(site.orgId, { id, learnerId: learner.id, problemId: problem.id, language: input.language.slice(0, 40), source }, new Date(now));
    return { id, path: `/shares/${id}` };
  }

  /** The solutions a learner shared, with the problem each is for. */
  async myShares(site: PracticeSite, learner: Learner) {
    const shares = await this.#store.sharesOf(site.orgId, learner.id);
    const byId = new Map((await this.#practice.problemBriefsByIds(practiceStaff(site.orgId), shares.map((s) => s.problemId))).map((p) => [p.id, p]));
    return shares.map((s) => {
      const p = byId.get(s.problemId);
      return { id: s.id, path: `/shares/${s.id}`, problem: p === undefined || !p.published ? null : { slug: p.slug, title: p.title }, language: s.language, createdAt: s.createdAt };
    });
  }

  /** Take one down: the link stops working at once. */
  async deleteShare(site: PracticeSite, learner: Learner, id: string): Promise<void> {
    if (!(await this.#store.deleteShare(site.orgId, learner.id, id))) throw new PracticeError("not_found", "No such shared solution");
  }

  /** A shared solution, as anyone with its link reads it: shut, as every solution is, while a contest with its problem runs. */
  async sharedCode(site: PracticeSite, id: string) {
    const share = /^[A-Za-z0-9_-]{10,24}$/.test(id) ? await this.#store.share(site.orgId, id) : null;
    if (share === null) throw new PracticeError("not_found", "No such shared solution");
    if (await this.#solutionsShut(site.orgId, share.problemId)) throw new PracticeError("contest_running", "A contest that includes this problem is running. Its solutions open again when it ends");
    const [[problem], author, people] = await Promise.all([
      this.#practice.problemBriefsByIds(practiceStaff(site.orgId), [share.problemId]),
      share.listed ? null : this.#practice.learnerById(site.orgId, share.learnerId),
      share.listed ? this.#people(site.orgId, [share.learnerId]) : null,
    ]);
    return {
      problem: problem === undefined || !problem.published ? null : { slug: problem.slug, title: problem.title },
      // A listed (peer) solution names its author as the peer list does: the public username, else "Learner". One that is only
      // a link has the name of the learner who sent it.
      author: people === null ? (author?.name ?? "A learner") : (people.get(share.learnerId)?.username ?? "Learner"),
      language: share.language,
      source: share.source,
      createdAt: share.createdAt,
    };
  }

  // --- staff: lesson quizzes ------------------------------------------------------------------------

  async staffLessonQuiz(orgId: OrgId, lessonId: string): Promise<readonly string[]> {
    return this.#store.lessonQuiz(practiceStaff(orgId), lessonId);
  }

  /** Set a lesson's quiz: up to ten of the site's problems that can be checked at once (multiple choice, a number). */
  async setLessonQuiz(orgId: OrgId, lessonId: string, problemIds: readonly string[]): Promise<readonly string[]> {
    if ((await this.lessonShown(orgId, lessonId)) === null) throw new PracticeError("not_found", "No such lesson");
    const ids = [...new Set(problemIds)];
    if (ids.length > LESSON_QUIZ_MAX) throw new PracticeError("invalid", `A quiz asks ${LESSON_QUIZ_MAX} questions at most`);
    const byId = new Map((await this.#practice.problemBriefsByIds(practiceStaff(orgId), ids)).map((p) => [p.id, p]));
    for (const id of ids) {
      const p = byId.get(id);
      if (p === undefined) throw new PracticeError("not_found", "No such problem");
      refuseReserved([p]);
      if (p.kind !== "mcq" && p.kind !== "numeric") throw new PracticeError("invalid", `${p.title} cannot be checked at once: a quiz asks multiple choice and number questions`);
    }
    await this.#store.setLessonQuiz(orgId, lessonId, ids);
    return ids;
  }

  async staffLessons(orgId: OrgId): Promise<readonly Lesson[]> {
    return this.#store.lessons(practiceStaff(orgId));
  }

  /** Whether a lesson is shown to learners now; null when there is none. A route asks before it lets a save show, hide or change one (VS6). */
  async lessonShown(orgId: OrgId, id: string): Promise<boolean | null> {
    return this.#store.lessonPublished(practiceStaff(orgId), id);
  }

  async saveLesson(orgId: OrgId, id: string | null, input: { title: string; slug?: string; body: string; videoUrl: string; estMinutes: number; published: boolean }): Promise<Lesson> {
    const title = input.title.trim();
    if (title.length < 1 || title.length > 160) throw new PracticeError("invalid", "A title is 1 to 160 characters");
    const slug = input.slug ?? slugOf(title);
    if (!/^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/.test(slug)) throw new PracticeError("invalid", "An address is lowercase letters, digits and dashes");
    const videoUrl = input.videoUrl.trim();
    if (videoUrl !== "") {
      let url: URL;
      try {
        url = new URL(videoUrl);
      } catch {
        throw new PracticeError("invalid", "A video is a link starting https://");
      }
      if (url.protocol !== "https:") throw new PracticeError("invalid", "A video is a link starting https://");
    }
    if (!Number.isInteger(input.estMinutes) || input.estMinutes < 1 || input.estMinutes > 600) throw new PracticeError("invalid", "A lesson takes 1 to 600 minutes");
    try {
      const saved = await this.#store.saveLesson(orgId, id, { slug, title, body: input.body, videoUrl, estMinutes: input.estMinutes, published: input.published });
      if (saved === null) throw new PracticeError("not_found", "No such lesson");
      return saved;
    } catch (error) {
      if ((error as Error).name === "PrepSlugTaken") throw new PracticeError("slug_taken", "Another lesson uses that address");
      throw error;
    }
  }

  async potdSchedule(orgId: OrgId) {
    const today = this.#today();
    return { today, days: await this.#store.potd(practiceStaff(orgId), addDays(today, -POTD_WINDOW.back), addDays(today, POTD_WINDOW.ahead)) };
  }

  async setPotd(orgId: OrgId, day: string, problemId: string | null): Promise<void> {
    if (!DAY.test(day) || Number.isNaN(Date.parse(`${day}T00:00:00Z`))) throw new PracticeError("invalid", "A day is written YYYY-MM-DD");
    // Badges count who solved a day's problem on the day (0101), so a day that is over keeps the one it had.
    if (day < this.#today()) {
      const [was] = await this.#store.potd(practiceStaff(orgId), day, day);
      if (was !== undefined && was.problemId !== problemId) throw new PracticeError("invalid", "That day is over and its problem stays as it was");
    }
    if (problemId !== null) {
      const [p] = await this.#practice.problemBriefsByIds(practiceStaff(orgId), [problemId]);
      if (p === undefined) throw new PracticeError("invalid", "The problem must be one of the site's");
      if (!p.published) throw new PracticeError("invalid", "The problem of the day must be published");
    }
    await this.#store.setPotd(orgId, day, problemId, new Date(this.#now()));
  }

  /**
   * The console's bulk fill (TP1 L5b): from `from` for `days` days, each day without a problem of the day takes the
   * next of `problemIds` (in their order, each once); a day already set keeps its problem and is answered as skipped.
   * The days stay in the schedule's window (30 days back to 60 ahead, as potdSchedule shows); every problem must be
   * one of the site's, published. Stops when the list runs out.
   */
  async fillPotd(orgId: OrgId, from: string, days: number, problemIds: readonly string[]): Promise<{ set: { day: string; problemId: string }[]; skipped: string[] }> {
    if (!DAY.test(from) || Number.isNaN(Date.parse(`${from}T00:00:00Z`)) || addDays(from, 0) !== from) throw new PracticeError("invalid", "A day is written YYYY-MM-DD");
    if (!Number.isInteger(days) || days < 1 || days > POTD_FILL_MAX_DAYS) throw new PracticeError("invalid", `Fill 1 to ${POTD_FILL_MAX_DAYS} days at a time`);
    const today = this.#today();
    const to = addDays(from, days - 1);
    if (from < addDays(today, -POTD_WINDOW.back) || to > addDays(today, POTD_WINDOW.ahead)) {
      throw new PracticeError("invalid", `The days must be between ${addDays(today, -POTD_WINDOW.back)} and ${addDays(today, POTD_WINDOW.ahead)}`);
    }
    const wanted = [...new Set(problemIds)];
    if (wanted.length === 0) throw new PracticeError("invalid", "Give at least one problem");
    const found = new Map((await this.#practice.problemBriefsByIds(practiceStaff(orgId), wanted)).map((p) => [p.id, p]));
    const missing = wanted.find((id) => found.get(id) === undefined);
    if (missing !== undefined) throw new PracticeError("invalid", `The problem ${missing} is not one of the site's`);
    const draft = wanted.find((id) => !found.get(id)!.published);
    if (draft !== undefined) throw new PracticeError("invalid", `The problem of the day must be published: ${found.get(draft)!.title}`);
    const other = wanted.find((id) => familyOf(found.get(id)!.slug) !== "dsa");
    if (other !== undefined) throw new PracticeError("invalid", `Days are filled from DSA Problems: ${found.get(other)!.title} is not one of them. Set its day by hand`);
    const filled = new Set((await this.#store.potd(practiceStaff(orgId), from, to)).map((d) => d.day));
    const set: { day: string; problemId: string }[] = [];
    const skipped: string[] = [];
    let next = 0;
    for (let i = 0; i < days && next < wanted.length; i++) {
      const day = addDays(from, i);
      if (filled.has(day)) {
        skipped.push(day);
        continue;
      }
      const problemId = wanted[next++]!;
      await this.#store.setPotd(orgId, day, problemId, new Date(this.#now()));
      set.push({ day, problemId });
    }
    return { set, skipped };
  }
}

/** The days staff schedule the problem of the day in: 30 back, 60 ahead (potdSchedule). */
export const POTD_WINDOW = { back: 30, ahead: 60 } as const;
/** The most days one bulk fill covers. */
export const POTD_FILL_MAX_DAYS = 60;

/** The tracks as they stand, those of ML Problems and Web Problems after the rest. */
const dsaFirst = <T extends { readonly slug: string }>(tracks: readonly T[]): readonly T[] => [...tracks.filter((t) => familyOf(t.slug) === "dsa"), ...tracks.filter((t) => familyOf(t.slug) !== "dsa")];

function merge(rewards: readonly Reward[]): Reward {
  return { coins: rewards.reduce((sum, r) => sum + r.coins, 0), reasons: rewards.flatMap((r) => r.reasons) };
}

function sprintSummary(tasks: readonly { day: string; sprint: number; kind: string; doneAt?: string | null }[]) {
  const bySprint = new Map<number, { sprint: number; from: string; to: string; tasks: number; done: number }>();
  for (const t of tasks) {
    const s = bySprint.get(t.sprint) ?? { sprint: t.sprint, from: t.day, to: t.day, tasks: 0, done: 0 };
    if (t.day < s.from) s.from = t.day;
    if (t.day > s.to) s.to = t.day;
    s.tasks++;
    if (t.doneAt !== undefined && t.doneAt !== null) s.done++;
    bySprint.set(t.sprint, s);
  }
  return [...bySprint.values()].sort((a, b) => a.sprint - b.sprint);
}
