import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { ContestApi, enterCandidate, freshTotp, moveStart, registerCandidate, seedContest, seedLearners, SUM_SOLUTION } from "../src/contest-seed.js";
import { contestBrowser, writeCode } from "./contest-support.js";

/**
 * A contest's own checks in a real browser (docs/learn/PROOF-BUILD.md, P3): a candidate told of them in the notice, their
 * problems in an order of their own under a faint code that takes no click, their solution judged as anyone's, two
 * questions on it once they finish; and the organisers' side: the switches in the wizard, whose page a code is, and what
 * was answered, with nobody's score or standing moved.
 */

test.skip(({ browserName }) => browserName !== "chromium", "One engine is enough for these pages; the contest itself is tried in contest-learner.spec.ts");
test.use(contestBrowser);
test.setTimeout(240_000);

const api = (baseURL: string | undefined) => `${baseURL ?? "http://localhost:4173"}/api`;
/** No camera, no screen, no full screen: what is tried here is on the page itself. */
const QUIET = { fullscreen: { enforce: false, autoSubmitAfter: null } };

const lettersOn = async (page: Page): Promise<string> => (await page.getByRole("list", { name: "Problems" }).locator("b").allTextContents()).map((t) => t.trim()[0]).join("");

test("a candidate's own order and page code, two questions on their code, and the reviewer who reads them", async ({ page, baseURL }) => {
  const contest = await seedContest(api(baseURL), hashPassword, { preset: "standard", proctoring: QUIET, problems: 3, checks: ["order", "watermark", "codeQuestions"] });
  const people = await seedLearners(contest.org, 6, `Chk${contest.slug.slice(-5)}`, hashPassword);
  const mine = people[0]!;

  // --- the candidate: the notice says what is kept, and the lobby opens as ever -----------------------------------------
  // As if the learner had just gone to Google from here: a session in a link is taken only then.
  await page.addInitScript((key) => localStorage.setItem(key, String(Date.now())), `parikshaa.practice.${contest.site}.left`);
  await page.goto(`/practice/${contest.site}#session=${encodeURIComponent(mine.token)}`);
  await expect.poll(() => page.evaluate(() => window.location.hash)).toBe("");
  await page.goto(`/practice/${contest.site}/contest/${contest.slug}`);
  await expect(page.locator("body")).toContainText("in an order of their own");
  // Registered and checked through the API, as contest-learner.spec.ts does on the page.
  await registerCandidate(contest, new ContestApi(api(baseURL), mine.token), "Meera C");
  await page.reload();
  await page.getByRole("link", { name: "Enter the lobby" }).click();
  await expect(page.locator(".ct-notice-card")).toContainText("A faint code across the contest's page that stands for you.");
  await page.getByLabel("I have read the notice, and I agree to what it says is collected during this contest.").check();
  await page.getByRole("button", { name: "I agree" }).click();
  await page.getByRole("button", { name: "Continue" }).click();

  // Five more through the API, to have orders to compare.
  const others = [];
  for (const [i, p] of people.slice(1).entries()) others.push(await enterCandidate(contest, new ContestApi(api(baseURL), p.token), `Other ${i + 1}`, { identity: false }));
  const session = async () => JSON.parse((await page.evaluate((s) => sessionStorage.getItem(`parikshaa.contest.${s}.attempt`), contest.slug)) ?? "null") as { attemptId: string } | null;
  await expect.poll(async () => (await session())?.attemptId ?? null, { timeout: 30_000 }).not.toBeNull();
  const { attemptId } = (await session())!;
  await moveStart(contest, 5_000);
  await page.getByRole("button", { name: "Start", exact: true }).click({ timeout: 45_000 });

  // --- the workspace ----------------------------------------------------------------------------------------------------------
  await expect(page.getByRole("list", { name: "Problems" })).toBeVisible({ timeout: 45_000 });
  const firstVisit = page.getByRole("button", { name: "Got it" });
  if (await firstVisit.isVisible()) await firstVisit.click();
  const given = await contest.owner.json<{ mark: string; letters: string[] }>("GET", `/contests/${contest.contestId}/checks/candidates/${attemptId}`);
  expect(await lettersOn(page)).toBe(given.letters.join(""));
  const orders = new Set([given.letters.join("")]);
  for (const o of others) orders.add((await o.attempt.json<{ problems: { letter: string }[] }>("GET", "/attempts/me/contest")).problems.map((p) => p.letter).join(""));
  expect(orders.size).toBeGreaterThan(1);
  const marks = page.locator(".ct-code-marks");
  await expect(marks).toHaveAttribute("aria-hidden", "true");
  await expect(marks.locator("span").first()).toHaveText(given.mark);
  // It lies over the page and takes no click: what is under it is what the pointer meets.
  const under = await page.getByRole("button", { name: "Submit", exact: true }).evaluate((el) => {
    const box = el.getBoundingClientRect();
    const hit = document.elementFromPoint(box.x + box.width / 2, box.y + box.height / 2);
    return hit !== null && el.contains(hit);
  });
  expect(under).toBe(true);
  // Someone who asked for more contrast reads the code once, and no pattern.
  await page.emulateMedia({ contrast: "more" });
  await expect(marks).toBeHidden();
  await expect(page.getByText(`Page code ${given.mark}`)).toBeVisible();
  await page.emulateMedia({ contrast: null });

  // --- solved as anyone solves it, and finished ----------------------------------------------------------------------------------
  const first = given.letters[0]!;
  await writeCode(page, first, SUM_SOLUTION);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByRole("region", { name: "Last submission" })).toContainText("Accepted", { timeout: 45_000 });
  await page.getByRole("button", { name: "Finish", exact: true }).click();
  await page.getByRole("dialog", { name: "Finish the contest?" }).getByRole("button", { name: "Finish now" }).click();
  await expect(page).toHaveURL(new RegExp(`/contest/${contest.slug}/result$`), { timeout: 30_000 });
  const board = async () => (await contest.owner.json<{ rows: { attemptId: string; rank: number; solved: number; penalty: number }[] }>("GET", `/contests/${contest.contestId}/board`)).rows.map(({ attemptId: a, rank, solved, penalty }) => ({ a, rank, solved, penalty }));
  const before = await board();

  // --- two questions on that code, made by running it ------------------------------------------------------------------------------
  const card = page.getByRole("region", { name: "Questions on your own code" });
  await expect(card).toContainText("They change no score and no rank.", { timeout: 90_000 });
  await card.getByRole("button", { name: "Open the questions" }).click();
  await expect(card.getByRole("timer")).toBeAttached();
  const outputs = card.getByLabel(/^(Output|Value of)/);
  for (const box of await outputs.all()) await box.fill("0");
  for (const group of await card.getByRole("group").all()) {
    const choice = group.getByRole("radio").first();
    if ((await choice.count()) > 0) await choice.check();
  }
  await card.getByRole("button", { name: "Send my answers" }).click();
  await expect(card).toContainText("These questions are over", { timeout: 15_000 });
  await expect(card).not.toContainText(/wrong|right/i);
  expect(await board()).toEqual(before);

  // --- the organisers: the switches, the code, the answers ---------------------------------------------------------------------------
  await page.goto("/console/");
  await page.getByLabel("Email").fill(contest.email);
  await page.getByLabel("Password", { exact: true }).fill(contest.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByLabel("Code from your authenticator app").fill(await freshTotp(contest));
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Contests", exact: true }).click();
  await page.getByRole("button", { name: `Open ${contest.title}` }).click();
  await page.getByRole("tab", { name: "Review", exact: true }).click();
  await page.getByRole("tab", { name: "Checks", exact: true }).click();
  await page.getByLabel("Page code").fill(given.mark.toLowerCase().replace("-", " "));
  await page.getByRole("button", { name: "Find", exact: true }).click();
  const found = page.getByRole("list", { name: "The candidate with this code" });
  await expect(found).toContainText("Meera C");
  await expect(page.getByRole("region", { name: "Candidates and their checks" })).toContainText(/Meera C.*\d of \d right/);
  await found.getByRole("button", { name: "Open Meera C" }).click();
  const drawer = page.getByRole("dialog", { name: "Candidate: Meera C" });
  await drawer.getByRole("tab", { name: "Checks" }).click();
  await expect(drawer).toContainText(given.letters.join(", "));
  await expect(drawer.getByRole("list", { name: "Questions and answers" })).toBeVisible();
  await expect(drawer).toContainText("a wrong answer is not a finding");
  expect((await contest.owner.json<{ cases: unknown[] }>("GET", `/contests/${contest.contestId}/integrity`)).cases).toEqual([]);
});
