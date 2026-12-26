import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { useMutation, useQueryClient, type UseQueryResult } from "@tanstack/react-query";
import { NotebookPen, Pencil, Plus, Printer, X } from "lucide-react";
import { Empty } from "@parikshaa/brand/kit";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog } from "@parikshaa/brand/ui";
import type { Difficulty, Note, NoteKind, ProblemList } from "../practice/client.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, SignedOut, useLearnData, useLists, useNoteBook, useNotes, useOnline, useSettings, useTracks, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Bookmark, icon } from "./icons.tsx";
import { PageHead } from "./page-head.tsx";
import { Check, Finder, Level } from "./page-kit.tsx";
import { screenOn } from "./screen-on.ts";
import { screenById, type Tone, type Tri } from "./screens.ts";
import { A, fill } from "./text.ts";
import "./learn-mine.css";

/**
 * Meri lists and Notes (tracker row 140, K2-3; the mock's `ListsBody` and
 * `NotesBody`, docs/learn/mock-v3/app/src/screens/mine.tsx), on what the
 * practice site's API already does:
 *
 * - lists (`GET /lists`): Bookmarks and the learner's own lists, each with
 *   how much of it is solved; a problem taken out (`DELETE /lists/<list>/<problem>`);
 *   a new list made from problems already saved (`PUT /lists/<list>/<problem>`),
 *   since the API keeps a list only while it holds a problem;
 * - notes (`GET /notes`): on a problem, a lesson or a topic, newest first,
 *   searched on the page; read as Markdown drawn by the brand's renderer
 *   (elements, never HTML), written and deleted (`PUT /notes/<kind>/<ref>`,
 *   an empty note is deleted); a topic note made here; a track's notes on
 *   one page to print or save as a PDF (`GET /notes/book`).
 *
 * The mock's public lists and share links, a line of the learner's own on a
 * problem in a list, an empty list, and the "drafted by Sahayak" mark have no
 * backend yet (Kadam 3/4). Sahayak's note draft (`POST /tutor/notes`, paid in
 * credits) comes with the Sahayak panel (K2-6). Notes on a problem or a lesson
 * are written on its page; those pages come to Learn in K2-4 and K2-5.
 */

export const M = {
  // lists
  listsSub: ["Bookmarks, and lists you make: for a company's test, a weak topic, a Sunday's revision."],
  yourLists: ["Your lists"],
  newList: ["New list"],
  bookmarks: ["Bookmarks"],
  colProblem: ["Problem"],
  colLevel: ["Difficulty"],
  colStatus: ["Status"],
  colOut: ["Take out"],
  solvedOf: ["{solved} of {n} solved"],
  emptyList: ["Nothing saved yet"],
  emptyListBody: ["Save a problem from its page with the bookmark, and it shows here."],
  solved: ["Solved"],
  notSolved: ["Not solved yet"],
  remove: ["Take {title} out of {list}"],
  removed: ["{title} is out of {list}."],
  name: ["Name"],
  nameHint: ["Letters, digits and spaces, up to 60."],
  taken: ["You have a list by this name."],
  pick: ["Problems to put in it"],
  pickHint: ["A list starts with at least one problem; add more from a problem's page."],
  noSaved: ["A list starts from your saved problems: save one first, with the bookmark on its page."],
  create: ["Make the list"],
  cancel: ["Cancel"],
  created: ["List made: {name}."],
  listsSignIn: ["Sign in to see your lists"],
  // notes
  notesSub: ["Your own words on a problem, a lesson or any topic. A note on a problem also comes back with it in revision."],
  search: ["Search notes"],
  newNote: ["New note on a topic"],
  topic: ["Topic"],
  topicHint: ["For example: Overflow checklist"],
  write: ["Write"],
  kProblem: ["Problem"],
  kLesson: ["Lesson"],
  kTopic: ["Topic"],
  edited: ["Edited {date}"],
  edit: ["Edit"],
  save: ["Save"],
  saved: ["Note saved."],
  body: ["Your note"],
  bodyHint: ["Markdown works: **bold**, `code`, lists, and code blocks between ``` lines."],
  del: ["Delete note"],
  delAsk: ["Delete “{title}”? It cannot be brought back."],
  deleted: ["Note deleted."],
  linked: ["Linked"],
  openProblem: ["Open the problem"],
  openLesson: ["Open the lesson"],
  revisionCard: ["Revision"],
  noNotes: ["No notes yet"],
  noNotesBody: ["Write one on a topic here, or on a problem or a lesson from its page."],
  noMatch: ["No note has these words."],
  notesSignIn: ["Sign in to see your notes"],
  book: ["A track's notes on one page"],
  bookHint: ["To print, or to save as a PDF."],
  track: ["Track"],
  bookGo: ["Open"],
  print: ["Print or save as PDF"],
  bookBack: ["Back to notes"],
  bookEmpty: ["No notes on this track yet."],
  topicNotes: ["Topic notes"],
} as const satisfies Record<string, Tri>;

