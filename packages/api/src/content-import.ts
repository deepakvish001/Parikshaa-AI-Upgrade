import { closeSync, constants, fstatSync, openSync, readdirSync, readFileSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";
import { orgId } from "@parikshaa/core";
import { staffScope, type ContentNamespace, type GateMode, type GateProblem, type LedgerStore, type PracticeStore, type UploadDetail } from "@parikshaa/store";
import { BundleRefused, filesBundle, shownName, unsafeNameChar, type Bundle } from "./content-bundle.js";
import { NOT_CHECKED } from "./content-gates.js";
import { CONTENT_LANE_DEFAULTS, judgeSettingsFromEnv, wholeNumberSetting } from "./judge-queue.js";
import type { StageTestsWritten } from "./content-stage-tests.js";
import { DRY_RUNS_REDRAWN, GATES_REUSED, type ContentActor, type ContentUploads, type PublishResult, type ReuseWritten } from "./content-uploads.js";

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
 * the version). A new version whose programs and tests are the kept one's
 * (a writer's new editorial or lesson text, its `seo`) passes on the kept
 * version's runner gates, the runner given nothing (the text-only path,
 * content-uploads.ts `gateInputs`; `textOnly` in the report). With `publish`, a skipped item whose kept version is still a
 * draft (an earlier run without `publish`) is published from its own upload.
 * A run cut off while items waited for the runner (its timeout, a dropped
 * connection) leaves them in its upload: the next import of that bundle
 * retires them there (ContentStore.supersedeWaiting) and checks them itself,
 * so each item still gets one runner pass.
 *
 * Stage by stage: the next folder is read only once the runner has checked
 * every item of the one before, and a stage the runner did not finish ends
 * the run. So the console's intake caps (INTAKE_LIMITS in content-uploads.ts)
 * need not hold the import, and do not: every stage (S0-S12, 3,600 and more
 * items) goes in one run, whatever the caps.
 *
 * `gates: produce` is for repository content its lane has validated already:
 * the runner makes the tests and expected outputs publishing needs, and runs
 * nothing else again (content-gates.ts). It is never offered to a console
 * upload; it is recorded on the upload, in each item's report and in the
 * audit entries.
 */

const MIB = 1024 * 1024;

/**
 * A folder is not a ZIP: it may hold more files and items than one ZIP upload
 * (S11 has about 15,000 files and 656 items). Still bounded, so a wrong path
 * (the whole repository) stops early.
 */
export const FOLDER_LIMITS = { entries: 20_000, bytes: 256 * MIB, items: 1_000 } as const;

const hidden = (name: string) => name.startsWith(".") || name === "__MACOSX" || name === "node_modules";

