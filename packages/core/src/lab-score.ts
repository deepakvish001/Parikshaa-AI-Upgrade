import type { LabColumnValues, LabValue } from "./lab-check.js";
import type { WebWords } from "./web-checks.js";

/**
 * A model's guesses, scored (docs/learn/DATA-LABS.md §4c). The learner's cells make one guess for each row of a table that
 * has no answers in it; the answers are ours and never go to the judge, so the score is worked out here, from what came
 * back. The figures are scikit-learn's own, ties and all, so the learner's notebook says the same.
 */
export const LAB_METRICS = {
  mae: { lower: true, name: { en: "mean absolute error", hg: "average galti (MAE)" } },
  rmse: { lower: true, name: { en: "root mean squared error", hg: "RMSE" } },
  accuracy: { lower: false, name: { en: "accuracy", hg: "accuracy" } },
  f1: { lower: false, name: { en: "F1", hg: "F1" } },
  auc: { lower: false, name: { en: "area under the ROC curve", hg: "ROC AUC" } },
  ap: { lower: false, name: { en: "average precision", hg: "average precision" } },
} as const satisfies Readonly<Record<string, { readonly lower: boolean; readonly name: WebWords }>>;
export type LabMetric = keyof typeof LAB_METRICS;

/** What a variable's guesses are held to. `content` and `other`: the right answers for each table's rows, one a line. Never shown. */
export interface LabScoring {
  readonly metric: LabMetric;
  /** The score that is enough: this or less where less is better, else this or more. */
  readonly bar: number;
  readonly content: string;
  readonly other: string;
}

export const truthOf = (text: string): readonly string[] => text.trimEnd().split("\n").map((line) => line.trim());
export const passesBar = (metric: LabMetric, bar: number, value: number): boolean => (LAB_METRICS[metric].lower ? value <= bar : value >= bar);
/** Whether `a` is the better of two scores. */
export const betterScore = (metric: LabMetric, a: number, b: number): boolean => (LAB_METRICS[metric].lower ? a < b : a > b);
/** A score as it is told: errors as amounts, shares to three places. Rounded away from the bar, so one that is not enough never reads as if it were. */
export function scoreText(metric: LabMetric, value: number): string {
  const rounded = rough(metric, value);
  return LAB_METRICS[metric].lower ? rounded.toLocaleString("en-IN") : rounded.toFixed(3);
}

function rough(metric: LabMetric, value: number): number {
  const { lower } = LAB_METRICS[metric];
  const unit = lower ? (Math.abs(value) >= 100 ? 1 : 100) : 1000;
  return (lower ? Math.ceil(value * unit - 1e-9) : Math.floor(value * unit + 1e-9)) / unit;
}

/** A score as a learner is told it: no finer than their page shows, and on the side of the bar it is on. */
export function scoreTold(metric: LabMetric, bar: number, value: number): number {
  const told = rough(metric, value);
  return passesBar(metric, bar, value) && !passesBar(metric, bar, told) ? bar : told;
}

const both = (en: string, hg: string): WebWords => ({ en, hg });
type Guess = number | string | boolean | null;
const guessesOf = (c: LabColumnValues, n: number): readonly Guess[] => (c.k === "none" ? Array.from({ length: n }, () => null) : c.k === "number" || c.k === "bool" ? c.v : c.c.map((i) => c.d[i] ?? null));

/** The ranks of values, smallest first, those alike sharing the middle one. */
function ranks(values: readonly number[]): readonly number[] {
  const order = values.map((_, i) => i).sort((a, b) => values[a]! - values[b]!);
  const out = new Array<number>(values.length);
  for (let from = 0; from < order.length; ) {
    let to = from;
    while (to + 1 < order.length && values[order[to + 1]!] === values[order[from]!]) to++;
    for (let i = from; i <= to; i++) out[order[i]!] = (from + to) / 2 + 1;
    from = to + 1;
  }
  return out;
}

function averagePrecision(truth: readonly number[], guess: readonly number[]): number {
  const order = guess.map((_, i) => i).sort((a, b) => guess[b]! - guess[a]!);
  const all = truth.reduce((n, t) => n + t, 0);
  let [hits, sum] = [0, 0];
  for (let from = 0; from < order.length; ) {
    let to = from;
    let more = truth[order[from]!]!;
    // Rows with one guess are caught together, or not at all.
    while (to + 1 < order.length && guess[order[to + 1]!] === guess[order[from]!]) more += truth[order[++to]!]!;
    hits += more;
    sum += (more / all) * (hits / (to + 1));
    from = to + 1;
  }
  return sum;
}

