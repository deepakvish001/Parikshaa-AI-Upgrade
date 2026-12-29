import { tagSlug, type OrgId, type OwnFamily } from "@parikshaa/core";
import { practiceLearner, type CourseOrder, type LessonBrief, type PracticeStore, type PrepStore, type ProblemBrief, type TextTitles, type Track } from "@parikshaa/store";
import { WEB_LANGUAGE } from "@parikshaa/core";
import { COURSE_CHAPTERS, COURSE_MODULES, COURSE_TRACK } from "./course-problems.js";
import { curriculumPlaces, type ModulePlace } from "./curriculum-places.js";
import { patternsOf } from "./patterns.js";
import { familyOrder, familySlugs, type FamilyOrder } from "./problem-families.js";

/**
 * What every learner's page of a site reads alike, kept in this process (Learn speed, 23 Dec 2026): the published
 * tracks, problems, lessons and quiz counts, as lists show them, and their titles in each language. One page of a
 * track read all of it from the database, a few thousand rows, for every visitor, though it changes only when staff
 * or an import publishes.
 *
 * What may be kept, and how it can be wrong:
 *
 * - Only what a visitor who has not signed in may read: every read here is in the visitor's scope
 *   (`practiceLearner(orgId, null)`), so row-level security leaves out drafts and every other organisation. A signed-in
 *   learner's scope reads exactly the same rows of these tables (0013, 0019, 0046: `published`, or every row for a
 *   learner), so it is theirs too. Staff never read from here. Each organisation has its own copy, found by its id.
 * - Nothing of a learner: what they solved, finished, froze or hold (Plus) is read from the database every time.
 * - Never out of date: each use first asks the database for a stamp (PracticeStore.problemListStamp,
 *   PrepStore.publishedStamp: one small query), and reads again when it moved. There may be several API processes, and
 *   the content import writes from one of its own; the stamp is the database's, so each sees every write at once,
 *   which a time to live or a message between processes would not promise. The stamp is read before what it stands
 *   for: a write in between leaves the old stamp on newer rows, and the next use reads once more.
 * - As a backstop, a copy is read again after KEPT_MS whatever the stamp says: a change made by hand in the database
 *   that forgot `updated_at` shows within that time.
 */

/** Organisations kept at once: a practice site each. The one used longest ago goes first. */
const KEPT_ORGS = 64;
/** The longest a copy is used, though its stamp still holds. */
export const KEPT_MS = 10 * 60_000;

/** One value per organisation, kept while its stamp stays the same. */
export class StampedCache<T> {
  readonly #stamp: (orgId: OrgId) => Promise<string>;
  readonly #read: (orgId: OrgId) => Promise<T>;
  readonly #now: () => number;
  readonly #kept = new Map<OrgId, { readonly stamp: string; readonly at: number; readonly value: Promise<T> }>();

  constructor(options: { readonly stamp: (orgId: OrgId) => Promise<string>; readonly read: (orgId: OrgId) => Promise<T>; readonly now?: () => number }) {
    this.#stamp = options.stamp;
    this.#read = options.read;
    this.#now = options.now ?? (() => Date.now());
  }

