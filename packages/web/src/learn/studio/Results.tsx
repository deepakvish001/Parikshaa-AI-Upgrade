import { useEffect, useRef, type ReactNode } from "react";
import type { WebCheck, WebWords } from "@parikshaa/core/web";
import type { BuildError } from "@parikshaa/studio-kit";
import type { Verdict } from "../../practice/client.ts";
import { useLearn } from "../context.tsx";
import { BookOpen, Lock } from "../icons.tsx";
import type { Tri } from "../screens.ts";
import { fill } from "../text.ts";
import { Failed, Passed, Waiting } from "./glyphs.tsx";
import type { Build } from "./builder.ts";
import type { CheckResult } from "./run.ts";
import type { FromFrame } from "./shim.ts";
import { SW } from "./words.ts";

/** The reading language a check's title and message come in. */
export type Words = (words: WebWords) => string;

/** A message's `code` between backticks, as code. */
export const coded = (text: string): ReactNode => text.split("`").map((part, i) => (i % 2 === 1 ? <code key={i}>{part}</code> : part));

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

/** A shown check as the item has it. The gates have read it whole; only its title is looked at here, so the checks' own reader comes with Run. */
export function shownCheck(input: string | null): WebCheck | null {
  try {
    const check = JSON.parse(input ?? "") as WebCheck | null;
    return typeof check?.title?.en === "string" && typeof check.title.hg === "string" && Array.isArray(check.steps) ? check : null;
  } catch {
    return null;
  }
}

/** Run's results: the visible checks, each as it comes. */
export function RunResults({ checks, results, running, changed, words, note, wait }: { /** Said before the first run, in place of a page's words. */ readonly note?: string; /** Said while it runs. */ readonly wait?: string; readonly checks: readonly WebCheck[]; readonly results: readonly (CheckResult | undefined)[]; readonly running: boolean; readonly changed: boolean; readonly words: Words }) {
  const { t } = useLearn();
  const told = results.filter((r) => r !== undefined);
  const here = checks.length - told.filter((r) => r.state === "judge").length;
  const passed = told.filter((r) => r.state === "passed").length;
  const next = running ? results.findIndex((r) => r === undefined) : -1;
  const waiting = running && next === -1 && results.length < checks.length ? results.length : next;
  return (
    <>
      <p className={told.length === 0 && !running ? "ln-faint lw-small" : "sto-sum"} role="status">
        {running ? (wait ?? t(SW.running)) : told.length === 0 ? (note ?? t(SW.testsNote)) : passed === here ? t(SW.allPass) : fill(t(SW.checksPass), { n: passed, m: here })}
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

/** Where in the code a line of a list leads. */
export type OpenAt = (path: string, line: number, column?: number) => void;

/** Errors with their places, each a way to its line. */
export function ProblemList({ errors, onOpen }: { readonly errors: readonly Pick<BuildError, "file" | "line" | "column" | "text">[]; readonly onOpen: OpenAt }) {
  return (
    <ul className="sto-problems" data-content>
      {errors.map((e, i) => (
        <li key={i}>
          <button type="button" onClick={() => onOpen(e.file, e.line, e.column)}>
            <Failed />
            <span>{e.text}</span>
            <code>{`${e.file}:${e.line}:${e.column}`}</code>
          </button>
        </li>
      ))}
    </ul>
  );
}

/** The Problems panel: what the compiler says of the code as it stands. `run`: Run was asked for and had no page to check. */
export function BuildProblems({ build, run, onOpen, again }: { readonly build: Build; readonly run: boolean; readonly onOpen: OpenAt; readonly again: () => void }) {
  const { t } = useLearn();
  const { state, errors, checked } = build;
  if (state === "slow" || state === "lost")
    return (
      <div className="sto-none" role="status">
        <p>{t(state === "slow" ? SW.tooSlow : SW.lost)}</p>
        <button type="button" className="ln-btn ln-btn-sm" onClick={again}>
          {t(SW.tryAgain)}
        </button>
      </div>
    );
  const say = state === "loading" ? SW.getting : state === "building" ? SW.building : state === "broken" ? (run ? SW.noBuildRun : SW.noBuild) : !checked ? SW.checkingTypes : errors.length === 0 ? SW.noProblems : SW.typeNote;
  return (
    <>
      <p className={errors.length === 0 ? "ln-faint lw-small" : "lw-small"} role="status">
        {t(say)}
      </p>
      {errors.length === 0 ? null : <ProblemList errors={errors} onOpen={onOpen} />}
    </>
  );
}

/** The judge's own list, one a line as a terminal shows them (`file:line:column  text`); a line without a place goes on with the one before. */
export function judgeErrors(output: string): readonly Pick<BuildError, "file" | "line" | "column" | "text">[] {
  const out: { file: string; line: number; column: number; text: string }[] = [];
  for (const row of output.split("\n")) {
    const at = /^([\w./-]+\.(?:tsx?|jsx?)):(\d+):(\d+) {2}(.*)$/.exec(row);
    if (at !== null) out.push({ file: at[1]!, line: Number(at[2]), column: Number(at[3]), text: at[4]! });
    else if (out.length > 0) out.at(-1)!.text += `\n${row}`;
  }
  return out;
}

/** Submit's verdict (the tab "Verdict"): every check the judge ran, the hidden ones by number alone. */
export function VerdictResults({ verdict, changed, words, onEditorial, onOpen }: { readonly verdict: Verdict; /** The code is not what was submitted any more. */ readonly changed: boolean; readonly words: Words; readonly onOpen: OpenAt; readonly onEditorial: (() => void) | null }) {
  const { t } = useLearn();
  const ok = verdict.status === "passed";
  const unbuilt = verdict.status === "compile_error" ? judgeErrors(verdict.compileOutput ?? "") : [];
  let count = 0;
  const all = verdict.cases.map((c) => {
    const check = c.visible ? shownCheck(c.input) : null;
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
      <p className="lw-small">{unbuilt.length > 0 ? t(SW.noBuildJudge) : fill(t(SW.judged), { n: verdict.passed, m: verdict.total })}{changed ? <span className="ln-faint"> {t(SW.changed)}</span> : null}</p>
      {unbuilt.length > 0 ? <ProblemList errors={unbuilt} onOpen={onOpen} /> : verdict.compileOutput === null || verdict.compileOutput === "" ? null : <p className="lw-small">{verdict.compileOutput}</p>}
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

export function ConsoleLines({ lines, onOpen }: { readonly lines: readonly ConsoleLine[]; readonly onOpen: OpenAt }) {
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
            <button type="button" onClick={() => onOpen(line.file, line.line)}>
              {fill(t(SW.atLine), { file: line.file, n: line.line })}
            </button>
          ) : null}
        </div>
      ))}
      <div ref={end} />
    </div>
  );
}
