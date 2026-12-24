import { useDeferredValue, useState, type FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Plus, Trash2 } from "lucide-react";
import type { QuestionPick, SetDraft, SetKind, StaffSetFull, TextLanguage } from "../learn-tools-api.ts";
import { failure, KIND, mayChange, nameOf, needs, TOOLS_KEY, type ToolsProps } from "./AptitudeAdmin.tsx";
import { Gate, showingNote } from "./content-kit.tsx";
import { SkeletonRows } from "./kit.tsx";

/** One set, mock or lesson quiz: where it belongs, its time and marks, and its questions, picked from the site's own. */

type EditorProps = ToolsProps & { readonly id: string | null; readonly kind: SetKind; readonly onClose: (said: string | null) => void };
interface Row {
  readonly id: string;
  readonly question: QuestionPick | null;
  readonly marks: number;
  readonly negative: number;
}

export function SetEditor(props: EditorProps) {
  const { api, id } = props;
  const set = useQuery({ queryKey: [...TOOLS_KEY, "set", id], queryFn: () => api.set(id!), enabled: id !== null, staleTime: Infinity, gcTime: 0 });
  if (id !== null && set.data === undefined) {
    return (
      <section className="card">
        {set.isError ? (
          <p className="error" role="alert">
            {failure(set.error, "The set could not be read.")}
          </p>
        ) : (
          <SkeletonRows rows={5} columns={2} label="Loading the set…" />
        )}
      </section>
    );
  }
  return <Form {...props} was={set.data ?? null} />;
}

const whole = (value: string, min: number, max: number): number | null => (value.trim() === "" || !Number.isFinite(Number(value)) ? null : Math.min(max, Math.max(min, Math.round(Number(value)))));

