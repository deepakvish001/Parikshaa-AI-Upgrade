import { useId, useState, type ReactNode } from "react";
import { Empty, Meter, Ring } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import type { Difficulty, TrackItem, TrackView } from "../practice/client.ts";
import { greeting, istDay, longDay } from "./Aaj.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, useLearnData, useMe, useOnline, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { ArrowRight, BookOpen, CodeXml, icon } from "./icons.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import { LAUNCH_STAGES, type LaunchStage } from "./launch-course.ts";
import { COURSE_SCREEN, screenById, type Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import "./learn-course.css";

/**
 * The launch course (launch.ts; owner, 30 Nov 2026): the `dsa-cp` track
 * through what the practice site's API already gives, `GET /tracks/dsa-cp`
 * (modules in order, each lesson and problem with the learner's standing),
 * laid out in the curriculum's 13 stages (launch-course.ts, from
 * docs/content/curriculum/dsa-cp.json).
 *
 * - A module belongs to the stage whose chapter its first lesson is (a
 *   chapter's lesson has the chapter's slug), and the modules go in the
 *   curriculum's order, whatever order the track holds them in.
 * - A chapter is a lesson and the problems after it, up to the next lesson.
 * - A stage with nothing published yet shows "coming soon"; one with some of
 *   its chapters says how many are still to come.
 *
 * `Course` is the screen (`/practice/<site>/course`); `LaunchToday` is Aaj in
 * launch mode: where the learner is in the course, the next lesson or problem,
 * the chapters of the module at hand and every stage's progress. Open to
 * anyone: signed out, both show the course without the learner's standing.
 */

export const C = {
  eyebrow: ["Course", "Course", "कोर्स"],
  sub: [
    "{stages} stages, from your first program to contests and interviews. {lessons} lessons and {problems} problems are here so far; more come stage by stage.",
    "{stages} stages, pehle program se contest aur interview tak. Abhi {lessons} lessons aur {problems} problems hain; baaki stage-dar-stage aayenge.",
    "{stages} चरण, पहले प्रोग्राम से कॉन्टेस्ट और इंटरव्यू तक। अभी {lessons} पाठ और {problems} प्रश्न हैं; बाकी चरण-दर-चरण आएँगे।",
  ],
  progress: ["{done} of {items} done", "{items} me se {done} ho gaye", "{items} में से {done} पूरे"],
  courseProgress: ["Course progress", "Course ki pragati", "कोर्स की प्रगति"],
  partProgress: ["{title}: {done} of {total} done", "{title}: {total} me se {done}", "{title}: {total} में से {done}"],
  stages: ["Stages", "Stages", "चरण"],
  stage: ["Stage {id}", "Stage {id}", "चरण {id}"],
  soon: ["Coming soon", "Jald aa raha", "जल्द आ रहा"],
  soonBody: ["This stage's chapters are being written.", "Is stage ke chapters likhe ja rahe hain.", "इस चरण के अध्याय लिखे जा रहे हैं।"],
  partial: ["{n} of {m} chapters are here; the rest are on their way.", "{m} me se {n} chapters aa gaye; baaki raaste me hain.", "{m} में से {n} अध्याय आ गए; बाकी रास्ते में हैं।"],
  done: ["Done", "Poora", "पूरा"],
  lesson: ["Lesson", "Lesson", "पाठ"],
  problem: ["Problem", "Problem", "प्रश्न"],
  practice: ["Practice", "Abhyas", "अभ्यास"],
  problems: ["Problems", "Problems", "प्रश्न"],
  minutes: ["{n} min", "{n} min", "{n} मिनट"],
  stDone: ["Done", "Ho gaya", "पूरा"],
  stTried: ["Tried, not solved yet", "Koshish ki, abhi solve nahi", "कोशिश की, अभी हल नहीं"],
  stLocked: ["Needs Plus", "Plus chahiye", "प्लस चाहिए"],
  stOpen: ["Not started", "Shuru nahi kiya", "शुरू नहीं किया"],
  next: ["Up next", "Agla kaam", "अगला काम"],
  readLesson: ["Read the lesson", "Lesson padho", "पाठ पढ़ें"],
  solveProblem: ["Solve the problem", "Problem solve karo", "प्रश्न हल करें"],
  allDone: ["Every chapter here is done. The next stage comes soon.", "Yahan ka har chapter ho gaya. Agla stage jald aayega.", "यहाँ का हर अध्याय हो गया। अगला चरण जल्द आएगा।"],
  signedOut: [
    "You are not signed in, so the course shows without your progress.",
    "Aap sign in nahi hain, isliye course aapki pragati ke bina dikh raha hai.",
    "आप साइन इन नहीं हैं, इसलिए कोर्स आपकी प्रगति के बिना दिख रहा है।",
  ],
  signIn: ["Sign in to keep your progress", "Pragati rakhne ke liye sign in karo", "प्रगति रखने के लिए साइन इन करें"],
  emptyTitle: ["The course is on its way", "Course raaste me hai", "कोर्स रास्ते में है"],
  emptyBody: ["Its first chapters show here as soon as they are published.", "Pehle chapters publish hote hi yahan dikhenge.", "पहले अध्याय प्रकाशित होते ही यहाँ दिखेंगे।"],
  more: ["More in this course", "Is course me aur", "इस कोर्स में और"],
  // Aaj in launch mode
  where: ["Continue · {where}", "Jaari rakho · {where}", "जारी रखें · {where}"],
  startHere: ["Start here · {where}", "Yahan se shuru karo · {where}", "यहाँ से शुरू करें · {where}"],
  start: ["Start", "Shuru karo", "शुरू करें"],
  resume: ["Continue", "Jaari rakho", "जारी रखें"],
  soFar: ["{done} of {items} done so far.", "Ab tak {items} me se {done} ho gaye.", "अब तक {items} में से {done} पूरे।"],
  yourCourse: ["Your course", "Aapka course", "आपका कोर्स"],
  openCourse: ["Open the whole course", "Poora course kholo", "पूरा कोर्स खोलें"],
  chaptersOf: ["Chapters in {module}", "{module} ke chapters", "{module} के अध्याय"],
  chapterProblems: ["{done} of {n} problems", "{n} me se {done} problems", "{n} में से {done} प्रश्न"],
} as const satisfies Record<string, Tri>;

const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };

