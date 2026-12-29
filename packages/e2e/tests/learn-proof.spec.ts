import { runInNewContext } from "node:vm";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type APIResponse, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import type { ShownCodeQuestion } from "@parikshaa/core";
import { seedOrganisation } from "../src/database.js";
import { ownAddress, turnOnTwoStep } from "./support.js";

/**
 * "Verified" and the Pramaan Score (docs/learn/PROOF-BUILD.md, P2) on the real API and the real judge: Submit, the
 * questions on that code, answered as somebody who knows it would, and the row it adds to the score's history; then a
 * set that does not work out, which takes nothing away. Each page fits a phone of 320 px and a laptop, in both themes,
 * and axe finds nothing serious. `PROOF_SHOTS=<dir>` keeps a picture of each.
 */

/** The learner's program: the editor opens with it, so Submit is the first press. */
const PROGRAM = `const n = Number(require("fs").readFileSync(0, "utf8"));
let total = 0;
for (let i = 1; i <= n; i++) {
  total += i * i;
}
console.log(total);
`;
/** What a program like it prints on an input, worked out here and not by the judge. */
function prints(source: string, input: string): string {
  let out = "";
  try {
    runInNewContext(source, { require: () => ({ readFileSync: () => input }), console: { log: (...x: unknown[]) => (out += `${x.join(" ")}\n`) } }, { timeout: 1000 });
  } catch {
    return "failed";
  }
  return out.trim();
}
/** The right answers, as somebody who understands the program gives them. */
function answersTo(q: ShownCodeQuestion): readonly string[] {
  if (q.kind === "output" || q.kind === "value") return q.inputs.map((input) => prints(PROGRAM, input));
  const lines = PROGRAM.split("\n");
  const changed = lines.map((l, i) => (i === q.line! - 1 ? q.change!.to : l)).join("\n");
  return [String(q.inputs.findIndex((input) => prints(PROGRAM, input) !== prints(changed, input)))];
}

async function ok(res: Promise<APIResponse>, status = 200) {
  const got = await res;
  expect(got.status(), await got.text()).toBe(status);
  return (await got.json()) as Record<string, any>;
}
async function seed(request: APIRequestContext) {
  const name = Math.random().toString(36).slice(2, 8);
  const site = `learn-proof-${name}`;
  const owner = await seedOrganisation(hashPassword, `e2e-learn-proof-${name}`, "Nalanda Institute of Technology");
  const signedIn = await ok(request.post("/api/auth/login", { data: { email: owner.email, password: owner.password } }));
  await turnOnTwoStep(request, signedIn["token"], owner.password);
  const headers = { authorization: `Bearer ${signedIn["token"]}` };
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const { config, version } = await ok(request.get("/api/practice-admin/learn-config", { headers }));
  const on = ["pramaan", "practice", "aaj", "courses"];
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { version, config: { ...config, launch: false, screens: config.screens.map((s: { id: string }) => ({ ...s, state: on.includes(s.id) ? "on" : "off" })), features: { ...config.features, verified: true } } } }));
  const problem = async (title: string) => {
    const t = (id: string, n: number, hidden: boolean) => ({ id, input: `${n}\n`, expected: `${(n * (n + 1) * (2 * n + 1)) / 6}\n`, weight: 1, hidden });
    const question = { kind: "code", stem: `${title}\n\nPrint the sum of the squares from 1 to n.`, maxScore: 1, rubric: [], language: "javascript", languages: ["javascript"], starters: { javascript: PROGRAM }, tests: [t("t1", 4, false), t("t2", 7, false), t("t3", 60, true)] };
    const filed = await ok(request.post("/api/bank", { headers, data: { question, difficulty: "medium", tags: ["math"] } }), 201);
    return (await ok(request.post("/api/practice-admin/problems", { headers, data: { bankQuestionId: filed["id"] } }), 201))["slug"] as string;
  };
  const slugs = [await problem("Sum of squares"), await problem("Tiles on a floor")] as const;
  const learner = await ok(request.post(`/api/practice/${site}/signup`, { headers: ownAddress(), data: { name: "Asha Verma", email: `asha.${name}@example.com`, password: "a long enough password" } }), 201);
  return { site, slugs, token: learner["token"] as string };
}

const shots = process.env["PROOF_SHOTS"];
/** Fits a small phone and a laptop, and axe finds nothing serious there. Ends at the laptop's size. */
async function fits(page: Page, name: string) {
  for (const [width, height] of [[320, 700], [1440, 900]] as const) {
    await page.setViewportSize({ width, height });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${name} at ${width}`, timeout: 3000 }).toBeLessThanOrEqual(0);
    await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
    const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
    expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => `${n.target.join(" ")} ${n.failureSummary ?? ""}`).join(", ")}`), `${name} at ${width}`).toEqual([]);
    if (shots !== undefined) await page.screenshot({ path: `${shots}/${name}-${width}.png`, fullPage: true });
  }
}

