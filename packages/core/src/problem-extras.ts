/**
 * A problem's extras (TUF-PARITY-PLAN §4 TP1, migration 0100; docs/learn/launch/tp1/map-problem.md §1.3): what the
 * content format carries beyond the statement and the editorial, projected onto the live row when an item is
 * published (`practice_problems.extras`, its Hinglish at `translations->'hi-Latn'->'extras'`) so Learn never reads a
 * draft. Every hint rung, the approaches, related problems, topics and patterns, the companies the content claims,
 * and (format v1.2) a predict-the-output question, doubts, interview follow-ups, facts and a video.
 *
 * `publicExtras` is the one rule for what a learner is served: the predict question without its answer, follow-up
 * answers, approaches and the video only once the editorial is open (its own lock, practice.ts `#editorialOpen`),
 * and nothing of the kind while a contest it was opened from runs.
 *
 * Pure and shared: the API projects and serves it, the console edits it, Learn reads it.
 */

export const PROBLEM_LEVELS = ["L0", "L1", "L2", "L3", "L4"] as const;
export type ProblemLevel = (typeof PROBLEM_LEVELS)[number];

export interface ProblemApproach {
  /** "Brute force", "Better", "Optimal", or the author's own. */
  readonly name: string;
  readonly time: string;
  readonly space: string;
  readonly summary: string;
}

/** A company the content says asked it, and where that is from (learners see staff reports instead; owner default). */
export interface ProblemCompanyClaim {
  readonly name: string;
  readonly source: string;
}

/** "Now your turn": what does this print? Four options, one right. */
export interface ProblemPredict {
  readonly input: string;
  readonly options: readonly [string, string, string, string];
  readonly answer: 0 | 1 | 2 | 3;
  readonly why: string;
}

export interface ProblemQA {
  readonly q: string;
  readonly a: string;
}

/** An interviewer's next question; its answer may wait. */
export interface ProblemFollowUp {
  readonly q: string;
  readonly a: string | null;
}

export interface ProblemExtras {
  /** Every rung, the first being `practice_problems.hint` (kept for the tutor). */
  readonly hints: readonly string[];
  readonly approaches: readonly ProblemApproach[];
  /** Similar problems' slugs. */
  readonly related: readonly string[];
  readonly topics: readonly string[];
  readonly patterns: readonly string[];
  readonly companies: readonly ProblemCompanyClaim[];
  readonly predict: ProblemPredict | null;
  readonly doubts: readonly ProblemQA[];
  readonly followUps: readonly ProblemFollowUp[];
  readonly facts: readonly string[];
  /** A solution video: shown once the editorial is open; played inside Learn only from learn-config `video.hosts`. */
  readonly video: { readonly url: string } | null;
}

export const EMPTY_PROBLEM_EXTRAS: ProblemExtras = {
  hints: [],
  approaches: [],
  related: [],
  topics: [],
  patterns: [],
  companies: [],
  predict: null,
  doubts: [],
  followUps: [],
  facts: [],
  video: null,
};

export const PROBLEM_EXTRAS_LIMITS = {
  hints: 10,
  hint: 2_000,
  approaches: 6,
  approachName: 60,
  /** An approach's time or space line: the content format sets no cap, and launch problems explain theirs (up to ~90 characters). */
  complexity: 200,
  approachSummary: 4_000,
  related: 20,
  tags: 20,
  tag: 60,
  companies: 40,
  companyName: 120,
  companySource: 300,
  predictInput: 4_000,
  option: 500,
  why: 2_000,
  doubts: 20,
  question: 500,
  answer: 4_000,
  followUps: 20,
  facts: 10,
  fact: 600,
  url: 500,
  /** The whole projection, as migration 0100 holds it. */
  bytes: 200_000,
} as const;

const L = PROBLEM_EXTRAS_LIMITS;
const SLUG = /^[a-z0-9][a-z0-9-]{0,78}[a-z0-9]$/;
const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);
const text = (value: unknown, max: number): string | null => (typeof value === "string" && value.trim() !== "" && value.length <= max ? value : null);

function list<T>(value: unknown, max: number, at: string, problems: string[], read: (v: unknown, i: number) => T | null): readonly T[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value) || value.length > max) {
    problems.push(`${at}: at most ${max}`);
    return [];
  }
  const out: T[] = [];
  value.forEach((v, i) => {
    const r = read(v, i);
    if (r !== null) out.push(r);
  });
  return out;
}

