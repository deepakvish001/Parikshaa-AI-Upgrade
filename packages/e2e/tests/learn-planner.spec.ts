import AxeBuilder from "@axe-core/playwright";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PLANNER_CONFIG } from "@parikshaa/core";
import { seedOrganisation } from "../src/database.js";
import { turnOnTwoStep } from "./support.js";

/**
 * The planner (TP3; packages/web/src/learn/LearnPlanner.tsx) on the real API and database: staff set what it offers and
 * turn it on; a learner comes from the landing through the wizard's steps to a plan, sees it on the dashboard and on
 * home, times a task on its lesson, finishes it, adjusts the plan and takes a break. At a laptop's width and a phone's
 * nothing runs past the page's edge and axe finds nothing serious or critical.
 */
const PASSWORD = "Practice-pass-1";
let SITE = "";

test.describe.configure({ mode: "serial" });

async function ok(request: APIRequestContext, method: "post" | "put", url: string, data: object, token?: string): Promise<Record<string, any>> {
  const res = await request[method](`/api${url}`, { data, ...(token === undefined ? {} : { headers: { authorization: `Bearer ${token}` } }) });
  expect(res.status(), `${url}: ${await res.text()}`).toBeLessThan(300);
  return (await res.json()) as Record<string, any>;
}

test.beforeAll(async ({ request, browserName }) => {
  SITE = `e2e-planner-${browserName}`;
  const owner = await seedOrganisation(hashPassword, SITE, "Nalanda Institute of Technology");
  const { token } = await ok(request, "post", "/auth/login", { email: owner.email, password: owner.password });
  await turnOnTwoStep(request, token as string, owner.password);
  const staff = token as string;
  await ok(request, "put", "/practice-admin/site", { slug: SITE, title: "Nalanda Practice", welcome: "", open: true }, staff);
  const modules = [];
  for (const topic of ["Sorting", "Searching", "Trees"]) {
    const lesson = await ok(request, "post", "/practice-admin/lessons", { title: `${topic}: the idea`, body: "Read this once, then solve.", estMinutes: 45, published: true }, staff);
    const q = await ok(request, "post", "/bank", { question: { kind: "mcq", stem: `${topic}: which holds?`, maxScore: 1, rubric: [], options: ["This", "That"], correctIndex: 1 }, difficulty: "easy" }, staff);
    const problem = await ok(request, "post", "/practice-admin/problems", { bankQuestionId: q["id"] }, staff);
    const more = await ok(request, "post", "/practice-admin/lessons", { title: `${topic}: practice notes`, body: "More of it.", estMinutes: 45, published: true }, staff);
    modules.push({ title: topic, items: [{ lessonId: lesson["id"] }, { problemId: problem["id"] }, { lessonId: more["id"] }] });
  }
  await ok(request, "post", "/practice-admin/tracks", { title: "Placement DSA", description: "", published: true, modules }, staff);
  const dsa = DEFAULT_PLANNER_CONFIG.subjects[0]!;
  await ok(request, "put", "/practice-admin/planner", { version: 0, config: { ...DEFAULT_PLANNER_CONFIG, subjects: [{ ...dsa, name: "Placement DSA", source: { type: "track", slug: "placement-dsa" }, levels: [{ ...dsa.levels[0]!, id: "basics", label: "All of it", from: 1, to: null }] }, ...DEFAULT_PLANNER_CONFIG.subjects.slice(1)], templates: DEFAULT_PLANNER_CONFIG.templates.filter((t) => t.id === "campus") } }, staff);
  await ok(
    request,
    "put",
    "/practice-admin/learn-config",
    { version: 0, config: { ...DEFAULT_LEARN_CONFIG, launch: false, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "plan" ? { ...s, state: "on" } : s)), features: { ...DEFAULT_LEARN_CONFIG.features, planWizard: true, taskBar: true } } },
    staff,
  );
});

async function sound(page: Page, where: string) {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  expect(result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`), where).toEqual([]);
  expect(await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${where}: past the edge`).toBeLessThanOrEqual(0);
}

