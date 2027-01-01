import { Suspense, useEffect, useId, useMemo, useState } from "react";
import { Markdown } from "@parikshaa/brand/markdown";
import { Empty } from "@parikshaa/brand/kit";
import { isPlanGroup, type CatalogFaq, type CourseCard, type CourseDetail, type SheetCard } from "@parikshaa/core/browser";
import type { TrackView } from "../practice/client.ts";
import { useAddress } from "./address.ts";
import { Box } from "./box.tsx";
import { CardGrid, CatalogSection } from "./catalog-cards.tsx";
import { lineOf, lookOf, ML_PATH, mlPart, partsOf } from "./catalog-look.ts";
import { useCatalogIndex, useCourseRead } from "./catalog.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { courseGroups } from "./course-folders.ts";
import { Before, C, followedCard, SignedOutLine, type Read } from "./course-parts.tsx";
import { courseOf, itemPath, modulesOf, rememberCourse, rememberedCourse, tabStore, twoParts, type CourseDef, type CourseNext, type CourseView } from "./courses.ts";
import { isNotFound, Offline, useLearnData, useOnline, useSettings, useSite, useTrack, waitingForNetwork } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { FolderPage } from "./folder-page.tsx";
import { FolderHead, useMode } from "./folder-parts.tsx";
import { allRows, nextLesson, spotOf } from "./folders.ts";
import { ArrowRight } from "./icons.tsx";
import { optional } from "./optional.ts";
import { art, PageHead } from "./page-head.tsx";
import { Choose } from "./page-kit.tsx";
import { ScreenHead } from "./placeholder.tsx";
import { screenOn } from "./screen-on.ts";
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
 * - `Courses` is the Courses page (`/practice/<site>/courses`, docs/learn/mock-v7 `courses`): the course to go on with,
 *   the courses with something published by part, each a card with our 3D drawing, how much of it is done and its size
 *   (counted by the API), a menu to show one code language or kind, and a few study plans for after a course.
 * - `Course` is a course's page (`/practice/<site>/course/<course>`, the mock's `c-dsa-cpp`): its modules and their
 *   chapters as folders (folder-page.tsx), to read or to practise; the stage tests, and its About and questions when the
 *   staff wrote them, stand below. `/course` goes on to the course Aaj follows: the one this device last opened while it
 *   has something published, else the catalog's default.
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
  sub: ["Every chapter is a short lesson, then its problems from easy to hard."],
  signedOut: ["You are not signed in, so the courses show without your progress."],
  filter: ["Show courses"],
  all: ["All courses"],
  emptyTitle: ["Courses are on their way"],
  emptyBody: ["Each course shows here as soon as its first chapters are published."],
  about: ["About this course"],
  faq: ["Questions"],
  goOn: ["Go on with {course}"],
  begin: ["Begin where you left off"],
  after: ["After a course"],
  afterAbout: ["A shorter list to follow, with a little every day"],
  allPlans: ["All {n} plans"],
  // A course's page
  next: ["Next: {title}"],
  soonStages: ["Coming soon: {stages}"],
  part: ["Part {n} of {of} in {path}"],
  before: ["Before: {title}"],
  then: ["After: {title}"],
} as const satisfies Record<string, Tri>;

/** The chips' names: the catalog's groups Learn knows, and the code languages. Any other group shows as the staff named it. */
const GROUP_NAMES: Readonly<Record<string, Tri>> = { track: ["Full track"], lang: ["Language basics"], dsa: ["DSA"], cp: ["CP"], sql: ["SQL"], maths: ["Maths"], data: ["Data with Python"], systems: ["Systems"], ml: [ML_PATH.title], sheet: ["Sheets"] };
const CODE_NAMES: Readonly<Record<string, string>> = { c: "C", cpp: "C++", java: "Java", python: "Python", javascript: "JavaScript" };

const COURSES_SCREEN = screenById("courses")!;

/** The stage's timed tests, under its modules (P44): their own chunk, asked for only while the site has them on. */
const StageTestRows = optional(() => import("./stage-test-parts.tsx").then((m) => ({ default: m.StageTestRows })));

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

export function Courses() {
  const { t } = useLearn();
  const catalog = useCatalogIndex();
  const missing = isNotFound(catalog.query.error);
  const site = useSite(missing);
  if (catalog.index !== undefined) return <CoursesPage courses={catalog.index.courses} plans={catalog.index.sheets.filter((x) => x.live && isPlanGroup(x.group))} />;
  const read: Exclude<Read, { state: "ready" }> =
    waitingForNetwork(catalog.query) ? { state: "waiting" }
    // No site at all: said here, not by `Failed`, whose own read of the site would put this back to loading.
    : missing && isNotFound(site.error) ? { state: "gone" }
    : catalog.query.isError && !(missing && site.isPending) ? { state: "failed", error: catalog.query.error, retry: () => void catalog.query.refetch(), retrying: catalog.query.isFetching }
    : { state: "loading" };
  return <Before read={read} title={t(COURSES_SCREEN.title)} tone="green" />;
}

