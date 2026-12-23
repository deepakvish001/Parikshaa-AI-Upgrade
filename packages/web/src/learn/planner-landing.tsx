import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import { Meter, Ring, useMedia } from "@parikshaa/brand/kit";
import { usePlannerDraft, usePlannerSetup } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useCounts, useLearnData, useOnline, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Timer } from "./icons.tsx";
import { Check, ChevronRight, Pause, Play } from "./planner-parts.tsx";
import "./planner-pages.css";

/**
 * The planner's own page while there is no plan (TP3; TUF-PARITY-PLAN §2 item 9): what it does, shown by its real
 * screens with sample data, step after step by itself (a pause button beside it; still when the learner's device asks
 * for less motion), and the one way in. Its headline, line and button are the site's (the console's "Plan templates");
 * the number of plans is real and hidden below the site's floor.
 */

const STEP_SECONDS = 6;

const DEMO: readonly { readonly title: string; readonly line: string; readonly view: () => ReactNode }[] = [
  { title: "About you", line: "Four short questions. Every answer is one tap.", view: AboutView },
  { title: "Understanding your goals", line: "Your answers become a roadmap with dates.", view: GoalsView },
  { title: "Weekly sprints", line: "A big goal, one week at a time.", view: SprintsView },
  { title: "Learn and practise", line: "Each day says what to read and what to solve.", view: PractiseView },
  { title: "Track your time", line: "The day's task and its clock stay above your code.", view: TimeView },
  { title: "Progress", line: "See what is done, what is left and when you finish.", view: ProgressView },
  { title: "Missed a day?", line: "Move the work ahead, or take a break. The date moves with you.", view: MissedView },
];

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
      <Demo />
      <div className="lc-land-foot">
        <ScreenLink to={way} className="ln-btn ln-btn-pri lc-land-cta">
          {draft === null ? landing.cta : "Continue your plan"}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
        <span className="lc-land-time">
          <Timer aria-hidden="true" />
          {draft === null ? "Takes less than 3 minutes" : "Your draft is saved"}
        </span>
      </div>
    </div>
  );
}

