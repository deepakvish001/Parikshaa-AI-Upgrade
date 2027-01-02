import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DEFAULT_LEARN_CONFIG, DEFAULT_PREFERENCES, type LearnConfig, type LearnFeatureId, type LearnScreenId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import type { LearnLanes } from "./learn-lanes.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** The account area (TP5): preferences, sessions, the sign-in history behind its switch, the password, the download. */

const PASSWORD = "a long enough password";
const S = "/practice/nit-practice";
const CHROME = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Safari/537.36";
const PHONE = "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140.0.0.0 Mobile Safari/537.36";
let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let version = 0;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (method: Method, token: string | null, url: string, payload?: object, ua?: string, ip?: string) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...(ua === undefined ? {} : { "user-agent": ua }) }, ...(ip === undefined ? {} : { remoteAddress: ip }), ...(payload === undefined ? {} : { payload }) });
async function ok(...args: Parameters<typeof call>) {
  const res = await call(...args);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.payload === "" ? null : res.json();
}
async function turnOn(screens: readonly LearnScreenId[], features: readonly LearnFeatureId[] = []) {
  const config: LearnConfig = {
    ...DEFAULT_LEARN_CONFIG,
    screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (screens.includes(s.id) ? { ...s, state: "on" } : s)),
    features: { ...DEFAULT_LEARN_CONFIG.features, ...Object.fromEntries(features.map((f) => [f, true])) },
  };
  version = (await ok("PUT", owner, "/practice-admin/learn-config", { config, version })).version;
}
const signUp = async (name: string, ua = CHROME) => (await ok("POST", null, `${S}/signup`, { name, email: `${name.toLowerCase()}@example.com`, password: PASSWORD }, ua)).token as string;
const signInAs = async (name: string, password = PASSWORD, ua = PHONE, ip = "10.0.0.9") => (await ok("POST", null, `${S}/signin`, { email: `${name.toLowerCase()}@example.com`, password }, ua, ip)).token as string;

beforeEach(async () => {
  db = await freshDatabase();
  const wired = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic });
  ({ app, learnLanes: lanes } = wired);
  const org: OrgId = await addOrganisation(wired.identity, "org-a", "NIT");
  await addStaff(wired.identity, org, "owner@nit.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner);
  version = 0;
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT", welcome: "", open: true });
}, 120_000);
afterEach(async () => {
  await app.close();
  await db.close();
});

const PATHS: readonly (readonly [Method, string, object?])[] = [
  ["GET", "/account"],
  ["GET", "/account/preferences"],
  ["PUT", "/account/preferences", DEFAULT_PREFERENCES],
  ["GET", "/account/sessions"],
  ["DELETE", `/account/sessions/${"0".repeat(32)}`],
  ["POST", "/account/sessions/end-others"],
  ["POST", "/account/password", { current: PASSWORD, next: "another long password" }],
  ["GET", "/account/export"],
];

describe("the account area", () => {
  it("asks for a signed-in learner, and refuses while the screen is off", async () => {
    const token = await signUp("Asha");
    for (const [method, path, body] of PATHS) {
      expect((await call(method, null, `${S}${path}`, body)).statusCode, path).toBe(401);
      const off = await call(method, token, `${S}${path}`, body);
      expect([off.statusCode, off.json().error], path).toEqual([403, "off"]);
    }
  });

  it("says who the learner is, and keeps their preferences whole", async () => {
    await turnOn(["account"]);
    const token = await signUp("Asha");
    expect(await ok("GET", token, `${S}/account`)).toMatchObject({ name: "Asha", email: "asha@example.com", hasPassword: true });
    expect(await ok("GET", token, `${S}/account/preferences`)).toEqual({ preferences: DEFAULT_PREFERENCES, updatedAt: null });
    const next = { ...DEFAULT_PREFERENCES, theme: "light", codeLang: "java", editor: { fontSize: 16, tabSize: 2, font: "system", colours: "dark" }, hideCompanies: true };
    await ok("PUT", token, `${S}/account/preferences`, next);
    await call("PUT", token, `${S}/account/preferences`, { ...next, editor: { ...next.editor, font: "comic" } }).then((r) => expect(r.statusCode).toBe(400));
    expect((await ok("GET", token, `${S}/account/preferences`)).preferences).toEqual(next);
    for (const bad of [{ ...next, theme: "neon" }, { ...next, extra: true }, { ...next, editor: { ...next.editor, fontSize: 100 } }]) expect((await call("PUT", token, `${S}/account/preferences`, bad)).statusCode).toBe(400);
  });
});