// Today's practice pages import these two from lucide-react; drawn here, no chunk of theirs moves (icons.tsx).
const ArrowLeft = icon(
  "arrow-left",
  <>
    <path d="m12 19-7-7 7-7" />
    <path d="M19 12H5" />
  </>,
);
const Trash2 = icon(
  "trash-2",
  <>
    <path d="M10 11v6" />
    <path d="M14 11v6" />
    <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
    <path d="M3 6h18" />
    <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
  </>,
);

const LEVEL_WORD: Record<Difficulty, Tri> = { easy: A.easy, medium: A.medium, hard: A.hard };
const KIND_WORD: Record<NoteKind, Tri> = { problem: M.kProblem, lesson: M.kLesson, topic: M.kTopic };
/** The colours lists take in turn: Bookmarks, always first, in gold. */
const TONES: readonly Tone[] = ["gold", "blue", "teal", "violet", "pink", "green"];
/** What the API takes as a list's name. */
export const LIST_NAME = /^[\p{L}\p{N} _\-'&()]{1,60}$/u;
const BOOKMARKS = "Bookmarks";

/** A date in the learner's words, kept apart so the page's images can hold it still (`.ln-dated`). */
function Dated({ at }: { readonly at: string }) {
  return <span className="ln-dated">{new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(at))}</span>;
}

/** A page's top, the same before its data is in and after. */
function Head({ id, children }: { readonly id: "lists" | "notes"; readonly children?: ReactNode }) {
  const { t } = useLearn();
  return (
    <PageHead title={t(screenById(id)!.title)} sub={t(id === "lists" ? M.listsSub : M.notesSub)} tone={id === "lists" ? "blue" : "orange"} picture={id === "lists" ? "books" : "book"}>
      {children}
    </PageHead>
  );
}

function Frame({ id, children }: { readonly id: "lists" | "notes"; readonly children: ReactNode }) {
  return (
    <div className="pk-page-body">
      <Head id={id} />
      {children}
    </div>
  );
}

/** The four states before a page's data is in (DESIGN-SYSTEM §9); null once it is. */
function useStates(id: "lists" | "notes", query: UseQueryResult<unknown>, signInTitle: Tri): ReactNode {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  if (!signedIn) return <Frame id={id}>{<SignedOut title={t(signInTitle)} />}</Frame>;
  if (waitingForNetwork(query)) return <Frame id={id}>{<Offline waiting />}</Frame>;
  if (query.isPending) return <Frame id={id}>{<Loading shape={id === "lists" ? "cards" : "doc"} />}</Frame>;
  if (query.isError) return <Frame id={id}>{<Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} />}</Frame>;
  return null;
}

/* ================= lists ================= */

export function Lists() {
  const lists = useLists();
  const online = useOnline();
  const state = useStates("lists", lists, M.listsSignIn);
  if (state !== null || lists.data === undefined) return state;
  return <ListsPage lists={lists.data} offline={!online} />;
}

