import { randomBytes } from "node:crypto";
import AxeBuilder from "@axe-core/playwright";
import { BOARD_NOTICE_VERSION } from "@parikshaa/core";
import { expect, test, type Page } from "@playwright/test";
import { as, bearer, ok, seed } from "./community-seed.js";
import { consoleSignIn } from "./support.js";

/**
 * What learners show each other (TP2 rows 42 and 72), in a real browser with the switches on: a learner joins the
 * leaderboard under a name of their choosing; another writes on a problem, marks a solution, is reported, and is held
 * until a Moderator, who sees that page of the console alone, decides. Each page fits 1440, 390 and 320 px, and axe finds
 * nothing serious on it.
 */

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
    await ok(request.put(`/api/practice/${s.site}/board/me`, { headers: bearer(s.learners[who]), data: { name, adult: true, noticeVersion: BOARD_NOTICE_VERSION } }));
  }
  await as(page, s, s.learners.asha, "leaderboard");
  // Two have joined and three are needed: nobody is named.
  await expect(page.getByText("The board opens when more learners join.")).toBeVisible();
  await expect(page.getByText("Blue Fox")).toHaveCount(0);
  await page.getByLabel("Board name").fill("Night Owl");
  await page.getByRole("checkbox", { name: "I am 18 or older" }).check();
  await page.getByRole("button", { name: "Join" }).click();
  await expect(page.getByRole("list", { name: "Top three" })).toContainText("Night Owl");
  await expect(page.getByRole("region", { name: "Your place" })).toContainText("1Night Owl");
  await expect(page.getByRole("list", { name: "Top three" })).toContainText("3 points");
  // No account's name is on the page beside the learner's own.
  await expect(page.getByRole("list", { name: "Top three" })).not.toContainText("Ravi");
  await fits(page);

  await page.getByRole("button", { name: "Leave the leaderboard" }).click();
  await page.getByRole("dialog").getByRole("button", { name: "Leave", exact: true }).click();
  await expect(page.getByRole("heading", { name: "Join the leaderboard" })).toBeVisible();
  await expect(page.getByText("Night Owl")).toHaveCount(0);
  // Leaving is no way around "once in 30 days": back under that name, or not yet.
  await expect(page.getByText(/you can come back only under that name/)).toBeVisible();
  await page.getByLabel("Board name").fill("Day Owl");
  await page.getByRole("checkbox", { name: "I am 18 or older" }).check();
  await page.getByRole("button", { name: "Join" }).click();
  await expect(page.getByRole("alert")).toContainText("You left with another name");
  await fits(page);
});

test("a post with a solution is kept back, reported, held, and decided by a moderator", async ({ page, request, browser }) => {
  // One long walk through two people's pages and the console: axe at three widths on each part of the Moderation page.
  test.setTimeout(180_000);
  const s = await seed(request, { screens: ["profile"], features: { publicProfile: true } });
  await as(page, s, s.learners.asha, `problems/${s.problem}`);
  await page.getByRole("tab", { name: "Discussion" }).click();
  await expect(page.getByRole("heading", { name: "No questions yet" })).toBeVisible();
  await page.getByLabel("Ask or share something").fill("Read it, then print it:\n```python\nprint(input())\n```");
  await expect(page.getByRole("checkbox", { name: "This gives away a solution" })).toBeChecked();
  await page.getByRole("button", { name: "Post", exact: true }).click();
  await expect(page.getByRole("article", { name: /^Thread by Learner 1: / })).toContainText("print(input())");
  await fits(page);

  // Ravi has not solved it: the solution never reaches his browser. He reports it.
  const other = await browser.newContext();
  const ravi = await other.newPage();
  // Each answer's text is still being read when the page already shows it: all are waited for below.
  const reads: Promise<string>[] = [];
  ravi.on("response", (r) => {
    if (r.url().includes("/discussion/")) reads.push(r.text().catch(() => ""));
  });
  await as(ravi, s, s.learners.ravi, `problems/${s.problem}?tab=discussion`);
  await expect(ravi.getByText("This post has a solution.")).toBeVisible();
  const answers = (await Promise.all(reads)).filter((text) => text !== "");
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
  await expect(nav.getByRole("button", { name: "Community", exact: true })).toBeVisible();
  // Home says that a report waits, and leads to it.
  await expect(desk.getByText("1 reported post is waiting")).toBeVisible();
  await desk.getByRole("button", { name: "Open Moderation" }).click();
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

  // What learners share elsewhere is on the same page, and answers this role.
  for (const [tab, text] of [["Interview write-ups", "No write-up is reported."], ["Success stories", "No stories here yet."], ["Peer solutions", /No learner has listed a solution yet|Peer solutions are off/]] as const) {
    await desk.getByRole("tab", { name: tab }).click();
    await expect(desk.getByText(text).first()).toBeVisible();
    await fits(desk, ".lb-admin");
  }

  // A profile Meena opened: hidden with a reason, and shown again.
  await ok(request.put(`/api/practice/${s.site}/space/profile/open`, { headers: bearer(s.learners.meena), data: { on: true, username: `meena-${randomBytes(3).toString("hex")}`, adult: true } }));
  await desk.getByRole("tab", { name: "Open profiles" }).click();
  await desk.getByRole("button", { name: "Hide Meena's profile" }).click();
  await desk.getByLabel("Why Meena's profile is hidden (they see this)").fill("Someone else's photo.");
  await desk.getByRole("button", { name: "Hide the profile" }).click();
  await expect(desk.getByText("Hidden: Someone else's photo.")).toBeVisible();
  await fits(desk, ".lb-admin");
  await desk.getByRole("button", { name: "Show again: Meena's profile" }).click();
  await expect(desk.getByRole("button", { name: "Hide Meena's profile" })).toBeVisible();

  // The leaderboard's own page, for the same Moderator.
  await desk.getByRole("tab", { name: "Leaderboard" }).click();
  await expect(desk.getByText("Nobody has joined the leaderboard yet.")).toBeVisible();
  await fits(desk, ".lb-admin");
});
