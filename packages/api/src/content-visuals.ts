import { createHash, randomBytes } from "node:crypto";
import { accepts, normalise, type Checker, type RunRequest, type RunResult } from "@parikshaa/runner";
import {
  guardVisualDoc,
  layoutVisual,
  lintVisualDoc,
  stripVizMarkers,
  VISUAL_CODE_LANGS,
  VISUAL_KINDS,
  VISUAL_LIMITS,
  VISUAL_TRACE,
  type OrgId,
  type VisualCode,
  type VisualCodeLang,
  type VisualDoc,
  type VisualKind,
  type VisualLayerType,
  type VisualText,
} from "@parikshaa/core";
import type { ContentItem, ContentNamespace } from "@parikshaa/store";
import { canonicalJson } from "./content-bundle.js";
import { defaultSet } from "./content-gates.js";
import { VIZ_HARNESS } from "./content/viz-harness.js";
import type { ContentChecker, DsaItem, Visual } from "./content/types.js";

/**
 * Traced dry runs (docs/learn/launch/F2-dryrun.md §3.2.1, §3.3; plan P04, lane
 * 2B of docs/learn/launch/STAGING-FINISH.md): a DSA editorial's
 * `parikshaa.visual/trace@1` visual made into the `frames@1` doc the player
 * draws, by running the item's own Python reference on one visible sample
 * under the trace harness (`docs/content/tools/viz_harness.py`, copied into
 * `content/viz-harness.ts` by scripts/content-schemas.mjs).
 *
 * One visual: its input is a visible test's (`{test: "samples-1"}`) or a
 * literal `stdin`, never a hidden test's (F2-A2); every `code_sync` reference
 * carries each step's marker; then the harness runs twice on the runner (never
 * Judge0, D26), each time with a fresh nonce: its reply is the frames, read
 * only after the nonce is found, checked by the strict guard of
 * `@parikshaa/core` (visual.ts), laid out (visual-layout.ts) and linted. The
 * traced run must print what the reference prints (the sample's expected
 * output under the item's checker, or the plain reference's own run for a
 * stdin), the two runs must give the same doc (randomness, time or set order
 * would differ), and the doc's frame count must be within the visual's
 * `frames: {min, max}`. The doc's code is each reference with its markers
 * stripped (line numbers kept), each step's line by language: one marker a
 * step in each reference, since a frame names its step and not its line.
 *
 * What it gives is `built.visuals[]` (F2 §3.4 step 5): `{id, kind, source,
 * gen, inputsHash, hash, bytes, frames, doc, report, warnings}`, which
 * publishing writes to `content_visuals` (plan P20a, lane 3A). `inputsHash`
 * (PLAN D7) covers everything the doc is made from: the harness, the
 * references, the visual and its Hinglish, the input and the expected output;
 * an equal one means the doc is kept without running anything.
 *
 * `liveVisuals` does it for an organisation's kept DSA items and, with
 * `write`, puts each item's visuals in its `built` (only at the version and
 * hash it read): content-visuals-cli.ts, run on the API's machine after an
 * import (content-import.yml, input `visuals`). A run cut off goes on where it
 * stopped: an item whose visuals are built for what it holds now is kept.
 */

export const VIZ_HARNESS_NAME = "viz-harness";
export const VIZ_HARNESS_VERSION = 1;
/** The doc's `gen`. */
export const TRACE_GEN = `trace:${VIZ_HARNESS_NAME}@${VIZ_HARNESS_VERSION}`;

