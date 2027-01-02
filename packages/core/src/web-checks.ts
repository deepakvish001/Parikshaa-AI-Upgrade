import { isWebPath, webFileKind, type WebFiles } from "./web-project.js";
import { WEB_A11Y_RULES, type WebA11yRule, type WebProbeAnswer, type WebProbeOp, type WebRect, type WebSeen, type WebTarget } from "./web-probe.js";

/**
 * A web problem's checks (docs/content/WEB-PROBLEM.md): data, never a program. One check opens the learner's page afresh at a width,
 * does its steps in order (click, type, press…) and holds what it expects (text, value, style, layout, accessibility).
 *
 * `runWebCheck` is the only judge of them. The Studio's Run gives it a preview frame, the web judge a page in Chromium
 * (`WebHost`), so both read a check the same way; only the judge's answer counts.
 */

export interface WebWords {
  readonly en: string;
  readonly hg: string;
}

export type WebAction =
  | { readonly do: "click" | "dblclick" | "hover" | "focus"; readonly on: WebTarget }
  | { readonly do: "type"; readonly on: WebTarget; readonly text: string; /** Empties the field first. */ readonly clear?: boolean }
  /** A key by its name (`Enter`, `Escape`, `Tab`, `Shift+Tab`, `ArrowDown`, `Space`, `a`), on an element or on what has focus. */
  | { readonly do: "press"; readonly key: string; readonly on?: WebTarget }
  | { readonly do: "select"; readonly on: WebTarget; readonly value: string }
  /**
   * A press that is not let go at once: down on an element, moves (other steps may stand between), up where it then is. Real mouse
   * events, so only the judge does them. `at`: near the top edge, in the middle (unless given) or near the bottom edge of `to`;
   * or `x` and `y`, px from its top left corner. `steps`: how many moves on the way, 8 unless given.
   */
  | { readonly do: "pointerDown"; readonly on: WebTarget }
  | { readonly do: "pointerMove"; readonly to: WebTarget; readonly at?: "top" | "center" | "bottom"; readonly x?: number; readonly y?: number; readonly steps?: number }
  | { readonly do: "pointerUp" }
  | { readonly do: "wait"; readonly ms: number }
  | { readonly do: "resize"; readonly width: number };

export type WebExpectation =
  /** How many match. Without a number: at least one. */
  | { readonly expect: "count"; readonly on: WebTarget; readonly is?: number; readonly min?: number; readonly max?: number }
  | { readonly expect: "visible" | "hidden" | "focused" | "checked" | "unchecked" | "disabled" | "enabled"; readonly on: WebTarget }
  | { readonly expect: "text"; readonly on: WebTarget; readonly is?: string; readonly has?: string; readonly lacks?: string }
  /** The texts of every match, in the page's order. */
  | { readonly expect: "texts"; readonly on: WebTarget; readonly are: readonly string[] }
  | { readonly expect: "value"; readonly on: WebTarget; readonly is: string }
  | { readonly expect: "attr"; readonly on: WebTarget; readonly name: string; readonly is?: string; readonly has?: string; readonly absent?: boolean }
  /** A computed style: as written (`is`, `oneOf`, colours in any form the browser gives as rgb), or a number in px. */
  | { readonly expect: "style"; readonly on: WebTarget; readonly prop: string; readonly is?: string; readonly oneOf?: readonly string[]; readonly not?: string; readonly min?: number; readonly max?: number; readonly pseudo?: "::before" | "::after" }
  /** The size of every match, px. */
  | { readonly expect: "size"; readonly on: WebTarget; readonly minWidth?: number; readonly maxWidth?: number; readonly minHeight?: number; readonly maxHeight?: number }
  /** How the matches stand: all in one row, all in one column, or in a grid of so many columns; `gap` the space between, px. */
  | { readonly expect: "arranged"; readonly on: WebTarget; readonly as: "row" | "column" | "grid"; readonly columns?: number; readonly gap?: readonly [number, number] }
  /** The first match against another element. */
  | { readonly expect: "placed"; readonly on: WebTarget; readonly to: WebTarget; readonly as: "inside" | "above" | "below" | "leftOf" | "rightOf" | "centeredX" | "centeredY" | "alignedLeft" | "alignedRight" | "alignedTop" | "alignedBottom"; readonly within?: number }
  /** Nothing is wider than the screen. */
  | { readonly expect: "fits" }
  | { readonly expect: "a11y"; readonly rule: WebA11yRule }
  /** No error reached the console from the page's own scripts. */
  | { readonly expect: "noErrors" }
  /** Since it opened, the page has not sent a form, followed a link to another page, or opened one: `preventDefault` was called. */
  | { readonly expect: "stays" }
  /** A file's own text (comments taken out): for what a page cannot show, such as "no inline style". */
  | { readonly expect: "source"; readonly file: string; readonly has?: string; readonly lacks?: string };

