import { nextSettingsOf, type NextSettings } from "./next-project.js";
import type { WebFiles, WebSetup } from "./web-project.js";

/**
 * A web problem with a server side (docs/content/SERVER-PROBLEM.md): its setup says it `runs` a server or a program, and
 * the web judge starts that, in Node or in Python (a project's: docs/content/PROJECT.md), in place of opening a page.
 * Everything else about the problem is a web problem's.
 */
export type ServerRuns = "server" | "program";

/** The packages a learner's code may import, by the versions in the lock file (packages/webjudge/package.json). */
export const SERVER_PACKAGES = ["express", "zod", "jsonwebtoken", "cookie-parser", "mongodb"] as const;
export type ServerPackage = (typeof SERVER_PACKAGES)[number];

type SeedDocuments = readonly Readonly<Record<string, unknown>>[];
/** Documents by collection, in MongoDB's extended JSON (`{"$oid": …}`, `{"$date": …}`); or with the collection's indexes and validator. */
export type ServerSeed = Readonly<Record<string, SeedDocuments | { readonly docs?: SeedDocuments; readonly indexes?: SeedDocuments; readonly validator?: Readonly<Record<string, unknown>> }>>;

/** What of a setup is about running it. */
export interface ServerRun {
  readonly runs: ServerRuns;
  /** `node`, its options, and the entry: `node server.js`; or `python3 server.py`, with the standard library alone. */
  readonly start: string;
  readonly packages: readonly ServerPackage[];
  readonly env?: Readonly<Record<string, string>>;
  /** With one, the problem has a database: its address is in `MONGO_URL`, and it holds this when a check starts. */
  readonly seed?: ServerSeed;
}

export const SERVER_LIMITS = { env: 20, envValue: 500, seedBytes: 100_000, collections: 12, documents: 2_000 } as const;
/** Names the judge sets itself, and those that would change Node, Python or the loader under them. */
const OWN_ENV = /^(?:PORT|MONGO_URL|HOME|PATH|TMPDIR|LANG|TZ|NODE_OPTIONS|NODE_PATH|PYTHON.*|LD_.*)$/;
const START = /^(?:node(?: --?[a-z][a-z0-9-]*(?:=[\w./-]+)?)*(?: [\w./-]+)+|python3 [\w./][\w./-]*(?: [\w./-]+)*)$/;
/** Whether a project runs in Python, by its start command. */
export const runsPython = (start: string): boolean => start.startsWith("python3 ");
/** Most a project with a server side may hold: more files than a page's, for its routes, layers and pages. */
export const SERVER_FILES = 24;
const NAME = "[a-z0-9][a-z0-9_-]{0,40}";
/** Up to three folders (`src/routes/orders.js`), then a plain name; and the few files that have a name of their own. TypeScript is not run yet. */
const PATH = new RegExp(`^(?:(?:${NAME}|\\.github)/){0,3}(?:${NAME}(?:\\.[a-z0-9_-]{1,20}){0,2}\\.(?:js|py|json|txt|html|css|svg|csv|md|yml|yaml)|Dockerfile|README\\.md|\\.dockerignore|\\.gitignore|\\.env\\.example)$`);
/** `node_modules` is ours: it holds the packages the problem gives. */
export const isServerPath = (path: string): boolean => path.length <= 80 && PATH.test(path) && !path.startsWith("node_modules/");

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);

export function envProblems(env: unknown): string[] {
  if (!isRecord(env)) return ["env: an object of name to text"];
  const out: string[] = [];
  if (Object.keys(env).length > SERVER_LIMITS.env) out.push(`env: at most ${SERVER_LIMITS.env}`);
  for (const [name, value] of Object.entries(env)) {
    if (!/^[A-Z][A-Z0-9_]{0,40}$/.test(name)) out.push(`env.${name.slice(0, 40)}: capitals, digits and _`);
    else if (OWN_ENV.test(name)) out.push(`env.${name}: the judge's own`);
    if (typeof value !== "string" || value.length > SERVER_LIMITS.envValue || value.includes("\0")) out.push(`env.${name.slice(0, 40)}: text, at most ${SERVER_LIMITS.envValue}`);
  }
  return out;
}

