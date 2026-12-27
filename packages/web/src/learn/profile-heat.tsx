import { useEffect, useRef, useState } from "react";
import type { ActivityDay } from "@parikshaa/core/browser";
import { useYear } from "./api-space.ts";
import { Box } from "./box.tsx";
import { Choose } from "./page-kit.tsx";
import { count } from "./space-parts.tsx";

/**
 * A learner's year on this site (lane D; TUF-PARITY-PLAN §2 items 74 and 76), as the approved mock draws it
 * (docs/learn/mock-v7, pages.js `heat`): a green square a day, darker for more done, over the last 12 months or, from the
 * drop-down, any year with something in it (`…/activity?year=`), of everything or of problems, lessons or contests alone.
 * The picture has words beside it for who cannot see it. The learner's streak is the API's own and stands on their card
 * (a day off does not break it); the longest run of days here is worked out from what is shown.
 */

export type HeatKind = "all" | "problems" | "lessons" | "contests";
const KINDS: readonly (readonly [HeatKind, string])[] = [
  ["all", "Everything"],
  ["problems", "Problems"],
  ["lessons", "Lessons"],
  ["contests", "Contests"],
];
/** What was done, for one and for more. */
const DID: Readonly<Record<HeatKind, readonly [one: string, many: string]>> = {
  all: ["thing done", "things done"],
  problems: ["problem solved", "problems solved"],
  lessons: ["lesson finished", "lessons finished"],
  contests: ["contest taken", "contests taken"],
};
const DAY_MS = 86_400_000;
const at = (day: string) => Date.parse(`${day}T00:00:00Z`);
const dayOf = (ms: number) => new Date(ms).toISOString().slice(0, 10);

export const doneOn = (d: ActivityDay, kind: HeatKind): number => (kind === "all" ? d.problems + d.quizzes + d.lessons + d.contests : kind === "problems" ? d.problems : kind === "lessons" ? d.lessons : d.contests);
/** Which of the five shades a day has. */
export const shade = (n: number): 0 | 1 | 2 | 3 | 4 => (n <= 0 ? 0 : n === 1 ? 1 : n <= 3 ? 2 : n <= 6 ? 3 : 4);

/** The totals of the days from `from` to `to`, of one kind. */
export function heatTotals(days: readonly ActivityDay[], kind: HeatKind, from: string, to = "9999") {
  const shown = days.filter((d) => d.day >= from && d.day <= to && doneOn(d, kind) > 0);
  let run = 0;
  let best = 0;
  let last = Number.NaN;
  for (const d of [...shown].sort((x, y) => x.day.localeCompare(y.day))) {
    run = at(d.day) - last === DAY_MS ? run + 1 : 1;
    best = Math.max(best, run);
    last = at(d.day);
  }
  return { done: shown.reduce((n, d) => n + doneOn(d, kind), 0), active: shown.length, best };
}

const MONTHS = new Intl.DateTimeFormat("en-IN", { month: "short", timeZone: "UTC" });
const DATE = new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const CELL = 15;
const LEFT = 30;
const TOP = 20;