for (const theme of ["dark", "light"] as const) {
  test(`from Submit to Verified to a row of the score, ${theme}`, async ({ page, request }) => {
    test.setTimeout(180_000);
    page.setDefaultTimeout(20_000);
    const { site, slugs, token } = await seed(request);
    await page.addInitScript(([key, value, t]) => {
      localStorage.setItem(key!, value!);
      localStorage.setItem("parikshaa.learn.theme", t!);
    }, [`parikshaa.practice.${site}.session`, token, theme]);
    const open = (path: string) => page.goto(`/practice/${site}/${path}?learn_v2=1`);
    const main = page.getByRole("main");
    /** Every answer of the server's until the learner has sent theirs: none of them may hold one. */
    const before: string[] = [];
    let sent = false;
    page.on("response", async (res) => {
      if (!sent && /\/proof\/(checks|problems)\//.test(res.url())) before.push(await res.text().catch(() => ""));
    });
    /** Submit the open problem, start its questions and get to them. */
    const submit = async (slug: string) => {
      await open(`problems/${slug}`);
      await expect(page.locator(".cm-content")).toBeVisible();
      await page.getByRole("button", { name: "Submit", exact: true }).click();
      const card = page.getByRole("region", { name: "Verified" });
      await expect(card.getByText("Make this solve Verified")).toBeVisible();
      return card;
    };
    const questions = async (): Promise<readonly ShownCodeQuestion[]> => {
      const id = page.url().split("/check/")[1]!.split("?")[0]!;
      return (await ok(request.get(`/api/practice/${site}/proof/checks/${id}`, { headers: { authorization: `Bearer ${token}` } })))["questions"];
    };

    await open("pramaan");
    await expect(main.getByText(/Everyone starts at 300\. Make a solve/)).toBeVisible();
    await fits(page, `score-new-${theme}`);

    const card = await submit(slugs[0]);
    await fits(page, `accepted-${theme}`);
    await card.getByRole("button", { name: "Start" }).click();
    await expect(page).toHaveURL(/pramaan\/check\//);
    await expect(main.getByRole("button", { name: "Show the questions" })).toBeVisible({ timeout: 60_000 });
    await fits(page, `ready-${theme}`);
    await main.getByRole("button", { name: "Show the questions" }).click();
    await expect(main.getByRole("timer", { name: "Time left" })).toBeVisible();
    await fits(page, `open-${theme}`);

    const asked = await questions();
    expect(asked.length).toBeGreaterThanOrEqual(2);
    for (const [i, q] of asked.entries()) {
      const box = main.getByRole("group").filter({ hasText: `Question ${i + 1} of ${asked.length}` });
      const answers = answersTo(q);
      if (q.kind === "change") await box.getByRole("radio").nth(Number(answers[0])).check();
      else for (const [k, a] of answers.entries()) await box.getByRole("textbox").nth(k).fill(a);
    }
    for (const text of before) expect(text).not.toContain('"answer"');
    sent = true;
    await main.getByRole("button", { name: "Send my answers" }).click();
    await expect(main.getByRole("heading", { level: 1, name: "This solve is Verified" })).toBeVisible();
    await expect(main.getByText(`${asked.length} of ${asked.length} right`)).toBeVisible();
    await expect(main.getByText("Your score is 305 (+5)")).toBeVisible();
    await fits(page, `verified-${theme}`);

    await main.getByRole("link", { name: "See the score" }).click();
    const row = main.getByRole("region", { name: "History" }).getByRole("listitem");
    await expect(row).toHaveCount(1);
    await expect(row).toContainText("Sum of squares");
    await expect(row).toContainText("300 → 305");
    await expect(main.getByRole("region", { name: "Your score" }).getByText("305", { exact: true })).toBeVisible();
    await main.getByRole("switch", { name: "Companies may see my score" }).click();
    await expect(main.getByRole("switch", { name: "Companies may see my score" })).toBeChecked();
    await fits(page, `score-${theme}`);

    // A set that does not work out: the solve stays, and so does the score.
    await (await submit(slugs[1])).getByRole("button", { name: "Start" }).click();
    await main.getByRole("button", { name: "Show the questions" }).click({ timeout: 60_000 });
    await main.getByRole("button", { name: "Send my answers" }).click();
    await expect(main.getByRole("heading", { level: 1, name: "Not this time" })).toBeVisible();
    await expect(main.getByText(/The solve stays Solved, as it was/)).toBeVisible();
    await fits(page, `not-this-time-${theme}`);
    await open("pramaan");
    await expect(main.getByRole("region", { name: "Your score" }).getByText("305", { exact: true })).toBeVisible();
    await expect(main.getByRole("region", { name: "Solved, not Verified yet" }).getByText("Tiles on a floor")).toBeVisible();
  });
}
