import { useEffect, useRef, type ReactNode } from "react";
import { readWebCheck, type WebCheck, type WebWords } from "@parikshaa/core/web";
import type { Verdict } from "../../practice/client.ts";
import { useLearn } from "../context.tsx";
import { BookOpen, Lock } from "../icons.tsx";
import type { Tri } from "../screens.ts";
import { fill } from "../text.ts";
import { Failed, Passed, Waiting } from "./glyphs.tsx";
import type { CheckResult } from "./run.ts";
import type { FromFrame } from "./shim.ts";
import { SW } from "./words.ts";

/** The reading language a check's title and message come in. */
export type Words = (words: WebWords) => string;

/** A message's `code` between backticks, as code. */
const coded = (text: string): ReactNode => text.split("`").map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part));

type Row = "idle" | "running" | "passed" | "failed" | "judge";
const ROW: Readonly<Record<Row, readonly [ReactNode, Tri]>> = {
  idle: [<Waiting key="i" />, SW.stIdle],
  running: [<Waiting key="i" />, SW.stRunning],
  passed: [<Passed key="i" />, SW.stPassed],
  failed: [<Failed key="i" />, SW.stFailed],
  judge: [<Lock key="i" />, SW.stJudge],
};

function CheckRow({ state, title, note }: { readonly state: Row; readonly title: ReactNode; readonly note?: ReactNode }) {
  const { t } = useLearn();
  const [glyph, word] = ROW[state];
  return (
    <li className={`sto-check sto-${state}`}>
      {glyph}
      <div>
        <span className="sto-check-t">{title}</span>
        <span className="ln-sr">: {t(word)}</span>
        {note === undefined ? state === "judge" ? <p>{t(SW.stJudge)}</p> : null : <p>{note}</p>}
      </div>
    </li>
  );
}

/** Run's results: the visible checks, each as it comes. */
export function RunResults({ checks, results, running, changed, words }: { readonly checks: readonly WebCheck[]; readonly results: readonly (CheckResult | undefined)[]; readonly running: boolean; readonly changed: boolean; readonly words: Words }) {
  const { t } = useLearn();
  const told = results.filter((r) => r !== undefined);
  const here = checks.length - told.filter((r) => r.state === "judge").length;
  const passed = told.filter((r) => r.state === "passed").length;
  const next = running ? results.findIndex((r) => r === undefined) : -1;
  const waiting = running && next === -1 && results.length < checks.length ? results.length : next;
  return (
    <>
      <p className={told.length === 0 && !running ? "ln-faint lw-small" : "sto-sum"} role="status">
        {running ? t(SW.running) : told.length === 0 ? t(SW.testsNote) : passed === here ? t(SW.allPass) : fill(t(SW.checksPass), { n: passed, m: here })}
        {changed && told.length > 0 && !running ? <span className="ln-faint"> {t(SW.changed)}</span> : null}
      </p>
      <ol className="sto-checks">
        {checks.map((check, i) => {
          const result = results[i];
          return (
            <CheckRow
              key={i}
              state={result?.state ?? (i === waiting ? "running" : "idle")}
              title={<span data-content>{words(check.title)}</span>}
              {...(result?.state === "failed" ? { note: <span data-content>{coded(words(result.message))}</span> } : {})}
            />
          );
        })}
      </ol>
      <p className="ln-faint lw-small sto-hidden">
        <Lock />
        {t(SW.hiddenNote)}
      </p>
    </>
  );
}

/** What a visible case says of its failure: the judge puts it in `stdout` as JSON. */
export function caseMessage(stdout: string | null): WebWords | null {
  try {
    const message = (JSON.parse(stdout ?? "") as { message?: Partial<WebWords> } | null)?.message;
    return typeof message?.en === "string" && typeof message.hg === "string" ? { en: message.en, hg: message.hg } : null;
  } catch {
    return null;
  }
}

/** Submit's verdict: every check the judge ran, the hidden ones by number alone. */
export function VerdictResults({ verdict, words, onEditorial }: { readonly verdict: Verdict; readonly words: Words; readonly onEditorial: (() => void) | null }) {
  const { t } = useLearn();
  const ok = verdict.status === "passed";
  let count = 0;
  const all = verdict.cases.map((c) => {
    const check = c.visible ? readWebCheck(c.input ?? "") : null;
    if (check === null) count += 1;
    return { c, check, hidden: count };
  });
  // What did not pass comes first: it is what the learner looks for, and the panel is small.
  const rows = [...all.filter((r) => r.c.status !== "passed"), ...all.filter((r) => r.c.status === "passed")];
  return (
    <div className="lw-verdict" data-status={verdict.status}>
      <div className="lw-v-head">
        <p className={`lw-v-title ${ok ? "lw-ok" : "lw-bad"}`} role="status">
          {ok ? <Passed /> : <Failed />}
          {t(ok ? SW.accepted : SW.notAccepted)}
        </p>
        {verdict.reward === undefined || verdict.reward.coins <= 0 ? null : <span className="ln-badge lw-coins">{fill(t(SW.coins), { n: verdict.reward.coins })}</span>}
      </div>
      <p className="lw-small">{fill(t(SW.judged), { n: verdict.passed, m: verdict.total })}</p>
      {verdict.compileOutput === null || verdict.compileOutput === "" ? null : <p className="lw-small">{verdict.compileOutput}</p>}
      <ol className="sto-checks">
        {rows.map(({ c, check, hidden }) => {
          const good = c.status === "passed";
          const message = c.visible ? caseMessage(c.stdout) : null;
          return (
            <CheckRow
              key={c.number}
              state={good ? "passed" : "failed"}
              title={check === null ? fill(t(SW.hiddenCheck), { n: hidden }) : <span data-content>{words(check.title)}</span>}
              {...(good ? {} : { note: message !== null ? <span data-content>{coded(words(message))}</span> : t(c.status === "time_limit" ? SW.tooLong : SW.hiddenFail) })}
            />
          );
        })}
      </ol>
      {onEditorial === null ? null : (
        <div className="lw-v-acts">
          <button type="button" className="ln-btn ln-btn-sm" onClick={onEditorial}>
            <BookOpen aria-hidden="true" />
            {t(SW.editorial)}
          </button>
        </div>
      )}
    </div>
  );
}

export type ConsoleLine = Extract<FromFrame, { kind: "log" | "crash" }>;

export function ConsoleLines({ lines, onOpen }: { readonly lines: readonly ConsoleLine[]; readonly onOpen: (path: string) => void }) {
  const { t } = useLearn();
  const end = useRef<HTMLDivElement>(null);
  useEffect(() => void end.current?.scrollIntoView?.({ block: "nearest" }), [lines.length]);
  if (lines.length === 0) return <p className="ln-faint lw-small">{t(SW.consoleEmpty)}</p>;
  return (
    <div className="sto-log" role="log" data-content>
      {lines.map((line, i) => (
        <div key={i} className={`sto-line sto-l-${line.kind === "crash" ? "error" : line.level}`}>
          <pre>{line.text}</pre>
          {line.kind === "crash" && line.file !== "" ? (
            <button type="button" onClick={() => onOpen(line.file)}>
              {fill(t(SW.atLine), { file: line.file, n: line.line })}
            </button>
          ) : null}
        </div>
      ))}
      <div ref={end} />
    </div>
  );
}
