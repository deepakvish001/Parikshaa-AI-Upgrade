import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from "react";
import { Dialog } from "@parikshaa/brand/ui";
import { BookOpen, Check, ChevronRight, CirclePlay, Columns3, Lightbulb, Lock, Minus, NotebookPen, Shuffle, Star, X } from "lucide-react";
import type { NoteKind } from "../practice/client.ts";
import { useAddress } from "./address.ts";
import { Bar, Tag, toneClass, toneFor } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { LEVEL_WORD } from "./course-parts.tsx";
import { Failed, Loading, useLearnData, useLearnQuery, useLists, useNotes } from "./data.tsx";
import { deviceStore } from "./flag.ts";
import { FolderMark, LevelCounts } from "./folder-parts.tsx";
import { allRows, byLevel, folderTone, hasFolders, LEVELS, rowsOf, spotOf, tally, toggled, type Folder, type FolderGroup, type FolderRow } from "./folders.ts";
import { useDifficultyHidden } from "./hidden-tags.ts";
import { Choose, count, Finder } from "./page-kit.tsx";
import { saveLessonHere, savedLessonSlugs } from "./saved-lessons.ts";
import { tagWords } from "./tag-words.ts";
import { fill } from "./text.ts";

/**
 * Practise: the folders as a sheet (docs/learn/mock-v7, sheet.js). A line of tools (search, status, level, what is saved, a
 * problem at random, the columns), then every folder with how much of it is done; the one that is open has its rows in a
 * table. A search or a filter shows the rows that match from every folder instead. The folder and the filters are in the
 * address; the columns are kept on the device.
 */

export const FS = {
  searchProblems: "Search {n} problems",
  searchQuestions: "Search {n} questions",
  status: "Status",
  anyStatus: "Any status",
  todo: "Not done",
  done: "Done",
  notRight: "Not right yet",
  right: "Right",
  wrong: "Wrong",
  level: "Level",
  anyLevel: "Any level",
  saved: "Saved",
  random: "Random",
  columns: "Columns",
  clear: "Clear",
  clearAll: "Clear the filters",
  matches: "{n} matches",
  match: "1 match",
  none: "Nothing matches.",
  noneSaved: "Nothing saved yet. Press the star beside a problem and it comes here.",
  more: "Show more",
  shownOf: "{n} of {total}",
  empty: "Nothing here yet.",
  tryThis: "Try this one",
  another: "Another",
  close: "Close",
  allDone: "Everything here is done.",
  // the table
  colDone: "Status",
  colNo: "#",
  colProblem: "Problem",
  colQuestion: "Question",
  colTopic: "Topic",
  colLevel: "Level",
  colTime: "Time",
  colLearn: "Learn",
  colNote: "Note",
  colSaved: "Save",
  colOn: "Done on",
  colOpen: "Open",
  stDone: "Done",
  stRight: "Right",
  stTried: "Tried, not solved yet",
  stWrong: "Tried, not right yet",
  stLocked: "Needs Plus",
  stOpen: "Not started",
  markDone: "Mark {title} done",
  lessonTag: "Lesson",
  quizTag: "Quiz",
  minutes: "{n} min",
  lessonFor: "Lesson for {title}",
  editorial: "Editorial of {title}",
  editorialLocked: "Editorial of {title}: needs Plus",
  video: "Video for {title} (opens on another site)",
  addNote: "Add a note on {title}",
  openNote: "Open your note on {title}",
  save: "Save {title}",
  solve: "Solve",
  answer: "Answer",
  read: "Read",
  again: "Again",
  readFolder: "Read {name}",
  practiseFolder: "Practise {name}",
  practise: "Practise",
  failed: "That did not go through. Nothing is lost; try again.",
  // the note
  noteLabel: "Your note",
  notePlaceholder: "What tripped you up? What is the idea?",
  cancel: "Cancel",
  keep: "Save",
  noteSaved: "Note saved.",
  noteGone: "Note removed.",
  signIn: "Sign in to keep your progress",
} as const;

/* ---------------- the columns ---------------- */

