import { useId, useState } from "react";
import { duration } from "./planner-parts.tsx";

/** The planner's fields for hours and days: the wizard's and the "Adjust plan" dialog's. */

const CHOICES = [60, 90, 120, 180, 240] as const;
const DAYS = [
  [1, "Mon", "Monday"],
  [2, "Tue", "Tuesday"],
  [3, "Wed", "Wednesday"],
  [4, "Thu", "Thursday"],
  [5, "Fri", "Friday"],
  [6, "Sat", "Saturday"],
  [0, "Sun", "Sunday"],
] as const;

/** Minutes a day as pills, any other number beside them. `same`: also "Same as other days" (null). */
export function MinutesPick({
  label,
  value,
  onChange,
  same = false,
  onSame,
}: {
  readonly label: string;
  readonly value: number | null;
  readonly onChange: (minutes: number) => void;
  readonly same?: boolean;
  readonly onSame?: () => void;
}) {
  const id = useId();
  const listed = value === null || (CHOICES as readonly number[]).includes(value);
  const [own, setOwn] = useState(listed ? "" : String(value));
  return (
    <fieldset className="lc-pills">
      <legend>{label}</legend>
      {same ? (
        <label className="lc-pill">
          <input type="radio" name={id} checked={value === null} onChange={() => (setOwn(""), onSame?.())} />
          <span>Same as other days</span>
        </label>
      ) : null}
      {CHOICES.map((m) => (
        <label key={m} className="lc-pill">
          <input type="radio" name={id} checked={value === m && own === ""} onChange={() => (setOwn(""), onChange(m))} />
          <span>{duration(m)}</span>
        </label>
      ))}
      <label className="lc-other">
        <span>Other, in minutes</span>
        <input
          className="ln-input"
          type="number"
          min={15}
          max={720}
          step={5}
          value={own}
          onChange={(e) => {
            setOwn(e.target.value);
            const m = Math.round(Number(e.target.value));
            if (m >= 15 && m <= 720) onChange(m);
          }}
        />
      </label>
    </fieldset>
  );
}

/** The days of the week without study; one is always left. */
export function DaysOff({ value, onChange }: { readonly value: readonly number[]; readonly onChange: (days: readonly number[]) => void }) {
  return (
    <fieldset className="lc-pills">
      <legend>Days off each week</legend>
      {DAYS.map(([day, short, long]) => {
        const off = value.includes(day);
        return (
          <label key={day} className="lc-pill">
            <input type="checkbox" checked={off} disabled={!off && value.length >= 6} aria-label={long} onChange={() => onChange(off ? value.filter((d) => d !== day) : [...value, day].sort())} />
            <span aria-hidden="true">{short}</span>
          </label>
        );
      })}
    </fieldset>
  );
}
