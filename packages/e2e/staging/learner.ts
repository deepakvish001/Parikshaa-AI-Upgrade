import { randomBytes, randomUUID } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { expect, type Page } from "@playwright/test";
import { SITE, api, fetchIn, type Fetched } from "./lib.js";

/**
 * T3's learner: a new account on staging's practice site, made through the API
 * as the sign-up form makes it (POST /signup), with an address that cannot
 * receive mail (`staging-t3-<time>@example.invalid`). Writes to staging, so only
 * T3 (STAGING_T3=1) uses it. STAGING_LEARNER_EMAIL and STAGING_LEARNER_PASSWORD
 * name an existing learner instead, for a site that asks for a verified
 * address before a submission (sign-in-options' requireVerified).
 *
 * Each spec names its own learner (`learner(page, "judge")`), so one signing
 * out never ends another's session. A made learner is kept for the whole run,
 * not only the worker: a failed test makes Playwright start a new worker, and
 * the judge's ~70 tests would else sign up a new account after each failure.
 */

export interface Learner {
  readonly email: string;
  readonly password: string;
  readonly token: string;
  readonly made: boolean;
}

const mine = new Map<string, Learner>();

/**
 * Where a made learner is kept for the run: the machine's temporary folder, not the report's (which is uploaded, and
 * this holds a password), named for the test runner's process (`process.ppid`, one a run).
 */
const keptAt = (name: string): string => join(tmpdir(), `parikshaa-staging-${process.ppid}-${name}.json`);

function kept(name: string): Learner | null {
  try {
    return JSON.parse(readFileSync(keptAt(name), "utf8")) as Learner;
  } catch {
    return null;
  }
}

function keep(name: string, who: Learner): void {
  mine.set(name, who);
  if (who.made) writeFileSync(keptAt(name), JSON.stringify(who), { mode: 0o600 });
}

/** The spec's learner: made (or signed in) once a run, then reused. */
export async function learner(page: Page, name: string): Promise<Learner> {
  const held = mine.get(name) ?? kept(name);
  if (held !== null) {
    mine.set(name, held);
    return held;
  }
  const email = process.env["STAGING_LEARNER_EMAIL"] ?? "";
  const password = process.env["STAGING_LEARNER_PASSWORD"] ?? "";
  if (email !== "" && password !== "") {
    // Signed in again in a new worker: that writes a session, nothing more.
    const got = await post(page, "/signin", null, { email, password });
    expect(got.status, `sign in as ${email}`).toBe(200);
    const who = { email, password, token: (JSON.parse(got.text) as { token: string }).token, made: false };
    keep(name, who);
    return who;
  }
  // A real account on staging, so its password comes from the system's secure generator (CodeQL js/insecure-randomness,
  // PR #137: Math.random's next values can be worked out from a few it gave): 144 bits, and an address no other run has.
  const made = `staging-t3-${Date.now()}-${randomUUID()}@example.invalid`;
  const secret = `t3-${randomBytes(18).toString("base64url")}`;
  const got = await post(page, "/signup", null, { name: "Staging T3", email: made, password: secret });
  expect(got.status, `sign up ${made}: ${got.text.slice(0, 200)}`).toBe(201);
  const who = { email: made, password: secret, token: (JSON.parse(got.text) as { token: string }).token, made: true };
  keep(name, who);
  return who;
}

/** After signing in again: the learner's new session, for the tests that follow. */
export function renewed(name: string, token: string): void {
  const who = mine.get(name) ?? kept(name);
  if (who !== null) keep(name, { ...who, token });
}

/** A request as the signed-in learner (or no one, with `token` null). */
export function as(page: Page, token: string | null, method: string, path: string, body?: unknown): Promise<Fetched> {
  const headers: Record<string, string> = { accept: "application/json" };
  if (token !== null) headers["authorization"] = `Bearer ${token}`;
  if (body === undefined) return fetchIn(page, api(path), { method, headers });
  headers["content-type"] = "application/json";
  return fetchIn(page, api(path), { method, headers, body: JSON.stringify(body) });
}

export const post = (page: Page, path: string, token: string | null, body: unknown): Promise<Fetched> => as(page, token, "POST", path, body);

/** Put the learner's session where the site keeps it (packages/web/src/practice/client.ts), before the page's own code runs. */
export async function signInPage(page: Page, token: string): Promise<void> {
  await page.addInitScript(
    ([site, value]) => {
      try {
        localStorage.setItem(`parikshaa.practice.${site}.session`, value);
      } catch {
        // No storage: the page then shows the signed-out view, and the test says so.
      }
    },
    [SITE, token] as const,
  );
}
