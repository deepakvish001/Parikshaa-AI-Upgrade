import { expect, test, type Page } from "@playwright/test";
import { TEST_LEVEL_POLICIES, attemptId as toAttemptId, orgId, type TestLevel } from "@parikshaa/core";
import { connect } from "@parikshaa/store";
import { AttemptTokens } from "../../api/src/auth.js";
import { appUrl, ORG, SECRET } from "../src/database.js";
import { contestLaunch, fakeScreenShare } from "./contest-support.js";
import { seedSitting, SHORT, type Sitting } from "./support.js";

/**
 * A job's test at a stricter level in a real browser (docs/HIRE-V2.md §10 M4; tracker row 194): full screen, the whole
 * screen shared with pictures of it, one tab, the phone linked, and what covers the questions when one of them stops.
 *
 * Opening it from an application (the notice, the agreement, the device) is the API's own test (hire-proctoring.test.ts);
 * here an attempt is given the level's rules as opening it does, and the token that names one device.
 */
test.skip(({ browserName }) => browserName !== "chromium", "The fake camera is Chromium's");
test.use(contestLaunch);

const query = async <T extends object>(sql: string, params: unknown[]): Promise<readonly T[]> => {
  const db = connect(appUrl, { max: 1 });
  try {
    return await db.transaction((tx) => tx.query<T>(sql, params), { "parikshaa.org_id": ORG, "parikshaa.actor": "staff" });
  } finally {
    await db.end();
  }
};

/** An attempt as a job's round at this level begins it, and its token. */
async function opened(sitting: Sitting, page: Page, level: TestLevel): Promise<{ readonly attemptId: string; readonly url: string }> {
  const code = new URL(sitting.links["CS001"]!).searchParams.get("invite")!;
  const res = await page.request.post("/api/invitations/redeem", { data: { code } });
  expect(res.status(), await res.text()).toBe(200);
  const { attemptId } = (await res.json()) as { attemptId: string };
  await query(`INSERT INTO hire_attempt_rules (org_id, attempt_id, level, policy, ai_rule) VALUES ($1, $2, $3, $4, 'off')`, [ORG, attemptId, level, JSON.stringify(TEST_LEVEL_POLICIES[level])]);
  const token = await new AttemptTokens(SECRET).issue({ orgId: orgId(ORG), attemptId: toAttemptId(attemptId), examId: sitting.examId as never, candidateId: "CS001" as never, strict: true }, 3600);
  return { attemptId, url: `/?token=${encodeURIComponent(token)}` };
}

const events = async (attemptId: string) => (await query<{ kind: string }>(`SELECT kind FROM proctor_events WHERE attempt_id = $1 ORDER BY at`, [attemptId])).map((e) => e.kind);
const media = async (attemptId: string) => new Set((await query<{ kind: string }>(`SELECT kind FROM proctor_media WHERE attempt_id = $1`, [attemptId])).map((e) => e.kind));

async function identity(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Take my photo" }).click();
  await page.getByRole("button", { name: "Use this photo" }).click();
  await page.getByRole("button", { name: /my ID/ }).click();
  await page.getByRole("button", { name: /Use this photo|Send/ }).click();
}

