import type { LabCell, LabCellError, LabKit, LabVariable } from "./lab.js";
import { LAB_MARK } from "./lab-driver.js";
import { LAB_METRICS, labScore, passesBar, scoreText, truthOf } from "./lab-score.js";
import type { WebWords } from "./web-checks.js";

/**
 * How a lab's variable is held against ours (docs/learn/DATA-LABS.md §3). The judge's driver (lab-driver.ts) writes the
 * variable out as plain data; what a right one holds was kept when the lab was published. The two meet here, outside the
 * judge, and the first difference is said in words a learner can act on.
 *
 * What comes out is the learner's program's word, whatever it did to say it: every part of it is looked at before it is
 * used, and being right on two tables, one never shown, is all that counts.
 */
export type LabColumnValues =
  | { readonly k: "none"; readonly n: number }
  | { readonly k: "number"; readonly v: readonly (number | "inf" | "-inf" | null)[] }
  | { readonly k: "bool"; readonly v: readonly (boolean | null)[] }
  | { readonly k: "text" | "date"; readonly d: readonly string[]; readonly c: readonly number[] };
export interface LabValue {
  readonly t: "table" | "series" | "list" | "dict" | "one" | "other";
  readonly type: string;
  readonly n: number;
  /** Too large to be written out: only its size is known. */
  readonly cut: boolean;
  readonly names: readonly string[];
  readonly columns: readonly LabColumnValues[];
  readonly index: readonly LabColumnValues[];
}
export interface LabRunSaid {
  readonly errors: readonly { readonly cell: number; readonly line: number | null; readonly name: string; readonly text: string }[];
  /** The variable was there at the end. */
  readonly there: boolean;
  readonly made: LabValue | null;
}

/** A run's input for the driver. `want`: the variable, or null for the last cell's last value. A file may be packed (gzip, base64), where it is large. */
export const labInput = (files: Readonly<Record<string, string | { readonly gz: string }>>, cells: readonly LabCell[], want: string | null): string => JSON.stringify({ files, cells: cells.map((c) => c.source), want });
export const labFiles = (kit: Pick<LabKit, "data">, which: "content" | "other"): Readonly<Record<string, string>> => Object.fromEntries(kit.data.map((d) => [d.file, d[which]]));

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const texts = (v: unknown): v is string[] => Array.isArray(v) && v.every((x) => typeof x === "string");
const str = (v: unknown, most: number): string => (typeof v === "string" ? v.slice(0, most) : "");
const TYPES = ["table", "series", "list", "dict", "one", "other"] as const;

function columnOf(v: unknown, n: number): LabColumnValues | null {
  if (!isObject(v)) return null;
  if (v["k"] === "none") return v["n"] === n ? { k: "none", n } : null;
  if (v["k"] === "number" || v["k"] === "bool") {
    const list = v["v"];
    const fits = (x: unknown) => x === null || (v["k"] === "bool" ? typeof x === "boolean" : (typeof x === "number" && Number.isFinite(x)) || x === "inf" || x === "-inf");
    return Array.isArray(list) && list.length === n && list.every(fits) ? ({ k: v["k"], v: list } as LabColumnValues) : null;
  }
  if (v["k"] === "text" || v["k"] === "date") {
    const { d, c } = v;
    return texts(d) && Array.isArray(c) && c.length === n && c.every((x) => Number.isInteger(x) && x >= -1 && x < d.length) ? { k: v["k"], d, c } : null;
  }
  return null;
}

