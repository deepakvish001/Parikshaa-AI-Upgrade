import type { WebWords } from "./web-checks.js";
import { isWebPath } from "./web-project.js";

/**
 * A server problem's checks (docs/learn/WEB-STUDIO.md, part three): data, never a program. One check starts the learner's
 * program afresh, sends it requests in order and holds what it expects of the answers. A Node problem without a server
 * runs the program with arguments instead (`run`).
 *
 * `runServerCheck` is their only judge, and only the web judge has a host for it (`ServerHost`): the program is Node's,
 * which a browser is not. The program sees each request as it comes and nothing of what is expected.
 */

export type Json = null | boolean | number | string | readonly Json[] | { readonly [key: string]: Json };

export interface ServerRequest {
  readonly method: string;
  readonly path: string;
  readonly headers?: Readonly<Record<string, string>>;
  /** One of the three, or none. */
  readonly json?: Json;
  readonly form?: Readonly<Record<string, string>>;
  readonly body?: string;
  /** Parts of the answer kept for later steps, by name: `{"id": "$.id"}`, then `{{id}}`. `header:location` keeps a header. */
  readonly save?: Readonly<Record<string, string>>;
}

export type ServerAction =
  | ({ readonly do: "request" } & ServerRequest)
  /** Sent at the same moment: two who want the last seat. */
  | { readonly do: "together"; readonly requests: readonly ServerRequest[] }
  /** The program is ended and started again; what it wrote to a file stays, what it kept in memory is gone. */
  | { readonly do: "restart" }
  /** The program run to its end, in place of a server. `file` unless given is the entry. */
  | { readonly do: "run"; readonly args?: readonly string[]; readonly stdin?: string }
  | { readonly do: "wait"; readonly ms: number };

/** `nth`: which answer of `together`, from 0; without it, the last answer. */
export type ServerExpectation =
  | { readonly expect: "status"; readonly is?: number; readonly oneOf?: readonly number[]; readonly nth?: number }
  /** The statuses of `together`, in any order. */
  | { readonly expect: "statuses"; readonly are: readonly number[] }
  | { readonly expect: "header"; readonly name: string; readonly is?: string; readonly has?: string; readonly absent?: boolean; readonly nth?: number }
  /** A part of a JSON answer (`$.items[0].name`, `$.items[*].name` for a list of them). `has`: these keys, or this element, among others. */
  | { readonly expect: "json"; readonly at?: string; readonly is?: Json; readonly has?: Json; readonly not?: Json; readonly count?: number; readonly min?: number; readonly max?: number; readonly type?: JsonType; readonly absent?: boolean; readonly nth?: number }
  | { readonly expect: "body"; readonly is?: string; readonly has?: string; readonly lacks?: string; readonly nth?: number }
  /** What the program has printed, since the check began. */
  | { readonly expect: "log"; readonly has?: string; readonly lacks?: string }
  | { readonly expect: "running" }
  /** Of `run`: what it wrote to standard output (`is`: but for spaces at the ends of lines), and its exit code. */
  | { readonly expect: "output"; readonly is?: string; readonly has?: string; readonly lacks?: string }
  | { readonly expect: "exit"; readonly is: number }
  /** A file of the project, as the program has left it. */
  | { readonly expect: "file"; readonly file: string; readonly is?: string; readonly has?: string; readonly lacks?: string; readonly json?: Json; readonly absent?: boolean };

export type JsonType = "string" | "number" | "integer" | "boolean" | "array" | "object" | "null" | "date";
const JSON_TYPES: readonly JsonType[] = ["string", "number", "integer", "boolean", "array", "object", "null", "date"];

export type ServerStep = (ServerAction | ServerExpectation) & { readonly say?: WebWords };

export interface ServerCheck {
  readonly title: WebWords;
  /** What the program finds in `process.env`, beside PORT. */
  readonly env?: Readonly<Record<string, string>>;
  /** Cookies the program sets come back with the next request, as a browser sends them. */
  readonly cookies?: boolean;
  readonly steps: readonly ServerStep[];
}

export const SERVER_CHECK_LIMITS = { steps: 40, checks: 20, bytes: 20_000, waitMs: 2_000, together: 20 } as const;

// --- reading one -----------------------------------------------------------------------------------------------------