export function seedProblems(seed: unknown): string[] {
  if (!isRecord(seed)) return ["seed: an object of collection to a list of documents"];
  const out: string[] = [];
  if (Object.keys(seed).length === 0 || Object.keys(seed).length > SERVER_LIMITS.collections) out.push(`seed: 1 to ${SERVER_LIMITS.collections} collections`);
  let documents = 0;
  for (const [name, list] of Object.entries(seed)) {
    if (!/^[a-zA-Z][\w-]{0,60}$/.test(name)) out.push(`seed.${name.slice(0, 60)}: not a collection's name`);
    const at = `seed.${name.slice(0, 60)}`;
    const whole: Record<string, unknown> = isRecord(list) ? list : { docs: list };
    const { docs = [], indexes = [], validator = {}, ...rest } = whole;
    if (!Array.isArray(docs) || !docs.every(isRecord)) out.push(`${at}: a list of documents, or {docs, indexes, validator}`);
    else documents += docs.length;
    if (!Array.isArray(indexes) || !indexes.every((i) => isRecord(i) && isRecord(i["key"]))) out.push(`${at}.indexes: a list of {key, unique…}`);
    if (!isRecord(validator)) out.push(`${at}.validator: an object`);
    if (Object.keys(rest).length > 0) out.push(`${at}: only docs, indexes and validator`);
  }
  if (documents > SERVER_LIMITS.documents) out.push(`seed: over ${SERVER_LIMITS.documents} documents`);
  if (JSON.stringify(seed).length > SERVER_LIMITS.seedBytes) out.push(`seed: over ${SERVER_LIMITS.seedBytes / 1000} KB`);
  return out;
}

/** What is wrong with the running of a setup; the files themselves are web-project.ts's to read. */
export function serverRunProblems(run: unknown, entry: unknown, paths: readonly string[]): string[] {
  if (!isRecord(run)) return ["an object"];
  const out: string[] = [];
  if (run["runs"] !== "server" && run["runs"] !== "program") out.push('runs: "server" or "program"');
  const start = run["start"];
  const python = typeof start === "string" && runsPython(start);
  if (typeof entry !== "string" || !entry.endsWith(python ? ".py" : ".js") || !paths.includes(entry)) out.push(`entry: a ${python ? ".py" : ".js"} file of the list`);
  if (typeof start !== "string" || start.length > 200 || !START.test(start) || !start.split(" ").includes(String(entry)) || (python && start.split(" ")[1] !== entry)) out.push("start: node, then the entry, as in: node server.js (or python3 server.py)");
  const packages = run["packages"];
  if (!Array.isArray(packages) || new Set(packages).size !== packages.length || !packages.every((p) => (SERVER_PACKAGES as readonly unknown[]).includes(p))) out.push(`packages: a list out of ${SERVER_PACKAGES.join(", ")}`);
  else if (python && packages.length > 0) out.push("packages: none for Python, which has its standard library");
  if (run["env"] !== undefined) out.push(...envProblems(run["env"]));
  if (run["seed"] !== undefined) {
    out.push(...seedProblems(run["seed"]));
    if (Array.isArray(packages) && !packages.includes("mongodb")) out.push("seed: a database needs the package mongodb");
  }
  return out;
}

/** The running part of a setup, or null for a page's. */
export const serverRunOf = (setup: WebSetup): ServerRun | null =>
  setup.runs === undefined || setup.runs === "next"
    ? null
    : { runs: setup.runs, start: setup.start!, packages: setup.packages!, ...(setup.env === undefined ? {} : { env: setup.env }), ...(setup.seed === undefined ? {} : { seed: setup.seed }) };

/** How any project runs: a server's or a program's run, a Next.js site's settings, null for a page. */
export const runOf = (setup: WebSetup): ServerRun | NextSettings | null => (setup.runs === "next" ? nextSettingsOf(setup) : serverRunOf(setup));

/** What the judge is sent for a project: its files, and for one with a server side how it runs (the problem's word, never the learner's). */
export const encodeProject = (files: WebFiles, run: ServerRun | NextSettings | null): string => JSON.stringify(run === null ? { files } : { files, run });

/** The running part of what the judge was sent; null for a page's project. */
export function decodeRun(source: string): ServerRun | null {
  const parsed: unknown = JSON.parse(source);
  return isRecord(parsed) && isRecord(parsed["run"]) ? (parsed["run"] as unknown as ServerRun) : null;
}
