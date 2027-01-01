import { useId, useMemo, type ReactNode } from "react";
import { ArrowRight, BookOpen, CodeXml, Folder as FolderIcon } from "lucide-react";
import type { CandidateQuestion } from "@parikshaa/core/browser";
import { toneClass } from "./box.tsx";
import { ChapterArt } from "./chapter-art.tsx";
import { statementBody } from "./choice.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEVEL_WORD } from "./course-parts.tsx";
import { Failed, isNotFound, Loading, Offline, useProblem, waitingForNetwork } from "./data.tsx";
import { folderTone, hasFolders, inOrder, rowsOf, type Folder, type FolderGroup, type FolderRow, type Spot } from "./folders.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import type { Tone } from "./screens.ts";
import { langOf } from "./text-lang.ts";
import { fill } from "./text.ts";
import { OptionText, QuestionFigures, RichSourcesProvider, RichText, sourcesOf } from "./visuals.tsx";
import "./folders.css";

/**
 * Read: what a page of folders shows beside them (docs/learn/mock-v7, reader.js): the folders as cards with our line
 * drawings, and what one is read in: a box with its name, its text and the way on. A problem is read here as its
 * statement alone; solving it is its own page.
 */

export const FR = {
  lessonN: "1 lesson",
  lessons: "{n} lessons",
  problemN: "1 problem",
  problems: "{n} problems",
  questionN: "1 question",
  questions: "{n} questions",
  chapterN: "1 chapter",
  chapters: "{n} chapters",
  solve: "Solve it",
  again: "Solve it again",
  answer: "Answer it",
  input: "Input",
  output: "Output",
  limits: "Limits",
  example: "Example {n}",
  gone: "This problem is not here any more.",
  readLesson: "Read the lesson",
  soon: "Content coming soon",
  soonRest: "The reading for this chapter is on its way. {n} can be done now.",
  soonTopic: "The reading for this topic is on its way. Its questions are below.",
  practise: "Practise {n}",
  chapter: "Chapter",
  lessonOf: "A lesson of {n} minutes, then its problems from easy to hard.",
  copy: "Copy code",
  copied: "Copied",
} as const;

/** "9 lessons, 142 problems". */
export function sizeWords(rows: readonly FolderRow[]): string {
  const lessons = rows.filter((r) => r.kind === "lesson").length;
  const problems = rows.filter((r) => r.kind === "problem").length;
  const questions = rows.length - lessons - problems;
  const words = (n: number, one: string, many: string) => (n === 0 ? [] : [n === 1 ? one : fill(many, { n: n.toLocaleString("en-IN") })]);
  return [...words(lessons, FR.lessonN, FR.lessons), ...words(problems, FR.problemN, FR.problems), ...words(questions, FR.questionN, FR.questions)].join(", ");
}

export interface FolderCard {
  readonly key: string;
  /** What its drawing is picked by: a chapter's slug, else its name. */
  readonly art: string;
  readonly name: string;
  readonly line: string;
  readonly tone: Tone;
  readonly lang?: string | undefined;
  readonly to?: string | undefined;
  readonly note?: string | undefined;
  readonly done?: boolean;
}

/** Folders as cards, each with its drawing (or, with `icon`, a small tile in its place). */
export function FolderCards({ cards, heading: H = "h2", icon, onOpen, label }: { readonly cards: readonly FolderCard[]; readonly heading?: "h2" | "h3"; readonly icon?: (card: FolderCard) => ReactNode; readonly onOpen: (key: string) => void; readonly label?: string }) {
  const names = cards.map((c) => c.art);
  return (
    <ul className={`vk-cards ${icon === undefined ? "fo-cards" : "fo-cards-s"}`} aria-label={label}>
      {cards.map((card, i) => {
        const inner = (
          <>
            {icon === undefined ? <ChapterArt names={names} at={i} tone={card.tone} /> : <span className="ph-tile fo-tile-s">{icon(card)}</span>}
            <span className="fo-card-b">
              <H data-content lang={card.lang}>
                {card.name}
              </H>{" "}
              <small>
                {card.line}
                {card.note === undefined ? null : card.line === "" ? card.note : ` · ${card.note}`}
              </small>
            </span>
          </>
        );
        const className = `vk-tint fo-card ${toneClass(card.tone)}`;
        return (
          <li key={card.key}>
            {card.to === undefined ? (
              <button type="button" className={className} onClick={() => onOpen(card.key)}>
                {inner}
              </button>
            ) : (
              <ScreenLink to={card.to} className={className}>
                {inner}
              </ScreenLink>
            )}
          </li>
        );
      })}
    </ul>
  );
}

