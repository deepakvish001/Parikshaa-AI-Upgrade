import { randomBytes } from "node:crypto";
import { asksAbout, isWebQuestion, limitsFor, RESULT_MARKER, runnable, sampleTests, type CodeAnswerGiven, type CodeQuestion, type CodeQuestionKind, type CodeQuestionLanguage, type ShownCodeQuestion } from "@parikshaa/core";
import type { RunRequest, RunResult } from "@parikshaa/runner";
import { inputsLike, seeded, shuffled, small } from "./code-inputs.js";
import { changesOf, probed, saidValues, tooLong, type LineChange, type SaidValue } from "./code-probe.js";

/**
 * The question engine: questions on somebody's own accepted code, made and answered by running that code on the judge
 * (docs/learn/PROOF-BUILD.md, P2; contests ask through it too, P3).
 *
 *   const made = await engine.make({ question, language, source, count: 2, seed });   // [] when no fair one was found
 *   keep `made` on the server; send `made.map(shownQuestion)` to the browser;
 *   answerRight(made[i], given) once the learner has answered.
 *
 * The code is hostile: it runs on the sandboxed runner alone, through its queue, behind every learner's program. `make`
 * may wait long for its turn, so nobody's request waits on it. It throws RunnerUnavailable when the judge could not take
 * it: ask again later.
 */
export interface CodeQuestionAsk {
  /** The problem the code was accepted on. */
  readonly question: CodeQuestion;
  readonly language: string;
  readonly source: string;
  /** At most this many; as many kinds as can be. */
  readonly count: number;
  /** Another seed, other questions. */
  readonly seed: string;
  /** Questions this person was asked before on the problem, and told the answers of: not asked again while the code has others. */
  readonly asked?: readonly ShownCodeQuestion[];
  /** With too few others, those of `asked` come again up to this many in all; `count` when left out. */
  readonly least?: number;
}

/** A question with its answer: the server's alone. Plain JSON, to be kept in a row. */
export interface MadeCodeQuestion extends ShownCodeQuestion {
  readonly answer: readonly string[];
}

export interface CodeQuestionEngine {
  readonly make: (ask: CodeQuestionAsk) => Promise<readonly MadeCodeQuestion[]>;
}

/** Whether questions can be asked of code in this language on this problem; "not yet" otherwise. */
export const canAskAbout = (question: CodeQuestion, language: string): boolean => asksAbout(language) && !isWebQuestion(question);

/**
 * What one `make` may cost the judge (staging has two CPUs): at most this many programs built, each run on a few small
 * inputs, a second at most an input and this long in all.
 */
