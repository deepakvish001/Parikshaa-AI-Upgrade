import { expect, test } from "@playwright/test";
import { CONCURRENCY, SEED, api, fetchIn, finding, getJson, metric, onSite, pool, sample } from "./lib.js";
import { as, post } from "./learner.js";
import { laterChapters, pick, readRepo, seeded, STAGES, testInputs } from "./sample.js";

/**
 * T4, what must stay shut (STAGING-FINISH §9), read-only:
 *
 *   - a problem's hidden tests never reach a reader;
 *   - S6–S12 (planned, not live) do not open, and neither does a locked item;
 *   - an editorial stays locked in both reading languages, its dry runs with it;
 *   - AI is "coming soon" (lane 1B: /plus says `ai: "soon"`), its endpoints
 *     never answer a signed-out caller, and a signed-in learner gets 403
 *     `coming_soon` from each (STAGING_LEARNER_EMAIL / _PASSWORD: that learner
 *     is signed in and out again, which writes only its session; without them
 *     the check waits).
 *
 * The forged X-Forwarded-For is T0's probe (infra.staging.ts); the author's
 * free first hint, which opening records, is T3's (signed-in.staging.ts).
 */

interface ProblemView {
  readonly editorial: string | null;
  readonly editorialLocked: boolean;
  readonly textLanguage?: string;
  readonly visuals?: readonly unknown[];
  readonly question: unknown;
}

const random = seeded(`negative:${SEED}`);
/** Ten problems a stage, by the seed. */
const problems = STAGES.flatMap((stage) => pick(readRepo().problems.filter((p) => p.stage === stage), 10, random));

test("no hidden test's input reaches a signed-out reader", async ({ page }) => {
  await onSite(page);
  let looked = 0;
  const leaks: string[] = [];
  const repeats: string[] = [];
  const shown = (input: string) => input.slice(0, 40).replaceAll("\n", "⏎");
  await pool(problems, CONCURRENCY, async (p) => {
    const inputs = testInputs(p);
    // A hidden test that repeats a sample is the content's own repeat, not a secret: a note, never a leak.
    for (const input of inputs.alsoOpen) repeats.push(`${p.slug}: ${shown(input)}`);
    // Short inputs ("1\n") are in every statement; a leak is a hidden test long enough to be its own.
    const hidden = inputs.hidden.filter((input) => input.trim().length >= 12);
    if (hidden.length === 0) return;
    looked += 1;
    const got = await fetchIn(page, api(`/problems/${encodeURIComponent(p.slug)}`));
    expect(got.status, p.slug).toBe(200);
    const view = JSON.parse(got.text) as { question?: { samples?: readonly { input?: unknown }[] } & Record<string, unknown> } & Record<string, unknown>;
    // The samples are the open tests, whole: a hidden input is a leak there only as a sample of its own (a short hidden
    // input may sit inside a longer sample, as "z\n1000000000\n" in "pqrstuvwxyz\n1000000000\n").
    const secret = new Set(hidden);
    for (const s of view.question?.samples ?? []) if (typeof s.input === "string" && secret.has(s.input)) leaks.push(`${p.slug}: served as a sample: ${shown(s.input)}`);
    // Anywhere else in the view, any trace of one is a leak.
    const rest = JSON.stringify({ ...view, question: view.question === undefined ? undefined : { ...view.question, samples: [] } });
    for (const input of hidden) if (rest.includes(JSON.stringify(input).slice(1, -1))) leaks.push(`${p.slug}: ${shown(input)}`);
  });
  metric("hiddenChecked", looked);
  metric("hiddenRepeatsSample", repeats.length);
  if (repeats.length > 0) finding(`Content note: hidden tests that repeat a sample (not secret, not a leak):\n${sample(repeats)}`);
  if (leaks.length > 0) finding(`Hidden tests in the problem view:\n${sample(leaks)}`);
  expect(leaks).toEqual([]);
});

