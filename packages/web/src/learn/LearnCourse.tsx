import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import { Empty, Meter, Ring } from "@parikshaa/brand/kit";
import type { CatalogFaq, CourseCard, CourseDetail } from "@parikshaa/core/browser";
import type { TrackItem, TrackView } from "../practice/client.ts";
import { CardGrid, CatalogSection } from "./catalog-cards.tsx";
import { lineOf, lookOf, partsOf } from "./catalog-look.ts";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { ChapterArt, chapterTone } from "./chapter-art.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Before, C, ChevronRight, CountsLine, followedCard, isDone, LEVEL_WORD, NextCard, Numbers, SignedOutLine, Standing, type Read } from "./course-parts.tsx";
import { chapterPath, courseOf, isCodeProblem, isQuiz, itemPath, lastStage, rememberCourse, rememberedCourse, type Chapter, type CourseDef, type CourseModule, type CourseStage, type CourseView } from "./courses.ts";
import { isNotFound, Offline, useCounts, useLearnData, useOnline, useSettings, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { ArrowRight } from "./icons.tsx";
import { optional } from "./optional.ts";
import { PageHead } from "./page-head.tsx";
import { COURSE_SCREEN, screenById, type Tone, type Tri } from "./screens.ts";
import { TextLangSwitch } from "./TextLang.tsx";
import { langOf } from "./text-lang.ts";
import { fill, T } from "./text.ts";
import "./learn-course.css";

/**
 * Learn's courses, from the site's catalog (TP1 L2a; `GET /practice/<site>/catalog…`, catalog.ts): every course is a
 * view of a track through what the practice site's API already gives (`GET /tracks/<track>`: modules in order, each
 * lesson and problem with the learner's standing and its languages), laid out in the stages its catalog sections plan.
 *
 * - `Courses` is the Courses page (`/practice/<site>/courses`), the courses' half of the approved mock's Study Plans:
 *   the real counts under its title, the courses with something published by part, each a card with our 3D drawing and
 *   its size (counted by the API), and chips to show one code language or kind.
 * - `Course` is a course's page (`/practice/<site>/course/<course>`, the mock's `dsa-cpp` and `cpp`): its modules on
 *   the left, by stage, each with a ring; on the right the next thing to do and one module, its chapters as cards with
 *   a drawing, then its problems. Its About and questions, when the staff wrote them, stand below. `/course` goes on to
 *   the course Aaj follows: the one this device last opened while it has something published, else the catalog's default.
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
  title: ["Courses"],
  sub: ["Start with a language, go on to DSA, then compete. A chapter you finish counts in every course that has it."],
  signedOut: ["You are not signed in, so the courses show without your progress."],
  filter: ["Show courses"],
  all: ["All"],
  emptyTitle: ["Courses are on their way"],
  emptyBody: ["Each course shows here as soon as its first chapters are published."],
  none: ["No course here for this filter yet."],
  showAll: ["Show all"],
  about: ["About this course"],
  faq: ["Questions"],
  // A course's page
  modules: ["Modules"],
  moduleOf: ["Module {n} of {m}"],
  moduleN: ["module"],
  moduleMany: ["modules"],
  lessonN: ["lesson"],
  lessonMany: ["lessons"],
  problemN: ["problem"],
  problemMany: ["problems"],
  doneN: ["done"],
  chapterOne: ["{n} chapter"],
  chapterMany: ["{n} chapters"],
  problemsLine: ["{n}, easy to hard. Each one runs on our judge."],
  chaptersLine: ["Read the chapter, then solve its problems from easy to hard."],
  problemsOf: ["Problems"],
  practiceFirst: ["Practice"],
  colState: ["Status"],
  colProblem: ["Problem"],
  colTime: ["Time"],
  colLevel: ["Difficulty"],
  nextModule: ["Next module"],
} as const satisfies Record<string, Tri>;

/** The chips' names: the catalog's groups Learn knows, and the code languages. Any other group shows as the staff named it. */
const GROUP_NAMES: Readonly<Record<string, Tri>> = { track: ["Full track"], lang: ["Language basics"], dsa: ["DSA"], cp: ["CP"], sql: ["SQL"], maths: ["Maths"], data: ["Data with Python"], systems: ["Systems"], sheet: ["Sheets"] };
const CODE_NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

const COURSES_SCREEN = screenById("courses")!;

/* ---------------- a course's parts ---------------- */

/** "1 problem", "1,426 problems" of a module or a chapter. */
const howMany = (n: number, one: Tri, many: Tri, t: (tri: Tri) => string) => fill(t(n === 1 ? one : many), { n: n.toLocaleString("en-IN") });

/** A title's own name and what follows its colon ("Two pointers: O(n) with two fingers"). */
function twoParts(title: string): readonly [string, string] {
  const at = title.indexOf(": ");
  return at < 0 ? [title, ""] : [title.slice(0, at), title.slice(at + 2)];
}

const chapterItem = (chapter: Chapter) => chapter.lesson ?? chapter.toCome;

/** A chapter as a card: its drawing, its name, and its lesson's standing. The card opens the lesson, or what it will teach until it is published. */
function ChapterCard({ chapter, names, at, tone, course, track }: { readonly chapter: Chapter; readonly names: readonly string[]; readonly at: number; readonly tone: Tone; readonly course: string; readonly track: string }) {
  const { t } = useLearn();
  const item = chapterItem(chapter)!;
  const [name, rest] = twoParts(item.title);
  const problems = chapter.problems.filter(isCodeProblem);
  const done = problems.filter(isDone).length;
  return (
    <ScreenLink to={chapter.lesson === null ? chapterPath(item.slug, course, track) : itemPath(chapter.lesson, course, track)} className="lcp-card">
      <ChapterArt names={names} at={at} tone={tone} />
      <span className="lcp-card-b">
        <h3>
          {name}
          {rest === "" ? null : <span className="ln-sr">:</span>}
        </h3>{" "}
        {rest === "" ? null : <span className="lcp-card-line">{rest}</span>}{" "}
        <span className="lcp-card-foot">
          {chapter.lesson === null ? <span className="lc-tag-soon">{t(C.lessonSoon)}</span> : <Standing item={chapter.lesson} />}{" "}
          {chapter.lesson === null ? null : <span>{fill(t(C.minutes), { n: chapter.lesson.estMinutes })}</span>}{" "}
          {problems.length === 0 ? null : <span>{done === 0 ? howMany(problems.length, C.problemN, C.problemsN, t) : fill(t(C.chapterProblems), { done, n: problems.length })}</span>}
        </span>
      </span>
    </ScreenLink>
  );
}

/** Problems as the mock's table: standing, name, time and level. A row opens the problem in the course. */
function ProblemTable({ items, name, course, track }: { readonly items: readonly TrackItem[]; readonly name: string; readonly course: string; readonly track: string }) {
  const { t } = useLearn();
  return (
    <table className="lcp-table" aria-label={name}>
      <thead>
        <tr>
          <th scope="col">
            <span className="ln-sr">{t(CS.colState)}</span>
          </th>
          <th scope="col">{t(CS.colProblem)}</th>
          <th scope="col" className="lcp-wide">
            {t(CS.colTime)}
          </th>
          <th scope="col">{t(CS.colLevel)}</th>
        </tr>
      </thead>
      <tbody>
        {items.map((item, i) => (
          <tr key={item.slug}>
            <td>
              <Standing item={item} />
            </td>
            <td>
              <ScreenLink to={itemPath(item, course, track)} className="lcp-link">
                <span aria-hidden="true">{i + 1}. </span>
                {item.title}
              </ScreenLink>
              {isQuiz(item) ? <span className="lcp-quiz">{t(C.quizOne)}</span> : null}
            </td>
            <td className="lcp-wide">{fill(t(C.minutes), { n: item.estMinutes })}</td>
            <td>{item.difficulty === null ? null : <span className={`lc-lvl lc-lv-${item.difficulty}`}>{t(LEVEL_WORD[item.difficulty])}</span>}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A chapter's problems under its name, behind a toggle. */
function ChapterProblems({ chapter, open: startOpen, course, track }: { readonly chapter: Chapter; readonly open: boolean; readonly course: string; readonly track: string }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(startOpen);
  const problems = chapter.problems.filter(isCodeProblem);
  const name = twoParts(chapterItem(chapter)?.title ?? t(CS.practiceFirst))[0];
  return (
    <li className="lcp-of">
      <button type="button" className="lcp-of-btn" aria-expanded={open} aria-controls={id} onClick={() => setOpen((was) => !was)}>
        <ChevronRight aria-hidden="true" className="lc-chev" />
        <span className="ln-grow">{name}</span>{" "}
        <span className="lcp-count">{problems.length === 0 ? t(C.quizMany) : fill(t(C.chapterProblems), { done: problems.filter(isDone).length, n: problems.length })}</span>
      </button>
      <div id={id} hidden={!open}>
        {open ? <ProblemTable items={chapter.problems} name={`${t(CS.problemsOf)}: ${name}`} course={course} track={track} /> : null}
      </div>
    </li>
  );
}

/** A module's place in its course: its stage (none in a course of a track of its own, or past the stages), and its key. */
interface Placed {
  readonly module: CourseModule;
  readonly stage: CourseStage | null;
  readonly key: string;
}

/** A module's key: its first chapter, which stays put when its title turns to the other reading language (tracker row 142q). */
const moduleKey = (module: CourseModule, i: number): string => `${i}-${module.chapters[0]?.lesson?.slug ?? module.chapters[0]?.toCome?.slug ?? module.chapters[0]?.problems[0]?.slug ?? ""}`;

const placedOf = (laid: CourseView): readonly Placed[] =>
  [...laid.stages.flatMap((stage) => stage.modules.map((module) => ({ module, stage }))), ...laid.other.map((module) => ({ module, stage: null }))].map((p, i) => ({ ...p, key: moduleKey(p.module, i) }));

const chaptersOf = (module: CourseModule) => module.chapters.filter((c) => chapterItem(c) !== null);
const problemsOf = (module: CourseModule) => module.chapters.flatMap((c) => c.problems);

/** The modules on the left, by stage, each with its ring; a stage with nothing at all yet says it is coming. On a phone they stand in a row. */
function ModuleList({ laid, modules, at, onPick, lang }: { readonly laid: CourseView; readonly modules: readonly Placed[]; readonly at: number; readonly onPick: (at: number) => void; readonly lang: string }) {
  const { t } = useLearn();
  const button = ({ module, key }: Placed, i: number) => {
    const chapters = chaptersOf(module).length;
    const problems = problemsOf(module).filter(isCodeProblem).length;
    return (
      <li key={key}>
        <button type="button" className="lcp-mod" aria-current={i === at ? "true" : undefined} onClick={() => onPick(i)}>
          <span aria-hidden="true">
            <Ring label="" value={module.done} max={Math.max(1, module.total)} size={22} stroke={4} tone={module.total > 0 && module.done === module.total ? "tick" : "pen"} />
          </span>
          <span className="lcp-mod-t">
            {module.title}{" "}
            <small>
              {chapters > 0 ? howMany(chapters, CS.chapterOne, CS.chapterMany, t) : howMany(problems, C.problemN, C.problemsN, t)}
              {module.done === 0 ? null : ` · ${fill(t(C.progress), { done: module.done, items: module.total })}`}
            </small>
          </span>
        </button>
      </li>
    );
  };
  const group = (key: string, head: ReactNode, own: (p: Placed) => boolean) => {
    const rows = modules.flatMap((p, i) => (own(p) ? [button(p, i)] : []));
    return (
      <li key={key} className="lcp-stage">
        {head}
        {rows.length === 0 ? null : <ul>{rows}</ul>}
      </li>
    );
  };
  const scroller = useRef<HTMLElement>(null);
  // On a phone the row starts at the module on show, not at the first.
  useEffect(() => {
    const row = scroller.current;
    const on = row?.querySelector<HTMLElement>('[aria-current="true"]');
    if (row === null || on === null || on === undefined) return;
    if (row.scrollWidth > row.clientWidth) row.scrollLeft = on.offsetLeft - 16;
    else if (row.scrollHeight > row.clientHeight) row.scrollTop = on.offsetTop - 80;
  }, [at]);
  return (
    <nav className="lcp-side" aria-label={t(laid.stages.length === 0 ? C.moduleList : C.stages)} ref={scroller} tabIndex={-1}>
      <h2 className="lcp-side-h">{t(CS.modules)}</h2>
      <ol>
        {laid.stages.map((stage, i) =>
          group(
            `${i}-${stage.stage.id}`,
            <h3 className="lcp-stage-h">
              <span className="lcp-stage-id">{stage.stage.id}</span>{" "}
              <span data-content lang={lang}>
                {twoParts(t(stage.stage.title))[0]}
              </span>{" "}
              {stage.state === "soon" ? <span className="lc-tag-soon">{t(C.soon)}</span> : null}
            </h3>,
            (p) => p.stage === stage,
          ),
        )}
        {laid.other.length === 0 ? null : group("other", laid.stages.length === 0 ? null : <h3 className="lcp-stage-h">{t(C.more)}</h3>, (p) => p.stage === null)}
      </ol>
    </nav>
  );
}

/** The stage's timed tests, under its modules (P44): their own chunk, asked for only while the site has them on. */
const StageTestRows = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestRows })));

/** One module: where it is, its chapters as cards, its problems, its stage's tests, and the way to the next module. */
function ModuleView({ modules, at, laid, course, lang, onPick }: { readonly modules: readonly Placed[]; readonly at: number; readonly laid: CourseView; readonly course: CourseDef; readonly lang: string; readonly onPick: (at: number) => void }) {
  const { t } = useLearn();
  const id = useId();
  const tests = useSettings().features.stageTests;
  const { module, stage } = modules[at]!;
  const chapters = chaptersOf(module);
  const problems = problemsOf(module);
  const names = chapters.map((c) => chapterItem(c)!.slug);
  const withProblems = module.chapters.filter((c) => c.problems.length > 0);
  const complete = module.total > 0 && module.done === module.total;
  // Open to begin with: the chapter of the next thing to do, else the first.
  const opened = withProblems.find((c) => c === laid.next?.chapter) ?? withProblems[0];
  const code = problems.filter(isCodeProblem).length;
  // No lesson of the stage yet, but what its chapters will teach (and perhaps their problems).
  const outlined = stage !== null && stage.chapters === 0 && stage.modules.some((m) => m.chapters.some((c) => c.toCome !== null));
  const note = stage?.state !== "partial" ? null : outlined ? t(stage.total === 0 ? C.outlined : C.outlinedPractice) : fill(t(C.partial), { n: stage.chapters, m: stage.planned });
  const words = (
    <>
      <p className="lcp-where">
        {fill(t(CS.moduleOf), { n: at + 1, m: modules.length })}
        {stage === null ? null : (
          <>
            {" · "}
            {stage.stage.id}{" "}
            <span data-content lang={lang}>
              {twoParts(t(stage.stage.title))[0]}
            </span>
          </>
        )}
      </p>
      <h2 className="lcp-h" id={id}>
        {module.title}
      </h2>
      <p className="lcp-line">{chapters.length > 0 ? t(CS.chaptersLine) : fill(t(CS.problemsLine), { n: howMany(code, C.problemN, C.problemsN, t) })}</p>
      {module.done === 0 ? null : (
        <div className="lcp-prog">
          <Meter label={fill(t(C.partProgress), { title: module.title, done: module.done, total: module.total })} value={module.done} max={module.total} tone={complete ? "tick" : "pen"} />
          <span aria-hidden="true">{fill(t(C.progress), { done: module.done, items: module.total })}</span>
        </div>
      )}
      {note === null ? null : <p className="lcp-note">{note}</p>}
    </>
  );
  return (
    <section className="lcp-view" aria-labelledby={id}>
      {chapters.length > 0 ? (
        <header>{words}</header>
      ) : (
        // A module of problems alone (a language's track): the mock's banner, with the module's own drawing.
        <header className={`lcp-banner ln-tone ln-t-${chapterTone(at, 0)}`}>
          <div>{words}</div>
          <ChapterArt names={[module.title]} tone={chapterTone(at, 0)} />
        </header>
      )}
      {chapters.length === 0 ? null : (
        <ul className="lcp-cards">
          {chapters.map((chapter, i) => (
            <li key={names[i]}>
              <ChapterCard chapter={chapter} names={names} at={i} tone={chapterTone(at, i)} course={course.id} track={course.track} />
            </li>
          ))}
        </ul>
      )}
      {withProblems.length === 0 ? null : chapters.length === 0 && withProblems.length === 1 ? (
        <ProblemTable items={problems} name={`${t(CS.problemsOf)}: ${module.title}`} course={course.id} track={course.track} />
      ) : (
        <>
          <h3 className="lcp-sub">{t(CS.problemsOf)}</h3>
          <ul className="lcp-ofs">
            {withProblems.map((chapter, i) => (
              <ChapterProblems key={chapterItem(chapter)?.slug ?? `p${i}`} chapter={chapter} open={chapter === opened} course={course.id} track={course.track} />
            ))}
          </ul>
        </>
      )}
      {tests && stage !== null ? (
        <Suspense fallback={null}>
          <StageTestRows track={course.track} stage={stage.stage.id} course={course.id} />
        </Suspense>
      ) : null}
      {at + 1 < modules.length ? (
        <button type="button" className="ln-btn lcp-next" onClick={() => onPick(at + 1)}>
          {t(CS.nextModule)}: {modules[at + 1]!.module.title}
          <ArrowRight aria-hidden="true" />
        </button>
      ) : null}
    </section>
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

/** This tab's own memory; where a browser has none, a choice is kept for the page only. */
const tabStore = {
  get(key: string): string | null {
    try {
      return sessionStorage.getItem(key);
    } catch {
      return null;
    }
  },
  set(key: string, value: string): void {
    try {
      sessionStorage.setItem(key, value);
    } catch {
      // Kept for this page only.
    }
  },
};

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
  return <Before read={read} title={t(COURSES_SCREEN.title)} tone="violet" picture="books" />;
}

function CoursesPage({ courses }: { readonly courses: readonly CourseCard[] }) {
  const { t, site } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const counts = useCounts();
  const [picked, setPicked] = useState<Chip>(() => tabStore.get(chipKey(site)) ?? "all");
  const live = courses.filter((c) => c.live);
  const chips = chipsOf(live);
  // A chip kept from before that has no live course now shows every course.
  const chip = chips.includes(picked) ? picked : "all";
  const setChip = (next: Chip) => {
    setPicked(next);
    tabStore.set(chipKey(site), next);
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
    <div className="lc-courses">
      {online ? null : <Offline />}
      <PageHead title={t(CS.title)} sub={t(CS.sub)} tone="violet" picture="books">
        {/* The numbers' room is kept while they are on their way, so the courses do not move when they come. */}
        {counts.isPending && counts.fetchStatus === "fetching" ? (
          <div className="lc-nums" aria-hidden="true">
            <span>
              <b>&nbsp;</b>&nbsp;
            </span>
          </div>
        ) : (
          <CountsLine counts={counts.data} />
        )}
      </PageHead>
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
            partsOf(shown).map(({ part, cards }) => (
              <CatalogSection key={part.id} title={part.title} about={part.about}>
                <CardGrid cards={cards} shape={part.id === "language" ? "tile" : "side"} />
              </CatalogSection>
            ))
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
  return <Before read={read} title={t(COURSE_SCREEN.title)} tone="violet" picture="books" />;
}

/** An address that names no course of the catalog: says so, and the way to every course. */
function NoCourse() {
  const { t } = useLearn();
  return (
    <div>
      <PageHead title={t(COURSE_SCREEN.title)} tone="violet" picture="signs" />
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
  if (read.state !== "ready") return <Before read={read} title={t(COURSE_SCREEN.title)} tone="violet" picture="books" />;
  return <CoursePage view={read.view} course={read.course} detail={read.detail} />;
}

/** Where this tab keeps the module last opened in a course, so coming back from a lesson shows the same one. */
export const moduleKeyOf = (site: string, course: string): string => `parikshaa.learn.${site}.module.${course}`;

function CoursePage({ view, course, detail }: { readonly view: TrackView | null; readonly course: CourseDef; readonly detail: CourseDetail }) {
  const { t, site } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const laid = courseOf(view, course);
  const lang = langOf(detail.textLanguage);
  const modules = placedOf(laid);
  const store = moduleKeyOf(site, course.id);
  const [picked, setPicked] = useState<string | null>(() => tabStore.get(store));
  const body = useRef<HTMLDivElement>(null);
  // The module on show: the one picked, else the next thing's, else the last stage's first with anything published.
  const find = (test: (p: Placed) => boolean) => {
    const at = modules.findIndex(test);
    return at < 0 ? null : at;
  };
  const current = lastStage(laid);
  const at = find((p) => p.key === picked) ?? find((p) => p.module === laid.next?.module) ?? find((p) => p.stage === current) ?? 0;
  const pick = (to: number) => {
    const key = modules[to]!.key;
    setPicked(key);
    tabStore.set(store, key);
    // Picked from far down a long module: the new one starts at its top.
    if ((body.current?.getBoundingClientRect().top ?? 0) < 0) body.current?.scrollIntoView({ block: "start" });
  };
  const { picture, tone } = lookOf(detail);
  const number = (n: number, one: Tri, many: Tri) => [n, t(n === 1 ? one : many)] as const;
  return (
    <div className="lc-page">
      {online ? null : <Offline />}
      <PageHead title={t(course.title)} sub={<span data-content lang={lang}>{lineOf(t(course.sub))}</span>} tone={tone} picture={picture} lang={lang} content>
        {laid.total === 0 ? null : (
          <Numbers
            of={[
              number(modules.length, CS.moduleN, CS.moduleMany),
              ...(laid.lessons === 0 ? [] : [number(laid.lessons, CS.lessonN, CS.lessonMany)]),
              ...(laid.problems === 0 ? [] : [number(laid.problems, CS.problemN, CS.problemMany)]),
              ...(laid.done === 0 ? [] : [[laid.done, t(CS.doneN)] as const]),
            ]}
          />
        )}
        <TextLangSwitch className="lc-tl" languages={detail.textLanguages} served={detail.textLanguage} />
      </PageHead>

      {signedIn ? null : <SignedOutLine next={`course/${course.id}`} />}

      <div className="lcp-body" ref={body}>
        <ModuleList laid={laid} modules={modules} at={modules.length === 0 ? -1 : at} onPick={pick} lang={lang} />
        <div className="lcp-main">
          {laid.total === 0 ? (
            <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(detail.outlined === true ? C.outlinedBody : C.emptyBody)} headingLevel={2} />
          ) : laid.next === null ? (
            <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
          ) : (
            <NextCard next={laid.next} at={course.id} track={course.track} />
          )}
          {modules.length === 0 ? null : <ModuleView key={modules[at]!.key} modules={modules} at={at} laid={laid} course={course} lang={lang} onPick={pick} />}
        </div>
      </div>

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
      <h2 className="lcp-h" id={`${id}-about`}>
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
    <div>
      <PageHead title={t(screen.title)} sub={t(screen.desc)} tone={screen.tone ?? "blue"} />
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