function CoursesPage({ courses, plans }: { readonly courses: readonly CourseCard[]; readonly plans: readonly SheetCard[] }) {
  const { t, site } = useLearn();
  const settings = useSettings();
  const { signedIn } = useLearnData();
  const online = useOnline();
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
  // The course this device opened last, while it is there.
  const last = rememberedCourse(deviceStore(), site);
  const going = live.find((c) => c.slug === last);
  const [before = ""] = t(CS.goOn).split("{course}");
  const after = plansAfter(plans);
  const label = (c: Chip) => {
    if (c === "all") return t(CS.all);
    const [kind, name = ""] = c.split(":");
    if (kind === "lang") return CODE_NAMES[name] ?? name;
    const known = GROUP_NAMES[name];
    return known === undefined ? name : t(known);
  };
  return (
    <div className="fo-page">
      {online ? null : <Offline />}
      <PageHead title={t(CS.title)} sub={t(CS.sub)} tone="green">
        {chips.length < 3 ? null : <Choose<Chip> label={t(CS.filter)} value={chip} none="all" onChange={setChip} options={chips.map((c) => [c, label(c)] as const)} />}
      </PageHead>
      {signedIn ? null : <SignedOutLine next="courses" text={CS.signedOut} />}
      {live.length === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(CS.emptyTitle)} body={t(CS.emptyBody)} headingLevel={2} />
      ) : (
        <>
          {going === undefined ? null : (
            <ScreenLink to={`course/${going.slug}`} className="vk-box vk-row lc-go">
              <img src={art(lookOf(going).picture)} alt="" width="44" height="44" />
              <span className="ln-grow">
                <b>
                  {before}
                  <span data-content lang={langOf(going.textLanguage)}>
                    {going.title}
                  </span>
                </b>{" "}
                <small>{going.progress === null || going.progress.done === 0 ? t(CS.begin) : fill(t(C.progress), { done: going.progress.done.toLocaleString("en-IN"), items: going.progress.total.toLocaleString("en-IN") })}</small>
              </span>
              <ArrowRight aria-hidden="true" />
            </ScreenLink>
          )}
          {partsOf(shown).map(({ part, cards }) => (
            <CatalogSection key={part.id} title={part.title} about={part.about}>
              <CardGrid cards={cards} />
            </CatalogSection>
          ))}
          {after.length === 0 || !screenOn(settings, "study-plans") ? null : (
            <Box
              title={t(CS.after)}
              id="lc-after"
              sub={t(CS.afterAbout)}
              side={
                <ScreenLink to="study-plans" className="ln-btn ln-btn-sm">
                  {fill(t(CS.allPlans), { n: plans.length })}
                </ScreenLink>
              }
            >
              <CardGrid cards={after} small labelledBy="lc-after" />
            </Box>
          )}
        </>
      )}
    </div>
  );
}

/** The plans named after a course: the mock's four, else the first the site has. */
const AFTER = ["interview-75", "30-days-of-dsa", "sql-50", "contest-ladder-1200-1600"];
function plansAfter(plans: readonly SheetCard[]): readonly SheetCard[] {
  const named = AFTER.flatMap((slug) => plans.find((p) => p.slug === slug) ?? []);
  return named.length > 0 ? named : plans.slice(0, 4);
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
  return <Before read={read} title={t(COURSE_SCREEN.title)} tone="green" />;
}

