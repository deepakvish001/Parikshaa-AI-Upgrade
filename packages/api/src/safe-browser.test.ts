import { createHash } from "node:crypto";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { InviteCodes } from "./invite-codes.js";
import { sebJson, type SebValue } from "./seb-config.js";
import { addOrganisation, addStaff, bearer, freshDatabase, PUBLIC_URL, signIn, TOKEN_SECRET, wire } from "./testing/harness.js";

/**
 * Tests that open only in Safe Exam Browser (row 108), over HTTP. SEB is stood
 * in for by a browser that reads its configuration file as SEB does, works out
 * the Configuration Key from it, and proves it in either of SEB's two ways.
 */

const T0 = Date.parse("2026-12-01T06:00:00Z");
const HOUR = 3_600_000;
const MINUTE = 60_000;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let clock: number;
let owner: string;
const codes = new InviteCodes(TOKEN_SECRET);
let invitation: string;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};
const require = (examId: string, required = true, who = owner) => call(who, "PUT", `/exams/${examId}/safe-browser`, { required });
const code = () => codes.issue("acme", invitation);
const sha = (text: string) => createHash("sha256").update(text).digest("hex");

/** A property list, read back. */
function readPlist(file: string): Record<string, SebValue> {
  const tokens = [...file.slice(file.indexOf("<dict>")).matchAll(/<(dict|array)>|<\/(dict|array)>|<(key|string|integer)>([^<]*)<\/\3>|<(true|false)\/>/g)];
  let at = 0;
  const plain = (t: string) => t.replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
  const read = (): SebValue => {
    const t = tokens[at++]!;
    if (t[5] !== undefined) return t[5] === "true";
    if (t[3] === "string") return plain(t[4]!);
    if (t[3] === "integer") return Number(t[4]);
    if (t[1] === "array") {
      const list: SebValue[] = [];
      while (tokens[at]![2] === undefined) list.push(read());
      at++;
      return list;
    }
    const dict: Record<string, SebValue> = {};
    while (tokens[at]![2] === undefined) {
      const key = plain(tokens[at++]![4]!);
      dict[key] = read();
    }
    at++;
    return dict;
  };
  return read() as Record<string, SebValue>;
}

/** Safe Exam Browser with a configuration: `header` as on Windows, `page` as where only the page is told. */
class Seb {
  readonly start: string;
  readonly entry: string;
  readonly key: string;
  constructor(file: string) {
    const { originatorVersion: _, ...settings } = readPlist(file);
    this.start = settings["startURL"] as string;
    this.entry = new URL(this.start).searchParams.get("entry")!;
    this.key = sha(sebJson(settings));
  }
  header(path: string) {
    return { "x-safeexambrowser-configkeyhash": sha(`${PUBLIC_URL}/api${path}${this.key}`) };
  }
  page() {
    return { "x-parikshaa-seb-page": this.start, "x-parikshaa-seb-hash": sha(`${this.start}${this.key}`) };
  }
}
const load = async (view: { file: string }) => {
  const file = await call(null, "GET", view.file.slice(PUBLIC_URL.length));
  expect(file.statusCode, file.payload).toBe(200);
  expect(file.headers["content-type"]).toContain("application/seb");
  return new Seb(file.payload);
};
const wayIn = async () => {
  const r = await call(null, "POST", "/invitations/safe-browser", { code: code() });
  expect(r.statusCode, r.payload).toBe(200);
  return load(r.json());
};
const openIn = (seb: Seb, headers: Record<string, string> = seb.header("/safe-browser/open")) => call(null, "POST", "/safe-browser/open", { entry: seb.entry }, headers);

beforeEach(async () => {
  clock = T0;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await addStaff(wiring.identity, acme, "viewer@acme.test", "viewer");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  owner = await signIn(app, "owner@acme.test");
  const exam = (id: string, policy: object = {}) =>
    call(owner, "POST", "/exams", {
      id,
      title: "Java test",
      questions: [{ id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 }],
      policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99, ...policy },
    });
  expect((await exam("java")).statusCode).toBe(201);
  expect((await exam("shared", { proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true, screenShare: true } })).statusCode).toBe(201);
  await call(owner, "PUT", "/exams/java/window", { opensAt: new Date(T0 - HOUR).toISOString(), closesAt: new Date(T0 + 3 * HOUR).toISOString() });
  await call(owner, "POST", "/exams/java/invitations/import", { csv: "ref,name\nCS001,Ananya", dryRun: false });
  invitation = (await call(owner, "GET", "/exams/java/invitations")).json().invitations[0].id;
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("the setting", () => {
  it("is off until someone who writes exams turns it on, and not for one it cannot work with", async () => {
    expect((await call(owner, "GET", "/exams/java/safe-browser")).json()).toEqual({ required: false, problem: null });
    expect((await require("java", true, await signIn(app, "viewer@acme.test"))).statusCode).toBe(403);
    expect((await require("java", true, await signIn(app, "owner@beta.test"))).statusCode).toBe(404);
    expect((await call(owner, "GET", "/exams/shared/safe-browser")).json().problem).toMatch(/does not let the screen be shared/);
    expect((await require("shared")).statusCode).toBe(409);
    expect((await require("java")).json()).toEqual({ required: true, problem: null });
    expect((await asOwner(`SELECT detail FROM audit_log WHERE action = 'exam.safe_browser_set'`)).length).toBe(1);
  });

  it("is not turned on under someone sitting the test; and off, it asks nothing", async () => {
    const { token } = (await call(null, "POST", "/invitations/redeem", { code: code() })).json();
    expect((await call(token, "GET", "/attempts/me")).statusCode).toBe(200);
    expect((await require("java")).json().message).toMatch(/sitting this test now/);
    expect((await call(null, "POST", "/invitations/safe-browser", { code: code() })).statusCode).toBe(409);
  });
});

