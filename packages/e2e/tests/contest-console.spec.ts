import { readFile } from "node:fs/promises";
import { expect, test, type Download, type Locator, type Page } from "@playwright/test";
import { hashPassword } from "@parikshaa/api/passwords";
import { connect } from "@parikshaa/store";
import { ownerUrl } from "../src/database.js";
import { contestBrowser } from "./contest-support.js";
import { ContestApi, enterCandidate, freshTotp, moveStart, seedContest, seedLearners, SUM_WRONG, type Candidate, type SeededContest } from "../src/contest-seed.js";

/**
 * The organisers' side of a proctored contest in a real browser (docs/learn/CONTEST.md §2.2-§2.4, §3.3, §9.5 #15, #17,
 * #18, #19, #24; lane C6): signed in with the authenticator's code, the contest scheduled from its page, two candidates
 * on the live wall, a warning sent and read, a submission set aside, a case opened, the contest ended, a pair of alike
 * submissions looked at, the case decided and countersigned, the learner told and their appeal heard, the identities
 * reviewed, the results published and the records downloaded.
 *
 * The candidates are the API's own (their browsers are contest-learner.spec.ts): what matters here is what the staff see
 * and do. Signals are observations; every decision below is a person's, with a reason, on the record.
 */

test.skip(({ browserName }) => browserName !== "chromium", "One engine is enough for the organisers' pages; the learner's spec needs Chromium's fake devices");
test.use(contestBrowser);
// Scheduling, two candidates, the judge, the end and the whole review in one go.
test.setTimeout(300_000);

const api = (baseURL: string | undefined) => `${baseURL ?? "http://localhost:4173"}/api`;

/**
 * The same unusual answer from both candidates: alike enough for the contest's similarity to pair them (a short common
 * answer would be taken out as everyone's, §13.6).
 */
const COPIED = [
  "import sys",
  "def tally_of_the_pair(raw_line_from_stdin):",
  "    left_operand_value, right_operand_value = (int(piece) for piece in raw_line_from_stdin.split())",
  "    accumulated_total_here = left_operand_value",
  "    accumulated_total_here += right_operand_value",
  "    return accumulated_total_here",
  "print(tally_of_the_pair(sys.stdin.readline()))",
  "",
].join("\n");

/** Answer a reason dialog: its reason (and minutes), then its button. */
async function giveReason(page: Page, title: string | RegExp, reason: string, confirm: string): Promise<void> {
  const dialog = page.getByRole("form", { name: title });
  await expect(dialog).toBeVisible();
  await dialog.getByLabel("Reason").fill(reason);
  await dialog.getByRole("button", { name: confirm, exact: true }).click();
  await expect(dialog).toBeHidden();
}

/**
 * Close a dialog or drawer with Escape as a person does, from wherever the focus is: after a reason dialog on top of it
 * has closed, or the button that opened it has gone, Escape still reaches it.
 */
async function dismiss(dialog: Locator): Promise<void> {
  await expect(dialog).toBeVisible();
  await dialog.page().keyboard.press("Escape");
  await expect(dialog).toBeHidden();
}

/** A file the console saves, read as text. */
async function saved(page: Page, click: () => Promise<void>): Promise<{ name: string; text: string }> {
  const [download] = await Promise.all([page.waitForEvent("download"), click()]);
  return { name: (download as Download).suggestedFilename(), text: await readFile((await download.path())!, "utf8") };
}

/** The contest's page, afresh: the console keeps no address per page, so a reload starts at Home. */
async function openContest(page: Page, contest: SeededContest, reload = true): Promise<void> {
  if (reload) await page.reload();
  await page.getByRole("navigation", { name: "Account" }).getByRole("button", { name: "Contests", exact: true }).click();
  await page.getByRole("button", { name: `Open ${contest.title}` }).click();
}

/** One of the contest page's tabs. */
const tab = (page: Page, name: string): Locator => page.getByRole("tab", { name, exact: true });

