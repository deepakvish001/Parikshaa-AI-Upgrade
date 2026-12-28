import { useEffect, useId, useState, type ReactNode } from "react";
import { ArrowLeft, ArrowRight, BookOpen, Bug, Check, ChevronDown, ChevronRight, CircleAlert, CircleCheck, CircleX, FileText, Folder, FolderCheck, FolderOpen, Gauge, GitCompare, Lightbulb, ListChecks, Lock, MessageSquare, Play, RotateCcw, Sparkles, Timer, UserRound } from "lucide-react";
import { Markdown } from "@parikshaa/brand/markdown";
import type { AiDrillView, AiLabCard, AiReportRow, AiUnit, AiWorkHome } from "@parikshaa/core/ai-work";
import { Back, Gone, plural, TITLE, waits } from "./ai-work-parts.tsx";
import { useAiDrill, useAiHome, useAiLesson, useAiReading, useAiReport, useDrillStep, useLessonRead, useReadStep } from "./api-ai-work.ts";
import { Bar, Box, RowLink, toneAt, toneClass } from "./box.tsx";
import { CodeLines } from "./code-lines.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { SignedOut, useLearnData } from "./data.tsx";
import { PageHead } from "./page-head.tsx";
import type { Tone } from "./screens.ts";
import { SideFolders } from "./side-folders.tsx";

/**
 * Work with AI (`ai-track`; docs/learn/mock-v7 `#with-ai`): what a learner does alone and with an AI beside them, the
 * day's drills on code an AI got almost right (`/drill`), a class to read (`/reading`), a short course (`/course`,
 * `/lessons/…`), how they worked with AI in the last 30 days (`/report`) and the two kinds of interview (`/rounds`). The
 * ticket labs are a chunk of their own (LearnAiLab.tsx). What is counted is the learner's own work; nothing is scored.
 */

export function AiWork({ sub }: { readonly sub: string | null }) {
  const [page, id = null] = (sub ?? "").split("/");
  if (sub === null) return <Home />;
  if (page === "drill") return id === null ? <Today /> : <Drill key={id} id={id} />;
  if (page === "lessons" && id !== null) return <Lesson key={id} id={id} />;
  if (page === "reading" && id === null) return <Reading />;
  if (page === "course" && id === null) return <Course />;
  if (page === "report" && id === null) return <Report />;
  if (page === "rounds" && id === null) return <Rounds />;
  return <Gone />;
}

// --- the page ------------------------------------------------------------------------------------------------------------