function ListsPage({ lists, offline }: { readonly lists: readonly ProblemList[]; readonly offline: boolean }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [chosen, setChosen] = useState<string | null>(null);
  const [making, setMaking] = useState(false);
  const list = lists.find((l) => l.name === chosen) ?? lists[0];
  const nameOf = (name: string) => (name === BOOKMARKS ? t(M.bookmarks) : name);
  const remove = useMutation({
    mutationFn: ({ list: from, slug }: { readonly list: string; readonly slug: string; readonly title: string }) => client.removeFrom(from, slug),
    onSuccess: (_, { list: from, title }) => notify({ tone: "ok", text: fill(t(M.removed), { title, list: nameOf(from) }) }),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site] }),
  });

  return (
    <div className="pk-page-body">
      {offline ? <Offline /> : null}
      <Head id="lists">
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => setMaking(true)} aria-haspopup="dialog" disabled={offline}>
          <Plus aria-hidden="true" />
          {t(M.newList)}
        </button>
      </Head>

      <ul className="lm-lists" aria-label={t(M.yourLists)}>
        {lists.map((l, i) => (
          <li key={l.name}>
            <button type="button" className={`lm-list ln-tone ln-t-${TONES[i % TONES.length]!}`} aria-pressed={l === list} onClick={() => setChosen(l.name)}>
              <b className="lm-list-name">
                {l.name === BOOKMARKS ? <Bookmark aria-hidden="true" /> : null}
                {nameOf(l.name)}
              </b>
              <span className="lm-list-foot">
                <span className="lm-bar" aria-hidden="true">
                  <i style={{ width: `${l.problems.length === 0 ? 0 : Math.round((l.solved / l.problems.length) * 100)}%` }} />
                </span>
                <span>{fill(t(M.solvedOf), { solved: l.solved, n: l.problems.length })}</span>
              </span>
            </button>
          </li>
        ))}
      </ul>

      {list === undefined ? null : (
        <section aria-labelledby={`${id}-list`}>
          <h2 className="pk-h" id={`${id}-list`}>
            {nameOf(list.name)}
          </h2>
          {list.problems.length === 0 ? (
            <Empty icon={<Bookmark />} title={t(M.emptyList)} body={t(M.emptyListBody)} headingLevel={3} />
          ) : (
            <div className="pk-rows-box">
              <table className="pk-rows" aria-labelledby={`${id}-list`}>
                <thead>
                  <tr>
                    <th scope="col" className="pk-c-st">
                      <span className="ln-sr">{t(M.colStatus)}</span>
                    </th>
                    <th scope="col">{t(M.colProblem)}</th>
                    <th scope="col" className="pk-c-lvl pk-end">
                      {t(M.colLevel)}
                    </th>
                    <th scope="col" className="pk-c-act">
                      <span className="ln-sr">{t(M.colOut)}</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {list.problems.map((p) => {
                    const out = fill(t(M.remove), { title: p.title, list: nameOf(list.name) });
                    return (
                      <tr key={p.slug}>
                        <td className={p.solved ? "lm-solved" : undefined}>
                          {p.solved ? <Check aria-hidden="true" /> : <span aria-hidden="true">–</span>}
                          <span className="ln-sr">{t(p.solved ? M.solved : M.notSolved)}</span>
                        </td>
                        <td>
                          <ScreenLink to={`problems/${encodeURIComponent(p.slug)}`} className="pk-row-link">
                            {p.title}
                          </ScreenLink>
                        </td>
                        <td className="pk-end">
                          <Level of={p.difficulty} name={t(LEVEL_WORD[p.difficulty])} />
                        </td>
                        <td className="pk-c-act">
                          <button type="button" className="ln-icon-btn ln-sm" aria-label={out} title={out} disabled={offline || remove.isPending} onClick={() => remove.mutate({ list: list.name, slug: p.slug, title: p.title })}>
                            <X aria-hidden="true" />
                          </button>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
          {remove.isError ? <Failed error={remove.error} onRetry={() => (remove.variables === undefined ? undefined : remove.mutate(remove.variables))} headingLevel={3} /> : null}
        </section>
      )}
      {making ? <NewList lists={lists} onClose={() => setMaking(false)} onMade={setChosen} /> : null}
    </div>
  );
}

/** Every problem saved in any list, once, in the order first met. */
export function savedProblems(lists: readonly ProblemList[]): readonly { readonly slug: string; readonly title: string }[] {
  const seen = new Map<string, string>();
  for (const l of lists) for (const p of l.problems) if (!seen.has(p.slug)) seen.set(p.slug, p.title);
  return [...seen].map(([slug, title]) => ({ slug, title }));
}

/** A new list: a name and the saved problems it starts with (the API keeps a list only while it holds one). */
function NewList({ lists, onClose, onMade }: { readonly lists: readonly ProblemList[]; readonly onClose: () => void; readonly onMade: (name: string) => void }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [name, setName] = useState("");
  const [picked, setPicked] = useState<readonly string[]>([]);
  const saved = savedProblems(lists);
  const clean = name.trim();
  const taken = clean !== "" && lists.some((l) => l.name.toLowerCase() === clean.toLowerCase());
  const ready = LIST_NAME.test(clean) && !taken && picked.length > 0;
  const make = useMutation({
    mutationFn: async () => {
      for (const slug of picked) await client.saveTo(clean, slug);
    },
    onSuccess: () => {
      onMade(clean);
      onClose();
      notify({ tone: "ok", text: fill(t(M.created), { name: clean }) });
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site] }),
  });
  return (
    <Dialog label={t(M.newList)} onClose={onClose} className="lm-dialog">
      <form
        className="lm-form"
        onSubmit={(event) => {
          event.preventDefault();
          if (ready) make.mutate();
        }}
      >
        <h2 className="ln-h3">{t(M.newList)}</h2>
        <label className="ln-field">
          <span>{t(M.name)}</span>
          <input className="ln-input" value={name} maxLength={60} onChange={(event) => setName(event.target.value)} aria-describedby={`${id}-hint`} aria-invalid={taken} required />
        </label>
        <p id={`${id}-hint`} className={taken ? "lm-bad" : "lm-fine ln-faint"}>
          {taken ? t(M.taken) : t(M.nameHint)}
        </p>
        {saved.length === 0 ? (
          <p className="lm-fine">{t(M.noSaved)}</p>
        ) : (
          <fieldset className="lm-pick" aria-describedby={`${id}-pick`}>
            <legend>{t(M.pick)}</legend>
            <p className="lm-fine ln-faint" id={`${id}-pick`}>
              {t(M.pickHint)}
            </p>
            {saved.map((p) => (
              <label key={p.slug} className="lm-pick-row">
                <input type="checkbox" checked={picked.includes(p.slug)} onChange={(event) => setPicked(event.target.checked ? [...picked, p.slug] : picked.filter((s) => s !== p.slug))} />
                <span>{p.title}</span>
              </label>
            ))}
          </fieldset>
        )}
        {make.isError ? <Failed error={make.error} onRetry={() => make.mutate()} headingLevel={3} /> : null}
        <div className="lm-row lm-end">
          <button type="button" className="ln-btn ln-btn-ghost" onClick={onClose}>
            {t(M.cancel)}
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={!ready || make.isPending}>
            {t(M.create)}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

/* ================= notes ================= */

/** A note's place: a problem's or a lesson's address; a topic by its name (the API files it under the name's slug). */
export const noteKey = (note: Pick<Note, "kind" | "ref" | "title">): string => (note.kind === "topic" ? `topic:${note.title.trim().toLowerCase()}` : `${note.kind}:${note.ref}`);
/** What the API is given for a note: a topic by its name, so the name stays its title. */
const refOf = (note: Pick<Note, "kind" | "ref" | "title">): string => (note.kind === "topic" ? note.title : note.ref);

/** The notes with every word typed, in the title or the note. */
export function findNotes(notes: readonly Note[], query: string): readonly Note[] {
  const words = query.trim().toLowerCase().split(/\s+/).filter((w) => w !== "");
  if (words.length === 0) return notes;
  return notes.filter((n) => {
    const text = `${n.title}\n${n.body}`.toLowerCase();
    return words.every((w) => text.includes(w));
  });
}

export function Notes() {
  const notes = useNotes();
  const online = useOnline();
  const state = useStates("notes", notes, M.notesSignIn);
  if (state !== null || notes.data === undefined) return state;
  return <NotesPage notes={notes.data} offline={!online} />;
}

type Draft = Pick<Note, "kind" | "ref" | "title" | "body">;

function NotesPage({ notes, offline }: { readonly notes: readonly Note[]; readonly offline: boolean }) {
  const { t, site, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [query, setQuery] = useState("");
  const [chosen, setChosen] = useState<string | null>(null);
  // A topic note being written for the first time: not in the list until saved.
  const [fresh, setFresh] = useState<Draft | null>(null);
  const [editing, setEditing] = useState(false);
  const [topic, setTopic] = useState("");
  const [asking, setAsking] = useState(false);
  const [book, setBook] = useState<string | null>(null);
  const paper = useRef<HTMLHeadingElement>(null);
  const moved = useRef(false);
  const found = findNotes(notes, query);
  const current: Draft | null = fresh ?? found.find((n) => noteKey(n) === chosen) ?? found[0] ?? null;
  const currentNote = fresh === null ? (notes.find((n) => current !== null && noteKey(n) === noteKey(current)) ?? null) : null;

  useEffect(() => {
    if (!moved.current) return;
    moved.current = false;
    paper.current?.focus();
  });

  const pick = (key: string) => {
    setFresh(null);
    setEditing(false);
    setChosen(key);
    moved.current = true;
  };
  const del = useMutation({
    mutationFn: (note: Draft) => client.saveNote(note.kind, refOf(note), ""),
    onSuccess: () => {
      setAsking(false);
      setChosen(null);
      notify({ tone: "ok", text: t(M.deleted) });
    },
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site] }),
  });

  if (book !== null) return <NoteBookView track={book} onBack={() => setBook(null)} />;

  return (
    <div className="pk-page-body">
      {offline ? <Offline /> : null}
      <Head id="notes" />

      <div className="lm-notes">
        <aside className="lm-side" aria-label={t(screenById("notes")?.title ?? M.kTopic)}>
          <Finder label={t(M.search)} value={query} onChange={setQuery} />
          <form
            className="lm-new pk-box"
            onSubmit={(event) => {
              event.preventDefault();
              const name = topic.trim();
              if (name === "") return;
              const draft: Draft = { kind: "topic", ref: name, title: name, body: "" };
              const had = notes.find((n) => noteKey(n) === noteKey(draft));
              setQuery("");
              setTopic("");
              if (had === undefined) {
                setFresh(draft);
                setChosen(null);
              } else {
                setFresh(null);
                setChosen(noteKey(had));
              }
              setEditing(true);
            }}
          >
            <label className="ln-field">
              <span>{t(M.newNote)}</span>
              <span className="lm-new-row">
                <input className="ln-input" value={topic} maxLength={80} placeholder={t(M.topicHint)} onChange={(event) => setTopic(event.target.value)} />
                <button type="submit" className="ln-btn" disabled={topic.trim() === "" || offline}>
                  <Plus aria-hidden="true" />
                  {t(M.write)}
                </button>
              </span>
            </label>
          </form>
          {notes.length > 0 && found.length === 0 ? <p className="lm-fine ln-faint">{t(M.noMatch)}</p> : null}
          {found.length === 0 ? null : (
            <ul className="lm-note-list">
              {found.map((n) => (
                <li key={noteKey(n)}>
                  <button type="button" className="lm-note-item" aria-current={current !== null && fresh === null && noteKey(n) === noteKey(current) ? "true" : undefined} onClick={() => pick(noteKey(n))}>
                    <b>{n.title}</b>
                    <span className="ln-faint">
                      {t(KIND_WORD[n.kind])}
                      {n.updatedAt === null ? null : (
                        <>
                          {" · "}
                          <Dated at={n.updatedAt} />
                        </>
                      )}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <BookPicker onOpen={setBook} />
        </aside>

        {current === null ? (
          <div className="lm-paper">
            <Empty icon={<NotebookPen />} title={t(M.noNotes)} body={t(M.noNotesBody)} />
          </div>
        ) : (
          <article className="lm-paper" aria-labelledby={`${id}-note`}>
            <div className="lm-paper-top">
              <span className="lm-kind">{t(KIND_WORD[current.kind])}</span>
              {currentNote === null || currentNote.updatedAt === null ? null : (
                <span className="ln-faint">
                  {fill(t(M.edited), { date: "\u0000" })
                    .split("\u0000")
                    .flatMap((part, i) => (i === 0 ? [part] : [<Dated key={i} at={currentNote.updatedAt!} />, part]))}
                </span>
              )}
            </div>
            <h2 className="lm-note-h" id={`${id}-note`} ref={paper} tabIndex={-1}>
              {current.title}
            </h2>
            {editing ? (
              <NoteEditor
                key={noteKey(current)}
                note={current}
                offline={offline}
                onCancel={() => {
                  setEditing(false);
                  setFresh(null);
                }}
                onSaved={(saved) => {
                  setEditing(false);
                  setFresh(null);
                  setChosen(noteKey(saved));
                  notify({ tone: "ok", text: t(M.saved) });
                }}
              />
            ) : (
              <>
                <div data-content>
                  <Markdown source={current.body} className="ln-md" />
                </div>
                <Linked note={current} />
                <div className="lm-row">
                  <button type="button" className="ln-btn" onClick={() => setEditing(true)} disabled={offline}>
                    <Pencil aria-hidden="true" />
                    {t(M.edit)}
                  </button>
                  <button type="button" className="ln-btn ln-btn-ghost lm-danger" onClick={() => setAsking(true)} aria-haspopup="dialog" disabled={offline}>
                    <Trash2 aria-hidden="true" />
                    {t(M.del)}
                  </button>
                </div>
              </>
            )}
          </article>
        )}
      </div>

      {asking && current !== null ? (
        <Dialog label={t(M.del)} onClose={() => setAsking(false)} className="lm-dialog">
          <h2 className="ln-h3">{t(M.del)}</h2>
          <p>{fill(t(M.delAsk), { title: current.title })}</p>
          {del.isError ? <Failed error={del.error} onRetry={() => del.mutate(current)} headingLevel={3} /> : null}
          <div className="lm-row lm-end">
            <button type="button" className="ln-btn ln-btn-ghost" onClick={() => setAsking(false)}>
              {t(M.cancel)}
            </button>
            <button type="button" className="ln-btn ln-btn-pri lm-danger-btn" disabled={del.isPending} onClick={() => del.mutate(current)}>
              <Trash2 aria-hidden="true" />
              {t(M.del)}
            </button>
          </div>
        </Dialog>
      ) : null}
    </div>
  );
}

/** Where a note belongs: its problem (and that problem's revision) or its lesson, at their addresses on this site. */
function Linked({ note }: { readonly note: Draft }) {
  const { t } = useLearn();
  if (note.kind === "topic") return null;
  const to = `${note.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(note.ref)}`;
  const config = useSettings();
  return (
    <div className="lm-links">
      <span className="ln-eyebrow">{t(M.linked)}</span>
      <ScreenLink to={to} className="lm-chip">
        {t(note.kind === "lesson" ? M.openLesson : M.openProblem)}
        <ArrowRight aria-hidden="true" />
      </ScreenLink>
      {note.kind === "problem" && screenOn(config, "revision") ? (
        <ScreenLink to="revision" className="lm-chip">
          {t(M.revisionCard)}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      ) : null}
    </div>
  );
}

function NoteEditor({ note, offline, onCancel, onSaved }: { readonly note: Draft; readonly offline: boolean; readonly onCancel: () => void; readonly onSaved: (saved: Note) => void }) {
  const { t, site } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const id = useId();
  const [body, setBody] = useState(note.body);
  const box = useRef<HTMLTextAreaElement>(null);
  useEffect(() => box.current?.focus(), []);
  const save = useMutation({
    mutationFn: () => client.saveNote(note.kind, refOf(note), body, note.kind === "topic" ? note.title : undefined),
    onSuccess: async (saved) => {
      await queryClient.invalidateQueries({ queryKey: ["practice", site] });
      onSaved(saved);
    },
  });
  return (
    <form
      className="lm-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (body.trim() !== "") save.mutate();
      }}
    >
      <label className="ln-field">
        <span>{t(M.body)}</span>
        <textarea ref={box} className="ln-input lm-text" value={body} rows={12} maxLength={50_000} onChange={(event) => setBody(event.target.value)} aria-describedby={`${id}-hint`} />
      </label>
      <p className="lm-fine ln-faint" id={`${id}-hint`}>
        {t(M.bodyHint)}
      </p>
      {save.isError ? <Failed error={save.error} onRetry={() => save.mutate()} headingLevel={3} /> : null}
      <div className="lm-row">
        <button type="submit" className="ln-btn ln-btn-pri" disabled={body.trim() === "" || save.isPending || offline}>
          {t(M.save)}
        </button>
        <button type="button" className="ln-btn ln-btn-ghost" onClick={onCancel}>
          {t(M.cancel)}
        </button>
      </div>
    </form>
  );
}

/** Choose a track, to read its notes on one page. Nothing shows while the site has no track. */
function BookPicker({ onOpen }: { readonly onOpen: (track: string) => void }) {
  const { t } = useLearn();
  const tracks = useTracks();
  const [track, setTrack] = useState("");
  const all = tracks.data ?? [];
  if (all.length === 0) return null;
  const chosen = track || all[0]!.slug;
  return (
    <form
      className="lm-book pk-box"
      onSubmit={(event) => {
        event.preventDefault();
        onOpen(chosen);
      }}
    >
      <b className="lm-book-h">
        <Printer aria-hidden="true" />
        {t(M.book)}
      </b>
      <p className="lm-fine ln-faint">{t(M.bookHint)}</p>
      <span className="lm-new-row">
        <label className="ln-sr" htmlFor="lm-book-track">
          {t(M.track)}
        </label>
        <select id="lm-book-track" className="ln-input" value={chosen} onChange={(event) => setTrack(event.target.value)}>
          {all.map((tr) => (
            <option key={tr.slug} value={tr.slug}>
              {tr.title}
            </option>
          ))}
        </select>
        <button type="submit" className="ln-btn">
          {t(M.bookGo)}
        </button>
      </span>
    </form>
  );
}

/** A track's notes, module by module, then the topic notes: printed, or saved as a PDF by the browser. */
function NoteBookView({ track, onBack }: { readonly track: string; readonly onBack: () => void }) {
  const { t } = useLearn();
  const book = useNoteBook(track);
  const back = (
    <button type="button" className="ln-btn ln-btn-ghost lm-noprint" onClick={onBack}>
      <ArrowLeft aria-hidden="true" />
      {t(M.bookBack)}
    </button>
  );
  if (book.isPending) {
    return (
      <div className="ln-stack">
        {back}
        <Loading shape="doc" />
      </div>
    );
  }
  if (book.isError) {
    return (
      <div className="ln-stack">
        {back}
        <Failed error={book.error} onRetry={() => void book.refetch()} retrying={book.isFetching} />
      </div>
    );
  }
  const b = book.data;
  const empty = b.modules.length === 0 && b.topics.length === 0;
  return (
    <article className="ln-stack lm-bookview" aria-labelledby="lm-book-h">
      <div className="lm-row lm-noprint">
        {back}
        <span className="ln-grow" />
        <button type="button" className="ln-btn ln-btn-pri" onClick={() => window.print()} disabled={empty}>
          <Printer aria-hidden="true" />
          {t(M.print)}
        </button>
      </div>
      <header>
        <p className="ln-eyebrow">{t(screenById("notes")?.title ?? M.kTopic)}</p>
        <h1 className="ln-page-h1" id="lm-book-h">
          {b.track.title}
        </h1>
      </header>
      {empty ? <p className="ln-faint">{t(M.bookEmpty)}</p> : null}
      {b.modules.map((m) => (
        <section key={m.title} className="lm-book-mod" aria-label={m.title}>
          <h2 className="lm-book-mh">{m.title}</h2>
          {m.notes.map((n) => (
            <div key={`${n.kind}:${n.slug}`} className="lm-book-note">
              <h3 className="ln-h3">
                <span className="lm-kind">{t(KIND_WORD[n.kind])}</span> {n.title}
              </h3>
              <div data-content>
                <Markdown source={n.body} className="ln-md" />
              </div>
            </div>
          ))}
        </section>
      ))}
      {b.topics.length === 0 ? null : (
        <section className="lm-book-mod" aria-label={t(M.topicNotes)}>
          <h2 className="lm-book-mh">{t(M.topicNotes)}</h2>
          {b.topics.map((n) => (
            <div key={n.title} className="lm-book-note">
              <h3 className="ln-h3">{n.title}</h3>
              <div data-content>
                <Markdown source={n.body} className="ln-md" />
              </div>
            </div>
          ))}
        </section>
      )}
    </article>
  );
}