test("a strict test: the screen shared, full screen, and the questions covered while it is left", async ({ page, request, context }) => {
  const sitting = await seedSitting(request, { questions: [SHORT] });
  await fakeScreenShare(page);
  const { attemptId, url } = await opened(sitting, page, "strict");
  await page.goto(url);
  await identity(page);
  await expect(page.getByRole("heading", { name: "Share your whole screen" })).toBeVisible();
  await expect(page.getByText(SHORT.stem)).toHaveCount(0);
  await page.getByRole("button", { name: "Share my whole screen" }).click();
  await page.getByRole("button", { name: "Go to full screen and begin" }).click();
  await expect(page.getByText(SHORT.stem)).toBeVisible();
  await expect(page.getByText("No AI on this question")).toBeVisible();
  expect(await page.evaluate(() => document.fullscreenElement !== null)).toBe(true);

  // Pasting something from elsewhere is refused; what was typed stays through everything after.
  const answer = page.getByRole("textbox").first();
  await answer.click();
  await page.keyboard.type("The interval halves");
  await answer.evaluate((el) => {
    const data = new DataTransfer();
    data.setData("text/plain", "from another site");
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(answer).toHaveValue("The interval halves");

  await page.evaluate(() => document.exitFullscreen());
  await expect(page.getByRole("heading", { name: "You left full screen" })).toBeVisible();
  await expect(page.getByText(SHORT.stem)).toBeHidden();
  await page.getByRole("button", { name: "Back to full screen" }).click();
  await expect(page.getByText(SHORT.stem)).toBeVisible();
  await expect(answer).toHaveValue("The interval halves");

  await page.evaluate(() => (window as unknown as { __stopShare: () => void }).__stopShare());
  await expect(page.getByRole("heading", { name: "Screen sharing stopped" })).toBeVisible();
  await page.getByRole("button", { name: "Share my whole screen" }).click();
  await expect(page.getByText(SHORT.stem)).toBeVisible();

  await expect.poll(() => events(attemptId)).toEqual(expect.arrayContaining(["fullscreen_exit", "fullscreen_return", "paste_blocked", "screen_share_off", "screen_share_on"]));
  // Another window in front for a few seconds: a picture of the screen goes with it, long before the two-minute one.
  await page.evaluate(() => window.dispatchEvent(new Event("blur")));
  await expect.poll(() => media(attemptId), { timeout: 20_000 }).toEqual(new Set(["selfie", "id", "snapshot", "screen"]));

  // The same link in another tab is another device: it is told so, and shows nothing of the test.
  const second = await context.newPage();
  await second.goto(url);
  await expect(second.getByRole("heading", { name: "This test is open on another device" })).toBeVisible();
  await expect(second.getByText(SHORT.stem)).toHaveCount(0);
});

test("a maximum test: a phone linked before the questions, and handed in at the fifth exit", async ({ page, request, browser, baseURL }) => {
  const sitting = await seedSitting(request, { questions: [SHORT] });
  await fakeScreenShare(page);
  const { attemptId, url } = await opened(sitting, page, "maximum");
  await page.goto(url);
  await identity(page);
  await page.getByRole("button", { name: "Share my whole screen" }).click();
  await expect(page.getByRole("heading", { name: "Your phone as a second camera" })).toBeVisible();
  await page.getByRole("button", { name: "Show the code" }).click();
  const link = /\/eye\/[A-Z0-9-]+/.exec((await page.getByText(/\/eye\//).textContent())!)![0];

  const phone = await (await browser.newContext({ viewport: { width: 390, height: 844 }, permissions: ["camera"], ...(baseURL === undefined ? {} : { baseURL }) })).newPage();
  await phone.goto(link);
  await phone.getByRole("button", { name: "Allow camera and pair" }).click();
  await page.getByRole("button", { name: "Yes, it is mine" }).click();
  for (let n = 1; n <= 4; n++) await phone.getByRole("button", { name: `Take photo ${n} of 4` }).click();
  await phone.getByRole("button", { name: "It is in place" }).click();
  await expect(phone.getByRole("heading", { name: "Watching your desk" })).toBeVisible();
  await page.getByRole("button", { name: "Go on" }).click();
  await page.getByRole("button", { name: "Go to full screen and begin" }).click();
  await expect(page.getByText(SHORT.stem)).toBeVisible();
  await expect.poll(async () => [...(await media(attemptId))].filter((k) => k === "phone" || k === "room").sort()).toEqual(["phone", "room"]);

  await page.getByRole("textbox").first().fill("The interval halves");
  for (let n = 1; n <= 5; n++) {
    await page.evaluate(() => document.exitFullscreen());
    if (n === 5) break;
    await expect(page.getByText(`Count: ${n}. The limit is 5.`)).toBeVisible();
    await page.getByRole("button", { name: "Back to full screen" }).click();
    await expect(page.getByText(SHORT.stem)).toBeVisible();
  }
  await expect.poll(async () => (await query<{ type: string }>(`SELECT event ->> 'type' AS type FROM exam_ledger WHERE attempt_id = $1`, [attemptId])).map((e) => e.type)).toContain("attempt_submitted");
  await expect(page.getByRole("heading", { name: "Your test is being handed in" })).toBeHidden();
  await expect(page.getByRole("button", { name: "Back to full screen" })).toBeHidden();
});