/** Opens a file for reading without following a symbolic link (one put in its place after the folder was listed). */
function openPlainFile(full: string, rel: string): number {
  try {
    return openSync(full, constants.O_RDONLY | constants.O_NOFOLLOW);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ELOOP") throw new BundleRefused("invalid", `${rel}: a symbolic link: put the file itself in the folder`);
    throw error;
  }
}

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
      // The entry's own type (readdir's), never a second look at the path: a file is then opened once, without
      // following a link, and its size and bytes come from that one handle, so what is counted is what is read.
      if (entry.isSymbolicLink()) throw new BundleRefused("invalid", `${rel}: a symbolic link: put the file itself in the folder`);
      if (entry.isDirectory()) walk(full);
      else if (entry.isFile()) {
        if (files.size >= FOLDER_LIMITS.entries) throw new BundleRefused("too_large", `the folder has more than ${FOLDER_LIMITS.entries} files: is it a stage folder?`);
        const fd = openPlainFile(full, rel);
        try {
          const opened = fstatSync(fd);
          if (!opened.isFile()) throw new BundleRefused("invalid", `${rel}: changed while the folder was read: run the import again`);
          bytes += opened.size;
          if (bytes > FOLDER_LIMITS.bytes) throw new BundleRefused("too_large", `the folder holds more than ${FOLDER_LIMITS.bytes / MIB} MiB: is it a stage folder?`);
          files.set(rel, new Uint8Array(readFileSync(fd)));
        } finally {
          closeSync(fd);
        }
      }
    }
  };
  walk(root);
  if (!files.has("manifest.json")) throw new BundleRefused("invalid", "the folder has no manifest.json at its top: give the stage folder (content/launch/S0)");
  // Past FOLDER_LIMITS.items, filesBundle refuses it.
  return { bundle: filesBundle(files, FOLDER_LIMITS.items), bytes };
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
  /**
   * Passed without the runner: the version kept before passed the runner's gates with the same programs and tests,
   * and only its words changed (the text-only path, content-uploads.ts `gateInputs`). "words only" in the report.
   */
  readonly textOnly: boolean;
  /** A words-only one whose dry run's own words changed too: the runner traced that again, and nothing else. */
  readonly redrawn: boolean;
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
  /** With `publish`, for a stage whose manifest declares timed tests: those in place now, and why each other one is left out. */
  readonly stageTests?: StageTestsWritten;
  /** With `publish`, for a manifest that teaches problems of another track too (`reuse`): how many, and what is left out. */
  readonly reuse?: ReuseWritten;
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
  /**
   * While the runner is unreachable or full: how long to wait between looks
   * at the upload, and how many looks in a row without progress end the wait
   * (default 15 s and 4). Each look waits first for this process's worker,
   * which tries each item's runner request `RETRY.attempts` times over about
   * two and a half minutes, then a check program for a minute or so
   * (`PROBE_TRIES`, content-uploads.ts), before it lets the item go: so about
   * a quarter of an hour without progress in all. Only a look after such a
   * let-go is counted (`ContentUploads.releases`): one at which the worker is
   * on an item put off before, now due, is not. Nor is one at which another
   * worker is on one of the stage's items (the API's, woken by someone
   * reading the upload in the console, or by its sweep): that worker may be
   * making progress, however long its lane makes it wait. Neither starts the
   * count again. One gone quiet stops counting after `STALE_MS`, and this
   * worker takes its item back. When every item left is put off (the runner
   * took other work but not them: DEFER in content-uploads.ts), the next look
   * is when the first of them is due: each has a last look, at which it fails
   * with a runner problem.
   */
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

/**
 * Wait for the upload's runner gates, waking the worker again while the
 * runner is away. A look without progress counts towards the end of the wait
 * only when this process's worker let an item go since the last look, the
 * runner having taken nothing at all, and no other worker is on one of the
 * upload's items (see `wait`). No other look ends the wait, nor starts the
 * count again: on staging (run 46619167377) the API's worker,
 * woken by its sweep, took an item at every other look while the runner took
 * nothing, and each such look started the count again, so the import waited
 * until its job's time ran out. An item put off is looked at again when its
 * time comes, and fails at its last look (DEFER in content-uploads.ts).
 */
