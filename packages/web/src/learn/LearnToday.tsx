import type { ReactNode } from "react";
import { Empty, Meter } from "@parikshaa/brand/kit";
import { greeting, greetingLine, istDay, longDay } from "./Aaj.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { C, Before, isDone, kindWord, LEVEL_WORD, SignedOutLine, Standing, useCourse, whereOf } from "./course-parts.tsx";
import { chapterPath, courseById, courseOf, DEFAULT_COURSE, isCodeProblem, itemPath, lastStage, liveCourses, pickCourse, rememberedCourse, type CourseDef, type CourseModule, type CourseNext } from "./courses.ts";
import { Offline, useLearnData, useMe, useOnline } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { useShownConfig } from "./dash.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { ArrowRight } from "./icons.tsx";
import { HomeMainSlot, HomeSideSlot } from "./lane-slots.tsx";
import { LevelDonut } from "./level-donut.tsx";
import { PinnedCards } from "./pinned-cards.tsx";
import { PopularTopics } from "./popular-topics.tsx";
import { TodayPotdCard } from "./potd-card.tsx";
import { PromoCards } from "./promo-card.tsx";
import { COURSE_SCREEN, screenById } from "./screens.ts";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";

/**
 * Aaj in launch mode (moved from LearnCourse.tsx in TP1 S0c): on the course this device follows, where the learner
 * is, the next lesson or problem, the chapters of the module at hand and every stage's progress; then the pinned
 * courses and the popular topics (TP1 L5a). Beside it (launch mode has no shell rail), a column of its own: the
 * problem of the day, the learner's levels and staff's promos, each shown only while the settings allow it.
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

/** The course's day, the dashboard's cards under it, and the side column (TP1 L5a). */
function Today({ course, laid }: { readonly course: CourseDef; readonly laid: ReturnType<typeof courseOf> }) {
  const config = useShownConfig();
  return (
    <div className="ld-today">
      <div className="ln-stack ld-today-main">
        <CourseDay course={course} laid={laid} />
        <PinnedCards config={config} />
        <PopularTopics config={config} />
        <HomeMainSlot />
      </div>
      <div className="ld-today-side">
        <HomeSideSlot />
        <TodayPotdCard config={config} />
        <LevelDonut config={config} />
        <PromoCards config={config} />
      </div>
    </div>
  );
}

function CourseDay({ course, laid }: { readonly course: CourseDef; readonly laid: ReturnType<typeof courseOf> }) {
  const noLevel = useDifficultyHidden();
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const me = useMe();
  const online = useOnline();
  const next = laid.next;
  // The stage and module at hand: the next thing's, else the last with anything published.
  const stage = next?.stage ?? lastStage(laid);
  const module = next?.module ?? stage?.modules.filter((m) => m.total > 0).at(-1) ?? null;
  const name = me.data?.name.split(" ")[0] ?? null;
  const today = istDay(new Date().toISOString());
  const hour = new Date().getHours();
  const started = laid.done > 0;
  return (
    <div className="ln-stack lc-today">
      {online ? null : <Offline />}
      <div className="ln-aaj-head">
        <div className="ln-grow">
          <p className="ln-eyebrow">
            <span className="ln-dated">{longDay(today)}</span>
          </p>
          <h1 className="ln-aaj-h1">
            {signedIn && name !== null ? fill(greeting(hour), { name }) : t(screenById("aaj")!.title)}
            {signedIn && laid.total > 0 ? (
              <>
                {" "}
                <span className="ln-aaj-sub">{fill(t(C.soFar), { done: laid.done, items: laid.total })}</span>
              </>
            ) : null}
          </h1>
          {signedIn && name !== null && greetingLine(hour) !== null ? <p className="ln-faint ld-late">{greetingLine(hour)}</p> : null}
        </div>
      </div>

      {signedIn ? null : <SignedOutLine next="aaj" />}

      {laid.total === 0 ? (
        <Empty icon={<COURSE_SCREEN.icon />} title={t(C.emptyTitle)} body={t(C.emptyBody)} headingLevel={2} />
      ) : next === null ? (
        <p className="ln-notice ln-notice-ok">{t(C.allDone)}</p>
      ) : (
        <section className="ln-now ln-tone ln-t-blue" aria-labelledby="lc-now-title">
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
                  {t(kindWord(next.item))}
                  {next.item.difficulty === null || noLevel ? "" : ` · ${t(LEVEL_WORD[next.item.difficulty])}`}
                </span>
              </p>
            </div>
            <div className="ln-now-act">
              <ScreenLink to={itemPath(next.item, course.id, course.track)} className="ln-btn ln-btn-pri ln-btn-lg">
                <ArrowRight aria-hidden="true" />
                {t(next.item.status === "attempted" || started ? C.resume : C.start)}
              </ScreenLink>
            </div>
          </div>
          {next.module.total === 0 ? null : (
            <Meter label={fill(t(C.partProgress), { title: next.module.title, done: next.module.done, total: next.module.total })} value={next.module.done} max={next.module.total} tone="pen" size="thin" />
          )}
        </section>
      )}

      {module === null ? null : <ChaptersCard module={module} next={next} at={course.id} track={course.track} />}

      <section className="ln-card" aria-labelledby="lc-your-course">
        <div className="ln-card-h">
          <h2 className="ln-h3" id="lc-your-course">
            <CourseIs course={course} />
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
              ) : s.total === 0 ? null : (
                <>
                  <Meter className="lc-strip-meter" label={fill(t(C.partProgress), { title: `${s.stage.id} ${t(s.stage.title)}`, done: s.done, total: s.total })} value={s.done} max={s.total} size="thin" tone={s.done === s.total ? "tick" : "pen"} />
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
function ChaptersCard({ module, next, at, track }: { readonly module: CourseModule; readonly next: CourseNext | null; readonly at: string; readonly track: string }): ReactNode {
  const { t } = useLearn();
  return (
    <section className="ln-card" aria-labelledby="lc-chapters-h">
      <div className="ln-card-h">
        <h2 className="ln-h3" id="lc-chapters-h">
          {fill(t(C.chaptersOf), { module: module.title })}
        </h2>
        {module.total === 0 ? null : <span className="ln-faint">{fill(t(C.progress), { done: module.done, items: module.total })}</span>}
      </div>
      <ol className="lc-today-chapters">
        {module.chapters.map((chapter, i) => {
          const first = chapter.lesson ?? chapter.toCome ?? chapter.problems[0]!;
          const problems = chapter.problems.filter(isCodeProblem);
          return (
            <li key={`${i}-${first.slug}`} className={`lc-row${chapter.total > 0 && chapter.done === chapter.total ? " lc-is-done" : ""}${next?.chapter === chapter ? " lc-here" : ""}`}>
              <Standing item={chapter.lesson ?? { status: chapter.problems.length > 0 && chapter.problems.every(isDone) ? "done" : chapter.problems.some(isDone) ? "attempted" : null, locked: false }} />
              <ScreenLink to={chapter.lesson === null && chapter.toCome !== null ? chapterPath(first.slug, at, track) : itemPath(chapter.lesson ?? chapter.problems[0]!, at, track)} className="lc-link ln-grow">
                {first.title}
              </ScreenLink>
              {chapter.lesson === null && chapter.toCome !== null ? <span className="lc-tag-soon">{t(C.lessonSoon)}</span> : null}
              {problems.length === 0 ? null : <span className="lc-num ln-faint">{fill(t(C.chapterProblems), { done: problems.filter(isDone).length, n: problems.length })}</span>}
            </li>
          );
        })}
      </ol>
    </section>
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
