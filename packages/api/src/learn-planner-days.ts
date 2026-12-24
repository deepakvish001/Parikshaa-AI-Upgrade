import { addDays, dayCapacity, daysBetween, minutesOn, SPRINT_DAYS, weekday } from "./prep-plan.js";

/**
 * The planner's calendar (TP3), pure so it can be tested exactly: which day belongs to which sprint, and how work is
 * laid over days. It keeps prep-plan.ts's rules for a day (a fifth of its minutes stays free for revision and for
 * running over; an item bigger than a day has a day to itself) and differs in what a sprint is: seven days of the
 * calendar from the plan's first, days off among them, with a break taking no day of any sprint.
 */

export interface Span {
  readonly from: string;
  readonly to: string;
}

export interface Week {
  readonly offDays: readonly number[];
  readonly dailyMinutes: number;
  readonly weekendMinutes: number | null;
}

/** Minutes of the revision that closes a sprint. */
export const REVISION_MINUTES = 30;

export const onBreak = (day: string, breaks: readonly Span[]): Span | null => breaks.find((b) => b.from <= day && day <= b.to) ?? null;

/** Days of breaks from `start` up to, and not counting, `day`. */
const restBefore = (start: string, day: string, breaks: readonly Span[]): number =>
  breaks.reduce((n, b) => {
    const from = b.from < start ? start : b.from;
    const to = b.to < day ? b.to : addDays(day, -1);
    return to < from ? n : n + daysBetween(from, to) + 1;
  }, 0);

/** The sprint a day is in, and its number there (1 to 7). A day on a break counts as the day the plan goes on. */
export function placeOf(start: string, breaks: readonly Span[], day: string): { readonly sprint: number; readonly no: number } {
  const n = Math.max(0, daysBetween(start, day) - restBefore(start, day, breaks));
  return { sprint: Math.floor(n / SPRINT_DAYS) + 1, no: (n % SPRINT_DAYS) + 1 };
}

/** The days a sprint covers, in order: seven, and those of any break inside it. */
export function sprintDays(start: string, breaks: readonly Span[], sprint: number): readonly string[] {
  const out: string[] = [];
  // At most the sprints' own days and every break's.
  const rest = breaks.reduce((n, b) => n + Math.max(0, daysBetween(b.from, b.to) + 1), 0);
  let seen = 0;
  let day = start;
  for (let i = 0; i <= sprint * SPRINT_DAYS + rest; i++, day = addDays(day, 1)) {
    const resting = onBreak(day, breaks) !== null;
    if (!resting) seen++;
    const at = Math.floor((Math.max(1, seen) - 1) / SPRINT_DAYS) + 1;
    // A break right after a sprint's seventh day belongs to neither: it shows with the next.
    const own = resting && seen > 0 && seen % SPRINT_DAYS === 0 ? at + 1 : at;
    if (own === sprint) out.push(day);
    if (at > sprint) break;
  }
  return out;
}

/** Whether work may be put on a day: not a day off, not on a break. */
export const works = (day: string, week: Pick<Week, "offDays">, breaks: readonly Span[]): boolean => !week.offDays.includes(weekday(day)) && onBreak(day, breaks) === null;

export interface Laid<T> {
  readonly item: T;
  readonly day: string;
  readonly sprint: number;
  readonly position: number;
}

export interface Layout<T> {
  readonly laid: readonly Laid<T>[];
  /** Sprints that need their closing revision, and where it goes. */
  readonly revisions: readonly { readonly day: string; readonly sprint: number; readonly position: number }[];
  readonly finishOn: string | null;
}

/**
 * Lay items in order over days from `from`, never past a day's room. `kept`: what already stands on those days (the
 * learner's own tasks, what was done today), which takes its room and its place. `revised`: sprints that have their
 * revision already.
 */
export function layOut<T extends { readonly minutes: number }>(input: {
  readonly items: readonly T[];
  readonly start: string;
  readonly from: string;
  readonly week: Week;
  readonly breaks: readonly Span[];
  readonly kept?: readonly { readonly day: string; readonly minutes: number; readonly position: number }[];
  readonly revised?: ReadonlySet<number>;
}): Layout<T> {
  const { items, start, from, week, breaks, kept = [], revised = new Set<number>() } = input;
  if (new Set(week.offDays).size >= 7) throw new Error("No day to study");
  const used = new Map<string, number>();
  const last = new Map<string, number>();
  for (const k of kept) {
    used.set(k.day, (used.get(k.day) ?? 0) + k.minutes);
    last.set(k.day, Math.max(last.get(k.day) ?? -1, k.position));
  }
  const laid: Laid<T>[] = [];
  const next = (day: string) => {
    let d = day;
    while (!works(d, week, breaks)) d = addDays(d, 1);
    return d;
  };
  const put = (day: string) => {
    const position = (last.get(day) ?? -1) + 1;
    last.set(day, position);
    return position;
  };
  let day = next(from);
  for (const item of items) {
    const room = (d: string) => dayCapacity(minutesOn(d, week.dailyMinutes, week.weekendMinutes));
    while ((used.get(day) ?? 0) > 0 && (used.get(day) ?? 0) + item.minutes > room(day)) day = next(addDays(day, 1));
    used.set(day, (used.get(day) ?? 0) + item.minutes);
    laid.push({ item, day, sprint: placeOf(start, breaks, day).sprint, position: put(day) });
  }
  const closing = new Map<number, string>();
  for (const l of laid) closing.set(l.sprint, l.day);
  const revisions = [...closing].filter(([sprint]) => !revised.has(sprint)).map(([sprint, on]) => ({ day: on, sprint, position: put(on) }));
  return { laid, revisions, finishOn: laid.at(-1)?.day ?? null };
}

