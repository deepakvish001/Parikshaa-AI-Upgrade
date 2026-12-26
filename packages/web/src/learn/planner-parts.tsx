import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { PlannerTask } from "@parikshaa/core/browser";
import { ApiError } from "../api.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { useLearnData, useSettings } from "./data.tsx";
import { icon } from "./icons.tsx";
import { screenOn } from "./screen-on.ts";
import "./learn-planner.css";

/** What the planner's pages, the home card and the task bar share: a task's row, the words for time and days, icons. */

export const Check = icon("check", <path d="M20 6 9 17l-5-5" />);
export const ChevronDown = icon("chevron-down", <path d="m6 9 6 6 6-6" />);
export const ChevronLeft = icon("chevron-left", <path d="m15 18-6-6 6-6" />);
export const ChevronRight = icon("chevron-right", <path d="m9 18 6-6-6-6" />);
export const Pause = icon("pause", <path d="M8 5v14M16 5v14" />);
export const Play = icon("play", <path d="m7 4 13 8-13 8z" />);
export const Close = icon("x", <path d="M18 6 6 18M6 6l12 12" />);
export const Undo = icon("undo-2", <path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />);
export const Plus = icon("plus", <path d="M5 12h14M12 5v14" />);

const parse = (day: string) => new Date(`${day}T00:00:00Z`);
const format = (options: Intl.DateTimeFormatOptions) => {
  const f = new Intl.DateTimeFormat("en-IN", { timeZone: "UTC", ...options });
  return (day: string) => f.format(parse(day));
};
/** "4 Jan" */
export const shortDay = format({ day: "numeric", month: "short" });
/** "4 Jan 2027" */
export const fullDay = format({ day: "numeric", month: "short", year: "numeric" });
/** "Mon, 4 Jan" */
export const weekDay = format({ weekday: "short", day: "numeric", month: "short" });

export const plusDays = (day: string, n: number): string => new Date(parse(day).getTime() + n * 86_400_000).toISOString().slice(0, 10);
export const daysFrom = (from: string, to: string): number => Math.round((parse(to).getTime() - parse(from).getTime()) / 86_400_000);
/** Today in India. */
export const today = (): string => new Date(Date.now() + 5.5 * 3_600_000).toISOString().slice(0, 10);

/** "2h 15m", "45m", "183h". */
export function duration(minutes: number): string {
  const h = Math.floor(minutes / 60);
  const m = Math.round(minutes % 60);
  return h === 0 ? `${m}m` : m === 0 ? `${h}h` : `${h}h ${m}m`;
}

export const plural = (n: number, one: string, many = `${one}s`): string => `${n.toLocaleString("en-IN")} ${n === 1 ? one : many}`;

/** What the server said, or that it could not be reached. */
export const saidBy = (error: unknown): string =>
  error instanceof ApiError && typeof error.detail["message"] === "string" ? error.detail["message"] : "That did not go through. Check your connection and try again.";

export const KIND_WORD = { learn: "Lesson", practice: "Problem", revise: "Revision", custom: "Your task" } as const;
export const kindOf = (task: Pick<PlannerTask, "kind" | "quiz">): string => (task.quiz ? "Quiz" : KIND_WORD[task.kind]);

/** Why a company's problem is in the plan: "Asked at Acme and Beta"; of many, the first two and how many more. */
export const askedAt = (names: readonly string[]): string => (names.length <= 2 ? `Asked at ${names.join(" and ")}` : `Asked at ${names[0]}, ${names[1]} and ${names.length - 2} more`);

/** The steps shown while a plan is made: in the wizard, and in the landing's sample of it. */
export const MAKING = ["Reading your answers", "Adding up the hours", "Putting the topics in order", "Filling your weeks", "Saving the plan"] as const;

/** Where a task opens; null when it is only ticked. */
export function useTaskAddress(): (task: PlannerTask) => string | null {
  const config = useSettings();
  return (task) => (task.link !== null ? `${task.link.kind === "problem" ? "problems" : "lessons"}/${task.link.slug}` : task.kind === "revise" && screenOn(config, "revision") ? "revision" : null);
}