export type WebStep = (WebAction | WebExpectation) & {
  /** What to tell the learner when this step fails, in place of the made sentence. */
  readonly say?: WebWords;
};

export interface WebCheck {
  /** What is checked, for the Tests panel. */
  readonly title: WebWords;
  /** The screen's width and height, px. */
  readonly width?: number;
  readonly height?: number;
  readonly steps: readonly WebStep[];
}

export const WEB_SCREEN = { width: 1024, height: 768 } as const;
export const WEB_CHECK_LIMITS = { steps: 40, checks: 30, bytes: 20_000, waitMs: 2_000, minWidth: 240, maxWidth: 1920 } as const;
/** How long an expectation is given to come true: a click's answer may take a frame or a short timer. */
export const WEB_SETTLE_MS = 1_000;
const STAYS_MS = 200;

/**
 * Which steps only the judge does: a script cannot make `:hover` true, nor press a pointer the browser knows of (which
 * `setPointerCapture` asks for). The Studio's Run says so and leaves the check.
 */
export const onlyOnJudge = (check: WebCheck): boolean => check.steps.some((s) => "do" in s && ["hover", "pointerDown", "pointerMove", "pointerUp"].includes(s.do));

// --- reading one -----------------------------------------------------------------------------------------------------

const ACTIONS: Readonly<Record<WebAction["do"], readonly string[]>> = {
  click: ["on"],
  dblclick: ["on"],
  hover: ["on"],
  focus: ["on"],
  type: ["on", "text", "clear"],
  press: ["key", "on"],
  select: ["on", "value"],
  pointerDown: ["on"],
  pointerMove: ["to", "at", "x", "y", "steps"],
  pointerUp: [],
  wait: ["ms"],
  resize: ["width"],
};
const EXPECTATIONS: Readonly<Record<WebExpectation["expect"], readonly string[]>> = {
  count: ["on", "is", "min", "max"],
  visible: ["on"],
  hidden: ["on"],
  focused: ["on"],
  checked: ["on"],
  unchecked: ["on"],
  disabled: ["on"],
  enabled: ["on"],
  text: ["on", "is", "has", "lacks"],
  texts: ["on", "are"],
  value: ["on", "is"],
  attr: ["on", "name", "is", "has", "absent"],
  style: ["on", "prop", "is", "oneOf", "not", "min", "max", "pseudo"],
  size: ["on", "minWidth", "maxWidth", "minHeight", "maxHeight"],
  arranged: ["on", "as", "columns", "gap"],
  placed: ["on", "to", "as", "within"],
  fits: [],
  a11y: ["rule"],
  noErrors: [],
  stays: [],
  source: ["file", "has", "lacks"],
};
/** Whether a step, by its name, is one of these. */
export const isWebStep = (step: object): boolean => ("do" in step ? Object.hasOwn(ACTIONS, String(step.do)) : "expect" in step && Object.hasOwn(EXPECTATIONS, String(step.expect)));
const PLACES = ["inside", "above", "below", "leftOf", "rightOf", "centeredX", "centeredY", "alignedLeft", "alignedRight", "alignedTop", "alignedBottom"];
const KEY = /^(?:Shift\+)?(?:Enter|Escape|Tab|Space|Backspace|Delete|Home|End|Arrow(?:Up|Down|Left|Right)|[\x21-\x7e])$/;

const isRecord = (v: unknown): v is Record<string, unknown> => typeof v === "object" && v !== null && !Array.isArray(v);
const isText = (v: unknown): v is string => typeof v === "string";
const isNumber = (v: unknown): v is number => typeof v === "number" && Number.isFinite(v);
const isWords = (v: unknown): v is WebWords => isRecord(v) && isText(v["en"]) && v["en"].trim() !== "" && isText(v["hg"]) && v["hg"].trim() !== "" && Object.keys(v).length === 2;

function targetProblem(v: unknown): string | null {
  if (!isRecord(v)) return "an object such as {css: \"button\"}";
  const keys = Object.keys(v);
  if (keys.some((k) => !["css", "role", "name", "label", "text", "nth"].includes(k))) return "only css, role, name, label, text and nth";
  if (!["css", "role", "label", "text"].some((k) => k in v)) return "css, role, label or text";
  if (keys.some((k) => (k === "nth" ? !Number.isInteger(v[k]) : !isText(v[k]) || v[k].trim() === ""))) return "words, and a whole number for nth";
  if ("name" in v && !("role" in v) && !("css" in v)) return "name goes with a role";
  return null;
}

