import { useEffect, useId, useRef, useState, type FormEvent, type ReactNode } from "react";
import { ArrowLeft, CircleCheck, CircleX } from "lucide-react";
import type { ShownCodeQuestion } from "@parikshaa/core/code-questions";
import { useAnswer, useCheck, useOpen, type Check } from "./api-proof.ts";
import { Box } from "./box.tsx";
import { CodeLines, type Family } from "./code-lines.tsx";
import { ScreenLink } from "./context.tsx";
import { Failed, isNotFound, Loading, Offline, waitingForNetwork } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import { dateTime } from "./proof-parts.tsx";
import { clockOf, useLeft, useSaid } from "./run-clock.tsx";

/**
 * A set of questions on the learner's own accepted code (`pramaan/check/<id>`): being made, ready to start, open with its
 * clock, and how it went. The server holds the clock and the answers: what this page is sent before the learner has
 * answered has no answer in it.
 */

const Back = () => (
  <ScreenLink to="pramaan" className="pf-back">
    <ArrowLeft aria-hidden="true" />
    Pramaan Score
  </ScreenLink>
);
const FAMILY: Readonly<Record<string, Family>> = { python: "py", cpp: "c", java: "java", javascript: "js" };
const questionsWord = (n: number) => `${n} ${n === 1 ? "question" : "questions"}`;

export function CheckPage({ id }: { readonly id: string }) {
  const query = useCheck(id);
  const check = query.data;
  const heading = useRef<HTMLHeadingElement>(null);
  // A new step of the page is a new page to a screen reader: its name is said, and what is under it is next.
  const state = check?.state;
  const before = useRef(state);
  useEffect(() => {
    if (before.current !== undefined && before.current !== state) heading.current?.focus();
    before.current = state;
  }, [state]);
  if (check === undefined)
    return (
      <div className="vk-stack">
        <PageHead title={isNotFound(query.error) ? "These questions are not here" : "Questions on your code"} eyebrow={<Back />} />
        {isNotFound(query.error) ? null : waitingForNetwork(query) ? <Offline waiting /> : query.isError ? <Failed error={query.error} onRetry={() => void query.refetch()} retrying={query.isFetching} /> : <Loading />}
      </div>
    );
  const [title, sub] = headOf(check);
  return (
    <div className="vk-stack">
      <PageHead title={title} sub={sub} eyebrow={<Back />} headingRef={heading} />
      {check.state === "waiting" ? <Waiting /> : check.state === "ready" ? <Ready check={check} /> : check.state === "open" ? <Open key={check.id} check={check} /> : check.state === "none" ? <None check={check} /> : <Over check={check} />}
    </div>
  );
}

function headOf({ state, kind, problem }: Check): readonly [string, string] {
  switch (state) {
    case "passed":
      return kind === "verify" ? ["This solve is Verified", problem.title] : ["Re-check passed", problem.title];
    case "failed":
      return ["Not this time", problem.title];
    case "none":
      return ["No questions for this code", problem.title];
    default:
      return ["Questions on your code", problem.title];
  }
}

function Waiting() {
  return (
    <Box>
      <div className="pf-wait" role="status">
        <span className="pf-spin" aria-hidden="true" />
        <p>
          <b>Your questions are being made.</b> The judge runs your code on a few small inputs. Everyone's submissions go first, so this may take a minute. You can leave this page and come back.
        </p>
      </div>
    </Box>
  );
}

function Ready({ check }: { readonly check: Check }) {
  const open = useOpen(check.id);
  return (
    <Box>
      <ul className="pf-rules">
        <li>{`${questionsWord(check.count)} on the code you had accepted, ${check.minutes} minutes in all.`}</li>
        <li>Your code stays beside the questions. Paper helps.</li>
        <li>You answer once. The time goes on if you leave the page, and Run and Submit are closed until you have answered.</li>
        <li>{check.kind === "verify" ? "If it does not work out, the solve stays Solved and there are new questions a day later." : "If it does not work out, the solve is Solved again and your score goes down a little. You can make it Verified again a day later."}</li>
      </ul>
      <button type="button" className="ln-btn ln-btn-lg ln-btn-pri" disabled={open.isPending} onClick={() => open.mutate(null)}>
        {check.count === 1 ? "Show the question" : "Show the questions"}
      </button>
    </Box>
  );
}