/** A candidate's beat, as their page sends it every 15 s: on the problem, full screen, one face. */
async function beat(c: Candidate, letter = "A"): Promise<{ warnings: { id: string; message: string }[] }> {
  return c.attempt.json("POST", "/attempts/me/contest/beat", {
    deviceId: c.deviceId,
    visible: true,
    focus: true,
    fullscreen: true,
    screenShare: true,
    cameraOn: true,
    face: "one",
    eye: "none",
    online: true,
    queued: 0,
    letter,
  });
}

/** Until the candidate's problems are open: the server keeps a contest's clock for a few seconds. */
async function untilRevealed(c: Candidate): Promise<void> {
  await expect.poll(async () => (await (await c.attempt.call("GET", "/attempts/me/contest")).text()).includes("Read two integers"), { timeout: 30_000 }).toBe(true);
}

/** Submit and wait for the judge's verdict: the answer itself, or, when the judge was busy, the candidate's own list. */
async function judged(c: Candidate, source: string): Promise<string> {
  const sent = await c.attempt.json<{ submissionId: string; verdict: string }>("POST", "/attempts/me/contest/submit", { letter: "A", language: "python", source });
  if (sent.verdict !== "pending") return sent.verdict;
  for (let i = 0; i < 120; i++) {
    await new Promise((r) => setTimeout(r, 500));
    const { submissions } = await c.attempt.json<{ submissions: { submissionId: string; verdict: string }[] }>("GET", "/attempts/me/contest/submissions?letter=A");
    const verdict = submissions.find((s) => s.submissionId === sent.submissionId)?.verdict;
    if (verdict !== undefined && verdict !== "pending") return verdict;
  }
  throw new Error("The judge did not answer in a minute");
}

