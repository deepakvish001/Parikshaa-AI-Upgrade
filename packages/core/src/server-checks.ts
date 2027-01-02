import { envProblems, isServerPath, seedProblems, type ServerRuns, type ServerSeed } from "./server-project.js";
import { isPageOwnStep, isSitePath, pageOwnProblems, type PageOwnStep } from "./page-steps.js";
import { isWebStep, sourceProblem, webCheckProblems, type WebStep, type WebWords } from "./web-checks.js";
import type { WebFiles } from "./web-project.js";

/**
 * The checks of a problem with a server side (docs/content/SERVER-PROBLEM.md): data, never a program. One check starts
 * the learner's server afresh (or, for a program, runs it when a step says so), does its steps in order and stops at the
 * first that fails. `runServerCheck` is the only judge of them; what it asks is done by a `ServerHost` (packages/webjudge).
 *
 * Nothing that is expected ever reaches the host: it is given requests, one at a time, and hands back what came.
 */

export type ServerMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE" | "HEAD" | "OPTIONS";
const METHODS: readonly string[] = ["GET", "POST", "PUT", "PATCH", "DELETE", "HEAD", "OPTIONS"];

/** A request as a check writes it. `{{name}}` in any of its texts is what an earlier answer was saved as. */
export interface ServerRequest {
  readonly method?: ServerMethod;
  readonly path: string;
  readonly headers?: Readonly<Record<string, string>>;
  /** One of these at most. `json` and `form` set the content type; `body` is sent as it is, without one. */
  readonly json?: unknown;
  readonly form?: Readonly<Record<string, string>>;
  readonly body?: string;
  /** Kept for later steps, by name: a place in the answer's JSON (`$.id`), `header:location`, `cookie:sid` (its value alone), or `body`. */
  readonly save?: Readonly<Record<string, string>>;
}

export type ServerAction =
  | ({ readonly do: "request" } & ServerRequest)
  /** All at once, without waiting for one another. */
  | { readonly do: "together"; readonly requests: readonly ServerRequest[] }
  /** SIGTERM, then a new start on the same files and database. */
  | { readonly do: "restart" }
  | { readonly do: "wait"; readonly ms: number }
  /** For a program: one run, with these words after the start command, to its end. */
  | { readonly do: "run"; readonly args?: readonly string[]; readonly stdin?: string };

/** Which answer of the last `together`, from 0; without it, every one of them. */
interface Of {
  readonly of?: number;
}
interface Text {
  readonly is?: string;
  readonly has?: string;
  readonly lacks?: string;
  /** How often `has` is there, exactly. */
  readonly times?: number;
}
/** What a value of JSON is held to. */
interface Value {
  /** The same value; the order of an object's fields never matters. */
  readonly is?: unknown;
  readonly not?: unknown;
  /** A part of it: some of an object's fields, an element of a list, a piece of a text, a field's name. */
  readonly has?: unknown;
  readonly lacks?: unknown;
  /** An object's fields, exactly these and no other, in any order. */
  readonly fields?: readonly string[];
  /** With `is`: a list in any order. */
  readonly anyOrder?: true;
  /** A list's length. */
  readonly count?: number;
  readonly type?: ServerJsonType;
  readonly min?: number;
  readonly max?: number;
  readonly absent?: true;
}
export type ServerJsonType = "string" | "number" | "integer" | "boolean" | "array" | "object" | "null";
const TYPES: readonly string[] = ["string", "number", "integer", "boolean", "array", "object", "null"];

export type ServerExpectation =
  /** `times`: of the answers of a `together`, exactly so many. */
  | ({ readonly expect: "status"; readonly is?: number; readonly oneOf?: readonly number[]; readonly not?: number; readonly times?: number } & Of)
  | ({ readonly expect: "header"; readonly name: string; readonly is?: string; readonly oneOf?: readonly string[]; readonly has?: string; readonly lacks?: string; readonly absent?: true } & Of)
  | ({ readonly expect: "json"; readonly at?: string } & Value & Of)
  | ({ readonly expect: "body" } & Text & Of)
  /** All the server has written, to either stream, since the check began. */
  | ({ readonly expect: "log" } & Text)
  /** The server has not stopped. */
  | { readonly expect: "running" }
  | ({ readonly expect: "output"; readonly from?: "stdout" | "stderr" } & Text)
  | { readonly expect: "exit"; readonly is?: number; readonly not?: number }
  /** A file in the project's folder as it is now. With `at`, it is read as JSON. */
  | ({ readonly expect: "file"; readonly path: string; readonly at?: string; readonly absent?: true } & Text & Omit<Value, "is" | "has" | "lacks" | "absent">)
  /** The documents of a collection that `find` finds (all of them without it). */
  | { readonly expect: "db"; readonly in: string; readonly find?: Readonly<Record<string, unknown>>; readonly count?: number; readonly min?: number; readonly max?: number; readonly has?: Readonly<Record<string, unknown>>; readonly lacks?: Readonly<Record<string, unknown>> | string }
  | { readonly expect: "source"; readonly file: string; readonly has?: string; readonly lacks?: string };

/** A server's check may also open its pages in a browser: a web problem's steps, and `open`, `back`, `address` and `scripts`. */
export type ServerStep = ((ServerAction | ServerExpectation | PageOwnStep) & { readonly say?: WebWords }) | WebStep;

export interface ServerCheck {
  readonly title: WebWords;
  /** Cookies are kept from one request to the next, as a browser would. */
  readonly cookies?: boolean;
  /** Over the setup's, for this check alone. */
  readonly env?: Readonly<Record<string, string>>;
  /** Written into the project's folder before the start, over a file of the same name: other data for a hidden check. */
  readonly files?: WebFiles;
  /** In place of the setup's seed, whole. */
  readonly seed?: ServerSeed;
  /** Of a check that looks at a page: where the browser opens (`/` unless given) at its first step there, and its screen. */
  readonly path?: string;
  readonly width?: number;
  readonly height?: number;
  readonly steps: readonly ServerStep[];
}

export const SERVER_CHECK_LIMITS = { steps: 40, bytes: 60_000, together: 20, waitMs: 2_000, args: 20, text: 20_000 } as const;
/** How long a request may take, and a program from its start to its end. */
export const SERVER_REQUEST_MS = 5_000;
export const SERVER_PROGRAM_MS = 10_000;
/** How long what is written to a log or a file is waited for: it comes by another way than the answer. */
const SETTLE_MS = 1_000;

// --- reading one -----------------------------------------------------------------------------------------------------

