import { useEffect, useId, useState, type ReactNode } from "react";
import { LogoMark } from "@parikshaa/brand/react";
import { Empty, Meter, Ring } from "@parikshaa/brand/kit";
import type { Difficulty, TrackItem, TrackView } from "../practice/client.ts";
import { greeting, istDay, longDay } from "./Aaj.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import {
  courseById,
  courseOf,
  DEFAULT_COURSE,
  itemPath,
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
import { Failed, isNotFound, Loading, Offline, useLearnData, useMe, useOnline, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { ArrowRight, BookOpen, CodeXml, icon } from "./icons.tsx";
import { LAUNCH_TRACK } from "./launch.ts";
import { COURSE_SCREEN, screenById, type Tri } from "./screens.ts";
import { A, D, fill, T } from "./text.ts";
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
 * - `LaunchToday` is Aaj in launch mode, on the course this device follows:
 *   where the learner is, the next lesson or problem, the chapters of the
 *   module at hand and every stage's progress.
 *
 * Open to anyone: signed out, they show the courses without the learner's
 * standing. Progress is the items' own, so a chapter done in one course is
 * done in every course that has it. Module, lesson and problem titles come in
 * the learner's reading language (tracker row 142q; data.tsx); the stages'
 * names are Learn's own words (English).
 */

export const C = {
  eyebrow: ["Course", "Course", "कोर्स"],
  counts: [
    "{stages} stages · {lessons} lessons and {problems} problems so far; more come stage by stage.",
    "{stages} stage · abhi {lessons} lessons aur {problems} problems; baaki stage-dar-stage aayenge.",
    "{stages} चरण · अभी {lessons} पाठ और {problems} प्रश्न; बाकी चरण-दर-चरण आएँगे।",
  ],
  progress: ["{done} of {items} done", "{items} me se {done} ho gaye", "{items} में से {done} पूरे"],
  courseProgress: ["Course progress", "Course ki pragati", "कोर्स की प्रगति"],
  partProgress: ["{title}: {done} of {total} done", "{title}: {total} me se {done}", "{title}: {total} में से {done}"],
  stages: ["Stages", "Stages", "चरण"],
  stage: ["Stage {id}", "Stage {id}", "चरण {id}"],
  soon: ["Coming soon", "Jald aa raha", "जल्द आ रहा"],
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
  noCourseTitle: ["No course at this address", "Is pate par koi course nahi", "इस पते पर कोई कोर्स नहीं"],
  noCourseBody: ["Every course is on the Courses page.", "Har course Courses page par hai.", "हर कोर्स कोर्स पेज पर है।"],
  seeCourses: ["See every course", "Saare courses dekho", "सारे कोर्स देखें"],
  // Aaj in launch mode
  where: ["Continue · {where}", "Jaari rakho · {where}", "जारी रखें · {where}"],
  startHere: ["Start here · {where}", "Yahan se shuru karo · {where}", "यहाँ से शुरू करें · {where}"],
  start: ["Start", "Shuru karo", "शुरू करें"],
  resume: ["Continue", "Jaari rakho", "जारी रखें"],
  soFar: ["{done} of {items} done so far.", "Ab tak {items} me se {done} ho gaye.", "अब तक {items} में से {done} पूरे।"],
  yourCourseIs: ["Your course: {course}", "Aapka course: {course}", "आपका कोर्स: {course}"],
  change: ["Change course", "Course badlo", "कोर्स बदलें"],
  openCourse: ["Open the whole course", "Poora course kholo", "पूरा कोर्स खोलें"],
  chaptersOf: ["Chapters in {module}", "{module} ke chapters", "{module} के अध्याय"],
  chapterProblems: ["{done} of {n} problems", "{n} me se {done} problems", "{n} में से {done} प्रश्न"],
} as const satisfies Record<string, Tri>;

/** The Courses page's words. */
export const CS = {
  eyebrow: ["Courses", "Courses", "कोर्स"],
  title: ["Learn anything you'll be asked.", "Jo bhi poocha jaayega, seekho.", "जो भी पूछा जाएगा, सीखो।"],
  sub: [
    "Every course is part of one path, in the language you choose. A chapter you finish counts in every course that has it.",
    "Har course ek hi raaste ka hissa hai, aapki chuni bhasha me. Jo chapter poora karo, wo har us course me gina jaata hai jisme wo hai.",
    "हर कोर्स एक ही रास्ते का हिस्सा है, आपकी चुनी भाषा में। जो अध्याय पूरा करें, वह हर उस कोर्स में गिना जाता है जिसमें वह है।",
  ],
  signedOut: [
    "You are not signed in, so the courses show without your progress.",
    "Aap sign in nahi hain, isliye courses aapki pragati ke bina dikh rahe hain.",
    "आप साइन इन नहीं हैं, इसलिए कोर्स आपकी प्रगति के बिना दिख रहे हैं।",
  ],
  filter: ["Show courses", "Courses dikhao", "कोर्स दिखाएँ"],
  all: ["All", "Sab", "सभी"],
  meta: ["{lessons} lessons · {problems} problems", "{lessons} lessons · {problems} problems", "{lessons} पाठ · {problems} प्रश्न"],
  range: ["Stages {from}–{to}", "Stage {from}–{to}", "चरण {from}–{to}"],
  partial: ["{n} of {m} stages here so far", "{m} me se {n} stage abhi aaye", "{m} में से {n} चरण अभी आए"],
  start: ["Start", "Shuru karo", "शुरू करें"],
  emptyTitle: ["Courses are on their way", "Courses raaste me hain", "कोर्स रास्ते में हैं"],
  emptyBody: ["Each course shows here as soon as its first chapters are published.", "Har course apne pehle chapters publish hote hi yahan dikhega.", "हर कोर्स अपने पहले अध्याय प्रकाशित होते ही यहाँ दिखेगा।"],
  none: ["No course here for this filter yet.", "Is filter me abhi koi course nahi.", "इस फ़िल्टर में अभी कोई कोर्स नहीं।"],
  showAll: ["Show all", "Sab dikhao", "सब दिखाएँ"],
} as const satisfies Record<string, Tri>;

const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };
const COURSES_SCREEN = screenById("courses")!;