/** The demo: its steps down the left (tabs), the chosen one's screen on the right. */
function Demo() {
  const still = useMedia("(prefers-reduced-motion: reduce)");
  const [at, setAt] = useState(0);
  const [stopped, setStopped] = useState(false);
  const list = useRef<HTMLDivElement>(null);
  const plays = !still && !stopped;
  useEffect(() => {
    if (!plays) return;
    const timer = window.setTimeout(() => setAt((at + 1) % DEMO.length), STEP_SECONDS * 1000);
    return () => window.clearTimeout(timer);
  }, [at, plays]);
  const pick = (i: number) => {
    setStopped(true);
    setAt(i);
  };
  const onKey = (event: KeyboardEvent) => {
    const to = event.key === "ArrowDown" || event.key === "ArrowRight" ? (at + 1) % DEMO.length : event.key === "ArrowUp" || event.key === "ArrowLeft" ? (at + DEMO.length - 1) % DEMO.length : event.key === "Home" ? 0 : event.key === "End" ? DEMO.length - 1 : null;
    if (to === null) return;
    event.preventDefault();
    pick(to);
    list.current?.querySelectorAll<HTMLElement>('[role="tab"]')[to]?.focus();
  };
  const View = DEMO[at]!.view;
  return (
    <section className="ln-card lc-demo" aria-label="How it works">
      <div className="lc-demo-steps" role="tablist" aria-label="Steps of the planner" aria-orientation="vertical" ref={list} onKeyDown={onKey}>
        {DEMO.map((d, i) => (
          <button key={d.title} type="button" role="tab" id={`lc-demo-${i}`} aria-selected={i === at} aria-controls="lc-demo-view" tabIndex={i === at ? 0 : -1} className={`lc-demo-step${i === at ? " lc-on" : ""}`} onClick={() => pick(i)}>
            <span className="lc-demo-dot" aria-hidden="true" />
            {d.title}
          </button>
        ))}
      </div>
      <div className="lc-demo-view" role="tabpanel" id="lc-demo-view" aria-labelledby={`lc-demo-${at}`} tabIndex={0}>
        <div className="lc-demo-top">
          <p>{DEMO[at]!.line}</p>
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

function AboutView() {
  return (
    <>
      <Picked q="What are you preparing for?" all={["An internship", "My first job", "A job change"]} on="My first job" />
      <Picked q="How much work experience do you have?" all={["Still studying", "0 to 2 years", "2 to 5 years"]} on="Still studying" />
      <Picked q="Which companies are you aiming at?" all={["Campus recruiters", "Startups", "Product companies"]} on="Product companies" />
      <Picked q="Where do you want to work?" all={["India", "Outside India"]} on="India" />
    </>
  );
}

function GoalsView() {
  return (
    <ul className="lc-checks">
      {["Understanding your goal", "Estimating preparation time", "Arranging the topics", "Organising into sprints", "Writing your plan"].map((w, i) => (
        <li key={w} className={i < 3 ? "lc-check-done" : i === 3 ? "lc-check-now" : undefined}>
          <span className="lc-day-dot">{i < 3 ? <Check /> : null}</span>
          {w}
        </li>
      ))}
    </ul>
  );
}

function SprintsView() {
  return (
    <ul className="lc-d-rows">
      {(
        [
          ["Arrays, strings, hashing", "Completed", "done"],
          ["Sorting and binary search", "In progress", "now"],
          ["Linked lists, stacks, queues", "Upcoming", "next"],
          ["Trees and BST", "Upcoming", "next"],
          ["Graphs and DP", "Upcoming", "next"],
        ] as const
      ).map(([topic, word, state], i) => (
        <li key={topic}>
          <span className="lc-sprint-n">Sprint {i + 1}</span>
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

function PractiseView() {
  return (
    <>
      <p className="lc-d-day">
        <b>Sprint 1, Day 1</b> <span className="ln-badge lc-state-now">Today</span> <span className="lc-task-time">Est. 2h 15m</span>
      </p>
      <ul className="lc-tasks">
        <Task name="Learn: two pointers" time="35m" done />
        <Task name="Solve: a pair with a given sum" time="40m" />
        <Task name="Solve: remove duplicates in place" time="40m" />
        <Task name="Write down the edge cases" time="20m" />
      </ul>
      {["Day 2", "Day 3, a day off", "Day 4"].map((d) => (
        <p key={d} className="lc-d-day lc-d-quiet">
          {d} <ChevronRight />
        </p>
      ))}
    </>
  );
}

function TimeView() {
  return (
    <div className="lc-d-work">
      <div className="lc-tb lc-d-bar">
        <span className="lc-tb-btn">Task 2 / 4</span>
        <span>Day, 2h 15m</span>
        <span className="lc-tb-clock">18:03</span>
        <Pause />
      </div>
      <ul className="lc-tasks">
        <Task name="Learn: two pointers" time="22m" done />
        <Task name="Solve: a pair with a given sum" time="18m" now />
        <Task name="Solve: remove duplicates in place" time="40m" />
      </ul>
    </div>
  );
}

function ProgressView() {
  return (
    <div className="lc-overall">
      <Ring label="Sample plan done" value={46} size={112} stroke={10}>
        <b className="lc-ring-n">46%</b>
      </Ring>
      <dl className="lc-stats">
        <div>
          <dt>Sprints</dt>
          <dd>2 / 6</dd>
        </div>
        <div>
          <dt>Tasks</dt>
          <dd>68 / 148</dd>
        </div>
        <div>
          <dt>Time</dt>
          <dd>41h 35m / 90h</dd>
        </div>
      </dl>
      <div className="lc-d-meter">
        <Meter label="Sample day done" value={3} max={4} valueText="3 of 4" tone="tick" />
        <span className="ln-faint">Today, 3 of 4 tasks</span>
      </div>
    </div>
  );
}

function MissedView() {
  return (
    <div className="lc-d-missed">
      <b>Two tasks were missed</b>
      <span className="lc-d-pills">
        <span className="lc-on">Adjust plan</span>
        <span>Take a break</span>
      </span>
      <dl className="lc-facts">
        <div>
          <dt>Sprints completed</dt>
          <dd>2 of 6</dd>
        </div>
        <div>
          <dt>Est. completion</dt>
          <dd>Two days later than before</dd>
        </div>
      </dl>
    </div>
  );
}
