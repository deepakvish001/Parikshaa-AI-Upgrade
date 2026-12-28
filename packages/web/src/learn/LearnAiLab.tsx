import { Suspense, useEffect, useId, useRef, useState, type ReactNode } from "react";
import { ArrowRight, ArrowUp, Bug, Check, CircleAlert, CircleCheck, CircleX, Clock, FileCode, GitCompare, ListChecks, MessageSquare, Minus, Play, RotateCcw, Sparkles, UserRound, X } from "lucide-react";
import { AI_LAB_STEPS, AI_WORK_LIMITS, checkProblem, lineDiff, planReady, type AiExplainMark, type AiLabChange, type AiLabStep, type AiLabView } from "@parikshaa/core/ai-work";
import { Back, plural, waits } from "./ai-work-parts.tsx";
import { useAiLab, useLabStep, type LabAsk } from "./api-ai-work.ts";
import { Box, toneAt, toneClass } from "./box.tsx";
import { lazyEditor } from "./CodeRun.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Loading, SignedOut, useLearnData } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import "./learn-ai-lab.css";

/**
 * A ticket lab (`ai-track/labs/<lab>`; docs/learn/mock-v7 `#lab-canteen`): bug reports on a small app, a plan before any
 * code, fixes with a helper whose changes the learner says yes or no to, tests on the judge, three questions with the
 * helper gone, and what happened. Each step is the server's (api learn-ai-work.ts): the page sends what was pressed and
 * draws what came back; only an edit not yet run is the page's own.
 */

const NAMES: Readonly<Record<AiLabStep, string>> = { tickets: "Tickets", plan: "Plan", fix: "Fix", explain: "Explain", result: "Result" };
const editorChunk = lazyEditor(() => import("../components/CodeEditor.tsx"));
type Step = (ask: LabAsk) => Promise<AiLabView | null>;

export function AiLab({ id }: { readonly id: string }) {
  const lab = useAiLab(id);
  return waits("Ticket lab", lab) ?? <Lab lab={lab.data!} />;
}

function Lab({ lab }: { readonly lab: AiLabView }) {
  const { signedIn } = useLearnData();
  const { setTitle } = useLearn();
  const { step, busy } = useLabStep(lab.id);
  const [at, setAt] = useState<AiLabStep>(lab.state === "new" ? "tickets" : lab.reach);
  const reach = AI_LAB_STEPS.indexOf(lab.reach);
  // A step that closed again (the code was changed after the tests passed) is left for the one that is open.
  const here = AI_LAB_STEPS.indexOf(at) > reach ? lab.reach : at;
  const index = AI_LAB_STEPS.indexOf(here);
  useEffect(() => setTitle?.(lab.title), [setTitle, lab.title]);
  const go = (to: AiLabStep) => {
    setAt(to);
    window.scrollTo({ top: 0 });
  };
  const shared = { lab, step, busy: busy?.do ?? null, go };
  return (
    <div className="vk-stack al-lab">
      <PageHead title={lab.title} sub={here === "fix" ? undefined : lab.line} eyebrow={<Back />}>
        {lab.seconds < 60 ? null : (
          <span className="al-time">
            <Clock aria-hidden="true" />
            {`${Math.round(lab.seconds / 60)} min`}
          </span>
        )}
        <ol className="al-steps" aria-label="Steps of the lab">
          {AI_LAB_STEPS.map((s, i) => (
            <li key={s} className={i < index ? "aw-was" : i === index ? "aw-now" : undefined}>
              <button type="button" disabled={!signedIn || i > reach} aria-current={i === index ? "step" : undefined} onClick={() => go(s)}>
                <i aria-hidden="true">{i < index ? <Check /> : i + 1}</i>
                <span>{NAMES[s]}</span>
              </button>
            </li>
          ))}
        </ol>
      </PageHead>
      {here === "tickets" || !signedIn ? <Tickets lab={lab} go={go} /> : here === "plan" ? <Plan {...shared} /> : here === "fix" ? <Fix {...shared} /> : here === "explain" ? <Explain {...shared} /> : <Result {...shared} />}
    </div>
  );
}

interface Shared {
  readonly lab: AiLabView;
  readonly step: Step;
  readonly busy: LabAsk["do"] | null;
  readonly go: (to: AiLabStep) => void;
}
const toneOf = (lab: AiLabView, ticket: string) => toneClass(toneAt([3, 4, 2][lab.tickets.findIndex((t) => t.id === ticket)] ?? 0));
const Ticket = ({ lab, id }: { readonly lab: AiLabView; readonly id: string }) => <span className={`aw-mini ${toneOf(lab, id)}`}>{id}</span>;

