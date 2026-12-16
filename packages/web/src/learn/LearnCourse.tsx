import { useEffect, useId, useState } from "react";
import { LogoMark } from "@parikshaa/brand/react";
import { Empty, Meter, Ring } from "@parikshaa/brand/kit";
import type { TrackView } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Before, C, ChevronRight, isDone, ItemRow, NextCard, SignedOutLine, useCourse } from "./course-parts.tsx";
import {
  courseById,
  courseOf,
  DEFAULT_COURSE,
  KIND_NAMES,
  LANG_NAMES,
  liveCourses,
  pickCourse,
  rememberCourse,
  rememberedCourse,
  type Chapter,
  type CodeLang,
  type CourseDef,
  type CourseKind,
  type CourseModule,
  type CourseNext,
  type CourseStage,
  type LiveCourse,
} from "./courses.ts";
import { Offline, useLearnData, useOnline } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { ArrowRight } from "./icons.tsx";
import { COURSE_SCREEN, screenById, type Tri } from "./screens.ts";
import { fill, T } from "./text.ts";
import "./learn-course.css";

/**
 * The launch courses (courses.ts; owner, 1 Dec 2026): every course is a view
 * of the `dsa-cp` track through what the practice site's API already gives,
 * `GET /tracks/dsa-cp` (modules in order, each lesson and problem with the
 * learner's standing and its languages), laid out in the curriculum's stages
 * (launch-course.ts, from docs/content/curriculum/dsa-cp.json).
 *
 * - `Courses` is the Courses page (`/practice/<site>/courses`, the mock's
 *   `#courses`): a book cover for each course with something published in its
 *   stages and its language, and chips to show one kind or language.
 * - `Course` is a course's page (`/practice/<site>/course/<course>`, the
 *   launch Course screen for every course): its stages, the next thing to do,
 *   each stage's modules and chapters. `/course` goes on to the course Aaj
 *   follows: the one this device last opened while it has something
 *   published, else the default.
 * - `LaunchToday` (LearnToday.tsx since TP1 S0c) is Aaj in launch mode, on
 *   the course this device follows; what both share is course-parts.tsx.
 *
 * Open to anyone: signed out, they show the courses without the learner's
 * standing. Progress is the items' own, so a chapter done in one course is
 * done in every course that has it. Module, lesson and problem titles come in
 * the learner's reading language (tracker row 142q; data.tsx); the stages'
 * names are Learn's own words (English).
 */

export { C } from "./course-parts.tsx";

/** The Courses page's words. */
export const CS = {
  eyebrow: ["Courses"],
  title: ["Learn anything you'll be asked."],
  sub: ["Every course is part of one path, in the language you choose. A chapter you finish counts in every course that has it."],
  signedOut: ["You are not signed in, so the courses show without your progress."],
  filter: ["Show courses"],
  all: ["All"],
  meta: ["{lessons} lessons · {problems} problems"],
  range: ["Stages {from}–{to}"],
  partial: ["{n} of {m} stages here so far"],
  start: ["Start"],
  emptyTitle: ["Courses are on their way"],
  emptyBody: ["Each course shows here as soon as its first chapters are published."],
  none: ["No course here for this filter yet."],
  showAll: ["Show all"],
} as const satisfies Record<string, Tri>;

const COURSES_SCREEN = screenById("courses")!;

/* ---------------- a course's parts ---------------- */

