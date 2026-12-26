import { useEffect, useId, useMemo } from "react";
import { inline } from "@parikshaa/brand/markdown";
import type { ChapterProblem, ChapterStep, ChapterView } from "@parikshaa/core/browser";
import { ChapterArt, chapterTone } from "./chapter-art.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { useCourseDef } from "./catalog.ts";
import { isDone } from "./course-parts.tsx";
import { chapterPath, chapterSpot, courseOf, isCodeProblem, itemPath, twoParts, type CourseModule } from "./courses.ts";
import { Offline, useOnline, useTrack } from "./data.tsx";
import { ArrowRight, icon } from "./icons.tsx";
import { LAUNCH_HOME } from "./launch.ts";
import { ProblemSquares, ProblemTable } from "./problem-rows.tsx";
import { screenById, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-chapter.css";

/**
 * A chapter whose lesson is not written yet (`GET catalog/chapters/<chapter>`), at the address its lesson will have:
 * LearnLesson.tsx shows it where the site has no such lesson, and the lesson takes its place once it is published.
 *
 * Laid out as the approved mock's chapter (docs/learn/mock-v6, `ch-two-pointers`): its name on its colour with its
 * drawing, then its problems, the module's other chapters beside them. It says plainly that the lesson is coming, then
 * what there is: the chapter's problems to practise now, what the lesson will teach (its sections as an outline, the
 * worked examples planned, the mistakes to avoid) and the chapters before and after. It is never a lesson: no minutes,
 * no quiz, no "done", no coins, no bookmark, and nothing counts it. Its text is in English only, like the outlines.
 */

export const CH = {
  soon: ["Lesson coming soon"],
  soonBody: ["This lesson is not written yet. Here is what it will teach."],
  soonPractice: ["This lesson is not written yet. You can practise its problems now, and see below what it will teach."],
  practiseOne: ["Practise now: 1 problem"],
  practise: ["Practise now: {n} problems"],
  done: ["{done} of {n} problems solved"],
  start: ["Solve the first one"],
  go: ["Solve the next one"],
  all: ["You have solved every problem of this chapter."],
  inModule: ["In this module"],
  learn: ["What you will learn"],
  outline: ["What the lesson will cover"],
  examples: ["Worked examples planned"],
  mistakes: ["Mistakes to avoid"],
  around: ["Chapters before and after"],
  prev: ["Previous chapter"],
  next: ["Next chapter"],
} as const satisfies Record<string, Tri>;

const ArrowLeft = icon(
  "arrow-left",
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>,
);

export function ChapterPage({ chapter }: { readonly chapter: ChapterView }) {
  const { t, setTitle } = useLearn();
  const online = useOnline();
  const course = useCourseDef(chapter.course);
  const id = useId();
  const { title, slug, problems } = chapter;
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [title, setTitle]);
  // The module's chapters, from the course's own page (its track, held already when the reader comes from there).
  const track = useTrack(course === undefined ? null : course.track);
  const spot = useMemo(() => (course === undefined || track.data === undefined ? null : chapterSpot(courseOf(track.data, course), slug)), [course, track.data, slug]);
  const tone = spot === null ? "violet" : chapterTone(spot.moduleAt, spot.at);
  const back = course === undefined ? { to: LAUNCH_HOME, label: t(screenById(LAUNCH_HOME)!.title) } : { to: `course/${course.id}`, label: t(course.title) };
  // An MCQ among them is listed, not counted (courses.ts countsToward).
  const counted: readonly ChapterProblem[] = problems.some(isCodeProblem) ? problems.filter(isCodeProblem) : problems;
  const done = counted.filter(isDone).length;
  const next = counted.find((p) => !isDone(p));
  const open = (p: Pick<ChapterProblem, "slug">) => itemPath({ kind: "problem", slug: p.slug }, chapter.course, chapter.track);
  return (
    <div className="lo">
      {online ? null : <Offline />}
      <header className={`ll-hero ln-tone ln-t-${tone}`}>
        <div className="ll-head">
          <div className="ll-top">
            <ScreenLink to={back.to} className="ll-back">
              <ArrowLeft aria-hidden="true" />
              {back.label}
            </ScreenLink>
            <span>
              {chapter.stage} · {chapter.module}
            </span>
          </div>
          <h1 className="ll-title" data-content lang="en">
            {title}
          </h1>
          <p className="lo-soon">
            <span className="lc-tag-soon">{t(CH.soon)}</span>
            <span>{t(problems.length === 0 ? CH.soonBody : CH.soonPractice)}</span>
          </p>
          {problems.length === 0 ? null : (
            <div className="ll-acts">
              {next === undefined ? null : (
                <ScreenLink to={open(next)} className="ln-btn ln-btn-pri">
                  {t(done === 0 ? CH.start : CH.go)}
                  <span className="ln-sr" data-content>{`: ${next.title}`}</span>
                  <ArrowRight aria-hidden="true" />
                </ScreenLink>
              )}
              <span>{next === undefined ? t(CH.all) : fill(t(CH.done), { done, n: counted.length })}</span>
            </div>
          )}
        </div>
        <ChapterArt names={[slug]} tone={tone} className="ll-art" />
      </header>

      <div className={spot === null ? "lo-one" : "lo-two"}>
        <div className="lo-main">
          {problems.length === 0 ? null : (
            <section className={`lo-practise ln-tone ln-t-${tone}`} aria-labelledby={`${id}-h`}>
              <div className="lo-box">
                <h2 id={`${id}-h`}>{counted.length === 1 ? t(CH.practiseOne) : fill(t(CH.practise), { n: counted.length })}</h2>
                <ProblemSquares items={problems} to={open} />
              </div>
              <div className="lo-box lo-rows">
                <ProblemTable items={problems} name={title} to={open} />
              </div>
            </section>
          )}

          <div className="lo-text" data-content lang="en">
        <p className="lo-about">{inline(chapter.about)}</p>
        <section aria-labelledby={`${id}-learn`}>
          <h2 id={`${id}-learn`}>{t(CH.learn)}</h2>
          <Lines lines={chapter.outcomes} />
        </section>
        <section aria-labelledby={`${id}-outline`}>
          <h2 id={`${id}-outline`}>{t(CH.outline)}</h2>
          <ol className="lo-sections">
            {chapter.sections.map((s) => (
              <li key={s.title}>
                <h3>{inline(s.title)}</h3>
                <p>{inline(s.detail)}</p>
                <Lines lines={s.points} />
              </li>
            ))}
          </ol>
        </section>
        {chapter.examples.length === 0 ? null : (
          <section aria-labelledby={`${id}-examples`}>
            <h2 id={`${id}-examples`}>{t(CH.examples)}</h2>
            <dl className="lo-examples">
              {chapter.examples.map((e) => (
                <div key={e.title}>
                  <dt>{inline(e.title)}</dt>
                  <dd>{inline(e.idea)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {chapter.mistakes.length === 0 ? null : (
          <section aria-labelledby={`${id}-mistakes`}>
            <h2 id={`${id}-mistakes`}>{t(CH.mistakes)}</h2>
            <Lines lines={chapter.mistakes} />
          </section>
        )}
      </div>

      {chapter.prev === null && chapter.next === null ? null : (
        <nav className="lo-foot" aria-label={t(CH.around)}>
          <Step step={chapter.prev} chapter={chapter} />
          <Step step={chapter.next} chapter={chapter} next />
        </nav>
      )}
        </div>
        {spot === null ? null : <InModule module={spot.module} here={slug} moduleAt={spot.moduleAt} chapter={chapter} />}
      </div>
    </div>
  );
}

const Lines = ({ lines }: { readonly lines: readonly string[] }) =>
  lines.length === 0 ? null : (
    <ul>
      {lines.map((line) => (
        <li key={line}>{inline(line)}</li>
      ))}
    </ul>
  );

/** The module's chapters, each on its colour: this one marked, the others a step away. */
function InModule({ module, here, moduleAt, chapter }: { readonly module: CourseModule; readonly here: string; readonly moduleAt: number; readonly chapter: ChapterView }) {
  const { t } = useLearn();
  const id = useId();
  const chapters = module.chapters.flatMap((c) => c.lesson ?? c.toCome ?? []);
  return (
    <nav className="lo-mod" aria-labelledby={id}>
      <h2 id={id}>{t(CH.inModule)}</h2>
      <ol>
        {chapters.map((c, i) => (
          <li key={c.slug}>
            <ScreenLink to={chapterPath(c.slug, chapter.course, chapter.track)} current={c.slug === here}>
              <span className={`lo-n ln-tone ln-t-${chapterTone(moduleAt, i)}`} aria-hidden="true">
                {i + 1}
              </span>
              <span data-content>{twoParts(c.title)[0]}</span>
            </ScreenLink>
          </li>
        ))}
      </ol>
    </nav>
  );
}

/** The chapter before or after: its lesson, or what it will teach. */
function Step({ step, chapter, next = false }: { readonly step: ChapterStep | null; readonly chapter: ChapterView; readonly next?: boolean }) {
  const { t } = useLearn();
  if (step === null) return <span />;
  return (
    <ScreenLink to={chapterPath(step.slug, chapter.course, chapter.track)} className={`lo-step${next ? " lo-step-next" : ""}`}>
      {next ? null : <ArrowLeft aria-hidden="true" />}
      <span className="lo-step-text">
        <span className="ln-faint">{t(next ? CH.next : CH.prev)}</span>{" "}
        <b data-content>{step.title}</b>
      </span>
      {next ? <ArrowRight aria-hidden="true" /> : null}
    </ScreenLink>
  );
}