/** An address that names no course of the catalog: says so, and the way to every course. */
function NoCourse() {
  const { t } = useLearn();
  return (
    <div>
      <PageHead title={t(COURSE_SCREEN.title)} tone="green" />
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
  if (read.state !== "ready") return <Before read={read} title={t(COURSE_SCREEN.title)} tone="green" />;
  return <CoursePage view={read.view} course={read.course} detail={read.detail} />;
}

function CoursePage({ view, course, detail }: { readonly view: TrackView | null; readonly course: CourseDef; readonly detail: CourseDetail }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const [mode, setMode] = useMode();
  const [query] = useAddress();
  const lang = langOf(detail.textLanguage);
  const laid = useMemo(() => courseOf(view, course), [view, course]);
  const groups = useMemo(() => courseGroups(laid, course, course.track), [laid, course]);
  const here = `course/${course.id}`;
  const { next } = laid;
  // Read says the next lesson, never a problem.
  const lesson = nextLesson(groups);
  const soon = laid.stages.filter((s) => s.state === "soon").map((s) => twoParts(t(s.stage.title))[0]);
  // The stage tests of the module that is open; of every stage while none is.
  const open = spotOf(groups, query.get("at"));
  const stage = open === null ? null : (modulesOf(laid)[open.groupAt]?.stage ?? null);
  const stages = open === null ? laid.stages : stage === null ? [] : [stage];
  return (
    <div className="fo-page">
      {online ? null : <Offline />}
      <FolderHead
        title={t(course.title)}
        lang={lang}
        line={
          <span data-content lang={lang}>
            {lineOf(t(course.sub))}
          </span>
        }
        picture={lookOf(detail).picture}
        rows={allRows(groups)}
        under={next === null ? (laid.total > 0 ? <p className="fo-under">{t(C.allDone)}</p> : null) : mode === "practise" ? <NextLine to={itemPath(next.item, course.id, course.track)} title={next.item.title} /> : lesson === null ? null : <NextLine to={lesson.to} title={lesson.title} />}
        side={(detail.textLanguages?.length ?? 0) < 2 ? undefined : <TextLangSwitch languages={detail.textLanguages} served={detail.textLanguage} compact />}
      />
      <PathLine slug={course.id} />
      {signedIn ? null : <SignedOutLine next={here} />}
      {laid.total === 0 ? <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(detail.outlined === true ? C.outlinedBody : C.emptyBody)} headingLevel={2} /> : null}
      {groups.length === 0 ? null : <FolderPage name={t(course.title)} lang={lang} up={{ name: t(COURSES_SCREEN.title), to: COURSES_SCREEN.id }} here={here} groups={groups} mode={mode} onMode={setMode} />}
      <StageTests course={course} stages={stages} />
      {soon.length === 0 || groups.length === 0 ? null : (
        <p className="lc-soon" data-content lang={lang}>
          {fill(t(CS.soonStages), { stages: soon.join(", ") })}
        </p>
      )}
      <About body={detail.body} faq={detail.faq} lang={lang} />
    </div>
  );
}

/** Where a part of the path (Machine Learning and AI) stands in it, and the parts beside it that have something published. */
function PathLine({ slug }: { readonly slug: string }) {
  const { t } = useLearn();
  const catalog = useCatalogIndex();
  const n = mlPart(slug);
  if (n === null) return null;
  const live = (catalog.index?.courses ?? []).flatMap((c) => {
    const part = mlPart(c.slug);
    return part === null || !c.live ? [] : [{ part, card: c }];
  });
  const before = live.filter((c) => c.part < n).sort((a, b) => b.part - a.part)[0];
  const then = live.filter((c) => c.part > n).sort((a, b) => a.part - b.part)[0];
  const to = (at: (typeof live)[number] | undefined, words: Tri) => {
    if (at === undefined) return null;
    const [lead = "", tail = ""] = t(words).split("{title}");
    return (
      <ScreenLink to={`course/${at.card.slug}`} className="ln-btn ln-btn-sm">
        <span>
          {lead}
          <span data-content lang={langOf(at.card.textLanguage)}>
            {at.card.title}
          </span>
          {tail}
        </span>
      </ScreenLink>
    );
  };
  return (
    <nav className="lc-path" aria-label={ML_PATH.title}>
      <p>{fill(t(CS.part), { n, of: ML_PATH.parts, path: ML_PATH.title })}</p>
      {to(before, CS.before)}
      {to(then, CS.then)}
    </nav>
  );
}

/** The next lesson or problem of the course, one press away, under its name. */
export function NextLine({ to, title }: { readonly to: string; readonly title: string }) {
  const { t } = useLearn();
  const [before = "", after = ""] = t(CS.next).split("{title}");
  return (
    <p className="fo-under">
      <ScreenLink to={to}>
        <span>
          {before}
          <span data-content>{title}</span>
          {after}
        </span>
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
    </p>
  );
}

function StageTests({ course, stages }: { readonly course: CourseDef; readonly stages: CourseView["stages"] }) {
  const tests = useSettings().features.stageTests;
  if (!tests || stages.length === 0) return null;
  return (
    <Suspense fallback={null}>
      {stages.map((s) => (
        <StageTestRows key={s.stage.id} track={course.track} stage={s.stage.id} course={course.id} />
      ))}
    </Suspense>
  );
}

/** A course's About (Markdown) and its questions, as the staff wrote them in the catalog; nothing when it has neither. */
function About({ body, faq, lang }: { readonly body: string; readonly faq: readonly CatalogFaq[]; readonly lang: string }) {
  const { t } = useLearn();
  const id = useId();
  if (body.trim() === "" && faq.length === 0) return null;
  return (
    <Box title={t(CS.about)} id={`${id}-about`} className="lc-about">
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
    </Box>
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
