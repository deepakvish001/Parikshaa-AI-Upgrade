import { useId } from "react";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { LogoMark } from "@parikshaa/brand/react";
import type { CatalogStats, CourseCard, CoverMotif, CoverTone, SheetCard } from "@parikshaa/core/browser";
import type { Difficulty, TrackItem } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { chapterPath, courseFromCard, followedCard, isQuiz, itemPath, rememberedCourse, type ChapterToCome, type CourseDef, type CourseNext, type CoursesTrackView } from "./courses.ts";
import { Failed, isNotFound, Loading, Offline, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight, BookOpen, CircleHelp, CodeXml, icon } from "./icons.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import type { Tri } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { A, D, fill } from "./text.ts";
import "./learn-course.css";

/**
 * What a course's page (LearnCourse.tsx) and Aaj in launch mode (LearnToday.tsx) share (TP1 S0c split them so the
 * course pages and the day can change apart): the words, the launch track's read with the states before a page can
 * show, an item's standing, the signed-out line, the next-thing card and an item's row. L2a: Aaj's read is the
 * catalog's (`useCourse`).
 */

export const C = {
  eyebrow: ["Course"],
  counts: ["{stages} stages · {lessons} lessons and {problems} problems so far; more come stage by stage."],
  countsModules: ["{modules} modules · {problems} problems, in order."],
  progress: ["{done} of {items} done"],
  courseProgress: ["Course progress"],
  partProgress: ["{title}: {done} of {total} done"],
  stages: ["Stages"],
  stage: ["Stage {id}"],
  soon: ["Coming soon"],
  partial: ["{n} of {m} chapters are here; the rest are on their way."],
  outlined: ["The lessons of this stage are being written. Open a chapter to see what it will teach."],
  outlinedPractice: ["The lessons of this stage are being written. Practise its problems now, and open a chapter to see what it will teach."],
  chapter: ["Chapter"],
  chapterN: ["{n} chapters"],
  lessonSoon: ["Lesson coming soon"],
  done: ["Done"],
  lesson: ["Lesson"],
  problem: ["Problem"],
  quizOne: ["Quiz"],
  quizMany: ["Quizzes"],
  practice: ["Practice"],
  problems: ["Problems"],
  minutes: ["{n} min"],
  stDone: ["Done"],
  stTried: ["Tried, not solved yet"],
  stLocked: ["Needs Plus"],
  stOpen: ["Not started"],
  next: ["Up next"],
  readLesson: ["Read the lesson"],
  solveProblem: ["Solve the problem"],
  answerQuiz: ["Answer the quiz"],
  allDone: ["Every chapter here is done. The next stage comes soon."],
  signedOut: ["You are not signed in, so the course shows without your progress."],
  signIn: ["Sign in to keep your progress"],
  emptyTitle: ["The course is on its way"],
  emptyBody: ["Its first chapters show here as soon as they are published."],
  outlinedBody: ["Its lessons are being written. What each chapter will teach is below."],
  more: ["More in this course"],
  moduleList: ["Modules"],
  noCourseTitle: ["No course at this address"],
  noCourseBody: ["Every course is on the Courses page."],
  seeCourses: ["See every course"],
  // Aaj in launch mode
  where: ["Continue · {where}"],
  startHere: ["Start here · {where}"],
  start: ["Start"],
  resume: ["Continue"],
  soFar: ["{done} of {items} done so far."],
  yourCourseIs: ["Your course: {course}"],
  change: ["Change course"],
  openCourse: ["Open the whole course"],
  chaptersOf: ["Chapters in {module}"],
  chapterProblems: ["{done} of {n} problems"],
  // A course's or a sheet's card (the Courses page, a hub's steps)
  range: ["Stages {from}–{to}"],
  startCard: ["Start"],
  openSheet: ["Open the sheet"],
  soonCard: ["Coming soon"],
  outlinedCard: ["Lessons coming soon"],
  seeChapters: ["See the chapters"],
  popular: ["Most popular"],
  fresh: ["New"],
  module: ["{n} module"],
  modules: ["{n} modules"],
  lessonN: ["{n} lesson"],
  lessons: ["{n} lessons"],
  problemN: ["{n} problem"],
  problemsN: ["{n} problems"],
  quiz: ["{n} quiz"],
  quizzes: ["{n} quizzes"],
  hours: ["{n} h"],
  mins: ["{n} min"],
  // Real counts beside a page's title, each only when the API gives it (never below the floor)
  countsLabel: ["In numbers"],
  learnerN: ["{n} learner"],
  learners: ["{n} learners"],
} as const satisfies Record<string, Tri>;

