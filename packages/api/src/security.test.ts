import { createServer, type Server } from "node:http";
import type { AddressInfo } from "node:net";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { SignJWT, exportJWK, generateKeyPair } from "jose";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import type { OrgId } from "@parikshaa/core";
import { IdentityStore, InvitationStore, LedgerStore, OutboxStore, pgliteExecutor, type IdentityStore as Identity } from "@parikshaa/store";
import { DeliveryWorker, OutboxLog, type EmailMessage } from "./delivery.js";
import { SIGN_IN_AGAIN_MESSAGE } from "./staff-auth.js";
import { addOrganisation, addStaff, bearer, freshDatabase, PASSWORD, signIn, wire, type Wiring } from "./testing/harness.js";
import { stepAt, totpCode } from "./totp.js";

/** ROADMAP §1, finished: password reset, a second factor, and single sign-on. */

let db: PGlite;
let app: FastifyInstance;
let identity: Identity;
let handlers: Wiring["handlers"];
let clock: number;
let mail: OutboxLog;
let worker: DeliveryWorker;
let org: OrgId;

const NEW_PASSWORD = "a much longer new password";

beforeEach(async () => {
  clock = Date.parse("2026-09-27T06:00:00Z");
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  mail = new OutboxLog();
  ({ app, identity, handlers } = await wire(sql, {
    client: {} as unknown as Anthropic,
    now: () => clock,
    mailer: mail,
    staffClock: true,
    http: { allowPrivate: true },
  }));
  org = await addOrganisation(identity, "acme", "Acme Engineering");
  await addStaff(identity, org, "owner@acme.test", "owner", "Asha Rao");
  await addStaff(identity, org, "author@acme.test", "author", "Ravi Kumar");
  await db.exec(`SET ROLE parikshaa_app`);

  worker = new DeliveryWorker({
    outbox: new OutboxStore(sql),
    invitations: new InvitationStore(sql),
    store: new LedgerStore(sql),
    identity: new IdentityStore(sql),
    link: () => "",
    mailer: mail,
    sms: null,
    handlers,
    now: () => clock,
  });
});

afterEach(async () => {
  await app.close();
  await db.close();
});

const login = (email: string, password = PASSWORD, code?: string) =>
  app.inject({ method: "POST", url: "/auth/login", payload: { email, password, ...(code === undefined ? {} : { code }) } });

const call = (token: string, method: "GET" | "POST" | "PUT", url: string, payload?: object) =>
  app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });

const emails = () => mail.sent.filter((m): m is EmailMessage => "subject" in m);