const draftKey = (id: string) => `parikshaa.learn.proof.${id}`;
/** What was written so far, for a page loaded again while the clock goes on. */
function kept(check: Check): string[][] {
  const empty = check.questions.map((q) => (q.kind === "output" ? q.inputs.map(() => "") : [""]));
  try {
    const saved: unknown = JSON.parse(sessionStorage.getItem(draftKey(check.id)) ?? "null");
    if (Array.isArray(saved)) return empty.map((e, i) => e.map((_, k) => String((saved[i] as unknown[] | undefined)?.[k] ?? "")));
  } catch {
    // Nothing kept, or a private window.
  }
  return empty;
}

function Open({ check }: { readonly check: Check }) {
  const answer = useAnswer(check.id);
  const [given, setGiven] = useState(() => kept(check));
  const left = useLeft({ endsAt: check.endsAt!, ahead: check.ahead });
  const said = useSaid(left);
  const blank = given.filter((g) => g.some((x) => x.trim() === "")).length;
  const sent = useRef(false);
  const { mutate } = answer;
  const send = (event?: FormEvent) => {
    event?.preventDefault();
    if (answer.isPending) return;
    mutate(given, {
      onSuccess: () => {
        try {
          sessionStorage.removeItem(draftKey(check.id));
        } catch {
          // It was never kept.
        }
      },
    });
  };
  // Time is up: what is written goes as it stands, once.
  useEffect(() => {
    if (left > 0 || sent.current) return;
    sent.current = true;
    mutate(given);
  }, [left, given, mutate]);
  const write = (i: number, k: number, text: string) => {
    const next = given.map((g, a) => (a === i ? g.map((x, b) => (b === k ? text : x)) : g));
    setGiven(next);
    try {
      sessionStorage.setItem(draftKey(check.id), JSON.stringify(next));
    } catch {
      // The page has it.
    }
  };
  return (
    <form className="pf-work" onSubmit={send} aria-label="Questions on your code">
      <div className="pf-clock">
        <span>Time left</span>
        <b role="timer" aria-label="Time left" data-low={left <= 60 ? true : undefined}>
          {clockOf(left)}
        </b>
        <span className="ln-sr" role="status">
          {said}
        </span>
      </div>
      <Code check={check} />
      <div className="vk-stack">
        {check.questions.map((q, i) => (
          <Asked key={i} n={i + 1} of={check.questions.length} question={q}>
            <Fields question={q} given={given[i]!} onChange={(k, text) => write(i, k, text)} disabled={answer.isPending} />
          </Asked>
        ))}
        <div className="pf-send">
          <button type="submit" className="ln-btn ln-btn-lg ln-btn-go" disabled={answer.isPending}>
            {answer.isPending ? "Sending" : "Send my answers"}
          </button>
          <span className="pf-quiet">{blank === 0 ? "You answer once." : `${questionsWord(blank)} not answered yet.`}</span>
        </div>
      </div>
    </form>
  );
}

const Code = ({ check }: { readonly check: Check }) =>
  check.code === null ? null : (
    <Box title="Your code" id="pf-code" flush className="pf-code">
      <CodeLines code={check.code.source.replace(/\s+$/, "")} family={FAMILY[check.code.language] ?? "c"} label="Your accepted code" />
    </Box>
  );

function Asked({ question: q, n, of, children }: { readonly question: ShownCodeQuestion; readonly n: number; readonly of: number; readonly children: ReactNode }) {
  return (
    <fieldset className="vk-box pf-q">
      <legend>
        <small>{of === 1 ? "One question" : `Question ${n} of ${of}`}</small>
        {askOf(q)}
      </legend>
      {q.change === null ? null : (
        <div className="pf-change">
          <p>
            <span>{`Line ${q.line} now`}</span>
            <code>{q.change.from}</code>
          </p>
          <p>
            <span>Changed to</span>
            <code>{q.change.to}</code>
          </p>
        </div>
      )}
      {children}
    </fieldset>
  );
}

function askOf(q: ShownCodeQuestion): ReactNode {
  switch (q.kind) {
    case "output":
      return q.inputs.length === 1 ? "What does your code give on this input?" : "What does your code give on each of these inputs?";
    case "change":
      return "One line of your code is changed. On which input does the answer then change?";
    default:
      return (
        <>
          {`The loop that starts on line ${q.line} has just ended. What is the value of `}
          <code>{q.variable}</code>?
        </>
      );
  }
}

const Input = ({ children }: { readonly children: string }) => <pre className="pf-in" tabIndex={0}>{children}</pre>;

