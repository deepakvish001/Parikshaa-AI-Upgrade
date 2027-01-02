import { createHash } from "node:crypto";
import { EMPTY_PROBLEM_EXTRAS, isPlanTrack, isTextLanguage, projectLanguagesOf, TEXT_LANGUAGES, type OrgId, type TextLanguage } from "@parikshaa/core";
import { RunnerTimedOut, RunnerUnavailable, type RunRequest } from "@parikshaa/runner";
import {
  ContentChanged,
  IntakeFull,
  namespaceOf,
  type BlobStore,
  type ContentMediaStore,
  type MediaUseInput,
  type UploadPicture,
  practiceStaff,
  versionDecision,
  type ClaimedItem,
  type ContentAuthor,
  type ContentNamespace,
  type ContentStore,
  type ContentType,
  type GateMode,
  type GateProblem,
  type IntakeCaps,
  type LessonTextOverlay,
  type ContentItem,
  type ModuleTextOverlay,
  type PracticeStore,
  type PrepStore,
  type TrackDraft,
  type ProblemDraft,
  type ProblemTextOverlay,
  type TrackTextOverlay,
  type Translations,
  type UploadDetail,
  type UploadDraft,
  type UploadItemDraft,
  type UploadSource,
  type UploadSummary,
  type VisualInput,
} from "@parikshaa/store";
import {
  BundleRefused,
  canonicalJson,
  checkpointSlugs,
  contentHash,
  LIMITS_GATE,
  type Bundle,
  contentTypeOf,
  manifestLanguages,
  manifestProblems,
  readBundle,
  schemaProblems,
  unknownCheckpointSlug,
} from "./content-bundle.js";
import { tooMuch } from "./content-limits.js";
import { notEditable } from "./content-manager.js";
import { MEDIA_PIPELINE, MediaRefused, type MediaEncoder } from "./content-media-encode.js";
import { inspectPicture } from "./content-media-inspect.js";
import { bundleMediaProblems, chapterMediaProblems, collectMedia, libraryProblems, REPO_IMPORT_MAX_PICTURE_BYTES, type LibraryPicture } from "./content-media-refs.js";
import { defaultSet, NOT_CHECKED, plannedTests, runGates, type Built, type GateOutcome, type Run } from "./content-gates.js";
import { ContentLaneBusy, JudgeBusy } from "./judge-queue.js";
import {
  childSlug,
  codeTests,
  handsOnTests,
  itemLanguages,
  overlayProblems,
  overlaysOf,
  pageSeo,
  project,
  projectionProblems,
  seoProblems,
  shownText,
  storeHandsOn,
  trackSpecs,
  trackTexts,
  sceneVisual,
  visualsOf,
  type ItemMedia,
  type ProblemProjection,
  type Projection,
  type RowTexts,
  type TrackSpec,
} from "./content-publish.js";
import { labTables } from "./content-lab.js";
import { publishRefusal, type PublishRefusalCode } from "./content-publish-rules.js";
import { saveStageTests, type StageTestsWritten } from "./content-stage-tests.js";
import { buildItemVisuals, currentVisuals, isTraced, withVisuals, type VisualBuild } from "./content-visuals.js";
import { CURRICULA } from "./content/curricula.js";
import { isProject2 } from "./content/schema-file.js";
import { ruleGates, shingles, TextIndex, webCheck } from "./content-rules.js";
import { duplicateProblems, inLanguage, languageDocs, LEARN_TYPES, localizeItem, textKept, type LanguageDoc } from "./content-text.js";
import type { DsaItem, HandsOn, ManifestTrack, Placement, SqlItem, WebItem } from "./content/types.js";
import { PracticeError } from "./practice.js";
import { canonicalTests, TestSets, TestsUnavailable } from "./test-sets.js";

/**
 * The console's bulk content upload (tracker plan row 141, part B;
 * docs/content/CONTENT-FORMAT.md §11).
 *
 * An upload is read and put through gates 1–2 (schema, rules), the version
 * rule and the duplicate check while the request waits: those are quick, and
 * the report lists every problem at once. Items that pass them wait for the
 * runner's gates, which a worker in this process does outside the request, a
 * few items at a time (`inFlight`, the content lane's concurrency), in the
 * judge's content lane (PLAN P16). Many servers may share the work: each
 * takes an item by claiming it in the database, and says it is still on it
 * (a heartbeat between gate steps, and every minute while it waits); an item
 * whose server went quiet for five minutes is taken again. When the runner
 * cannot be reached the worker keeps its claim, waits and tries again, up to
 * `RETRY.attempts` tries. Then it sends a short check program (`PROBE`, again
 * for a minute or so: `PROBE_TRIES`): if the runner takes nothing at all, the
 * item goes back uncounted and the loop stops (and says why through
 * `onError`); if the runner takes the check, the item is put off and the loop
 * goes on to the items behind it (`DEFER`; a line through `log`), and at its
 * last look the item fails with a runner problem. A request the runner did not
 * answer in time is sent again once only: the runner may still be running it.
 * One it refused as it is (400, 413) fails the item at once. Reading an
 * upload's progress, a console upload (taken or refused) and the server's
 * sweep (`resume`, every few minutes) wake the worker, so a restart does not
 * leave items waiting.
 *
 * An organisation may have at most `INTAKE_LIMITS.waiting` items waiting
 * and make `INTAKE_LIMITS.uploadsPerHour` console uploads an hour (F4-A15):
 * past either, an upload is refused as busy (429), and nothing of it is kept.
 * Both are counted again as the upload is recorded, one upload of the
 * organisation at a time, so uploads sent together cannot pass them together.
 * The repository's content import is not held to them (see there).
 *
 * A new version whose runner gates would read nothing new (its references,
 * generators, tests, starters and limits are the kept version's: a writer's
 * new editorial, lesson text or search fields) passes on the kept version's
 * gates, and the runner gets nothing for it (the text-only path, lane 2A:
 * `gateInputs`, `#reused`), so a stage of new editorials goes live in
 * minutes, not hours.
 *
 * An item that passes every gate is kept as a draft. Learn shows nothing of
 * it until a reviewer publishes it: then its projection is written to the
 * practice site (problems, lessons, their quiz and hands-on problems, and
 * their place in a track, its page's search fields) and that version is
 * marked published.
 *
 * Tests over 64 KiB never go in the database (staging, 2 Dec 2026: 1.27 GB of
 * drafts' tests put it read-only). Once an item passes, its set goes to
 * storage before its draft is written, and the draft keeps the reference
 * (test-sets.ts); storage that does not take it fails the item at gate
 * "storage". A lesson's hands-on sets are its item's own: the draft's item
 * keeps each large one's reference in place of its tests (plan 142o,
 * content-publish.ts storeHandsOn), its hash still the uploaded item's.
 * Publishing copies the reference to the practice problem, once it has read
 * the set back as the reference says (else it refuses the item: learners
 * would get 503 on every submission); a draft an earlier worker kept inline
 * moves to storage as it is published, and the item keeps only the reference
 * from then on. A lesson's item an earlier worker wrote keeps its hands-on
 * tests until the move takes them (content-tests-move.ts, the content
 * import's first step); publishing it puts them in storage for the tasks.
 */

export interface ContentActor {
  readonly orgId: OrgId;
  readonly id: string;
  readonly name: string;
}

/** What a manifest's `reuse` lists came to: how many problems stand in the tracks a second time, and what is left out and why. */
export interface ReuseWritten {
  readonly placed: number;
  readonly warnings: readonly string[];
}

export interface PublishResult {
  readonly published: readonly { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number }[];
  /** With a code when the publish rules refused it (content-publish-rules.ts); without one for the rest (not passed, changed since, live already). */
  readonly refused: readonly { readonly namespace: ContentNamespace; readonly slug: string; readonly message: string; readonly code?: PublishRefusalCode }[];
  /** The manifest's timed tests, once its problems are live (content-stage-tests.ts). Absent for a manifest without one. */
  readonly stageTests?: StageTestsWritten;
  /** The problems of other tracks its modules hold (the import's last step). Absent for a manifest without any. */
  readonly reuse?: ReuseWritten;
}

/** How long a worker may go without reporting on an item before another takes it. */
export const STALE_MS = 5 * 60_000;

/** Items one process checks at once for an organisation, when the judge does not say (its content lane's concurrency). */
export const IN_FLIGHT = 2;

/**
 * One runner request that found the runner down or full: tried so many times,
 * waiting longer each time. One the runner did not answer in time is sent
 * again `timeouts` times at most (the runner may still be running it); past
 * that the item fails with a runner problem rather than send it again.
 */
export const RETRY = { attempts: 6, firstMs: 5_000, maxMs: 120_000, timeouts: 1 } as const;

/**
 * An item whose request found the runner down or failing at every try
 * (`RETRY.attempts`), while the runner took a short check program (`PROBE`):
 * the runner is up, and something in this item is what it does not take.
 * The worker puts the item off (`firstMs`, doubling up to `maxMs`) and goes on
 * to the items behind it, which it held up before (staging's S2 import, run
 * 46619167377: 102 items waited behind ackermann-small for four hours). At
 * its `looks`-th such look the item fails with a runner problem, so its upload
 * finishes with a report rather than wait for ever. A look at which the
 * runner took nothing at all, the check program included at every one of
 * its tries, is the runner's fault, not the item's: the item goes back
 * uncounted, and the loop stops.
 */
export const DEFER = { firstMs: 60_000, maxMs: 15 * 60_000, looks: 3 } as const;

/**
 * The check program: what the worker sends, once an item's request found the
 * runner down or failing at every try, to tell the item's fault from the
 * runner's. Any answer will do, even a failed run: the runner took it.
 */
export const PROBE: RunRequest = { language: "python", source: "print(1)\n", tests: [{ id: "probe", input: "", expected: "1\n" }], limits: { timeMs: 5_000, memoryMb: 64 } };

/**
 * How many times the check program is sent before the runner counts as down:
 * at once, then after `RETRY.firstMs`, doubling (0, 5, 15, 35 and 75 s). An
 * item whose own request takes the runner down (the connection dropped, the
 * runner restarting) leaves it away for a while after its last try. A check
 * sent only at once would land in that while every time: the item would be
 * taken for the runner's fault, put back uncounted and taken first again at
 * the next look, holding up the items behind it as before.
 */
export const PROBE_TRIES = 5;

/**
 * A request the runner refused as it is (it answered 400, 413 or 422: too many
 * tests, too large, a limit it does not take). Sent again it is refused
 * again, so the item fails at once with what the runner said.
 */
const refusedAsItIs = (error: unknown): boolean => error instanceof RunnerUnavailable && (error.status === 400 || error.status === 413 || error.status === 422);

/** How long an item is put off after its `k`-th look the runner did not take it at (counting from 0). */
const deferMs = (k: number) => Math.min(DEFER.maxMs, DEFER.firstMs * 2 ** k);

/** A request the runner did not take at any try: down, full or failing, but not late and not refused as it is. */
const untaken = (error: unknown): error is RunnerUnavailable => error instanceof RunnerUnavailable && !(error instanceof RunnerTimedOut) && !refusedAsItIs(error);

/**
 * Whether an untaken request may be the item's fault, for the check program
 * to tell (`DEFER`): the runner failed on it (a 5xx but busy, or a connection
 * it dropped). Busy (503, 429), a judge or content lane with no room, a wrong
 * token or address: the runner's, whatever the item.
 */
const mayBeTheItem = (error: RunnerUnavailable): boolean =>
  !(error instanceof ContentLaneBusy) && !(error instanceof JudgeBusy) && (error.status === undefined || (error.status >= 500 && error.status !== 503));

/**
 * What an organisation's console uploads are held to as they come in
 * (F4-A15, VS15: limits on the upload route): at most `waiting` items waiting
 * for the runner (everyone's, the repository import's included) once the
 * upload's are added, and `uploadsPerHour` console uploads an hour. Past
 * either, 429 busy.
 *
 * The repository's content import (`importBundle`, content-import-cli.ts) is
 * not held to them. It is no route: the operator runs it on the server, with
 * the database's own settings. And it paces itself: one stage folder at a
 * time, each waiting for its runner gates before the next is read (it stops
 * at a stage the runner did not finish), and a new run retires what a cut-off
 * one left waiting (`ContentStore.supersedeWaiting`). So it never has more
 * than one stage waiting, however many stages it imports (S0-S12, 3,600 and
 * more items, in 13 uploads). Its uploads do not count against the console's
 * hourly cap; its waiting items do count against the console's waiting cap,
 * as they hold the same runner.
 */
export const INTAKE_LIMITS = { waiting: 3_000, uploadsPerHour: 60 } as const;

/** What the console's editor read an item at (TP1 L6): its address, version and hash. */
export interface EditExpect {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly version: number;
  readonly hash: string;
}

/** An editor's save: its one-item upload and that item's report so far (`pending` until the runner's gates have run). */
export interface EditSaved {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly version: number;
  readonly hash: string;
  /** The upload to read its report from, and to publish it from; for `unchanged`, the kept version's. */
  readonly uploadId: string;
  /** `unchanged`: the same content is kept already, so nothing was uploaded. */
  readonly status: "pending" | "checking" | "passed" | "failed" | "skipped" | "unchanged";
  readonly problems: readonly GateProblem[];
  readonly warnings: readonly string[];
}

export interface EditCheck {
  readonly ok: boolean;
  readonly problems: readonly GateProblem[];
  readonly warnings: readonly string[];
}

/** An editor's save or check refused before intake: the routes' 409 and 422 codes. */
export class ContentEditRefused extends Error {
  constructor(
    readonly code: "stale" | "slug_taken" | "slug_fixed" | "type_fixed" | "invalid" | "not_editable",
    message: string,
  ) {
    super(message);
    this.name = "ContentEditRefused";
  }
}

/** A new item's licence and originality when no upload is behind it: the console's words, its author the person saving. */
const EDITOR_LICENCE = { owner: "Parikshaa", terms: "All rights reserved; written for Parikshaa in its console." } as const;
const EDITOR_ORIGINALITY = {
  statement: "Written in Parikshaa's console content editor by the person saving it: our own words, examples, tests and solutions, nothing copied from another site or book.",
  checks: ["Console editor: format, rules and duplicate check", "Reviewer read before publishing"],
} as const;

/**
 * What one item's check came to: its report written, its claim found gone,
 * the item put back uncounted (the runner took nothing: the loop stops), or
 * put off (the runner took other work but not this item's: the loop goes on).
 * The last two say why, for the server's log.
 */
type CheckOutcome = { readonly kind: "reported" | "lost" } | { readonly kind: "released" | "deferred"; readonly why: string };

/** What the check program came to (`PROBE`, `PROBE_TRIES`): taken, or not at any try, with the last answer. */
type ProbeOutcome = { readonly taken: true } | { readonly taken: false; readonly tries: number; readonly last: unknown };

/** A lesson as it is published: its page, its quiz and its hands-on tasks. */
type LessonProjected = Extract<Projection, { kind: "lesson" }>;

const messageOf = (error: unknown) => (error instanceof Error ? error.message : String(error));

const claimKey = (orgId: OrgId, uploadId: string, position: number) => `${orgId}\u0000${uploadId}\u0000${position}`;

const minutes = (ms: number) => `${Math.max(1, Math.round(ms / 60_000))} min`;

/** An item's report when its gates stopped with an error rather than a result. */
function stoppedBy(error: unknown): GateProblem {
  if (error instanceof RunnerTimedOut) {
    return {
      gate: "runner",
      message: `${error.message} for one of this item's requests, ${RETRY.timeouts + 1} times: it was too busy, or this item's programs take too long for one request. Upload it again at a quieter time; if it fails the same way, lower the item's time limit or the number of its large tests.`,
    };
  }
  if (refusedAsItIs(error)) {
    return {
      gate: "runner",
      message: `The runner refused one of this item's requests as it is (${(error as RunnerUnavailable).message}): fix what it names (the number or size of the tests, a limit) and upload the item again.`,
    };
  }
  return { gate: "internal", message: `The check stopped with an error: ${error instanceof Error ? error.message : String(error)}` };
}