export const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };

export const isDone = (item: TrackItem) => item.status === "done";

/* ---------------- reading it ---------------- */

export type Read =
  | { readonly state: "waiting" }
  | { readonly state: "loading" }
  | { readonly state: "gone" }
  | { readonly state: "failed"; readonly error: unknown; readonly retry: () => void; readonly retrying: boolean }
  | { readonly state: "ready"; readonly view: CoursesTrackView | null };

/**
 * The course Aaj follows, as the catalog lists it (courses.ts `followedCard`, which the lesson's contents use too):
 * the one this device last opened while it is live, else the catalog's default while live, else the first live one;
 * with none live yet, the default (else the first course), so Aaj says its course is on its way. Null for a catalog
 * with no course.
 */
export { followedCard };

/**
 * Aaj's read (launch mode, LearnToday.tsx): the catalog, the course this device follows with its stages, and that
 * course's track, with the learner's standing on each item; the track is null when the site has none yet (the API's
 * 404 for it, on a site that is there). The view lists the catalog's courses (`liveCourses`), the followed one with
 * its stages, and listed as live even before it is, so Aaj shows it as its course, on its way.
 */
export function useCourse(): Read {
  const { site } = useLearn();
  const catalog = useCatalogIndex();
  const followed = followedCard(catalog.index?.courses ?? [], rememberedCourse(deviceStore(), site));
  const course = useCourseRead(followed?.slug ?? null);
  const track = useTrack(followed?.track ?? LAUNCH_TRACK);
  const missing = isNotFound(track.error);
  const siteRead = useSite(missing);
  if (waitingForNetwork(track) || (catalog.index === undefined && catalog.query.fetchStatus === "paused")) return { state: "waiting" };
  // No site at all: said here, not by `Failed`, whose own read of the site would fetch it again on mounting and
  // put this back to loading, round and round.
  if (missing && isNotFound(siteRead.error)) return { state: "gone" };
  if (catalog.index === undefined && catalog.query.isError) return { state: "failed", error: catalog.query.error, retry: () => void catalog.query.refetch(), retrying: catalog.query.isFetching };
  if (catalog.index === undefined || track.isPending || (missing && siteRead.isPending)) return { state: "loading" };
  if (followed !== null && course.detail.isPending) return { state: "loading" };
  if (course.detail.isError && !isNotFound(course.detail.error)) return { state: "failed", error: course.detail.error, retry: () => void course.detail.refetch(), retrying: course.detail.isFetching };
  if (track.isError && !missing) return { state: "failed", error: track.error, retry: () => void track.refetch(), retrying: track.isFetching };
  const courses = catalog.index.courses.map((card): CourseDef => (card.slug === followed?.slug ? { ...(course.course ?? courseFromCard(card)), live: true } : courseFromCard(card)));
  // No track yet: an empty one, so the course still shows, every stage on its way.
  const view = track.data ?? { slug: followed?.track ?? LAUNCH_TRACK, title: "", description: "", items: 0, done: 0, modules: [] };
  return { state: "ready", view: { ...view, courses } };
}

/** The states before a page can show: offline with nothing yet, loading, no such site, failed. */
export function Before({ read, title }: { readonly read: Exclude<Read, { state: "ready" }>; readonly title: string }) {
  const { t } = useLearn();
  return (
    <div className="ln-stack">
      <h1 className="ln-page-h1">{title}</h1>
      {read.state === "waiting" ? (
        <Offline waiting />
      ) : read.state === "loading" ? (
        <Loading shape="list" />
      ) : read.state === "gone" ? (
        <Empty title={t(D.siteMissingTitle)} body={t(D.siteMissingBody)} headingLevel={2} />
      ) : (
        <Failed error={read.error} onRetry={read.retry} retrying={read.retrying} />
      )}
    </div>
  );
}

