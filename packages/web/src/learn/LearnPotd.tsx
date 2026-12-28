import { useId, useState, type ReactNode } from "react";
import { Empty } from "@parikshaa/brand/kit";
import type { PotdDay, PotdView } from "../practice/client.ts";
import { Box } from "./box.tsx";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, Offline, useHome, useLearnData, useOnline, usePotd, waitingForNetwork } from "./data.tsx";
import { ArrowRight, Flame, Snowflake } from "./icons.tsx";
import { screenById, type Tri } from "./screens.ts";
import { useShownConfig } from "./dash.ts";
import { istMonth } from "./early.ts";
import { PageHead } from "./page-head.tsx";
import { Check, ChevronLeft, ChevronRight, Level } from "./page-kit.tsx";
import { PotdCountdown } from "./potd-card.tsx";
import { fill } from "./text.ts";
import "./learn-potd.css";

/**
 * The problem of the day (tracker row 140, K2-4; the approved mock's page, docs/learn/mock-v6 `vDaily`) on what the
 * practice site's API already does: `GET /potd?month=YYYY-MM` gives today's problem and the month's problems up to
 * today, each with whether the learner solved it and whether on its day, today's date (India) and the learner's days
 * off; `GET /home` the streak, the longest one and the days off left this month.
 *
 * Today's problem beside a calendar's leaf with its date, then the last days' as rows. In the rail the month as a
 * calendar from Monday: solved on the day, solved later, missed, a day off, today, a day still to come, and a day
 * without a problem. Each day says so in words, not colour alone, and a day with a problem links to it. The month goes
 * back and forward, never past this one; a past month's rows are all of its problems.
 *
 * Today's problem says the time left until midnight in India (TP1 L5a, potd-card.tsx: in hours and minutes, never
 * ticking seconds) and its level in the site's words (learn-config `levelNames`). Not shown (no backend yet): how many
 * solved it today, and the coins the problem of the day has paid in all.
 */

export const PD = {
  sub: ["One problem, the same for everyone, new at midnight, India time."],
  solve: ["Solve today's problem"],
  solvedToday: ["Solved today"],
  solvedLater: ["Solved, not on its day"],
  open: ["Open it again"],
  earlier: ["Earlier this week"],
  inMonth: ["Problems of {month}"],
  colDay: ["Day"],
  colProblem: ["Problem"],
  colLevel: ["Difficulty"],
  colStatus: ["Status"],
  notSolved: ["Not solved"],
  mine: ["Your streak"],
  noneToday: ["No problem of the day today"],
  noneTodayBody: ["The site's team sets one a day. Until then, the sheet has your next problem."],
  toSheet: ["Open the sheet"],
  streak: ["Current streak"],
  days: ["{n} days"],
  oneDay: ["1 day"],
  freezes: ["{n} days off left this month"],
  best: ["Longest streak"],
  month: ["This month"],
  monthSolved: ["{n} of {total} solved on their day"],
  prevMonth: ["Previous month"],
  nextMonth: ["Next month"],
  dOk: ["solved on the day"],
  dLate: ["solved later"],
  dMiss: ["missed"],
  dOff: ["day off"],
  dToday: ["today"],
  dFuture: ["still to come"],
  dNone: ["no problem that day"],
  legend: ["What the days mean"],
  signedOut: ["You are not signed in, so the calendar shows without what you solved."],
  signIn: ["Sign in"],
} as const satisfies Record<string, Tri>;

const WEEK = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"] as const;
/** The days before today listed as rows. */
const EARLIER = 6;

/** A month moved by some months: "2026-01" back one is "2025-12". */
export function shiftMonth(month: string, by: number): string {
  const [y, m] = month.split("-").map(Number) as [number, number];
  const d = new Date(Date.UTC(y, m - 1 + by, 1));
  return d.toISOString().slice(0, 7);
}