function valueOf(v: unknown): LabValue | null {
  if (!isObject(v) || !(TYPES as readonly unknown[]).includes(v["t"])) return null;
  const t = v["t"] as LabValue["t"];
  const type = str(v["type"], 60);
  const none = { t, type, n: 0, cut: false, names: [], columns: [], index: [] };
  if (t === "other") return none;
  if (t === "one") {
    const k = v["k"];
    const x = v["v"];
    const column = k === "text" || k === "date" ? (typeof x === "string" ? { k, d: [x], c: [0] } : null) : { k, v: [x] };
    const read = columnOf(column, 1);
    return read === null ? null : { ...none, n: 1, columns: [read] };
  }
  const n = v["n"];
  if (typeof n !== "number" || !Number.isInteger(n) || n < 0) return null;
  const names = t === "table" ? v["names"] : [];
  if (!texts(names)) return null;
  if (v["cut"] === true) return { ...none, n, names, cut: true };
  const columns = (t === "table" ? v["columns"] : [v["values"]]) as unknown;
  const index = (t === "series" || t === "dict" ? v["index"] : []) as unknown;
  if (!Array.isArray(columns) || !Array.isArray(index)) return null;
  const [cs, is] = [columns, index].map((list) => (list as unknown[]).map((c) => columnOf(c, n)));
  if (cs!.includes(null) || is!.includes(null) || (t === "table" && cs!.length !== names.length)) return null;
  return { t, type, n, cut: false, names, columns: cs as LabColumnValues[], index: is as LabColumnValues[] };
}

/** What the driver said, from a run's output; null when it did not get to say it (stopped, or out of time). */
export function readLabRun(stdout: string): LabRunSaid | null {
  const at = stdout.lastIndexOf(LAB_MARK);
  if (at < 0) return null;
  let said: unknown;
  try {
    said = JSON.parse(stdout.slice(at + LAB_MARK.length));
  } catch {
    return null;
  }
  if (!isObject(said) || !Array.isArray(said["errors"])) return null;
  const errors = said["errors"].filter(isObject).map((e) => ({ cell: Number.isInteger(e["cell"]) ? (e["cell"] as number) : 0, line: Number.isInteger(e["line"]) ? (e["line"] as number) : null, name: str(e["name"], 60), text: str(e["text"], 400) }));
  return { errors, there: said["there"] === true, made: valueOf(said["made"]) };
}

// --- held against ours ------------------------------------------------------------------------------------------------------

type Cell = number | string | boolean | null;
const cellOf = (c: LabColumnValues, i: number): Cell => (c.k === "none" ? null : c.k === "number" || c.k === "bool" ? c.v[i]! : (c.d[c.c[i]!] ?? null));
const near = (a: number, b: number, tolerance: number) => Math.abs(a - b) <= Math.max(tolerance, Math.abs(b) * 1e-9);
const same = (a: Cell, b: Cell, tolerance: number) => a === b || (typeof a === "number" && typeof b === "number" && near(a, b, tolerance));

const KINDS: Readonly<Record<LabColumnValues["k"], WebWords>> = {
  none: { en: "nothing", hg: "kuch nahi" },
  number: { en: "numbers", hg: "numbers" },
  bool: { en: "True and False", hg: "True aur False" },
  date: { en: "dates", hg: "dates" },
  text: { en: "text", hg: "text" },
};
const SHAPES: Readonly<Record<LabValue["t"], WebWords>> = {
  table: { en: "a table (DataFrame)", hg: "table (DataFrame)" },
  series: { en: "a Series", hg: "Series" },
  list: { en: "a list", hg: "list" },
  dict: { en: "a dict", hg: "dict" },
  one: { en: "one value", hg: "ek value" },
  other: { en: "something else", hg: "kuch aur" },
};
/** What a value is called: NumPy's arrays by their own name, however they are compared. */
const ARRAYS: Partial<Readonly<Record<LabValue["t"], WebWords>>> = { table: { en: "a 2-D array (NumPy)", hg: "2-D array (NumPy)" }, list: { en: "an array (NumPy)", hg: "array (NumPy)" } };
const isArray = (v: LabValue) => v.type === "ndarray";
const shapeOf = (v: LabValue): WebWords => (isArray(v) ? ARRAYS[v.t] : undefined) ?? SHAPES[v.t];
const count = (n: number) => n.toLocaleString("en-IN");
const shown = (c: LabColumnValues, v: Cell): string =>
  v === null ? "NaN" : typeof v === "number" ? String(Number(v.toPrecision(10))) : typeof v === "boolean" ? (v ? "True" : "False") : c.k === "date" && v.endsWith("T00:00:00") ? v.slice(0, 10) : v.slice(0, 60).replaceAll("`", "'");
