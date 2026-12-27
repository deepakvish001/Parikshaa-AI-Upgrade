import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { Seg } from "@parikshaa/brand/kit";
import type { PlannerDashboard, PlannerTask } from "@parikshaa/core/browser";
import { CalendarDays, Check, ChevronDown, Columns3, Flag, History, Plus, Search, Shuffle, SlidersHorizontal, SquareKanban, Star, Table2, X } from "lucide-react";
import { PlannerApi, usePlanTasks, type PlanTasks } from "./api-planner.ts";
import { ScreenLink, useLearn } from "./context.tsx";
import { Failed, Loading, useLearnData, useLists, useNotes, useSettings } from "./data.tsx";
import { art } from "./page-head.tsx";
import { AddTask, daysFrom, Pause, plural, plusDays, saidBy, useRefresh, useTaskAddress, weekDay } from "./planner-parts.tsx";
import { AdjustDialog, BreakDialog, HistoryDialog, MoveDialog, NoteDialog } from "./prep-dialogs.tsx";
import { prepLook, topicOf } from "./prep-look.tsx";
import type { TaskTools } from "./prep-task.tsx";
import { PrepBoard } from "./prep-week.tsx";
import { PrepSheet, SHEET_COLUMNS, type SheetColumn } from "./prep-sheet.tsx";
import { PrepSwitch, useNewPrep } from "./prep-switch.tsx";
import "./prep-page.css";

/**
 * My Prep (docs/learn/mock-v7, `#prep`): the open prep's name with the others behind it, how much is done and whether it
 * is on track; one row of search, filters, Adjust and History over two views of the same tasks, kept as the learner left
 * them: a board, week by week, where a task is dragged to another day or sent there from its button, and a sheet by topic.
 */

export interface Filters {
  readonly q: string;
  readonly status: "" | "open" | "done";
  readonly level: "" | "easy" | "medium" | "hard";
  readonly saved: boolean;
}
const NONE: Filters = { q: "", status: "", level: "", saved: false };
export const anyFilter = (f: Filters): boolean => f.q.trim() !== "" || f.status !== "" || f.level !== "" || f.saved;

/** What the learner chose of the page, on this device. */
interface Kept {
  readonly view: "board" | "sheet";
  readonly by: "days" | "status";
  readonly columns: readonly SheetColumn[];
}
const KEEP = "parikshaa.learn.prep";
const USUAL: Kept = { view: "board", by: "days", columns: ["day", "time", "learn", "note"] };
function readKept(): Kept {
  try {
    const kept = JSON.parse(localStorage.getItem(KEEP) ?? "null") as Partial<Kept> | null;
    return {
      view: kept?.view === "sheet" ? "sheet" : "board",
      by: kept?.by === "status" ? "status" : "days",
      columns: Array.isArray(kept?.columns) ? SHEET_COLUMNS.map((c) => c.id).filter((id) => kept.columns!.includes(id)) : USUAL.columns,
    };
  } catch {
    return USUAL;
  }
}

const BOOKMARKS = "Bookmarks";
type Open = { readonly what: "off" | "time" | "history" | "break" } | { readonly what: "move" | "note"; readonly task: PlannerTask } | null;

