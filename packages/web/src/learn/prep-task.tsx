import type { PlannerTask } from "@parikshaa/core/browser";
import { BookOpen, CalendarArrowUp, NotebookPen, Star } from "lucide-react";
import { ScreenLink } from "./context.tsx";
import { useSettings } from "./data.tsx";
import "./prep-task.css";

/** A task's level and its buttons, the same on a card of the board and in a row of the sheet. */

/** What a row or a card of either view needs beside its task. */
export interface TaskTools {
  readonly address: (task: PlannerTask) => string | null;
  /** The lesson of the task's topic, when the prep has one. */
  readonly lesson: (task: PlannerTask) => string | null;
  readonly noted: (task: PlannerTask) => boolean;
  readonly saved: (task: PlannerTask) => boolean;
  readonly onSave: (task: PlannerTask) => void;
  readonly onNote: (task: PlannerTask) => void;
  readonly onMove: (task: PlannerTask) => void;
}

export const LessonLink = ({ to, title }: { readonly to: string; readonly title: string }) => (
  <ScreenLink to={to} className="mp-act mp-act-lesson" label={`Lesson for ${title}`} title="Lesson">
    <BookOpen aria-hidden="true" />
  </ScreenLink>
);
/** `bare`: without the lesson, which the sheet has in a column of its own. */
export function TaskActs({ task, tools, bare = false }: { readonly task: PlannerTask; readonly tools: TaskTools; readonly bare?: boolean }) {
  const lesson = bare ? null : tools.lesson(task);
  const noted = tools.noted(task);
  const saved = tools.saved(task);
  return (
    <>
      {lesson === null ? null : <LessonLink to={lesson} title={task.title} />}
      {task.link === null ? null : (
        <button type="button" className={`mp-act mp-act-note${noted ? " mp-on" : ""}`} aria-label={`${noted ? "Open the" : "Add a"} note on ${task.title}`} title="Note" onClick={() => tools.onNote(task)}>
          <NotebookPen aria-hidden="true" />
        </button>
      )}
      {task.link?.kind !== "problem" ? null : (
        <button type="button" className={`mp-act mp-act-save${saved ? " mp-on" : ""}`} aria-pressed={saved} aria-label={`Save ${task.title}`} title="Save" onClick={() => tools.onSave(task)}>
          <Star aria-hidden="true" />
        </button>
      )}
    </>
  );
}
export function MoveButton({ task, tools }: { readonly task: PlannerTask; readonly tools: TaskTools }) {
  return (
    <button type="button" className="mp-act" aria-label={`Move ${task.title} to another day`} title="Move to another day" aria-haspopup="dialog" onClick={() => tools.onMove(task)}>
      <CalendarArrowUp aria-hidden="true" />
    </button>
  );
}
export function LevelOf({ task }: { readonly task: PlannerTask }) {
  const { levelNames } = useSettings();
  return task.difficulty === null ? <span className="mp-lv">{task.quiz ? "Quiz" : task.kind === "learn" ? "Lesson" : task.kind === "revise" ? "Revision" : task.kind === "custom" ? "Your task" : "Problem"}</span> : <span className={`mp-lv mp-lv-${task.difficulty}`}>{levelNames[task.difficulty]}</span>;
}
