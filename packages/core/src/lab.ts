import type { TextLanguage } from "./text-language.js";
import { scoringProblems, type LabMetric, type LabScoring } from "./lab-score.js";
import type { WebWords } from "./web-checks.js";

export { LAB_METRICS, scoreText } from "./lab-score.js";

/**
 * A lab (docs/content/LAB.md; docs/learn/DATA-LABS.md): a real table, and activities on it, one step at a time, in a
 * notebook that runs in the learner's browser. An activity asks for a variable, a number or one of a few choices.
 *
 * A variable is checked on the code judge, on the learner's table and on a second one with the same columns that nobody
 * is shown (lab-check.ts). Our answers never go near the learner's code or page before they are due.
 *
 * Pure, and small: Learn's lab page takes the notebook's cells from here (`@parikshaa/core/lab`).
 */
export const LAB_LIMITS = { activities: [4, 20], hints: 3, wrong: 2, files: 4, cells: 80, source: 20_000, sources: 150_000, inputBytes: 1_000_000, tableBytes: 3_000_000 } as const;

export interface LabColumn {
  readonly name: string;
  readonly what: string;
}
export interface LabData {
  readonly file: string;
  readonly rows: number;
  readonly columns: readonly LabColumn[];
  /** Where it comes from, and its licence. */
  readonly note: string;
  readonly content: string;
  /** The same columns with other rows: an answer written by hand is caught on it. Never shown. */
  readonly other: string;
}

/** A cell of ours in the notebook, or the place of an activity's own. */
export type LabCellPlace = { readonly id: string; readonly source: string; readonly first?: boolean } | { readonly activity: string };
export interface LabPart {
  readonly id: string;
  readonly title: string;
  readonly line: string;
  readonly cells: readonly LabCellPlace[];
}

/** A mistake learners really make: `caught` on the table they see, or only on the second one. */
export interface LabWrong {
  readonly id: string;
  readonly why: string;
  readonly source: string;
  readonly caught: "shown" | "other";
}
interface AnyActivity {
  readonly id: string;
  readonly part: string;
  readonly title: string;
  readonly ask: string;
  readonly hints: readonly string[];
  /** Why the answer is right; read after it. */
  readonly explain: string;
}
export interface LabVariable extends AnyActivity {
  readonly kind: "variable";
  readonly name: string;
  readonly starter: string;
  readonly solution: string;
  readonly wrong: readonly LabWrong[];
  /** `any`: the rows may stand in any order. */
  readonly order?: "as_is" | "any";
  /** A Series' labels are part of the answer (the months of a mean of each month). */
  readonly labels?: boolean;
  /** How far a number may be; a millionth where it is not said. */
  readonly tolerance?: number;
  /** The variable is a model's guesses: it is held to a score, not to our own guesses. One in a lab, at most. */
  readonly score?: LabScoring;
}
export interface LabNumber extends AnyActivity {
  readonly kind: "number";
  readonly answer: number;
  readonly tolerance?: number;
  /** A cell whose last value is the answer. */
  readonly solution: string;
  /** What a wrong number is told. */
  readonly nudge: string;
}
export interface LabChoice extends AnyActivity {
  readonly kind: "choice";
  readonly options: readonly string[];
  readonly correct: number;
  readonly nudge: string;
  /** A cell whose last value is `gives`, which the right option says; none for a question on the idea. */
  readonly solution?: string;
  readonly gives?: number | string;
}
export type LabActivity = LabVariable | LabNumber | LabChoice;

export interface LabKit {
  readonly data: readonly LabData[];
  readonly parts: readonly LabPart[];
  readonly activities: readonly LabActivity[];
}

/** A cell of a learner's notebook. */
export interface LabCell {
  readonly id: string;
  readonly source: string;
  /** The lab's cell it stands after, for one the learner added; none for the lab's own. */
  readonly after?: string | undefined;
}

// --- tracks -------------------------------------------------------------------------------------------------------------------

