import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEFAULT_LEARN_CONFIG, type OrgId } from "@parikshaa/core";
import { IdentityStore, InvitationStore, LearnerResetStore, LedgerStore, OutboxStore, pgliteExecutor } from "@parikshaa/store";
import { DeliveryWorker, OutboxLog, type EmailMessage, type Mailer } from "./delivery.js";
import type { LearnLanes } from "./learn-lanes.js";
import { LearnerReset } from "./learner-reset.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A practice learner's forgotten password (learner-reset.ts, migration 0113), as `parikshaa_app`, on a clock of its own. */

const OLD = "a long enough password";
const NEW = "quite another password";
const S = "/practice/nit-practice";
const MIN = 60_000;
const ASHA = "asha@example.com";

let db: PGlite;
let app: FastifyInstance;
let lanes: LearnLanes;
let owner: string;
let mail: OutboxLog;
let worker: DeliveryWorker;
let clock: number;
let lines: string[];
/** What each ask waited. */
let waits: number[];

async function start(mailer: Mailer | null): Promise<void> {
  db = await freshDatabase();
  const sql = pgliteExecutor(db);
  lines = [];
  waits = [];
  const wired = await wire(sql, {
    client: {} as unknown as Anthropic,
    ...(mailer === null ? {} : { mailer }),
    now: () => clock,
    learnerReset: { pause: async (ms) => void waits.push(ms) },
    server: { log: { level: "trace", stream: { write: (line: string) => void lines.push(line) } } },
  });
  ({ app, learnLanes: lanes } = wired);
  const a: OrgId = await addOrganisation(wired.identity, "org-a", "NIT");
  const b: OrgId = await addOrganisation(wired.identity, "org-b", "Other");
  await addStaff(wired.identity, a, "owner@nit.test", "owner");
  await addStaff(wired.identity, b, "owner@other.test", "owner");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  await enrolTotp(app, owner, clock);
  await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
  await ok("PUT", await signIn(app, "owner@other.test"), "/practice-admin/site", { slug: "other-site", title: "Other", welcome: "", open: true });
  worker = new DeliveryWorker({ outbox: new OutboxStore(sql), invitations: new InvitationStore(sql), store: new LedgerStore(sql), identity: new IdentityStore(sql), link: () => "", mailer, sms: null, handlers: wired.handlers, now: () => clock });
}

beforeEach(async () => {
  // A fixed moment: nothing here depends on the day or the hour.
  clock = Date.parse("2026-11-04T06:30:00Z");
  mail = new OutboxLog();
  await start(mail);
}, 120_000);
afterEach(async () => {
  vi.restoreAllMocks();
  await app.close();
  await db.close();
});

const call = (method: "GET" | "POST" | "PUT" | "DELETE", token: string | null, url: string, payload?: object, ip = "10.0.0.1") =>
  app.inject({ method, url, remoteAddress: ip, headers: token === null ? {} : bearer(token), ...(payload === undefined ? {} : { payload }) });
async function ok(...args: Parameters<typeof call>) {
  const res = await call(...args);
  expect(res.statusCode, res.payload).toBeLessThan(300);
  return res.json();
}
const signUp = async (email = ASHA, site = S): Promise<string> => (await ok("POST", null, `${site}/signup`, { name: "Asha <b>", email, password: OLD })).token as string;
const enter = (password: string, email = ASHA) => call("POST", null, `${S}/signin`, { email, password });
const ask = (email = ASHA, ip = "10.0.0.1", site = S) => call("POST", null, `${site}/password-reset`, { email }, ip);
const use = (token: string, password = NEW, ip = "10.0.0.2", site = S) => call("POST", null, `${site}/password-reset/confirm`, { token, password }, ip);
const emails = () => mail.sent.filter((m): m is EmailMessage => "subject" in m);
/** The mails of this file, without the confirmation one signing up sends. */
const mails = () => emails().filter((m) => !m.subject.startsWith("Confirm"));
const tokenIn = (m: EmailMessage) => /#token=([0-9a-f]+)/.exec(m.text)![1]!;
/** Ask and have the mail sent: its link's token. */
async function link(email = ASHA): Promise<string> {
  expect((await ask(email)).statusCode).toBe(202);
  await worker.tick();
  return tokenIn(mails().at(-1)!);
}
/** As the database's owner: what the app's role cannot see without a scope. */
async function raw<T>(sql: string): Promise<T[]> {
  await db.exec(`RESET ROLE`);
  const { rows } = await db.query<T>(sql);
  await db.exec(`SET ROLE parikshaa_app`);
  return rows;
}

