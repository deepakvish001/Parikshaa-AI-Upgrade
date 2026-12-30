#!/usr/bin/env node
/**
 * Content validator for bulk uploads (docs/content/CONTENT-FORMAT.md, tracker plan row 141; plan P02a).
 *
 *   node scripts/content-validate.mjs <folder | bundle.json | bundle.zip | item.json>... [options]
 *
 *   --no-run           schema and rule gates only: nothing in the bundle runs
 *   --only a,b         only these types (dsa-problem, sql-problem, web-problem, mcq, lesson, project, system-design, lab)
 *   --references       of a DSA problem, run the reference solutions only: a quick look at their times
 *   --mutate           also mutate each DSA item's Python reference and report how many mutants the tests kill
 *   --json             print the report as JSON
 *   --pack out.json    write a single-file bundle (every $file inlined) after the checks pass
 *   --runner-url URL   run the bundle's code on a runner that is already up (its token in RUNNER_TOKEN)
 *   --runner-image TAG run it in this Docker image of the runner instead of the one built from Dockerfile.runner
 *   --unsafe-local     run it on this machine, without a sandbox: a runner from packages/runner/dist/main.js with
 *                      RUNNER_ISOLATION=unsafe-none, and the local python3 for answer solvers. Only in a disposable
 *                      container, on your own bundle (plan O39); it prints a warning.
 *
 * A web problem's checks, and a project's (`project@2`), run on the web judge (packages/webjudge): one that is up at WEB_RUNNER_URL (its token in
 * WEB_RUNNER_TOKEN, else RUNNER_TOKEN), or with --unsafe-local one started here from its dist/main.js.
 *
 * Gate 1 (the JSON Schemas, with ajv) and gate 2 (the rules) are the upload's own code, from packages/api/dist/
 * (content-bundle.js, content-rules.js and the rule modules it calls), so an item that passes here passes the upload's
 * first two gates (plan D15); so is gate 11, the duplicate check in each language, against the rest of the bundle
 * (content-text.js). Run "npm run build" first, and again after changing a rule. The manifest's checks are the
 * upload's too, but for one: a checkpoint's slug outside the bundle is a warning here (the upload also takes a problem
 * the site has, which this run cannot see). Nor can this run see a slug's live version, so a later version of a live
 * item is held to every language the manifest asks for; the upload lets it miss one the live version lacked, with a
 * warning, while its text changes by less than 20% (plan P03, F1-A2). The fields a translation keeps in the item's
 * language on purpose (its keep_base, CONTENT-FORMAT §2h) are printed under the item as a note.
 *
 * A bundle's code is untrusted (an AI may have written it), so it runs only in a sandbox unless --unsafe-local is
 * given (plan D28, VS21): by default the runner image (Dockerfile.runner) in Docker, with no network, a read-only
 * filesystem and no access to this machine's files; under gVisor when Docker has the runsc runtime, as in production.
 * With no Docker, --runner-url or --unsafe-local, a bundle with code to run is refused, and the flags are named.
 *
 * Producing steps (generators' test inputs, the input validator, the Python reference's expected outputs, SQL
 * datasets and expected rows) run on the runner with fullOutput, which returns a test's whole output (up to the
 * runner's 1 MiB) instead of the few kilobytes a report keeps. Judging steps (every solution against every test) run
 * there too, and so do MCQ and estimate solvers (with --unsafe-local, those use the local python3: their output is one
 * short line). For each DSA reference the report gives its slowest test per language against its time limit: the
 * offline preview of the time-limit rule (plan P35g). Exit code 0 when every item passes, 1 when any fails, 2 on a
 * usage or setup error (no sandbox, no build).
 */
import { spawn, spawnSync } from "node:child_process";
import { createHash, randomBytes } from "node:crypto";
import { closeSync, existsSync, fstatSync, lstatSync, mkdtempSync, openSync, readdirSync, readFileSync, realpathSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createServer } from "node:net";
import { cpus, tmpdir } from "node:os";
import { basename, dirname, join, relative, resolve, sep } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const API_DIST = join(ROOT, "packages", "api", "dist");
const RUNNER_MAIN = join(ROOT, "packages", "runner", "dist", "main.js");
const WEBJUDGE_MAIN = join(ROOT, "packages", "webjudge", "dist", "main.js");
const MIB = 1024 * 1024;
/** A test over the runner's limit, in the upload's words (content-gates.ts, overRunnerLimit; plan P02b). */
const overRunnerLimit = (what, bytes) => {
  const n = bytes / MIB;
  const size = Number(n.toFixed(1)) > 1 ? n.toFixed(1) : Number(n.toFixed(2)) > 1 ? n.toFixed(2) : "just over 1";
  return `${what} is ${size} MiB; the runner takes at most 1 MiB until P37`;
};

/** A problem with the setup, not the content: exit code 2, the message as it is. */
export class SetupError extends Error {}

// ---------------------------------------------------------------------------------------------------------------
// Gates 1 and 2: the API's own code, from packages/api/dist/.

let gates = null;

export async function loadGates() {
  if (gates !== null) return gates;
  const need = ["content-bundle.js", "content-rules.js", "content-text.js", "content-media-refs.js", "content-gates.js"];
  for (const f of need) if (!existsSync(join(API_DIST, f))) throw new SetupError(`${relative(ROOT, join(API_DIST, f))} is missing: run "npm run build" first`);
  // Before the import: a build older than its sources may also lack a module the new code imports.
  const stale = staleBuild();
  let bundle, rules, text, media, runner;
  try {
    [bundle, rules, text, media, runner] = await Promise.all(need.map((f) => import(pathToFileURL(join(API_DIST, f)).href)));
  } catch (e) {
    if (e?.code === "ERR_MODULE_NOT_FOUND") throw new SetupError(`packages/api/dist is incomplete (${e.message.split("\n")[0]}): run "npm run build"`);
    throw e;
  }
  gates = {
    ...bundle,
    ...rules,
    ...text,
    bundleMediaProblems: media.bundleMediaProblems,
    chapterMediaProblems: media.chapterMediaProblems,
    pictureFileBytes: media.pictureFileBytes,
    REPO_IMPORT_MAX_PICTURE_BYTES: media.REPO_IMPORT_MAX_PICTURE_BYTES,
    runGates: runner.runGates,
    stale,
  };
  return gates;
}

/**
 * A warning when a gate's source is newer than its build, so the checks would be the old ones: the content-*.ts
 * modules, src/content/ (the schemas module and the types), and the JSON Schemas that src/content/schemas.ts is
 * generated from (scripts/content-schemas.mjs).
 */
function staleBuild() {
  const src = join(ROOT, "packages", "api", "src");
  const newer = (from, built) => !existsSync(built) || statSync(from).mtimeMs > statSync(built).mtimeMs;
  const code = (dir) => (existsSync(join(src, dir)) ? readdirSync(join(src, dir)) : []).filter((f) => f.endsWith(".ts") && !f.endsWith(".test.ts")).map((f) => (dir === "" ? f : `${dir}/${f}`));
  const sources = [...code("").filter((f) => f.startsWith("content-")), ...code("content")];
  const stale = sources.filter((f) => newer(join(src, f), join(API_DIST, f.replace(/\.ts$/, ".js"))));
  const schemaDir = join(ROOT, "docs", "content", "schema");
  const schemas = (existsSync(schemaDir) ? readdirSync(schemaDir) : []).filter((f) => f.endsWith(".schema.json"));
  const generated = join(API_DIST, "content", "schemas.js");
  const staleSchemas = schemas.filter((f) => newer(join(schemaDir, f), generated) || newer(join(schemaDir, f), join(src, "content", "schemas.ts")));
  const out = [];
  if (stale.length > 0) out.push(`packages/api/dist is older than ${stale.join(", ")}: run "npm run build" so the gates are the current ones`);
  if (staleSchemas.length > 0) out.push(`the built schemas are older than docs/content/schema/${staleSchemas.join(", ")}: run "node scripts/content-schemas.mjs && npm run build"`);
  return out.length === 0 ? null : out.join("; ");
}

// ---------------------------------------------------------------------------------------------------------------
// Loading: a folder (with or without manifest.json), a single-file bundle, a ZIP, or one item file. In a folder, any
// string may be {"$file": "relative/path"}, read relative to the JSON file that holds it. A folder's other files are
// its assets, by their path below the folder, as readBundle() gives a ZIP's.

const inside = (path, root) => path === root || path.startsWith(root + sep);

// `sources` gets each $file as the upload's BundleItem.sources has it: the field it fills and the path as written (the
// language rule L13 warns when the name says the other language).
function resolveFiles(value, baseDir, root, problems, where, sources = []) {
  if (Array.isArray(value)) return value.map((v, i) => resolveFiles(v, baseDir, root, problems, `${where}[${i}]`, sources));
  if (value !== null && typeof value === "object") {
    const keys = Object.keys(value);
    if (keys.length === 1 && keys[0] === "$file" && typeof value.$file === "string") {
      const at = where || "(item)";
      sources.push({ at, file: value.$file });
      const target = resolve(baseDir, value.$file);
      if (!inside(target, root) || hiddenPath(relative(root, target))) {
        problems.push(`${at}: $file ${value.$file} is outside the bundle`);
        return "";
      }
      // A link (the file itself, or a folder on its way) could point anywhere on this machine: the text it reads
      // would go to the runner and into the report. A ZIP holds no links, so the upload never reads one.
      let real;
      try {
        real = realpathSync(target);
      } catch (e) {
        if (e.code !== "ENOENT" && e.code !== "ENOTDIR") throw e;
        problems.push(`${at}: $file ${value.$file} not found`);
        return "";
      }
      if (lstatSync(target).isSymbolicLink() || !inside(real, realpathSync(root))) {
        problems.push(`${at}: $file ${value.$file} is a symbolic link or leaves the bundle`);
        return "";
      }
      const text = readText(real);
      if (typeof text !== "string") {
        problems.push(text === NOT_UTF8 ? `${at}: ${value.$file} is not UTF-8 text` : `${at}: $file ${value.$file} ${text === null ? "is a folder" : "not found"}`);
        return "";
      }
      return text;
    }
    return Object.fromEntries(keys.map((k) => [k, resolveFiles(value[k], baseDir, root, problems, where === "" ? k : `${where}.${k}`, sources)]));
  }
  return value;
}

