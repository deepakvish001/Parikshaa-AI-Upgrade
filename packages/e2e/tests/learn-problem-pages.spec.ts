import AxeBuilder from "@axe-core/playwright";
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, type LearnScreenId } from "@parikshaa/core";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { seedOrganisation } from "../src/database.js";
import { ok } from "./learn-planner-seed.js";
import { turnOnTwoStep } from "./support.js";

/**
 * DSA, ML, Web, FDE, LLD and HLD Problems (packages/web/src/learn/LearnProblems.tsx, family-path.tsx) on the real API and database: each
 * page lists its own problems alone, ML, FDE, LLD and HLD Problems by their stages and chapters; a problem opens in its page's order; and a
 * site whose settings have the new screens off has no link to them and no page. In both themes, at a laptop's and a
 * phone's width.
 */
let SITE = "";
let OFF = "";
test.describe.configure({ mode: "serial" });

async function seedPages(request: APIRequestContext, site: string, on: readonly LearnScreenId[]): Promise<void> {
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const staff = (await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password }))["token"] as string;
  await turnOnTwoStep(request, staff, owner.password);
  await ok(request, "put", "/practice-admin/site", { slug: site, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const problem = async (slug: string, title: string, difficulty: string, tags: string[]) => {
    const tests = [{ id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 }, { id: "big", input: "4 5\n", expected: "9\n", hidden: true, weight: 1 }];
    const q = await ok(request, "post", "/bank", { question: { kind: "code", stem: `${title}\n\nRead the input and print the answer.`, maxScore: 10, rubric: [], language: "python", languages: ["python"], tests }, difficulty, tags }, staff);
    return { problemId: (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: q["id"], title, slug }, staff))["id"] as string };
  };
  await problem("count-to-ten", "Count to ten", "easy", ["loops"]);
  await problem("shortest-lane", "The shortest lane", "hard", ["graphs"]);
  const shapes = [await problem("ml-marks-table", "Three facts about a marks table", "easy", ["numpy", "arrays"]), await problem("ml-axis-folds", "The axis that folds away", "medium", ["numpy", "axis"])];
  const floats = [await problem("ml-too-small", "Too small to add", "hard", ["numpy", "rounding"])];
  const cleaning = [await problem("ml-missing-marks", "Marks nobody wrote down", "easy", ["numpy", "missing-values"])];
  const track = (slug: string, title: string, modules: object[]) => ok(request, "post", "/practice-admin/tracks", { slug, title, description: "", published: true, modules }, staff);
  await track("ml-m0", "Python and NumPy for ML", [{ title: "Reading shapes", items: shapes }, { title: "Floating point traps", items: floats }]);
  const brief = await ok(request, "post", "/bank", { question: { kind: "mcq", stem: "The mill's manager says: *make the night report faster*. What do you ask first?", maxScore: 1, rubric: [], options: ["Who reads the report, and what do they decide with it?", "Which server does it run on?", "May we move it to the cloud?", "How many looms does the mill have?"], correctIndex: 0 }, difficulty: "easy", tags: ["fde", "fde-the-job"] }, staff);
  const caseOne = { problemId: (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: brief["id"], title: "The mill's night report", slug: "fde-night-report" }, staff))["id"] as string };
  const patience = [await problem("fde-courier-waits", "The courier says wait", "medium", ["apis", "retries"])];
  await track("fde-f0", "What an FDE does", [{ title: "The job, day by day", items: [caseOne] }]);
  await track("fde-f3", "Joining APIs", [{ title: "Retries that do no harm", items: patience }]);
  const arrow = await ok(request, "post", "/bank", { question: { kind: "mcq", stem: "A bill cannot live without its order. Which arrow joins the two in the class diagram?", maxScore: 1, rubric: [], options: ["Composition", "Association", "Dependency", "Inheritance"], correctIndex: 0 }, difficulty: "easy", tags: ["class-diagrams"] }, staff);
  const choice = { problemId: (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: arrow["id"], title: "Which arrow is it", slug: "lld-which-arrow" }, staff))["id"] as string };
  await track("lld-d0", "OOP foundations", [{ title: "Classes and objects", items: [await problem("lld-tiffin-box", "A tiffin box that counts", "easy", ["classes"])] }]);
  await track("lld-d10", "The interview, end to end", [{ title: "Requirements and class diagrams", items: [choice] }]);
  const reads = await ok(request, "post", "/bank", { question: { kind: "numeric", stem: "How many reads reach the server each second at the peak?\n\nGive the answer in reads per second.", maxScore: 1, rubric: [], expected: 1200, tolerance: 120, passage: { id: "canteen", title: "The canteen's menu", text: "14,400 students open the menu in the 12 seconds after the bell." } }, difficulty: "easy", tags: ["traffic"] }, staff);
  const number = { problemId: (await ok(request, "post", "/practice-admin/problems", { bankQuestionId: reads["id"], title: "The menu at lunch", slug: "hld-peak-reads", editorial: "14,400 reads over 12 seconds are 1,200 a second." }, staff))["id"] as string };
  await track("hld-h1", "Numbers first", [{ title: "Requests a second", items: [number] }]);
  await track("hld-h2", "Building blocks", [{ title: "Load balancers", items: [await problem("hld-hash-ring", "Who holds the key", "medium", ["hashing"])] }]);
  await track("ml-m4", "Data and measuring", [{ title: "Cleaning data", items: cleaning }]);
  await ok(request, "put", "/practice-admin/learn-config", { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (on.includes(s.id) ? { ...s, state: "on" } : s)) } }, staff);
}

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-pages-${browserName}`;
  OFF = `e2e-pages-off-${browserName}`;
  await seedPages(request, SITE, ["practice", "ml", "web", "fde", "lld", "hld"]);
  await seedPages(request, OFF, ["practice"]);
});

async function sound(page: Page, where: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  await page.evaluate(() => window.scrollTo(0, 0));
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), where).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where}: past the edge`).toBeLessThanOrEqual(0);
}

