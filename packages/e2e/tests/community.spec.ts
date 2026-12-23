import AxeBuilder from "@axe-core/playwright";
import { hashPassword } from "@parikshaa/api";
import { DEFAULT_LEARN_CONFIG } from "@parikshaa/core";
import { expect, test, type APIRequestContext, type Page } from "@playwright/test";
import { ripenLearner, seedOrganisation, verifyLearner } from "../src/database.js";
import { consoleSignIn, turnOnTwoStep } from "./support.js";

/**
 * What learners show each other (TP2 rows 42 and 72), in a real browser with the switches on: a learner joins the
 * leaderboard under a name of their choosing; another writes on a problem, marks a solution, is reported, and is held
 * until a Moderator, who sees that page of the console alone, decides. Each page fits 1440, 390 and 320 px, and axe finds
 * nothing serious on it.
 */

const PASSWORD = "a long enough password";

interface Seeded {
  readonly site: string;
  readonly org: string;
  readonly problem: string;
  readonly lesson: string;
  readonly learners: Readonly<Record<"asha" | "ravi" | "meena", string>>;
  readonly moderator: { readonly email: string; readonly password: string; readonly codes: readonly string[]; readonly token: string };
}

async function ok(res: ReturnType<APIRequestContext["get"]>): Promise<Record<string, unknown>> {
  const r = await res;
  expect(r.ok(), await r.text()).toBe(true);
  return r.status() === 204 ? {} : ((await r.json()) as Record<string, unknown>);
}
const bearer = (token: string) => ({ authorization: `Bearer ${token}` });