const NOT_UTF8 = Symbol("not UTF-8");

// Reads a file without checking for it first: a check and then a read races a change made in between. Decoded as
// the upload decodes (content-bundle.ts text()): strict UTF-8, a BOM dropped. undefined: no such file; null: a
// folder; NOT_UTF8: bytes that are not UTF-8 text.
function readText(path) {
  let bytes;
  try {
    bytes = readFileSync(path);
  } catch (e) {
    if (e.code === "ENOENT") return undefined;
    if (e.code === "EISDIR") return null;
    throw e;
  }
  return decodeText(bytes);
}

/** UTF-8 without a byte-order mark, or NOT_UTF8. */
function decodeText(bytes) {
  try {
    return new TextDecoder("utf-8", { fatal: true }).decode(bytes).replace(/^\uFEFF/, "");
  } catch {
    return NOT_UTF8;
  }
}

/** The same files the upload skips in a ZIP: anything under a dot-name or __MACOSX (and node_modules here). */
const hiddenPath = (path) => path.split(/[\\/]/).some((s) => s.startsWith(".") || s === "__MACOSX" || s === "node_modules");

function walk(dir, root, problems, unsafeNameChar, shownName) {
  const out = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    const rel = relative(root, full).split(sep).join("/");
    if (hiddenPath(entry.name)) continue;
    if (unsafeNameChar(entry.name) !== null) {
      problems.push(`${shownName(rel)}: the name has a control or text-direction character: rename it (the upload refuses the whole ZIP)`);
      continue;
    }
    if (entry.isSymbolicLink()) problems.push(`${rel}: a symbolic link: put the file itself in the folder (a ZIP holds no links, and a $file through one is refused)`);
    else if (entry.isDirectory()) out.push(...walk(full, root, problems, unsafeNameChar, shownName));
    else if (entry.isFile()) out.push(full);
  }
  return out;
}

export async function loadContent(paths) {
  const { readBundle, BundleRefused, BUNDLE_LIMITS, unsafeNameChar, shownName } = await loadGates();
  const items = [];
  const manifests = [];
  const problems = [];
  const notes = [];
  const parse = (file, text) => {
    const shown = relative(ROOT, file) || file;
    try {
      if (text === NOT_UTF8) throw new Error(`${shown} is not UTF-8 text`);
      return { data: JSON.parse(text) };
    } catch (e) {
      problems.push(`${shown}: not JSON (${e.message})`);
      return null;
    }
  };
  // A ZIP or a single-file bundle: read exactly as the upload reads it.
  const fromBundle = (p, full, bytes) => {
    let bundle;
    try {
      bundle = readBundle(bytes);
    } catch (e) {
      if (!(e instanceof BundleRefused)) throw e;
      problems.push(`${p}: ${e.message}`);
      return;
    }
    for (const q of bundle.problems) problems.push(`${p}: ${q.message}`);
    if (bundle.manifest !== null) manifests.push({ file: full, data: { schema: "parikshaa.content/bundle@1", manifest: bundle.manifest }, checked: true });
    for (const b of bundle.items) items.push({ item: b.item, file: `${full}#${b.file}`, path: b.file, assets: bundle.assets, problems: b.problems.map((q) => q.message), sources: b.sources ?? [] });
  };
  for (const p of paths) {
    const full = resolve(p);
    // One handle for a path given on the command line: whether it is a folder, and a file's bytes, come from what
    // was opened, not from a second look at the path.
    let fd;
    try {
      fd = openSync(full, "r");
    } catch {
      problems.push(`${p}: not found`);
      continue;
    }
    let isFolder = false;
    let bytes = null;
    try {
      isFolder = fstatSync(fd).isDirectory();
      if (!isFolder) bytes = new Uint8Array(readFileSync(fd));
    } finally {
      closeSync(fd);
    }
    if (isFolder) {
      const manifestPath = join(full, "manifest.json");
      const assets = new Map();
      // In the order the upload reads a ZIP: every path below the folder sorted as one list (so a-b/ comes before
      // a/, and a slug used twice is blamed on the same item offline and online).
      const files = walk(full, full, problems, unsafeNameChar, shownName)
        .map((file) => ({ file, rel: relative(full, file).split(sep).join("/") }))
        .sort((a, b) => (a.rel < b.rel ? -1 : a.rel > b.rel ? 1 : 0));
      // The upload's limits on a ZIP (BUNDLE_LIMITS), held to the folder as it would be zipped. A folder over them is
      // still checked: it goes in through the repo import (content-import-cli, which reads the folder itself) or in
      // parts, so this is a note, not an error.
      const asZip = "the console takes it in parts (one ZIP per chapter folder), or the repo import (docs/STAGING.md) takes the folder as it is";
      if (files.length > BUNDLE_LIMITS.entries) notes.push(`${p}: the folder has ${files.length} files; a ZIP may hold at most ${BUNDLE_LIMITS.entries}: ${asZip}`);
      const bytes = files.reduce((n, f) => n + statSync(f.file).size, 0);
      if (bytes > BUNDLE_LIMITS.inflatedBytes) notes.push(`${p}: the folder holds ${(bytes / MIB).toFixed(1)} MiB; a ZIP may hold at most ${(BUNDLE_LIMITS.inflatedBytes / MIB).toFixed(1)} MiB when unpacked: ${asZip}`);
      let count = 0;
      for (const { file, rel } of files) {
        if (!file.endsWith(".json")) {
          assets.set(rel, new Uint8Array(readFileSync(file)));
          continue;
        }
        const doc = parse(file, readText(file));
        if (doc === null) continue;
        if (file === manifestPath) {
          manifests.push({ file: manifestPath, data: doc.data });
          continue;
        }
        const data = doc.data;
        if (typeof data?.schema !== "string" || !data.schema.startsWith("parikshaa.content/") || data.schema.startsWith("parikshaa.content/bundle")) continue;
        count++;
        const local = [];
        const sources = [];
        const item = resolveFiles(data, dirname(file), full, local, "", sources);
        items.push({ item, file, path: rel, assets, problems: local, sources, folder: p });
      }
      if (count > BUNDLE_LIMITS.items) notes.push(`${p}: the folder has ${count} items; at most ${BUNDLE_LIMITS.items} go in one upload: ${asZip}`);
      continue;
    }
    if (bytes[0] === 0x50 && bytes[1] === 0x4b) {
      fromBundle(p, full, bytes);
      continue;
    }
    const doc = parse(full, decodeText(bytes));
    if (doc === null) continue;
    if (doc.data?.schema === "parikshaa.content/bundle@1") fromBundle(p, full, bytes);
    else {
      const local = [];
      const sources = [];
      items.push({ item: resolveFiles(doc.data, dirname(full), dirname(full), local, "", sources), file: full, path: basename(full), assets: new Map(), problems: local, sources });
    }
  }
  return { items, manifests, problems, notes };
}

// ---------------------------------------------------------------------------------------------------------------
// Variants: sets[0] is the default. Every string gets {{name}} replaced, for the declared names only.

export function expandVariants(item) {
  const v = item.variants;
  if (v === undefined) return [{ index: 0, values: null, item }];
  const names = new Set(v.params.map((p) => p.name));
  return v.sets.map((set, index) => {
    const sub = (x) =>
      typeof x === "string"
        ? x.replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, name) => (names.has(name) && name in set ? String(set[name]) : m))
        : Array.isArray(x)
          ? x.map(sub)
          : x !== null && typeof x === "object"
            ? Object.fromEntries(Object.entries(x).map(([k, val]) => [k, k === "variants" ? val : sub(val)]))
            : x;
    return { index, values: set, item: sub(item) };
  });
}

const norm = (s) => s.replace(/\r\n?/g, "\n").split("\n").map((l) => l.replace(/[ \t]+$/, "")).join("\n").replace(/\n+$/, "");
const sameOutput = (a, b, unordered) => (unordered ? norm(a).split("\n").sort().join("\n") === norm(b).split("\n").sort().join("\n") : norm(a) === norm(b));
const lastLine = (s) => String(s ?? "").trim().split("\n").pop();

// ---------------------------------------------------------------------------------------------------------------
// The runner, over one of three transports: a runner already up (--runner-url), the runner image in Docker (the
// default), or one started on this machine without a sandbox (--unsafe-local).

const freePort = () =>
  new Promise((ok, fail) => {
    const s = createServer();
    s.once("error", fail);
    s.listen(0, "127.0.0.1", () => {
      const { port } = s.address();
      s.close(() => ok(port));
    });
  });

export class Runner {
  /**
   * @param send   posts one /run body, resolves to { status, text } (the HTTP status and the response body)
   * @param stop   ends the runner, if this process started it
   * @param where  what the code runs in, for the report's first line
   */
  constructor(send, stop = () => undefined, where = "on a runner") {
    this.send = send;
    this.stop = stop;
    this.where = where;
    this.active = 0;
    this.queue = [];
    this.limit = 4;
  }

  /** A runner that is already up. */
  static http(url, token = process.env.RUNNER_TOKEN ?? "") {
    const base = url.replace(/\/$/, "");
    return new Runner(
      async (body) => {
        const res = await fetch(`${base}/run`, { method: "POST", headers: { "content-type": "application/json", authorization: `Bearer ${token}` }, body: JSON.stringify(body) });
        return { status: res.status, text: await res.text() };
      },
      () => undefined,
      `on the runner at ${base}`,
    );
  }

