import { useState, type FormEvent } from "react";
import { ConsoleError, type ConsoleClient } from "../api.ts";
import { LearnAdminApi, type PotdFill as Filled } from "../learn-admin-api.ts";
import type { ContentCan } from "./content-kit.tsx";

const failure = (error: unknown, fallback: string) =>
  error instanceof ConsoleError ? (error.detail ?? (error.problems[0]?.message ?? fallback)) : fallback;
const addDays = (day: string, n: number) => new Date(Date.parse(`${day}T00:00:00Z`) + n * 86_400_000).toISOString().slice(0, 10);

/** Days a bulk fill covers at most, and how far it may reach (as the schedule: 30 days back, 60 ahead). */
const FILL_MAX_DAYS = 60;
const FILL_AHEAD = 60;
const FILL_BACK = 30;
/** The days the empty-day warning looks at. */
const WARN_DAYS = 30;

/**
 * Fill the problem of the day in bulk (TP1 L5b; POST /practice-admin/potd/fill): from a day, for some days, each
 * empty day the next of the published problems whose title or tag has the words typed, in the list's order or
 * shuffled; a problem already set in the schedule is left out, and a day already set keeps its problem. Above it, how
 * many of the next 30 days have no problem.
 */
export function PotdFill({
  client,
  can,
  today,
  scheduled,
  problems,
  onFilled,
}: {
  client: ConsoleClient;
  can: ContentCan;
  today: string;
  scheduled: readonly { readonly day: string; readonly problemId: string }[];
  problems: readonly { readonly id: string; readonly title: string; readonly tags?: readonly string[] }[];
  onFilled: () => void;
}) {
  const [from, setFrom] = useState(() => addDays(today, 1));
  const [days, setDays] = useState(30);
  const [words, setWords] = useState("");
  const [order, setOrder] = useState<"list" | "shuffled">("list");
  const set = new Set(scheduled.map((d) => d.day));
  const empty = Array.from({ length: WARN_DAYS }, (_, i) => addDays(today, i)).filter((d) => !set.has(d)).length;
  const used = new Set(scheduled.map((d) => d.problemId));
  const needle = words.trim().toLowerCase();
  const matching = problems.filter((p) => !used.has(p.id) && (needle === "" || p.title.toLowerCase().includes(needle) || (p.tags ?? []).some((t) => t.toLowerCase().includes(needle))));
  // Plain state, not a query-library mutation: this chunk then pulls nothing of that library's into the console's
  // shared chunks (bundle-budget.json).
  const [fill, setFill] = useState<{ readonly pending: boolean; readonly data: Filled | null; readonly error: unknown }>({ pending: false, data: null, error: null });
  const run = async () => {
    setFill({ pending: true, data: null, error: null });
    try {
      const pool = order === "list" ? [...matching] : [...matching].sort(() => Math.random() - 0.5);
      const data = await new LearnAdminApi(client).fillPotd(from, days, pool.slice(0, Math.min(days, FILL_MAX_DAYS)).map((p) => p.id));
      setFill({ pending: false, data, error: null });
      onFilled();
    } catch (error) {
      setFill({ pending: false, data: null, error });
    }
  };
  const locked = can.publish !== "yes";
  const submit = (e: FormEvent) => {
    e.preventDefault();
    void run();
  };
  const daysOk = Number.isInteger(days) && days >= 1 && days <= FILL_MAX_DAYS;
  return (
    <form className="potd-fill" aria-label="Fill empty days" onSubmit={submit}>
      <p className="notice" id="potd-empty">
        {empty === 0 ? (
          `Every one of the next ${WARN_DAYS} days has a problem.`
        ) : (
          <>
            <span className="pill warn">Empty days</span> {empty} of the next {WARN_DAYS} days {empty === 1 ? "has" : "have"} no problem of the day.
          </>
        )}
      </p>
      <div className="row">
        <label>
          From
          <input type="date" value={from} min={addDays(today, -FILL_BACK)} max={addDays(today, FILL_AHEAD)} required onChange={(e) => setFrom(e.target.value)} />
        </label>
        <label>
          Days
          <input type="number" value={Number.isNaN(days) ? "" : days} min={1} max={FILL_MAX_DAYS} required onChange={(e) => setDays(e.target.valueAsNumber)} />
        </label>
        <label>
          Problems with
          <input type="search" value={words} placeholder="a word of the title or a tag" maxLength={80} onChange={(e) => setWords(e.target.value)} />
        </label>
        <label>
          Order
          <select value={order} onChange={(e) => setOrder(e.target.value as "list" | "shuffled")}>
            <option value="list">The list&apos;s order</option>
            <option value="shuffled">Shuffled</option>
          </select>
        </label>
      </div>
      <p className="notice" id="potd-fill-pool">
        {matching.length} published {matching.length === 1 ? "problem matches" : "problems match"}, not already a day&apos;s problem; each is used once. Days already set keep their problem.
      </p>
      <button
        type="submit"
        disabled={locked || fill.pending || matching.length === 0 || !daysOk}
        aria-describedby={locked ? "potd-locked" : "potd-fill-pool"}
      >
        {fill.pending ? "Filling…" : "Fill empty days"}
      </button>
      {fill.data !== null ? (
        <p role="status">
          {fill.data.set.length === 0 ? "No day was set" : `Set ${fill.data.set.length} ${fill.data.set.length === 1 ? "day" : "days"}`}
          {fill.data.skipped.length === 0 ? "." : `; ${fill.data.skipped.length} already had a problem.`}
        </p>
      ) : null}
      {fill.error !== null ? (
        <p className="error" role="alert">
          {failure(fill.error, "Those days could not be filled.")}
        </p>
      ) : null}
    </form>
  );
}
