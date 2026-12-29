import { useEffect, useRef, useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Check, LoaderCircle, Pencil, Sparkles, Trash2 } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import { Dialog, Drawer, useToast } from "@parikshaa/brand/ui";
import { validateQuestion, type ExamProblem, type Question } from "@parikshaa/core/browser";
import { ConsoleError, type ConsoleClient, type Difficulty, type DraftAsk, type DraftKind, type QuestionDraft } from "../api.ts";
import { DifficultyBadge, KIND_NAME } from "./Bank.tsx";
import { Banner } from "./kit.tsx";
import { QuestionFields } from "./QuestionFields.tsx";
import "./QuestionDrafts.css";

/**
 * Questions the AI drafts for the bank (H6; the mock's Question bank): ask
 * for a few, then read each one, change it, and approve or discard it. A
 * draft is approved from the page that shows it whole, never from the list:
 * whoever says yes has had it in front of them.
 */

export const MOST: Record<DraftKind, number> = { mcq: 10, numeric: 10, code: 5 };
const KINDS: readonly DraftKind[] = ["mcq", "code", "numeric"];
const LEVELS: readonly (readonly [Difficulty, string])[] = [
  ["easy", "Easy"],
  ["medium", "Medium"],
  ["hard", "Hard"],
];
const WHY: Record<string, string> = {
  spend_cap: "this month's AI spend cap is reached",
  not_allowed: "whoever asked may no longer write questions",
  runner_unavailable: "the judge could not run their programs",
};
const plural = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
const firstLine = (stem: string) => (stem.split("\n").find((l) => l.trim() !== "") ?? stem).replace(/^#+\s*/, "").slice(0, 140);
/** How long a request that is finished stays above the drafts, to say what came of it. */
const NEWS_MS = 60 * 60_000;

const failure = (error: unknown) =>
  error instanceof ConsoleError && error.status === 402
    ? "This month's AI spend cap is reached. Raise it under Spend, or write the questions yourself."
    : error instanceof ConsoleError && error.detail !== undefined
      ? error.detail
      : "That did not work. Try again.";
const problemsOf = (error: unknown): readonly ExamProblem[] => (error instanceof ConsoleError ? error.problems : []);

// --- asking ---------------------------------------------------------------------------

export interface AskFor {
  readonly topic: string;
  readonly skills: readonly string[];
  readonly kind: DraftKind;
  readonly difficulty: Difficulty;
  readonly count: number;
  readonly marks?: number;
}

export function AskDialog({ client, topics, start, onClose }: { client: ConsoleClient; topics: readonly string[]; start?: AskFor; onClose: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [topic, setTopic] = useState(start?.topic ?? "");
  const [kind, setKind] = useState<DraftKind>(start?.kind ?? "mcq");
  const [difficulty, setDifficulty] = useState<Difficulty>(start?.difficulty ?? "medium");
  const [count, setCount] = useState(String(start?.count ?? 5));
  const [about, setAbout] = useState("");
  const field = useRef<HTMLInputElement>(null);
  const n = Math.min(MOST[kind], Math.max(1, Math.round(Number(count) || 1)));
  const ask = useMutation({
    mutationFn: () => client.askForDrafts({ topic: topic.trim(), skills: start?.skills ?? [], about: about.trim(), kind, difficulty, count: n, ...(start?.marks === undefined ? {} : { marks: start.marks }) }),
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["question-drafts"] });
      toast(`${plural(n, "draft")} will wait in the question bank for your yes.`, "success");
      onClose();
    },
  });
  return (
    <Dialog label="Draft with AI" onClose={onClose} initialFocus={field} dismissable={!ask.isPending}>
      <form
        // Nine of code is read as five, as the button says, rather than refused by the browser.
        noValidate
        onSubmit={(e) => {
          e.preventDefault();
          // Opened over another form (a job's test), which this must not send.
          e.stopPropagation();
          ask.mutate();
        }}
      >
        <h2 className="dialog-title">Draft with AI</h2>
        <div className="field">
          <label htmlFor="draft-topic">Skill</label>
          <input ref={field} id="draft-topic" list="draft-topics" required maxLength={80} value={topic} onChange={(e) => setTopic(e.target.value)} />
          <datalist id="draft-topics">
            {topics.map((t) => (
              <option key={t} value={t} />
            ))}
          </datalist>
        </div>
        <div className="grid">
          <div className="field">
            <label htmlFor="draft-kind">Kind</label>
            <select id="draft-kind" value={kind} onChange={(e) => setKind(e.target.value as DraftKind)}>
              {KINDS.map((k) => (
                <option key={k} value={k}>
                  {KIND_NAME[k]}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="draft-level">Difficulty</label>
            <select id="draft-level" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
              {LEVELS.map(([d, word]) => (
                <option key={d} value={d}>
                  {word}
                </option>
              ))}
            </select>
          </div>
          <div className="field">
            <label htmlFor="draft-count">How many</label>
            <input id="draft-count" type="number" min={1} max={MOST[kind]} value={count} onChange={(e) => setCount(e.target.value)} />
          </div>
        </div>
        <div className="field">
          <label htmlFor="draft-about">What the work is like (optional)</label>
          <textarea id="draft-about" rows={3} maxLength={2000} value={about} onChange={(e) => setAbout(e.target.value)} placeholder="We pay 40,000 shops a night, and a job may run twice." />
          <p className="notice">Nothing about a candidate: the AI needs none of it.</p>
        </div>
        <p className="notice">
          {kind === "code" ? "Each answer is run on our judge first. " : ""}A draft enters a test only after one of you approves it. It counts toward this month's AI spend.
        </p>
        {ask.error === null ? null : (
          <p className="error" role="alert">
            {failure(ask.error)}
          </p>
        )}
        <div className="dialog-actions">
          <button type="button" className="quiet" onClick={onClose} disabled={ask.isPending}>
            Cancel
          </button>
          <button type="submit" disabled={ask.isPending || topic.trim() === ""}>
            {ask.isPending ? "Asking…" : `Draft ${n}`}
          </button>
        </div>
      </form>
    </Dialog>
  );
}

// --- the list ----------------------------------------------------------------------------

/** What came of a request, in a line. */
export function news(ask: DraftAsk): string {
  const what = `${plural(ask.asked.count, "question")} on ${ask.asked.topic}`;
  if (ask.status === "waiting" || ask.status === "writing") return `Writing ${what}…`;
  if (ask.status === "failed") return `Nothing written on ${ask.asked.topic}: ${WHY[ask.reason ?? ""] ?? "the AI gave no answer that can be used"}.`;
  const { alike, reference, invalid } = ask.dropped;
  const parts = [
    alike === 0 ? null : `${alike} too close to a question there is already`,
    reference === 0 ? null : `${reference} whose own program failed`,
    invalid === 0 ? null : `${invalid} not sound`,
  ].filter((p) => p !== null);
  return `${ask.written} of ${what} written.${parts.length === 0 ? "" : ` Dropped: ${parts.join(", ")}.`}`;
}

export function Drafts({
  client,
  topics,
  asking,
  onAsking,
  onEdit,
}: {
  client: ConsoleClient;
  topics: readonly string[];
  asking: boolean;
  onAsking: (open: boolean) => void;
  onEdit: (draft: QuestionDraft) => void;
}) {
  const [open, setOpen] = useState<string | null>(null);
  const list = useQuery({
    queryKey: ["question-drafts"],
    queryFn: () => client.questionDrafts(),
    refetchInterval: (query) => (query.state.data?.asks.some((a) => a.status === "waiting" || a.status === "writing") === true ? 4000 : false),
  });
  const drafts = list.data?.drafts ?? [];
  const asks = (list.data?.asks ?? []).filter(
    (a) => a.status === "waiting" || a.status === "writing" || (Date.now() - Date.parse(a.at) < NEWS_MS && (a.status === "failed" || a.written < a.asked.count)),
  );
  const reading = drafts.find((d) => d.id === open);
  return (
    <>
      {asking ? <AskDialog client={client} topics={topics} onClose={() => onAsking(false)} /> : null}
      {list.error === null ? null : <Banner tone="danger" title="Could not load the AI's drafts." />}
      {drafts.length === 0 && asks.length === 0 ? null : (
        <section className="card" aria-label="Drafts by AI">
          <div className="bar">
            <h2 className="card-title">{drafts.length === 0 ? "Drafts by AI" : "Waiting for your yes"}</h2>
            <span className="notice">No draft is in a test until one of you approves it.</span>
          </div>
          <ul className="drafts-news" aria-live="polite">
            {asks.map((a) => (
              <li key={a.id}>
                {a.status === "waiting" || a.status === "writing" ? <LoaderCircle aria-hidden="true" className="drafts-busy" /> : null}
                {news(a)}
              </li>
            ))}
          </ul>
          {drafts.length === 0 ? null : (
            <ul className="drafts-list">
              {drafts.map((d) => (
                <li key={d.id}>
                  <div className="drafts-what">
                    <strong>{firstLine(d.question.stem)}</strong>
                    <span className="drafts-meta">
                      <span className="pill tone-live">
                        <Sparkles aria-hidden="true" />
                        AI draft
                      </span>
                      <span className="tag">{KIND_NAME[d.question.kind]}</span>
                      <DifficultyBadge difficulty={d.difficulty} />
                      <span className="notice">
                        {d.topic}
                        {d.editedAt === null ? "" : " · changed by one of you"}
                      </span>
                    </span>
                  </div>
                  <button type="button" className="secondary" onClick={() => setOpen(d.id)} aria-label={`Read: ${firstLine(d.question.stem)}`}>
                    Read
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
      {reading === undefined ? null : <DraftReader key={reading.id} client={client} draft={reading} onClose={() => setOpen(null)} onEdit={() => onEdit(reading)} />}
    </>
  );
}

// --- reading one --------------------------------------------------------------------------

/** The question whole, its answer and why, and what may be done with it. */
export function DraftReader({ client, draft: d, onClose, onEdit }: { client: ConsoleClient; draft: QuestionDraft; onClose: () => void; onEdit: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const refresh = () => Promise.all([queryClient.invalidateQueries({ queryKey: ["question-drafts"] }), queryClient.invalidateQueries({ queryKey: ["bank"] })]);
  // Changed by someone else, or decided: what is on screen is not what is there.
  const settled = { onError: (error: unknown) => void (error instanceof ConsoleError && error.status === 409 ? refresh() : undefined) };
  const approve = useMutation({
    mutationFn: () => client.approveDraft(d.id, d.revision),
    onSuccess: async () => {
      onClose();
      toast("Approved. It is in your bank.", "success");
      await refresh();
    },
    ...settled,
  });
  const discard = useMutation({
    mutationFn: () => client.discardDraft(d.id),
    onSuccess: async () => {
      onClose();
      toast("Discarded. The AI will not write it again.", "success");
      await refresh();
    },
    ...settled,
  });
  const busy = approve.isPending || discard.isPending;
  const error = approve.error ?? discard.error;
  // A revision someone else made while this one was open is read afresh, not approved by the click meant for the old one.
  const revision = useRef(d.revision);
  const changed = revision.current !== d.revision;
  useEffect(() => {
    if (changed) approve.reset();
    // Only when the draft itself moves on.
  }, [d.revision]);
  return (
    <Drawer label="Draft by AI" onClose={onClose} dismissable={!busy}>
      <h2 className="dialog-title">
        <Sparkles aria-hidden="true" className="inline-icon" /> Draft by AI · {d.topic}
      </h2>
      <p className="notice">
        {KIND_NAME[d.question.kind]} · {plural(d.question.maxScore, "mark")} · {d.difficulty}. Work it out yourself before you say yes: the AI can be wrong.
      </p>
      {changed ? <Banner tone="info" title="Someone changed this draft just now. This is the new one." /> : null}
      <div className="drafts-read">
        <Markdown source={d.question.stem} />
        <Key question={d.question} />
        {d.explanation === "" ? null : (
          <details open>
            <summary>Why, in the AI's words</summary>
            <Markdown source={d.explanation} />
          </details>
        )}
        {d.reference === null ? null : (
          <details>
            <summary>The program its tests were made with</summary>
            <pre>
              <code>{d.reference.source}</code>
            </pre>
          </details>
        )}
      </div>
      {error === null ? null : (
        <div className="error" role="alert">
          {failure(error)}
          <Problems list={problemsOf(error)} />
        </div>
      )}
      <footer className="drawer-foot">
        <button type="button" className="quiet" disabled={busy} onClick={() => discard.mutate()}>
          <Trash2 aria-hidden="true" />
          Discard
        </button>
        <span className="spacer" />
        <button type="button" className="secondary" disabled={busy} onClick={onEdit}>
          <Pencil aria-hidden="true" />
          Edit
        </button>
        <button type="button" disabled={busy} onClick={() => approve.mutate()}>
          <Check aria-hidden="true" />
          {approve.isPending ? (d.question.kind === "code" ? "Running its tests…" : "Approving…") : "Approve"}
        </button>
      </footer>
    </Drawer>
  );
}

/** The answer, as each kind has it. */
function Key({ question: q }: { question: Question }) {
  if (q.kind === "mcq") {
    return (
      <ol className="drafts-options">
        {q.options.map((o, i) => (
          <li key={i} className={i === q.correctIndex ? "right" : undefined}>
            {o}
            {i === q.correctIndex ? (
              <span className="pill tone-ok">
                <Check aria-hidden="true" />
                Right answer
              </span>
            ) : null}
          </li>
        ))}
      </ol>
    );
  }
  if (q.kind === "numeric") {
    return (
      <p className="qpreview-key">
        Answer: {q.expected}
        {q.tolerance === 0 ? "" : `, give or take ${q.tolerance}`}
      </p>
    );
  }
  if (q.kind !== "code") return null;
  return (
    <>
      {q.constraints === undefined ? null : <Markdown source={q.constraints} />}
      <div className="scroll">
        <table>
          <caption className="visually-hidden">Tests</caption>
          <thead>
            <tr>
              <th scope="col">Input</th>
              <th scope="col">Expected</th>
              <th scope="col">Shown to candidates</th>
            </tr>
          </thead>
          <tbody>
            {(q.tests ?? []).map((t) => (
              <tr key={t.id}>
                <td>
                  <pre className="drafts-io">{t.input}</pre>
                </td>
                <td>
                  <pre className="drafts-io">{t.expected}</pre>
                </td>
                <td>{t.hidden ? "No" : "Yes"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}

const Problems = ({ list }: { list: readonly ExamProblem[] }) =>
  list.length === 0 ? null : (
    <ul className="problems" aria-label="Problems with this question">
      {list.map((p) => (
        <li key={`${p.path}:${p.message}`}>{p.message}</li>
      ))}
    </ul>
  );

// --- changing one ---------------------------------------------------------------------------

export function DraftEditor({ client, draft, topics, onDone }: { client: ConsoleClient; draft: QuestionDraft; topics: readonly string[]; onDone: () => void }) {
  const queryClient = useQueryClient();
  const toast = useToast();
  const [question, setQuestion] = useState<Question>(draft.question);
  const [topic, setTopic] = useState(draft.topic);
  const [difficulty, setDifficulty] = useState<Difficulty>(draft.difficulty);
  const [explanation, setExplanation] = useState(draft.explanation);
  const [source, setSource] = useState(draft.reference?.source ?? "");
  const [attempted, setAttempted] = useState(false);
  const problems = validateQuestion(question, "question");
  const save = useMutation({
    mutationFn: () => {
      const { id: _, ...body } = question;
      const reference = question.kind === "code" && source.trim() !== "" ? { language: draft.reference?.language ?? "python", source } : null;
      return client.editDraft(draft.id, { question: body, topic, difficulty, tags: draft.tags, explanation, reference, revision: draft.revision });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["question-drafts"] });
      toast("Saved. It is still a draft: approve it when it is right.", "success");
      onDone();
    },
  });
  return (
    <form
      aria-label="Edit the AI's draft"
      onSubmit={(e) => {
        e.preventDefault();
        setAttempted(true);
        if (problems.length === 0) save.mutate();
      }}
    >
      <section className="card">
        <QuestionFields question={question} onChange={setQuestion} upload={(file) => client.uploadImage(file)} checkReference={(q, language, program) => client.checkReference(q, language, program)} />
        <div className="grid">
          <div className="field">
            <label htmlFor="d-topic">Topic</label>
            <input id="d-topic" list="d-topics" value={topic} onChange={(e) => setTopic(e.target.value)} />
            <datalist id="d-topics">
              {topics.map((t) => (
                <option key={t} value={t} />
              ))}
            </datalist>
          </div>
          <div className="field">
            <label htmlFor="d-difficulty">Difficulty</label>
            <select id="d-difficulty" value={difficulty} onChange={(e) => setDifficulty(e.target.value as Difficulty)}>
              {LEVELS.map(([d, word]) => (
                <option key={d} value={d}>
                  {word}
                </option>
              ))}
            </select>
          </div>
        </div>
        {question.kind === "code" ? (
          <div className="field">
            <label htmlFor="d-reference">The program its tests are checked with ({draft.reference?.language ?? "python"})</label>
            <textarea id="d-reference" className="mono" rows={8} spellCheck={false} value={source} onChange={(e) => setSource(e.target.value)} />
          </div>
        ) : null}
        <div className="field">
          <label htmlFor="d-why">Why the answer is right</label>
          <textarea id="d-why" rows={4} value={explanation} onChange={(e) => setExplanation(e.target.value)} />
          <p className="notice">For whoever approves it. Candidates never see it.</p>
        </div>
      </section>
      {attempted ? <Problems list={problems.length > 0 ? problems : problemsOf(save.error)} /> : null}
      {save.error === null ? null : (
        <p className="error" role="alert">
          {failure(save.error)}
        </p>
      )}
      <div className="row">
        <button type="submit" disabled={save.isPending}>
          Save the draft
        </button>
        <button type="button" className="quiet" onClick={onDone}>
          Cancel
        </button>
      </div>
    </form>
  );
}