/** The levels of Learn's labs, as the catalogue heads its columns. */
export const LAB_LEVELS = { L0: "Start", L1: "Basic", L2: "Medium", L3: "Hard", L4: "Expert" } as const satisfies Readonly<Record<LabLevel, string>>;
export const LAB_SUBJECTS = { python: "Python", numpy: "NumPy", pandas: "pandas", sql: "SQL", charts: "Charts", statistics: "Statistics", ml: "Machine learning" } as const satisfies Readonly<Record<LabSubject, string>>;
export interface LabTrack {
  readonly id: string;
  readonly subject: LabSubject;
  readonly level: LabLevel;
  readonly name: WebWords;
}
/**
 * The catalogue's tracks (docs/learn/DATA-LABS.md §4a): a few labs on one thing, at one level. A lab names its track and
 * the skill it is there for; a track no published lab names is not shown.
 */
export const LAB_TRACKS: readonly LabTrack[] = [
  { id: "numpy-arrays", subject: "numpy", level: "L1", name: { en: "Arrays instead of loops", hg: "Loop ki jagah array" } },
  { id: "numpy-shapes", subject: "numpy", level: "L2", name: { en: "Work on whole grids", hg: "Poore grid par kaam" } },
  { id: "numpy-models", subject: "numpy", level: "L3", name: { en: "Simulate and solve", hg: "Simulate karein, hal nikaalein" } },
  { id: "pandas-first", subject: "pandas", level: "L0", name: { en: "First look at a table", hg: "Table ki pehli jhalak" } },
  { id: "pandas-questions", subject: "pandas", level: "L1", name: { en: "Questions to a table", hg: "Table se sawaal" } },
  { id: "pandas-clean", subject: "pandas", level: "L2", name: { en: "Clean a messy table", hg: "Bikhri table saaf karein" } },
  { id: "pandas-time", subject: "pandas", level: "L2", name: { en: "Dates and time", hg: "Dates aur samay" } },
  { id: "pandas-join", subject: "pandas", level: "L3", name: { en: "Join many tables", hg: "Kai tables jodein" } },
  { id: "sql-questions", subject: "sql", level: "L1", name: { en: "Ask a table questions", hg: "Table se poochhein" } },
  { id: "sql-pandas", subject: "sql", level: "L2", name: { en: "SQL and pandas together", hg: "SQL aur pandas saath me" } },
  { id: "sql-windows", subject: "sql", level: "L3", name: { en: "Windows and ranks", hg: "Windows aur ranks" } },
  { id: "sql-puzzles", subject: "sql", level: "L4", name: { en: "Hard questions of a business", hg: "Business ke mushkil sawaal" } },
  { id: "stats-describe", subject: "statistics", level: "L1", name: { en: "Mean, spread, surprise", hg: "Average, phailaav, hairaani" } },
  { id: "stats-sample", subject: "statistics", level: "L2", name: { en: "From a few to all", hg: "Thode se sab tak" } },
  { id: "stats-decide", subject: "statistics", level: "L3", name: { en: "Did the change work?", hg: "Badlaav se fayda hua?" } },
  { id: "ml-first", subject: "ml", level: "L1", name: { en: "Train a first model", hg: "Pehla model banayein" } },
  { id: "ml-honest", subject: "ml", level: "L2", name: { en: "A score you can trust", hg: "Bharose wala score" } },
  { id: "ml-groups", subject: "ml", level: "L2", name: { en: "Find groups by themselves", hg: "Apne aap group dhoondhein" } },
  { id: "ml-own", subject: "ml", level: "L3", name: { en: "Write the model yourself", hg: "Model khud likhein" } },
  { id: "ml-trees", subject: "ml", level: "L4", name: { en: "Trees that learn from mistakes", hg: "Galti se seekhne wale tree" } },
];
/** Names of the catalogue's own addresses under `labs/`, which no lab may take. */
export const LAB_RESERVED: readonly string[] = ["notebook", "tables"];

