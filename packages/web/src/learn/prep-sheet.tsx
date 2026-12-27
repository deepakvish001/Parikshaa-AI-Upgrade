import { useState } from "react";
import type { PlannerTask } from "@parikshaa/core/browser";
import { ChevronRight, Folder, FolderCheck, FolderOpen, Lightbulb, Search } from "lucide-react";
import { Bar, toneAt } from "./box.tsx";
import { ScreenLink } from "./context.tsx";
import { useSettings } from "./data.tsx";
import { duration, shortDay, Tick, plural } from "./planner-parts.tsx";
import { topicOf, whyOf } from "./prep-look.tsx";
import { LessonLink, LevelOf, MoveButton, TaskActs, type TaskTools } from "./prep-task.tsx";
import { editorialPath } from "./screens.ts";
import "./prep-sheet.css";

/**
 * A prep's sheet (docs/learn/mock-v7, sheet.js `pane`): its topics as folders in the prep's order, one open at a time,
 * each a table of its tasks; with a search or a filter on, every match under its topic.
 */
export const SHEET_COLUMNS = [
  { id: "number", name: "Number" },
  { id: "day", name: "Day" },
  { id: "time", name: "Time" },
  { id: "learn", name: "Lesson and editorial" },
  { id: "note", name: "Note, saved, move" },
] as const;
export type SheetColumn = (typeof SHEET_COLUMNS)[number]["id"];
const LEVELS = ["easy", "medium", "hard"] as const;
const CUT = 120;

interface Group {
  readonly name: string;
  readonly rows: readonly PlannerTask[];
}
function groupsOf(tasks: readonly PlannerTask[]): readonly Group[] {
  const by = new Map<string, PlannerTask[]>();
  for (const t of tasks) by.set(topicOf(t), [...(by.get(topicOf(t)) ?? []), t]);
  return [...by].map(([name, rows]) => ({ name, rows }));
}

export function PrepSheet({ all, shown, filtered, columns, tools, clear }: { readonly all: readonly PlannerTask[]; readonly shown: readonly PlannerTask[]; readonly filtered: boolean; readonly columns: readonly SheetColumn[]; readonly tools: TaskTools; readonly clear: () => void }) {
  const groups = groupsOf(all);
  // The folder open to begin with is the one work goes on in.
  const [open, setOpen] = useState<string | null>(() => groups.find((g) => g.rows.some((t) => !t.done))?.name ?? null);
  const [most, setMost] = useState(CUT);
  if (filtered) {
    const left = { n: most };
    return (
      <section className="ms-box" aria-labelledby="ms-found">
        <div className="ms-found">
          <Search aria-hidden="true" />
          <h2 id="ms-found">{plural(shown.length, "match", "matches")}</h2>
        </div>
        {shown.length === 0 ? (
          <div className="ms-none">
            <p>Nothing matches.</p>
            <button type="button" className="ln-btn ln-btn-sm" onClick={clear}>
              Clear the filters
            </button>
          </div>
        ) : (
          groupsOf(shown).map((g) => {
            const rows = g.rows.slice(0, Math.max(0, left.n));
            left.n -= rows.length;
            return rows.length === 0 ? null : (
              <div key={g.name}>
                <h3 className={`ms-sub ln-tone ln-t-${toneAt(groups.findIndex((x) => x.name === g.name))}`}>
                  <Folder aria-hidden="true" />
                  {g.name}
                </h3>
                <Table label={g.name} rows={rows} columns={columns} tools={tools} />
              </div>
            );
          })
        )}
        {shown.length > most ? (
          <div className="ms-more">
            <span className="ln-grow">
              {most} of {shown.length}
            </span>
            <button type="button" className="ln-btn ln-btn-sm" onClick={() => setMost(most + CUT)}>
              Show more
            </button>
          </div>
        ) : null}
      </section>
    );
  }
  return (
    <section className="ms-box" aria-label="Topics of this prep">
      {groups.map((g, i) => (
        <Topic key={g.name} group={g} tone={toneAt(i)} open={open === g.name} onOpen={() => setOpen(open === g.name ? null : g.name)} columns={columns} tools={tools} />
      ))}
    </section>
  );
}