function Home() {
  const home = useAiHome();
  const { go } = useLearn();
  const wait = waits(TITLE, home);
  if (wait !== null) return wait;
  const { drills, units, labs, read, mine } = home.data!;
  const left = drills.today.filter((d) => !d.done);
  const show = left[0] ?? drills.today[0];
  const lessons = units.flatMap((u) => u.lessons);
  const lessonsDone = lessons.filter((l) => l.done).length;
  return (
    <div className="vk-stack">
      <PageHead title={TITLE} sub="Interviews look at two things now: what you can do alone, and how you work when an AI writes part of the code." />
      <Both mine={mine} drills={drills.of} lessons={lessons.length} labs={labs.length} />
      {show === undefined ? null : (
        <Box
          title={left.length === 0 ? "Today's mistakes: all found" : "Find the AI's mistake"}
          id="aw-drill"
          flush
          className={toneClass("red")}
          side={
            <span className="aw-three">
              <span className="aw-dots" aria-hidden="true">
                {drills.today.map((d) => (
                  <i key={d.id} className={d.done ? "aw-on" : undefined} />
                ))}
              </span>
              <small>{`${drills.today.length - left.length} of ${drills.today.length} today`}</small>
            </span>
          }
        >
          <div className="aw-find">
            <div>
              <p className="aw-ask">{show.ask}</p>
              <p>{left.length > 0 ? "One line of the AI's answer is wrong. Press the line you do not trust." : drills.done === drills.of ? "You have found every one we have so far. Go through them again, or open a ticket lab." : "New ones come tomorrow. Until then, open a ticket lab."}</p>
              <p className="aw-line">
                <ScreenLink to={`ai-track/drill/${show.id}`} className={left.length > 0 ? "ln-btn ln-btn-pri" : "ln-btn"}>
                  {left.length > 0 ? "Open the drill" : "See them again"}
                </ScreenLink>
                <small>About 5 minutes</small>
              </p>
            </div>
            <CodeLines code={show.code} family="js" label="The AI's answer" onPick={() => go(`ai-track/drill/${show.id}`)} />
          </div>
        </Box>
      )}
      <section className="aw-labs" aria-label="Ticket labs and code to read">
        {labs.map((lab) => (
          <LabCard key={lab.id} lab={lab} />
        ))}
        <div className="aw-side">
          <ScreenLink to="ai-track/reading" className={`vk-tint aw-card ${toneClass("sky")}`}>
            <span className="ph-tile">{read.done ? <Check aria-hidden="true" /> : <BookOpen aria-hidden="true" />}</span>
            <span>
              <b>Read code you did not write</b> <small>{`${read.title}, ${read.lines} lines, ${plural(read.questions, "question")}`}</small>
            </span>
          </ScreenLink>
          <ScreenLink to="ai-track/rounds" className={`vk-tint aw-card ${toneClass("gold")}`}>
            <span className="ph-tile">
              <Timer aria-hidden="true" />
            </span>
            <span>
              <b>Two interview rounds</b> <small>One without AI, one with it</small>
            </span>
          </ScreenLink>
          <ScreenLink to="ai-track/report" className={`vk-tint aw-card ${toneClass("green")}`}>
            <span className="ph-tile">
              <Gauge aria-hidden="true" />
            </span>
            <span>
              <b>How I use AI</b> <small>Your last 30 days, only for you</small>
            </span>
          </ScreenLink>
        </div>
      </section>
      <Box title="Course" id="aw-course" flush side={<ScreenLink to="ai-track/course" className="ln-btn ln-btn-sm">{`${lessonsDone} of ${plural(lessons.length, "lesson")}`}</ScreenLink>}>
        {units.map((unit, i) => {
          const done = unit.lessons.filter((l) => l.done).length;
          const next = unit.lessons.find((l) => !l.done) ?? unit.lessons[0]!;
          return (
            <RowLink key={unit.title} to={`ai-track/lessons/${next.id}`} tone={toneAt(i)} icon={done === unit.lessons.length ? <Check /> : i + 1} sub={next.title}>
              {unit.title} <span className="aw-of">{`${done} of ${unit.lessons.length}`}</span>
            </RowLink>
          );
        })}
      </Box>
    </div>
  );
}

/** Alone and with AI, side by side: counts of what the learner did, each a way to do more of it. */
function Both({ mine, drills, lessons, labs }: { readonly mine: AiWorkHome["mine"]; readonly drills: number; readonly lessons: number; readonly labs: number }) {
  const row = (to: string, name: string, n: number | undefined, of?: number) => (
    <ScreenLink to={to} className="vk-row">
      <span className={of !== undefined && n !== undefined && n >= of ? "aw-ok" : "aw-dim"}>{of !== undefined && n !== undefined && n >= of ? <CircleCheck aria-hidden="true" /> : <ChevronRight aria-hidden="true" />}</span>
      <span className="ln-grow">{name}</span> <span className="aw-n">{n === undefined ? "" : of === undefined ? n.toLocaleString("en-IN") : `${n} of ${of}`}</span>
    </ScreenLink>
  );
  const head = (icon: ReactNode, name: string, line: string) => (
    <div className="aw-both-h">
      <span className="ph-tile">{icon}</span>
      <div>
        <h2>{name}</h2>
        <p>{line}</p>
      </div>
    </div>
  );
  return (
    <section className="vk-box aw-both" aria-label="What you have done">
      <div className={toneClass("blue")}>
        {head(<UserRound aria-hidden="true" />, "Without AI", "You, a blank editor and a clock.")}
        {row("practice", "Problems solved", mine?.alone.problems)}
        {row("stage-tests", "Timed tests passed", mine?.alone.stageTests)}
        {row("core-cs", "Quiz questions right", mine?.alone.quiz)}
      </div>
      <div className={toneClass("violet")}>
        {head(<Sparkles aria-hidden="true" />, "With AI", "AI writes part of it. You plan, check and explain.")}
        {row("ai-track/labs/canteen", "Ticket labs finished", mine?.withAi.labs, labs)}
        {row("ai-track/drill", "AI mistakes found", mine?.withAi.drills, drills)}
        {row("ai-track/course", "Lessons read", mine?.withAi.lessons, lessons)}
      </div>
    </section>
  );
}