const both = (en: string, hg: string): WebWords => ({ en, hg });

/** The rows' order when it is not asked for: by what they say, numbers to six figures. */
function sorted(columns: readonly LabColumnValues[], n: number): readonly number[] {
  const keys = Array.from({ length: n }, (_, i) => JSON.stringify(columns.map((c) => (([v]) => (typeof v === "number" ? Number(v.toPrecision(6)) : v))([cellOf(c, i)]))));
  return keys.map((_, i) => i).sort((a, b) => (keys[a]! < keys[b]! ? -1 : keys[a]! > keys[b]! ? 1 : a - b));
}

/** Whether two columns hold the same values, in whatever order. */
function sameValues(a: LabColumnValues, b: LabColumnValues, n: number, tolerance: number): boolean {
  const [x, y] = [sorted([a], n), sorted([b], n)];
  return x.every((at, i) => same(cellOf(a, at), cellOf(b, y[i]!), tolerance));
}

/** To how many places a column was rounded, 0 to 4, when ours goes on past them; null when it was not. */
function placesOf(got: LabColumnValues, want: LabColumnValues): number | null {
  if (got.k !== "number" || want.k !== "number") return null;
  const whole = (v: number | "inf" | "-inf" | null, unit: number) => typeof v !== "number" || Math.abs(v * unit - Math.round(v * unit)) < 1e-6;
  const most = want.v.reduce<number>((m, v) => (typeof v === "number" ? Math.max(m, Math.abs(v)) : m), 0);
  for (let places = 0; places <= 4; places++) {
    const unit = 10 ** places;
    // Of 0.3 rounded to 0 nothing is left to know it by.
    if (most * unit >= 10 && got.v.every((v) => whole(v, unit))) return want.v.every((v) => whole(v, unit)) ? null : places;
  }
  return null;
}

/** Two values as they are told apart: numbers to two places, where that is enough. */
function told(g: LabColumnValues, a: Cell, w: LabColumnValues, b: Cell): readonly [string, string] {
  if (typeof a === "number" && typeof b === "number") {
    const [x, y] = [a, b].map((v) => String(Number(v.toFixed(2))));
    if (x !== y) return [x!, y!];
  }
  return [shown(g, a), shown(w, b)];
}

export type LabRule = Pick<LabVariable, "name" | "order" | "labels" | "tolerance">;