/** The cards of a page's folders, or of one group's. */
export function cardsOf(groups: readonly FolderGroup[], group: { readonly of: FolderGroup; readonly at: number } | null): readonly FolderCard[] {
  if (group === null) return groups.map((g, i) => ({ key: g.key, art: g.name, name: g.name, line: sizeWords(rowsOf(g)) || fill(g.subs.length === 1 ? FR.chapterN : FR.chapters, { n: g.subs.length }), tone: folderTone(i), lang: g.lang }));
  return group.of.subs.map((s, i) => ({ key: s.key, art: s.key, name: s.name ?? group.of.name, line: sizeWords(s.rows), tone: folderTone(group.at + i), lang: group.of.lang, to: s.to, note: s.note }));
}

/** What is read, in its box: where it is from, its name, its text, and the way on at its foot. `percent`: how far through it the reader is. */
export function ReadBox({ tone, from, fromLang, title, lang, id: given, heading: H = "h2", side, percent, foot, children }: { readonly tone: Tone; readonly from: ReactNode; readonly fromLang?: string | undefined; readonly title: ReactNode; readonly lang?: string | undefined; readonly id?: string; readonly heading?: "h1" | "h2"; readonly side?: ReactNode; readonly percent?: number; readonly foot?: ReactNode; readonly children: ReactNode }) {
  // Named by its own heading, whether or not the page needs that heading's id.
  const own = useId();
  const id = given ?? own;
  return (
    <article className={`vk-box fo-read ${toneClass(tone)}`} aria-labelledby={id}>
      <header className="fo-read-h">
        <div className="ln-grow">
          <p data-content lang={fromLang}>
            {from}
          </p>
          <H id={id} className="fo-read-t" data-content lang={lang}>
            {title}
          </H>
        </div>
        {side}
      </header>
      {percent === undefined ? null : (
        <span className="fo-read-p" aria-hidden="true">
          <i style={{ width: `${percent}%` }} />
        </span>
      )}
      <div className="fo-read-b">{children}</div>
      {foot === undefined || foot === null ? null : <footer className="fo-foot">{foot}</footer>}
    </article>
  );
}

/** The folder after this one. */
export function NextFolder({ groups, spot, to }: { readonly groups: readonly FolderGroup[]; readonly spot: Spot; readonly to: (key: string) => string }) {
  const all = inOrder(groups);
  const key = spot.folder !== null && hasFolders(spot.group) ? spot.folder.key : spot.group.key;
  const next = all[all.findIndex((f) => f.key === key) + 1];
  if (next === undefined) return null;
  return (
    <ScreenLink to={to(next.key)} className="ln-btn fo-next">
      <span>{next.name}</span>
      <ArrowRight aria-hidden="true" />
    </ScreenLink>
  );
}

/** A folder whose first thing is a lesson, asked for by its own address: the way to the lesson. */
export function LessonAsk({ spot, folder, tone, foot }: { readonly spot: Spot; readonly folder: Folder; readonly tone: Tone; readonly foot?: ReactNode }) {
  const lesson = folder.rows.find((r) => r.kind === "lesson");
  return (
    <ReadBox
      tone={tone}
      from={spot.group.name}
      fromLang={spot.group.lang}
      title={folder.name ?? spot.group.name}
      lang={spot.group.lang}
      foot={
        <>
          {foot}
          <span className="ln-grow" />
          <ScreenLink to={folder.to!} className="ln-btn ln-btn-pri">
            <BookOpen aria-hidden="true" />
            {FR.readLesson}
          </ScreenLink>
        </>
      }
    >
      <p>{lesson?.minutes === undefined ? (folder.note ?? sizeWords(folder.rows)) : fill(FR.lessonOf, { n: lesson.minutes })}</p>
    </ReadBox>
  );
}

/** Said where a chapter or a topic has nothing to read yet (owner, 1 Jan 2027). It goes by itself once a lesson is published. */
export const ReadingSoon = ({ text }: { readonly text: string }) => (
  <div className="fo-soon">
    <BookOpen aria-hidden="true" />
    <div>
      <b>{FR.soon}</b>
      <p>{text}</p>
    </div>
  </div>
);

/** A folder opened to read that has problems and no lesson: that the reading is to come, and the way to its problems. */
export function FolderSoon({ spot, folder, tone, next, practise }: { readonly spot: Spot; readonly folder: Folder; readonly tone: Tone; readonly next?: ReactNode; readonly practise: () => void }) {
  const size = sizeWords(folder.rows);
  return (
    <ReadBox
      tone={tone}
      from={folder.name === null ? FR.chapter : spot.group.name}
      fromLang={folder.name === null ? undefined : spot.group.lang}
      title={folder.name ?? spot.group.name}
      lang={spot.group.lang}
      foot={
        <>
          {next}
          <span className="ln-grow" />
          <button type="button" className="ln-btn ln-btn-pri" onClick={practise}>
            <CodeXml aria-hidden="true" />
            {fill(FR.practise, { n: size })}
          </button>
        </>
      }
    >
      <ReadingSoon text={fill(FR.soonRest, { n: size })} />
    </ReadBox>
  );
}

