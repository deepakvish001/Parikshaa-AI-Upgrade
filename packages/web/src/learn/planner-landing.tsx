import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Meter, Ring, useMedia } from "@parikshaa/brand/kit";
import type { PlannerSetup } from "@parikshaa/core/browser";
import { usePlannerDraft, usePlannerSetup } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useCounts, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Timer } from "./icons.tsx";
import { Check, ChevronRight, MAKING, Pause, Play } from "./planner-parts.tsx";
import "./planner-pages.css";

/**
 * The planner's own page while there is no plan (TP3; TUF-PARITY-PLAN §2 item 9): what it does, shown by its real
 * screens with sample data, step after step by itself (a pause button beside it; still when the learner's device asks
 * for less motion), and the one way in. Its words, the demo's too, and whether the demo is there are the site's (the console's "Plan templates");
 * the number of plans is real and hidden below the site's floor.
 */

const STEP_SECONDS = 6;

/** The demo's screens; their names and lines are the setting's (core DEMO_STEPS of them, in this order). */
const SCREENS: readonly (() => ReactNode)[] = [AnswersView, MakingView, WeeksView, DayView, ClockView, StandingView, SlippedView];

export function PlanLanding() {
  const { signedIn } = useLearnData();
  const setup = usePlannerSetup();
  const kept = usePlannerDraft(signedIn);
  const counts = useCounts();
  const online = useOnline();
  if (waitingForNetwork(setup)) return <Offline waiting />;
  if (setup.isPending) return <Loading shape="cards" />;
  if (setup.isError) return <Failed error={setup.error} onRetry={() => void setup.refetch()} retrying={setup.isFetching} />;
  const { landing } = setup.data;
  const words = landing.headline.trim().split(/\s+/);
  const draft = kept.data?.draft ?? null;
  const plans = counts.data?.plans ?? null;
  const way = signedIn ? "plan/new" : `signin?next=${encodeURIComponent("plan/new")}`;
  return (
    <div className="lc-page lc-land">
      {online ? null : <Offline />}
      <header className="lc-land-head">
        <div>
          <h1 className="lc-land-h">
            {words.slice(0, -1).join(" ")} <mark>{words.at(-1)}</mark>
          </h1>
          <p className="lc-land-line">{landing.line}</p>
        </div>
        {plans === null ? null : (
          <p className="lc-land-count">
            <b>{plans.toLocaleString("en-IN")}</b> plans made
          </p>
        )}
      </header>
      {landing.demo ? <Demo steps={landing.steps} /> : null}
      <div className="lc-land-foot">
        <ScreenLink to={way} className="ln-btn ln-btn-pri lc-land-cta">
          {draft === null ? landing.cta : "Continue your plan"}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
        <span className="lc-land-time">
          <Timer aria-hidden="true" />
          {draft === null ? "Six short steps" : "Your draft is saved"}
        </span>
      </div>
    </div>
  );
}

