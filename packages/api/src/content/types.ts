import type { LabKit, LabSubject, NextStep, ProjectKit, ServerPackage, ServerSeed, ServerStep, StoredTests, TextLanguage, WebRuns, WebStep, WebWords } from "@parikshaa/core";

/**
 * The content format's items as TypeScript reads them (docs/content/schema,
 * CONTENT-FORMAT.md). Only what the bulk upload's gates and its publishing
 * read is typed; the schema checks everything else. An item reaches these
 * types only after it has passed its schema.
 *
 * The language codes are `@parikshaa/core`'s (text-language.ts, plan D12),
 * one type for the API, the web and the console.
 */

export type { Bi, TextLanguage } from "@parikshaa/core";
export type CodeLanguage = "c" | "cpp" | "java" | "python" | "javascript" | "bash";
export type RunLanguage = CodeLanguage | "sql";
export type Level = "L0" | "L1" | "L2" | "L3" | "L4";
export type Difficulty = "easy" | "medium" | "hard";

export type ContentChecker =
  | { readonly kind: "exact" | "tokens" | "unordered" }
  | { readonly kind: "numbers"; readonly tolerance: number }
  | { readonly kind: "custom"; readonly source: string };

export interface Tags {
  readonly topics: readonly string[];
  readonly patterns?: readonly string[];
  readonly extra?: readonly string[];
  readonly companies?: readonly { readonly name: string; readonly source: string; readonly verified: true }[];
}

export interface Placement {
  readonly track: string;
  readonly module: string;
  readonly position: number;
}

export interface Variants {
  readonly params: readonly { readonly name: string; readonly description: string }[];
  readonly sets: readonly Readonly<Record<string, unknown>>[];
}

export interface Visual {
  readonly id: string;
  readonly kind: string;
  readonly alt: string;
  readonly data: Readonly<Record<string, unknown>>;
}

export interface EditorialLength {
  readonly form: "standard" | "long";
  readonly target_words: number;
}

export interface IoTest {
  readonly id: string;
  readonly input: string;
  readonly expected: string;
  readonly hidden: boolean;
  readonly weight?: number;
  readonly milestone?: string;
}

/** v1.1 (plan D20, VF29): what a lesson's hands-on test is for. A DSA problem's test_plan has its own groups. */
export type HandsOnTestGroup = "samples" | "minimal" | "boundary" | "edge" | "random";

/** v1.1 (F3 §3.2): a picture the item shows where its Markdown says `[[img:<key>]]`: a bundle file or a library picture. */
export interface MediaRef {
  readonly key: string;
  readonly file?: string;
  readonly media?: string;
  readonly alt: string;
  readonly caption?: string;
  readonly brief?: string;
}

/** v1.1 (plan D20): a word a learner may not know yet, and its meaning. */
export interface GlossaryEntry {
  readonly term: string;
  readonly meaning: string;
}

export interface RevisionCard {
  readonly front: string;
  readonly back: string;
}

interface Common {
  readonly schema: string;
  readonly slug: string;
  readonly version: number;
  readonly title: string;
  readonly tier: "public" | "premium";
  readonly text_language: TextLanguage;
  readonly tags: Tags;
  readonly placement?: readonly Placement[];
  readonly variants?: Variants;
  readonly revision_card?: RevisionCard;
  /** v1.1: the item's text in the other language, under the same keys (content-text.ts holds the mirror). */
  readonly translations?: Readonly<Partial<Record<TextLanguage, Readonly<Record<string, unknown>>>>>;
}

export interface DsaSolution {
  readonly role: "reference" | "brute" | "wrong";
  readonly lang: RunLanguage;
  readonly src: string;
  readonly expect?: "WA" | "TLE" | "RE" | "MLE" | "FAIL";
  readonly why?: string;
}

export type TestGroupName = "samples" | "minimal" | "boundary" | "edge" | "random_small" | "random_large" | "anti" | "output_edge";

export interface TestGroup {
  readonly group: TestGroupName;
  readonly hidden: boolean;
  readonly brute?: boolean;
  readonly tests?: readonly { readonly input: string; readonly expected?: string; readonly explanation?: string; readonly weight?: number }[];
  readonly gen?: string;
  readonly args?: readonly (readonly (string | number)[])[];
}