  /** --unsafe-local: packages/runner/dist/main.js on this machine, with RUNNER_ISOLATION=unsafe-none. */
  static async local(main = RUNNER_MAIN) {
    if (!existsSync(main)) throw new SetupError(`${relative(ROOT, main)} is missing: run "npm run build"${main === WEBJUDGE_MAIN ? ' and "npx tsc -b packages/webjudge"' : ""} first`);
    const token = randomBytes(24).toString("hex");
    const port = await freePort();
    const workdir = mkdtempSync(join(tmpdir(), "content-runner-"));
    const child = spawn(process.execPath, [main], {
      env: { ...process.env, RUNNER_ISOLATION: "unsafe-none", RUNNER_TOKEN: token, PORT: String(port), RUNNER_WORKDIR: workdir, RUNNER_FIRST_UID: String(100_000 + port * 64) },
      stdio: ["ignore", "pipe", "pipe"],
    });
    let log = "";
    child.stdout.on("data", (d) => (log += d));
    child.stderr.on("data", (d) => (log += d));
    const url = `http://127.0.0.1:${port}`;
    const stop = () => {
      child.kill();
      rmSync(workdir, { recursive: true, force: true });
    };
    for (let i = 0; i < 150; i++) {
      if (child.exitCode !== null) throw new SetupError(`the runner stopped: ${log}`);
      try {
        if ((await fetch(`${url}/health`)).ok) {
          const runner = Runner.http(url, token);
          return new Runner(runner.send, stop, "on this machine, without a sandbox (--unsafe-local)");
        }
      } catch {
        /* not up yet */
      }
      await new Promise((r) => setTimeout(r, 100));
    }
    stop();
    throw new SetupError(`the runner did not start: ${log}`);
  }

  async #slot(fn) {
    if (this.active >= this.limit) await new Promise((r) => this.queue.push(r));
    this.active++;
    try {
      return await fn();
    } finally {
      this.active--;
      this.queue.shift()?.();
    }
  }

  async #post(body) {
    for (let attempt = 0; ; attempt++) {
      const res = await this.send(body);
      if (res.status === 503 && attempt < 20) {
        await new Promise((r) => setTimeout(r, 500));
        continue;
      }
      if (res.status < 200 || res.status >= 300) throw new Error(`runner answered ${res.status}: ${res.text.slice(0, 500)}`);
      return JSON.parse(res.text);
    }
  }

  /** Runs every test, in batches the runner takes (100 tests, about 40 MB). */
  async run({ language, source, tests, timeMs = 2000, memoryMb = 256, checker, fullOutput = false }) {
    const batches = [];
    let batch = [];
    let size = 0;
    for (const t of tests) {
      const bytes = t.input.length + t.expected.length;
      if (batch.length > 0 && (batch.length >= 100 || size + bytes > 40 * MIB)) {
        batches.push(batch);
        batch = [];
        size = 0;
      }
      batch.push({ id: t.id, input: t.input, expected: t.expected });
      size += bytes;
    }
    if (batch.length > 0 || tests.length === 0) batches.push(batch);
    const results = [];
    for (const b of batches) {
      const body = { language, source, tests: b, limits: { timeMs: Math.min(10_000, Math.max(100, Math.round(timeMs))), memoryMb: Math.min(1024, Math.max(32, memoryMb)) } };
      if (checker !== undefined && checker.kind !== "exact") body.checker = checker;
      if (fullOutput) body.fullOutput = true;
      let r = await this.#slot(() => this.#post(body));
      // "unshare: sigprocmask unblock failed" says the program was killed from outside it (out of memory on a loaded
      // machine): nothing about the content, so the batch is run again (at most 3 more times).
      for (let retry = 0; retry < 3 && sandboxFailed(r); retry++) {
        await new Promise((ok) => setTimeout(ok, 500 * (retry + 1)));
        r = await this.#slot(() => this.#post(body));
      }
      if (!r.compiled) return { compiled: false, compileOutput: r.compileOutput, tests: [] };
      results.push(...r.tests);
    }
    return { compiled: true, tests: results };
  }

  /**
   * Runs a producing program (a generator, an input validator, the reference that makes the expected outputs, an
   * answer solver) once per input and returns each run's whole standard output (RunRequest.fullOutput). ok: it exited
   * 0, whatever it printed.
   */
  async produce({ language, source, inputs, timeMs = 10_000, memoryMb = 512 }) {
    const tests = inputs.map((input, i) => ({ id: `p${i + 1}`, input, expected: "" }));
    const r = await this.run({ language, source, tests, timeMs, memoryMb, fullOutput: true });
    if (!r.compiled) return inputs.map(() => ({ ok: false, stdout: "", stderr: String(r.compileOutput) }));
    return r.tests.map((t) => ({ ok: t.status === "passed" || t.status === "wrong_answer", stdout: t.stdout, stderr: t.stderr || (verdict[t.status] ?? t.status), status: t.status }));
  }
}

// --- the default sandbox: the runner image in Docker ----------------------------------------------------------

/**
 * Runs inside the runner's container (`docker exec -i … node -e RELAY`) and carries /run requests from this process
 * to the runner on the container's own loopback, one JSON line each way. The container has no network at all
 * (`--network none`), so there is no port to publish and nothing the bundle's code could reach.
 */
export const RELAY = `
const base = "http://127.0.0.1:" + (process.env.PORT || "4000");
const auth = "Bearer " + process.env.RUNNER_TOKEN;
const out = (o) => process.stdout.write(JSON.stringify(o) + "\\n");
let inFlight = 0, ended = false;
const done = () => { if (ended && inFlight === 0) process.exit(0); };
(async () => {
  for (let i = 0; i < 600; i++) {
    try { if ((await fetch(base + "/health")).ok) return out({ ready: true }); } catch {}
    await new Promise((r) => setTimeout(r, 100));
  }
  out({ ready: false });
  process.exit(1);
})();
async function handle(line) {
  const { id, body } = JSON.parse(line);
  inFlight++;
  try {
    const res = await fetch(base + "/run", { method: "POST", headers: { "content-type": "application/json", authorization: auth }, body: JSON.stringify(body) });
    out({ id, status: res.status, text: await res.text() });
  } catch (e) {
    out({ id, status: 0, text: String(e && e.message || e) });
  } finally {
    inFlight--;
    done();
  }
}
let buf = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (d) => {
  buf += d;
  for (let n = buf.indexOf("\\n"); n >= 0; n = buf.indexOf("\\n")) {
    const line = buf.slice(0, n);
    buf = buf.slice(n + 1);
    if (line.trim() !== "") handle(line);
  }
});
process.stdin.on("end", () => { ended = true; done(); });
`;

/** The runner's sources: a change to them means a new image tag, so a stale image is never used. */
function runnerImageTag() {
  const hash = createHash("sha256");
  const files = [join(ROOT, "Dockerfile.runner"), join(ROOT, "packages", "runner", "package.json")];
  const src = join(ROOT, "packages", "runner", "src");
  for (const f of readdirSync(src).sort()) if (f.endsWith(".ts") && !f.endsWith(".test.ts")) files.push(join(src, f));
  for (const f of files) hash.update(`${relative(ROOT, f)}\n`).update(readFileSync(f));
  return `parikshaa-runner:${hash.digest("hex").slice(0, 12)}`;
}

const docker = (args, options = {}) => spawnSync("docker", args, { encoding: "utf8", timeout: 60_000, ...options });

/** Whether Docker can run the runner image here, and with which runtime; why not, when it cannot. */
export function dockerSandbox() {
  const version = docker(["version", "--format", "{{.Server.Version}}"], { timeout: 20_000 });
  if (version.error?.code === "ENOENT") return { ok: false, why: "Docker is not installed (no docker command)" };
  if (version.error !== undefined || version.status !== 0) return { ok: false, why: `Docker is not running (${lastLine(version.stderr || version.error?.message) || "docker version failed"})` };
  const info = docker(["info", "--format", "{{json .Runtimes}}"], { timeout: 20_000 });
  let runtimes = [];
  try {
    runtimes = Object.keys(JSON.parse(info.stdout) ?? {});
  } catch {
    /* an older Docker: runc only */
  }
  return { ok: true, gvisor: runtimes.includes("runsc") };
}

/**
 * Starts the runner image and a relay into it. Under gVisor (runsc) the container is set up as production runs it
 * (docker-compose.yml's runner, RUNNER_ISOLATION=gvisor); without it, the container itself is the sandbox: an
 * unprivileged user, every capability dropped, no new privileges, RUNNER_ISOLATION=unsafe-none inside. Either way it
 * has no network, a read-only filesystem but for a /tmp in memory, and limits on memory and processes.
 */