function LabCard({ lab }: { readonly lab: AiLabCard }) {
  return (
    <ScreenLink to={`ai-track/labs/${lab.id}`} className={`vk-tint aw-lab ${toneClass("violet")}`}>
      <span className="ln-grow">
        <small>Ticket lab</small>
        <h2>{lab.title}</h2>
        <span className="aw-lab-line">{lab.line} People have reported bugs. Plan, fix them with an AI, prove it, explain it.</span>
        <span className="aw-lab-t">
          {lab.tickets.map((t) => (
            <span key={t.id}>
              <span className={t.fixed ? "aw-ok" : "aw-dim"}>{t.fixed ? <CircleCheck aria-hidden="true" /> : <Bug aria-hidden="true" />}</span>
              {t.title}
              {t.fixed ? <span className="ln-sr"> (fixed)</span> : null}
            </span>
          ))}
        </span>
      </span>
      <span className="aw-line">
        <span className="aw-mini">{lab.stack}</span> <span className="aw-mini">{plural(lab.tickets.length, "ticket")}</span>
        <span className="ln-grow" />
        <span className="ln-btn ln-btn-pri ln-btn-sm">{lab.state === "done" ? "See the result" : lab.state === "open" ? "Continue" : "Open"}</span>
      </span>
    </ScreenLink>
  );
}

// --- drills --------------------------------------------------------------------------------------------------------------

/** `ai-track/drill`: the first of today's that is still to be done. */
function Today() {
  const home = useAiHome();
  const wait = waits("Find the AI's mistake", home);
  if (wait !== null) return wait;
  const { today } = home.data!.drills;
  const id = (today.find((d) => !d.done) ?? today[0])?.id;
  return id === undefined ? <Gone /> : <Drill id={id} />;
}

const STEPS = ["Find the line", "Prove it", "Fix it"] as const;

function Drill({ id }: { readonly id: string }) {
  const drill = useAiDrill(id);
  const home = useAiHome();
  const { signedIn } = useLearnData();
  const { said, busy, step } = useDrillStep(id);
  const wait = waits("Find the AI's mistake", drill);
  if (wait !== null) return wait;
  const d = drill.data!;
  const at = ["find", "prove", "fix", "done"].indexOf(d.step);
  const today = home.data?.drills.today ?? [];
  const next = today.find((x) => !x.done && x.id !== id);
  return (
    <div className="vk-stack">
      <PageHead title="Find the AI's mistake" eyebrow={<Back />}>
        {today.some((x) => x.id === id) ? (
          <nav className="aw-tabs" aria-label="Today's drills">
            {today.map((x, i) => (
              <ScreenLink key={x.id} to={`ai-track/drill/${x.id}`} current={x.id === id} label={`Drill ${i + 1}${x.done ? ", done" : ""}`}>
                {x.done ? <Check aria-hidden="true" /> : null}
                {i + 1}
              </ScreenLink>
            ))}
          </nav>
        ) : null}
      </PageHead>
      <div className="aw-pair">
        <section className={`vk-box ${toneClass("red")}`} aria-labelledby="aw-q">
          <div className="aw-q">
            <small>The question</small>
            <h2 id="aw-q" className="aw-ask">
              {d.ask}
            </h2>
          </div>
          <div className="vk-bh">
            <h3 className="vk-h ln-grow">The AI&rsquo;s answer</h3>
            <small>JavaScript</small>
          </div>
          <CodeLines
            code={d.code}
            family="js"
            label="The AI's answer"
            right={d.step === "done" ? d.line : null}
            wrong={d.step === "done" ? [] : d.line !== null ? [d.line] : d.fine !== null ? [d.fine] : []}
            onPick={signedIn && d.step === "find" ? (line) => (busy ? undefined : void step({ do: "pick", line })) : undefined}
          />
        </section>
        <section className="vk-box" aria-label="What to do">
          <ol className="aw-steps">
            {STEPS.map((name, i) => (
              <li key={name} className={i < at ? "aw-was" : i === at ? "aw-now" : undefined} aria-current={i === at ? "step" : undefined}>
                <i aria-hidden="true">{i < at ? <Check /> : i + 1}</i>
                {name}
                {i < at ? <span className="ln-sr"> (done)</span> : null}
              </li>
            ))}
          </ol>
          <div className="vk-bb aw-do">{signedIn ? <DrillStep key={d.step} drill={d} said={said} busy={busy} step={step} next={next?.id ?? null} /> : <SignedOut title="Sign in to find it" headingLevel={3} />}</div>
        </section>
      </div>
    </div>
  );
}

