import { useId } from "react";
import { Empty } from "@parikshaa/brand/kit";
import type { Difficulty, TrackItem, TrackView } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { itemPath, type CourseNext } from "./courses.ts";
import { Failed, isNotFound, Loading, Offline, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, CodeXml, icon } from "./icons.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import type { Tri } from "./screens.ts";
import { A, D, fill } from "./text.ts";
import "./learn-course.css";

/**
 * What a course's page (LearnCourse.tsx) and Aaj in launch mode (LearnToday.tsx) share (TP1 S0c split them so the
 * course pages and the day can change apart): the words, the launch track's read with the states before a page can
 * show, an item's standing, the signed-out line, the next-thing card and an item's row. Moved as they were.
 */

export const C = {
  eyebrow: ["Course"],
  counts: ["{stages} stages · {lessons} lessons and {problems} problems so far; more come stage by stage."],
  progress: ["{done} of {items} done"],
  courseProgress: ["Course progress"],
  partProgress: ["{title}: {done} of {total} done"],
  stages: ["Stages"],
  stage: ["Stage {id}"],
  soon: ["Coming soon"],
  partial: ["{n} of {m} chapters are here; the rest are on their way."],
  done: ["Done"],
  lesson: ["Lesson"],
  problem: ["Problem"],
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
  allDone: ["Every chapter here is done. The next stage comes soon."],
  signedOut: ["You are not signed in, so the course shows without your progress."],
  signIn: ["Sign in to keep your progress"],
  emptyTitle: ["The course is on its way"],
  emptyBody: ["Its first chapters show here as soon as they are published."],
  more: ["More in this course"],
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
} as const satisfies Record<string, Tri>;

export const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };

export const isDone = (item: TrackItem) => item.status === "done";

/* ---------------- reading it ---------------- */

export type Read =
  | { readonly state: "waiting" }
  | { readonly state: "loading" }
  | { readonly state: "gone" }
  | { readonly state: "failed"; readonly error: unknown; readonly retry: () => void; readonly retrying: boolean }
  | { readonly state: "ready"; readonly view: TrackView | null };

/** The launch track, or null when the site has none yet (the API's 404 for the track, on a site that is there). */
export function useCourse(): Read {
  const track = useTrack(LAUNCH_TRACK);
  const missing = isNotFound(track.error);
  const site = useSite(missing);
  if (waitingForNetwork(track)) return { state: "waiting" };
  // No site at all: said here, not by `Failed`, whose own read of the site would fetch it again on mounting and
  // put this back to loading, round and round.
  if (missing && isNotFound(site.error)) return { state: "gone" };
  if (track.isPending || (missing && site.isPending)) return { state: "loading" };
  if (track.isError && !missing) return { state: "failed", error: track.error, retry: () => void track.refetch(), retrying: track.isFetching };
  return { state: "ready", view: track.data ?? null };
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

/** The next lesson or problem, as a card with the way to open it. */
export function NextCard({ next, at }: { readonly next: CourseNext; readonly at: string }) {
  const { t } = useLearn();
  const id = useId();
  const { item } = next;
  return (
    <section className="ln-card lc-next" aria-labelledby={`${id}-next`}>
      <span className={`lc-next-ic ${item.kind === "lesson" ? "lc-k-lesson" : "lc-k-problem"}`} aria-hidden="true">
        {item.kind === "lesson" ? <BookOpen /> : <CodeXml />}
      </span>
      <div className="ln-grow lc-next-text">
        <p className="ln-eyebrow" id={`${id}-next`}>
          {t(C.next)}
        </p>
        <b className="lc-next-title">{item.title}</b>
        <span className="ln-faint">
          {whereOf(next)} · {t(item.kind === "lesson" ? C.lesson : C.problem)}
          {item.difficulty === null ? "" : ` · ${t(LEVEL_WORD[item.difficulty])}`} · {fill(t(C.minutes), { n: item.estMinutes })}
        </span>
      </div>
      <ScreenLink to={itemPath(item, at)} className="ln-btn ln-btn-pri">
        {t(item.kind === "lesson" ? C.readLesson : C.solveProblem)}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </section>
  );
}

/** One row: an item's standing, kind, link, level and minutes. */
export function ItemRow({ item, at }: { readonly item: TrackItem; readonly at: string }) {
  const { t } = useLearn();
  return (
    <>
      <Standing item={item} />{" "}
      <span className={`lc-kind ${item.kind === "lesson" ? "lc-k-lesson" : "lc-k-problem"}`}>{t(item.kind === "lesson" ? C.lesson : C.problem)}</span>{" "}
      <ScreenLink to={itemPath(item, at)} className="lc-link ln-grow">
        {item.title}
      </ScreenLink>
      {item.difficulty === null ? null : <span className={`lc-lvl lc-lv-${item.difficulty}`}>{t(LEVEL_WORD[item.difficulty])}</span>}
      <span className="lc-min ln-faint">{fill(t(C.minutes), { n: item.estMinutes })}</span>
    </>
  );
}
