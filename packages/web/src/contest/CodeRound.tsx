import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { CircleAlert, CodeXml, Timer } from "lucide-react";
import type { CodeRoundItem, CodeRoundView } from "./client.ts";
import { contestKey, useContest } from "./context.tsx";
import { codeOf, cx } from "./parts.tsx";
import { clockOf, leftInWords, timeOf, useServerNow } from "./time.ts";
import "./contest-code-round.css";

/**
 * Two questions on the learner's own accepted code, on their result page once they have finished (docs/learn/
 * PROOF-BUILD.md, P3; api contest-code-round.ts): made while they read, opened when they are ready, timed from then,
 * sent once. The page says from the start that they change no score, and after it only that the answers are in; what
 * was right shows with the published results. What is typed is kept on this device until it is sent.
 */

const ASK_AGAIN_MS = 3_000;
const keptKey = (site: string, slug: string) => `parikshaa.contest.${site}.${slug}.code-round`;

function readKept(key: string): readonly (readonly string[])[] {
  try {
    const kept: unknown = JSON.parse(localStorage.getItem(key) ?? "[]");
    return Array.isArray(kept) && kept.every((a) => Array.isArray(a) && a.every((x) => typeof x === "string")) ? (kept as string[][]) : [];
  } catch {
    return [];
  }
}
function keep(key: string, answers: readonly (readonly string[])[] | null): void {
  try {
    if (answers === null) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify(answers));
  } catch {
    // Private or full: they stay on the page.
  }
}

const LANGUAGE: Readonly<Record<string, string>> = { python: "Python", cpp: "C++", java: "Java", javascript: "JavaScript" };

export function CodeRound({ slug }: { readonly slug: string }) {
  const { site, client, token } = useContest();
  const queryClient = useQueryClient();
  const key = contestKey(site, "code-round", slug, token);
  const query = useQuery({
    queryKey: key,
    // Asking has them made: `prepare` is the same look, and starts it where nothing has.
    queryFn: () => client.prepareCodeRound(slug),
    refetchInterval: (q) => (q.state.data?.state === "making" ? ASK_AGAIN_MS : false),
    // The clock is the server's: coming back to the tab asks nothing new of an open round.
    refetchOnWindowFocus: false,
  });
  const [busy, setBusy] = useState(false);
  const [problem, setProblem] = useState<string | null>(null);
  const act = async (go: () => Promise<CodeRoundView>) => {
    setBusy(true);
    setProblem(null);
    try {
      queryClient.setQueryData(key, await go());
    } catch (error) {
      const code = codeOf(error);
      if (code === "time_over" || code === "answered_already" || code === "not_ready") await query.refetch();
      else setProblem(code === null ? "No network. What you typed is kept on this device: try again." : "That did not work. Try again in a moment.");
    }
    setBusy(false);
  };
  const view = query.data;
  if (view === undefined || view.state === "off" || view.state === "finish_first") return null;
  return (
    <section className="ct-card" aria-labelledby="ct-round-h">
      <h2 className="ct-card-title" id="ct-round-h">
        <CodeXml aria-hidden="true" />
        Questions on your own code
      </h2>
      {view.state === "making" ? (
        <p role="status">Two short questions about code of yours that was accepted are being made. This takes a minute or two; you can stay on this page.</p>
      ) : view.state === "ready" ? (
        <>
          <p>
            {view.questions === 1 ? "One short question" : `${view.questions} short questions`} about code of yours that was accepted: what it does, not why. You have {view.minutes} minutes from the moment you open them, and answer once.
          </p>
          <p className="ct-small ct-muted">They change no score and no rank. A reviewer may read your answers.{view.closesAt === null ? "" : ` You can open them until ${timeOf(view.closesAt)}.`}</p>
          <div className="ct-actions-row">
            <button type="button" className="ct-btn ct-btn-pri" disabled={busy} onClick={() => void act(() => client.openCodeRound(slug))}>
              {busy ? "Opening…" : "Open the questions"}
            </button>
          </div>
        </>
      ) : view.state === "open" ? (
        <OpenRound key={view.dueAt} view={view} busy={busy} storage={keptKey(site, slug)} onSend={(answers) => act(() => client.answerCodeRound(slug, answers))} />
      ) : view.state === "done" ? (
        <Done view={view} />
      ) : view.state === "none" ? (
        <p>There is nothing to answer: no question could be made of your code. That says nothing about you or your score.</p>
      ) : (
        <p>The time to open these questions is over. Your score and rank are not changed by it.</p>
      )}
      {problem === null ? null : (
        <p className="ct-field-error" role="alert">
          <CircleAlert aria-hidden="true" />
          {problem}
        </p>
      )}
    </section>
  );
}