const REQUEST = ["method", "path", "headers", "json", "form", "body", "save"];
const VALUE = ["is", "not", "has", "lacks", "fields", "anyOrder", "count", "type", "min", "max", "absent"];
const TEXT = ["is", "has", "lacks", "times"];
const ACTIONS: Readonly<Record<ServerAction["do"], readonly string[]>> = { request: REQUEST, together: ["requests"], restart: [], wait: ["ms"], run: ["args", "stdin"] };
const EXPECTATIONS: Readonly<Record<ServerExpectation["expect"], readonly string[]>> = {
  status: ["is", "oneOf", "not", "times", "of"],
  header: ["name", "is", "oneOf", "has", "lacks", "absent", "of"],
  json: ["at", ...VALUE, "of"],
  body: [...TEXT, "of"],
  log: ["has", "lacks", "times"],
  running: [],
  output: [...TEXT, "from"],
  exit: ["is", "not"],
  file: ["path", "at", "absent", ...TEXT, "not", "fields", "anyOrder", "count", "type", "min", "max"],
  db: ["in", "find", "count", "min", "max", "has", "lacks"],
  source: ["file", "has", "lacks"],
};
/** What each kind of problem has nothing to say of. */
const NOT_IN: Readonly<Record<ServerRuns, readonly string[]>> = {
  server: ["run", "output", "exit"],
  program: ["request", "together", "restart", "status", "header", "json", "body", "log", "running"],
};

/** Whether a step, by its name, is one of these. */
export const isServerStep = (step: object): boolean => ("do" in step ? Object.hasOwn(ACTIONS, String(step.do)) : "expect" in step && Object.hasOwn(EXPECTATIONS, String(step.expect)));

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string";
const isCount = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;
const isWords = (v: unknown): v is WebWords => isRecord(v) && isText(v["en"]) && v["en"].trim() !== "" && isText(v["hg"]) && v["hg"].trim() !== "" && Object.keys(v).length === 2;
const NAME = /^[a-zA-Z_]\w{0,40}$/;
const SAVED = /\{\{([a-zA-Z_]\w{0,40})\}\}/g;

/** `$.items[0].name`, `$.items[-1]`, `$["odd name"]`, `$.items[*].name`; null when it is not one. */
export function readPlace(at: string): readonly { readonly key?: string; readonly index?: number; readonly all?: true }[] | null {
  if (at[0] !== "$") return null;
  const out: { key?: string; index?: number; all?: true }[] = [];
  const part = /\.([\p{L}_$][\p{L}\p{N}_$-]*)|\[(-?\d{1,6})\]|\[(\*)\]|\[("(?:[^"\\]|\\.)*")\]/uy;
  part.lastIndex = 1;
  while (part.lastIndex < at.length) {
    const m = part.exec(at);
    if (m === null) return null;
    if (m[1] !== undefined) out.push({ key: m[1] });
    else if (m[2] !== undefined) out.push({ index: Number(m[2]) });
    else if (m[3] !== undefined) out.push({ all: true });
    else {
      try {
        out.push({ key: JSON.parse(m[4]!) as string });
      } catch {
        return null;
      }
    }
  }
  return out;
}