const ACTIONS: Readonly<Record<ServerAction["do"], readonly string[]>> = {
  request: ["method", "path", "headers", "json", "form", "body", "save"],
  together: ["requests"],
  restart: [],
  run: ["args", "stdin"],
  wait: ["ms"],
};
const EXPECTATIONS: Readonly<Record<ServerExpectation["expect"], readonly string[]>> = {
  status: ["is", "oneOf", "nth"],
  statuses: ["are"],
  header: ["name", "is", "has", "absent", "nth"],
  json: ["at", "is", "has", "not", "count", "min", "max", "type", "absent", "nth"],
  body: ["is", "has", "lacks", "nth"],
  log: ["has", "lacks"],
  running: [],
  output: ["is", "has", "lacks"],
  exit: ["is"],
  file: ["file", "is", "has", "lacks", "json", "absent"],
};
const METHODS = ["GET", "HEAD", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"];
const HEADER = /^[A-Za-z0-9!#$%&'*+.^_`|~-]{1,80}$/;
const NAME = /^[A-Za-z][A-Za-z0-9_]{0,30}$/;
/** `$`, then `.name`, `["a name"]`, `[0]`, `[-1]` or `[*]`. */
const PATH = /^\$(?:\.[A-Za-z_][\w-]*|\["[^"\\]{1,80}"\]|\[-?\d{1,4}\]|\[\*\])*$/;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string";
const isWords = (v: unknown): v is WebWords => isRecord(v) && isText(v["en"]) && v["en"].trim() !== "" && isText(v["hg"]) && v["hg"].trim() !== "" && Object.keys(v).length === 2;
const isTexts = (v: unknown): v is Record<string, string> => isRecord(v) && Object.values(v).every(isText);
const isWhole = (v: unknown, least: number, most: number): v is number => Number.isInteger(v) && (v as number) >= least && (v as number) <= most;

function requestProblems(r: unknown): string[] {
  if (!isRecord(r)) return ["a request is an object"];
  const out: string[] = [];
  if (!METHODS.includes(String(r["method"]))) out.push(`method: ${METHODS.join(", ")}`);
  if (!isText(r["path"]) || !/^\/[\x21-\x7e]{0,1999}$/.test(r["path"])) out.push("path: from / on, as it stands in an address (a space is %20)");
  const headers = r["headers"];
  if (headers !== undefined && !(isTexts(headers) && Object.entries(headers).every(([k, v]) => HEADER.test(k) && !/[\r\n\0]/.test(v)))) out.push("headers: names and texts");
  if (["json", "form", "body"].filter((k) => r[k] !== undefined).length > 1) out.push("one of json, form and body");
  if (r["form"] !== undefined && !isTexts(r["form"])) out.push("form: names and texts");
  if (r["body"] !== undefined && !isText(r["body"])) out.push("body: a text");
  const save = r["save"];
  if (save !== undefined && !(isTexts(save) && Object.entries(save).every(([k, v]) => NAME.test(k) && (PATH.test(v) || (v.startsWith("header:") && HEADER.test(v.slice(7))))))) out.push('save: {name: "$.path"} or {name: "header:name"}');
  return out;
}

/** What is wrong with a check; empty when nothing is. */
export function serverCheckProblems(check: unknown): string[] {
  if (!isRecord(check)) return ["a check is an object"];
  const out: string[] = [];
  for (const k of Object.keys(check)) if (!["title", "env", "cookies", "steps"].includes(k)) out.push(`${k}: not a field of a check`);
  if (!isWords(check["title"])) out.push("title: {en, hg}");
  const env = check["env"];
  if (env !== undefined && !(isTexts(env) && Object.keys(env).every((k) => /^[A-Z][A-Z0-9_]{0,40}$/.test(k) && !["PORT", "PATH", "HOME"].includes(k) && !k.startsWith("NODE_")))) out.push("env: NAMES and texts; not PORT, PATH, HOME or NODE_…");
  if (check["cookies"] !== undefined && typeof check["cookies"] !== "boolean") out.push("cookies: true or false");
  const steps = check["steps"];
  if (!Array.isArray(steps) || steps.length === 0 || steps.length > SERVER_CHECK_LIMITS.steps) return [...out, `steps: 1 to ${SERVER_CHECK_LIMITS.steps}`];
  const known = new Set<string>();
  let answers = 0;
  let ran = false;
  steps.forEach((step: unknown, i) => {
    const say = (m: string) => out.push(`step ${i + 1}: ${m}`);
    if (!isRecord(step)) return say("an object");
    const kind = isText(step["do"]) ? "do" : "expect";
    const name = String(step[kind]);
    const table: Readonly<Record<string, readonly string[]>> = kind === "do" ? ACTIONS : EXPECTATIONS;
    if (("do" in step && "expect" in step) || !Object.hasOwn(table, name)) return say("one of do or expect, by a name the checks know");
    for (const k of Object.keys(step)) if (k !== kind && k !== "say" && !table[name]!.includes(k)) say(`${name} has no ${k}`);
    if (step["say"] !== undefined && !isWords(step["say"])) say("say: {en, hg}");
    const { say: _say, ...rest } = step;
    for (const [, used] of JSON.stringify(rest).matchAll(/\{\{(\w+)\}\}/g)) if (!known.has(used!)) say(`{{${used}}} has not been saved yet`);
    const has = (k: string) => step[k] !== undefined;
    const some = (...ks: string[]) => ks.some(has) || say(`${name}: needs ${ks.join(" or ")}`);
    const texts = (...ks: string[]) => ks.forEach((k) => has(k) && (!isText(step[k]) || step[k].length > 4000) && say(`${k}: a text`));
    if (name === "request" || name === "together") {
      const all: unknown[] = name === "request" ? [rest] : Array.isArray(step["requests"]) ? step["requests"] : [];
      if (name === "together" && !(all.length >= 2 && all.length <= SERVER_CHECK_LIMITS.together)) say(`requests: 2 to ${SERVER_CHECK_LIMITS.together}`);
      for (const r of all) {
        requestProblems(r).forEach(say);
        if (name === "together" && isRecord(r)) for (const k of Object.keys(r)) if (!ACTIONS.request.includes(k)) say(`a request has no ${k}`);
        if (isRecord(r) && isRecord(r["save"])) Object.keys(r["save"]).forEach((k) => known.add(k));
      }
      answers = all.length;
    }
    if (name === "run") {
      ran = true;
      if (has("args") && !(Array.isArray(step["args"]) && step["args"].length <= 20 && step["args"].every((a) => isText(a) && !a.includes("\0")))) say("args: a list of texts");
      texts("stdin");
    }
    if (name === "wait" && !isWhole(step["ms"], 0, SERVER_CHECK_LIMITS.waitMs)) say(`ms: 0 to ${SERVER_CHECK_LIMITS.waitMs}`);
    if (["status", "statuses", "header", "json", "body"].includes(name) && answers === 0) say(`${name}: no request before it`);
    if (["output", "exit"].includes(name) && !ran) say(`${name}: no run before it`);
    if (has("nth") && !isWhole(step["nth"], 0, answers - 1)) say("nth: which of the requests sent together, from 0");
    const isStatus = (v: unknown) => isWhole(v, 100, 599);
    if (name === "status") {
      some("is", "oneOf");
      if ((has("is") && !isStatus(step["is"])) || (has("oneOf") && !(Array.isArray(step["oneOf"]) && step["oneOf"].length > 0 && step["oneOf"].every(isStatus)))) say("a status is 100 to 599");
    }
    if (name === "statuses" && !(Array.isArray(step["are"]) && step["are"].length === answers && step["are"].every(isStatus))) say("are: one status for each request sent together");
    if (name === "header") {
      if (!isText(step["name"]) || !HEADER.test(step["name"])) say("name: a header");
      some("is", "has", "absent"), texts("is", "has");
    }
    if (has("absent") && step["absent"] !== true) say("absent: true");
    if (name === "json") {
      if (has("at") && !(isText(step["at"]) && PATH.test(step["at"]))) say('at: $.name, $.list[0], $["a name"] or $.list[*].name');
      some("is", "has", "not", "count", "min", "max", "type", "absent");
      for (const k of ["min", "max"]) if (has(k) && !Number.isFinite(step[k])) say(`${k}: a number`);
      if (has("count") && !isWhole(step["count"], 0, 100_000)) say("count: a whole number");
      if (has("type") && !(JSON_TYPES as readonly unknown[]).includes(step["type"])) say(`type: ${JSON_TYPES.join(", ")}`);
    }
    if (name === "body" || name === "output") some("is", "has", "lacks"), texts("is", "has", "lacks");
    if (name === "log") some("has", "lacks"), texts("has", "lacks");
    if (name === "exit" && !isWhole(step["is"], 0, 255)) say("is: 0 to 255");
    if (name === "file") {
      if (!isText(step["file"]) || !isWebPath(step["file"])) say("file: a file's name as the Studio takes it");
      some("is", "has", "lacks", "json", "absent"), texts("is", "has", "lacks");
    }
  });
  const does = steps.filter(isRecord).map((s) => s["do"]);
  if (does.includes("run") && ["request", "together", "restart"].some((d) => does.includes(d))) out.push("steps: a check either runs the program to its end or sends it requests");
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

/**
 * One request of the learner's own (the Studio's Requests panel), as a check that expects only that the program lives:
 * sent as a check's are, with the same limits. `env` is the shown checks' own, or a program that needs it would not start.
 */
export function ownRequest(text: string, env: ServerCheck["env"]): ServerCheck | null {
  try {
    const { method, path, headers, json, body } = JSON.parse(text) as Partial<ServerRequest>;
    const request = { method, path, ...(headers === undefined ? {} : { headers }), ...(json === undefined ? {} : { json }), ...(body === undefined ? {} : { body }) } as ServerRequest;
    const check: ServerCheck = { title: { en: "Your request", hg: "Aapka request" }, ...(env === undefined ? {} : { env }), steps: [{ do: "request", ...request }, { expect: "running" }] };
    return serverCheckProblems(check).length === 0 ? check : null;
  } catch {
    return null;
  }
}

/** Whether a check runs the program to its end, and so starts no server. */
export const runsToEnd = (check: ServerCheck): boolean => check.steps.some((s) => "do" in s && s.do === "run");

// --- JSON ------------------------------------------------------------------------------------------------------------

const same = (a: unknown, b: unknown): boolean => {
  if (a === b) return true;
  if (Array.isArray(a) || Array.isArray(b)) return Array.isArray(a) && Array.isArray(b) && a.length === b.length && a.every((v, i) => same(v, b[i]));
  if (!isRecord(a) || !isRecord(b)) return false;
  const keys = Object.keys(a);
  return keys.length === Object.keys(b).length && keys.every((k) => Object.hasOwn(b, k) && same(a[k], b[k]));
};
/** Whether `got` holds `part`: an object's keys among others, each element of a list somewhere in a list, or one element. */
const holds = (got: unknown, part: unknown): boolean => {
  if (Array.isArray(got)) return Array.isArray(part) ? part.every((p) => got.some((g) => holds(g, p))) : got.some((g) => holds(g, part));
  if (isRecord(got) && isRecord(part)) return Object.keys(part).every((k) => Object.hasOwn(got, k) && holds(got[k], part[k]));
  if (isText(got) && isText(part)) return got.includes(part);
  return same(got, part);
};

/** The value at a path; `undefined` when there is none. `[*]` gives the list of what each element has there. */
export function jsonAt(value: unknown, path: string): unknown {
  const parts = [...path.matchAll(/\.([A-Za-z_][\w-]*)|\["([^"]*)"\]|\[(-?\d+|\*)\]/g)];
  const walk = (from: unknown, i: number): unknown => {
    const part = parts[i];
    if (part === undefined) return from;
    const [, plain, quoted, place] = part;
    if (place === "*") return Array.isArray(from) ? from.map((v) => walk(v, i + 1)).filter((v) => v !== undefined) : undefined;
    if (place !== undefined) return Array.isArray(from) ? walk(from.at(Number(place)), i + 1) : undefined;
    const key = plain ?? quoted!;
    return isRecord(from) && Object.hasOwn(from, key) ? walk(from[key], i + 1) : undefined;
  };
  return walk(value, 0);
}

const DATE = /^\d{4}-\d\d-\d\d(T\d\d:\d\d(:\d\d(\.\d+)?)?(Z|[+-]\d\d:?\d\d)?)?$/;
const isType = (v: unknown, type: JsonType): boolean =>
  ({
    string: isText(v),
    number: typeof v === "number",
    integer: Number.isInteger(v),
    boolean: typeof v === "boolean",
    array: Array.isArray(v),
    object: isRecord(v),
    null: v === null,
    date: isText(v) && DATE.test(v) && !Number.isNaN(Date.parse(v)),
  })[type];

// --- running one -----------------------------------------------------------------------------------------------------

export interface SentRequest {
  readonly method: string;
  readonly path: string;
  readonly headers: readonly (readonly [name: string, value: string])[];
  readonly body: string | null;
}
export type ServerAnswer =
  | { readonly status: number; readonly headers: readonly (readonly [name: string, value: string])[]; readonly body: string; readonly ms: number }
  | { readonly error: "late" | "long" | "refused" | "closed" | "bad" };
/** How the program came up, or did not. */
export type Started = "up" | "silent" | { readonly code: number } | { readonly memory: true };

/** The learner's program, already started when the check sends requests. */
export interface ServerHost {
  ask(requests: readonly SentRequest[]): Promise<readonly ServerAnswer[]>;
  restart(): Promise<Started>;
  /** Runs it to its end; `code` null when it had not ended in time. */
  run(args: readonly string[], stdin: string): Promise<{ readonly code: number | null; readonly output: string; readonly memory?: true }>;
  /** All it has printed so far, both outputs. */
  log(): Promise<string>;
  running(): Promise<boolean>;
  /** Null when there is none to read. */
  file(path: string): Promise<string | null>;
  sleep(ms: number): Promise<void>;
}

/** A request as it was sent and the answer it got: the learner sees these of a visible check. */
export interface Exchange {
  /** The step that sent it, from 0. */
  readonly step: number;
  readonly request: SentRequest;
  readonly answer: ServerAnswer;
}
export interface ServerOutcome {
  readonly ok: boolean;
  readonly step?: number;
  readonly message?: WebWords;
  readonly exchanges: readonly Exchange[];
}

const bad = (en: string, hg: string): WebWords => ({ en, hg });
const cut = (s: string, most = 120): string => (s.length > most ? `${s.slice(0, most - 1)}…` : s);
const json = (v: unknown): string => (v === undefined ? "nothing" : cut(JSON.stringify(v)));
const wanted = (what: string, want: string, got: string): WebWords => bad(`${what}: expected ${want}, got ${got}.`, `${what}: ${want} chahiye tha, mila ${got}.`);

const NO_ANSWER: Readonly<Record<Extract<ServerAnswer, { error: string }>["error"], (on: string) => WebWords>> = {
  late: (on) => bad(`${on}: no whole answer came in 5 seconds. Every path of a handler must end the response.`, `${on}: 5 second me poora jawab nahi aaya. Handler ka har raasta response khatam kare.`),
  long: (on) => bad(`${on}: the answer is over 1 MB.`, `${on}: jawab 1 MB se bada hai.`),
  refused: (on) => bad(`${on}: nothing listens any more. Did the program stop? Its log says why.`, `${on}: ab koi sun nahi raha. Kya program ruk gaya? Log me wajah hogi.`),
  closed: (on) => bad(`${on}: the connection was dropped before the whole answer came.`, `${on}: poora jawab aane se pehle connection toot gaya.`),
  bad: (on) => bad(`${on}: what came back is not a valid HTTP answer.`, `${on}: jo wapas aaya wo sahi HTTP jawab nahi hai.`),
};

/** Why a program is not there to be asked. */
export const notUp = (how: Exclude<Started, "up">): WebWords =>
  how === "silent"
    ? bad("The program did not start to listen in 10 seconds. It has to listen on process.env.PORT.", "Program ne 10 second me sunna shuru nahi kiya. Use process.env.PORT par listen karna hai.")
    : "memory" in how
      ? bad("The program took more than 256 MB of memory and was stopped.", "Program ne 256 MB se zyada memory li, isliye roka gaya.")
      : bad(`The program ended by itself (exit code ${how.code}) before it could be asked. Its log says why.`, `Program khud hi khatam ho gaya (exit code ${how.code}), sawaal se pehle. Log me wajah hogi.`);

type Saved = ReadonlyMap<string, unknown>;
const plain = (v: unknown): string => (isText(v) ? v : JSON.stringify(v) ?? "");
const filled = (text: string, saved: Saved, as: (value: string) => string = (v) => v): string => text.replace(/\{\{(\w+)\}\}/g, (all, name: string) => (saved.has(name) ? as(plain(saved.get(name))) : all));
/** A value with what was saved in it; a text that is nothing but `{{id}}` becomes the value itself, a number a number. */
const filledJson = (value: Json, saved: Saved): Json => {
  if (isText(value)) {
    const whole = /^\{\{(\w+)\}\}$/.exec(value)?.[1];
    return whole !== undefined && saved.has(whole) ? (saved.get(whole) as Json) : filled(value, saved);
  }
  if (Array.isArray(value)) return (value as readonly Json[]).map((v) => filledJson(v, saved));
  return isRecord(value) ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, filledJson(v as Json, saved)])) : value;
};

interface Cookie {
  readonly value: string;
  readonly path: string;
}
/** What a browser would do with an answer's cookies: kept by name, given up when they are over. */
function keepCookies(jar: Map<string, Cookie>, answer: Extract<ServerAnswer, { status: number }>): void {
  for (const [name, value] of answer.headers) {
    if (name.toLowerCase() !== "set-cookie") continue;
    const [pair = "", ...rest] = value.split(";");
    const at = pair.indexOf("=");
    if (at < 1) continue;
    const more = new Map(rest.map((r) => r.trim().split("=")).map(([k = "", ...v]) => [k.toLowerCase(), v.join("=")]));
    const age = more.has("max-age") ? Number(more.get("max-age")) : null;
    const over = age !== null ? age <= 0 : more.has("expires") && Date.parse(more.get("expires")!) <= Date.now();
    if (over) jar.delete(pair.slice(0, at).trim());
    else jar.set(pair.slice(0, at).trim(), { value: pair.slice(at + 1).trim(), path: more.get("path")?.startsWith("/") === true ? more.get("path")! : "/" });
  }
}
const cookiesFor = (jar: ReadonlyMap<string, Cookie>, path: string): string => {
  const at = path.replace(/[?#].*$/, "");
  return [...jar].filter(([, c]) => c.path === "/" || at === c.path || at.startsWith(c.path.endsWith("/") ? c.path : `${c.path}/`)).map(([name, c]) => `${name}=${c.value}`).join("; ");
};

function made(request: ServerRequest, saved: Saved, jar: ReadonlyMap<string, Cookie> | null): SentRequest {
  const own = Object.entries(request.headers ?? {}).map(([k, v]) => [k, filled(v, saved).replace(/[\r\n\0]/g, "")] as const);
  const named = new Set(own.map(([k]) => k.toLowerCase()));
  const path = filled(request.path, saved, encodeURIComponent);
  const body = request.json !== undefined ? JSON.stringify(filledJson(request.json, saved)) : request.form !== undefined ? new URLSearchParams(Object.entries(request.form).map(([k, v]) => [k, filled(v, saved)])).toString() : request.body === undefined ? null : filled(request.body, saved);
  const cookies = jar === null ? "" : cookiesFor(jar, path);
  const given: (readonly [string, string])[] = [["Host", "localhost"], ["Accept", "*/*"]];
  if (request.json !== undefined) given.push(["Content-Type", "application/json"]);
  if (request.form !== undefined) given.push(["Content-Type", "application/x-www-form-urlencoded"]);
  if (cookies !== "") given.push(["Cookie", cookies]);
  if (body !== null || ["POST", "PUT", "PATCH"].includes(request.method)) given.push(["Content-Length", String(new TextEncoder().encode(body ?? "").length)]);
  return { method: request.method, path, headers: [...given.filter(([k]) => !named.has(k.toLowerCase())), ...own], body };
}

const flat = (text: string): string => text.replace(/\r\n/g, "\n").replace(/[ \t]+$/gm, "").replace(/\n+$/, "");
function textual(what: string, got: string, step: { readonly is?: string; readonly has?: string; readonly lacks?: string }, saved: Saved): WebWords | null {
  if (step.is !== undefined && flat(got) !== flat(filled(step.is, saved))) return wanted(what, json(filled(step.is, saved)), json(got));
  if (step.has !== undefined && !got.includes(filled(step.has, saved))) return bad(`${what} should have ${json(filled(step.has, saved))}; it is ${json(got)}.`, `${what} me ${json(filled(step.has, saved))} hona chahiye; abhi hai ${json(got)}.`);
  if (step.lacks !== undefined && got.includes(filled(step.lacks, saved))) return bad(`${what} should not have ${json(filled(step.lacks, saved))}.`, `${what} me ${json(filled(step.lacks, saved))} nahi hona chahiye.`);
  return null;
}

function jsonWrong(step: Extract<ServerExpectation, { expect: "json" }>, on: string, body: string, saved: Saved): WebWords | null {
  let whole: unknown;
  try {
    whole = JSON.parse(body);
  } catch {
    return bad(`${on}: the answer is not JSON: ${json(body)}.`, `${on}: jawab JSON nahi hai: ${json(body)}.`);
  }
  const at = step.at ?? "$";
  const got = jsonAt(whole, at);
  const what = at === "$" ? `${on}, the JSON` : `${on}, ${at}`;
  if (step.absent === true) return got === undefined ? null : bad(`${what} should not be there; it is ${json(got)}.`, `${what} nahi hona chahiye; abhi hai ${json(got)}.`);
  if (got === undefined) return bad(`${what} is not in the answer: ${json(whole)}.`, `${what} jawab me nahi hai: ${json(whole)}.`);
  if (step.is !== undefined && !same(got, filledJson(step.is, saved))) return wanted(what, json(filledJson(step.is, saved)), json(got));
  if (step.not !== undefined && same(got, filledJson(step.not, saved))) return bad(`${what} should not be ${json(got)}.`, `${what} ${json(got)} nahi hona chahiye.`);
  if (step.has !== undefined && !holds(got, filledJson(step.has, saved))) return bad(`${what} should have ${json(filledJson(step.has, saved))}; it is ${json(got)}.`, `${what} me ${json(filledJson(step.has, saved))} hona chahiye; abhi hai ${json(got)}.`);
  if (step.type !== undefined && !isType(got, step.type)) return wanted(what, step.type === "date" ? "a date such as 2026-12-28T10:00:00Z" : `a value of type ${step.type}`, json(got));
  if (step.count !== undefined && !(Array.isArray(got) && got.length === step.count)) return wanted(what, `${step.count} elements`, Array.isArray(got) ? String(got.length) : json(got));
  if (step.min !== undefined && !(typeof got === "number" && got >= step.min)) return wanted(what, `at least ${step.min}`, json(got));
  if (step.max !== undefined && !(typeof got === "number" && got <= step.max)) return wanted(what, `at most ${step.max}`, json(got));
  return null;
}

/** Does a check's steps on a program just started. It stops at the first that fails. */
export async function runServerCheck(check: ServerCheck, host: ServerHost): Promise<ServerOutcome> {
  const saved = new Map<string, unknown>();
  const jar = check.cookies === true ? new Map<string, Cookie>() : null;
  const exchanges: Exchange[] = [];
  let last: readonly { readonly on: string; readonly answer: ServerAnswer }[] = [];
  let ran: { readonly code: number | null; readonly output: string; readonly memory?: true } | null = null;

  const send = async (step: number, requests: readonly ServerRequest[]): Promise<WebWords | null> => {
    const sent = requests.map((r) => made(r, saved, jar));
    const answers = await host.ask(sent);
    last = sent.map((r, i) => ({ on: `${r.method} ${cut(r.path, 60)}`, answer: answers[i]! }));
    sent.forEach((request, i) => exchanges.push({ step, request, answer: answers[i]! }));
    for (const [i, { on, answer }] of last.entries()) {
      if ("error" in answer) return NO_ANSWER[answer.error](on);
      if (jar !== null) keepCookies(jar, answer);
      for (const [name, from] of Object.entries(requests[i]!.save ?? {})) {
        let value: unknown;
        if (from.startsWith("header:")) value = answer.headers.find(([k]) => k.toLowerCase() === from.slice(7).toLowerCase())?.[1];
        else
          try {
            value = jsonAt(JSON.parse(answer.body), from);
          } catch {
            return bad(`${on}: the answer (status ${answer.status}) is not JSON: ${json(answer.body)}.`, `${on}: jawab (status ${answer.status}) JSON nahi hai: ${json(answer.body)}.`);
          }
        const where = from.startsWith("header:") ? `the header ${from.slice(7)}` : from;
        if (value === undefined) return bad(`${on}: ${where} is not in the answer (status ${answer.status}).`, `${on}: ${where} jawab (status ${answer.status}) me nahi hai.`);
        saved.set(name, value);
      }
    }
    return null;
  };

  const expected = async (step: ServerExpectation): Promise<WebWords | null> => {
    switch (step.expect) {
      case "running":
        return (await host.running()) ? null : bad("The program has stopped. One bad request must not end it.", "Program ruk gaya hai. Ek galat request se use band nahi hona chahiye.");
      case "log":
        return textual("The program's log", await host.log(), step, saved);
      case "output":
        return textual("The output", ran!.output, step, saved);
      case "exit":
        return ran!.code === step.is ? null : wanted("The exit code", String(step.is), String(ran!.code));
      case "file": {
        const text = await host.file(step.file);
        if (step.absent === true) return text === null ? null : bad(`${step.file} should not be there.`, `${step.file} nahi honi chahiye.`);
        if (text === null) return bad(`There is no file ${step.file} to read.`, `${step.file} naam ki file padhne ko nahi hai.`);
        if (step.json !== undefined) {
          try {
            const got: unknown = JSON.parse(text);
            if (!same(got, filledJson(step.json, saved))) return wanted(step.file, json(filledJson(step.json, saved)), json(got));
          } catch {
            return bad(`${step.file} is not JSON: ${json(text)}.`, `${step.file} JSON nahi hai: ${json(text)}.`);
          }
        }
        return textual(step.file, text, step, saved);
      }
      case "statuses": {
        const got = last.map(({ answer }) => ("status" in answer ? answer.status : 0)).sort((a, b) => a - b);
        const want = [...step.are].sort((a, b) => a - b);
        return same(got, want) ? null : wanted("The statuses, in any order", want.join(", "), got.join(", "));
      }
      default: {
        const { on, answer } = (step.nth === undefined ? last.at(-1) : last[step.nth])!;
        if ("error" in answer) return NO_ANSWER[answer.error](on);
        if (step.expect === "status") {
          const allowed = step.oneOf ?? [step.is!];
          return allowed.includes(answer.status) ? null : wanted(`${on}, the status`, allowed.join(" or "), `${answer.status}`);
        }
        if (step.expect === "json") return jsonWrong(step, on, answer.body, saved);
        if (step.expect === "body") return textual(`${on}, the answer`, answer.body, step, saved);
        const all = answer.headers.filter(([k]) => k.toLowerCase() === step.name.toLowerCase()).map(([, v]) => v);
        const what = `${on}, the header ${step.name}`;
        if (step.absent === true) return all.length === 0 ? null : bad(`${what} should not be sent.`, `${what} nahi bhejna chahiye.`);
        if (all.length === 0) return bad(`${what} is missing.`, `${what} nahi hai.`);
        if (step.is !== undefined && !all.includes(filled(step.is, saved))) return wanted(what, json(filled(step.is, saved)), json(all.join(", ")));
        const part = step.has === undefined ? undefined : filled(step.has, saved).toLowerCase();
        return part === undefined || all.some((v) => v.toLowerCase().includes(part)) ? null : wanted(what, `… ${part} …`, json(all.join(", ")));
      }
    }
  };

  for (const [i, step] of check.steps.entries()) {
    let wrong: WebWords | null = null;
    if ("expect" in step) wrong = await expected(step);
    else if (step.do === "request") wrong = await send(i, [step]);
    else if (step.do === "together") wrong = await send(i, step.requests);
    else if (step.do === "wait") await host.sleep(step.ms);
    else if (step.do === "restart") {
      const how = await host.restart();
      wrong = how === "up" ? null : notUp(how);
    } else {
      ran = await host.run(step.args ?? [], step.stdin ?? "");
      if (ran.memory === true) wrong = notUp({ memory: true });
      else if (ran.code === null) wrong = bad("The program did not end in 10 seconds.", "Program 10 second me khatam nahi hua.");
    }
    // A step's own words say what was wanted; that the program broke is told as it is.
    if (wrong !== null) return { ok: false, step: i, message: "expect" in step ? (step.say ?? wrong) : wrong, exchanges };
  }
  return { ok: true, exchanges };
}
