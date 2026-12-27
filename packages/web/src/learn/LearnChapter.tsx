import { useEffect, useId, useMemo } from "react";
import { Table2 } from "lucide-react";
import { inline } from "@parikshaa/brand/markdown";
import type { ChapterProblem, ChapterStep, ChapterView } from "@parikshaa/core/browser";
import { lineOf, lookOf } from "./catalog-look.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { useCourseDef } from "./catalog.ts";
import { courseGroups, folderOf } from "./course-folders.ts";
import { isDone } from "./course-parts.tsx";
import { chapterPath, courseOf, isCodeProblem, itemPath, twoParts } from "./courses.ts";
import { Offline, useOnline, useTrack } from "./data.tsx";
import { ReadBox } from "./folder-read.tsx";
import { folderTone, spotOf } from "./folders.ts";
import { ArrowRight, icon } from "./icons.tsx";
import { LAUNCH_HOME } from "./launch.ts";
import { LessonFrame, usePractise, type ReadIn } from "./lesson-frame.tsx";
import { screenById, type Tri } from "./screens.ts";
import { fill } from "./text.ts";
import { langOf } from "./text-lang.ts";
import "./learn-chapter.css";

/**
 * A chapter whose lesson is not written yet (`GET catalog/chapters/<chapter>`), at the address its lesson will have:
 * LearnLesson.tsx shows it where the site has no such lesson, and the lesson takes its place once it is published.
 *
 * Read in the lesson's own frame (lesson-frame.tsx), beside the course's folders, where its problems are. It says plainly
 * that the lesson is coming, then what the lesson will teach (its sections as an outline, the worked examples planned, the
 * mistakes to avoid), and at its foot the way to its problems and the chapters before and after. It is never a lesson: no
 * minutes, no quiz, no "done", no coins, no bookmark, and nothing counts it. Its text is in English only, like the outlines.
 */

export const CH = {
  soon: ["Lesson coming soon"],
  soonBody: ["This lesson is not written yet. Here is what it will teach."],
  soonPractice: ["This lesson is not written yet. You can practise its problems now, and see below what it will teach."],
  practiseOne: ["Practise 1 problem"],
  practise: ["Practise {n} problems"],
  done: ["{done} of {n} problems solved"],
  start: ["Solve the first one"],
  go: ["Solve the next one"],
  all: ["You have solved every problem of this chapter."],
  learn: ["What you will learn"],
  outline: ["What the lesson will cover"],
  examples: ["Worked examples planned"],
  mistakes: ["Mistakes to avoid"],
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
  // The course's folders, from its own page (its track, held already when the reader comes from there).
  const track = useTrack(course === undefined ? null : course.track);
  const of = useMemo(
    (): ReadIn | null =>
      course === undefined || track.data === undefined
        ? null
        : {
            name: t(course.title),
            lang: course.textLanguage,
            line: lineOf(t(course.sub)),
            picture: lookOf({ slug: course.id, group: course.kind, codeLang: course.lang }).picture,
            home: `course/${course.id}`,
            up: { name: t(screenById(LAUNCH_HOME)!.title), to: LAUNCH_HOME },
            groups: courseGroups(courseOf(track.data, course), course, course.track, langOf(track.data.textLanguage)),
          },
    [course, track.data, t],
  );
  const at = of === null ? null : folderOf(of.groups, { kind: "lesson", slug });
  const spot = of === null ? null : spotOf(of.groups, at);
  const practise = usePractise(of, at);
  // An MCQ among them is listed, not counted (courses.ts countsToward).
  const counted: readonly ChapterProblem[] = problems.some(isCodeProblem) ? problems.filter(isCodeProblem) : problems;
  const done = counted.filter(isDone).length;
  const next = counted.find((p) => !isDone(p));
  const open = (p: Pick<ChapterProblem, "slug">) => itemPath({ kind: "problem", slug: p.slug }, chapter.course, chapter.track);
  return (
    <LessonFrame of={of} waiting={track.isLoading} at={at} current={{ kind: "lesson", slug }}>
      {online ? null : <Offline />}
      <ReadBox
        tone={folderTone(spot?.groupAt ?? 0)}
        from={chapter.module}
        title={title}
        lang="en"
        heading="h1"
        side={<span className="lc-tag-soon">{t(CH.soon)}</span>}
        foot={
          <>
            <Step step={chapter.prev} chapter={chapter} />
            <Step step={chapter.next} chapter={chapter} next />
            <span className="ln-grow" />
            {next === undefined ? null : (
              <ScreenLink to={open(next)} className={`ln-btn${of === null ? " ln-btn-pri" : ""}`}>
                {t(done === 0 ? CH.start : CH.go)}
                <span className="ln-sr" data-content>{`: ${next.title}`}</span>
              </ScreenLink>
            )}
            {of === null || counted.length === 0 ? null : (
              <button type="button" className="ln-btn ln-btn-pri" onClick={practise}>
                <Table2 aria-hidden="true" />
                {counted.length === 1 ? t(CH.practiseOne) : fill(t(CH.practise), { n: counted.length })}
              </button>
            )}
          </>
        }
      >
        <p className="fo-note">
          {t(problems.length === 0 ? CH.soonBody : CH.soonPractice)}
          {problems.length === 0 ? null : (
            <>
              {" "}
              <b>{next === undefined ? t(CH.all) : fill(t(CH.done), { done, n: counted.length })}</b>
            </>
          )}
        </p>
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
      </ReadBox>
    </LessonFrame>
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

/** The chapter before or after: its lesson, or what it will teach. */
function Step({ step, chapter, next = false }: { readonly step: ChapterStep | null; readonly chapter: ChapterView; readonly next?: boolean }) {
  const { t } = useLearn();
  if (step === null) return null;
  return (
    <ScreenLink to={chapterPath(step.slug, chapter.course, chapter.track)} className="ln-btn fo-next">
      {next ? null : <ArrowLeft aria-hidden="true" />}
      <span className="ln-sr">{`${t(next ? CH.next : CH.prev)}: `}</span>
      <span data-content>{twoParts(step.title)[0]}</span>
      {next ? <ArrowRight aria-hidden="true" /> : null}
    </ScreenLink>
  );
}
