import { useId, useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { Dialog } from "@parikshaa/brand/ui";
import type { PlannerDashboard, PlannerTask, PlanHistoryEntry, SpanKind } from "@parikshaa/core/browser";
import { CircleAlert, Clock, Flag, Shuffle, SlidersHorizontal, Undo2, X } from "lucide-react";
import { PlannerApi, usePlanHistory, type AdjustInput, type PlanChangeView } from "./api-planner.ts";
import { Failed, Loading, useDebounced, useLearnData, useLearnQuery } from "./data.tsx";
import { plural, plusDays, saidBy, shortDay, today, useRefresh, weekDay } from "./planner-parts.tsx";
import { byParts, hours, KINDS, spanWord, Stepper, WeekTimes, weekWord, type Days } from "./prep-time.tsx";
import "./prep-dialogs.css";

/** What changes a prep, each in a dialog (docs/learn/mock-v7, prep.js `Adjust`, `askMove`, `hist`): adjust it with the outcome shown first, move one task, its history with the way back, its name, a note, a break, and deleting it. */

/** A dialog's frame: its name on a strip with the way out, what is in it, and its buttons. */
export function PrepDialog({ title, sub, onClose, foot, children, wide = false }: { readonly title: string; readonly sub?: ReactNode; readonly onClose: () => void; readonly foot?: ReactNode; readonly children: ReactNode; readonly wide?: boolean }) {
  return (
    <Dialog label={title} onClose={onClose} className={wide ? "mx-box mx-wide" : "mx-box"}>
      <div className="mx-head">
        <div className="ln-grow">
          <h2>{title}</h2>
          {sub === undefined ? null : <p>{sub}</p>}
        </div>
        <button type="button" className="ln-icon-btn" aria-label="Close" onClick={onClose}>
          <X aria-hidden="true" />
        </button>
      </div>
      {children}
      {foot === undefined ? null : <div className="mx-foot">{foot}</div>}
    </Dialog>
  );
}

// --- adjust --------------------------------------------------------------------------------------------

type Kind = SpanKind | "time";
const CHOICES: readonly Kind[] = ["off", "exam", "free", "time"];
const USUAL: Readonly<Record<SpanKind, number>> = { off: 0, exam: 15, free: 120 };
const REASON: Readonly<Record<SpanKind, string>> = { off: "Going home for Holi", exam: "Semester exams", free: "College is closed" };

export function AdjustDialog({ plan, first = "off", onClose, onDone }: { readonly plan: PlannerDashboard; readonly first?: Kind; readonly onClose: () => void; readonly onDone: (said: string) => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const now = today();
  const [kind, setKind] = useState<Kind>(first);
  const [from, setFrom] = useState(plusDays(now, 3));
  const [to, setTo] = useState(plusDays(now, 5));
  const [minutes, setMinutes] = useState(first === "time" ? 0 : USUAL[first]);
  const [reason, setReason] = useState("");
  const [week, setWeek] = useState<Days>(plan.dayMinutes);
  const [each, setEach] = useState(!byParts(plan.dayMinutes));
  const [fit, setFit] = useState<"move" | "keep">("move");
  const input: AdjustInput = kind === "time" ? { plan: plan.id, dayMinutes: week, fit } : { plan: plan.id, span: { from, to, minutes, kind, reason: reason.trim() }, fit };
  const wrong = kind === "time" ? (week.some((m) => m > 0) ? null : "Give at least one day some time.") : from === "" || to === "" ? "Choose the first and the last of these days." : null;
  const settled = useDebounced(JSON.stringify({ ...input, reason: "" }), 350);
  const asked = JSON.parse(settled) as AdjustInput & { reason?: string };
  delete asked.reason;
  const look = useLearnQuery(["planner", "adjust", settled], (c) => new PlannerApi(c).adjust(asked, true), { enabled: wrong === null, keepAt: 2 });
  const save = useMutation({
    mutationFn: () => new PlannerApi(client).adjust(input, false),
    onSuccess: async (change) => {
      await refresh();
      onClose();
      onDone(`Your prep is updated. ${plural(change.shifted, "task")} moved.${change.added === 0 ? "" : ` ${fromCompanies(change.added)} joined it.`}`);
    },
  });
  const pick = (next: Kind) => {
    setKind(next);
    if (next !== "time") setMinutes(USUAL[next]);
  };
  const failed = wrong ?? (save.isError ? saidBy(save.error) : look.isError ? saidBy(look.error) : null);
  const fits = [
    ["move", "Move my last day", "Same time each day"],
    ["keep", "Keep my last day", "A little more each day"],
  ] as const;
  return (
    <PrepDialog
      title="Adjust my prep"
      wide
      onClose={onClose}
      foot={
        <>
          <span className="ln-grow">What you finished stays where it is.</span>
          <button type="button" className="ln-btn" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={wrong !== null || look.isError || save.isPending} onClick={() => save.mutate()}>
            Update my prep
          </button>
        </>
      }
    >
      <div className="mx-body">
        <div className="mx-kinds" role="group" aria-label="What changed">
          {CHOICES.map((k) => {
            const { icon: Icon, name, line, tone } = KINDS[k];
            return (
              <button key={k} type="button" className={`ln-tone ln-t-${tone}`} aria-pressed={kind === k} onClick={() => pick(k)}>
                <Icon aria-hidden="true" />
                <b>{name}</b>
                <small>{line}</small>
              </button>
            );
          })}
        </div>
        {kind === "time" ? (
          <div className="mx-part">
            <WeekTimes value={week} onChange={setWeek} each={each} onEach={setEach} />
          </div>
        ) : (
          <div className="mx-part">
            <div className="mx-two">
              <label className="mx-field">
                From
                <input
                  className="ln-input"
                  type="date"
                  min={now}
                  value={from}
                  onChange={(e) => {
                    setFrom(e.target.value);
                    if (e.target.value > to) setTo(e.target.value);
                  }}
                />
              </label>
              <label className="mx-field">
                To
                <input className="ln-input" type="date" min={from === "" ? now : from} value={to} onChange={(e) => setTo(e.target.value)} />
              </label>
            </div>
            <Stepper label="Time on each of these days" value={minutes} onChange={setMinutes} />
            <label className="mx-field">
              Reason, if you like
              <input className="ln-input" type="text" maxLength={40} value={reason} placeholder={REASON[kind]} onChange={(e) => setReason(e.target.value)} />
            </label>
          </div>
        )}
        <div className="mx-kinds mx-fit" role="group" aria-label="How should the prep fit">
          {fits.map(([id, name, line]) => (
            <button key={id} type="button" aria-pressed={fit === id} onClick={() => setFit(id)}>
              <b>{name}</b>
              <small>{line}</small>
            </button>
          ))}
        </div>
        <div aria-live="polite" aria-busy={look.isFetching}>
          {failed !== null ? (
            <p className="mx-wrong">
              <CircleAlert aria-hidden="true" />
              {failed}
            </p>
          ) : look.data === undefined ? (
            <p className="mx-out mx-wait">Working out the new days…</p>
          ) : (
            <Outcome change={look.data} />
          )}
        </div>
      </div>
    </PrepDialog>
  );
}

const fromCompanies = (n: number): string => `${plural(n, "problem")} asked at your target companies`;

function Outcome({ change }: { readonly change: PlanChangeView }) {
  return (
    <ul className="mx-out">
      <li>
        <Shuffle aria-hidden="true" />
        <span>
          <b>{plural(change.shifted, "task")}</b> {change.shifted === 1 ? "moves" : "move"} to a new day
        </span>
      </li>
      <li>
        <Flag aria-hidden="true" />
        <span>
          {change.finishOn === change.was ? "Your last day stays " : `Your last day: ${shortDay(change.was)} to `}
          <b>{shortDay(change.finishOn)}</b>
        </span>
      </li>
      {change.moreMinutes <= 0 ? null : (
        <li>
          <Clock aria-hidden="true" />
          <span>
            About <b>{change.moreMinutes} min more</b> on each practice day
          </span>
        </li>
      )}
      {change.added === 0 ? null : <li>It takes in {fromCompanies(change.added)}, in its last part.</li>}
    </ul>
  );
}

// --- the history ---------------------------------------------------------------------------------------

function lineOf(c: PlanHistoryEntry): string | null {
  if (c.task !== null) return `${c.task.title}, to ${weekDay(c.task.day)}`;
  if (c.span !== null) return c.kind === "break" ? spanWord(c.span) : `${spanWord(c.span)}, ${c.span.minutes === 0 ? "no practice" : `${hours(c.span.minutes)} a day`}`;
  return c.dayMinutes === null ? null : weekWord(c.dayMinutes).replace(/^./, (x) => x.toUpperCase());
}

export function HistoryDialog({ plan, canAdjust, onClose, onAdjust, onDone }: { readonly plan: PlannerDashboard; readonly canAdjust: boolean; readonly onClose: () => void; readonly onAdjust: () => void; readonly onDone: (said: string) => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const history = usePlanHistory(plan.id);
  const undo = useMutation({
    mutationFn: (change: string) => new PlannerApi(client).undo(change),
    onSuccess: async () => {
      await refresh();
      onClose();
      onDone("That change is undone.");
    },
  });
  return (
    <PrepDialog
      title="History"
      sub="Every change to this prep"
      onClose={onClose}
      foot={
        canAdjust ? (
          <button type="button" className="ln-btn ln-btn-pri mx-end" onClick={onAdjust}>
            <SlidersHorizontal aria-hidden="true" />
            Adjust again
          </button>
        ) : undefined
      }
    >
      {history.isPending ? (
        <Loading />
      ) : history.isError ? (
        <Failed error={history.error} onRetry={() => void history.refetch()} retrying={history.isFetching} headingLevel={3} />
      ) : (
        <ol className="mx-history">
          {history.data.map((c) => (
            <Entry key={c.id} kind={c.kind} name={c.span !== null && c.span.reason !== "" ? c.span.reason : undefined} on={c.on} line={lineOf(c)}>
              <p className="mx-faint">
                {plural(c.moved, "task")} moved, last day {c.lastDay === c.lastDayWas ? "stayed " : ""}
                {shortDay(c.lastDay)}
              </p>
              {c.undo ? (
                <button type="button" className="ln-btn ln-btn-sm" disabled={undo.isPending} onClick={() => undo.mutate(c.id)}>
                  <Undo2 aria-hidden="true" />
                  Undo this change
                </button>
              ) : null}
              {c.undo && undo.isError ? (
                <p role="alert" className="mx-wrong">
                  {saidBy(undo.error)}
                </p>
              ) : null}
            </Entry>
          ))}
          <Entry kind="made" on={plan.startedOn} line={`${plural(plan.overall.total, "task")}, for ${shortDay(plan.deadline)}`} />
        </ol>
      )}
    </PrepDialog>
  );
}

function Entry({ kind, name, on, line, children }: { readonly kind: keyof typeof KINDS; readonly name?: string | undefined; readonly on: string; readonly line: string | null; readonly children?: ReactNode }) {
  const { icon: Icon, tone, name: usual } = KINDS[kind];
  return (
    <li className={`ln-tone ln-t-${tone}`}>
      <span className="mx-tile" aria-hidden="true">
        <Icon />
      </span>
      <div className="ln-grow">
        <p className="mx-entry">
          <b>{name ?? usual}</b>
          <span className="ln-dated">{shortDay(on)}</span>
        </p>
        {line === null ? null : <p>{line}</p>}
        {children}
      </div>
    </li>
  );
}

// --- one task to another day ---------------------------------------------------------------------------

export function MoveDialog({ task, minutesOn, onMove, onClose }: { readonly task: PlannerTask; readonly minutesOn: (day: string) => number; readonly onMove: (day: string) => void; readonly onClose: () => void }) {
  const id = useId();
  const now = today();
  const [day, setDay] = useState("");
  const submit = (event: FormEvent) => {
    event.preventDefault();
    if (day >= now) onMove(day);
  };
  return (
    <PrepDialog title="Move to another day" sub={task.title} wide onClose={onClose}>
      <form className="mx-body" onSubmit={submit}>
        <div className="mx-kinds">
          {Array.from({ length: 8 }, (_, i) => plusDays(now, i)).map((d, i) => {
            const minutes = minutesOn(d);
            return (
              <button key={d} type="button" aria-pressed={d === task.day} onClick={() => onMove(d)}>
                <b className="ln-dated">{i === 0 ? `Today ${Number(d.slice(8))}` : weekDay(d).replace(",", "").split(" ").slice(0, 2).join(" ")}</b>
                <small>{minutes === 0 ? "Free" : `${minutes} min`}</small>
              </button>
            );
          })}
        </div>
        <div className="mx-part">
          <label className="mx-field" htmlFor={`${id}-day`}>
            Any other day
          </label>
          <div className="mx-row">
            <input id={`${id}-day`} className="ln-input ln-grow" type="date" min={now} required value={day} onChange={(e) => setDay(e.target.value)} />
            <button type="submit" className="ln-btn ln-btn-pri">
              Move
            </button>
          </div>
        </div>
      </form>
    </PrepDialog>
  );
}

// --- its name, and the end of it -----------------------------------------------------------------------

export function RenameDialog({ plan, onClose }: { readonly plan: { readonly id: string; readonly name: string }; readonly onClose: () => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const [name, setName] = useState(plan.name);
  const save = useMutation({
    mutationFn: () => new PlannerApi(client).renamePlan(plan.id, name.trim()),
    onSuccess: async () => {
      await refresh();
      onClose();
    },
  });
  return (
    <PrepDialog title="Rename" onClose={onClose}>
      <form
        onSubmit={(event) => {
          event.preventDefault();
          if (name.trim() !== "") save.mutate();
        }}
      >
        <div className="mx-body">
          <label className="mx-field">
            Name of this prep
            <input className="ln-input" type="text" maxLength={60} required autoFocus value={name} onFocus={(e) => e.target.select()} onChange={(e) => setName(e.target.value)} />
          </label>
          {save.isError ? (
            <p role="alert" className="mx-wrong">
              {saidBy(save.error)}
            </p>
          ) : null}
        </div>
        <div className="mx-foot">
          <button type="button" className="ln-btn mx-end" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="ln-btn ln-btn-pri" disabled={save.isPending}>
            Save
          </button>
        </div>
      </form>
    </PrepDialog>
  );
}

export function DeleteDialog({ plan, onClose, onDone }: { readonly plan: { readonly id: string; readonly name: string; readonly done: number; readonly total: number }; readonly onClose: () => void; readonly onDone: (said: string) => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const remove = useMutation({
    mutationFn: () => new PlannerApi(client).deletePlan(plan.id),
    onSuccess: async () => {
      await refresh();
      onClose();
      onDone("The prep is deleted.");
    },
  });
  return (
    <PrepDialog
      title="Delete this prep?"
      onClose={onClose}
      foot={
        <>
          <button type="button" className="ln-btn mx-end" onClick={onClose}>
            Keep it
          </button>
          <button type="button" className="ln-btn mx-danger" disabled={remove.isPending} onClick={() => remove.mutate()}>
            Delete
          </button>
        </>
      }
    >
      <div className="mx-body">
        <p>
          <b>{plan.name}</b>, {plan.done} of {plan.total} done. Its days and its history go away. What you finished stays finished.
        </p>
        {remove.isError ? (
          <p role="alert" className="mx-wrong">
            {saidBy(remove.error)}
          </p>
        ) : null}
      </div>
    </PrepDialog>
  );
}

// --- a break -------------------------------------------------------------------------------------------

export function BreakDialog({ plan, onClose, onDone }: { readonly plan: PlannerDashboard; readonly onClose: () => void; readonly onDone: (said: string) => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const { maxDays, left } = plan.breaks;
  const [days, setDays] = useState(Math.min(3, maxDays));
  const back = weekDay(plusDays(today(), days));
  const take = useMutation({
    mutationFn: () => new PlannerApi(client).takeBreak(days, false),
    onSuccess: async () => {
      await refresh();
      onClose();
      onDone(`Enjoy your break. Your prep waits until ${back}.`);
    },
  });
  const choices = [...new Set([1, 2, 3, 5, 7, 14, maxDays])].filter((d) => d <= maxDays).sort((a, b) => a - b);
  return (
    <PrepDialog
      title="Take a break"
      sub="Starting today. Every open task waits for you, and you can come back early."
      onClose={onClose}
      foot={
        <>
          <button type="button" className="ln-btn mx-end" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={take.isPending} onClick={() => take.mutate()}>
            Take a break
          </button>
        </>
      }
    >
      <div className="mx-body">
        <div className="mx-kinds" role="group" aria-label="How long?">
          {choices.map((d) => (
            <button key={d} type="button" aria-pressed={days === d} onClick={() => setDays(d)}>
              <b>{plural(d, "day")}</b>
            </button>
          ))}
        </div>
        <p className="mx-faint">A break does not keep your streak. A day counts only when you learn or solve something, or take the day off.</p>
        <p role="status">{take.isError ? saidBy(take.error) : `Back on ${back}. ${left === 1 ? "This is the last break of this prep." : `${plural(left, "break")} left in this prep.`}`}</p>
      </div>
    </PrepDialog>
  );
}

// --- a note --------------------------------------------------------------------------------------------

/** The learner's note on a task's problem or lesson, the same one its own page shows. */
export function NoteDialog({ task, onClose, onDone }: { readonly task: PlannerTask; readonly onClose: () => void; readonly onDone: (said: string) => void }) {
  const { client } = useLearnData();
  const refresh = useRefresh();
  const { kind, slug } = task.link!;
  const note = useLearnQuery(["note", kind, slug], (c) => c.note(kind, slug));
  const [body, setBody] = useState<string | null>(null);
  const text = body ?? note.data?.body ?? "";
  const save = useMutation({
    mutationFn: () => client.saveNote(kind, slug, text),
    onSuccess: async () => {
      await refresh();
      onClose();
      onDone(text.trim() === "" ? "Your note is removed." : "Your note is saved.");
    },
  });
  return (
    <PrepDialog
      title="Note"
      sub={task.title}
      wide
      onClose={onClose}
      foot={
        <>
          <button type="button" className="ln-btn mx-end" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="ln-btn ln-btn-pri" disabled={save.isPending || note.data === undefined} onClick={() => save.mutate()}>
            Save
          </button>
        </>
      }
    >
      <div className="mx-body">
        {note.isPending ? (
          <Loading />
        ) : note.isError ? (
          <Failed error={note.error} onRetry={() => void note.refetch()} retrying={note.isFetching} headingLevel={3} />
        ) : (
          <textarea className="ln-input mx-note" aria-label={`Your note on ${task.title}`} rows={7} maxLength={50_000} autoFocus value={text} placeholder="What tripped you, and the idea that solved it" onChange={(e) => setBody(e.target.value)} />
        )}
        {save.isError ? (
          <p role="alert" className="mx-wrong">
            {saidBy(save.error)}
          </p>
        ) : null}
      </div>
    </PrepDialog>
  );
}
