import { randomInt } from "node:crypto";
import { expect, test, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { confirmEmail, ContestApi, moveStart, registerCandidate, seedContest, seedLearners, SUM_SOLUTION, SUM_WRONG, type SeededContest } from "../src/contest-seed.js";
import { consentDevicesIdentity, contestLaunch, fakeScreenShare, writeCode } from "./contest-support.js";

/**
 * A learner's proctored contest in a real browser (docs/learn/CONTEST.md §2.1, §3.1, §9.5 #2, #9, #10, #24; lane C6):
 * signed out on the brief, an account made there, registered under a name of their own, the system check, the lobby
 * (consent to the contest's notice, camera, microphone and the whole screen, the identity photos), the problems at the
 * start and not before, Run and Submit (a wrong answer, then accepted), full screen left and taken back, a paste from
 * outside refused, a question asked and answered, Finish, and the provisional result. A Strict contest, the face in
 * Chromium's fake camera.
 *
 * What the browser does is checked on the server too, through the staff's own routes: an observation recorded is what a
 * reviewer sees (signals are observations; a person decides).
 */

test.skip(({ browserName }) => browserName !== "chromium", "The fake camera and microphone are Chromium's");
test.use(contestLaunch);
// The lobby, the start and two judged submissions in one go.
test.setTimeout(240_000);

const api = (baseURL: string | undefined) => `${baseURL ?? "http://localhost:4173"}/api`;

/** Staff's view of one candidate: what was recorded, by kind (§5.2 #39). */
async function counts(contest: SeededContest, attemptId: string): Promise<Record<string, number>> {
  return (await contest.owner.json<{ counts: Record<string, number> }>("GET", `/contests/${contest.contestId}/candidates/${attemptId}`)).counts;
}

/** The attempt this tab entered, as the page keeps it (context.tsx attemptSessionKey). */
async function attemptOf(page: Page, slug: string): Promise<{ attemptId: string; token: string; device: string }> {
  const [attempt, device] = await page.evaluate((s) => [sessionStorage.getItem(`parikshaa.contest.${s}.attempt`), sessionStorage.getItem(`parikshaa.contest.${s}.device`)] as const, slug);
  if (attempt === null || device === null) throw new Error("No attempt kept on this page");
  const session = JSON.parse(attempt) as { attemptId: string; token: string };
  return { attemptId: session.attemptId, token: session.token, device };
}

/** An address no other test claims (198.18.0.0/15, kept for benchmarks), for a request the server limits per address. */
const ownAddress = (): string => `198.${18 + randomInt(2)}.${randomInt(256)}.${1 + randomInt(254)}`;

/** Keys a Submit's answer may have (contest-schemas.ts contestVerdictResponse): nothing more of a hidden test. */
const VERDICT_KEYS = new Set(["submissionId", "letter", "at", "verdict", "queued", "passed", "total", "firstFailed", "score", "groups", "statuses", "samples", "maxTimeBucket", "maxMemoryBucket", "penaltyMinutes", "compileOutput", "submitsLeft"]);

/**
 * What the browser was told of a Submit that failed on a hidden test (§9.5 #3): the samples only with their input and
 * output (sumProblem's sample, "2 3"), and of the hidden tests their number and the rounded buckets, never an input, an
 * expected output, the program's output, or a test's own time and memory.
 */
function hiddenTestsStayHidden(verdict: Record<string, unknown>): void {
  expect(Object.keys(verdict).filter((k) => !VERDICT_KEYS.has(k))).toEqual([]);
  const samples = (verdict["samples"] ?? []) as { number: number; input: string }[];
  expect(samples.map((s) => [s.number, s.input])).toEqual([[1, "2 3\n"]]);
  const rest = JSON.stringify({ ...verdict, samples: undefined });
  for (const leak of ["4 5", "10 20", '"9\\n"', '"30\\n"', '"0\\n"', "input", "expected", "stdout", "timeMs", "memoryKb"]) expect(rest).not.toContain(leak);
  for (const bucket of ["maxTimeBucket", "maxMemoryBucket"] as const) {
    const value = verdict[bucket];
    if (typeof value === "number") expect(value % (bucket === "maxTimeBucket" ? 100 : 4)).toBe(0);
  }
}

test("a learner, signed out, registers, checks, enters the lobby, solves under proctoring and finishes", async ({ page, baseURL }) => {
  const contest = await seedContest(api(baseURL), hashPassword, { proctoring: { fullscreen: { enforce: true, autoSubmitAfter: 3 } } });
  await fakeScreenShare(page);
  const email = `asha.${contest.slug}@college.test`;

  // L2, signed out: the brief, and an account made on it (the same account as Learn).
  await page.goto(`/practice/${contest.site}/contest/${contest.slug}`);
  await expect(page.getByRole("heading", { level: 1, name: contest.title })).toBeVisible();
  await expect(page.getByText("Sign in to register. It is the same account as Learn.")).toBeVisible();
  // Never "cheating impossible" (§9.5 #26).
  await expect(page.locator("body")).not.toContainText(/impossible/i);
  // The sign-up from an address of its own (the e2e server takes X-Forwarded-For from this machine): the practice
  // sign-up allows 20 an address, and every other spec signs up from this one.
  await page.route(`**/api/practice/${contest.site}/signup`, (route) => route.continue({ headers: { ...route.request().headers(), "x-forwarded-for": ownAddress() } }));
  await page.getByRole("radio", { name: "Create account" }).click();
  await page.getByLabel("Your name").fill("Asha Rao");
  await page.getByLabel("Email").fill(email);
  await page.getByLabel("Password").fill("a long enough password");
  await page.getByRole("form", { name: "Create account" }).getByRole("button").click();
  // A contest needs a confirmed email; the emailed link is followed here as the database.
  await expect(page.getByText(/Confirm your email first/)).toBeVisible();
  await confirmEmail(contest.org, email);
  await page.reload();

  // Register: a name for the board, the age, the rules read.
  const form = page.getByRole("form", { name: "Register for the contest" });
  await form.getByLabel("Name on the scoreboard").fill("Asha R");
  await form.getByLabel("18 or older").check();
  await form.getByLabel("I have read the rules and what is observed during the contest").check();
  await form.getByRole("button", { name: "Register" }).click();
  await expect(page.getByText("Registered as")).toContainText("Asha R");
  await expect(page.getByText("not done yet: needed before the lobby")).toBeVisible();

  // L3, the system check: the camera (with the face model on its picture), the microphone, the whole screen.
  await page.getByRole("link", { name: "Run the system check" }).click();
  await expect(page.getByRole("heading", { name: "Before you start: system check" })).toBeVisible();
  const checks = page.getByRole("list", { name: "Checks" });
  for (const name of ["Camera", "Microphone", "Share the whole screen"]) {
    await checks.getByRole("listitem").filter({ hasText: name }).getByRole("button", { name: "Test" }).click();
    await expect(checks.getByRole("img", { name: `${name}: passed` })).toBeVisible({ timeout: 30_000 });
  }
  // The face model runs on the camera's preview. Open bug in lane C3's SystemCheck.tsx testCamera (found by this spec,
  // 15 Dec 2026), held by the expected failure at the end of this file: the first Test reads `preview.current` before
  // the preview is on the page, so the face rows stay "Not yet"; Test again opens a new camera but the preview keeps the
  // stopped one (its effect runs on `cameraOn` only). Here, so the rest of the flow runs, Test again loads the model and
  // the face's row takes either answer; the workspace's face check is asserted on the server below. When C3's fix lands,
  // that test passes unexpectedly: then remove the re-click and require "Your face is seen: passed" here.
  const faceRow = checks.getByRole("listitem").filter({ hasText: "Your face is seen" });
  if (await faceRow.getByText("Not yet").isVisible()) await checks.getByRole("listitem").filter({ hasText: "Camera" }).getByRole("button", { name: "Test again" }).click();
  await expect(checks.getByRole("img", { name: "Face check loads: passed" })).toBeVisible({ timeout: 60_000 });
  await expect(checks.getByRole("img", { name: /^Your face is seen: (passed|failed)$/ })).toBeVisible({ timeout: 60_000 });
  await expect(page.getByText(/^(All set\. The result is saved with your registration\.|Saved\. Fix what failed, then test again before the lobby\.)$/)).toBeVisible({ timeout: 30_000 });
  await page.getByRole("link", { name: "Back to the contest" }).click();

  // L4: the lobby is open (the contest starts in ten minutes).
  await page.getByRole("link", { name: "Enter the lobby" }).click();
  const steps = page.getByRole("list", { name: "Lobby steps" });
  await expect(steps).toBeVisible();
  // L5-L6: the contest's own notice agreed to, the devices on, the identity photos.
  await consentDevicesIdentity(page);

  // L8: the waiting room. Before the start, the attempt shows letters only (§9.5 #2).
  await expect(page.getByRole("heading", { name: "Ready: the rules, once more" })).toBeVisible();
  const { attemptId, token, device } = await attemptOf(page, contest.slug);
  const before = await page.evaluate(
    async ([t, d]) => {
      const res = await fetch("/api/attempts/me/contest", { headers: { authorization: `Bearer ${t}`, "x-parikshaa-device": d! } });
      return { status: res.status, body: await res.text() };
    },
    [token, device],
  );
  expect(before.status, before.body).toBe(200);
  expect(before.body).not.toContain("Read two integers");
  await page.getByRole("button", { name: "Go full screen" }).click();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement !== null)).toBe(true);

  // The start: moved to a few seconds from now, and the problems open by themselves.
  await moveStart(contest, 6_000);
  const problems = page.getByRole("list", { name: "Problems" });
  await expect(problems).toBeVisible({ timeout: 45_000 });
  await expect(problems).toContainText("Pair sum");
  const firstVisit = page.getByRole("button", { name: "Got it" });
  if (await firstVisit.isVisible()) await firstVisit.click();
  await expect(page.locator(".ct-panes")).toContainText("Read two integers on one line and print their sum.");

  // The page's face check sees the one face in the camera (§6.4), as its beats tell the wall.
  const faceOf = async () =>
    (await contest.owner.json<{ devices: { state: string; status: { face?: string } | null }[] }>("GET", `/contests/${contest.contestId}/candidates/${attemptId}`)).devices.find((d) => d.state === "active")?.status?.face ?? null;
  await expect.poll(faceOf, { timeout: 60_000 }).toBe("one");

  // Run on the examples, then a wrong answer judged on the hidden tests: only which test, never what it holds.
  await writeCode(page, "A", SUM_WRONG);
  await page.getByRole("button", { name: "Run", exact: true }).click();
  await page.getByRole("tab", { name: "Result" }).click();
  await expect(page.getByRole("region", { name: "Run" })).toContainText("Example 1: passed", { timeout: 30_000 });
  const submitted = page.waitForResponse((r) => r.url().endsWith("/api/attempts/me/contest/submit") && r.request().method() === "POST");
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  const last = page.getByRole("region", { name: "Last submission" });
  await expect(last).toContainText("Wrong answer on test 2", { timeout: 30_000 });
  // Test 2 is hidden-1 (input "4 5", expected "9"; the program printed "0"), and the judge stopped there. Neither the
  // page nor the answer it read says what that test holds (§9.5 #3): its number, the letters, the rounded buckets.
  const verdict = (await (await submitted).json()) as Record<string, unknown>;
  hiddenTestsStayHidden(verdict);
  expect(verdict["firstFailed"] ?? 2).toBe(2);
  for (const text of ["4 5", "10 20", "Expected", "Your output"]) await expect(last).not.toContainText(text);
  await expect(last.getByText(/^9$|^0$/)).toHaveCount(0);

  // A paste from outside the page is refused (§9.5 #10): the editor keeps what was typed.
  const editor = page.getByRole("textbox", { name: "Code for problem A" });
  await editor.click();
  await editor.evaluate((el) => {
    const data = new DataTransfer();
    data.setData("text/plain", "print('pasted from outside')");
    el.dispatchEvent(new ClipboardEvent("paste", { clipboardData: data, bubbles: true, cancelable: true }));
  });
  await expect(page.locator(".cm-content")).not.toContainText("pasted from outside");

  // Accepted.
  await writeCode(page, "A", SUM_SOLUTION);
  await page.getByRole("button", { name: "Submit", exact: true }).click();
  await expect(page.getByRole("region", { name: "Last submission" })).toContainText("Accepted", { timeout: 30_000 });
  await page.getByRole("tab", { name: /^Submissions/ }).click();
  await expect(page.getByRole("table", { name: "Your submissions on A" })).toContainText("Wrong answer on test 2");

  // Full screen left (not by the page): the overlay, the count, the statement hidden; back again (§9.5 #9).
  await page.evaluate(() => document.exitFullscreen());
  const overlay = page.getByRole("alertdialog", { name: "Full screen left (1/3)" });
  await expect(overlay).toBeVisible();
  await expect(page.getByText("The statement is hidden while you are out of full screen.")).toBeAttached();
  await overlay.getByRole("button", { name: "Back to full screen" }).click();
  await expect(overlay).toBeHidden();
  await expect.poll(() => page.evaluate(() => document.fullscreenElement !== null)).toBe(true);

  // A question about the statement, answered by the staff (§5.2 #84, #83).
  await page.getByRole("tab", { name: /^Messages/ }).click();
  const ask = page.getByRole("form", { name: "Ask a question" });
  await ask.getByLabel("About").selectOption("A");
  await ask.getByLabel("Your question").fill("May the two integers be negative?");
  await ask.getByRole("button", { name: "Send the question" }).click();
  await expect(ask.getByText("Sent. The answer shows here.")).toBeVisible();
  const open = await contest.owner.json<{ clarifications: { id: string; question: string }[] }>("GET", `/contests/${contest.contestId}/clarifications?open=true`);
  const asked = open.clarifications.find((c) => c.question === "May the two integers be negative?");
  expect(asked).toBeDefined();
  await contest.owner.json("POST", `/contests/${contest.contestId}/clarifications/${asked!.id}/answer`, { answer: "Yes: each is between -1000 and 1000.", toAll: true });
  await expect(page.locator(".ct-feed")).toContainText("Yes: each is between -1000 and 1000.", { timeout: 30_000 });

  // What the server recorded, as a reviewer sees it: the exit and the refused paste, each an observation.
  await expect.poll(async () => (await counts(contest, attemptId))["fullscreen_exit"] ?? 0, { timeout: 30_000 }).toBeGreaterThanOrEqual(1);
  await expect.poll(async () => (await counts(contest, attemptId))["paste_blocked"] ?? 0, { timeout: 30_000 }).toBeGreaterThanOrEqual(1);

  // Finish (sure?), and the result: provisional until the organisers publish it.
  await page.getByRole("button", { name: "Finish", exact: true }).click();
  await page.getByRole("dialog", { name: "Finish the contest?" }).getByRole("button", { name: "Finish now" }).click();
  await expect(page).toHaveURL(new RegExp(`/contest/${contest.slug}/result$`), { timeout: 30_000 });
  await expect(page.getByText(/^Provisional: the organisers review the contest/)).toBeVisible();
  await expect(page.getByRole("table").first()).toContainText("A");
});