export function useRefresh(): () => Promise<void> {
  const { site } = useLearn();
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ["practice", site] });
}

/** Whether a task is done, and the button that says so. */
function useTick(task: PlannerTask): readonly [done: boolean, button: ReactNode] {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  // The tick answers at once; the page's numbers follow the server.
  const [ticked, setTicked] = useState<boolean | null>(null);
  const done = ticked ?? task.done;
  const toggle = useMutation({
    mutationFn: (next: boolean) => client.setTaskDone(task.id, next),
    onMutate: (next) => setTicked(next),
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
    onSettled: async () => {
      await refresh();
      setTicked(null);
    },
  });
  return [
    done,
    <button key="tick" type="button" className={done ? "lc-tick lc-ticked" : "lc-tick"} role="checkbox" aria-checked={done} aria-label={`Done: ${task.title}`} disabled={toggle.isPending} onClick={() => toggle.mutate(!done)}>
      {done ? <Check aria-hidden="true" /> : null}
    </button>,
  ];
}
/** The tick alone, for a card that has the rest (prep-board.tsx). */
export const Tick = ({ task }: { readonly task: PlannerTask }) => useTick(task)[1];

/** One task: its tick, its name as the way to it, and what it takes. */
export function TaskRow({ task, showDay = false, compact = false }: { readonly task: PlannerTask; readonly showDay?: boolean; readonly compact?: boolean }) {
  const address = useTaskAddress()(task);
  const { levelNames } = useSettings();
  const [done, tick] = useTick(task);
  const spent = Math.round(task.spentSeconds / 60);
  return (
    <li className={`lc-task${done ? " lc-task-done" : ""}`}>
      {tick}
      <span className="lc-task-main">
        {address === null ? <span className="lc-task-title">{task.title}</span> : <ScreenLink to={address} className="lc-task-title">{task.title}</ScreenLink>}
        <span className="lc-task-meta">
          {kindOf(task)}
          {task.topic === "" || compact ? null : ` · ${task.topic}`}
          {task.askedBy.length === 0 ? null : ` · ${askedAt(task.askedBy)}`}
          {showDay ? ` · ${weekDay(task.day)}` : null}
          {task.movedFrom === null || compact ? null : ` · moved from ${shortDay(task.movedFrom)}`}
        </span>
      </span>
      {task.difficulty === null || compact ? null : <span className={`lc-level lc-level-${task.difficulty}`}>{levelNames[task.difficulty]}</span>}
      <span className="lc-task-time">{spent > 0 && done ? `${duration(spent)} spent` : duration(task.estMinutes)}</span>
    </li>
  );
}

/** A task of the learner's own, for today. */
export function AddTask() {
  const { notify } = useLearn();
  const { client } = useLearnData();
  const refresh = useRefresh();
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [minutes, setMinutes] = useState(30);
  const add = useMutation({
    mutationFn: () => client.addTask(title.trim(), minutes, today()),
    onSuccess: async () => {
      setTitle("");
      setOpen(false);
      await refresh();
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  if (!open) {
    return (
      <button type="button" className="lc-add" onClick={() => setOpen(true)}>
        + Add a task
      </button>
    );
  }
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (title.trim() !== "") add.mutate();
  };
  return (
    <form className="lc-add-form" onSubmit={submit}>
      <label className="ln-field">
        <span>Task</span>
        <input className="ln-input" value={title} maxLength={200} required autoFocus onChange={(e) => setTitle(e.target.value)} />
      </label>
      <label className="ln-field">
        <span>Minutes</span>
        <input className="ln-input" type="number" min={1} max={600} required value={minutes} onChange={(e) => setMinutes(Number(e.target.value))} />
      </label>
      <button type="submit" className="ln-btn ln-btn-pri" disabled={add.isPending}>
        Add
      </button>
      <button type="button" className="ln-btn" onClick={() => setOpen(false)}>
        Cancel
      </button>
    </form>
  );
}
