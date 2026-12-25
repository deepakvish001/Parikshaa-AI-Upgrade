import { useEffect, useId, useState } from "react";
import { Meter } from "@parikshaa/brand/kit";
import { inline } from "@parikshaa/brand/markdown";
import type { ChapterProblem, ChapterStep, ChapterView } from "@parikshaa/core/browser";
import { ScreenLink, useLearn } from "./context.tsx";
import { useCourseDef } from "./catalog.ts";
import { C, ChevronRight, isDone, ItemRow } from "./course-parts.tsx";
import { chapterPath, isCodeProblem, itemPath } from "./courses.ts";
import { Offline, useOnline } from "./data.tsx";
import { ArrowRight, CodeXml, icon } from "./icons.tsx";
import { LAUNCH_HOME } from "./launch.ts";
import { screenById, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import "./learn-chapter.css";

/**
 * A chapter whose lesson is not written yet (`GET catalog/chapters/<chapter>`), at the address its lesson will have:
 * LearnLesson.tsx shows it where the site has no such lesson, and the lesson takes its place once it is published.
 *
 * It says plainly that the lesson is coming, then what there is: the chapter's problems to practise now, what the
 * lesson will teach (its sections as an outline, the worked examples planned, the mistakes to avoid) and the chapters
 * before and after. It is never a lesson: not the reader's paper, no minutes, no quiz, no "done", no coins, no
 * bookmark, and nothing counts it. Its text is in English only, like the outlines.
 */

export const CH = {
  soon: ["Lesson coming soon"],
  soonBody: ["This lesson is not written yet. Here is what it will teach."],
  soonPractice: ["This lesson is not written yet. You can practise its problems now, and see below what it will teach."],
  practiseOne: ["Practise now: 1 problem"],
  practise: ["Practise now: {n} problems"],
  done: ["{done} of {n} done"],
  start: ["Solve the first one"],
  go: ["Solve the next one"],
  all: ["You have solved every problem of this chapter."],
  see: ["See the problems"],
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
  const { title } = chapter;
  useEffect(() => {
    setTitle?.(title);
    return () => setTitle?.(null);
  }, [title, setTitle]);
  const back = course === undefined ? { to: LAUNCH_HOME, label: t(screenById(LAUNCH_HOME)!.title) } : { to: `course/${course.id}`, label: t(course.title) };
  return (
    <div className="ln-stack lo">
      {online ? null : <Offline />}
      <div>
        <ScreenLink to={back.to} className="ln-btn ln-btn-ghost ln-btn-sm">
          <ArrowLeft aria-hidden="true" />
          {back.label}
        </ScreenLink>
      </div>
      <header className="lo-head">
        <p className="ln-eyebrow">
          {chapter.stage} · {chapter.module}
        </p>
        <h1 className="ln-page-h1" data-content lang="en">
          {title}
        </h1>
        <p className="lo-soon">
          <span className="lc-tag-soon">{t(CH.soon)}</span>
          <span>{t(chapter.problems.length === 0 ? CH.soonBody : CH.soonPractice)}</span>
        </p>
      </header>

      {chapter.problems.length === 0 ? null : <Practise chapter={chapter} />}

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

/** The way on now: the chapter's problems, how many are solved, the next one to solve, and all of them behind a toggle. */
function Practise({ chapter }: { readonly chapter: ChapterView }) {
  const { t } = useLearn();
  const id = useId();
  const [open, setOpen] = useState(false);
  const { problems, course, track } = chapter;
  // An MCQ among them is listed, not counted (courses.ts countsToward).
  const counted: readonly ChapterProblem[] = problems.some(isCodeProblem) ? problems.filter(isCodeProblem) : problems;
  const done = counted.filter(isDone).length;
  const next = counted.find((p) => !isDone(p));
  const n = counted.length;
  return (
    <section className="ln-card lo-practise" aria-labelledby={`${id}-h`}>
      <div className="lo-practise-head">
        <span className="lc-next-ic lc-k-problem" aria-hidden="true">
          <CodeXml />
        </span>
        <div className="ln-grow">
          <h2 className="ln-h3" id={`${id}-h`}>
            {n === 1 ? t(CH.practiseOne) : fill(t(CH.practise), { n })}
          </h2>
          <span className="ln-faint">{next === undefined ? t(CH.all) : fill(t(CH.done), { done, n })}</span>
        </div>
        {next === undefined ? null : (
          <ScreenLink to={itemPath(next, course, track)} className="ln-btn ln-btn-pri">
            {t(done === 0 ? CH.start : CH.go)}
            <span className="ln-sr" data-content>{`: ${next.title}`}</span>
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        )}
      </div>
      {done === 0 ? null : <Meter label={fill(t(C.partProgress), { title: chapter.title, done, total: n })} value={done} max={n} size="thin" tone={done === n ? "tick" : "pen"} />}
      <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost lo-see" aria-expanded={open} aria-controls={`${id}-p`} onClick={() => setOpen((was) => !was)}>
        <ChevronRight aria-hidden="true" className="lc-chev" />
        {t(CH.see)}
      </button>
      {open ? (
        <ul className="lc-probs lo-probs" id={`${id}-p`} aria-labelledby={`${id}-h`}>
          {problems.map((p) => (
            <li key={p.slug} className={`lc-row${isDone(p) ? " lc-is-done" : ""}`}>
              <ItemRow item={p} at={course} track={track} />
            </li>
          ))}
        </ul>
      ) : null}
    </section>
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