for (const [name, viewport] of [
  ["a laptop (1440 px)", { width: 1440, height: 900 }],
  ["a phone (390 px)", { width: 390, height: 844 }],
  ["a small phone (320 px)", { width: 320, height: 640 }],
] as const) {
  test(`from the landing to a plan, a timed task, an adjusted week and a break, on ${name}`, async ({ page, request }) => {
    test.setTimeout(120_000);
    await page.setViewportSize(viewport);
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(`/practice/${SITE}/plan?learn_v2=1`);
    await expect(page.getByRole("heading", { level: 1, name: DEFAULT_PLANNER_CONFIG.landing.headline })).toBeVisible();
    await expect(page.getByRole("link", { name: "Create my plan" })).toHaveAttribute("href", `/practice/${SITE}/signin?next=plan%2Fnew`);
    await sound(page, "landing, signed out");

    const { token } = await ok(request, "post", `/practice/${SITE}/signup`, { name: "Meera Iyer", email: `meera-${viewport.width}@${SITE}.test`, password: PASSWORD });
    await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${SITE}.session`, token as string]);
    await page.goto(`/practice/${SITE}/plan/new`);
    await expect(page.getByRole("heading", { level: 1, name: "About you" })).toBeVisible();
    for (const answer of ["My first job", "Still studying", "Campus recruiters", "India", "C++"]) await page.getByRole("radio", { name: answer, exact: true }).check();
    await sound(page, "about");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByText("Best match")).toBeVisible();
    await page.getByRole("radio", { name: /Campus placement/ }).check();
    await sound(page, "goal");
    // Left and opened again, the wizard goes on where it was.
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Build your preparation" })).toBeVisible();
    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("link", { name: "Continue your plan" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Build your preparation" })).toBeVisible();
    await expect(page.getByRole("checkbox", { name: /Placement DSA/ })).toBeChecked();
    await sound(page, "subjects");
    await page.getByRole("button", { name: "Continue" }).click();

    await expect(page.getByRole("heading", { level: 1, name: "Your week" })).toBeVisible();
    await page.getByRole("group", { name: "Time on a study day" }).getByRole("radio", { name: "1h", exact: true }).check();
    await page.getByRole("group", { name: "Time on Saturday and Sunday" }).getByRole("radio", { name: "Same as other days" }).check();
    await sound(page, "hours");
    await page.getByRole("button", { name: "Continue" }).click();

    await page.getByRole("checkbox", { name: /Trees/ }).check();
    await sound(page, "known");
    await page.getByRole("button", { name: "Continue" }).click();
    await expect(page.getByText("3h 10m of study planned.")).toBeVisible();
    await expect(page.getByRole("button", { name: "Put back: Trees" })).toBeVisible();
    await sound(page, "review");
    await page.getByRole("button", { name: "Create my plan" }).click();
    await expect(page.getByRole("heading", { level: 1, name: "Your roadmap is ready" })).toBeVisible();
    await sound(page, "ready");
    await page.getByRole("button", { name: "Go to dashboard" }).click();

    // One lesson of 45 minutes a day: four days, and the sprint's revision.
    await expect(page.getByRole("heading", { level: 1, name: "Campus placement" })).toBeVisible();
    await expect(page.getByRole("progressbar", { name: "Plan done" })).toHaveAttribute("aria-valuenow", "0");
    await sound(page, "dashboard");
    await page.getByRole("link", { name: /^Continue where you left off/ }).click();
    await expect(page).toHaveURL(new RegExp(`/lessons/sorting-the-idea$`));
    const bar = page.getByRole("region", { name: "Your plan's task" });
    await expect(bar.getByRole("timer")).toHaveText(/0:0[2-9]/, { timeout: 15_000 });
    await bar.getByRole("button", { name: /^Task 1 \// }).click();
    await expect(bar.getByText("In progress")).toBeVisible();
    await sound(page, "task bar");
    await page.keyboard.press("Escape");
    await bar.getByRole("button", { name: "Pause the timer" }).click();

    // The task's tick on the dashboard, and the day on home.
    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("checkbox", { name: "Done: Sorting: the idea" }).click();
    await expect(page.getByRole("progressbar", { name: "Plan done" })).not.toHaveAttribute("aria-valuenow", "0");
    await page.goto(`/practice/${SITE}/plan/sprints/1`);
    await expect(page.getByRole("button", { name: "Complete sprint" })).toBeDisabled();
    await sound(page, "the whole plan");

    await page.goto(`/practice/${SITE}/plan`);
    await page.getByRole("button", { name: "Plan options" }).click();
    await page.getByRole("menuitem", { name: "Adjust plan" }).click();
    const adjust = page.getByRole("dialog", { name: "Adjust plan" });
    await adjust.getByRole("group", { name: "Time on a study day" }).getByRole("radio", { name: "4h", exact: true }).check();
    await adjust.getByRole("button", { name: "Check the date" }).click();
    await expect(adjust.getByRole("status")).toContainText("sooner than now");
    await sound(page, "adjust");
    await adjust.getByRole("button", { name: "Adjust plan" }).click();
    await expect(adjust).toBeHidden();
    await page.getByRole("button", { name: "Plan options" }).click();
    await page.getByRole("menuitem", { name: "Take a break" }).click();
    const rest = page.getByRole("dialog", { name: "Take a break" });
    await sound(page, "break");
    await rest.getByRole("button", { name: "Take a break" }).click();
    await expect(page.getByRole("heading", { name: /^You are on a break until/ })).toBeVisible();
    await page.getByRole("button", { name: "Resume now" }).click();
    await expect(page.getByRole("heading", { name: /^You are on a break until/ })).toHaveCount(0);

    await page.goto(`/practice/${SITE}/aaj`);
    if (viewport.width > 1180) {
      await expect(page.getByRole("region", { name: "Daily planner" }).getByRole("tab", { name: /^Ongoing/ })).toBeVisible();
      await sound(page, "home");
    }
  });
}