const Note = ({ kind, children }: { readonly kind: "bad" | "ok" | "plain"; readonly children: ReactNode }) => (
  <div className={`aw-note aw-note-${kind}`} role="status">
    {kind === "bad" ? <CircleX aria-hidden="true" /> : kind === "ok" ? <CircleCheck aria-hidden="true" /> : <CircleAlert aria-hidden="true" />}
    <p>{children}</p>
  </div>
);
const Hint = ({ text }: { readonly text: string | null }) =>
  text === null ? null : (
    <p className="aw-hint">
      <Lightbulb aria-hidden="true" />
      {text}
    </p>
  );

function DrillStep({ drill: d, said, busy, step, next }: { readonly drill: AiDrillView; readonly next: string | null } & Pick<ReturnType<typeof useDrillStep>, "said" | "busy" | "step">) {
  const ids = useId();
  const [args, setArgs] = useState<readonly string[]>(() => d.args.map((a) => a.value));
  const [line, setLine] = useState(() => (d.line === null ? "" : (d.code.split("\n")[d.line - 1] ?? "")));
  if (d.step === "find")
    return (
      <>
        <h3>Which line is wrong?</h3>
        <p>Read it like a reviewer. Say every condition aloud with a small value, then press the line.</p>
        {d.fine === null ? null : (
          <Note kind="bad">
            <b>{`Line ${d.fine} is fine.`}</b> Look again.
          </Note>
        )}
        <Hint text={d.hint} />
        {d.misses < 3 ? null : (
          <button type="button" className="ln-btn" disabled={busy} onClick={() => void step({ do: "show" })}>
            Show me the line
          </button>
        )}
      </>
    );
  if (d.step === "prove")
    return (
      <form
        className="aw-do"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) void step({ do: "prove", args });
        }}
      >
        <h3>Give it an input it gets wrong</h3>
        <p>This one it gets right. Change it until the AI&rsquo;s code fails.</p>
        {d.args.map((a, i) => (
          <div className="ln-field" key={a.name}>
            <label htmlFor={`${ids}${i}`}>
              <code>{a.name}</code> <small>{a.note}</small>
            </label>
            <input id={`${ids}${i}`} className="ln-input aw-mono" spellCheck={false} autoComplete="off" autoCapitalize="off" value={args[i] ?? ""} onChange={(event) => setArgs((was) => was.map((x, k) => (k === i ? event.target.value : x)))} />
          </div>
        ))}
        {said?.kind === "input" ? (
          <Note kind="bad">{said.message}</Note>
        ) : said?.kind === "same" ? (
          <Note kind="plain">
            Both give <code>{said.output}</code>. The mistake does not show here.
          </Note>
        ) : null}
        <Hint text={d.hint} />
        <button type="submit" className="ln-btn ln-btn-pri" disabled={busy}>
          <Play aria-hidden="true" />
          {busy ? "Running…" : "Run both"}
        </button>
      </form>
    );
  if (d.step === "fix")
    return (
      <form
        className="aw-do"
        onSubmit={(event) => {
          event.preventDefault();
          if (!busy) void step({ do: "fix", line });
        }}
      >
        <Note kind="bad">
          With <code>{d.proof!.input}</code> the AI&rsquo;s code gives <code>{d.proof!.got}</code>. Right is <code>{d.proof!.want}</code>.
        </Note>
        <div className="ln-field">
          <label htmlFor={`${ids}f`}>
            <b>{`Now fix line ${d.line}`}</b>
          </label>
          <input id={`${ids}f`} className="ln-input aw-mono" spellCheck={false} autoComplete="off" autoCapitalize="off" maxLength={200} value={line} onChange={(event) => setLine(event.target.value)} />
        </div>
        {said?.kind === "wrong" ? (
          <Note kind="bad">
            Still wrong for <code>{said.input}</code>: it gives <code>{said.got}</code>, right is <code>{said.want}</code>.
          </Note>
        ) : said?.kind === "error" ? (
          <Note kind="bad">{said.message}</Note>
        ) : null}
        <Hint text={d.hint} />
        <div className="aw-line">
          <button type="submit" className="ln-btn ln-btn-pri" disabled={busy || line.trim() === ""}>
            <Play aria-hidden="true" />
            {busy ? "Running…" : `Run ${d.testCount} tests`}
          </button>
          <button
            type="button"
            className="ln-btn"
            disabled={busy}
            onClick={() =>
              void step({ do: "show" }).then((answer) => {
                if (answer?.said?.kind === "line") setLine(answer.said.line);
              })
            }
          >
            Show a fix
          </button>
        </div>
      </form>
    );
  return (
    <>
      <Note kind="ok">
        <b>{`All ${d.testCount} tests pass`}</b>, yours too.
      </Note>
      <h3>{d.learnt!.kind}</h3>
      <p className="aw-keep">{d.learnt!.keep}</p>
      <div className="aw-line">
        <ScreenLink to={next === null ? "ai-track/labs/canteen" : `ai-track/drill/${next}`} className="ln-btn ln-btn-pri">
          {next === null ? "Open a ticket lab" : "Next one"}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
        <button type="button" className="ln-btn" disabled={busy} onClick={() => void step({ do: "again" })}>
          <RotateCcw aria-hidden="true" />
          Do it again
        </button>
      </div>
    </>
  );
}

