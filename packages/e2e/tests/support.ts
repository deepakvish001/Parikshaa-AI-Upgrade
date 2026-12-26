import { randomInt } from "node:crypto";
import { expect, type APIRequestContext, type Page } from "@playwright/test";
// The authenticator app's arithmetic (RFC 6238), as a phone does it: the API's own module, which needs nothing but node:crypto.
import { stepAt, totpCode } from "../../api/src/totp.js";

/** Seeding through the API, as an institution's own tooling would. */

export const OWNER = { email: "owner@e2e.test", password: "e2e owner password, long enough" };

/** The owner of the second organisation, which has a privacy notice (ROADMAP §11). */
export const PRIVATE_OWNER = { email: "owner@private.e2e.test", password: OWNER.password };


export async function ownerToken(request: APIRequestContext, account: { email: string; password: string } = OWNER): Promise<string> {
  const res = await request.post("/api/auth/login", { data: account });
  expect(res.status(), await res.text()).toBe(200);
  return (await res.json()).token as string;
}

export interface TwoStep {
  /** The authenticator key, as its QR code carries it. */
  readonly secret: string;
  /** Ten one-time codes, each good for one sign-in in place of the app's. */
  readonly recoveryCodes: readonly string[];
}

/**
 * Turn on two-step sign-in for the account behind `token`, as Account settings
 * does, with its password: publishing Learn content needs a sign-in that showed
 * both factors, the owner's included (P06, D32). With the password, the session
 * that turned it on counts as one and may publish at once. A later sign-in asks
 * for a code: a test types a recovery code, since the app's code for these
 * thirty seconds was just spent turning it on.
 */
export async function turnOnTwoStep(request: APIRequestContext, token: string, password: string): Promise<TwoStep> {
  const headers = { authorization: `Bearer ${token}` };
  const setup = await request.post("/api/auth/2fa/setup", { headers });
  expect(setup.status(), await setup.text()).toBe(200);
  const { secret } = (await setup.json()) as { secret: string };
  const enabled = await request.post("/api/auth/2fa/enable", { headers, data: { code: totpCode(secret, stepAt(Date.now())), password } });
  expect(enabled.status(), await enabled.text()).toBe(200);
  return { secret, recoveryCodes: ((await enabled.json()) as { recoveryCodes: string[] }).recoveryCodes };
}

/**
 * Someone in `owner`'s organisation who may publish Learn content: an owner
 * of this test's own, added by `owner`, signed in, with two-step sign-in on.
 * The organisation's first owner keeps signing in with a password alone,
 * because the other specs do so side by side, and an authenticator code is
 * good for one sign-in only.
 */
export async function publisher(
  request: APIRequestContext,
  owner: { email: string; password: string } = OWNER,
): Promise<{ readonly token: string; readonly email: string; readonly password: string } & TwoStep> {
  const headers = { authorization: `Bearer ${await ownerToken(request, owner)}` };
  const account = { email: `publisher.${Date.now().toString(36)}.${Math.random().toString(36).slice(2, 8)}@${owner.email.split("@")[1]!}`, password: "a publisher's password, long enough" };
  const added = await request.post("/api/staff", { headers, data: { ...account, name: "Kavya Menon", role: "owner" } });
  expect(added.status(), await added.text()).toBe(201);
  const token = await ownerToken(request, account);
  return { token, ...account, ...(await turnOnTwoStep(request, token, account.password)) };
}

/** Sign in to the console as someone with two-step sign-in on, with one of their recovery codes. */
export async function consoleSignIn(page: Page, account: { email: string; password: string }, recoveryCode: string): Promise<void> {
  await page.goto("/console/");
  await page.getByLabel("Email").fill(account.email);
  await page.getByLabel("Password", { exact: true }).fill(account.password);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByLabel("Code from your authenticator app").fill(recoveryCode);
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
}

export interface Sitting {
  readonly examId: string;
  readonly title: string;
  readonly token: string;
  /** Each invited candidate's personal link, by roll number. */
  readonly links: Readonly<Record<string, string>>;
}

export const MCQ = { id: "q1", kind: "mcq", stem: "Which sort is stable?", maxScore: 4, rubric: [], options: ["Heap sort", "Merge sort"], correctIndex: 1 };
export const SHORT = {
  id: "q2",
  kind: "short",
  stem: "Why does binary search terminate?",
  maxScore: 6,
  rubric: [{ id: "c1", description: "Names the shrinking interval", weight: 1 }],
  expectedPoints: ["the interval halves each step"],
};

