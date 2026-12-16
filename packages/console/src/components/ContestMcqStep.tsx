import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowDown, ArrowUp, Download, ImagePlus, Pencil, Plus, Trash2 } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import { useToast } from "@parikshaa/brand/ui";
import type { ConsoleClient } from "../api.ts";
import { Banner } from "./kit.tsx";
import "./ContestMcqStep.css";

/**
 * The wizard's MCQs (lane CB; api contest-mcq-routes.ts), on the Problems step under the coding problems: write one
 * (Markdown, code in ``` blocks, a picture as [[img:1]]), or copy practice MCQs in; marks, negative marks, several
 * right options, partial credit, the options' order shuffled per attempt. Every change is saved at once. Once the lobby
 * opens the list is fixed, and the step shows each entrant's MCQ marks instead, with a CSV.
 */

export interface McqImage {
  readonly media: string;
  readonly alt: string;
}

export interface McqDraft {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correct: readonly number[];
  readonly points: number;
  readonly negativeMarks: number;
  readonly partialCredit: boolean;
  readonly multiple: boolean;
  readonly shuffleOptions: boolean;
  readonly images: readonly McqImage[];
}

export interface StaffMcq extends McqDraft {
  readonly id: string;
}

interface McqList {
  readonly mcqs: readonly StaffMcq[];
  readonly locked: boolean;
}

interface BankMcq {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly published: boolean;
  readonly stem: string;
  readonly options: number;
  readonly points: number;
}

interface McqResults {
  readonly maxScore: number;
  readonly questions: number;
  readonly rows: readonly { readonly attemptId: string; readonly displayName: string; readonly email: string; readonly setAside: string | null; readonly score: number; readonly answered: number; readonly right: number }[];
}

type Item = { readonly id: string; readonly draft?: McqDraft } | { readonly draft: McqDraft } | { readonly problemId: string };

const path = (contestId: string, rest = "") => `/contests/${encodeURIComponent(contestId)}${rest}`;
const LETTERS = "ABCDEFGH";

export const EMPTY_MCQ: McqDraft = { stem: "", options: ["", "", "", ""], correct: [], points: 4, negativeMarks: 0, partialCredit: false, multiple: false, shuffleOptions: true, images: [] };

/** What the editor must fix before it saves; empty when nothing (the server checks the same). */
export function mcqFormProblems(d: McqDraft): string[] {
  const out: string[] = [];
  if (d.stem.trim() === "") out.push("Write the question.");
  const filled = d.options.filter((o) => o.trim() !== "");
  if (filled.length < 2) out.push("Give at least two options.");
  if (d.options.some((o) => o.trim() === "")) out.push("Remove or fill the empty options.");
  if (d.correct.length === 0) out.push("Mark the right option.");
  if (d.correct.length > 1 && !d.multiple) out.push("Several right options: turn on “Several right options”.");
  if (!(d.points >= 1 && d.points <= 100)) out.push("Marks are 1 to 100.");
  if (d.negativeMarks < 0 || d.negativeMarks > d.points) out.push("Negative marks are 0 to the question's marks.");
  if (d.images.some((i) => i.alt.trim() === "")) out.push("Describe every picture, for a screen reader.");
  return out;
}

const itemsOf = (mcqs: readonly StaffMcq[]): Item[] => mcqs.map((m) => ({ id: m.id }));