describe("password reset", () => {
  const request = (email: string) => app.inject({ method: "POST", url: "/auth/password-reset", payload: { email } });
  const tokenFrom = (message: EmailMessage) => decodeURIComponent(/\?reset=([^\s"&]+)/.exec(message.text)![1]!);

  it("answers the same for an address with no account, and sends nothing", async () => {
    const known = await request("author@acme.test");
    const unknown = await request("nobody@acme.test");
    expect(known.statusCode).toBe(202);
    expect(unknown.statusCode).toBe(202);
    expect(unknown.payload).toBe(known.payload);
    await worker.tick();
    expect(emails().map((m) => m.to)).toEqual(["author@acme.test"]);
  });

  it("sets a new password once, ends every session, and the old password stops working", async () => {
    const session = await signIn(app, "author@acme.test");
    await request("author@acme.test");
    await worker.tick();
    const [message] = emails();
    expect(message!.subject).toMatch(/reset/i);
    expect(message!.text).toContain("https://exam.test/console/?reset=");
    const token = tokenFrom(message!);

    const done = await app.inject({ method: "POST", url: "/auth/password-reset/confirm", payload: { token, password: NEW_PASSWORD } });
    expect(done.statusCode).toBe(200);

    expect((await call(session, "GET", "/auth/me")).statusCode).toBe(401);
    expect((await login("author@acme.test")).statusCode).toBe(401);
    expect((await login("author@acme.test", NEW_PASSWORD)).statusCode).toBe(200);

    const again = await app.inject({ method: "POST", url: "/auth/password-reset/confirm", payload: { token, password: "yet another password here" } });
    expect(again.statusCode).toBe(410);
  });

  it("refuses a token it did not issue, and one past its hour", async () => {
    await request("author@acme.test");
    await worker.tick();
    const token = tokenFrom(emails()[0]!);
    const forged = `${token.split(".")[0]}.${"A".repeat(32)}`;
    expect((await app.inject({ method: "POST", url: "/auth/password-reset/confirm", payload: { token: forged, password: NEW_PASSWORD } })).statusCode).toBe(410);

    clock += 61 * 60 * 1000;
    expect((await app.inject({ method: "POST", url: "/auth/password-reset/confirm", payload: { token, password: NEW_PASSWORD } })).statusCode).toBe(410);
  });

  it("sends at most three an hour for one account", async () => {
    for (let i = 0; i < 5; i++) await request("author@acme.test");
    await worker.tick();
    expect(emails()).toHaveLength(3);
  });

  it("keeps a short password out", async () => {
    await request("author@acme.test");
    await worker.tick();
    const res = await app.inject({ method: "POST", url: "/auth/password-reset/confirm", payload: { token: tokenFrom(emails()[0]!), password: "short" } });
    expect(res.statusCode).toBe(422);
  });
});

describe("signing in", () => {
  it("checks ten passwords for an account and no more, however many are sent together", async () => {
    const tries = await Promise.all(Array.from({ length: 20 }, () => app.inject({ method: "POST", url: "/auth/login", remoteAddress: "10.9.0.7", payload: { email: "author@acme.test", password: "not the password" } })));
    expect(tries.filter((r) => r.statusCode === 401)).toHaveLength(10);
    expect(tries.filter((r) => r.statusCode === 429)).toHaveLength(10);
  }, 60_000);

  it("is held to a rate for an address that tries a new account every time, and for no other address", async () => {
    const from = (ip: string, n: number) => app.inject({ method: "POST", url: "/auth/login", remoteAddress: ip, payload: { email: `nobody${n}@acme.test`, password: "" } });
    // An empty password is refused before any hash, so the test is quick; the rate is asked first either way.
    for (let n = 0; n < 120; n++) expect((await from("10.9.0.1", n)).statusCode).not.toBe(429);
    let refused = await from("10.9.0.1", 120);
    for (let n = 121; n < 200 && refused.statusCode !== 429; n++) refused = await from("10.9.0.1", n);
    expect([refused.statusCode, refused.json().error]).toEqual([429, "too_many_attempts"]);
    expect(Number(refused.headers["retry-after"])).toBeGreaterThan(0);
    expect((await from("10.9.0.2", 1)).statusCode).not.toBe(429);
  });
});

describe("a second factor", () => {
  async function enrol(email: string): Promise<{ token: string; secret: string; recovery: readonly string[] }> {
    const token = await signIn(app, email);
    const setup = await call(token, "POST", "/auth/2fa/setup");
    expect(setup.statusCode).toBe(200);
    const { secret, uri } = setup.json() as { secret: string; uri: string };
    expect(uri).toMatch(/^otpauth:\/\/totp\//);
    expect(uri).toContain(`secret=${secret}`);

    expect((await call(token, "POST", "/auth/2fa/enable", { code: "000000" === totpCode(secret, stepAt(clock)) ? "111111" : "000000" })).statusCode).toBe(422);
    const enabled = await call(token, "POST", "/auth/2fa/enable", { code: totpCode(secret, stepAt(clock)) });
    expect(enabled.statusCode).toBe(200);
    const recovery = (enabled.json() as { recoveryCodes: string[] }).recoveryCodes;
    expect(recovery).toHaveLength(10);
    return { token, secret, recovery };
  }

  it("is asked for after the password, and a code works once", async () => {
    const { secret } = await enrol("author@acme.test");
    clock += 30_000;

    const first = await login("author@acme.test");
    expect(first.statusCode).toBe(401);
    expect(first.json()).toMatchObject({ error: "second_factor_required" });

    // A wrong password is still only "invalid": the factor is asked for the right one alone.
    expect((await login("author@acme.test", "wrong password entirely")).json()).toMatchObject({ error: "invalid_credentials" });

    const code = totpCode(secret, stepAt(clock));
    expect((await login("author@acme.test", PASSWORD, code)).statusCode).toBe(200);
    // The same code again is a replay.
    expect((await login("author@acme.test", PASSWORD, code)).statusCode).toBe(401);
    // A code from the step after still works.
    clock += 30_000;
    expect((await login("author@acme.test", PASSWORD, totpCode(secret, stepAt(clock)))).statusCode).toBe(200);
  });

  it("counts wrong codes for the account, from whatever address, and never tells a stranger without the password", async () => {
    const { secret } = await enrol("author@acme.test");
    clock += 30_000;
    const right = totpCode(secret, stepAt(clock));
    const wrong = right === "000000" ? "111111" : "000000";
    const from = (n: number, code: string, password = PASSWORD) =>
      app.inject({ method: "POST", url: "/auth/login", remoteAddress: `10.1.0.${n}`, payload: { email: "author@acme.test", password, code } });
    for (let n = 1; n <= 10; n++) expect((await from(n, wrong)).statusCode, `try ${n}`).toBe(401);
    // The eleventh address has no guess left, and the right code waits too.
    expect((await from(11, right)).json()).toMatchObject({ error: "too_many_attempts" });
    expect((await from(12, right, "wrong password entirely")).json()).toMatchObject({ error: "invalid_credentials" });
  });

  it("checks ten codes of an account and no more, however many are sent together", async () => {
    const { secret } = await enrol("author@acme.test");
    clock += 30_000;
    const wrong = totpCode(secret, stepAt(clock)) === "000000" ? "111111" : "000000";
    const tries = await Promise.all(Array.from({ length: 24 }, (_, n) => app.inject({ method: "POST", url: "/auth/login", remoteAddress: `10.2.0.${n + 1}`, payload: { email: "author@acme.test", password: PASSWORD, code: wrong } })));
    expect(tries.filter((r) => r.statusCode === 401)).toHaveLength(10);
    expect(tries.filter((r) => r.statusCode === 429)).toHaveLength(14);
  }, 60_000);

  it("a signed-in session may try the password or a code ten times, on any route that asks, and then waits", async () => {
    const { token, secret } = await enrol("author@acme.test");
    clock += 30_000;
    const wrongCode = totpCode(secret, stepAt(clock)) === "000000" ? "111111" : "000000";
    const change = (current: string, next = NEW_PASSWORD) => call(token, "POST", "/auth/password", { current, next });
    const disable = (password: string, code: string) => call(token, "POST", "/auth/2fa/disable", { password, code });
    // A new password that is too short was no guess.
    for (let n = 0; n < 11; n++) expect((await change(PASSWORD, "short")).statusCode).toBe(422);
    const tries = await Promise.all([...Array.from({ length: 8 }, () => change("not the password")), ...Array.from({ length: 8 }, () => disable(PASSWORD, wrongCode))]);
    expect(tries.filter((r) => r.statusCode === 429)).toHaveLength(6);
    expect((await disable(PASSWORD, totpCode(secret, stepAt(clock)))).json()).toMatchObject({ error: "too_many_attempts" });
    expect((await change(PASSWORD)).statusCode).toBe(429);
    // The account itself is not locked: its owner signs in.
    expect((await login("author@acme.test", PASSWORD, totpCode(secret, stepAt(clock)))).statusCode).toBe(200);
  }, 60_000);

  it("is turned on with the password at most ten wrong ones later, and a mistyped code is no wrong password", async () => {
    const token = await signIn(app, "author@acme.test");
    const { secret } = (await call(token, "POST", "/auth/2fa/setup")).json() as { secret: string };
    const right = totpCode(secret, stepAt(clock));
    const wrongCode = right === "000000" ? "111111" : "000000";
    const enable = (password: string, code: string) => call(token, "POST", "/auth/2fa/enable", { password, code });
    for (let n = 0; n < 11; n++) expect((await enable(PASSWORD, wrongCode)).statusCode).toBe(422);
    for (let n = 0; n < 10; n++) expect((await enable("not the password", wrongCode)).statusCode).toBe(401);
    expect((await enable("not the password", wrongCode)).statusCode).toBe(429);
    expect((await enable(PASSWORD, right)).statusCode).toBe(429);
  }, 60_000);

  it("takes a recovery code in place of the app, once", async () => {
    const { recovery } = await enrol("author@acme.test");
    const code = recovery[0]!.toUpperCase();
    expect((await login("author@acme.test", PASSWORD, code)).statusCode).toBe(200);
    expect((await login("author@acme.test", PASSWORD, code)).statusCode).toBe(401);
    const status = await call(await (async () => (await login("author@acme.test", PASSWORD, recovery[1]!)).json().token as string)(), "GET", "/auth/2fa");
    expect(status.json()).toMatchObject({ enabled: true, recoveryCodesLeft: 8 });
  });

  it("is turned off only with the password and a code", async () => {
    const { token, secret } = await enrol("author@acme.test");
    clock += 30_000;
    expect((await call(token, "POST", "/auth/2fa/disable", { password: "not the password", code: totpCode(secret, stepAt(clock)) })).statusCode).toBe(401);
    expect((await call(token, "POST", "/auth/2fa/disable", { password: PASSWORD, code: "123456" === totpCode(secret, stepAt(clock)) ? "654321" : "123456" })).statusCode).toBe(422);
    expect((await call(token, "POST", "/auth/2fa/disable", { password: PASSWORD, code: totpCode(secret, stepAt(clock)) })).statusCode).toBe(200);
    expect((await login("author@acme.test")).statusCode).toBe(200);
  });

  it("can be required of owners, who then may do nothing else until they set it up", async () => {
    const owner = await signIn(app, "owner@acme.test");
    // Not blind: the owner turning it on must have one.
    expect((await call(owner, "PUT", "/org/security", { requireOwner2fa: true })).statusCode).toBe(409);
    await addStaff(identity, org, "second-owner@acme.test", "owner", "Meera");
    const { token } = await enrol("owner@acme.test");
    expect((await call(token, "PUT", "/org/security", { requireOwner2fa: true })).statusCode).toBe(200);

    const other = await signIn(app, "second-owner@acme.test");
    const me = await call(other, "GET", "/auth/me");
    expect(me.json()).toMatchObject({ mustEnrol2fa: true });
    const refused = await call(other, "GET", "/exams");
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toMatchObject({ error: "two_factor_required" });
    expect((await call(other, "POST", "/auth/2fa/setup")).statusCode).toBe(200);

    // Authors are not owners: nothing changes for them.
    const author = await signIn(app, "author@acme.test");
    expect((await call(author, "GET", "/exams")).statusCode).toBe(200);
  });
});

describe("single sign-on", () => {
  let idp: Server;
  let issuer: string;
  let privateKey: CryptoKey;
  /** What the provider will say the person signing in is. */
  let claims: Record<string, unknown>;
  let lastNonce = "";
  let tokenRequests: URLSearchParams[] = [];

  beforeEach(async () => {
    const keys = await generateKeyPair("RS256");
    privateKey = keys.privateKey;
    const jwk = { ...(await exportJWK(keys.publicKey)), kid: "k1", alg: "RS256", use: "sig" };
    claims = { email: "author@acme.test", email_verified: true };
    tokenRequests = [];

    idp = createServer((req, res) => {
      const url = new URL(req.url ?? "/", issuer);
      if (url.pathname === "/.well-known/openid-configuration") {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ issuer, authorization_endpoint: `${issuer}/authorize`, token_endpoint: `${issuer}/token`, jwks_uri: `${issuer}/jwks` }));
      } else if (url.pathname === "/jwks") {
        res.setHeader("content-type", "application/json");
        res.end(JSON.stringify({ keys: [jwk] }));
      } else if (url.pathname === "/token") {
        let body = "";
        req.on("data", (c: Buffer) => (body += c.toString()));
        req.on("end", async () => {
          const form = new URLSearchParams(body);
          tokenRequests.push(form);
          if (form.get("code") !== "good-code" || form.get("client_secret") !== "s3cret") {
            res.statusCode = 400;
            res.end(JSON.stringify({ error: "invalid_grant" }));
            return;
          }
          const idToken = await new SignJWT({ ...claims, nonce: lastNonce })
            .setProtectedHeader({ alg: "RS256", kid: "k1" })
            .setIssuer(issuer)
            .setAudience("parikshaa-client")
            .setSubject("user-123")
            .setIssuedAt(Math.floor(clock / 1000))
            .setExpirationTime(Math.floor(clock / 1000) + 300)
            .sign(privateKey);
          res.setHeader("content-type", "application/json");
          res.end(JSON.stringify({ id_token: idToken, access_token: "x", token_type: "Bearer" }));
        });
      } else {
        res.statusCode = 404;
        res.end();
      }
    });
    await new Promise<void>((resolve) => idp.listen(0, "127.0.0.1", resolve));
    issuer = `http://127.0.0.1:${(idp.address() as AddressInfo).port}`;
  });

  afterEach(() => new Promise<void>((resolve) => idp.close(() => resolve())));

  const configure = async (overrides: object = {}) => {
    const owner = await signIn(app, "owner@acme.test");
    const res = await call(owner, "PUT", "/org/sso", {
      issuer,
      clientId: "parikshaa-client",
      clientSecret: "s3cret",
      emailDomains: ["acme.test"],
      enforced: false,
      enabled: true,
      ...overrides,
    });
    expect(res.statusCode).toBe(200);
    return { owner, settings: res.json() as { redirectUri: string; issuer: string } };
  };

  /** Start at the console's button, as the provider would be visited, and come back with `code`. */
  async function roundTrip(code = "good-code"): Promise<string> {
    const start = await app.inject({ method: "GET", url: "/auth/sso/acme/start" });
    expect(start.statusCode).toBe(302);
    const to = new URL(start.headers.location as string);
    expect(to.origin + to.pathname).toBe(`${issuer}/authorize`);
    expect(to.searchParams.get("code_challenge_method")).toBe("S256");
    expect(to.searchParams.get("redirect_uri")).toBe("https://exam.test/api/auth/sso/callback");
    lastNonce = to.searchParams.get("nonce")!;
    const state = to.searchParams.get("state")!;
    const back = await app.inject({ method: "GET", url: `/auth/sso/callback?code=${code}&state=${encodeURIComponent(state)}` });
    expect(back.statusCode).toBe(302);
    return back.headers.location as string;
  }

  it("signs in existing staff the provider vouches for, with PKCE, and never shows the secret", async () => {
    const { owner, settings } = await configure();
    expect(settings.redirectUri).toBe("https://exam.test/api/auth/sso/callback");
    const view = await call(owner, "GET", "/org/sso");
    expect(view.payload).not.toContain("s3cret");

    const location = await roundTrip();
    expect(location).toMatch(/^\/console\/#sso=pks_/);
    const token = decodeURIComponent(location.split("#sso=")[1]!);
    const me = await call(token, "GET", "/auth/me");
    expect(me.json()).toMatchObject({ email: "author@acme.test", role: "author" });
    expect(tokenRequests[0]!.get("code_verifier")).toMatch(/^[A-Za-z0-9_-]{43}$/);
  });

  it("refuses an address that is not staff, one outside the domains, and one the provider does not vouch for", async () => {
    await configure();
    claims = { email: "stranger@acme.test", email_verified: true };
    expect(await roundTrip()).toBe("/console/?sso_error=not_staff");
    claims = { email: "author@elsewhere.test", email_verified: true };
    expect(await roundTrip()).toBe("/console/?sso_error=not_staff");
    claims = { email: "author@acme.test", email_verified: false };
    expect(await roundTrip()).toBe("/console/?sso_error=invalid_sso");
  });

  it("refuses a code the provider rejects, and a state it did not issue", async () => {
    await configure();
    expect(await roundTrip("bad-code")).toBe("/console/?sso_error=invalid_sso");
    const forged = await app.inject({ method: "GET", url: "/auth/sso/callback?code=good-code&state=forged" });
    expect(forged.headers.location).toBe("/console/?sso_error=invalid_sso");
  });

  it("counts a sign-in through the provider as one step: publishing waits for a sign-in with a code (D32)", async () => {
    await addStaff(identity, org, "reviewer@acme.test", "content_reviewer", "Meera");
    const first = await signIn(app, "reviewer@acme.test");
    const { secret } = (await call(first, "POST", "/auth/2fa/setup")).json() as { secret: string };
    expect((await call(first, "POST", "/auth/2fa/enable", { code: totpCode(secret, stepAt(clock)), password: PASSWORD })).statusCode).toBe(200);
    const publish = (token: string) => call(token, "POST", "/practice-admin/content/publish", { upload: "no-such-upload" });
    expect((await publish(first)).statusCode).toBe(404);

    await configure();
    claims = { email: "reviewer@acme.test", email_verified: true };
    const token = decodeURIComponent((await roundTrip()).split("#sso=")[1]!);
    expect((await call(token, "GET", "/auth/me")).json()).toMatchObject({ role: "content_reviewer", twoStepOn: true, waitingOnTwoFactor: expect.arrayContaining(["content:publish"]) });
    const refused = await publish(token);
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toEqual({ error: "two_factor_required", message: SIGN_IN_AGAIN_MESSAGE });
  });

  it("when enforced, keeps passwords for owners only", async () => {
    await configure({ enforced: true });
    expect((await login("author@acme.test")).json()).toMatchObject({ error: "sso_required" });
    expect((await login("owner@acme.test")).statusCode).toBe(200);
  });

  it("checks the provider before saving it", async () => {
    const owner = await signIn(app, "owner@acme.test");
    const res = await call(owner, "PUT", "/org/sso", {
      issuer: `${issuer}/nowhere`,
      clientId: "c",
      clientSecret: "s",
      emailDomains: [],
      enforced: false,
      enabled: true,
    });
    expect(res.statusCode).toBe(422);
  });

  it("sends an organisation without it back to the console", async () => {
    const start = await app.inject({ method: "GET", url: "/auth/sso/acme/start" });
    expect(start.headers.location).toBe("/console/?sso_error=sso_not_configured");
  });
});
