import { useId, useState, type FormEvent } from "react";
import { PaneHead } from "@parikshaa/brand/kit";
import type { Exchange, WebWords } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { Failed, Passed, Send } from "./glyphs.tsx";
import type { NodeRun, Seen } from "./node-run.ts";
import type { Words } from "./Results.tsx";
import { RW } from "./requests-words.ts";
import { SW } from "./words.ts";
import "./requests.css";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;

/** JSON laid out to be read; any other text as it came. */
export function laidOut(text: string): string {
  try {
    return JSON.stringify(JSON.parse(text), null, 2);
  } catch {
    return text;
  }
}

/** `Name: value` lines as headers; a line without a colon is none. */
export function headersOf(text: string): Record<string, string> {
  return Object.fromEntries(
    text.split("\n").flatMap((line) => {
      const at = line.indexOf(":");
      return at < 1 ? [] : [[line.slice(0, at).trim(), line.slice(at + 1).trim()] as const];
    }),
  );
}

function Part({ name, headers, body }: { readonly name: string; readonly headers: readonly (readonly [string, string])[]; readonly body: string | null }) {
  const { t } = useLearn();
  return (
    <div className="sto-part">
      <h4>{name}</h4>
      {headers.length === 0 ? null : <pre className="sto-heads">{headers.map(([k, v]) => `${k}: ${v}`).join("\n")}</pre>}
      <pre>{body === null || body === "" ? t(RW.empty) : laidOut(body)}</pre>
    </div>
  );
}

/** One request and what came of it: a line, and all of it on a press. */
function Row({ of }: { readonly of: Exchange }) {
  const { t } = useLearn();
  const { request, answer } = of;
  const answered = "status" in answer;
  const good = answered && answer.status < 400;
  return (
    <details className="sto-req">
      <summary>
        <b>{request.method}</b>
        <code>{request.path}</code>
        <span className={good ? "sto-code-ok" : "sto-code-no"}>{answered ? answer.status : t(RW.answerNone)}</span>
        {answered ? <span className="ln-faint">{fill(t(RW.ms), { n: answer.ms })}</span> : null}
      </summary>
      <Part name={t(RW.asked)} headers={request.headers} body={request.body} />
      {answered ? <Part name={t(RW.answered)} headers={answer.headers} body={answer.body} /> : null}
    </details>
  );
}

function Shown({ title, seen }: { readonly title: string; readonly seen: Seen }) {
  const { t } = useLearn();
  return (
    <section className={`sto-seen sto-${seen.result.state}`} data-content>
      <h3>
        {seen.result.state === "passed" ? <Passed /> : <Failed />}
        {title}
      </h3>
      {seen.exchanges.length === 0 ? <p className="ln-faint lw-small">{t(RW.noRequests)}</p> : seen.exchanges.map((e, i) => <Row key={i} of={e} />)}
      <details className="sto-req">
        <summary>{t(RW.log)}</summary>
        <pre>{seen.log === "" ? t(RW.logEmpty) : seen.log}</pre>
      </details>
    </section>
  );
}

/** The third pane of a Node problem: a request of the learner's own, then every shown check's requests with the answers their program gave. */
export default function Requests({ checks, run, send, canSend, words }: { readonly checks: readonly { readonly title: WebWords }[]; readonly run: NodeRun; readonly send: (request: string) => void; readonly canSend: boolean; readonly words: Words }) {
  const { t } = useLearn();
  const id = useId();
  const [method, setMethod] = useState<(typeof METHODS)[number]>("GET");
  const [path, setPath] = useState("/");
  const [headers, setHeaders] = useState("");
  const [body, setBody] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (!canSend) return;
    const own = headersOf(headers);
    // A body that looks like JSON is said to be, unless the learner says what it is.
    const typed = !/^\s*[[{]/.test(body) || Object.keys(own).some((k) => k.toLowerCase() === "content-type");
    const sent = method === "GET" || body === "" ? {} : { body };
    send(JSON.stringify({ method, path: path.startsWith("/") ? path : `/${path}`, headers: typed || !("body" in sent) ? own : { "Content-Type": "application/json", ...own }, ...sent }));
  };
  return (
    <>
      <PaneHead>
        <span className="sto-pane-n">{t(SW.requests)}</span>
      </PaneHead>
      <div className="sto-requests">
        <form onSubmit={submit}>
          <div className="sto-send">
            <select className="ln-input" aria-label={t(RW.method)} value={method} onChange={(e) => setMethod(e.target.value as typeof method)}>
              {METHODS.map((m) => (
                <option key={m}>{m}</option>
              ))}
            </select>
            <input className="ln-input" aria-label={t(RW.path)} value={path} maxLength={2000} spellCheck={false} autoComplete="off" autoCapitalize="none" onChange={(e) => setPath(e.target.value)} />
            <button type="submit" className="ln-btn ln-btn-sm" disabled={!canSend || path.trim() === ""}>
              <Send />
              {t(run.busy ? RW.sending : RW.send)}
            </button>
          </div>
          <details className="sto-more">
            <summary>{t(RW.withBody)}</summary>
            <label htmlFor={`${id}-h`}>{t(RW.headers)}</label>
            <textarea className="ln-input" id={`${id}-h`} rows={2} maxLength={4000} spellCheck={false} value={headers} placeholder="Authorization: Bearer …" onChange={(e) => setHeaders(e.target.value)} />
            <label htmlFor={`${id}-b`}>{t(RW.body)}</label>
            <textarea className="ln-input" id={`${id}-b`} rows={4} maxLength={10_000} spellCheck={false} value={body} placeholder={'{ "name": "Asha" }'} onChange={(e) => setBody(e.target.value)} />
          </details>
          <p className="ln-faint lw-small">{t(RW.sendNote)}</p>
        </form>
        {run.own === null && run.seen.length === 0 ? <p className="ln-faint lw-small">{t(RW.requestsEmpty)}</p> : null}
        {run.own === null ? null : <Shown title={t(RW.yourRequest)} seen={run.own} />}
        {run.seen.map((s, i) => (checks[i] === undefined ? null : <Shown key={i} title={words(checks[i].title)} seen={s} />))}
      </div>
    </>
  );
}