/* ---------------- small parts ---------------- */

// Drawn here: today's practice pages import these from lucide-react (icons.tsx says why).
export const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
export const CircleDot = icon(
  "circle-dot",
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="1" />
  </>,
);
export const Circle = icon("circle", <circle cx="12" cy="12" r="10" />);
const CircleDashed = icon(
  "circle-dashed",
  <>
    <path d="M10.1 2.182a10 10 0 0 1 3.8 0" />
    <path d="M13.9 21.818a10 10 0 0 1-3.8 0" />
    <path d="M17.609 3.721a10 10 0 0 1 2.69 2.7" />
    <path d="M2.182 13.9a10 10 0 0 1 0-3.8" />
    <path d="M20.279 17.609a10 10 0 0 1-2.7 2.69" />
    <path d="M21.818 10.1a10 10 0 0 1 0 3.8" />
    <path d="M3.721 6.391a10 10 0 0 1 2.7-2.69" />
    <path d="M6.391 20.279a10 10 0 0 1-2.69-2.7" />
  </>,
);
export const Lock = icon(
  "lock",
  <>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </>,
);
export const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);

/** An item's standing, as an icon with its words (never colour alone). */
export function Standing({ item }: { readonly item: Pick<TrackItem, "status" | "locked"> }) {
  const { t } = useLearn();
  const [Icon, tone, word] =
    item.status === "done" ? [CircleCheck, "lc-st-done", C.stDone]
    : item.locked ? [Lock, "lc-st-lock", C.stLocked]
    : item.status === "attempted" ? [CircleDot, "lc-st-tried", C.stTried]
    : [Circle, "lc-st-open", C.stOpen];
  return (
    <span className={`lc-st ${tone}`}>
      <Icon aria-hidden="true" />
      <span className="ln-sr">{t(word)}</span>
    </span>
  );
}

