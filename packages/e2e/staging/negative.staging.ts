import { expect, test } from "@playwright/test";
import { CONCURRENCY, SEED, api, fetchIn, finding, getJson, metric, onSite, pool, sample } from "./lib.js";
import { hiddenInputs, laterChapters, pick, readRepo, seeded, STAGES } from "./sample.js";

/**
 * T4, what must stay shut (STAGING-FINISH §9), read-only and signed out:
 *
 *   - a problem's hidden tests never reach a reader;
 *   - S6–S12 (planned, not live) do not open, and neither does a locked item;
 *   - an editorial stays locked in both reading languages, its dry runs with it;
 *   - AI is "coming soon" (lane 1B: /plus says `ai: "soon"`) and its endpoints
 *     never answer a signed-out caller.
 *
 * The forged X-Forwarded-For is T0's probe (infra.staging.ts); a signed-in
 * learner's 403 `coming_soon` from every AI endpoint is T3's (signed-in.staging.ts).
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
  await pool(problems, CONCURRENCY, async (p) => {
    // Short inputs ("1\n") are in every statement; a leak is a hidden test long enough to be its own.
    const hidden = hiddenInputs(p).filter((input) => input.trim().length >= 12);
    if (hidden.length === 0) return;
    looked += 1;
    const got = await fetchIn(page, api(`/problems/${encodeURIComponent(p.slug)}`));
    expect(got.status, p.slug).toBe(200);
    const text = JSON.parse(got.text) as unknown;
    const flat = JSON.stringify(text);
    for (const input of hidden) if (flat.includes(JSON.stringify(input).slice(1, -1))) leaks.push(`${p.slug}: ${input.slice(0, 40).replaceAll("\n", "⏎")}`);
  });
  metric("hiddenChecked", looked);
  if (leaks.length > 0) finding(`Hidden tests in the problem view:\n${sample(leaks)}`);
  expect(leaks).toEqual([]);
});

test("S6–S12 are planned, not live: their lessons do not open", async ({ page }) => {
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
  expect.soft(answered, "every AI endpoint refuses a signed-out caller (401, or 403 coming_soon)").toEqual([]);
  expect(plus.body?.ai, '/plus names AI as "soon" (lane 1B)').toBe("soon");
});