/** A chapter: its lesson, and its problems behind a toggle (open to begin with where the next thing to do is). */
function ChapterRow({ chapter, open: startOpen, at }: { readonly chapter: Chapter; readonly open: boolean; readonly at: string }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const problemsDone = chapter.problems.filter(isDone).length;
  const name = chapter.lesson?.title ?? chapter.problems[0]?.title ?? "";
  return (
    <li className={`lc-ch${chapter.total > 0 && chapter.done === chapter.total ? " lc-is-done" : ""}`}>
      <div className="lc-row">
        {chapter.lesson === null ? <span className="lc-kind lc-k-problem lc-only">{t(C.practice)}</span> : <ItemRow item={chapter.lesson} at={at} />}
        {chapter.problems.length === 0 ? null : (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost lc-ch-btn" aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen((was) => !was)}>
            <ChevronRight aria-hidden="true" className="lc-chev" />
            {t(C.problems)}{" "}
            <span className="lc-num">
              {problemsDone}/{chapter.problems.length}
            </span>
            <span className="ln-sr">, {name}</span>
          </button>
        )}
      </div>
      {open && chapter.problems.length > 0 ? (
        <ul className="lc-probs" id={`${id}-p`} aria-label={`${t(C.problems)}: ${name}`}>
          {chapter.problems.map((item) => (
            <li key={item.slug} className={`lc-row${isDone(item) ? " lc-is-done" : ""}`}>
              <ItemRow item={item} at={at} />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** A module's key: its first chapter, which stays put when its title turns to the other reading language (tracker row 142q). */
const moduleKey = (module: CourseModule, i: number): string => `${i}-${module.chapters[0]?.lesson?.slug ?? module.chapters[0]?.problems[0]?.slug ?? ""}`;

function ModuleBlock({ module, next, at }: { readonly module: CourseModule; readonly next: CourseNext | null; readonly at: string }) {
  const { t } = useLearn();
  const id = useId();
  const complete = module.total > 0 && module.done === module.total;
  return (
    <section className="lc-mod" aria-labelledby={`${id}-h`}>
      <div className="lc-mod-head">
        <h3 className="lc-mod-h ln-grow" id={`${id}-h`}>
          {module.title}
        </h3>
        {complete ? <span className="ln-badge ln-tone-tick">{t(C.done)}</span> : null}
        <span className="lc-num ln-faint">
          {module.done} / {module.total}
        </span>
      </div>
      <Meter className="lc-meter" label={fill(t(C.partProgress), { title: module.title, done: module.done, total: module.total })} value={module.done} max={Math.max(1, module.total)} size="thin" tone={complete ? "tick" : "pen"} />
      <ol className="lc-chapters">
        {module.chapters.map((chapter, i) => (
          <ChapterRow key={chapter.lesson?.slug ?? `p${i}`} chapter={chapter} open={next?.chapter === chapter} at={at} />
        ))}
      </ol>
    </section>
  );
}

/** A stage: its heading with progress, and (open) its modules; a stage with nothing yet says it is coming. */
function StageBlock({ stage, next, open: startOpen, at }: { readonly stage: CourseStage; readonly next: CourseNext | null; readonly open: boolean; readonly at: string }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const title = t(stage.stage.title);
  const soon = stage.state === "soon";
  const complete = stage.state === "full" && stage.total > 0 && stage.done === stage.total;
  // Spaces between the parts, so a screen reader (and axe) reads "S0 Getting started… 4 / 8", not one run-on word.
  const head = (
    <>
      <span className="lc-stage-id">{stage.stage.id}</span>{" "}
      <span className="ln-grow lc-stage-title">{title}</span>{" "}
      {soon ? <span className="ln-badge">{t(C.soon)}</span> : complete ? <span className="ln-badge ln-tone-tick">{t(C.done)}</span> : null}
      {soon ? null : (
        <>
          {" "}
          <span className="lc-num ln-faint">
            {stage.done} / {stage.total}
          </span>
        </>
      )}
    </>
  );
  return (
    <li className={`lc-stage${open && !soon ? " lc-open" : ""}${soon ? " lc-soon" : ""}`}>
      <h2 className="lc-stage-h" id={`${id}-h`}>
        {soon ? (
          <span className="lc-stage-btn">{head}</span>
        ) : (
          <button type="button" className="lc-stage-btn" aria-expanded={open} aria-controls={`${id}-b`} onClick={() => setOpen((was) => !was)}>
            <ChevronRight aria-hidden="true" className="lc-chev" />
            {head}
          </button>
        )}
      </h2>
      {soon ? null : (
        <Meter className="lc-meter lc-stage-meter" label={fill(t(C.partProgress), { title: `${stage.stage.id} ${title}`, done: stage.done, total: stage.total })} value={stage.done} max={Math.max(1, stage.total)} size="thin" tone={complete ? "tick" : "pen"} />
      )}
      {open && !soon ? (
        <div className="lc-stage-body" id={`${id}-b`}>
          {stage.state === "partial" ? <p className="lc-stage-note ln-faint">{fill(t(C.partial), { n: stage.chapters, m: stage.planned })}</p> : null}
          {stage.modules.map((module, i) => (
            <ModuleBlock key={moduleKey(module, i)} module={module} next={next} at={at} />
          ))}
        </div>
      ) : null}
    </li>
  );
}

/* ---------------- the Courses page ---------------- */

type Chip = "all" | CodeLang | CourseKind;
const CHIPS: readonly Chip[] = ["all", "cpp", "java", "track", "lang", "dsa", "cp"];
const matches = (chip: Chip, course: CourseDef) => chip === "all" || chip === course.lang || chip === course.kind;

/** Where this tab keeps the Courses page's chip, so coming back from a course shows the same courses. */
export const chipKey = (site: string): string => `parikshaa.learn.${site}.courses-chip`;

function keptChip(site: string): Chip {
  try {
    const kept = sessionStorage.getItem(chipKey(site));
    return CHIPS.find((c) => c === kept) ?? "all";
  } catch {
    return "all";
  }
}

function keepChip(site: string, chip: Chip): void {
  try {
    sessionStorage.setItem(chipKey(site), chip);
  } catch {
    // Kept for this page only.
  }
}

export function Courses() {
  const { t } = useLearn();
  const read = useCourse();
  if (read.state !== "ready") return <Before read={read} title={t(COURSES_SCREEN.title)} />;
  return <CoursesPage view={read.view} />;
}

function CoursesPage({ view }: { readonly view: TrackView | null }) {
  const { t, site } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const [picked, setPicked] = useState<Chip>(() => keptChip(site));
  const live = liveCourses(view);
  const chips = CHIPS.filter((c) => live.some((l) => matches(c, l.course)));
  // A chip kept from before that has no live course now shows every course.
  const chip = chips.includes(picked) ? picked : "all";
  const setChip = (next: Chip) => {
    setPicked(next);
    keepChip(site, next);
  };
  const shown = live.filter((l) => matches(chip, l.course));
  const label = (c: Chip) => (c === "all" ? t(CS.all) : c === "cpp" || c === "java" ? LANG_NAMES[c] : t(KIND_NAMES[c]));
  return (
    <div className="ln-stack lc-courses">
      {online ? null : <Offline />}
      <header className="lc-courses-head">
        <p className="ln-eyebrow">{t(CS.eyebrow)}</p>
        <h1 className="ln-page-h1">{t(CS.title)}</h1>
        <p className="lc-courses-sub">{t(CS.sub)}</p>
      </header>
      {signedIn ? null : <SignedOutLine next="courses" text={CS.signedOut} />}
      {live.length === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(CS.emptyTitle)} body={t(CS.emptyBody)} headingLevel={2} />
      ) : (
        <>
          <div className="lc-chips" role="group" aria-label={t(CS.filter)}>
            {chips.map((c) => (
              <button key={c} type="button" className="lc-chip" aria-pressed={c === chip} onClick={() => setChip(c)}>
                {label(c)}
              </button>
            ))}
          </div>
          {shown.length === 0 ? (
            <p className="ln-notice ln-notice-info">
              <span className="ln-grow">{t(CS.none)}</span>
              <button type="button" className="ln-btn ln-btn-sm" onClick={() => setChip("all")}>
                {t(CS.showAll)}
              </button>
            </p>
          ) : (
            <ul className="lc-course-grid" aria-label={t(CS.eyebrow)}>
              {shown.map((l) => (
                <li key={l.course.id}>
                  <CourseCard live={l} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

/** A course's book cover (the mock's `Cover`): decorative, its words are the card's. */
function Cover({ course }: { readonly course: CourseDef }) {
  const { t } = useLearn();
  return (
    <div className={`lc-cover lc-tone-${course.tone} lc-m-${course.motif}`} aria-hidden="true">
      <span className="lc-cover-spine" />
      <span className="lc-cover-label">
        <span className="lc-cl-brand">
          <LogoMark size={12} />
          parikshaa
        </span>
        <b>{t(course.title)}</b>
        <span className="lc-cl-lines">
          <i />
          <i />
        </span>
      </span>
      <span className="lc-cover-sub">{course.label}</span>
    </div>
  );
}

/** A course on the Courses page: its cover, title, what is in it so far, and the learner's progress or the way to start. */
function CourseCard({ live }: { readonly live: LiveCourse }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const { course, view } = live;
  const here = view.stages.filter((s) => s.state !== "soon").length;
  const range = fill(t(CS.range), { from: course.from, to: course.to });
  const title = t(course.title);
  return (
    <ScreenLink to={`course/${course.id}`} className="lc-course-card">
      <Cover course={course} />
      <div className="lc-cc-b">
        <h2 className="lc-cc-title">{title}</h2>
        <span className="lc-cc-meta ln-faint">{fill(t(CS.meta), { lessons: view.lessons, problems: view.problems })}</span>
        <span className="lc-cc-meta ln-faint">{here < view.stages.length ? `${range} · ${fill(t(CS.partial), { n: here, m: view.stages.length })}` : range}</span>
        {signedIn && view.done > 0 ? (
          <div className="lc-cc-prog">
            {/* For the eye, in the cover's colour as in the mock: the percent beside it says the same, and a bar inside the link would put its bare value in the link's name. */}
            <div className="ln-grow" aria-hidden="true">
              <Meter label={fill(t(C.partProgress), { title, done: view.done, total: view.total })} value={view.done} max={Math.max(1, view.total)} size="thin" tone={course.tone} />
            </div>
            <span className="lc-num ln-faint">{Math.round((100 * view.done) / Math.max(1, view.total))}%</span>
          </div>
        ) : (
          <span className="lc-cc-start">
            {t(CS.start)}
            <ArrowRight aria-hidden="true" />
          </span>
        )}
      </div>
    </ScreenLink>
  );
}

/* ---------------- a course's page ---------------- */

/**
 * A course's page: `id` null is the bare /course, which goes on to the course
 * Aaj follows (`pickCourse`: the one this device last opened while it is
 * live, else the default), once the track is read.
 */
export function Course({ id }: { readonly id: string | null }) {
  const { t, site, go, setTitle } = useLearn();
  const course = courseById(id);
  const read = useCourse();
  const view = read.state === "ready" ? read.view : undefined;
  useEffect(() => {
    if (id !== null || view === undefined) return;
    const followed = pickCourse(rememberedCourse(deviceStore(), site), liveCourses(view).map((l) => l.course));
    go(`course/${followed?.id ?? DEFAULT_COURSE}${window.location.search}`, true);
  }, [id, view, site, go]);
  // Remembered once it has something published: a course with nothing yet is not the one to come back to.
  const live = course !== undefined && view !== undefined && courseOf(view, course).total > 0;
  useEffect(() => {
    if (live && course !== undefined) rememberCourse(deviceStore(), site, course.id);
  }, [live, course, site]);
  // The tab and the crumb name the course, so eight course pages are told apart.
  const name = course === undefined ? null : t(course.title);
  useEffect(() => {
    if (name === null || setTitle === undefined) return undefined;
    setTitle(name);
    return () => setTitle(null);
  }, [name, setTitle]);
  // The bare /course: the track's states until it is read, then loading while it goes on.
  if (id === null) return <Before read={read.state === "ready" ? { state: "loading" } : read} title={t(COURSE_SCREEN.title)} />;
  if (course === undefined) {
    return (
      <div className="ln-stack">
        <h1 className="ln-page-h1">{t(COURSE_SCREEN.title)}</h1>
        <Empty
          icon={<COURSE_SCREEN.icon />}
          title={t(C.noCourseTitle)}
          body={t(C.noCourseBody)}
          action={
            <ScreenLink to="courses" className="ln-btn ln-btn-pri">
              {t(C.seeCourses)}
            </ScreenLink>
          }
        />
      </div>
    );
  }
  if (read.state !== "ready") return <Before read={read} title={t(course.title)} />;
  return <CoursePage view={read.view} course={course} />;
}

function CoursePage({ view, course }: { readonly view: TrackView | null; readonly course: CourseDef }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const laid = courseOf(view, course);
  // The stage at hand is open to begin with: the next thing's, else the last with anything in it.
  const current = laid.next?.stage ?? [...laid.stages].reverse().find((s) => s.state !== "soon") ?? null;
  return (
    <div className="ln-stack lc-page">
      {online ? null : <Offline />}
      <header className="lc-head">
        <div className="lc-head-text">
          <p className="ln-eyebrow">{t(C.eyebrow)}</p>
          <h1 className="ln-page-h1">{t(course.title)}</h1>
          <p className="lc-sub">{t(course.sub)}</p>
          {laid.total === 0 ? null : <p className="lc-sub">{fill(t(C.counts), { stages: laid.stages.length, lessons: laid.lessons, problems: laid.problems })}</p>}
        </div>
        <Ring label={t(C.courseProgress)} value={laid.done} max={Math.max(1, laid.total)} valueText={fill(t(C.progress), { done: laid.done, items: laid.total })} size={96} stroke={9} tone={laid.total > 0 && laid.done === laid.total ? "tick" : "pen"}>
          <span className="lc-ring-in">
            <b>{laid.done}</b>
            <span className="ln-faint">/ {laid.total}</span>
          </span>
        </Ring>
      </header>

      {signedIn ? null : <SignedOutLine next={`course/${course.id}`} />}

      {laid.total === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(C.emptyBody)} headingLevel={2} />
      ) : laid.next === null ? (
        <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
      ) : (
        <NextCard next={laid.next} at={course.id} />
      )}

      <section aria-label={t(C.stages)}>
        <ol className="lc-stages">
          {laid.stages.map((stage) => (
            <StageBlock key={stage.stage.id} stage={stage} next={laid.next} open={stage === current} at={course.id} />
          ))}
        </ol>
      </section>

      {laid.other.length === 0 ? null : (
        <section className="lc-other" aria-labelledby="lc-other-h">
          <h2 className="ln-h3" id="lc-other-h">
            {t(C.more)}
          </h2>
          {laid.other.map((module, i) => (
            <ModuleBlock key={moduleKey(module, i)} module={module} next={laid.next} at={course.id} />
          ))}
        </section>
      )}
    </div>
  );
}

/* ---------------- a screen marked "Soon" ---------------- */

/** A screen Learn's settings mark "Soon": its name, that it is coming, and the way home. */
export function SoonPage({ id, home }: { readonly id: string; readonly home: string }) {
  const { t } = useLearn();
  const screen = screenById(id)!;
  const to = screenById(home);
  return (
    <div className="ln-placeholder">
      <h1 className="ln-page-h1">{t(screen.title)}</h1>
      <Empty
        title={t(T.soonTitle)}
        body={t(T.soonBody)}
        action={
          to === undefined ? undefined : (
            <ScreenLink to={to.id} className="ln-btn ln-btn-pri">
              {t(to.title)}
            </ScreenLink>
          )
        }
      />
    </div>
  );
}
