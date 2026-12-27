import type { PlanDraft, PlanSpan } from "@parikshaa/core/browser";
import { CalendarArrowUp, CalendarCheck2, Clock, GraduationCap, Minus, Play, Plus, Shuffle, Sun, TreePalm, type LucideIcon } from "lucide-react";
import { shortDay } from "./planner-parts.tsx";
import type { Tone } from "./screens.ts";
import "./prep-time.css";

/**
 * Time in a prep, as the new-prep box and "Adjust my prep" both set it (docs/learn/mock-v7, prep.js `step`, `times`): so
 * much on weekdays and at the weekend, or its own for each day, in steps of a quarter of an hour; and the days that have
 * a time of their own. A week is seven numbers, Sunday first, 0 for a day off.
 */
export type Days = readonly number[];
export const DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] as const;
/** The days in the order a week is read here, from Monday. */
export const FROM_MONDAY = [1, 2, 3, 4, 5, 6, 0] as const;
const WEEKDAYS = [1, 2, 3, 4, 5] as const;
const WEEKEND = [6, 0] as const;
const MOST = 720;
const STEP = 15;

/** "45 min", "1.5 hr" */
export const hours = (minutes: number): string => (minutes < 60 ? `${minutes} min` : `${Number((minutes / 60).toFixed(2))} hr`);
export const hoursOrNone = (minutes: number): string => (minutes === 0 ? "No time" : hours(minutes));

const even = (days: Days, of: readonly number[]) => of.every((d) => days[d] === days[of[0]!]);
/** Whether weekdays and weekends say the whole week. */
export const byParts = (days: Days): boolean => even(days, WEEKDAYS) && even(days, WEEKEND);

/** "2 hr every day", "1 hr on weekdays, 3 hr on weekends", "9.5 hr a week" */
export function weekWord(days: Days): string {
  if (even(days, FROM_MONDAY)) return `${hours(days[0]!)} every day`;
  if (!byParts(days)) return `${Number((days.reduce((n, m) => n + m, 0) / 60).toFixed(2))} hr a week`;
  if (days[1] === 0) return `${hours(days[6]!)} on weekends`;
  return `${hours(days[1]!)} on weekdays, ${days[6] === 0 ? "none" : hours(days[6]!)} on weekends`;
}

/** "Every day", "Weekdays", "Weekends", "Mon, Wed, Fri" */
export function daysWord(off: readonly number[]): string {
  const on = FROM_MONDAY.filter((d) => !off.includes(d));
  const key = on.join("");
  return on.length === 7 ? "Every day" : key === "12345" ? "Weekdays" : key === "60" ? "Weekends" : on.map((d) => DAY_NAMES[d].slice(0, 3)).join(", ");
}

/** "6 Jan", "6 Jan to 8 Jan" */
export const spanWord = ({ from, to }: Pick<PlanSpan, "from" | "to">): string => (from === to ? shortDay(from) : `${shortDay(from)} to ${shortDay(to)}`);

/** A draft's or a plan's week as seven numbers. */
export const weekOfDraft = (d: Pick<PlanDraft, "dailyMinutes" | "weekendMinutes" | "offDays" | "dayMinutes">): Days =>
  d.dayMinutes ?? Array.from({ length: 7 }, (_, day) => (d.offDays.includes(day) ? 0 : day === 0 || day === 6 ? (d.weekendMinutes ?? d.dailyMinutes) : d.dailyMinutes));

/** Seven numbers as a draft says them: by weekdays, weekends and days off, else day by day. */
export function draftOfWeek(days: Days): Pick<PlanDraft, "dailyMinutes" | "weekendMinutes" | "offDays" | "dayMinutes"> {
  const daily = days.find((m, d) => m > 0 && d > 0 && d < 6) ?? Math.max(...days);
  const weekend = Math.max(days[0]!, days[6]!);
  const said = { dailyMinutes: daily, weekendMinutes: weekend === 0 || weekend === daily ? null : weekend, offDays: days.flatMap((m, d) => (m === 0 ? [d] : [])) };
  const same = weekOfDraft(said).every((m, d) => m === days[d]);
  return { ...said, dayMinutes: same ? undefined : days };
}

/** What a change of a prep is, in the words, the icon and the colour it has everywhere. */
export const KINDS = {
  off: { name: "Holidays", line: "No practice on some days", icon: TreePalm, tone: "gold" },
  exam: { name: "Exams", line: "A little time, or none", icon: GraduationCap, tone: "pink" },
  free: { name: "More time", line: "A long weekend or leave", icon: Sun, tone: "green" },
  time: { name: "Daily time", line: "Every week from today", icon: Clock, tone: "blue" },
  move: { name: "Moved a task", line: "", icon: CalendarArrowUp, tone: "sky" },
  order: { name: "Laid out again", line: "", icon: Shuffle, tone: "blue" },
  break: { name: "Break", line: "", icon: TreePalm, tone: "gold" },
  resume: { name: "Back from a break", line: "", icon: Play, tone: "green" },
  made: { name: "Prep made", line: "", icon: CalendarCheck2, tone: "violet" },
} as const satisfies Readonly<Record<string, { readonly name: string; readonly line: string; readonly icon: LucideIcon; readonly tone: Tone }>>;

export function Stepper({ label, hint, value, onChange }: { readonly label: string; readonly hint?: string; readonly value: number; readonly onChange: (minutes: number) => void }) {
  const to = (minutes: number) => onChange(Math.min(MOST, Math.max(0, minutes)));
  return (
    <div className="mt-step">
      <span className="ln-grow">
        {label}
        {hint === undefined ? null : <small>{hint}</small>}
      </span>
      {/* From a time between two quarters, to the next one. */}
      <button type="button" className="ln-icon-btn" aria-label={`${label}: 15 minutes less`} disabled={value === 0} onClick={() => to((Math.ceil(value / STEP) - 1) * STEP)}>
        <Minus aria-hidden="true" />
      </button>
      <b aria-live="polite">{hoursOrNone(value)}</b>
      <button type="button" className="ln-icon-btn" aria-label={`${label}: 15 minutes more`} disabled={value >= MOST} onClick={() => to((Math.floor(value / STEP) + 1) * STEP)}>
        <Plus aria-hidden="true" />
      </button>
    </div>
  );
}

/** The week: two steppers, or one for each day. */
export function WeekTimes({ value, onChange, each, onEach }: { readonly value: Days; readonly onChange: (days: Days) => void; readonly each: boolean; readonly onEach: (each: boolean) => void }) {
  const set = (of: readonly number[]) => (minutes: number) => onChange(value.map((m, d) => (of.includes(d) ? minutes : m)));
  return (
    <>
      {each ? (
        <div className="mt-days">
          {FROM_MONDAY.map((d) => (
            <Stepper key={d} label={DAY_NAMES[d]} value={value[d]!} onChange={set([d])} />
          ))}
        </div>
      ) : (
        <div>
          <Stepper label="Weekdays" hint="Monday to Friday" value={value[1]!} onChange={set(WEEKDAYS)} />
          <Stepper label="Weekends" hint="Saturday and Sunday" value={value[6]!} onChange={set(WEEKEND)} />
        </div>
      )}
      <button
        type="button"
        className="mt-link"
        onClick={() => {
          // Back to two numbers: Monday's and Saturday's stand for the rest.
          if (each) onChange(value.map((_, d) => value[d === 0 || d === 6 ? 6 : 1]!));
          onEach(!each);
        }}
      >
        {each ? "Only weekdays and weekends" : "A different time for each day"}
      </button>
    </>
  );
}
