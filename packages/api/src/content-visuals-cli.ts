import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { orgId as toOrgId } from "@parikshaa/core";
import { CONTENT_RUNNER_TIMEOUT_MS, execute, HttpCodeRunner } from "@parikshaa/runner";
import { connect, ContentStore } from "@parikshaa/store";
import { importRunner, ImportSetupError, readFolder } from "./content-import.js";
import { buildVisuals, formatVisuals, itemsSource, storeSource, type Run, type VisualsReport, visualsExitCode } from "./content-visuals.js";

/**
 * Traced dry runs for the DSA editorials (content-visuals.ts; plan P04, lane
 * 2B): each item's Python reference run on one visible sample under the trace
 * harness, the frames checked and laid out, and kept in the item's `built`
 * for publishing (lane 3A writes them to `content_visuals`).
 *
 * On the API's machine, for an organisation's kept items (a dry run first: it
 * builds every doc and stores nothing; read its counts, then --write):
 *
 *   DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node packages/api/dist/content-visuals-cli.js --org parikshaa [--limit 10]
 *   DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… node packages/api/dist/content-visuals-cli.js --org parikshaa --write [--limit 10]
 *
 * Offline, for stage folders (nothing is stored; the same checks):
 *
 *   node packages/api/dist/content-visuals-cli.js --folder content/launch/S0 [--folder …] --unsafe-local
 *
 *   --org ID         the organisation whose kept DSA items are built (every published problem, at the version it holds)
 *   --write          store each item's visuals as soon as they are built (only where the item is still the version read)
 *   --limit N        build at most N items this run (items already built for what they hold are not counted)
 *   --slug S         only this item (more than once for more)
 *   --concurrency N  items at once (default: the content lane's setting on content's own runner, else 1; IMPORT_CONCURRENCY)
 *   --json FILE      also write the report as JSON (every item, its frames, problems and warnings)
 *   --folder DIR     a stage folder (content/launch/S0) in place of --org: built and checked, never stored
 *   --unsafe-local   with --folder: run Python here, with the runner's limits but none of its isolation (the
 *                    references are the repository's own); without it, the runner at CONTENT_RUNNER_URL or RUNNER_URL
 *
 * The runner is the content gates' (content-import.ts importRunner): CONTENT_RUNNER_URL with its token when set, else
 * RUNNER_URL with RUNNER_TOKEN; never Judge0 (D26: its Python is another version). Each visual is two harness runs (the
 * doc must come out the same twice) and, for a literal stdin, one plain run of the reference.
 *
 * A run cut off can be run again: what it stored is kept, and an item is built again only when what it holds changed
 * (its visuals' inputsHash, PLAN D7). Exit 0 when nothing failed, 1 when an item failed or changed meanwhile, 2 on a
 * usage or setup error.
 */

const USAGE =
  "usage: DATABASE_URL=… RUNNER_URL=… RUNNER_TOKEN=… content-visuals-cli.js --org ID [--write] [--limit N] [--slug S]… [--concurrency N] [--json FILE]\n" +
  "       content-visuals-cli.js --folder DIR [--folder DIR]… [--unsafe-local] [--limit N] [--slug S]… [--concurrency N] [--json FILE]\n";

function fail(message: string): never {
  process.stderr.write(message.endsWith("\n") ? message : `${message}\n`);
  process.exit(2);
}

interface Args {
  org: string | null;
  folders: string[];
  write: boolean;
  limit: number | null;
  slugs: string[];
  concurrency: number | null;
  json: string | null;
  unsafeLocal: boolean;
}

function parse(argv: readonly string[]): Args {
  const a: Args = { org: null, folders: [], write: false, limit: null, slugs: [], concurrency: null, json: null, unsafeLocal: false };
  const whole = (flag: string, v: string | undefined, lo: number, hi: number) => {
    if (v === undefined || !/^[0-9]{1,6}$/.test(v) || Number(v) < lo || Number(v) > hi) fail(`${flag} takes a whole number from ${lo} to ${hi}\n${USAGE}`);
    return Number(v);
  };
  for (let i = 0; i < argv.length; i++) {
    const flag = argv[i]!;
    const value = () => {
      const v = argv[++i];
      if (v === undefined || v.startsWith("--")) fail(`${flag} needs a value\n${USAGE}`);
      return v;
    };
    if (flag === "--org") a.org = value();
    else if (flag === "--folder") a.folders.push(value());
    else if (flag === "--write") a.write = true;
    else if (flag === "--limit") a.limit = whole(flag, argv[++i], 1, 100_000);
    else if (flag === "--slug") a.slugs.push(value());
    else if (flag === "--concurrency") a.concurrency = whole(flag, argv[++i], 1, 8);
    else if (flag === "--json") a.json = value();
    else if (flag === "--unsafe-local") a.unsafeLocal = true;
    else if (flag === "-h" || flag === "--help") {
      process.stdout.write(USAGE);
      process.exit(0);
    } else fail(`unknown option ${flag}\n${USAGE}`);
  }
  if ((a.org === null) === (a.folders.length === 0)) fail(`give --org or --folder\n${USAGE}`);
  if (a.folders.length > 0 && a.write) fail("--write stores into an organisation's items: give --org, not --folder");
  if (a.org !== null && a.unsafeLocal) fail("--unsafe-local is for --folder: an organisation's items run on its runner");
  return a;
}

const args = parse(process.argv.slice(2));
const log = (line: string) => process.stderr.write(`${line}\n`);

let run: Run;
let inFlight: number;
let cleanup = () => undefined as void;
if (args.unsafeLocal) {
  const workRoot = mkdtempSync(join(tmpdir(), "viz-"));
  cleanup = () => rmSync(workRoot, { recursive: true, force: true });
  run = (request) => execute(request, { workRoot, slot: null });
  inFlight = 2;
} else {
  try {
    const chosen = importRunner(process.env);
    const runner = new HttpCodeRunner(chosen.url, chosen.token, { timeoutMs: CONTENT_RUNNER_TIMEOUT_MS });
    run = (request) => runner.run(request);
    inFlight = chosen.inFlight;
    log(`Traced runs on ${chosen.own ? "content's own runner (CONTENT_RUNNER_URL)" : "the learners' runner (RUNNER_URL)"}`);
  } catch (error) {
    if (error instanceof ImportSetupError) fail(`${error.message}${args.folders.length > 0 ? " (or --unsafe-local)" : ""}`);
    throw error;
  }
}
const concurrency = args.concurrency ?? inFlight;
const options = { run, write: args.write, limit: args.limit, only: args.slugs.length > 0 ? args.slugs : null, concurrency, log };

let report: VisualsReport;
try {
  if (args.org !== null) {
    const url = process.env["DATABASE_URL"] ?? "";
    if (url === "") fail(USAGE);
    const sql = connect(url, { max: 2 });
    try {
      report = await buildVisuals({ ...options, source: storeSource(new ContentStore(sql), toOrgId(args.org)) });
    } finally {
      await sql.end();
    }
  } else {
    const items = args.folders.flatMap((f) => readFolder(resolve(f)).bundle.items.map((i) => ({ item: i.item })));
    report = await buildVisuals({ ...options, source: itemsSource(args.folders.join(", "), items) });
  }
  process.stdout.write(`${formatVisuals(report)}\n`);
  if (args.json !== null) writeFileSync(args.json, `${JSON.stringify(report, null, 2)}\n`);
  process.exitCode = visualsExitCode(report);
} catch (error) {
  process.stderr.write(`${error instanceof Error ? error.message : String(error)}\n`);
  process.exitCode = 1;
} finally {
  cleanup();
}