test("organisers schedule, watch, warn, set aside, end, review, decide, hear an appeal, publish and download", async ({ page, baseURL }) => {
  const contest: SeededContest = await seedContest(api(baseURL), hashPassword, { schedule: false, problems: 1, minutes: 30 });
  const [asha, bala] = await seedLearners(contest.org, 2, `Cand${contest.slug.slice(-6)}`, hashPassword);

  // Signed in with the authenticator's code: the console's two-step sign-in, which scheduling, ending, publishing and
  // the evidence need (§5.1).
  await page.goto("/console/");
  await page.getByLabel("Email").fill(contest.email);
  await page.getByLabel("Password", { exact: true }).fill(contest.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByLabel("Code from your authenticator app").fill(await freshTotp(contest));
  await page.getByRole("button", { name: "Sign in", exact: true }).click();

  // A1 → A3: the contest, a draft with its checklist done, scheduled from its page.
  await openContest(page, contest, false);
  await expect(page.getByRole("region", { name: "Ready to schedule" })).toContainText("All set");
  await page.getByRole("button", { name: "Schedule", exact: true }).click();
  await expect(page.getByText("Scheduled: registration is open")).toBeVisible();

  // Two candidates register, check, agree to the notice and enter the lobby (the API, as their pages would).
  await moveStart(contest, 10 * 60_000);
  const a = await enterCandidate(contest, new ContestApi(api(baseURL), asha!.token), "Asha R");
  const b = await enterCandidate(contest, new ContestApi(api(baseURL), bala!.token), "Bala K");
  // The start, a few seconds away; the sweep makes it live.
  await moveStart(contest, 3_000);
  await expect.poll(async () => (await contest.owner.json<{ state: string }>("GET", `/contests/${contest.contestId}`)).state, { timeout: 30_000 }).toBe("live");
  await untilRevealed(a);
  await untilRevealed(b);
  await beat(a);
  await beat(b);
  expect(await judged(a, SUM_WRONG)).toBe("wrong_answer");
  expect(await judged(a, COPIED)).toBe("accepted");
  expect(await judged(b, COPIED)).toBe("accepted");

  // A5: the live wall, a tile each.
  await openContest(page, contest);
  await tab(page, "Live").click();
  const wall = page.getByRole("region", { name: "The wall" });
  await expect(wall.getByRole("button", { name: /^Asha R: / })).toBeVisible({ timeout: 20_000 });
  await expect(wall.getByRole("button", { name: /^Bala K: / })).toBeVisible();

  // A6: Asha's drawer; a warning sent, and her page reads it with its next beat (§9.5 #15).
  await wall.getByRole("button", { name: /^Asha R: / }).click();
  const drawer = page.getByRole("dialog", { name: "Candidate: Asha R" });
  await drawer.getByRole("tab", { name: "Actions" }).click();
  await drawer.getByLabel("Message").selectOption({ label: "Eyes on your screen" });
  await drawer.getByRole("button", { name: "Send the warning" }).click();
  await expect(page.getByText("Warning sent to Asha R")).toBeVisible();
  const told = await beat(a);
  const warning = told.warnings.find((w) => w.message === "Please keep your eyes on your own screen.");
  expect(warning, JSON.stringify(told.warnings)).toBeDefined();
  await a.attempt.json("POST", `/attempts/me/contest/warnings/${warning!.id}/ack`);

  // An observation for a reviewer: a case opened on what the invigilator saw. It decides nothing.
  await drawer.getByRole("button", { name: "Open a case…" }).click();
  await giveReason(page, "Open a case about Asha R", "Looked away from the screen twice, at the start", "Open the case");
  await expect(page.getByText("Case opened")).toBeVisible();
  await dismiss(drawer);

  // Her wrong answer set aside: it stays on the record, marked void, and leaves the board.
  await page.getByRole("tablist", { name: "Live views" }).getByRole("tab", { name: "Submissions" }).click();
  const submissions = page.getByRole("region", { name: "Submissions" });
  const wrongRow = submissions.getByRole("row").filter({ hasText: "Asha R" }).filter({ hasText: /Wrong answer/ });
  await expect(wrongRow).toHaveCount(1, { timeout: 20_000 });
  await wrongRow.getByRole("button", { name: /^Code of submission / }).click();
  const submission = page.getByRole("dialog", { name: "Submission" });
  await submission.getByRole("button", { name: "Void this submission…" }).click();
  await giveReason(page, /^Void submission #\d+$/, "Judged on a test the organisers have since corrected", "Void it");
  await expect(page.getByText(/^Submission #\d+ void$/)).toBeVisible();
  await expect(submission.getByText(/^Void since /)).toBeVisible();
  // Its Void button is gone with the step: Escape still closes the dialog under the reason's.
  await dismiss(submission);

  // The end, early, from the contest's page: every open attempt is submitted at once.
  await tab(page, "Overview").click();
  await page.getByRole("button", { name: "End now…" }).click();
  await giveReason(page, "End the contest now", "Both candidates are done; ending the trial contest", "End now");
  await expect.poll(async () => (await contest.owner.json<{ state: string }>("GET", `/contests/${contest.contestId}`)).state, { timeout: 30_000 }).toMatch(/^(ended|reviewing)$/);
  await openContest(page, contest);

  // A7, similarity: the pair found, compared side by side, and cleared by a person with a reason (§9.5 #17).
  await tab(page, "Review").click();
  await page.getByRole("tab", { name: "Similarity" }).click();
  const similar = page.getByRole("region", { name: "Similar submissions" });
  const compare = similar.getByRole("button", { name: /^Compare (Asha R and Bala K|Bala K and Asha R), problem A$/ });
  for (let i = 0; i < 6 && !(await compare.isVisible()); i++) {
    await similar.getByRole("button", { name: "Compare again" }).click();
    await page.waitForTimeout(2_000);
  }
  await compare.click();
  await page.getByRole("group", { name: "Decide the pair" }).getByRole("button", { name: "Clear", exact: true }).click();
  await giveReason(page, /^Cleared: /, "Both wrote it in the lab practice last week, in front of the invigilator", "Cleared");
  await expect(page.getByText("Pair cleared")).toBeVisible();

  // The case: confirmed with what was seen, then countersigned (one reviewer here, as the owner said for now, §12.1).
  await page.getByRole("tab", { name: "Integrity" }).click();
  await page.getByRole("button", { name: "Open the case about Asha R: Invigilator's observation" }).click();
  await page.getByRole("group", { name: "Decide the case" }).getByRole("button", { name: "Confirm…", exact: true }).click();
  await giveReason(page, "Confirm the case", "Looked away from the screen twice at the start, as the invigilator recorded.", "Confirm");
  await page.getByRole("group", { name: "Countersign the case" }).getByRole("button", { name: "Agree", exact: true }).click();
  await giveReason(page, "Agree with the decision", "Agreed: the record shows it.", "Agree");
  await expect(page.getByText("Single review").first()).toBeVisible();

  // The learner is told, reads it, and appeals (§9.5 #18): nothing of it is final yet.
  const learner = new ContestApi(api(baseURL), asha!.token);
  const { cases } = await learner.json<{ cases: { id: string; state: string }[] }>("GET", `/practice/${contest.site}/integrity`);
  expect(cases).toHaveLength(1);
  const told2 = await learner.json<{ canAppeal: boolean; state: string }>("GET", `/practice/${contest.site}/integrity/${cases[0]!.id}`);
  expect(told2.canAppeal).toBe(true);
  await learner.json("POST", `/practice/${contest.site}/integrity/${cases[0]!.id}/appeal`, { body: "I was reading the statement on paper the invigilator handed out." });
  // With a single reviewer an appeal is heard a day after it was made at the soonest; the day is passed in the database.
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.query(`UPDATE integrity_appeals SET filed_at = filed_at - interval '25 hours' WHERE org_id = $1 AND case_id = $2`, [contest.org, cases[0]!.id]);
  } finally {
    await sql.end();
  }
  await openContest(page, contest);
  await tab(page, "Review").click();
  await page.getByRole("tab", { name: "Appeals" }).click();
  await page.getByRole("button", { name: "Open the case about Asha R: Invigilator's observation" }).click();
  await page.getByRole("group", { name: "Hear the appeal" }).getByRole("button", { name: "Overturn…", exact: true }).click();
  await giveReason(page, "Overturn the decision", "The paper statement explains it; the invigilator confirms handing it out.", "Overturn");
  const after = await learner.json<{ state: string }>("GET", `/practice/${contest.site}/integrity/${cases[0]!.id}`);
  expect(after.state).toBe("overturned");
  await dismiss(page.getByRole("dialog", { name: "Integrity case" }));

  // Identities: the top of the board, each looked at by a person before the results (§5.2 #38).
  await page.getByRole("tab", { name: "Identities" }).click();
  for (const name of ["Asha R", "Bala K"]) {
    await page.getByRole("button", { name: `Review the identity of ${name}` }).click();
    const decide = page.getByRole("form", { name: "Decide on the identity photos" });
    await decide.getByLabel("What you compared (goes on the candidate's record)").fill("Face matches the college ID card");
    await decide.getByRole("button", { name: "Confirm identity" }).click();
    const drawer = page.getByRole("dialog", { name: `Identity of ${name}` });
    await expect(drawer.getByText("ID confirmed", { exact: true })).toBeVisible();
    await dismiss(drawer);
  }

  // A8: published.
  await tab(page, "Results").click();
  await page.getByRole("button", { name: "Publish results" }).click();
  await expect(page.getByText("Results published: learners see the final board")).toBeVisible();
  // Asha's result is final: solved, the voided wrong answer no longer counted against her, the overturned case on it.
  const result = await learner.json<{ state: string; provisional: boolean; solved: number; problems: { wrong: number }[]; integrity: { state: string }[] }>(
    "GET",
    `/practice/${contest.site}/proctored-contests/${contest.slug}/result`,
  );
  expect(result).toMatchObject({ state: "published", provisional: false, solved: 1 });
  expect(result.problems[0]!.wrong).toBe(0);
  expect(result.integrity.map((c) => c.state)).toEqual(["overturned"]);

  // A9: every detail downloadable: the board, and the case's whole way.
  await tab(page, "Downloads").click();
  const board = await saved(page, () => page.getByRole("button", { name: "Download Final board (CSV)" }).click());
  expect(board.text).toContain("Asha R");
  expect(board.text).toContain("Bala K");
  const integrity = await saved(page, () => page.getByRole("button", { name: "Download Integrity cases" }).click());
  expect(integrity.text).toMatch(/overturned/);
  const audit = await saved(page, () => page.getByRole("button", { name: "Download Audit" }).click());
  expect(audit.text).toMatch(/void/i);
});