/** The score of a variable's guesses, or in words why it has none. */
export function labScore(scoring: Pick<LabScoring, "metric">, name: string, got: LabValue, answers: readonly string[]): number | WebWords {
  const called = `\`${name}\``;
  const { metric } = scoring;
  const column = got.t === "list" || got.t === "series" ? got.columns[0] : got.t === "table" && got.columns.length === 1 ? got.columns[0] : undefined;
  if (got.cut) return both(`${called} is too large to be checked.`, `${called} itna bada hai ki jaancha nahi ja sakta.`);
  if (column === undefined) return both(`${called} should be one guess for each row: a list, an array or a Series.`, `${called} me har row ke liye ek anumaan hona chahiye: list, array ya Series.`);
  if (got.n !== answers.length) return both(`${called} has ${got.n.toLocaleString("en-IN")} guesses. There are ${answers.length.toLocaleString("en-IN")} rows to guess for.`, `${called} me ${got.n.toLocaleString("en-IN")} anumaan hain. ${answers.length.toLocaleString("en-IN")} rows ke liye anumaan chahiye.`);
  const guesses = guessesOf(column, got.n);
  const empty = guesses.filter((g) => g === null || g === "inf" || g === "-inf").length;
  if (empty > 0) return both(`${empty.toLocaleString("en-IN")} guesses in ${called} are empty or endless (NaN, inf).`, `${called} me ${empty.toLocaleString("en-IN")} anumaan khaali ya anant hain (NaN, inf).`);
  if (metric === "accuracy") {
    const plain = (g: Guess) => (typeof g === "boolean" ? String(Number(g)) : String(g));
    return guesses.filter((g, i) => plain(g) === answers[i]).length / answers.length;
  }
  if (guesses.some((g) => typeof g === "string")) return both(`${called} holds text. Each guess should be a number.`, `${called} me text hai. Har anumaan ek number hona chahiye.`);
  const guess = guesses.map(Number);
  const truth = answers.map(Number);
  const sum = (of: (i: number) => number) => truth.reduce((n, _, i) => n + of(i), 0);
  switch (metric) {
    case "mae":
      return sum((i) => Math.abs(guess[i]! - truth[i]!)) / truth.length;
    case "rmse":
      return Math.sqrt(sum((i) => (guess[i]! - truth[i]!) ** 2) / truth.length);
    case "f1": {
      if (guess.some((g) => g !== 0 && g !== 1)) return both(`${called} should say 1 or 0 for each row, not a chance in between.`, `${called} me har row ke liye 1 ya 0 hona chahiye, beech ka chance nahi.`);
      const hits = sum((i) => (guess[i] === 1 && truth[i] === 1 ? 1 : 0));
      const said = sum((i) => guess[i]!) + sum((i) => truth[i]!);
      return said === 0 ? 0 : (2 * hits) / said;
    }
    case "auc": {
      const [r, ones] = [ranks(guess), sum((i) => truth[i]!)];
      return (sum((i) => r[i]! * truth[i]!) - (ones * (ones + 1)) / 2) / (ones * (truth.length - ones));
    }
    case "ap":
      return averagePrecision(truth, guess);
  }
}

/** What is wrong with a scoring whose schema has passed; empty when nothing is. */
export function scoringProblems(s: LabScoring): string[] {
  const out: string[] = [];
  for (const which of ["content", "other"] as const) {
    const answers = truthOf(s[which]);
    if (answers.length < 50) out.push(`score ${which}: ${answers.length} answers, at least 50`);
    if (answers.some((a) => a === "")) out.push(`score ${which}: an empty line`);
    if (s.metric !== "accuracy" && answers.some((a) => !Number.isFinite(Number(a)))) out.push(`score ${which}: an answer that is no number`);
    if (["f1", "auc", "ap"].includes(s.metric) && (new Set(answers).size !== 2 || answers.some((a) => a !== "0" && a !== "1"))) out.push(`score ${which}: ${s.metric} needs both 0 and 1, and nothing else`);
  }
  if (truthOf(s.content).join() === truthOf(s.other).join()) out.push("score: the second table's answers are the first's");
  if (!LAB_METRICS[s.metric].lower && (s.bar <= 0 || s.bar > 1)) out.push("score: the bar is a share, above 0 and at most 1");
  return out;
}