/** The extras read: what is right is kept, the rest dropped; `problems` names what is wrong. Never throws. */
export function readProblemExtras(input: unknown, problems: string[] = []): ProblemExtras {
  if (input === undefined || input === null) return EMPTY_PROBLEM_EXTRAS;
  if (!isRecord(input)) {
    problems.push("extras: an object");
    return EMPTY_PROBLEM_EXTRAS;
  }
  const str = (at: string, max: number) => (v: unknown, i: number) => {
    const t = text(v, max);
    if (t === null) problems.push(`${at}[${i}]: 1 to ${max} characters`);
    return t;
  };
  const qa = (at: string, needAnswer: boolean) => (v: unknown, i: number) => {
    const q = isRecord(v) ? text(v["q"], L.question) : null;
    const rawA = isRecord(v) ? v["a"] ?? null : null;
    const a = rawA === null ? null : text(rawA, L.answer);
    if (q === null) problems.push(`${at}[${i}].q: 1 to ${L.question} characters`);
    if ((needAnswer || rawA !== null) && a === null) problems.push(`${at}[${i}].a: 1 to ${L.answer} characters`);
    return q === null || (a === null && (needAnswer || rawA !== null)) ? null : { q, a };
  };
  const hints = list(input["hints"], L.hints, "hints", problems, str("hints", L.hint));
  const approaches = list(input["approaches"], L.approaches, "approaches", problems, (v, i) => {
    const name = isRecord(v) ? text(v["name"], L.approachName) : null;
    const time = isRecord(v) ? text(v["time"], L.complexity) : null;
    const space = isRecord(v) ? text(v["space"], L.complexity) : null;
    const summary = isRecord(v) ? text(v["summary"], L.approachSummary) : null;
    if (name === null || time === null || space === null || summary === null) {
      problems.push(`approaches[${i}]: a name, time, space and summary`);
      return null;
    }
    return { name, time, space, summary };
  });
  const related = list(input["related"], L.related, "related", problems, (v, i) => {
    if (typeof v === "string" && SLUG.test(v)) return v;
    problems.push(`related[${i}]: a problem's slug`);
    return null;
  });
  const topics = list(input["topics"], L.tags, "topics", problems, str("topics", L.tag));
  const patterns = list(input["patterns"], L.tags, "patterns", problems, str("patterns", L.tag));
  const companies = list(input["companies"], L.companies, "companies", problems, (v, i) => {
    const name = isRecord(v) ? text(v["name"], L.companyName) : null;
    const source = isRecord(v) ? text(v["source"], L.companySource) : null;
    if (name === null || source === null) {
      problems.push(`companies[${i}]: a name and a source`);
      return null;
    }
    return { name, source };
  });
  let predict: ProblemPredict | null = null;
  const p = input["predict"] ?? null;
  if (p !== null) {
    const inputText = isRecord(p) ? text(p["input"], L.predictInput) : null;
    const options = isRecord(p) && Array.isArray(p["options"]) ? p["options"].map((o) => text(o, L.option)) : [];
    const answer = isRecord(p) ? p["answer"] : null;
    const why = isRecord(p) ? text(p["why"], L.why) : null;
    const before = problems.length;
    if (inputText === null) problems.push(`predict.input: 1 to ${L.predictInput} characters`);
    if (options.length !== 4 || options.some((o) => o === null)) problems.push(`predict.options: four, each 1 to ${L.option} characters`);
    else if (new Set(options).size !== 4) problems.push("predict.options: four different ones");
    if (answer !== 0 && answer !== 1 && answer !== 2 && answer !== 3) problems.push("predict.answer: 0, 1, 2 or 3");
    if (why === null) problems.push(`predict.why: 1 to ${L.why} characters`);
    if (problems.length === before) predict = { input: inputText!, options: options as unknown as ProblemPredict["options"], answer: answer as ProblemPredict["answer"], why: why! };
  }
  const doubts = list(input["doubts"], L.doubts, "doubts", problems, qa("doubts", true)) as readonly ProblemQA[];
  const followUps = list(input["followUps"], L.followUps, "followUps", problems, qa("followUps", false));
  const facts = list(input["facts"], L.facts, "facts", problems, str("facts", L.fact));
  let video: ProblemExtras["video"] = null;
  const v = input["video"] ?? null;
  if (v !== null) {
    const url = isRecord(v) ? v["url"] : null;
    if (typeof url === "string" && url.length <= L.url && /^https:\/\/[^\s/@]+(\/\S*)?$/.test(url)) video = { url };
    else problems.push("video.url: an https link");
  }
  const out: ProblemExtras = { hints, approaches, related, topics, patterns, companies, predict, doubts, followUps, facts, video };
  if (JSON.stringify(out).length > L.bytes) {
    problems.push(`extras: at most ${L.bytes} characters in all`);
    return EMPTY_PROBLEM_EXTRAS;
  }
  return out;
}

/** What is wrong with extras a person writes; empty when they are right. */
export function problemExtrasProblems(input: unknown): readonly string[] {
  const problems: string[] = [];
  readProblemExtras(input, problems);
  return problems;
}