describe("a test that opens only in Safe Exam Browser", () => {
  beforeEach(async () => void (await require("java")));

  it("does not open anywhere else, and says so before anything begins", async () => {
    expect((await call(null, "POST", "/invitations/briefing", { code: code() })).json()).toMatchObject({ started: false, safeBrowser: true });
    const refused = await call(null, "POST", "/invitations/redeem", { code: code() });
    expect([refused.statusCode, refused.json().error]).toEqual([403, "safe_browser_required"]);
    expect((await call(null, "POST", "/invitations/safe-browser", { code: "not.a.code" })).statusCode).toBe(404);
    expect((await asOwner(`SELECT attempt_id FROM invitations`))[0]!["attempt_id"]).toBeNull();
  });

  for (const how of ["header", "page"] as const) {
    it(`opens there, and every request after is checked: by ${how === "header" ? "SEB's header" : "what SEB tells the page"}`, async () => {
      const seb = await wayIn();
      const proof = (path: string) => (how === "header" ? seb.header(path) : seb.page());
      expect(seb.start).toMatch(/^https:\/\/exam\.test\/seb\?entry=/);
      const brief = await call(null, "POST", "/safe-browser/briefing", { entry: seb.entry }, proof("/safe-browser/briefing"));
      expect(brief.json().briefing).toMatchObject({ title: "Java test", started: false });
      const opened = await openIn(seb, proof("/safe-browser/open"));
      expect(opened.statusCode, opened.payload).toBe(200);
      const { token } = opened.json() as { token: string };

      expect((await call(token, "GET", "/attempts/me", undefined, proof("/attempts/me"))).statusCode).toBe(200);
      expect((await call(token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" }, proof("/attempts/me/answers"))).statusCode).toBe(202);
      // The same attempt from another browser: missing, wrong, or of another address.
      const wrong = [{}, { "x-safeexambrowser-configkeyhash": "0".repeat(64) }, seb.header("/attempts/me/answers"), { ...seb.page(), "x-parikshaa-seb-page": `${PUBLIC_URL}/other` }, { ...seb.page(), "x-parikshaa-seb-hash": "nonsense" }];
      for (const headers of wrong) {
        const r = await call(token, "GET", "/attempts/me", undefined, headers as Record<string, string>);
        expect([r.statusCode, r.json().error], JSON.stringify(headers)).toEqual([403, "safe_browser_required"]);
      }

      // Handed in, it may be read from anywhere.
      expect((await call(token, "POST", "/attempts/me/submit", undefined, proof("/attempts/me/submit"))).statusCode).toBe(200);
      expect((await call(token, "GET", "/attempts/me")).json().state).toBe("submitted");
      expect((await call(null, "POST", "/invitations/redeem", { code: code() })).statusCode).toBe(200);
    });
  }

  it("opens once by a way in, within a quarter of an hour, and by its own settings alone", async () => {
    const seb = await wayIn();
    const other = await wayIn();
    expect(other.key).not.toBe(seb.key);
    for (const headers of [{}, other.header("/safe-browser/open"), other.page()]) expect((await openIn(seb, headers as never)).json().error).toBe("safe_browser_required");
    expect((await openIn(seb)).statusCode).toBe(200);
    expect((await openIn(seb)).json().error).toBe("entry_gone");
    clock += 15 * MINUTE;
    expect((await openIn(other)).json().error).toBe("entry_gone");
    expect((await call(null, "GET", `/safe-browser/config?entry=${encodeURIComponent(other.entry)}`)).statusCode).toBe(404);
    expect((await call(null, "GET", `/safe-browser/config?entry=${encodeURIComponent(`${seb.entry}x`)}`)).statusCode).toBe(404);
  });

  it("goes on after the program was closed, by a new way in, and the one before stops", async () => {
    const first = await wayIn();
    const one = (await openIn(first)).json();
    const second = await wayIn();
    const two = (await openIn(second)).json();
    expect(two).toMatchObject({ attemptId: one.attemptId, resumed: true });
    expect((await call(two.token, "GET", "/attempts/me", undefined, second.header("/attempts/me"))).statusCode).toBe(200);
    expect((await call(two.token, "GET", "/attempts/me", undefined, first.header("/attempts/me"))).statusCode).toBe(403);
  });

  it("leaves the way in unused when opening asks for something first", async () => {
    await call(owner, "PUT", "/exams/java/window", { opensAt: new Date(T0 + 5 * MINUTE).toISOString(), closesAt: new Date(T0 + 3 * HOUR).toISOString() });
    const seb = await wayIn();
    expect((await openIn(seb)).json().error).toBe("not_open_yet");
    clock += 6 * MINUTE;
    expect((await openIn(seb)).statusCode).toBe(200);
  });

  it("lets an attempt staff began into it, too, from its own page", async () => {
    const made = await call(owner, "POST", "/exams/java/attempts", { candidateId: "walk-in" });
    const { token, attemptId } = made.json();
    expect((await call(token, "GET", "/attempts/me")).statusCode).toBe(403);
    const seb = await load((await call(token, "POST", "/attempts/me/safe-browser")).json());
    expect((await call(null, "POST", "/safe-browser/briefing", { entry: seb.entry }, seb.page())).json()).toEqual({ briefing: null });
    const opened = (await openIn(seb)).json();
    expect(opened.attemptId).toBe(attemptId);
    expect((await call(opened.token, "GET", "/attempts/me", undefined, seb.header("/attempts/me"))).json().exam.title).toBe("Java test");
  });

  it("is turned off for everyone within seconds", async () => {
    const seb = await wayIn();
    const { token } = (await openIn(seb)).json();
    expect((await call(token, "GET", "/attempts/me")).statusCode).toBe(403);
    expect((await require("java", false)).json().required).toBe(false);
    expect((await call(token, "GET", "/attempts/me")).statusCode).toBe(200);
  });
});

describe("a company's test", () => {
  it("opens in Safe Exam Browser from the applicant's own page, signed in there and not again; and its way in goes with the application", async () => {
    await require("java");
    await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = 'acme'`);
    const company = (await asOwner(`SELECT public_id FROM organisations WHERE id = 'acme'`))[0]!["public_id"] as string;
    const made = await call(owner, "POST", "/hire/jobs", { title: "Backend engineer", rounds: [{ kind: "assessment", title: "Online test", config: { examId: "java", daysToComplete: 2 } }, { kind: "offer", title: "Offer", config: {} }] });
    const job = (await call(owner, "POST", `/hire/jobs/${made.json().id}/publish`)).json();
    const applicant = async (email: string, phone: string) => {
      await call(null, "POST", "/candidate/code", { email });
      const digits = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email).at(-1)!.subject)![1]!;
      const token = (await call(null, "POST", "/candidate/verify", { email, code: digits, keep: true })).json().token as string;
      await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
      const docx = zipSync({
        "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
        "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Java ${email}</w:t></w:r></w:p></w:body></w:document>`),
      });
      await call(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
      const page = (await call(null, "GET", `/hire/public/jobs/${company}/${job.publicCode}`)).json();
      const applied = await call(token, "POST", "/candidate/applications", { company, code: job.publicCode, noticeHash: page.notice.hash, adult: true });
      return { token, id: applied.json().id as string };
    };
    const asha = await applicant("asha@example.com", "9800000001");
    const bala = await applicant("bala@example.com", "9800000002");
    expect((await call(asha.token, "POST", `/candidate/applications/${asha.id}/test/safe-browser`)).json().problems).toEqual(["no_test"]);
    expect((await call(owner, "POST", `/hire/jobs/${job.id}/applications/send-test`, { ids: [asha.id] })).statusCode).toBe(200);

    expect((await call(asha.token, "GET", `/candidate/applications/${asha.id}/test`)).json().safeBrowser).toBe(true);
    expect((await call(asha.token, "POST", `/candidate/applications/${asha.id}/test`, {})).json().error).toBe("safe_browser_required");
    expect((await call(bala.token, "POST", `/candidate/applications/${asha.id}/test/safe-browser`)).statusCode).toBe(404);
    expect((await call(null, "POST", `/candidate/applications/${asha.id}/test/safe-browser`)).statusCode).toBe(401);

    const seb = await load((await call(asha.token, "POST", `/candidate/applications/${asha.id}/test/safe-browser`)).json());
    // Hire's own checks again as it opens: here, the company's account.
    await asOwner(`UPDATE organisations SET suspended_at = now(), suspended_reason = 'test' WHERE id = 'acme'`);
    expect((await openIn(seb, seb.page() as never)).statusCode).toBe(409);
    await asOwner(`UPDATE organisations SET suspended_at = NULL, suspended_reason = NULL WHERE id = 'acme'`);
    const opened = await openIn(seb, seb.page() as never);
    expect(opened.statusCode, opened.payload).toBe(200);
    expect((await call(opened.json().token, "GET", "/attempts/me", undefined, seb.page())).statusCode).toBe(200);

    await wiring.hirePrivacy.eraseApplication("acme" as never, asha.id, "operator");
    expect(await asOwner(`SELECT id FROM safe_browser_entries`)).toEqual([]);
  });
});