export const QUESTION_BUDGET = { inputs: 5, changes: 2, wallMs: 12_000 } as const;
/** Each input is run twice: an answer that is not the same each time is no answer. A Python set has another order each time, two of a few: once more. */
const passesOf = (language: CodeQuestionLanguage, source: string): number => (language === "python" && /\bset\s*\(|\{/.test(source) ? 3 : 2);
/** A changed line is tried on at most this many inputs. */
const CHANGE_INPUTS = 5;
/** Code that asks the clock or for chance: its second look comes later, in a run of its own. */
const CHANCE = /rand|time|clock|chrono|Date|nano|uuid|hash\s*\(/;
const LATER_MS = 1_200;
/** Answers there are only two or three of: asked of three inputs at once. */
const FEW = /^(?:yes|no|true|false|0|1|-1|"?(?:im)?possible"?|"?(?:yes|no)"?|"")$/i;
const ANSWER_MAX = 40;
const ANSWER_LINES = 3;

export interface CodeQuestionsOptions {
  /** The runner, through the judge's queue, in the lane of what can wait. */
  readonly run: (request: RunRequest) => Promise<RunResult>;
  /**
   * A question on why the code is as it is, asked and read by an AI, once the owner opens one: left out, there is none,
   * and nothing is asked of a model.
   */
  readonly why?: (ask: CodeQuestionAsk) => Promise<MadeCodeQuestion | null>;
  readonly wait?: (ms: number) => Promise<unknown>;
}

/** What a program gave on each input, or null where it gave nothing to ask about. */
interface Look {
  readonly out: readonly (string | null)[];
  readonly said: readonly (readonly SaidValue[])[];
}

export class CodeQuestions implements CodeQuestionEngine {
  readonly #o: CodeQuestionsOptions;

  constructor(options: CodeQuestionsOptions) {
    this.#o = options;
  }

  make = async (ask: CodeQuestionAsk): Promise<readonly MadeCodeQuestion[]> => {
    const { question, language, source, seed } = ask;
    if (!asksAbout(language) || isWebQuestion(question) || ask.count < 1) return [];
    if (tooLong(source)) return [];
    const samples = sampleTests(question).map((t) => t.input.replace(/\r\n?/g, "\n").trimEnd());
    const asked = askedBefore(ask.asked ?? []);
    const fresh = inputsLike(samples, question.signature, QUESTION_BUDGET.inputs, seed, asked.inputs);
    if (fresh.length === 0) return [];
    // The examples come last: their output is on the problem's page, so they are only among a changed line's options.
    const inputs = [...fresh, ...samples.filter(small).slice(0, 2)];
    const random = seeded(`${seed}/pick`);

    const mark = `pkq${randomBytes(9).toString("hex")}:`;
    const probe = probed(source, language, mark);
    const base = (probe === null ? null : await this.#look(ask, language, probe.source, inputs, mark)) ?? (await this.#look(ask, language, source, inputs, null));
    if (base === null) return [];

    const kinds = shuffled<CodeQuestionKind>(["output", "change", "value"], random);
    const made: MadeCodeQuestion[] = [];
    const used = new Set<number>();
    let changes: readonly LineChange[] | null = null;
    let tries: number = QUESTION_BUDGET.changes;
    const add = async (kind: CodeQuestionKind, before: Asked) => {
      let next: MadeCodeQuestion | null = null;
      if (kind === "output") next = outputQuestion(base, inputs, fresh.length, used, before, random);
      else if (kind === "value") next = valueQuestion(base, inputs, fresh.length, used, before, random);
      else {
        changes ??= oneALine(changesOf(ask.source, language), random);
        const now = changes.filter((c) => !before.changes.has(changeKey(c))).slice(0, tries);
        tries -= now.length;
        next = await this.#changeQuestion(ask, language, base, inputs, now, random);
      }
      if (next !== null) made.push(next);
    };
    for (const kind of kinds) if (made.length < ask.count) await add(kind, asked);
    // A kind this code has no fair question of: another input of the kinds it has.
    for (const kind of ["output", "value"] as const) if (made.length < ask.count) await add(kind, asked);
    // This code has too few that were never asked: better one again than no questions at all.
    const least = Math.min(ask.least ?? ask.count, ask.count);
    if ((ask.asked?.length ?? 0) > 0) for (const kind of ["output", "value", ...(made.some((q) => q.kind === "change") ? [] : (["change"] as const))] as const) if (made.length < least) await add(kind, NONE_ASKED);
    const why = made.length > 0 && this.#o.why !== undefined ? await this.#o.why(ask).catch(() => null) : null;
    return why === null ? made : [...made, why];
  };

  /** The program on every input, more than once each; null when it does not build or was stopped before its end. */
  async #look(ask: CodeQuestionAsk, language: CodeQuestionLanguage, source: string, inputs: readonly string[], mark: string | null): Promise<Look | null> {
    const passes = passesOf(language, ask.source);
    const later = CHANCE.test(ask.source);
    const first = await this.#pass(ask, language, source, inputs, later ? 1 : passes, mark);
    if (first === null || !later) return first === null ? null : agreed(first);
    await (this.#o.wait ?? ((ms: number) => new Promise((done) => setTimeout(done, ms))))(LATER_MS);
    const second = await this.#pass(ask, language, source, inputs, passes - 1, mark);
    return second === null ? null : agreed([...first, ...second]);
  }

  async #pass(ask: CodeQuestionAsk, language: CodeQuestionLanguage, source: string, inputs: readonly string[], passes: number, mark: string | null): Promise<readonly Look[] | null> {
    const prepared = runnable(ask.question, { language, source });
    const limits = limitsFor(ask.question, language);
    const result = await this.#o.run({
      language,
      source: prepared.source,
      tests: Array.from({ length: passes }, (_, p) => inputs.map((input, i) => ({ id: `${p}-${i}`, input: `${input}\n`, expected: "" }))).flat(),
      // Nothing is judged here: a checker of the problem's own would only cost time.
      checker: { kind: "exact" },
      ...(prepared.resultMarker === undefined ? {} : { resultMarker: RESULT_MARKER }),
      limits: { ...limits, timeMs: Math.min(limits.timeMs ?? 2_000, language === "java" ? 2_000 : 1_000) },
      stop: { wallMs: QUESTION_BUDGET.wallMs, timeLimits: 1 },
    });
    if (!result.compiled || result.stopped !== undefined) return null;
    const byId = new Map(result.tests.map((t) => [t.id, t]));
    return Array.from({ length: passes }, (_, p) => {
      const tests = inputs.map((_i, i) => byId.get(`${p}-${i}`));
      return {
        out: tests.map((t) => (t === undefined || t.status === "time_limit" || t.status === "output_limit" || t.status === "memory_limit" ? null : t.status === "runtime_error" ? CRASHED : (t.result ?? t.stdout).replace(/\s+$/, ""))),
        said: tests.map((t) => (t === undefined || mark === null ? [] : saidValues(t.stderr, mark))),
      };
    });
  }

  /** A changed line, and the inputs it is asked of: on exactly one of them the output is another than the code's own. */
  async #changeQuestion(ask: CodeQuestionAsk, language: CodeQuestionLanguage, base: Look, inputs: readonly string[], changes: readonly LineChange[], random: () => number): Promise<MadeCodeQuestion | null> {
    const good = inputs.flatMap((_, i) => (base.out[i] === null || base.out[i] === CRASHED ? [] : [i])).slice(-CHANGE_INPUTS);
    if (good.length < 3) return null;
    for (const change of changes) {
      const now = await this.#look(ask, language, change.source, good.map((i) => inputs[i]!), null);
      if (now === null) continue;
      const other = good.filter((i, k) => now.out[k] !== null && now.out[k] !== base.out[i]);
      const same = good.filter((i, k) => now.out[k] !== null && now.out[k] === base.out[i]);
      if (other.length === 0 || same.length < 2) continue;
      const one = other[Math.floor(random() * other.length)]!;
      const options = shuffled([one, ...shuffled(same, random).slice(0, 3)], random);
      return { kind: "change", inputs: options.map((i) => inputs[i]!), line: change.line, change: { from: change.from, to: change.to }, variable: null, answer: [String(options.indexOf(one))] };
    }
    return null;
  }
}