export type DayKind = "ok" | "late" | "miss" | "off" | "today" | "future" | "none";

/** A month as weeks from Monday: each cell a day of the month (or null before the 1st and after the last). */
export function monthGrid(month: string): readonly (readonly (string | null)[])[] {
  const [y, m] = month.split("-").map(Number) as [number, number];
  const first = (new Date(Date.UTC(y, m - 1, 1)).getUTCDay() + 6) % 7;
  const days = new Date(Date.UTC(y, m, 0)).getUTCDate();
  const cells: (string | null)[] = [...Array<null>(first).fill(null), ...Array.from({ length: days }, (_, i) => `${month}-${String(i + 1).padStart(2, "0")}`)];
  while (cells.length % 7 !== 0) cells.push(null);
  return Array.from({ length: cells.length / 7 }, (_, w) => cells.slice(w * 7, w * 7 + 7));
}

/** What a day was for the learner. */
export function dayKind(day: string, today: string, potd: PotdDay | undefined, off: ReadonlySet<string>): DayKind {
  if (potd?.solvedThatDay) return "ok";
  if (day === today) return "today";
  if (day > today) return "future";
  if (off.has(day)) return "off";
  if (potd === undefined) return "none";
  return potd.solved ? "late" : "miss";
}

const KIND_WORD: Record<DayKind, Tri> = { ok: PD.dOk, late: PD.dLate, miss: PD.dMiss, off: PD.dOff, today: PD.dToday, future: PD.dFuture, none: PD.dNone };

function Frame({ children }: { readonly children: ReactNode }) {
  const { t } = useLearn();
  return (
    <div className="vk-stack lpd-page">
      <PageHead title={t(screenById("potd")!.title)} sub={t(PD.sub)} tone="red" />
      {children}
    </div>
  );
}

export function Potd() {
  const [month, setMonth] = useState(() => istMonth());
  const potd = usePotd(month);
  if (waitingForNetwork(potd)) {
    return (
      <Frame>
        <Offline waiting />
      </Frame>
    );
  }
  if (potd.isPending) {
    return (
      <Frame>
        <Loading shape="cards" />
      </Frame>
    );
  }
  if (potd.isError) {
    return (
      <Frame>
        <Failed error={potd.error} onRetry={() => void potd.refetch()} retrying={potd.isFetching} />
      </Frame>
    );
  }
  return <PotdPage view={potd.data} month={month} setMonth={setMonth} loading={potd.isFetching} />;
}

