import { type ReactNode } from "react";
import { Empty } from "@parikshaa/brand/kit";
import { Flame } from "lucide-react";
import { Facts, istDay, longDay, Pace, ToDo } from "./Aaj.tsx";
import { Bar, Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { C, Before, isDone, kindWord, LEVEL_WORD, SignedOutLine, Standing, useCourse, whereOf } from "./course-parts.tsx";
import { chapterPath, courseById, courseOf, DEFAULT_COURSE, isCodeProblem, itemPath, lastStage, liveCourses, pickCourse, rememberedCourse, type CourseDef, type CourseModule, type CourseNext } from "./courses.ts";
import { Offline, useHome, useLearnData, useOnline, usePotd } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { screenOn, useShownConfig } from "./dash.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight } from "./icons.tsx";
import { HomeGoOnSlot, HomeMainSlot, HomeSideSlot, HomeStartSlot } from "./lane-slots.tsx";
import { PageHead } from "./page-head.tsx";
import { Level } from "./page-kit.tsx";
import { PinnedCards } from "./pinned-cards.tsx";
import { PopularTopics } from "./popular-topics.tsx";
import { PromoCards } from "./promo-card.tsx";
import { COURSE_SCREEN, screenById } from "./screens.ts";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";
import { AtHand, NextContest, SeeAgain, SmallExtra, TD, Week } from "./today-parts.tsx";

/**
 * Today in the launch shell (moved from LearnCourse.tsx in TP1 S0c), on the same page as the full app's (Aaj.tsx): the
 * course this device follows says what is at hand and, for a learner without a plan, what the day's list is (the chapters
 * of the module they are in). A visitor sees the course's; the week and what is theirs come with signing in.
 */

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
  const { t } = useLearn();
  const config = useShownConfig();
  const { signedIn } = useLearnData();
  const online = useOnline();
  const noLevel = useDifficultyHidden();
  const home = useHome(signedIn).data;
  const potdOn = screenOn(config, "potd");
  const next = laid.next;
  // The module at hand: the next thing's, else the last with anything published.
  const module = next?.module ?? lastStage(laid)?.modules.filter((m) => m.total > 0).at(-1) ?? null;
  const today = home?.today ?? istDay(new Date().toISOString());
  const started = laid.done > 0;
  const plan = screenOn(config, "plan") ? (home?.plan ?? null) : null;
  const left = plan?.today.filter((task) => !task.done) ?? [];
  const sub =
    plan !== null && plan.today.length > 0
      ? left.length === 0
        ? TD.allDone
        : fill(TD.left, { n: left.length, m: left.reduce((n, task) => n + task.estMinutes, 0) })
      : signedIn && laid.total > 0
        ? fill(t(C.soFar), { done: laid.done, items: laid.total })
        : undefined;
  return (
    <div className="vk-stack td-page">
      {online ? null : <Offline />}
      <PageHead title={<span className="ln-dated">{longDay(today)}</span>} sub={sub}>
        {home === undefined || plan === null ? null : <Pace home={home} />}
        {home === undefined || home.streak === 0 ? null : (
          <span className="vk-tag td-streak ln-tone ln-t-gold">
            <Flame aria-hidden="true" />
            {fill(TD.streak, { n: home.streak })}
          </span>
        )}
      </PageHead>
      {signedIn ? null : <SignedOutLine next="aaj" />}
      <div className="vk-two">
        <div className="vk-stack">
          <HomeStartSlot />
          {laid.total === 0 ? (
            <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(C.emptyBody)} headingLevel={2} />
          ) : next === null ? (
            <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
          ) : (
            <AtHand
              id="lc-now-title"
              before={fill(t(started ? C.where : C.startHere), { where: whereOf(next) })}
              title={next.item.title}
              tags={
                <>
                  <span>{t(kindWord(next.item))}</span>
                  {next.item.difficulty === null || noLevel ? null : <Level of={next.item.difficulty} name={t(LEVEL_WORD[next.item.difficulty])} />}
                  <span>{fill(t(C.minutes), { n: next.item.estMinutes })}</span>
                </>
              }
              {...(next.module.total === 0 ? {} : { bar: { done: next.module.done, of: next.module.total, text: fill(t(C.partProgress), { title: next.module.title, done: next.module.done, total: next.module.total }) } })}
              action={
                <ScreenLink to={itemPath(next.item, course.id, course.track)} className="ln-btn ln-btn-pri ln-btn-lg">
                  {t(next.item.status === "attempted" || started ? C.resume : C.start)}
                  <ArrowRight aria-hidden="true" />
                </ScreenLink>
              }
            />
          )}
          {plan === null ? null : <ToDo tasks={plan.today} />}
          {module === null || (plan !== null && plan.today.length > 0) ? null : <Chapters module={module} next={next} at={course.id} track={course.track} />}
          <HomeGoOnSlot />
          {signedIn ? <SeeAgain config={config} /> : null}
          <PinnedCards config={config} />
          {config.popularTopics.length === 0 ? null : <PopularTopics config={config} />}
          <HomeMainSlot />
        </div>
        <aside className="vk-stack" aria-label={TD.beside}>
          {signedIn ? <Week today={today}>{home === undefined || plan === null ? null : <Facts home={home} />}</Week> : null}
          <Course course={course} laid={laid} />
          {screenOn(config, "contests") ? <NextContest /> : null}
          {signedIn ? <SmallExtra config={config} potd={home?.potd} /> : potdOn ? <VisitorExtra /> : <SmallExtra config={config} potd={null} />}
          <HomeSideSlot />
          <PromoCards config={config} />
        </aside>
      </div>
    </div>
  );
}