for (const [width, height, theme] of [
  [1440, 900, "light"],
  [1440, 900, "dark"],
  [360, 740, "light"],
  [360, 740, "dark"],
] as const) {
  test(`the pages at ${width} px, ${theme}`, async ({ page }) => {
    await page.setViewportSize({ width, height });
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    const table = page.getByRole("table");
    const count = page.getByRole("status");

    // DSA Problems: its own two, none of ML's.
    await page.goto(`/practice/${SITE}/practice?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "DSA Problems" })).toBeVisible();
    await expect(table.getByRole("link")).toHaveText(["Count to ten", "The shortest lane"]);
    await page.getByRole("searchbox", { name: "Search problems" }).fill("lane");
    await expect(count).toHaveText("1 of 2 problems");
    await sound(page, "DSA Problems");

    // ML Problems: the whole path, its own list in order, and what is still to come said so.
    await page.goto(`/practice/${SITE}/ml?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "ML Problems" })).toBeVisible();
    const path = page.getByRole("region", { name: "The path" });
    const stages = path.getByRole("button", { name: /^M\d+ / });
    await expect(stages).toHaveCount(15);
    await expect(stages.first()).toContainText("3 problems");
    await expect(stages.first()).toContainText("Start here");
    await expect(stages.nth(1)).toContainText("Coming");
    await expect(table.getByRole("link")).toHaveText(["Number 1. Three facts about a marks table", "Number 2. The axis that folds away", "Number 3. Too small to add", "Number 4. Marks nobody wrote down"]);
    await sound(page, "ML Problems");

    // By chapter, by a chapter's name in the search, and by a stage from its link.
    await path.getByRole("button", { name: /^Floating point traps/ }).click();
    await expect(page).toHaveURL(/stage=m0&chapter=3/);
    await expect(table.getByRole("link")).toHaveText(["Number 3. Too small to add"]);
    await path.getByRole("button", { name: "Show every stage" }).click();
    await page.getByRole("searchbox", { name: "Search problems" }).fill("cleaning");
    await expect(table.getByRole("link")).toHaveText(["Number 4. Marks nobody wrote down"]);
    await page.goto(`/practice/${SITE}/ml?stage=m4&learn_v2=1`);
    await expect(count).toHaveText("1 of 1 problems");
    await expect(path.getByRole("button", { name: /^M4 / })).toBeInViewport();
    await page.goto(`/practice/${SITE}/ml?stage=m9&learn_v2=1`);
    await expect(page.getByText("These problems are still being written.")).toBeVisible();

    // A problem opens in ML Problems' own order, and its next is the next there.
    await page.goto(`/practice/${SITE}/ml?learn_v2=1`);
    await page.getByRole("link", { name: "Start: #1 Three facts about a marks table" }).click();
    await expect(page).toHaveURL(/\/problems\/ml-marks-table\?order=ml$/);
    if (width <= 860) await page.getByRole("tab", { name: "Problem", exact: true }).click();
    await expect(page.getByText("#1 of 4").filter({ visible: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Next problem" }).filter({ visible: true }).first()).toHaveAttribute("href", /\/problems\/ml-axis-folds\?order=ml$/);

    // Web Problems: none yet, said plainly, with the way to the JavaScript ones.
    await page.goto(`/practice/${SITE}/web?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "Web Problems" })).toBeVisible();
    await expect(page.getByRole("link", { name: "Practise JavaScript" })).toHaveAttribute("href", /\/practice\?lang=javascript$/);
    await sound(page, "Web Problems");

    // FDE Problems: 14 stages, and problems of every kind in one order, a case (a choice question) first.
    await page.goto(`/practice/${SITE}/fde?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "FDE Problems" })).toBeVisible();
    await expect(path.getByRole("button", { name: /^F\d+ / })).toHaveCount(14);
    await expect(table.getByRole("link")).toHaveText(["Number 1. The mill's night report", "Number 2. The courier says wait"]);
    await sound(page, "FDE Problems");
    await page.getByRole("link", { name: "Start: #1 The mill's night report" }).click();
    await expect(page).toHaveURL(/\/problems\/fde-night-report\?order=fde$/);
    // A phone opens on the question; its options are a tab away.
    await expect(page.getByText("What do you ask first?").filter({ visible: true }).first()).toBeVisible();
    await expect(page.getByRole("link", { name: "Next problem" }).filter({ visible: true }).first()).toHaveAttribute("href", /\/problems\/fde-courier-waits\?order=fde$/);
    if (width <= 860) await page.getByRole("tab", { name: "Answer", exact: true }).click();
    await expect(page.getByText("Who reads the report, and what do they decide with it?").filter({ visible: true }).first()).toBeVisible();
    await sound(page, "an FDE case");

    // LLD Problems: 11 stages, its class problems and its choice questions in one order.
    await page.goto(`/practice/${SITE}/lld?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "LLD Problems" })).toBeVisible();
    await expect(path.getByRole("button", { name: /^D\d+ / })).toHaveCount(11);
    await expect(table.getByRole("link")).toHaveText(["Number 1. A tiffin box that counts", "Number 2. Which arrow is it"]);
    await sound(page, "LLD Problems");
    await page.getByRole("link", { name: "Start: #1 A tiffin box that counts" }).click();
    await expect(page).toHaveURL(/\/problems\/lld-tiffin-box\?order=lld$/);
    if (width <= 860) await page.getByRole("tab", { name: "Problem", exact: true }).click();
    await expect(page.getByRole("link", { name: "Next problem" }).filter({ visible: true }).first()).toHaveAttribute("href", /\/problems\/lld-which-arrow\?order=lld$/);

    // HLD Problems: 11 stages, its numbers to work out and its programs in one order; a number has its case and its unit.
    await page.goto(`/practice/${SITE}/hld?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: "HLD Problems" })).toBeVisible();
    await expect(path.getByRole("button", { name: /^H\d+ / })).toHaveCount(11);
    await expect(table.getByRole("link")).toHaveText(["Number 1. The menu at lunch", "Number 2. Who holds the key"]);
    await sound(page, "HLD Problems");
    await page.getByRole("link", { name: "Start: #1 The menu at lunch" }).click();
    await expect(page).toHaveURL(/\/problems\/hld-peak-reads\?order=hld$/);
    await expect(page.getByText("14,400 students open the menu").filter({ visible: true }).first()).toBeVisible();
    if (width <= 860) await page.getByRole("tab", { name: "Answer", exact: true }).click();
    await page.getByRole("textbox", { name: /^Your answer/ }).fill("1.2 thousand");
    await expect(page.getByText("We read this as 1.2.")).toBeVisible();
    await sound(page, "an HLD number");
  });
}

test("screens that are off have no link and no page", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto(`/practice/${OFF}/practice?learn_v2=1`);
  await expect(page.getByRole("link", { name: "DSA Problems" }).first()).toBeVisible();
  await expect(page.getByRole("link", { name: "ML Problems" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Web Problems" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "FDE Problems" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "LLD Problems" })).toHaveCount(0);
  await expect(page.getByRole("link", { name: "HLD Problems" })).toHaveCount(0);
  // Its own list has no ML problem either.
  await expect(page.getByRole("table").getByRole("link")).toHaveText(["Count to ten", "The shortest lane"]);
  for (const screen of ["ml", "web", "fde", "lld", "hld"]) {
    await page.goto(`/practice/${OFF}/${screen}?learn_v2=1`);
    await expect(page).not.toHaveURL(new RegExp(`/${OFF}/${screen}(\\?|$)`));
    await expect(page.getByRole("heading", { level: 1, name: /ML Problems|Web Problems|FDE Problems|LLD Problems|HLD Problems/ })).toHaveCount(0);
  }
});