export function PrepPage({ plan }: { readonly plan: PlannerDashboard }) {
  const { site, go, notify } = useLearn();
  const { client } = useLearnData();
  const queryClient = useQueryClient();
  const refresh = useRefresh();
  const address = useTaskAddress();
  const { levelNames } = useSettings();
  const newPrep = useNewPrep();
  const list = usePlanTasks(plan.id);
  const notes = useNotes();
  const lists = useLists();
  const [kept, setKept] = useState(readKept);
  const [filters, setFilters] = useState(NONE);
  const [open, setOpen] = useState<Open>(null);
  const [said, setSaid] = useState<{ readonly text: string; readonly n: number } | null>(null);
  const say = useCallback((text: string) => setSaid((was) => ({ text, n: (was?.n ?? 0) + 1 })), []);
  useEffect(() => {
    if (said === null) return;
    const timer = setTimeout(() => setSaid(null), 5000);
    return () => clearTimeout(timer);
  }, [said]);
  const keep = (part: Partial<Kept>) => {
    const next = { ...kept, ...part };
    setKept(next);
    try {
      localStorage.setItem(KEEP, JSON.stringify(next));
    } catch {
      // A browser that keeps nothing: the choice lasts until the page goes.
    }
  };

  const tasks = list.data?.tasks ?? NO_TASKS;
  const notedOnes = useMemo(() => new Set((notes.data ?? []).filter((n) => n.body.trim() !== "").map((n) => `${n.kind}:${n.ref}`)), [notes.data]);
  const savedOnes = useMemo(() => new Set((lists.data ?? []).find((l) => l.name === BOOKMARKS)?.problems.map((p) => p.slug)), [lists.data]);
  const lessons = useMemo(() => {
    const first = new Map<string, string>();
    for (const t of tasks) if (t.link?.kind === "lesson" && t.topic !== "" && !first.has(t.topic)) first.set(t.topic, t.link.slug);
    return first;
  }, [tasks]);
  const isSaved = (t: PlannerTask) => t.link?.kind === "problem" && savedOnes.has(t.link.slug);

  const save = useMutation({
    mutationFn: ({ slug, on }: { readonly slug: string; readonly on: boolean }) => (on ? client.saveTo(BOOKMARKS, slug) : client.removeFrom(BOOKMARKS, slug)),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ["practice", site, "lists"] }),
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });
  // A moved card is on its new day at once; the server's own answer follows.
  const move = useMutation({
    mutationFn: ({ task, day }: { readonly task: PlannerTask; readonly day: string }) => new PlannerApi(client).moveTask(task.id, day),
    onMutate: ({ task, day }) => {
      queryClient.setQueriesData<PlanTasks>({ queryKey: ["practice", site, "planner", "tasks", plan.id] }, (was) =>
        was === undefined ? was : { ...was, tasks: [...was.tasks.filter((t) => t.id !== task.id), { ...task, day }].sort((a, b) => a.day.localeCompare(b.day)) },
      );
    },
    onSuccess: (_, { day }) => say(`Moved to ${weekDay(day)}`),
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
    onSettled: refresh,
  });
  const resume = useMutation({
    mutationFn: () => new PlannerApi(client).endBreak(),
    onSuccess: async () => {
      await refresh();
      say("Welcome back. Your prep goes on from today.");
    },
    onError: (error) => notify({ tone: "error", text: saidBy(error) }),
  });

  const now = plan.today.day;
  const tools: TaskTools = {
    address,
    lesson: (t) => (t.link?.kind === "problem" && lessons.has(t.topic) ? `lessons/${lessons.get(t.topic)!}` : null),
    noted: (t) => t.link !== null && notedOnes.has(`${t.link.kind}:${t.link.slug}`),
    saved: isSaved,
    onSave: (t) => t.link !== null && save.mutate({ slug: t.link.slug, on: !isSaved(t) }),
    onNote: (task) => setOpen({ what: "note", task }),
    onMove: (task) => setOpen({ what: "move", task }),
  };
  const moveTo = (task: PlannerTask, day: string) => {
    setOpen(null);
    if (day !== task.day) move.mutate({ task, day });
  };
  const words = filters.q.trim().toLowerCase();
  const shown = tasks.filter(
    (t) =>
      (words === "" || t.title.toLowerCase().includes(words) || topicOf(t).toLowerCase().includes(words)) &&
      (filters.status === "" || (filters.status === "done") === t.done) &&
      (filters.level === "" || t.difficulty === filters.level) &&
      (!filters.saved || isSaved(t)),
  );
  const canAdjust = !plan.finished && plan.onBreak === null;
  const savedCount = tasks.filter(isSaved).length;
  const set = (part: Partial<Filters>) => setFilters({ ...filters, ...part });
  const random = () => {
    const from = shown.filter((t) => !t.done && address(t) !== null);
    const one = from[Math.floor(Math.random() * from.length)];
    if (one === undefined) say("Nothing here is left to do.");
    else go(address(one)!);
  };

  return (
    <>
      <PrepHead plan={plan} tasks={tasks} view={kept.view} onView={(view) => keep({ view })} newPrep={newPrep} />

      {plan.onBreak !== null ? (
        <section className="mp-note" aria-labelledby="mp-break">
          <Pause aria-hidden="true" />
          <div className="ln-grow">
            <h2 id="mp-break">You are on a break until {weekDay(plan.onBreak.to)}</h2>
            <p>Nothing is due. Your prep goes on from {weekDay(plusDays(plan.onBreak.to, 1))}.</p>
          </div>
          <button type="button" className="ln-btn" disabled={resume.isPending} onClick={() => resume.mutate()}>
            Resume now
          </button>
        </section>
      ) : plan.missedTotal > 0 ? (
        <section className="mp-note mp-late" aria-labelledby="mp-late">
          <Flag aria-hidden="true" />
          <div className="ln-grow">
            <h2 id="mp-late">{plan.missedTotal === 1 ? "One task was missed" : `${plan.missedTotal} tasks were missed`}</h2>
            <p>Move them into the days ahead, or take a few days off and come back to them.</p>
          </div>
          <button type="button" className="ln-btn ln-btn-pri" aria-haspopup="dialog" onClick={() => setOpen({ what: "time" })}>
            Move them ahead
          </button>
          {plan.breaks.on && plan.breaks.left > 0 ? (
            <button type="button" className="ln-btn" aria-haspopup="dialog" onClick={() => setOpen({ what: "break" })}>
              Take a break
            </button>
          ) : null}
        </section>
      ) : null}

      <div className="mp-tools">
        <label className="mp-search">
          <Search aria-hidden="true" />
          <span className="ln-sr">Search this prep</span>
          <input type="search" value={filters.q} placeholder={`Search ${plural(tasks.length, "task")}`} autoComplete="off" onChange={(e) => set({ q: e.target.value })} />
        </label>
        <Select label="Status" value={filters.status} onChange={(status) => set({ status })} options={[["", "Any status"], ["open", "Not done"], ["done", "Done"]]} />
        <Select label="Level" value={filters.level} onChange={(level) => set({ level })} options={[["", "Any level"], ["easy", levelNames.easy], ["medium", levelNames.medium], ["hard", levelNames.hard]]} />
        <button type="button" className="ln-btn mp-star" aria-pressed={filters.saved} onClick={() => set({ saved: !filters.saved })}>
          <Star aria-hidden="true" />
          Saved <span>{savedCount}</span>
        </button>
        <button type="button" className="ln-btn" onClick={random}>
          <Shuffle aria-hidden="true" />
          Random
        </button>
        {kept.view === "sheet" ? <Columns value={kept.columns} onChange={(columns) => keep({ columns })} /> : null}
        {canAdjust ? (
          <button type="button" className="ln-btn" aria-haspopup="dialog" onClick={() => setOpen({ what: "off" })}>
            <SlidersHorizontal aria-hidden="true" />
            Adjust
          </button>
        ) : null}
        <button type="button" className="ln-btn" aria-haspopup="dialog" onClick={() => setOpen({ what: "history" })}>
          <History aria-hidden="true" />
          History
        </button>
        {anyFilter(filters) ? (
          <button type="button" className="ln-btn" onClick={() => setFilters(NONE)}>
            <X aria-hidden="true" />
            Clear
          </button>
        ) : null}
      </div>

      {list.isPending ? (
        <Loading shape="cards" />
      ) : list.isError ? (
        <Failed error={list.error} onRetry={() => void list.refetch()} retrying={list.isFetching} headingLevel={2} />
      ) : kept.view === "board" ? (
        <PrepBoard plan={plan} all={tasks} shown={shown} now={now} by={kept.by} onBy={(by) => keep({ by })} tools={tools} onDrop={moveTo} toSheet={() => keep({ view: "sheet" })} />
      ) : (
        <PrepSheet all={tasks} shown={shown} filtered={anyFilter(filters)} columns={kept.columns} tools={tools} clear={() => setFilters(NONE)} />
      )}

      <div className="mp-end">
        {plan.finished ? null : <AddTask />}
        <ScreenLink to="plan/sprints" className="ln-btn ln-btn-ghost">
          Sprints and their quizzes
        </ScreenLink>
      </div>

      {open === null ? null : open.what === "off" || open.what === "time" ? (
        <AdjustDialog plan={plan} first={open.what} onClose={() => setOpen(null)} onDone={say} />
      ) : open.what === "history" ? (
        <HistoryDialog plan={plan} canAdjust={canAdjust} onClose={() => setOpen(null)} onAdjust={() => setOpen({ what: "off" })} onDone={say} />
      ) : open.what === "break" ? (
        <BreakDialog plan={plan} onClose={() => setOpen(null)} onDone={say} />
      ) : open.what === "move" ? (
        <MoveDialog task={open.task} minutesOn={(day) => tasks.reduce((n, t) => (t.day === day ? n + t.estMinutes : n), 0)} onMove={(day) => moveTo(open.task, day)} onClose={() => setOpen(null)} />
      ) : open.what === "note" ? (
        <NoteDialog task={open.task} onClose={() => setOpen(null)} onDone={say} />
      ) : null}
      <p className={said === null ? "mp-said" : "mp-said mp-on"} role="status">
        {said === null ? null : <span key={said.n}>{said.text}</span>}
      </p>
    </>
  );
}
const NO_TASKS: readonly PlannerTask[] = [];

