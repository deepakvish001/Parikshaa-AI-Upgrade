import { useEffect, useRef, useState } from "react";
import type { PlannerTask, TaskBarView } from "@parikshaa/core/browser";
import { PlannerApi, useTaskBar } from "./api-planner.ts";
import { ScreenLink } from "./context.tsx";
import { useLearnData, useSettings } from "./data.tsx";
import { ChevronDown, duration, kindOf, Pause, Play, useTaskAddress } from "./planner-parts.tsx";
import { screenOn } from "./screen-on.ts";

/**
 * The plan's task this page belongs to, with its clock, above a problem and a lesson, while the `taskBar` feature is on
 * (TUF-PARITY-PLAN §2 item 19). On a page that is no task of the running plan, nothing. The clock starts as a task's
 * page opens (a task not done yet), stops while the page is hidden, and says so to the server once a minute: a closed tab counts only to its
 * last minute. Paused by the learner, it stays paused on this page until they start it.
 */
export function TaskBar({ kind, slug }: { readonly kind: "problem" | "lesson"; readonly slug: string }) {
  const { signedIn } = useLearnData();
  const { data } = useTaskBar(kind, slug);
  // A read again (the task was solved) keeps the clock that runs: the same task, the same bar.
  return !signedIn || data === undefined || data === null ? null : <Bar key={data.current.id} view={data} />;
}

const BEAT_MS = 60_000;

/** "18:03", "1:02:09" */
export function clock(seconds: number): string {
  const s = Math.max(0, Math.floor(seconds));
  const two = (n: number) => String(n).padStart(2, "0");
  const h = Math.floor(s / 3600);
  return `${h === 0 ? "" : `${h}:`}${h === 0 ? Math.floor(s / 60) : two(Math.floor(s / 60) % 60)}:${two(s % 60)}`;
}

function Bar({ view }: { readonly view: TaskBarView }) {
  const { client } = useLearnData();
  const { current, tasks, dayMinutes } = view;
  const at = tasks.findIndex((t) => t.id === current.id);
  const [open, setOpen] = useState(false);
  // Started for a task still open; one done already waits for its learner.
  const [wanted, setWanted] = useState(!current.done);
  const [visible, setVisible] = useState(() => document.visibilityState !== "hidden");
  const runs = wanted && visible;
  // What was timed before this page's clock last started, and when it did.
  const base = useRef(current.spentSeconds);
  const [shown, setShown] = useState(current.spentSeconds);
  const box = useRef<HTMLDivElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const seen = () => setVisible(document.visibilityState !== "hidden");
    document.addEventListener("visibilitychange", seen);
    return () => document.removeEventListener("visibilitychange", seen);
  }, []);

  const task = current.id;
  useEffect(() => {
    if (!runs) return;
    const api = new PlannerApi(client);
    // A beat that does not arrive costs a minute at most; the next one makes it good.
    const send = (action: "start" | "beat" | "pause") => void api.timer(task, action).catch(() => undefined);
    const started = Date.now();
    const from = base.current;
    const spent = () => from + (Date.now() - started) / 1000;
    send("start");
    const tick = window.setInterval(() => setShown(spent()), 1000);
    const beat = window.setInterval(() => send("beat"), BEAT_MS);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(beat);
      base.current = spent();
      setShown(base.current);
      send("pause");
    };
  }, [runs, client, task]);

  useEffect(() => {
    if (!open) return;
    const away = (event: Event) => {
      if (event.target instanceof Node && !box.current!.contains(event.target)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return (
    <div className="lc-tb" role="region" aria-label="Your plan's task" ref={box}>
      <button type="button" className="lc-tb-btn" ref={toggle} aria-expanded={open} onClick={() => setOpen(!open)}>
        {at === -1 ? `Sprint ${current.sprint} task` : `Task ${at + 1} / ${tasks.length}`}
        <ChevronDown aria-hidden="true" className={open ? "lc-turned" : ""} />
      </button>
      {tasks.length === 0 ? null : <span className="lc-tb-day">Day, {duration(dayMinutes)}</span>}
      <span className="lc-tb-clock" role="timer" aria-label="Time on this task">
        {clock(shown)}
      </span>
      <button type="button" className="ln-icon-btn" aria-label={wanted ? "Pause the timer" : "Start the timer"} onClick={() => setWanted(!wanted)}>
        {wanted ? <Pause aria-hidden="true" /> : <Play aria-hidden="true" />}
      </button>
      {open ? <TodaysList tasks={tasks} current={current} shown={shown} /> : null}
    </div>
  );
}

function TodaysList({ tasks, current, shown }: { readonly tasks: readonly PlannerTask[]; readonly current: PlannerTask; readonly shown: number }) {
  const address = useTaskAddress();
  const planOpen = screenOn(useSettings(), "plan");
  return (
    <div className="lc-tb-list">
      <p className="lc-card-h">Today's tasks</p>
      {tasks.length === 0 ? <p className="lc-none">Nothing is planned for today.</p> : null}
      <ul className="lc-tasks">
        {tasks.map((t) => {
          const here = t.id === current.id;
          const to = address(t);
          const spent = Math.round((here ? shown : t.spentSeconds) / 60);
          return (
            <li key={t.id} className={`lc-task${t.done ? " lc-task-done" : ""}`} aria-current={here ? "true" : undefined}>
              <span className="lc-task-main">
                {to === null || here ? <span className="lc-task-title">{t.title}</span> : <ScreenLink to={to} className="lc-task-title">{t.title}</ScreenLink>}
                <span className="lc-task-meta">{t.done ? "Done" : here ? "In progress" : kindOf(t)}</span>
              </span>
              <span className="lc-task-time">{spent > 0 ? `${duration(spent)} of ${duration(t.estMinutes)}` : duration(t.estMinutes)}</span>
            </li>
          );
        })}
      </ul>
      {!planOpen ? null : (
        <ScreenLink to="plan" className="lc-link">
          Open my plan
        </ScreenLink>
      )}
    </div>
  );
}