/** What is wrong with a check; empty when nothing is. */
export function webCheckProblems(check: unknown): string[] {
  if (!isRecord(check)) return ["a check is an object"];
  const out: string[] = [];
  for (const k of Object.keys(check)) if (!["title", "width", "height", "steps"].includes(k)) out.push(`${k}: not a field of a check`);
  if (!isWords(check["title"])) out.push("title: {en, hg}");
  for (const [k, max] of [["width", WEB_CHECK_LIMITS.maxWidth], ["height", 2000]] as const) {
    const v = check[k];
    if (v !== undefined && (!Number.isInteger(v) || (v as number) < WEB_CHECK_LIMITS.minWidth || (v as number) > max)) out.push(`${k}: ${WEB_CHECK_LIMITS.minWidth} to ${max}`);
  }
  const steps = check["steps"];
  if (!Array.isArray(steps) || steps.length === 0 || steps.length > WEB_CHECK_LIMITS.steps) return [...out, `steps: 1 to ${WEB_CHECK_LIMITS.steps}`];
  steps.forEach((step: unknown, i) => {
    const say = (m: string) => out.push(`step ${i + 1}: ${m}`);
    if (!isRecord(step)) return say("an object");
    const kind = isText(step["do"]) ? "do" : "expect";
    const name = String(step[kind]);
    const table: Readonly<Record<string, readonly string[]>> = kind === "do" ? ACTIONS : EXPECTATIONS;
    if (("do" in step && "expect" in step) || !Object.hasOwn(table, name)) return say("one of do or expect, by a name the checks know");
    const fields = table[name]!;
    for (const k of Object.keys(step)) if (k !== kind && k !== "say" && !fields.includes(k)) say(`${name} has no ${k}`);
    if (step["say"] !== undefined && !isWords(step["say"])) say("say: {en, hg}");
    if (fields.includes("on") && (step["on"] !== undefined || name !== "press")) {
      const bad = targetProblem(step["on"]);
      if (bad !== null) say(`on: ${bad}`);
    }
    const has = (k: string) => step[k] !== undefined;
    const text = (k: string) => has(k) && (!isText(step[k]) || step[k].length > 2000) && say(`${k}: text`);
    const number = (k: string) => has(k) && !isNumber(step[k]) && say(`${k}: a number`);
    const some = (...ks: string[]) => ks.some(has) || say(`${name}: needs ${ks.join(" or ")}`);
    if (name === "type") some("text"), text("text");
    if (name === "press" && !(isText(step["key"]) && KEY.test(step["key"]))) say("key: Enter, Escape, Tab, Shift+Tab, Space, an arrow or one character");
    if (name === "pointerMove") {
      const bad = targetProblem(step["to"]);
      if (bad !== null) say(`to: ${bad}`);
      if (has("at") && !["top", "center", "bottom"].includes(String(step["at"]))) say("at: top, center or bottom");
      if (has("x") !== has("y") || (has("x") && has("at"))) say("x and y go together, and in place of at");
      number("x"), number("y");
      if (has("steps") && !(Number.isInteger(step["steps"]) && (step["steps"] as number) >= 1 && (step["steps"] as number) <= 60)) say("steps: 1 to 60");
    }
    if (name === "select" || name === "value") some(name === "select" ? "value" : "is"), text("value"), text("is");
    if (name === "wait" && !(isNumber(step["ms"]) && step["ms"] >= 0 && step["ms"] <= WEB_CHECK_LIMITS.waitMs)) say(`ms: 0 to ${WEB_CHECK_LIMITS.waitMs}`);
    if (name === "resize" && !(Number.isInteger(step["width"]) && (step["width"] as number) >= WEB_CHECK_LIMITS.minWidth && (step["width"] as number) <= WEB_CHECK_LIMITS.maxWidth)) say(`width: ${WEB_CHECK_LIMITS.minWidth} to ${WEB_CHECK_LIMITS.maxWidth}`);
    if (name === "count") for (const k of ["is", "min", "max"]) if (has(k) && !(Number.isInteger(step[k]) && (step[k] as number) >= 0)) say(`${k}: a whole number`);
    if (name === "text") some("is", "has", "lacks"), text("is"), text("has"), text("lacks");
    if (name === "texts" && !(Array.isArray(step["are"]) && step["are"].every(isText))) say("are: a list of texts");
    if (name === "attr") some("name"), text("name"), text("is"), text("has");
    if (name === "style") {
      if (!isText(step["prop"]) || !/^-?[a-z-]+$/.test(step["prop"])) say("prop: a CSS property, as in a stylesheet");
      some("is", "oneOf", "not", "min", "max"), text("is"), text("not"), number("min"), number("max");
      if (has("oneOf") && !(Array.isArray(step["oneOf"]) && step["oneOf"].every(isText))) say("oneOf: a list of values");
      if (has("pseudo") && step["pseudo"] !== "::before" && step["pseudo"] !== "::after") say("pseudo: ::before or ::after");
    }
    if (name === "size") some("minWidth", "maxWidth", "minHeight", "maxHeight"), number("minWidth"), number("maxWidth"), number("minHeight"), number("maxHeight");
    if (name === "arranged") {
      if (!["row", "column", "grid"].includes(String(step["as"]))) say("as: row, column or grid");
      if ((step["as"] === "grid") !== has("columns") || (has("columns") && !Number.isInteger(step["columns"]))) say("columns: with as grid, and only then");
      const gap = step["gap"];
      if (gap !== undefined && !(Array.isArray(gap) && gap.length === 2 && gap.every(isNumber))) say("gap: [least, most] px");
    }
    if (name === "placed") {
      const bad = targetProblem(step["to"]);
      if (bad !== null) say(`to: ${bad}`);
      if (!PLACES.includes(String(step["as"]))) say(`as: ${PLACES.join(", ")}`);
      number("within");
    }
    if (name === "a11y" && !(WEB_A11Y_RULES as readonly string[]).includes(String(step["rule"]))) say(`rule: ${WEB_A11Y_RULES.join(", ")}`);
    if (name === "source") {
      if (!isText(step["file"]) || !isWebPath(step["file"])) say("file: one of the problem's files");
      some("has", "lacks"), text("has"), text("lacks");
    }
  });
  // One press at a time, let go before the next.
  let down = false;
  steps.forEach((s: unknown, i) => {
    const does = isRecord(s) ? s["do"] : undefined;
    if (down ? does === "pointerDown" || does === "click" || does === "dblclick" : does === "pointerMove" || does === "pointerUp") out.push(`step ${i + 1}: ${String(does)} ${down ? "while the pointer is down" : "without a pointerDown before it"}`);
    if (does === "pointerDown") down = true;
    if (does === "pointerUp") down = false;
  });
  if (!steps.some((s) => isRecord(s) && "expect" in s)) out.push("steps: nothing is expected");
  if (JSON.stringify(check).length > WEB_CHECK_LIMITS.bytes) out.push(`over ${WEB_CHECK_LIMITS.bytes / 1000} KB`);
  return out;
}