/** Any stored value as extras (null, '{}', an older shape all read). */
export const normalizeProblemExtras = (input: unknown): ProblemExtras => readProblemExtras(input);

/**
 * The extras' text in the other language (`translations[lang].extras`): the same lists, the same order; only text.
 * The predict's answer, related slugs and the video are the base's in every language.
 */
export interface ProblemExtrasText {
  readonly hints?: readonly string[];
  readonly approaches?: readonly { readonly name?: string; readonly summary?: string }[];
  readonly predict?: { readonly input?: string; readonly options?: readonly string[]; readonly why?: string };
  readonly doubts?: readonly { readonly q?: string; readonly a?: string }[];
  readonly followUps?: readonly { readonly q?: string; readonly a?: string }[];
  readonly facts?: readonly string[];
}

/** The extras in a reading language: each text from the overlay where it has one at the same place, else the base's. */
export function overlayProblemExtras(base: ProblemExtras, overlay: unknown): ProblemExtras {
  if (!isRecord(overlay)) return base;
  const at = (list: unknown, i: number): unknown => (Array.isArray(list) ? list[i] : undefined);
  const pick = (v: unknown, fallback: string): string => (typeof v === "string" && v.trim() !== "" ? v : fallback);
  const field = (v: unknown, key: string): unknown => (isRecord(v) ? v[key] : undefined);
  const p = overlay["predict"];
  return {
    ...base,
    hints: base.hints.map((h, i) => pick(at(overlay["hints"], i), h)),
    approaches: base.approaches.map((a, i) => ({ ...a, name: pick(field(at(overlay["approaches"], i), "name"), a.name), summary: pick(field(at(overlay["approaches"], i), "summary"), a.summary) })),
    predict:
      base.predict === null
        ? null
        : {
            ...base.predict,
            input: pick(field(p, "input"), base.predict.input),
            options: base.predict.options.map((o, i) => pick(at(field(p, "options"), i), o)) as unknown as ProblemPredict["options"],
            why: pick(field(p, "why"), base.predict.why),
          },
    doubts: base.doubts.map((d, i) => ({ q: pick(field(at(overlay["doubts"], i), "q"), d.q), a: pick(field(at(overlay["doubts"], i), "a"), d.a) })),
    followUps: base.followUps.map((f, i) => ({ q: pick(field(at(overlay["followUps"], i), "q"), f.q), a: f.a === null ? null : pick(field(at(overlay["followUps"], i), "a"), f.a) })),
    facts: base.facts.map((f, i) => pick(at(overlay["facts"], i), f)),
  };
}

/** What a learner is served of a problem's extras. */
export interface PublicProblemExtras {
  readonly hints: readonly string[];
  readonly hintCount: number;
  /** Without its answer: checked by POST …/predict. */
  readonly predict: { readonly input: string; readonly options: readonly [string, string, string, string] } | null;
  readonly doubts: readonly ProblemQA[];
  readonly facts: readonly string[];
  /** Answers once the editorial is open. */
  readonly followUps: readonly ProblemFollowUp[];
  /** Once the editorial is open. */
  readonly approaches: readonly ProblemApproach[];
  /** Once the editorial is open. */
  readonly video: { readonly url: string } | null;
  readonly topics: readonly string[];
  readonly patterns: readonly string[];
}

/**
 * The learner's projection (the one rule): the predict question without answer or why; follow-up answers,
 * approaches and the video only once the editorial is open; while a contest it was opened from runs, only the
 * statement's own things (no hints, no predict, no follow-ups, no approaches, no video).
 */
export function publicExtras(extras: ProblemExtras, state: { readonly editorialOpen: boolean; readonly contestRunning: boolean }): PublicProblemExtras {
  if (state.contestRunning)
    return { hints: [], hintCount: 0, predict: null, doubts: [], facts: [], followUps: [], approaches: [], video: null, topics: extras.topics, patterns: extras.patterns };
  const open = state.editorialOpen;
  return {
    hints: extras.hints,
    hintCount: extras.hints.length,
    predict: extras.predict === null ? null : { input: extras.predict.input, options: extras.predict.options },
    doubts: extras.doubts,
    facts: extras.facts,
    followUps: extras.followUps.map((f) => ({ q: f.q, a: open ? f.a : null })),
    approaches: open ? extras.approaches : [],
    video: open ? extras.video : null,
    topics: extras.topics,
    patterns: extras.patterns,
  };
}

/** A predict answer checked: right or not, then the answer and why (POST …/predict). */
export function checkPredict(predict: ProblemPredict, choice: number): { readonly correct: boolean; readonly answer: 0 | 1 | 2 | 3; readonly why: string } {
  return { correct: choice === predict.answer, answer: predict.answer, why: predict.why };
}