/** An exam open now, with `refs` invited to it. Each test gets its own, so tests can run side by side. */
export async function seedSitting(
  request: APIRequestContext,
  options: {
    refs?: readonly string[];
    questions?: readonly object[];
    sections?: readonly object[];
    vivaTriggerRatio?: number;
    owner?: typeof OWNER;
    proctoring?: object;
    /** A title to show; otherwise one made unique per test. */
    title?: string;
    /** Each candidate's name, by position in `refs`. */
    names?: readonly string[];
    durationMs?: number;
    /** When the window opens; now, if not given. It stays open three hours from then. */
    opensAt?: Date;
    /** Offer the on-screen calculator. */
    calculator?: boolean;
    /** The qualifying mark. */
    cutoff?: { percent: number; sections?: Record<string, number> };
  } = {},
): Promise<Sitting> {
  const token = await ownerToken(request, options.owner);
  const headers = { authorization: `Bearer ${token}` };
  const examId = `e2e-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const title = options.title ?? `Campus drive ${examId.slice(-6)}`;
  const refs = options.refs ?? ["CS001"];

  const created = await request.post("/api/exams", {
    headers,
    data: {
      id: examId,
      title,
      questions: options.questions ?? [MCQ, SHORT],
      ...(options.sections === undefined ? {} : { sections: options.sections }),
      policy: {
        durationMs: options.durationMs ?? 3_600_000,
        allowRevision: true,
        vivaTriggerRatio: options.vivaTriggerRatio ?? 0.5,
        ...(options.proctoring === undefined ? {} : { proctoring: options.proctoring }),
        ...(options.calculator === undefined ? {} : { calculator: options.calculator }),
        ...(options.cutoff === undefined ? {} : { cutoff: options.cutoff }),
      },
    },
  });
  expect(created.status(), await created.text()).toBe(201);
  const now = Date.now();
  const window = await request.put(`/api/exams/${examId}/window`, {
    headers,
    data:
      options.opensAt === undefined
        ? { opensAt: new Date(now - 5 * 60_000).toISOString(), closesAt: new Date(now + 2 * 3_600_000).toISOString() }
        : { opensAt: options.opensAt.toISOString(), closesAt: new Date(options.opensAt.getTime() + 3 * 3_600_000).toISOString() },
  });
  expect(window.status()).toBe(200);
  const csv = ["ref,name,email", ...refs.map((r, i) => `${r},${options.names?.[i] ?? `Candidate ${i + 1}`},${r.toLowerCase()}@college.test`)].join("\n");
  const imported = await request.post(`/api/exams/${examId}/invitations/import`, { headers, data: { csv, dryRun: false, channels: [] } });
  expect(imported.status(), await imported.text()).toBe(201);

  const linksCsv = await (await request.get(`/api/exams/${examId}/invitations/links.csv`, { headers })).text();
  const links: Record<string, string> = {};
  for (const line of linksCsv.replace(/^\uFEFF/, "").trim().split("\r\n").slice(1)) {
    const ref = line.match(/^"?([^",]*)/)![1]!;
    links[ref] = line.match(/(https?:\/\/[^",]+\?invite=[^",]+)/)![1]!;
  }
  return { examId, title, token, links };
}

/** A link on the server under test, whatever host the server put in it. */
export const local = (link: string) => {
  const url = new URL(link);
  return `${url.pathname}${url.search}`;
};

/**
 * The private organisation's notice. One wording for every spec: specs run
 * side by side, and a different wording saved by one would move the notice to
 * a new version under another candidate's feet.
 */
export async function setPrivacyNotice(request: APIRequestContext, token: string): Promise<void> {
  const saved = await request.put("/api/privacy", {
    headers: { authorization: `Bearer ${token}` },
    data: {
      controllerName: "E2E Private Ltd",
      grievanceName: "Priya Menon",
      grievanceEmail: "privacy@private.e2e.test",
      purpose: "To assess candidates for engineering roles.",
      retentionDays: 90,
    },
  });
  expect(saved.status(), await saved.text()).toBe(200);
}

/** The question on screen: the paper shows one at a time, as a computer-based test does. */
export const onScreen = (page: Page) => page.locator("section.qview");
/** The actions under it: Previous, Clear response, Mark for review & next, Save & next. */
export const actions = (page: Page) => page.locator(".qfoot");

/** Open question `n` from the palette, opening its sheet first where a phone keeps it in one. */
export async function openQuestion(page: Page, n: number): Promise<void> {
  const palette = page.getByRole("navigation", { name: "Questions" });
  // On a phone or tablet the palette is a sheet, opened from the strip under the bar.
  const opener = page.locator(".questions-open");
  // Wait for the paper, then look: isVisible does not wait for anything.
  await expect(palette).toBeAttached();
  if ((await opener.isVisible()) && !(await palette.evaluate((el) => el.classList.contains("open")))) await opener.click();
  await palette.getByRole("button", { name: new RegExp(`^Question ${n}:`) }).click();
  await expect(page.getByRole("heading", { name: new RegExp(`^${n}\\. `) })).toBeVisible();
}

/**
 * Open a link for the first time, as a candidate does: the instructions and
 * system check come first, and the clock starts only with the last button
 * ("I am ready to begin", or "Continue" when a camera check follows).
 * Language-independent, so it serves a sitting read in Hindi too.
 */
export async function beginSitting(page: Page, link: string): Promise<void> {
  await page.goto(local(link));
  await readyToBegin(page);
}

/** On the instructions page: declare, and begin. */
export async function readyToBegin(page: Page): Promise<void> {
  const declare = page.locator(".declare");
  await declare.locator("input[type=checkbox]").check();
  await declare.getByRole("button").click();
}

/**
 * Change the page's language during the test, through the Display menu on
 * the exam bar. Language-independent: it finds the menu by its place, not
 * its name, and closes it again after.
 */
export async function chooseLanguage(page: Page, language: string): Promise<void> {
  const toggle = page.locator(".display-toggle");
  if ((await toggle.getAttribute("aria-expanded")) !== "true") await toggle.click();
  await page.locator("#pref-language").selectOption(language);
  await page.keyboard.press("Escape");
}

/** Submit, through the summary a CBT shows first. */
export async function submitAttempt(page: Page): Promise<void> {
  await page.getByRole("button", { name: "Submit attempt" }).click();
  await page.getByRole("dialog", { name: "Submit your attempt?" }).getByRole("button", { name: "Yes, submit" }).click();
}

/**
 * A sign-up from an address no other test claims (198.18.0.0/15, kept for benchmarks; the e2e server takes
 * X-Forwarded-For from this machine): the practice sign-up's limit, 20 an address, is fixed in practice-routes.ts, and
 * every browser's tests seed their learners from this one machine.
 */
export const ownAddress = (): Record<string, string> => ({ "x-forwarded-for": `198.${18 + randomInt(2)}.${randomInt(256)}.${1 + randomInt(254)}` });

/**
 * Whether an outside page is drawn in Plus Jakarta Sans. Its face is `font-display: optional`: when the file comes too late
 * the page keeps the stand-in for that whole view, although the file is loaded by then, so `document.fonts` cannot tell.
 * Words asked for in that face alone are as wide as the bare fallback exactly when it is not in use.
 */
export const inJakarta = (page: Page): Promise<boolean> =>
  page.evaluate(() => {
    const wide = (fontFamily: string) => {
      const span = document.createElement("span");
      Object.assign(span.style, { position: "absolute", visibility: "hidden", whiteSpace: "nowrap", font: "400 40px monospace", letterSpacing: "0" });
      span.style.fontFamily = fontFamily;
      span.textContent = "Will it fit in";
      document.body.append(span);
      const { width } = span.getBoundingClientRect();
      span.remove();
      return width;
    };
    return Math.abs(wide('"Plus Jakarta Sans", monospace') - wide("monospace")) > 1;
  });

/** Open an outside page as a second visit draws it: its fonts are in the browser's cache, so it is in Plus Jakarta Sans. */
export async function visitAgain(page: Page, at: string): Promise<void> {
  await page.goto(at);
  // A busy machine may read even its cache too late for one view: then the next one, for a few seconds.
  await expect(async () => {
    await page.evaluate(() => document.fonts.ready.then(() => undefined));
    await page.goto(at);
    expect(await inJakarta(page), `${at} is drawn in Plus Jakarta Sans`).toBe(true);
  }).toPass({ intervals: [0, 100, 250, 500], timeout: 15_000 });
}