describe("sessions", () => {
  it("lists the open ones without a device while the history is off, and ends one or all the others, only the learner's own", async () => {
    await turnOn(["account"]);
    const first = await signUp("Asha");
    const second = await signInAs("Asha");
    await signInAs("Asha");
    const other = await signUp("Bina");
    const seen = await ok("GET", second, `${S}/account/sessions`);
    expect(seen.history).toBeNull();
    expect(seen.sessions).toHaveLength(3);
    expect(seen.sessions.filter((s: { current: boolean }) => s.current)).toHaveLength(1);
    expect(seen.sessions.every((s: { device: string | null }) => s.device === null)).toBe(true);
    expect(await db.query(`SELECT 1 FROM learn_sign_ins`).then((r) => r.rows)).toEqual([]);

    const here = seen.sessions.find((s: { current: boolean }) => s.current).id;
    expect((await call("DELETE", other, `${S}/account/sessions/${here}`)).statusCode).toBe(404);
    expect(await ok("POST", second, `${S}/account/sessions/end-others`)).toEqual({ ended: 2 });
    expect((await call("GET", first, `${S}/me`)).statusCode).toBe(401);
    await ok("GET", second, `${S}/me`);
    await ok("GET", other, `${S}/me`);
    // Ending this very session signs out here.
    await ok("DELETE", second, `${S}/account/sessions/${here}`);
    expect((await call("GET", second, `${S}/me`)).statusCode).toBe(401);
  });

  it("with the history on: device families, how it ended and whether it was this network, never an address", async () => {
    await turnOn(["account"], ["loginHistory"]);
    const first = await signUp("Asha");
    const phone = await signInAs("Asha");
    await ok("POST", phone, `${S}/signout`);
    const again = await signInAs("Asha");
    await ok("DELETE", first, `${S}/account/sessions/${(await ok("GET", again, `${S}/account/sessions`)).sessions.find((s: { current: boolean }) => s.current).id}`);
    const { history, sessions } = await ok("GET", first, `${S}/account/sessions`);
    expect(sessions).toMatchObject([{ current: true, device: "Chrome on Windows", method: "signup" }]);
    expect(history.map((h: { device: string; end: string; sameNetwork: boolean; method: string }) => [h.device, h.method, h.end, h.sameNetwork])).toEqual([
      ["Chrome on Android", "password", "removed", false],
      ["Chrome on Android", "password", "signed_out", false],
      ["Chrome on Windows", "signup", "active", true],
    ]);
    await db.exec("RESET ROLE");
    const rows = (await db.query(`SELECT * FROM learn_sign_ins`)).rows;
    expect(JSON.stringify(rows)).not.toMatch(/10\.0\.0\.9|127\.0\.0\.1|Mozilla/);
    // Another learner on the same address has another hash.
    await signUp("Bina", PHONE);
    expect(new Set((await db.query<{ network_hash: string }>(`SELECT network_hash FROM learn_sign_ins WHERE method = 'signup'`)).rows.map((r) => r.network_hash)).size).toBe(2);
    await db.exec("SET ROLE parikshaa_app");
  });

  it("one device at a time, where the site asks for it: a sign-in ends the older ones, and says so there", async () => {
    await turnOn(["account"], ["loginHistory"]);
    const first = await signUp("Asha");
    const second = await signInAs("Asha");
    await ok("GET", first, `${S}/me`);
    await turnOn(["account"], ["loginHistory", "oneDevice"]);
    const bina = await signUp("Bina");
    const third = await signInAs("Asha");
    for (const token of [first, second]) expect((await call("GET", token, `${S}/me`)).statusCode).toBe(401);
    await ok("GET", bina, `${S}/me`);
    const { sessions, history } = await ok("GET", third, `${S}/account/sessions`);
    expect(sessions).toHaveLength(1);
    expect(history.map((h: { end: string }) => h.end)).toEqual(["active", "new_sign_in", "new_sign_in"]);
  });

  it("forgets sign-ins after their days, and every one once the history is turned off", async () => {
    await turnOn(["account"], ["loginHistory"]);
    await signUp("Asha");
    await signUp("Bina");
    await db.exec(`RESET ROLE; UPDATE learn_sign_ins SET created_at = now() - interval '91 days' WHERE learner_id = (SELECT id FROM learners WHERE name = 'Asha')`);
    const count = async () => Number((await db.query<{ n: number }>(`SELECT count(*) AS n FROM learn_sign_ins`)).rows[0]!.n);
    await lanes.sweep();
    expect(await count()).toBe(1);
    await turnOn(["account"]);
    await lanes.sweep();
    expect(await count()).toBe(0);
  });
});

