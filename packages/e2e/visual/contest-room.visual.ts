import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { ContestApi, moveStart, registerCandidate, seedContest, seedLearners, SUM_WRONG } from "../src/contest-seed.js";
import { consentDevicesIdentity, contestLaunch, fakeScreenShare, writeCode } from "../tests/contest-support.js";
import { expectWhole } from "./whole.js";

/**
 * Where a proctored contest is taken, dark and light: its brief (1440 and 390 px), the lobby at its last step, the
 * workspace after a wrong answer, and the learner's result. The dates, the clocks and what the judge measured change
 * from run to run, so the page is given fixed words in their place.
 */
test.use({ ...contestLaunch, viewport: { width: 1440, height: 900 } });
test.setTimeout(180_000);

/** Fonts in, nothing moving, and the words that change with the hour the same every time. */
async function still(page: Page) {
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => {
    const say = (selector: string, words: string) => document.querySelectorAll(selector).forEach((el) => (el.textContent = words));
    say(".ct-hero .ct-row-meta span:first-child", "Mon, 28 Dec · 5:00 pm – 6:00 pm IST");
    say(".ct-rules li:first-child > span:last-child", "The contest runs for one hour.");
    say(".ct-cbox b", "09");
    say(".ct-count-big", "09:00");
    say(".ct-verdict .ct-small", "Slowest test about 0–99 ms.");
    say(".ct-cases-run li", "Example test 1: passed");
    say(".ct-form .ct-t-tick, .ct-stack .ct-t-tick, .ct-card p .ct-t-tick", "passed 28 Dec 2026, 4:50 pm IST");
  });
  await page.mouse.move(0, 0);
  await page.waitForTimeout(200);
}

for (const theme of ["dark", "light"] as const)
  test(`a contest from its brief to its result, ${theme}`, async ({ page, baseURL }) => {
    const api = `${baseURL ?? "http://localhost:4173"}/api`;
    const contest = await seedContest(api, hashPassword, { problems: 3, title: "December Cup", proctoring: { fullscreen: { enforce: true, autoSubmitAfter: 3 } } });
    const { token } = (await seedLearners(contest.org, 1, "Asha", hashPassword))[0]!;
    await registerCandidate(contest, new ContestApi(api, token), "Asha R");
    await fakeScreenShare(page);
    await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
    const brief = `/practice/${contest.site}/contest/${contest.slug}`;
    await page.addInitScript((key) => localStorage.setItem(key, String(Date.now())), `parikshaa.practice.${contest.site}.left`);
    await page.goto(`/practice/${contest.site}#session=${encodeURIComponent(token)}`);
    await expect.poll(() => page.evaluate(() => window.location.hash)).toBe("");

    await page.goto(brief);
    await expect(page.getByText("Registered as")).toBeVisible();
    await still(page);
    await expectWhole(page, `contest-brief-1440-${theme}.png`);
    await page.setViewportSize({ width: 390, height: 844 });
    await still(page);
    await expectWhole(page, `contest-brief-390-${theme}.png`);
    await page.setViewportSize({ width: 1440, height: 900 });

    await page.getByRole("link", { name: "Enter the lobby" }).click();
    await consentDevicesIdentity(page);
    await expect(page.getByRole("heading", { name: "Ready: the rules, once more" })).toBeVisible();
    await still(page);
    await expect(page).toHaveScreenshot(`contest-lobby-1440-${theme}.png`, { mask: [page.getByRole("timer")] });

    await page.getByRole("button", { name: "Go full screen" }).click();
    await moveStart(contest, 5_000);
    await expect(page.getByRole("list", { name: "Problems" })).toBeVisible({ timeout: 45_000 });
    await page.getByRole("button", { name: "Got it" }).click();
    await writeCode(page, "A", SUM_WRONG);
    await page.getByRole("button", { name: "Submit", exact: true }).click();
    await expect(page.getByRole("region", { name: "Last submission" })).toContainText("Wrong answer on test 2", { timeout: 30_000 });
    // The caret's own line and the place on the board are not this picture's to hold.
    await page.locator(".cm-content").evaluate((el: HTMLElement) => el.blur());
    await still(page);
    await expect(page).toHaveScreenshot(`contest-workspace-1440-${theme}.png`, { mask: [page.locator(".ct-timer-big"), page.locator(".kit-fbar-sub"), page.locator(".ct-pill")] });

    await page.getByRole("button", { name: "Finish", exact: true }).click();
    await page.getByRole("dialog", { name: "Finish the contest?" }).getByRole("button", { name: "Finish now" }).click();
    await expect(page).toHaveURL(new RegExp(`${brief}/result$`), { timeout: 30_000 });
    await expect(page.getByRole("heading", { name: "Problem by problem" })).toBeVisible();
    await still(page);
    await expectWhole(page, `contest-result-1440-${theme}.png`);
  });