/** A visitor's problem of the day comes from its own open read. */
function VisitorExtra() {
  return <SmallExtra config={useShownConfig()} potd={usePotd(null).data?.today} />;
}

/** The course followed: how much of it is done, and the ways to its page and to another. */
function Course({ course, laid }: { readonly course: CourseDef; readonly laid: ReturnType<typeof courseOf> }) {
  const { t } = useLearn();
  return (
    <Box id="lc-your-course" title={<CourseIs course={course} />}>
      <p className="td-quiet">{fill(t(C.progress), { done: laid.done, items: laid.total })}</p>
      <Bar done={laid.done} of={laid.total} className="td-course-bar" />
      <div className="td-contest-acts">
        <ScreenLink to={`course/${course.id}`} className="ln-btn ln-btn-sm">
          {t(C.openCourse)}
        </ScreenLink>
        <ScreenLink to="courses" className="ln-btn ln-btn-sm">
          {t(C.change)}
        </ScreenLink>
      </div>
    </Box>
  );
}

/** The chapters of the module at hand, each with its lesson's standing and how many of its problems are done. */
function Chapters({ module, next, at, track }: { readonly module: CourseModule; readonly next: CourseNext | null; readonly at: string; readonly track: string }): ReactNode {
  const { t } = useLearn();
  return (
    <Box id="lc-chapters-h" title={fill(t(C.chaptersOf), { module: module.title })} flush side={module.total === 0 ? null : <span className="td-side">{fill(t(C.progress), { done: module.done, items: module.total })}</span>}>
      <ol className="td-list">
        {module.chapters.map((chapter, i) => {
          const first = chapter.lesson ?? chapter.toCome ?? chapter.problems[0]!;
          const problems = chapter.problems.filter(isCodeProblem);
          const whole = chapter.total > 0 && chapter.done === chapter.total;
          return (
            <li key={`${i}-${first.slug}`} className={`vk-row${whole ? " td-is-done" : ""}`} aria-current={next?.chapter === chapter ? "step" : undefined}>
              <Standing item={chapter.lesson ?? { status: chapter.problems.length > 0 && chapter.problems.every(isDone) ? "done" : chapter.problems.some(isDone) ? "attempted" : null, locked: false }} />
              <ScreenLink to={chapter.lesson === null && chapter.toCome !== null ? chapterPath(first.slug, at, track) : itemPath(chapter.lesson ?? chapter.problems[0]!, at, track)} className="td-name">
                {first.title}
              </ScreenLink>
              {chapter.lesson === null && chapter.toCome !== null ? <span className="td-side">{t(C.lessonSoon)}</span> : null}
              {problems.length === 0 ? null : <span className="td-side">{fill(t(C.chapterProblems), { done: problems.filter(isDone).length, n: problems.length })}</span>}
            </li>
          );
        })}
      </ol>
    </Box>
  );
}

/** "Your course: <title>", the title marked as content in the language the catalog served it in. */
function CourseIs({ course }: { readonly course: CourseDef }) {
  const { t } = useLearn();
  const [before, after = ""] = t(C.yourCourseIs).split("{course}");
  return (
    <>
      {before}
      <span data-content lang={langOf(course.textLanguage === "hi-Latn" ? "hi-Latn" : "en")}>
        {t(course.title)}
      </span>
      {after}
    </>
  );
}