export function McqStep({ client, contestId, readOnly }: { readonly client: ConsoleClient; readonly contestId: string; readonly readOnly: boolean }) {
  const toast = useToast();
  const queryClient = useQueryClient();
  const key = ["contest-mcqs", contestId] as const;
  const list = useQuery({ queryKey: key, queryFn: () => client.request<McqList>(path(contestId, "/mcqs")) });
  const [editing, setEditing] = useState<{ readonly id: string | null; readonly draft: McqDraft } | null>(null);
  const [picking, setPicking] = useState(false);
  const save = useMutation({
    mutationFn: (items: readonly Item[]) => client.request<McqList>(path(contestId, "/mcqs"), { method: "PUT", body: JSON.stringify({ mcqs: items }) }),
    onSuccess: (data) => {
      queryClient.setQueryData(key, data);
      setEditing(null);
      setPicking(false);
      toast("MCQs saved", "success");
    },
  });

  if (list.isPending) return <p className="notice">Loading the MCQs…</p>;
  if (list.isError) return <Banner tone="danger" title="The MCQs did not load">{list.error.message}</Banner>;
  const { mcqs, locked } = list.data;
  const fixed = readOnly || locked;
  const move = (i: number, by: -1 | 1) => {
    const next = itemsOf(mcqs);
    const [it] = next.splice(i, 1);
    next.splice(i + by, 0, it!);
    save.mutate(next);
  };
  const total = mcqs.reduce((s, m) => s + m.points, 0);

  return (
    <section className="cm-step" aria-labelledby="cm-title">
      <div className="cm-head">
        <h3 id="cm-title">MCQs</h3>
        <span className="cm-sub">
          {mcqs.length === 0 ? "None yet" : `${mcqs.length} question${mcqs.length === 1 ? "" : "s"}, ${total} marks`}
        </span>
      </div>
      <p className="notice">
        Optional, beside the coding problems or on their own. Each candidate sees the questions, and each question's options, in an order of their own, so students sitting
        side by side do not share one sheet. Marks are counted on the server and shown only after the results are published.
      </p>
      {save.isError ? <Banner tone="danger" title="Not saved">{save.error.message}</Banner> : null}
      <ol className="cm-list">
        {mcqs.map((m, i) => (
          <li key={m.id} className="cm-card">
            <div className="cm-card-head">
              <b>Q{i + 1}</b>
              <span className="cm-sub">
                {m.points} mark{m.points === 1 ? "" : "s"}
                {m.negativeMarks > 0 ? `, −${m.negativeMarks} if wrong` : ""}
                {m.multiple ? " · several right" : ""}
                {m.partialCredit ? " · partial credit" : ""}
                {m.shuffleOptions ? "" : " · options as written"}
              </span>
              {fixed ? null : (
                <span className="cm-actions">
                  <button type="button" className="quiet icon" aria-label={`Move Q${i + 1} up`} disabled={i === 0 || save.isPending} onClick={() => move(i, -1)}>
                    <ArrowUp aria-hidden="true" />
                  </button>
                  <button type="button" className="quiet icon" aria-label={`Move Q${i + 1} down`} disabled={i === mcqs.length - 1 || save.isPending} onClick={() => move(i, 1)}>
                    <ArrowDown aria-hidden="true" />
                  </button>
                  <button type="button" className="quiet icon" aria-label={`Edit Q${i + 1}`} onClick={() => setEditing({ id: m.id, draft: m })}>
                    <Pencil aria-hidden="true" />
                  </button>
                  <button type="button" className="quiet icon" aria-label={`Remove Q${i + 1}`} disabled={save.isPending} onClick={() => save.mutate(itemsOf(mcqs.filter((x) => x.id !== m.id)))}>
                    <Trash2 aria-hidden="true" />
                  </button>
                </span>
              )}
            </div>
            <McqPreview draft={m} />
          </li>
        ))}
      </ol>
      {fixed ? null : editing !== null ? (
        <McqEditor
          client={client}
          initial={editing.draft}
          busy={save.isPending}
          onCancel={() => setEditing(null)}
          onSave={(draft) => save.mutate(editing.id === null ? [...itemsOf(mcqs), { draft }] : mcqs.map((m) => (m.id === editing.id ? { id: m.id, draft } : { id: m.id })))}
        />
      ) : picking ? (
        <McqPicker client={client} busy={save.isPending} onCancel={() => setPicking(false)} onAdd={(ids) => save.mutate([...itemsOf(mcqs), ...ids.map((problemId) => ({ problemId }))])} />
      ) : (
        <div className="cm-add">
          <button type="button" className="secondary" onClick={() => setEditing({ id: null, draft: EMPTY_MCQ })}>
            <Plus aria-hidden="true" /> Write an MCQ
          </button>
          <button type="button" className="quiet" onClick={() => setPicking(true)}>
            Copy from practice MCQs
          </button>
        </div>
      )}
      {locked ? <McqMarks client={client} contestId={contestId} /> : null}
    </section>
  );
}