/* ---------------- the course, from the track ---------------- */

/** A chapter: its lesson and the problems after it (a module may start with problems, before any lesson). */
export interface Chapter {
  readonly lesson: TrackItem | null;
  readonly problems: readonly TrackItem[];
  readonly done: number;
  readonly total: number;
}

export interface CourseModule {
  readonly title: string;
  readonly chapters: readonly Chapter[];
  readonly done: number;
  readonly total: number;
}

export interface CourseStage {
  readonly stage: LaunchStage;
  readonly modules: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  /** How many of the stage's planned chapters have their lesson here. */
  readonly chapters: number;
  /** Nothing published yet, some of its chapters, or all of them. */
  readonly state: "soon" | "partial" | "full";
}

/** The next thing to do: the first lesson or problem, in the course's order, not done and not locked. */
export interface CourseNext {
  readonly item: TrackItem;
  readonly stage: CourseStage | null;
  readonly module: CourseModule;
  readonly chapter: Chapter;
}

export interface CourseView {
  readonly stages: readonly CourseStage[];
  /** Modules none of whose lessons is a curriculum chapter, after the stages. */
  readonly other: readonly CourseModule[];
  readonly done: number;
  readonly total: number;
  readonly lessons: number;
  readonly problems: number;
  readonly next: CourseNext | null;
}

/** Every curriculum chapter's place: its stage and its position in the whole course. */
const CHAPTER_AT: ReadonlyMap<string, { readonly stage: number; readonly at: number }> = new Map(
  LAUNCH_STAGES.flatMap((s, stage) => s.chapters.map((slug) => [slug, { stage }] as const)).map(([slug, place], at) => [slug, { ...place, at }]),
);

const isDone = (item: TrackItem) => item.status === "done";
const count = (items: readonly TrackItem[]) => ({ done: items.filter(isDone).length, total: items.length });

/** A module's items as chapters: each lesson starts one, and the problems after it are its own. */
export function chaptersOf(items: readonly TrackItem[]): readonly Chapter[] {
  const groups: { lesson: TrackItem | null; problems: TrackItem[] }[] = [];
  for (const item of items) {
    if (item.kind === "lesson") groups.push({ lesson: item, problems: [] });
    else if (groups.length === 0) groups.push({ lesson: null, problems: [item] });
    else groups.at(-1)!.problems.push(item);
  }
  return groups.map((g) => ({ ...g, ...count(g.lesson === null ? g.problems : [g.lesson, ...g.problems]) }));
}

const chapterItems = (chapter: Chapter): readonly TrackItem[] => (chapter.lesson === null ? chapter.problems : [chapter.lesson, ...chapter.problems]);