/**
 * Several subjects in one plan, each in its own order: the next item is always of the subject furthest behind its
 * share, so all of them move together and end together. The first of equals.
 */
export function interleave<T extends { readonly minutes: number }>(subjects: readonly (readonly T[])[]): readonly T[] {
  const totals = subjects.map((s) => s.reduce((n, i) => n + i.minutes, 0));
  const at = subjects.map(() => 0);
  const spent = subjects.map(() => 0);
  const out: T[] = [];
  const count = subjects.reduce((n, s) => n + s.length, 0);
  while (out.length < count) {
    let pick = -1;
    let least = Infinity;
    for (let i = 0; i < subjects.length; i++) {
      if (at[i]! >= subjects[i]!.length) continue;
      const share = spent[i]! / Math.max(1, totals[i]!);
      if (share < least) [pick, least] = [i, share];
    }
    const item = subjects[pick]![at[pick]!]!;
    out.push(item);
    at[pick]!++;
    spent[pick]! += item.minutes;
  }
  return out;
}

/** Where a plan's last part begins: with this share of its minutes behind. */
const LAST_PART = 0.7;

/** `extras` among the last part of `items`, spread evenly over it, both in their own order. */
export function intoLastPart<T extends { readonly minutes: number }>(items: readonly T[], extras: readonly T[]): readonly T[] {
  const total = items.reduce((n, i) => n + i.minutes, 0);
  let from = 0;
  for (let spent = 0; from < items.length && spent < total * LAST_PART; from++) spent += items[from]!.minutes;
  const last = items.slice(from);
  const out = items.slice(0, from);
  let put = 0;
  for (let i = 0; i <= last.length; i++) {
    while (put < extras.length && Math.floor(((put + 1) * last.length) / (extras.length + 1)) <= i) out.push(extras[put++]!);
    if (i < last.length) out.push(last[i]!);
  }
  return out;
}

/** The first of `extras`, as many as leave the work ending by `deadline`, put into its last part. None when it ends late without them. */
export function addWhatFits<T extends { readonly minutes: number }>(items: readonly T[], extras: readonly T[], endsOn: (items: readonly T[]) => string | null, deadline: string): readonly T[] {
  const inTime = (list: readonly T[]) => (endsOn(list) ?? "") <= deadline;
  if (extras.length === 0 || items.length === 0 || !inTime(items)) return items;
  // More work never ends sooner: the search halves.
  let best = items;
  let low = 0;
  let high = extras.length;
  while (low < high) {
    const n = Math.ceil((low + high) / 2);
    const with_ = intoLastPart(items, extras.slice(0, n));
    if (inTime(with_)) [low, best] = [n, with_];
    else high = n - 1;
  }
  return best;
}

/** The first of `extras`, as many as take at most half of the last part: for a plan cut at its finish date, where they take other work's place. */
export function halfOfLastPart<T extends { readonly minutes: number }>(items: readonly T[], extras: readonly T[]): readonly T[] {
  let room = (items.reduce((n, i) => n + i.minutes, 0) * (1 - LAST_PART)) / 2;
  const out: T[] = [];
  for (const e of extras) {
    if ((room -= e.minutes) < 0) break;
    out.push(e);
  }
  return out;
}

/** The longest day the planner offers. */
const MOST_MINUTES = 720;

/**
 * The fewest minutes a day, in fives and the same every day, that finish `items` by `deadline`: found by laying them
 * out, since a whole item must fit a day. Null when even the longest day is not enough. More minutes never end later,
 * so the search halves.
 */
export function minutesToFinish<T extends { readonly minutes: number }>(items: readonly T[], from: string, deadline: string, week: Week, breaks: readonly Span[]): number | null {
  const ends = (dailyMinutes: number) => {
    const { finishOn } = layOut({ items, start: from, from, week: { ...week, dailyMinutes, weekendMinutes: null }, breaks });
    return finishOn === null || finishOn <= deadline;
  };
  if (!ends(MOST_MINUTES)) return null;
  let low = Math.floor(week.dailyMinutes / 5) + 1;
  let high = MOST_MINUTES / 5;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (ends(middle * 5)) high = middle;
    else low = middle + 1;
  }
  return high * 5;
}