test("Google's sign-in comes back to the contest's brief, not Learn's home (§2.1 step 2)", async ({ page, baseURL }) => {
  const contest = await seedContest(api(baseURL), hashPassword, { preset: "standard" });
  // The account Google would have made, and the session it hands back in the address's fragment.
  // Made in the database, not by the sign-up route, which allows 20 an address and the whole suite signs up from here.
  const { token } = (await seedLearners(contest.org, 1, `Bala${contest.slug.slice(-6)}`, hashPassword))[0]!;
  const brief = `/practice/${contest.site}/contest/${contest.slug}`;
  // What the contest's "Continue with Google" keeps before it leaves (routes.ts keepReturn).
  await page.goto(brief);
  await page.evaluate(([key, path]) => sessionStorage.setItem(key!, path!), [`parikshaa.contest.${contest.site}.return`, brief]);
  await page.goto(`/practice/${contest.site}#session=${encodeURIComponent(token)}`);
  await expect(page).toHaveURL(new RegExp(`${brief}$`));
  await expect(page.getByRole("form", { name: "Register for the contest" })).toBeVisible();
  expect(await page.evaluate(() => window.location.hash)).toBe("");
});

// Open bug in lane C3's SystemCheck.tsx (testCamera): the first Test of the camera skips the face model, since the
// preview it reads is only put on the page by that same Test. Kept as an expected failure so the gap stays in sight;
// once fixed, Playwright reports this test as passing unexpectedly: remove `test.fail` and the learner test's re-click.
test("the system check's first camera Test runs the face model on the preview and sees the face (open: C3 testCamera)", async ({ page, baseURL }) => {
  test.fail(true, "SystemCheck.tsx testCamera reads preview.current before the <video> is rendered (lane C3)");
  test.setTimeout(120_000);
  const contest = await seedContest(api(baseURL), hashPassword, { preset: "strict" });
  const { token } = (await seedLearners(contest.org, 1, `Face${contest.slug.slice(-6)}`, hashPassword))[0]!;
  await registerCandidate(contest, new ContestApi(api(baseURL), token), "Chitra F");
  await page.goto(`/practice/${contest.site}#session=${encodeURIComponent(token)}`);
  await expect.poll(() => page.evaluate(() => window.location.hash)).toBe("");
  await page.goto(`/practice/${contest.site}/contest/${contest.slug}/check`);
  const checks = page.getByRole("list", { name: "Checks" });
  await checks.getByRole("listitem").filter({ hasText: "Camera" }).getByRole("button", { name: "Test" }).click();
  // These hold today: only the face's rows below fail.
  await expect(checks.getByRole("img", { name: "Camera: passed" })).toBeVisible({ timeout: 30_000 });
  await expect(page.getByLabel("Your camera's picture")).toBeVisible();
  await expect(checks.getByRole("img", { name: "Face check loads: passed" })).toBeVisible({ timeout: 60_000 });
  await expect(checks.getByRole("img", { name: "Your face is seen: passed" })).toBeVisible({ timeout: 30_000 });
});