/** The report of an item the runner did not take at its last look (`DEFER`), though it took the check program each time. */
function neverTaken(looks: number, waited: number, error: RunnerUnavailable): GateProblem {
  return {
    gate: "runner",
    message:
      `The runner did not take this item at ${looks} looks, ${RETRY.attempts} tries each, put off ${minutes(waited)} in all between them, though it took other work meanwhile (last: ${error.message}). ` +
      "Something in this item's programs is what it does not take: run its gates with scripts/content-validate.mjs, see the runner's log, and upload it again.",
  };
}

/** The worker's claim on an item went to another worker: it stops, and drops what it found. */
/**
 * Where the upload keeps pictures (plan P18, P11): the library, the bucket its bytes go to (`learn-media`; null: in
 * the library's rows, development and CI only) and the encoder. Null: this server keeps none, and an item with a
 * picture fails at intake (production without its bucket: the owner's O28).
 */
export interface UploadMedia {
  readonly store: ContentMediaStore;
  readonly blobs: BlobStore | null;
  readonly encoder: Pick<MediaEncoder, "encode">;
}

/** Who a picture the upload's worker put in the library was added by. */
const UPLOAD_AUTHOR = { id: "content-upload", name: "Content upload" } as const;

/** Why an item with a picture is refused where the server keeps none. */
const NO_PICTURES = "pictures: this server keeps no pictures yet (its learn-media storage is not set up); upload the item without them for now";

/** The runner where none is configured: every request refused, as a runner that is down. */
const NO_RUNNER: Run = async () => {
  throw new RunnerUnavailable("No runner is configured");
};

/** The runner took nothing of another item while this one waited for its turn on it: not asked again for this one. */
class RunnerAway extends RunnerUnavailable {
  constructor() {
    super("the runner took nothing of the item before it, so it was not asked for this one");
    this.name = "RunnerAway";
  }
}

class ClaimLost extends Error {
  constructor() {
    super("Another worker has this item now");
    this.name = "ClaimLost";
  }
}

/**
 * Whether a track that publishing makes (the manifest declares it and the
 * site has none of that slug) is published at once, with its first item.
 * Waiting on the owner (17 Nov 2026): false leaves it for staff to publish
 * from the Tracks tab.
 */
export const NEW_TRACK_PUBLISHED = true;

const PLACEHOLDER_SLUG = "(no slug)";
/** How many checkpoint slugs that name no question an upload's report lists one by one; the rest are counted. */
const MAX_CHECKPOINT_MESSAGES = 20;
/** How much of the site's text the duplicate check reads before the server's other requests have their turn. */
const INDEX_STEP_CHARS = 200_000;
const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

// --- the text-only path (lane 2A) ---------------------------------------------------------------

/**
 * How the warning starts that an item gets when its runner gates are not run again: the version kept before it
 * passed them with the same programs and tests (`gateInputs`), so the runner ran nothing for it. The repository
 * import's report counts these (content-import.ts).
 */
export const GATES_REUSED = "gates reused:";

/** How the warning starts that a words-only item gets when a dry run of its own words was drawn again, on the runner. */
export const DRY_RUNS_REDRAWN = "dry runs drawn again:";

