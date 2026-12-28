import { useId, useMemo, useState, type FormEvent } from "react";
import { PaneHead } from "@parikshaa/brand/kit";
import type { ServerSeen, WebWords } from "@parikshaa/core/web";
import { useLearn } from "../context.tsx";
import { fill } from "../text.ts";
import { Close, Failed, Passed, Play, Plus, Send } from "./glyphs.tsx";
import type { JudgedRun, Seen } from "./judged-run.ts";
import { coded, type Words } from "./Results.tsx";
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

/** Documents a line each, or laid out where one is long, their ids and dates as MongoDB's own shell writes them and not as extended JSON. */
export const docsText = (docs: readonly unknown[]): string =>
  docs
    .map((doc) => {
      const line = JSON.stringify(doc);
      return (line.length > 44 ? JSON.stringify(doc, null, 2) : line)
        .replace(/\{\s*"\$oid":\s*"([0-9a-f]{24})"\s*\}/g, 'ObjectId("$1")')
        .replace(/\{\s*"\$date":\s*"([^"\\]*)"\s*\}/g, 'ISODate("$1")')
        .replace(/\{\s*"\$numberDecimal":\s*"([^"\\]*)"\s*\}/g, 'Decimal128("$1")');
    })
    .join("\n");

function Database({ of }: { readonly of: NonNullable<Seen["db"]> }) {
  const { t } = useLearn();
  const all = Object.entries(of);
  return (
    <details className="sto-req">
      <summary>{t(RW.db)}</summary>
      {all.length === 0 ? <p className="ln-faint lw-small">{t(RW.dbNone)}</p> : null}
      {all.map(([name, { count, docs }]) => (
        <div key={name} className="sto-part">
          <p className="sto-part-n">
            <code>{name}</code> {docs.length < count ? fill(t(RW.countFirst), { n: count, m: docs.length }) : fill(t(RW.count), { n: count })}
          </p>
          <pre>{docs.length > 0 ? docsText(docs) : count === 0 ? t(RW.noDocs) : "…"}</pre>
        </div>
      ))}
    </details>
  );
}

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

/** A refusal (4xx) is often just what was asked for, so it is neither good nor bad here; a server's own fault, or no answer, is bad. */
const toneOf = (status: number | undefined): string | undefined => (status === undefined || status >= 500 ? "sto-code-no" : status < 400 ? "sto-code-ok" : undefined);

/**
 * One request, or one run, and what came of it: a line, and all of it on a press. A run stands open, for what a program
 * prints is what its learner wants to see. `start`: the command a run begins with (`node notice.js`).
 */