const said = (day: string, options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-IN", { ...options, timeZone: "UTC" }).format(new Date(`${day}T00:00:00Z`));
const problemPath = (slug: string) => `problems/${encodeURIComponent(slug)}`;

function PotdPage({ view, month, setMonth, loading }: { readonly view: PotdView; readonly month: string; readonly setMonth: (month: string) => void; readonly loading: boolean }) {
  const { t } = useLearn();
  const online = useOnline();
  const thisMonth = view.date.slice(0, 7);
  const current = month === thisMonth;
  const from = Date.parse(`${view.date}T00:00:00Z`) - EARLIER * 86_400_000;
  const earlier = view.calendar.filter((d) => d.day < view.date && (!current || Date.parse(`${d.day}T00:00:00Z`) >= from));
  return (
    <Frame>
      {online ? null : <Offline />}
      <div className="vk-two">
        <div className="vk-stack">
          {view.today === null ? (
            <Empty
              title={t(PD.noneToday)}
              body={t(PD.noneTodayBody)}
              headingLevel={2}
              action={
                <ScreenLink to="sheet" className="ln-btn ln-btn-pri">
                  {t(PD.toSheet)}
                </ScreenLink>
              }
            />
          ) : (
            <Today today={view.today} />
          )}
          {earlier.length === 0 ? null : <Earlier days={earlier} title={current ? t(PD.earlier) : fill(t(PD.inMonth), { month: said(`${month}-01`, { month: "long" }) })} />}
        </div>
        <div className="vk-stack">
          <Month view={view} month={month} setMonth={setMonth} loading={loading} last={month >= thisMonth} />
          <Streak view={view} />
        </div>
      </div>
    </Frame>
  );
}

/** Today's problem beside the leaf of a tear-off calendar. */
function Today({ today }: { readonly today: PotdDay }) {
  const { t } = useLearn();
  const { levelNames } = useShownConfig();
  const id = useId();
  return (
    <section className="vk-tint lpd-leaf ln-tone ln-t-red" aria-labelledby={id}>
      <p className="lpd-date">
        <span className="ln-sr">{said(today.day, { weekday: "long", day: "numeric", month: "long" })}</span>
        <span className="lpd-date-m" aria-hidden="true">
          {said(today.day, { month: "long" })}
        </span>
        <b aria-hidden="true">{Number(today.day.slice(8))}</b>
        <span aria-hidden="true">{said(today.day, { weekday: "long" })}</span>
      </p>
      <div>
        <h2 id={id}>{today.title}</h2>
        <div className="lpd-tags">
          <Level of={today.difficulty} name={levelNames[today.difficulty]} />
          {today.solvedThatDay ? (
            <span className="ln-badge ln-tone-tick">
              <Check aria-hidden="true" />
              {t(PD.solvedToday)}
            </span>
          ) : null}
          <PotdCountdown />
        </div>
        <ScreenLink to={problemPath(today.slug)} className={`ln-btn ln-btn-lg${today.solvedThatDay ? "" : " ln-btn-pri"}`}>
          {t(today.solvedThatDay ? PD.open : PD.solve)}
          <ArrowRight aria-hidden="true" />
        </ScreenLink>
      </div>
    </section>
  );
}

function Earlier({ days, title }: { readonly days: readonly PotdDay[]; readonly title: string }) {
  const { t } = useLearn();
  const { levelNames } = useShownConfig();
  const id = useId();
  return (
    <Box id={id} title={title} flush>
      <div className="lpd-rows">
        <table className="pk-rows" aria-labelledby={id}>
          <thead>
            <tr>
              <th scope="col" className="pk-c-st">
                <span className="ln-sr">{t(PD.colStatus)}</span>
              </th>
              <th scope="col">{t(PD.colProblem)}</th>
              <th scope="col" className="pk-c-topic">
                {t(PD.colDay)}
              </th>
              <th scope="col" className="pk-c-lvl pk-end">
                {t(PD.colLevel)}
              </th>
            </tr>
          </thead>
          <tbody>
            {days.map((d) => (
              <tr key={d.day}>
                <td className={d.solved ? "lpd-done" : undefined}>
                  {d.solved ? <Check aria-hidden="true" /> : <span aria-hidden="true">–</span>}
                  <span className="ln-sr">{t(d.solvedThatDay ? PD.dOk : d.solved ? PD.dLate : PD.notSolved)}</span>
                </td>
                <td>
                  <ScreenLink to={problemPath(d.slug)} className="pk-row-link">
                    {d.title}
                  </ScreenLink>
                </td>
                <td className="pk-c-topic">{said(d.day, { weekday: "long", day: "numeric", month: "short" })}</td>
                <td className="pk-end">
                  <Level of={d.difficulty} name={levelNames[d.difficulty]} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Box>
  );
}

function Month({ view, month, setMonth, loading, last }: { readonly view: PotdView; readonly month: string; readonly setMonth: (month: string) => void; readonly loading: boolean; readonly last: boolean }) {
  const { t } = useLearn();
  const id = useId();
  const byDay = new Map(view.calendar.map((d) => [d.day, d]));
  const off = new Set(view.daysOff);
  return (
    <section className="vk-box" aria-labelledby={id} aria-busy={loading}>
      <header className="vk-bh lpd-cal-h">
        <h2 className="ln-grow" id={id}>
          {said(`${month}-01`, { month: "long", year: "numeric" })}
        </h2>
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(PD.prevMonth)} title={t(PD.prevMonth)} onClick={() => setMonth(shiftMonth(month, -1))}>
          <ChevronLeft aria-hidden="true" />
        </button>
        <button type="button" className="ln-icon-btn ln-sm" aria-label={t(PD.nextMonth)} title={t(PD.nextMonth)} disabled={last} onClick={() => setMonth(shiftMonth(month, 1))}>
          <ChevronRight aria-hidden="true" />
        </button>
      </header>
      <div className="vk-bb">
        <table className="lpd-grid" aria-labelledby={id}>
          <thead>
            <tr>
              {WEEK.map((d) => (
                <th key={d} scope="col">
                  <span aria-hidden="true">{d[0]}</span>
                  <span className="ln-sr">{d}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {monthGrid(month).map((week, w) => (
              <tr key={w}>
                {week.map((day, i) => {
                  if (day === null) return <td key={`e${i}`} />;
                  const potd = byDay.get(day);
                  const kind = dayKind(day, view.date, potd, off);
                  const today = day === view.date;
                  const inner = (
                    <>
                      <span>{Number(day.slice(8))}</span>
                      {kind === "off" ? <Snowflake aria-hidden="true" /> : null}
                      <span className="ln-sr">
                        {potd === undefined ? "" : `${potd.title}, `}
                        {t(KIND_WORD[kind])}
                      </span>
                    </>
                  );
                  return (
                    <td key={day} className={`lpd-d lpd-${kind}${today ? " lpd-now" : ""}`} aria-current={today ? "date" : undefined}>
                      {potd === undefined ? (
                        <span className="lpd-cell">{inner}</span>
                      ) : (
                        <ScreenLink to={problemPath(potd.slug)} className="lpd-cell" title={potd.title}>
                          {inner}
                        </ScreenLink>
                      )}
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <ul className="lpd-legend" aria-label={t(PD.legend)}>
          {(["ok", "late", "miss", "off"] as const).map((k) => (
            <li key={k} className={`lpd-${k}`}>
              <i className="lpd-cell" aria-hidden="true">
                {k === "off" ? <Snowflake aria-hidden="true" /> : null}
              </i>
              {t(KIND_WORD[k])}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** The learner's streak and the month so far; signed out, the way to have one. */
function Streak({ view }: { readonly view: PotdView }) {
  const { t } = useLearn();
  const { signedIn } = useLearnData();
  const h = useHome().data;
  const id = useId();
  if (signedIn && h === undefined) return null;
  const onDay = view.calendar.filter((d) => d.solvedThatDay).length;
  const days = (n: number) => (n === 1 ? t(PD.oneDay) : fill(t(PD.days), { n }));
  return (
    <Box id={id} title={t(PD.mine)}>
      {h === undefined || !signedIn ? (
        <>
          <p className="lpd-quiet">{t(PD.signedOut)}</p>
          <ScreenLink to="signin?next=potd" className="ln-btn ln-btn-pri">
            {t(PD.signIn)}
          </ScreenLink>
        </>
      ) : (
        <dl className="lpd-stats">
          <div>
            <dt>{t(PD.streak)}</dt>
            <dd>
              <Flame aria-hidden="true" />
              {days(h.streak)}
            </dd>
            <dd className="lpd-more">{fill(t(PD.freezes), { n: h.freezesLeft })}</dd>
          </div>
          <div>
            <dt>{t(PD.best)}</dt>
            <dd>{days(h.longestStreak)}</dd>
          </div>
          <div>
            <dt>{t(PD.month)}</dt>
            <dd>
              {onDay} / {view.calendar.length}
            </dd>
            <dd className="lpd-more">{fill(t(PD.monthSolved), { n: onDay, total: view.calendar.length })}</dd>
          </div>
        </dl>
      )}
    </Box>
  );
}