async function dockerRunner(sandbox, image, log) {
  const tag = image ?? runnerImageTag();
  if (docker(["image", "inspect", tag], { stdio: "ignore" }).status !== 0) {
    if (image !== undefined) throw new SetupError(`There is no Docker image ${tag}: build it (docker build -f Dockerfile.runner -t ${tag} .) or leave out --runner-image`);
    log(`building the runner image ${tag} from Dockerfile.runner (the first time takes a few minutes)`);
    const built = spawnSync("docker", ["build", "-f", join(ROOT, "Dockerfile.runner"), "-t", tag, ROOT], { stdio: ["ignore", 2, 2], timeout: 30 * 60_000 });
    if (built.status !== 0) throw new SetupError(`docker build of the runner image failed (exit ${built.status ?? built.error?.message}): see above`);
  }
  const name = `parikshaa-content-${randomBytes(6).toString("hex")}`;
  const token = randomBytes(24).toString("hex");
  // Not --rm: a runner that exits at start (its sandbox self-test failed) must leave its log for fail() to show. The
  // container is removed by stop(), and on exit, Ctrl-C or SIGTERM.
  const args = ["run", "-d", "--name", name, "--network", "none", "--read-only", "--tmpfs", "/tmp:rw,exec,nosuid,nodev,size=1g,mode=1777", "--memory", "4g", "--memory-swap", "4g", "--pids-limit", "1024", "--cpus", String(Math.min(4, cpus().length)), "-e", "RUNNER_TOKEN", "-e", "PORT=4000"];
  // Under gVisor, CAP_SYS_ADMIN as production has it (docker-compose.yml): gVisor's own, for the per-run namespaces;
  // candidate code never holds it, and each run's own seccomp filter refuses the calls it opens in Docker's profile
  // (packages/runner/src/execute.ts). Never in the runc branch below, where it would be the host's.
  if (sandbox.gvisor) args.push("--runtime", "runsc", "--cap-add", "SYS_ADMIN", "-e", "RUNNER_ISOLATION=gvisor");
  else args.push("--user", "65534:65534", "--cap-drop", "ALL", "--security-opt", "no-new-privileges", "-e", "RUNNER_ISOLATION=unsafe-none");
  args.push(tag);
  // The token goes by name (-e RUNNER_TOKEN), from this environment: not on a command line others can list.
  const env = { ...process.env, RUNNER_TOKEN: token };
  const started = docker(args, { env });
  if (started.status !== 0) {
    // A container that was made but could not start stays, without --rm.
    docker(["rm", "-f", name], { stdio: "ignore", timeout: 30_000 });
    throw new SetupError(`docker run of the runner image failed: ${lastLine(started.stderr) || started.error?.message}`);
  }
  const remove = () => docker(["rm", "-f", name], { stdio: "ignore", timeout: 30_000 });
  // The container goes when this process does, also on Ctrl-C.
  const interrupted = () => {
    remove();
    process.exit(130);
  };
  process.once("exit", remove);
  process.once("SIGINT", interrupted);
  process.once("SIGTERM", interrupted);
  const relay = spawn("docker", ["exec", "-i", name, "node", "-e", RELAY], { stdio: ["pipe", "pipe", "pipe"], env });
  const waiting = new Map();
  let next = 1;
  let stderr = "";
  let buf = "";
  let failed = null;
  let markReady;
  const ready = new Promise((ok, fail) => (markReady = { ok, fail }));
  const fail = (why) => {
    if (failed !== null) return;
    const logs = docker(["logs", name], { timeout: 10_000 });
    failed = new SetupError(`the runner container stopped: ${why}${stderr.trim() ? `\n${stderr.trim()}` : ""}${(logs.stdout + logs.stderr).trim() ? `\ncontainer log:\n${(logs.stdout + logs.stderr).trim()}` : ""}`);
    markReady.fail(failed);
    for (const w of waiting.values()) w.fail(failed);
    waiting.clear();
  };
  relay.stderr.on("data", (d) => (stderr += d));
  relay.on("error", (e) => fail(e.message));
  relay.on("exit", (code) => fail(`relay exited with ${code}`));
  relay.stdout.setEncoding("utf8");
  relay.stdout.on("data", (d) => {
    buf += d;
    for (let n = buf.indexOf("\n"); n >= 0; n = buf.indexOf("\n")) {
      const line = buf.slice(0, n);
      buf = buf.slice(n + 1);
      let msg;
      try {
        msg = JSON.parse(line);
      } catch {
        continue; // not the relay's: Docker's own words, already in its stderr if they matter
      }
      if (msg.ready === true) markReady.ok();
      else if (msg.ready === false) fail("the runner did not answer its health check");
      else {
        waiting.get(msg.id)?.ok({ status: msg.status, text: msg.text });
        waiting.delete(msg.id);
      }
    }
  });
  const stop = () => {
    relay.removeAllListeners("exit");
    relay.stdin.end();
    relay.kill();
    remove();
    process.removeListener("exit", remove);
    process.removeListener("SIGINT", interrupted);
    process.removeListener("SIGTERM", interrupted);
  };
  try {
    await ready;
  } catch (e) {
    stop();
    throw e;
  }
  const send = (body) =>
    new Promise((ok, reject) => {
      if (failed !== null) return reject(failed);
      const id = next++;
      waiting.set(id, { ok, fail: reject });
      relay.stdin.write(`${JSON.stringify({ id, body })}\n`);
    });
  return new Runner(send, stop, `in the runner image ${tag} in Docker, ${sandbox.gvisor ? "under gVisor" : "without gVisor (unprivileged, no capabilities)"}, with no network`);
}

/** How many items have code to run, and the runner to run it on: the sandbox unless --unsafe-local or --runner-url. */
async function startRunner(options, count, log) {
  if (options.runnerUrl !== undefined) return Runner.http(options.runnerUrl);
  if (options.unsafeLocal) {
    log("WARNING: --unsafe-local: the bundle's code runs on this machine without a sandbox, with your files and your network. Use it only in a disposable container, on your own bundle.");
    return Runner.local();
  }
  const sandbox = dockerSandbox();
  if (!sandbox.ok) {
    throw new SetupError(
      [
        `${count} item${count === 1 ? " has" : "s have"} code to run (solutions, generators, solvers, lesson examples), and there is no sandbox to run it in: ${sandbox.why}.`,
        "  Start Docker: the runner image (Dockerfile.runner) is built on first use and runs the code with no network; or",
        "  --runner-url URL: a runner that is already up (its token in RUNNER_TOKEN); or",
        "  --unsafe-local: run it on this machine without a sandbox, only in a disposable container, on your own bundle.",
        "--no-run checks the schemas and rules without running anything.",
      ].join("\n"),
    );
  }
  return dockerRunner(sandbox, options.runnerImage, log);
}

const SANDBOX_FAILURE = /^unshare: /m;
const sandboxFailed = (r) => (r.compiled ? r.tests.some((t) => t.status === "runtime_error" && SANDBOX_FAILURE.test(t.stderr ?? "")) : SANDBOX_FAILURE.test(String(r.compileOutput)));
const verdict = { passed: "OK", wrong_answer: "WA", time_limit: "TLE", memory_limit: "MLE", runtime_error: "RE", output_limit: "OLE", checker_error: "CHECKER" };
const summarise = (r) => {
  if (!r.compiled) return `does not compile: ${String(r.compileOutput).split("\n").slice(0, 4).join(" | ")}`;
  const bad = r.tests.filter((t) => t.status !== "passed");
  const shown = bad.slice(0, 4).map((t) => `${t.id} ${verdict[t.status] ?? t.status}${t.stderr ? ` (${t.stderr.trim().split("\n").pop().slice(0, 120)})` : ""}`);
  return `${r.tests.length - bad.length}/${r.tests.length} passed; ${shown.join(", ")}${bad.length > 4 ? ", ..." : ""}`;
};
const allPassed = (r) => r.compiled && r.tests.every((t) => t.status === "passed");
const runChecker = (c) => (c === undefined ? undefined : c.kind === "custom" ? { kind: "custom", source: c.source } : c);

/** An answer or estimate solver (one short line of output): on the runner, or with --unsafe-local the local python3. */
async function solve(runner, options, source, stdin) {
  if (!options.unsafeLocal) return (await runner.produce({ language: "python", source, inputs: [stdin] }))[0];
  const r = spawnSync("python3", ["-I", "-B", "-c", source], { input: stdin, encoding: "utf8", maxBuffer: 64 * MIB, timeout: 60_000, env: { PATH: process.env.PATH ?? "/usr/bin:/bin", LANG: "C.UTF-8" } });
  if (r.error !== undefined) return { ok: false, stdout: "", stderr: String(r.error.message) };
  return { ok: r.status === 0, stdout: r.stdout, stderr: r.stderr, status: r.status };
}

// ---------------------------------------------------------------------------------------------------------------
// Joining a project's files into the runner's one source (CONTENT-FORMAT.md section 8).

export function bundleFiles(language, files, overrides, order) {
  const byPath = new Map(files.map((f) => [f.path, f.content]));
  for (const f of overrides ?? []) byPath.set(f.path, f.content);
  const entry = order[order.length - 1];
  const modules = order.slice(0, -1);
  const name = (p) => basename(p).replace(/\.[a-z]+$/, "");
  if (language === "python") {
    const src = Object.fromEntries(modules.map((p) => [name(p), byPath.get(p)]));
    return [
      "import sys as _sys, importlib.abc as _abc, importlib.util as _util",
      `_SOURCES = ${JSON.stringify(src)}`,
      "class _Bundled(_abc.MetaPathFinder, _abc.Loader):",
      "    def find_spec(self, fullname, path, target=None):",
      "        return _util.spec_from_loader(fullname, self) if fullname in _SOURCES else None",
      "    def create_module(self, spec):",
      "        return None",
      "    def exec_module(self, module):",
      "        exec(compile(_SOURCES[module.__name__], module.__name__ + '.py', 'exec'), module.__dict__)",
      "_sys.meta_path.insert(0, _Bundled())",
      byPath.get(entry),
    ].join("\n");
  }
  if (language === "javascript") {
    const mods = modules.map((p) => `${JSON.stringify(name(p))}: function (module, exports, require) {\n${byPath.get(p)}\n}`).join(",\n");
    return [
      `const __sources = {\n${mods}\n};`,
      "const __cache = {};",
      "const __nodeRequire = require;",
      "function __require(p) {",
      "  if (!p.startsWith('./')) return __nodeRequire(p);",
      "  const key = p.slice(2).replace(/\\.js$/, '');",
      "  if (!(key in __sources)) throw new Error('Cannot find module ' + p);",
      "  if (!(key in __cache)) { const module = { exports: {} }; __cache[key] = module; __sources[key](module, module.exports, __require); }",
      "  return __cache[key].exports;",
      "}",
      `(function (require) {\n${byPath.get(entry)}\n})(__require);`,
    ].join("\n");
  }
  if (language === "java") {
    const imports = new Set();
    const bodies = order.map((p) =>
      byPath
        .get(p)
        .split("\n")
        .filter((l) => {
          const m = /^\s*import\s+[\w.*]+\s*;\s*$/.exec(l);
          if (m) imports.add(l.trim());
          return !m;
        })
        .join("\n"),
    );
    return [...imports, "", ...bodies].join("\n");
  }
  const local = new Set(order.map((p) => basename(p)));
  return order
    .map((p) =>
      byPath
        .get(p)
        .split("\n")
        .filter((l) => {
          const inc = /^\s*#\s*include\s*"([^"]+)"/.exec(l);
          return !(inc && local.has(basename(inc[1]))) && !/^\s*#\s*pragma\s+once/.test(l);
        })
        .join("\n"),
    )
    .join("\n");
}

