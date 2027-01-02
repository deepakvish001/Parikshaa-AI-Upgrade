import { devices, expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { ContestApi, registerCandidate, seedContest, seedLearners, type SeededContest } from "../src/contest-seed.js";
import { consentDevicesIdentity, contestLaunch, fakeScreenShare } from "./contest-support.js";

/**
 * The phone as a second camera (docs/learn/CONTEST.md §3.2 E1, §6.6, §9.5 #13, #24; lanes C7 and C6), in a real browser
 * on each side: a Maximum contest's lobby on the laptop shows a code (hidden until shown, so a neighbour in a lab cannot
 * scan it); a second page, a phone (Pixel 7), opens it and asks for its camera; the laptop is asked whether the phone is
 * theirs, and only after "yes" does the phone take the room's photos and start watching the desk. Then "Change phone":
 * the old link ends and the phone pairs again on the new code.
 *
 * The phone opens the code's address (`/eye/<code>`), as typing the code does: reading the QR code from a screenshot
 * would test a QR decoder, not the contest. Both cameras are Chromium's fake one, showing fixtures/face.y4m.
 */

test.skip(({ browserName }) => browserName !== "chromium", "The fake camera and microphone are Chromium's");
test.use(contestLaunch);
test.setTimeout(180_000);

const api = (baseURL: string | undefined) => `${baseURL ?? "http://localhost:4173"}/api`;

/** The phone link's state as the staff see it (§5.2 #39): the link, whose phone, the last photo's time. */
async function eyeOf(contest: SeededContest, attemptId: string) {
  return (await contest.owner.json<{ eye: { state: string; phoneLabel: string | null; confirmedAt: string | null; lastPhotoAt: string | null } | null }>("GET", `/contests/${contest.contestId}/candidates/${attemptId}`)).eye;
}

/** The code the lobby shows, once shown. */
async function codeOn(page: Page): Promise<string> {
  await page.getByRole("button", { name: "Show the code" }).click();
  await expect(page.getByRole("img", { name: "QR code for your phone" })).toBeVisible();
  const code = (await page.locator(".ct-eye b.ct-mono").nth(1).innerText()).trim();
  expect(code).toMatch(/^[A-Z0-9-]{8,}$/);
  return code;
}

/** On the phone: the camera allowed, paired, the laptop's "yes" awaited, the room's four photos, then placed. */
async function pairPhone(phone: Page, laptop: Page): Promise<void> {
  await phone.getByRole("button", { name: "Allow camera and pair" }).click();
  await expect(phone.getByRole("heading", { name: "Show the room" })).toBeVisible();
  // Photos only after the laptop's yes (§6.6, §13.8): the laptop is asked first.
  await expect(laptop.getByText(/A phone joined: .*Is this yours\?/)).toBeVisible({ timeout: 15_000 });
  await laptop.getByRole("button", { name: "Yes, it is mine" }).click();
  // Kept by the server, not only pressed: until then a photo is refused (409 eye_pending) and the phone asks for it again.
  await expect(laptop.getByText(/A phone joined: .*Is this yours\?/)).toBeHidden({ timeout: 15_000 });
  for (let n = 1; n <= 4; n++) {
    await phone.getByRole("button", { name: `Take photo ${n} of 4` }).click();
    if (n < 4) await expect(phone.getByRole("button", { name: `Take photo ${n + 1} of 4` })).toBeVisible({ timeout: 15_000 });
  }
  await phone.getByRole("button", { name: "It is in place" }).click();
  await expect(phone.getByRole("heading", { name: "Watching your desk" })).toBeVisible();
}

test("a Maximum contest's lobby pairs a phone by its code, asks the laptop first, and changes phones", async ({ page, browser, baseURL }) => {
  const contest = await seedContest(api(baseURL), hashPassword, { preset: "maximum" });
  const [chitra] = await seedLearners(contest.org, 1, `Eye${contest.slug.slice(-6)}`, hashPassword);
  const learner = new ContestApi(api(baseURL), chitra!.token);
  // Registered with a passing system check (the learner spec does both in the page).
  await registerCandidate(contest, learner, "Chitra S");
  await fakeScreenShare(page);

  // Signed in on the laptop by the session hand-off the contest's sign-in uses, back on the brief (§2.1 step 2).
  const brief = `/practice/${contest.site}/contest/${contest.slug}`;
  await page.goto(brief);
  await page.evaluate(([key, path]) => sessionStorage.setItem(key!, path!), [`parikshaa.contest.${contest.site}.return`, brief]);
  // And that the learner went to Google from here: a session in a link is taken only then.
  await page.evaluate((key) => localStorage.setItem(key, String(Date.now())), `parikshaa.practice.${contest.site}.left`);
  await page.goto(`/practice/${contest.site}#session=${encodeURIComponent(chitra!.token)}`);
  await expect(page).toHaveURL(new RegExp(`${brief}$`));
  await page.getByRole("link", { name: "Enter the lobby" }).click();
  await consentDevicesIdentity(page);

  // E1 on the laptop: the phone step, its code hidden until shown.
  await expect(page.getByRole("heading", { name: "Your phone as a second camera" })).toBeVisible();
  await expect(page.getByRole("img", { name: "QR code, hidden until you show it" })).toBeVisible();
  const code = await codeOn(page);
  const attemptId = JSON.parse((await page.evaluate((s) => sessionStorage.getItem(`parikshaa.contest.${s}.attempt`), contest.slug))!).attemptId as string;

  // The phone, a page of its own.
  const phoneContext = await browser.newContext({ ...devices["Pixel 7"], permissions: ["camera"], locale: "en-IN", timezoneId: "Asia/Kolkata" });
  const phone = await phoneContext.newPage();
  await phone.goto(`/eye/${encodeURIComponent(code)}`);
  await expect(phone.getByRole("heading", { name: "Use this phone as a second camera" })).toBeVisible();
  await pairPhone(phone, page);
  await expect(page.getByText(/^Phone connected/)).toBeVisible({ timeout: 20_000 });
  const paired = await eyeOf(contest, attemptId);
  expect(paired).toMatchObject({ state: "paired" });
  expect(paired!.confirmedAt).not.toBeNull();
  await expect.poll(async () => (await eyeOf(contest, attemptId))?.lastPhotoAt ?? null, { timeout: 30_000 }).not.toBeNull();

  // The same code a second time pairs nothing (§9.5 #13: a code works once).
  const stranger = await phoneContext.newPage();
  await stranger.goto(`/eye/${encodeURIComponent(code)}`);
  await stranger.getByRole("button", { name: "Allow camera and pair" }).click();
  await expect(stranger.getByRole("heading", { name: "This code cannot pair a phone" })).toBeVisible();
  await stranger.close();

  // "Change phone": the old link ends there, and the phone pairs again on the new code.
  await page.getByRole("button", { name: "Change phone" }).click();
  const second = await codeOn(page);
  expect(second).not.toBe(code);
  await expect(phone.getByRole("heading", { name: "This phone was unlinked" })).toBeVisible({ timeout: 30_000 });
  await phone.getByLabel("Code").fill(second);
  await phone.getByRole("button", { name: "Pair with this code" }).click();
  await pairPhone(phone, page);
  await expect(page.getByText(/^Phone connected/)).toBeVisible({ timeout: 20_000 });
  await page.getByRole("button", { name: "Continue" }).click();
  await expect(page.getByRole("heading", { name: "Ready: the rules, once more" })).toBeVisible();
  expect(await eyeOf(contest, attemptId)).toMatchObject({ state: "paired" });
  await phoneContext.close();
});
