import { runWebCheck, type WebHost, type WebStep, type WebWords } from "./web-checks.js";
import type { WebFiles } from "./web-project.js";

/**
 * What a check does in the browser of a site that runs (a server's page, docs/content/SERVER-PROBLEM.md, or a Next.js
 * site's, NEXT-PROBLEM.md): a web problem's own steps (web-checks.ts), and these, which a site of several pages needs.
 */
export type PageOwnStep =
  /** Goes to an address of the site, as typed into the address bar. Cookies stay, the page's own state does not. */
  | { readonly do: "open"; readonly path: string }
  /** The browser's Back button. */
  | { readonly do: "back" }
  /** All the scripts the browser was given since the check's page opened, as one text: what a secret or a heavy part must not be in. */
  | { readonly expect: "scripts"; readonly has?: string; readonly lacks?: string }
  /** The path (with its query) in the address bar. */
  | { readonly expect: "address"; readonly is?: string; readonly has?: string };

const OWN: Readonly<Record<string, readonly string[]>> = { open: ["path"], back: [], address: ["is", "has"], scripts: ["has", "lacks"] };
const isText = (v: unknown): v is string => typeof v === "string";
/** An address of the site: a path, or one an earlier step saved. */
export const isSitePath = (v: unknown): v is string => isText(v) && /^(?:\/(?!\/)|\{\{)/.test(v) && v.length <= 500 && !/[\s\\]/.test(v);
const nameOf = (step: Readonly<Record<string, unknown>>): string => String("do" in step ? step["do"] : step["expect"]);
export const isPageOwnStep = (step: Readonly<Record<string, unknown>>): boolean => Object.hasOwn(OWN, nameOf(step));

/** What is wrong with one of these; its `say` is read with the web problem's steps. */
export function pageOwnProblems(step: Readonly<Record<string, unknown>>): string[] {
  const name = nameOf(step);
  const out = Object.keys(step).filter((k) => !["do", "expect", "say", ...OWN[name]!].includes(k)).map((k) => `${name} has no ${k}`);
  if (name === "open" && !("do" in step && isSitePath(step["path"]))) out.push("do open: a path, such as /rooms/2");
  if (name === "address" && !("expect" in step && (isText(step["is"]) || isText(step["has"])))) out.push("expect address: is or has");
  if (name === "back" && !("do" in step)) out.push("do: back");
  if (name === "scripts" && !("expect" in step && ["has", "lacks"].some((k) => isText(step[k]) && step[k] !== ""))) out.push("expect scripts: has or lacks");
  return out;
}

export interface SitePage extends WebHost {
  open(path: string): Promise<void>;
  address(): string;
  back(): Promise<void>;
  scripts(): string;
}

const cut = (s: string): string => (s.length > 120 ? `${s.slice(0, 117)}…` : s);

/** Does one step in the browser: what is wrong, or null. */
export async function runPageStep(step: WebStep | PageOwnStep, page: SitePage, files: WebFiles, settleMs: number): Promise<WebWords | null> {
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
  const outcome = await runWebCheck({ title: { en: "", hg: "" }, steps: [step as WebStep] }, page, files, settleMs);
  return outcome.ok ? null : outcome.message!;
}