/** The track laid out in the curriculum's stages; with no track (not published yet), every stage is coming soon. */
export function courseOf(view: TrackView | null): CourseView {
  const placed: { module: CourseModule; stage: number; at: number; index: number }[] = [];
  const other: CourseModule[] = [];
  const lessonSlugs: string[][] = LAUNCH_STAGES.map(() => []);
  (view?.modules ?? []).forEach((m, index) => {
    const chapters = chaptersOf(m.items);
    const module: CourseModule = { title: m.title, chapters, ...count(m.items) };
    const place = m.items.flatMap((item) => (item.kind === "lesson" ? (CHAPTER_AT.get(item.slug) ?? []) : []))[0];
    if (place === undefined) {
      if (m.items.length > 0) other.push(module);
      return;
    }
    placed.push({ module, stage: place.stage, at: place.at, index });
    for (const item of m.items) if (item.kind === "lesson" && CHAPTER_AT.get(item.slug)?.stage === place.stage) lessonSlugs[place.stage]!.push(item.slug);
  });
  placed.sort((a, b) => a.at - b.at || a.index - b.index);
  const stages = LAUNCH_STAGES.map((stage, i): CourseStage => {
    const modules = placed.filter((p) => p.stage === i).map((p) => p.module);
    const chapters = new Set(lessonSlugs[i]).size;
    const done = modules.reduce((n, m) => n + m.done, 0);
    const total = modules.reduce((n, m) => n + m.total, 0);
    return { stage, modules, done, total, chapters, state: modules.length === 0 ? "soon" : chapters < stage.chapters.length ? "partial" : "full" };
  });
  const firstIn = (stage: CourseStage | null, modules: readonly CourseModule[]): CourseNext | null => {
    for (const module of modules) {
      for (const chapter of module.chapters) {
        const item = chapterItems(chapter).find((x) => !isDone(x) && !x.locked);
        if (item !== undefined) return { item, stage, module, chapter };
      }
    }
    return null;
  };
  let next: CourseNext | null = null;
  for (const stage of stages) {
    next = firstIn(stage, stage.modules);
    if (next !== null) break;
  }
  next ??= firstIn(null, other);
  const all = [...stages.flatMap((s) => s.modules), ...other].flatMap((m) => m.chapters.flatMap(chapterItems));
  return {
    stages,
    other,
    ...count(all),
    lessons: all.filter((x) => x.kind === "lesson").length,
    problems: all.filter((x) => x.kind === "problem").length,
    next,
  };
}

/** Where an item opens: a lesson in Learn's reader with the course's track (its way back and its neighbours), a problem in its workspace. */
export const itemPath = (item: Pick<TrackItem, "kind" | "slug">): string =>
  item.kind === "lesson" ? `lessons/${encodeURIComponent(item.slug)}?track=${LAUNCH_TRACK}` : `problems/${encodeURIComponent(item.slug)}`;

/* ---------------- reading it ---------------- */

type Read = { readonly state: "waiting" } | { readonly state: "loading" } | { readonly state: "failed"; readonly error: unknown; readonly retry: () => void; readonly retrying: boolean } | { readonly state: "ready"; readonly view: TrackView | null };

/** The launch track, or null when the site has none yet (the API's 404 for the track, on a site that is there). */
function useCourse(): Read {
  const track = useTrack(LAUNCH_TRACK);
  const missing = isNotFound(track.error);
  const site = useSite(missing);
  if (waitingForNetwork(track)) return { state: "waiting" };
  if (track.isPending || (missing && site.isPending)) return { state: "loading" };
  if (track.isError && (!missing || isNotFound(site.error))) return { state: "failed", error: track.error, retry: () => void track.refetch(), retrying: track.isFetching };
  return { state: "ready", view: track.data ?? null };
}

/** The states before the course can show: offline with nothing yet, loading, failed. */
function Before({ read, title }: { readonly read: Exclude<Read, { state: "ready" }>; readonly title: string }) {
  return (
    <div className="ln-stack">
      <h1 className="ln-page-h1">{title}</h1>
      {read.state === "waiting" ? <Offline waiting /> : read.state === "loading" ? <Loading shape="list" /> : <Failed error={read.error} onRetry={read.retry} retrying={read.retrying} />}
    </div>
  );
}

/* ---------------- small parts ---------------- */