const COLUMNS = [
  ["no", "Number"],
  ["topic", "Topic"],
  ["time", "Time"],
  ["learn", "Lesson and editorial"],
  ["note", "Note"],
  ["saved", "Save"],
  ["on", "Done on"],
] as const;
type Column = (typeof COLUMNS)[number][0];
const COLUMNS_KEY = "parikshaa.learn.sheet-columns";

/** The columns this device has taken away. */
function hiddenColumns(): ReadonlySet<Column> {
  try {
    const kept = (deviceStore()?.getItem(COLUMNS_KEY) ?? "").split(",");
    return new Set(COLUMNS.map(([id]) => id).filter((id) => kept.includes(id)));
  } catch {
    return new Set();
  }
}

/* ---------------- what is asked of the rows ---------------- */

export type Show = "all" | "todo" | "done" | "wrong";
export interface Filters {
  readonly q: string;
  readonly show: Show;
  /** 1 easy, 2 medium, 3 hard. */
  readonly level: "" | "1" | "2" | "3";
  readonly saved: boolean;
}

/** The filters an address asks for (`?q=&show=todo&level=1&saved=1`); anything else is no filter. */
export function filtersFrom(query: URLSearchParams): Filters {
  const show = query.get("show");
  const level = query.get("level");
  return {
    q: (query.get("q") ?? "").slice(0, 80),
    show: show === "todo" || show === "done" || show === "wrong" ? show : "all",
    level: level === "1" || level === "2" || level === "3" ? level : "",
    saved: query.get("saved") === "1",
  };
}
const isOn = (f: Filters): boolean => f.q.trim() !== "" || f.show !== "all" || f.level !== "" || f.saved;
export const NO_FILTER = { q: null, show: null, level: null, saved: null } as const;

/** Search words: lower case, without the marks a learner may leave out. */
const fold = (text: string): string => text.toLocaleLowerCase("en").normalize("NFKD").replace(/\p{M}/gu, "");

export function keeps(f: Filters, row: FolderRow, isSaved: (row: FolderRow) => boolean): boolean {
  const words = fold(f.q.trim());
  return (
    (words === "" || fold(row.title).includes(words)) &&
    (f.show === "all" || (f.show === "done" ? row.status === "done" : f.show === "wrong" ? row.status === "attempted" : row.status !== "done")) &&
    (f.level === "" || row.difficulty === LEVELS[Number(f.level) - 1]) &&
    (!f.saved || isSaved(row))
  );
}

/** Rows drawn at a time while a filter is on; more on asking. */
const CAP = 120;
const BOOKMARKS = "Bookmarks";
const day = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", timeZone: "UTC" });

/** What the learner has kept beside the rows: notes and saved ones, and how to change them. */
function useKept() {
  const { site, notify } = useLearn();
  const { signedIn, client } = useLearnData();
  const queryClient = useQueryClient();
  const notes = useNotes();
  const lists = useLists();
  const [lessons, setLessons] = useState(savedLessonSlugs);
  const noted = useMemo(() => new Set((notes.data ?? []).map((n) => `${n.kind}:${n.ref}`)), [notes.data]);
  const bookmarks = useMemo(() => new Set((lists.data ?? []).find((l) => l.name === BOOKMARKS)?.problems.map((p) => p.slug) ?? []), [lists.data]);
  const refresh = () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
  const onError = () => notify({ tone: "error", text: FS.failed });
  const bookmark = useMutation({
    mutationFn: ({ slug, on }: { readonly slug: string; readonly on: boolean }) => (on ? client.saveTo(BOOKMARKS, slug) : client.removeFrom(BOOKMARKS, slug)),
    onSettled: refresh,
    onError,
  });
  const markDone = useMutation({ mutationFn: (slug: string) => client.lessonDone(slug), onSettled: refresh, onError });
  return {
    signedIn,
    isNoted: (row: FolderRow) => noted.has(`${noteKind(row)}:${row.slug}`),
    isSaved: (row: FolderRow) => (row.kind === "lesson" ? lessons.has(row.slug) : bookmarks.has(row.slug)),
    // A lesson is saved on this device, signed out too; a problem's star is in the learner's lists.
    canSave: (row: FolderRow) => row.kind === "lesson" || signedIn,
    save: (row: FolderRow, on: boolean) => {
      if (row.kind !== "lesson") return bookmark.mutate({ slug: row.slug, on });
      saveLessonHere(row, on);
      setLessons(savedLessonSlugs());
    },
    markDone,
  };
}
type Kept = ReturnType<typeof useKept>;
const noteKind = (row: FolderRow): NoteKind => (row.kind === "lesson" ? "lesson" : "problem");