// --- the reports ---------------------------------------------------------------------------------------------------------

const RULES = [
  [ListChecks, "You plan first", "The helper opens when every ticket has a check a test can prove."],
  [GitCompare, "You decide", "It suggests a change. You say yes or no, and why."],
  [CircleCheck, "Tests have the last word", "They run your code on our server, as often as you like."],
  [UserRound, "You explain it alone", "Three questions at the end. The helper is gone by then."],
] as const;

function Tickets({ lab, go }: Pick<Shared, "lab" | "go">) {
  const { signedIn } = useLearnData();
  return (
    <>
      <ul className="al-tickets">
        {lab.tickets.map((t) => (
          <li key={t.id} className={`vk-tint aw-pad ${toneOf(lab, t.id)}`}>
            <p className="aw-line">
              <Ticket lab={lab} id={t.id} />
              <span className="ln-grow" />
              <small>{t.from}</small>
            </p>
            <h2>{t.title}</h2>
            <dl>
              <dt>Now</dt>
              <dd>{t.now}</dd>
              <dt>Should be</dt>
              <dd>{t.want}</dd>
            </dl>
          </li>
        ))}
      </ul>
      <section className="vk-box" aria-label="How the lab works">
        <ul className="al-rules">
          {RULES.map(([Icon, title, line], i) => (
            <li key={title} className={toneClass(toneAt(i))}>
              <Icon aria-hidden="true" />
              <b>{title}</b>
              <p>{line}</p>
            </li>
          ))}
        </ul>
      </section>
      {signedIn ? (
        <button type="button" className="ln-btn ln-btn-pri ln-btn-lg al-go" onClick={() => go("plan")}>
          {lab.state === "new" ? "Write the plan" : "See the plan"}
          <ArrowRight aria-hidden="true" />
        </button>
      ) : (
        <SignedOut title="Sign in to fix them" />
      )}
    </>
  );
}

// --- the plan ------------------------------------------------------------------------------------------------------------