export function readWebCheck(text: string): WebCheck | null {
  try {
    const parsed: unknown = JSON.parse(text);
    return webCheckProblems(parsed).length === 0 ? (parsed as WebCheck) : null;
  } catch {
    return null;
  }
}

// --- running one -----------------------------------------------------------------------------------------------------

/** The actions a host does; the rest (`wait`, `resize`) are its other methods. */
export type WebDeed = Exclude<WebAction, { readonly do: "wait" | "resize" }>;

export interface WebLeaving {
  readonly how: "form" | "link" | "script" | "window";
  /** The address it asked for, short. */
  readonly to: string;
}

/** A page to check, already opened on the learner's files at the check's size. */
export interface WebHost {
  probe(op: WebProbeOp): Promise<WebProbeAnswer>;
  /** Input as this host makes it; what stopped it, if anything did. `type`, `click` and the rest have a visible target. */
  act(action: WebDeed): Promise<Extract<WebProbeAnswer, { kind: "error" }> | null>;
  resize(width: number): Promise<void>;
  /** The page's uncaught errors so far. */
  errors(): readonly string[];
  /** Where the page tried to go first since it opened, or null: seen from outside the page, which cannot take it back. */
  left(): WebLeaving | null;
  sleep(ms: number): Promise<void>;
}

export interface WebOutcome {
  readonly ok: boolean;
  /** The step that failed, from 0. */
  readonly step?: number;
  readonly message?: WebWords;
}