// ---------------------------------------------------------------------------------------------------------------
// Running gates.

async function buildDsaTests(item, setIndex, runner, errors) {
  const gens = new Map((item.generators ?? []).map((g) => [g.name, g]));
  const tests = [];
  const wanted = new Map(); // generator name -> the tests it makes, in order
  // As content-gates.ts numbers them: a group in parts goes on counting, so an id is unique in the problem.
  const numbered = new Map();
  const nextId = (group) => {
    numbered.set(group, (numbered.get(group) ?? 0) + 1);
    return `${group}-${numbered.get(group)}`;
  };
  for (const g of item.test_plan) {
    const brute = g.brute ?? ["samples", "minimal", "edge", "random_small", "output_edge"].includes(g.group);
    for (const t of g.tests ?? []) tests.push({ id: nextId(g.group), group: g.group, hidden: g.hidden, brute, input: t.input, given: t.expected, explanation: t.explanation });
    if (g.gen !== undefined && gens.has(g.gen)) {
      for (const args of g.args ?? []) {
        const t = { id: nextId(g.group), group: g.group, hidden: g.hidden, brute, input: null, args };
        tests.push(t);
        if (!wanted.has(g.gen)) wanted.set(g.gen, []);
        wanted.get(g.gen).push(t);
      }
    }
  }
  // Generators: one run each on the runner, one test per argument line, whole output kept.
  await Promise.all(
    [...wanted].map(async ([name, list]) => {
      const outs = await runner.produce({ language: "python", source: gens.get(name).src, inputs: list.map((t) => t.args.join(" ") + "\n") });
      list.forEach((t, i) => {
        if (outs[i].ok) t.input = outs[i].stdout;
        else errors.push(`generator ${name} ${t.args.join(" ")}: failed: ${lastLine(outs[i].stderr)}`);
      });
    }),
  );
  if (errors.length > 0) return tests;
  for (const t of tests) if (Buffer.byteLength(t.input) > MIB) errors.push(overRunnerLimit(`test ${t.id}`, Buffer.byteLength(t.input)));
  if (errors.length > 0) return tests;
  const inputs = tests.map((t) => t.input);
  if (item.validator !== undefined) {
    const checked = await runner.produce({ language: "python", source: item.validator.src, inputs });
    checked.forEach((v, i) => {
      if (!v.ok) errors.push(`test ${tests[i].id} breaks the constraints (validator): ${lastLine(v.stderr)}`);
    });
  }
  const reference = item.solutions.find((s) => s.role === "reference" && s.lang === "python");
  const made = await runner.produce({ language: "python", source: reference.src, inputs, memoryMb: item.limits.memory_mb });
  made.forEach((out, i) => {
    const t = tests[i];
    if (!out.ok) {
      errors.push(`Python reference fails on ${t.id}: ${lastLine(out.stderr)}`);
      t.expected = "";
      return;
    }
    t.expected = out.stdout;
    if (Buffer.byteLength(out.stdout) > MIB) errors.push(overRunnerLimit(`test ${t.id}'s expected output`, Buffer.byteLength(out.stdout)));
    if (setIndex === 0 && t.given !== undefined && !sameOutput(t.given, t.expected, item.checker?.kind === "unordered")) errors.push(`test ${t.id}: the given expected output differs from the reference's`);
  });
  return tests;
}

function wrongMatches(expect, r) {
  if (!r.compiled) return expect === "FAIL" || expect === "RE";
  const statuses = new Set(r.tests.map((t) => t.status));
  return { WA: statuses.has("wrong_answer"), TLE: statuses.has("time_limit"), RE: statuses.has("runtime_error"), MLE: statuses.has("memory_limit") || statuses.has("runtime_error"), FAIL: [...statuses].some((s) => s !== "passed") }[expect];
}