  async of(orgId: OrgId): Promise<T> {
    const stamp = await this.#stamp(orgId);
    const now = this.#now();
    const kept = this.#kept.get(orgId);
    this.#kept.delete(orgId);
    if (kept !== undefined && kept.stamp === stamp && now - kept.at < KEPT_MS) {
      // Put back last: the first of the map is the one used longest ago.
      this.#kept.set(orgId, kept);
      return kept.value;
    }
    const value = this.#read(orgId);
    this.#kept.set(orgId, { stamp, at: now, value });
    if (this.#kept.size > KEPT_ORGS) this.#kept.delete(this.#kept.keys().next().value!);
    // A failed read is not kept: the next call reads again.
    value.catch(() => {
      if (this.#kept.get(orgId)?.value === value) this.#kept.delete(orgId);
    });
    return value;
  }
}

/** The published problems, in the problem set's order, and what their rows alone say, by id: worked out once, not once a page. */
export interface PublishedProblems {
  readonly briefs: readonly ProblemBrief[];
  /** Their titles in every language. */
  readonly titles: ReadonlyMap<string, TextTitles>;
  /** The patterns their tags name in the list every site starts with (a site's own list is a setting: not kept here). */
  readonly patterns: ReadonlyMap<string, readonly string[]>;
  /** Their tags, each as a slug. */
  readonly slugs: ReadonlyMap<string, ReadonlySet<string>>;
  /** The course's code problems numbered in its order (course-order.ts); null on a site without the course. */
  readonly course: CourseOrder | null;
  /** The order of ML Problems, of Web Problems, of FDE Problems, of LLD Problems and of HLD Problems (problem-families.ts). */
  readonly families: Readonly<Record<OwnFamily, FamilyOrder>>;
}

/** The published problems of each site (the problem list, progress, a page's similar problems). */
export function publishedProblems(store: PracticeStore, now?: () => number): StampedCache<PublishedProblems> {
  return new StampedCache({
    stamp: (orgId) => store.problemListStamp(practiceLearner(orgId, null)),
    read: async (orgId) => {
      const scope = practiceLearner(orgId, null);
      const placesOf = (family: OwnFamily) => store.trackPlaces(scope, familySlugs(family));
      const [briefs, titles, course, ml, web, fde, lld, hld] = await Promise.all([store.problemBriefs(scope), store.problemTitles(scope), store.courseOrder(scope, COURSE_TRACK, COURSE_CHAPTERS, COURSE_MODULES), placesOf("ml"), placesOf("web"), placesOf("fde"), placesOf("lld"), placesOf("hld")]);
      return {
        briefs,
        titles,
        patterns: new Map(briefs.map((p) => [p.id, patternsOf(p.tags)])),
        slugs: new Map(briefs.map((p) => [p.id, new Set(p.tags.map(tagSlug))])),
        course,
        families: { ml: familyOrder("ml", ml), web: familyOrder("web", web), fde: familyOrder("fde", fde), lld: familyOrder("lld", lld), hld: familyOrder("hld", hld) },
      };
    },
    ...(now === undefined ? {} : { now }),
  });
}

/** The slug of the web problems' track (docs/content/WEB-PROBLEM.md). */
export const WEB_TRACK = "web";

/** Everything a site's tracks show, but the learner's standing. */
export interface PublishedTracks {
  /** Each with its modules, items, language and texts in other languages. */
  readonly tracks: readonly Track[];
  /** The published problems the tracks name, by id. */
  readonly problems: ReadonlyMap<string, ProblemBrief>;
  /** Every published problem, in the problem set's order. */
  readonly briefs: readonly ProblemBrief[];
  readonly lessons: ReadonlyMap<string, LessonBrief>;
  readonly problemTitles: ReadonlyMap<string, TextTitles>;
  readonly lessonTitles: ReadonlyMap<string, TextTitles>;
  /** Each lesson's quiz questions, by lesson id. */
  readonly quizzes: ReadonlyMap<string, number>;
  /** Where each module of a curriculum's track stands in it, by the module's id. */
  readonly places: ReadonlyMap<string, ModulePlace>;
}

/** The published tracks of each site, with the problems, lessons and quizzes in them. */
export function publishedTracks(practice: PracticeStore, prep: PrepStore, now?: () => number): StampedCache<PublishedTracks> {
  return new StampedCache({
    stamp: (orgId) => prep.publishedStamp(practiceLearner(orgId, null)),
    read: async (orgId) => {
      const scope = practiceLearner(orgId, null);
      const [allTracks, briefs, lessons, problemTitles, lessonTitles, quizzes] = await Promise.all([
        prep.tracks(scope, { withTranslations: true }),
        practice.problemBriefs(scope),
        prep.lessonBriefs(scope),
        practice.problemTitles(scope),
        prep.lessonTitles(scope),
        prep.lessonQuizCounts(scope),
      ]);
      // The web problems' track goes with them: while their switch is off no learner's scope reads one (migration 0124),
      // and the track alone would be an empty course.
      const tracks = briefs.some((p) => p.languages.includes(WEB_LANGUAGE)) ? allTracks : allTracks.filter((t) => t.slug !== WEB_TRACK);
      const named = new Set(tracks.flatMap((t) => t.modules.flatMap((m) => m.items.flatMap((i) => (i.problemId === null ? [] : [i.problemId])))));
      const written = new Map(lessons.map((l) => [l.id, l]));
      return {
        tracks,
        problems: new Map(briefs.flatMap((p) => (named.has(p.id) ? [[p.id, p] as const] : []))),
        briefs,
        lessons: written,
        problemTitles,
        lessonTitles,
        quizzes,
        places: new Map(tracks.flatMap((t) => [...curriculumPlaces(t, written)])),
      };
    },
    ...(now === undefined ? {} : { now }),
  });
}