const show = (t: WebTarget): string => {
  const nth = t.nth === undefined ? "" : t.nth < 0 ? " (last)" : ` (#${t.nth + 1})`;
  if (t.label !== undefined) return `field "${t.label}"${nth}`;
  if (t.role !== undefined) return `${t.role}${t.name === undefined ? "" : ` "${t.name}"`}${t.text === undefined ? "" : ` "${t.text}"`}${nth}`;
  return `${t.css === undefined ? "" : `\`${t.css}\``}${t.name === undefined ? "" : ` "${t.name}"`}${t.text === undefined ? "" : ` "${t.text}"`}${nth}`.trim();
};
const cut = (s: string): string => (s.length > 120 ? `${s.slice(0, 117)}…` : s);
const px = (n: number): string => `${Math.round(n)}px`;
const squash = (s: string): string => s.replace(/\s+/g, " ").trim();
/** Values the browser may space or case in its own way. Spaces first, so that a long run of them is read once. */
const css = (s: string): string => s.toLowerCase().replace(/["']/g, "").replace(/\s+/g, " ").replace(/ ?, ?/g, ", ").trim();

type Bad = WebWords | null;
const bad = (en: string, hg: string): WebWords => ({ en, hg });
const wanted = (what: string, want: string, got: string): WebWords => bad(`${what}: expected ${want}, got ${got}.`, `${what}: ${want} chahiye tha, mila ${got}.`);

const STOPPED: Readonly<Record<Extract<WebProbeAnswer, { kind: "error" }>["why"], (on: string, detail: string) => WebWords>> = {
  missing: (on) => bad(`No ${on} on the page.`, `Page par ${on} nahi mila.`),
  hidden: (on) => bad(`${on} is on the page but cannot be seen.`, `${on} page par hai, par dikhta nahi.`),
  disabled: (on) => bad(`${on} is disabled.`, `${on} disabled hai.`),
  selector: (on, detail) => bad(`Could not look for ${on}: ${detail}`, `${on} ko dhoondha nahi ja saka: ${detail}`),
  option: (on, detail) => bad(`${on} has no option ${detail}.`, `${on} me ${detail} option nahi hai.`),
  not_field: (on) => bad(`${on} is not a field to fill in.`, `${on} bharne wala field nahi hai.`),
};

/** Lines of boxes: those whose middles are within the shorter one's height of each other stand in one row. */
function rowsOf(rects: readonly WebRect[]): WebRect[][] {
  const rows: WebRect[][] = [];
  for (const r of [...rects].sort((a, b) => a.y - b.y || a.x - b.x)) {
    const row = rows.at(-1);
    const first = row?.[0];
    if (row !== undefined && first !== undefined && r.y + r.h / 2 < first.y + first.h && r.y < first.y + first.h - 1) row.push(r);
    else rows.push([r]);
  }
  for (const row of rows) row.sort((a, b) => a.x - b.x);
  return rows;
}

function arranged(step: Extract<WebExpectation, { expect: "arranged" }>, seen: readonly WebSeen[]): Bad {
  const on = show(step.on);
  if (seen.length < 2) return wanted(on, "2+", String(seen.length));
  const rows = rowsOf(seen.map((s) => s.rect));
  const widest = Math.max(...rows.map((r) => r.length));
  if (step.as === "row" && rows.length !== 1) return bad(`${on}: expected all in one row, they are in ${rows.length} rows.`, `${on}: sab ek row me chahiye the, abhi ${rows.length} rows me hain.`);
  if (step.as === "column" && widest !== 1) return bad(`${on}: expected one below the other, ${widest} stand side by side.`, `${on}: ek ke neeche ek chahiye the, abhi ${widest} saath-saath hain.`);
  if (step.as === "grid") {
    const full = Math.min(step.columns!, seen.length);
    if (widest !== full || rows.slice(0, -1).some((r) => r.length !== full)) return bad(`${on}: expected ${step.columns} columns, got ${widest}.`, `${on}: ${step.columns} column chahiye the, mile ${widest}.`);
  }
  if (step.gap !== undefined) {
    const gaps = [...rows.flatMap((r) => r.slice(1).map((b, i) => b.x - (r[i]!.x + r[i]!.w))), ...rows.slice(1).map((r, i) => Math.min(...r.map((b) => b.y)) - Math.max(...rows[i]!.map((b) => b.y + b.h)))];
    const off = gaps.find((g) => g < step.gap![0] - 1 || g > step.gap![1] + 1);
    if (off !== undefined) return wanted(`${on} (gap)`, step.gap[0] === step.gap[1] ? px(step.gap[0]) : `${px(step.gap[0])} to ${px(step.gap[1])}`, px(off));
  }
  return null;
}

function placed(step: Extract<WebExpectation, { expect: "placed" }>, a: WebRect, b: WebRect): Bad {
  const t = step.within ?? 2;
  const near = (x: number, y: number) => Math.abs(x - y) <= t;
  const ok = {
    inside: a.x >= b.x - t && a.y >= b.y - t && a.x + a.w <= b.x + b.w + t && a.y + a.h <= b.y + b.h + t,
    above: a.y + a.h <= b.y + t,
    below: a.y >= b.y + b.h - t,
    leftOf: a.x + a.w <= b.x + t,
    rightOf: a.x >= b.x + b.w - t,
    centeredX: near(a.x + a.w / 2, b.x + b.w / 2),
    centeredY: near(a.y + a.h / 2, b.y + b.h / 2),
    alignedLeft: near(a.x, b.x),
    alignedRight: near(a.x + a.w, b.x + b.w),
    alignedTop: near(a.y, b.y),
    alignedBottom: near(a.y + a.h, b.y + b.h),
  }[step.as];
  if (ok) return null;
  const [en, hg] = {
    inside: ["inside", "ke andar"],
    above: ["above", "ke upar"],
    below: ["below", "ke neeche"],
    leftOf: ["to the left of", "ke baayein"],
    rightOf: ["to the right of", "ke daayein"],
    centeredX: ["centred across", "ke beech me (left-right)"],
    centeredY: ["centred up and down in", "ke beech me (upar-neeche)"],
    alignedLeft: ["in line with the left edge of", "ke left kinare ki seedh me"],
    alignedRight: ["in line with the right edge of", "ke right kinare ki seedh me"],
    alignedTop: ["in line with the top edge of", "ke upar wale kinare ki seedh me"],
    alignedBottom: ["in line with the bottom edge of", "ke neeche wale kinare ki seedh me"],
  }[step.as] as [string, string];
  return bad(`${show(step.on)} should be ${en} ${show(step.to)}.`, `${show(step.on)} ko ${show(step.to)} ${hg} hona chahiye.`);
}

/** A text with a space for each stretch from `open` to the `close` after it. One that is never closed stays, and is looked for once. */
function without(text: string, open: string, close: string): string {
  let out = "";
  let from = 0;
  for (;;) {
    const at = text.indexOf(open, from);
    const end = at < 0 ? -1 : text.indexOf(close, at + open.length);
    if (end < 0) return out + text.slice(from);
    out += `${text.slice(from, at)} `;
    from = end + close.length;
  }
}
/** A file without its comments; strings are left as they are. */
const uncommented = (path: string, text: string): string => {
  const kind = webFileKind(path);
  if (kind === "html" || kind === "svg") return without(text, "<!--", "-->");
  const block = without(text, "/*", "*/");
  return ["js", "jsx", "ts", "tsx"].includes(kind) ? block.replace(/(^|[^:"'`\\])\/\/[^\n]*/g, "$1") : block;
};