function requestProblems(r: unknown, say: (m: string) => void, saved: Set<string>): void {
  if (!isRecord(r)) return say("a request is an object");
  if (r["method"] !== undefined && !METHODS.includes(String(r["method"]))) say(`method: ${METHODS.join(", ")}`);
  if (!isText(r["path"]) || r["path"].length > 2000 || !/^(?:\/|\{\{)/.test(r["path"])) say("path: starts with /");
  for (const k of ["headers", "form"]) if (r[k] !== undefined && !(isRecord(r[k]) && Object.values(r[k]).every(isText))) say(`${k}: an object of name to text`);
  if (isRecord(r["headers"])) for (const name of Object.keys(r["headers"])) if (!/^[A-Za-z0-9-]{1,60}$/.test(name)) say(`headers: ${name.slice(0, 60)} is not a header's name`);
  if (["json", "form", "body"].filter((k) => k in r).length > 1) say("one of json, form and body");
  if ("body" in r && !isText(r["body"])) say("body: text");
  if (r["save"] !== undefined) {
    if (!isRecord(r["save"])) return say('save: {"id": "$.id"}');
    for (const [name, from] of Object.entries(r["save"])) {
      if (!NAME.test(name)) say(`save: ${name.slice(0, 40)} is not a name`);
      if (!isText(from) || !(from === "body" || /^(?:header|cookie):[\w.-]{1,60}$/.test(from) || readPlace(from) !== null)) say(`save.${name.slice(0, 40)}: $.a.place, header:name, cookie:name or body`);
      saved.add(name);
    }
  }
}

/** What is wrong with a check; empty when nothing is. `runs` holds it to one kind of problem. */
export function serverCheckProblems(check: unknown, runs?: ServerRuns, hasSeed?: boolean): string[] {
  if (!isRecord(check)) return ["a check is an object"];
  const out: string[] = [];
  for (const k of Object.keys(check)) if (!["title", "cookies", "env", "files", "seed", "steps", ...(runs === "program" ? [] : ["path", "width", "height"])].includes(k)) out.push(`${k}: not a field of a server problem's check`);
  if (!isWords(check["title"])) out.push("title: {en, hg}");
  if (check["cookies"] !== undefined && typeof check["cookies"] !== "boolean") out.push("cookies: true or false");
  if (check["env"] !== undefined) out.push(...envProblems(check["env"]));
  if (check["seed"] !== undefined) {
    out.push(...seedProblems(check["seed"]));
    if (hasSeed === false) out.push("seed: the setup has none, so there is no database");
  }
  if (check["files"] !== undefined && !(isRecord(check["files"]) && Object.entries(check["files"]).every(([p, t]) => isServerPath(p) && isText(t)))) out.push("files: an object of path to text");
  const steps = check["steps"];
  if (!Array.isArray(steps) || steps.length === 0 || steps.length > SERVER_CHECK_LIMITS.steps) return [...out, `steps: 1 to ${SERVER_CHECK_LIMITS.steps}`];

  // Steps in the browser are read by the web problems' reader, in their places; it gets a harmless one for each of the others.
  const page = steps.map((s: unknown) => (runs !== "program" && isRecord(s) && !isServerStep(s) && (isPageOwnStep(s) || isWebStep(s)) ? s : null));
  if (page.some((s) => s !== null) || ["path", "width", "height"].some((k) => k in check)) {
    if (page.every((s) => s === null)) out.push("path, width and height: for a check that looks at a page");
    if (check["path"] !== undefined && (!isSitePath(check["path"]) || check["path"].startsWith("{"))) out.push("path: an address of the site, such as /orders");
    const looks = page.map((s) => (s === null ? { expect: "fits" } : isPageOwnStep(s) ? { expect: "fits", ...(s["say"] === undefined ? {} : { say: s["say"] }) } : s));
    out.push(...webCheckProblems({ title: { en: "x", hg: "x" }, ...(check["width"] === undefined ? {} : { width: check["width"] }), ...(check["height"] === undefined ? {} : { height: check["height"] }), steps: looks }));
  }

  const saved = new Set<string>();
  /** What the last action left to look at. */
  let last: "nothing" | "answer" | "answers" | "run" = "nothing";
  let answers = 0;
  steps.forEach((step: unknown, i) => {
    const say = (m: string) => out.push(`step ${i + 1}: ${m}`);
    if (!isRecord(step)) return say("an object");
    if (page[i] !== null) {
      for (const m of JSON.stringify(step).matchAll(SAVED)) if (!saved.has(m[1]!)) say(`{{${m[1]}}}: nothing was saved under this name before`);
      if (isPageOwnStep(step)) pageOwnProblems(step).forEach(say);
      return;
    }
    const kind = isText(step["do"]) ? "do" : "expect";
    const name = String(step[kind]);
    const table: Readonly<Record<string, readonly string[]>> = kind === "do" ? ACTIONS : EXPECTATIONS;
    if (("do" in step && "expect" in step) || !Object.hasOwn(table, name)) return say("one of do or expect, by a name the checks know");
    if (runs !== undefined && NOT_IN[runs].includes(name)) return say(`${name} is not for a problem that runs a ${runs}`);
    const fields = table[name]!;
    for (const k of Object.keys(step)) if (k !== kind && k !== "say" && !fields.includes(k)) say(`${name} has no ${k}`);
    if (step["say"] !== undefined && !isWords(step["say"])) say("say: {en, hg}");
    // Only what an earlier step saved; a request's own `save` comes after it.
    for (const m of JSON.stringify(step).matchAll(SAVED)) if (!saved.has(m[1]!)) say(`{{${m[1]}}}: nothing was saved under this name before`);
    const has = (k: string) => k in step;
    const some = (...ks: string[]) => ks.some(has) || say(`${name}: needs ${ks.join(" or ")}`);
    const texts = (...ks: string[]) => ks.forEach((k) => has(k) && (!isText(step[k]) || step[k].length > SERVER_CHECK_LIMITS.text) && say(`${k}: text`));
    const counts = (...ks: string[]) => ks.forEach((k) => has(k) && !isCount(step[k]) && say(`${k}: a whole number`));
    const numbers = (...ks: string[]) => ks.forEach((k) => has(k) && typeof step[k] !== "number" && say(`${k}: a number`));
    const absent = () => has("absent") && step["absent"] !== true && say("absent: true");
    const place = () => has("at") && (!isText(step["at"]) || readPlace(step["at"]) === null) && say("at: a place such as $.items[0].name");
    const value = () => {
      if (has("type") && !TYPES.includes(String(step["type"]))) say(`type: ${TYPES.join(", ")}`);
      if (has("anyOrder") && !(step["anyOrder"] === true && Array.isArray(step["is"]))) say("anyOrder: true, with is a list");
      if (has("fields") && !(Array.isArray(step["fields"]) && step["fields"].every(isText))) say("fields: a list of names");
      counts("count"), numbers("min", "max");
    };
    const words = () => {
      texts("is", "has", "lacks"), counts("times");
      if (has("times") && !has("has")) say("times goes with has");
      for (const k of ["has", "lacks"]) if (step[k] === "") say(`${k}: empty`);
    };

    if (name === "request") requestProblems(step, say, saved), (last = "answer");
    if (name === "together") {
      const list = step["requests"];
      if (!Array.isArray(list) || list.length < 2 || list.length > SERVER_CHECK_LIMITS.together) return say(`requests: 2 to ${SERVER_CHECK_LIMITS.together}`);
      for (const r of list) {
        requestProblems(r, say, saved);
        if (isRecord(r)) for (const k of Object.keys(r)) if (!REQUEST.includes(k)) say(`a request has no ${k}`);
      }
      (last = "answers"), (answers = list.length);
    }
    if (name === "wait" && !(isCount(step["ms"]) && step["ms"] <= SERVER_CHECK_LIMITS.waitMs)) say(`ms: 0 to ${SERVER_CHECK_LIMITS.waitMs}`);
    if (name === "run") {
      if (has("args") && !(Array.isArray(step["args"]) && step["args"].length <= SERVER_CHECK_LIMITS.args && step["args"].every((a) => isText(a) && a.length <= 1000 && !a.includes("\0")))) say(`args: at most ${SERVER_CHECK_LIMITS.args} texts`);
      texts("stdin"), (last = "run");
    }
    if (["status", "header", "json", "body"].includes(name)) {
      if (last !== "answer" && last !== "answers") say(`${name}: no request before it`);
      if (has("of") && !(last === "answers" && isCount(step["of"]) && step["of"] < answers)) say("of: the place of a request in the together before it, from 0");
    }
    if ((name === "output" || name === "exit") && last !== "run") say(`${name}: no run before it`);
    if (name === "status") {
      some("is", "oneOf", "not"), numbers("is", "not"), counts("times");
      if (has("oneOf") && !(Array.isArray(step["oneOf"]) && step["oneOf"].every((n) => Number.isInteger(n)))) say("oneOf: a list of statuses");
      if (has("times") && (last !== "answers" || has("of"))) say("times: of all the answers of a together");
    }
    if (name === "header") {
      if (!isText(step["name"]) || !/^[A-Za-z0-9-]{1,60}$/.test(step["name"])) say("name: a header's");
      some("is", "oneOf", "has", "lacks", "absent"), texts("is", "has", "lacks"), absent();
      if (has("oneOf") && !(Array.isArray(step["oneOf"]) && step["oneOf"].length > 0 && step["oneOf"].every(isText))) say("oneOf: a list of texts");
    }
    if (name === "json") some(...VALUE.filter((k) => k !== "anyOrder")), place(), value(), absent();
    if (name === "body" || name === "output" || name === "log") some(...TEXT.filter((k) => k !== "times" && fields.includes(k))), words();
    if (name === "output" && has("from") && step["from"] !== "stdout" && step["from"] !== "stderr") say("from: stdout or stderr");
    if (name === "exit") some("is", "not"), counts("is", "not");
    if (name === "file") {
      if (!isText(step["path"]) || !isServerPath(step["path"])) say("path: a file's name in the project's folder");
      some("is", "has", "lacks", "absent", ...(has("at") ? ["not", "fields", "count", "type", "min", "max"] : [])), place(), absent();
      if (has("at")) value();
      else {
        words();
        for (const k of ["not", "fields", "anyOrder", "count", "type", "min", "max"]) if (has(k)) say(`${k} goes with at`);
      }
    }
    if (name === "db") {
      if (!isText(step["in"]) || !/^[a-zA-Z][\w-]{0,60}$/.test(step["in"])) say("in: a collection's name");
      if (has("find") && !isRecord(step["find"])) say("find: a filter");
      if (has("has") && !isRecord(step["has"])) say("has: some of a document's fields");
      if (has("lacks") && !isRecord(step["lacks"]) && !isText(step["lacks"])) say("lacks: a field's name, or some of a document's fields");
      if (hasSeed === false) say("db: the setup has no seed, so there is no database");
      some("count", "min", "max", "has", "lacks"), counts("count", "min", "max");
    }
    if (name === "source") {
      if (!isText(step["file"]) || !isServerPath(step["file"])) say("file: one of the problem's files");
      some("has", "lacks"), texts("has", "lacks");
    }
  });
  if (!steps.some((s) => isRecord(s) && "expect" in s)) out.push("steps: nothing is expected");
  if (JSON.stringify(check).length > SERVER_CHECK_LIMITS.bytes) out.push(`over ${SERVER_CHECK_LIMITS.bytes / 1000} KB`);
  return out;
}

export function readServerCheck(text: string): ServerCheck | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return serverCheckProblems(parsed).length === 0 ? (parsed as ServerCheck) : null;
  } catch {
    return null;
  }
}