export interface DsaItem extends Common {
  readonly difficulty: Difficulty;
  readonly level: Level;
  readonly statement: string;
  readonly input_format: string;
  readonly output_format: string;
  readonly constraints: string;
  readonly languages: readonly CodeLanguage[];
  readonly starters: Readonly<Partial<Record<CodeLanguage, string>>>;
  readonly solutions: readonly DsaSolution[];
  readonly generators?: readonly { readonly name: string; readonly lang: "python"; readonly src: string }[];
  readonly validator?: { readonly lang: "python"; readonly src: string };
  readonly test_plan: readonly TestGroup[];
  readonly checker?: ContentChecker;
  readonly limits: { readonly time_ms: Readonly<Partial<Record<CodeLanguage, number>>>; readonly memory_mb: number };
  readonly hints: readonly string[];
  readonly approaches: readonly { readonly name: "brute" | "better" | "optimal"; readonly time: string; readonly space: string; readonly summary: string }[];
  readonly editorial: string;
  readonly editorial_length: EditorialLength;
  readonly visuals?: readonly Visual[];
  readonly related: readonly string[];
  /** v1.1 (D20): which reference makes the expected outputs; the Python reference stays required. Used from P35g. */
  readonly expected_from?: "python" | "cpp";
  /** v1.1 (D20): kept out of practice lists, for checkpoints (P44). */
  readonly reserved?: boolean;
  readonly glossary?: readonly GlossaryEntry[];
  readonly media?: readonly MediaRef[];
  // v1.2 (TP1, migration 0100): optional; projected at publish onto practice_problems.extras (lane L4a).
  /** "Now your turn": predict the output; exactly four options. */
  readonly check?: InlineMcq;
  readonly doubts?: readonly ProblemDoubt[];
  readonly follow_ups?: readonly { readonly q: string; readonly a?: string }[];
  readonly facts?: readonly string[];
  /** A solution video (https), shown once the editorial is open. */
  readonly video_url?: string;
}

/** v1.2: a question learners often ask, with its answer. */
export interface ProblemDoubt {
  readonly q: string;
  readonly a: string;
}

export interface SqlDataset {
  readonly id: string;
  readonly hidden: boolean;
  readonly purpose: string;
  readonly rows_sql?: string;
  readonly gen?: { readonly src: string; readonly args?: string };
  readonly expected?: string;
}

export interface SqlItem extends Common {
  readonly difficulty: Difficulty;
  readonly level: Level;
  readonly stem: string;
  readonly schema_sql: string;
  readonly datasets: readonly SqlDataset[];
  readonly order_matters: boolean;
  readonly reference: string;
  readonly alternatives?: readonly string[];
  readonly wrong: readonly { readonly src: string; readonly why: string }[];
  readonly starter: string;
  readonly hints: readonly string[];
  readonly approaches: readonly { readonly name: string; readonly summary: string }[];
  readonly editorial: string;
  readonly editorial_length: EditorialLength;
  readonly related?: readonly string[];
  readonly media?: readonly MediaRef[];
  // v1.2 (TP1, migration 0100): optional; projected at publish onto practice_problems.extras (lane L4a).
  /** "Now your turn": predict the output; exactly four options. */
  readonly check?: InlineMcq;
  readonly doubts?: readonly ProblemDoubt[];
  readonly follow_ups?: readonly { readonly q: string; readonly a?: string }[];
  readonly facts?: readonly string[];
  /** A solution video (https), shown once the editorial is open. */
  readonly video_url?: string;
}

export interface WebItemFile {
  readonly path: string;
  readonly content: string;
}

export interface WebItemCheck {
  readonly id: string;
  readonly hidden: boolean;
  readonly title: WebWords;
  readonly width?: number;
  readonly height?: number;
  /** Of a problem with a server side alone (core server-checks.ts), whose steps are its own. */
  readonly cookies?: boolean;
  readonly env?: Readonly<Record<string, string>>;
  readonly files?: Readonly<Record<string, string>>;
  readonly seed?: ServerSeed;
  /** Of a Next.js problem alone (core next-checks.ts). */
  readonly path?: string;
  readonly fresh?: boolean;
  readonly steps: readonly WebStep[] | readonly ServerStep[] | readonly NextStep[];
}