// Drawn here: today's practice pages import these from lucide-react (icons.tsx says why).
const CircleCheck = icon(
  "circle-check",
  <>
    <circle cx="12" cy="12" r="10" />
    <path d="m9 12 2 2 4-4" />
  </>,
);
const CircleDot = icon(
  "circle-dot",
  <>
    <circle cx="12" cy="12" r="10" />
    <circle cx="12" cy="12" r="1" />
  </>,
);
const Circle = icon("circle", <circle cx="12" cy="12" r="10" />);
const Lock = icon(
  "lock",
  <>
    <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </>,
);
const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);

/** An item's standing, as an icon with its words (never colour alone). */
function Standing({ item }: { readonly item: Pick<TrackItem, "status" | "locked"> }) {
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

function SignedOutLine({ next }: { readonly next: string }) {
  const { t } = useLearn();
  return (
    <p className="ln-notice ln-notice-info lc-signed-out">
      <span className="ln-grow">{t(C.signedOut)}</span>
      <ScreenLink to={`signin?next=${encodeURIComponent(next)}`} className="ln-btn ln-btn-sm ln-btn-pri">
        {t(C.signIn)}
      </ScreenLink>
    </p>
  );
}

/** "S1 · Making decisions: if-else": where an item sits. */
function whereOf(next: CourseNext): string {
  return next.stage === null ? next.module.title : `${next.stage.stage.id} · ${next.module.title}`;
}

/** The next lesson or problem, as a card with the way to open it. */
function NextCard({ next }: { readonly next: CourseNext }) {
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
      <ScreenLink to={itemPath(item)} className="ln-btn ln-btn-pri">
        {t(item.kind === "lesson" ? C.readLesson : C.solveProblem)}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </section>
  );
}

/** One row: an item's standing, kind, link, level and minutes. */
function ItemRow({ item, className = "" }: { readonly item: TrackItem; readonly className?: string }) {
  const { t } = useLearn();
  return (
    <>
      <Standing item={item} />{" "}
      <span className={`lc-kind ${item.kind === "lesson" ? "lc-k-lesson" : "lc-k-problem"}`}>{t(item.kind === "lesson" ? C.lesson : C.problem)}</span>{" "}
      <ScreenLink to={itemPath(item)} className={`lc-link ln-grow ${className}`.trim()}>
        {item.title}
      </ScreenLink>
      {item.difficulty === null ? null : <span className={`lc-lvl lc-lv-${item.difficulty}`}>{t(LEVEL_WORD[item.difficulty])}</span>}
      <span className="lc-min ln-faint">{fill(t(C.minutes), { n: item.estMinutes })}</span>
    </>
  );
}

/** A chapter: its lesson, and its problems behind a toggle (open to begin with where the next thing to do is). */
function ChapterRow({ chapter, open: startOpen }: { readonly chapter: Chapter; readonly open: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const problemsDone = chapter.problems.filter(isDone).length;
  const name = chapter.lesson?.title ?? chapter.problems[0]?.title ?? "";
  return (
    <li className={`lc-ch${chapter.total > 0 && chapter.done === chapter.total ? " lc-is-done" : ""}`}>
      <div className="lc-row">
        {chapter.lesson === null ? <span className="lc-kind lc-k-problem lc-only">{t(C.practice)}</span> : <ItemRow item={chapter.lesson} />}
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
              <ItemRow item={item} />
            </li>
          ))}
        </ul>
      ) : null}
    </li>
  );
}

function ModuleBlock({ module, next }: { readonly module: CourseModule; readonly next: CourseNext | null }) {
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
          <ChapterRow key={chapter.lesson?.slug ?? `p${i}`} chapter={chapter} open={next?.chapter === chapter} />
        ))}
      </ol>
    </section>
  );
}

/** A stage: its heading with progress, and (open) its modules; a stage with nothing yet says it is coming. */
function StageBlock({ stage, next, open: startOpen }: { readonly stage: CourseStage; readonly next: CourseNext | null; readonly open: boolean }) {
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
      {soon ? (
        <p className="lc-stage-note ln-faint">{t(C.soonBody)}</p>
      ) : (
        <Meter className="lc-meter lc-stage-meter" label={fill(t(C.partProgress), { title: `${stage.stage.id} ${title}`, done: stage.done, total: stage.total })} value={stage.done} max={Math.max(1, stage.total)} size="thin" tone={complete ? "tick" : "pen"} />
      )}
      {open && !soon ? (
        <div className="lc-stage-body" id={`${id}-b`}>
          {stage.state === "partial" ? <p className="lc-stage-note ln-faint">{fill(t(C.partial), { n: stage.chapters, m: stage.stage.chapters.length })}</p> : null}
          {stage.modules.map((module, i) => (
            <ModuleBlock key={`${i}-${module.title}`} module={module} next={next} />
          ))}
        </div>
      ) : null}
    </li>
  );
}