/** The steps a learner may ask for in one go, in the Requests panel. */
export const OWN_STEPS = 10;
/**
 * A learner's own requests (or runs) as a check the judge can do, or what is wrong with them. `ask` is a check's form with
 * its deeds alone: `{"cookies": true, "steps": [{"do": "request", "path": "/orders"}]}`; what an answer saves works in it too.
 */
export function ownServerCheck(ask: unknown, runs: ServerRuns): ServerCheck | { readonly problems: readonly string[] } {
  if (!isRecord(ask) || !Array.isArray(ask["steps"]) || ask["steps"].length === 0 || ask["steps"].length > OWN_STEPS) return { problems: [`steps: 1 to ${OWN_STEPS}`] };
  if (Object.keys(ask).some((k) => k !== "steps" && k !== "cookies")) return { problems: ["only cookies and steps"] };
  if (!ask["steps"].every((s) => isRecord(s) && "do" in s && !("say" in s) && isServerStep(s))) return { problems: ["steps: only what is to be done"] };
  // A check wants something expected: that nothing out there can fail.
  const check = { ...ask, title: { en: "Your request", hg: "Aapki request" }, steps: [...(ask["steps"] as unknown[]), runs === "server" ? { expect: "log", lacks: "\u0000\u0000" } : { expect: "exit", not: 256 }] };
  const problems = serverCheckProblems(check, runs);
  return problems.length > 0 ? { problems } : (check as unknown as ServerCheck);
}

// --- running one -----------------------------------------------------------------------------------------------------

/** A request ready to be sent: nothing left to fill in, nothing of what is expected. */
export interface ServerSent {
  readonly method: ServerMethod;
  readonly path: string;
  readonly headers: readonly (readonly [name: string, value: string])[];
  readonly body?: string;
}
export interface ServerAnswer {
  readonly status: number;
  /** As they came, names in lower case. */
  readonly headers: readonly (readonly [name: string, value: string])[];
  readonly body: string;
}
/** No answer: too slow, closed or refused, too long, or not HTTP. */
export interface ServerSilence {
  readonly failed: "slow" | "closed" | "large" | "bad";
  readonly detail: string;
}
export interface ServerRan {
  readonly stdout: string;
  readonly stderr: string;
  /** Null when a signal ended it. */
  readonly exit: number | null;
  readonly stopped?: "slow" | "large";
}

/** A learner's server, already started and listening, or a program ready to run. */
export interface ServerHost {
  /** One request, or several at once; an answer for each, in their order. */
  send(requests: readonly ServerSent[]): Promise<readonly (ServerAnswer | ServerSilence)[]>;
  /** Stops and starts it on the same files and database; the words for why it did not come up, else null. */
  restart(): Promise<WebWords | null>;
  run(args: readonly string[], stdin: string): Promise<ServerRan>;
  /** Everything it has written since the check began. */
  log(): string;
  /** How it ended, or null while it runs. */
  ended(): { readonly exit: number | null } | null;
  /** A file's text; null when there is none. `again`: as it is now, whatever an earlier look saw. */
  file(path: string, again?: boolean): Promise<string | null>;
  /** The documents a filter finds, in plain extended JSON (relaxed); it throws when the database refuses or has stopped. */
  find(collection: string, filter: Readonly<Record<string, unknown>>): Promise<readonly unknown[]>;
  sleep(ms: number): Promise<void>;
  /** A step that is not a server problem's (its browser's: page-steps.ts), saved names filled in: what is wrong, or null. */
  other?(step: unknown): Promise<WebWords | null>;
}

/** What a learner may see of a check afterwards: each request with its answer, or each run with its output. */
export type ServerSeen =
  | { readonly step: number; readonly request: ServerSent; readonly answer?: ServerAnswer; readonly failed?: ServerSilence["failed"] }
  | { readonly step: number; readonly run: { readonly args: readonly string[]; readonly stdin: string }; readonly ran: ServerRan };
/** What a problem's database held when a check ended, by collection: how many documents, and the first of them in extended JSON. */
export type ServerDatabaseView = Readonly<Record<string, { readonly count: number; readonly docs: readonly unknown[] }>>;
export interface ServerOutcome {
  readonly ok: boolean;
  readonly step?: number;
  readonly message?: WebWords;
  readonly seen: readonly ServerSeen[];
}

type Bad = WebWords | null;
const words = (en: string, hg: string): WebWords => ({ en, hg });
const cut = (s: string, n = 160): string => (s.length > n ? `${s.slice(0, n - 1)}…` : s);
const shown = (v: unknown): string => (v === undefined ? "nothing" : cut(JSON.stringify(v) ?? "nothing"));
const wanted = (what: string, want: string, got: string): WebWords => words(`${what}: expected ${want}, got ${got}.`, `${what}: ${want} chahiye tha, mila ${got}.`);

/** The most that saved values may put into one step, in letters: as much as one answer may hold. */
const FILLED = 1024 * 1024;
/** What saved values have put into a step so far. */
interface Filled {
  size: number;
}
class FilledTooLong extends Error {}
const count = (filled: Filled, size: number): void => {
  if ((filled.size += size) > FILLED) throw new FilledTooLong();
};

