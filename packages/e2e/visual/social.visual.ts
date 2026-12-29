import { BOARD_NOTICE_VERSION } from "@parikshaa/core";
import { expect, test, type Page } from "@playwright/test";
import { as, bearer, ok, seed, type Seeded } from "../tests/community-seed.js";
import { consoleSignIn } from "../tests/support.js";
import { setupOnce } from "./setup-once.js";
import { expectWhole, expectWindow } from "./whole.js";

/**
 * TP2 lane B's screens: the leaderboard, a problem's and a lesson's discussion, and the Moderator's two console pages,
 * at 1440 and 390 px in both themes, on a site of this file's own.
 */

const dates = (page: Page) => [page.locator(".ln-dated"), page.locator("time"), page.locator(".lb-foot > span")];

let s: Omit<Seeded, "another">;
test.beforeAll(async ({ request }, info) => {
  s = await setupOnce(info, async () => {
    const s = await seed(request);
    const board = `/api/practice/${s.site}/board/me`;
    // Two more, so that a place is in the table; Asha's own work puts her first.
    for (const [who, name] of [["asha", "Night Owl"], ["ravi", "Blue Fox"], ["meena", "Quiet Cat"], ["Zoya", "Red Kite"], ["Kabir", "Lime Tree"]] as const) {
      const token = who in s.learners ? s.learners[who as "asha"] : await s.another(who);
      // One with a problem solved, for a step above the rest.
      if (who === "Zoya") await ok(request.post(`/api/practice/${s.site}/problems/${s.problem}/submit`, { headers: bearer(token), data: { answer: "print(input())\n", language: "python" } }));
      await ok(request.put(board, { headers: bearer(token), data: { name, adult: true, noticeVersion: BOARD_NOTICE_VERSION } }));
    }
    const talk = `/api/practice/${s.site}/discussion/problem/${s.problem}`;
    const say = (who: keyof Seeded["learners"], body: string, more: object = {}) =>
      ok(request.post(talk, { headers: bearer(s.learners[who]), data: { body, spoiler: false, clientKey: `${who}-${body.length}-visual`, ...more } }));
    const thread = await say("asha", "Why must the number be read as **text** first?\n\n- `input()` gives a string\n- `print` takes anything");
    await say("ravi", "Because the judge compares what you print, not a number.", { parentId: thread["id"] });
    const last = await say("meena", "Then `int()` is not needed here at all.", { parentId: thread["id"] });
    // Read by Asha already, or the first of these tests would read it for the rest ("New replies" is learn-news.visual.ts's).
    await ok(request.post(`/api/practice/${s.site}/discussion-posts/${thread["id"] as string}/seen`, { headers: bearer(s.learners.asha), data: { upTo: last["id"] } }));
    const answer = await say("ravi", "Two lines do it:\n\n```python\nn = input()\nprint(n)\n```", { spoiler: true });
    await ok(request.put(`/api/practice/${s.site}/discussion-posts/${thread["id"] as string}/like`, { headers: bearer(s.learners.ravi), data: { on: true } }));
    await ok(request.post(`/api/practice/${s.site}/discussion-posts/${answer["id"] as string}/report`, { headers: bearer(s.learners.meena), data: { reason: "gives_answer", note: "The whole program" } }));
    const { another: _, ...rest } = s;
    return rest;
  });
});

for (const theme of ["dark", "light"] as const) {
  for (const [width, height] of [[1440, 900], [390, 844]] as const) {
    test(`learn, ${width} px, ${theme}: the leaderboard and a discussion`, async ({ page }) => {
      await page.setViewportSize({ width, height });
      await page.addInitScript((t) => localStorage.setItem("parikshaa.learn.theme", t), theme);
      await as(page, s, s.learners.asha, "leaderboard");
      await expect(page.getByRole("region", { name: "Your place" })).toBeVisible();
      await expectWhole(page, `learn-leaderboard-${width}-${theme}.png`, { mask: dates(page) });
      await as(page, s, s.learners.asha, `problems/${s.problem}?tab=discussion`);
      await expect(page.getByText("This post has a solution.")).toBeVisible();
      await expectWindow(page, `learn-discussion-${width}-${theme}.png`, { mask: dates(page) });
      await as(page, s, s.learners.asha, `lessons/${s.lesson}`);
      await page.getByRole("region", { name: "Discussion" }).scrollIntoViewIfNeeded();
      await expect(page.getByRole("heading", { name: "No questions yet" })).toBeVisible();
      await expectWhole(page.getByRole("region", { name: "Discussion" }), `learn-discussion-lesson-${width}-${theme}.png`);
    });
  }

  test(`console, 1440 px, ${theme}: moderation and the leaderboard's members`, async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.emulateMedia({ colorScheme: theme });
    await consoleSignIn(page, s.moderator, s.moderator.codes[theme === "dark" ? 0 : 1]!);
    await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Community", exact: true }).click();
    await page.getByRole("tab", { name: "Moderation", exact: true }).click();
    await expect(page.getByRole("article")).toHaveCount(1);
    await expectWhole(page.locator(".lb-admin"), `console-moderation-${theme}.png`, { mask: [...dates(page), page.locator(".lb-oldest"), page.locator(".lb-reports .notice")] });
    await page.getByRole("tab", { name: "Leaderboard", exact: true }).click();
    await expect(page.getByRole("row")).toHaveCount(6);
    await expectWhole(page.locator(".lb-admin"), `console-leaderboard-${theme}.png`, { mask: dates(page) });
  });
}