/** A web problem (docs/content/WEB-PROBLEM.md): a site of a few files, and checks that are data (core web-checks.ts). */
export interface WebItem extends Common {
  readonly difficulty: Difficulty;
  readonly level: Level;
  readonly statement: string;
  readonly setup: {
    readonly entry: string;
    readonly allow_new: boolean;
    readonly files: readonly (WebItemFile & { readonly read_only?: boolean })[];
    /** A server side (docs/content/SERVER-PROBLEM.md): with `runs`, `start` and `packages` are there too. */
    readonly runs?: WebRuns;
    /** Of a Next.js site alone. */
    readonly cache_components?: boolean;
    readonly start?: string;
    readonly packages?: readonly ServerPackage[];
    readonly env?: Readonly<Record<string, string>>;
    readonly seed?: ServerSeed;
  };
  /** Laid over the setup's files: a right answer. */
  readonly reference: readonly WebItemFile[];
  /** Each laid over the reference: a mistake a check catches. */
  readonly wrong: readonly { readonly id: string; readonly why: string; readonly files: readonly WebItemFile[] }[];
  readonly checks: readonly WebItemCheck[];
  readonly hints: readonly string[];
  readonly approaches?: readonly { readonly name: string; readonly summary: string }[];
  readonly editorial: string;
  readonly editorial_length?: EditorialLength;
  readonly related?: readonly string[];
  readonly media?: readonly MediaRef[];
  readonly check?: InlineMcq;
  readonly doubts?: readonly ProblemDoubt[];
  readonly follow_ups?: readonly { readonly q: string; readonly a?: string }[];
  readonly facts?: readonly string[];
  readonly video_url?: string;
}

export interface McqItem extends Common {
  readonly difficulty: Difficulty;
  readonly section: string;
  readonly topic: string;
  readonly kind: "mcq" | "numeric";
  readonly stem: string;
  readonly passage?: { readonly id: string; readonly title?: string; readonly text: string };
  readonly options?: readonly string[];
  readonly correct?: number;
  readonly answer?: number;
  readonly tolerance?: number;
  readonly unit?: string;
  readonly explanation: string;
  readonly distractors?: readonly { readonly option: number; readonly mistake: string }[];
  readonly time_target_sec: number;
  readonly solver?: string;
  /** The figures under the stem: a bundle file or (v1.1) a library picture each, never both. */
  readonly images?: readonly ({ readonly file: string; readonly media?: undefined; readonly alt: string } | { readonly file?: undefined; readonly media: string; readonly alt: string })[];
  readonly reserved?: boolean;
  readonly glossary?: readonly GlossaryEntry[];
  readonly media?: readonly MediaRef[];
}

export interface CodeBlock {
  readonly lang: string;
  readonly src: string;
  readonly runnable?: boolean;
  readonly stdin?: string;
  readonly expected_output?: string;
  readonly caption?: string;
}

export interface InlineMcq {
  readonly stem: string;
  readonly options: readonly string[];
  readonly correct: number;
  readonly explanation: string;
}

export interface LessonSection {
  readonly kind: "why" | "concept" | "example" | "misconception" | "interview" | "summary" | "note";
  readonly heading: string;
  readonly body: string;
  readonly code?: readonly CodeBlock[];
  readonly visual?: Visual;
  readonly qa?: readonly { readonly q: string; readonly a: string }[];
}

export interface HandsOn {
  readonly id: string;
  readonly title: string;
  readonly task: string;
  readonly lang: RunLanguage;
  readonly starter: string;
  readonly solution: string;
  readonly tests: readonly (IoTest & { readonly group?: HandsOnTestGroup })[];
  readonly checker?: ContentChecker;
}

/**
 * A hands-on task as a lesson's kept item may hold it (`content_items.item`):
 * tests over 64 KiB in storage, their reference (with the samples) in place of
 * `tests` (plan 142o; content-publish.ts storeHandsOn); the tests' `group`,
 * `milestone` and `note` are not kept. Never in an upload: the schema wants
 * `tests` and no other key, so a bundle cannot name a stored set.
 */
export type KeptHandsOn = HandsOn | (Omit<HandsOn, "tests"> & { readonly storedTests: StoredTests });

export interface LessonItem extends Common {
  readonly difficulty: Difficulty;
  readonly course: string;
  readonly est_minutes: number;
  readonly outcomes: readonly string[];
  readonly sections: readonly LessonSection[];
  readonly quiz: readonly InlineMcq[];
  readonly hands_on?: readonly HandsOn[];
  readonly video_url?: string;
  readonly glossary?: readonly GlossaryEntry[];
  readonly media?: readonly MediaRef[];
}

// --- what a learner reads of a published item, in one language (F1 §3.4, plan P19) --------------

/**
 * A problem's and a lesson's texts in one language, from its projection (content-publish.ts `textOf`): what a
 * language's overlay holds (F1 §3.4). The store's types (plan P09: practice-store.ts, prep-store.ts), whose strict
 * schemas check every overlay written and read, so what publishing makes is what a row keeps. Text only: never an
 * answer key, a tolerance, an expected output, a hidden test or anything a learner does not read. A lesson's quiz and
 * hands-on problems have their own (`ProblemTextOverlay`).
 */