/* ---------------- the sheet ---------------- */

export interface FolderSheetProps {
  readonly groups: readonly FolderGroup[];
  /** Rows are questions with one right answer: "right" and "wrong", not "done". */
  readonly asks?: boolean;
  /** Before the search: Read or Practise. */
  readonly lead?: ReactNode;
  /** After the columns: what else the page can do. */
  readonly tools?: ReactNode;
  /** The button at a folder's end: read it, or practise all of it. None: no button. */
  readonly folderTo?: (key: string, name: string) => ReactNode;
  /** Under an open folder's name, above its rows; null for a folder with nothing but rows. */
  readonly folderTop?: (folder: Folder) => ReactNode;
}

export function FolderSheet({ groups, asks = false, lead, tools, folderTo, folderTop }: FolderSheetProps) {
  const [query, setQuery] = useAddress();
  const { notify } = useLearn();
  const kept = useKept();
  const noLevel = useDifficultyHidden();
  const filters = filtersFrom(query);
  const on = isOn(filters);
  const [cap, setCap] = useState(CAP);
  const [hidden, setHidden] = useState(hiddenColumns);
  const [picked, setPicked] = useState<FolderRow | null>(null);
  const [noting, setNoting] = useState<FolderRow | null>(null);
  const rows = useMemo(() => allRows(groups), [groups]);
  const saved = rows.filter(kept.isSaved).length;
  const open = spotOf(groups, query.get("at"));
  const openKey = open === null ? null : (open.folder?.key ?? open.group.key);
  const change = (next: Partial<Record<"q" | "show" | "level" | "saved", string | null>>) => {
    setCap(CAP);
    setQuery(next);
  };
  const onFolder = (key: string) => setQuery({ at: toggled(groups, openKey, key), read: null });
  const toggleColumn = (id: Column) => {
    const next = new Set(hidden);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setHidden(next);
    try {
      deviceStore()?.setItem(COLUMNS_KEY, [...next].join(","));
    } catch {
      // Storage refused: for this page only.
    }
  };
  const random = () => {
    const left = rows.filter((r) => r.status !== "done" && r.locked !== true && (picked === null || r.slug !== picked.slug));
    if (left.length === 0) {
      setPicked(null);
      notify({ tone: "info", text: FS.allDone });
    } else setPicked(left[Math.floor(Math.random() * left.length)]!);
  };
  const levels = noLevel ? [] : byLevel(rows);
  const shared: TableParts = { asks, hidden, kept, onNote: setNoting };
  const table = (own: readonly FolderRow[]) => <RowTable parts={shared} of={own} groups={[{ rows: own, from: 1 }]} />;
  // The rows that match, folder by folder, as many as are drawn.
  let room = cap;
  const matching = !on
    ? []
    : groups.map((group, at) => {
        const own = rowsOf(group).filter((r) => keeps(filters, r, kept.isSaved));
        const cut = own.slice(0, Math.max(0, room));
        room -= cut.length;
        return { group, at, all: own.length, rows: cut };
      });
  const found = matching.reduce((n, m) => n + m.all, 0);
  const drawn = matching.reduce((n, m) => n + m.rows.length, 0);
  return (
    <>
      <div className="fo-tools" role="search">
        {lead}
        <Finder className="fo-find" label={fill(asks ? FS.searchQuestions : FS.searchProblems, { n: count(rows.length) })} value={filters.q} onChange={(q) => change({ q })} />
        <Choose<Show>
          label={FS.status}
          value={filters.show}
          none="all"
          onChange={(show) => change({ show: show === "all" ? null : show })}
          options={asks ? [["all", FS.anyStatus], ["todo", FS.notRight], ["done", FS.right], ["wrong", FS.wrong]] : [["all", FS.anyStatus], ["todo", FS.todo], ["done", FS.done]]}
        />
        {levels.length < 2 ? null : <LevelChoice levels={levels} value={filters.level} onChange={(level) => change({ level })} />}
        <button type="button" className={`ln-btn fo-star${filters.saved ? " fo-on" : ""}`} aria-pressed={filters.saved} onClick={() => change({ saved: filters.saved ? null : "1" })}>
          <Star aria-hidden="true" />
          {FS.saved} <span className="fo-num">{saved}</span>
        </button>
        <button type="button" className="ln-btn" onClick={random}>
          <Shuffle aria-hidden="true" />
          {FS.random}
        </button>
        <Columns hidden={hidden} asks={asks} onToggle={toggleColumn} />
        {tools}
        {on ? (
          <button type="button" className="ln-btn" onClick={() => change(NO_FILTER)}>
            <X aria-hidden="true" />
            {FS.clear}
          </button>
        ) : null}
      </div>
      <p className="ln-sr" role="status">
        {on ? (found === 1 ? FS.match : fill(FS.matches, { n: found })) : ""}
      </p>
      <div className="fo-sheet">
        {/* A folder can have more than rows (a topic's theory and sets): then the folders stand without any. */}
        {rows.length === 0 && folderTop === undefined ? (
          <p className="vk-box fo-none">{FS.empty}</p>
        ) : on ? (
          <section className="vk-box" aria-label={FS.matches.replace("{n} ", "")}>
            {found === 0 ? (
              <div className="fo-none">
                <p>{filters.saved && filters.q.trim() === "" && filters.show === "all" && filters.level === "" ? FS.noneSaved : FS.none}</p>
                <button type="button" className="ln-btn ln-btn-sm" onClick={() => change(NO_FILTER)}>
                  {FS.clearAll}
                </button>
              </div>
            ) : (
              <>
                <RowTable parts={shared} of={rows} groups={matching.filter((m) => m.rows.length > 0).map((m, i, list) => ({ rows: m.rows, from: 1 + list.slice(0, i).reduce((n, x) => n + x.rows.length, 0), group: m.group, tone: m.at, onOpen: () => setQuery({ ...NO_FILTER, at: m.group.key }) }))} />
                {drawn >= found ? null : (
                  <div className="fo-foot">
                    <span className="ln-grow fo-num">{fill(FS.shownOf, { n: drawn, total: count(found) })}</span>
                    <button type="button" className="ln-btn ln-btn-sm" onClick={() => setCap(cap + CAP)}>
                      {FS.more}
                    </button>
                  </div>
                )}
              </>
            )}
          </section>
        ) : (
          <div className="vk-box fo-folders">
            {groups.map((group, at) => {
              const isOpen = open?.group === group;
              return (
                <section key={group.key} className={`fo-fd ${toneClass(folderTone(at))}${isOpen ? " fo-open" : ""}`} aria-label={group.name}>
                  <FolderLine heading="h2" name={group.name} lang={group.lang} rows={rowsOf(group)} open={isOpen} asks={asks} onToggle={() => onFolder(group.key)} end={folderTo?.(group.key, group.name)} />
                  {!isOpen ? null : !hasFolders(group) ? (
                    <>
                      {group.subs[0] === undefined ? null : folderTop?.(group.subs[0])}
                      {table(rowsOf(group))}
                    </>
                  ) : (
                    <div className="fo-subs">
                      {group.subs.map((folder) => {
                        const isIn = openKey === folder.key;
                        const name = folder.name ?? group.name;
                        return (
                          <section key={folder.key} className={`fo-fd${isIn ? " fo-open" : ""}`} aria-label={name}>
                            <FolderLine heading="h3" name={name} note={folder.note} lang={group.lang} rows={folder.rows} open={isIn} asks={asks} onToggle={() => onFolder(folder.key)} end={folderTo?.(folder.key, name)} />
                            {isIn ? (
                              <>
                                {folderTop?.(folder)}
                                {folder.rows.length > 0 ? table(folder.rows) : (folderTop?.(folder) ?? null) === null ? <p className="fo-none">{FS.empty}</p> : null}
                              </>
                            ) : null}
                          </section>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        )}
      </div>
      {picked === null ? null : <TryThis row={picked} onAnother={random} onClose={() => setPicked(null)} />}
      {noting === null ? null : <NoteDialog row={noting} onClose={() => setNoting(null)} />}
    </>
  );
}

function LevelChoice({ levels, value, onChange }: { readonly levels: ReturnType<typeof byLevel>; readonly value: Filters["level"]; readonly onChange: (level: string | null) => void }) {
  const { t } = useLearn();
  const options = levels.map((l) => [String(LEVELS.indexOf(l.level) + 1) as Filters["level"], l.name ?? t(LEVEL_WORD[l.level])] as const);
  return <Choose<Filters["level"]> label={FS.level} value={value} none="" onChange={(level) => onChange(level === "" ? null : level)} options={[["", FS.anyLevel], ...options]} />;
}

/** A folder's line: its name opens it; how much of it is done at each level, in a bar and in numbers; and what its end does. */
function FolderLine({ heading: H, name, note, lang, rows, open, asks, onToggle, end }: { readonly heading: "h2" | "h3"; readonly name: string; readonly note?: string | undefined; readonly lang: string | undefined; readonly rows: readonly FolderRow[]; readonly open: boolean; readonly asks: boolean; readonly onToggle: () => void; readonly end: ReactNode }) {
  const of = tally(rows);
  return (
    <div className="fo-fh">
      <H>
        <button type="button" aria-expanded={open} onClick={onToggle}>
          <ChevronRight aria-hidden="true" className="fo-caret" />
          <FolderMark of={of} open={open} />
          <span className="ln-grow">
            <span data-content lang={lang}>
              {name}
            </span>
            {note === undefined ? null : (
              <>
                {" "}
                <small>{note}</small>
              </>
            )}
          </span>
        </button>
      </H>
      <LevelCounts rows={rows} className="fo-fh-lvs" />
      {of.total === 0 ? null : (
        <>
          <Bar done={of.done} of={of.total} className="fo-fh-bar" />
          <span className="fo-fh-n">
            {of.done} of {of.total}
            {asks ? <span className="ln-sr"> right</span> : <span className="ln-sr"> done</span>}
          </span>
        </>
      )}
      {end === undefined || end === null ? null : <span className="fo-fh-end">{end}</span>}
    </div>
  );
}

/** What the table has beside a problem, to choose from. */
function Columns({ hidden, asks, onToggle }: { readonly hidden: ReadonlySet<Column>; readonly asks: boolean; readonly onToggle: (id: Column) => void }) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return undefined;
    const away = (event: PointerEvent) => {
      if (event.target instanceof Node && box.current?.contains(event.target) !== true) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  return (
    <div
      className="fo-cols"
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        event.stopPropagation();
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button type="button" className="ln-btn" ref={button} aria-expanded={open} aria-controls={id} onClick={() => setOpen(!open)}>
        <Columns3 aria-hidden="true" />
        {FS.columns}
      </button>
      <div id={id} className="fo-pop" role="group" aria-label={FS.columns} hidden={!open}>
        {COLUMNS.filter(([c]) => !asks || c !== "learn").map(([c, name]) => (
          <button key={c} type="button" role="checkbox" aria-checked={!hidden.has(c)} onClick={() => onToggle(c)}>
            {name}
            {hidden.has(c) ? null : <Check aria-hidden="true" />}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------------- the table ---------------- */

interface TableParts {
  readonly asks: boolean;
  readonly hidden: ReadonlySet<Column>;
  readonly kept: Kept;
  readonly onNote: (row: FolderRow) => void;
}
interface TableGroup {
  readonly rows: readonly FolderRow[];
  /** The number of its first row. */
  readonly from: number;
  /** While a filter is on: the folder the rows are of, and the way into it. */
  readonly group?: FolderGroup;
  readonly tone?: number;
  readonly onOpen?: () => void;
}

/** `of`: every row the table could have, by which a column with nothing to say is left out. */
function RowTable({ parts, of, groups }: { readonly parts: TableParts; readonly of: readonly FolderRow[]; readonly groups: readonly TableGroup[] }) {
  const { asks, hidden } = parts;
  const noLevel = useDifficultyHidden();
  const topics = useMemo(() => new Set(of.map((r) => r.topic)).size, [of]);
  const has = {
    no: !hidden.has("no"),
    topic: !hidden.has("topic") && topics > 1,
    level: !noLevel && of.some((r) => r.difficulty !== null),
    time: !hidden.has("time") && of.some((r) => r.minutes !== undefined),
    learn: !hidden.has("learn") && !asks,
    note: !hidden.has("note") && parts.kept.signedIn,
    saved: !hidden.has("saved") && (parts.kept.signedIn || of.some((r) => r.kind === "lesson")),
    on: !hidden.has("on") && of.some((r) => r.doneOn !== undefined),
  };
  return (
    <div className="fo-scroll">
      <table className="fo-t">
        <thead>
          <tr>
            <th scope="col" className="fo-c-st">
              <span className="ln-sr">{FS.colDone}</span>
            </th>
            {has.no ? (
              <th scope="col" className="fo-c-no fo-w2">
                {FS.colNo}
              </th>
            ) : null}
            <th scope="col">{asks ? FS.colQuestion : FS.colProblem}</th>
            {has.topic ? (
              <th scope="col" className="fo-c-topic fo-w3">
                {FS.colTopic}
              </th>
            ) : null}
            {has.level ? (
              <th scope="col" className="fo-c-lvl fo-w1">
                {FS.colLevel}
              </th>
            ) : null}
            {has.time ? (
              <th scope="col" className="fo-c-time fo-w2">
                {FS.colTime}
              </th>
            ) : null}
            {has.learn ? (
              <th scope="col" className="fo-c-learn fo-w2">
                {FS.colLearn}
              </th>
            ) : null}
            {has.note ? (
              <th scope="col" className="fo-c-ic fo-w2">
                {FS.colNote}
              </th>
            ) : null}
            {has.saved ? (
              <th scope="col" className="fo-c-ic">
                {FS.colSaved}
              </th>
            ) : null}
            {has.on ? (
              <th scope="col" className="fo-c-on fo-w4">
                {FS.colOn}
              </th>
            ) : null}
            <th scope="col" className="fo-c-go fo-w1">
              <span className="ln-sr">{FS.colOpen}</span>
            </th>
          </tr>
        </thead>
        {groups.map((g, i) => (
          <tbody key={g.group?.key ?? i}>
            {g.group === undefined ? null : (
              <tr className={`fo-gh ${toneClass(folderTone(g.tone ?? 0))}`}>
                <th scope="rowgroup" colSpan={12}>
                  <button type="button" onClick={g.onOpen}>
                    <FolderMark of={{ done: 0, total: 0 }} open={false} />
                    <span className="ln-grow" data-content lang={g.group.lang}>
                      {g.group.name}
                    </span>
                    <span className="fo-num">{`${tally(rowsOf(g.group)).done} of ${tally(rowsOf(g.group)).total}`}</span>
                    <ChevronRight aria-hidden="true" />
                  </button>
                </th>
              </tr>
            )}
            {g.rows.map((row, n) => (
              <Row key={`${row.kind}-${row.slug}`} row={row} no={g.from + n} has={has} parts={parts} />
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

type Has = Readonly<Record<"no" | "topic" | "level" | "time" | "learn" | "note" | "saved" | "on", boolean>>;

/** Where a row stands: ticked, tried, locked or untouched; a lesson can be ticked here, a problem only by solving it. */
function Standing({ row, asks, kept }: { readonly row: FolderRow; readonly asks: boolean; readonly kept: Kept }) {
  const done = row.status === "done";
  if (row.kind === "lesson" && kept.signedIn && row.locked !== true) {
    const marking = kept.markDone.isPending && kept.markDone.variables === row.slug;
    return (
      <button type="button" role="checkbox" className="fo-st fo-tick" aria-checked={done} disabled={done || marking} aria-label={fill(FS.markDone, { title: row.title })} onClick={() => kept.markDone.mutate(row.slug)}>
        {done ? <Check aria-hidden="true" /> : null}
      </button>
    );
  }
  const [cls, Icon, words] =
    done ? (["fo-st-y", Check, asks ? FS.stRight : FS.stDone] as const)
    : row.locked === true ? (["fo-st-l", Lock, FS.stLocked] as const)
    : row.status === "attempted" ? (asks ? (["fo-st-n", X, FS.stWrong] as const) : (["fo-st-t", Minus, FS.stTried] as const))
    : (["", null, FS.stOpen] as const);
  return (
    <span className={`fo-st ${cls}`} role="img" aria-label={words}>
      {Icon === null ? null : <Icon aria-hidden="true" />}
    </span>
  );
}

function Row({ row, no, has, parts: { asks, kept, onNote } }: { readonly row: FolderRow; readonly no: number; readonly has: Has; readonly parts: TableParts }) {
  const { t } = useLearn();
  const done = row.status === "done";
  const saved = kept.isSaved(row);
  const noted = kept.isNoted(row);
  const topic = row.topic === undefined ? null : tagWords(row.topic);
  return (
    <tr className={done ? "fo-is-done" : undefined}>
      <td className="fo-c-st">
        <Standing row={row} asks={asks} kept={kept} />
      </td>
      {has.no ? <td className="fo-c-no fo-w2">{no}</td> : null}
      <th scope="row" className="fo-c-name">
        <ScreenLink to={row.to} className="fo-link">
          <span data-content lang={row.lang}>
            {row.title}
          </span>
        </ScreenLink>
        {row.kind === "lesson" || row.kind === "quiz" ? <small className="fo-kind">{row.kind === "lesson" ? FS.lessonTag : FS.quizTag}</small> : null}
      </th>
      {has.topic ? <td className="fo-c-topic fo-w3">{topic === null ? null : <Tag tone={toneFor(topic)}>{topic}</Tag>}</td> : null}
      {has.level ? <td className="fo-c-lvl fo-w1">{row.difficulty === null ? null : <span className={`pk-lv pk-lv-${row.difficulty}`}>{row.level ?? t(LEVEL_WORD[row.difficulty])}</span>}</td> : null}
      {has.time ? <td className="fo-c-time fo-w2">{row.minutes === undefined ? null : fill(FS.minutes, { n: row.minutes })}</td> : null}
      {has.learn ? (
        <td className="fo-c-learn fo-w2">
          {row.lesson === undefined ? null : (
            <ScreenLink to={row.lesson} className="fo-ic ln-tone ln-t-violet" label={fill(FS.lessonFor, { title: row.title })}>
              <BookOpen aria-hidden="true" />
            </ScreenLink>
          )}
          {row.kind !== "problem" && row.kind !== "quiz" ? null : row.locked === true ? (
            <span className="fo-ic fo-off" role="img" aria-label={fill(FS.editorialLocked, { title: row.title })}>
              <Lock aria-hidden="true" />
            </span>
          ) : (
            <ScreenLink to={`problems/${encodeURIComponent(row.slug)}/editorial`} className="fo-ic ln-tone ln-t-sky" label={fill(FS.editorial, { title: row.title })}>
              <Lightbulb aria-hidden="true" />
            </ScreenLink>
          )}
          {row.video === undefined || row.video === null ? null : (
            <a className="fo-ic ln-tone ln-t-red" href={row.video} target="_blank" rel="noopener noreferrer" aria-label={fill(FS.video, { title: row.title })}>
              <CirclePlay aria-hidden="true" />
            </a>
          )}
        </td>
      ) : null}
      {has.note ? (
        <td className="fo-c-ic fo-w2">
          <button type="button" className={`fo-ic${noted ? " fo-noted" : ""}`} aria-label={fill(noted ? FS.openNote : FS.addNote, { title: row.title })} onClick={() => onNote(row)}>
            <NotebookPen aria-hidden="true" />
          </button>
        </td>
      ) : null}
      {has.saved ? (
        <td className="fo-c-ic">
          {!kept.canSave(row) ? null : (
            <button type="button" className={`fo-ic${saved ? " fo-saved" : ""}`} aria-pressed={saved} aria-label={fill(FS.save, { title: row.title })} onClick={() => kept.save(row, !saved)}>
              <Star aria-hidden="true" />
            </button>
          )}
        </td>
      ) : null}
      {has.on ? <td className="fo-c-on fo-w4">{row.doneOn === undefined ? null : <time dateTime={row.doneOn}>{day.format(new Date(`${row.doneOn}T00:00:00Z`))}</time>}</td> : null}
      <td className="fo-c-go fo-w1">
        <ScreenLink to={row.to} className="ln-btn ln-btn-sm" label={`${goWord(row, done)}: ${row.title}`}>
          {goWord(row, done)}
        </ScreenLink>
      </td>
    </tr>
  );
}
const goWord = (row: FolderRow, done: boolean): string => (done ? FS.again : row.kind === "lesson" ? FS.read : row.kind === "problem" ? FS.solve : FS.answer);

/* ---------------- a problem at random, and a note ---------------- */

function TryThis({ row, onAnother, onClose }: { readonly row: FolderRow; readonly onAnother: () => void; readonly onClose: () => void }) {
  const { t } = useLearn();
  const noLevel = useDifficultyHidden();
  return (
    <Dialog label={FS.tryThis} onClose={onClose} className="fo-dlg">
      <h2 className="fo-dlg-h">{FS.tryThis}</h2>
      <div className="fo-dlg-b">
        <p className="fo-dlg-t" data-content lang={row.lang}>
          {row.title}
        </p>
        <p className="fo-dlg-tags">
          {row.topic === undefined ? null : <Tag tone={toneFor(tagWords(row.topic))}>{tagWords(row.topic)}</Tag>}
          {row.difficulty === null || noLevel ? null : <span className={`pk-lv pk-lv-${row.difficulty}`}>{row.level ?? t(LEVEL_WORD[row.difficulty])}</span>}
        </p>
      </div>
      <div className="fo-foot">
        <button type="button" className="ln-btn" onClick={onAnother}>
          <Shuffle aria-hidden="true" />
          {FS.another}
        </button>
        <span className="ln-grow" />
        <button type="button" className="ln-btn" onClick={onClose}>
          {FS.close}
        </button>
        <ScreenLink to={row.to} className="ln-btn ln-btn-pri" onFollow={onClose}>
          {goWord(row, false)}
        </ScreenLink>
      </div>
    </Dialog>
  );
}

/** The learner's note on a row, where they are: the same note as on its own page and under Notes. */
function NoteDialog({ row, onClose }: { readonly row: FolderRow; readonly onClose: () => void }) {
  const { site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const kind = noteKind(row);
  const note = useLearnQuery(["note", kind, row.slug], (c) => c.note(kind, row.slug));
  const [typed, setTyped] = useState<string | null>(null);
  const body = typed ?? note.data?.body ?? "";
  const save = useMutation({
    mutationFn: () => client.saveNote(kind, row.slug, body.trim()),
    onSuccess: async () => {
      notify({ tone: "ok", text: body.trim() === "" ? FS.noteGone : FS.noteSaved });
      onClose();
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
    },
  });
  return (
    <Dialog label={row.title} onClose={onClose} className="fo-dlg">
      <h2 className="fo-dlg-h" data-content lang={row.lang}>
        {row.title}
      </h2>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          save.mutate();
        }}
      >
        <div className="fo-dlg-b">
          {note.isPending ? (
            <Loading shape="doc" />
          ) : note.isError ? (
            <Failed error={note.error} onRetry={() => void note.refetch()} retrying={note.isFetching} headingLevel={3} />
          ) : (
            <>
              <label className="ln-sr" htmlFor={`${id}-t`}>
                {FS.noteLabel}
              </label>
              <textarea id={`${id}-t`} className="ln-input" rows={6} maxLength={50_000} placeholder={FS.notePlaceholder} value={body} autoFocus onChange={(event) => setTyped(event.target.value)} />
            </>
          )}
          {save.isError ? <Failed error={save.error} onRetry={() => save.mutate()} retrying={save.isPending} headingLevel={3} /> : null}
        </div>
        <div className="fo-foot">
          <span className="ln-grow" />
          <button type="button" className="ln-btn" onClick={onClose}>
            {FS.cancel}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={save.isPending || note.data === undefined}>
            {FS.keep}
          </button>
        </div>
      </form>
    </Dialog>
  );
}
