import { addDays, dayCapacity, daysBetween, SPRINT_DAYS, weekday } from "./prep-plan.js";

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
  /** Minutes of each day of the week, Sunday first, when the three above cannot say them; 0 is a day off. */
  readonly dayMinutes?: readonly number[] | null;
  /** Days with a time of their own; the last one that covers a day counts. */
  readonly spans?: readonly (Span & { readonly minutes: number })[];
}

/** A week's seven days in minutes, Sunday first, 0 for a day off. */
export const weekMinutes = (week: Omit<Week, "spans">): readonly number[] =>
  week.dayMinutes ?? Array.from({ length: 7 }, (_, d) => (week.offDays.includes(d) ? 0 : d === 0 || d === 6 ? (week.weekendMinutes ?? week.dailyMinutes) : week.dailyMinutes));

/** The same week said as a plan keeps it: by weekdays and weekends where that says it, else day by day beside the nearest to it. */
export function weekOf(days: readonly number[]): Required<Omit<Week, "spans">> {
  const offDays = days.flatMap((m, d) => (m === 0 ? [d] : []));
  const some = (list: readonly number[]) => list.map((d) => days[d]!).filter((m) => m > 0);
  const [weekdays, weekend] = [some([1, 2, 3, 4, 5]), some([6, 0])];
  const even = (list: readonly number[]) => new Set(list).size <= 1;
  const mean = (list: readonly number[]) => Math.max(15, Math.round(list.reduce((n, m) => n + m, 0) / list.length));
  const daily = mean(weekdays.length > 0 ? weekdays : weekend);
  const rest = weekdays.length === 0 || weekend.length === 0 || mean(weekend) === daily ? null : mean(weekend);
  return { offDays, dailyMinutes: daily, weekendMinutes: rest, dayMinutes: even(weekdays) && even(weekend) ? null : [...days] };
}