/** A problem's statement, read beside the folders. */
export function ProblemRead({ row, from, tone, next }: { readonly row: FolderRow; readonly from: string; readonly tone: Tone; readonly next?: ReactNode }) {
  const { t } = useLearn();
  const problem = useProblem(row.slug);
  const noLevel = useDifficultyHidden();
  const lang = langOf(problem.data?.textLanguage);
  const sources = useMemo(() => (problem.data === undefined ? null : sourcesOf({ kind: "problem", slug: row.slug }, problem.data, { refetch: () => void problem.refetch() })), [problem.data, problem.refetch, row.slug]);
  return (
    <ReadBox
      tone={tone}
      from={from}
      title={problem.data?.title ?? row.title}
      lang={problem.data === undefined ? row.lang : lang}
      side={row.difficulty === null || noLevel ? null : <span className={`pk-lv pk-lv-${row.difficulty}`}>{row.level ?? t(LEVEL_WORD[row.difficulty])}</span>}
      foot={
        <>
          {next}
          <span className="ln-grow" />
          <ScreenLink to={row.to} className="ln-btn ln-btn-pri">
            <CodeXml aria-hidden="true" />
            {row.kind === "problem" ? (row.status === "done" ? FR.again : FR.solve) : FR.answer}
          </ScreenLink>
        </>
      }
    >
      {problem.data !== undefined && sources !== null ? (
        <RichSourcesProvider value={sources}>
          <Statement question={problem.data.question} title={problem.data.title} lang={lang} />
        </RichSourcesProvider>
      ) : waitingForNetwork(problem) ? (
        <Offline waiting />
      ) : problem.isPending ? (
        <Loading shape="doc" />
      ) : isNotFound(problem.error) ? (
        <p>{FR.gone}</p>
      ) : (
        <Failed error={problem.error} onRetry={() => void problem.refetch()} retrying={problem.isFetching} headingLevel={3} />
      )}
    </ReadBox>
  );
}

/** What is asked, in its reading order: the statement, what goes in and comes out, two examples, the limits; a question's choices. */
export function Statement({ question: q, title, lang }: { readonly question: CandidateQuestion; readonly title: string; readonly lang: string }) {
  const copy = { label: FR.copy, done: FR.copied };
  const part = (name: string, text: string | null) =>
    text === null || text.trim() === "" ? null : (
      <section>
        <h3>{name}</h3>
        <div className="ln-md" data-content lang={lang}>
          <RichText source={text} copy={copy} />
        </div>
      </section>
    );
  return (
    <>
      {q.passage === null ? null : (
        <div className="ln-md fo-note" data-content lang={lang}>
          <RichText source={q.passage.text} copy={copy} />
          <QuestionFigures images={q.passage.images} passage />
        </div>
      )}
      <div className="ln-md" data-content lang={lang}>
        <RichText source={statementBody(q.stem, title)} copy={copy} />
        <QuestionFigures images={q.images} />
      </div>
      {q.kind === "mcq" ? (
        <ol className="fo-opts" data-content lang={lang}>
          {q.options.map((option, i) => (
            <li key={`${i}-${option}`}>
              <b aria-hidden="true">{String.fromCharCode(65 + i)}</b>
              <OptionText text={option} />
            </li>
          ))}
        </ol>
      ) : null}
      {q.kind !== "code" ? null : (
        <>
          {part(FR.input, q.inputFormat)}
          {part(FR.output, q.outputFormat)}
          {q.samples.slice(0, 2).map((sample, i) => (
            <section key={i}>
              <h3>{fill(FR.example, { n: i + 1 })}</h3>
              <div className="fo-ex">
                <div>
                  <span>{FR.input}</span>
                  <pre tabIndex={0} data-content>
                    {sample.input}
                  </pre>
                </div>
                <div>
                  <span>{FR.output}</span>
                  <pre tabIndex={0} data-content>
                    {sample.output}
                  </pre>
                </div>
                {sample.explanation === null || sample.explanation.trim() === "" ? null : (
                  <div className="ln-md" data-content lang={lang}>
                    <RichText source={sample.explanation} copy={copy} />
                  </div>
                )}
              </div>
            </section>
          ))}
          {part(FR.limits, q.constraints)}
        </>
      )}
    </>
  );
}

/** A heading with its folder's mark over a row of cards (`icon` cards are drawn under one for each group). */
export const GroupHeading = ({ id, group, tone }: { readonly id: string; readonly group: FolderGroup; readonly tone: Tone }) => (
  <h2 id={id} className={`fo-gr ${toneClass(tone)}`} data-content lang={group.lang}>
    <FolderIcon aria-hidden="true" />
    {group.name}
  </h2>
);
