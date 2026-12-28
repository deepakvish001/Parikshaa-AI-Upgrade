import { existsSync, readdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { expect, test, type Page } from "@playwright/test";
import { BASE, SEED, SITE, asked, metric, onSite, type Fetched } from "./lib.js";
import { as, learner, post, signInPage } from "./learner.js";
import { ROOT, pick, seeded } from "./sample.js";

/**
 * T3, a lesson's code run on staging (STAGING-FINISH 3D; §9): one S1 lesson, by the seed, with a section whose C++ and
 * Java code the repository marks runnable, with the output it prints. Each of the two, as the lesson serves it, is
 * run through the learner's API (`POST /lessons/<lesson>/run`, lane 2C) on the section's own input, and must run to
 * its end and print exactly that output; then the C++ once more as a learner runs it, in the browser: the "Run"
 * beside the block (CodeRun.tsx, which the lesson page draws its text through), the side tab, its input box holding
 * the input the lesson gives the code (the "Input:" block publishing writes after it), "Run" with nothing typed, the
 * output: what a learner who only presses Run sees must be what the lesson says it prints.
 *
 * A run records nothing, but the learner is an account made on staging (learner.ts), so this runs only with
 * STAGING_T3=1, as the rest of T3. A run that the learner's run limit (429 `too_many_runs`) or a busy runner (503)
 * turns away is sent again after a wait, as the judge's submissions are; how long it waited goes into the report.
 */

test.describe.configure({ mode: "serial", retries: 0 });
test.skip(!asked("STAGING_T3"), "Signs a learner up on staging and runs a lesson's code: run with STAGING_T3=1 (at night IST)");

interface RepoCode {
  readonly language: "cpp" | "java";
  readonly src: string;
  readonly stdin: string;
  readonly output: string;
}

interface Picked {
  readonly lesson: string;
  readonly heading: string;
  readonly code: readonly [RepoCode, RepoCode];
}

type Json = Record<string, unknown>;
const str = (value: unknown): string => (typeof value === "string" ? value : "");
const list = (value: unknown): readonly Json[] => (Array.isArray(value) ? (value as Json[]) : []);

/** A code block's text: inline, or in a file of its own beside the item (`{ $file }`). */
function sourceOf(value: unknown, dir: string): string {
  if (typeof value === "string") return value;
  const file = str((value as Json | null)?.["$file"]);
  return file !== "" && existsSync(join(dir, file)) ? readFileSync(join(dir, file), "utf8") : "";
}

/** Each S1 lesson's first section with C++ and Java code marked runnable, with the output each prints. */
function candidates(): Picked[] {
  const base = join(ROOT, "content/launch/S1");
  const out: Picked[] = [];
  for (const chapter of existsSync(base) ? readdirSync(base).sort() : []) {
    const file = join(base, chapter, "lesson/item.json");
    if (!existsSync(file)) continue;
    const item = JSON.parse(readFileSync(file, "utf8")) as Json;
    for (const section of list(item["sections"])) {
      const code = (language: "cpp" | "java"): RepoCode | null => {
        const c = list(section["code"]).find((x) => x["lang"] === language && x["runnable"] === true && typeof x["expected_output"] === "string");
        const src = c === undefined ? "" : sourceOf(c["src"], dirname(file));
        return c === undefined || src === "" ? null : { language, src, stdin: str(c["stdin"]), output: str(c["expected_output"]) };
      };
      const cpp = code("cpp");
      const java = code("java");
      if (cpp !== null && java !== null) {
        out.push({ lesson: str(item["slug"]), heading: str(section["heading"]), code: [cpp, java] });
        break;
      }
    }
  }
  return out;
}

const all = candidates();
const picked = pick(all, 1, seeded(`lesson-run:${SEED}`))[0];

/** As publishing writes a block (content-publish.ts `fenced`): its code without the newlines at its end. */
const asServed = (src: string): string => src.replace(/\n+$/, "");
/** Output compared line by line, without the spaces at each line's end or the blank lines at the end. */
const lines = (text: string): string => text.replace(/\r\n?/g, "\n").split("\n").map((l) => l.trimEnd()).join("\n").replace(/\n+$/, "");

interface Outcome {
  readonly compiled: boolean;
  readonly compileOutput?: string;
  readonly results?: readonly { readonly status: string; readonly stdout: string; readonly stderr: string; readonly timeMs: number }[];
}

/** A run, sent again while staging asks to wait: the learner's run limit (429) and a busy runner (503) refuse before anything runs. */
async function ran(page: Page, token: string, lesson: string, body: object): Promise<{ got: Fetched; waitedMs: number }> {
  let waitedMs = 0;
  for (let attempt = 1; ; attempt += 1) {
    const got = await post(page, `/lessons/${lesson}/run`, token, body);
    if ((got.status !== 429 && got.status !== 503) || attempt === 6) return { got, waitedMs };
    const after = Number.parseInt(got.retryAfter ?? "", 10);
    const ms = Number.isFinite(after) && after > 0 ? Math.min(after, 60) * 1_000 : 6_000;
    await page.waitForTimeout(ms);
    waitedMs += ms;
  }
}

test("the plan: an S1 lesson with C++ and Java code that runs, and the output it prints", () => {
  metric("lessonRun.candidates", all.length);
  expect(picked, "an S1 lesson section with runnable C++ and Java code and their output (content/launch/S1)").toBeDefined();
  metric("lessonRun.lesson", `${picked!.lesson} (${picked!.heading})`);
});

for (const at of [0, 1] as const) {
  test(`the lesson's ${at === 0 ? "C++" : "Java"} code runs through the API and prints what the lesson says`, async ({ page }) => {
    test.setTimeout(240_000);
    test.skip(picked === undefined, "no S1 lesson with runnable C++ and Java code");
    const { lesson, code } = picked!;
    const c = code[at];
    await onSite(page);
    const me = await learner(page, "lesson-run");
    // The code run is the code the lesson serves.
    const view = await as(page, me.token, "GET", `/lessons/${lesson}`);
    expect(view.status, view.text.slice(0, 200)).toBe(200);
    const body = (JSON.parse(view.text) as { body: string; locked: boolean }).body.replace(/\r\n?/g, "\n");
    expect(body.includes(asServed(c.src)), `the served lesson ${lesson} holds its ${c.language} code as the repository has it`).toBe(true);

    const { got, waitedMs } = await ran(page, me.token, lesson, { language: c.language, source: c.src, ...(c.stdin === "" ? {} : { input: c.stdin }) });
    if (waitedMs > 0) metric("lessonRun.waitedMs", waitedMs);
    expect(got.status, got.text.slice(0, 300)).toBe(200);
    const outcome = JSON.parse(got.text) as Outcome;
    expect(outcome.compiled, outcome.compileOutput ?? "").toBe(true);
    const r = outcome.results?.[0];
    expect(r, "one result: the learner's one input").toBeDefined();
    metric(`lessonRun.${c.language}`, `${r!.status} ${r!.timeMs} ms`);
    expect(r!.status, r!.stderr.slice(0, 300)).toBe("ran");
    expect(lines(r!.stdout)).toBe(lines(c.output));
  });
}

test("a learner runs the lesson's C++ from its page: Run beside the block, the side tab, the output", async ({ page }) => {
  test.setTimeout(240_000);
  test.skip(picked === undefined, "no S1 lesson with runnable C++ and Java code");
  const { lesson, code } = picked!;
  const cpp = code[0];
  await onSite(page);
  const me = await learner(page, "lesson-run");
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await signInPage(page, me.token);
  await page.goto(`${BASE}/practice/${SITE}/lessons/${lesson}`);
  await expect(page.locator("h1").first()).toBeVisible({ timeout: 20_000 });

  // The block: the box whose code holds the C++'s longest line (a lesson may show the same include in many blocks).
  const longest = asServed(cpp.src)
    .split("\n")
    .reduce((a, b) => (b.trim().length > a.trim().length ? b : a), "")
    .trim();
  const block = page.locator(".markdown .md-code-box").filter({ has: page.locator("pre", { hasText: longest }) }).first();
  // The lesson opens at its first part: turned till the block's own.
  await expect(page.locator("[data-content]").first()).toBeVisible({ timeout: 20_000 });
  const next = page.getByRole("button", { name: "Next part" });
  while ((await block.count()) === 0 && (await next.count()) > 0) {
    const shown = page.url();
    await next.evaluate((el: HTMLElement) => el.click());
    await expect(page, "the next part opens").not.toHaveURL(shown);
  }
  await expect(block, "the lesson's C++ block is in a box with its Run (CodeRun.tsx)").toBeVisible({ timeout: 20_000 });
  await block.getByRole("button", { name: "Run this C++ code" }).click();

  const tab = page.getByRole("dialog", { name: "Run the code: C++" });
  await expect(tab).toBeVisible();
  // The editor is CodeMirror, fetched when the side tab opens.
  await expect(tab.locator(".cm-content")).toBeVisible({ timeout: 30_000 });
  await expect(tab.locator(".cm-content")).toContainText(longest);
  // The input is the lesson's, as the side tab opens: the learner types nothing (a program reads it ending in a new line).
  await expect(
    tab.getByLabel("Input, as your program reads it"),
    `the input box holds the lesson's input for this code: the served lesson gives it in an "Input:" block after the code (content-publish.ts lessonBody), which brand Markdown hands to CodeRun`,
  ).toHaveValue(cpp.stdin === "" ? "" : `${asServed(cpp.stdin)}\n`);
  const started = Date.now();
  await tab.getByRole("button", { name: "Run", exact: true }).click();
  const status = tab.locator(".cr-status");
  // A busy runner or the run limit says so in the side tab: wait and run again, as `ran` does.
  for (let attempt = 1; attempt <= 5; attempt += 1) {
    await expect(status).not.toHaveText(/Running/, { timeout: 60_000 });
    if ((await status.getAttribute("data-status")) !== "refused") break;
    await page.waitForTimeout(10_000);
    await tab.getByRole("button", { name: "Run", exact: true }).click();
  }
  metric("lessonRun.pageMs", Date.now() - started);
  await expect(status).toHaveAttribute("data-status", "ran");
  await expect(status).toContainText("Ran to the end");
  const printed = await tab.getByLabel("Output", { exact: true }).textContent();
  expect(lines(printed ?? "")).toBe(lines(cpp.output));
  expect(errors).toEqual([]);
});