/** What was asked before, as what must not be asked again: an answer that was told is no question any more. */
interface Asked {
  readonly inputs: ReadonlySet<string>;
  /** The inputs whose output was told. */
  readonly outputs: ReadonlySet<string>;
  /** The values told, by input and variable. */
  readonly values: ReadonlySet<string>;
  readonly changes: ReadonlySet<string>;
}
const NONE_ASKED: Asked = { inputs: new Set(), outputs: new Set(), values: new Set(), changes: new Set() };
const valueKey = (input: string, variable: string | null): string => JSON.stringify([input, variable]);
/** By its text alone: the same line may stand on another in a later solve. */
const changeKey = ({ from, to }: { readonly from: string; readonly to: string }): string => JSON.stringify([from.trim(), to.trim()]);

function askedBefore(questions: readonly ShownCodeQuestion[]): Asked {
  const of = (kind: CodeQuestionKind) => questions.filter((q) => q.kind === kind);
  const outputs = of("output").flatMap((q) => q.inputs);
  const values = of("value").flatMap((q) => q.inputs.map((input) => [input, q.variable] as const));
  return {
    inputs: new Set([...outputs, ...values.map(([input]) => input)]),
    outputs: new Set(outputs),
    values: new Set(values.map(([input, variable]) => valueKey(input, variable))),
    changes: new Set(of("change").flatMap((q) => (q.change === null ? [] : [changeKey(q.change)]))),
  };
}

/** What a program that failed gave: something else than any output. */
const CRASHED = "\u0000failed";

