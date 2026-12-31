import { useId, useState, type FormEvent, type ReactNode } from "react";
import { ArrowRight, Check, CircleAlert, CircleCheck, CircleX, Hash, Lightbulb, ListChecks, Target, Variable } from "lucide-react";
import type { LabActivityView, LabPage, LabStep, LabVerdict, TextLanguage } from "@parikshaa/core/browser";
import { langOf } from "../text-lang.ts";
import { hereAsNext } from "../data.tsx";
import { ScreenLink, useLearn } from "../context.tsx";
import { coded } from "../studio/Results.tsx";
import { Board, ScoreAsk, ScoreSaid } from "./Score.tsx";

/**
 * A lab's activities, part by part (the approved mock's left side): one is open at a time, with what it asks, its answer
 * or its Check, what was not right yet, its hints one by one, and our answer after the last.
 */
export interface Asked {
  readonly verdict: LabVerdict | null;
  /** Why the last try did not get through, in words. */
  readonly trouble: string | null;
  /** Options of a choice that were tried and are not right. */
  readonly missed: readonly number[];
}
export const NOT_ASKED: Asked = { verdict: null, trouble: null, missed: [] };
export type Pending = "check" | "hint" | null;

const KIND = { variable: [Variable, "Make a variable"], number: [Hash, "Give a number"], choice: [ListChecks, "Choose one"], score: [Target, "Guess, and be scored"] } as const;
const kindOf = (a: LabActivityView) => KIND[(a.score ?? null) === null ? a.kind : "score"];
const count = (n: number, one: string) => `${n} ${one}${n === 1 ? "" : "s"}`;
/** A number as a learner types one: with commas, spaces or ₹. */
export const typedNumber = (text: string): number | null => {
  const plain = text.replace(/[₹,\s]/g, "");
  const n = Number(plain);
  return plain === "" || !Number.isFinite(n) ? null : n;
};

export function Activities({
  lab,
  steps,
  open,
  setOpen,
  lang,
  of,
}: {
  readonly lab: LabPage;
  readonly steps: Readonly<Record<string, LabStep>>;
  readonly open: string | null;
  readonly setOpen: (id: string | null) => void;
  readonly lang: string | undefined;
  /** The inside of the one that is open. */
  readonly of: (activity: LabActivityView) => ReactNode;
}) {
  const id = useId();
  return lab.parts.map((part) => {
    const mine = lab.list.filter((a) => a.part === part.id);
    return (
      <section key={part.id} aria-labelledby={`${id}-${part.id}`}>
        <div className="dl-part">
          <h2 id={`${id}-${part.id}`} lang={lang} data-content>
            {part.title}
          </h2>
          <span>{`${mine.filter((a) => steps[a.id]?.right === true).length} of ${mine.length}`}</span>
        </div>
        <ol className="dl-list">
          {mine.map((a) => {
            const on = open === a.id;
            const right = steps[a.id]?.right === true;
            const [Icon, kind] = kindOf(a);
            return (
              <li key={a.id} className={`dl-act${on ? " dl-on" : ""}${right ? " dl-right" : ""}`}>
                <h3>
                  <button type="button" aria-expanded={on} aria-controls={`${id}-${a.id}`} onClick={() => setOpen(on ? null : a.id)}>
                    <span className="dl-n" aria-hidden="true">
                      {right ? <Check /> : lab.list.indexOf(a) + 1}
                    </span>
                    <span className="ln-grow" lang={lang} data-content>
                      {a.title}
                    </span>
                    {right ? <span className="ln-sr">, done</span> : null}
                    <Icon aria-hidden="true" className="dl-kind" />
                    <span className="ln-sr">{`, ${kind}`}</span>
                  </button>
                </h3>
                <div id={`${id}-${a.id}`} className="dl-body" hidden={!on}>
                  {on ? of(a) : null}
                </div>
              </li>
            );
          })}
        </ol>
      </section>
    );
  });
}