/** `value` with every `{{name}}` filled: a text that is one alone becomes the saved value itself, number or whatever it is. */
function fill<T>(value: T, saved: ReadonlyMap<string, unknown>, filled: Filled): T {
  if (typeof value === "string") {
    const whole = /^\{\{(\w+)\}\}$/.exec(value);
    if (whole !== null && saved.has(whole[1]!)) {
      const v = saved.get(whole[1]!);
      // Written out as often as it is named, once the step is sent.
      count(filled, typeof v === "string" ? v.length : JSON.stringify(v).length);
      return v as T;
    }
    return text(value, saved, filled) as T;
  }
  if (Array.isArray(value)) return value.map((v: unknown) => fill(v, saved, filled)) as T;
  if (isRecord(value)) return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, fill(v, saved, filled)])) as T;
  return value;
}
const text = (value: string, saved: ReadonlyMap<string, unknown>, filled: Filled): string =>
  value.replace(SAVED, (all, name: string) => {
    const v = saved.get(name);
    if (v === undefined) return all;
    const said = typeof v === "string" ? v : JSON.stringify(v);
    count(filled, said.length);
    return said;
  });

/** The value at a place; undefined when it is not there. After `[*]` it is the list of what each element has there. */
export function valueAt(root: unknown, at: string): unknown {
  const walk = (from: unknown, place: NonNullable<ReturnType<typeof readPlace>>): unknown => {
    let now = from;
    for (const [i, part] of place.entries()) {
      if (part.all === true) return Array.isArray(now) ? now.map((v: unknown) => walk(v, place.slice(i + 1))) : undefined;
      if (part.index !== undefined) now = Array.isArray(now) ? (now as unknown[]).at(part.index) : undefined;
      else now = isRecord(now) && Object.hasOwn(now, part.key!) ? now[part.key!] : undefined;
    }
    return now;
  };
  return walk(root, readPlace(at) ?? []);
}

export function sameJson(a: unknown, b: unknown): boolean {
  if (Array.isArray(a) && Array.isArray(b)) return a.length === b.length && a.every((v, i) => sameJson(v, b[i]));
  if (isRecord(a) && isRecord(b)) {
    const keys = Object.keys(a);
    return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && sameJson(a[k], b[k]));
  }
  return a === b;
}
/** Whether `got` holds `want`: see `Value.has`. */
export function holdsJson(got: unknown, want: unknown): boolean {
  if (typeof got === "string") return typeof want === "string" && got.includes(want);
  if (Array.isArray(got)) return Array.isArray(want) ? want.every((w) => got.some((g) => part(g, w))) : got.some((g) => part(g, want));
  if (isRecord(got)) return typeof want === "string" ? Object.hasOwn(got, want) : part(got, want);
  return got === want;
}
/** An object with at least these fields; anything else whole. */
const part = (got: unknown, want: unknown): boolean =>
  isRecord(got) && isRecord(want) ? Object.keys(want).every((k) => Object.hasOwn(got, k) && part(got[k], want[k])) : Array.isArray(got) && Array.isArray(want) ? got.length === want.length && got.every((g, i) => part(g, want[i])) : sameJson(got, want);

const typeOf = (v: unknown): string => (v === null ? "null" : Array.isArray(v) ? "array" : typeof v);

const elements = (n: number): string => (n === 1 ? "1 element" : `${n} elements`);
/** The first place where two values are not the same, in the order the check writes them: a whole answer beside another says little. */
function differs(what: string, got: unknown, want: unknown): Bad {
  if (sameJson(got, want)) return null;
  if (Array.isArray(got) && Array.isArray(want)) {
    if (got.length !== want.length) return wanted(what, elements(want.length), elements(got.length));
    const i = want.findIndex((w, n) => !sameJson(got[n], w));
    return differs(`${what}[${i}]`, got[i], want[i]);
  }
  if (isRecord(got) && isRecord(want)) {
    const inside = (key: string) => what + (/^[\p{L}_$][\p{L}\p{N}_$-]*$/u.test(key) ? `.${key}` : `[${JSON.stringify(key)}]`);
    for (const key of Object.keys(want)) {
      if (!Object.hasOwn(got, key)) return words(`${inside(key)} is not there.`, `${inside(key)} nahi hai.`);
      const wrong = differs(inside(key), got[key], want[key]);
      if (wrong !== null) return wrong;
    }
    const more = Object.keys(got).find((key) => !Object.hasOwn(want, key))!;
    return words(`${inside(more)} should not be there; it is ${shown(got[more])}.`, `${inside(more)} hona hi nahi chahiye; abhi ${shown(got[more])} hai.`);
  }
  return wanted(what, shown(want), shown(got));
}

function valueProblem(what: string, got: unknown, step: Value): Bad {
  if (step.absent === true) return got === undefined ? null : words(`${what} should not be there; it is ${shown(got)}.`, `${what} hona hi nahi chahiye; abhi ${shown(got)} hai.`);
  if (got === undefined) return words(`${what} is not there.`, `${what} nahi hai.`);
  if ("is" in step) {
    let same = sameJson(got, step.is);
    if (!same && step.anyOrder === true && Array.isArray(got) && Array.isArray(step.is) && got.length === step.is.length) {
      const left: unknown[] = [...got];
      same = step.is.every((w: unknown) => {
        const at = left.findIndex((g) => sameJson(g, w));
        if (at >= 0) left.splice(at, 1);
        return at >= 0;
      });
    }
    if (!same) return step.anyOrder === true ? wanted(what, shown(step.is), shown(got)) : (differs(what, got, step.is) ?? wanted(what, shown(step.is), shown(got)));
  }
  if ("not" in step && sameJson(got, step.not)) return words(`${what} should not be ${shown(step.not)}.`, `${what} ${shown(step.not)} nahi hona chahiye.`);
  if ("has" in step && !holdsJson(got, step.has)) return words(`${what} should hold ${shown(step.has)}; it is ${shown(got)}.`, `${what} me ${shown(step.has)} hona chahiye; abhi ${shown(got)} hai.`);
  if ("lacks" in step && holdsJson(got, step.lacks)) return words(`${what} should not hold ${shown(step.lacks)}.`, `${what} me ${shown(step.lacks)} nahi hona chahiye.`);
  if (step.fields !== undefined) {
    const names = isRecord(got) ? Object.keys(got) : null;
    if (names === null || names.length !== step.fields.length || !step.fields.every((f) => names.includes(f))) return wanted(what, `the fields ${step.fields.join(", ")}`, names === null ? typeOf(got) : names.join(", ") || "none");
  }
  if (step.count !== undefined && !(Array.isArray(got) && got.length === step.count)) return wanted(what, `a list of ${step.count}`, Array.isArray(got) ? `a list of ${got.length}` : typeOf(got));
  if (step.type !== undefined && !(typeOf(got) === step.type || (step.type === "integer" && Number.isInteger(got)))) return wanted(what, step.type, `${typeOf(got)} (${shown(got)})`);
  if (step.min !== undefined && !(typeof got === "number" && got >= step.min)) return wanted(what, `at least ${step.min}`, shown(got));
  if (step.max !== undefined && !(typeof got === "number" && got <= step.max)) return wanted(what, `at most ${step.max}`, shown(got));
  return null;
}

