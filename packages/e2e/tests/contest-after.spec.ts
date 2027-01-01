import { createHash } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { connect, VisualStore } from "@parikshaa/store";
import { seedContest, seedLearners, SUM_SOLUTION, type SeededContest } from "../src/contest-seed.js";
import { ownerUrl } from "../src/database.js";
import { contestBrowser } from "./contest-support.js";
import { DRY_RUN_DOC, DRY_RUN_KEY } from "./dry-run-doc.js";
import { consoleSignIn } from "./support.js";

/**
 * TP6 lane F end to end on a real Postgres: a proctored contest that is over is released from the console, a learner
 * finds it in the one list, takes it against its clock with a real submission on the problem's practice page, and sees
 * the place it would have had; its page is in Learn's shell; a rating with too few contestants moves nobody. The pages
 * fit a laptop, a phone and a small phone, on both themes, and pass axe.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The rules are the server's; once is enough.");
test.use(contestBrowser);
test.setTimeout(180_000);

async function seriousOrCritical(page: Page): Promise<string[]> {
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id} (${v.impact}): ${v.help}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}

/** Over and published, nobody in it: what the lobby and the judge do is contest-learner.spec's. */
async function finished(contest: SeededContest): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE exam_contests SET state = 'ended', starts_at = now() - interval '2 hours', ends_at = now() - interval '1 hour', registration_opens_at = NULL, registration_closes_at = NULL WHERE org_id = $1 AND id = $2`, [contest.org, contest.contestId]);
  } finally {
    await sql.end();
  }
  // The contest's own sweep moves it on to review meanwhile: then the first publish finds it changed.
  await expect.poll(async () => (await contest.owner.call("POST", `/contests/${contest.contestId}/results/publish`)).status, { timeout: 20_000 }).toBe(200);
}

/** Problem A's editorial, with a dry run as publishing writes one. */
async function explained(contest: SeededContest): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const [row] = await sql.query<{ id: string }>(
      `UPDATE practice_problems p SET editorial = $3 FROM exam_contest_problems c
        WHERE c.org_id = p.org_id AND c.source_problem_id = p.id AND c.org_id = $1 AND c.contest_id = $2 AND c.letter = 'A' RETURNING p.id`,
      [contest.org, contest.contestId, `Add the two numbers.\n\n[[visual:${DRY_RUN_KEY}]]`],
    );
    const { alt, size, frames } = DRY_RUN_DOC;
    const json = JSON.stringify(DRY_RUN_DOC);
    await new VisualStore(sql).replaceFor(sql, contest.org as never, { kind: "problem", id: row!.id }, { slug: "sum", version: 1 }, [
      { key: DRY_RUN_KEY, kind: "dry-run", source: "trace", lockedWith: "editorial", alt, size: { w: size.w, h: size.h }, doc: DRY_RUN_DOC as never, hash: createHash("sha256").update(json).digest("hex"), bytes: json.length, frames: frames.length },
    ]);
  } finally {
    await sql.end();
  }
}

async function switchOn(contest: SeededContest, also: Record<string, boolean> = {}): Promise<void> {
  const { config, version } = await contest.owner.json<{ config: { features: Record<string, boolean> }; version: number }>("GET", "/practice-admin/learn-config");
  await contest.owner.json("PUT", "/practice-admin/learn-config", { config: { ...config, features: { ...config.features, contestRating: true, contestVirtual: true, contestOneList: true, contestShell: true, ...also } }, version });
}

test("a past contest: released, found in the one list, taken again against its clock", async ({ page, context, baseURL }) => {
  const contest = await seedContest(`${baseURL ?? "http://localhost:4173"}/api`, hashPassword, { preset: "standard" });
  await finished(contest);
  await switchOn(contest);
  await explained(contest);

  // Staff release it, told first what that does; a contest nobody submitted in moves no rating.
  await consoleSignIn(page, contest, contest.recoveryCodes[0]!);
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Practice contests", exact: true }).click();
  await page.getByRole("tab", { name: "Rating and practice", exact: true }).click();
  const admin = page.getByRole("region", { name: "Rating and practice" });
  await admin.getByRole("button", { name: "Release problems and editorials" }).click();
  await expect(admin.getByText("This shows 2 problems to everyone in practice.", { exact: false })).toBeVisible();
  expect(await seriousOrCritical(page)).toEqual([]);
  await admin.getByRole("button", { name: "Yes, release problems and editorials" }).click();
  await expect(admin.getByRole("status")).toContainText("2 problems open in practice.");
  await admin.getByRole("tab", { name: "Rating", exact: true }).click();
  await admin.getByRole("button", { name: "Rate it now" }).click();
  await expect(admin.getByRole("status")).toContainText("too few took part");
  expect(await seriousOrCritical(page)).toEqual([]);

  // The learner, in a context of their own pages: the list, then the contest in Learn's shell.
  const { token } = (await seedLearners(contest.org, 1, `Dev${contest.slug.slice(-6)}`, hashPassword))[0]!;
  await context.addInitScript(([key, value]) => {
    if (key !== undefined && value !== undefined) localStorage.setItem(key, value);
    localStorage.setItem("parikshaa.flag.learn_v2", "1");
  }, [`parikshaa.practice.${contest.site}.session`, token]);
  const S = `/practice/${contest.site}`;
  await page.goto(`${S}/contests?learn_v2=1`);
  await expect(page.getByRole("heading", { name: "Contests", level: 1 })).toBeVisible();
  await expect(page.getByText("You have none yet.", { exact: false })).toBeVisible();
  await expect(page.getByRole("link", { name: contest.title })).toBeVisible();
  for (const theme of ["dark", "light"] as const) {
    await page.evaluate((t) => {
      localStorage.setItem("parikshaa.learn.theme", t);
      document.documentElement.setAttribute("data-theme", t);
    }, theme);
    expect(await seriousOrCritical(page), theme).toEqual([]);
  }
  await page.getByRole("link", { name: "Practise", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${S}/contest/${contest.slug}/practice$`));
  await expect(page.getByRole("heading", { name: contest.title, level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Contest pages" })).toHaveCount(0);

  await page.getByRole("button", { name: "Start the clock" }).click();
  await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    // The shell changes to a phone's in the frame after the width does.
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${width} px`, timeout: 3000 }).toBeLessThanOrEqual(0);
    expect(await seriousOrCritical(page), `${width} px`).toEqual([]);
  }
  await page.setViewportSize({ width: 1440, height: 900 });

  // An editorial stays shut until the time ends, here too.
  await expect(page.getByRole("button", { name: "Editorial of A" })).toHaveCount(0);

  // The first problem in a tab of its own: written, submitted, accepted.
  const [tab] = await Promise.all([context.waitForEvent("page"), page.getByRole("link", { name: /^Solve A/ }).click()]);
  // As learn-workspace.spec: the editor there, then filled in one go.
  await expect(tab.locator(".cm-content")).toBeVisible();
  const editor = tab.getByRole("textbox", { name: "Your code" });
  await editor.fill(SUM_SOLUTION);
  await expect(editor).toContainText("a, b = map");
  await tab.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(tab.getByText("Accepted", { exact: false }).first()).toBeVisible({ timeout: 30_000 });
  // The clock is on the problem's page as well, at each width and after a reload, and leads back to the contest.
  const clock = tab.getByRole("region", { name: "Your contest clock" });
  await tab.reload();
  await expect(clock).toContainText("Problem A");
  await expect(clock.getByRole("timer", { name: "Time left" })).toHaveText(/^(\d+:)?\d{1,2}:\d\d$/);
  await expect(clock.getByRole("link", { name: "Back to the contest" })).toHaveAttribute("href", `${S}/contest/${contest.slug}/practice`);
  for (const width of [1440, 390, 320]) {
    await tab.setViewportSize({ width, height: 900 });
    await expect(clock).toBeVisible();
    await expect.poll(() => tab.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `${width} px`, timeout: 3000 }).toBeLessThanOrEqual(0);
    expect(await seriousOrCritical(tab), `${width} px`).toEqual([]);
  }

  await page.reload();
  await expect(page.getByText("1 of 2 solved so far.", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "End early" }).click();
  await page.getByRole("button", { name: "End it" }).click();
  await expect(page.getByText("Place 1 of 1")).toBeVisible();

  // Ended there: the problem's tab learns it when the learner comes back to it.
  await tab.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
  await expect(clock.getByRole("status")).toHaveText("This run has ended. What you submit now does not count in it.");
  await clock.getByRole("link", { name: "See how it went" }).click();
  await expect(tab.getByText("Place 1 of 1")).toBeVisible();
  await tab.close();

  // The released editorial, its dry run played here though the problem's own page may keep it shut.
  await page.getByRole("button", { name: "Editorial of A" }).click();
  await expect(page.getByText("Add the two numbers.")).toBeVisible();
  // The player comes once its place is near the screen.
  await page.getByText("Add the two numbers.").evaluate((el) => el.scrollIntoView({ block: "start" }));
  await expect(page.getByRole("group", { name: /Two pointers on a = / })).toBeVisible();
  for (const width of [390, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth), { message: `editorial, ${width} px`, timeout: 3000 }).toBeLessThanOrEqual(0);
    expect(await seriousOrCritical(page), `editorial, ${width} px`).toEqual([]);
  }

  // The clock is over: another can start, and the keyboard reaches it.
  await page.getByRole("button", { name: "Start the clock" }).focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("timer", { name: "Time left" })).toBeVisible();
  await page.goto(`${S}/contests?learn_v2=1`);
  await expect(page.getByRole("link", { name: "Go on" })).toBeVisible();
});

test("with the other switches off: a past contest's page leads back to Learn, and a practice contest's is Learn's own", async ({ page, context, baseURL }) => {
  const contest = await seedContest(`${baseURL ?? "http://localhost:4173"}/api`, hashPassword, { preset: "standard" });
  await finished(contest);
  await switchOn(contest, { contestShell: false, contestOneList: false, contestRating: false });
  const { token } = (await seedLearners(contest.org, 1, `Eva${contest.slug.slice(-6)}`, hashPassword))[0]!;
  await context.addInitScript(([key, value]) => {
    if (key !== undefined && value !== undefined) localStorage.setItem(key, value);
  }, [`parikshaa.practice.${contest.site}.session`, token]);
  const S = `/practice/${contest.site}`;
  await page.goto(`${S}/contests?learn_v2=1`);
  await page.goto(`${S}/contest/${contest.slug}/practice`);
  await expect(page.getByRole("heading", { name: contest.title, level: 1 })).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Contest pages" })).toBeVisible();
  await page.getByRole("main").getByRole("link", { name: "Contests", exact: true }).click();
  await expect(page).toHaveURL(new RegExp(`${S}/contests$`));
  await expect(page.getByRole("heading", { name: "Contests", level: 1 })).toBeVisible();

  // A practice contest's page: in Learn since 1 Jan 2027.
  const problems = await contest.owner.json<{ problems: { id: string }[] }>("GET", "/practice-admin/problems");
  const weekly = await contest.owner.json<{ slug: string; title: string }>("POST", "/practice-admin/contests", {
    title: `Weekly ${contest.slug.slice(-6)}`,
    description: "",
    startsAt: new Date(Date.now() + 3_600_000).toISOString(),
    endsAt: new Date(Date.now() + 7_200_000).toISOString(),
    problemIds: [problems.problems[0]!.id],
  });
  await page.goto(`${S}/contests/${weekly.slug}`);
  await expect(page.getByRole("heading", { level: 1, name: weekly.title })).toBeVisible();
  await expect(page.getByText("The problems open when the contest starts.")).toBeVisible();
  await expect(page.getByRole("navigation", { name: "Learn menu" })).toBeVisible();
  await page.getByRole("navigation", { name: "You are here" }).getByRole("link", { name: "Contests" }).click();
  await expect(page).toHaveURL(new RegExp(`${S}/contests$`));
  expect(await page.evaluate(() => localStorage.getItem("parikshaa.flag.learn_v2"))).toBe("1");
});
