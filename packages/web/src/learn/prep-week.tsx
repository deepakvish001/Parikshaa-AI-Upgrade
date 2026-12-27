import { useEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { Seg, useMedia } from "@parikshaa/brand/kit";
import type { PlannerDashboard, PlannerTask } from "@parikshaa/core/browser";
import { Coffee } from "lucide-react";
import { Bar } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { daysFrom, plusDays, shortDay, Tick, weekDay } from "./planner-parts.tsx";
import { topicIcon, topicOf, topicTone, whyOf } from "./prep-look.tsx";
import { LevelOf, MoveButton, TaskActs, type TaskTools } from "./prep-task.tsx";
import { DAY_NAMES, KINDS } from "./prep-time.tsx";
import "./prep-week.css";

/**
 * A prep's board (docs/learn/mock-v7, prep.js `board`): every week as a short strip to go to; under it the chosen week
 * and the next, a column a day from Monday, each with its minutes and how much of it is done. A task still open is a card
 * on its topic's colour, to drag to another day or to send there with its last button; one that is done is a slim row.
 * Or four columns by status.
 */
const weekdayOf = (day: string): number => new Date(`${day}T00:00:00Z`).getUTCDay();
const mondayOf = (day: string): string => plusDays(day, -((weekdayOf(day) + 6) % 7));
const DRAG = "text/parikshaa-task";
/** Cards one status shows before the way to the sheet. */
const SHOWN = { open: 6, done: 14 } as const;

export function PrepBoard({
  plan,
  all,
  shown,
  now,
  by,
  onBy,
  tools,
  onDrop,
  toSheet,
}: {
  readonly plan: PlannerDashboard;
  readonly all: readonly PlannerTask[];
  readonly shown: readonly PlannerTask[];
  readonly now: string;
  readonly by: "days" | "status";
  readonly onBy: (by: "days" | "status") => void;
  readonly tools: TaskTools;
  readonly onDrop: (task: PlannerTask, day: string) => void;
  readonly toSheet: () => void;
}) {
  const seg = (
    <Seg
      label="Board by"
      value={by}
      onChange={onBy}
      items={[
        { id: "days", label: "Days" },
        { id: "status", label: "Status" },
      ]}
    />
  );
  const days = all.map((t) => t.day);
  const first = mondayOf(days.reduce((a, b) => (b < a ? b : a), days[0] ?? now));
  const last = days.reduce((a, b) => (b > a ? b : a), now);
  const count = Math.floor(daysFrom(first, last) / 7) + 1;
  const current = Math.min(count - 1, Math.max(0, Math.floor(daysFrom(first, now) / 7)));
  // Null: this week, whichever it is.
  const [chosen, setChosen] = useState<number | null>(null);
  const week = Math.min(count - 1, chosen ?? current);
  if (by === "status") return <ByStatus shown={shown} now={now} tools={tools} seg={seg} toSheet={toSheet} />;
  const from = plusDays(first, week * 7);
  const head = (n: number) => (n === current ? "This week" : n === current + 1 ? "Next week" : `Week ${n + 1}`);
  return (
    <div className="mb-board">
      <Weeks all={all} first={first} count={count} current={current} chosen={week} onChoose={setChosen} />
      {[week, week + 1]
        .filter((n) => n < count)
        .map((n, i) => {
          const monday = i === 0 ? from : plusDays(from, 7);
          return (
            <section key={n} aria-labelledby={`mb-week-${n}`}>
              <div className="mb-head">
                <h2 id={`mb-week-${n}`}>
                  {head(n)}{" "}
                  <small className="ln-dated">
                    {shortDay(monday)} to {shortDay(plusDays(monday, 6))}
                  </small>
                </h2>
                {i === 0 ? seg : null}
              </div>
              <Week plan={plan} monday={monday} all={all} shown={shown} now={now} tools={tools} onDrop={onDrop} />
            </section>
          );
        })}
    </div>
  );
}

function Weeks({ all, first, count, current, chosen, onChoose }: { readonly all: readonly PlannerTask[]; readonly first: string; readonly count: number; readonly current: number; readonly chosen: number; readonly onChoose: (week: number) => void }) {
  const strip = useRef<HTMLElement>(null);
  const weeks = useMemo(() => {
    const out = Array.from({ length: count }, () => ({ done: 0, of: 0 }));
    for (const t of all) {
      const at = out[Math.floor(daysFrom(first, t.day) / 7)];
      if (at === undefined) continue;
      at.of++;
      if (t.done) at.done++;
    }
    return out;
  }, [all, first, count]);
  // A long prep's strip runs past the edge: the chosen week is brought into it.
  useEffect(() => {
    const box = strip.current;
    const on = box?.children[chosen] as HTMLElement | undefined;
    if (box !== null && box !== undefined && on !== undefined) box.scrollLeft = on.offsetLeft - box.offsetLeft - (box.clientWidth - on.clientWidth) / 2;
  }, [chosen, count]);
  return (
    <nav className="mb-weeks" aria-label="Weeks of this prep" ref={strip} style={{ "--n": count } as CSSProperties}>
      {weeks.map((w, n) => {
        const monday = plusDays(first, n * 7);
        return (
          <button key={monday} type="button" aria-pressed={n === chosen} onClick={() => onChoose(n)}>
            <b>
              <span>Week {n + 1}</span>
              <span>
                {w.done}/{w.of}
              </span>
            </b>
            <Bar done={w.done} of={w.of} />
            <small className="ln-dated">{n === current ? "This week" : `${shortDay(monday)} to ${shortDay(plusDays(monday, 6))}`}</small>
          </button>
        );
      })}
    </nav>
  );
}

function Week({ plan, monday, all, shown, now, tools, onDrop }: { readonly plan: PlannerDashboard; readonly monday: string; readonly all: readonly PlannerTask[]; readonly shown: readonly PlannerTask[]; readonly now: string; readonly tools: TaskTools; readonly onDrop: (task: PlannerTask, day: string) => void }) {
  const box = useRef<HTMLOListElement>(null);
  // Where the days may run past the edge, the arrow keys can move along them.
  const narrow = useMedia("(max-width: 1300px)");
  const [over, setOver] = useState<string | null>(null);
  const days = Array.from({ length: 7 }, (_, i) => plusDays(monday, i));
  const at = days.indexOf(now);
  // On a narrow page the days run past the edge: today's is the first one seen.
  useEffect(() => {
    const el = box.current;
    const today = el?.children[at] as HTMLElement | undefined;
    if (el !== null && today !== undefined && el.scrollWidth > el.clientWidth) el.scrollLeft = today.offsetLeft - el.offsetLeft;
  }, [at]);
  const busy = days.map((day) => day === now || shown.some((t) => t.day === day));
  // A day with nothing on it is narrow, so the others have the room.
  const columns = busy.some(Boolean) ? busy.map((b) => (b ? "minmax(0, 1fr)" : "minmax(74px, 0.42fr)")).join(" ") : "repeat(7, minmax(0, 1fr))";
  return (
    <ol className="mb-days" ref={box} style={{ "--cols": columns } as CSSProperties} {...(narrow ? { tabIndex: 0 } : {})} aria-label={`Days from ${shortDay(monday)}`}>
      {days.map((day) => {
        const own = all.filter((t) => t.day === day);
        const mine = shown.filter((t) => t.day === day);
        const minutes = own.reduce((n, t) => n + t.estMinutes, 0);
        const off = offOn(plan, day);
        const takes = day >= now;
        return (
          <li
            key={day}
            className={`mb-day${day === now ? " mb-now" : day < now ? " mb-past" : ""}${off === null ? "" : " mb-off"}${over === day ? " mb-over" : ""}`}
            aria-current={day === now ? "date" : undefined}
            aria-label={weekDay(day)}
            onDragOver={(event) => {
              if (!takes || !event.dataTransfer.types.includes(DRAG)) return;
              event.preventDefault();
              event.dataTransfer.dropEffect = "move";
              if (over !== day) setOver(day);
            }}
            onDragLeave={(event) => {
              if (!(event.relatedTarget instanceof Node) || !event.currentTarget.contains(event.relatedTarget)) setOver(null);
            }}
            onDrop={(event) => {
              setOver(null);
              const task = all.find((t) => t.id === event.dataTransfer.getData(DRAG));
              if (!takes || task === undefined) return;
              event.preventDefault();
              onDrop(task, day);
            }}
          >
            <div className="mb-day-h">
              <p>
                <b className="ln-dated">{Number(day.slice(8))}</b>
                <span className="ln-grow ln-dated">{day === now ? "Today" : DAY_NAMES[weekdayOf(day)]!.slice(0, 3)}</span>
                {minutes === 0 ? null : <span className="ln-dated">{minutes} min</span>}
              </p>
              {own.length === 0 ? null : <Bar done={own.filter((t) => t.done).length} of={own.length} />}
            </div>
            {mine.length > 0 ? (
              <div className="mb-in">
                {mine.map((t) => (
                  <Card key={t.id} task={t} tools={tools} />
                ))}
              </div>
            ) : (
              <div className="mb-none">
                {off !== null ? (
                  <>
                    <off.icon aria-hidden="true" />
                    <b>{off.name}</b>
                  </>
                ) : own.length > 0 ? (
                  "Nothing matches"
                ) : (
                  <>
                    <Coffee aria-hidden="true" />
                    Free
                  </>
                )}
              </div>
            )}
          </li>
        );
      })}
    </ol>
  );
}

/** Why a day has a time of its own: a stretch the learner said, or a break. */
function offOn(plan: PlannerDashboard, day: string) {
  if (plan.onBreak !== null && plan.onBreak.from <= day && day <= plan.onBreak.to) return { name: "On a break", icon: KINDS.break.icon };
  const span = plan.spans.filter((s) => s.from <= day && day <= s.to).at(-1);
  return span === undefined || span.kind === "free" ? null : { name: span.reason === "" ? KINDS[span.kind].name : span.reason, icon: KINDS[span.kind].icon };
}

function Card({ task, tools }: { readonly task: PlannerTask; readonly tools: TaskTools }) {
  const [held, setHeld] = useState(false);
  const to = tools.address(task);
  const name = to === null ? <span className="mb-title">{task.title}</span> : <ScreenLink to={to} className="mb-title" draggable={false}>{task.title}</ScreenLink>;
  if (task.done) {
    return (
      <div className="mb-done">
        <Tick task={task} />
        {name}
      </div>
    );
  }
  const topic = topicOf(task);
  const Icon = topicIcon(topic);
  const why = whyOf(task);
  return (
    <article
      className={`mb-card ln-tone ln-t-${topicTone(topic)}${held ? " mb-held" : ""}`}
      draggable
      onDragStart={(event) => {
        event.dataTransfer.setData(DRAG, task.id);
        event.dataTransfer.effectAllowed = "move";
        setHeld(true);
      }}
      onDragEnd={() => setHeld(false)}
    >
      <p className="mb-topic">
        <Tick task={task} />
        <span className="ln-grow">{topic}</span>
        <Icon aria-hidden="true" />
      </p>
      {name}
      {why === null ? null : <p className="mb-why">{why}</p>}
      <p className="mb-about">
        <LevelOf task={task} />
        <span>{task.estMinutes} min</span>
      </p>
      <div className="mb-acts">
        <TaskActs task={task} tools={tools} />
        <span className="ln-grow" />
        <MoveButton task={task} tools={tools} />
      </div>
    </article>
  );
}

function ByStatus({ shown, now, tools, seg, toSheet }: { readonly shown: readonly PlannerTask[]; readonly now: string; readonly tools: TaskTools; readonly seg: ReactNode; readonly toSheet: () => void }) {
  const columns = [
    { id: "late", name: "Late", tasks: shown.filter((t) => t.day < now && !t.done) },
    { id: "today", name: "Today", tasks: shown.filter((t) => t.day === now) },
    { id: "next", name: "Coming up", tasks: shown.filter((t) => t.day > now && !t.done) },
    { id: "done", name: "Done", tasks: shown.filter((t) => t.done && t.day !== now).reverse() },
  ] as const;
  return (
    <section className="mb-board" aria-labelledby="mb-status">
      <div className="mb-head">
        <h2 id="mb-status">By status</h2>
        {seg}
      </div>
      <div className="mb-status">
        {columns.map((c) => {
          const most = c.id === "done" ? SHOWN.done : SHOWN.open;
          return (
            <section key={c.id} className={`mb-col mb-col-${c.id}`} aria-labelledby={`mb-col-${c.id}`}>
              <header>
                <h3 id={`mb-col-${c.id}`}>{c.name}</h3>
                <span>{c.tasks.length}</span>
              </header>
              <div>
                {c.tasks.length === 0 ? <p className="mb-empty">Nothing here.</p> : c.tasks.slice(0, most).map((t) => <Card key={t.id} task={t} tools={tools} />)}
                {c.tasks.length > most ? (
                  <button type="button" className="ln-btn ln-btn-sm" onClick={toSheet}>
                    All {c.tasks.length} in the sheet
                  </button>
                ) : null}
              </div>
            </section>
          );
        })}
      </div>
    </section>
  );
}