type Layout = { readonly parts: readonly { readonly cells: readonly LabCellPlace[] }[]; readonly activities: readonly { readonly id: string; readonly starter?: string }[] };
/** The lab's own cells in their order; an activity's has its id, and starts with its starter. */
export const labFirstCells = (lab: Layout): readonly LabCell[] =>
  lab.parts.flatMap((p) => p.cells.map((c) => ("activity" in c ? { id: c.activity, source: lab.activities.find((a) => a.id === c.activity)?.starter ?? "" } : { id: c.id, source: c.source })));

/** Kept cells laid over the notebook as it is now: its own stay in its order, each added one after its own. */
export function layCells(own: readonly LabCell[], kept: readonly LabCell[]): readonly LabCell[] {
  const ids = new Set(own.map((c) => c.id));
  const last = own.at(-1)?.id;
  const added = kept.filter((c) => c.after !== undefined && !ids.has(c.id));
  const place = (c: LabCell) => (ids.has(c.after!) ? c.after : last);
  return own
    .flatMap((o) => [{ id: o.id, source: kept.find((c) => c.id === o.id && c.after === undefined)?.source ?? o.source }, ...added.filter((c) => place(c) === o.id).map((c) => ({ id: c.id, source: c.source, after: o.id }))])
    .slice(0, LAB_LIMITS.cells)
    .map((c) => ({ ...c, source: c.source.slice(0, LAB_LIMITS.source) }));
}

/** What a check runs: every cell with code in it from the top to this one. */
export function cellsUpTo(cells: readonly LabCell[], id: string): readonly LabCell[] {
  const at = cells.findIndex((c) => c.id === id);
  return cells.slice(0, at + 1).filter((c) => c.source.trim() !== "");
}

/** The cells as they are with our answers in every activity up to this one, and `source` in its own. */
export function labAnswerCells(kit: LabKit, id: string, source: string): readonly LabCell[] {
  const cells = labFirstCells(kit).map((c) => {
    const a = kit.activities.find((x) => x.id === c.id);
    return { ...c, source: c.id === id ? source : (a?.solution ?? c.source) };
  });
  // A question that has no cell of its own is worked out below all of the notebook.
  return cellsUpTo(cells.some((c) => c.id === id) ? cells : [...cells, { id, source }], id);
}

const repeats = (ids: readonly string[]): string | undefined => ids.find((id, i) => ids.indexOf(id) !== i);
const bytes = (text: string): number => new TextEncoder().encode(JSON.stringify(text)).length;