function Row({ of, start, open }: { readonly of: ServerSeen; readonly start: string; readonly open: boolean }) {
  const { t } = useLearn();
  if ("run" in of) {
    const { run, ran } = of;
    return (
      <details className="sto-req" open>
        <summary>
          <code>{[start, ...run.args.map((a) => (/\s|^$/.test(a) ? `"${a}"` : a))].join(" ")}</code>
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
    <details className="sto-req" open={open}>
      <summary>
        <b>{request.method}</b>
        <code>{request.path}</code>
        <span className={toneOf(answer?.status)}>{answer?.status ?? t(RW[failed ?? "closed"])}</span>
      </summary>
      <Text name={t(RW.asked)} heads={request.headers} of={request.body ?? ""} />
      {answer === undefined ? null : <Text name={t(RW.answered)} heads={answer.headers} of={answer.body} />}
    </details>
  );
}

/**
 * A check, or the learner's own requests. One that failed says why, with the request that did not do open; and the log too
 * where the server broke, since the reason is there.
 */
function Shown({ title, seen, program, start, words }: { readonly words: Words; readonly title: string; readonly seen: Seen; readonly program: boolean; readonly start: string }) {
  const { t } = useLearn();
  const { result } = seen;
  const failed = result.state === "failed";
  const broke = failed && (seen.seen.length === 0 || seen.seen.some((s) => "request" in s && (s.answer === undefined || s.answer.status >= 500)));
  return (
    <section className={`sto-seen sto-${result.state}`} data-content>
      <h3>
        {result.state === "passed" ? <Passed /> : <Failed />}
        {title}
      </h3>
      {result.state === "failed" ? <p className="sto-why">{coded(words(result.message))}</p> : null}
      {seen.seen.length === 0 ? <p className="ln-faint lw-small">{t(program ? RW.noRuns : RW.noRequests)}</p> : seen.seen.map((s, i) => <Row key={i} of={s} start={start} open={failed && i === seen.at} />)}
      {program ? null : (
        <details className="sto-req" open={broke && seen.log !== ""}>
          <summary>{t(RW.log)}</summary>
          <pre>{seen.log === "" ? t(RW.logEmpty) : seen.log}</pre>
        </details>
      )}
      {seen.db === null ? null : <Database of={seen.db} />}
    </section>
  );
}

/**
 * What the form begins with: the first request of the problem's own checks that can be sent as it stands, since many a
 * server has nothing at `/`. One that needs what an earlier answer gave (`{{id}}`) cannot.
 */
export function firstAsk(checks: readonly { readonly steps?: readonly object[] }[]): { readonly method: Method; readonly path: string; readonly body: string } {
  for (const check of checks)
    for (const step of check.steps ?? []) {
      const { do: does, method = "GET", path, json, form, headers } = step as { do?: string; method?: string; path?: string; json?: unknown; form?: unknown; headers?: unknown };
      if (does !== "request" || path === undefined || form !== undefined || headers !== undefined || !(METHODS as readonly string[]).includes(method)) continue;
      const body = json === undefined ? "" : JSON.stringify(json, null, 2);
      if (!`${path}${body}`.includes("{{")) return { method: method as Method, path, body };
    }
  return { method: "GET", path: "/", body: "" };
}

interface FormProps {
  readonly busy: boolean;
  readonly canSend: boolean;
  readonly first: ReturnType<typeof firstAsk>;
  /** The steps, as the judge takes them. */
  readonly onSend: (steps: readonly object[]) => void;
}

function RequestForm({ busy, canSend, first, onSend }: FormProps) {
  const { t } = useLearn();
  const id = useId();
  const [method, setMethod] = useState<Method>(first.method);
  const [path, setPath] = useState(first.path);
  const [headers, setHeaders] = useState("");
  const [body, setBody] = useState(first.body);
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
      <details className="sto-more" open={first.body !== ""}>
        <summary>{t(RW.withBody)}</summary>
        <label htmlFor={`${id}-h`}>{t(RW.headers)}</label>
        <textarea className="ln-input" id={`${id}-h`} rows={2} maxLength={4000} spellCheck={false} value={headers} placeholder="Authorization: Bearer …" onChange={(e) => setHeaders(e.target.value)} />
        <label htmlFor={`${id}-b`}>{t(RW.body)}</label>
        <textarea className="ln-input" id={`${id}-b`} rows={Math.min(Math.max(body.split("\n").length, 4), 10)} maxLength={10_000} spellCheck={false} value={body} placeholder={'{ "name": "Asha" }'} onChange={(e) => setBody(e.target.value)} />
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
export default function Requests({ program, start, checks, run, send, canSend, words }: { /** It runs to its end: no requests, but arguments and what it prints. */ readonly program: boolean; readonly start: string; readonly checks: readonly { readonly title: WebWords; readonly steps?: readonly object[] }[]; readonly run: JudgedRun; readonly send: (ask: string) => void; readonly canSend: boolean; readonly words: Words }) {
  const { t } = useLearn();
  const onSend = (steps: readonly object[]) => send(JSON.stringify(program ? { steps } : { cookies: true, steps }));
  const first = useMemo(() => firstAsk(checks), [checks]);
  const Ask = program ? RunForm : RequestForm;
  return (
    <>
      <PaneHead>
        <span className="sto-pane-n">{t(program ? SW.runs : SW.requests)}</span>
      </PaneHead>
      <div className="sto-requests">
        <Ask first={first} busy={run.busy} canSend={canSend} onSend={onSend} />
        {run.own === null && run.seen.length === 0 ? <p className="ln-faint lw-small">{t(program ? RW.runsEmpty : RW.requestsEmpty)}</p> : null}
        {run.own === null ? null : <Shown key={`own-${run.no}`} title={t(program ? RW.yourRun : RW.yourRequest)} seen={run.own} program={program} start={start} words={words} />}
        {run.seen.map((s, i) => (checks[i] === undefined ? null : <Shown key={`${run.no}-${i}`} title={words(checks[i].title)} seen={s} program={program} start={start} words={words} />))}
      </div>
    </>
  );
}
