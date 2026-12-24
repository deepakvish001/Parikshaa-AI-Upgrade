import { useEffect, useRef, useState } from "react";
import { Seg } from "@parikshaa/brand/kit";
import type { ActivityDay, ProfileTotals } from "@parikshaa/core/browser";
import { count } from "./space-parts.tsx";

/**
 * A learner's year on this site (lane D; TUF-PARITY-PLAN §2 items 74 and 76): a square a day, darker for more done, a
 * ring round a contest's day; filtered to problems, lessons or contests, over 3, 6 or 12 months; and four totals of
 * what is shown. The learner's streak, now and at its best, is the API's own, as the flame and Achievements have it (a
 * day off does not break it); the longest run of days in the chosen view is worked out here, under a name of its own.
 * The picture has words beside it for who cannot see it.
 */

export type HeatKind = "all" | "problems" | "lessons" | "contests";
const DAY_MS = 86_400_000;
const at = (day: string) => Date.parse(`${day}T00:00:00Z`);
const dayOf = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const doneOn = (d: ActivityDay, kind: HeatKind): number => (kind === "all" ? d.problems + d.quizzes + d.lessons + d.contests : kind === "problems" ? d.problems : kind === "lessons" ? d.lessons : d.contests);
/** Which of the five shades a day has. */
export const shade = (n: number): 0 | 1 | 2 | 3 | 4 => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

/** The totals of the days from `from`, of one kind. */
export function heatTotals(days: readonly ActivityDay[], kind: HeatKind, from: string) {
  const shown = days.filter((d) => d.day >= from && doneOn(d, kind) > 0);
  let run = 0;
  let best = 0;
  let last = Number.NaN;
  for (const d of [...shown].sort((a, b) => a.day.localeCompare(b.day))) {
    run = at(d.day) - last === DAY_MS ? run + 1 : 1;
    best = Math.max(best, run);
    last = at(d.day);
  }
  return { done: shown.reduce((n, d) => n + doneOn(d, kind), 0), active: shown.length, best, contests: days.filter((d) => d.day >= from).reduce((n, d) => n + d.contests, 0) };
}

const MONTHS = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const CELL = 13;
const LEFT = 28;
const TOP = 16;