function Fields({ question: q, given, onChange, disabled }: { readonly question: ShownCodeQuestion; readonly given: readonly string[]; readonly onChange: (k: number, text: string) => void; readonly disabled: boolean }) {
  const id = useId();
  if (q.kind === "change")
    return (
      <div className="pf-opts">
        {q.inputs.map((input, k) => (
          <label key={k} className="pf-opt">
            <input type="radio" name={id} value={k} checked={given[0] === String(k)} onChange={() => onChange(0, String(k))} disabled={disabled} />
            <pre>{input}</pre>
          </label>
        ))}
      </div>
    );
  return (
    <div className="pf-fields">
      {q.inputs.map((input, k) => (
        <div key={k} className="pf-field">
          <div>
            <small>Input</small>
            <Input>{input}</Input>
          </div>
          <div>
            <label htmlFor={`${id}-${k}`}>{q.kind === "value" ? "Its value" : q.inputs.length === 1 ? "The output" : `The output of input ${k + 1}`}</label>
            <textarea id={`${id}-${k}`} className="ln-input pf-out" rows={q.kind === "output" && q.inputs.length === 1 ? 3 : 1} maxLength={200} spellCheck={false} autoCapitalize="off" autoComplete="off" value={given[k] ?? ""} onChange={(e) => onChange(k, e.target.value)} disabled={disabled} />
          </div>
        </div>
      ))}
    </div>
  );
}

function None({ check }: { readonly check: Check }) {
  return (
    <Box>
      <p className="pf-p">{check.kind === "verify" ? "We could not find fair questions for this code: the inputs or the outputs are not ones to work out by hand. Nothing is held against you, and the solve stays Solved. If you solve it another way, you can ask again at once." : "We could not find a fair question this time. The solve stays Verified, and we ask again later."}</p>
      <ScreenLink to={`problems/${check.problem.slug}`} className="ln-btn">
        Back to the problem
      </ScreenLink>
    </Box>
  );
}

function Over({ check }: { readonly check: Check }) {
  const result = check.result!;
  const passed = check.state === "passed";
  return (
    <>
      <section className="vk-box pf-over" data-passed={passed} aria-label="How it went">
        {passed ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
        <div>
          <p>
            <b>{`${result.right} of ${check.count} right`}</b>
            {result.change === null ? null : <span>{result.change.change === 0 ? `Your score stays at ${result.change.after}` : `Your score is ${result.change.after} (${result.change.change > 0 ? "+" : ""}${result.change.change})`}</span>}
          </p>
          <p>
            {result.late ? "The time ran out before your answers came. " : ""}
            {passed
              ? check.kind === "verify"
                ? "One more question on it comes in a few weeks."
                : "It counts a quarter more from now on."
              : `${check.kind === "verify" ? "The solve stays Solved, as it was." : "The solve is Solved again. You can appeal this in the score's history."} New questions on it from ${dateTime(result.retryAt)}.`}
          </p>
        </div>
        <p className="pf-acts">
          <ScreenLink to="pramaan" className="ln-btn ln-btn-pri">
            See the score
          </ScreenLink>
          <ScreenLink to={`problems/${check.problem.slug}`} className="ln-btn">
            Back to the problem
          </ScreenLink>
        </p>
      </section>
      <div className="pf-work">
        <Code check={check} />
        <div className="vk-stack">
          {check.questions.map((q, i) => {
            const a = result.answers[i]!;
            const say = (values: readonly string[]) => (q.kind === "change" ? values.map((v) => q.inputs[Number(v)] ?? "") : values);
            return (
              <Asked key={i} n={i + 1} of={check.questions.length} question={q}>
                <p className={a.right ? "pf-right" : "pf-bad"}>
                  {a.right ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}
                  {a.right ? "Right" : "Not right"}
                </p>
                {q.kind === "change" ? null : q.inputs.map((input, k) => <Said key={k} name={q.inputs.length === 1 ? "Input" : `Input ${k + 1}`} text={input} />)}
                {a.right || a.given === null || a.given.every((g) => g.trim() === "") ? null : <Said name="You said" text={say(a.given).join("\n")} />}
                <Said name={q.kind === "change" ? "The input it changes on" : "Your code gives"} text={say(a.answer).join("\n")} />
              </Asked>
            );
          })}
        </div>
      </div>
    </>
  );
}

const Said = ({ name, text }: { readonly name: string; readonly text: string }) => (
  <div className="pf-said">
    <small>{name}</small>
    <Input>{text}</Input>
  </div>
);
