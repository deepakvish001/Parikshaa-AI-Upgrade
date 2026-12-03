import { expect, type Page } from "@playwright/test";
import { SITE, api, fetchIn, type Fetched } from "./lib.js";

/**
 * T3's learner: a new account on staging's practice site, made through the API
 * as the sign-up form makes it (POST /signup), with an address that cannot
 * receive mail (`staging-t3-<time>@example.invalid`). Writes to staging, so only
 * T3 (STAGING_T3=1) uses it. STAGING_LEARNER_EMAIL and STAGING_LEARNER_PASSWORD
 * name an existing learner instead, for a site that asks for a verified
 * address before a submission (sign-in-options' requireVerified).
 */

export interface Learner {
  readonly email: string;
  readonly password: string;
  readonly token: string;
  readonly made: boolean;
}

let mine: Learner | null = null;

/** The worker's learner: made (or signed in) once, then reused. */
export async function learner(page: Page): Promise<Learner> {
  if (mine !== null) return mine;
  const email = process.env["STAGING_LEARNER_EMAIL"] ?? "";
  const password = process.env["STAGING_LEARNER_PASSWORD"] ?? "";
  if (email !== "" && password !== "") {
    const got = await post(page, "/signin", null, { email, password });
    expect(got.status, `sign in as ${email}`).toBe(200);
    mine = { email, password, token: (JSON.parse(got.text) as { token: string }).token, made: false };
    return mine;
  }
  const made = `staging-t3-${Date.now()}-${Math.floor(Math.random() * 1e6)}@example.invalid`;
  const secret = `t3-${Math.random().toString(36).slice(2)}-${Date.now().toString(36)}`;
  const got = await post(page, "/signup", null, { name: "Staging T3", email: made, password: secret });
  expect(got.status, `sign up ${made}: ${got.text.slice(0, 200)}`).toBe(201);
  mine = { email: made, password: secret, token: (JSON.parse(got.text) as { token: string }).token, made: true };
  return mine;
}

/** After signing in again: the learner's new session, for the specs that follow in this worker. */
export function renewed(token: string): void {
  if (mine !== null) mine = { ...mine, token };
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