/* ---------------- the Course screen ---------------- */

export function Course() {
  const { t } = useLearn();
  const read = useCourse();
  if (read.state !== "ready") return <Before read={read} title={t(COURSE_SCREEN.title)} />;
  return <CoursePage view={read.view} />;
}

function CoursePage({ view }: { readonly view: TrackView | null }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const course = courseOf(view);
  // The stage at hand is open to begin with: the next thing's, else the last with anything in it.
  const current = course.next?.stage ?? [...course.stages].reverse().find((s) => s.state !== "soon") ?? null;
  return (
    <div className="ln-stack lc-page">
      {online ? null : <Offline />}
      <header className="lc-head">
        <div className="lc-head-text">
          <p className="ln-eyebrow">{t(C.eyebrow)}</p>
          <h1 className="ln-page-h1">{view?.title ?? t(COURSE_SCREEN.title)}</h1>
          <p className="lc-sub">{fill(t(C.sub), { stages: LAUNCH_STAGES.length, lessons: course.lessons, problems: course.problems })}</p>
          {view === null || view.description.trim() === "" ? null : (
            <div className="ln-md lc-desc">
              <Markdown source={view.description} />
            </div>
          )}
        </div>
        <Ring label={t(C.courseProgress)} value={course.done} max={Math.max(1, course.total)} valueText={fill(t(C.progress), { done: course.done, items: course.total })} size={96} stroke={9} tone={course.total > 0 && course.done === course.total ? "tick" : "pen"}>
          <span className="lc-ring-in">
            <b>{course.done}</b>
            <span className="ln-faint">/ {course.total}</span>
          </span>
        </Ring>
      </header>

      {signedIn ? null : <SignedOutLine next="course" />}

      {course.total === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(C.emptyBody)} headingLevel={2} />
      ) : course.next === null ? (
        <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
      ) : (
        <NextCard next={course.next} />
      )}

      <section aria-label={t(C.stages)}>
        <ol className="lc-stages">
          {course.stages.map((stage) => (
            <StageBlock key={stage.stage.id} stage={stage} next={course.next} open={stage === current} />
          ))}
        </ol>
      </section>

      {course.other.length === 0 ? null : (
        <section className="lc-other" aria-labelledby="lc-other-h">
          <h2 className="ln-h3" id="lc-other-h">
            {t(C.more)}
          </h2>
          {course.other.map((module, i) => (
            <ModuleBlock key={`${i}-${module.title}`} module={module} next={course.next} />
          ))}
        </section>
      )}
    </div>
  );
}

/* ---------------- Aaj in launch mode ---------------- */

export function LaunchToday() {
  const { t } = useLearn();
  const read = useCourse();
  if (read.state !== "ready") return <Before read={read} title={t(screenById("aaj")!.title)} />;
  return <Today view={read.view} />;
}

