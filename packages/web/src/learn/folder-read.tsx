import { useId, type ReactNode } from "react";
import { ArrowRight, BookOpen, CodeXml, Folder as FolderIcon } from "lucide-react";
import { toneClass } from "./box.tsx";
import { ChapterArt } from "./chapter-art.tsx";
import { ScreenLink } from "./context.tsx";
import { folderTone, hasFolders, inOrder, rowsOf, type Folder, type FolderGroup, type FolderRow, type Spot } from "./folders.ts";
import type { Tone } from "./screens.ts";
import { fill } from "./text.ts";
import "./folders.css";

/**
 * Read: what a page of folders shows beside them (docs/learn/mock-v7, reader.js): the folders as cards with our line
 * drawings, and what one is read in: a box with its name, its text and the way on. No problem is shown here, not even its
 * statement: a problem is its own page's, and Practise lists them.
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
  readLesson: "Read the lesson",
  soon: "Content coming soon",
  soonRest: "The reading for this chapter is on its way. {n} can be done now.",
  soonTopic: "The reading for this topic is on its way. {n} can be done now.",
  soonAlone: "The reading for this topic is on its way.",
  practise: "Practise {n}",
  chapter: "Chapter",
  lessonOf: "A lesson of {n} minutes, then its problems from easy to hard.",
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

/** What a card says of its folders in Read: their lessons, or that the reading is to come. */
export const readingWords = (folders: readonly Folder[]): string => sizeWords(folders.flatMap((f) => f.rows.filter((r) => r.kind === "lesson"))) || FR.soon;

/** The cards of a page's folders, or of one group's. `words`: what each says of what is in it. */
export function cardsOf(groups: readonly FolderGroup[], group: { readonly of: FolderGroup; readonly at: number } | null, words: (folders: readonly Folder[]) => string = readingWords): readonly FolderCard[] {
  if (group === null) return groups.map((g, i) => ({ key: g.key, art: g.name, name: g.name, line: words(g.subs), tone: folderTone(i), lang: g.lang }));
  return group.of.subs.map((s, i) => ({ key: s.key, art: s.key, name: s.name ?? group.of.name, line: s.note !== undefined && !s.rows.some((r) => r.kind === "lesson") ? "" : words([s]), tone: folderTone(group.at + i), lang: group.of.lang, to: s.to, note: s.note }));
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

/** A heading with its folder's mark over a row of cards (`icon` cards are drawn under one for each group). */
export const GroupHeading = ({ id, group, tone }: { readonly id: string; readonly group: FolderGroup; readonly tone: Tone }) => (
  <h2 id={id} className={`fo-gr ${toneClass(tone)}`} data-content lang={group.lang}>
    <FolderIcon aria-hidden="true" />
    {group.name}
  </h2>
);