/** `username`: whose, on another learner's page; null on one's own. */
export function Year({ days: lately, today, years, username }: { readonly days: readonly ActivityDay[]; readonly today: string; readonly years: readonly number[]; readonly username: string | null }) {
  const [picked, setPicked] = useState<number | null>(null);
  const [kind, setKind] = useState<HeatKind>("all");
  const read = useYear(username, picked);
  const box = useRef<HTMLDivElement>(null);
  const days = picked === null ? lately : (read.data?.days ?? null);
  const from = picked === null ? dayOf(at(today) - 364 * DAY_MS) : `${picked}-01-01`;
  const to = picked === null ? today : `${picked}-12-31`;
  // The latest weeks are at the end: on a narrow screen, show them first. A past year is read from its start.
  useEffect(() => {
    if (box.current !== null) box.current.scrollLeft = picked === null || String(picked) === today.slice(0, 4) ? box.current.scrollWidth : 0;
  }, [picked, today, days === null]);
  const totals = days === null ? null : heatTotals(days, kind, from, to);
  const when = picked === null ? "in the last year" : `in ${picked}`;
  return (
    <Box
      id="lds-consistency"
      title={totals === null ? `Your days ${when}` : `${count(totals.done, ...DID[kind])} ${when}`}
      flush
      side={
        <>
          <Choose label="What to show" value={kind} none="all" onChange={setKind} options={KINDS} />
          <Choose label="Year" value={picked === null ? "" : String(picked)} none="" onChange={(year) => setPicked(year === "" ? null : Number(year))} options={[["", "Last 12 months"], ...years.map((y) => [String(y), String(y)] as const)]} />
        </>
      }
    >
      {days === null ? (
        read.isError ? (
          <p className="vk-bb lpr-quiet">
            That year could not load.{" "}
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => void read.refetch()}>
              Try again
            </button>
          </p>
        ) : (
          <p className="vk-bb lpr-quiet" role="status">
            Loading {picked}…
          </p>
        )
      ) : (
        <>
          <div className="lds-heat" ref={box} tabIndex={0} role="group" aria-label="The year, day by day">
            <Squares days={days} from={from} to={to} today={today} kind={kind} label={`${count(totals!.done, ...DID[kind])} on ${count(totals!.active, "day", "days")} ${when}; at most ${count(totals!.best, "day", "days")} in a row.`} />
          </div>
          <div className="lds-under">
            <span>
              {count(totals!.active, "active day", "active days")}, longest run {count(totals!.best, "day", "days")}
            </span>
            <span className="lds-key" aria-hidden="true">
              Less
              {[0, 1, 2, 3, 4].map((n) => (
                <i key={n} className={`lds-h${n}`} />
              ))}
              More
            </span>
          </div>
        </>
      )}
    </Box>
  );
}

function Squares({ days, from, to, today, kind, label }: { readonly days: readonly ActivityDay[]; readonly from: string; readonly to: string; readonly today: string; readonly kind: HeatKind; readonly label: string }) {
  const by = new Map(days.map((d) => [d.day, d]));
  // Weeks start on Monday; the first column begins with the week `from` is in.
  const first = at(from) - ((new Date(at(from)).getUTCDay() + 6) % 7) * DAY_MS;
  const end = at(to);
  const weeks = Math.floor((end - first) / (7 * DAY_MS)) + 1;
  const cells: { readonly day: string; readonly week: number; readonly row: number; readonly d: ActivityDay | undefined }[] = [];
  const names: { readonly week: number; readonly name: string }[] = [];
  let month = "";
  for (let ms = at(from); ms <= end; ms += DAY_MS) {
    const day = dayOf(ms);
    const week = Math.floor((ms - first) / (7 * DAY_MS));
    if (day.slice(0, 7) !== month) {
      month = day.slice(0, 7);
      // A name needs three weeks of room before the next one: a first month with less gives way to the second.
      if (names.length === 1 && week - names[0]!.week <= 2) names.pop();
      if (names.length === 0 || week - names[names.length - 1]!.week > 2) names.push({ week, name: MONTHS.format(ms) });
    }
    // This year's days to come are not days with nothing done.
    if (day <= today) cells.push({ day, week, row: Math.floor((ms - first) / DAY_MS) % 7, d: by.get(day) });
  }
  const width = LEFT + weeks * CELL;
  return (
    <svg viewBox={`0 0 ${width} ${TOP + 7 * CELL}`} role="img" aria-label={label} style={{ minWidth: width * 0.9 }}>
      {names.map((n) => (
        <text key={n.week} x={LEFT + n.week * CELL} y={12}>
          {n.name}
        </text>
      ))}
      {["Mon", "Wed", "Fri"].map((d, i) => (
        <text key={d} x={0} y={TOP + i * 2 * CELL + 10}>
          {d}
        </text>
      ))}
      {cells.map(({ day, week, row, d }) => {
        const n = d === undefined ? 0 : doneOn(d, kind);
        return (
          <rect key={day} className={`lds-h${shade(n)}`} x={LEFT + week * CELL} y={TOP + row * CELL} width={12} height={12} rx={2.5}>
            <title>{`${n === 0 ? "Nothing" : count(n, ...DID[kind])} on ${DATE.format(at(day))}`}</title>
          </rect>
        );
      })}
    </svg>
  );
}