export function Heat({ days, today, streak }: { readonly days: readonly ActivityDay[]; readonly today: string; readonly streak: Pick<ProfileTotals, "bestRun" | "currentRun"> | null }) {
  const [kind, setKind] = useState<HeatKind>("all");
  const [months, setMonths] = useState<3 | 6 | 12>(12);
  const box = useRef<HTMLDivElement>(null);
  // The latest weeks are at the end: on a narrow screen, show them first.
  useEffect(() => {
    if (box.current !== null) box.current.scrollLeft = box.current.scrollWidth;
  }, [months]);
  const end = at(today);
  const from = dayOf(end - (months === 12 ? 364 : months === 6 ? 182 : 91) * DAY_MS);
  const totals = heatTotals(days, kind, from);
  const by = new Map(days.map((d) => [d.day, d]));
  // Weeks start on Monday; the first column begins with the week `from` is in.
  const first = at(from) - ((new Date(at(from)).getUTCDay() + 6) % 7) * DAY_MS;
  const weeks = Math.floor((end - first) / (7 * DAY_MS)) + 1;
  const cells: { readonly day: string; readonly week: number; readonly row: number; readonly n: number; readonly contest: boolean }[] = [];
  const names: { readonly week: number; readonly name: string }[] = [];
  let month = "";
  for (let ms = first; ms <= end; ms += DAY_MS) {
    const day = dayOf(ms);
    const week = Math.floor((ms - first) / (7 * DAY_MS));
    if (day < from) continue;
    if (day.slice(0, 7) !== month) {
      month = day.slice(0, 7);
      // A name needs three weeks of room before the next one: a first month with less gives way to the second.
      if (names.length === 1 && week - names[0]!.week <= 2) names.pop();
      if (names.length === 0 || week - names[names.length - 1]!.week > 2) names.push({ week, name: MONTHS.format(ms) });
    }
    const d = by.get(day);
    cells.push({ day, week, row: Math.floor((ms - first) / DAY_MS) % 7, n: d === undefined ? 0 : doneOn(d, kind), contest: d !== undefined && d.contests > 0 && (kind === "all" || kind === "contests") });
  }
  const width = LEFT + weeks * CELL;
  const what = kind === "all" ? "things done" : kind;
  const label = `${count(totals.done, kind === "all" ? "thing done" : kind.slice(0, -1), what)} on ${count(totals.active, "day", "days")} in the last ${months} months; at most ${count(totals.best, "day", "days")} in a row.`;
  return (
    <>
      <div className="lds-tools">
        <Seg<HeatKind>
          label="What to show"
          items={[
            { id: "all", label: "All" },
            { id: "problems", label: "Problems" },
            { id: "lessons", label: "Lessons" },
            { id: "contests", label: "Contests" },
          ]}
          value={kind}
          onChange={setKind}
        />
        <select className="ln-input" aria-label="How far back" value={months} onChange={(e) => setMonths(Number(e.target.value) as 3 | 6 | 12)}>
          <option value={12}>12 months</option>
          <option value={6}>6 months</option>
          <option value={3}>3 months</option>
        </select>
      </div>
      <div className="lds-heat" ref={box} tabIndex={0} role="group" aria-label="Your days, scroll for earlier ones">
        <svg viewBox={`0 0 ${width} ${TOP + 7 * CELL}`} role="img" aria-label={label} style={{ minWidth: Math.round(width * 1.05), maxWidth: width * 1.5 }}>
          {names.map((n) => (
            <text key={`${n.week}`} x={LEFT + n.week * CELL} y={10}>
              {n.name}
            </text>
          ))}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <text key={d} x={0} y={TOP + i * 2 * CELL + 9}>
              {d}
            </text>
          ))}
          {cells.map((c) => (
            <rect key={c.day} className={`lds-h${shade(c.n)}${c.contest ? " lds-contest" : ""}`} x={LEFT + c.week * CELL + 1} y={TOP + c.row * CELL + 1} width={10} height={10} rx={2}>
              <title>{`${c.day}: ${c.n}`}</title>
            </rect>
          ))}
        </svg>
      </div>
      <p className="lds-key" aria-hidden="true">
        Contest day
        <svg viewBox="0 0 12 12" width="12" height="12">
          <rect className="lds-contest" x="1" y="1" width="10" height="10" rx="2" />
        </svg>
        <span> · Less</span>
        <svg viewBox="0 0 60 12" width="60" height="12">
          {[0, 1, 2, 3, 4].map((n) => (
            <rect key={n} className={`lds-h${n}`} x={n * 12 + 1} y="1" width="10" height="10" rx="2" />
          ))}
        </svg>
        More
      </p>
      <dl className="lds-stats">
        {streak === null ? null : (
          <>
            <div>
              <dt>Streak now, days</dt>
              <dd>{streak.currentRun}</dd>
            </div>
            <div>
              <dt>Best streak, days</dt>
              <dd>{streak.bestRun}</dd>
            </div>
          </>
        )}
        <div>
          <dt>{kind === "all" ? "Done" : kind === "problems" ? "Problems solved" : kind === "lessons" ? "Lessons finished" : "Contests taken"}</dt>
          <dd>{totals.done}</dd>
        </div>
        <div>
          <dt>Active days</dt>
          <dd>{totals.active}</dd>
        </div>
        <div>
          <dt>Most in a row here</dt>
          <dd>{totals.best}</dd>
        </div>
        <div>
          <dt>Contests</dt>
          <dd>{totals.contests}</dd>
        </div>
      </dl>
    </>
  );
}