/** What a file's own text lacks, or should not have. */
export function sourceProblem(step: { readonly file: string; readonly has?: string; readonly lacks?: string }, files: WebFiles): WebWords | null {
  const text = files[step.file];
  if (text === undefined) return bad(`There is no file ${step.file}.`, `${step.file} naam ki file nahi hai.`);
  // A space at an end counts (`" as "` is not in "last"); comments do not, but for the one kind that changes a build.
  const flat = (t: string): string => t.replace(/\s+/g, " ").toLowerCase();
  const holds = (what: string): boolean => (/@ts-/.test(what) ? flat(text) : flat(uncommented(step.file, text))).includes(flat(what));
  if (step.has !== undefined && !holds(step.has)) return bad(`${step.file} should use ${squash(step.has)}.`, `${step.file} me ${squash(step.has)} hona chahiye.`);
  if (step.lacks !== undefined && holds(step.lacks)) return bad(`${step.file} should not use ${squash(step.lacks)}.`, `${step.file} me ${squash(step.lacks)} nahi hona chahiye.`);
  return null;
}

const A11Y: Readonly<Record<WebA11yRule, WebWords>> = {
  labels: bad("A field has no label", "Kisi field ka label nahi hai"),
  alt: bad("An image has no alt", "Kisi image me alt nahi hai"),
  names: bad("A button or link has no name", "Kisi button ya link ka naam nahi hai"),
  headings: bad("The headings are out of order (one h1, no level skipped)", "Headings ka kram galat hai (ek hi h1, koi level chhoote nahi)"),
  lang: bad("<html> has no lang", "<html> par lang nahi hai"),
  title: bad("The page has no <title>", "Page ka <title> nahi hai"),
  landmark: bad("The page needs exactly one <main>", "Page me ek hi <main> hona chahiye"),
  ids: bad("An id is used twice", "Ek hi id do baar lagi hai"),
};