/** Signed out: the page shows without the learner's progress (`text`: a course's words by default), and the way to sign in that comes back to `next`. */
export function SignedOutLine({ next, text = C.signedOut }: { readonly next: string; readonly text?: Tri }) {
  const { t } = useLearn();
  return (
    <p className="ln-notice ln-notice-info lc-signed-out">
      <span className="ln-grow">{t(text)}</span>
      <ScreenLink to={`signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-sm ln-btn-pri">
        {t(C.signIn)}
      </ScreenLink>
    </p>
  );
}

/** "S1 · Making decisions: if-else": where an item sits. */
export function whereOf(next: CourseNext): string {
  return next.stage === null ? next.module.title : `${next.stage.stage.id} · ${next.module.title}`;
}

/** What an item is, in a word: an MCQ is a quiz, never a problem. */
export const kindWord = (item: TrackItem): Tri => (item.kind === "lesson" ? C.lesson : isQuiz(item) ? C.quizOne : C.problem);

/** The next lesson or problem, as a card with the way to open it (in course `at`, whose track is `track`). */
export function NextCard({ next, at, track = LAUNCH_TRACK }: { readonly next: CourseNext; readonly at: string; readonly track?: string }) {
  const { t } = useLearn();
  const noLevel = useDifficultyHidden();
  const id = useId();
  const { item } = next;
  return (
    <section className="ln-card lc-next" aria-labelledby={`${id}-next`}>
      <span className={`lc-next-ic ${item.kind === "lesson" ? "lc-k-lesson" : "lc-k-problem"}`} aria-hidden="true">
        {item.kind === "lesson" ? <BookOpen /> : isQuiz(item) ? <CircleHelp /> : <CodeXml />}
      </span>
      <div className="ln-grow lc-next-text">
        <p className="ln-eyebrow" id={`${id}-next`}>
          {t(C.next)}
        </p>
        <b className="lc-next-title">{item.title}</b>
        <span className="ln-faint">
          {whereOf(next)} · {t(kindWord(item))}
          {item.difficulty === null || noLevel ? "" : ` · ${t(LEVEL_WORD[item.difficulty])}`} · {fill(t(C.minutes), { n: item.estMinutes })}
        </span>
      </div>
      <ScreenLink to={itemPath(item, at, track)} className="ln-btn ln-btn-pri">
        {t(item.kind === "lesson" ? C.readLesson : isQuiz(item) ? C.answerQuiz : C.solveProblem)}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </section>
  );
}

/** A chapter whose lesson is not published yet: its name, which opens what it will teach, and that its lesson is on its way. */
export function ToComeRow({ chapter, at, track = LAUNCH_TRACK }: { readonly chapter: ChapterToCome; readonly at: string; readonly track?: string }) {
  const { t } = useLearn();
  return (
    <>
      <span className="lc-st lc-st-soon" aria-hidden="true">
        <CircleDashed />
      </span>
      <span className="lc-kind lc-k-soon">{t(C.chapter)}</span>{" "}
      <ScreenLink to={chapterPath(chapter.slug, at, track)} className="lc-link ln-grow">
        {chapter.title}
      </ScreenLink>{" "}
      <span className="lc-tag-soon">{t(C.lessonSoon)}</span>
    </>
  );
}

/** One row: an item's standing, kind, link, level and minutes (in course `at`, whose track is `track`). */
export function ItemRow({ item, at, track = LAUNCH_TRACK }: { readonly item: TrackItem; readonly at: string | null; readonly track?: string }) {
  const { t } = useLearn();
  return (
    <>
      <Standing item={item} />{" "}
      <span className={`lc-kind ${item.kind === "lesson" ? "lc-k-lesson" : "lc-k-problem"}`}>{t(kindWord(item))}</span>{" "}
      <ScreenLink to={itemPath(item, at, track)} className="lc-link ln-grow">
        {item.title}
      </ScreenLink>
      {item.difficulty === null ? null : <span className={`lc-lvl lc-lv-${item.difficulty}`}>{t(LEVEL_WORD[item.difficulty])}</span>}
      <span className="lc-min ln-faint">{fill(t(C.minutes), { n: item.estMinutes })}</span>
    </>
  );
}

/* ---------------- a course's or a sheet's card ---------------- */

/** `n` in the word for one or for many ("1 module", "4 modules"). */
const count = (n: number, one: Tri, many: Tri, t: (tri: Tri) => string) => fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") });

/** How long, in words: minutes under an hour, else hours to one decimal ("12.5 h"). */
export const timeWords = (minutes: number, t: (tri: Tri) => string): string =>
  minutes < 60 ? fill(t(C.mins), { n: minutes }) : fill(t(C.hours), { n: Number((minutes / 60).toFixed(minutes < 600 ? 1 : 0)).toLocaleString("en-IN") });

/** A course's or a sheet's size in one line ("4 modules · 12 lessons · 30 problems · 2 quizzes · 9 h"), without the parts it has none of. */
export function statsLine(stats: CatalogStats, t: (tri: Tri) => string): string {
  return [
    stats.modules > 0 ? count(stats.modules, C.module, C.modules, t) : null,
    stats.lessons > 0 ? count(stats.lessons, C.lessonN, C.lessons, t) : null,
    stats.problems > 0 ? count(stats.problems, C.problemN, C.problemsN, t) : null,
    stats.quizzes > 0 ? count(stats.quizzes, C.quiz, C.quizzes, t) : null,
    stats.minutes > 0 ? timeWords(stats.minutes, t) : null,
  ]
    .filter((part) => part !== null)
    .join(" · ");
}

/** The real counts beside a page's title (learners, problems, lessons): each only when the API gives one; nothing at all when none. */
export function CountsLine({ counts, className }: { readonly counts: { readonly learners: number | null; readonly problems: number | null; readonly lessons: number | null } | undefined; readonly className?: string }) {
  const { t } = useLearn();
  if (counts === undefined) return null;
  const parts = [
    counts.learners === null ? null : count(counts.learners, C.learnerN, C.learners, t),
    counts.problems === null ? null : count(counts.problems, C.problemN, C.problemsN, t),
    counts.lessons === null ? null : count(counts.lessons, C.lessonN, C.lessons, t),
  ].filter((part) => part !== null);
  if (parts.length === 0) return null;
  return (
    <ul className={`lc-counts${className === undefined ? "" : ` ${className}`}`} aria-label={t(C.countsLabel)}>
      {parts.map((part) => (
        <li key={part}>{part}</li>
      ))}
    </ul>
  );
}

/** A course's book cover (the mock's `Cover`): decorative, its words are the card's. */
export function Cover({ title, tone, motif, label, lang }: { readonly title: string; readonly tone: CoverTone; readonly motif: CoverMotif; readonly label: string; readonly lang?: string }) {
  return (
    <div className={`lc-cover lc-tone-${tone} lc-m-${motif}`} aria-hidden="true">
      <span className="lc-cover-spine" />
      <span className="lc-cover-label">
        <span className="lc-cl-brand">
          <LogoMark size={12} />
          parikshaa
        </span>
        <b data-content lang={lang}>
          {title}
        </b>
        <span className="lc-cl-lines">
          <i />
          <i />
        </span>
      </span>
      <span className="lc-cover-sub">{label}</span>
    </div>
  );
}

/**
 * A course or a sheet as a card (the Courses page, a hub's steps): its cover, title, size, and the learner's progress
 * or the way to start; the whole card is one link. One with nothing published yet is a dashed "Coming soon" card, not a
 * link (the catalog lists it so the path shows whole); a course whose chapters say what they will teach opens on them.
 */
export function CatalogCard({ card, heading = "h2" }: { readonly card: CourseCard | SheetCard; readonly heading?: "h2" | "h3" }) {
  const { t } = useLearn();
  const H = heading;
  const lang = langOf(card.textLanguage);
  const stats = statsLine(card.stats, t);
  const range = card.kind === "course" && card.from !== null && card.to !== null ? fill(t(C.range), { from: card.from, to: card.to }) : null;
  const badge = card.badge === "popular" ? C.popular : card.badge === "new" ? C.fresh : null;
  const outlined = !card.live && card.kind === "course" && card.outlined === true;
  const body = (
    <>
      <Cover title={card.title} tone={card.tone} motif={card.motif} label={card.label} lang={lang} />
      <div className="lc-cc-b">
        {badge === null ? null : <span className="ln-badge lc-cc-badge">{t(badge)}</span>}
        <H className="lc-cc-title" data-content lang={lang}>
          {card.title}
        </H>
        {stats === "" ? null : <span className="lc-cc-meta ln-faint">{stats}</span>}
        {range === null ? null : <span className="lc-cc-meta ln-faint">{range}</span>}
        {outlined ? (
          <>
            <span className="lc-cc-soon">{t(C.outlinedCard)}</span>{" "}
            <span className="lc-cc-start">
              {t(C.seeChapters)}
              <ArrowRight aria-hidden="true" />
            </span>
          </>
        ) : !card.live ? (
          <span className="lc-cc-soon">{t(C.soonCard)}</span>
        ) : card.progress !== null && card.progress.done > 0 ? (
          <div className="lc-cc-prog">
            {/* For the eye, in the cover's colour as in the mock: the percent beside it says the same, and a bar inside the link would put its bare value in the link's name. */}
            <div className="ln-grow" aria-hidden="true">
              <Meter label={fill(t(C.partProgress), { title: card.title, done: card.progress.done, total: card.progress.total })} value={card.progress.done} max={Math.max(1, card.progress.total)} size="thin" tone={card.tone} />
            </div>
            <span className="lc-num ln-faint">{Math.round((100 * card.progress.done) / Math.max(1, card.progress.total))}%</span>
          </div>
        ) : (
          <span className="lc-cc-start">
            {t(card.kind === "sheet" ? C.openSheet : C.startCard)}
            <ArrowRight aria-hidden="true" />
          </span>
        )}
      </div>
    </>
  );
  if (!card.live && !outlined) return <div className="lc-course-card lc-cc-is-soon">{body}</div>;
  return (
    <ScreenLink to={`${card.kind}/${card.slug}`} className={`lc-course-card${outlined ? " lc-cc-is-soon" : ""}`}>
      {body}
    </ScreenLink>
  );
}