describe("the password", () => {
  it("changes over the current one, signs the other devices out, and stops a guesser", async () => {
    await turnOn(["account"]);
    const here = await signUp("Asha");
    const there = await signInAs("Asha");
    const change = (body: object, token = here) => call("POST", token, `${S}/account/password`, body);
    expect((await change({ current: "not the password", next: "another long password" })).json().error).toBe("wrong_password");
    expect((await change({ current: PASSWORD, next: "short" })).statusCode).toBe(422);
    expect((await change({ current: PASSWORD, next: "another long password" })).json()).toEqual({ ended: 1 });
    expect((await call("GET", there, `${S}/me`)).statusCode).toBe(401);
    await ok("GET", here, `${S}/me`);
    expect((await call("POST", null, `${S}/signin`, { email: "asha@example.com", password: PASSWORD })).statusCode).toBe(401);
    await signInAs("Asha", "another long password");
    let last = 0;
    for (let i = 0; i < 12; i++) last = (await change({ current: "guess after guess", next: "another long password" })).statusCode;
    expect(last).toBe(429);
  }, 60_000);

  it("checks ten wrong ones and no more, however many are sent together", async () => {
    await turnOn(["account"]);
    const token = await signUp("Asha");
    const tries = await Promise.all(Array.from({ length: 20 }, () => call("POST", token, `${S}/account/password`, { current: "guess after guess", next: "another long password" })));
    expect(tries.filter((r) => r.statusCode === 403)).toHaveLength(10);
    expect(tries.filter((r) => r.statusCode === 429)).toHaveLength(10);
  }, 60_000);

  it("an account made with Google has none to change", async () => {
    await turnOn(["account"]);
    const token = await signUp("Asha");
    await db.exec(`RESET ROLE; UPDATE learners SET password_hash = '!'; SET ROLE parikshaa_app`);
    expect((await ok("GET", token, `${S}/account`)).hasPassword).toBe(false);
    const res = await call("POST", token, `${S}/account/password`, { current: "!", next: "another long password" });
    expect([res.statusCode, res.json().error]).toEqual([409, "no_password"]);
  });
});

describe("the download", () => {
  it("keeps no place for one who left while it was looked up", async () => {
    await turnOn(["account"]);
    const url = await app.listen({ port: 0, host: "127.0.0.1" });
    const tokens = [await signUp("Asha"), await signUp("Bina")];
    const kept = lanes.base.practice.learner.bind(lanes.base.practice);
    for (const token of tokens) {
      // The connection ends after the request is in and before the learner is known.
      const leave = new AbortController();
      let seen = (): void => undefined;
      const looked = new Promise<void>((resolve) => (seen = resolve));
      lanes.base.practice.learner = async (site, bearer) => {
        leave.abort();
        await new Promise((resolve) => setTimeout(resolve, 100));
        seen();
        return kept(site, bearer);
      };
      await expect(fetch(`${url}${S}/account/export`, { headers: bearer(token), signal: leave.signal })).rejects.toThrow();
      await looked;
      await new Promise((resolve) => setTimeout(resolve, 100));
    }
    lanes.base.practice.learner = kept;
    expect((await call("GET", await signUp("Chitra"), `${S}/account/export`)).statusCode).toBe(200);
  }, 60_000);

  it("holds what is the learner's, no one else's, a few times an hour; and nothing is left once the account goes", async () => {
    await turnOn(["account"]);
    const token = await signUp("Asha");
    const other = await signUp("Bina");
    await ok("PUT", token, `${S}/notes/topic/graphs`, { title: "Graphs", body: "Mine alone" });
    await ok("PUT", other, `${S}/notes/topic/graphs`, { title: "Graphs", body: "Not Asha's" });
    await ok("PUT", token, `${S}/account/preferences`, { ...DEFAULT_PREFERENCES, theme: "light" });
    const res = await call("GET", token, `${S}/account/export`);
    expect(res.headers["content-disposition"]).toBe('attachment; filename="my-data-nit-practice.json"');
    expect(res.json()).toMatchObject({ account: { email: "asha@example.com" }, records: { notes: [{ body: "Mine alone" }] }, more: { account: { preferences: { theme: "light" } } } });
    expect(res.payload).not.toMatch(/Not Asha's|password|token/i);
    // It says what is not in it, rather than that it is everything.
    expect(res.json().leftOut.map((l: { what: string }) => l.what)).toContain("What a contest review looked at");
    // One at a time: the second of two at once waits, and is not counted.
    const both = await Promise.all([call("GET", token, `${S}/account/export`), call("GET", token, `${S}/account/export`)]);
    expect(both.map((r) => r.statusCode).sort()).toEqual([200, 429]);
    await ok("GET", token, `${S}/account/export`);
    expect((await call("GET", token, `${S}/account/export`)).statusCode).toBe(429);
    await ok("DELETE", token, `${S}/me`);
    await db.exec("RESET ROLE");
    expect((await db.query(`SELECT 1 FROM learn_preferences`)).rows).toEqual([]);
  });
});