/** The demo: its steps down the left (tabs), the chosen one's screen on the right. */
function Demo({ steps }: { readonly steps: PlannerSetup["landing"]["steps"] }) {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [at, setAt] = useState(0);
  const [stopped, setStopped] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const plays = !still && !stopped;
  useEffect(() => {
    if (!plays) return;
    const timer = window.setTimeout(() => setAt((at + 1) % SCREENS.length), STEP_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [at, plays]);
  const pick = (i: number) => {
    setStopped(true);
    setAt(i);
  };
  const onKey = (event: KeyboardEvent) => {
    const to = event.key === "ArrowDown" || event.key === "ArrowRight" ? (at + 1) % SCREENS.length : event.key === "ArrowUp" || event.key === "ArrowLeft" ? (at + SCREENS.length - 1) % SCREENS.length : event.key === "Home" ? 0 : event.key === "End" ? SCREENS.length - 1 : null;
    if (to === null) return;
    event.preventDefault();
    pick(to);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[to]?.focus();
  };
  const View = SCREENS[at]!;
  return (
    <section className="ln-card lc-demo" aria-label="How it works">
      <div className="lc-demo-steps" role="tablist" aria-label="Steps of the planner" aria-orientation="vertical" ref={list} onKeyDown={onKey}>
        {steps.map((d, i) => (
          <button key={i} type="button" role="tab" id={`lc-demo-${i}`} aria-selected={i === at} aria-controls="lc-demo-view" tabIndex={i === at ? 0 : -1} className={`lc-demo-step${i === at ? " lc-on" : ""}`} onClick={() => pick(i)}>
            <span className="lc-demo-dot" aria-hidden="true" />
            {d.title}
          </button>
        ))}
      </div>
      <div className="lc-demo-view" role="tabpanel" id="lc-demo-view" aria-labelledby={`lc-demo-${at}`} tabIndex={0}>
        <div className="lc-demo-top">
          <p>{steps[at]!.line}</p>
          <span className="ln-badge">Sample</span>
          {still ? null : (
            <button type="button" className="ln-icon-btn" aria-label={plays ? "Pause the demo" : "Play the demo"} onClick={() => setStopped(plays)}>
              {plays ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
            </button>
          )}
        </div>
        <div key={at} className="lc-demo-screen">
          <View />
        </div>
      </div>
    </section>
  );
}

// --- the screens of the demo: drawn, not live, so nothing in them takes focus ---------------------------------

const Picked = ({ q, all, on }: { readonly q: string; readonly all: readonly string[]; readonly on: string }) => (
  <div className="lc-d-q">
    <b>{q}</b>
    <span className="lc-d-pills">
      {all.map((o) => (
        <span key={o} className={o === on ? "lc-on" : undefined}>
          {o}
        </span>
      ))}
    </span>
  </div>
);

function AnswersView() {
  return (
    <>
      <Picked q="What are you preparing for?" all={["My first job", "A job change", "Coding contests"]} on="A job change" />
      <Picked q="How much work experience do you have?" all={["Still studying", "0 to 2 years", "2 to 5 years"]} on="2 to 5 years" />
      <Picked q="Which companies are you aiming at?" all={["Campus recruiters", "Startups", "Any of these"]} on="Startups" />
      <Picked q="Which language will you code in?" all={["C++", "Java", "Python"]} on="Java" />
    </>
  );
}

function MakingView() {
  return (
    <ul className="lc-checks">
      {MAKING.map((w, i) => (
        <li key={w} className={i < 2 ? "lc-check-done" : i === 2 ? "lc-check-now" : undefined}>
          <span className="lc-day-dot">{i < 2 ? <Check /> : null}</span>
          {w}
        </li>
      ))}
    </ul>
  );
}

// One sample plan through the rest of the demo, its numbers agreeing: 8 sprints, 5 done, the day's five tasks 1h 50m.

function WeeksView() {
  return (
    <ul className="lc-d-rows">
      {(
        [
          [4, "SQL joins and grouping", "Completed", "done"],
          [5, "Hash maps and counting", "Completed", "done"],
          [6, "Strings and sliding windows", "In progress", "now"],
          [7, "Recursion and backtracking", "Upcoming", "next"],
        ] as const
      ).map(([n, topic, word, state]) => (
        <li key={topic}>
          <span className="lc-sprint-n">Sprint {n}</span>
          <span className="ln-grow">{topic}</span>
          <span className={`ln-badge lc-state-${state}`}>{word}</span>
        </li>
      ))}
    </ul>
  );
}

const Task = ({ name, time, done = false, now = false }: { readonly name: string; readonly time: string; readonly done?: boolean; readonly now?: boolean }) => (
  <li className={`lc-task${done ? " lc-task-done" : ""}`}>
    <span className="lc-tick">{done ? <Check /> : null}</span>
    <span className="lc-task-main">
      <span className="lc-task-title">{name}</span>
    </span>
    {now ? <span className="ln-badge lc-state-now">In progress</span> : null}
    <span className="lc-task-time">{time}</span>
  </li>
);

function DayView() {
  return (
    <>
      <p className="lc-d-day">
        <b>Sprint 6, Day 2</b> <span className="ln-badge lc-state-now">Today</span> <span className="lc-task-time">Est. 1h 50m</span>
      </p>
      <ul className="lc-tasks">
        <Task name="Read: a window that grows and shrinks" time="25m" done />
        <Task name="Quiz: when a window must shrink" time="5m" done />
        <Task name="Solve: longest run without a repeat" time="30m" />
        <Task name="Solve: group words by their letters" time="35m" />
        <Task name="Go over last week's mistakes" time="15m" />
      </ul>
      {["Day 3", "Day 4", "Day 5, kept free"].map((d) => (
        <p key={d} className="lc-d-day lc-d-quiet">
          {d} <ChevronRight />
        </p>
      ))}
    </>
  );
}

function ClockView() {
  return (
    <div className="lc-d-work">
      <div className="lc-tb lc-d-bar">
        <span className="lc-tb-btn">Task 3 / 5</span>
        <span>Day, 1h 50m</span>
        <span className="lc-tb-clock">26:41</span>
        <Pause />
      </div>
      <ul className="lc-tasks">
        <Task name="Quiz: when a window must shrink" time="4m" done />
        <Task name="Solve: longest run without a repeat" time="26m" now />
        <Task name="Solve: group words by their letters" time="35m" />
      </ul>
    </div>
  );
}

function StandingView() {
  return (
    <div className="lc-overall">
      <Ring label="Sample plan done" value={64} size={112} stroke={10}>
        <b className="lc-ring-n">64%</b>
      </Ring>
      <dl className="lc-stats">
        <div>
          <dt>Sprints</dt>
          <dd>5 / 8</dd>
        </div>
        <div>
          <dt>Tasks</dt>
          <dd>123 / 192</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>58h 20m / 87h</dd>
        </div>
      </dl>
      <div className="lc-d-meter">
        <Meter label="Sample day done" value={2} max={5} valueText="2 of 5" tone="tick" />
        <span className="ln-faint">Today, 2 of 5 tasks</span>
      </div>
    </div>
  );
}

function SlippedView() {
  return (
    <div className="lc-d-missed">
      <b>Five tasks were missed on Tuesday</b>
      <span className="lc-d-pills">
        <span className="lc-on">Adjust plan</span>
        <span>Take a break</span>
      </span>
      <dl className="lc-facts">
        <div>
          <dt>Sprints done</dt>
          <dd>5 of 8</dd>
        </div>
        <div>
          <dt>Expected finish</dt>
          <dd>One day later than before</dd>
        </div>
      </dl>
    </div>
  );
}
