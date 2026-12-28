import { isNextPath } from "./next-project.js";
import { isServerStep, runServerCheck, serverCheckProblems, type ServerHost, type ServerOutcome, type ServerStep } from "./server-checks.js";
import { runWebCheck, webCheckProblems, type WebCheck, type WebHost, type WebStep, type WebWords } from "./web-checks.js";
import type { WebFiles } from "./web-project.js";

/**
 * A Next.js problem's checks (docs/content/NEXT-PROBLEM.md): the browser's steps of a web problem (web-checks.ts), the
 * request steps of a server problem (server-checks.ts), in any order, and two that a site of several pages needs.
 *
 * The page is opened at the first step that needs one: a check of requests alone opens none, and one that first sends a
 * request sees its effect.
 */
export type NextOwnStep =
  /** Goes to an address of the site, as typed into the address bar. Cookies stay, the page's own state does not. */
  | { readonly do: "open"; readonly path: string }
  /** The browser's Back button. */
  | { readonly do: "back" }
  /** All the scripts the browser was given since the check's page opened, as one text: what a secret or a heavy part must not be in. */
  | { readonly expect: "scripts"; readonly has?: string; readonly lacks?: string }
  /** The path (with its query) in the address bar. */
  | { readonly expect: "address"; readonly is?: string; readonly has?: string };

export type NextStep = WebStep | ServerStep | (NextOwnStep & { readonly say?: WebWords });

export interface NextCheck extends Omit<WebCheck, "steps"> {
  /** Where the page opens: `/` unless given. */
  readonly path?: string;
  /** This check changes what the server keeps: it gets the server as the build left it, and so does the check after it. */
  readonly fresh?: boolean;
  /** Keeps the cookies of one request step for the next. The browser always keeps its own. */
  readonly cookies?: boolean;
  readonly steps: readonly NextStep[];
}

const OWN: Readonly<Record<string, readonly string[]>> = { open: ["path"], back: [], address: ["is", "has"], scripts: ["has", "lacks"] };
/** A server problem's steps that have nothing to look at here: no command line, no database, no files of its own. */
const NOT_HERE = ["run", "output", "exit", "file", "db"];

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string";
const isPlace = (v: unknown): v is string => isText(v) && /^(?:\/(?!\/)|\{\{)/.test(v) && v.length <= 500 && !/[\s\\]/.test(v);
const nameOf = (step: Record<string, unknown>): string => String("do" in step ? step["do"] : step["expect"]);

/** What is wrong with a check; empty when nothing is. */
export function nextCheckProblems(check: unknown): string[] {
  if (!isRecord(check)) return ["a check is an object"];
  const { path, fresh, cookies, steps, title, width, height, ...rest } = check;
  const out: string[] = Object.keys(rest).map((k) => `${k}: not a field of a Next.js problem's check`);
  if (path !== undefined && (!isPlace(path) || path.startsWith("{"))) out.push("path: an address of the site, such as /rooms/2");
  if (fresh !== undefined && typeof fresh !== "boolean") out.push("fresh: true or false");
  if (!Array.isArray(steps)) return [...out, "steps: a list"];
  // Every step is read by its own kind's reader, in its place in the list; the other reader gets a harmless one there.
  const saved = new Set<string>();
  const server: unknown[] = [];
  const browser: unknown[] = [];
  steps.forEach((step: unknown, i) => {
    const say = (m: string) => out.push(`step ${i + 1}: ${m}`);
    let [forServer, forBrowser]: [unknown, unknown] = [{ expect: "running" }, { expect: "fits" }];
    if (!isRecord(step)) say("an object");
    else {
      const name = nameOf(step);
      // A file's name here is a Next.js project's, which the readers do not know.
      const read = name === "source" && isText(step["file"]) && isNextPath(step["file"]) ? { ...step, file: "a.txt" } : step;
      if (Object.hasOwn(OWN, name)) {
        for (const k of Object.keys(step)) if (!["do", "expect", "say", ...OWN[name]!].includes(k)) say(`${name} has no ${k}`);
        if (name === "open" && !("do" in step && isPlace(step["path"]))) say("do open: a path, such as /rooms/2");
        if (name === "address" && !("expect" in step && (isText(step["is"]) || isText(step["has"])))) say("expect address: is or has");
        if (name === "back" && !("do" in step)) say("do: back");
        if (name === "scripts" && !("expect" in step && ["has", "lacks"].some((k) => isText(step[k]) && step[k] !== ""))) say("expect scripts: has or lacks");
        // Its `say` is held to the same rule.
        if (step["say"] !== undefined) forBrowser = { expect: "fits", say: step["say"] };
      } else if (NOT_HERE.includes(name)) say(`${name} is not for a Next.js problem`);
      else if (isServerStep(step)) forServer = read;
      else forBrowser = read;
      if (forServer !== read) for (const m of JSON.stringify(step).matchAll(/\{\{([a-zA-Z_]\w{0,40})\}\}/g)) if (!saved.has(m[1]!)) say(`{{${m[1]}}}: nothing was saved under this name before`);
      for (const r of [step, ...(Array.isArray(step["requests"]) ? (step["requests"] as unknown[]) : [])]) if (isRecord(r) && isRecord(r["save"])) for (const k of Object.keys(r["save"])) saved.add(k);
    }
    server.push(forServer);
    browser.push(forBrowser);
  });
  out.push(...webCheckProblems({ title, ...(width === undefined ? {} : { width }), ...(height === undefined ? {} : { height }), steps: browser }));
  out.push(...serverCheckProblems({ title, ...(cookies === undefined ? {} : { cookies }), steps: server }));
  if (!steps.some((s) => isRecord(s) && "expect" in s)) out.push("steps: nothing is expected");
  return [...new Set(out)];
}

export function readNextCheck(text: string): NextCheck | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return nextCheckProblems(parsed).length === 0 ? (parsed as NextCheck) : null;
  } catch {
    return null;
  }
}