async function checked(o: ImportOptions, id: string): Promise<UploadDetail> {
  const wait = o.wait ?? { ms: 15_000, tries: 4 };
  const sleep = o.sleep ?? ((ms: number) => new Promise<void>((r) => setTimeout(r, ms)));
  let left = -1;
  let idle = 0;
  let released = o.uploads.releases(o.actor.orgId);
  for (;;) {
    await idleWithProgress(o, id);
    // Whether this process's worker put an item back since the last look, the runner having taken nothing at all:
    // read before the look below wakes it again.
    const back = o.uploads.releases(o.actor.orgId);
    const tookNothing = back > released;
    released = back;
    const d = await o.uploads.detail(o.actor.orgId, id); // wakes the worker while it is checking
    if (d.state === "done") return d;
    const now = d.counts.pending + d.counts.checking;
    const elsewhere = await o.uploads.heldElsewhere(o.actor.orgId, id);
    const off = await o.uploads.deferred(o.actor.orgId, id);
    const allOff = elsewhere === 0 && off.count >= now;
    if (now !== left) idle = 0;
    else if (elsewhere === 0 && tookNothing) idle++;
    left = now;
    if (idle >= wait.tries) return d;
    let pause = wait.ms;
    let why = `this server's worker is checking ${now === 1 ? "it" : "them"}`;
    if (elsewhere > 0) why = `another server's worker is checking ${elsewhere} of them`;
    else if (allOff) {
      pause = Math.max(wait.ms, off.dueInMs ?? 0);
      why = `the runner did not take ${now === 1 ? "it" : "them"} at the last look, though it took other work: put off`;
    } else if (tookNothing) why = "the runner is away or full";
    o.log?.(`  ${now} items still wait for the runner (${why}); looking again in ${Math.round(pause / 1000)} s`);
    await sleep(pause);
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
  // Last, from this stage's own manifest: every problem of its tests is live by now, also those an earlier run kept, and
  // where nothing was left to publish.
  await o.uploads.publishPlanTracks(o.actor.orgId, d.id);
  const stageTests = await o.uploads.publishStageTests(o.actor.orgId, d.id);
  const reuse = await o.uploads.publishReuse(o.actor.orgId, d.id);
  return { published, refused, ...(stageTests === null ? {} : { stageTests }), ...(reuse === null ? {} : { reuse }) };
}

/**
 * Import each stage folder in turn, and with `publish` put what passed live.
 * A stage the runner did not finish (it stayed away or full while the import
 * waited) ends the run: the later stages are not read, and the report says
 * so. They would only wait behind it, and published before it, their modules
 * would come before its own; the next run picks them up. So the import never
 * has more than one stage waiting for the runner (see INTAKE_LIMITS in
 * content-uploads.ts).
 */
export async function importStages(o: ImportOptions): Promise<ImportReport> {
  const stages: StageReport[] = [];
  let stopped: string | null = null;
  for (const folder of o.folders) {
    const name = basename(folder);
    if (stopped !== null) {
      stages.push({ folder: name, uploadId: null, bundleId: null, problems: [`not imported: the runner did not finish ${stopped}; run the import again later`], items: [], published: 0 });
      continue;
    }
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
    if (d.state !== "done") {
      problems.push(`the runner did not take ${d.counts.pending + d.counts.checking} items: they wait in the upload; run the import again later`);
      stopped = name;
    }
    let refusals = new Map<string, string>();
    let stageTests: StageTestsWritten | undefined;
    let reuse: ReuseWritten | undefined;
    if (o.publish && d.state === "done") {
      const result = await publishStage(o, d);
      refusals = new Map(result.refused.map((r) => [keyOf(r), r.message]));
      stageTests = result.stageTests;
      reuse = result.reuse;
      await o.audit?.("practice.content_published", d.id, {
        source: "repo",
        gates: o.gates,
        published: result.published.length,
        refused: result.refused.length,
        items: result.published.map((p) => `${p.namespace}:${p.slug}@${p.version}`).slice(0, 100),
        ...(result.stageTests === undefined ? {} : { stageTests: result.stageTests.saved, stageTestsLeftOut: result.stageTests.warnings.length }),
        ...(result.reuse === undefined ? {} : { reused: result.reuse.placed }),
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
        textOnly: i.status === "passed" && i.warnings.some((w) => w.startsWith(GATES_REUSED)),
        redrawn: i.status === "passed" && i.warnings.some((w) => w.startsWith(DRY_RUNS_REDRAWN)),
        problems: i.problems,
        refused: refusals.get(keyOf(i)) ?? null,
      }),
    );
    stages.push({ folder: name, uploadId: d.id, bundleId: d.bundleId, problems, items, published: items.filter((i) => i.live).length, ...(stageTests === undefined ? {} : { stageTests }), ...(reuse === undefined ? {} : { reuse }) });
  }
  const ok = stages.every((s) => s.problems.length === 0 && s.items.every((i) => (i.status === "passed" || i.status === "skipped") && i.refused === null));
  return { gates: o.gates, publish: o.publish, stages, ok };
}

// --- the command line (content-import-cli.ts) ----------------------------------------------------

/** A usage or setup error of the command line: exit code 2, the message as it is. */
export class ImportSetupError extends Error {
  override name = "ImportSetupError";
}

export const IMPORT_USAGE =
  "Usage: DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node packages/api/dist/content-import-cli.js --org <id> --site <slug> [--publish] [--gates full|produce] [--json report.json] <stage folder>...\n";

export interface ImportArgs {
  readonly org: string;
  readonly site: string;
  readonly publish: boolean;
  readonly gates: GateMode;
  readonly json: string | null;
  /** As given: the command line resolves them against its working directory. */
  readonly folders: readonly string[];
}

const SLUG = /^[a-z0-9][a-z0-9-]{1,62}$/;

/** The command line's options, or "help" for --help. A usage error throws ImportSetupError. */
export function parseImportArgs(args: readonly string[]): ImportArgs | "help" {
  let org: string | undefined;
  let site: string | undefined;
  let publish = false;
  let gates: GateMode = "full";
  let json: string | null = null;
  const folders: string[] = [];
  for (let i = 0; i < args.length; i++) {
    const a = args[i]!;
    const value = () => {
      const v = args[++i];
      if (v === undefined || v.startsWith("--")) throw new ImportSetupError(`${a} needs a value\n${IMPORT_USAGE}`);
      return v;
    };
    if (a === "--org") org = value();
    else if (a === "--site") site = value();
    else if (a === "--publish") publish = true;
    else if (a === "--json") json = value();
    else if (a === "--gates") {
      const g = value();
      if (g !== "full" && g !== "produce") throw new ImportSetupError(`--gates is full or produce, not ${g}`);
      gates = g;
    } else if (a === "--help" || a === "-h") return "help";
    else if (a.startsWith("--")) throw new ImportSetupError(`unknown option ${a}\n${IMPORT_USAGE}`);
    else folders.push(a);
  }
  if (org === undefined || site === undefined || folders.length === 0) throw new ImportSetupError(IMPORT_USAGE);
  if (!SLUG.test(org)) throw new ImportSetupError("--org must be lowercase letters, digits and hyphens, 2-63 characters");
  if (!SLUG.test(site)) throw new ImportSetupError("--site must be lowercase letters, digits and hyphens, 2-63 characters");
  return { org, site, publish, gates, json, folders };
}

/** IMPORT_COMMIT, the commit the folders come from: empty, or a commit SHA (40 characters kept at most). */
export function importCommit(value: string | undefined): string {
  const commit = (value ?? "").slice(0, 40);
  if (commit !== "" && !/^[0-9a-f]{7,40}$/.test(commit)) throw new ImportSetupError("IMPORT_COMMIT must be a commit SHA");
  return commit;
}

/**
 * Who imports, and where its audit entries go: the organisation's own
 * practice site, which must exist and be the organisation's (the import's
 * only guard against writing into another organisation's site). Each audit
 * entry is the system's, as content-import, with the commit when given.
 */
export async function importSetup(o: {
  readonly practice: Pick<PracticeStore, "siteBySlug">;
  readonly ledger: Pick<LedgerStore, "appendAudit">;
  readonly org: string;
  readonly site: string;
  readonly commit: string;
}): Promise<{ readonly actor: ContentActor; readonly audit: NonNullable<ImportOptions["audit"]> }> {
  if (!SLUG.test(o.org)) throw new ImportSetupError("--org must be lowercase letters, digits and hyphens, 2-63 characters");
  const org = orgId(o.org);
  const site = await o.practice.siteBySlug(o.site);
  if (site === null) throw new ImportSetupError(`No practice site "${o.site}": make it in the console first (docs/STAGING.md)`);
  if (site.orgId !== org) throw new ImportSetupError(`The practice site "${o.site}" belongs to ${site.orgId}, not ${o.org}`);
  const actor = { orgId: org, id: "content-import", name: `Content import from the repository${o.commit === "" ? "" : ` (${o.commit.slice(0, 12)})`}` };
  const audit = (action: string, target: string, detail: Record<string, unknown>) =>
    o.ledger.appendAudit(staffScope(org), { actorKind: "system", actorId: actor.id, action, target, detail: { ...detail, ...(o.commit === "" ? {} : { commit: o.commit }) } });
  return { actor, audit };
}

/** Where the command line's runner gates run, and how many items it checks at once. */
export interface ImportRunner {
  readonly url: string;
  readonly token: string;
  /** Whether it is content's own runner (CONTENT_RUNNER_URL), not the learners'. */
  readonly own: boolean;
  readonly inFlight: number;
}

/**
 * The runner for the import's gates, from the API's settings, as the API's
 * own content lane takes them (main.ts; PLAN P16, D26): CONTENT_RUNNER_URL
 * with CONTENT_RUNNER_TOKEN (or RUNNER_TOKEN) when it is set, else the
 * in-house runner at RUNNER_URL with RUNNER_TOKEN. Never Judge0, whose Python
 * is another version: RUNNER_BACKEND and JUDGE0_URL are not read.
 * On content's own runner, CONTENT_GATE_CONCURRENCY items at once (default
 * 2), each one runner request at a time.
 *
 * The import runs in its own process, outside the API's judge queue: on the
 * learners' runner its requests take slots beside theirs rather than wait
 * behind them. So there it checks one item at a time, whatever
 * CONTENT_GATE_CONCURRENCY says (the setting is for the API's content lane,
 * which waits behind learners). Run it at a quiet hour, or give content a
 * runner of its own.
 *
 * IMPORT_CONCURRENCY, when set, is one run's own choice and wins on either
 * runner: content-import.yml's `concurrency` input, which the operator sets
 * for a run at a quiet hour (scripts/content-import-vm.sh --concurrency).
 */
export function importRunner(env: Readonly<Record<string, string | undefined>>): ImportRunner {
  const value = (name: string) => {
    const v = env[name];
    return v === undefined || v === "" ? undefined : v;
  };
  let inFlight: number;
  let chosen: number | undefined;
  try {
    inFlight = judgeSettingsFromEnv(env).content.concurrency ?? CONTENT_LANE_DEFAULTS.concurrency;
    chosen = wholeNumberSetting(env, "IMPORT_CONCURRENCY", 1);
  } catch (error) {
    throw new ImportSetupError((error as Error).message);
  }
  const own = value("CONTENT_RUNNER_URL");
  if (own !== undefined) {
    const token = value("CONTENT_RUNNER_TOKEN") ?? value("RUNNER_TOKEN");
    if (token === undefined) throw new ImportSetupError("CONTENT_RUNNER_URL needs CONTENT_RUNNER_TOKEN (or RUNNER_TOKEN)");
    return { url: own, token, own: true, inFlight: chosen ?? inFlight };
  }
  const url = value("RUNNER_URL");
  const token = value("RUNNER_TOKEN");
  if (url === undefined || token === undefined) {
    throw new ImportSetupError("RUNNER_URL and RUNNER_TOKEN are needed (or CONTENT_RUNNER_URL): the content gates run on the API's own runner (run this inside the API's container)");
  }
  return { url, token, own: false, inFlight: chosen ?? 1 };
}

/** The command line's exit code for a report: 0 when nothing failed, 1 otherwise (2 is a usage or setup error). */
export const importExitCode = (report: ImportReport): 0 | 1 => (report.ok ? 0 : 1);

/** The report as text: a line per item, what failed in full, and a count per stage. */
export function formatReport(report: ImportReport): string {
  const lines: string[] = [];
  lines.push(`gates: ${report.gates === "produce" ? `produce only. ${NOT_CHECKED.produce.replace(/^gates: produce only \(repository import\): /, "")}` : "every gate"}`);
  lines.push(report.publish ? "publish: every item that passed goes live" : "publish: no (checked and kept as drafts only)");
  for (const s of report.stages) {
    lines.push("", `== ${s.folder}${s.bundleId === null ? "" : ` (${s.bundleId}, upload ${s.uploadId})`}`);
    for (const p of s.problems) lines.push(`ERROR ${p}`);
    for (const i of s.items) {
      const word = i.status === "passed" ? (i.textOnly ? "PASS (words only)" : "PASS") : i.status === "skipped" ? "SKIP" : i.status === "failed" ? "FAIL" : "WAIT";
      const note = i.status === "skipped" ? " (this version and content are kept already)" : i.redrawn ? " (its dry run's words too: drawn again on the runner)" : "";
      lines.push(`${word} ${i.type} ${i.slug} v${i.version}${note}${i.live ? ", live" : ""}`);
      for (const p of i.problems) lines.push(`  ${p.gate}: ${p.message}`);
      if (i.refused !== null) lines.push(`  publish refused: ${i.refused}`);
    }
    if (s.stageTests !== undefined) {
      if (s.stageTests.saved.length > 0) lines.push(`stage tests in place: ${s.stageTests.saved.join(", ")}`);
      if (s.stageTests.retired !== undefined) lines.push(`stage tests closed, as the manifest names them no more: ${s.stageTests.retired.join(", ")}`);
      for (const w of s.stageTests.warnings) lines.push(`WARN ${w}`);
    }
    if (s.reuse !== undefined) {
      lines.push(`problems of other tracks in place: ${s.reuse.placed}`);
      for (const w of s.reuse.warnings) lines.push(`WARN ${w}`);
    }
    const count = (status: string) => s.items.filter((i) => i.status === status).length;
    const textOnly = s.items.filter((i) => i.textOnly).length;
    lines.push(`${s.folder}: ${s.items.length} items: ${count("passed")} passed${textOnly === 0 ? "" : ` (${textOnly} words only)`}, ${count("skipped")} skipped (same version), ${count("failed")} failed; ${s.published} live`);
  }
  lines.push("", report.ok ? "OK: nothing failed" : "FAILED: see the FAIL and ERROR lines above");
  return lines.join("\n");
}