// --- code to read --------------------------------------------------------------------------------------------------------

function Reading() {
  const reading = useAiReading();
  const { signedIn } = useLearnData();
  const { step, busy } = useReadStep();
  const [text, setText] = useState("");
  const wait = waits("Read code you did not write", reading);
  if (wait !== null) return wait;
  const { title, line, language, code, questions, done } = reading.data!;
  const at = questions.findIndex((q) => !q.done);
  const open = questions[at];
  const asksLine = signedIn && open?.kind === "line";
  const lineQ = questions.find((q) => q.kind === "line");
  return (
    <div className="vk-stack">
      <PageHead title="Read code you did not write" sub={line} eyebrow={<Back />} />
      <div className="aw-pair">
        <Box title={title} id="aw-code" flush side={<small>{language}</small>} className={toneClass("sky")}>
          <CodeLines code={code} family="java" label={title} right={lineQ?.answer ?? null} wrong={lineQ === undefined || lineQ.done ? [] : lineQ.tried.slice(-1)} onPick={asksLine ? (value) => (busy === null ? void step({ do: "answer", n: at, value }) : undefined) : undefined} />
        </Box>
        <section className="vk-box" aria-label="Questions">
          {signedIn ? null : (
            <div className="vk-bb">
              <SignedOut title="Sign in to answer" headingLevel={3} />
            </div>
          )}
          <ol className="aw-qs">
            {questions.map((q, i) => (
              <li key={q.question} className={q.done ? "aw-was" : i === at && signedIn ? "aw-now" : "aw-later"}>
                <div className="aw-qh">
                  <i aria-hidden="true">{q.done ? <Check /> : i + 1}</i>
                  <h2>{q.question}</h2>
                </div>
                {i !== at || !signedIn ? null : q.kind === "pick" ? (
                  <div className="aw-opts">
                    {q.options.map((option, k) => (
                      <button key={option} type="button" className={q.tried.includes(k) ? "aw-no" : undefined} disabled={busy !== null || q.tried.includes(k)} onClick={() => void step({ do: "answer", n: i, value: k })}>
                        <kbd aria-hidden="true">{"ABCD"[k]}</kbd>
                        {option}
                        {q.tried.includes(k) ? <span className="ln-sr"> (not this one)</span> : null}
                      </button>
                    ))}
                  </div>
                ) : q.kind === "line" ? (
                  <p role="status">{q.tried.length === 0 ? "Press the line in the code." : `Line ${q.tried.at(-1)} is not it. Which line writes a fine down?`}</p>
                ) : (
                  <form
                    className="aw-do"
                    onSubmit={(event) => {
                      event.preventDefault();
                      void step({ do: "write", n: i, text });
                    }}
                  >
                    <textarea className="ln-input" rows={3} maxLength={1500} aria-label="Your answer" placeholder="Two lines, in your own words" value={text} onChange={(event) => setText(event.target.value)} />
                    <button type="submit" className="ln-btn ln-btn-pri" disabled={busy !== null || text.trim().length < 15}>
                      Compare
                    </button>
                  </form>
                )}
                {q.why === null ? null : (
                  <div className="aw-why">
                    {q.kind === "write" ? <small>A good answer</small> : <b>{q.kind === "line" ? `Line ${q.answer}` : q.options[q.answer!]}</b>}
                    <Markdown source={q.why} />
                  </div>
                )}
              </li>
            ))}
          </ol>
          {!done ? null : (
            <div className="aw-foot">
              <span className="aw-ok ln-grow">
                <CircleCheck aria-hidden="true" />
                You know this class now.
              </span>
              <button type="button" className="ln-btn" disabled={busy !== null} onClick={() => void step({ do: "again" })}>
                Again
              </button>
              <ScreenLink to="ai-track/labs/canteen" className="ln-btn ln-btn-pri">
                Open a ticket lab
              </ScreenLink>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

// --- the course ----------------------------------------------------------------------------------------------------------

function CourseFolders({ units, here }: { readonly units: readonly AiUnit[]; readonly here: string | null }) {
  const all = units.flatMap((u) => u.lessons);
  const mine = units.findIndex((u) => u.lessons.some((l) => l.id === here));
  const [open, setOpen] = useState<number | null>(mine);
  useEffect(() => setOpen(mine), [mine]);
  return (
    <SideFolders title={TITLE} sub={`${all.filter((l) => l.done).length} of ${plural(all.length, "lesson")}`}>
      <ul aria-label="The course">
        {units.map((u, i) => {
          const done = u.lessons.filter((l) => l.done).length;
          const Mark = done === u.lessons.length ? FolderCheck : open === i ? FolderOpen : Folder;
          return (
            <li key={u.title} className={toneClass(toneAt(i))}>
              <button type="button" className="sf-row" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
                <ChevronRight aria-hidden="true" className="sf-caret" />
                <Mark aria-hidden="true" />
                <span className="sf-name">{u.title}</span>
                <span className="sf-n">{`${done}/${u.lessons.length}`}</span>
              </button>
              {open !== i ? null : (
                <ul className="sf-in">
                  {u.lessons.map((l) => (
                    <li key={l.id}>
                      <ScreenLink to={`ai-track/lessons/${l.id}`} className="sf-row" current={l.id === here}>
                        {l.done ? <CircleCheck aria-hidden="true" /> : <FileText aria-hidden="true" />}
                        <span className="sf-name">{l.title}</span>
                        {l.done ? <span className="ln-sr"> (read)</span> : null}
                      </ScreenLink>
                    </li>
                  ))}
                </ul>
              )}
            </li>
          );
        })}
      </ul>
    </SideFolders>
  );
}

function Course() {
  const home = useAiHome();
  const wait = waits("Course", home);
  if (wait !== null) return wait;
  const { units } = home.data!;
  const all = units.flatMap((u) => u.lessons);
  const next = all.find((l) => !l.done) ?? all[0]!;
  return (
    <div className="vk-stack">
      <CourseFolders units={units} here={null} />
      <PageHead title="Course" sub="Six short parts. Each lesson ends in something you do." eyebrow={<Back />} tone="violet" picture="chat">
        <ScreenLink to={`ai-track/lessons/${next.id}`} className="ln-btn ln-btn-pri">
          {all.some((l) => l.done) ? "Continue" : "Begin"}
        </ScreenLink>
      </PageHead>
      {units.map((u, i) => (
        <Box key={u.title} title={u.title} id={`aw-u${i}`} flush className={toneClass(toneAt(i))} side={<small>{`${u.lessons.reduce((n, l) => n + l.minutes, 0)} min`}</small>}>
          {u.lessons.map((l) => (
            <RowLink key={l.id} to={`ai-track/lessons/${l.id}`} tone={toneAt(i)} icon={l.done ? <Check /> : <FileText />} sub={`${l.minutes} min${l.done ? ", read" : ""}`}>
              {l.title}
            </RowLink>
          ))}
        </Box>
      ))}
    </div>
  );
}

function Lesson({ id }: { readonly id: string }) {
  const lesson = useAiLesson(id);
  const wait = waits("Lesson", lesson);
  return wait ?? <LessonText id={id} />;
}
function LessonText({ id }: { readonly id: string }) {
  const lesson = useAiLesson(id).data!;
  const units = useAiHome().data?.units ?? [];
  const { go, setTitle } = useLearn();
  const { signedIn } = useLearnData();
  const { finish, busy } = useLessonRead(lesson);
  useEffect(() => setTitle?.(lesson.title), [setTitle, lesson.title]);
  const all = units.flatMap((u) => u.lessons);
  const at = all.findIndex((l) => l.id === id);
  const before = all[at - 1];
  const next = at === -1 ? undefined : all[at + 1];
  const tone = toneAt(units.findIndex((u) => u.title === lesson.unit));
  const onward = next === undefined ? "ai-track/course" : `ai-track/lessons/${next.id}`;
  return (
    <div className="vk-stack">
      {units.length === 0 ? null : <CourseFolders units={units} here={id} />}
      <article className={`vk-box ${toneClass(tone)}`} aria-labelledby="aw-lesson">
        <header className="aw-lesson-h">
          <div className="ln-grow">
            <small>{lesson.unit}</small>
            <h1 id="aw-lesson">{lesson.title}</h1>
          </div>
          <small>{`${lesson.minutes} min`}</small>
        </header>
        <div className="aw-text">
          <Markdown source={lesson.body} />
          <ScreenLink to={lesson.then.to} className="ln-btn">
            {lesson.then.label}
            <ArrowRight aria-hidden="true" />
          </ScreenLink>
        </div>
        <footer className="aw-foot">
          {before === undefined ? null : (
            <ScreenLink to={`ai-track/lessons/${before.id}`} className="ln-btn">
              <ArrowLeft aria-hidden="true" />
              Back
            </ScreenLink>
          )}
          <span className="ln-grow" />
          {lesson.done || !signedIn ? (
            <>
              {lesson.done ? (
                <span className="aw-ok">
                  <CircleCheck aria-hidden="true" />
                  Read
                </span>
              ) : null}
              <ScreenLink to={onward} className="ln-btn ln-btn-pri">
                {next === undefined ? "The whole course" : "Next"}
                <ArrowRight aria-hidden="true" />
              </ScreenLink>
            </>
          ) : (
            <button type="button" className="ln-btn ln-btn-pri" disabled={busy} onClick={() => void finish().then(() => (next === undefined ? undefined : go(onward)))}>
              {next === undefined ? "Mark read" : "Mark read, next"}
              <ArrowRight aria-hidden="true" />
            </button>
          )}
        </footer>
      </article>
    </div>
  );
}

// --- the last 30 days ----------------------------------------------------------------------------------------------------

const ROWS: Readonly<Record<AiReportRow["id"], { readonly name: string; readonly tone: Tone; readonly icon: ReactNode; readonly title: string; readonly advice: string; readonly lesson: string }>> = {
  named: { name: "Named the file and the ticket", tone: "blue", icon: <MessageSquare />, title: "Say where", advice: "Begin a request with the file and the ticket. The AI reads less and guesses less.", lesson: "file-ticket-want" },
  check: { name: "Said how it would be checked", tone: "gold", icon: <ListChecks />, title: "Say how you will check it", advice: "Before you send a request, add one line: an input and its right answer.", lesson: "done-means" },
  caught: { name: "Said no to a change that was wrong", tone: "violet", icon: <GitCompare />, title: "Read the change first", advice: "Read the lines that go away, every condition, and the empty case. Then say yes or no.", lesson: "read-a-change" },
  ran: { name: "Ran the tests after a change", tone: "green", icon: <Play />, title: "Run the tests every time", advice: "One change, one run. Then you know which change broke what.", lesson: "after-every-accept" },
  drills: { name: "Found the AI's mistake unaided", tone: "red", icon: <Bug />, title: "Try smaller inputs", advice: "Most mistakes show up with zero, one or two elements.", lesson: "smallest-input" },
};
const day = (iso: string) => new Date(iso).toLocaleString("en-IN", { day: "numeric", month: "short", hour: "numeric", minute: "2-digit", timeZone: "Asia/Kolkata" });

function Report() {
  const { signedIn } = useLearnData();
  return signedIn ? (
    <MyReport />
  ) : (
    <div className="vk-stack">
      <PageHead title="How I use AI" eyebrow={<Back />} />
      <SignedOut title="Sign in to see yours" />
    </div>
  );
}

function MyReport() {
  const report = useAiReport();
  const [open, setOpen] = useState<string | null>(null);
  const wait = waits("How I use AI", report);
  if (wait !== null) return wait;
  const { days, rows } = report.data!;
  const some = rows.filter((r) => r.of > 0);
  const least = [...some].filter((r) => r.done < r.of).sort((a, b) => a.done / a.of - b.done / b.of)[0];
  return (
    <div className="vk-stack">
      <PageHead title="How I use AI" sub={some.length === 0 ? `The last ${days} days.` : `The last ${days} days. One square is one time. Press a row to see where it comes from.`} eyebrow={<Back />} />
      <div className="vk-two">
        {some.length === 0 ? (
          <Box title="Nothing to show yet" id="aw-none">
            <div className="aw-do">
              <p>Do a drill or a ticket lab, and this page shows what you asked, what you checked and what you missed.</p>
              <p className="aw-line">
                <ScreenLink to="ai-track/labs/canteen" className="ln-btn ln-btn-pri">
                  Open a ticket lab
                </ScreenLink>
                <ScreenLink to="ai-track/drill" className="ln-btn">
                  Find a mistake
                </ScreenLink>
              </p>
            </div>
          </Box>
        ) : (
          <ul className="vk-box aw-rows">
            {some.map((r) => {
              const { name, tone, icon } = ROWS[r.id];
              return (
                <li key={r.id} className={toneClass(tone)}>
                  <button type="button" aria-expanded={open === r.id} onClick={() => setOpen(open === r.id ? null : r.id)}>
                    <span className="vk-tile" aria-hidden="true">
                      {icon}
                    </span>
                    <span className="aw-row-n">{name}</span>{" "}
                    <span className="aw-sq" aria-hidden="true">
                      {r.of > 60 ? <Bar done={r.done} of={r.of} /> : Array.from({ length: r.of }, (_, i) => <i key={i} className={i < r.done ? "aw-on" : undefined} />)}
                    </span>
                    <span className="aw-n">{`${r.done} of ${r.of}`}</span>
                    <ChevronDown aria-hidden="true" />
                  </button>
                  {open !== r.id || r.example === null ? null : (
                    <div className="aw-ex">
                      <p>{r.example.text}</p>
                      <small>{`${r.example.where}, ${day(r.example.at)}`}</small>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        )}
        <div className="vk-stack">
          {least === undefined ? null : (
            <section className={`vk-tint aw-pad ${toneClass("gold")}`}>
              <small>Work on this one</small>
              <h2>{ROWS[least.id].title}</h2>
              <p>{ROWS[least.id].advice}</p>
              <ScreenLink to={`ai-track/lessons/${ROWS[least.id].lesson}`} className="ln-btn ln-btn-sm">
                <BookOpen aria-hidden="true" />
                Read the lesson
              </ScreenLink>
            </section>
          )}
          <Box title="Who sees this" id="aw-who">
            <ul className="aw-who">
              <li>
                <Lock aria-hidden="true" />
                Only you. No company, no college.
              </li>
              <li>
                <CircleX aria-hidden="true" />
                It is not a score, and it is in no ranking.
              </li>
            </ul>
          </Box>
        </div>
      </div>
    </div>
  );
}

// --- the two rounds ------------------------------------------------------------------------------------------------------

const ROUNDS = [
  { tone: "blue", icon: <UserRound />, name: "Without AI", minutes: 30, get: ["One problem, one empty editor", "No AI beside you", "You think aloud"], look: ["You find the slow way first, then the fast one", "The code runs on the edge cases", "You can say why it works"], to: "practice", go: "Start with a problem" },
  { tone: "violet", icon: <Sparkles />, name: "With AI", minutes: 45, get: ["A small app and a ticket or two", "An AI helper is open, and what you ask it is kept", "Questions at the end, with the helper closed"], look: ["A plan before the first request", "You say no when the change is wrong", "You explain code you did not type"], to: "ai-track/labs/canteen", go: "Start with a ticket lab" },
] as const;

function Rounds() {
  return (
    <div className="vk-stack">
      <PageHead title="Two interview rounds" sub="Practise both. Many companies still allow no AI at all, some hand you one and watch how you use it. Always ask first." eyebrow={<Back />} />
      <div className="aw-rounds">
        {ROUNDS.map((r) => (
          <section key={r.name} className={`vk-box ${toneClass(r.tone)}`} aria-label={r.name}>
            <div className="aw-both-h">
              <span className="ph-tile" aria-hidden="true">
                {r.icon}
              </span>
              <h2 className="ln-grow">{r.name}</h2>
              <span>
                <b>{r.minutes}</b> min
              </span>
            </div>
            <div className="vk-bb aw-round">
              <h3>What you get</h3>
              <ul>
                {r.get.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <h3>What they look for</h3>
              <ul>
                {r.look.map((x) => (
                  <li key={x}>{x}</li>
                ))}
              </ul>
              <ScreenLink to={r.to} className="ln-btn">
                {r.go}
              </ScreenLink>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