const blank = (item: CodeRoundItem): readonly string[] => (item.question.kind === "change" ? [""] : item.question.inputs.map(() => ""));

function OpenRound({ view, busy, storage, onSend }: { readonly view: CodeRoundView; readonly busy: boolean; readonly storage: string; readonly onSend: (answers: readonly (readonly string[])[]) => Promise<void> }) {
  const [answers, setAnswers] = useState<readonly (readonly string[])[]>(() => {
    const kept = readKept(storage);
    return view.asked.map((item, i) => (kept[i]?.length === blank(item).length ? kept[i]! : blank(item)));
  });
  const now = useServerNow();
  const left = Math.max(0, (Date.parse(view.dueAt!) - now) / 1000);
  const said = left < 60 ? Math.ceil(left / 15) : Math.ceil(left / 60) * 10;
  const set = (at: number, input: number, text: string) => {
    const next = answers.map((a, i) => (i === at ? a.map((x, k) => (k === input ? text : x)) : a));
    setAnswers(next);
    keep(storage, next);
  };
  const send = () => onSend(answers).then(() => keep(storage, null));
  // Its time over, what is there goes as it stands, once.
  const sent = useRef(false);
  const over = left <= 0;
  useEffect(() => {
    if (!over || sent.current) return;
    sent.current = true;
    void send();
    // As the time runs out.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [over]);
  const missing = answers.filter((a) => a.some((x) => x.trim() === "")).length;
  return (
    <form
      onSubmit={(e: FormEvent) => {
        e.preventDefault();
        sent.current = true;
        void send();
      }}
    >
      <p className={cx("ct-timer", left < 60 && "ct-timer-red")}>
        <Timer aria-hidden="true" />
        <span aria-hidden="true">{clockOf(left)}</span>
        <span className="ct-sr" role="timer" aria-live="polite" key={said}>
          {leftInWords(left)}
        </span>
      </p>
      <ol className="ct-round">
        {view.asked.map((item, i) => (
          <li key={i}>
            <Question item={item} n={i + 1} answer={answers[i]!} disabled={busy || over} onAnswer={(input, text) => set(i, input, text)} />
          </li>
        ))}
      </ol>
      <div className="ct-actions-row">
        <button type="submit" className="ct-btn ct-btn-pri" disabled={busy || over}>
          {busy ? "Sending…" : "Send my answers"}
        </button>
        <span className="ct-small ct-muted">{missing === 0 ? "You can send them once." : `${missing === 1 ? "1 question is" : `${missing} questions are`} not answered yet. You can send them once.`}</span>
      </div>
    </form>
  );
}

function promptOf(item: CodeRoundItem): string {
  const q = item.question;
  if (q.kind === "change") return `Line ${q.line} is changed as shown. On which of these inputs does the program then give something else?`;
  if (q.kind === "value") return `What does ${q.variable} hold once the loop that starts on line ${q.line} has ended, on this input?`;
  return q.inputs.length > 1 ? "What does this program give on each of these inputs?" : "What does this program give on this input?";
}

function Question({ item, n, answer, disabled, onAnswer }: { readonly item: CodeRoundItem; readonly n: number; readonly answer: readonly string[]; readonly disabled: boolean; readonly onAnswer: (input: number, text: string) => void }) {
  const id = useId();
  const q = item.question;
  return (
    <fieldset className="ct-fieldset" disabled={disabled}>
      <legend>
        {n}. <span data-content>{promptOf(item)}</span>
      </legend>
      <Code item={item} />
      {q.change === null ? null : (
        <dl className="ct-round-change">
          <dt>Line {q.line} now</dt>
          <dd>
            <code>{q.change.from.trim()}</code>
          </dd>
          <dt>Changed to</dt>
          <dd>
            <code>{q.change.to.trim()}</code>
          </dd>
        </dl>
      )}
      {q.kind === "change" ? (
        <div className="ct-round-inputs">
          {q.inputs.map((input, k) => (
            <label key={k} className="ct-round-choice">
              <input type="radio" name={id} checked={answer[0] === String(k)} onChange={() => onAnswer(0, String(k))} />
              <pre>{input}</pre>
            </label>
          ))}
        </div>
      ) : (
        q.inputs.map((input, k) => (
          <div key={k} className="ct-field">
            <span className="ct-small ct-muted" id={`${id}-in-${k}`}>
              Input{q.inputs.length > 1 ? ` ${k + 1}` : ""}
            </span>
            <pre className="ct-round-pre" aria-labelledby={`${id}-in-${k}`} tabIndex={0} role="region">
              {input}
            </pre>
            <label htmlFor={`${id}-a-${k}`}>{q.kind === "value" ? `Value of ${q.variable}` : `Output${q.inputs.length > 1 ? ` on input ${k + 1}` : ""}`}</label>
            <textarea id={`${id}-a-${k}`} className="ct-mono" rows={q.kind === "value" ? 1 : 2} value={answer[k] ?? ""} maxLength={2000} spellCheck={false} autoCapitalize="off" autoComplete="off" onChange={(e) => onAnswer(k, e.target.value)} />
          </div>
        ))
      )}
    </fieldset>
  );
}

/** Their code as it was accepted, its lines numbered, the line asked about marked. */
function Code({ item }: { readonly item: CodeRoundItem }) {
  return (
    <div className="ct-round-code" role="region" tabIndex={0} aria-label={`Your code for problem ${item.letter}, ${LANGUAGE[item.language] ?? item.language}`}>
      <p className="ct-small ct-muted">
        Problem {item.letter} · <span data-content>{item.title}</span> · {LANGUAGE[item.language] ?? item.language}
      </p>
      <ol>
        {item.source.replace(/\n$/, "").split("\n").map((line, i) => (
          <li key={i} className={i + 1 === item.question.line ? "ct-on" : undefined}>
            <code>{line === "" ? " " : line}</code>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Done({ view }: { readonly view: CodeRoundView }) {
  return (
    <>
      <p role="status">These questions are over. {view.asked.length === 0 ? "They change no score and no rank; what the code does shows here once the results are published." : "They changed no score and no rank."}</p>
      {view.asked.length === 0 ? null : (
        <ol className="ct-round">
          {view.asked.map((item, i) => (
            <li key={i}>
              <p data-content>
                <b>{promptOf(item)}</b>
              </p>
              <details>
                <summary>Your code and the {item.question.inputs.length > 1 ? "inputs" : "input"}</summary>
                <Code item={item} />
                {item.question.inputs.map((input, k) => (
                  <pre key={k} className="ct-round-pre">
                    {input}
                  </pre>
                ))}
              </details>
              <dl className="ct-round-change">
                <dt>You answered</dt>
                <dd>{item.review?.given == null ? "Nothing in time" : <code>{words(item, item.review.given)}</code>}</dd>
                <dt>The program gives</dt>
                <dd>
                  <code>{item.review === null ? "" : words(item, item.review.answer)}</code>
                </dd>
              </dl>
            </li>
          ))}
        </ol>
      )}
    </>
  );
}

const words = (item: CodeRoundItem, answer: readonly string[]): string => (item.question.kind === "change" ? (answer[0] === "" ? "(no choice)" : `Input ${Number(answer[0]) + 1}`) : answer.map((a) => (a === "" ? "(nothing)" : a)).join(" | "));
