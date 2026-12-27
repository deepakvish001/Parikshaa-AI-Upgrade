import { useCallback, useState, type ReactNode } from "react";
import { BookOpen, ChevronRight, CircleCheck, CircleHelp, CircleX, FileCode, Folder as FolderIcon, FolderCheck, FolderOpen, Table2 } from "lucide-react";
import type { Difficulty } from "../practice/client.ts";
import { Seg } from "@parikshaa/brand/kit";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEVEL_WORD } from "./course-parts.tsx";
import { deviceStore } from "./flag.ts";
import { byLevel, folderTone, hasFolders, keepMode, keptMode, rowsOf, tally, type Folder, type FolderGroup, type FolderRow, type LearnMode, type Tally } from "./folders.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { toneClass } from "./box.tsx";
import { art } from "./page-head.tsx";
import { count } from "./page-kit.tsx";
import { T } from "./text.ts";
import "./folders.css";

/**
 * The parts a page of folders is made of (folders.ts; docs/learn/mock-v7: `.hdr`, `.seg`, `.crm`, `.tree`): its head with
 * how much is done at each level, Read or Practise, where the learner is, and the folders themselves for the side bar.
 */

export const FP = {
  read: "Read",
  practise: "Practise",
  mode: "Read or practise",
  toPractise: "Back to the menu",
  toRead: "Read with folders",
  done: "{done} of {total} done",
  right: "{done} of {total} right",
} as const;

/** "76 of 1,426 done", or "right" for questions. */
export const doneWords = ({ done, total }: Tally, asks: boolean): string => `${count(done)} of ${count(total)} ${asks ? "right" : "done"}`;

/** What the learner last chose on this device, for every page of folders. */
export function useMode(): readonly [LearnMode, (mode: LearnMode) => void] {
  const [mode, setMode] = useState<LearnMode>(() => keptMode(deviceStore()));
  const change = useCallback((next: LearnMode) => {
    keepMode(deviceStore(), next);
    setMode(next);
  }, []);
  return [mode, change];
}

/** Easy 43/481, Medium 32/782, Hard 1/163. A learner who hides the level sees none. */
export function LevelCounts({ rows, className }: { readonly rows: readonly FolderRow[]; readonly className?: string }) {
  const { t } = useLearn();
  if (useDifficultyHidden()) return null;
  return (
    <span className={`fo-lvs${className === undefined ? "" : ` ${className}`}`}>
      {byLevel(rows).map((l) => (
        <span key={l.level} className={`pk-lv pk-lv-${l.level}`}>
          {l.name ?? t(LEVEL_WORD[l.level])}{" "}
          <span className="fo-lv-n">
            {l.done}/{count(l.total)}
          </span>
        </span>
      ))}
    </span>
  );
}

/** One bar in three parts, each as long as its level has problems and filled as far as they are done. For the eye: the counts say it. */
function LevelBar({ rows }: { readonly rows: readonly FolderRow[] }) {
  const hidden = useDifficultyHidden();
  const levels = byLevel(rows);
  const all = tally(rows);
  const parts: readonly (Tally & { readonly level: Difficulty | null })[] = hidden || levels.length === 0 ? [{ level: null, ...all }] : levels;
  return (
    <span className="fo-bar3" aria-hidden="true">
      {parts.map((p) => (
        <span key={p.level ?? "all"} className={p.level === null ? undefined : `fo-b-${p.level}`} style={{ flexGrow: p.total }}>
          <i style={{ width: `${p.total === 0 ? 0 : (p.done / p.total) * 100}%` }} />
        </span>
      ))}
    </span>
  );
}

/** The top of a page of folders: its picture, its name and its line, and how much of it is done. `under`: small links beneath the line. */
export function FolderHead({
  title,
  lang,
  line,
  picture,
  rows,
  asks = false,
  heading: H = "h1",
  under,
  side,
}: {
  readonly title: ReactNode;
  readonly lang?: string | undefined;
  readonly line?: ReactNode;
  readonly picture: string;
  readonly rows: readonly FolderRow[];
  readonly asks?: boolean;
  /** "p" where the page's own heading is under it (a lesson of the course). */
  readonly heading?: "h1" | "p";
  readonly under?: ReactNode;
  readonly side?: ReactNode;
}) {
  const all = tally(rows);
  return (
    <header className="vk-box fo-hdr">
      <img src={art(picture)} alt="" width="124" height="124" />
      <div className="fo-hdr-w">
        <H className="fo-title" data-content lang={lang}>
          {title}
        </H>
        {line === undefined || line === null || line === "" ? null : <p className="fo-line">{line}</p>}
        {under}
      </div>
      {all.total === 0 ? null : (
        <div className="fo-hdr-n">
          <div>
            <b>{doneWords(all, asks)}</b>
            <LevelCounts rows={rows} />
          </div>
          <LevelBar rows={rows} />
        </div>
      )}
      {side}
    </header>
  );
}

/** Read or practise: the two ways every page of folders has. */
export function ModeSwitch({ mode, onMode }: { readonly mode: LearnMode; readonly onMode: (mode: LearnMode) => void }) {
  return (
    <Seg<LearnMode>
      className="fo-seg"
      label={FP.mode}
      value={mode}
      onChange={onMode}
      items={[
        { id: "read", label: <><BookOpen aria-hidden="true" />{FP.read}</> },
        { id: "practise", label: <><Table2 aria-hidden="true" />{FP.practise}</> },
      ]}
    />
  );
}

export interface CrumbPart {
  readonly name: string;
  readonly go?: (() => void) | undefined;
  readonly to?: string | undefined;
  readonly lang?: string | undefined;
}