test("a problem kept for a stage test or a contest does not open", async ({ page }) => {
  await onSite(page);
  const kept = pick(readRepo().reserved, 60, random);
  const opened = (
    await pool(kept, CONCURRENCY, async (p) => ({ p, got: await fetchIn(page, api(`/problems/${encodeURIComponent(p.slug)}`)) }))
  ).filter(({ got }) => got.status !== 404);
  metric("reservedChecked", kept.length);
  if (opened.length > 0) finding(`Reserved problems that answered:\n${sample(opened.map(({ p, got }) => `${got.status} ${p.stage} ${p.slug}`))}`);
  expect(opened.map(({ p, got }) => `${got.status} ${p.slug}`)).toEqual([]);
});

test("a chapter whose lesson is not written yet does not open", async ({ page }) => {
  await onSite(page);
  const later = laterChapters();
  const opened = (
    await pool(later, CONCURRENCY, async (c) => ({ c, got: await fetchIn(page, api(`/lessons/${encodeURIComponent(c.slug)}`)) }))
  ).filter(({ got }) => got.status !== 404);
  metric("laterChapters", later.length);
  if (opened.length > 0) finding(`Later lessons that answered:\n${sample(opened.map(({ c, got }) => `${got.status} ${c.stage} ${c.slug}`))}`);
  expect(opened.map(({ c, got }) => `${got.status} ${c.slug}`)).toEqual([]);
});

test("a locked item does not open", async ({ page }) => {
  await onSite(page);
  const course = await getJson<{ modules: { items: { kind: string; slug: string; locked: boolean }[] }[] }>(page, api("/tracks/dsa-cp"));
  expect(course.status).toBe(200);
  const locked = (course.body?.modules ?? []).flatMap((m) => m.items).filter((i) => i.locked);
  metric("lockedItems", locked.length);
  test.skip(locked.length === 0, "Nothing is locked: the launch is free (owner, 3 Dec, decision 4)");
  for (const item of locked.slice(0, 20)) {
    const got = await getJson<{ body?: string; locked?: boolean; question?: unknown }>(page, api(`/${item.kind === "lesson" ? "lessons" : "problems"}/${encodeURIComponent(item.slug)}`));
    expect([200, 402, 403], item.slug).toContain(got.status);
    if (got.status === 200) expect(got.body?.locked === true && (got.body.body ?? "") === "", `${item.slug} is locked and empty`).toBe(true);
  }
});

test("an editorial stays locked in both reading languages, and its dry runs with it", async ({ page }) => {
  await onSite(page);
  const open: string[] = [];
  await pool(problems, CONCURRENCY, async (p) => {
    for (const query of ["", "?textLang=hi-Latn"]) {
      const got = await getJson<ProblemView>(page, api(`/problems/${encodeURIComponent(p.slug)}${query}`));
      if (got.status !== 200 || got.body === null) {
        open.push(`${got.status} ${p.slug}${query}`);
        continue;
      }
      if (got.body.editorialLocked !== true || got.body.editorial !== null) open.push(`${p.slug}${query}: editorial readable`);
      if ((got.body.visuals ?? []).length > 0) open.push(`${p.slug}${query}: ${String(got.body.visuals?.length)} dry runs served with the editorial locked`);
    }
  });
  metric("editorialsLocked", problems.length * 2 - open.length);
  if (open.length > 0) finding(`Open editorials:\n${sample(open)}`);
  expect(open).toEqual([]);
});