/** What is wrong with a lab whose schema has passed; empty when nothing is. */
export function labKitProblems(kit: LabKit): string[] {
  const out: string[] = [];
  const [least, most] = LAB_LIMITS.activities;
  if (kit.activities.length < least || kit.activities.length > most) out.push(`activities: ${kit.activities.length}, ${least} to ${most} wanted`);
  const places = kit.parts.flatMap((p) => p.cells.flatMap((c) => ("activity" in c ? [{ id: c.activity, part: p.id }] : [])));
  const given = kit.parts.flatMap((p) => p.cells.flatMap((c) => ("activity" in c ? [] : [c.id])));
  for (const [what, ids] of [["parts", kit.parts.map((p) => p.id)], ["cells", [...given, ...kit.activities.map((a) => a.id)]], ["cells of activities", places.map((p) => p.id)], ["data", kit.data.map((d) => d.file)]] as const) {
    const twice = repeats(ids);
    if (twice !== undefined) out.push(`${what}: the id ${twice} twice`);
  }
  for (const p of places) if (!kit.activities.some((a) => a.id === p.id)) out.push(`parts ${p.part}: there is no activity ${p.id}`);
  for (const p of kit.parts) if (!kit.activities.some((a) => a.part === p.id)) out.push(`parts ${p.id}: no activity is in it`);
  // The list and the notebook go down together.
  const partOrder = kit.activities.map((a) => kit.parts.findIndex((p) => p.id === a.part));
  if (partOrder.some((n, i) => i > 0 && n < partOrder[i - 1]!)) out.push("activities: they stand in the order of their parts");
  const inCells = places.map((p) => kit.activities.findIndex((a) => a.id === p.id));
  if (inCells.some((n, i) => i > 0 && n < inCells[i - 1]!)) out.push("parts: the activities' cells stand in the activities' order");
  const names: string[] = [];
  for (const a of kit.activities) {
    const say = (m: string) => out.push(`activities ${a.id}: ${m}`);
    const place = places.find((p) => p.id === a.id);
    if (!kit.parts.some((p) => p.id === a.part)) say(`there is no part ${a.part}`);
    else if (place !== undefined && place.part !== a.part) say(`its cell is in part ${place.part}`);
    if (a.kind === "variable") {
      if (place === undefined) say("a variable is made in a cell: give it a place in its part's cells");
      if (names.includes(a.name)) say(`${a.name} is another activity's too`);
      names.push(a.name);
      if (a.starter.trim() === a.solution.trim()) say("the starter is the answer");
      if (!a.ask.includes(a.name)) say(`the ask does not name ${a.name}`);
      const twice = repeats(a.wrong.map((w) => w.id));
      if (twice !== undefined) say(`wrong: the id ${twice} twice`);
      if (a.score !== undefined) for (const p of scoringProblems(a.score)) say(p);
      if (a.wrong.length < LAB_LIMITS.wrong) say(`wrong: ${a.wrong.length}, at least ${LAB_LIMITS.wrong}`);
    }
    if (a.kind === "choice") {
      if (a.correct >= a.options.length) say("correct is past the last option");
      if (new Set(a.options).size !== a.options.length) say("an option twice");
      if ((a.solution === undefined) !== (a.gives === undefined)) say("solution and gives go together");
      else if (a.gives !== undefined && !(a.options[a.correct] ?? "").replaceAll(",", "").includes(String(a.gives))) say(`the right option does not say ${a.gives}`);
    }
    // Before the last hint, what is asked is still the learner's to find.
    if (a.kind === "variable") for (const [i, h] of a.hints.entries()) if (h.includes(a.solution.trim())) say(`hints[${i}]: it is the whole answer`);
  }
  // Else the second table is not known to catch anything.
  if (kit.activities.some((a) => a.kind === "variable") && !kit.activities.some((a) => a.kind === "variable" && a.wrong.some((w) => w.caught === "other"))) out.push('wrong: none is caught by the second table alone (caught: "other")');
  for (const which of ["content", "other"] as const) {
    const size = kit.data.reduce((n, d) => n + bytes(d[which]), 0);
    if (size > LAB_LIMITS.tableBytes) out.push(`data: the files make ${size} bytes of ${which}, more than a notebook and a check are to carry (${LAB_LIMITS.tableBytes})`);
  }
  if (kit.activities.filter((a) => a.kind === "variable" && a.score !== undefined).length > 1) out.push("activities: more than one with a score, and a lab has one board");
  for (const d of kit.data) {
    const lines = d.content.trimEnd().split("\n");
    if (lines.length - 1 !== d.rows) out.push(`data ${d.file}: ${lines.length - 1} rows, not ${d.rows}`);
    const head = d.columns.map((c) => c.name).join(",");
    for (const which of ["content", "other"] as const) if (d[which].split("\n", 1)[0]!.trim() !== head) out.push(`data ${d.file}: the ${which}'s first line is not ${head}`);
    if (d.content === d.other) out.push(`data ${d.file}: the second table is the first`);
  }
  return out;
}

// --- what the API answers and Learn reads --------------------------------------------------------------------------------

export type LabSubject = "python" | "sql" | "numpy" | "pandas" | "charts" | "statistics" | "ml";
export type LabLevel = "L0" | "L1" | "L2" | "L3" | "L4";