/** The warnings of content-gates.ts `runGates` that are not one of `NOT_CHECKED`'s strings, by their shape. */
const GATE_WARNING_SHAPES: readonly RegExp[] = [
  /^no validator: the test inputs were not checked against the constraints$/,
  /^the reference \([\w+#-]+\) takes \d+ ms on its slowest test, over [\d.]+% of its time limit$/,
  /^dataset .+ \(empty\) gives rows$/,
  /^only \d+ different expected outputs across the datasets$/,
  /^wrong: no wrong answer fails a hidden check: /,
  /^not checked yet: variant sets 2 to \d+; only the first set \(the default\) went through the gates$/,
];
const NOT_CHECKED_TEXTS: ReadonlySet<unknown> = new Set(Object.values(NOT_CHECKED).filter((v) => typeof v === "string"));

/**
 * Whether a warning is one the runner's gates give (content-gates.ts `runGates`): what the text-only path passes on
 * from the kept version (`#reused`), whose kept warnings also hold its intake's (the language rules, a near
 * duplicate, the editorial's length: they read its text, and this version's intake gives its own) and the
 * projection's (checked again for this version), which it does not.
 */
export const gateWarning = (warning: string): boolean => NOT_CHECKED_TEXTS.has(warning) || GATE_WARNING_SHAPES.some((shape) => shape.test(warning));

/** SHA-256 of a hands-on task's tests as its problem keeps them, the name a set in storage has (`storeHandsOn`); null for a task without tests. */
function handsOnTestsSha(task: Record<string, unknown>): string | null {
  if (isObject(task.storedTests) && typeof task.storedTests.sha256 === "string") return task.storedTests.sha256;
  if (!Array.isArray(task.tests)) return null;
  return createHash("sha256").update(canonicalTests(handsOnTests(task as unknown as HandsOn))).digest("hex");
}

/**
 * A problem's words, which neither the runner's gates nor what they make read: what a writer changes in a new version
 * (docs/learn/PROOF-BUILD.md P4). A visible test's explanation is one too (`withoutWords`).
 */
const WORDS: readonly string[] = [
  "version", "title", "statement", "stem", "input_format", "output_format", "constraints", "statement_rules", "hints", "approaches", "editorial",
  "editorial_length", "revision_card", "translations", "seo", "glossary", "check", "doubts", "follow_ups", "facts", "video_url",
];

/**
 * Where a problem stands and what it shows, which its tests are not made from either: publishing writes them from the
 * new version. Its pictures and dry runs are looked at by themselves (`#encode`, `#traced`: a dry run whose own words
 * changed is drawn again).
 */
const STANDING: readonly string[] = ["tags", "authoring", "origin", "placement", "related", "difficulty", "level", "rating", "tier", "reserved", "media", "visuals"];

/** A project's own words, beside `WORDS` and `STANDING`. */
const PROJECT_WORDS: readonly string[] = ["summary", "brief", "readme", "explain", "kind", "minutes", "ai"];

/** A lab without its words: a title, a hint or a line changed runs nothing again. */
const LAB_WORDS: readonly string[] = ["title", "line", "ask", "hints", "explain", "nudge", "why"];
function labInputs(it: Record<string, unknown>): unknown {
  const without = (x: unknown): unknown =>
    Array.isArray(x) ? x.map(without) : isObject(x) ? Object.fromEntries(Object.entries(x).flatMap(([k, v]) => (LAB_WORDS.includes(k) ? [] : [[k, without(v)]]))) : x;
  const data = (Array.isArray(it.data) ? it.data : []).map((d) => (isObject(d) ? { file: d.file ?? null, content: d.content ?? null, other: d.other ?? null } : d));
  return { data, parts: without(it.parts ?? null), activities: without(it.activities ?? null) };
}

const PROBLEM_TYPES: readonly ContentType[] = ["dsa-problem", "sql-problem", "web-problem"];

/**
 * A problem without its words (`WORDS`, `STANDING`): every other field, known here or not, so one the schema gains
 * later sends an item the full way until it is named above. Of a test plan, a visible test's explanation is words;
 * its input and expected output are not, nor is anything of a hidden group.
 */
function withoutWords(item: Record<string, unknown>): Record<string, unknown> {
  const rest = Object.fromEntries(Object.entries(item).filter(([k]) => !WORDS.includes(k) && !STANDING.includes(k)));
  if (!Array.isArray(rest.test_plan)) return rest;
  const plan = (rest.test_plan as unknown[]).map((g) => {
    if (!isObject(g) || g.hidden !== false || !Array.isArray(g.tests)) return g;
    return { ...g, tests: (g.tests as unknown[]).map((t) => (isObject(t) ? Object.fromEntries(Object.entries(t).filter(([k]) => k !== "explanation")) : t)) };
  });
  return { ...rest, test_plan: plan };
}

/**
 * What of an item its gates' results stand on: two versions with the same are checked the same, whatever their words
 * (STAGING-FINISH §4 lane 2A, §7 item 26: writers send new editorials and lessons; the code and the tests stay). A
 * problem's (DSA, SQL, web) is all of it but its words (`withoutWords`). Of the others, what the runner's gates read
 * (content-gates.ts), and nothing else: an MCQ's solver and what its check reads besides (its stem, explanation,
 * options, key, answer); a lesson's code blocks, in order, and its hands-on tasks, each one's tests by their SHA-256 as its
 * problem keeps them, so a task whose set a draft keeps in storage (`storeHandsOn`) is the same as it came; a design
 * case's estimates. A field the item lacks is null. Every string's `{{name}}` is filled from the variants' first set
 * before the gates read it, so the variants are in it too. Its text (statement, editorial, sections' text, hints,
 * translations, `seo`, `version`) is not.
 */
export function gateInputs(type: ContentType, item: unknown): unknown {
  const it = isObject(item) ? item : {};
  const pick = (keys: readonly string[]) => Object.fromEntries(keys.map((k) => [k, it[k] ?? null]));
  if (PROBLEM_TYPES.includes(type)) return withoutWords(it);
  // All of a project but its words: the files, the checks and what its wrong answers lose.
  if (isProject2(it)) return Object.fromEntries(Object.entries(withoutWords(it)).filter(([k]) => !PROJECT_WORDS.includes(k)));
  // A lab's tables, cells and answers, and the options an answer names.
  if (type === "lab") return labInputs(it);
  if (type === "mcq") return pick(["kind", "solver", "variants", "stem", "explanation", "options", "correct", "answer", "tolerance"]);
  if (type === "system-design") return pick(["mode", "estimates"]);
  if (type === "lesson") {
    const sections = Array.isArray(it.sections) ? it.sections : [];
    const code = sections.flatMap((s) => (isObject(s) && Array.isArray(s.code) ? s.code : [])).map((c) => (isObject(c) ? { lang: c.lang ?? null, src: c.src ?? null, stdin: c.stdin ?? null, expected_output: c.expected_output ?? null } : c));
    const handsOn = Array.isArray(it.hands_on)
      ? it.hands_on.map((t) => (isObject(t) ? { id: t.id ?? null, lang: t.lang ?? null, solution: t.solution ?? null, starter: t.starter ?? null, checker: t.checker ?? null, tests: handsOnTestsSha(t) } : t))
      : null;
    return { code, hands_on: handsOn, variants: it.variants ?? null };
  }
  return {};
}

/** SHA-256 of `gateInputs`, with the type: equal for two versions the runner's gates check the same. */
export const gateInputsHash = (type: ContentType, item: unknown): string => createHash("sha256").update(canonicalJson({ type, inputs: gateInputs(type, item) })).digest("hex");

/** What of a kept version's built its gates stand for: a DSA or SQL problem's needs its tests, inline or in storage. */
function keptBuilt(type: ContentType, built: unknown): Built | null {
  if (!isObject(built)) return null;
  if ((type === "dsa-problem" || type === "sql-problem" || type === "web-problem") && !Array.isArray(built.tests) && !isObject(built.storedTests)) return null;
  return built as Built;
}

/**
 * A kept problem's built as a new version of other words has it: the same tests, stored set and outputs, each visible
 * test with the new version's explanation. A stored set stays the same object: its reference's samples, which the page
 * shows, take the explanations, and the judge reads none. Null when the built is not what this version's own plan
 * would give (another count, id or visible input): then its gates run.
 */
export function builtInWords(type: ContentType, item: unknown, built: Built): Built | null {
  if (!PROBLEM_TYPES.includes(type)) return built;
  /** Each test the item names, in order: its input when the item gives it, its explanation when it has one. */
  let planned: { readonly id: string; readonly hidden: boolean; readonly input?: string; readonly explanation?: string }[];
  if (type === "dsa-problem") {
    const { tests, asks } = plannedTests(defaultSet(item as DsaItem));
    const made = new Set(asks.map((a) => a.id));
    planned = tests.map((t) => ({ id: t.id, hidden: t.hidden, ...(made.has(t.id) ? {} : { input: t.input }), ...(t.explanation === undefined ? {} : { explanation: t.explanation }) }));
  } else if (type === "sql-problem") planned = (item as SqlItem).datasets.map((d) => ({ id: d.id, hidden: d.hidden }));
  else planned = (item as WebItem).checks.map((c) => ({ id: c.id, hidden: c.hidden, input: JSON.stringify(webCheck(c)) }));

  const { tests, storedTests } = built;
  if ((tests === undefined) === (storedTests === undefined)) return null;
  if (storedTests !== undefined && (storedTests.count !== planned.length || storedTests.hidden !== planned.filter((t) => t.hidden).length || !Array.isArray(storedTests.samples))) return null;
  const expected = storedTests === undefined ? planned : planned.filter((t) => !t.hidden);
  const kept: readonly { readonly id: string; readonly hidden: boolean; readonly input: string; readonly explanation?: string }[] = tests ?? storedTests!.samples;
  if (kept.length !== expected.length || !kept.every((t, i) => t.id === expected[i]!.id && t.hidden === expected[i]!.hidden && (expected[i]!.input === undefined || expected[i]!.input === t.input))) return null;
  if (kept.every((t, i) => t.explanation === expected[i]!.explanation)) return built;
  const say = <T extends { readonly explanation?: string }>(t: T, i: number): T => {
    const { explanation: _, ...rest } = t;
    const now = expected[i]!.explanation;
    return (now === undefined ? rest : { ...rest, explanation: now }) as T;
  };
  return tests !== undefined ? { ...built, tests: tests.map(say) } : { ...built, storedTests: { ...storedTests!, samples: storedTests!.samples.map(say) } };
}

type PublishRefused = PublishResult["refused"][number];

/** An item ready to be written to the site: its row's texts, and what its `built` becomes once live (undefined: as it is). */
interface PublishReady {
  readonly kept: ContentItem;
  readonly projection: Exclude<Projection, { kind: "none" }>;
  readonly texts: RowTexts | null;
  readonly plain: { readonly projection: Projection; readonly texts: RowTexts | null } | null;
  readonly built: Built | undefined;
}

/** Every one's result, once all have ended: when some threw, the first of those is thrown then, no write still under way. */
async function settled<T>(work: readonly Promise<T>[]): Promise<T[]> {
  const ended = await Promise.allSettled(work);
  return ended.map((e) => {
    if (e.status === "rejected") throw e.reason;
    return e.value;
  });
}

export class ContentUploads {
  readonly #store: ContentStore;
  readonly #practice: PracticeStore;
  readonly #prep: PrepStore;
  readonly #run: Run | null;
  readonly #tests: TestSets;
  readonly #media: UploadMedia | null;
  readonly #now: () => number;
  readonly #staleMs: number;
  readonly #touchMs: number;
  readonly #inFlight: number;
  readonly #lanes: number;
  /** Per organisation: how many items are on the runner, and those that wait for their turn (`#turn`). */
  readonly #turns = new Map<OrgId, { busy: number; readonly waiting: (() => void)[] }>();
  readonly #limits: { readonly waiting: number; readonly uploadsPerHour: number; readonly repoPictureBytes: number };
  readonly #sleep: (ms: number) => Promise<void>;
  readonly #onError: (error: unknown) => void;
  readonly #log: (line: string) => void;
  /** Each organisation's item loops running in this process. */
  readonly #working = new Map<OrgId, Set<Promise<void>>>();
  /** By organisation, the last reading of its texts for the duplicate check (`#indexSite`). */
  readonly #indexing = new Map<OrgId, Promise<void>>();
  /** How many times this process's loops put an organisation's item back because the runner took nothing (`releases`). */
  readonly #released = new Map<OrgId, number>();
  /** The items this process's loops have claimed and not reported yet: org, upload and position. */
  readonly #mine = new Set<string>();

  constructor(options: {
    store: ContentStore;
    practice: PracticeStore;
    prep: PrepStore;
    /** The runner, through the judge's content lane; null when none is configured. */
    run: Run | null;
    /** Where tests over 64 KiB are kept (test-sets.ts). Absent: no storage, so they stay inline, as before. */
    tests?: TestSets;
    /** Where pictures are kept (plan P18). Absent or null: none, and an item with a picture fails at intake. */
    media?: UploadMedia | null;
    now?: () => number;
    staleMs?: number;
    /** Items checked at once per organisation (the content lane's concurrency). */
    inFlight?: number;
    /**
     * Items looked at together, `inFlight` when less: of these at most `inFlight` are on the runner at a time, the
     * others being words-only ones, which need none, or waiting for their turn (the repository's import). As many are
     * published at once: read together, and those whose row is on the site already written together.
     */
    lanes?: number;
    /** The intake caps (`INTAKE_LIMITS`), and the picture bytes one repository import keeps (`REPO_IMPORT_MAX_PICTURE_BYTES`). */
    limits?: { readonly waiting?: number; readonly uploadsPerHour?: number; readonly repoPictureBytes?: number };
    /** How the worker waits between tries (tests pass one that moves their clock). */
    sleep?: (ms: number) => Promise<void>;
    /** An error the worker could not put in any item's report (the database went away), or why its loop stopped. */
    onError?: (error: unknown) => void;
    /** A line on an item the worker goes past for now (put off: `DEFER`), so a server's log shows why it waits. */
    log?: (line: string) => void;
  }) {
    this.#store = options.store;
    this.#practice = options.practice;
    this.#prep = options.prep;
    this.#run = options.run;
    this.#tests = options.tests ?? new TestSets({ blobs: null });
    this.#media = options.media ?? null;
    this.#now = options.now ?? (() => Date.now());
    this.#staleMs = options.staleMs ?? STALE_MS;
    this.#touchMs = Math.max(1, Math.floor(this.#staleMs / 5));
    this.#inFlight = Math.max(1, Math.floor(options.inFlight ?? IN_FLIGHT));
    this.#lanes = Math.max(this.#inFlight, Math.floor(options.lanes ?? 0));
    this.#limits = {
      waiting: options.limits?.waiting ?? INTAKE_LIMITS.waiting,
      uploadsPerHour: options.limits?.uploadsPerHour ?? INTAKE_LIMITS.uploadsPerHour,
      repoPictureBytes: options.limits?.repoPictureBytes ?? REPO_IMPORT_MAX_PICTURE_BYTES,
    };
    this.#sleep = options.sleep ?? ((ms) => new Promise((resolve) => setTimeout(resolve, ms).unref?.()));
    this.#onError = options.onError ?? (() => undefined);
    this.#log = options.log ?? (() => undefined);
  }

  #at = () => new Date(this.#now());

  // --- taking an upload in --------------------------------------------------------------------

  /**
   * Read a bundle, check what can be checked at once, record it, and start the
   * runner's gates. A console upload gets every gate: produce-only gates are
   * refused here (they are for the repository's content import alone). It is
   * held to the intake caps (`INTAKE_LIMITS`): its organisation's console
   * uploads in the last hour first (nothing to read), then both again as it
   * is recorded, once its items are known (ContentStore.createUpload). A
   * refused upload still wakes the worker: what waits is what must finish
   * before the next one fits.
   */
  async upload(actor: ContentActor, file: { readonly name: string; readonly bytes: Uint8Array }, options: { readonly gates?: GateMode } = {}): Promise<UploadDetail> {
    if ((options.gates ?? "full") !== "full") throw new PracticeError("invalid", "Produce-only gates are for the repository's content import only: an upload from the console goes through every gate");
    const since = new Date(this.#now() - 3_600_000);
    const intake = await this.#store.intake(actor.orgId, since);
    if (intake.uploads >= this.#limits.uploadsPerHour) throw this.#busy(actor.orgId, new IntakeFull("uploads", intake.waiting, intake.uploads));
    let bundle;
    try {
      bundle = readBundle(file.bytes);
    } catch (error) {
      if (error instanceof BundleRefused) throw new PracticeError(error.code === "too_large" ? "too_large" : "invalid", error.message);
      throw error;
    }
    return this.#intake(actor, bundle, { name: file.name, bytes: file.bytes.length }, { source: "console", gates: "full", caps: { waiting: this.#limits.waiting, uploadsPerHour: this.#limits.uploadsPerHour, since } });
  }

  /** A console upload refused by the intake caps, as the 429 says it; the organisation's worker is woken first. */
  #busy(orgId: OrgId, full: IntakeFull, adding = 0): PracticeError {
    this.kick(orgId);
    return new PracticeError(
      "busy",
      full.reason === "uploads"
        ? `This organisation made ${full.uploads} console uploads in the last hour, and ${this.#limits.uploadsPerHour} an hour is the most: try again later.`
        : `${full.waiting} items are waiting for their checks already and this upload would add ${adding}: at most ${this.#limits.waiting} may wait. Upload it again when some have finished.`,
    );
  }

  /**
   * Repository content (content-import-cli.ts): a stage folder read as a
   * bundle (content-import.ts), through the same intake as an upload: gates 1
   * and 2, the duplicate check, the version rule. `gates: produce` gives its
   * items only the producing runner gates, recorded in each item's report and
   * on the upload (source repo). Not held to the intake caps: see
   * `INTAKE_LIMITS`.
   */
  async importBundle(actor: ContentActor, bundle: Bundle, file: { readonly name: string; readonly bytes: number }, options: { readonly gates: GateMode }): Promise<UploadDetail> {
    return this.#intake(actor, bundle, file, { source: "repo", gates: options.gates, caps: null });
  }

  // --- the console's editor (TP1 L6, plan P29a-lite) -----------------------------------------

  /**
   * Save one item from the console's editor as a draft: a one-item console upload (bundle `editor-<ns>-<slug>`, its
   * author the person saving, its licence, originality, languages and tracks carried on from the manifests the site
   * keeps) through the same intake, gates and report as any upload, held to the same caps. `expect`: the version and hash
   * the editor read (null for a new item), checked again as the upload is recorded (409 `stale`, `slug_taken`). Its slug
   * and type stay what they were (422 `slug_fixed`, `type_fixed`). Its version is raised past a live one by itself, so
   * the editor never has to: an unchanged item is not uploaded at all. Publishing stays `publish` (a reviewer's).
   */
  async editItem(actor: ContentActor, edit: { readonly item: unknown; readonly expect: EditExpect | null }): Promise<EditSaved> {
    const prepared = await this.#prepareEdit(actor, edit.item, edit.expect === null ? { kind: "new" } : { kind: "edit", expect: edit.expect });
    if (prepared.unchanged !== null) return prepared.unchanged;
    const since = new Date(this.#now() - 3_600_000);
    const intake = await this.#store.intake(actor.orgId, since);
    if (intake.uploads >= this.#limits.uploadsPerHour) throw this.#busy(actor.orgId, new IntakeFull("uploads", intake.waiting, intake.uploads));
    const { namespace, slug } = prepared;
    let upload: UploadDetail;
    try {
      upload = await this.#intake(
        actor,
        prepared.bundle,
        { name: `${slug}.json`, bytes: Buffer.byteLength(JSON.stringify(prepared.bundle.items[0]?.item ?? null)) },
        {
          source: "console",
          gates: "full",
          caps: { waiting: this.#limits.waiting, uploadsPerHour: this.#limits.uploadsPerHour, since },
          expect: { namespace, slug, current: edit.expect === null ? null : { version: edit.expect.version, hash: edit.expect.hash } },
        },
      );
    } catch (error) {
      if (error instanceof ContentChanged) throw new ContentEditRefused(error.reason === "taken" ? "slug_taken" : "stale", error.message);
      throw error;
    }
    const report = upload.items[0]!;
    return {
      namespace,
      slug,
      version: report.version,
      hash: report.hash,
      uploadId: upload.id,
      status: report.status,
      problems: [...upload.problems, ...report.problems],
      warnings: report.warnings,
    };
  }

  /**
   * What a save of this item would find at intake (gates 1 and 2, the duplicate check, the version rule, its pictures),
   * keeping nothing and not counted against the caps: `ok` when it would go on to the runner's gates (or is unchanged).
   */
  async checkItem(actor: ContentActor, item: unknown): Promise<EditCheck> {
    const prepared = await this.#prepareEdit(actor, item, { kind: "check" });
    if (prepared.unchanged !== null) return { ok: true, problems: [], warnings: prepared.unchanged.warnings };
    const { problems, drafts } = await this.#assess(actor, prepared.bundle, { source: "console" });
    const d = drafts[0]!;
    const all = [...problems, ...d.problems];
    return { ok: all.length === 0 && d.status !== "failed", problems: all, warnings: d.warnings };
  }

  /**
   * The one-item bundle an editor's save or check sends to intake. `check` takes the slug's kept version as the one it
   * would edit, if there is one. Refused (ContentEditRefused) when the item names no content type, or changes an edited
   * item's slug or type.
   */
  async #prepareEdit(
    actor: ContentActor,
    input: unknown,
    mode: { readonly kind: "new" | "check" } | { readonly kind: "edit"; readonly expect: EditExpect },
  ): Promise<{ readonly unchanged: EditSaved } | { readonly unchanged: null; readonly namespace: ContentNamespace; readonly slug: string; readonly bundle: Bundle }> {
    const type = contentTypeOf(input);
    if (type === null || !isObject(input)) throw new ContentEditRefused("invalid", `"schema" must name a content type: parikshaa.content/dsa-problem@1, sql-problem, web-problem, mcq, lesson, project or system-design`);
    const namespace = namespaceOf(type);
    const slug = typeof input.slug === "string" ? input.slug : "";
    // Files and stored tests cannot come through the editor: say so now, not as a failed save (an untouched one too).
    const over = tooMuch(input);
    if (over !== null) throw new ContentEditRefused("invalid", over);
    const cannot = notEditable(type, input);
    if (cannot !== null) throw new ContentEditRefused("not_editable", cannot);
    if (mode.kind === "edit") {
      if (slug !== mode.expect.slug || namespace !== mode.expect.namespace) throw new ContentEditRefused("slug_fixed", `This item's address is ${mode.expect.slug}: it stays what it is. To make another item, start a new one.`);
    }
    const kept = slug === "" || mode.kind === "new" ? null : await this.#store.detail(actor.orgId, namespace, slug);
    if (mode.kind === "edit") {
      if (kept === null || kept.version !== mode.expect.version || kept.hash !== mode.expect.hash) throw new ContentEditRefused("stale", new ContentChanged("changed").message);
    }
    if (kept !== null && kept.type !== type) throw new ContentEditRefused("type_fixed", `This item is a ${kept.type}: its type stays what it is. To make another kind of item, start a new one.`);

    // Its version: past the live one (a published version cannot change), else the draft's own (replaced in place).
    const asked = typeof input.version === "number" && Number.isInteger(input.version) && input.version >= 1 ? input.version : 1;
    let item: Record<string, unknown> = input;
    if (kept !== null) {
      if (contentHash({ ...input, version: kept.version }) === kept.hash) {
        const unchanged: EditSaved = { namespace, slug, version: kept.version, hash: kept.hash, uploadId: kept.uploadId, status: "unchanged", problems: [], warnings: [] };
        return { unchanged };
      }
      const live = kept.publishedVersion !== null && kept.publishedVersion === kept.version;
      item = { ...input, version: Math.max(asked, live ? kept.version + 1 : kept.version) };
    }
    const manifest = await this.#editorManifest(actor, type, item, kept?.manifest ?? null);
    const bundle: Bundle = {
      manifest,
      problems: manifestProblems({ schema: "parikshaa.content/bundle@1", manifest, items: [item] }),
      assets: new Map(),
      items: [{ file: "items[0]", item, problems: [] }],
    };
    return { unchanged: null, namespace, slug, bundle };
  }

  /**
   * The manifest of an editor's one-item bundle: the person saving as its author, the licence, originality, languages
   * and track language of the upload the item last came from, and each track it is placed in as the latest manifest that
   * declares it (so publishing keeps the track's titles and modules; its checkpoints are left out, as the item does not
   * change them). A new item with no upload behind it gets the console's own licence and originality words.
   */
  async #editorManifest(actor: ContentActor, type: ContentType, item: Record<string, unknown>, kept: unknown): Promise<Record<string, unknown>> {
    const from = isObject(kept) ? kept : {};
    const placed = new Set(Array.isArray(item.placement) ? item.placement.flatMap((p) => (isObject(p) && typeof p.track === "string" ? [p.track] : [])) : []);
    const tracks: Record<string, unknown>[] = [];
    if (placed.size > 0) {
      const manifests = [...(await this.#store.latestManifests(actor.orgId)), from];
      for (const slug of placed) {
        const declared = manifests.flatMap((m) => (isObject(m) && Array.isArray(m.tracks) ? m.tracks : [])).find((t): t is Record<string, unknown> => isObject(t) && t.slug === slug);
        if (declared === undefined) continue;
        const { checkpoints: _, ...track } = declared;
        tracks.push(track);
      }
    }
    const name = actor.name.trim().length >= 2 ? actor.name.trim() : `Editor ${actor.name.trim()}`.trim();
    const slug = typeof item.slug === "string" ? item.slug : "item";
    const title = typeof item.title === "string" && item.title.trim() !== "" ? item.title.trim() : slug;
    return {
      bundle_id: `editor-${namespaceOf(type)}-${slug}`.slice(0, 80),
      version: typeof item.version === "number" ? item.version : 1,
      title: `Edited: ${title}`.slice(0, 200),
      author: { name },
      created_on: new Date(this.#now()).toISOString().slice(0, 10),
      generated_with: "The console's content editor",
      licence: isObject(from.licence) ? from.licence : EDITOR_LICENCE,
      originality: isObject(from.originality) ? from.originality : EDITOR_ORIGINALITY,
      ...(typeof from.text_language === "string" ? { text_language: from.text_language } : {}),
      ...(Array.isArray(from.languages) && from.languages.length > 0 ? { languages: from.languages } : {}),
      ...(tracks.length > 0 ? { tracks } : {}),
    };
  }

  /**
   * `origin.caps`: what the upload is held to as it is recorded; null for
   * the repository's import, which the caps do not hold (see `INTAKE_LIMITS`).
   */
  async #intake(
    actor: ContentActor,
    bundle: Bundle,
    file: { readonly name: string; readonly bytes: number },
    origin: { readonly source: UploadSource; readonly gates: GateMode; readonly caps: IntakeCaps | null; readonly expect?: UploadDraft["expect"] },
  ): Promise<UploadDetail> {
    if (origin.gates === "produce" && origin.source !== "repo") throw new PracticeError("invalid", "Produce-only gates are for the repository's content import only");
    const { manifest, problems, drafts, files, kept } = await this.#assess(actor, bundle, origin);

    let id: string;
    try {
      id = await this.#store.createUpload(
        actor.orgId,
        {
          bundleId: typeof manifest?.bundle_id === "string" ? manifest.bundle_id.slice(0, 80) : "(no bundle_id)",
          bundleVersion: typeof manifest?.version === "number" && Number.isInteger(manifest.version) && manifest.version >= 1 ? manifest.version : 1,
          title: typeof manifest?.title === "string" && manifest.title.trim() !== "" ? manifest.title.trim().slice(0, 200) : file.name.slice(0, 200) || "Upload",
          fileName: file.name.slice(0, 200) || "upload",
          bytes: file.bytes,
          manifest: manifest ?? {},
          problems,
          createdBy: { id: actor.id, name: actor.name },
          items: drafts.map(({ docs: _, ...d }) => d),
          source: origin.source,
          gates: origin.gates,
          files: [...files].filter(([sha]) => kept.has(sha)).map(([sourceSha256, bytes]) => ({ sourceSha256, bytes })),
          ...(origin.expect === undefined ? {} : { expect: origin.expect }),
        },
        this.#at(),
        origin.caps ?? undefined,
      );
    } catch (error) {
      if (error instanceof IntakeFull) throw this.#busy(actor.orgId, error, drafts.filter((d) => d.status === "pending").length);
      throw error;
    }
    // An earlier import of this bundle that was cut off: its waiting items are this upload's to check now.
    if (origin.source === "repo") await this.#store.supersedeWaiting(actor.orgId, id, this.#at());
    this.kick(actor.orgId);
    return (await this.#store.upload(actor.orgId, id))!;
  }

  /**
   * What intake finds before anything is kept (gates 1 and 2, a slug and a title once per bundle, one item per place,
   * the duplicate check, the version rule, checkpoints, pictures): each item's draft report and the bundle's problems,
   * with the picture files its waiting items name. Reads the site; writes nothing (`check` answers with it alone).
   */
  async #assess(actor: ContentActor, bundle: Bundle, origin: { readonly source: UploadSource }) {
    const manifest = isObject(bundle.manifest) ? bundle.manifest : null;
    const problems: GateProblem[] = [...bundle.problems];
    if (manifest === null) problems.push({ gate: "manifest", message: "The bundle has no manifest: give bundle_id, version, title, author, created_on, licence and originality" });
    // Study plans (core learn-plans.ts) hold no item of their own: their manifest reuses the site's.
    const reuses = isObject(bundle.manifest) && Array.isArray(bundle.manifest.tracks) && (bundle.manifest.tracks as ManifestTrack[]).some((t) => (t?.reuse ?? []).length > 0);
    if (bundle.items.length === 0 && !reuses) problems.push({ gate: "manifest", message: "The bundle has no items" });
    const languages = manifestLanguages(manifest);
    const tracks = new Set(Array.isArray(manifest?.tracks) ? manifest.tracks.flatMap((t) => (isObject(t) && typeof t.slug === "string" ? [t.slug] : [])) : []);

    // The live version of each Learn item's slug, for the language rule on a later version (F1-A2).
    const live = await this.#store.publishedTexts(
      actor.orgId,
      bundle.items.flatMap((b) => {
        const type = contentTypeOf(b.item);
        return type !== null && LEARN_TYPES.includes(type) && isObject(b.item) && typeof b.item.slug === "string" ? [{ namespace: namespaceOf(type), slug: b.item.slug }] : [];
      }),
    );

    // Gates 1 and 2, item by item.
    const drafts = bundle.items.map((b): UploadItemDraft & { warnings: string[]; docs?: readonly LanguageDoc[] } => {
      const type = contentTypeOf(b.item);
      const it = isObject(b.item) ? b.item : {};
      const slug = typeof it.slug === "string" && it.slug.length > 0 ? it.slug.slice(0, 200) : PLACEHOLDER_SLUG;
      const base = {
        namespace: type === null ? ("problem" as const) : namespaceOf(type),
        slug,
        type: type ?? (typeof it.schema === "string" ? it.schema.slice(0, 40) : "(unknown)"),
        version: typeof it.version === "number" && Number.isInteger(it.version) && it.version >= 1 ? it.version : 0,
        hash: contentHash(b.item, { assets: bundle.assets, file: b.file }),
        title: typeof it.title === "string" ? it.title.slice(0, 200) : "",
        item: null,
        // As the database works them out from an item it keeps (migration 0079): an item whose report is final now keeps none.
        languages: isObject(b.item) ? (({ own, others }) => [own, ...others])(itemLanguages(b.item)) : [],
      };
      const errors: GateProblem[] = [...b.problems];
      const warnings: string[] = [];
      // Too large to read (content-limits.ts): what is here only names it, so nothing else is said of it.
      if (b.problems.some((p) => p.gate === LIMITS_GATE)) return { ...base, status: "failed", problems: errors, warnings };
      if (type === null) errors.push({ gate: "schema", message: `${b.file}: "schema" must name a content type (parikshaa.content/dsa-problem@1, sql-problem, web-problem, mcq, lesson, project or system-design)` });
      else {
        for (const m of schemaProblems(type, b.item)) errors.push({ gate: "schema", message: m });
        if (errors.length === 0) {
          const now = live.get(`${namespaceOf(type)}:${slug}`);
          const published = now === undefined ? undefined : { version: now.version, languages: now.languages, ...(now.draft === undefined ? {} : { draft: now.draft }), similarity: textKept(now.text, shownText(type, b.item)) };
          const rules = ruleGates(type, b.item, { assets: bundle.assets, file: b.file, languages, sources: b.sources ?? [], ...(published === undefined ? {} : { published }) });
          errors.push(...rules.errors);
          warnings.push(...rules.warnings);
          for (const p of (it.placement as Placement[] | undefined) ?? []) if (!tracks.has(p.track)) errors.push({ gate: "rules", message: `placement: the track ${p.track} is not declared in the manifest's tracks` });
        }
      }
      if (errors.length > 0) return { ...base, status: "failed", problems: errors, warnings };
      return { ...base, status: "pending", item: b.item, problems: [], warnings, docs: languageDocs(type!, it) };
    });

    // A slug once per bundle, and a title once per type.
    const seen = new Map<string, number>();
    const titles = new Map<string, number>();
    drafts.forEach((d, i) => {
      if (d.slug === PLACEHOLDER_SLUG) return;
      const key = `${d.namespace}:${d.slug}`;
      const first = seen.get(key);
      if (first !== undefined) {
        fail(d, "duplicate", `the slug ${d.slug} is used twice in this bundle (also item ${first + 1})`);
        return;
      }
      seen.set(key, i);
      const title = `${d.type}:${d.title.toLowerCase()}`;
      const same = titles.get(title);
      if (same !== undefined && d.title !== "") fail(d, "duplicate", `the same title as item ${same + 1} (${drafts[same]!.slug})`);
      else titles.set(title, i);
    });

    // One item per place in a module: publishing orders a module by position, so two at one position interleave chapters.
    const places = new Map<string, number>();
    drafts.forEach((d, i) => {
      if (d.status === "failed" || !isObject(d.item)) return;
      for (const p of (d.item.placement as Placement[] | undefined) ?? []) {
        if (typeof p.position !== "number") continue;
        const place = `${p.track}\u0000${p.module}\u0000${p.position}`;
        const first = places.get(place);
        if (first !== undefined) {
          fail(d, "rules", `placement: position ${p.position} of module "${p.module}" (track ${p.track}) is item ${first + 1}'s (${drafts[first]!.slug}); give each item its own position`);
          return;
        }
        places.set(place, i);
      }
    });

    // Gate 11: text against the rest of the bundle and what the site has, in each language (L14).
    const asked = new Set<string>();
    for (const d of drafts) if (d.status === "pending") for (const doc of d.docs ?? []) for (const s of doc.shingles) asked.add(s);
    const index = new TextIndex(asked);
    // With nothing to look up (every item failed already), the site is not read.
    if (manifest !== null && asked.size > 0) await this.#indexSite(actor.orgId, index);
    for (const [i, d] of drafts.entries()) {
      if (d.docs === undefined || d.status !== "pending") continue;
      const found = duplicateProblems(index, d.docs, `${d.namespace}:${d.slug}`, `item ${i + 1} (${d.slug})`);
      for (const message of found.errors) fail(d, "duplicate", message);
      d.warnings.push(...found.warnings);
    }

    // The version rule, against what is kept: a skip needs no runner.
    const standing = await this.#store.standing(
      actor.orgId,
      drafts.filter((d) => d.status === "pending").map((d) => ({ namespace: d.namespace, slug: d.slug })),
    );
    for (const d of drafts) {
      if (d.status !== "pending") continue;
      const now = standing.get(`${d.namespace}:${d.slug}`);
      if (now === undefined) continue;
      if ("foreign" in now) {
        fail(d, "version", now.foreign);
        continue;
      }
      const decision = versionDecision(now, d);
      if (decision.action === "skip") Object.assign(d, { status: "skipped", item: null, warnings: [...d.warnings, `version ${d.version} with the same content is kept already: nothing to check`] });
      else if (decision.action === "refuse") fail(d, "version", decision.reason);
    }
    // v1.1 (D20): each slug a checkpoint names is a problem or MCQ of this bundle, or one an earlier upload keeps: the
    // same types either way. Only for a manifest that passed (its schema bounds how much there is to walk).
    const named = problems.length === 0 ? checkpointSlugs(manifest) : [];
    if (named.length > 0) {
      const questions: readonly (ContentType | null)[] = ["dsa-problem", "sql-problem", "web-problem", "mcq"];
      const inBundle = new Set(bundle.items.flatMap((b) => (questions.includes(contentTypeOf(b.item)) && isObject(b.item) && typeof b.item.slug === "string" ? [b.item.slug] : [])));
      const onSite = await this.#store.keptQuestions(actor.orgId, named.map((n) => n.slug).filter((s) => !inBundle.has(s)));
      const missing = named.filter((n) => !inBundle.has(n.slug) && !onSite.has(n.slug));
      for (const n of missing.slice(0, MAX_CHECKPOINT_MESSAGES)) problems.push({ gate: "manifest", message: unknownCheckpointSlug(n, true) });
      if (missing.length > MAX_CHECKPOINT_MESSAGES) problems.push({ gate: "manifest", message: `manifest: … and ${missing.length - MAX_CHECKPOINT_MESSAGES} more checkpoint slugs like these` });
    }
    // Pictures (plan P18; F3 §3.3, F3-A8): the bundle's together, then each waiting item's against the library. The
    // limits are a console upload's, one ZIP; the repository's import reads a whole stage folder, so it is held to them
    // a chapter at a time (as the console takes a stage: one ZIP a chapter folder), and a chapter over them fails alone.
    const typed = bundle.items.flatMap((b, at) => {
      const type = contentTypeOf(b.item);
      return type === null ? [] : [{ type, item: b.item, file: b.file, at }];
    });
    if (origin.source === "repo") {
      for (const over of chapterMediaProblems(typed, bundle.assets)) {
        for (const t of over.items) {
          const d = drafts[t.at];
          if (d?.status === "pending") for (const message of over.problems) fail(d, "media", message);
        }
      }
    } else for (const message of bundleMediaProblems(typed, bundle.assets)) problems.push({ gate: "media", message });
    const files = await this.#pictures(actor.orgId, bundle, drafts);
    // The files the waiting items name, kept with the upload for the worker phase (migration 0096), in this one
    // transaction: a console upload's are at most its limit; a repository import's are held to their own.
    const pictureFiles = () => new Set(drafts.flatMap((d) => (d.status === "pending" ? Object.values(d.media ?? {}).flatMap((m) => ("source_sha256" in m ? [m.source_sha256] : [])) : [])));
    if (origin.source === "repo") {
      const waiting = pictureFiles();
      const bytes = [...files].reduce((n, [sha, b]) => n + (waiting.has(sha) ? b.length : 0), 0);
      const most = this.#limits.repoPictureBytes;
      if (bytes > most) {
        problems.push({ gate: "media", message: `the folder's new pictures are ${(bytes / 1048576).toFixed(1)} MiB together; one import keeps at most ${(most / 1048576).toFixed(1)} MiB until they are encoded: upload its chapters from the console (Content, Uploads), one ZIP each` });
      }
    }
    // A bundle-level problem stops every item: nothing goes to the runner.
    if (problems.length > 0) for (const d of drafts) if (d.status === "pending") fail(d, "manifest", "the bundle's manifest has problems (above); fix them and upload again");
    const kept = pictureFiles();
    return { manifest, problems, drafts, files, kept };
  }

  /**
   * Each waiting item's pictures, at intake (plan P18; F3 §3.3 steps 2 and 5): read by their headers only (gate 2 did,
   * M1-M5) and hashed; a library picture must be there and not retired or taken down (M10), a file must not have been
   * taken down (M2b): else the item fails, gate `media`. What it names goes with it to the worker (`media`, by key),
   * which encodes the files, read from the copies kept with the upload: the files are given back, by their hash. On a
   * server that keeps no pictures, an item with one fails.
   */
  async #pictures(orgId: OrgId, bundle: Bundle, drafts: (UploadItemDraft & { media?: Record<string, UploadPicture> })[]): Promise<Map<string, Uint8Array>> {
    const files = new Map<string, Uint8Array>();
    for (const [i, d] of drafts.entries()) {
      const b = bundle.items[i];
      const type = b === undefined ? null : contentTypeOf(b.item);
      if (d.status !== "pending" || b === undefined || type === null) continue;
      const { entries } = collectMedia(type, b.item, { file: b.file });
      if (entries.length === 0) continue;
      if (this.#media === null) {
        fail(d, "media", NO_PICTURES);
        continue;
      }
      const media: Record<string, UploadPicture> = {};
      const library = new Map<string, LibraryPicture>();
      const sources = new Map<string, string>();
      const found = new Map<string, Uint8Array>();
      for (const e of entries) {
        if (e.media !== undefined) {
          const kept = library.has(e.media) ? null : await this.#media.store.get(orgId, e.media);
          if (kept !== null) library.set(e.media, { retired: kept.retired !== null, blocked: kept.blocked !== null });
          media[e.key] = { sha256: e.media };
          continue;
        }
        const bytes = e.path === undefined ? undefined : bundle.assets.get(e.path);
        const read = bytes === undefined ? null : inspectPicture(bytes);
        // Not in the bundle, or not a picture: gate 2 failed the item for it already (M1-M5).
        if (bytes === undefined || read === null || !read.ok) continue;
        sources.set(e.label, read.header.sha256);
        found.set(read.header.sha256, bytes);
        media[e.key] = { source_sha256: read.header.sha256, width: read.header.width, height: read.header.height };
      }
      const blocked = new Set<string>();
      for (const sha of new Set(sources.values())) if ((await this.#media.store.blockedSource(orgId, sha)) !== null) blocked.add(sha);
      const refused = libraryProblems(entries, library, blocked, sources);
      for (const message of refused) fail(d, "media", message);
      if (refused.length > 0 || d.status !== "pending") continue;
      d.media = media;
      for (const [sha, bytes] of found) files.set(sha, bytes);
    }
    return files;
  }

  /**
   * What the site has, for gate 11: each live problem's and lesson's text, and
   * (L14) each published item's translations, which are kept with the item
   * until the live rows hold them (P09). One reading at a time for an
   * organisation, as each holds all its texts at once, and the server's other
   * requests go on between texts.
   */
  async #indexSite(orgId: OrgId, index: TextIndex): Promise<void> {
    const before = this.#indexing.get(orgId) ?? Promise.resolve();
    const mine = before.then(() => this.#readSite(orgId, index));
    const settled = mine.catch(() => undefined);
    this.#indexing.set(orgId, settled);
    await mine.finally(() => {
      if (this.#indexing.get(orgId) === settled) this.#indexing.delete(orgId);
    });
  }

  async #readSite(orgId: OrgId, index: TextIndex): Promise<void> {
    const scope = practiceStaff(orgId);
    // Problems as their texts alone: the full rows carry every question with its tests (statement timeout on staging, 2 Dec 2026).
    const [problems, lessons, translated] = await Promise.all([this.#practice.problemTexts(scope), this.#prep.lessons(scope), this.#store.translatedTexts(orgId)]);
    let read = 0;
    const add = async (label: string, key: string, text: string) => {
      index.add({ label, key, shingles: shingles(text) });
      read += text.length;
      if (read < INDEX_STEP_CHARS) return;
      read = 0;
      await new Promise<void>((resolve) => setImmediate(resolve));
    };
    for (const p of problems) await add(`the site's problem ${p.slug}`, `problem:${p.slug}`, `${p.title}\n${p.stem}`);
    for (const l of lessons) await add(`the site's lesson ${l.slug}`, `lesson:${l.slug}`, `${l.title}\n${l.body}`);
    for (const t of translated) await add(inLanguage(`the site's ${t.namespace} ${t.slug}`, t.lang), `${t.namespace}:${t.slug}`, t.text);
  }

  // --- reading -----------------------------------------------------------------------------------

  async list(orgId: OrgId): Promise<readonly UploadSummary[]> {
    return this.#store.uploads(orgId);
  }

  /** An upload with every item's report. While it is still checking, the worker is woken, in case a restart stopped it. */
  async detail(orgId: OrgId, id: string): Promise<UploadDetail> {
    const found = await this.#store.upload(orgId, id);
    if (found === null) throw new PracticeError("not_found", "No such upload");
    if (found.state !== "checking") return found;
    // Nothing left to check, yet not done: closed here, or it would be looked at for ever (settleUpload).
    if (found.counts.pending + found.counts.checking === 0 && (await this.#store.settleUpload(orgId, id, new Date(this.#now())))) return (await this.#store.upload(orgId, id)) ?? found;
    this.kick(orgId);
    return found;
  }

  // --- the worker ---------------------------------------------------------------------------------

  /**
   * Start working through the organisation's waiting items: up to `lanes`
   * loops in this process, each taking one item at a time. A kick while they
   * run only tops them up.
   */
  kick(orgId: OrgId): void {
    let loops = this.#working.get(orgId);
    if (loops === undefined) {
      loops = new Set();
      this.#working.set(orgId, loops);
    }
    const mine = loops;
    while (mine.size < this.#lanes) {
      const loop: Promise<void> = this.#loop(orgId)
        .catch((error: unknown) => this.#onError(error))
        .finally(() => {
          mine.delete(loop);
          if (mine.size === 0 && this.#working.get(orgId) === mine) this.#working.delete(orgId);
        });
      mine.add(loop);
    }
  }

  /** Until this process's worker for the organisation has nothing left (tests, and a clean shutdown). */
  async idle(orgId: OrgId): Promise<void> {
    for (let loops = this.#working.get(orgId); loops !== undefined; loops = this.#working.get(orgId)) await Promise.all([...loops]);
  }

  /**
   * How many of an upload's items another worker (another server, or the API
   * beside the repository's import) is checking now: under a claim it took or
   * touched in the last `staleMs`. Not this process's own. The repository
   * import waits for them (content-import.ts); a claim gone quiet longer is
   * not counted, as this worker takes the item back.
   */
  async heldElsewhere(orgId: OrgId, uploadId: string): Promise<number> {
    const live = await this.#store.claimedSince(orgId, uploadId, new Date(this.#now() - this.#staleMs));
    return live.filter((position) => !this.#mine.has(claimKey(orgId, uploadId, position))).length;
  }

  /**
   * How many of an upload's items are put off now (`DEFER`: the runner did
   * not take them at a look, though it took other work), and in how many
   * milliseconds the first of them may be taken again; null when none is.
   * The repository import waits for them (content-import.ts): each has a
   * last look, at which it fails if the runner still does not take it.
   */
  async deferred(orgId: OrgId, uploadId: string): Promise<{ readonly count: number; readonly dueInMs: number | null }> {
    const now = this.#now();
    const off = await this.#store.deferred(orgId, uploadId, new Date(now));
    return { count: off.count, dueInMs: off.next === null ? null : Math.max(0, off.next.getTime() - now) };
  }

  /**
   * How many times this process's worker has put one of the organisation's
   * items back because the runner took nothing at all: not the item, and not
   * the check program at any of its tries (or it said it was busy). The
   * repository import counts a look without progress only after one
   * (content-import.ts): a look at which the worker is on an item put off
   * before, now due, is not the runner away.
   */
  releases(orgId: OrgId): number {
    return this.#released.get(orgId) ?? 0;
  }

  /**
   * The server's sweep (main.ts, every `STALE_MS`, and soon after boot): wake
   * the worker of each organisation that has an item to take (one waiting,
   * or one whose worker went quiet), when this process's is not running. A
   * restart, or loops that put their items back while the runner was away,
   * then leave nothing waiting for someone to open the upload. Gives how
   * many organisations it woke. Nothing without a runner.
   */
  async resume(orgIds: readonly OrgId[]): Promise<number> {
    if (this.#run === null) return 0;
    let woken = 0;
    for (const orgId of orgIds) {
      if (this.#working.has(orgId) || !(await this.#store.claimable(orgId, this.#staleMs, this.#at()))) continue;
      this.kick(orgId);
      woken++;
    }
    return woken;
  }

  /**
   * One loop: claim an item, check it, report it, until none waits now. An
   * item the runner does not take while it takes other work is put off, and
   * the loop goes on to the next (`DEFER`); when the runner takes nothing at
   * all, the loop stops, and the next look, upload or sweep wakes it.
   */
  async #loop(orgId: OrgId): Promise<void> {
    for (;;) {
      const claim = await this.#store.claimNext(orgId, this.#staleMs, this.#at());
      if (claim === null) return;
      const key = claimKey(orgId, claim.uploadId, claim.position);
      this.#mine.add(key);
      let outcome: CheckOutcome;
      try {
        outcome = await this.#check(orgId, claim);
      } finally {
        this.#mine.delete(key);
      }
      // Said, so a server's log shows why its items wait, with what the runner answered.
      if (outcome.kind === "deferred") this.#log(outcome.why);
      if (outcome.kind !== "released") continue;
      // The loop stops: the next look, upload or sweep wakes the worker again. (`#check` counted it: `releases`.)
      this.#onError(new RunnerUnavailable(outcome.why));
      return;
    }
  }

  /**
   * Whether the runner takes work at all now: the check program (`PROBE`),
   * through the items' own way to it, sent up to `PROBE_TRIES` times while
   * the claim is kept (`stillMine`; `keep` touches it between tries).
   */
  async #probe(stillMine: () => boolean, keep: () => Promise<void>): Promise<ProbeOutcome> {
    let last: unknown = new RunnerUnavailable("No runner is configured");
    let tries = 0;
    for (let k = 0; this.#run !== null && k < PROBE_TRIES && stillMine(); k++) {
      if (k > 0) {
        await this.#sleep(Math.min(RETRY.maxMs, RETRY.firstMs * 2 ** (k - 1)));
        await keep().catch(() => undefined);
        if (!stillMine()) break;
      }
      tries++;
      try {
        await this.#run(PROBE);
        return { taken: true };
      } catch (error) {
        last = error;
      }
    }
    return { taken: false, tries, last };
  }

  /**
   * An item's turn on the runner, one of `inFlight`: given at once while one is free, else when another item is done
   * with its own. Null when the runner took nothing of an item meanwhile: this one would only find it away again.
   */
  async #turn(orgId: OrgId): Promise<(() => void) | null> {
    let turns = this.#turns.get(orgId);
    if (turns === undefined) this.#turns.set(orgId, (turns = { busy: 0, waiting: [] }));
    const t = turns;
    const done = () => {
      const next = t.waiting.shift();
      if (next === undefined) t.busy--;
      else next(); // The turn goes on to it.
    };
    if (t.busy < this.#inFlight) {
      t.busy++;
      return done;
    }
    const before = this.releases(orgId);
    await new Promise<void>((given) => t.waiting.push(given));
    if (this.releases(orgId) === before) return done;
    done();
    return null;
  }

  async #check(orgId: OrgId, claimed: ClaimedItem): Promise<CheckOutcome> {
    // The claim, kept fresh: a heartbeat between gate steps, and a timer while a step waits or runs.
    let claim = claimed;
    let touchedAt = this.#now();
    let lost = false;
    let touching: Promise<void> | null = null;
    const touch = (): Promise<void> => {
      if (lost) return Promise.reject(new ClaimLost());
      if (touching !== null) return touching;
      if (this.#now() - touchedAt < this.#touchMs) return Promise.resolve();
      touching = (async () => {
        try {
          const touched = await this.#store.touchClaim(orgId, claim, this.#at());
          if (touched === null) {
            lost = true;
            throw new ClaimLost();
          }
          claim = touched;
          touchedAt = this.#now();
        } catch (error) {
          // The database did not answer: the claim stands as it was, and the next heartbeat tries again. (Gone
          // quiet past `staleMs`, another worker may take the item; this one's report then finds it lost.)
          if (error instanceof ClaimLost) throw error;
        } finally {
          touching = null;
        }
      })();
      return touching;
    };
    const timer = setInterval(() => void touch().catch(() => undefined), this.#touchMs);
    timer.unref?.();
    // A runner request that finds the runner down or the lane full is tried again, the claim kept. One the runner
    // did not answer in time is sent again only RETRY.timeouts times: the runner may still be running it. One it
    // refused as it is is not sent again: it would be refused again.
    const outer = this.#run;
    let timeouts = 0;
    // The item's turn on the runner, taken at its first request and kept until its gates are done.
    let turn: Promise<(() => void) | null> | null = null;
    const run: Run | null =
      outer === null
        ? null
        : async (request) => {
            if ((await (turn ??= this.#turn(orgId))) === null) throw new RunnerAway();
            await touch();
            for (let attempt = 1; ; attempt++) {
              try {
                return await outer(request);
              } catch (error) {
                if (!(error instanceof RunnerUnavailable) || refusedAsItIs(error) || attempt >= RETRY.attempts) throw error;
                if (error instanceof RunnerTimedOut && ++timeouts > RETRY.timeouts) throw error;
              }
              await this.#sleep(Math.min(RETRY.maxMs, RETRY.firstMs * 2 ** (attempt - 1)));
              await touch();
            }
          };

    const type = claim.type as ContentType;
    let gates: { problems: GateProblem[]; warnings: string[]; built: Built } | null = null;
    let failure: unknown = null;
    /** The check program, once this item's request found the runner down or failing at every try; null when not sent. */
    let probe: ProbeOutcome | null = null;
    try {
      const reused = await this.#reused(orgId, claim);
      gates = reused ?? (await runGates(type, claim.item, run, { mode: claim.gates, heartbeat: touch }));
      // Its traced dry runs, as the visuals command builds them, so an item uploaded from the console gets its player
      // as the repository's import does (lane 3A).
      if (gates.problems.length === 0) gates = await this.#traced(claim.item, gates, run);
      if (reused !== null && turn !== null) gates.warnings.push(`${DRY_RUNS_REDRAWN} their own words changed (a caption, an alt text), so the runner traced them once more; its tests and outputs are the version before's`);
      // Its pictures, encoded and put in the library (plan P18), so a draft names each by its hash.
      if (gates.problems.length === 0) gates = await this.#encode(orgId, claim, gates, touch);
    } catch (error) {
      failure = error;
      // The item's fault or the runner's, asked while the claim is still kept fresh (the check may wait in a lane).
      if (untaken(failure) && !(failure instanceof RunnerAway) && mayBeTheItem(failure) && !lost) probe = await this.#probe(() => !lost, touch);
    } finally {
      // No heartbeat from here on: one landing while the item is put back would move its claim, and keep it.
      clearInterval(timer);
      // Put back uncounted when the runner took nothing: said before the turn goes on, so the items waiting for one go back too.
      const away = !lost && untaken(failure) && !(failure instanceof RunnerAway) && (probe === null || !probe.taken);
      if (away) this.#released.set(orgId, this.releases(orgId) + 1);
      if (turn !== null) void (turn as Promise<(() => void) | null>).then((done) => done?.());
    }
    await (touching as Promise<void> | null)?.catch(() => undefined);
    if (lost || failure instanceof ClaimLost) return { kind: "lost" };
    if (failure instanceof RunnerAway) {
      await this.#store.releaseItem(orgId, claim);
      return { kind: "released", why: `${claim.slug} (upload ${claim.uploadId}): ${failure.message}` };
    }
    if (untaken(failure)) {
      const item = `${claim.slug} (upload ${claim.uploadId})`;
      const tried = `The runner did not take ${item} after ${RETRY.attempts} tries (last: ${failure.message})`;
      // The runner took nothing, the check program included (or was busy, which is never the item): down or full.
      // The item waits, uncounted, for the next look.
      if (probe === null || !probe.taken) {
        await this.#store.releaseItem(orgId, claim);
        const why =
          probe === null
            ? "no check program was sent: that answer is the runner's, whatever the item"
            : `nor a short check program, ${probe.tries} ${probe.tries === 1 ? "try" : "tries"} (last: ${messageOf(probe.last)})`;
        return { kind: "released", why: `${tried}; ${why}. It is down or full: the items wait for the next look at the upload, the next upload or the sweep` };
      }
      // The runner is up and does not take this item: put it off and go on to the ones behind it, up to its last look.
      const looks = claim.deferrals + 1;
      if (looks < DEFER.looks) {
        const ms = deferMs(claim.deferrals);
        if (!(await this.#store.deferItem(orgId, claim, new Date(this.#now() + ms)))) return { kind: "lost" };
        return { kind: "deferred", why: `${tried}, though it took a short check program: put off ${minutes(ms)} (look ${looks} of ${DEFER.looks}); the worker goes on to the items behind it` };
      }
      const waited = Array.from({ length: looks - 1 }, (_, k) => deferMs(k)).reduce((a, b) => a + b, 0);
      gates = { problems: [neverTaken(looks, waited, failure)], warnings: [], built: {} };
    }
    const result = gates ?? { problems: [stoppedBy(failure)], warnings: [], built: {} };
    let built = result.built;
    let item = claim.item;
    let projection: Projection | null = null;
    if (result.problems.length === 0) {
      // Checked on every test, as the gates made them.
      projection = project(type, claim.item, result.built);
      result.problems.push(...projectionProblems(projection), ...seoProblems(type, claim.item));
      // And in every other language it has, as its rows would keep it (plan H3).
      if (result.problems.length === 0) result.problems.push(...overlayProblems(type, claim.item, result.built));
      if (projection.kind === "none") result.warnings.push(`not published to Learn: ${projection.reason}`);
      // A lesson's hand-written dry run that Learn shows as text, and why (a DSA problem's are #traced's).
      if (type === "lesson") result.warnings.push(...visualsOf(type, claim.item, result.built).asText);
      if (type === "dsa-problem") result.warnings.push(...sceneVisual(claim.item).asText);
    }
    if (result.problems.length === 0) {
      // A set over 64 KiB goes to storage before any row is written; the draft keeps its reference. A lesson's
      // hands-on sets are its item's own: storage takes them now too, and the draft's item keeps their reference in
      // place of the tests (plan 142o), so one it will not keep fails here, as a problem's does, and nothing is kept.
      try {
        built = await this.#slim(orgId, result.built, touch);
        if (projection?.kind === "lesson") ({ item } = await storeHandsOn(claim.item, (tests) => this.#tests.keep(orgId, tests, touch)));
      } catch (error) {
        if (error instanceof ClaimLost || lost) return { kind: "lost" };
        if (!(error instanceof TestsUnavailable)) throw error;
        result.problems.push({ gate: "storage", message: `${error.message}. Nothing of the item is kept: upload it again once storage takes it.` });
      }
    }
    const title = isObject(claim.item) && typeof claim.item.title === "string" ? claim.item.title : claim.slug;
    const outcome = await this.#store.finishItem(
      orgId,
      claim,
      {
        problems: result.problems,
        warnings: result.warnings,
        draft:
          result.problems.length > 0
            ? null
            : { namespace: claim.namespace, slug: claim.slug, type, title, version: claim.version, hash: claim.hash, item, built, uploadId: claim.uploadId, warnings: result.warnings, media: picturesOf(built) },
      },
      this.#at(),
    );
    return { kind: outcome === "lost" ? "lost" : "reported" };
  }

  /**
   * The text-only path (STAGING-FINISH §4 lane 2A, §7 item 26): the gates of the version kept under the claimed item's
   * slug, in place of running them again, when they stand for this one too. That is when the kept version is of the
   * same type, its runner gates were at least the ones this upload asks for (a repository import's produce-only gates
   * do not stand for a console upload's every gate), what it keeps of them is whole (a problem's tests, inline or in
   * storage this server reads), and the two are the same without their words (`gateInputs`: references, generators,
   * tests, starters, limits; not the editorial, a lesson's text, the statement or the translations), both sides by the
   * same code. The item gets the kept built as its own, its samples explained in its own words (`builtInWords`), and the warnings its gates gave (`gateWarning`: not its intake's, which read its text,
   * nor the projection's), and goes on as one the runner checked: the projection, its texts in other languages
   * and storage are checked as before, and the version rule decides again as it is kept. The runner gets nothing,
   * so a writer's new editorial goes live in minutes, not after the gates of every item it is in run again. Null:
   * run them.
   */
  async #reused(orgId: OrgId, claim: ClaimedItem): Promise<GateOutcome | null> {
    const type = claim.type as ContentType;
    const kept = await this.#store.keptGates(orgId, claim.namespace, claim.slug);
    if (kept === null || kept.type !== type || (claim.gates === "full" && kept.gates !== "full")) return null;
    const before = keptBuilt(type, kept.built);
    if (before === null || (before.storedTests !== undefined && !this.#tests.stored)) return null;
    if (gateInputsHash(type, kept.item) !== gateInputsHash(type, claim.item)) return null;
    const worded = builtInWords(type, claim.item, before);
    if (worded === null) return null;
    // A live version's stored set was read back whole as it was published: said on, so this one's publish need not.
    const built = kept.live && worded.storedTests !== undefined ? { ...worded, testsReadBack: worded.storedTests.sha256 } : worded;
    const mode = kept.gates === "produce" ? "produce only" : "every gate";
    // What its gates warned of stands for this version too (the same programs, tests and limits), as gated afresh;
    // a kept version that passed on its own kept version's gates keeps theirs, so they carry on down the versions.
    const reuse = `${GATES_REUSED} the runner ran nothing: version ${kept.version} passed the runner's gates (${mode}) with the same references, generators, tests, starters and limits, and its tests and outputs stand for this version`;
    const warnings = new Set([reuse, ...(kept.gates === "produce" ? [NOT_CHECKED.produce] : []), ...kept.warnings.filter(gateWarning)]);
    return { problems: [], warnings: [...warnings], built };
  }

  /**
   * A DSA problem's traced dry runs (content-visuals.ts; F2 §3.4 step 5) in its built, as the visuals command builds
   * them after an import: each one built for what the item holds now is kept as it is (the text-only path keeps the
   * version before's, lane 2A) and the runner runs nothing for it; the rest are built on the runner, two harness runs
   * each, through the item's own way to it (its retries and heartbeats). A dry run that does not build is a warning,
   * never a problem: the item passes, and Learn shows its alt text in its place (publishing marks only a dry run its
   * built holds a doc for: content-publish.ts `visualsOf`). Its built says so (`visualFailures`), and a later version
   * with the same inputs to it is not run again (the visuals command runs it). A runner that takes none of them is a
   * warning too: the ones built already are kept. An item with no traced dry run is given back as it came.
   */
  async #traced(item: unknown, gates: GateOutcome, run: Run | null): Promise<GateOutcome> {
    if (!isTraced(item)) return gates;
    const notBuilt = (why: string) => `dry run not built (Learn shows its alt text until it is): ${why}`;
    let build: VisualBuild;
    try {
      build = await buildItemVisuals(item, run ?? NO_RUNNER, { built: gates.built, knownFailures: true });
    } catch (error) {
      if (error instanceof ClaimLost || error instanceof RunnerAway) throw error;
      const kept = currentVisuals(item, gates.built);
      return {
        ...gates,
        warnings: [...gates.warnings, notBuilt(`the runner did not take its trace (${messageOf(error)}); upload the item again, or run the visuals command`)],
        built: withVisuals(gates.built, item, kept) as Built,
      };
    }
    return {
      problems: gates.problems,
      warnings: [...gates.warnings, ...build.problems.map(notBuilt), ...build.warnings],
      built: withVisuals(gates.built, item, build.visuals, build.failed) as Built,
    };
  }

  /**
   * An item's pictures in the worker phase (plan P18; F3 §3.3 steps 3 and 4, F3-A8): each file the intake hashed is
   * the library's already when the same file went through the same pipeline (no encode), else it is encoded here,
   * one at a time per organisation, in the encoder's child process, and put in the library (its bucket, or its rows
   * without one); a library picture must still be there and not taken down. Its built names each by key
   * (`built.media`: hash and size), which publishing reads. A picture the encoder refuses (M6) fails the item and
   * names the picture; a heartbeat between pictures keeps the claim. An item with no picture keeps no `media`.
   */
  async #encode(orgId: OrgId, claim: ClaimedItem, gates: GateOutcome, touch: () => Promise<void>): Promise<GateOutcome> {
    const named = Object.entries(claim.media);
    if (named.length === 0) {
      const { media: _, ...built } = gates.built as Built & { media?: unknown };
      return { ...gates, built: built as Built };
    }
    const m = this.#media;
    if (m === null) return { ...gates, problems: [...gates.problems, { gate: "media", message: NO_PICTURES }] };
    const problems: GateProblem[] = [];
    const warnings: string[] = [];
    const media: Record<string, { sha256: string; width: number; height: number }> = {};
    for (const [key, picture] of named) {
      await touch();
      const taken = `${key}: this picture was taken down`;
      if ("sha256" in picture) {
        const kept = await m.store.get(orgId, picture.sha256);
        if (kept === null || kept.blocked !== null) problems.push({ gate: "media", message: kept === null ? `${key}: no picture with that hash in the library; include the file` : taken });
        else media[key] = { sha256: kept.sha256, width: kept.width, height: kept.height };
        continue;
      }
      let kept = await m.store.bySource(orgId, picture.source_sha256, MEDIA_PIPELINE);
      if (kept === null) {
        const bytes = await this.#store.uploadFile(orgId, claim.uploadId, picture.source_sha256);
        if (bytes === null) {
          problems.push({ gate: "media", message: `${key}: its file is no longer kept with the upload; upload the item again` });
          continue;
        }
        try {
          const encoded = await m.encoder.encode(orgId, bytes);
          warnings.push(...encoded.warnings.map((w) => `${key}: ${w}`));
          await touch();
          kept = (await m.store.add(orgId, { sourceSha256: encoded.sourceSha256, pipeline: encoded.pipeline, large: encoded.large, small: encoded.small, name: key, firstUploadId: claim.uploadId, by: UPLOAD_AUTHOR }, m.blobs)).record;
        } catch (error) {
          if (!(error instanceof MediaRefused)) throw error;
          problems.push({ gate: "media", message: `${key}: ${error.message}` });
          continue;
        }
      }
      if (kept.blocked !== null) problems.push({ gate: "media", message: taken });
      else media[key] = { sha256: kept.sha256, width: kept.width, height: kept.height };
    }
    if (problems.length > 0) return { problems: [...gates.problems, ...problems], warnings: [...gates.warnings, ...warnings], built: gates.built };
    return { problems: gates.problems, warnings: [...gates.warnings, ...warnings], built: { ...gates.built, media } as Built };
  }

  /**
   * What a draft keeps of what the gates made: tests over 64 KiB as their
   * reference in storage (test-sets.ts), the rest as made. TestsUnavailable
   * when storage does not take them (or there is none, in production).
   */
  async #slim(orgId: OrgId, built: Built, heartbeat?: () => Promise<void>): Promise<Built> {
    if (built.tests === undefined) return built;
    const kept = await this.#tests.keep(orgId, codeTests(built.tests), heartbeat);
    if ("tests" in kept) return built;
    const { tests: _, ...rest } = built;
    return { ...rest, storedTests: kept.storedTests };
  }

  /**
   * A lesson's hands-on tasks as their rows keep them: a set over 64 KiB in
   * storage, the task's question holding its reference and samples
   * (test-sets.ts), exactly as a problem's; the rest inline. Their tests are
   * the item's own, not the gates': the check keeps them and the draft's item
   * holds the reference in their place (plan 142o, storeHandsOn), so a task
   * projected from it has `storedTests` and nothing to keep here. A lesson
   * whose item an earlier server wrote holds its tests inline: publishing
   * keeps them, under the same name, before any row is written (staging, 3
   * Dec 2026: 26 tasks went live with over 64 KiB inline). TestsUnavailable
   * when storage does not take one, or there is none, in production.
   */
  async #keepHandsOn(orgId: OrgId, projection: LessonProjected, heartbeat?: () => Promise<void>): Promise<LessonProjected> {
    const handsOn: ProblemProjection[] = [];
    for (const task of projection.handsOn) {
      const question = task.question;
      if (question.kind !== "code" || question.tests === undefined) {
        handsOn.push(task);
        continue;
      }
      const kept = await this.#tests.keep(orgId, question.tests, heartbeat);
      if ("tests" in kept) {
        handsOn.push(task);
        continue;
      }
      const { tests: _, ...rest } = question;
      handsOn.push({ ...task, question: { ...rest, storedTests: kept.storedTests } });
    }
    return { ...projection, handsOn };
  }

  /** Why a hands-on task's stored tests cannot be read back as their reference says, or null when every one can. One fetch each, checked, through the cache. */
  async #unreadable(orgId: OrgId, projection: LessonProjected): Promise<string | null> {
    for (const task of projection.handsOn) {
      if (task.question.kind !== "code" || task.question.storedTests === undefined) continue;
      try {
        await this.#tests.load(orgId, task.question.storedTests);
      } catch (error) {
        if (!(error instanceof TestsUnavailable)) throw error;
        return `${task.slug}: ${error.message}`;
      }
    }
    return null;
  }

  // --- publishing ---------------------------------------------------------------------------------

  /**
   * Publish an upload's drafts: the items named, or every item of it that
   * passed. Each is published as the version this upload brought; one that a
   * later upload has changed since is refused (publish it from that upload).
   */
  async publish(actor: ContentActor, uploadId: string, only?: readonly { readonly namespace: ContentNamespace; readonly slug: string }[]): Promise<PublishResult> {
    const upload = await this.#store.upload(actor.orgId, uploadId);
    if (upload === null) throw new PracticeError("not_found", "No such upload");
    const wanted =
      only === undefined
        ? upload.items.filter((i) => i.status === "passed")
        : only.map((k) => upload.items.find((i) => i.namespace === k.namespace && i.slug === k.slug) ?? { ...k, status: "missing" as const, version: 0, hash: "" });
    const site = new SiteWriter(actor.orgId, this.#practice, this.#prep, this.#store, this.#log);
    const results: ({ readonly refused: PublishResult["refused"][number] } | { readonly published: PublishResult["published"][number] })[] = [];
    // One named twice is published once, then refused: one at a time then.
    const atOnce = new Set(wanted.map((w) => `${w.namespace}:${w.slug}`)).size === wanted.length ? this.#lanes : 1;
    for (let at = 0; at < wanted.length; at += atOnce) {
      const some = wanted.slice(at, at + atOnce);
      const keptNow = await this.#store.items(actor.orgId, some.filter((w) => w.status === "passed"));
      const ready = await settled(some.map((want) => this.#ready(actor.orgId, want, keptNow.get(`${want.namespace}:${want.slug}`) ?? null, upload.manifest)));
      const write = async (r: PublishReady | PublishRefused) => ("message" in r ? { refused: r } : this.#putLive(actor, site, r, upload.manifest));
      // A problem on the site already is a row of its own: those are written together. The rest (a new problem takes the
      // next position, a lesson its quiz's and tasks' rows, a picture may be another item's too) one after another, in the upload's order.
      const own = (r: PublishReady | PublishRefused) => "kept" in r && r.projection.kind === "problem" && r.kept.problemId !== null && !hasPictures(r.projection.media);
      const together = await settled(ready.map(async (r) => (own(r) ? write(r) : null)));
      for (const [i, r] of ready.entries()) results.push(together[i] ?? (await write(r)));
    }
    const published = results.flatMap((r) => ("published" in r ? [r.published] : []));
    const refused = results.flatMap((r) => ("refused" in r ? [r.refused] : []));
    await site.saveTracks(wanted);
    // Only an upload that put something live has a word on its tests, and none over a newer upload's.
    const stageTests = published.length === 0 ? null : await saveStageTests(this.#store.stageTests, actor.orgId, upload.manifest, new Date(upload.createdAt));
    return { published, refused, ...(stageTests === null ? {} : { stageTests }) };
  }

  /** An item of an upload read for publishing: what is to be written for it, or why it is refused. Writes no row. */
  async #ready(
    orgId: OrgId,
    want: { readonly namespace: ContentNamespace; readonly slug: string; readonly status: string; readonly version: number; readonly hash: string },
    kept: ContentItem | null,
    manifest: unknown,
  ): Promise<PublishReady | PublishRefused> {
    const refuse = (message: string, code?: PublishRefusalCode): PublishRefused => ({ namespace: want.namespace, slug: want.slug, message, ...(code === undefined ? {} : { code }) });
    if (want.status !== "passed") {
      return refuse(want.status === "missing" ? "This upload has no such item" : `Only an item that passed its checks can be published; this one is ${want.status}`);
    }
    if (kept === null || kept.version !== want.version || kept.hash !== want.hash) {
      return refuse("A later upload has changed this item since; publish it from that upload");
    }
    if (kept.state === "published") {
      return refuse(`Version ${kept.version} is published already`);
    }
    const draft = kept.built as Built;
    const first = project(kept.type, kept.item, draft);
    if (first.kind === "none") {
      return refuse(first.reason);
    }
    // What Learn cannot show yet, premium problems, a lesson's tier against its place (plan D30).
    const rule = publishRefusal(kept.type, kept.item, { manifest });
    if (rule !== null) {
      return refuse(rule.message, rule.code);
    }
    // A draft an earlier worker kept with its tests inline: over 64 KiB, they go to storage now, and the item keeps their reference.
    let built: Built;
    try {
      built = await this.#slim(orgId, draft);
    } catch (error) {
      if (!(error instanceof TestsUnavailable)) throw error;
      return refuse(`Its tests could not be kept in storage just now (${error.message}); publish it again in a while`);
    }
    // Stored tests go live only when this server can read them as the reference says (storage configured, the object
    // there, its bytes the SHA-256's): else every submission would get 503. One fetch, checked, through the cache.
    // One a version before went live with was read so then, and an object never changes: that it is there still
    // is enough, asked without fetching it (a stage of new words would else fetch every set of the site).
    if (built.storedTests !== undefined && !(built.storedTests.sha256 === built.testsReadBack && (await this.#tests.there(orgId, built.storedTests)))) {
      try {
        await this.#tests.load(orgId, built.storedTests);
      } catch (error) {
        if (!(error instanceof TestsUnavailable)) throw error;
        return refuse(`Its tests cannot be read from storage (${error.message}); publish it again once storage answers, or upload a new version if the object is gone`);
      }
    }
    const projected = built === draft ? first : project(kept.type, kept.item, built);
    if (projected.kind === "none") {
      return refuse(projected.reason);
    }
    // A lesson's hands-on sets over 64 KiB go to storage now, and are read back, as a problem's above.
    let projection: Exclude<Projection, { kind: "none" }> = projected;
    if (projected.kind === "lesson") {
      try {
        projection = await this.#keepHandsOn(orgId, projected);
      } catch (error) {
        if (!(error instanceof TestsUnavailable)) throw error;
        return refuse(`Its hands-on tasks' tests could not be kept in storage just now (${error.message}); publish it again in a while`);
      }
      const unread = await this.#unreadable(orgId, projection);
      if (unread !== null) {
        return refuse(`Its hands-on tasks' tests cannot be read from storage (${unread}); publish it again once storage answers, or upload a new version if the object is gone`);
      }
    }
    // Its texts in its other languages, from the same item and tests (plan H3). The gates check them as the site's
    // overlays do; a draft an earlier server checked did not, so they are checked again before any row is written.
    const unfit = overlayProblems(kept.type, kept.item, built);
    if (unfit.length > 0) {
      return refuse(`Its texts in other languages do not fit the site (${unfit.map((p) => p.message).join("; ")}); upload a new version`);
    }
    // Its pictures, as their uses will be written (plan P20b): each still in the library and not taken down since its
    // check, else nothing of it is written (a use refused after the row is would leave the version live, each such
    // picture as its alt text).
    const unusable = await this.#unusablePictures(orgId, projection.media);
    if (unusable !== null) {
      return refuse(`Its pictures cannot be shown (${unusable}); upload a new version without that picture, or with another one`);
    }
    const texts: RowTexts | null = overlaysOf(kept.type, kept.item, built);
    // With dry runs to draw, the row is written first with each as text (no marker), and the markers go in with
    // their rows after, in one write (SiteWriter): a text never marks a dry run that has no row.
    const plain = projection.visuals.length === 0 ? null : { projection: project(kept.type, kept.item, built, "before-3a"), texts: overlaysOf(kept.type, kept.item, built, "before-3a") };
    return { kept, projection, texts, plain, built: built === draft ? undefined : built };
  }

  /** Write a ready item to the site and mark it published, or say why not. */
  async #putLive(actor: ContentActor, site: SiteWriter, ready: PublishReady, manifest: unknown): Promise<{ readonly published: PublishResult["published"][number] } | { readonly refused: PublishRefused }> {
    const { kept } = ready;
    const refuse = (message: string) => ({ refused: { namespace: kept.namespace, slug: kept.slug, message } });
    try {
      const where = await site.write(ready.projection, kept, manifest, ready.texts, ready.plain);
      const key = { namespace: kept.namespace, slug: kept.slug, version: kept.version, hash: kept.hash };
      // The published version's built is its tests' reference from now on: the bytes stay in storage alone.
      if (await this.#store.markPublished(actor.orgId, key, where, { id: actor.id, name: actor.name }, this.#at(), ready.built)) {
        return { published: { namespace: kept.namespace, slug: kept.slug, version: kept.version } };
      }
      return refuse("A later upload changed this item while it was being published; publish it again from that upload");
    } catch (error) {
      if (error instanceof PracticeError) return refuse(error.message);
      throw error;
    }
  }

  /**
   * The timed tests of an upload's manifest, written once its items are live (the import's last step, content-import.ts):
   * also where every item was live already and only a test changed. Null for a manifest that says nothing of tests.
   */
  async publishStageTests(orgId: OrgId, uploadId: string): Promise<StageTestsWritten | null> {
    const upload = await this.#store.upload(orgId, uploadId);
    if (upload === null) throw new PracticeError("not_found", "No such upload");
    return saveStageTests(this.#store.stageTests, orgId, upload.manifest, new Date(upload.createdAt));
  }

  /**
   * A manifest's study plans and company mocks (core learn-plans.ts): tracks that place no item of their own, so nothing
   * else puts them on the site. Each stands as its manifest says, its modules by name, before its tests and its `reuse`
   * are written. A module it has already keeps its items. Any other track is left to its items.
   */
  async publishPlanTracks(orgId: OrgId, uploadId: string): Promise<void> {
    const upload = await this.#store.upload(orgId, uploadId);
    if (upload === null) throw new PracticeError("not_found", "No such upload");
    const own = (isObject(upload.manifest) && Array.isArray(upload.manifest.tracks) ? (upload.manifest.tracks as ManifestTrack[]) : []).filter((t) => isPlanTrack(t.slug));
    if (own.length === 0) return;
    const language = isObject(upload.manifest) ? upload.manifest.text_language : undefined;
    const textLanguage = isTextLanguage(language) ? language : "en";
    const site = await this.#prep.tracks(practiceStaff(orgId), { withTranslations: true });
    let last = Math.max(-1, ...site.map((t) => t.position));
    for (const t of own) {
      const now = site.find((x) => x.slug === t.slug);
      const texts = Object.entries(t.translations ?? {}).filter(([lang]) => lang !== textLanguage);
      const draft: TrackDraft = {
        slug: t.slug,
        title: t.title,
        description: t.description,
        position: now?.position ?? ++last,
        published: now?.published ?? NEW_TRACK_PUBLISHED,
        textLanguage,
        translations: Object.fromEntries(texts.flatMap(([lang, x]) => (x?.title === undefined ? [] : [[lang, { title: x.title, description: x.description ?? "" }]]))),
        modules: t.modules.map((title, i) => ({
          title,
          items: (now?.modules.find((m) => m.title === title)?.items ?? []).map((x) => (x.problemId !== null ? { problemId: x.problemId } : { lessonId: x.lessonId! })),
          translations: Object.fromEntries(texts.flatMap(([lang, x]) => (x?.modules?.[i] === undefined ? [] : [[lang, { title: x.modules[i] }]]))),
        })),
      };
      const same = (x: { title: string; description: string; translations?: object; modules: readonly { title: string; translations?: object }[] }) =>
        JSON.stringify([x.title, x.description, x.translations ?? {}, x.modules.map((m) => [m.title, m.translations ?? {}])]);
      if (now !== undefined && same(now) === same(draft)) continue;
      await this.#prep.saveTrack(orgId, now?.id ?? null, draft);
    }
  }

  /**
   * The problems a manifest teaches in its tracks a second time (`reuse`, the language tracks), written once its own
   * items are live: also where nothing was left to publish. Null for a manifest that reuses none.
   */
  async publishReuse(orgId: OrgId, uploadId: string): Promise<ReuseWritten | null> {
    const upload = await this.#store.upload(orgId, uploadId);
    if (upload === null) throw new PracticeError("not_found", "No such upload");
    const tracks = isObject(upload.manifest) && Array.isArray(upload.manifest.tracks) ? (upload.manifest.tracks as ManifestTrack[]) : [];
    const written: { placed: number; warnings: string[] } = { placed: 0, warnings: [] };
    let any = false;
    for (const t of tracks) {
      if (t.reuse === undefined) continue;
      any = true;
      const r = await this.#prep.reuseProblems(orgId, t.slug, t.reuse);
      if (r === null) {
        written.warnings.push(`${t.slug}: the track is not on the site yet, so it reuses nothing: publish one of its own problems first`);
        continue;
      }
      written.placed += r.placed;
      if (r.noModule.length > 0) written.warnings.push(`${t.slug}: no module on the site named ${r.noModule.join(", ")}`);
      if (r.missing.length > 0) written.warnings.push(`${t.slug}: ${r.missing.length} problems to reuse are not on the site (${r.missing.slice(0, 5).join(", ")}${r.missing.length > 5 ? ", ..." : ""}): publish them, then import this again`);
    }
    return any ? written : null;
  }

  /**
   * Why an item's pictures cannot be written now (plan P20b), or null when each can: a picture its check found that
   * the library no longer has, or that was taken down since (`ContentMediaStore.replaceUses` refuses both), or any on
   * a server that keeps no pictures.
   */
  async #unusablePictures(orgId: OrgId, media: ItemMedia): Promise<string | null> {
    const uses = [media.uses, ...Object.values(media.children)].flat();
    if (uses.length === 0) return null;
    if (this.#media === null) return NO_PICTURES;
    for (const sha of new Set(uses.map((u) => u.sha256))) {
      const key = uses.find((u) => u.sha256 === sha)!.key;
      const kept = await this.#media.store.get(orgId, sha);
      if (kept === null) return `the picture ${key} is no longer in the library`;
      if (kept.blocked !== null) return `the picture ${key} was taken down since its check`;
    }
    return null;
  }
}

/** The pictures a built names (`built.media`, the worker phase's), by their hash: what the draft keeps them by (`content_items.media`). */
function picturesOf(built: unknown): string[] {
  const media = isObject(built) && isObject(built.media) ? built.media : {};
  return [...new Set(Object.values(media).flatMap((m) => (isObject(m) && typeof m.sha256 === "string" ? [m.sha256] : [])))];
}

/** Whether a lesson shows a picture anywhere (its own text, or its quiz's and hands-on tasks'). */
const hasPictures = (media: ItemMedia) => media.uses.length > 0 || Object.values(media.children).some((u) => u.length > 0);

function fail(d: { status: string; problems: readonly GateProblem[]; item: unknown }, gate: string, message: string): void {
  Object.assign(d, { status: "failed", item: null, problems: [...d.problems, { gate, message }] });
}

type Entry = { problemId: string } | { lessonId: string };
const entryKey = (e: Entry) => ("problemId" in e ? `p:${e.problemId}` : `l:${e.lessonId}`);

/**
 * A list in the order of its keys, where it has them: an element without one
 * stays right after the one before it (a problem staff added in the console
 * keeps its place). Stable, so equal keys keep their order.
 */
export function orderByKeys<T>(list: readonly T[], keyOf: (x: T) => number | undefined): T[] {
  let last = Number.NEGATIVE_INFINITY;
  const keyed = list.map((x, i) => {
    const own = keyOf(x);
    if (own !== undefined) last = own;
    return { x, key: last, i };
  });
  return keyed.sort((a, b) => a.key - b.key || a.i - b.i).map((k) => k.x);
}

/**
 * Writes projections to the practice site for one publish: problems and
 * lessons as they are published, then each track touched, once, at the end.
 *
 * A track's modules and their items are put in order then, whatever order
 * the items were published in: each module's items by their placement's
 * position (a lesson's hands-on tasks right after it), and, for a curriculum
 * track (content/curricula.ts: dsa-cp), its modules in the curriculum's
 * order. Stage bundles each list only their own modules of such a track, so
 * publishing one never drops another's modules: it adds its own, and the
 * curriculum says where each goes (by its title in the curriculum, which a
 * manifest gives as the module's translated title, or by the chapters its
 * lessons are).
 */
class SiteWriter {
  readonly #orgId: OrgId;
  readonly #practice: PracticeStore;
  readonly #prep: PrepStore;
  readonly #content: ContentStore;
  readonly #log: (line: string) => void;
  #problems: Promise<Map<string, { id: string; position: number }>> | null = null;
  #next = 0;
  #tracks: Map<
    string,
    {
      id: string | null;
      slug: string;
      title: string;
      description: string;
      position: number;
      published: boolean;
      /** Its language, and its texts in other languages as the site has them (a new track: the manifest's language, none). */
      textLanguage: TextLanguage;
      translations: Translations<TrackTextOverlay>;
      modules: { title: string; items: Entry[]; translations?: Translations<ModuleTextOverlay> }[];
      /** This publish's manifests' declarations of it, the last first: where its and its modules' texts in other languages come from (plan H3). */
      specs: TrackSpec[];
    }
  > | null = null;
  readonly #touched = new Set<string>();
  /** Where each item written goes, by its key: done once all are, as problems are written together (`saveTracks`). */
  readonly #places: { readonly key: string; readonly placement: readonly Placement[]; readonly manifest: unknown; readonly entries: readonly Entry[] }[] = [];
  /** Per curriculum track: a module's title in a manifest, to its place in the curriculum. */
  readonly #ranks = new Map<string, Map<string, number>>();
  /** Each track's module titles as the site had them before this publish (a new track: none). */
  readonly #stored = new Map<string, readonly string[]>();

  constructor(orgId: OrgId, practice: PracticeStore, prep: PrepStore, content: ContentStore, log: (line: string) => void = () => undefined) {
    this.#orgId = orgId;
    this.#practice = practice;
    this.#prep = prep;
    this.#content = content;
    this.#log = log;
  }

  async #problemsBySlug() {
    // Once, however many ask together. Keys only: the full rows carry every question with its tests (statement timeout
    // on staging, 2 Dec 2026).
    return (this.#problems ??= this.#practice.problemKeys(practiceStaff(this.#orgId)).then((all) => {
      this.#next = all.reduce((most, p) => Math.max(most, p.position), -1) + 1;
      return new Map(all.map((p) => [p.slug, { id: p.id, position: p.position }]));
    }));
  }

  /**
   * Write one problem: over the one it was published as before, or as a new one. In the item's language, with its
   * texts in the others it has (plan H3; none: `{}`): those of the version before never stay, as they do not fit this
   * one's text. A `reserved` one (a stage test's, migration 0116) is kept hidden: learners meet it in an attempt alone.
   */
  async #problem(p: ProblemProjection, id: string | null, textLanguage: TextLanguage, translations: Translations<ProblemTextOverlay>, reserved = false): Promise<string> {
    const bySlug = await this.#problemsBySlug();
    const current = id === null ? undefined : [...bySlug.values()].find((x) => x.id === id);
    const draft: ProblemDraft = {
      slug: p.slug,
      title: p.title,
      question: p.question,
      difficulty: p.difficulty,
      tags: p.tags,
      editorial: p.editorial,
      hint: p.hint,
      fromBank: null,
      position: current?.position ?? this.#next,
      published: !reserved,
      reserved,
      textLanguage,
      translations,
      // Its level and extras (migration 0100, TP1 L4a), in the same write: an MCQ's or a lesson's problem has none.
      level: p.level ?? null,
      extras: p.extras ?? EMPTY_PROBLEM_EXTRAS,
    };
    try {
      if (current !== undefined && id !== null) {
        const saved = await this.#practice.updateProblem(this.#orgId, id, draft);
        if (saved !== null) return saved.id;
      }
      const added = await this.#practice.addProblem(this.#orgId, draft);
      this.#next++;
      bySlug.set(p.slug, { id: added.id, position: added.position });
      return added.id;
    } catch (error) {
      if ((error as Error).name === "SlugTaken") throw new PracticeError("slug_taken", `The problem address ${p.slug} is used by another problem on the site`);
      throw error;
    }
  }

  /**
   * Write an item's projection to the site, with its texts in its other languages (`texts`, plan H3: its own language
   * first, then each translation's, as `overlaysOf` makes them; null, none), and its dry runs (lane 3A).
   *
   * A projection with dry runs to draw comes with `plain`, the same in `before-3a` (each dry run as text, no marker):
   * the row is written with that first, and then its `content_visuals` rows and the text that marks them in one
   * transaction (`#embeds`), so no reader ever finds a marker without its row. Should that write fail, the version
   * is still published, each dry run as its alt text, the rows of the version before as they were; the log says so,
   * and re-projecting (content-reproject.ts) writes them, as it does for a row an earlier server published.
   */
  async write(
    projection: Exclude<Projection, { kind: "none" }>,
    kept: {
      readonly type: ContentType;
      readonly slug: string;
      readonly version: number;
      readonly problemId: string | null;
      readonly lessonId: string | null;
      readonly children: Readonly<Record<string, string>>;
      readonly item: unknown;
      readonly uploadId: string;
    },
    manifest: unknown,
    texts: RowTexts | null = null,
    plain: { readonly projection: Projection; readonly texts: RowTexts | null } | null = null,
  ) {
    const placement = ((kept.item as { placement?: Placement[] }).placement ?? []) as Placement[];
    // The item's own language: its lesson's quiz and hands-on problems are in it too.
    const own = (kept.item as { text_language?: unknown }).text_language;
    const textLanguage: TextLanguage = isTextLanguage(own) ? own : "en";
    // Its page's search fields (migration 0090): the item's, or none, in place of the version before's.
    const seo = pageSeo(kept.type, kept.item);
    // What the row gets first: with dry runs to draw, the text without their markers (`plain`), else the text itself.
    const first = plain === null ? { projection, texts } : plain;
    if (projection.kind === "project") {
      const { project } = projection;
      const texts = Object.fromEntries(
        TEXT_LANGUAGES.flatMap((lang) => {
          const own = lang === textLanguage ? null : localizeItem("project", project, lang);
          return own === null ? [] : [[lang, { title: own.title, summary: own.summary }]];
        }),
      );
      await this.#content.projects.save(this.#orgId, {
        id: project.slug,
        version: kept.version,
        title: project.title,
        summary: project.summary,
        textLanguage,
        texts,
        kind: project.kind,
        difficulty: project.difficulty,
        minutes: project.minutes,
        topics: project.tags.topics,
        languages: projectLanguagesOf(project),
        item: project,
      });
      return {};
    }
    if (projection.kind === "lab") {
      const { lab, built } = projection;
      const texts = Object.fromEntries(
        TEXT_LANGUAGES.flatMap((lang) => {
          const own = lang === textLanguage ? null : localizeItem("lab", lab, lang);
          return own === null ? [] : [[lang, { title: own.title, summary: own.summary, skill: own.skill, tables: labTables(own) }]];
        }),
      );
      await this.#content.labs.save(this.#orgId, { id: lab.slug, version: kept.version, title: lab.title, summary: lab.summary, textLanguage, texts, subject: lab.subject, level: lab.level, minutes: lab.minutes, activities: lab.activities.map((a) => a.id), track: lab.track, skill: lab.skill, tables: labTables(lab), item: lab, built });
      return {};
    }
    if (projection.kind === "problem") {
      const shown = first.projection.kind === "problem" ? first.projection.problem : projection.problem;
      const problemId = await this.#problem({ ...projection.problem, editorial: shown.editorial }, kept.problemId, textLanguage, (first.texts?.main ?? {}) as Translations<ProblemTextOverlay>, (kept.item as { reserved?: unknown }).reserved === true);
      await this.#content.setSeo(this.#orgId, { namespace: "problem", id: problemId, seo });
      await this.#embeds(kept, { namespace: "problem", id: problemId }, projection.visuals, projection.media.uses, plain === null ? null : { text: projection.problem.editorial, translations: texts?.main ?? {} });
      this.#places.push({ key: `problem:${kept.slug}`, placement, manifest, entries: [{ problemId }] });
      return { problemId };
    }
    const l = projection.lesson;
    const body = first.projection.kind === "lesson" ? first.projection.lesson.body : l.body;
    let lesson;
    try {
      const draft = { slug: l.slug, title: l.title, body, videoUrl: l.videoUrl, estMinutes: l.estMinutes, published: true, textLanguage, translations: (first.texts?.main ?? {}) as Translations<LessonTextOverlay> };
      lesson = await this.#prep.saveLesson(this.#orgId, kept.lessonId, draft);
      if (lesson === null) lesson = await this.#prep.saveLesson(this.#orgId, null, draft);
    } catch (error) {
      if ((error as Error).name === "PrepSlugTaken") throw new PracticeError("slug_taken", `The lesson address ${l.slug} is used by another lesson on the site`);
      throw error;
    }
    await this.#content.setSeo(this.#orgId, { namespace: "lesson", id: lesson!.id, seo });
    await this.#embeds(kept, { namespace: "lesson", id: lesson!.id }, projection.visuals, projection.media.uses, plain === null ? null : { text: l.body, translations: texts?.main ?? {} });
    const children: Record<string, string> = {};
    const pictured = hasPictures(projection.media);
    for (const p of [...projection.quiz, ...projection.handsOn]) {
      children[p.slug] = await this.#problem(p, kept.children[p.slug] ?? null, textLanguage, texts?.children[p.slug] ?? {});
      // Its pictures, with the lesson's lock: only for a lesson with pictures, so a lesson without any writes no more.
      if (pictured) await this.#embeds({ ...kept, slug: p.slug }, { namespace: "problem", id: children[p.slug]! }, null, projection.media.children[p.slug] ?? [], null);
    }
    await this.#prep.setLessonQuiz(this.#orgId, lesson!.id, projection.quiz.map((q) => children[q.slug]!));
    this.#places.push({ key: `lesson:${kept.slug}`, placement, manifest, entries: [{ lessonId: lesson!.id }, ...projection.handsOn.map((h) => ({ problemId: children[h.slug]! }))] });
    return { lessonId: lesson!.id, children };
  }

  /**
   * A row's dry runs and pictures: its `content_visuals` rows made exactly `visuals` (a DSA problem's or a lesson's;
   * null for a quiz or hands-on problem, which has none), with `marked`, the text and texts in other languages that mark
   * them, in one transaction (ContentStore.setLiveText); then, in a write of their own, its `content_media_uses` made
   * exactly `uses` (plan P20b). A new version without one removes the version before's. Each write that fails is
   * logged and leaves the row as `write` wrote it, the other one done: each dry run as its alt text, or each picture's
   * marker without its use (a reader gets its alt). Re-projecting (content-reproject.ts) writes either.
   */
  async #embeds(
    kept: { readonly type: ContentType; readonly slug: string; readonly version: number },
    owner: { readonly namespace: ContentNamespace; readonly id: string },
    visuals: readonly VisualInput[] | null,
    uses: readonly MediaUseInput[],
    marked: { readonly text: string; readonly translations: RowTexts["main"] } | null,
  ): Promise<void> {
    const item = { slug: kept.slug, version: kept.version };
    const withVisuals = visuals !== null && (kept.type === "dsa-problem" || kept.type === "lesson");
    const what = `${owner.namespace} ${kept.slug} v${kept.version}`;
    const remedy = "re-projecting writes them (the content import's reproject)";
    if (withVisuals || marked !== null) {
      try {
        const written = await this.#content.setLiveText(this.#orgId, {
          ...owner,
          ...(marked === null ? {} : { text: marked.text, translations: marked.translations }),
          ...(withVisuals ? { visuals: { item, list: visuals } } : {}),
        });
        if (!written) this.#log(`${this.#orgId}: ${what}: its row went before its dry runs were written`);
      } catch (error) {
        this.#log(`${this.#orgId}: ${what}: its ${visuals?.length ?? 0} dry runs could not be written (${messageOf(error)}); published with each as its alt text: ${remedy}`);
      }
    }
    try {
      const written = await this.#content.setLiveText(this.#orgId, { ...owner, media: { item, list: uses } });
      if (!written) this.#log(`${this.#orgId}: ${what}: its row went before its pictures were written`);
    } catch (error) {
      this.#log(`${this.#orgId}: ${what}: its ${uses.length} pictures could not be written (${messageOf(error)}); published with each as its alt text: ${remedy}`);
    }
  }

  /** Put an item (and what follows it: a lesson's hands-on tasks) in each track and module its placement names. */
  async #place(placement: readonly Placement[], manifest: unknown, entries: readonly ({ problemId: string } | { lessonId: string })[]) {
    if (placement.length === 0) return;
    if (this.#tracks === null) {
      const tracks = await this.#prep.tracks(practiceStaff(this.#orgId), { withTranslations: true });
      this.#tracks = new Map(
        tracks.map((t) => [
          t.slug,
          {
            id: t.id,
            slug: t.slug,
            title: t.title,
            description: t.description,
            position: t.position,
            published: t.published,
            textLanguage: t.textLanguage ?? "en",
            translations: t.translations ?? {},
            modules: t.modules.map((m) => ({ title: m.title, items: m.items.map((i) => (i.problemId !== null ? { problemId: i.problemId } : { lessonId: i.lessonId! })), translations: m.translations ?? {} })),
            specs: [],
          },
        ]),
      );
      for (const t of tracks) this.#stored.set(t.slug, t.modules.map((m) => m.title));
    }
    const declared = isObject(manifest) && Array.isArray(manifest.tracks) ? (manifest.tracks as { slug: string; title: string; description: string; modules: string[]; translations?: Record<string, { modules?: string[] }> }[]) : [];
    const same = (a: { problemId: string } | { lessonId: string }, b: { problemId: string } | { lessonId: string }) =>
      "problemId" in a ? "problemId" in b && a.problemId === b.problemId : "lessonId" in b && a.lessonId === b.lessonId;
    for (const p of placement) {
      const spec = declared.find((t) => t.slug === p.track);
      let track = this.#tracks.get(p.track);
      if (track === undefined) {
        if (spec === undefined) continue;
        const language = isObject(manifest) ? manifest.text_language : undefined;
        track = {
          id: null,
          slug: spec.slug,
          title: spec.title,
          description: spec.description,
          position: this.#tracks.size,
          published: NEW_TRACK_PUBLISHED,
          textLanguage: isTextLanguage(language) ? language : "en",
          translations: {},
          modules: [],
          specs: [],
        };
        this.#tracks.set(p.track, track);
      }
      // Each manifest's declaration once, the latest first.
      const declaration = trackSpecs(manifest).find((t) => t.slug === p.track);
      const sameSpec = (x: TrackSpec, y: TrackSpec) => x.title === y.title && x.description === y.description && x.modules.join("\u0000") === y.modules.join("\u0000");
      if (declaration !== undefined && !track.specs.some((x) => sameSpec(x, declaration))) track.specs.unshift(declaration);
      // The manifest's modules, in its order, before any it does not name (a curriculum track is ordered again at the end).
      for (const [i, title] of (spec?.modules ?? []).entries()) {
        if (!track.modules.some((m) => m.title === title)) track.modules.splice(Math.min(i, track.modules.length), 0, { title, items: [] });
      }
      if (spec !== undefined) this.#learnRanks(spec);
      let module = track.modules.find((m) => m.title === p.module);
      if (module === undefined) {
        module = { title: p.module, items: [] };
        track.modules.push(module);
      }
      // Moved within the track by a new version: out of where it was.
      for (const m of track.modules) m.items = m.items.filter((x) => !entries.some((e) => same(e, x)));
      module.items.splice(Math.min(p.position, module.items.length), 0, ...entries);
      this.#touched.add(p.track);
    }
  }

  /** A curriculum track's module titles in this manifest, by their translated titles (the curriculum's own). */
  #learnRanks(spec: { slug: string; modules: string[]; translations?: Record<string, { modules?: string[] }> }) {
    const curriculum = CURRICULA[spec.slug];
    if (curriculum === undefined) return;
    const order = curriculum.stages.flatMap((s) => s.modules.map((m) => m.title));
    const ranks = this.#ranks.get(spec.slug) ?? new Map<string, number>();
    this.#ranks.set(spec.slug, ranks);
    for (const [i, title] of spec.modules.entries()) {
      const names = [title, ...Object.values(spec.translations ?? {}).map((t) => t.modules?.[i])];
      const at = names.map((n) => (n === undefined ? -1 : order.indexOf(n))).find((x) => x >= 0);
      if (at !== undefined) ranks.set(title, at);
    }
  }

  /** Each touched track's modules and items in order (see the class), from where every published item says it goes; and each item's place. */
  async #order(): Promise<(track: string, module: string, entry: Entry) => number | undefined> {
    const placed = await this.#content.placements(this.#orgId);
    // An entry's position in each module it is placed in: "track\0module" to key.
    const keys = new Map<string, Map<string, number>>();
    const lessonSlug = new Map<string, string>();
    const set = (entry: string, track: string, module: string, key: number) => {
      const at = keys.get(entry) ?? new Map<string, number>();
      keys.set(entry, at);
      at.set(`${track}\u0000${module}`, key);
    };
    for (const p of placed) {
      if (p.lessonId !== null) lessonSlug.set(p.lessonId, p.slug);
      for (const where of p.placement) {
        if (typeof where?.position !== "number") continue;
        if (p.problemId !== null) set(`p:${p.problemId}`, where.track, where.module, where.position);
        if (p.lessonId !== null) {
          set(`l:${p.lessonId}`, where.track, where.module, where.position);
          p.handsOn.forEach((id, i) => {
            const child = p.children[childSlug(p.slug, id)];
            if (child !== undefined) set(`p:${child}`, where.track, where.module, where.position + (i + 1) / 1000);
          });
        }
      }
    }
    for (const slug of this.#touched) {
      const t = this.#tracks!.get(slug)!;
      for (const m of t.modules) m.items = orderByKeys(m.items, (e) => keys.get(entryKey(e))?.get(`${slug}\u0000${m.title}`));
      const curriculum = CURRICULA[slug];
      if (curriculum === undefined) continue;
      const ranks = this.#ranks.get(slug) ?? new Map<string, number>();
      const chapters = new Map(curriculum.stages.flatMap((s) => s.modules).flatMap((m, i) => m.chapters.map((c) => [c, i] as const)));
      const rankOf = (m: { title: string; items: Entry[] }) => {
        const own = ranks.get(m.title);
        if (own !== undefined) return own;
        const byLesson = m.items.flatMap((e) => ("lessonId" in e ? [chapters.get(lessonSlug.get(e.lessonId) ?? "")] : [])).filter((x): x is number => x !== undefined);
        return byLesson.length === 0 ? undefined : Math.min(...byLesson);
      };
      // A module with no place of its own (none in this publish's manifest, no lesson: an empty one, or problems
      // only) keeps its place after the module it followed on the site before this publish, not after the last
      // module this publish's manifest put in front.
      const before = new Map<string, number>();
      let last = Number.NEGATIVE_INFINITY;
      for (const title of this.#stored.get(slug) ?? []) {
        const m = t.modules.find((x) => x.title === title);
        if (m === undefined) continue;
        last = rankOf(m) ?? last;
        before.set(title, last);
      }
      t.modules = orderByKeys(t.modules, (m) => before.get(m.title) ?? rankOf(m));
    }
    return (track, module, entry) => keys.get(entryKey(entry))?.get(`${track}\u0000${module}`);
  }

  /** Put what was written in its tracks, in the order of `items` (the upload's), and save each track touched. */
  async saveTracks(items: readonly { readonly namespace: ContentNamespace; readonly slug: string }[]) {
    const order = new Map<string, number>(items.map((i, at) => [`${i.namespace}:${i.slug}`, at]));
    for (const p of [...this.#places].sort((a, b) => order.get(a.key)! - order.get(b.key)!)) await this.#place(p.placement, p.manifest, p.entries);
    if (this.#touched.size === 0) return;
    const placeOf = await this.#order();
    for (const slug of this.#touched) {
      const t = this.#tracks!.get(slug)!;
      // Its and its modules' texts in other languages from this publish's manifests, over what the site has (plan H3):
      // a language or a module they say nothing of keeps its own, and so does a language's title or description they
      // do not give (a later stage's manifest describes dsa-cp otherwise: its Hinglish description stays).
      const texts = trackTexts(
        { slug: t.slug, title: t.title, description: t.description, textLanguage: t.textLanguage, modules: t.modules.map((m) => m.title), translations: t.translations },
        t.specs,
      );
      const translations = Object.keys(texts.translations).length === 0 ? undefined : { ...t.translations, ...texts.translations };
      const modules = t.modules.map((m) => {
        const own = texts.modules.get(m.title);
        const items = m.items.map((e) => {
          const place = placeOf(t.slug, m.title, e);
          return place === undefined ? e : { ...e, place };
        });
        return own === undefined ? { title: m.title, items } : { title: m.title, items, translations: { ...m.translations, ...own } };
      });
      try {
        await this.#prep.saveTrack(this.#orgId, t.id, {
          slug: t.slug,
          title: t.title,
          description: t.description,
          position: t.position,
          published: t.published,
          modules,
          ...(t.id === null ? { textLanguage: t.textLanguage } : {}),
          ...(translations === undefined ? {} : { translations }),
        });
      } catch (error) {
        if ((error as Error).name === "PrepSlugTaken") throw new PracticeError("slug_taken", `The track address ${t.slug} is taken`);
        throw error;
      }
    }
  }

}