const isDone = (item: TrackItem) => item.status === "done";

/* ---------------- reading it ---------------- */

type Read =
  | { readonly state: "waiting" }
  | { readonly state: "loading" }
  | { readonly state: "gone" }
  | { readonly state: "failed"; readonly error: unknown; readonly retry: () => void; readonly retrying: boolean }
  | { readonly state: "ready"; readonly view: TrackView | null };

/** The launch track, or null when the site has none yet (the API's 404 for the track, on a site that is there). */
function useCourse(): Read {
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
function Before({ read, title }: { readonly read: Exclude<Read, { state: "ready" }>; readonly title: string }) {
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

/** Signed out: the page shows without the learner's progress (`text`: a course's words by default), and the way to sign in that comes back to `next`. */
function SignedOutLine({ next, text = C.signedOut }: { readonly next: string; readonly text?: Tri }) {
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
function whereOf(next: CourseNext): string {
  return next.stage === null ? next.module.title : `${next.stage.stage.id} · ${next.module.title}`;
}

/** The next lesson or problem, as a card with the way to open it. */
function NextCard({ next, at }: { readonly next: CourseNext; readonly at: string }) {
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
function ItemRow({ item, at }: { readonly item: TrackItem; readonly at: string }) {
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

/* ---------------- Aaj in launch mode ---------------- */

export function LaunchToday() {
  const { t, site } = useLearn();
  const read = useCourse();
  if (read.state !== "ready") return <Before read={read} title={t(screenById("aaj")!.title)} />;
  // The course this device follows: the one last opened here if it is live, else the default, else the first live one.
  const live = liveCourses(read.view);
  const course = pickCourse(rememberedCourse(deviceStore(), site), live.map((l) => l.course)) ?? courseById(DEFAULT_COURSE)!;
  return <Today course={course} laid={live.find((l) => l.course === course)?.view ?? courseOf(read.view, course)} />;
}

function Today({ course, laid }: { readonly course: CourseDef; readonly laid: ReturnType<typeof courseOf> }) {
  const { t, lang } = useLearn();
  const { signedIn } = useLearnData();
  const me = useMe();
  const online = useOnline();
  const next = laid.next;
  // The stage and module at hand: the next thing's, else the last stage with anything in it.
  const stage = next?.stage ?? [...laid.stages].reverse().find((s) => s.state !== "soon") ?? null;
  const module = next?.module ?? stage?.modules.at(-1) ?? null;
  const name = me.data?.name.split(" ")[0] ?? null;
  const today = istDay(new Date().toISOString());
  const started = laid.done > 0;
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
            {signedIn && laid.total > 0 ? (
              <>
                {" "}
                <span className="ln-aaj-sub">{fill(t(C.soFar), { done: laid.done, items: laid.total })}</span>
              </>
            ) : null}
          </h1>
        </div>
      </div>

      {signedIn ? null : <SignedOutLine next="aaj" />}

      {laid.total === 0 ? (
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
              <ScreenLink to={itemPath(next.item, course.id)} className="ln-btn ln-btn-pri ln-btn-lg">
                <ArrowRight aria-hidden="true" />
                {t(next.item.status === "attempted" || started ? C.resume : C.start)}
              </ScreenLink>
            </div>
          </div>
          <Meter label={fill(t(C.partProgress), { title: next.module.title, done: next.module.done, total: next.module.total })} value={next.module.done} max={Math.max(1, next.module.total)} tone="pen" size="thin" />
        </section>
      )}

      {module === null ? null : <ChaptersCard module={module} next={next} at={course.id} />}

      <section className="ln-card" aria-labelledby="lc-your-course">
        <div className="ln-card-h">
          <h2 className="ln-h3" id="lc-your-course">
            {fill(t(C.yourCourseIs), { course: t(course.title) })}
          </h2>
          <span className="ln-faint">{fill(t(C.progress), { done: laid.done, items: laid.total })}</span>
        </div>
        <ol className="lc-strip">
          {laid.stages.map((s) => (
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
          <ScreenLink to="courses" className="ln-btn ln-btn-ghost">
            {t(C.change)}
          </ScreenLink>
          <span className="ln-grow" />
          <ScreenLink to={`course/${course.id}`} className="ln-btn ln-btn-ghost">
            {t(C.openCourse)}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
      </section>
    </div>
  );
}

/** The chapters of the module at hand, each with its lesson's standing and how many of its problems are done. */
function ChaptersCard({ module, next, at }: { readonly module: CourseModule; readonly next: CourseNext | null; readonly at: string }): ReactNode {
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
              <ScreenLink to={itemPath(first, at)} className="lc-link ln-grow">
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