// --- the head --------------------------------------------------------------------------------------------

const LEVELS = ["easy", "medium", "hard"] as const;

function PrepHead({ plan, tasks, view, onView, newPrep }: { readonly plan: PlannerDashboard; readonly tasks: readonly PlannerTask[]; readonly view: Kept["view"]; readonly onView: (view: Kept["view"]) => void; readonly newPrep: string }) {
  const { levelNames } = useSettings();
  const left = daysFrom(plan.today.day, plan.deadline);
  const late = plan.finishOn > plan.deadline ? daysFrom(plan.deadline, plan.finishOn) : 0;
  const { picture, tone } = prepLook(plan.name);
  const count = (of: (t: PlannerTask) => boolean) => ({ of: tasks.filter(of).length, done: tasks.filter((t) => t.done && of(t)).length });
  const parts = [
    { id: "lesson", name: "Lessons", ...count((t) => t.kind === "learn") },
    ...LEVELS.map((level) => ({ id: level, name: levelNames[level], ...count((t) => t.difficulty === level) })),
    { id: "other", name: "Other", ...count((t) => t.kind !== "learn" && t.difficulty === null) },
  ].filter((p) => p.of > 0);
  return (
    <section className={`mp-head ln-tone ln-t-${tone}`} aria-label="This prep">
      <img src={art(picture)} alt="" width="62" height="62" />
      <div className="mp-name">
        <PrepSwitch name={plan.name} />
        <p>
          <span className="vk-tag ln-tone ln-t-blue">
            <CalendarDays aria-hidden="true" />
            <span className="ln-dated">{left < 0 ? `${plural(-left, "day")} past your date` : `${plural(left, "day")} left`}</span>
          </span>
          {plan.finished ? (
            <span className="vk-tag mp-good">
              <Check aria-hidden="true" />
              Finished
            </span>
          ) : (
            <>
              {plan.missedTotal > 0 ? <span className="vk-tag mp-bad">{plan.missedTotal} late</span> : null}
              {late > 0 ? <span className="vk-tag mp-bad">Ends {plural(late, "day")} after your date</span> : null}
              {plan.onTrack ? (
                <span className="vk-tag mp-good">
                  <Check aria-hidden="true" />
                  On track
                </span>
              ) : null}
            </>
          )}
        </p>
      </div>
      <div className="mp-done">
        <p>
          <b>
            {plan.overall.done} of {plan.overall.total} done
          </b>
          <span className="mp-levels">
            {parts
              .filter((p) => p.id !== "other")
              .map((p) => (
                <span key={p.id} className={`mp-lv mp-lv-${p.id}`}>
                  {p.name}{" "}
                  <small>
                    {p.done}/{p.of}
                  </small>
                </span>
              ))}
          </span>
        </p>
        <span className="mp-bar" role="progressbar" aria-label="Prep done" aria-valuemin={0} aria-valuemax={100} aria-valuenow={plan.overall.percent} aria-valuetext={`${plan.overall.percent}%, ${plan.overall.done} of ${plan.overall.total} tasks`}>
          {parts.map((p) => (
            <span key={p.id} className={`mp-lv-${p.id}`} style={{ flexGrow: p.of }}>
              <i style={{ width: `${(p.done / p.of) * 100}%` }} />
            </span>
          ))}
        </span>
      </div>
      <div className="mp-views">
        <Seg
          label="View"
          value={view}
          onChange={onView}
          items={[
            { id: "board", label: "Board", icon: <SquareKanban aria-hidden="true" /> },
            { id: "sheet", label: "Sheet", icon: <Table2 aria-hidden="true" /> },
          ]}
        />
        <ScreenLink to={newPrep} className="ln-btn">
          <Plus aria-hidden="true" />
          New prep
        </ScreenLink>
      </div>
    </section>
  );
}