export type { LessonTextOverlay, ProblemTextOverlay } from "@parikshaa/store";

export interface ContentFile {
  readonly path: string;
  readonly content: string;
}

export interface ProjectItem extends Common {
  readonly language: CodeLanguage;
  readonly brief: string;
  readonly files: readonly ContentFile[];
  readonly solution_files: readonly ContentFile[];
  readonly bundle_order: readonly string[];
  readonly tests: readonly IoTest[];
  readonly milestones: readonly { readonly id: string }[];
  readonly rubric: readonly { readonly weight: number; readonly checked_by: string }[];
}

/** A project of Learn's Projects (`project@2`, docs/content/PROJECT.md): what runs of it is core's ProjectKit. */
export interface Project2Item extends Common, Omit<ProjectKit, "wrong"> {
  readonly difficulty: Difficulty;
  readonly level: Level;
  readonly kind: "build" | "fix" | "design" | "ai";
  readonly minutes: number;
  readonly ai: "allowed" | "hints" | "off";
  readonly summary: string;
  readonly brief: string;
  readonly readme: string;
  readonly wrong: ProjectKit["wrong"];
  readonly hints: readonly { readonly title: string; readonly steps: readonly string[] }[];
  readonly explain: readonly { readonly q: string; readonly a: string }[];
  readonly editorial: string;
  readonly related?: readonly string[];
}

/** A lab (`lab@1`, docs/content/LAB.md): what of it is checked is core's LabKit. */
export interface LabItem extends Common, LabKit {
  readonly difficulty: Difficulty;
  readonly level: Level;
  readonly subject: LabSubject;
  /** Its place in the catalogue (core LAB_TRACKS), and what of it this lab is there for. */
  readonly track: string;
  readonly skill: string;
  readonly minutes: number;
  readonly summary: string;
  readonly learn: readonly string[];
}

export interface KataImplementation {
  readonly language: CodeLanguage;
  readonly files: readonly ContentFile[];
  readonly solution_files: readonly ContentFile[];
  readonly bundle_order: readonly string[];
  readonly change_files?: readonly ContentFile[];
}

export interface DesignItem extends Common {
  readonly mode: "hld" | "lld";
  readonly scenario: string;
  readonly rubric: readonly { readonly weight: number; readonly checked_by: string }[];
  readonly diagram?: unknown;
  readonly estimates?: readonly { readonly id: string; readonly answer: number; readonly solver?: string }[];
  readonly expected_components?: readonly unknown[];
  readonly deep_dives?: readonly unknown[];
  readonly entities?: readonly unknown[];
  readonly patterns?: readonly unknown[];
  readonly kata?: { readonly implementations: readonly KataImplementation[]; readonly change_request?: { readonly tests?: readonly IoTest[] } };
  readonly concept_checks: readonly InlineMcq[];
}

// --- the bundle manifest's tracks (bundle.schema.json) ------------------------------------------

/** v1.1 (D20): a stage of a track, naming its modules (P38 shows them). */
export interface TrackStage {
  readonly title: string;
  readonly modules: readonly string[];
}

/** v1.1 (D20): a timed test after a module; sets[0] is the first try, the rest retakes (P44, P45). */
export interface TrackCheckpoint {
  readonly id: string;
  readonly title: string;
  /** `test` when it is left out: a stage's timed test; `contest`: a practice contest, one set, which a new try gives again. */
  readonly kind?: "test" | "contest";
  readonly after_module: string;
  readonly minutes: number;
  readonly pass_percent: number;
  readonly sets: readonly (readonly string[])[];
}

export interface ManifestTrack {
  readonly slug: string;
  readonly title: string;
  readonly description: string;
  readonly modules: readonly string[];
  readonly free_modules?: number;
  readonly stages?: readonly TrackStage[];
  readonly checkpoints?: readonly TrackCheckpoint[];
  /** Problems the site has already, taught in this track's modules too (the language tracks): each module's whole list. */
  readonly reuse?: readonly { readonly module: string; readonly problems: readonly string[] }[];
  readonly translations?: Readonly<
    Partial<
      Record<
        TextLanguage,
        {
          readonly title?: string;
          readonly description?: string;
          readonly modules?: readonly string[];
          readonly stages?: readonly string[];
          readonly checkpoints?: readonly { readonly id: string; readonly title: string }[];
        }
      >
    >
  >;
}