export function Activity({
  slug,
  activity: a,
  step,
  asked,
  pending,
  signedIn,
  textLanguage,
  cellNames,
  onCheck,
  onHint,
  onUse,
  onCell,
  next,
}: {
  readonly slug: string;
  readonly activity: LabActivityView;
  readonly step: LabStep | undefined;
  readonly asked: Asked;
  readonly pending: Pending;
  readonly signedIn: boolean;
  readonly textLanguage: TextLanguage;
  /** Each cell by its place in the notebook, for where an error is. */
  readonly cellNames: (id: string) => string | null;
  readonly onCheck: (given: { readonly number: number } | { readonly choice: number } | null) => void;
  /** The next hint; after the last, our answer. */
  readonly onHint: () => void;
  /** Puts our answer in the activity's cell; none where it has no cell. */
  readonly onUse: ((source: string) => void) | null;
  readonly onCell: (() => void) | null;
  /** What comes after this one is right. */
  readonly next: { readonly label: string; readonly go: () => void } | null;
}) {
  const { site } = useLearn();
  const lang = langOf(textLanguage);
  const box = useId();
  const [text, setText] = useState("");
  const [odd, setOdd] = useState(false);
  const right = step?.right === true;
  /** An answer that is right may still be bettered. */
  const score = a.score ?? null;
  const answer = step?.answer ?? null;
  const { verdict, trouble, missed } = asked;
  const busy = pending !== null;
  const say = verdict === null || verdict.right || verdict.say === null ? null : textLanguage === "hi-Latn" ? verdict.say.hg : verdict.say.en;
  const hints = step?.hints ?? [];
  const back = hereAsNext(site);
  const send = (event: FormEvent) => {
    event.preventDefault();
    const n = typedNumber(text);
    setOdd(n === null);
    if (n !== null) onCheck({ number: n });
  };
  const more = (right && score === null) || !signedIn ? null : answer === null ? (
    <button type="button" className="ln-btn ln-btn-sm" onClick={onHint} disabled={busy}>
      <Lightbulb aria-hidden="true" />
      {hints.length >= a.hints || right ? (score === null ? "Show the answer" : "Show our model") : hints.length === 0 ? "Hint" : `Hint ${hints.length + 1} of ${a.hints}`}
    </button>
  ) : null;
  const toCell =
    onCell === null ? null : (
      <button type="button" className="ln-btn ln-btn-sm dl-tocell" onClick={onCell}>
        Go to its cell
      </button>
    );
  return (
    <>
      <p lang={lang} data-content>
        {coded(a.ask)}
      </p>
      {score === null ? null : <ScoreAsk of={score} />}
      {!signedIn ? (
        <p className="dl-msg">
          <CircleAlert aria-hidden="true" />
          <span>
            <ScreenLink to={back === null ? "signin" : `signin?next=${encodeURIComponent(back)}`}>Sign in</ScreenLink> to check your answer and get hints. You can run the notebook without it.
          </span>
        </p>
      ) : a.kind === "choice" ? (
        <div className="dl-options" role="group" aria-label="Answers" lang={lang}>
          {a.options.map((option, i) => {
            const is = right && answer?.choice === i ? "yes" : missed.includes(i) ? "no" : null;
            return (
              <button key={i} type="button" className={is === null ? undefined : `dl-${is}`} aria-disabled={right || busy || missed.includes(i)} onClick={() => right || busy || missed.includes(i) || onCheck({ choice: i })}>
                <kbd aria-hidden="true">{"ABCDEF"[i]}</kbd>
                <span className="ln-grow" data-content>
                  {option}
                </span>
                {is === "yes" ? <CircleCheck aria-hidden="true" className="dl-yes-i" /> : is === "no" ? <CircleX aria-hidden="true" className="dl-no-i" /> : null}
                {is === null ? null : <span className="ln-sr">{is === "yes" ? "Right" : "Not this one"}</span>}
              </button>
            );
          })}
        </div>
      ) : a.kind === "number" && !right ? (
        <form className="dl-number" onSubmit={send}>
          <label htmlFor={box}>Your answer</label>
          <input id={box} className="ln-input" inputMode="decimal" autoComplete="off" value={text} onChange={(e) => (setText(e.target.value), setOdd(false))} aria-invalid={odd} {...(odd ? { "aria-describedby": `${box}-odd` } : {})} />
          <button type="submit" className="ln-btn ln-btn-sm ln-btn-pri" disabled={busy}>
            {pending === "check" ? "Checking…" : "Check"}
          </button>
          {odd ? (
            <span id={`${box}-odd`} className="dl-odd" role="alert">
              Write a number.
            </span>
          ) : null}
        </form>
      ) : null}

      <div role="status">
        {right ? (
          <div className="dl-msg dl-good">
            <CircleCheck aria-hidden="true" />
            <div>
              <p>
                <b>{step.helped ? "Right, with help." : step.tries === 1 ? "Right, first try." : `Right, in ${count(step.tries, "try").replace("trys", "tries")}.`}</b>
              </p>
              {step.explain === null ? null : (
                <p lang={lang} data-content>
                  {coded(step.explain)}
                </p>
              )}
            </div>
          </div>
        ) : trouble !== null ? (
          <div className="dl-msg">
            <CircleAlert aria-hidden="true" />
            <p>{trouble}</p>
          </div>
        ) : say !== null ? (
          <div className="dl-msg dl-bad">
            <CircleX aria-hidden="true" />
            <div>
              <p lang={lang} data-content>
                {coded(say)}
              </p>
              {verdict?.error == null ? null : (
                <p className="dl-error" data-content>
                  {`${cellNames(verdict.error.cell) ?? "A cell"}${verdict.error.line === null ? "" : `, line ${verdict.error.line}`}: `}
                  <b>{verdict.error.name}</b>
                  {verdict.error.text === "" ? "" : `: ${verdict.error.text}`}
                </p>
              )}
              {verdict?.tables == null || !verdict.tables.shown || score !== null ? null : (
                <ul className="dl-tables">
                  <li>
                    <CircleCheck aria-hidden="true" className="dl-yes-i" />
                    Your table
                  </li>
                  <li>
                    <CircleX aria-hidden="true" className="dl-no-i" />A second, hidden table
                  </li>
                </ul>
              )}
            </div>
          </div>
        ) : null}
        {/* Once it was right the box above says so for good: what a later try came to is said here. */}
        {!right || score === null ? null : trouble !== null ? <p className="dl-aim">{trouble}</p> : say === null ? null : (
          <p className="dl-aim" lang={lang} data-content>
            {coded(say)}
          </p>
        )}
        {score === null ? null : <ScoreSaid of={score} verdict={verdict} step={step} />}
      </div>
      {score === null || !right ? null : <Board slug={slug} />}

      {hints.length === 0 || right ? null : (
        <ol className="dl-hints" aria-label="Hints" lang={lang} data-content>
          {hints.map((h, i) => (
            <li key={i}>{coded(h)}</li>
          ))}
        </ol>
      )}
      {answer === null || (right && !step!.helped && score === null) ? null : (
        <div className="dl-answer">
          <h4>{score === null ? "Our answer" : "Our model"}</h4>
          {answer.number !== null ? <p data-content>{answer.number.toLocaleString("en-IN")}</p> : answer.choice !== null ? <p data-content>{a.options[answer.choice]}</p> : null}
          {answer.source === null ? null : (
            <pre tabIndex={0} data-content>
              {answer.source}
            </pre>
          )}
          {right || step?.explain == null ? null : (
            <p lang={lang} data-content>
              {coded(step.explain)}
            </p>
          )}
          {onUse === null || answer.source === null || right ? null : (
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => onUse(answer.source!)}>
              Put it in the cell
            </button>
          )}
        </div>
      )}
      <div className="dl-row">
        {right ? (
          next === null ? null : (
            <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" onClick={next.go}>
              {next.label}
              <ArrowRight aria-hidden="true" />
            </button>
          )
        ) : a.kind === "variable" && signedIn ? (
          <button type="button" className="ln-btn ln-btn-sm ln-btn-pri" disabled={busy} onClick={() => onCheck(null)}>
            {pending === "check" ? "Checking…" : "Check"}
          </button>
        ) : null}
        {right && score !== null && signedIn ? (
          <button type="button" className="ln-btn ln-btn-sm" disabled={busy} onClick={() => onCheck(null)}>
            {pending === "check" ? "Checking…" : "Check a better one"}
          </button>
        ) : null}
        {more}
        {toCell}
      </div>
      {score === null || !signedIn || answer !== null || (!right && hints.length < a.hints) ? null : <p className="nb-kept">Once you open our model, new scores are not kept.</p>}
    </>
  );
}