async function expectation(step: WebExpectation, host: WebHost, files: WebFiles): Promise<Bad> {
  if (step.expect === "noErrors") {
    const error = host.errors()[0];
    return error === undefined ? null : bad(`The page's script stopped with an error: ${cut(error)}`, `Page ki script error se ruk gayi: ${cut(error)}`);
  }
  if (step.expect === "stays") {
    // The browser starts to leave a moment after the click's own listeners have run.
    await host.sleep(STAYS_MS);
    const left = host.left();
    if (left === null) return null;
    return {
      form: bad("The form was sent, and the page would load again. Stop it in the submit listener with preventDefault().", "Form bhej diya gaya, aur page dobara load ho jaata. Submit listener me preventDefault() se roko."),
      link: bad(`The page followed a link to ${left.to}.`, `Page link se ${left.to} par chala gaya.`),
      script: bad(`The page's script went to ${left.to}.`, `Page ki script ${left.to} par chali gayi.`),
      window: bad("The page opened another window or tab.", "Page ne doosri window ya tab kholi."),
    }[left.how];
  }
  if (step.expect === "source") return sourceProblem(step, files);
  if (step.expect === "fits") {
    const page = await host.probe({ op: "page" });
    if (page.kind !== "page") return bad("The page did not answer.", "Page ne jawab nahi diya.");
    return page.scrollWidth <= page.clientWidth + 1 ? null : bad(`The page scrolls sideways: ${page.scrollWidth}px wide on a ${page.clientWidth}px screen.`, `Page sideways scroll karta hai: ${page.clientWidth}px ki screen par ${page.scrollWidth}px chauda.`);
  }
  if (step.expect === "a11y") {
    const said = await host.probe({ op: "a11y", rule: step.rule });
    if (said.kind !== "a11y") return bad("The page did not answer.", "Page ne jawab nahi diya.");
    const list = said.bad.slice(0, 3).join(", ");
    return said.bad.length === 0 ? null : bad(`${A11Y[step.rule].en}: ${list}.`, `${A11Y[step.rule].hg}: ${list}.`);
  }
  const on = show(step.on);
  const found = await host.probe({ op: "find", on: step.on, ...(step.expect === "style" ? { style: step.prop, ...(step.pseudo === undefined ? {} : { pseudo: step.pseudo }) } : {}) });
  if (found.kind === "error") return STOPPED[found.why](on, found.detail);
  if (found.kind !== "found") return bad("The page did not answer.", "Page ne jawab nahi diya.");
  const all = found.all;
  if (step.expect === "count") {
    const n = all.length;
    if (step.is !== undefined && n !== step.is) return wanted(on, String(step.is), String(n));
    if (step.max !== undefined && n > step.max) return wanted(on, `at most ${step.max}`, String(n));
    const min = step.min ?? (step.is === undefined && step.max === undefined ? 1 : 0);
    return n >= min ? null : min === 1 ? STOPPED.missing(on, "") : wanted(on, `at least ${min}`, String(n));
  }
  if (step.expect === "hidden") return all.some((s) => s.visible) ? bad(`${on} should not be seen now.`, `${on} abhi dikhna nahi chahiye.`) : null;
  if (step.expect === "texts") {
    const got = all.map((s) => s.text);
    const same = got.length === step.are.length && got.every((t, i) => t === squash(step.are[i]!));
    return same ? null : wanted(on, cut(JSON.stringify(step.are)), cut(JSON.stringify(got)));
  }
  const first = all[0];
  if (first === undefined) return STOPPED.missing(on, "");
  switch (step.expect) {
    case "visible":
      return first.visible ? null : STOPPED.hidden(on, "");
    case "focused":
      return first.focused ? null : bad(`${on} should have the focus.`, `Focus ${on} par hona chahiye.`);
    case "checked":
      return first.checked === true ? null : bad(`${on} should be checked.`, `${on} checked hona chahiye.`);
    case "unchecked":
      return first.checked === false ? null : bad(`${on} should not be checked.`, `${on} checked nahi hona chahiye.`);
    case "disabled":
      return first.disabled ? null : bad(`${on} should be disabled.`, `${on} disabled hona chahiye.`);
    case "enabled":
      return first.disabled ? STOPPED.disabled(on, "") : null;
    case "text":
      if (step.is !== undefined && first.text !== squash(step.is)) return wanted(on, `"${cut(step.is)}"`, `"${cut(first.text)}"`);
      if (step.has !== undefined && !first.text.toLowerCase().includes(squash(step.has).toLowerCase())) return wanted(on, `"… ${cut(step.has)} …"`, `"${cut(first.text)}"`);
      if (step.lacks !== undefined && first.text.toLowerCase().includes(squash(step.lacks).toLowerCase())) return bad(`${on} should not say "${cut(step.lacks)}".`, `${on} me "${cut(step.lacks)}" nahi hona chahiye.`);
      return null;
    case "value":
      return first.value === step.is ? null : wanted(on, `"${cut(step.is)}"`, first.value === null ? "no field" : `"${cut(first.value)}"`);
    case "attr": {
      const got = Object.hasOwn(first.attrs, step.name) ? first.attrs[step.name]! : null;
      const what = `${on} ${step.name}`;
      if (step.absent === true) return got === null ? null : bad(`${on} should not have ${step.name}.`, `${on} par ${step.name} nahi hona chahiye.`);
      if (got === null) return bad(`${on} has no ${step.name}.`, `${on} par ${step.name} nahi hai.`);
      if (step.is !== undefined && squash(got) !== squash(step.is)) return wanted(what, `"${cut(step.is)}"`, `"${cut(got)}"`);
      return step.has !== undefined && !got.toLowerCase().includes(step.has.toLowerCase()) ? wanted(what, `"… ${cut(step.has)} …"`, `"${cut(got)}"`) : null;
    }
    case "style": {
      for (const [i, got] of found.styles.entries()) {
        const what = `${on}${step.pseudo ?? ""}${found.styles.length > 1 ? ` (#${i + 1})` : ""} ${step.prop}`;
        const has = got === "" ? "nothing" : cut(got);
        if (step.is !== undefined && css(got) !== css(step.is)) return wanted(what, step.is, has);
        if (step.oneOf !== undefined && !step.oneOf.some((v) => css(v) === css(got))) return wanted(what, step.oneOf.join(" / "), has);
        if (step.not !== undefined && css(got) === css(step.not)) return bad(`${what} should not be ${step.not}.`, `${what} ${step.not} nahi hona chahiye.`);
        const n = Number.parseFloat(got);
        if (step.min !== undefined && !(n >= step.min - 0.01)) return wanted(what, `at least ${step.min}`, has);
        if (step.max !== undefined && !(n <= step.max + 0.01)) return wanted(what, `at most ${step.max}`, has);
      }
      return null;
    }
    case "size": {
      for (const { rect } of all) {
        if (step.minWidth !== undefined && rect.w < step.minWidth - 1) return wanted(`${on} width`, `at least ${px(step.minWidth)}`, px(rect.w));
        if (step.maxWidth !== undefined && rect.w > step.maxWidth + 1) return wanted(`${on} width`, `at most ${px(step.maxWidth)}`, px(rect.w));
        if (step.minHeight !== undefined && rect.h < step.minHeight - 1) return wanted(`${on} height`, `at least ${px(step.minHeight)}`, px(rect.h));
        if (step.maxHeight !== undefined && rect.h > step.maxHeight + 1) return wanted(`${on} height`, `at most ${px(step.maxHeight)}`, px(rect.h));
      }
      return null;
    }
    case "arranged":
      return arranged(step, all);
    case "placed": {
      const other = await host.probe({ op: "find", on: step.to });
      if (other.kind === "error") return STOPPED[other.why](show(step.to), other.detail);
      const to = other.kind === "found" ? other.all[0] : undefined;
      return to === undefined ? STOPPED.missing(show(step.to), "") : placed(step, first.rect, to.rect);
    }
  }
}

/** Does a check's steps on a page just opened. It stops at the first that fails. */
export async function runWebCheck(check: WebCheck, host: WebHost, files: WebFiles, settleMs: number = WEB_SETTLE_MS): Promise<WebOutcome> {
  for (const [i, step] of check.steps.entries()) {
    let wrong: Bad = null;
    if ("do" in step) {
      if (step.do === "wait") await host.sleep(step.ms);
      else if (step.do === "resize") await host.resize(step.width);
      else {
        // What it acts on may still be on its way, as what it expects may be.
        for (let waited = 0; ; waited += 50) {
          const stopped = await host.act(step);
          wrong = stopped === null ? null : STOPPED[stopped.why]("on" in step && step.on !== undefined ? show(step.on) : "to" in step ? show(step.to) : "the page", stopped.detail);
          if (stopped === null || !["missing", "hidden", "disabled"].includes(stopped.why) || waited >= settleMs) break;
          await host.sleep(50);
        }
      }
    } else {
      wrong = await expectation(step, host, files);
      for (let waited = 0; wrong !== null && step.expect !== "source" && step.expect !== "stays" && waited < settleMs; waited += 50) {
        await host.sleep(50);
        wrong = await expectation(step, host, files);
      }
    }
    if (wrong !== null) return { ok: false, step: i, message: step.say ?? wrong };
  }
  return { ok: true };
}