// --- running one -----------------------------------------------------------------------------------------------------

export interface NextPage extends WebHost {
  open(path: string): Promise<void>;
  address(): string;
  back(): Promise<void>;
  scripts(): string;
}
/** A site that is up. `page` is the check's page, opened at its path the first time it is asked for. */
export interface NextHost extends Pick<ServerHost, "send" | "restart" | "log" | "ended" | "sleep"> {
  page(): Promise<NextPage>;
}

const cut = (s: string): string => (s.length > 120 ? `${s.slice(0, 117)}…` : s);

/** Does a check's steps. It stops at the first that fails. */
export function runNextCheck(check: NextCheck, host: NextHost, files: WebFiles, settleMs: number): Promise<ServerOutcome> {
  const browser = async (step: WebStep | NextOwnStep): Promise<WebWords | null> => {
    const page = await host.page();
    if ("do" in step && step.do === "open") return await page.open(step.path), null;
    if ("do" in step && step.do === "back") return await page.back(), null;
    if ("expect" in step && step.expect === "scripts") {
      const { has, lacks } = step;
      for (let waited = 0; has !== undefined && !page.scripts().includes(has) && waited < settleMs; waited += 50) await page.sleep(50);
      if (has !== undefined && !page.scripts().includes(has)) return { en: `The browser's scripts do not have "${cut(has)}".`, hg: `Browser ki scripts me "${cut(has)}" nahi hai.` };
      return lacks !== undefined && page.scripts().includes(lacks) ? { en: `"${cut(lacks)}" is in a script sent to the browser.`, hg: `"${cut(lacks)}" browser ko bheji gayi script me hai.` } : null;
    }
    if ("expect" in step && step.expect === "address") {
      const right = () => (step.is === undefined || page.address() === step.is) && (step.has === undefined || page.address().includes(step.has));
      for (let waited = 0; !right() && waited < settleMs; waited += 50) await page.sleep(50);
      const want = step.is ?? `… ${step.has} …`;
      return right() ? null : { en: `The address should be ${want}; it is ${cut(page.address())}.`, hg: `Address ${want} hona chahiye; abhi ${cut(page.address())} hai.` };
    }
    const outcome = await runWebCheck({ title: check.title, steps: [step as WebStep] }, page, files, settleMs);
    return outcome.ok ? null : outcome.message!;
  };
  const none = (what: string) => () => Promise.reject(new Error(`A Next.js problem has no ${what}`));
  return runServerCheck(
    { title: check.title, ...(check.cookies === undefined ? {} : { cookies: check.cookies }), steps: check.steps as readonly ServerStep[] },
    { send: (r) => host.send(r), restart: () => host.restart(), log: () => host.log(), ended: () => host.ended(), sleep: (ms) => host.sleep(ms), run: none("command line"), file: none("files"), find: none("database"), other: (step) => browser(step as WebStep | NextOwnStep) },
    files,
  );
}