/** The looks as one: only what was the same in every one of them. */
function agreed(looks: readonly Look[]): Look {
  const [first] = looks as readonly [Look, ...Look[]];
  return {
    out: first.out.map((o, i) => (looks.every((l) => l.out[i] === o) ? o : null)),
    said: first.said.map((said, i) => said.filter((s) => looks.every((l) => l.said[i]!.some((x) => x.line === s.line && x.name === s.name && x.value === s.value)))),
  };
}

/** The changes in a chance order, no two of one line next to each other's turn: a second try is about another line. */
function oneALine(changes: readonly LineChange[], random: () => number): readonly LineChange[] {
  const seen = new Set<number>();
  const mixed = shuffled(changes, random);
  const first = mixed.filter((c) => !seen.has(c.line) && seen.add(c.line));
  return [...first, ...mixed.filter((c) => !first.includes(c))];
}

const short = (out: string | null | undefined): out is string => typeof out === "string" && out !== CRASHED && out !== "" && out.length <= ANSWER_MAX && out.split("\n").length <= ANSWER_LINES && !/\d\.\d{4,}|\d[eE][+-]?\d/.test(out);

function outputQuestion(base: Look, inputs: readonly string[], fresh: number, used: Set<number>, asked: Asked, random: () => number): MadeCodeQuestion | null {
  const can = shuffled(inputs.slice(0, fresh).flatMap((_, i) => (!used.has(i) && !asked.outputs.has(inputs[i]!) && short(base.out[i]) ? [i] : [])), random);
  const rich = can.find((i) => !FEW.test(base.out[i]!));
  const chosen = rich !== undefined ? [rich] : can.slice(0, 3);
  // Three of a few answers, not all the same: one guess should not do.
  if (rich === undefined && (chosen.length < 3 || new Set(chosen.map((i) => base.out[i])).size === 1)) {
    const other = can.find((i) => base.out[i] !== base.out[chosen[0] ?? -1]);
    if (chosen.length < 3 || other === undefined) return null;
    chosen[2] = other;
  }
  for (const i of chosen) used.add(i);
  return { kind: "output", inputs: chosen.map((i) => inputs[i]!), line: null, change: null, variable: null, answer: chosen.map((i) => base.out[i]!) };
}

function valueQuestion(base: Look, inputs: readonly string[], fresh: number, used: Set<number>, asked: Asked, random: () => number): MadeCodeQuestion | null {
  const can = shuffled(inputs.slice(0, fresh).flatMap((_, i) => (used.has(i) || base.out[i] === CRASHED || base.out[i] === null ? [] : base.said[i]!.filter((said) => !asked.values.has(valueKey(inputs[i]!, said.name))).map((said) => ({ i, said })))), random);
  // A value that is also what the program prints is asked only when there is no other.
  const one = can.find(({ i, said }) => said.value !== base.out[i] && !/^(?:0|1)$/.test(said.value)) ?? can[0];
  if (one === undefined) return null;
  used.add(one.i);
  return { kind: "value", inputs: [inputs[one.i]!], line: one.said.line, change: null, variable: one.said.name, answer: [one.said.value] };
}

/** What the browser is sent: the question without its answer. */
export const shownQuestion = ({ kind, inputs, line, change, variable }: MadeCodeQuestion): ShownCodeQuestion => ({ kind, inputs, line, change, variable });

const plain = (text: string): string =>
  text
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim().replace(/\s+/g, " "))
    .join("\n")
    .trim();

/** Whether the learner's answer is the code's own. Spaces, and quotes left out around a text, are forgiven. */
export function answerRight(question: MadeCodeQuestion, given: CodeAnswerGiven): boolean {
  return question.answer.length > 0 && question.answer.length === given.length && question.answer.every((answer, i) => sameAnswer(answer, given[i]!));
}

function sameAnswer(answer: string, given: string): boolean {
  const [a, b] = [plain(answer), plain(given)];
  if (a === b) return true;
  try {
    const want: unknown = JSON.parse(a);
    if (typeof want === "string" && want === b) return true;
    if (typeof want === "boolean") return a === b.toLowerCase();
    const got: unknown = JSON.parse(b);
    return JSON.stringify(want) === JSON.stringify(got);
  } catch {
    return false;
  }
}