function Plan({ lab, step, busy, go }: Shared) {
  const ids = useId();
  const [plan, setPlan] = useState(lab.plan);
  const ready = planReady(plan, lab.tickets);
  const over = lab.result !== null;
  const field = (id: string, value: string, placeholder: string, change: (value: string) => void) => (
    <input id={id} className="ln-input" maxLength={AI_WORK_LIMITS.why} autoComplete="off" readOnly={over} placeholder={placeholder} value={value} onChange={(event) => change(event.target.value)} />
  );
  return (
    <form
      className="vk-stack"
      onSubmit={(event) => {
        event.preventDefault();
        if (over) go("fix");
        else if (ready && busy === null) void step({ do: "plan", ...plan }).then((saved) => (saved === null ? undefined : go("fix")));
      }}
    >
      <div className="vk-two">
        <section className="vk-box al-plan" aria-label="The plan">
          {lab.tickets.map((t) => {
            const problem = checkProblem(plan.checks[t.id] ?? "");
            return (
              <div key={t.id} className={toneOf(lab, t.id)}>
                <h2>
                  <Ticket lab={lab} id={t.id} /> {t.title}
                </h2>
                <p>
                  <b>What is wrong:</b> {t.cause}
                </p>
                <label htmlFor={`${ids}${t.id}`}>Fixed when</label>
                {field(`${ids}${t.id}`, plan.checks[t.id] ?? "", "An input, and exactly what it must give", (value) => setPlan({ ...plan, checks: { ...plan.checks, [t.id]: value } }))}
                <p className={problem === null ? "aw-ok" : "al-warn"} role="status">
                  {problem === null ? <CircleCheck aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
                  {problem ?? "A test can prove this"}
                </p>
              </div>
            );
          })}
          <div className={toneClass("navy")}>
            <label htmlFor={`${ids}not`}>Not doing</label>
            {field(`${ids}not`, plan.not, "Something near this that you leave alone", (not) => setPlan({ ...plan, not }))}
            <label htmlFor={`${ids}risk`}>Worried about</label>
            {field(`${ids}risk`, plan.risk, "One thing this change could break", (risk) => setPlan({ ...plan, risk }))}
          </div>
        </section>
        <Box title="Before the helper opens" id="al-gate">
          <ul className="aw-who">
            {[...lab.tickets.map((t) => [checkProblem(plan.checks[t.id] ?? "") === null, `${t.id} has a check with an example`] as const), [plan.not.trim() !== "", "One thing you will not do"] as const].map(([ok, text]) => (
              <li key={text}>
                <span className={ok ? "aw-ok" : "aw-dim"}>{ok ? <CircleCheck aria-hidden="true" /> : <Clock aria-hidden="true" />}</span>
                {text}
                {ok ? <span className="ln-sr"> (done)</span> : null}
              </li>
            ))}
          </ul>
          <p className="al-small">Simple rules check this, not an AI: an example with a number, and a line on what you leave alone.</p>
        </Box>
      </div>
      <button type="submit" className="ln-btn ln-btn-pri ln-btn-lg al-go" disabled={!over && (!ready || busy !== null)}>
        {over ? "See the code" : "Start fixing"}
        <ArrowRight aria-hidden="true" />
      </button>
    </form>
  );
}

// --- the fix -------------------------------------------------------------------------------------------------------------

/**
 * The edits after the editor says a file's text. The editor says it too when the text is set from outside, and just after
 * a save that may be the server's text from before it, for a moment: what the server has is no edit, or that old text
 * would stand as one, over what was saved.
 */
export function typed(was: Readonly<Record<string, string>>, file: string, text: string, server: string | undefined): Readonly<Record<string, string>> {
  if (text !== server) return { ...was, [file]: text };
  return Object.fromEntries(Object.entries(was).filter(([name]) => name !== file));
}

function Fix({ lab, step, busy: sending, go }: Shared) {
  const { theme } = useLearn();
  const [CodeEditor] = useState(editorChunk);
  const [file, setFile] = useState(lab.files[0]!.name);
  // What was typed and is not on the server yet, by file.
  const [edits, setEdits] = useState<Readonly<Record<string, string>>>({});
  const over = lab.result !== null;
  const source = (name: string) => edits[name] ?? lab.files.find((f) => f.name === name)!.source;
  const [drawn, setDrawn] = useState(0);
  const saving = useRef<Promise<unknown>>(Promise.resolve());
  // What was asked for and waits for its save. The save on leaving the editor locks nothing: it begins as the learner
  // presses a button, and a button locked under the finger never gets its click.
  const [asked, setAsked] = useState<LabAsk["do"] | null>(null);
  const busy = asked ?? (sending === "save" ? null : sending);
  /** Each edit to the server before anything that reads the code; one that is refused stops what was to follow. */
  const save = async (): Promise<boolean> => {
    await saving.current;
    let ok = true;
    for (const [name, text] of Object.entries(edits)) if (text !== lab.files.find((f) => f.name === name)?.source) ok = (await step({ do: "save", file: name, source: text })) !== null && ok;
    // What was typed while this was on its way is not saved yet.
    if (ok) setEdits((was) => Object.fromEntries(Object.entries(was).filter(([name, text]) => text !== edits[name])));
    return ok;
  };
  const after = async (ask: LabAsk) => {
    setAsked(ask.do);
    try {
      if (!(await save())) return null;
      const next = await step(ask);
      if (next !== null && (ask.do === "decide" || ask.do === "restore")) setDrawn((n) => n + 1);
      return next;
    } finally {
      setAsked(null);
    }
  };
  const dirty = Object.keys(edits).some((name) => edits[name] !== lab.files.find((f) => f.name === name)?.source);
  const ran = lab.results.some((t) => t.ok !== null);
  const passed = lab.results.filter((t) => t.ok).length;
  const stale = ran && (lab.stale || dirty);
  const all = passed === lab.results.length && !stale;
  const run = () => {
    if (busy === null && !over) void after({ do: "run" });
  };
  return (
    <div className="al-bench">
      <section className="vk-box al-code" aria-label="The code">
        <div className="al-bar" role="tablist" aria-label="Files">
          {lab.files.map((f) => (
            <button key={f.name} type="button" role="tab" aria-selected={f.name === file} onClick={() => setFile(f.name)}>
              {f.name}
              {f.changed || (edits[f.name] ?? f.source) !== f.source ? (
                <span className="al-dot">
                  <span className="ln-sr"> (changed)</span>
                </span>
              ) : null}
            </button>
          ))}
        </div>
        <div
          className="al-editor"
          onBlur={() => {
            if (dirty && busy === null) saving.current = save();
          }}
        >
          <Suspense fallback={<Loading shape="doc" />}>
            <CodeEditor key={`${file} ${drawn}`} value={source(file)} language="javascript" label={file} disabled={over} onChange={(text) => setEdits((was) => typed(was, file, text.slice(0, AI_WORK_LIMITS.source), lab.files.find((f) => f.name === file)?.source))} dark={theme === "dark"} onRunShortcut={run} tabSize={2} />
          </Suspense>
        </div>
      </section>
      <section className="vk-box al-tests" aria-label="Tests">
        <div className="al-bar">
          <h2>Tests</h2>
          <small role="status">{busy === "run" ? "Running…" : !ran ? "Not run yet" : stale ? "The code changed. Run them again." : `${passed} of ${lab.results.length} pass`}</small>
          <span className="ln-grow" />
          <button type="button" className="ln-btn ln-btn-sm" disabled={busy !== null || over || (!lab.files.find((f) => f.name === file)!.changed && !dirty)} onClick={() => void after({ do: "restore", file })}>
            <RotateCcw aria-hidden="true" />
            First version
          </button>
          <button type="button" className={all ? "ln-btn ln-btn-sm" : "ln-btn ln-btn-pri ln-btn-sm"} disabled={busy !== null || over} onClick={run} aria-keyshortcuts="Control+Enter">
            <Play aria-hidden="true" />
            Run tests
          </button>
        </div>
        <ul className={stale ? "al-stale" : undefined} tabIndex={0} aria-label="Every test">
          {lab.results.map((t) => (
            <li key={t.title}>
              <span className={`al-mark${t.ok === null ? "" : t.ok ? " al-yes" : " al-no"}`} aria-hidden="true">
                {t.ok === null ? null : t.ok ? <Check /> : <X />}
              </span>
              <Ticket lab={lab} id={t.ticket} />
              <span className="ln-grow">
                {t.title}
                <span className="ln-sr">{t.ok === null ? " (not run)" : t.ok ? " (passes)" : " (fails)"}</span>
                {t.said === null ? null : <small className="al-said">{t.said}</small>}
              </span>
            </li>
          ))}
        </ul>
        {!all && !over ? null : (
          <div className="aw-foot">
            <span className="aw-ok ln-grow">
              <CircleCheck aria-hidden="true" />
              All the tickets are fixed.
            </span>
            <button type="button" className="ln-btn ln-btn-pri ln-btn-sm" onClick={() => go("explain")}>
              Explain it
              <ArrowRight aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
      <Helper lab={lab} busy={busy} send={after} show={setFile} over={over} />
    </div>
  );
}

const MARKS = [
  ["file", "file"],
  ["ticket", "ticket"],
  ["result", "what you want"],
  ["check", "how to check"],
] as const;

function Helper({ lab, busy, send, show, over }: { readonly lab: AiLabView; readonly busy: LabAsk["do"] | null; readonly send: Step; readonly show: (file: string) => void; readonly over: boolean }) {
  const [text, setText] = useState("");
  const talk = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLTextAreaElement>(null);
  const waiting = lab.messages.some((m) => m.who === "helper" && m.change !== null && m.change.answer === null);
  const red = lab.tickets.filter((t) => lab.results.some((x) => x.ticket === t.id && x.ok !== true));
  useEffect(() => {
    if (talk.current !== null) talk.current.scrollTop = talk.current.scrollHeight;
  }, [lab.messages.length]);
  const ask = () => {
    if (text.trim() !== "" && busy === null) void send({ do: "ask", text }).then((next) => (next === null ? undefined : setText("")));
  };
  return (
    <section className="vk-box al-helper" aria-label="AI helper">
      <div className="al-bar">
        <Sparkles aria-hidden="true" />
        <h2>AI helper</h2>
        <span className="ln-grow" />
        <small>Answers written by us</small>
      </div>
      <div className="al-talk" ref={talk} role="log" aria-label="Talk with the helper" tabIndex={0}>
        <p>I can read the files here. Tell me the file, the ticket, what you want and how you will check it. I am often nearly right, so read what I change.</p>
        {lab.messages.map((m, i) =>
          m.who === "learner" ? (
            <div key={i} className="al-me">
              <p>{m.text}</p>
              <ul aria-label="What your request had">
                {MARKS.map(([key, name]) => (
                  <li key={key} className={m.marks[key] ? "aw-ok" : "aw-dim"}>
                    {m.marks[key] ? <Check aria-hidden="true" /> : <Minus aria-hidden="true" />}
                    {name}
                    <span className="ln-sr">{m.marks[key] ? ": yes" : ": no"}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : (
            <div key={i}>
              <p>{m.text}</p>
              {m.change === null ? null : (
                <Change
                  change={m.change}
                  busy={busy !== null}
                  answer={(yes, why) => {
                    const file = m.change!.file;
                    void send({ do: "decide", yes, why }).then((next) => (next !== null && yes ? show(file) : undefined));
                  }}
                />
              )}
            </div>
          ),
        )}
      </div>
      {over ? (
        <p className="al-over">This lab is finished. Start it again from its result to change something.</p>
      ) : (
        <form
          className="al-ask"
          onSubmit={(event) => {
            event.preventDefault();
            ask();
          }}
        >
          {waiting || red.length === 0 ? null : (
            <p className="aw-line">
              {red.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  className="ln-btn ln-btn-sm"
                  onClick={() => {
                    setText(t.request);
                    show(t.file);
                    box.current?.focus();
                  }}
                >
                  {t.id}
                </button>
              ))}
              <small>A request to begin with. Edit it.</small>
            </p>
          )}
          <div className="al-in">
            <textarea
              ref={box}
              rows={3}
              maxLength={AI_WORK_LIMITS.request}
              aria-label="Ask the helper"
              placeholder={waiting ? "Say yes or no to the change first" : "In bill.js, T-101: …"}
              value={text}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.key !== "Enter" || event.shiftKey || event.nativeEvent.isComposing) return;
                event.preventDefault();
                ask();
              }}
            />
            <button type="submit" className="ln-btn ln-btn-pri al-send" aria-label="Send" disabled={text.trim() === "" || busy !== null}>
              <ArrowUp aria-hidden="true" />
            </button>
          </div>
        </form>
      )}
    </section>
  );
}

function Change({ change, busy, answer }: { readonly change: AiLabChange; readonly busy: boolean; readonly answer: (yes: boolean, why: string) => void }) {
  const id = useId();
  const [why, setWhy] = useState("");
  const lines = lineDiff(change.before, change.after);
  const said = change.answer;
  const can = why.trim() !== "" && !busy;
  return (
    <div className={`al-change${said === null ? "" : said.yes ? " al-taken" : " al-left"}`}>
      <p className="aw-line">
        <FileCode aria-hidden="true" />
        <b className="ln-grow">{change.file}</b>
        <small className="aw-ok">{`+${lines.filter((l) => l.kind === "+").length}`}</small>
        <small className="aw-bad">{`−${lines.filter((l) => l.kind === "-").length}`}</small>
      </p>
      <pre tabIndex={0} aria-label={`The change in ${change.file}`}>
        {lines.map((l, i) => (
          <span key={i} className={l.kind === "+" ? "al-add" : l.kind === "-" ? "al-cut" : undefined}>{`${l.kind} ${l.text}\n`}</span>
        ))}
      </pre>
      {said !== null ? (
        <p className="al-word">
          <span className={said.yes ? "aw-ok" : "aw-bad"}>{said.yes ? <CircleCheck aria-hidden="true" /> : <CircleX aria-hidden="true" />}</span>
          <span>
            <b>{said.yes ? "You said yes:" : "You said no:"}</b> {said.why}
          </span>
        </p>
      ) : (
        <>
          <label htmlFor={id}>Yes or no, and why?</label>
          <input id={id} className="ln-input" maxLength={AI_WORK_LIMITS.why} autoComplete="off" placeholder="One line in your own words" value={why} onChange={(event) => setWhy(event.target.value)} />
          <p className="aw-line">
            <button type="button" className="ln-btn ln-btn-sm ln-btn-go" disabled={!can} onClick={() => answer(true, why)}>
              <Check aria-hidden="true" />
              Yes, use it
            </button>
            <button type="button" className="ln-btn ln-btn-sm" disabled={!can} onClick={() => answer(false, why)}>
              <X aria-hidden="true" />
              No
            </button>
          </p>
        </>
      )}
    </div>
  );
}

// --- the questions -------------------------------------------------------------------------------------------------------

const WORDS: readonly (readonly [AiExplainMark, string])[] = [
  ["yes", "Yes"],
  ["partly", "Partly"],
  ["no", "No"],
];

function Explain({ lab, step, busy, go }: Shared) {
  const [texts, setTexts] = useState<readonly string[]>(() => lab.questions.map((q) => q.answer));
  const over = lab.result !== null;
  const done = lab.questions.filter((q) => q.mark !== null).length;
  return (
    <div className="vk-stack al-narrow">
      <p className="al-lead">About your own code. The helper is gone now, as it would be with an interviewer in front of you.</p>
      {lab.questions.map((q, n) => (
        <section key={q.question} className={`vk-box vk-bb aw-do ${toneOf(lab, q.ticket)}`} aria-labelledby={`al-q${n}`}>
          <h2 id={`al-q${n}`}>
            <Ticket lab={lab} id={q.ticket} /> {q.question}
          </h2>
          <textarea className="ln-input" rows={3} maxLength={AI_WORK_LIMITS.answer} aria-label="Your answer" placeholder="Answer in two or three lines" readOnly={q.good !== null} value={texts[n] ?? ""} onChange={(event) => setTexts((was) => lab.questions.map((_, k) => (k === n ? event.target.value : (was[k] ?? ""))))} />
          {q.good === null ? (
            <button type="button" className="ln-btn al-go" disabled={(texts[n] ?? "").trim().length < 15 || busy !== null} onClick={() => void step({ do: "answer", n, text: texts[n]! })}>
              Compare with a good answer
            </button>
          ) : (
            <>
              <div className="aw-why">
                <small>A good answer</small>
                <p>{q.good}</p>
              </div>
              <div className="aw-line" role="group" aria-label="Was this in your answer?">
                <span>Was this in yours?</span>
                {WORDS.map(([mark, word]) => (
                  <button key={mark} type="button" className="ln-btn ln-btn-sm al-pick" aria-pressed={q.mark === mark} disabled={busy !== null || over} onClick={() => void step({ do: "mark", n, mark })}>
                    {word}
                  </button>
                ))}
              </div>
            </>
          )}
        </section>
      ))}
      <div className="aw-line">
        <button
          type="button"
          className="ln-btn ln-btn-pri ln-btn-lg"
          disabled={!over && (done < lab.questions.length || busy !== null)}
          onClick={() => {
            if (over) go("result");
            else void step({ do: "finish" }).then((next) => (next === null ? undefined : go("result")));
          }}
        >
          See the result
          <ArrowRight aria-hidden="true" />
        </button>
        <small>{`${done} of ${lab.questions.length} answered`}</small>
      </div>
    </div>
  );
}

// --- the result ----------------------------------------------------------------------------------------------------------

function Result({ lab, step, busy, go }: Shared) {
  const r = lab.result!;
  const passed = lab.results.filter((t) => t.ok).length;
  const { yes, partly, of } = r.explained;
  const rows: readonly (readonly [ReactNode, string, string, string])[] = [
    [<Bug key="b" />, "Tests pass", `You ran them ${plural(r.runs, "time")}.`, `${passed}/${lab.results.length}`],
    [<MessageSquare key="m" />, "Clear requests", "They had at least three of the four things a request needs.", r.requests === 0 ? "0" : `${r.clear}/${r.requests}`],
    [<GitCompare key="g" />, "Changes you decided on", r.yes + r.no === 0 ? "You fixed it all by hand." : `${r.yes} yes, ${r.no} no, each with your reason.`, String(r.yes + r.no)],
    [<UserRound key="u" />, "Explained alone", partly > 0 ? `${plural(partly, "answer")} partly there.` : yes === of ? "All of it, with the helper gone." : "Read the good answers once more.", `${yes}/${of}`],
  ];
  return (
    <>
      <div className="vk-two">
        <Box title="What happened in this lab" id="al-res" flush>
          {rows.map(([icon, name, line, n], i) => (
            <div key={name} className={`vk-row ${toneClass(toneAt([8, 0, 1, 3][i]!))}`}>
              <span className="ph-tile" aria-hidden="true">
                {icon}
              </span>
              <span className="ln-grow">
                {name} <small>{line}</small>
              </span>
              <b className="al-big">{n}</b>
            </div>
          ))}
        </Box>
        <section className={`vk-tint aw-pad ${toneClass("gold")}`}>
          <small>One habit for next time</small>
          <h2>{r.habit.title}</h2>
          <p>{r.habit.text}</p>
          <ScreenLink to={`ai-track/lessons/${r.habit.lesson}`} className="ln-btn ln-btn-sm">
            Read the lesson
          </ScreenLink>
        </section>
      </div>
      <div className="aw-line">
        <ScreenLink to="ai-track/report" className="ln-btn ln-btn-pri">
          How I use AI
        </ScreenLink>
        <button type="button" className="ln-btn" disabled={busy !== null} onClick={() => void step({ do: "again" }).then((next) => (next === null ? undefined : go("tickets")))}>
          <RotateCcw aria-hidden="true" />
          Start again
        </button>
      </div>
    </>
  );
}