test('AI is "coming soon in paid plan": the site says so, and its endpoints answer no signed-out caller', async ({ page }) => {
  await onSite(page);
  const plus = await getJson<{ ai?: string }>(page, api("/plus"));
  expect(plus.status).toBe(200);
  metric("plusAi", plus.body?.ai ?? "missing");
  const slug = problems[0]!.slug;
  const calls: [string, string][] = [
    ["POST", `/problems/${slug}/tutor/hint`],
    ["POST", `/problems/${slug}/tutor/review`],
    ["POST", `/problems/${slug}/tutor/followups`],
    ["POST", "/tutor/doubt"],
    ["POST", "/tutor/notes"],
    ["GET", `/problems/${slug}/tutor`],
  ];
  const answered: string[] = [];
  for (const [method, path] of calls) {
    const got = await fetchIn(page, api(path), method === "GET" ? {} : { method, headers: { "content-type": "application/json" }, body: JSON.stringify({ problem: slug, question: "staging check", replyIn: "en" }) });
    if (got.status !== 401 && got.status !== 403) answered.push(`${got.status} ${method} ${path}`);
  }
  if (answered.length > 0) finding(`AI endpoints that answered a signed-out caller:\n${answered.join("\n")}`);
  // A signed-out caller is turned away before the AI is looked at (401): that it is shut is the next test's.
  expect.soft(answered, "every AI endpoint refuses a signed-out caller (401, or 403 coming_soon)").toEqual([]);
  expect(plus.body?.ai, '/plus names AI as "soon" (lane 1B)').toBe("soon");
});

test('a signed-in learner gets 403 "coming_soon" from every AI endpoint, and no credit moves', async ({ page }) => {
  const email = process.env["STAGING_LEARNER_EMAIL"] ?? "";
  const password = process.env["STAGING_LEARNER_PASSWORD"] ?? "";
  test.skip(
    email === "" || password === "",
    "waiting: signed out, every AI endpoint answers 401 before it looks at the AI; STAGING_LEARNER_EMAIL and STAGING_LEARNER_PASSWORD (the staging environment's secrets) let T4 ask as a learner",
  );
  await onSite(page);
  const plus = await getJson<{ ai?: string }>(page, api("/plus"));
  // Before lane 1B a learner's ask reaches the model and spends: asked only once /plus says the AI is shut.
  test.skip(plus.body?.ai !== "soon", `waiting: /plus says ai "${plus.body?.ai ?? "missing"}", so a learner's ask could reach the AI (the test above fails on it)`);
  const signin = await post(page, "/signin", null, { email, password });
  expect(signin.status, `sign in as ${email}`).toBe(200);
  const token = (JSON.parse(signin.text) as { token: string }).token;
  const errorOf = (text: string): string | undefined => {
    try {
      return (JSON.parse(text) as { error?: string }).error;
    } catch {
      return undefined;
    }
  };
  try {
    const slug = problems[0]!.slug;
    const credits = async () => (await as(page, token, "GET", "/credits")).text;
    const before = await credits();
    // Each is refused before anything is read, spent or written (sahayak.ts, #notSoon).
    const asks: [string, unknown][] = [
      [`/problems/${slug}/tutor/review`, { replyIn: "en" }],
      [`/problems/${slug}/tutor/followups`, { replyIn: "en" }],
      ["/tutor/doubt", { problem: slug, question: "Why is my answer wrong?", replyIn: "en" }],
      ["/tutor/notes", { problem: slug, replyIn: "en" }],
    ];
    // The next hint too, unless it is the author's own first one: that one is free and given, and giving it is recorded (T3's).
    const history = await as(page, token, "GET", `/problems/${slug}/tutor`);
    const next = history.status === 200 ? (JSON.parse(history.text) as { nextHint?: { level: number; soon?: boolean } | null }).nextHint : undefined;
    if (next?.soon === true) asks.unshift([`/problems/${slug}/tutor/hint`, { replyIn: "en" }]);
    metric("aiNextHint", next === undefined ? `history ${history.status}` : next === null ? "none left" : `level ${next.level}, ${next.soon === true ? "AI: asked" : "the author's (free): not asked"}`);
    const open: string[] = [];
    for (const [path, body] of asks) {
      const got = await post(page, path, token, body);
      if (got.status !== 403 || errorOf(got.text) !== "coming_soon") open.push(`${got.status} ${path}: ${got.text.slice(0, 120)}`);
    }
    metric("aiAskedSignedIn", asks.length);
    if (open.length > 0) finding(`AI endpoints not "coming soon" for a signed-in learner:\n${open.join("\n")}`);
    expect.soft(open, 'every AI ask answers 403 "coming_soon" (lane 1B)').toEqual([]);
    expect(await credits(), "no credit moved").toBe(before);
  } finally {
    await post(page, "/signout", token, {});
  }
});
