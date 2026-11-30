import { lstatSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import type { ContentNamespace, GateMode, GateProblem, UploadDetail } from "@parikshaa/store";
import { BundleRefused, filesBundle, shownName, unsafeNameChar, type Bundle } from "./content-bundle.js";
import { NOT_CHECKED } from "./content-gates.js";
import type { ContentActor, ContentUploads, PublishResult } from "./content-uploads.js";

/**
 * Content that lives in the repository (content/launch/S0, S1, …: one stage
 * bundle per folder), imported into a practice site through the console's
 * own intake (launch preview; docs/STAGING.md, "Content import"). Each folder
 * is read as a bundle (the same files a ZIP of it would give, so the same
 * items, `$file` and assets), then `ContentUploads.importBundle` takes it as
 * an upload takes a ZIP: gates 1 and 2, the duplicate check against the
 * bundle and the site, the version rule, the runner's gates; with `publish`,
 * every item that passed goes live, stage by stage, in the order given.
 *
 * Idempotent: an item already kept with the same version and content is
 * skipped by the version rule, so a second run imports only what is new or
 * changed (and refuses changed content under a version that is live: raise
 * the version). With `publish`, a skipped item whose kept version is still a
 * draft (an earlier run without `publish`) is published from its own upload.
 *
 * `gates: produce` is for repository content its lane has validated already:
 * the runner makes the tests and expected outputs publishing needs, and runs
 * nothing else again (content-gates.ts). It is never offered to a console
 * upload; it is recorded on the upload, in each item's report and in the
 * audit entries.
 */

const MIB = 1024 * 1024;

/**
 * A folder is not a ZIP: it may hold more files than one ZIP upload (S1 has
 * 5,849). Still bounded, so a wrong path (the whole repository) stops early.
 */
export const FOLDER_LIMITS = { entries: 20_000, bytes: 256 * MIB } as const;

const hidden = (name: string) => name.startsWith(".") || name === "__MACOSX" || name === "node_modules";

/** A stage folder as a bundle: every file below it by its path, read as a ZIP's would be. */
export function readFolder(root: string): { readonly bundle: Bundle; readonly bytes: number } {
  const files = new Map<string, Uint8Array>();
  let bytes = 0;
  const walk = (dir: string) => {
    for (const entry of readdirSync(dir, { withFileTypes: true }).sort((a, b) => (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))) {
      if (hidden(entry.name)) continue;
      const full = join(dir, entry.name);
      const rel = relative(root, full).split(sep).join("/");
      if (unsafeNameChar(entry.name) !== null) throw new BundleRefused("invalid", `${shownName(rel)}: the name has a control or text-direction character: rename it`);
      const stat = lstatSync(full);
      if (stat.isSymbolicLink()) throw new BundleRefused("invalid", `${rel}: a symbolic link: put the file itself in the folder`);
      if (stat.isDirectory()) walk(full);
      else if (stat.isFile()) {
        if (files.size >= FOLDER_LIMITS.entries) throw new BundleRefused("too_large", `the folder has more than ${FOLDER_LIMITS.entries} files: is it a stage folder?`);
        bytes += stat.size;
        if (bytes > FOLDER_LIMITS.bytes) throw new BundleRefused("too_large", `the folder holds more than ${FOLDER_LIMITS.bytes / MIB} MiB: is it a stage folder?`);
        files.set(rel, new Uint8Array(readFileSync(full)));
      }
    }
  };
  walk(root);
  if (!files.has("manifest.json")) throw new BundleRefused("invalid", "the folder has no manifest.json at its top: give the stage folder (content/launch/S0)");
  // Past BUNDLE_LIMITS.items, filesBundle refuses it as an upload would.
  return { bundle: filesBundle(files), bytes };
}

export interface ImportedItem {
  readonly namespace: ContentNamespace;
  readonly slug: string;
  readonly type: string;
  readonly version: number;
  /** passed: checked and kept (and published, with `publish`). skipped: this version and content were kept already. failed: see problems. */
  readonly status: "passed" | "failed" | "skipped" | "pending" | "checking";
  /** Whether this version is live on the site after the run. */
  readonly live: boolean;
  readonly problems: readonly GateProblem[];
  /** Why publishing refused it, when it did. */
  readonly refused: string | null;
}

export interface StageReport {
  readonly folder: string;
  readonly uploadId: string | null;
  readonly bundleId: string | null;
  /** What is wrong with the stage as a whole (its folder, its manifest). */
  readonly problems: readonly string[];
  readonly items: readonly ImportedItem[];
  readonly published: number;
}

export interface ImportReport {
  readonly gates: GateMode;
  readonly publish: boolean;
  readonly stages: readonly StageReport[];
  /** Nothing failed: no stage problem, no failed item, no refused publish. */
  readonly ok: boolean;
}

export interface ImportOptions {
  readonly uploads: ContentUploads;
  readonly actor: ContentActor;
  readonly folders: readonly string[];
  readonly publish: boolean;
  readonly gates: GateMode;
  /** An audit entry, for each upload and each publish. */
  readonly audit?: (action: string, target: string, detail: Record<string, unknown>) => Promise<void>;
  readonly log?: (line: string) => void;
  /** While the runner is unreachable or full: how long to wait between tries, and how many tries in a row without progress. */
  readonly wait?: { readonly ms: number; readonly tries: number };
  /** For tests: no real sleeping. */
  readonly sleep?: (ms: number) => Promise<void>;
  /** How often a line says how far the runner's gates are (default a minute). */
  readonly progressMs?: number;
}

const keyOf = (i: { namespace: ContentNamespace; slug: string }) => `${i.namespace}:${i.slug}`;

/** Until the worker is idle, a line every minute with how far it is (a long quiet SSH session can be dropped). */
async function idleWithProgress(o: ImportOptions, id: string): Promise<void> {
  const idle = o.uploads.idle(o.actor.orgId).then(() => true);
  for (;;) {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const minute = new Promise<false>((r) => (timer = setTimeout(() => r(false), o.progressMs ?? 60_000)));
    const done = await Promise.race([idle, minute]);
    clearTimeout(timer);
    if (done) return;
    const d = await o.uploads.detail(o.actor.orgId, id);
    o.log?.(`  ${d.counts.total - d.counts.pending - d.counts.checking} of ${d.counts.total} checked (${d.counts.failed} failed)`);
  }
}

/** Wait for the upload's runner gates, waking the worker again while the runner is away. */
async function checked(o: ImportOptions, id: string): Promise<UploadDetail> {
  const wait = o.wait ?? { ms: 15_000, tries: 40 };
  const sleep = o.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  let left = -1;
  let idle = 0;
  for (;;) {
    await idleWithProgress(o, id);
    const d = await o.uploads.detail(o.actor.orgId, id); // wakes the worker while it is checking
    if (d.state === "done") return d;
    const now = d.counts.pending + d.counts.checking;
    idle = now === left ? idle + 1 : 0;
    left = now;
    if (idle >= wait.tries) return d;
    o.log?.(`  ${now} items still wait for the runner; trying again in ${Math.round(wait.ms / 1000)} s`);
    await sleep(wait.ms);
  }
}

async function publishStage(o: ImportOptions, d: UploadDetail): Promise<PublishResult> {
  const published: PublishResult["published"][number][] = [];
  const refused: PublishResult["refused"][number][] = [];
  const add = (r: PublishResult) => {
    published.push(...r.published);
    refused.push(...r.refused);
  };
  if (d.items.some((i) => i.status === "passed")) add(await o.uploads.publish(o.actor, d.id));
  // Kept as a draft by an earlier run that did not publish: publish it from that run's upload.
  const drafts = new Map<string, { namespace: ContentNamespace; slug: string }[]>();
  for (const i of d.items) {
    const c = i.current;
    if (i.status !== "skipped" || c === null || c.state !== "draft" || c.version !== i.version || c.hash !== i.hash) continue;
    drafts.set(c.uploadId, [...(drafts.get(c.uploadId) ?? []), { namespace: i.namespace, slug: i.slug }]);
  }
  for (const [uploadId, keys] of drafts) add(await o.uploads.publish(o.actor, uploadId, keys));
  return { published, refused };
}

/** Import each stage folder in turn, and with `publish` put what passed live. */
export async function importStages(o: ImportOptions): Promise<ImportReport> {
  const stages: StageReport[] = [];
  for (const folder of o.folders) {
    const name = basename(folder);
    let read;
    try {
      read = readFolder(folder);
    } catch (error) {
      if (!(error instanceof BundleRefused)) throw error;
      stages.push({ folder: name, uploadId: null, bundleId: null, problems: [error.message], items: [], published: 0 });
      continue;
    }
    o.log?.(`${name}: ${read.bundle.items.length} items, ${(read.bytes / MIB).toFixed(1)} MiB`);
    const started = await o.uploads.importBundle(o.actor, read.bundle, { name, bytes: read.bytes }, { gates: o.gates });
    let d = await checked(o, started.id);
    await o.audit?.("practice.content_imported", d.id, {
      bundle: d.bundleId,
      version: d.bundleVersion,
      source: "repo",
      folder: name,
      gates: o.gates,
      items: d.counts.total,
      passed: d.counts.passed,
      failed: d.counts.failed,
      skipped: d.counts.skipped,
    });
    const problems = d.problems.map((p) => p.message);
    if (d.state !== "done") problems.push(`the runner did not take ${d.counts.pending + d.counts.checking} items: they wait in the upload; run the import again later`);
    let refusals = new Map<string, string>();
    if (o.publish && d.state === "done") {
      const result = await publishStage(o, d);
      refusals = new Map(result.refused.map((r) => [keyOf(r), r.message]));
      await o.audit?.("practice.content_published", d.id, {
        source: "repo",
        gates: o.gates,
        published: result.published.length,
        refused: result.refused.length,
        items: result.published.map((p) => `${p.namespace}:${p.slug}@${p.version}`).slice(0, 100),
      });
      d = await o.uploads.detail(o.actor.orgId, d.id);
    }
    const items = d.items.map(
      (i): ImportedItem => ({
        namespace: i.namespace,
        slug: i.slug,
        type: i.type,
        version: i.version,
        status: i.status,
        live: i.current !== null && i.current.publishedVersion === i.version && i.current.publishedHash === i.hash,
        problems: i.problems,
        refused: refusals.get(keyOf(i)) ?? null,
      }),
    );
    stages.push({ folder: name, uploadId: d.id, bundleId: d.bundleId, problems, items, published: items.filter((i) => i.live).length });
  }
  const ok = stages.every((s) => s.problems.length === 0 && s.items.every((i) => (i.status === "passed" || i.status === "skipped") && i.refused === null));
  return { gates: o.gates, publish: o.publish, stages, ok };
}

/** The report as text: a line per item, what failed in full, and a count per stage. */
export function formatReport(report: ImportReport): string {
  const lines: string[] = [];
  lines.push(`gates: ${report.gates === "produce" ? `produce only. ${NOT_CHECKED.produce.replace(/^gates: produce only \(repository import\): /, "")}` : "every gate"}`);
  lines.push(report.publish ? "publish: every item that passed goes live" : "publish: no (checked and kept as drafts only)");
  for (const s of report.stages) {
    lines.push("", `== ${s.folder}${s.bundleId === null ? "" : ` (${s.bundleId}, upload ${s.uploadId})`}`);
    for (const p of s.problems) lines.push(`ERROR ${p}`);
    for (const i of s.items) {
      const word = i.status === "passed" ? "PASS" : i.status === "skipped" ? "SKIP" : i.status === "failed" ? "FAIL" : "WAIT";
      const note = i.status === "skipped" ? " (this version and content are kept already)" : "";
      lines.push(`${word} ${i.type} ${i.slug} v${i.version}${note}${i.live ? ", live" : ""}`);
      for (const p of i.problems) lines.push(`  ${p.gate}: ${p.message}`);
      if (i.refused !== null) lines.push(`  publish refused: ${i.refused}`);
    }
    const count = (status: string) => s.items.filter((i) => i.status === status).length;
    lines.push(`${s.folder}: ${s.items.length} items: ${count("passed")} passed, ${count("skipped")} skipped (same version), ${count("failed")} failed; ${s.published} live`);
  }
  lines.push("", report.ok ? "OK: nothing failed" : "FAILED: see the FAIL and ERROR lines above");
  return lines.join("\n");
}