function Topic({ group: { name, rows }, tone, open, onOpen, columns, tools }: { readonly group: Group; readonly tone: string; readonly open: boolean; readonly onOpen: () => void; readonly columns: readonly SheetColumn[]; readonly tools: TaskTools }) {
  const { levelNames } = useSettings();
  const done = rows.filter((t) => t.done).length;
  const Icon = done === rows.length ? FolderCheck : open ? FolderOpen : Folder;
  return (
    <div className={`ms-topic ln-tone ln-t-${tone}`}>
      <div className="ms-topic-h">
        <h2>
          <button type="button" aria-expanded={open} onClick={onOpen}>
            <ChevronRight className="ms-turn" aria-hidden="true" />
            <Icon aria-hidden="true" />
            <span>{name}</span>
          </button>
        </h2>
        <span className="ms-levels">
          {LEVELS.map((level) => {
            const of = rows.filter((t) => t.difficulty === level);
            return of.length === 0 ? null : (
              <span key={level} className={`mp-lv mp-lv-${level}`}>
                {levelNames[level]}{" "}
                <small>
                  {of.filter((t) => t.done).length}/{of.length}
                </small>
              </span>
            );
          })}
        </span>
        <Bar done={done} of={rows.length} className="ms-bar" />
        <span className="ms-count">
          {done} of {rows.length}
        </span>
      </div>
      {open ? <Table label={name} rows={rows} columns={columns} tools={tools} /> : null}
    </div>
  );
}

function Table({ label, rows, columns, tools }: { readonly label: string; readonly rows: readonly PlannerTask[]; readonly columns: readonly SheetColumn[]; readonly tools: TaskTools }) {
  const has = (id: SheetColumn) => columns.includes(id);
  return (
    <div className="ms-scroll">
      <table className="ms-table" aria-label={label}>
        <thead>
          <tr>
            <th className="ms-c-tick">
              <span className="ln-sr">Done</span>
            </th>
            {has("number") ? <th className="ms-c-n ms-wide">#</th> : null}
            <th>Task</th>
            <th className="ms-c-level">Level</th>
            {has("day") ? <th className="ms-c-day ms-wide">Day</th> : null}
            {has("time") ? <th className="ms-c-time ms-wide">Time</th> : null}
            {has("learn") ? <th className="ms-c-learn ms-wide">Learn</th> : null}
            {has("note") ? (
              <th className="ms-c-acts">
                <span className="ln-sr">Note, saved, move</span>
              </th>
            ) : null}
          </tr>
        </thead>
        <tbody>
          {rows.map((t, i) => {
            const to = tools.address(t);
            const why = whyOf(t);
            const lesson = tools.lesson(t);
            return (
              <tr key={t.id} className={t.done ? "ms-is-done" : undefined}>
                <td className="ms-c-tick">
                  <Tick task={t} />
                </td>
                {has("number") ? <td className="ms-c-n ms-wide">{i + 1}</td> : null}
                <th scope="row">
                  {to === null ? <span>{t.title}</span> : <ScreenLink to={to}>{t.title}</ScreenLink>}
                  {why === null ? null : <small>{why}</small>}
                </th>
                <td className="ms-c-level">
                  <LevelOf task={t} />
                </td>
                {has("day") ? <td className="ms-c-day ms-wide ln-dated">{shortDay(t.day)}</td> : null}
                {has("time") ? <td className="ms-c-time ms-wide">{t.done && t.spentSeconds >= 60 ? `${duration(Math.round(t.spentSeconds / 60))} spent` : `${t.estMinutes} min`}</td> : null}
                {has("learn") ? (
                  <td className="ms-c-learn ms-wide">
                    <span>
                      {lesson === null ? null : <LessonLink to={lesson} title={t.title} />}
                      {t.link?.kind === "problem" && !t.quiz ? (
                        <ScreenLink to={editorialPath(t.link.slug)} className="mp-act mp-act-editorial" label={`Editorial of ${t.title}`} title="Editorial">
                          <Lightbulb aria-hidden="true" />
                        </ScreenLink>
                      ) : null}
                    </span>
                  </td>
                ) : null}
                {has("note") ? (
                  <td className="ms-c-acts">
                    <span>
                      <TaskActs task={t} tools={tools} bare />
                      {t.done ? null : <MoveButton task={t} tools={tools} />}
                    </span>
                  </td>
                ) : null}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