/** The runner's limits for a traced run: the gates' produce limits (content-gates.ts). */
const TRACE_MS = 10_000;
const TRACE_MB = 512;
/** A literal stdin's size (F2 §3.2.1). */
export const TRACE_STDIN_BYTES = 2048;
/** How close to a hidden test's input a literal stdin may not come (F2-A2; inputSimilarity). */
const HIDDEN_OVERLAP = 0.8;
/** The harness's reply, at most: under the runner's 1 MiB of standard output. */
const REPLY_BYTES = 1024 * 1024;
const DEFAULT_SYNC: readonly VisualCodeLang[] = ["cpp", "java", "python"];
/** A marker as stripVizMarkers (`@parikshaa/core`) takes it off a line: the same lines, the same steps. */
const CODE_MARKER = /(?:\/\/|#) viz: ([a-z0-9_-]+)[ \t]*$/;
const VISUAL_KEY = /^[a-z0-9-]{1,40}$/;
const TEST_ID = /^([a-z0-9_]{1,40})-([1-9][0-9]{0,5})$/;

const sha256 = (text: string) => createHash("sha256").update(text).digest("hex");
const HARNESS_SHA = sha256(VIZ_HARNESS);
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export type Run = (request: RunRequest) => Promise<RunResult>;

/** What a traced doc was made from, in the stored visual and the doc. */
export interface TraceReport {
  /** The visible test traced (`samples-1`); absent for a literal stdin. */
  readonly test?: string;
  readonly stdin?: true;
  /** Marked lines the run passed (after `when`), and the frames kept of them (the end frame not counted). */
  readonly hits: number;
  readonly kept: number;
}

/** One visual as `built.visuals[]` keeps it (F2 §3.4 step 5): what publishing writes to `content_visuals`. */
export interface BuiltVisual {
  /** The item's id for it: `[[visual:<id>]]`. */
  readonly id: string;
  /** What the item called it (`dry-run`): the row's `kind`. */
  readonly kind: string;
  readonly source: "trace";
  /** The harness and its version: `trace:viz-harness@1`. */
  readonly gen: string;
  /** PLAN D7: the same means nothing the doc is made from changed. */
  readonly inputsHash: string;
  /** SHA-256 of the doc's canonical JSON, and its size in bytes. */
  readonly hash: string;
  readonly bytes: number;
  readonly frames: number;
  readonly doc: VisualDoc;
  readonly report: TraceReport;
  readonly warnings: readonly string[];
}

/** One item's traced visuals: built, or kept as they were (`reused`), and what stopped the others. */
export interface VisualBuild {
  readonly visuals: readonly BuiltVisual[];
  readonly reused: readonly string[];
  readonly problems: readonly string[];
  readonly warnings: readonly string[];
  /** The ones that did not build for what the item holds (not the runner's fault), for `built.visualFailures`. */
  readonly failed: readonly VisualFailure[];
}

/**
 * A traced visual that did not build, as `built.visualFailures` keeps it (lane 3A): for the inputs it was made from
 * (`inputsHash`, PLAN D7) the harness gives the same refusal again, so the upload's check does not run it again for a
 * new version that changed none of them (a writer's new editorial, the text-only path); the visuals command does.
 */
export interface VisualFailure {
  readonly id: string;
  readonly gen: string;
  readonly inputsHash: string;
  readonly problems: readonly string[];
}

/** The item's traced dry runs (`data.schema` trace@1), in order. */
export function traceVisualsOf(item: unknown): readonly Visual[] {
  if (!isObj(item) || !Array.isArray(item.visuals)) return [];
  return (item.visuals as unknown[]).filter((v): v is Visual => isObj(v) && typeof v.id === "string" && isObj(v.data) && v.data.schema === VISUAL_TRACE);
}

/** Whether an item is a DSA problem with at least one traced dry run. */
export const isTraced = (item: unknown): boolean => isObj(item) && item.schema === "parikshaa.content/dsa-problem@1" && traceVisualsOf(item).length > 0;

/** The visuals a draft's `built` holds, as this module wrote them; anything else in the list is left out. */
export function builtVisualsOf(built: unknown): readonly BuiltVisual[] {
  if (!isObj(built) || !Array.isArray(built.visuals)) return [];
  return (built.visuals as unknown[]).filter(
    (v): v is BuiltVisual =>
      isObj(v) &&
      typeof v.id === "string" &&
      v.source === "trace" &&
      typeof v.inputsHash === "string" &&
      typeof v.hash === "string" &&
      typeof v.bytes === "number" &&
      typeof v.frames === "number" &&
      isObj(v.doc),
  );
}

/** The traced visuals a draft's `built` says did not build, as this module wrote them. */
export function visualFailuresOf(built: unknown): readonly VisualFailure[] {
  if (!isObj(built) || !Array.isArray(built.visualFailures)) return [];
  return (built.visualFailures as unknown[]).filter(
    (f): f is VisualFailure => isObj(f) && typeof f.id === "string" && typeof f.gen === "string" && typeof f.inputsHash === "string" && Array.isArray(f.problems) && f.problems.every((p) => typeof p === "string"),
  );
}

/**
 * `built` with the item's traced visuals in place of the ones it held: others (an authored visual, later) stay. And
 * the ones that did not build (`failed`) in place of the failures it held: none, when none is given.
 */
export function withVisuals(built: unknown, item: unknown, visuals: readonly BuiltVisual[], failed: readonly VisualFailure[] = []): Record<string, unknown> {
  const { visualFailures: _, ...base } = isObj(built) ? built : {};
  const traced = new Set(traceVisualsOf(item).map((v) => v.id));
  const kept = Array.isArray(base.visuals) ? (base.visuals as unknown[]).filter((v) => !(isObj(v) && typeof v.id === "string" && (traced.has(v.id) || v.source === "trace"))) : [];
  return { ...base, visuals: [...kept, ...visuals], ...(failed.length === 0 ? {} : { visualFailures: failed }) };
}

// --- one visual ------------------------------------------------------------------------------------

interface TraceInput {
  readonly stdin: string;
  readonly test?: string;
  /** The sample's expected output when the item gives it; else the plain reference's run is compared. */
  readonly expected?: string;
}

interface BuiltTestLike {
  readonly id: string;
  readonly hidden: boolean;
  readonly input: string;
  readonly expected: string;
}

const isTestLike = (t: unknown): t is BuiltTestLike => isObj(t) && typeof t.id === "string" && typeof t.input === "string" && typeof t.expected === "string";

/**
 * The gates' tests a built holds: inline, or, where storage keeps them (test-sets.ts), the samples its reference
 * carries, whole. So a published item's built, whose tests went to storage, still names its visible samples.
 */
const builtTests = (built: unknown): readonly BuiltTestLike[] => {
  if (!isObj(built)) return [];
  if (Array.isArray(built.tests)) return (built.tests as unknown[]).filter(isTestLike);
  const stored = built.storedTests;
  return isObj(stored) && Array.isArray(stored.samples) ? (stored.samples as unknown[]).filter(isTestLike) : [];
};

/**
 * How much of one input another is, in order: the longest run of tokens both
 * hold in the same order (not side by side), over the longer one's count. A
 * hidden test copied with a number or two changed is near 1; another input
 * that only uses the same small numbers is not (a count of shared tokens is:
 * `4 9 2 8 10 1 7 4 9` and `4 10 1 9 2 8 3 7 4` share 8 of 9).
 */
export function inputSimilarity(a: string, b: string): number {
  const ta = a.split(/\s+/).filter((t) => t !== "");
  const tb = b.split(/\s+/).filter((t) => t !== "");
  if (ta.length === 0 || tb.length === 0) return 0;
  const longer = Math.max(ta.length, tb.length);
  // The common run is at most the shorter one: below the bar already, nothing to count.
  if (Math.min(ta.length, tb.length) < HIDDEN_OVERLAP * longer) return Math.min(ta.length, tb.length) / longer;
  let prev = new Uint32Array(tb.length + 1);
  let row = new Uint32Array(tb.length + 1);
  for (let i = 1; i <= ta.length; i++) {
    for (let j = 1; j <= tb.length; j++) row[j] = ta[i - 1] === tb[j - 1] ? prev[j - 1]! + 1 : Math.max(prev[j]!, row[j - 1]!);
    [prev, row] = [row, prev];
  }
  return prev[tb.length]! / longer;
}

/** The input a visual traces, or why it cannot (F2 §3.2.1 `input`, F2-A2). */
function traceInput(item: DsaItem, visual: Visual, built: unknown): TraceInput | string {
  const at = `visual ${visual.id}`;
  const input = visual.data.input;
  if (!isObj(input) || (input.test === undefined) === (input.stdin === undefined)) return `${at}: input is {"test": "<group>-<n>"} or {"stdin": "..."}`;
  if (input.stdin !== undefined) {
    if (typeof input.stdin !== "string") return `${at}: input.stdin is not text`;
    const bytes = Buffer.byteLength(input.stdin);
    if (bytes > TRACE_STDIN_BYTES) return `${at}: input.stdin is ${bytes} bytes; at most ${TRACE_STDIN_BYTES}: trace a small sample`;
    const hidden = [
      ...item.test_plan.filter((g) => g.hidden).flatMap((g) => (g.tests ?? []).map((t) => t.input)),
      ...builtTests(built)
        .filter((t) => t.hidden)
        .map((t) => t.input),
    ];
    const mine = input.stdin.trim();
    if (hidden.some((h) => h.trim() === mine || inputSimilarity(mine, h) >= HIDDEN_OVERLAP)) return `${at}: this stdin is a hidden test; trace a sample`;
    return { stdin: input.stdin };
  }
  const id = input.test;
  const m = typeof id === "string" ? TEST_ID.exec(id) : null;
  if (m === null) return `${at}: input.test ${JSON.stringify(id)} is not a test id like samples-1`;
  const group = item.test_plan.find((g) => g.group === m[1]);
  if (group === undefined || group.hidden) return `${at}: input ${id} is not a test, or is hidden; trace a sample`;
  const n = Number(m[2]);
  const literal = group.tests?.[n - 1];
  if (literal !== undefined) return { stdin: literal.input, test: id as string, ...(literal.expected === undefined ? {} : { expected: literal.expected }) };
  const made = builtTests(built).find((t) => t.id === id && !t.hidden);
  if (made !== undefined) return { stdin: made.input, test: id as string, expected: made.expected };
  return `${at}: input ${id} is not a test, or is hidden; trace a sample`;
}

/** Each step's 1-based lines in a reference, by its trailing `// viz:` or `# viz:` marker. */
function markerLines(src: string): Map<string, number[]> {
  const out = new Map<string, number[]>();
  src.split("\n").forEach((line, k) => {
    const m = CODE_MARKER.exec(line.endsWith("\r") ? line.slice(0, -1) : line);
    if (m !== null) out.set(m[1]!, [...(out.get(m[1]!) ?? []), k + 1]);
  });
  return out;
}

/** The doc's code (F2 §3.2.3): each `code_sync` reference without its markers, and each step's line in it. */
function codeOf(item: DsaItem, visual: Visual, problems: string[], warnings: string[]): Partial<Record<VisualCodeLang, VisualCode>> {
  const at = `visual ${visual.id}`;
  const raw = visual.data.code_sync;
  const sync = raw === undefined ? DEFAULT_SYNC : Array.isArray(raw) ? raw : null;
  if (sync === null || !sync.every((l) => typeof l === "string" && (VISUAL_CODE_LANGS as readonly string[]).includes(l))) {
    problems.push(`${at}: code_sync is a list of ${VISUAL_CODE_LANGS.join(", ")}`);
    return {};
  }
  const steps = isObj(visual.data.steps) ? Object.keys(visual.data.steps) : [];
  const code: Partial<Record<VisualCodeLang, VisualCode>> = {};
  for (const lang of [...new Set(sync as VisualCodeLang[])]) {
    const ref = item.solutions.find((s) => s.role === "reference" && s.lang === lang);
    if (ref === undefined) {
      problems.push(`${at}: code_sync names ${lang}, and the item has no ${lang} reference`);
      continue;
    }
    const comment = lang === "python" ? "#" : "//";
    const marks = markerLines(ref.src);
    const lines: Record<string, number> = {};
    for (const step of steps) {
      const found = marks.get(step);
      if (found === undefined) {
        problems.push(`${at}: step ${step} has no \`${comment} viz: ${step}\` in the ${lang} reference`);
        continue;
      }
      // F2 §3.3: one marker a step in each language. A frame names only its step, so a step on two lines (a merge
      // loop and its tail loop) would light the first line for a frame the second one made.
      if (found.length > 1) {
        problems.push(`${at}: step ${step} is marked on lines ${found.join(", ")} of the ${lang} reference; a frame shows one line a step: give each line a step of its own`);
        continue;
      }
      lines[step] = found[0]!;
    }
    for (const step of marks.keys()) if (!steps.includes(step)) warnings.push(`${at}: the ${lang} reference marks viz: ${step}, which is not a step`);
    const src = stripVizMarkers(ref.src);
    if (src.length > VISUAL_LIMITS.code) {
      problems.push(`${at}: the ${lang} reference is ${src.length} characters; a dry run shows at most ${VISUAL_LIMITS.code}`);
      continue;
    }
    code[lang] = { src, lines };
  }
  return code;
}

/** The item's Hinglish for a visual: `translations["hi-Latn"].visuals[]` by id (F1's mirror). */
function hinglishOf(item: DsaItem, id: string): Record<string, unknown> | undefined {
  const tr = (item as { translations?: unknown }).translations;
  const hg = isObj(tr) && isObj(tr["hi-Latn"]) ? tr["hi-Latn"] : undefined;
  if (hg === undefined || !Array.isArray(hg.visuals)) return undefined;
  const found = (hg.visuals as unknown[]).find((v) => isObj(v) && v.id === id);
  return isObj(found) ? found : undefined;
}

const bi = (en: string, hi: unknown): VisualText => (typeof hi === "string" && hi.trim() !== "" ? { en, "hi-Latn": hi } : { en });

/** PLAN D7: everything a traced doc is made from. */
export function visualInputsHash(item: DsaItem, visual: Visual, input: { readonly stdin: string; readonly expected?: string }): string {
  const refs = Object.fromEntries(
    item.solutions
      .filter((s) => s.role === "reference" && (VISUAL_CODE_LANGS as readonly string[]).includes(s.lang))
      .map((s) => [s.lang, s.src])
      .sort(([a], [b]) => (a! < b! ? -1 : 1)),
  );
  return sha256(
    canonicalJson({
      harness: HARNESS_SHA,
      gen: TRACE_GEN,
      refs,
      visual,
      hg: hinglishOf(item, visual.id) ?? null,
      stdin: input.stdin,
      expected: input.expected ?? null,
      checker: item.checker ?? null,
    }),
  );
}

/** The program the runner runs: the harness, then one call with the payload (base64 of JSON). */
export function harnessProgram(payload: { readonly nonce: string; readonly src: string; readonly spec: unknown; readonly hg: unknown }): string {
  return `${VIZ_HARNESS}\n\n_viz_run("${Buffer.from(JSON.stringify(payload), "utf8").toString("base64")}")\n`;
}

/** The harness's reply, as its JSON line holds it; checked by shape here and by the doc guard after. */
export interface HarnessReply {
  readonly ok: boolean;
  readonly stdout: string;
  readonly hits: number;
  readonly kept: number;
  /** `line`: the Python line the hit ran (absent on the end frame). */
  readonly frames: readonly { readonly step: string; readonly line?: number; readonly caption: unknown; readonly done?: boolean; readonly state: unknown }[];
  readonly errors: readonly { readonly message: string; readonly step?: string; readonly hit?: number }[];
  readonly warnings: readonly string[];
}

/** Reads the harness's line `VIZ <nonce> <json>` out of a run's standard output, or says why it cannot. */
export function readReply(stdout: string, nonce: string): HarnessReply | string {
  const tag = `\nVIZ ${nonce} `;
  const at = stdout.lastIndexOf(tag);
  if (at < 0) return "the trace harness gave no reply (the run ended before it, or wrote over its output)";
  const end = stdout.indexOf("\n", at + tag.length);
  const text = stdout.slice(at + tag.length, end < 0 ? stdout.length : end);
  if (text.length > REPLY_BYTES) return "the trace harness's reply is over 1 MiB";
  let r: unknown;
  try {
    r = JSON.parse(text);
  } catch {
    return "the trace harness's reply is not JSON";
  }
  if (!isObj(r) || typeof r.ok !== "boolean" || typeof r.stdout !== "string" || typeof r.hits !== "number" || typeof r.kept !== "number" || !Array.isArray(r.frames) || !Array.isArray(r.errors) || !Array.isArray(r.warnings)) {
    return "the trace harness's reply is not in its shape";
  }
  const errors = (r.errors as unknown[]).map((e) =>
    isObj(e) && typeof e.message === "string"
      ? { message: e.message.slice(0, 400), ...(typeof e.step === "string" ? { step: e.step.slice(0, 40) } : {}), ...(typeof e.hit === "number" ? { hit: e.hit } : {}) }
      : { message: "an error the harness could not name" },
  );
  const frames = (r.frames as unknown[]).map((f) =>
    isObj(f) && typeof f.step === "string"
      ? { step: f.step, ...(typeof f.line === "number" ? { line: f.line } : {}), caption: f.caption, ...(f.done === true ? { done: true } : {}), state: f.state }
      : null,
  );
  if (frames.some((f) => f === null)) return "the trace harness's reply has a frame not in its shape";
  return {
    ok: r.ok,
    stdout: r.stdout,
    hits: r.hits,
    kept: r.kept,
    frames: frames as HarnessReply["frames"],
    errors,
    warnings: (r.warnings as unknown[]).filter((w): w is string => typeof w === "string").map((w) => w.slice(0, 300)),
  };
}

const lastLine = (text: string) => text.trim().split("\n").pop()?.slice(0, 200) ?? "";
const statusWords: Record<string, string> = { time_limit: "took over 10 s", memory_limit: "ran out of memory", runtime_error: "failed", output_limit: "printed over 1 MiB" };

/** One run of a program on one input: its whole standard output, or why there is none. */
async function runOnce(run: Run, source: string, stdin: string): Promise<{ readonly stdout: string } | { readonly why: string }> {
  const r = await run({ language: "python", source, tests: [{ id: "trace", input: stdin, expected: "" }], limits: { timeMs: TRACE_MS, memoryMb: TRACE_MB }, fullOutput: true });
  if (!r.compiled) return { why: `does not start: ${lastLine(r.compileOutput)}` };
  const t = r.tests[0];
  if (t === undefined) return { why: "the runner gave no result" };
  if (t.status !== "passed" && t.status !== "wrong_answer") return { why: `${statusWords[t.status] ?? t.status}${t.stderr.trim() === "" ? "" : ` (${lastLine(t.stderr)})`}` };
  return { stdout: t.stdout };
}

/** Whether a traced run printed what the reference prints, as the item's checker judges it (content-gates.ts agrees). */
function agrees(checker: ContentChecker | undefined, expected: string, made: string): boolean {
  if (checker === undefined || checker.kind === "custom") return normalise(expected) === normalise(made);
  return accepts(checker as Exclude<Checker, { kind: "custom" }>, expected, made);
}

const VIEW_LAYERS: readonly VisualLayerType[] = ["array", "vars", "stack", "queue", "map", "grid", "tree", "output", "text"];

/** The doc from a reply: the guard first (the reply comes from the sandbox), then the layout, then the guard again. */
function docOf(visual: Visual, hg: Record<string, unknown> | undefined, reply: HarnessReply, code: Partial<Record<VisualCodeLang, VisualCode>>, report: TraceReport): VisualDoc | string {
  const at = `visual ${visual.id}`;
  const view = Array.isArray(visual.data.view) ? (visual.data.view as unknown[]) : [];
  const hgData = hg !== undefined && isObj(hg.data) ? hg.data : undefined;
  const hgLabels = new Map<string, unknown>();
  if (hgData !== undefined && Array.isArray(hgData.view)) for (const l of hgData.view as unknown[]) if (isObj(l) && typeof l.id === "string") hgLabels.set(l.id, l.label);
  const layers: { id: string; layer: VisualLayerType; label?: VisualText }[] = [];
  for (const l of view) {
    if (!isObj(l) || typeof l.id !== "string" || typeof l.layer !== "string" || !(VIEW_LAYERS as readonly string[]).includes(l.layer)) return `${at}: a layer of the view is not one a trace draws`;
    const label = typeof l.label === "string" && l.label.trim() !== "" ? bi(l.label, hgLabels.get(l.id)) : undefined;
    layers.push({ id: l.id, layer: l.layer as VisualLayerType, ...(label === undefined ? {} : { label }) });
  }
  // The line a hit ran is the one the player lights for its step: a frame made on another line is refused, never
  // shown against code that did not run (codeOf allows one marker a step, so this holds unless the two disagree).
  const python = code.python;
  if (python !== undefined)
    for (const [k, f] of reply.frames.entries())
      if (f.step !== "end" && f.line !== python.lines[f.step])
        return `${at}: frame ${k + 1} (step ${f.step}) ran line ${f.line ?? "?"} of the Python reference, and the player would show line ${python.lines[f.step] ?? "?"}`;
  // A text layer's words are its label, in both languages.
  const texts = new Map(layers.filter((l) => l.layer === "text").map((l) => [l.id, l.label ?? { en: "" }]));
  const frames = reply.frames.map((f) => {
    const state = isObj(f.state) ? { ...f.state } : f.state;
    if (isObj(state)) for (const [id, text] of texts) if (isObj(state[id])) state[id] = { t: "text", text };
    return { step: f.step, caption: f.caption, ...(f.done === true ? { done: true } : {}), state };
  });
  const kind: VisualKind = (VISUAL_KINDS as readonly string[]).includes(visual.kind) ? (visual.kind as VisualKind) : "dry-run";
  const alt = bi(visual.alt, hg?.alt);
  const zero = { x: 0, y: 0, w: 0, h: 0 };
  const first = guardVisualDoc({ schema: "parikshaa.visual/frames@1", kind, gen: TRACE_GEN, alt, size: { w: 1, h: 1 }, layers: layers.map((l) => ({ ...l, box: zero })), frames });
  if (!first.ok) return `${at}: the dry run is refused: ${first.error}`;
  // The doc's report has the test, never the stdin flag (core's guard knows test, hits and kept).
  const docReport = { hits: report.hits, kept: report.kept, ...(report.test === undefined ? {} : { test: report.test }) };
  const laid = layoutVisual({ kind, gen: TRACE_GEN, alt, layers, frames: first.doc.frames, code, report: docReport });
  const done = guardVisualDoc(laid);
  if (!done.ok) return `${at}: the laid-out dry run is refused: ${done.error}`;
  return done.doc;
}

/** The frame counts a visual asks for (F2 §3.2.1 `frames`). */
function frameRange(visual: Visual): { readonly min: number; readonly max: number } {
  const f = visual.data.frames;
  const min = isObj(f) && typeof f.min === "number" ? f.min : 5;
  const max = isObj(f) && typeof f.max === "number" ? f.max : 12;
  return { min, max };
}

const nonceOf = () => randomBytes(12).toString("hex");

/**
 * Builds one traced visual, or keeps `previous` when its inputs are the same.
 * `problems` empty and a `visual` back means it may be stored.
 */
export async function buildTraceVisual(o: {
  readonly item: DsaItem;
  readonly visual: Visual;
  readonly run: Run;
  readonly built?: unknown;
  readonly previous?: BuiltVisual;
  readonly nonce?: () => string;
}): Promise<{ readonly visual: BuiltVisual | null; readonly reused: boolean; readonly problems: string[]; readonly warnings: string[]; readonly inputsHash?: string }> {
  const { item, visual } = o;
  const at = `visual ${visual.id}`;
  const problems: string[] = [];
  const warnings: string[] = [];
  let made: string | undefined;
  const fail = () => ({ visual: null, reused: false, problems, warnings, ...(made === undefined ? {} : { inputsHash: made }) });
  if (!VISUAL_KEY.test(visual.id)) {
    problems.push(`${at}: the id is not one a marker can name (a-z, 0-9 and -, up to 40)`);
    return fail();
  }
  const input = traceInput(item, visual, o.built);
  if (typeof input === "string") {
    problems.push(input);
    return fail();
  }
  const inputsHash = visualInputsHash(item, visual, input);
  made = inputsHash;
  if (o.previous !== undefined && o.previous.inputsHash === inputsHash && o.previous.gen === TRACE_GEN) return { visual: o.previous, reused: true, problems, warnings: [...o.previous.warnings] };
  const python = item.solutions.find((s) => s.role === "reference" && s.lang === "python");
  if (python === undefined) {
    problems.push(`${at}: the item has no Python reference to trace`);
    return fail();
  }
  const code = codeOf(item, visual, problems, warnings);
  if (problems.length > 0) return fail();

  const hg = hinglishOf(item, visual.id);
  const spec = Object.fromEntries(Object.entries(visual.data).filter(([k]) => k !== "schema" && k !== "input" && k !== "code_sync"));
  const hgSpec = hg !== undefined && isObj(hg.data) ? hg.data : null;
  const nonce = o.nonce ?? nonceOf;
  const report = (reply: HarnessReply): TraceReport => ({ ...(input.test === undefined ? { stdin: true as const } : { test: input.test }), hits: reply.hits, kept: reply.kept });

  const docs: VisualDoc[] = [];
  let first: HarnessReply | null = null;
  for (let pass = 0; pass < 2; pass++) {
    const n = nonce();
    const ran = await runOnce(o.run, harnessProgram({ nonce: n, src: python.src, spec, hg: hgSpec }), input.stdin);
    if ("why" in ran) {
      problems.push(`${at}: the traced run ${ran.why}`);
      return fail();
    }
    const reply = readReply(ran.stdout, n);
    if (typeof reply === "string") {
      problems.push(`${at}: ${reply}`);
      return fail();
    }
    if (!reply.ok || reply.errors.length > 0) {
      for (const e of reply.errors.slice(0, 6)) problems.push(`${at}${e.step === undefined ? "" : ` step ${e.step}`}${e.hit === undefined ? "" : ` (hit ${e.hit})`}: ${e.message}`);
      if (problems.length === 0) problems.push(`${at}: the trace harness could not make the dry run`);
      return fail();
    }
    const doc = docOf(visual, hg, reply, code, report(reply));
    if (typeof doc === "string") {
      problems.push(doc);
      return fail();
    }
    docs.push(doc);
    if (first === null) {
      first = reply;
      warnings.push(...reply.warnings.map((w) => `${at}: ${w}`));
    }
  }
  const reply = first!;

  let expected = input.expected;
  if (expected === undefined) {
    const plain = await runOnce(o.run, python.src, input.stdin);
    if ("why" in plain) {
      problems.push(`${at}: the Python reference ${plain.why} on the traced input`);
      return fail();
    }
    expected = plain.stdout;
  }
  if (!agrees(item.checker, expected, reply.stdout)) {
    problems.push(`${at}: the traced run printed something else than the reference does on ${input.test ?? "its stdin"}; the trace changed how it runs`);
    return fail();
  }

  const doc = docs[0]!;
  const text = canonicalJson(doc);
  const hash = sha256(text);
  if (sha256(canonicalJson(docs[1]!)) !== hash) {
    problems.push(`${at}: the dry run differs between two runs (randomness, time or set order): seed it or sort`);
    return fail();
  }
  const bytes = Buffer.byteLength(text);
  if (bytes > VISUAL_LIMITS.bytes) {
    problems.push(`${at}: the dry run is ${bytes} bytes; at most ${VISUAL_LIMITS.bytes}`);
    return fail();
  }
  for (const p of lintVisualDoc(doc)) (p.level === "error" ? problems : warnings).push(`${at}: ${p.message}`);
  const range = frameRange(visual);
  if (doc.frames.length < range.min || doc.frames.length > range.max) problems.push(`${at}: ${doc.frames.length} frames; the visual asks ${range.min} to ${range.max}`);
  if (problems.length > 0) return fail();
  return {
    visual: { id: visual.id, kind: visual.kind, source: "trace", gen: TRACE_GEN, inputsHash, hash, bytes, frames: doc.frames.length, doc, report: report(reply), warnings: [...warnings] },
    reused: false,
    problems,
    warnings,
  };
}

/** Whether a built visual is the one the item's visual makes now: the same harness, and the same inputs (PLAN D7). */
function isCurrent(dsa: DsaItem, visual: Visual, built: unknown, old: BuiltVisual | undefined): old is BuiltVisual {
  if (old === undefined || old.gen !== TRACE_GEN) return false;
  const input = traceInput(dsa, visual, built);
  return typeof input !== "string" && visualInputsHash(dsa, visual, input) === old.inputsHash;
}

/** Whether every traced visual of an item is built already for what it holds: nothing would run. */
export function visualsCurrent(item: unknown, built: unknown): boolean {
  const traced = traceVisualsOf(item);
  if (traced.length === 0) return true;
  const dsa = defaultSet(item as DsaItem);
  const previous = builtVisualsOf(built);
  return traceVisualsOf(dsa).every((v) => isCurrent(dsa, v, built, previous.find((p) => p.id === v.id)));
}

/**
 * The item's traced visuals whose built doc is the one they make now, in the item's order: what publishing writes to
 * `content_visuals` and marks in the editorial (content-publish.ts `visualsOf`; plan P20a, lane 3A). A visual whose
 * doc was built for other inputs (a new version's caption, Hinglish or reference: a text-only import keeps the
 * earlier built, lane 2A) or never built is not among them: Learn shows its alt text until it is built again.
 */
export function currentVisuals(item: unknown, built: unknown): readonly BuiltVisual[] {
  if (traceVisualsOf(item).length === 0) return [];
  const dsa = defaultSet(item as DsaItem);
  const previous = builtVisualsOf(built);
  return traceVisualsOf(dsa).flatMap((v) => {
    const old = previous.find((p) => p.id === v.id);
    return isCurrent(dsa, v, built, old) ? [old] : [];
  });
}

/**
 * Every traced visual of an item, each built or kept. The item's `{{name}}` are filled from its default set first, as
 * the gates do. With `knownFailures`, a visual `built.visualFailures` says did not build for the inputs it has now is
 * not run again: its problems are given as they were (the upload's check; the visuals command runs every one).
 */
export async function buildItemVisuals(item: unknown, run: Run, o: { readonly built?: unknown; readonly nonce?: () => string; readonly knownFailures?: boolean } = {}): Promise<VisualBuild> {
  const dsa = defaultSet(item as DsaItem);
  const previous = builtVisualsOf(o.built);
  const known = o.knownFailures === true ? visualFailuresOf(o.built) : [];
  const visuals: BuiltVisual[] = [];
  const reused: string[] = [];
  const problems: string[] = [];
  const warnings: string[] = [];
  const failed: VisualFailure[] = [];
  for (const visual of traceVisualsOf(dsa)) {
    const before = known.find((f) => f.id === visual.id && f.gen === TRACE_GEN);
    if (before !== undefined) {
      const input = traceInput(dsa, visual, o.built);
      if (typeof input !== "string" && visualInputsHash(dsa, visual, input) === before.inputsHash) {
        problems.push(...before.problems);
        failed.push(before);
        continue;
      }
    }
    const old = previous.find((p) => p.id === visual.id);
    const r = await buildTraceVisual({ item: dsa, visual, run, built: o.built, ...(old === undefined ? {} : { previous: old }), ...(o.nonce === undefined ? {} : { nonce: o.nonce }) });
    problems.push(...r.problems);
    warnings.push(...r.warnings);
    if (r.visual !== null) {
      visuals.push(r.visual);
      if (r.reused) reused.push(visual.id);
    } else if (r.inputsHash !== undefined) failed.push({ id: visual.id, gen: TRACE_GEN, inputsHash: r.inputsHash, problems: r.problems.slice(0, 6) });
  }
  return { visuals, reused, problems, warnings, failed };
}

// --- many items ----------------------------------------------------------------------------------

/** What happened to one item. */
export interface VisualsItemReport {
  readonly slug: string;
  readonly version: number | null;
  /** built: made (and, with write, stored); kept: already built for what it holds; failed; changed: a new version came in meanwhile; left: past --limit. */
  readonly status: "built" | "kept" | "failed" | "changed" | "left";
  readonly frames: readonly number[];
  readonly problems: readonly string[];
  readonly warnings: readonly string[];
}

export interface VisualsReport {
  readonly where: string;
  readonly write: boolean;
  readonly items: readonly VisualsItemReport[];
}

/** Where the items come from: an organisation's kept items, or stage folders read from disk. */
export interface VisualsSource {
  readonly where: string;
  /** The slugs, in order. */
  slugs(): Promise<readonly string[]>;
  /** The item a slug holds now, or null when it is not a DSA problem with a traced dry run. */
  read(slug: string): Promise<{ readonly item: unknown; readonly built: unknown; readonly version: number; readonly hash: string } | null>;
  /** Puts the built visuals in place, only at the version and hash read. False when it changed meanwhile. */
  write?(slug: string, at: { readonly version: number; readonly hash: string }, built: unknown): Promise<boolean>;
}

export interface VisualsOptions {
  readonly source: VisualsSource;
  readonly run: Run;
  /** Store what is built (needs `source.write`); else a dry run: build and report, store nothing. */
  readonly write: boolean;
  /** Build at most this many items (the kept ones are not counted). */
  readonly limit?: number | null;
  /** Only these slugs. */
  readonly only?: readonly string[] | null;
  /** Items at once. */
  readonly concurrency?: number;
  readonly log?: (line: string) => void;
  readonly nonce?: () => string;
}

/**
 * Builds the traced visuals of every DSA item of a source, `concurrency`
 * items at a time, each item's visuals one after another (two harness runs
 * each, and the plain reference for a stdin). A dry run builds and reports;
 * with `write`, each item is stored as soon as it is built, so a run cut off
 * goes on where it stopped.
 */
export async function buildVisuals(o: VisualsOptions): Promise<VisualsReport> {
  if (o.write && o.source.write === undefined) throw new Error("this source cannot store visuals");
  const log = o.log ?? (() => undefined);
  const only = o.only === undefined || o.only === null ? null : new Set(o.only);
  const slugs = (await o.source.slugs()).filter((s) => only === null || only.has(s));
  const out: (VisualsItemReport | null)[] = slugs.map(() => null);
  const limit = o.limit ?? null;
  let started = 0;
  let next = 0;
  let done = 0;
  const worker = async () => {
    for (;;) {
      const k = next++;
      if (k >= slugs.length) return;
      const slug = slugs[k]!;
      const read = await o.source.read(slug);
      if (read === null) continue;
      const report = (status: VisualsItemReport["status"], frames: readonly number[], problems: readonly string[], warnings: readonly string[]): VisualsItemReport => ({ slug, version: read.version, status, frames, problems, warnings });
      if (visualsCurrent(read.item, read.built)) {
        out[k] = report("kept", builtVisualsOf(read.built).map((v) => v.frames), [], []);
        continue;
      }
      if (limit !== null && started >= limit) {
        out[k] = report("left", [], [], []);
        continue;
      }
      started++;
      let built: VisualBuild;
      try {
        built = await buildItemVisuals(read.item, o.run, { built: read.built, ...(o.nonce === undefined ? {} : { nonce: o.nonce }) });
      } catch (error) {
        out[k] = report("failed", [], [`the runner: ${(error as Error).message}`], []);
        log(`FAIL ${slug}: the runner: ${(error as Error).message}`);
        continue;
      }
      const frames = built.visuals.map((v) => v.frames);
      if (built.problems.length > 0) {
        out[k] = report("failed", frames, built.problems, built.warnings);
        log(`FAIL ${slug}: ${built.problems[0]}`);
        continue;
      }
      if (o.write) {
        const stored = await o.source.write!(slug, { version: read.version, hash: read.hash }, withVisuals(read.built, read.item, built.visuals));
        out[k] = report(stored ? "built" : "changed", frames, [], built.warnings);
      } else out[k] = report("built", frames, [], built.warnings);
      done++;
      if (done % 50 === 0) log(`${done} items built so far`);
    }
  };
  await Promise.all(Array.from({ length: Math.max(1, Math.min(8, o.concurrency ?? 1)) }, worker));
  return { where: o.source.where, write: o.write, items: out.filter((r): r is VisualsItemReport => r !== null) };
}

/** An organisation's kept items (ContentStore): every published DSA problem's row, at whatever version it holds now. */
export function storeSource(content: {
  placements(orgId: OrgId): Promise<readonly { readonly namespace: ContentNamespace; readonly slug: string }[]>;
  item(orgId: OrgId, namespace: ContentNamespace, slug: string): Promise<ContentItem | null>;
  slimBuilt(orgId: OrgId, key: { readonly namespace: ContentNamespace; readonly slug: string; readonly version: number; readonly hash: string }, built: unknown): Promise<boolean>;
}, orgId: OrgId): VisualsSource {
  return {
    where: `organisation ${orgId}`,
    slugs: async () => [...new Set((await content.placements(orgId)).filter((p) => p.namespace === "problem").map((p) => p.slug))].sort(),
    read: async (slug) => {
      const row = await content.item(orgId, "problem", slug);
      if (row === null || row.type !== "dsa-problem" || !isTraced(row.item)) return null;
      return { item: row.item, built: row.built, version: row.version, hash: row.hash };
    },
    // The row's whole built, with its visuals, only where it is still the version and content read.
    write: (slug, at, built) => content.slimBuilt(orgId, { namespace: "problem", slug, ...at }, built),
  };
}

/** Items already in memory (stage folders read with readFolder): built, never stored. */
export function itemsSource(where: string, items: readonly { readonly item: unknown }[]): VisualsSource {
  const bySlug = new Map<string, unknown>();
  for (const { item } of items) if (isTraced(item) && isObj(item) && typeof item.slug === "string") bySlug.set(item.slug, item);
  return {
    where,
    slugs: async () => [...bySlug.keys()],
    read: async (slug) => {
      const item = bySlug.get(slug);
      return item === undefined ? null : { item, built: {}, version: isObj(item) && typeof item.version === "number" ? item.version : 1, hash: "" };
    },
  };
}

/** The report as text: what failed in full, then the counts and the frames. */
export function formatVisuals(report: VisualsReport): string {
  const lines: string[] = [];
  const by = (s: VisualsItemReport["status"]) => report.items.filter((i) => i.status === s);
  for (const i of report.items) {
    if (i.status === "failed") {
      lines.push(`FAIL ${i.slug}${i.version === null ? "" : ` v${i.version}`}`);
      for (const p of i.problems) lines.push(`  ${p}`);
    } else if (i.status === "changed") lines.push(`CHANGED ${i.slug}: a new version came in while it was built; run again`);
  }
  const frames = report.items.flatMap((i) => (i.status === "built" || i.status === "kept" ? i.frames : [])).sort((a, b) => a - b);
  const warned = report.items.filter((i) => i.warnings.length > 0).length;
  const built = by("built").length;
  lines.push(
    "",
    `Traced dry runs of ${report.where}: ${report.items.length} items; ${built} ${report.write ? "built and stored" : "built (a dry run: nothing stored; run with --write)"}, ${by("kept").length} kept (already built for what they hold), ${by("failed").length} failed, ${by("changed").length} changed meanwhile, ${by("left").length} left past --limit`,
  );
  if (frames.length > 0) lines.push(`Frames per dry run: ${frames[0]} to ${frames[frames.length - 1]}, median ${frames[Math.floor(frames.length / 2)]}; ${warned} items with warnings (--json lists them)`);
  return lines.join("\n");
}

/** 0 when nothing failed, 1 otherwise. */
export const visualsExitCode = (report: VisualsReport): 0 | 1 => (report.items.some((i) => i.status === "failed" || i.status === "changed") ? 1 : 0);