function mutants(src) {
  const ops = [
    [/<=/g, "<"], [/>=/g, ">"], [/(?<![<>=!])<(?![<=])/g, "<="], [/(?<![<>=!-])>(?![>=])/g, ">="], [/==/g, "!="], [/!=/g, "=="],
    [/\+ 1\b/g, "+ 2"], [/- 1\b/g, "- 2"], [/\band\b/g, "or"], [/\bor\b/g, "and"], [/\bmin\(/g, "max("], [/\bmax\(/g, "min("], [/\+=/g, "-="],
  ];
  const lines = src.split("\n");
  const out = [];
  lines.forEach((line, i) => {
    const code = line.replace(/#.*$/, "");
    if (/^\s*(?:import|from)\s/.test(code) || /sys\.stdin|input\(|print\(/.test(code) || code.trim() === "") return;
    for (const [re, rep] of ops) {
      for (const m of code.matchAll(re)) {
        const changed = line.slice(0, m.index) + rep + line.slice(m.index + m[0].length);
        out.push({ line: i + 1, src: [...lines.slice(0, i), changed, ...lines.slice(i + 1)].join("\n") });
      }
    }
  });
  if (out.length <= 60) return out;
  const step = out.length / 60;
  return Array.from({ length: 60 }, (_, k) => out[Math.floor(k * step)]);
}

/**
 * Gate 12 `visual` (F2 §3.4, plan P04), offline: runs once a DSA item's tests are built (gate 4a) and before any
 * solution is judged, with the runner the rest uses. Nothing to check yet: P04 runs the trace harness here for each
 * `trace@1` visual and checks steps 2-4 (no errors, the same output as the reference, the same doc twice).
 */
export async function visualGate(_context) {
  // { item, set, tests, runner, report, tag }
}

/**
 * The time-limit rule (plan P35g), previewed: a reference's slowest test against its language's limit. C and C++
 * references may take at most a quarter of it, the others half, so a slower wrong approach still runs out of time.
 */
const TL_SHARE = { c: 0.25, cpp: 0.25 };
const tlShare = (lang) => TL_SHARE[lang] ?? 0.5;
/** One Submit's budget on the runner (packages/api/src/practice.ts, SUBMIT_WALL_MS): a test starts only while its whole limit still fits. */
const SUBMIT_BUDGET_MS = 60_000;
/** The most of it a reference may need here, its last test's limit included, so a slower server still judges a right program to the end. */
const BUDGET_SHARE = 0.6;

async function runDsa(item, runner, report, options) {
  const times = new Map();
  for (const { index, item: it } of expandVariants(item)) {
    const tag = item.variants === undefined ? "" : ` [set ${index}]`;
    const errors = [];
    const tests = await buildDsaTests(it, index, runner, errors);
    report.errors.push(...errors.map((e) => e + tag));
    if (errors.length > 0) continue;
    if (!options.references) await (options.visualGate ?? visualGate)({ item: it, set: index, tests, runner, report, tag });
    const judge = (t) => ({ id: t.id, input: t.input, expected: t.expected });
    const timeOf = (lang) => it.limits.time_ms[lang] ?? 2000;
    const jobs = it.solutions.filter((s) => !options.references || s.role === "reference").map(async (s) => {
      const subset = s.role === "brute" ? tests.filter((t) => t.brute) : tests;
      const r = await runner.run({ language: s.lang, source: s.src, tests: subset.map(judge), timeMs: s.role === "brute" ? Math.max(timeOf(s.lang), 5000) : timeOf(s.lang), memoryMb: it.limits.memory_mb, checker: runChecker(it.checker) });
      if (s.role === "wrong") {
        if (allPassed(r)) report.errors.push(`wrong solution (${s.lang}, ${s.why}) passes every test: the tests are too weak${tag}`);
        else if (!wrongMatches(s.expect, r)) report.errors.push(`wrong solution (${s.lang}, ${s.why}) fails, but not with ${s.expect}: ${summarise(r)}${tag}`);
        else report.stats.wrongCaught = (report.stats.wrongCaught ?? 0) + 1;
      } else if (!allPassed(r)) report.errors.push(`${s.role} (${s.lang}) does not pass: ${summarise(r)}${tag}`);
      else if (s.role === "reference") {
        const slowest = Math.max(0, ...r.tests.map((t) => t.timeMs));
        report.stats.refsPassed = (report.stats.refsPassed ?? 0) + 1;
        const seen = times.get(s.lang);
        const totalMs = Math.round(r.tests.reduce((sum, t) => sum + t.timeMs, 0));
        times.set(s.lang, { lang: s.lang, slowestMs: Math.max(slowest, seen?.slowestMs ?? 0), totalMs: Math.max(totalMs, seen?.totalMs ?? 0), limitMs: timeOf(s.lang) });
        if (totalMs + timeOf(s.lang) > SUBMIT_BUDGET_MS * BUDGET_SHARE) report.warnings.push(`reference (${s.lang}) takes ${(totalMs / 1000).toFixed(1)} s over its ${r.tests.length} tests and the last one needs ${timeOf(s.lang) / 1000} s free: over ${BUDGET_SHARE * 100}% of a submission's ${SUBMIT_BUDGET_MS / 1000} s${tag}`);
        if (slowest > timeOf(s.lang) * tlShare(s.lang)) report.warnings.push(`reference (${s.lang}) slowest test ${slowest} ms is over ${tlShare(s.lang) * 100}% of its time limit${tag}`);
      }
    });
    const starterJobs = Object.entries(options.references ? {} : it.starters).map(async ([lang, src]) => {
      const sample = tests.filter((t) => t.group === "samples" || t.group === "minimal");
      const r = await runner.run({ language: lang, source: src, tests: sample.map(judge), timeMs: timeOf(lang), memoryMb: it.limits.memory_mb, checker: runChecker(it.checker) });
      if (!r.compiled) report.errors.push(`starter (${lang}) does not compile: ${summarise(r)}${tag}`);
      else if (allPassed(r)) report.errors.push(`starter (${lang}) already passes the samples${tag}`);
      // Python has no compile step: a starter that cannot be read at all fails like one that is not finished yet.
      else if (r.tests.some((t) => /^(Syntax|Indentation|Tab)Error\b/m.test(t.stderr ?? ""))) report.errors.push(`starter (${lang}) is no valid program: ${summarise(r)}${tag}`);
    });
    await Promise.all([...jobs, ...starterJobs]);
    report.stats.tests = tests.length;
    if (options.mutate && index === 0) {
      const ref = it.solutions.find((s) => s.role === "reference" && s.lang === "python");
      let killed = 0;
      const ms = mutants(ref.src);
      const survivors = [];
      await Promise.all(
        ms.map(async (m) => {
          const r = await runner.run({ language: "python", source: m.src, tests: tests.map(judge), timeMs: timeOf("python"), memoryMb: it.limits.memory_mb, checker: runChecker(it.checker) });
          if (allPassed(r)) survivors.push(m.line);
          else killed++;
        }),
      );
      report.stats.mutation = `${killed}/${ms.length}`;
      if (ms.length > 0 && killed / ms.length < 0.95) report.warnings.push(`mutation: ${killed}/${ms.length} killed (goal 95%); survivors on lines ${[...new Set(survivors)].sort((a, b) => a - b).join(", ")}: check each is an equivalent mutant`);
    }
  }
  // Each reference's slowest test, per language, against its limit (the largest over the variant sets).
  report.times = [...times.values()].sort((a, b) => a.lang.localeCompare(b.lang)).map((t) => ({ ...t, share: t.limitMs > 0 ? t.slowestMs / t.limitMs : 0, within: t.slowestMs <= t.limitMs * tlShare(t.lang), allowed: tlShare(t.lang) }));
}

async function runSql(item, runner, report) {
  for (const { index, item: it } of expandVariants(item)) {
    const tag = item.variants === undefined ? "" : ` [set ${index}]`;
    const unordered = !it.order_matters;
    // Datasets made by a generator: run on the runner, whole output kept.
    const made = new Map();
    await Promise.all(
      it.datasets
        .filter((d) => d.gen !== undefined)
        .map(async (d) => {
          const [g] = await runner.produce({ language: "python", source: d.gen.src, inputs: [(d.gen.args ?? "") + "\n"] });
          if (g.ok) made.set(d.id, g.stdout);
          else report.errors.push(`dataset ${d.id}: generator failed: ${lastLine(g.stderr)}${tag}`);
        }),
    );
    const ready = it.datasets.filter((d) => d.gen === undefined || made.has(d.id));
    const inputs = ready.map((d) => `${it.schema_sql.trim()}\n${d.gen === undefined ? d.rows_sql : made.get(d.id)}`);
    const rows = await runner.produce({ language: "sql", source: it.reference, inputs, timeMs: 5000 });
    const tests = [];
    ready.forEach((d, i) => {
      const input = inputs[i];
      const out = rows[i];
      if (Buffer.byteLength(input) > MIB) report.errors.push(`${overRunnerLimit(`test ${d.id}`, Buffer.byteLength(input))}${tag}`);
      if (!out.ok) {
        report.errors.push(`reference fails on dataset ${d.id}: ${lastLine(out.stderr)}${tag}`);
        return;
      }
      if (Buffer.byteLength(out.stdout) > MIB) report.errors.push(`${overRunnerLimit(`test ${d.id}'s expected output`, Buffer.byteLength(out.stdout))}${tag}`);
      if (index === 0 && d.expected !== undefined && !sameOutput(d.expected, out.stdout, unordered)) report.errors.push(`dataset ${d.id}: the given expected rows differ from the reference's${tag}`);
      if (d.purpose === "empty" && norm(out.stdout) !== "" && !/COUNT|SUM|TOTAL|COALESCE/i.test(it.reference)) report.warnings.push(`dataset ${d.id} (empty) gives rows${tag}`);
      tests.push({ id: d.id, input, expected: out.stdout });
    });
    if (tests.length !== it.datasets.length) continue;
    const distinct = new Set(tests.map((t) => norm(t.expected)));
    if (distinct.size < Math.min(3, tests.length)) report.warnings.push(`only ${distinct.size} different expected outputs across datasets${tag}`);
    const checker = unordered ? { kind: "unordered" } : undefined;
    const right = [it.reference, ...(it.alternatives ?? [])];
    await Promise.all([
      ...right.map(async (q, i) => {
        const r = await runner.run({ language: "sql", source: q, tests, timeMs: 5000, checker });
        if (!allPassed(r)) report.errors.push(`${i === 0 ? "reference" : `alternative ${i}`} does not pass: ${summarise(r)}${tag}`);
        else report.stats.refsPassed = (report.stats.refsPassed ?? 0) + 1;
      }),
      ...it.wrong.map(async (w) => {
        const r = await runner.run({ language: "sql", source: w.src, tests, timeMs: 5000, checker });
        if (allPassed(r)) report.errors.push(`wrong query (${w.why}) passes every dataset: add a dataset that catches it${tag}`);
        else report.stats.wrongCaught = (report.stats.wrongCaught ?? 0) + 1;
      }),
    ]);
    const starter = await runner.run({ language: "sql", source: it.starter.trim() === "" ? "SELECT 1;" : it.starter, tests: tests.slice(0, 2), timeMs: 5000, checker });
    if (allPassed(starter)) report.errors.push(`starter already passes${tag}`);
    report.stats.tests = tests.length;
  }
}

async function runMcq(item, runner, report, options) {
  if (item.solver === undefined) return;
  for (const { index, values, item: it } of expandVariants(item)) {
    const tag = item.variants === undefined ? "" : ` [set ${index}]`;
    const out = await solve(runner, options, it.solver, JSON.stringify(values ?? {}));
    if (!out.ok) {
      report.errors.push(`solver fails: ${lastLine(out.stderr)}${tag}`);
      continue;
    }
    let got;
    try {
      got = JSON.parse(out.stdout.trim().split("\n").pop());
    } catch {
      report.errors.push(`solver output is not one line of JSON: ${out.stdout.slice(0, 80)}${tag}`);
      continue;
    }
    // Derived values (the solver's "values") fill {{name}} in the stem, options and explanation for this set.
    const derived = got.values ?? {};
    const fill = (s) => String(s).replace(/\{\{([a-z][a-z0-9_]{0,30})\}\}/g, (m, n) => (n in derived ? String(derived[n]) : m));
    const shown = [it.stem, it.explanation, ...(it.options ?? [])].map(fill);
    const left = shown.join("\n").match(/\{\{[a-z][a-z0-9_]*\}\}/);
    if (left !== null) report.errors.push(`${left[0]} is not filled for this set (a parameter, or a value the solver prints)${tag}`);
    if (it.kind === "numeric") {
      if (typeof got.answer !== "number") report.errors.push(`solver's answer is not a number${tag}`);
      else if (index === 0 && Math.abs(got.answer - it.answer) > Math.max(it.tolerance ?? 0, 1e-9)) report.errors.push(`solver says ${got.answer}, the key is ${it.answer}${tag}`);
      else report.stats.solver = "ok";
      continue;
    }
    const shownOptions = it.options.map(fill);
    if (new Set(shownOptions).size !== shownOptions.length) report.errors.push(`options repeat for this set: ${shownOptions.join(" | ")}${tag}`);
    if (String(got.answer).trim() !== shownOptions[it.correct].trim()) report.errors.push(`solver says "${got.answer}", the key is "${shownOptions[it.correct]}"${tag}`);
    report.stats.solver = "ok";
  }
}

async function runCode(runner, report, label, { language, source, tests, timeMs = 3000, checker, mustPass = true }) {
  const r = await runner.run({ language, source, tests, timeMs, checker: runChecker(checker) });
  if (mustPass && !allPassed(r)) report.errors.push(`${label} does not pass: ${summarise(r)}`);
  if (!mustPass) {
    if (!r.compiled) report.errors.push(`${label} does not compile: ${summarise(r)}`);
    else if (allPassed(r)) report.errors.push(`${label} already passes every test`);
  }
  return r;
}

async function runLesson(item, runner, report) {
  // Within the runner's 1 MiB, as the upload checks (content-gates.ts, lessonSizes).
  const sizes = [];
  for (const s of item.sections) {
    for (const c of s.code ?? []) {
      for (const [what, text] of [["stdin", c.stdin], ["expected_output", c.expected_output]]) {
        if (text !== undefined && Buffer.byteLength(text) > MIB) sizes.push(overRunnerLimit(`the code block in "${s.heading}" (${c.lang}): its ${what}`, Buffer.byteLength(text)));
      }
    }
  }
  for (const h of item.hands_on ?? []) {
    for (const t of h.tests) {
      if (Buffer.byteLength(t.input) > MIB) sizes.push(overRunnerLimit(`hands_on ${h.id}: test ${t.id}`, Buffer.byteLength(t.input)));
      if (Buffer.byteLength(t.expected) > MIB) sizes.push(overRunnerLimit(`hands_on ${h.id}: test ${t.id}'s expected output`, Buffer.byteLength(t.expected)));
    }
  }
  if (sizes.length > 0) {
    report.errors.push(...sizes);
    return;
  }
  const jobs = [];
  let blocks = 0;
  for (const s of item.sections) {
    for (const c of s.code ?? []) {
      if (c.expected_output === undefined) continue;
      blocks++;
      jobs.push(runCode(runner, report, `code block in "${s.heading}" (${c.lang})`, { language: c.lang, source: c.src, tests: [{ id: "run", input: c.stdin ?? "", expected: c.expected_output }] }));
    }
  }
  for (const h of item.hands_on ?? []) {
    jobs.push(runCode(runner, report, `hands_on ${h.id} solution`, { language: h.lang, source: h.solution, tests: h.tests, checker: h.checker }));
    jobs.push(runCode(runner, report, `hands_on ${h.id} starter`, { language: h.lang, source: h.starter, tests: h.tests, checker: h.checker, mustPass: false }));
  }
  await Promise.all(jobs);
  report.stats.codeBlocks = blocks;
}

async function runProject(item, runner, report) {
  const timeMs = item.limits?.time_ms ?? 3000;
  for (const { index, item: it } of expandVariants(item)) {
    const tag = item.variants === undefined ? "" : ` [set ${index}]`;
    await Promise.all([
      runCode(runner, report, `solution${tag}`, { language: it.language, source: bundleFiles(it.language, it.files, it.solution_files, it.bundle_order), tests: it.tests, timeMs, checker: it.checker }),
      runCode(runner, report, `starter${tag}`, { language: it.language, source: bundleFiles(it.language, it.files, [], it.bundle_order), tests: it.tests, timeMs, checker: it.checker, mustPass: false }),
    ]);
  }
  report.stats.tests = item.tests.length;
}

async function runDesign(item, runner, report, options) {
  for (const e of item.estimates ?? []) {
    if (e.solver === undefined) continue;
    const out = await solve(runner, options, e.solver, "{}");
    const got = Number(out.stdout.trim().split("\n").pop());
    if (!out.ok || !Number.isFinite(got)) report.errors.push(`estimate ${e.id}: solver failed`);
    else if (Math.abs(got - e.answer) > Math.abs(e.answer) * 1e-9 + 1e-9) report.errors.push(`estimate ${e.id}: solver says ${got}, answer is ${e.answer}`);
  }
  if (item.kata === undefined) return;
  const k = item.kata;
  const change = k.change_request?.tests ?? [];
  await Promise.all(
    k.implementations.map(async (impl) => {
      const L = impl.language;
      await runCode(runner, report, `kata ${L} solution`, { language: L, source: bundleFiles(L, impl.files, impl.solution_files, impl.bundle_order), tests: k.tests });
      await runCode(runner, report, `kata ${L} starter`, { language: L, source: bundleFiles(L, impl.files, [], impl.bundle_order), tests: k.tests, mustPass: false });
      if (impl.change_files !== undefined && change.length > 0) {
        const merged = [...impl.solution_files.filter((f) => !impl.change_files.some((c) => c.path === f.path)), ...impl.change_files];
        await runCode(runner, report, `kata ${L} after the change request`, { language: L, source: bundleFiles(L, impl.files, merged, impl.bundle_order), tests: [...k.tests, ...change] });
        const before = await runner.run({ language: L, source: bundleFiles(L, impl.files, impl.solution_files, impl.bundle_order), tests: change });
        if (allPassed(before)) report.errors.push(`kata ${L}: the change request's tests already pass before the change`);
      }
    }),
  );
  report.stats.tests = k.tests.length + change.length;
}

/** Whether the web judge runs it: a web problem, or a project of Learn's Projects (`project@2`). */
const onWebJudge = (type, item) => type === "web-problem" || (type === "project" && item.schema.endsWith("@2"));

/** A web problem or a project on the web judge: the upload's own gate (content-gates.ts), whose Run is the judge given. */
async function runWeb(type, item, judge, report, g) {
  const run = ({ language, source, tests, limits }) => judge.run({ language, source, tests, timeMs: limits.timeMs, memoryMb: limits.memoryMb });
  const out = await g.runGates(type, item, run);
  report.errors.push(...out.problems.map((p) => `${p.gate}: ${p.message}`));
  report.warnings.push(...out.warnings);
  report.stats.checks = type === "project" ? item.groups.reduce((n, x) => n + x.checks.length, 0) : item.checks.length;
}

/** A lab on the code runner: the upload's own gate (content-gates.ts), whose Run is the runner given. */
async function runLab(item, runner, report, g) {
  const out = await g.runGates("lab", item, ({ limits, ...request }) => runner.run({ ...request, timeMs: limits.timeMs, memoryMb: limits.memoryMb }));
  report.errors.push(...out.problems.map((p) => `${p.gate}: ${p.message}`));
  report.warnings.push(...out.warnings);
  report.stats.activities = item.activities.length;
}

/** The web judge, for a bundle with web problems. */
async function startWebJudge(options, log) {
  const url = process.env.WEB_RUNNER_URL ?? "";
  if (url !== "") return Runner.http(url, process.env.WEB_RUNNER_TOKEN ?? process.env.RUNNER_TOKEN ?? "");
  if (!options.unsafeLocal) throw new SetupError("web problems and projects need the web judge: set WEB_RUNNER_URL (and WEB_RUNNER_TOKEN), or give --unsafe-local in a disposable container; --no-run checks the schema and rules alone");
  log("WARNING: --unsafe-local: the bundle's pages open in a browser on this machine, without a sandbox.");
  return Runner.local(WEBJUDGE_MAIN);
}

/** Whether the item has anything to run once its gates 1 and 2 pass (an MCQ without a solver has not). */
function hasCode(type, item) {
  if (type === "mcq") return item.solver !== undefined;
  if (type === "lesson") return (item.hands_on ?? []).length > 0 || item.sections.some((s) => (s.code ?? []).some((c) => c.expected_output !== undefined));
  if (type === "system-design") return item.kata !== undefined || (item.estimates ?? []).some((e) => e.solver !== undefined);
  return true;
}

// ---------------------------------------------------------------------------------------------------------------

export async function validate(paths, options = {}) {
  const g = await loadGates();
  const log = options.log ?? ((line) => process.stderr.write(`${line}\n`));
  if (g.stale !== null) log(`warning: ${g.stale}`);
  const { items, manifests, problems, notes } = await loadContent(paths);
  for (const n of notes) log(`warning: ${n}`);
  const reports = [];
  const global = [...problems];
  for (const m of manifests) {
    if (m.checked) continue;
    for (const p of g.manifestProblems(m.data)) global.push(`${relative(ROOT, m.file)}: ${p.message}`);
  }
  const tracks = new Set(manifests.flatMap((m) => (Array.isArray(m.data?.manifest?.tracks) ? m.data.manifest.tracks : []).map((t) => t?.slug)));
  // v1.1 (D20): each slug a checkpoint names is a problem or MCQ of the bundle. The upload also takes one the site has
  // already, which this run cannot see: here that is a warning, not an error.
  const problemSlugs = new Set(items.flatMap(({ item }) => (["dsa-problem", "sql-problem", "web-problem", "mcq"].includes(g.contentTypeOf(item)) && typeof item?.slug === "string" ? [item.slug] : [])));
  for (const m of manifests) {
    for (const s of g.checkpointSlugs(m.data?.manifest)) if (!problemSlugs.has(s.slug)) log(`warning: ${relative(ROOT, m.file) || m.file}: ${g.unknownCheckpointSlug(s, false)}; the upload refuses the bundle unless an earlier upload brought it`);
  }
  // v1.1: the languages the manifest asks every item for (one bundle per run gives one manifest).
  const languages = [...new Set(manifests.flatMap((m) => g.manifestLanguages(m.data?.manifest)))];
  // Gates 1 and 2, item by item: the upload's own code (content-uploads.ts, upload()).
  for (const { item, file, path, assets, problems: local, sources } of items) {
    const type = g.contentTypeOf(item);
    const report = { slug: item?.slug ?? "(no slug)", type: type ?? "(unknown)", file: relative(ROOT, file.split("#")[0]) || file, path, errors: [...local], warnings: [], stats: {} };
    reports.push(report);
    if (type === null) {
      report.errors.push(`schema "${item?.schema}" is not a content type`);
      continue;
    }
    if (options.only !== undefined && !options.only.includes(type)) {
      report.skipped = true;
      continue;
    }
    report.errors.push(...g.schemaProblems(type, item));
    if (report.errors.length > 0) continue;
    const rules = g.ruleProblems(type, item, { assets, file: path, languages, sources: sources ?? [] });
    report.errors.push(...rules.errors);
    report.warnings.push(...rules.warnings);
    // Fields a translation keeps in the item's language on purpose (keep_base, CONTENT-FORMAT §2h): a note, not a fault.
    const notes = g.keptInBase(type, item).map((k) => g.keptNote(item, k));
    if (notes.length > 0) report.notes = notes;
    if (manifests.length > 0) for (const p of item.placement ?? []) if (!tracks.has(p.track)) report.errors.push(`placement: the track ${p.track} is not declared in the manifest's tracks`);
  }
  // A slug once per bundle, a title once per type, and gate 11 against the rest of the bundle, as the upload does.
  const seen = new Map();
  const titles = new Map();
  const places = new Map();
  const index = new g.TextIndex();
  for (const [i, r] of reports.entries()) {
    if (r.skipped || r.type === "(unknown)") continue;
    const item = items[i].item;
    const space = r.type === "lesson" ? "lesson" : "problem";
    const key = `${space}:${r.slug}`;
    if (seen.has(key)) r.errors.push(`the slug ${r.slug} is used twice in this bundle (also ${seen.get(key)})`);
    else seen.set(key, r.path);
    const title = `${r.type}:${String(item.title ?? "").toLowerCase()}`;
    if (titles.has(title) && item.title) r.errors.push(`the same title as ${titles.get(title)}`);
    else titles.set(title, r.slug);
    // One item per place in a module, as the upload checks: publishing orders a module by position.
    if (r.errors.length === 0) {
      for (const p of item.placement ?? []) {
        if (typeof p.position !== "number") continue;
        const place = `${p.track}\u0000${p.module}\u0000${p.position}`;
        if (places.has(place)) {
          r.errors.push(`placement: position ${p.position} of module "${p.module}" (track ${p.track}) is ${places.get(place)}'s; give each item its own position`);
          break;
        }
        places.set(place, r.slug);
      }
    }
    if (r.errors.length > 0) continue;
    // In each language the item has (L14), as the upload checks.
    const dup = g.duplicateProblems(index, g.languageDocs(r.type, item), key, `${r.slug} (${r.path})`);
    r.errors.push(...dup.errors);
    r.warnings.push(...dup.warnings);
  }
  // The pictures of each bundle together (O12, F3-A8: at most 300 pictures, 18 MB and 600 megapixels), as the upload's
  // intake checks them. A ZIP's is a bundle-level problem, as the console's. A folder goes in through the repository's
  // import, held to them a chapter at a time (content-media-refs.ts chapterOf: a chapter over them fails alone), or as
  // one ZIP a chapter from the console: its chapters' are errors on their items, the folder's as one ZIP a note.
  const bundles = new Map();
  for (const [at, { item, path, assets, folder }] of items.entries()) {
    const type = g.contentTypeOf(item);
    if (type === null || assets.size === 0) continue;
    const b = bundles.get(assets) ?? { folder, list: [] };
    b.list.push({ type, item, file: path, at });
    bundles.set(assets, b);
  }
  for (const [assets, { folder, list }] of bundles) {
    if (folder === undefined) {
      for (const m of g.bundleMediaProblems(list, assets)) global.push(`pictures: ${m}`);
      continue;
    }
    for (const over of g.chapterMediaProblems(list, assets)) for (const it of over.items) reports[it.at].errors.push(...over.problems.map((m) => `pictures: ${m}`));
    for (const m of g.bundleMediaProblems(list, assets)) log(`warning: ${folder}: as one ZIP: ${m}; the repo import (docs/STAGING.md) takes it a chapter at a time`);
    const bytes = g.pictureFileBytes(list, assets);
    if (bytes > g.REPO_IMPORT_MAX_PICTURE_BYTES) {
      log(`warning: ${folder}: its pictures are ${(bytes / MIB).toFixed(1)} MiB together; the repo import keeps at most ${g.REPO_IMPORT_MAX_PICTURE_BYTES / MIB} MiB of new ones in one run: upload its chapters from the console`);
    }
  }
  // A bundle-level problem (a link, a file name, a limit, the manifest) stops every item at the upload, so nothing
  // runs here either: a link's target must never reach the runner.
  const runnable = global.length > 0 ? [] : reports.filter((r) => !r.skipped && r.errors.length === 0);
  if (!options.noRun && global.length > 0 && reports.some((r) => !r.skipped && r.errors.length === 0)) log(`not running the bundle's code: the bundle has ${global.length} bundle errors, and the upload stops every item on one`);
  if (!options.noRun && runnable.length > 0) {
    const web = (r) => onWebJudge(r.type, items[reports.indexOf(r)].item);
    const webItems = runnable.filter(web);
    const withCode = runnable.filter((r) => !web(r) && hasCode(r.type, items[reports.indexOf(r)].item));
    // With --unsafe-local an MCQ's solver runs on the local python3, so an MCQ-only bundle needs no runner.
    const needsRunner = options.unsafeLocal ? withCode.some((r) => r.type !== "mcq" && !(r.type === "system-design" && items[reports.indexOf(r)].item.kata === undefined)) : withCode.length > 0;
    if (options.unsafeLocal && !needsRunner && withCode.length > 0) log("WARNING: --unsafe-local: the answer solvers run on this machine's python3, without a sandbox.");
    const runner = needsRunner ? await startRunner(options, withCode.length, log) : null;
    if (runner !== null) log(`running the bundle's code ${runner.where}`);
    let webJudge = null;
    try {
      if (webItems.length > 0) webJudge = await startWebJudge(options, log);
      for (const report of runnable) {
        const item = items[reports.indexOf(report)].item;
        const started = Date.now();
        if (web(report)) await runWeb(report.type, item, webJudge, report, g);
        else if (report.type === "dsa-problem") await runDsa(item, runner, report, options);
        else if (report.type === "sql-problem") await runSql(item, runner, report);
        else if (report.type === "mcq") await runMcq(item, runner, report, options);
        else if (report.type === "lesson") await runLesson(item, runner, report);
        else if (report.type === "lab") await runLab(item, runner, report, g);
        else if (report.type === "project") await runProject(item, runner, report);
        else await runDesign(item, runner, report, options);
        report.stats.seconds = Math.round((Date.now() - started) / 100) / 10;
        if (options.progress) options.progress(report);
      }
    } finally {
      runner?.stop();
      webJudge?.stop();
    }
  }
  return { reports, global, items, manifests };
}

function format({ reports, global }) {
  const lines = [];
  for (const g of global) lines.push(`ERROR ${g}`);
  for (const r of reports) {
    if (r.skipped) continue;
    const stats = Object.entries(r.stats).map(([k, v]) => `${k} ${v}`).join(", ");
    lines.push(`${r.errors.length === 0 ? "PASS" : "FAIL"} ${r.type} ${r.slug}${stats ? ` (${stats})` : ""}`);
    if ((r.times ?? []).length > 0) lines.push(`  time: ${r.times.map((t) => `${t.lang} ${t.slowestMs}/${t.limitMs} ms (${Math.round(t.share * 100)}% of ${Math.round(t.allowed * 100)}%${t.within ? "" : ", over"}; all tests ${(t.totalMs / 1000).toFixed(1)} s)`).join(", ")}`);
    for (const e of r.errors) lines.push(`  error: ${e}`);
    for (const w of r.warnings) lines.push(`  warning: ${w}`);
    for (const n of r.notes ?? []) lines.push(`  note: ${n}`);
  }
  const done = reports.filter((r) => !r.skipped);
  const passed = done.filter((r) => r.errors.length === 0).length;
  const byType = {};
  for (const r of done) {
    byType[r.type] ??= [0, 0];
    byType[r.type][1]++;
    if (r.errors.length === 0) byType[r.type][0]++;
  }
  lines.push("");
  lines.push(`${passed}/${done.length} items pass${global.length > 0 ? `, ${global.length} bundle errors` : ""}: ${Object.entries(byType).map(([t, [p, n]]) => `${t} ${p}/${n}`).join(", ")}`);
  return lines.join("\n");
}

function pack(result, out) {
  const manifest = result.manifests[0]?.data?.manifest;
  if (manifest === undefined) throw new SetupError("--pack needs a manifest.json in the folder");
  writeFileSync(out, JSON.stringify({ schema: "parikshaa.content/bundle@1", manifest, items: result.items.map((i) => i.item) }, null, 2) + "\n");
}

const USAGE = "usage: node scripts/content-validate.mjs <folder | bundle.json | bundle.zip | item.json>... [--no-run] [--only types] [--references] [--mutate] [--json] [--pack out.json] [--runner-url URL | --runner-image TAG | --unsafe-local]";

async function main(argv) {
  const options = { noRun: false, mutate: false, json: false, unsafeLocal: false };
  const paths = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    const value = () => {
      const v = argv[++i];
      if (v === undefined) throw new SetupError(`${a} needs a value\n${USAGE}`);
      return v;
    };
    try {
      if (a === "--no-run") options.noRun = true;
      else if (a === "--references") options.references = true;
      else if (a === "--mutate") options.mutate = true;
      else if (a === "--json") options.json = true;
      else if (a === "--unsafe-local") options.unsafeLocal = true;
      else if (a === "--only") options.only = value().split(",");
      else if (a === "--pack") options.pack = value();
      else if (a === "--runner-url") options.runnerUrl = value();
      else if (a === "--runner-image") options.runnerImage = value();
      else if (a === "--help" || a === "-h") {
        process.stdout.write(readFileSync(fileURLToPath(import.meta.url), "utf8").split("*/")[0] + "*/\n");
        return 0;
      } else if (a.startsWith("--")) {
        process.stderr.write(`unknown option ${a}\n${USAGE}\n`);
        return 2;
      } else paths.push(a);
    } catch (e) {
      process.stderr.write(`${e.message}\n`);
      return 2;
    }
  }
  if (paths.length === 0) {
    process.stderr.write(`${USAGE}\n`);
    return 2;
  }
  if ([options.runnerUrl !== undefined, options.runnerImage !== undefined, options.unsafeLocal].filter(Boolean).length > 1) {
    process.stderr.write("give one of --runner-url, --runner-image and --unsafe-local\n");
    return 2;
  }
  if (!options.json) options.progress = (r) => process.stderr.write(`  checked ${r.type} ${r.slug} (${r.stats.seconds}s)\n`);
  let result;
  try {
    result = await validate(paths, options);
  } catch (e) {
    process.stderr.write(`${e instanceof SetupError ? e.message : (e.stack ?? e.message)}\n`);
    return 2;
  }
  process.stdout.write(options.json ? JSON.stringify({ global: result.global, items: result.reports }, null, 2) + "\n" : format(result) + "\n");
  const ok = result.global.length === 0 && result.reports.every((r) => r.skipped || r.errors.length === 0);
  if (ok && options.pack !== undefined) pack(result, options.pack);
  return ok ? 0 : 1;
}

if (process.argv[1] !== undefined && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main(process.argv.slice(2)).then((code) => process.exit(code));
}
