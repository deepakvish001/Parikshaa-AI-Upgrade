import { Suspense, useEffect, useId, useState } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import { Empty, Meter, Ring } from "@parikshaa/brand/kit";
import type { CatalogFaq, CourseCard, CourseDetail } from "@parikshaa/core/browser";
import type { TrackView } from "../practice/client.ts";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Before, C, CatalogCard, ChevronRight, CountsLine, followedCard, isDone, ItemRow, NextCard, SignedOutLine, ToComeRow, type Read } from "./course-parts.tsx";
import { courseOf, isCodeProblem, lastStage, rememberCourse, rememberedCourse, type Chapter, type CourseDef, type CourseModule, type CourseNext, type CourseStage } from "./courses.ts";
import { isNotFound, Offline, useCounts, useLearnData, useOnline, useSettings, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { optional } from "./optional.ts";
import { ScreenHead } from "./placeholder.tsx";
import { COURSE_SCREEN, screenById, type Tri } from "./screens.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf } from "./text-lang.ts";
import { fill, T } from "./text.ts";
import "./learn-course.css";

/**
 * Learn's courses, from the site's catalog (TP1 L2a; `GET /practice/<site>/catalog…`, catalog.ts): every course is a
 * view of a track through what the practice site's API already gives (`GET /tracks/<track>`: modules in order, each
 * lesson and problem with the learner's standing and its languages), laid out in the stages its catalog sections plan.
 *
 * - `Courses` is the Courses page (`/practice/<site>/courses`, the mock's `#courses`): the real counts beside its title,
 *   a book cover for each course with something published, its size ("4 modules · 12 lessons · …", counted by the
 *   API), and chips to show one code language or kind.
 * - `Course` is a course's page (`/practice/<site>/course/<course>`): its stages, the next thing to do, each stage's
 *   modules and chapters, and its About and questions when the staff wrote them. `/course` goes on to the course Aaj
 *   follows: the one this device last opened while it has something published, else the catalog's default.
 * - `LaunchToday` (LearnToday.tsx) is Aaj in launch mode; what they share is course-parts.tsx.
 *
 * Open to anyone: signed out, they show the courses without the learner's standing. Progress is the items' own, so a
 * chapter done in one course is done in every course that has it. The catalog's words (titles, lines, stage names,
 * About, questions) and the module, lesson and problem titles come in the learner's reading language (English or
 * Hinglish, tracker row 142q; data.tsx), marked as content; every other word is Learn's own (English).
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
  emptyTitle: ["Courses are on their way"],
  emptyBody: ["Each course shows here as soon as its first chapters are published."],
  none: ["No course here for this filter yet."],
  showAll: ["Show all"],
  about: ["About this course"],
  faq: ["Questions"],
} as const satisfies Record<string, Tri>;

/** The chips' names: the catalog's groups Learn knows, and the code languages. Any other group shows as the staff named it. */
const GROUP_NAMES: Readonly<Record<string, Tri>> = { track: ["Full track"], lang: ["Language basics"], dsa: ["DSA"], cp: ["CP"], sql: ["SQL"], maths: ["Maths"], data: ["Data with Python"], systems: ["Systems"], sheet: ["Sheets"] };
const CODE_NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

const COURSES_SCREEN = screenById("courses")!;

/* ---------------- a course's parts ---------------- */

/** A chapter: its lesson (or that it is on its way), and its problems behind a toggle (open to begin with where the next thing to do is). */
function ChapterRow({ chapter, open: startOpen, at, track }: { readonly chapter: Chapter; readonly open: boolean; readonly at: string; readonly track: string }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const problems = chapter.problems.filter(isCodeProblem);
  const name = chapter.lesson?.title ?? chapter.toCome?.title ?? chapter.problems[0]?.title ?? "";
  return (
    <li className={`lc-ch${chapter.total > 0 && chapter.done === chapter.total ? " lc-is-done" : ""}`}>
      <div className="lc-row">
        {chapter.lesson !== null ? <ItemRow item={chapter.lesson} at={at} track={track} /> : chapter.toCome !== null ? <ToComeRow chapter={chapter.toCome} at={at} track={track} /> : <span className="lc-kind lc-k-problem lc-only">{t(C.practice)}</span>}
        {chapter.problems.length === 0 ? null : (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost lc-ch-btn" aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen((was) => !was)}>
            <ChevronRight aria-hidden="true" className="lc-chev" />
            {t(problems.length === 0 ? C.quizMany : C.problems)}
            {problems.length === 0 ? null : (
              <>
                {" "}
                <span className="lc-num">
                  {problems.filter(isDone).length}/{problems.length}
                </span>
              </>
            )}
            <span className="ln-sr">, {name}</span>
          </button>
        )}
      </div>
      {open && chapter.problems.length > 0 ? (
        <ul className="lc-probs" id={`${id}-p`} aria-label={`${t(problems.length === 0 ? C.quizMany : C.problems)}: ${name}`}>
          {chapter.problems.map((item) => (
            <li key={item.slug} className={`lc-row${isDone(item) ? " lc-is-done" : ""}`}>
              <ItemRow item={item} at={at} track={track} />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

/** A module's key: its first chapter, which stays put when its title turns to the other reading language (tracker row 142q). */
const moduleKey = (module: CourseModule, i: number): string => `${i}-${module.chapters[0]?.lesson?.slug ?? module.chapters[0]?.toCome?.slug ?? module.chapters[0]?.problems[0]?.slug ?? ""}`;

function ModuleBlock({ module, next, at, track }: { readonly module: CourseModule; readonly next: CourseNext | null; readonly at: string; readonly track: string }) {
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
        {module.total === 0 ? null : (
          <span className="lc-num ln-faint">
            {module.done} / {module.total}
          </span>
        )}
      </div>
      {module.total === 0 ? null : (
        <Meter className="lc-meter" label={fill(t(C.partProgress), { title: module.title, done: module.done, total: module.total })} value={module.done} max={module.total} size="thin" tone={complete ? "tick" : "pen"} />
      )}
      <ol className="lc-chapters">
        {module.chapters.map((chapter, i) => (
          <ChapterRow key={chapter.lesson?.slug ?? chapter.toCome?.slug ?? `p${i}`} chapter={chapter} open={next?.chapter === chapter} at={at} track={track} />
        ))}
      </ol>
    </section>
  );
}

/** The stage's timed tests, after its last module (P44): their own chunk, asked for only while the site has them on. */
const StageTestRows = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestRows })));

/** A stage: its heading with progress, and (open) its modules and tests; a stage with nothing at all yet (no lesson, no problem, no outline) says it is coming. */
function StageBlock({ stage, next, open: startOpen, at, track, lang }: { readonly stage: CourseStage; readonly next: CourseNext | null; readonly open: boolean; readonly at: string; readonly track: string; readonly lang: string }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const tests = useSettings().features.stageTests;
  const title = t(stage.stage.title);
  const soon = stage.state === "soon";
  const toCome = stage.modules.reduce((n, m) => n + m.chapters.filter((c) => c.toCome !== null).length, 0);
  const complete = stage.state === "full" && stage.total > 0 && stage.done === stage.total;
  // Spaces between the parts, so a screen reader (and axe) reads "S0 Getting started… 4 / 8", not one run-on word.
  const head = (
    <>
      <span className="lc-stage-id">{stage.stage.id}</span>{" "}
      <span className="ln-grow lc-stage-title" data-content lang={lang}>
        {title}
      </span>{" "}
      {soon ? <span className="ln-badge">{t(C.soon)}</span> : complete ? <span className="ln-badge ln-tone-tick">{t(C.done)}</span> : null}
      {soon ? null : stage.total === 0 ? (
        toCome === 0 ? null : <span className="lc-num ln-faint">{fill(t(C.chapterN), { n: toCome })}</span>
      ) : (
        <>
          {" "}
          <span className="lc-num ln-faint">
            {stage.done} / {stage.total}
          </span>
        </>
      )}
    </>
  );
  // No lesson of the stage yet, but what its chapters will teach (and perhaps their problems).
  const outlined = stage.chapters === 0 && toCome > 0;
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
      {soon || stage.total === 0 ? null : (
        <Meter className="lc-meter lc-stage-meter" label={fill(t(C.partProgress), { title: `${stage.stage.id} ${title}`, done: stage.done, total: stage.total })} value={stage.done} max={stage.total} size="thin" tone={complete ? "tick" : "pen"} />
      )}
      {open && !soon ? (
        <div className="lc-stage-body" id={`${id}-b`}>
          {stage.state === "partial" ? <p className="lc-stage-note ln-faint">{outlined ? t(stage.total === 0 ? C.outlined : C.outlinedPractice) : fill(t(C.partial), { n: stage.chapters, m: stage.planned })}</p> : null}
          {stage.modules.map((module, i) => (
            <ModuleBlock key={moduleKey(module, i)} module={module} next={next} at={at} track={track} />
          ))}
          {tests ? (
            <Suspense fallback={null}>
              <StageTestRows track={track} stage={stage.stage.id} course={at} />
            </Suspense>
          ) : null}
        </div>
      ) : null}
    </li>
  );
}

/* ---------------- the Courses page ---------------- */

/** A chip: every course, one code language (`lang:cpp`), or one of the catalog's groups (`group:dsa`). */
type Chip = string;

/** The chips the live courses offer, in order: every course, their code languages, then their groups as the catalog lists them. */
function chipsOf(cards: readonly CourseCard[]): readonly Chip[] {
  const langs = Object.keys(CODE_NAMES).filter((lang) => cards.some((c) => c.codeLang === lang));
  const groups = [...new Set(cards.map((c) => c.group))];
  return ["all", ...langs.map((l) => `lang:${l}`), ...groups.map((g) => `group:${g}`)];
}

const matches = (chip: Chip, card: CourseCard) => chip === "all" || chip === `lang:${card.codeLang}` || chip === `group:${card.group}`;

/** Where this tab keeps the Courses page's chip, so coming back from a course shows the same courses. */
export const chipKey = (site: string): string => `parikshaa.learn.${site}.courses-chip`;

function keptChip(site: string): Chip {
  try {
    return sessionStorage.getItem(chipKey(site)) ?? "all";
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
  const catalog = useCatalogIndex();
  const missing = isNotFound(catalog.query.error);
  const site = useSite(missing);
  if (catalog.index !== undefined) return <CoursesPage courses={catalog.index.courses} />;
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(catalog.query) ? { state: "waiting" }
    // No site at all: said here, not by `Failed`, whose own read of the site would put this back to loading.
    : missing && isNotFound(site.error) ? { state: "gone" }
    : catalog.query.isError && !(missing && site.isPending) ? { state: "failed", error: catalog.query.error, retry: () => void catalog.query.refetch(), retrying: catalog.query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(COURSES_SCREEN.title)} />;
}

function CoursesPage({ courses }: { readonly courses: readonly CourseCard[] }) {
  const { t, site } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const counts = useCounts();
  const [picked, setPicked] = useState<Chip>(() => keptChip(site));
  const live = courses.filter((c) => c.live);
  const chips = chipsOf(live);
  // A chip kept from before that has no live course now shows every course.
  const chip = chips.includes(picked) ? picked : "all";
  const setChip = (next: Chip) => {
    setPicked(next);
    keepChip(site, next);
  };
  const shown = live.filter((c) => matches(chip, c));
  const label = (c: Chip) => {
    if (c === "all") return t(CS.all);
    const [kind, name = ""] = c.split(":");
    if (kind === "lang") return CODE_NAMES[name] ?? name;
    const known = GROUP_NAMES[name];
    return known === undefined ? name : t(known);
  };
  return (
    <div className="ln-stack lc-courses">
      {online ? null : <Offline />}
      <header className="lc-courses-head">
        <p className="ln-eyebrow">{t(CS.eyebrow)}</p>
        <h1 className="ln-page-h1">{t(CS.title)}</h1>
        <p className="lc-courses-sub">{t(CS.sub)}</p>
        {/* The line's room is kept while its numbers are on their way, so the courses do not move when they come. */}
        {counts.isPending && counts.fetchStatus === "fetching" ? (
          <div className="lc-counts" aria-hidden="true">
            &nbsp;
          </div>
        ) : (
          <CountsLine counts={counts.data} />
        )}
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
              {shown.map((card) => (
                <li key={card.slug}>
                  <CatalogCard card={card} />
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  );
}

/* ---------------- a course's page ---------------- */

/** A course's page: `id` null is the bare /course, which goes on to the course Aaj follows once the catalog is read. */
export function Course({ id }: { readonly id: string | null }) {
  return id === null ? <FollowCourse /> : <CourseAt id={id} />;
}

/** The bare /course: on to the course this device follows (`followedCard`), leaving no step behind. */
function FollowCourse() {
  const { t, site, go } = useLearn();
  const catalog = useCatalogIndex();
  const fresh = catalog.kept ? undefined : catalog.index;
  const target = fresh === undefined ? undefined : (followedCard(fresh.courses, rememberedCourse(deviceStore(), site))?.slug ?? null);
  useEffect(() => {
    if (target !== undefined && target !== null) go(`course/${target}${window.location.search}`, true);
  }, [target, go]);
  if (target === null) return <NoCourse />;
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(catalog.query) ? { state: "waiting" }
    : catalog.query.isError ? { state: "failed", error: catalog.query.error, retry: () => void catalog.query.refetch(), retrying: catalog.query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(COURSE_SCREEN.title)} />;
}

/** An address that names no course of the catalog: says so, and the way to every course. */
function NoCourse() {
  const { t } = useLearn();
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

type PageRead = Exclude<Read, { state: "ready" }> | { readonly state: "none" } | { readonly state: "ready"; readonly course: CourseDef; readonly detail: CourseDetail; readonly view: TrackView | null };

/** A course's page read: its catalog page (stages, About), then its track with the learner's standing (null: no track yet). */
function useCoursePage(id: string): PageRead {
  const { course, detail, catalog } = useCourseRead(id);
  // The course's track, read beside its page when the catalog already says which it is; the page's word then holds.
  const trackSlug = detail.data === undefined ? (catalog.index?.courses.find((c) => c.slug === id)?.track ?? null) : detail.data.track;
  const track = useTrack(detail.isError ? null : trackSlug);
  const none = isNotFound(detail.error);
  const missing = detail.data !== undefined && isNotFound(track.error);
  const site = useSite(none || missing);
  if (waitingForNetwork(detail) || (detail.data !== undefined && waitingForNetwork(track))) return { state: "waiting" };
  // No site at all: said here, not by `Failed`, whose own read of the site would put this back to loading.
  if ((none || missing) && isNotFound(site.error)) return { state: "gone" };
  if (none) return site.isPending ? { state: "loading" } : { state: "none" };
  if (detail.isError) return { state: "failed", error: detail.error, retry: () => void detail.refetch(), retrying: detail.isFetching };
  if (detail.data === undefined || course === undefined) return { state: "loading" };
  if (trackSlug !== null && (track.isPending || (missing && site.isPending))) return { state: "loading" };
  if (track.isError && !missing) return { state: "failed", error: track.error, retry: () => void track.refetch(), retrying: track.isFetching };
  return { state: "ready", course, detail: detail.data, view: track.data ?? null };
}

function CourseAt({ id }: { readonly id: string }) {
  const { t, site, setTitle } = useLearn();
  const read = useCoursePage(id);
  const course = read.state === "ready" ? read.course : undefined;
  // Remembered once it has something published: a course with nothing yet is not the one to come back to.
  const live = read.state === "ready" && courseOf(read.view, read.course).total > 0;
  useEffect(() => {
    if (live) rememberCourse(deviceStore(), site, id);
  }, [live, id, site]);
  // The tab and the crumb name the course, so the course pages are told apart.
  const name = course === undefined ? null : t(course.title);
  useEffect(() => {
    if (name === null || setTitle === undefined) return undefined;
    setTitle(name);
    return () => setTitle(null);
  }, [name, setTitle]);
  if (read.state === "none") return <NoCourse />;
  if (read.state !== "ready") return <Before read={read} title={t(COURSE_SCREEN.title)} />;
  return <CoursePage view={read.view} course={read.course} detail={read.detail} />;
}

function CoursePage({ view, course, detail }: { readonly view: TrackView | null; readonly course: CourseDef; readonly detail: CourseDetail }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const laid = courseOf(view, course);
  const lang = langOf(detail.textLanguage);
  // A course of a track of its own (the language tracks, SQL) has no stages: its modules, one after another.
  const plain = laid.stages.length === 0;
  // The stage at hand is open to begin with: the next thing's, else the last with anything published.
  const current = laid.next?.stage ?? lastStage(laid);
  return (
    <div className="ln-stack lc-page">
      {online ? null : <Offline />}
      <header className="lc-head">
        <div className="lc-head-text">
          <p className="ln-eyebrow">{t(C.eyebrow)}</p>
          <h1 className="ln-page-h1" data-content lang={lang}>
            {t(course.title)}
          </h1>
          <p className="lc-sub" data-content lang={lang}>
            {t(course.sub)}
          </p>
          {laid.total === 0 ? null : <p className="lc-sub">{plain ? fill(t(C.countsModules), { modules: laid.other.length, problems: laid.problems }) : fill(t(C.counts), { stages: laid.stages.length, lessons: laid.lessons, problems: laid.problems })}</p>}
          <TextLangSwitch className="lc-tl" languages={detail.textLanguages} served={detail.textLanguage} />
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
        <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(detail.outlined === true ? C.outlinedBody : C.emptyBody)} headingLevel={2} />
      ) : laid.next === null ? (
        <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
      ) : (
        <NextCard next={laid.next} at={course.id} track={course.track} />
      )}

      {plain ? null : (
        <section aria-label={t(C.stages)}>
          <ol className="lc-stages">
            {laid.stages.map((stage, i) => (
              <StageBlock key={`${i}-${stage.stage.id}`} stage={stage} next={laid.next} open={stage === current} at={course.id} track={course.track} lang={lang} />
            ))}
          </ol>
        </section>
      )}

      {laid.other.length === 0 ? null : (
        <section className="lc-other" aria-labelledby="lc-other-h">
          <h2 className="ln-h3" id="lc-other-h">
            {t(plain ? C.moduleList : C.more)}
          </h2>
          {laid.other.map((module, i) => (
            <ModuleBlock key={moduleKey(module, i)} module={module} next={laid.next} at={course.id} track={course.track} />
          ))}
        </section>
      )}

      <About body={detail.body} faq={detail.faq} lang={lang} />
    </div>
  );
}

/** A course's About (Markdown) and its questions, as the staff wrote them in the catalog; nothing when it has neither. */
function About({ body, faq, lang }: { readonly body: string; readonly faq: readonly CatalogFaq[]; readonly lang: string }) {
  const { t } = useLearn();
  const id = useId();
  if (body.trim() === "" && faq.length === 0) return null;
  return (
    <section className="lc-about" aria-labelledby={`${id}-about`}>
      <h2 className="ln-h3" id={`${id}-about`}>
        {t(CS.about)}
      </h2>
      {body.trim() === "" ? null : (
        <div className="ln-md" data-content lang={lang}>
          <Markdown source={body} />
        </div>
      )}
      {faq.length === 0 ? null : (
        <>
          <h3 className="lc-faq-h" id={`${id}-faq`}>
            {t(CS.faq)}
          </h3>
          <ul className="lc-faq" aria-labelledby={`${id}-faq`}>
            {faq.map((f, i) => (
              <li key={i}>
                <details>
                  <summary data-content lang={lang}>
                    {f.q}
                  </summary>
                  <p data-content lang={lang}>
                    {f.a}
                  </p>
                </details>
              </li>
            ))}
          </ul>
        </>
      )}
    </section>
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
      <ScreenHead screen={screen} sub={false} />
      <Empty
        title={t(T.soonTitle)}
        body={t(T.soonBody)}
        headingLevel={2}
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