/** The first thing in which the learner's variable is not ours; null when it is right. */
export function labDifference(rule: LabRule, got: LabValue, want: LabValue): WebWords | null {
  const name = `\`${rule.name}\``;
  const tolerance = rule.tolerance ?? 1e-6;
  // A DataFrame whose columns are numbered as an array's are does for one.
  if (got.t !== want.t || (want.t === "table" && isArray(got) !== isArray(want) && got.names.some((c, i) => c !== want.names[i]))) {
    const mask = got.t === "series" && got.columns[0]?.k === "bool" && want.t === "table";
    return both(
      `${name} is ${got.t === "other" ? `a ${got.type.replaceAll("`", "'")}` : shapeOf(got).en}. It should be ${shapeOf(want).en}.${mask ? " These are the True and False answers, not the rows." : ""}`,
      `${name} abhi ${got.t === "other" ? got.type.replaceAll("`", "'") : shapeOf(got).hg} hai. Ise ${shapeOf(want).hg} hona chahiye.${mask ? " Ye True aur False wale jawab hain, rows nahi." : ""}`,
    );
  }
  if (want.t === "table" && isArray(want) && got.names.length !== want.names.length) return both(`${name} has ${count(got.names.length)} columns. It should have ${count(want.names.length)}.`, `${name} me ${count(got.names.length)} columns hain. ${count(want.names.length)} hone chahiye.`);
  if (want.t === "table") {
    const missing = want.names.find((c) => !got.names.includes(c));
    if (missing !== undefined) return both(`The column \`${missing}\` is not in ${name}.`, `${name} me column \`${missing}\` nahi hai.`);
    const extra = got.names.find((c) => !want.names.includes(c));
    if (extra !== undefined) return both(`${name} has a column too many: \`${extra.slice(0, 60).replaceAll("`", "'")}\`.`, `${name} me ek column zyada hai: \`${extra.slice(0, 60).replaceAll("`", "'")}\`.`);
    if (got.names.length !== want.names.length || got.names.some((c, i) => c !== want.names[i])) return both(`The columns of ${name} are in another order. It should be ${want.names.join(", ")}.`, `${name} ke columns ka kram alag hai. Kram ye hona chahiye: ${want.names.join(", ")}.`);
  }
  if (got.n !== want.n) {
    const what = want.t === "table" ? "rows" : "values";
    return both(`${name} has ${count(got.n)} ${what}. It should have ${count(want.n)}.`, `${name} me ${count(got.n)} ${what} hain. ${count(want.n)} hone chahiye.`);
  }
  if (got.cut || want.cut) return both(`${name} is too large to be checked.`, `${name} itna bada hai ki jaancha nahi ja sakta.`);
  const labels = rule.labels === true ? want.index : [];
  if (labels.length > 0 && got.index.length !== labels.length) return both(`The labels of ${name}, its index, are not the ones asked for.`, `${name} ke labels, yaani index, wo nahi hain jo maange the.`);
  const mine = [...(labels.length > 0 ? got.index : []), ...got.columns];
  const ours = [...labels, ...want.columns];
  const titled = (at: number) => (want.t === "table" ? `\`${want.names[at - labels.length]!}\`` : name);
  for (const [at, w] of ours.entries()) {
    const g = mine[at]!;
    if (at < labels.length || g.k === w.k || g.k === "none" || w.k === "none") continue;
    return both(`${titled(at)} holds ${KINDS[g.k].en}. It should hold ${KINDS[w.k].en}.`, `${titled(at)} me ${KINDS[g.k].hg} hai. Usme ${KINDS[w.k].hg} hona chahiye.`);
  }
  const straight = (rows: (i: number) => readonly [number, number], within = tolerance) => {
    for (let i = 0; i < want.n; i++) {
      const [a, b] = rows(i);
      for (const [at, w] of ours.entries()) if (!same(cellOf(mine[at]!, a), cellOf(w, b), within)) return { at, a, b };
    }
    return null;
  };
  const off = straight((i) => [i, i]);
  if (off === null) return null;
  const [x, y] = [sorted(mine, want.n), sorted(ours, want.n)];
  const only = straight((i) => [x[i]!, y[i]!]) === null;
  if (only && rule.order === "any") return null;
  if (only) return both(`${name} has the right ${want.t === "table" ? "rows" : "values"} in another order.`, `${name} me sahi ${want.t === "table" ? "rows" : "values"} hain, par kram alag hai.`);
  // Ours to a few places: the work is right, and only the rounding is not. Said, or they would look for a mistake elsewhere.
  const rounded = ours.findIndex((w, at) => at >= labels.length && w.k === "number" && !sameValues(mine[at]!, w, want.n, tolerance) && placesOf(mine[at]!, w) !== null);
  if (rounded >= 0) {
    const half = 0.5 * 10 ** -placesOf(mine[rounded]!, ours[rounded]!)! + 1e-6;
    if (straight((i) => [i, i], half) === null || (rule.order === "any" && straight((i) => [x[i]!, y[i]!], half) === null))
      return both(`The numbers in ${want.t === "table" ? `${titled(rounded)} of ${name}` : name} are rounded. Leave them as they come.`, `${want.t === "table" ? `${name} ke ${titled(rounded)}` : name} ke numbers round kiye hue hain. Unhe waisa hi rehne dein jaise aate hain.`);
  }
  // With any order asked for, which row is meant cannot be said; a column whose values are not ours can.
  const wrong = rule.order === "any" && want.t === "table" ? want.names.findIndex((_, i) => !sameValues(got.columns[i]!, want.columns[i]!, want.n, tolerance)) : -1;
  if (wrong >= 0) return both(`Some values of \`${want.names[wrong]!}\` in ${name} are not right.`, `${name} me \`${want.names[wrong]!}\` ki kuch values sahi nahi hain.`);
  if (rule.order === "any") return both(`${name} has the right size, but some of it is not right.`, `${name} ka size sahi hai, par kuch values sahi nahi hain.`);
  const { at, a, b } = off;
  if (at < labels.length) return both(`The labels of ${name}, its index, are not the ones asked for.`, `${name} ke labels, yaani index, wo nahi hain jo maange the.`);
  const [g, w] = told(mine[at]!, cellOf(mine[at]!, a), ours[at]!, cellOf(ours[at]!, b));
  if (want.t === "one") return both(`${name} is ${g}. It should be ${w}.`, `${name} abhi ${g} hai. Use ${w} hona chahiye.`);
  const where = labels.length > 0 ? both(`At ${shown(labels[0]!, cellOf(labels[0]!, b))}`, `${shown(labels[0]!, cellOf(labels[0]!, b))} par`) : both(`In row ${count(b + 1)}${want.t === "table" ? `, ${titled(at)}` : ""}`, `Row ${count(b + 1)}${want.t === "table" ? `, ${titled(at)}` : ""} me`);
  return both(`${where.en}, you have ${g}. It should be ${w}.`, `${where.hg} aapka ${g} hai. Wahan ${w} hona chahiye.`);
}

/** How a run on one of the tables ended, as the judge says it. */
export interface LabRan {
  readonly status: string;
  readonly stdout: string;
}
export interface LabHeld {
  readonly right: boolean;
  readonly tables: { readonly shown: boolean; readonly other: boolean | null };
  readonly say: WebWords | null;
  readonly error: LabCellError | null;
  /** Of guesses that are scored: the score on each table, as far as it came. */
  readonly score: { readonly shown: number; readonly other: number | null } | null;
}

const STOPPED: Readonly<Record<string, WebWords>> = {
  time_limit: both("Your cells took more than 10 seconds here. Look for a loop over the rows, or one that does not end.", "Aapke cells ko yahan 10 second se zyada lage. Dekhiye ki rows par loop to nahi, ya koi loop jo khatam nahi hota."),
  memory_limit: both("Your cells used more memory than there is. Look for a table that grows far too large.", "Aapke cells ne zyada memory le li. Dekhiye ki koi table bahut badi to nahi ban rahi."),
};
const STOPPED_ELSE = both("Python stopped before your cells were done.", "Aapke cells poore hone se pehle Python ruk gaya.");
/** On the second table no value of it is told: only that the code does not hold there. */
const OTHER = both(
  "Right on your table, but not on a second one of the same kind. It has other rows, and not as many. Is a value written by hand, or true only for this table?",
  "Aapki table par sahi hai, par waisi hi ek doosri table par nahi. Usme rows alag hain, aur unki ginti bhi. Kya koi value haath se likhi hai, ya sirf isi table ke liye sach hai?",
);

/**
 * A check's two runs held against what ours made. `cells`: what was run. The learner's table comes first, and where that
 * is not right the second one is not spoken of.
 */
export function holdLab(kit: Pick<LabKit, "activities">, activity: LabVariable, cells: readonly LabCell[], runs: { readonly shown: LabRan | undefined; readonly other: LabRan | undefined }, ours: { readonly shown: LabValue; readonly other: LabValue }): LabHeld {
  const read = (ran: LabRan | undefined) => (ran === undefined ? null : readLabRun(ran.stdout));
  const no = (say: WebWords | null, error: LabCellError | null = null): LabHeld => ({ right: false, tables: { shown: false, other: null }, say, error, score: null });
  const first = read(runs.shown);
  if (first === null) return no(STOPPED[runs.shown?.status ?? ""] ?? STOPPED_ELSE);
  const errorAt = (e: LabRunSaid["errors"][number]): LabCellError => ({ cell: cells[e.cell]?.id ?? activity.id, line: e.line, name: e.name, text: e.text });
  const own = first.errors.find((e) => cells[e.cell]?.id === activity.id);
  const scored = activity.score === undefined ? null : first.made === null ? null : labScore(activity.score, activity.name, first.made, truthOf(activity.score.content));
  const difference = first.made === null ? null : activity.score === undefined ? labDifference(activity, first.made, ours.shown) : typeof scored === "number" ? null : scored;
  if (first.made === null || difference !== null) {
    const stopped = own ?? (first.there ? undefined : first.errors[0]);
    if (stopped !== undefined) {
      // A name an earlier activity makes says more than Python does.
      const name = stopped.name === "NameError" ? /name '([^']+)' is not defined/.exec(stopped.text)?.[1] : undefined;
      const at = kit.activities.findIndex((a) => a.kind === "variable" && a.name === name && a.id !== activity.id);
      if (at >= 0) return no(both(`\`${name}\` is not there yet. It is made in activity ${at + 1}: do that one first.`, `\`${name}\` abhi bana nahi hai. Wo activity ${at + 1} me banta hai: pehle use karein.`), errorAt(stopped));
      return no(both("A cell stopped with an error.", "Ek cell error ke saath ruk gaya."), errorAt(stopped));
    }
    if (!first.there) return no(both(`There is no \`${activity.name}\` yet. Write \`${activity.name} = \` and what it should hold.`, `Abhi \`${activity.name}\` nahi bana. \`${activity.name} = \` likhkar batayein usme kya hona chahiye.`));
    return no(difference ?? STOPPED_ELSE);
  }
  const second = read(runs.other);
  if (activity.score !== undefined) return holdScore(activity.name, activity.score, scored as number, second, runs.other?.status ?? "");
  const other = second?.made != null && labDifference(activity, second.made, ours.other) === null;
  return other ? { right: true, tables: { shown: true, other: true }, say: null, error: null, score: null } : { right: false, tables: { shown: true, other: false }, say: second === null ? (STOPPED[runs.other?.status ?? ""] ?? OTHER) : OTHER, error: null, score: null };
}