/** A site of this test's own with both switches on, a code problem, a lesson, three learners an account of a fortnight, and a Moderator with two-step sign-in. */
async function seed(request: APIRequestContext): Promise<Seeded> {
  const site = `community-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
  const owner = await seedOrganisation(hashPassword, site, "Nalanda Institute of Technology");
  const { token } = (await ok(request.post("/api/auth/login", { data: owner }))) as { token: string };
  await turnOnTwoStep(request, token, owner.password);
  const headers = bearer(token);
  await ok(request.put("/api/practice-admin/site", { headers, data: { slug: site, title: "Nalanda Practice", welcome: "", open: true } }));
  const filed = await ok(
    request.post("/api/bank", {
      headers,
      data: {
        question: { kind: "code", stem: "Echo a number\n\nRead a number and print it.", maxScore: 1, rubric: [], language: "python", languages: ["python"], tests: [{ id: "t", input: "1\n", expected: "1\n", hidden: false, weight: 1 }, { id: "h", input: "7\n", expected: "7\n", hidden: true, weight: 1 }], limits: { timeMs: 3000 } },
        difficulty: "easy",
        tags: ["input"],
      },
    }),
  );
  const problem = (await ok(request.post("/api/practice-admin/problems", { headers, data: { bankQuestionId: filed["id"] } })))["slug"] as string;
  const lesson = (await ok(request.post("/api/practice-admin/lessons", { headers, data: { title: "Reading input", body: "A program reads its input line by line.", estMinutes: 5, published: true } })))["slug"] as string;
  const config = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "achievements" ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, leaderboard: true, discussion: true },
  };
  await ok(request.put("/api/practice-admin/learn-config", { headers, data: { config, version: 0 } }));
  await ok(request.put("/api/practice-admin/social/settings", { headers, data: { minMembers: 3, readOnly: false, houseRules: "Be kind. Mark solutions.", version: 0 } }));

  const learner = async (name: string) => {
    const email = `${name.toLowerCase()}@${site}.test`;
    const session = (await ok(request.post(`/api/practice/${site}/signup`, { data: { name, email, password: PASSWORD } })))["token"] as string;
    await ripenLearner(site, email, 1);
    await verifyLearner(site, email);
    await ok(request.post(`/api/practice/${site}/lessons/${lesson}/done`, { headers: bearer(session) }));
    return session;
  };
  const learners = { asha: await learner("Asha"), ravi: await learner("Ravi"), meena: await learner("Meena") };

  const moderator = { email: `mo@${site}.test`, password: "a moderator's password, long enough" };
  await ok(request.post("/api/staff", { headers, data: { ...moderator, name: "Mo", role: "moderator" } }));
  const signedIn = (await ok(request.post("/api/auth/login", { data: moderator })))["token"] as string;
  const { recoveryCodes } = await turnOnTwoStep(request, signedIn, moderator.password);
  return { site, org: site, problem, lesson, learners, moderator: { ...moderator, codes: recoveryCodes, token: signedIn } };
}

/** The page as one learner, in Learn. */
async function as(page: Page, s: Seeded, token: string, path: string) {
  await page.goto(`/practice/${s.site}/signin?learn_v2=1`);
  await page.evaluate(([key, value]) => localStorage.setItem(key!, value!), [`parikshaa.practice.${s.site}.session`, token]);
  await page.goto(`/practice/${s.site}/${path}`);
}

async function serious(page: Page, part: string): Promise<string[]> {
  await page.addStyleTag({ content: "*, *::before, *::after { animation: none !important; transition: none !important; }" });
  const result = await new AxeBuilder({ page }).include(part).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa"]).analyze();
  return result.violations.filter((v) => v.impact === "serious" || v.impact === "critical").map((v) => `${v.id}: ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`);
}
/** On a laptop and two phones: nothing wider than the page, and nothing serious for axe in `part`. */
async function fits(page: Page, part = "body") {
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 900 });
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth), `${width} px`).toBeLessThanOrEqual(0);
    expect(await serious(page, part), `${width} px`).toEqual([]);
  }
  await page.setViewportSize({ width: 1440, height: 900 });
}

test("a learner joins the leaderboard under a name of their own, and leaves it", async ({ page, request }) => {
  const s = await seed(request);
  for (const [who, name] of [["ravi", "Blue Fox"], ["meena", "Quiet Cat"]] as const) {
    await ok(request.put(`/api/practice/${s.site}/board/me`, { headers: bearer(s.learners[who]), data: { name, adult: true, noticeVersion: 1 } }));
  }
  await as(page, s, s.learners.asha, "achievements/leaderboard");
  // Two have joined and three are needed: nobody is named.
  await expect(page.getByText("The board opens when more learners join.")).toBeVisible();
  await expect(page.getByText("Blue Fox")).toHaveCount(0);
  await page.getByLabel("Board name").fill("Night Owl");
  await page.getByRole("checkbox", { name: "I am 18 or older" }).check();
  await page.getByRole("button", { name: "Join" }).click();
  await expect(page.getByRole("region", { name: "Top three" })).toContainText("Night Owl");
  await expect(page.getByRole("region", { name: "Your place" })).toContainText("#1");
  await expect(page.getByRole("region", { name: "Top three" })).toContainText("3 points");
  // No account's name is on the page beside the learner's own.
  await expect(page.getByRole("region", { name: "Top three" })).not.toContainText("Ravi");
  await fits(page);

  await page.getByRole("button", { name: "Leave the leaderboard" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Leave", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Join the leaderboard" })).toBeVisible();
  await expect(page.getByText("Night Owl")).toHaveCount(0);
});

test("a post with a solution is kept back, reported, held, and decided by a moderator", async ({ page, request, browser }) => {
  test.setTimeout(120_000);
  const s = await seed(request);
  await as(page, s, s.learners.asha, `problems/${s.problem}`);
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(page.getByRole("heading", { name: "No questions yet" })).toBeVisible();
  await page.getByLabel("Ask or share something").fill("Read it, then print it:\n```python\nprint(input())\n```");
  await expect(page.getByRole("checkbox", { name: "This gives away a solution" })).toBeChecked();
  await page.getByRole("button", { name: "Post", exact: true }).click();
  await expect(page.getByRole("article", { name: "Thread by Learner 1" })).toContainText("print(input())");
  await fits(page);

  // Ravi has not solved it: the solution never reaches his browser. He reports it.
  const other = await browser.newContext();
  const ravi = await other.newPage();
  const answers: string[] = [];
  ravi.on("response", (r) => {
    if (r.url().includes("/discussion/")) void r.text().then((t) => answers.push(t)).catch(() => undefined);
  });
  await as(ravi, s, s.learners.ravi, `problems/${s.problem}?tab=discussion`);
  await expect(ravi.getByText("This post has a solution.")).toBeVisible();
  expect(answers.length).toBeGreaterThan(0);
  expect(answers.join()).not.toContain("print(input())");
  await ravi.getByRole("button", { name: "More for the post by Learner 1" }).click();
  await ravi.getByRole("menuitem", { name: "Report" }).click();
  await ravi.getByRole("radio", { name: "It has someone's personal details" }).check();
  await ravi.getByRole("dialog").getByRole("button", { name: "Report" }).click();
  await expect(ravi.getByRole("heading", { name: "Thanks. A moderator will look." })).toBeVisible();
  await ravi.getByRole("button", { name: "Done" }).click();
  await expect(ravi.getByRole("heading", { name: "No questions yet" })).toBeVisible();
  await page.reload();
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(page.getByText("Waiting for a moderator. Only you see this post.")).toBeVisible();

  // The Moderator's console has that page's group, and nothing of the exams.
  const desk = await (await browser.newContext()).newPage();
  await consoleSignIn(desk, s.moderator, s.moderator.codes[0]!);
  const nav = desk.getByRole("navigation", { name: "Account" });
  await expect(nav.getByRole("button", { name: "Question bank" })).toHaveCount(0);
  await nav.getByRole("button", { name: "Community", exact: true }).click();
  await desk.getByRole("tab", { name: "Moderation", exact: true }).click();
  const card = desk.getByRole("article", { name: /Post by Asha/ });
  await expect(card).toContainText("Personal details");
  await fits(desk, ".lb-admin");
  await card.getByRole("button", { name: "Keep" }).click();
  await expect(desk.getByText("Nothing is reported.")).toBeVisible();
  await ravi.reload();
  await expect(ravi.getByText("This post has a solution.")).toBeVisible();

  // Then hidden with a reason, and its author muted; each is said to her.
  await desk.getByRole("tab", { name: "All posts" }).click();
  await card.getByRole("button", { name: "Hide" }).click();
  await desk.getByLabel("Reason, which the learner reads").fill("It gives the whole answer away.");
  await desk.getByRole("dialog").getByRole("button", { name: "Hide" }).click();
  await expect(card).toContainText("It gives the whole answer away.");
  await card.getByRole("button", { name: "Mute the author" }).click();
  await desk.getByLabel("Reason, which the learner reads").fill("Whole answers, again and again.");
  await desk.getByRole("dialog").getByRole("button", { name: "Mute" }).click();
  await desk.getByRole("tab", { name: "Muted" }).click();
  await expect(desk.getByText("Whole answers, again and again.")).toBeVisible();
  await page.reload();
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(page.getByText("Hidden: It gives the whole answer away.")).toBeVisible();
  await expect(page.getByText(/You cannot post until/)).toBeVisible();
  await desk.getByRole("button", { name: "Lift the mute on Asha" }).click();
  await expect(desk.getByText("Nobody is muted now.")).toBeVisible();

  // The leaderboard's own page, for the same Moderator.
  await desk.getByRole("tab", { name: "Leaderboard" }).click();
  await expect(desk.getByText("Nobody has joined the leaderboard yet.")).toBeVisible();
  await fits(desk, ".lb-admin");
});
