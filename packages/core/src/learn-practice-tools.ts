/**
 * Aptitude, core CS, IDE and saved code (TP7): the shapes and pure rules the API, the console and Learn share. Lane G's own file (migration 0108;
 * docs/learn/launch/tp-all/SEAM.md). A client gets its types only (browser.ts), so nothing here reaches the web's
 * first load.
 *
 * - A **topic** (percentages) sits in a section, with theory, a cheat sheet, up to four practice sets and two mocks.
 * - A **set** is a timed paper of the site's choice and number questions: `set` and `mock` belong to a topic;
 *   `module_quiz` and `topic_quiz` follow a lesson, and may have no time limit.
 * - An **attempt** keeps its own paper (the questions, their order and marks) and its end by the server's clock.
 */
import type { Question } from "./domain.js";
import { scoreDeterministic } from "./scoring.js";
import type { TextLanguage } from "./text-language.js";

export const SET_KINDS = ["set", "mock", "module_quiz", "topic_quiz"] as const;
export type SetKind = (typeof SET_KINDS)[number];
/** Of a topic; the other two follow a lesson. */
export const isTopicSet = (kind: SetKind): boolean => kind === "set" || kind === "mock";

export const TOOLS_LIMITS = {
  sets: 4,
  mocks: 2,
  questions: 60,
  minutes: 240,
  marks: 10,
  title: 120,
  summary: 300,
  theory: 60_000,
  cheatSections: 20,
  cheatBytes: 60_000,
  rows: 60,
  columns: 5,
  cell: 600,
  instructions: 12,
  instruction: 300,
  sections: 12,
  topics: 200,
  starter: 4_000,
  /** Saved code, per learner. */
  files: 300,
  folders: 40,
  source: 64_000,
  input: 16_000,
  fileTitle: 80,
  folderName: 60,
} as const;

/** An answer that left the browser before the end may arrive this much after it. */
export const SET_GRACE_MS = 5_000;

/* ---------------- a cheat sheet ---------------- */

export type CheatSection =
  | { readonly type: "table"; readonly title: string; readonly columns: readonly string[]; readonly rows: readonly (readonly string[])[] }
  | { readonly type: "list"; readonly title: string; readonly items: readonly string[] }
  | { readonly type: "faq"; readonly title: string; readonly items: readonly { readonly q: string; readonly a: string }[] }
  | { readonly type: "text"; readonly title: string; readonly text: string };

/** A topic's words in one language. */
export interface TopicText {
  readonly title: string;
  readonly summary: string;
  /** Markdown, with maths between `$…$`, or `$$…$$` on lines of its own. */
  readonly theory: string;
  readonly cheat: readonly CheatSection[];
}