const spanOn = (day: string, week: Pick<Week, "spans">) => week.spans?.filter((s) => s.from <= day && day <= s.to).at(-1);
/** The minutes of one day: a stretch's own, else the day of the week's; 0 when there is no work. */
export const minutesFor = (day: string, week: Week): number => spanOn(day, week)?.minutes ?? weekMinutes(week)[weekday(day)]!;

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
  // No day of a sprint comes before as many as the sprints ahead of it have, so the walk begins there.
  const before = Math.max(0, sprint - 1) * SPRINT_DAYS;
  let day = addDays(start, before);
  let seen = before - restBefore(start, day, breaks);
  for (let i = before; i <= sprint * SPRINT_DAYS + rest; i++, day = addDays(day, 1)) {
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
  if (!weekMinutes(week).some((m) => m > 0)) throw new Error("No day to study");
  // Days are counted from `from` here, and named only where work is put: a plan of little time a week walks over many years.
  const no = (day: string) => daysBetween(from, day);
  const used = new Map<number, number>();
  const last = new Map<number, number>();
  for (const k of kept) {
    const day = no(k.day);
    used.set(day, (used.get(day) ?? 0) + k.minutes);
    last.set(day, Math.max(last.get(day) ?? -1, k.position));
  }
  const plain = weekMinutes(week);
  const first = weekday(from);
  const spans = (week.spans ?? []).map((s) => ({ from: no(s.from), to: no(s.to), minutes: s.minutes }));
  const spansEnd = Math.max(-1, ...spans.map((s) => s.to));
  const rests = breaks.map((b) => ({ from: no(b.from), to: no(b.to) }));
  const spanAt = (day: number) => (day > spansEnd ? undefined : spans.filter((s) => s.from <= day && day <= s.to).at(-1));
  const minutesAt = (day: number) => spanAt(day)?.minutes ?? plain[(first + day) % 7]!;
  const laid: Laid<T>[] = [];
  const next = (day: number) => {
    let d = day;
    while (minutesAt(d) <= 0 || rests.some((r) => r.from <= d && d <= r.to)) d++;
    return d;
  };
  const put = (day: number) => {
    const position = (last.get(day) ?? -1) + 1;
    last.set(day, position);
    return position;
  };
  let day = next(0);
  for (const item of items) {
    // Days with little time of their own (exams): an item too big for one waits until the free time of a few adds up to it.
    let saved = 0;
    for (;;) {
      const taken = used.get(day) ?? 0;
      const little = taken === 0 && spanAt(day) !== undefined && minutesAt(day) + saved < item.minutes;
      if (!little && !(taken > 0 && taken + item.minutes > dayCapacity(minutesAt(day)))) break;
      saved = little ? saved + minutesAt(day) : 0;
      day = next(day + 1);
    }
    used.set(day, (used.get(day) ?? 0) + item.minutes);
    const on = addDays(from, day);
    laid.push({ item, day: on, sprint: placeOf(start, breaks, on).sprint, position: put(day) });
  }
  const closing = new Map<number, string>();
  for (const l of laid) closing.set(l.sprint, l.day);
  const revisions = [...closing].filter(([sprint]) => !revised.has(sprint)).map(([sprint, on]) => ({ day: on, sprint, position: put(no(on)) }));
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

/** What choosing some of a plan's work asks of each piece. */
export interface Choosable {
  readonly minutes: number;
  readonly kind: string;
  readonly difficulty: string | null;
  readonly module: string;
}

/** `count` of `items`, evenly over all of them, the first always: a topic begins with what the rest stands on. */
const evenly = <T>(items: readonly T[], count: number): readonly T[] => (count >= items.length ? items : Array.from({ length: count }, (_, k) => items[Math.floor((k * items.length) / count)]!));

/** This share of a subject's work: of every module its lessons first, then problems from its start to its end, hard ones last. */
function shareOf<T extends Choosable>(items: readonly T[], share: number): readonly T[] {
  const modules = new Map<string, T[]>();
  for (const i of items) {
    const had = modules.get(i.module);
    if (had === undefined) modules.set(i.module, [i]);
    else had.push(i);
  }
  const chosen = new Set<T>();
  for (const all of modules.values()) {
    const lessons = all.filter((i) => i.kind === "lesson");
    const hard = all.filter((i) => i.kind !== "lesson" && i.difficulty === "hard");
    const rest = all.filter((i) => i.kind !== "lesson" && i.difficulty !== "hard");
    for (const i of evenly(lessons, Math.ceil(lessons.length * Math.min(1, share * 3)))) chosen.add(i);
    for (const i of evenly(rest, Math.ceil(rest.length * share))) chosen.add(i);
    // A module of hard problems alone still has one.
    for (const i of evenly(hard, Math.max(rest.length === 0 ? 1 : 0, Math.round(hard.length * share * share)))) chosen.add(i);
  }
  return items.filter((i) => chosen.has(i));
}

const SHARES = 400;

/**
 * When all of the work does not end by `deadline`: some of every module of every subject, as much as does, in its own
 * order. Cutting the plan at the date instead would leave out the whole of what comes late in it (trees, graphs and DP
 * of a placement plan). A small subject beside a big one keeps more of itself, or a handful of problems would be left.
 * Too little time even for one of each: what comes first of those.
 */
export function someOfEach<T extends Choosable>(subjects: readonly (readonly T[])[], endsOn: (items: readonly T[]) => string | null, deadline: string): readonly T[] {
  const totals = subjects.map((s) => s.reduce((n, i) => n + i.minutes, 0));
  const most = Math.max(1, ...totals);
  const at = (step: number) => interleave(subjects.map((s, n) => shareOf(s, Math.min(1, (step / SHARES) * Math.sqrt(most / Math.max(1, totals[n]!))))));
  const inTime = (list: readonly T[]) => (endsOn(list) ?? "") <= deadline;
  let best = at(1);
  if (!inTime(best)) {
    let low = 0;
    let high = best.length - 1;
    while (low < high) {
      const n = Math.ceil((low + high) / 2);
      if (inTime(best.slice(0, n))) low = n;
      else high = n - 1;
    }
    return best.slice(0, low);
  }
  let low = 1;
  let high = SHARES;
  while (low < high) {
    const step = Math.ceil((low + high) / 2);
    const some = at(step);
    if (inTime(some)) [low, best] = [step, some];
    else high = step - 1;
  }
  return best;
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
    const { finishOn } = layOut({ items, start: from, from, week: { ...week, dailyMinutes, weekendMinutes: null, dayMinutes: null }, breaks });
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

/** Each day's minutes made `percent` as much, in fives, never past the longest day the planner offers. */
export const stretched = (days: readonly number[], percent: number): readonly number[] => days.map((m) => (m === 0 ? 0 : Math.min(MOST_MINUTES, Math.max(m, Math.round((m * percent) / 500) * 5))));

/** The least a week must be stretched, in percent, for its work to end by `lastDay`, up to four times as much; null when even that is not enough. */
export function stretchToFit(endsOn: (percent: number) => string, lastDay: string): number | null {
  const ok = (step: number) => endsOn(100 + step * 5) <= lastDay;
  if (!ok(60)) return null;
  let low = 0;
  let high = 60;
  while (low < high) {
    const middle = Math.floor((low + high) / 2);
    if (ok(middle)) high = middle;
    else low = middle + 1;
  }
  return 100 + high * 5;
}