export interface LabCard {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly textLanguage: TextLanguage;
  readonly subject: LabSubject;
  readonly level: LabLevel;
  readonly minutes: number;
  readonly activities: number;
  /** Its place in the catalogue; null for one published before there were tracks. */
  readonly track: string | null;
  readonly skill: string | null;
  /** Of them, how many are right; null before I began, and signed out. */
  readonly done: number | null;
  /** When I last worked in it; null before I began, and signed out. */
  readonly lastAt: string | null;
}
export interface LabList {
  readonly labs: readonly LabCard[];
}
/** The lab I last worked in and have not finished. */
export interface LabAtHand {
  readonly lab: LabCard | null;
}
/** A lab's table, to be read about or taken away. */
export interface LabTable extends LabDataView {
  readonly lab: string;
  readonly title: string;
  readonly textLanguage: TextLanguage;
  readonly subject: LabSubject;
  readonly version: number;
}
export interface LabTables {
  readonly tables: readonly LabTable[];
}

/** Where I stand in one activity. */
export interface LabStep {
  readonly id: string;
  readonly tries: number;
  readonly right: boolean;
  /** Its answer was opened before it was right. */
  readonly helped: boolean;
  /** The hints I have opened. */
  readonly hints: readonly string[];
  /** Once it is right, or its answer is opened. */
  readonly explain: string | null;
  readonly answer: LabAnswer | null;
  /** My best score, on the second table, before I opened the answer; null where there is none. */
  readonly best: number | null;
}
export interface LabAnswer {
  /** The cell that gives it; null where none does. */
  readonly source: string | null;
  readonly number: number | null;
  readonly choice: number | null;
}
export interface LabActivityView {
  readonly id: string;
  readonly part: string;
  readonly kind: LabActivity["kind"];
  readonly title: string;
  readonly ask: string;
  /** Its variable's name. */
  readonly name: string | null;
  readonly starter: string;
  readonly options: readonly string[];
  readonly hints: number;
  /** What its guesses are scored by, and the score that is enough. */
  readonly score: { readonly metric: LabMetric; readonly bar: number } | null;
}
export interface LabDataView {
  readonly file: string;
  readonly rows: number;
  readonly bytes: number;
  readonly columns: readonly LabColumn[];
  readonly note: string;
}
export interface LabPage extends LabCard {
  readonly version: number;
  readonly learn: readonly string[];
  readonly data: readonly LabDataView[];
  readonly parts: readonly LabPart[];
  readonly list: readonly LabActivityView[];
  /** My work in it; null signed out, and before I began. */
  readonly work: LabWork | null;
}
export interface LabWork {
  readonly cells: readonly LabCell[];
  /** Send it back with the next save. */
  readonly saves: number;
  readonly steps: readonly LabStep[];
  readonly finishedAt: string | null;
}
/**
 * How everyone did in a lab's scored activity. No name is on it: only scores past the bar, and where mine stands.
 * `rows` are empty and `middle` null until enough learners are past it.
 */
export interface LabBoard {
  readonly metric: LabMetric;
  readonly bar: number;
  /** Learners past the bar; null until there are enough. */
  readonly people: number | null;
  readonly rows: readonly { readonly rank: number; readonly score: number; readonly you: boolean }[];
  /** Half of them did this well or better. */
  readonly middle: number | null;
  readonly me: { readonly score: number; readonly rank: number | null } | null;
}
/** An error of the learner's cells on the judge: which cell, by its id. */
export interface LabCellError {
  readonly cell: string;
  readonly line: number | null;
  readonly name: string;
  readonly text: string;
}
export interface LabVerdict {
  readonly right: boolean;
  /** What is not right yet. */
  readonly say: WebWords | null;
  readonly error: LabCellError | null;
  /** For a variable: right on the table they see, and on the second one; null where that was not reached. */
  readonly tables: { readonly shown: boolean; readonly other: boolean | null } | null;
  /** The guesses' score on each table; null where that was not reached. */
  readonly score: { readonly shown: number; readonly other: number | null } | null;
  readonly step: LabStep;
  /** Every activity is right. */
  readonly finished: boolean;
}