// --- the row of tools ------------------------------------------------------------------------------------

function Select<T extends string>({ label, value, options, onChange }: { readonly label: string; readonly value: T; readonly options: readonly (readonly [T, string])[]; readonly onChange: (value: T) => void }) {
  return (
    <span className="mp-select">
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value as T)}>
        {options.map(([id, name]) => (
          <option key={id} value={id}>
            {name}
          </option>
        ))}
      </select>
      <ChevronDown aria-hidden="true" />
    </span>
  );
}

function Columns({ value, onChange }: { readonly value: readonly SheetColumn[]; readonly onChange: (columns: readonly SheetColumn[]) => void }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (event: PointerEvent) => {
      if (!(event.target instanceof Node) || box.current?.contains(event.target) !== true) setOpen(false);
    };
    document.addEventListener("pointerdown", away);
    return () => document.removeEventListener("pointerdown", away);
  }, [open]);
  return (
    <div
      className="mp-columns"
      ref={box}
      onKeyDown={(event) => {
        if (event.key !== "Escape" || !open) return;
        setOpen(false);
        button.current?.focus();
      }}
    >
      <button type="button" ref={button} className="ln-btn" aria-expanded={open} onClick={() => setOpen(!open)}>
        <Columns3 aria-hidden="true" />
        Columns
      </button>
      {open ? (
        <div role="group" aria-label="Columns">
          {SHEET_COLUMNS.map((c) => (
            <label key={c.id}>
              <input type="checkbox" checked={value.includes(c.id)} onChange={(e) => onChange(SHEET_COLUMNS.map((x) => x.id).filter((id) => (id === c.id ? e.target.checked : value.includes(id))))} />
              {c.name}
            </label>
          ))}
        </div>
      ) : null}
    </div>
  );
}