/** How a candidate will read it, with the right options marked for staff. */
export function McqPreview({ draft }: { readonly draft: McqDraft }) {
  const picture = (key: string) => {
    const image = draft.images[Number(key) - 1];
    return image === undefined ? <span className="cm-sub">[picture {key} not added]</span> : <img className="cm-img" src={`/api/media/${image.media}`} alt={image.alt} />;
  };
  return (
    <div className="cm-preview">
      <Markdown source={draft.stem || "_No question yet._"} embeds={{ media: picture }} />
      <ul className="cm-options">
        {draft.options.map((o, i) => (
          <li key={i} className={draft.correct.includes(i) ? "cm-right" : undefined}>
            <span className="cm-letter">{LETTERS[i]}</span>
            <div className="cm-option-text">
              <Markdown source={o || "_Empty_"} embeds={{ media: picture }} />
            </div>
            {draft.correct.includes(i) ? <span className="cm-tag">Right</span> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function McqEditor({ client, initial, busy, onSave, onCancel }: { readonly client: ConsoleClient; readonly initial: McqDraft; readonly busy: boolean; readonly onSave: (d: McqDraft) => void; readonly onCancel: () => void }) {
  const [d, setD] = useState<McqDraft>(initial);
  const [tried, setTried] = useState(false);
  const [uploading, setUploading] = useState<string | null>(null);
  const set = (patch: Partial<McqDraft>) => setD((was) => ({ ...was, ...patch }));
  const problems = mcqFormProblems(d);
  const toggleRight = (i: number) => {
    if (!d.multiple) return set({ correct: [i] });
    set({ correct: d.correct.includes(i) ? d.correct.filter((c) => c !== i) : [...d.correct, i].sort((a, b) => a - b) });
  };
  const removeOption = (i: number) =>
    set({ options: d.options.filter((_, j) => j !== i), correct: d.correct.filter((c) => c !== i).map((c) => (c > i ? c - 1 : c)) });
  const upload = async (file: File | undefined) => {
    if (file === undefined) return;
    setUploading(null);
    try {
      const media = await client.uploadImage(file);
      const n = d.images.length + 1;
      set({ images: [...d.images, { media, alt: "" }], stem: `${d.stem}${d.stem.endsWith("\n") || d.stem === "" ? "" : "\n\n"}[[img:${n}]]` });
    } catch (error) {
      setUploading(error instanceof Error ? error.message : "The picture was not uploaded.");
    }
  };
  return (
    <form
      className="cm-editor"
      aria-label={initial === EMPTY_MCQ ? "New MCQ" : "Edit the MCQ"}
      onSubmit={(event) => {
        event.preventDefault();
        setTried(true);
        if (problems.length === 0) onSave({ ...d, correct: [...d.correct].sort((a, b) => a - b) });
      }}
    >
      <div className="cm-editor-cols">
        <div className="cm-editor-fields">
          <label className="field">
            <span>Question</span>
            <textarea rows={6} aria-label="Question" aria-describedby="cm-stem-hint" value={d.stem} onChange={(e) => set({ stem: e.target.value })} placeholder={"What does this print?\n\n```python\nprint(2 + 3)\n```"} />
            <small id="cm-stem-hint" className="hint">Markdown. Put code between ``` lines; a picture where you write [[img:1]].</small>
          </label>
          <fieldset className="cm-opts">
            <legend>Options: tick the right one{d.multiple ? "s" : ""}</legend>
            {d.options.map((o, i) => (
              <div key={i} className="cm-opt-row">
                <input
                  type={d.multiple ? "checkbox" : "radio"}
                  name="cm-right"
                  checked={d.correct.includes(i)}
                  onChange={() => toggleRight(i)}
                  aria-label={`Option ${LETTERS[i]} is right`}
                />
                <textarea rows={o.includes("\n") ? 4 : 1} value={o} aria-label={`Option ${LETTERS[i]}`} onChange={(e) => set({ options: d.options.map((x, j) => (j === i ? e.target.value : x)) })} />
                <button type="button" className="quiet icon" aria-label={`Remove option ${LETTERS[i]}`} disabled={d.options.length <= 2} onClick={() => removeOption(i)}>
                  <Trash2 aria-hidden="true" />
                </button>
              </div>
            ))}
            {d.options.length < 8 ? (
              <button type="button" className="quiet" onClick={() => set({ options: [...d.options, ""] })}>
                <Plus aria-hidden="true" /> Add an option
              </button>
            ) : null}
          </fieldset>
          <div className="cm-row">
            <label className="field">
              <span>Marks</span>
              <input type="number" min={1} max={100} value={d.points} onChange={(e) => set({ points: Number(e.target.value) })} />
            </label>
            <label className="field">
              <span>Negative marks</span>
              <input type="number" min={0} max={100} step={0.25} value={d.negativeMarks} onChange={(e) => set({ negativeMarks: Number(e.target.value) })} />
            </label>
          </div>
          <label className="check">
            <input type="checkbox" checked={d.multiple} onChange={(e) => set({ multiple: e.target.checked, correct: e.target.checked ? d.correct : d.correct.slice(0, 1), partialCredit: e.target.checked && d.partialCredit })} />
            Several right options (the candidate ticks every one)
          </label>
          {d.multiple ? (
            <label className="check">
              <input type="checkbox" checked={d.partialCredit} onChange={(e) => set({ partialCredit: e.target.checked })} />
              Partial credit for some right options and no wrong one
            </label>
          ) : null}
          <label className="check">
            <input type="checkbox" checked={d.shuffleOptions} onChange={(e) => set({ shuffleOptions: e.target.checked })} />
            Shuffle the options for each candidate
          </label>
          <div className="cm-pictures">
            {d.images.map((image, i) => (
              <div key={image.media + i} className="cm-picture">
                <img className="cm-img" src={`/api/media/${image.media}`} alt="" />
                <label className="field">
                  <span>Picture {i + 1}: what it shows</span>
                  <input value={image.alt} onChange={(e) => set({ images: d.images.map((x, j) => (j === i ? { ...x, alt: e.target.value } : x)) })} />
                </label>
                <button type="button" className="quiet icon" aria-label={`Remove picture ${i + 1}`} onClick={() => set({ images: d.images.filter((_, j) => j !== i) })}>
                  <Trash2 aria-hidden="true" />
                </button>
              </div>
            ))}
            {d.images.length < 4 ? (
              <label className="cm-upload">
                <ImagePlus aria-hidden="true" /> Add a picture
                <input type="file" accept="image/png,image/jpeg,image/gif,image/webp" className="visually-hidden" onChange={(e) => void upload(e.target.files?.[0])} />
              </label>
            ) : null}
            {uploading === null ? null : (
              <p className="error" role="alert">
                {uploading}
              </p>
            )}
          </div>
        </div>
        <div className="cm-editor-preview">
          <p className="cm-sub">Preview</p>
          <McqPreview draft={d} />
        </div>
      </div>
      {tried && problems.length > 0 ? (
        <ul className="error" role="alert">
          {problems.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      ) : null}
      <div className="cm-add">
        <button type="submit" disabled={busy}>
          {busy ? "Saving…" : "Save the MCQ"}
        </button>
        <button type="button" className="quiet" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function McqPicker({ client, busy, onAdd, onCancel }: { readonly client: ConsoleClient; readonly busy: boolean; readonly onAdd: (ids: readonly string[]) => void; readonly onCancel: () => void }) {
  const bank = useQuery({ queryKey: ["contest-mcq-bank"], queryFn: () => client.request<{ questions: readonly BankMcq[] }>("/contests/mcq-bank") });
  const [chosen, setChosen] = useState<ReadonlySet<string>>(new Set());
  const [filter, setFilter] = useState("");
  const shown = (bank.data?.questions ?? []).filter((q) => `${q.title} ${q.stem}`.toLowerCase().includes(filter.trim().toLowerCase()));
  return (
    <div className="cm-editor" role="group" aria-label="Copy from practice MCQs">
      <label className="field">
        <span>Find</span>
        <input type="search" value={filter} onChange={(e) => setFilter(e.target.value)} />
      </label>
      {bank.isPending ? <p className="notice">Loading…</p> : null}
      {bank.data !== undefined && bank.data.questions.length === 0 ? <p className="notice">No practice MCQs yet: write one here instead.</p> : null}
      <ul className="cm-bank">
        {shown.map((q) => (
          <li key={q.id}>
            <label className="check">
              <input type="checkbox" checked={chosen.has(q.id)} onChange={() => setChosen((was) => (was.has(q.id) ? new Set([...was].filter((x) => x !== q.id)) : new Set([...was, q.id])))} />
              <span>
                <b>{q.title}</b> <span className="cm-sub">· {q.options} options · {q.points} marks{q.published ? " · published on Learn (rated contests refuse it)" : ""}</span>
              </span>
            </label>
          </li>
        ))}
      </ul>
      <div className="cm-add">
        <button type="button" disabled={busy || chosen.size === 0} onClick={() => onAdd([...chosen])}>
          Add {chosen.size === 0 ? "" : chosen.size} selected
        </button>
        <button type="button" className="quiet" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function McqMarks({ client, contestId }: { readonly client: ConsoleClient; readonly contestId: string }) {
  const results = useQuery({ queryKey: ["contest-mcq-results", contestId], queryFn: () => client.request<McqResults>(path(contestId, "/mcq-results")) });
  const download = async () => {
    const blob = await client.download(path(contestId, "/mcq-results.csv"));
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "mcq-results.csv";
    a.click();
    URL.revokeObjectURL(url);
  };
  if (results.data === undefined || results.data.questions === 0) return null;
  return (
    <div className="cm-marks">
      <div className="cm-head">
        <h3>MCQ marks</h3>
        <button type="button" className="quiet" onClick={() => void download()}>
          <Download aria-hidden="true" /> CSV
        </button>
      </div>
      <table className="table">
        <thead>
          <tr>
            <th scope="col">Name</th>
            <th scope="col">Marks of {results.data.maxScore}</th>
            <th scope="col">Answered</th>
            <th scope="col">Right</th>
          </tr>
        </thead>
        <tbody>
          {results.data.rows.map((r) => (
            <tr key={r.attemptId}>
              <td>
                {r.displayName} <span className="cm-sub">{r.email}</span>
                {r.setAside === null ? null : <span className="cm-tag">{r.setAside}</span>}
              </td>
              <td>{r.score}</td>
              <td>{r.answered}</td>
              <td>{r.right}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