function Form({ api, can, data, was, kind, onClose }: EditorProps & { readonly was: StaffSetFull | null }) {
  const queryClient = useQueryClient();
  const ofTopic = kind === "set" || kind === "mock";
  const most = kind === "set" ? 4 : 2;
  const [draft, setDraft] = useState<Omit<SetDraft, "items">>(() => {
    if (was !== null) {
      const { id: _i, version: _v, updatedBy: _b, updatedAt: _a, questions: _q, maxScore: _m, negative: _n, ...fields } = was.set;
      return fields;
    }
    const topicId = ofTopic ? (data.topics.find((t) => data.sets.filter((s) => s.topicId === t.id && s.kind === kind).length < most) ?? data.topics[0])!.id : null;
    const number = ofTopic ? (Array.from({ length: most }, (_, i) => i + 1).find((n) => !data.sets.some((s) => s.topicId === topicId && s.kind === kind && s.number === n)) ?? 1) : null;
    return { kind, topicId, number, afterLesson: null, textLanguage: "en", title: ofTopic ? `${kind === "set" ? "Set" : "Mock test"} ${number}` : "", summary: "", translations: {}, minutes: ofTopic ? 30 : null, passPercent: null, shuffle: kind === "mock", instructions: null, published: false };
  });
  const [rows, setRows] = useState<readonly Row[]>(() => (was?.items ?? []).map((i) => ({ id: i.problemId, question: i.question, marks: i.marks, negative: i.negative })));
  const [own, setOwn] = useState(draft.instructions?.join("\n") ?? "");
  const change = (next: Partial<SetDraft>) => setDraft((d) => ({ ...d, ...next }));
  const other: TextLanguage = draft.textLanguage === "en" ? "hi-Latn" : "en";
  const words = draft.translations[other] ?? {};
  const translate = (next: { title?: string; summary?: string }) => {
    const all = { ...words, ...next };
    const kept = { ...(all.title ? { title: all.title } : {}), ...(all.summary ? { summary: all.summary } : {}) };
    change({ translations: Object.keys(kept).length === 0 ? {} : { [other]: kept } });
  };
  const shown = draft.published || was?.set.published === true;
  const save = useMutation({
    mutationFn: () => {
      const lines = own.split("\n").map((l) => l.trim()).filter((l) => l !== "");
      return api.saveSet(was?.set.id ?? null, { ...draft, title: draft.title.trim(), summary: draft.summary.trim(), instructions: lines.length === 0 ? null : lines, items: rows.map((r) => ({ problemId: r.id, marks: r.marks, negative: r.negative })) }, was?.set.version ?? null);
    },
    onSuccess: async (saved) => {
      await queryClient.invalidateQueries({ queryKey: TOOLS_KEY, exact: true });
      onClose(`Saved. ${saved.set.published ? "Learners see it now." : "Learners do not see it yet."}`);
    },
  });
  const row = (i: number, next: Partial<Row>) => setRows((r) => r.map((x, j) => (j === i ? { ...x, ...next } : x)));
  const move = (i: number, by: -1 | 1) =>
    setRows((r) => {
      const next = [...r];
      [next[i], next[i + by]] = [next[i + by]!, next[i]!];
      return next;
    });
  const heading = `${was === null ? "New" : "Change the"} ${KIND[kind].toLowerCase()}`;
  return (
    <form
      className="card lg-form"
      aria-label={heading}
      onSubmit={(event: FormEvent) => {
        event.preventDefault();
        save.mutate();
      }}
    >
      <div className="bar">
        <strong>{heading}</strong>
        <span className="grow" />
        <span className="pill">
          Questions: {rows.length} · Marks: {rows.reduce((sum, r) => sum + r.marks, 0)}
        </span>
      </div>
      <fieldset disabled={save.isPending} className="lg-fields">
        {ofTopic ? (
          <div className="row">
            <label>
              Topic
              <select value={draft.topicId ?? ""} onChange={(e) => change({ topicId: e.target.value })}>
                {data.topics.map((t) => (
                  <option key={t.id} value={t.id}>
                    {nameOf(t)}
                  </option>
                ))}
              </select>
            </label>
            <label>
              Number
              <select value={draft.number ?? 1} onChange={(e) => change({ number: Number(e.target.value) })}>
                {Array.from({ length: most }, (_, i) => (
                  <option key={i} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </label>
          </div>
        ) : (
          <LessonPicker api={api} kind={kind} chosen={draft.afterLesson} onPick={(afterLesson) => change({ afterLesson })} />
        )}
        <div className="row">
          <label>
            Title
            <input type="text" value={draft.title} maxLength={120} required onChange={(e) => change({ title: e.target.value })} />
          </label>
          <label>
            Title in Hinglish (if any)
            <input type="text" value={words.title ?? ""} maxLength={120} onChange={(e) => translate({ title: e.target.value })} />
          </label>
        </div>
        <div className="row">
          <label>
            One line about it
            <input type="text" value={draft.summary} maxLength={300} onChange={(e) => change({ summary: e.target.value })} />
          </label>
          <label>
            The line in Hinglish (if any)
            <input type="text" value={words.summary ?? ""} maxLength={300} onChange={(e) => translate({ summary: e.target.value })} />
          </label>
        </div>
        <div className="row">
          <label>
            {ofTopic ? "Minutes" : "Minutes (empty: no limit)"}
            <input type="number" min={1} max={240} value={draft.minutes ?? ""} required={ofTopic} onChange={(e) => change({ minutes: whole(e.target.value, 1, 240) })} />
          </label>
          <label>
            Passes at, % (empty: no pass mark)
            <input type="number" min={1} max={100} value={draft.passPercent ?? ""} onChange={(e) => change({ passPercent: whole(e.target.value, 1, 100) })} />
          </label>
          <label className="check">
            <input type="checkbox" checked={draft.shuffle} onChange={(e) => change({ shuffle: e.target.checked })} /> Each attempt in an order of its own
          </label>
        </div>
        <label>
          Its own “Before you start”, a line each (empty: the site's)
          <textarea rows={3} value={own} onChange={(e) => setOwn(e.target.value)} />
        </label>

        <h3>Questions</h3>
        {rows.length === 0 ? <p className="notice">None yet: find them below.</p> : null}
        <ol className="lg-questions">
          {rows.map((r, i) => {
            const name = r.question?.title ?? "A question taken off the site";
            return (
              <li key={r.id}>
                <span className="grow">
                  {name}{" "}
                  {r.question === null ? null : (
                    <small>
                      {r.question.difficulty}, {r.question.tags.slice(0, 2).join(", ")}
                      {r.question.published ? "" : ", not shown elsewhere"}
                    </small>
                  )}
                </span>
                <label>
                  Marks
                  <input type="number" min={1} max={10} aria-label={`Marks for ${name}`} value={r.marks} onChange={(e) => row(i, { marks: whole(e.target.value, 1, 10) ?? 1 })} />
                </label>
                <label>
                  Wrong takes
                  <input type="number" min={0} max={10} step={0.25} aria-label={`A wrong answer to ${name} takes`} value={r.negative} onChange={(e) => row(i, { negative: Math.min(10, Math.max(0, Number(e.target.value) || 0)) })} />
                </label>
                <span className="row lg-acts">
                  <button type="button" className="quiet icon" aria-label={`Move ${name} up`} disabled={i === 0} onClick={() => move(i, -1)}>
                    <ArrowUp aria-hidden="true" className="inline-icon" />
                  </button>
                  <button type="button" className="quiet icon" aria-label={`Move ${name} down`} disabled={i === rows.length - 1} onClick={() => move(i, 1)}>
                    <ArrowDown aria-hidden="true" className="inline-icon" />
                  </button>
                  <button type="button" className="quiet icon" aria-label={`Take out ${name}`} onClick={() => setRows((x) => x.filter((_, j) => j !== i))}>
                    <Trash2 aria-hidden="true" className="inline-icon" />
                  </button>
                </span>
              </li>
            );
          })}
        </ol>
        <QuestionPicker api={api} taken={rows.map((r) => r.id)} onPick={(q) => setRows((r) => [...r, { id: q.id, question: q, marks: 1, negative: 0 }])} />

        <label className="check">
          <input type="checkbox" checked={draft.published} disabled={can.publish !== "yes"} onChange={(e) => change({ published: e.target.checked })} /> Shown to learners
        </label>
        {showingNote(can.publish) === null ? null : <p className="notice">{showingNote(can.publish)}</p>}
        {save.isError ? (
          <p className="error" role="alert">
            {failure(save.error, "It was not saved. Try again.")}
          </p>
        ) : null}
        <div className="row">
          <Gate allowed={mayChange(can, shown)} needs={needs(shown)} type="submit">
            {save.isPending ? "Saving…" : "Save"}
          </Gate>
          <button type="button" className="secondary" onClick={() => onClose(null)}>
            Cancel
          </button>
        </div>
      </fieldset>
    </form>
  );
}

/** Enter in a search box searches; it must not save the form around it. */
const noSubmit = (event: { readonly key: string; preventDefault: () => void }) => {
  if (event.key === "Enter") event.preventDefault();
};

function QuestionPicker({ api, taken, onPick }: { readonly api: ToolsProps["api"]; readonly taken: readonly string[]; readonly onPick: (q: QuestionPick) => void }) {
  const [typed, setTyped] = useState("");
  const q = useDeferredValue(typed.trim());
  const found = useQuery({ queryKey: [...TOOLS_KEY, "questions", q], queryFn: () => api.questions(q), enabled: q.length >= 2, staleTime: 30_000 });
  return (
    <div className="lg-picker">
      <label>
        Find choice and number questions (title, address or tag)
        <input type="search" value={typed} maxLength={80} onKeyDown={noSubmit} onChange={(e) => setTyped(e.target.value)} />
      </label>
      <p role="status" className="notice">
        {q.length < 2 ? "Type two letters or more." : found.isPending ? "Looking…" : found.isError ? failure(found.error, "The search did not work.") : found.data.length === 0 ? "Nothing matches. New questions come in through Bulk upload." : `${found.data.length === 50 ? "The first 50" : found.data.length} found.`}
      </p>
      <ul>
        {(q.length < 2 ? [] : (found.data ?? [])).map((x) => (
          <li key={x.id}>
            <button type="button" className="secondary" disabled={taken.includes(x.id) || taken.length >= 60} onClick={() => onPick(x)} aria-label={`Add ${x.title}`}>
              <Plus aria-hidden="true" className="inline-icon" />
            </button>
            <span>
              {x.title}{" "}
              <small>
                {x.difficulty}, {x.tags.slice(0, 3).join(", ")}
                {x.published ? "" : ", not shown to learners elsewhere"}
              </small>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

function LessonPicker({ api, kind, chosen, onPick }: { readonly api: ToolsProps["api"]; readonly kind: SetKind; readonly chosen: string | null; readonly onPick: (slug: string) => void }) {
  const [typed, setTyped] = useState("");
  const q = useDeferredValue(typed.trim());
  const found = useQuery({ queryKey: [...TOOLS_KEY, "lessons", q], queryFn: () => api.lessons(q), enabled: q.length >= 2, staleTime: 30_000 });
  return (
    <div className="lg-picker">
      <p>
        Follows the lesson: <strong>{chosen ?? "none chosen yet"}</strong>
      </p>
      <label>
        {kind === "module_quiz" ? "Find the module's last lesson (by lesson or module)" : "Find the lesson"}
        <input type="search" value={typed} maxLength={80} onKeyDown={noSubmit} onChange={(e) => setTyped(e.target.value)} />
      </label>
      {found.isError ? <p className="error">{failure(found.error, "The search did not work.")}</p> : null}
      <ul>
        {(q.length < 2 ? [] : (found.data ?? [])).map((l) => (
          <li key={l.slug}>
            <button type="button" className="secondary" aria-pressed={chosen === l.slug} onClick={() => onPick(l.slug)}>
              {l.title}
            </button>
            {l.modules.length === 0 ? null : <small>ends {l.modules.join("; ")}</small>}
          </li>
        ))}
      </ul>
    </div>
  );
}
