import { useId, useState, type FormEvent } from "react";
import { PaneHead } from "@parikshaa/brand/kit";
import type { ServerSeen, WebWords } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { Close, Failed, Passed, Play, Plus, Send } from "./glyphs.tsx";
import type { JudgedRun, Seen } from "./judged-run.ts";
import type { Words } from "./Results.tsx";
import { RW } from "./requests-words.ts";
import { SW } from "./words.ts";
import "./requests.css";

const METHODS = ["GET", "POST", "PUT", "PATCH", "DELETE"] as const;
type Method = (typeof METHODS)[number];
/** What the judge does in one go (core `OWN_STEPS`). */
export const MOST = 10;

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

/** Words as a shell parts them, quotes and all but nothing else: `add "chai latte" 2`. */
export const argsOf = (text: string): string[] => [...text.matchAll(/"([^"]*)"|'([^']*)'|(\S+)/g)].map((m) => m[1] ?? m[2] ?? m[3] ?? "");

interface Ask {
  readonly do: "request";
  readonly method: Method;
  readonly path: string;
  readonly headers?: Readonly<Record<string, string>>;
  readonly body?: string;
}
export function askOf(method: Method, path: string, headers: string, body: string): Ask {
  const own = headersOf(headers);
  const withBody = method !== "GET" && body.trim() !== "";
  // A body that looks like JSON is said to be, unless the learner says what it is.
  const json = withBody && /^\s*[[{]/.test(body) && !Object.keys(own).some((k) => k.toLowerCase() === "content-type");
  const all = json ? { "Content-Type": "application/json", ...own } : own;
  const to = path.trim();
  return { do: "request", method, path: to.startsWith("/") ? to : `/${to}`, ...(Object.keys(all).length === 0 ? {} : { headers: all }), ...(withBody ? { body } : {}) };
}

function Text({ name, of, heads }: { readonly name: string; readonly of: string; readonly heads?: readonly (readonly [string, string])[] }) {
  const { t } = useLearn();
  return (
    <div className="sto-part">
      <p className="sto-part-n">{name}</p>
      {heads === undefined || heads.length === 0 ? null : <pre className="sto-heads">{heads.map(([k, v]) => `${k}: ${v}`).join("\n")}</pre>}
      <pre>{of === "" ? t(RW.empty) : laidOut(of)}</pre>
    </div>
  );
}

/** One request, or one run, and what came of it: a line, and all of it on a press. */
function Row({ of }: { readonly of: ServerSeen }) {
  const { t } = useLearn();
  if ("run" in of) {
    const { run, ran } = of;
    return (
      <details className="sto-req">
        <summary>
          <code>{run.args.length === 0 ? "node" : run.args.map((a) => (/\s|^$/.test(a) ? `"${a}"` : a)).join(" ")}</code>
          <span className={ran.exit === 0 ? "sto-code-ok" : "sto-code-no"}>{ran.exit === null || ran.stopped !== undefined ? t(RW.ended) : fill(t(RW.exit), { n: ran.exit })}</span>
        </summary>
        {run.stdin === "" ? null : <Text name={t(RW.stdin)} of={run.stdin} />}
        <Text name={t(RW.stdout)} of={ran.stdout} />
        {ran.stderr === "" ? null : <Text name={t(RW.stderr)} of={ran.stderr} />}
      </details>
    );
  }
  const { request, answer, failed } = of;
  return (
    <details className="sto-req">
      <summary>
        <b>{request.method}</b>
        <code>{request.path}</code>
        <span className={answer !== undefined && answer.status < 400 ? "sto-code-ok" : "sto-code-no"}>{answer?.status ?? t(RW[failed ?? "closed"])}</span>
      </summary>
      <Text name={t(RW.asked)} heads={request.headers} of={request.body ?? ""} />
      {answer === undefined ? null : <Text name={t(RW.answered)} heads={answer.headers} of={answer.body} />}
    </details>
  );
}

function Shown({ title, seen, program }: { readonly title: string; readonly seen: Seen; readonly program: boolean }) {
  const { t } = useLearn();
  const { result } = seen;
  return (
    <section className={`sto-seen sto-${result.state}`} data-content>
      <h3>
        {result.state === "passed" ? <Passed /> : <Failed />}
        {title}
      </h3>
      {seen.seen.length === 0 ? <p className="ln-faint lw-small">{t(program ? RW.noRuns : RW.noRequests)}</p> : seen.seen.map((s, i) => <Row key={i} of={s} />)}
      {program ? null : (
        <details className="sto-req">
          <summary>{t(RW.log)}</summary>
          <pre>{seen.log === "" ? t(RW.logEmpty) : seen.log}</pre>
        </details>
      )}
    </section>
  );
}

interface FormProps {
  readonly busy: boolean;
  readonly canSend: boolean;
  /** The steps, as the judge takes them. */
  readonly onSend: (steps: readonly object[]) => void;
}

function RequestForm({ busy, canSend, onSend }: FormProps) {
  const { t } = useLearn();
  const id = useId();
  const [method, setMethod] = useState<Method>("GET");
  const [path, setPath] = useState("/");
  const [headers, setHeaders] = useState("");
  const [body, setBody] = useState("");
  const [before, setBefore] = useState<readonly Ask[]>([]);
  const now = () => askOf(method, path, headers, body);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (canSend && path.trim() !== "") onSend([...before, now()]);
  };
  return (
    <form onSubmit={submit}>
      {before.length === 0 ? null : (
        <ol className="sto-before" aria-label={t(RW.listed)}>
          {before.map((ask, i) => (
            <li key={i}>
              <b>{ask.method}</b>
              <code>{ask.path}</code>
              <button type="button" className="ln-icon-btn ln-sm" aria-label={fill(t(RW.drop), { what: `${ask.method} ${ask.path}` })} onClick={() => setBefore(before.filter((_a, at) => at !== i))}>
                <Close />
              </button>
            </li>
          ))}
        </ol>
      )}
      <div className="sto-send">
        <select className="ln-input" aria-label={t(RW.method)} value={method} onChange={(e) => setMethod(e.target.value as Method)}>
          {METHODS.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <input className="ln-input" aria-label={t(RW.path)} value={path} maxLength={2000} spellCheck={false} autoComplete="off" autoCapitalize="none" onChange={(e) => setPath(e.target.value)} />
        <button type="submit" className="ln-btn ln-btn-sm" disabled={!canSend || path.trim() === ""}>
          <Send />
          {t(busy ? RW.sending : RW.send)}
        </button>
      </div>
      <details className="sto-more">
        <summary>{t(RW.withBody)}</summary>
        <label htmlFor={`${id}-h`}>{t(RW.headers)}</label>
        <textarea className="ln-input" id={`${id}-h`} rows={2} maxLength={4000} spellCheck={false} value={headers} placeholder="Authorization: Bearer …" onChange={(e) => setHeaders(e.target.value)} />
        <label htmlFor={`${id}-b`}>{t(RW.body)}</label>
        <textarea className="ln-input" id={`${id}-b`} rows={4} maxLength={10_000} spellCheck={false} value={body} placeholder={'{ "name": "Asha" }'} onChange={(e) => setBody(e.target.value)} />
      </details>
      <button type="button" className="ln-btn ln-btn-sm ln-btn-ghost sto-first" disabled={before.length + 1 >= MOST || path.trim() === ""} onClick={() => setBefore([...before, now()])}>
        <Plus />
        {t(RW.first)}
      </button>
      <p className="ln-faint lw-small">{t(RW.sendNote)}</p>
    </form>
  );
}

function RunForm({ busy, canSend, onSend }: FormProps) {
  const { t } = useLearn();
  const id = useId();
  const [args, setArgs] = useState("");
  const [stdin, setStdin] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (canSend) onSend([{ do: "run", args: argsOf(args), ...(stdin === "" ? {} : { stdin }) }]);
  };
  return (
    <form onSubmit={submit}>
      <div className="sto-send sto-start">
        <input className="ln-input" aria-label={t(RW.args)} placeholder={t(RW.args)} value={args} maxLength={2000} spellCheck={false} autoComplete="off" autoCapitalize="none" onChange={(e) => setArgs(e.target.value)} />
        <button type="submit" className="ln-btn ln-btn-sm" disabled={!canSend}>
          <Play />
          {t(busy ? RW.starting : RW.start)}
        </button>
      </div>
      <details className="sto-more">
        <summary>{t(RW.stdin)}</summary>
        <textarea className="ln-input" aria-label={t(RW.stdin)} id={`${id}-i`} rows={4} maxLength={10_000} spellCheck={false} value={stdin} onChange={(e) => setStdin(e.target.value)} />
      </details>
      <p className="ln-faint lw-small">{t(RW.startNote)}</p>
    </form>
  );
}

/**
 * The third pane of a problem with a server side, where a page has its preview: requests (or a run) of the learner's own,
 * then every shown check's requests with the answers their server gave, and its log.
 */
export default function Requests({ program, checks, run, send, canSend, words }: { /** It runs to its end: no requests, but arguments and what it prints. */ readonly program: boolean; readonly checks: readonly { readonly title: WebWords }[]; readonly run: JudgedRun; readonly send: (ask: string) => void; readonly canSend: boolean; readonly words: Words }) {
  const { t } = useLearn();
  const onSend = (steps: readonly object[]) => send(JSON.stringify(program ? { steps } : { cookies: true, steps }));
  const Ask = program ? RunForm : RequestForm;
  return (
    <>
      <PaneHead>
        <span className="sto-pane-n">{t(program ? SW.runs : SW.requests)}</span>
      </PaneHead>
      <div className="sto-requests">
        <Ask busy={run.busy} canSend={canSend} onSend={onSend} />
        {run.own === null && run.seen.length === 0 ? <p className="ln-faint lw-small">{t(program ? RW.runsEmpty : RW.requestsEmpty)}</p> : null}
        {run.own === null ? null : <Shown title={t(program ? RW.yourRun : RW.yourRequest)} seen={run.own} program={program} />}
        {run.seen.map((s, i) => (checks[i] === undefined ? null : <Shown key={i} title={words(checks[i].title)} seen={s} program={program} />))}
      </div>
    </>
  );
}