/** Guesses held to the bar on both tables: the second is the one that counts. Both scores are exact here; a learner is told them roughly (learn-labs.ts). */
function holdScore(name: string, scoring: NonNullable<LabVariable["score"]>, shown: number, second: LabRunSaid | null, ended: string): LabHeld {
  const { metric, bar } = scoring;
  const { lower, name: called } = LAB_METRICS[metric];
  const scale = both(`${scoreText(metric, bar)} or ${lower ? "less" : "more"}`, `${scoreText(metric, bar)} ya usse ${lower ? "kam" : "zyada"}`);
  const got = second?.made == null ? null : labScore(scoring, name, second.made, truthOf(scoring.other));
  const other = typeof got === "number" ? got : null;
  const score = { shown, other };
  if (!passesBar(metric, bar, shown))
    return { right: false, tables: { shown: false, other: null }, error: null, score, say: both(`Your ${called.en} is ${scoreText(metric, shown)}. It should be ${scale.en}.`, `Aapka ${called.hg} ${scoreText(metric, shown)} hai. ${scale.hg} hona chahiye.`) };
  if (other === null) return { right: false, tables: { shown: true, other: false }, error: null, score, say: second === null ? (STOPPED[ended] ?? OTHER) : OTHER };
  if (!passesBar(metric, bar, other))
    return { right: false, tables: { shown: true, other: false }, error: null, score, say: both(`${scoreText(metric, shown)} on your table is enough, but on a second one like it your model gets ${scoreText(metric, other)}. It should be ${scale.en} on both.`, `Aapki table par ${scoreText(metric, shown)} kaafi hai, par waisi hi doosri table par aapke model ka ${scoreText(metric, other)} aaya. Dono par ${scale.hg} hona chahiye.`) };
  return { right: true, tables: { shown: true, other: true }, say: null, error: null, score };
}