/** What is wrong with a text's maths: a `$` left open, braces that do not pair. Empty: fine. Code and `\$` are skipped. */
export function mathProblems(text: string): readonly string[] {
  const out: string[] = [];
  const plain = text.replace(/```[\s\S]*?(?:```|$)/g, "").replace(/`[^`\n]*`/g, "").replace(/\\\$/g, "");
  const blocks = plain.split("$$");
  if (blocks.length % 2 === 0) out.push("a $$ block is not closed");
  const braces = (tex: string) => {
    let depth = 0;
    for (const c of tex.replace(/\\[{}]/g, "")) {
      if (c === "{") depth++;
      if (c === "}" && --depth < 0) return false;
    }
    return depth === 0;
  };
  blocks.forEach((part, i) => {
    if (i % 2 === 1) {
      if (!braces(part)) out.push(`braces do not pair in: ${part.trim().slice(0, 60)}`);
      return;
    }
    for (const paragraph of part.split(/\n\s*\n/)) {
      const pieces = paragraph.split("$");
      if (pieces.length % 2 === 0) out.push(`a $ is not closed in: ${paragraph.trim().slice(0, 60)} (write \\$ for a dollar)`);
      else pieces.forEach((tex, j) => (j % 2 === 1 && !braces(tex) ? out.push(`braces do not pair in: ${tex.slice(0, 60)}`) : undefined));
    }
  });
  return out;
}

/** Addresses under Learn's `aptitude` that are pages of their own, so no topic may take them. */
export const RESERVED_TOPICS: readonly string[] = ["questions", "misses"];

export function topicTextProblems(text: TopicText, at = ""): readonly string[] {
  const out: string[] = [];
  const maths = (value: string, where: string) => out.push(...mathProblems(value).map((p) => `${at}${where}: ${p}`));
  if (text.title.trim() === "") out.push(`${at}title: a title is needed`);
  maths(text.theory, "theory");
  text.cheat.forEach((section, i) => {
    const where = `cheat[${i + 1}]`;
    if (section.title.trim() === "") out.push(`${at}${where}: a title is needed`);
    if (section.type === "table") {
      if (section.rows.some((row) => row.length !== section.columns.length)) out.push(`${at}${where}: every row needs ${section.columns.length} cells`);
      section.rows.flat().forEach((cell) => maths(cell, where));
    } else if (section.type === "list") section.items.forEach((item) => maths(item, where));
    else if (section.type === "faq") section.items.forEach((item) => maths(item.a, where));
    else maths(section.text, where);
  });
  return out;
}

/* ---------------- a set's paper and its marks ---------------- */

/** One question of a paper: the problem, its marks, and what a wrong answer takes away. */
export interface PaperItem {
  readonly problemId: string;
  readonly marks: number;
  readonly negative: number;
}

export type Answers = Readonly<Record<string, string>>;

export interface MarkedItem {
  /** Its place in the paper, from 0. */
  readonly at: number;
  /** `void`: the question was taken off the site while the attempt ran; it counts for nobody. */
  readonly outcome: "right" | "partly" | "wrong" | "skipped" | "void";
  readonly awarded: number;
}

export interface SetMark {
  readonly score: number;
  readonly maxScore: number;
  readonly right: number;
  readonly wrong: number;
  readonly skipped: number;
  readonly items: readonly MarkedItem[];
}

const cents = (n: number): number => Math.round(n * 100) / 100;

/** Mark a paper: by the site's own keys, with the paper's marks. A blank takes nothing away; the total is never below 0. */
export function markPaper(paper: readonly PaperItem[], answers: Answers, questions: ReadonlyMap<string, Question>): SetMark {
  const items = paper.map((item, at): MarkedItem => {
    const question = questions.get(item.problemId);
    if (question === undefined || (question.kind !== "mcq" && question.kind !== "numeric")) return { at, outcome: "void", awarded: 0 };
    const answer = answers[String(at)] ?? "";
    if (answer.trim() === "") return { at, outcome: "skipped", awarded: 0 };
    // The question's own marks and penalty are the bank's: here only what share of it was right.
    const { negativeMarks: _, ...own } = question;
    const scored = scoreDeterministic(own as Question, answer);
    const share = scored === null || question.maxScore <= 0 ? 0 : scored.score / question.maxScore;
    if (share >= 1) return { at, outcome: "right", awarded: item.marks };
    if (share > 0) return { at, outcome: "partly", awarded: cents(item.marks * share) };
    return { at, outcome: "wrong", awarded: item.negative === 0 ? 0 : -item.negative };
  });
  const count = (outcome: MarkedItem["outcome"]) => items.filter((i) => i.outcome === outcome).length;
  return {
    score: Math.max(0, cents(items.reduce((sum, i) => sum + i.awarded, 0))),
    maxScore: paper.reduce((sum, item, at) => sum + (items[at]!.outcome === "void" ? 0 : item.marks), 0),
    right: count("right"),
    wrong: count("wrong") + count("partly"),
    skipped: count("skipped"),
    items,
  };
}

/** The same paper in an order of this attempt's own (`seed`: its id), the same each time it is asked. */
export function shufflePaper<T>(paper: readonly T[], seed: string): readonly T[] {
  let state = 2166136261;
  for (const c of seed) state = Math.imul(state ^ c.charCodeAt(0), 16777619) >>> 0;
  const next = () => {
    state = (Math.imul(state, 1664525) + 1013904223) >>> 0;
    return state / 2 ** 32;
  };
  const out = [...paper];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(next() * (i + 1));
    [out[i], out[j]] = [out[j]!, out[i]!];
  }
  return out;
}

/* ---------------- the site's settings for these screens ---------------- */

export const IDE_LANGUAGES = ["cpp", "java", "python", "javascript", "c"] as const;
export type IdeLanguage = (typeof IDE_LANGUAGES)[number];

export interface AptitudeSection {
  readonly id: string;
  readonly title: string;
  readonly on: boolean;
}

export interface ToolSettings {
  readonly aptitude: {
    readonly title: string;
    readonly subtitle: string;
    readonly sections: readonly AptitudeSection[];
    /** "Before you start", ticked off one by one; a set may have its own. */
    readonly instructions: readonly string[];
  };
  readonly ide: {
    /** Offered, in this order; the first is where a new learner starts. */
    readonly languages: readonly IdeLanguage[];
    /** What a new tab holds, by language; one left out has the built-in program. */
    readonly starters: Readonly<Partial<Record<IdeLanguage, string>>>;
  };
  readonly coreCs: {
    /** The catalog's hub the screen shows. */
    readonly hub: string;
    readonly practiceTitle: string;
  };
}

export const IDE_STARTERS: Readonly<Record<IdeLanguage, string>> = {
  cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    cout << "Hello, world!" << endl;\n    return 0;\n}\n',
  c: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, world!\\n");\n    return 0;\n}\n',
  java: 'public class Main {\n    public static void main(String[] args) {\n        System.out.println("Hello, world!");\n    }\n}\n',
  python: 'print("Hello, world!")\n',
  javascript: 'console.log("Hello, world!");\n',
};

export const DEFAULT_TOOL_SETTINGS: ToolSettings = {
  aptitude: {
    title: "Aptitude, topic by topic",
    subtitle: "Read the theory, keep the cheat sheet close, then practise against the clock.",
    sections: [
      { id: "quantitative", title: "Quantitative", on: true },
      { id: "logical", title: "Logical", on: true },
      { id: "verbal", title: "Verbal", on: true },
    ],
    instructions: [
      "Read each question to its end before you answer.",
      "Work alone: no notes, no internet and no AI help until you hand it in.",
      "Where one option is right, choose one.",
      "Where several are right, choose all of them: a part of the answer does not get full marks.",
      "The clock runs on our server. Closing the page does not stop it.",
      "You can change an answer until you hand it in or the time ends.",
    ],
  },
  ide: { languages: ["cpp", "java", "python", "javascript", "c"], starters: {} },
  coreCs: { hub: "core-cs", practiceTitle: "Practise what you read" },
};

const record = (value: unknown): Record<string, unknown> => (typeof value === "object" && value !== null && !Array.isArray(value) ? (value as Record<string, unknown>) : {});
const words = (value: unknown, fallback: string, max: number): string => (typeof value === "string" && value.trim() !== "" ? value.trim().slice(0, max) : fallback);
const SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

/** Any stored value as settings, without throwing: what is missing or wrong is the default's. */
export function readToolSettings(value: unknown): ToolSettings {
  const D = DEFAULT_TOOL_SETTINGS;
  const L = TOOLS_LIMITS;
  const { aptitude: a, ide: i, coreCs: c } = record(value);
  const apt = record(a);
  const ide = record(i);
  const cs = record(c);
  const seen = new Set<string>();
  const sections = (Array.isArray(apt.sections) ? apt.sections : []).flatMap((s): AptitudeSection[] => {
    const { id, title, on } = record(s);
    if (typeof id !== "string" || !SLUG.test(id) || seen.has(id)) return [];
    seen.add(id);
    return [{ id, title: words(title, id, L.title), on: on !== false }];
  });
  const instructions = (Array.isArray(apt.instructions) ? apt.instructions : []).filter((x): x is string => typeof x === "string" && x.trim() !== "").map((x) => x.trim().slice(0, L.instruction));
  const languages = [...new Set(Array.isArray(ide.languages) ? ide.languages : [])].filter((x): x is IdeLanguage => (IDE_LANGUAGES as readonly unknown[]).includes(x));
  const starters = Object.fromEntries(Object.entries(record(ide.starters)).filter(([k, v]) => (IDE_LANGUAGES as readonly string[]).includes(k) && typeof v === "string" && v !== "" && v.length <= L.starter));
  return {
    aptitude: {
      title: words(apt.title, D.aptitude.title, L.title),
      subtitle: typeof apt.subtitle === "string" ? apt.subtitle.trim().slice(0, L.summary) : D.aptitude.subtitle,
      sections: sections.length > 0 ? sections.slice(0, L.sections) : D.aptitude.sections,
      instructions: instructions.length > 0 ? instructions.slice(0, L.instructions) : D.aptitude.instructions,
    },
    ide: { languages: languages.length > 0 ? languages : D.ide.languages, starters },
    coreCs: { hub: typeof cs.hub === "string" && SLUG.test(cs.hub) ? cs.hub : D.coreCs.hub, practiceTitle: words(cs.practiceTitle, D.coreCs.practiceTitle, L.title) },
  };
}

/* ---------------- what a learner reads ---------------- */

/** Where the learner stands with a set. */
export interface SetStanding {
  readonly open: boolean;
  readonly taken: number;
  /** Percent. Null: none yet, or how one went waits for a contest that asks the same question. */
  readonly best: number | null;
}

export interface SetCard {
  readonly id: string;
  readonly kind: SetKind;
  /** 1 to 4 for a set, 1 or 2 for a mock; null for a quiz. */
  readonly number: number | null;
  readonly title: string;
  readonly questions: number;
  readonly minutes: number | null;
  readonly standing: SetStanding | null;
}

export interface TopicCard {
  readonly slug: string;
  readonly section: string;
  readonly title: string;
  readonly summary: string;
  readonly textLanguage: TextLanguage;
  readonly theory: boolean;
  readonly cheat: boolean;
  readonly sets: readonly SetCard[];
  /** Every practice set handed in at least once. */
  readonly done: boolean;
}

export interface AptitudeHub {
  readonly title: string;
  readonly subtitle: string;
  readonly sections: readonly { readonly id: string; readonly title: string }[];
  readonly topics: readonly TopicCard[];
}

export interface TopicPage extends TopicCard {
  readonly text: { readonly theory: string; readonly cheat: readonly CheatSection[] };
  readonly videoUrl: string | null;
  readonly textLanguages: readonly TextLanguage[];
}

/** A finished attempt in a list. */
export interface AttemptLine {
  readonly id: string;
  /** Null while a contest with one of its questions runs. */
  readonly score: number | null;
  readonly maxScore: number;
  readonly submittedAt: string;
}

export interface SetIntro extends SetCard {
  readonly summary: string;
  readonly instructions: readonly string[];
  readonly maxScore: number;
  readonly negative: boolean;
  readonly passPercent: number | null;
  readonly textLanguage: TextLanguage;
  /** Its topic, or the lesson it follows. */
  readonly topic: { readonly slug: string; readonly title: string } | null;
  readonly attempts: readonly AttemptLine[];
}

/* ---------------- saved code ---------------- */

export interface CodeFolder {
  readonly id: string;
  readonly name: string;
  readonly files: number;
}

export interface SavedFile {
  readonly id: string;
  readonly folderId: string | null;
  readonly title: string;
  readonly language: IdeLanguage;
  readonly bytes: number;
  readonly version: number;
  readonly updatedAt: string;
}

export interface SavedFileFull extends SavedFile {
  readonly source: string;
  readonly input: string;
}