describe("a learner's forgotten password", () => {
  it("mails a link to the site's own address, and using it sets the password, signs in here and out everywhere else", async () => {
    const [laptop, phone] = [await signUp(), (await enter(OLD)).json().token as string];
    const token = await link();
    const [message] = mails();
    expect(message!.to).toBe(ASHA);
    expect(message!.subject).toBe("Reset your password for NIT Practice");
    expect(message!.text).toContain(`https://exam.test/practice/nit-practice/reset-password#token=${token}`);
    // By name only once the address is confirmed, as using the link does.
    expect(message!.html).not.toContain("Asha");
    // Asking changes nothing by itself.
    expect((await enter(OLD)).statusCode).toBe(200);

    const done = await use(token);
    expect(done.statusCode, done.payload).toBe(200);
    expect(done.headers["cache-control"]).toBe("no-store");
    expect((await call("GET", done.json().token, `${S}/me`)).json()).toMatchObject({ email: ASHA, emailVerified: true });
    for (const old of [laptop, phone]) expect((await call("GET", old, `${S}/me`)).statusCode).toBe(401);
    expect((await enter(OLD)).statusCode).toBe(401);
    expect((await enter(NEW)).statusCode).toBe(200);

    await worker.tick();
    expect(mails().map((m) => m.subject)).toEqual(["Reset your password for NIT Practice", "Your password for NIT Practice was changed"]);
    expect(mails()[1]!.text).toContain("https://exam.test/practice/nit-practice/forgot-password");
    expect(mails()[1]!.text).not.toContain("token");
    expect(mails()[1]!.html).toContain("Asha &lt;b&gt;");
  });

  it("gives every address the same answer after the same time, and mails only the one with an account", async () => {
    await signUp();
    await signUp("gone@example.com").then((t) => ok("DELETE", t, `${S}/me`));
    const answers = [];
    for (const email of [ASHA, "nobody@example.com", "gone@example.com"]) {
      const res = await ask(email);
      answers.push([res.statusCode, res.payload, waits.at(-1)]);
    }
    expect(answers).toEqual(Array.from({ length: 3 }, () => [202, '{"ok":true}', 400]));
    await worker.tick();
    expect(mails().map((m) => m.to)).toEqual([ASHA]);
  });

  it("answers at its time however long an account's writes take, and says when they failed in time", async () => {
    await signUp();
    const slow = vi.spyOn(LearnerResetStore.prototype, "request");
    let fail!: (error: Error) => void;
    slow.mockImplementation(() => new Promise((_, reject) => (fail = reject)));
    // The database has not answered, and the learner has: with the answer and the wait of an address without an account.
    const late = await ask();
    expect([late.statusCode, late.payload, waits.at(-1)]).toEqual([202, '{"ok":true}', 400]);
    fail(new Error(`no room for ${ASHA}`));
    await vi.waitFor(() => expect(lines.join("")).toContain("a link asked for was not written (Error)"));
    expect(lines.join("")).not.toContain(ASHA);
    slow.mockRejectedValue(new Error("the database is down"));
    expect((await ask()).statusCode).toBe(500);
    slow.mockRestore();
    expect((await ask("a\u0000b@example.com")).statusCode).toBe(422);
  });

  it("a mailbox is not filled by asking all day, nor its learner shut out by it", async () => {
    await signUp();
    // Below the routes, whose own limit is one server's memory and runs on the wall's clock.
    const reset = new LearnerReset({ sql: pgliteExecutor(db), practice: { siteFor: async () => null, sessionFor: () => Promise.reject(new Error("not here")) }, settings: async () => DEFAULT_LEARN_CONFIG, publicUrl: "https://exam.test", mailer: mail, now: () => clock, pause: async () => undefined });
    const site = { orgId: "org-a" } as Parameters<LearnerReset["request"]>[0];
    const sent: number[] = [];
    for (let minute = 0; minute < 24 * 60; minute += 20) {
      const before = mails().length;
      await reset.request(site, ASHA);
      await worker.tick();
      if (mails().length > before) sent.push(minute);
      clock += 20 * MIN;
    }
    expect(sent).toEqual([0, 20, 40, 60, 80, 100, 280, 460, 640, 820, 1000, 1180, 1360]);
    clock = Date.parse("2026-11-04T06:30:00Z") + 1410 * MIN;
    // An ask that is not mailed ends nothing: the newest link works for its hour.
    await reset.request(site, ASHA);
    await worker.tick();
    expect(mails()).toHaveLength(sent.length);
    expect((await use(tokenIn(mails().at(-1)!))).statusCode).toBe(200);
  });

  it("keeps only the token's hash, makes the token when the mail goes, and writes it in no log", async () => {
    await signUp();
    await ask();
    expect(await raw("SELECT token_hash, expires_at FROM learn_password_resets")).toEqual([{ token_hash: null, expires_at: null }]);
    await worker.tick();
    const token = tokenIn(mails()[0]!);
    expect(token).toMatch(/^[0-9a-f]{64}$/);
    await use(token, "short");
    await use(token);
    const kept = JSON.stringify([await raw("SELECT * FROM learn_password_resets"), await raw("SELECT * FROM outbox"), await raw("SELECT * FROM audit_log")]);
    expect(kept).not.toContain(token);
    expect(lines.join("")).not.toContain(token);
    expect(lines.join("")).not.toContain(ASHA);
    expect(lines.length).toBeGreaterThan(0);
  });

  it("works once, with two uses at once too", async () => {
    await signUp();
    const token = await link();
    const both = await Promise.all([use(token, "the first new password"), use(token, "the second new password")]);
    expect(both.map((r) => r.statusCode).sort()).toEqual([200, 410]);
    const won = both[0]!.statusCode === 200 ? "the first new password" : "the second new password";
    expect((await enter(won)).statusCode).toBe(200);
    const again = await use(token, "a third new password");
    expect([again.statusCode, again.json().error]).toEqual([410, "dead_link"]);
    await worker.tick();
    expect(mails().filter((m) => m.subject.includes("was changed"))).toHaveLength(1);
  });

  it("dies after an hour, when a newer one is asked for, and when the password is changed", async () => {
    const token = await signUp();
    const late = await link();
    clock += 60 * MIN;
    expect((await use(late)).statusCode).toBe(410);

    const older = await link();
    // The older is dead from the asking, before the newer mail has gone.
    expect((await ask()).statusCode).toBe(202);
    expect((await use(older)).statusCode).toBe(410);
    await worker.tick();
    const newer = tokenIn(mails().at(-1)!);
    expect(newer).not.toBe(older);

    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "account" ? { ...s, state: "on" } : s)) }, version: 0 });
    await ok("POST", token, `${S}/account/password`, { current: OLD, next: "changed in the account" });
    expect((await use(newer)).statusCode).toBe(410);
    expect((await enter("changed in the account")).statusCode).toBe(200);
  });

  it("a refused password spends no link, and a link opens only its own site's account", async () => {
    await signUp();
    await signUp(ASHA, "/practice/other-site");
    const token = await link();
    expect((await use(token, "short")).json().error).toBe("weak_password");
    expect((await use(token, NEW, "10.0.0.3", "/practice/other-site")).statusCode).toBe(410);
    expect((await use(token)).statusCode).toBe(200);
    expect((await call("POST", null, "/practice/other-site/signin", { email: ASHA, password: OLD })).statusCode).toBe(200);
  });

  // The rule for a Google account and for an address never confirmed: whoever holds the mailbox holds the account (learner-reset.ts).
  it("gives an account made with Google its first password, saying that it had none", async () => {
    await signUp();
    await raw("UPDATE learners SET password_hash = '!', email_verified_at = now()");
    const token = await link();
    expect(mails()[0]!.subject).toBe("Set a password for NIT Practice");
    expect(mails()[0]!.text).toContain("has no password yet");
    expect((await use(token)).statusCode).toBe(200);
    expect((await enter(NEW)).statusCode).toBe(200);
    // Still the one account the Google sign-in finds by its address.
    expect(await raw("SELECT count(*)::int AS n FROM learners")).toEqual([{ n: 1 }]);
  });

  it("gives an account someone else opened with an unconfirmed address to the address's owner, confirmed", async () => {
    const stranger = await signUp();
    expect((await call("GET", stranger, `${S}/me`)).json().emailVerified).toBe(false);
    const token = await link();
    // The name on the account is whoever's typed it: not said to the address until it is confirmed.
    expect(mails()[0]!.text.startsWith("Hello,\n")).toBe(true);
    expect((await use(token)).json().learner.emailVerified).toBe(true);
    expect((await call("GET", stranger, `${S}/me`)).statusCode).toBe(401);
    expect((await enter(OLD)).statusCode).toBe(401);
  });

  it("mails nobody once the account is deleted or the site closed, and the link is dead", async () => {
    const token = await signUp();
    const held = await link();
    await ask();
    await ok("DELETE", token, `${S}/me`);
    await worker.tick();
    expect(mails()).toHaveLength(1);
    expect((await use(held)).statusCode).toBe(410);
    expect(await raw("SELECT * FROM learn_password_resets")).toEqual([]);

    await signUp("ravi@example.com");
    await ask("ravi@example.com");
    await ok("PUT", owner, "/practice-admin/site", { slug: "nit-practice", title: "NIT Practice", welcome: "", open: false });
    await worker.tick();
    expect(mails()).toHaveLength(1);
    expect((await ask("ravi@example.com")).statusCode).toBe(404);
  });

  it("a mail that failed is tried again with a link of its own, and one asked for too long ago is not sent", async () => {
    await signUp();
    await ask();
    const send = mail.send.bind(mail);
    const seen: string[] = [];
    mail.send = async (m) => {
      if ("text" in m && m.text.includes("#token=")) {
        seen.push(tokenIn(m as EmailMessage));
        if (seen.length === 1) throw new Error("connection lost");
      }
      return send(m);
    };
    await worker.tick();
    clock += 10 * MIN;
    await worker.tick();
    expect(seen).toHaveLength(2);
    expect((await use(seen[0]!)).statusCode).toBe(410);
    expect((await use(seen[1]!)).statusCode).toBe(200);

    clock += 60 * MIN;
    await ask();
    clock += 61 * MIN;
    const before = mails().length;
    await worker.tick();
    expect(mails().filter((m) => m.text.includes("#token="))).toHaveLength(1);
    expect(mails().length).toBe(before + 1); // the "was changed" one of the reset above
  });

  it("stops many asks for one address, with or without an account, and many from one network, alike", async () => {
    await signUp();
    for (const email of [ASHA, "nobody@example.com"]) {
      const codes = [];
      for (let i = 0; i < 4; i++) codes.push((await ask(i === 3 ? email.toUpperCase() : email, `10.1.${codes.length}.1`)).statusCode);
      expect(codes, email).toEqual([202, 202, 202, 429]);
    }
    const many = [];
    for (let i = 0; i < 21; i++) many.push((await ask(`n${i}@example.com`, "10.2.0.1")).statusCode);
    expect(many.filter((c) => c === 202)).toHaveLength(20);
    const refused = await ask("n99@example.com", "10.2.0.1");
    expect([refused.statusCode, Number(refused.headers["retry-after"]) > 0]).toEqual([429, true]);
    const guesses = [];
    for (let i = 0; i < 21; i++) guesses.push((await use("f".repeat(64), NEW, "10.3.0.1")).statusCode);
    expect([guesses[19], guesses[20]]).toEqual([410, 429]);
  });

  it("refuses what is not an address, and takes a learner stopped for wrong passwords in at once", async () => {
    expect((await ask("not an address")).statusCode).toBe(422);
    await signUp();
    for (let i = 0; i < 11; i++) await call("POST", null, `${S}/signin`, { email: ASHA, password: "wrong wrong wrong" }, "10.0.0.2");
    expect((await call("POST", null, `${S}/signin`, { email: ASHA, password: OLD }, "10.0.0.2")).statusCode).toBe(429);
    expect((await use(await link())).statusCode).toBe(200);
    expect((await call("POST", null, `${S}/signin`, { email: ASHA, password: NEW }, "10.0.0.2")).statusCode).toBe(200);
  });

  it("is in the learner's download while it is kept, never with its hash, and is forgotten after a day", async () => {
    const token = await signUp();
    await link();
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, screens: DEFAULT_LEARN_CONFIG.screens.map((s) => (s.id === "account" ? { ...s, state: "on" } : s)) }, version: 0 });
    const file = await ok("GET", token, `${S}/account/export`);
    expect(file.more.passwordResets).toEqual([{ askedAt: new Date(clock).toISOString(), usedAt: null }]);
    clock += 23 * 60 * MIN;
    await lanes.sweep();
    expect(await raw("SELECT id FROM learn_password_resets")).toHaveLength(1);
    clock += 2 * 60 * MIN;
    await lanes.sweep();
    expect(await raw("SELECT id FROM learn_password_resets")).toHaveLength(0);
  });
});

describe("whether it is offered", () => {
  it("tells the sign-in page yes and staff that mail is set up; without mail, the help address, and refuses everyone alike", async () => {
    expect(await ok("GET", null, `${S}/sign-in-options`)).toMatchObject({ passwordReset: true, helpEmail: null });
    expect((await ok("GET", owner, "/practice-admin/sign-in")).mail).toBe(true);
    await app.close();
    await db.close();
    await start(null);
    await ok("PUT", owner, "/practice-admin/learn-config", { config: { ...DEFAULT_LEARN_CONFIG, supportEmail: "help@nit.test" }, version: 0 });
    expect(await ok("GET", null, `${S}/sign-in-options`)).toMatchObject({ passwordReset: false, helpEmail: "help@nit.test" });
    expect((await ok("GET", owner, "/practice-admin/sign-in")).mail).toBe(false);
    await signUp();
    for (const email of [ASHA, "nobody@example.com"]) {
      const res = await ask(email);
      expect([res.statusCode, res.json().error]).toEqual([503, "mail_off"]);
    }
    expect(await raw("SELECT id FROM learn_password_resets")).toHaveLength(0);
  }, 60_000);
});