/** Where the learner is: the screen, the page, the folder, the folder in it. All but the last can be gone back to. */
export function Crumb({ parts }: { readonly parts: readonly CrumbPart[] }) {
  const { t } = useLearn();
  return (
    <nav className="fo-crumb" aria-label={t(T.breadcrumb)}>
      <ol>
        {parts.map((p, i) => (
          <li key={`${i}-${p.name}`} data-content lang={p.lang} aria-current={i === parts.length - 1 ? "page" : undefined}>
            {i === 0 ? null : <ChevronRight aria-hidden="true" />}
            {p.to !== undefined ? (
              <ScreenLink to={p.to}>{p.name}</ScreenLink>
            ) : p.go !== undefined ? (
              <button type="button" onClick={p.go}>
                {p.name}
              </button>
            ) : (
              <b>{p.name}</b>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}

/* ---------------- the folders, for the side bar ---------------- */

/** The folder's own icon: ticked when all of it is done, open while it is. */
export function FolderMark({ of, open }: { readonly of: Tally; readonly open: boolean }) {
  return of.total > 0 && of.done === of.total ? <FolderCheck aria-hidden="true" /> : open ? <FolderOpen aria-hidden="true" /> : <FolderIcon aria-hidden="true" />;
}

function RowMark({ row }: { readonly row: FolderRow }) {
  if (row.status === "done") return <CircleCheck aria-hidden="true" className="fo-ok" />;
  if (row.kind === "question" && row.status === "attempted") return <CircleX aria-hidden="true" className="fo-no" />;
  return row.kind === "lesson" ? <BookOpen aria-hidden="true" /> : row.kind === "problem" ? <FileCode aria-hidden="true" /> : <CircleHelp aria-hidden="true" />;
}

const STATE = { done: "done", attempted: "tried" } as const;
const KIND: Readonly<Record<FolderRow["kind"], string>> = { lesson: "Lesson", problem: "Problem", quiz: "Quiz", question: "Question" };

/**
 * The folders as a tree. `open` is the key of the folder that is open; its group is open with it. A folder that is read on a
 * page of its own (`Folder.to`) is a link to it, any other a button.
 */
export function FolderTree({
  groups,
  open,
  current,
  onOpen,
  rowTo,
  label = "Folders",
}: {
  readonly groups: readonly FolderGroup[];
  readonly open: string | null;
  /** The row on show. */
  readonly current?: Pick<FolderRow, "kind" | "slug"> | null;
  readonly onOpen: (key: string) => void;
  /** Where a row is read. */
  readonly rowTo: (row: FolderRow) => string;
  readonly label?: string;
}) {
  const files = (folder: Folder) => (
    <ul className="sf-in">
      {folder.rows.map((row) => (
        <li key={`${row.kind}-${row.slug}`}>
          <ScreenLink to={rowTo(row)} className={`sf-row fo-file${row.kind === "lesson" ? " fo-lesson" : ""}${row.status === "done" ? " fo-is-done" : ""}`} current={current?.kind === row.kind && current.slug === row.slug}>
            <RowMark row={row} />
            <span className="ln-sr">{`${KIND[row.kind]}:`}</span>{" "}
            <span data-content lang={row.lang}>
              {row.title}
            </span>
            {row.status === null ? null : (
              <>
                {" "}
                <span className="ln-sr">{`(${row.kind === "question" && row.status === "done" ? "right" : STATE[row.status]})`}</span>
              </>
            )}
          </ScreenLink>
        </li>
      ))}
    </ul>
  );
  const face = (name: string, of: Tally, isOpen: boolean, lang: string | undefined) => (
    <>
      <ChevronRight aria-hidden="true" className="sf-caret" />
      <FolderMark of={of} open={isOpen} />
      <span className="sf-name" data-content lang={lang}>
        {name}
      </span>
      {of.total === 0 ? null : (
        <span className="sf-n">
          <span aria-hidden="true">{`${of.done}/${of.total}`}</span>
          <span className="ln-sr">{`, ${of.done} of ${of.total} done`}</span>
        </span>
      )}
    </>
  );
  return (
    <ul aria-label={label}>
      {groups.map((group, i) => {
        const inner = group.subs.find((s) => s.key === open);
        const isOpen = group.key === open || inner !== undefined;
        return (
          <li key={group.key} className={toneClass(folderTone(i))}>
            <button type="button" className={`sf-row${isOpen ? " fo-open" : ""}`} aria-expanded={isOpen} onClick={() => onOpen(group.key)}>
              {face(group.name, tally(rowsOf(group)), isOpen, group.lang)}
            </button>
            {!isOpen ? null : !hasFolders(group) ? (
              files(group.subs[0] ?? { key: group.key, name: null, rows: [] })
            ) : (
              <ul className="sf-in">
                {group.subs.map((folder) => {
                  const on = folder.key === open;
                  const body = face(folder.name ?? group.name, tally(folder.rows), on, group.lang);
                  const className = `sf-row${on ? " fo-open" : ""}`;
                  return (
                    <li key={folder.key}>
                      {folder.to !== undefined && !on ? (
                        <ScreenLink to={folder.to} className={className}>
                          {body}
                        </ScreenLink>
                      ) : (
                        <button type="button" className={className} aria-expanded={on} onClick={() => onOpen(folder.key)}>
                          {body}
                        </button>
                      )}
                      {on ? files(folder) : null}
                    </li>
                  );
                })}
              </ul>
            )}
          </li>
        );
      })}
    </ul>
  );
}