/** What stands between the first `open` and the `close` after it. Each is looked for once: an answer may be 1 MB of anything. */
function within(body: string, open: RegExp, close: RegExp): string | null {
  const from = open.exec(body);
  if (from === null) return null;
  const rest = body.slice(from.index + from[0].length);
  const to = rest.search(close);
  return to < 0 ? null : rest.slice(0, to);
}
/** How far into that the first line is read: what is shown of it is far shorter. */
const PAGE_SAYS = 10_000;
/** What a web page says, for an answer that should have been JSON: Express puts its error in a <pre>, with the stack below. */
function pageSays(body: string): string | null {
  if (!/^\s*<(?:!doctype|html)/i.test(body)) return null;
  const inside = within(body, /<pre>/i, /<\/pre>/i) ?? within(body, /<title>/i, /<\/title>/i) ?? "";
  const plain = inside.slice(0, PAGE_SAYS).split(/<br|\n/i)[0]!;
  return withoutTags(plain).replace(/&(lt|gt|quot|#39|amp);/g, (_, e: string) => ({ lt: "<", gt: ">", quot: '"', "#39": "'", amp: "&" })[e]!).trim();
}
/** The text between the tags; a `<` that no `>` follows before the next one is text. */
const withoutTags = (html: string): string => html.split("<").map((part, i) => (i === 0 ? part : part.includes(">") ? part.slice(part.indexOf(">") + 1) : `<${part}`)).join("");

/**
 * Without the spaces at the ends of lines, and the empty lines at the end: no one sees them. A run of either is read from
 * its first letter alone: read again from each of them, a long one would hold the judge for hours.
 */
const tidy = (s: string): string => s.replace(/\r\n/g, "\n").replace(/(?<![ \t])[ \t]+$/gm, "").replace(/(?<!\n)\n+$/, "");
const quoted = (s: string): string => (s === "" ? "nothing" : JSON.stringify(cut(s, 300)));

function textProblem(what: string, got: string, step: Text): Bad {
  if (step.is !== undefined && tidy(got) !== tidy(step.is)) {
    const [mine, want] = [tidy(got).split("\n"), tidy(step.is).split("\n")];
    // Of several lines, the first that is not right.
    if (tidy(got) === "" || (mine.length === 1 && want.length === 1)) return wanted(what, quoted(want.join("\n")), quoted(mine.join("\n")));
    const i = Array.from({ length: Math.max(mine.length, want.length) }).findIndex((_, n) => mine[n] !== want[n]);
    const line = (l: string | undefined): string => (l === undefined ? "nothing" : l === "" ? "an empty line" : quoted(l));
    if (want[i] === undefined) return words(`${what}, line ${i + 1}: nothing more should come, got ${line(mine[i])}.`, `${what}, line ${i + 1}: iske aage kuch nahi hona chahiye tha, mila ${line(mine[i])}.`);
    return wanted(`${what}, line ${i + 1}`, line(want[i]), line(mine[i]));
  }
  if (step.has !== undefined && step.times !== undefined) {
    const n = got.split(step.has).length - 1;
    if (n !== step.times) return words(`${what} should have ${quoted(step.has)} ${step.times} times; it has it ${n} times.`, `${what} me ${quoted(step.has)} ${step.times} baar hona chahiye; abhi ${n} baar hai.`);
  } else if (step.has !== undefined && !got.includes(step.has)) return words(`${what} should have ${quoted(step.has)}; it is ${quoted(got)}.`, `${what} me ${quoted(step.has)} hona chahiye; abhi ${quoted(got)} hai.`);
  if (step.lacks !== undefined && got.includes(step.lacks)) return words(`${what} should not have ${quoted(step.lacks)}.`, `${what} me ${quoted(step.lacks)} nahi hona chahiye.`);
  return null;
}

const parsed = (body: string): { readonly value: unknown } | null => {
  try {
    return { value: JSON.parse(body) as unknown };
  } catch {
    return null;
  }
};
const headerOf = (a: ServerAnswer, name: string): string | undefined => {
  const all = a.headers.filter(([n]) => n === name.toLowerCase()).map(([, v]) => v);
  return all.length === 0 ? undefined : all.join(", ");
};

/** The value of a cookie an answer sets: the last, as a browser keeps it (one path's may be cleared before another's is set). */
const cookieOf = (a: ServerAnswer, name: string): string | undefined => a.headers.filter(([n, v]) => n === "set-cookie" && v.startsWith(`${name}=`)).at(-1)?.[1].slice(name.length + 1).split(";")[0];

/** The cookies of a check, as a browser keeps them for one site: by name and path, gone when they expire. */
class Jar {
  readonly #kept = new Map<string, { readonly name: string; readonly value: string; readonly path: string }>();
  take(answer: ServerAnswer, from: string): void {
    for (const [name, line] of answer.headers) {
      if (name !== "set-cookie") continue;
      const [pair = "", ...rest] = line.split(";").map((s) => s.trim());
      const eq = pair.indexOf("=");
      if (eq <= 0) continue;
      const about = new Map(rest.map((r) => [r.split("=")[0]!.toLowerCase(), r.includes("=") ? r.slice(r.indexOf("=") + 1) : ""]));
      const own = from.split("?")[0]!;
      const path = about.get("path")?.startsWith("/") === true ? about.get("path")! : own.slice(0, Math.max(own.lastIndexOf("/"), 1));
      const age = about.get("max-age");
      const until = about.get("expires");
      const gone = age !== undefined && /^-?\d+$/.test(age) ? Number(age) <= 0 : until !== undefined && Date.parse(until) <= Date.now();
      const key = `${pair.slice(0, eq)};${path}`;
      if (gone) this.#kept.delete(key);
      else this.#kept.set(key, { name: pair.slice(0, eq), value: pair.slice(eq + 1), path });
    }
  }
  header(to: string): string {
    const own = to.split("?")[0]!;
    return [...this.#kept.values()]
      .filter((c) => own === c.path || own.startsWith(c.path.endsWith("/") ? c.path : `${c.path}/`))
      .sort((a, b) => b.path.length - a.path.length)
      .map((c) => `${c.name}=${c.value}`)
      .join("; ");
  }
}

function ready(r: ServerRequest, saved: ReadonlyMap<string, unknown>, jar: Jar | null): ServerSent {
  const filled: Filled = { size: 0 };
  // An address holds plain characters alone: a space or a letter with a mark is written as a browser writes it.
  const path = text(r.path, saved, filled).replace(/[^\x21-\x7e]+/g, (s) => [...new TextEncoder().encode(s)].map((b) => `%${b.toString(16).toUpperCase().padStart(2, "0")}`).join(""));
  const headers: [string, string][] = Object.entries(r.headers ?? {}).map(([n, v]) => [n.toLowerCase(), text(v, saved, filled)]);
  const add = (name: string, value: string) => headers.some(([n]) => n === name) || headers.push([name, value]);
  let body: string | undefined;
  if ("json" in r) (body = JSON.stringify(fill(r.json, saved, filled))), add("content-type", "application/json");
  else if (r.form !== undefined) (body = new URLSearchParams(Object.entries(r.form).map(([k, v]) => [k, text(v, saved, filled)])).toString()), add("content-type", "application/x-www-form-urlencoded");
  else if (r.body !== undefined) body = text(r.body, saved, filled);
  const cookies = jar?.header(path) ?? "";
  if (cookies !== "") add("cookie", cookies);
  return { method: r.method ?? "GET", path, headers, ...(body === undefined ? {} : { body }) };
}

/** What `seen` keeps of each text: far more than is ever shown of one, and far less than forty steps of whole answers. */
const SEEN_TEXT = 20_000;
/** A copy: a piece of a long text would keep the whole of it in memory. */
const kept = (s: string): string => (s.length > SEEN_TEXT ? JSON.parse(JSON.stringify(s.slice(0, SEEN_TEXT))) as string : s);
const brief = <T extends { readonly body?: string }>(of: T): T => (of.body === undefined || of.body.length <= SEEN_TEXT ? of : { ...of, body: kept(of.body) });

const line = (r: ServerSent): string => `${r.method} ${cut(r.path, 80)}`;
const SILENCE: Readonly<Record<ServerSilence["failed"], (r: string, detail: string) => WebWords>> = {
  slow: (r) => words(`${r} got no answer in ${SERVER_REQUEST_MS / 1000} seconds. Does every path send one?`, `${r} ka ${SERVER_REQUEST_MS / 1000} second me jawab nahi aaya. Kya har raaste par jawab bheja jaata hai?`),
  closed: (r) => words(`${r}: the connection was closed before a whole answer came.`, `${r}: poora jawab aane se pehle connection band ho gaya.`),
  large: (r) => words(`${r}: the answer is over 1 MB.`, `${r}: jawab 1 MB se bada hai.`),
  bad: (r, detail) => words(`${r} could not be done: ${cut(detail)}`, `${r} nahi ho paya: ${cut(detail)}`),
};

/** Does a check's steps on a server just started. It stops at the first that fails. */
export async function runServerCheck(check: ServerCheck, host: ServerHost, files: WebFiles, settleMs: number = SETTLE_MS): Promise<ServerOutcome> {
  const saved = new Map<string, unknown>();
  const jar = check.cookies === true ? new Jar() : null;
  const seen: ServerSeen[] = [];
  let sent: readonly ServerSent[] = [];
  let answers: readonly ServerAnswer[] = [];
  let ran: ServerRan | null = null;

  const died = (): Bad => {
    const end = host.ended();
    return end === null ? null : words(`The server stopped${end.exit === null ? "" : ` (exit code ${end.exit})`}. Its log says why.`, `Server ruk gaya${end.exit === null ? "" : ` (exit code ${end.exit})`}. Wajah uske log me hai.`);
  };

  const ask = async (step: number, requests: readonly ServerRequest[]): Promise<Bad> => {
    sent = requests.map((r) => ready(r, saved, jar));
    answers = [];
    const got = await host.send(sent);
    let wrong: Bad = null;
    sent.forEach((request, i) => {
      const answer = got[i]!;
      if ("failed" in answer) {
        seen.push({ step, request: brief(request), failed: answer.failed });
        wrong ??= SILENCE[answer.failed](line(request), answer.detail);
      } else {
        seen.push({ step, request: brief(request), answer: brief(answer) });
        jar?.take(answer, request.path);
      }
    });
    // The end of a process is known a moment after its connections close.
    if (wrong !== null) return await host.sleep(50), (died() ?? wrong);
    answers = got as readonly ServerAnswer[];
    for (const [i, r] of requests.entries()) {
      const answer = answers[i]!;
      for (const [name, from] of Object.entries(r.save ?? {})) {
        const value = from === "body" ? answer.body : from.startsWith("header:") ? headerOf(answer, from.slice(7)) : from.startsWith("cookie:") ? cookieOf(answer, from.slice(7)) : valueAt(parsed(answer.body)?.value, from);
        if (value === undefined) return words(`${line(sent[i]!)} answered ${answer.status} without ${from}, which the next steps need.`, `${line(sent[i]!)} ne ${answer.status} diya par ${from} nahi, jo aage chahiye.`);
        saved.set(name, value);
      }
    }
    return null;
  };

  const act = async (i: number, step: ServerAction): Promise<Bad> => {
    if (step.do === "request") return ask(i, [step]);
    if (step.do === "together") return ask(i, step.requests);
    if (step.do === "restart") return host.restart();
    if (step.do === "wait") return await host.sleep(step.ms), null;
    const filled: Filled = { size: 0 };
    const args = (step.args ?? []).map((a) => text(a, saved, filled));
    const stdin = text(step.stdin ?? "", saved, filled);
    ran = await host.run(args, stdin);
    seen.push({ step: i, run: { args, stdin: kept(stdin) }, ran: { ...ran, stdout: kept(ran.stdout), stderr: kept(ran.stderr) } });
    if (ran.stopped === "slow") return words(`The program did not end in ${SERVER_PROGRAM_MS / 1000} seconds.`, `Program ${SERVER_PROGRAM_MS / 1000} second me khatam nahi hua.`);
    if (ran.stopped === "large") return words("The program wrote over 1 MB.", "Program ne 1 MB se zyada likha.");
    return null;
  };

  const ofAnswer = (step: ServerExpectation, request: ServerSent, answer: ServerAnswer): Bad => {
    const what = line(request);
    if (step.expect === "status") {
      if (step.is !== undefined && answer.status !== step.is) return wanted(`${what} status`, String(step.is), String(answer.status));
      if (step.oneOf !== undefined && !step.oneOf.includes(answer.status)) return wanted(`${what} status`, step.oneOf.join(" / "), String(answer.status));
      return step.not !== undefined && answer.status === step.not ? words(`${what} should not answer ${step.not}.`, `${what} ka jawab ${step.not} nahi hona chahiye.`) : null;
    }
    if (step.expect === "header") {
      const got = headerOf(answer, step.name);
      const name = `${what} header ${step.name}`;
      if (step.absent === true) return got === undefined ? null : words(`${name} should not be sent.`, `${name} nahi bhejna chahiye.`);
      if (got === undefined) return step.is === undefined && step.has === undefined && step.oneOf === undefined ? null : words(`${name} is not there.`, `${name} nahi hai.`);
      if (step.is !== undefined && got.trim() !== step.is.trim()) return wanted(name, quoted(step.is), quoted(got));
      if (step.oneOf !== undefined && !step.oneOf.some((v) => v.trim() === got.trim())) return wanted(name, step.oneOf.map(quoted).join(" / "), quoted(got));
      // Names of types, tokens and cookies' options are written in either case.
      if (step.has !== undefined && !got.toLowerCase().includes(step.has.toLowerCase())) return words(`${name} should have ${quoted(step.has)}; it is ${quoted(got)}.`, `${name} me ${quoted(step.has)} hona chahiye; abhi ${quoted(got)} hai.`);
      return step.lacks !== undefined && got.toLowerCase().includes(step.lacks.toLowerCase()) ? words(`${name} should not have ${quoted(step.lacks)}.`, `${name} me ${quoted(step.lacks)} nahi hona chahiye.`) : null;
    }
    if (step.expect === "json") {
      const body = parsed(answer.body);
      const page = body === null ? pageSays(answer.body) : null;
      if (page !== null) return words(`${what} answered with a web page, not JSON${page === "" ? "" : `: ${quoted(page)}`}.`, `${what} ka jawab web page hai, JSON nahi${page === "" ? "" : `: ${quoted(page)}`}.`);
      if (body === null) return words(`${what} did not answer with JSON: ${quoted(answer.body)}.`, `${what} ka jawab JSON nahi hai: ${quoted(answer.body)}.`);
      return valueProblem(`${what} ${step.at ?? "$"}`, valueAt(body.value, step.at ?? "$"), step);
    }
    return step.expect === "body" ? textProblem(`${what} body`, answer.body, step) : null;
  };

  const look = async (step: ServerExpectation, again = false): Promise<Bad> => {
    switch (step.expect) {
      case "status":
      case "header":
      case "json":
      case "body": {
        if (step.expect === "status" && step.times !== undefined) {
          const n = answers.filter((a, i) => ofAnswer(step, sent[i]!, a) === null).length;
          const which = String(step.is ?? step.oneOf?.join(" / ") ?? `not ${step.not}`);
          return n === step.times ? null : words(`Of ${answers.length} requests at once, ${step.times} should get ${which}; ${n} did (${answers.map((a) => a.status).join(", ")}).`, `Ek saath ${answers.length} requests me se ${step.times} ko ${which} milna chahiye; ${n} ko mila (${answers.map((a) => a.status).join(", ")}).`);
        }
        for (const [i, a] of answers.entries()) {
          if (step.of !== undefined && step.of !== i) continue;
          const wrong = ofAnswer(step, sent[i]!, a);
          if (wrong !== null) return wrong;
        }
        return null;
      }
      case "log":
        return textProblem("The log", host.log(), step);
      case "running":
        return died();
      case "output":
        return textProblem(step.from === "stderr" ? "stderr" : "The output", (step.from === "stderr" ? ran?.stderr : ran?.stdout) ?? "", step);
      case "exit": {
        const got = ran?.exit ?? null;
        if (step.is !== undefined && got !== step.is) return wanted("Exit code", String(step.is), got === null ? "a crash" : String(got));
        return step.not !== undefined && got === step.not ? words(`The exit code should not be ${step.not}.`, `Exit code ${step.not} nahi hona chahiye.`) : null;
      }
      case "file": {
        const got = await host.file(step.path, again);
        if (step.absent === true) return got === null ? null : words(`${step.path} should not be there.`, `${step.path} nahi honi chahiye.`);
        if (got === null) return words(`There is no file ${step.path}.`, `${step.path} naam ki file nahi hai.`);
        if (step.at === undefined) return textProblem(step.path, got, step);
        const json = parsed(got);
        return json === null ? words(`${step.path} is not JSON.`, `${step.path} JSON nahi hai.`) : valueProblem(`${step.path} ${step.at}`, valueAt(json.value, step.at), step as Value);
      }
      case "db": {
        let got: readonly unknown[];
        try {
          got = await host.find(step.in, step.find ?? {});
        } catch (error) {
          const why = cut(error instanceof Error ? error.message : String(error));
          return words(`The database did not answer: ${why}`, `Database ne jawab nahi diya: ${why}`);
        }
        const what = `${step.in}${step.find === undefined ? "" : ` ${shown(step.find)}`}`;
        const n = `${got.length} documents`;
        if (step.count !== undefined && got.length !== step.count) return wanted(what, `${step.count} documents`, n);
        if (step.min !== undefined && got.length < step.min) return wanted(what, `at least ${step.min} documents`, n);
        if (step.max !== undefined && got.length > step.max) return wanted(what, `at most ${step.max} documents`, n);
        if (step.has !== undefined && !got.some((d) => holdsJson(d, step.has))) return words(`${what}: no document holds ${shown(step.has)}; found ${shown(got)}.`, `${what}: kisi document me ${shown(step.has)} nahi hai; mila ${shown(got)}.`);
        return step.lacks !== undefined && got.some((d) => holdsJson(d, step.lacks)) ? words(`${what}: a document holds ${shown(step.lacks)}, which should not be kept.`, `${what}: ek document me ${shown(step.lacks)} hai, jo nahi hona chahiye.`) : null;
      }
      case "source":
        return sourceProblem(step, files);
    }
  };

  const take = async (i: number, raw: ServerStep): Promise<Bad> => {
    let wrong: Bad;
    if (!isServerStep(raw)) {
      if (host.other === undefined) throw new Error("This check looks at a page, and there is no browser here");
      const { say: _say, ...rest } = raw;
      wrong = await host.other(fill(rest, saved, { size: 0 }));
    } else if ("do" in raw) wrong = await act(i, raw as ServerAction);
    else {
      const { say: _say, ...rest } = raw;
      const step = fill(rest as ServerExpectation, saved, { size: 0 });
      // A program has ended, and all it wrote is there.
      const late = step.expect === "log" || ((step.expect === "file" || step.expect === "db") && ran === null);
      // What should not be there may still be on its way, too.
      if (step.expect === "log" && (step.lacks !== undefined || step.times !== undefined)) await host.sleep(100);
      wrong = await look(step);
      // By the clock, for a look may itself take long.
      for (const until = Date.now() + settleMs; wrong !== null && late && Date.now() < until; ) {
        await host.sleep(50);
        wrong = await look(step, true);
      }
    }
    return wrong;
  };

  for (const [i, raw] of check.steps.entries()) {
    const wrong = await take(i, raw).catch((error: unknown): Bad => {
      if (!(error instanceof FilledTooLong)) throw error;
      return words("With the saved values filled in, this step is over 1 MB.", "Saved values bharne ke baad ye step 1 MB se bada ho jaata hai.");
    });
    if (wrong !== null) return { ok: false, step: i, message: raw.say ?? wrong, seen };
  }
  return { ok: true, seen };
}