function Today({ view }: { readonly view: TrackView | null }) {
  const { t, lang } = useLearn();
  const { signedIn } = useLearnData();
  const me = useMe();
  const online = useOnline();
  const course = courseOf(view);
  const next = course.next;
  // The stage and module at hand: the next thing's, else the last stage with anything in it.
  const stage = next?.stage ?? [...course.stages].reverse().find((s) => s.state !== "soon") ?? null;
  const module = next?.module ?? stage?.modules.at(-1) ?? null;
  const name = me.data?.name.split(" ")[0] ?? null;
  const today = istDay(new Date().toISOString());
  const started = course.done > 0;
  return (
    <div className="ln-stack lc-today">
      {online ? null : <Offline />}
      <div className="ln-aaj-head">
        <div className="ln-grow">
          <p className="ln-eyebrow">
            <span className="ln-dated">{longDay(today, lang)}</span>
          </p>
          <h1 className="ln-aaj-h1">
            {signedIn && name !== null ? fill(t(greeting(new Date().getHours())), { name }) : t(screenById("aaj")!.title)}
            {signedIn && course.total > 0 ? (
              <>
                {" "}
                <span className="ln-aaj-sub">{fill(t(C.soFar), { done: course.done, items: course.total })}</span>
              </>
            ) : null}
          </h1>
        </div>
      </div>

      {signedIn ? null : <SignedOutLine next="aaj" />}

      {course.total === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(C.emptyBody)} headingLevel={2} />
      ) : next === null ? (
        <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
      ) : (
        <section className="ln-now" aria-labelledby="lc-now-title">
          <div className="ln-now-top">
            <span className="ln-eyebrow">{fill(t(started ? C.where : C.startHere), { where: whereOf(next) })}</span>
            <span className="ln-faint">{fill(t(C.minutes), { n: next.item.estMinutes })}</span>
          </div>
          <div className="ln-now-main">
            <div className="ln-grow">
              <h2 className="ln-now-title" id="lc-now-title">
                {next.item.title}
              </h2>
              <p className="ln-now-why">
                <span>
                  {t(next.item.kind === "lesson" ? C.lesson : C.problem)}
                  {next.item.difficulty === null ? "" : ` · ${t(LEVEL_WORD[next.item.difficulty])}`}
                </span>
              </p>
            </div>
            <div className="ln-now-act">
              <ScreenLink to={itemPath(next.item)} className="ln-btn ln-btn-pri ln-btn-lg">
                <ArrowRight aria-hidden="true" />
                {t(next.item.status === "attempted" || started ? C.resume : C.start)}
              </ScreenLink>
            </div>
          </div>
          <Meter label={fill(t(C.partProgress), { title: next.module.title, done: next.module.done, total: next.module.total })} value={next.module.done} max={Math.max(1, next.module.total)} tone="pen" size="thin" />
        </section>
      )}

      {module === null ? null : <ChaptersCard module={module} next={next} />}

      <section className="ln-card" aria-labelledby="lc-your-course">
        <div className="ln-card-h">
          <h2 className="ln-h3" id="lc-your-course">
            {t(C.yourCourse)}
          </h2>
          <span className="ln-faint">{fill(t(C.progress), { done: course.done, items: course.total })}</span>
        </div>
        <ol className="lc-strip">
          {course.stages.map((s) => (
            <li key={s.stage.id} className={`lc-strip-row${s === stage ? " lc-here" : ""}`}>
              <span className="lc-stage-id">{s.stage.id}</span>{" "}
              <span className="ln-grow lc-strip-title">{t(s.stage.title)}</span>{" "}
              {s.state === "soon" ? (
                <span className="ln-badge">{t(C.soon)}</span>
              ) : (
                <>
                  <Meter className="lc-strip-meter" label={fill(t(C.partProgress), { title: `${s.stage.id} ${t(s.stage.title)}`, done: s.done, total: s.total })} value={s.done} max={Math.max(1, s.total)} size="thin" tone={s.total > 0 && s.done === s.total ? "tick" : "pen"} />
                  <span className="lc-num ln-faint">
                    {s.done} / {s.total}
                  </span>
                </>
              )}
            </li>
          ))}
        </ol>
        <div className="ln-card-f">
          <span className="ln-grow" />
          <ScreenLink to="course" className="ln-btn ln-btn-ghost">
            {t(C.openCourse)}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
      </section>
    </div>
  );
}

/** The chapters of the module at hand, each with its lesson's standing and how many of its problems are done. */
function ChaptersCard({ module, next }: { readonly module: CourseModule; readonly next: CourseNext | null }): ReactNode {
  const { t } = useLearn();
  return (
    <section className="ln-card" aria-labelledby="lc-chapters-h">
      <div className="ln-card-h">
        <h2 className="ln-h3" id="lc-chapters-h">
          {fill(t(C.chaptersOf), { module: module.title })}
        </h2>
        <span className="ln-faint">{fill(t(C.progress), { done: module.done, items: module.total })}</span>
      </div>
      <ol className="lc-today-chapters">
        {module.chapters.map((chapter, i) => {
          const first = chapter.lesson ?? chapter.problems[0]!;
          const problemsDone = chapter.problems.filter(isDone).length;
          return (
            <li key={`${i}-${first.slug}`} className={`lc-row${chapter.total > 0 && chapter.done === chapter.total ? " lc-is-done" : ""}${next?.chapter === chapter ? " lc-here" : ""}`}>
              <Standing item={chapter.lesson ?? { status: chapter.done === chapter.total ? "done" : chapter.done > 0 ? "attempted" : null, locked: false }} />
              <ScreenLink to={itemPath(first)} className="lc-link ln-grow">
                {first.title}
              </ScreenLink>
              {chapter.problems.length === 0 ? null : <span className="lc-num ln-faint">{fill(t(C.chapterProblems), { done: problemsDone, n: chapter.problems.length })}</span>}
            </li>
          );
        })}
      </ol>
    </section>
  );
}
