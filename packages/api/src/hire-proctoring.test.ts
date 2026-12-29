import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { OutboxStore, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import { TEST_LEVELS, TEST_LEVEL_POLICIES, type ProctoringPolicy } from "@parikshaa/core";
import type { EmailMessage } from "./delivery.js";
import { DeliveryWorker } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { testLines } from "./hire-proctoring.js";
import { addOrganisation, addStaff, bearer, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A company's test watched as a contest is, and what its questions say of AI (docs/HIRE-V2.md §10 M3, M4; tracker row 194; docs/hire/lanes/L5.md). */

const T0 = Date.parse("2026-10-12T06:00:00Z");
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const LAPTOP = "laptop-device-1";

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let model: ReturnType<typeof fakeModel>;
let shown: unknown[];
let clock: number;
let company: string;
let owner: string;

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(payload === undefined ? {} : { payload }) });
/** A request of the test's own page, from the device that opened it. */
const page = (token: string, method: Method, url: string, payload?: object, device = LAPTOP) => call(token, method, url, payload, { "x-parikshaa-device": device });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};
const settle = async () => {
  const worker = new DeliveryWorker({ outbox: new OutboxStore(sql), handlers: { webhook: wiring.handlers.webhook }, now: () => Date.now() + HOUR } as unknown as ConstructorParameters<typeof DeliveryWorker>[0]);
  while ((await worker.tick()) > 0);
};
const jpeg = (fill: number) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(400, fill)]).toString("base64");

const rounds = (config: object) => [
  { kind: "assessment", title: "Online test", config: { examId: "java", ...config } },
  { kind: "offer", title: "Offer", config: {} },
];
async function job(config: object) {
  const made = await call(owner, "POST", "/hire/jobs", { title: "Backend engineer", rounds: rounds(config) });
  expect(made.statusCode, made.payload).toBe(201);
  return (await call(owner, "POST", `/hire/jobs/${made.json().id}/publish`)).json() as { id: string; publicCode: string; rounds: { id: string }[] };
}
async function candidate(email: string): Promise<string> {
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await call(null, "POST", "/candidate/verify", { email, code, keep: true })).json().token as string;
  const phone = `98${[...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100_000_000, 7).toString().padStart(8, "0")}`;
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Go and SQL ${email}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await call(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  return token;
}
/** Apply to a job with this round, and be sent its test. */
async function invited(config: object, email = "asha@example.com", over: object = {}) {
  const j = await job(config);
  const token = await candidate(email);
  const shown = (await call(null, "GET", `/hire/public/jobs/${company}/${j.publicCode}`)).json();
  const made = await call(token, "POST", "/candidate/applications", { company, code: j.publicCode, noticeHash: shown.notice.hash, adult: true, ...over });
  expect(made.statusCode, made.payload).toBe(201);
  const id = made.json().id as string;
  const out = await call(owner, "POST", `/hire/jobs/${j.id}/applications/send-test`, { ids: [id] });
  expect(out.json(), out.payload).toMatchObject({ done: [id] });
  return { job: j, token, id, door: `/candidate/applications/${id}/test`, steps: shown.steps };
}
const briefing = async (token: string, door: string) => (await call(token, "GET", door)).json();
/** Read what is asked, agree to it, and open the test. */
async function open(who: { token: string; door: string }, deviceId = LAPTOP) {
  const { notice } = await briefing(who.token, who.door);
  const opened = await call(who.token, "POST", who.door, { camera: true, deviceId, ...(notice === null ? {} : { consent: { noticeVersion: notice.version, noticeHash: notice.hash } }) });
  expect(opened.statusCode, opened.payload).toBe(200);
  return opened.json() as { token: string; attemptId: string };
}
const beat = (token: string, over: object = {}) =>
  page(token, "POST", "/attempts/me/contest/beat", { deviceId: LAPTOP, visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0, ...over });
const events = (token: string, list: unknown[]) => page(token, "POST", "/attempts/me/proctor-events", { events: list });
const signs = async (id: string) => {
  await settle();
  return (await call(owner, "POST", `/hire/applications/${id}/integrity/refresh`)).json() as { level: string; reasons: { code: string; severity: string; source: string }[]; coverage: Record<string, string> };
};

beforeEach(async () => {
  clock = T0;
  model = fakeModel();
  shown = [];
  const { parse } = model.client.messages;
  model.client.messages.parse = ((params: unknown) => (shown.push(params), (parse as (p: unknown) => unknown).call(model.client.messages, params))) as typeof parse;
  sent = [];
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: model.client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  owner = await signIn(app, "owner@acme.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  const exam = await call(owner, "POST", "/exams", {
    id: "java",
    title: "Java test",
    questions: [
      { id: "q1", kind: "mcq", stem: "2 + 2?", maxScore: 1, rubric: [], options: ["3", "4"], correctIndex: 1 },
      { id: "q2", kind: "mcq", stem: "3 + 3?", maxScore: 1, rubric: [], options: ["6", "5"], correctIndex: 0, aiRule: "off" },
      { id: "q3", kind: "code", stem: "Say hello", maxScore: 5, rubric: [{ id: "r", description: "Works", weight: 1 }], language: "python", aiRule: "allowed" },
      { id: "q4", kind: "code", stem: "Say bye", maxScore: 5, rubric: [{ id: "r", description: "Works", weight: 1 }], language: "python", aiAssist: true },
    ],
    policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99 },
  });
  expect(exam.statusCode, exam.payload).toBe(201);
});
afterEach(async () => {
  await app.close();
  await db.close();
});

describe("what a level says", () => {
  const NOTHING: ProctoringPolicy = { identity: false, snapshotEverySeconds: null, browserEvents: false };
  const all = (p: ProctoringPolicy) => {
    const { lines, automatic } = testLines(p, false);
    return [...lines, ...automatic];
  };

  /** Each setting alone (with what it needs), and what it adds must be said. A setting added to a level later fails here until it has a line. */
  const SETTINGS: Readonly<Record<string, readonly [ProctoringPolicy, ProctoringPolicy]>> = {
    identity: [NOTHING, { ...NOTHING, identity: true }],
    snapshotEverySeconds: [NOTHING, { ...NOTHING, snapshotEverySeconds: 60 }],
    browserEvents: [NOTHING, { ...NOTHING, browserEvents: true }],
    screenShare: [NOTHING, { ...NOTHING, screenShare: true }],
    audio: [NOTHING, { ...NOTHING, audio: true }],
    "fullscreen.enforce": [NOTHING, { ...NOTHING, fullscreen: { enforce: true, autoSubmitAfter: null } }],
    "fullscreen.autoSubmitAfter": [{ ...NOTHING, fullscreen: { enforce: true, autoSubmitAfter: null } }, { ...NOTHING, fullscreen: { enforce: true, autoSubmitAfter: 5 } }],
    clipboard: [NOTHING, { ...NOTHING, clipboard: "block_outside" }],
    blockKeys: [NOTHING, { ...NOTHING, blockKeys: true }],
    devtools: [NOTHING, { ...NOTHING, devtools: true }],
    faceCheck: [NOTHING, { ...NOTHING, faceCheck: true }],
    screenSnapshotEverySeconds: [{ ...NOTHING, screenShare: true }, { ...NOTHING, screenShare: true, screenSnapshotEverySeconds: 120 }],
    singleScreen: [{ ...NOTHING, screenShare: true }, { ...NOTHING, screenShare: true, singleScreen: "require" }],
    singleDevice: [NOTHING, { ...NOTHING, singleDevice: true }],
    thirdEye: [NOTHING, { ...NOTHING, thirdEye: { everySeconds: 30 } }],
  };

  it.each(Object.entries(SETTINGS))("says what %s does, in English and Hindi", (_, [without, with_]) => {
    const before = new Set(all(without).map((l) => l.en));
    const added = all(with_).filter((l) => !before.has(l.en));
    expect(added.length).toBeGreaterThan(0);
    for (const l of added) expect(l.hi).toMatch(/[\u0900-\u097f]{3}/);
  });

  it("has a line for every setting any level uses", () => {
    for (const level of TEST_LEVELS) {
      for (const [field, value] of Object.entries(TEST_LEVEL_POLICIES[level])) {
        if (value === null || value === false) continue;
        const known = Object.keys(SETTINGS).some((s) => s === field || s.startsWith(`${field}.`));
        expect(known, `${level}: ${field}`).toBe(true);
      }
    }
  });

  it("says whether an AI sees the photos, either way, and never that it sees the screen or the phone", () => {
    const [yes, no] = [true, false].map((ai) => testLines(TEST_LEVEL_POLICIES.maximum, ai).lines.map((l) => l.en).join("\n"));
    expect(yes).toContain("An AI model (Claude");
    expect(yes).toContain("Pictures of your screen and from your phone are never sent to it");
    expect(no).toContain("None is sent to an AI");
    expect(no).not.toContain("Claude");
  });
});

describe("a round's level", () => {
  it("is one of three, or none", async () => {
    const bad = await call(owner, "POST", "/hire/jobs", { title: "Backend engineer", rounds: rounds({ proctoring: "extreme" }) });
    expect(bad.statusCode).toBe(422);
    expect(bad.payload).toContain("proctoring is secure, strict or maximum");
  });

  it("leaves a round that names none as it was: no notice of its own, no device, no rule kept", async () => {
    const who = await invited({});
    expect(who.steps[0]).toMatchObject({ kind: "assessment", level: null });
    const brief = await briefing(who.token, who.door);
    expect(brief).toMatchObject({ proctored: false, proctoring: null, notice: null });
    expect(brief).not.toHaveProperty("level");
    const opened = await call(who.token, "POST", who.door, {});
    expect(opened.statusCode, opened.payload).toBe(200);
    const { token } = opened.json();
    // From any device, as an exam always was.
    expect((await call(token, "GET", "/attempts/me")).json().exam).toMatchObject({ proctoring: null });
    expect((await page(token, "GET", "/attempts/me", undefined, "another-device")).statusCode).toBe(200);
    expect(await asOwner(`SELECT * FROM hire_attempt_rules`)).toEqual([]);
    expect(await asOwner(`SELECT * FROM contest_devices`)).toEqual([]);
    expect((await beat(token)).json().error).toBe("not_a_contest");
  });

  it("is told in full before anything starts, and nothing starts without agreeing to those very words", async () => {
    const who = await invited({ proctoring: "maximum", aiRule: "off" });
    expect(who.steps[0]).toMatchObject({ level: "maximum", aiRule: "off" });
    expect((await call(who.token, "GET", `/candidate/applications/${who.id}`)).json().test).toMatchObject({ level: "maximum", started: false });
    const brief = await briefing(who.token, who.door);
    expect(brief).toMatchObject({ started: false, level: "maximum", aiRule: "off", setupMinutes: 5, proctored: true });
    // Every setting of the level, not only those an exam may have.
    expect(brief.proctoring).toEqual(JSON.parse(JSON.stringify(TEST_LEVEL_POLICIES.maximum)));
    // The company has set no privacy notice of its own: Parikshaa's officer answers for it, as on the job's page.
    expect(brief.notice).toMatchObject({ controllerName: "Acme Fintech", retentionDays: 180 });
    expect(brief.notice.test.lines.length).toBe(brief.notice.test.hi.lines.length);
    expect(brief.notice.test.automatic).toHaveLength(2);

    const begin = (payload: object) => call(who.token, "POST", who.door, payload);
    const agreed = { noticeVersion: brief.notice.version, noticeHash: brief.notice.hash };
    expect((await begin({ camera: true })).json().problems).toEqual(["device_needed"]);
    for (const consent of [undefined, { noticeVersion: agreed.noticeVersion }, { ...agreed, noticeHash: "0".repeat(64) }]) {
      const no = await begin({ camera: true, deviceId: LAPTOP, ...(consent === undefined ? {} : { consent }) });
      expect(no.statusCode, no.payload).toBe(428);
      expect(no.json()).toMatchObject({ error: "consent_required", notice: { hash: agreed.noticeHash, test: { lines: brief.notice.test.lines } } });
    }
    const noCamera = await begin({ deviceId: LAPTOP, consent: agreed });
    expect(noCamera.json()).toMatchObject({ error: "camera_required", proctoring: { thirdEye: { everySeconds: 30 } } });
    expect(await asOwner(`SELECT id FROM attempts`)).toEqual([]);
    expect(await asOwner(`SELECT * FROM contest_devices`)).toEqual([]);

    const { token, attemptId } = await open(who);
    const state = (await page(token, "GET", "/attempts/me")).json();
    expect(state.exam).toMatchObject({ level: "maximum", proctoring: { thirdEye: { everySeconds: 30 }, singleScreen: "require", faceCheck: true } });
    // The five minutes for the phone are on the clock, and in the record with their reason.
    expect(state.expiresAt - state.startedAt).toBe(HOUR + 5 * MINUTE);
    const mine = await call(owner, "GET", `/attempts/${attemptId}/proctoring`);
    expect(mine.json().policy).toMatchObject({ faceCheck: true, clipboard: "block_outside" });
    const [consented] = await asOwner(`SELECT event FROM exam_ledger WHERE attempt_id = $1 AND event ->> 'type' = 'consent_given'`, [attemptId]);
    expect(consented!["event"]).toMatchObject({ noticeHash: agreed.noticeHash });
    // The exam is as it was written, for whoever else is sent it.
    expect((await call(owner, "GET", "/exams/java")).json().policy).not.toHaveProperty("proctoring");
  });

  it("stays what it was when the test was sent, and when it began, whatever the job says later", async () => {
    const who = await invited({ proctoring: "strict" });
    const saved = (await call(owner, "GET", `/hire/jobs/${who.job.id}`)).json();
    const again = rounds({ proctoring: "maximum" }).map((r, n) => ({ ...r, id: saved.rounds[n].id }));
    expect((await call(owner, "PUT", `/hire/jobs/${who.job.id}`, { title: "Backend engineer", rounds: again })).statusCode).toBe(200);
    expect((await briefing(who.token, who.door)).level).toBe("strict");
    const { token, attemptId } = await open(who);
    await asOwner(`UPDATE invitations SET source = source || '{"level": "secure"}'`);
    expect((await page(token, "GET", "/attempts/me")).json().exam.level).toBe("strict");
    expect((await call(who.token, "POST", who.door, { deviceId: LAPTOP })).json()).toMatchObject({ attemptId, resumed: true });
  });

  it("can be the secure one, watched as an exam's secure mode is, on any device", async () => {
    const who = await invited({ proctoring: "secure" });
    const brief = await briefing(who.token, who.door);
    expect(brief.notice.test.automatic).toEqual([]);
    const opened = await call(who.token, "POST", who.door, { camera: true, consent: { noticeVersion: brief.notice.version, noticeHash: brief.notice.hash } });
    expect(opened.statusCode, opened.payload).toBe(200);
    const { token } = opened.json();
    expect((await call(token, "POST", "/attempts/me/proctor-events", { events: ["tab_hidden", "second_screen", "voice"] })).statusCode).toBe(202);
    // It asks for none of the stricter levels' records, so a page may not send them.
    expect((await call(token, "POST", "/attempts/me/proctor-events", { events: ["no_face"] })).statusCode).toBeGreaterThanOrEqual(400);
    expect((await call(token, "POST", "/attempts/me/screen-snapshots", { image: jpeg(3), trigger: "interval" })).statusCode).toBeGreaterThanOrEqual(400);
  });

  it("is not sent without anyone to answer for the photos", async () => {
    await app.close();
    wiring = await wire(sql, { client: model.client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
    app = wiring.app;
    const who = await invited({});
    await app.close();
    wiring = await wire(sql, { client: model.client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, hireGrievance: null });
    app = wiring.app;
    const saved = (await call(owner, "GET", `/hire/jobs/${who.job.id}`)).json();
    await call(owner, "PUT", `/hire/jobs/${who.job.id}`, { title: "Backend engineer", rounds: rounds({ proctoring: "strict" }).map((r, n) => ({ ...r, id: saved.rounds[n].id })) });
    await asOwner(`UPDATE hire_round_results SET status = 'pending', invitation_id = NULL`);
    const no = await call(owner, "POST", `/hire/jobs/${who.job.id}/applications/send-test`, { ids: [who.id] });
    expect(no.statusCode, no.payload).toBe(503);
    expect(no.json().problems).toEqual(["privacy_notice_missing"]);
  });
});

describe("a strict test while it runs", () => {
  it("runs on one device: another is refused, or takes over on the record", async () => {
    const who = await invited({ proctoring: "strict" });
    const { token } = await open(who);
    expect((await page(token, "GET", "/attempts/me")).statusCode).toBe(200);
    expect((await call(token, "GET", "/attempts/me")).json()).toMatchObject({ error: "session_superseded", message: "This test runs on one device at a time: this tab has no device id" });
    expect((await page(token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" }, "a-copied-token")).statusCode).toBe(409);
    clock += 10_000;
    const other = await call(who.token, "POST", who.door, { deviceId: "second-laptop" });
    expect(other.statusCode).toBe(409);
    expect(other.json()).toMatchObject({ error: "device_in_use", sameNetwork: true, since: expect.any(String) });
    expect(other.json()).not.toHaveProperty("token");
    const took = await call(who.token, "POST", who.door, { deviceId: "second-laptop", takeover: true });
    expect(took.statusCode, took.payload).toBe(200);
    expect((await page(token, "GET", "/attempts/me")).json().error).toBe("session_superseded");
    expect((await page(took.json().token, "GET", "/attempts/me", undefined, "second-laptop")).statusCode).toBe(200);
    expect((await signs(who.id)).reasons.map((r) => r.code)).toContain("two_devices");
  });

  it("takes the page's events, photos and pictures of the screen, and its beat; and makes signs of them, never more than a warning", async () => {
    const who = await invited({ proctoring: "strict" });
    const { token, attemptId } = await open(who);
    expect((await beat(token)).json()).toMatchObject({ state: "in_progress", paused: false, warnings: [], endsAt: new Date(T0 + HOUR).toISOString() });
    expect((await page(token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) })).statusCode).toBe(201);
    expect((await page(token, "POST", "/attempts/me/screen-snapshots", { image: jpeg(3), trigger: "event:blur" })).statusCode).toBe(204);
    for (const fill of [4, 4, 4]) expect((await page(token, "POST", "/attempts/me/snapshots", { image: jpeg(fill), trigger: "event:many_faces" })).statusCode).toBe(202);
    const seen = await events(token, [
      { kind: "many_faces", detail: { count: 2 } },
      ...Array.from({ length: 4 }, () => ({ kind: "fullscreen_exit", detail: { expected: true } })),
      ...Array.from({ length: 3 }, () => ({ kind: "paste_blocked", detail: { chars: 900 } })),
    ]);
    expect(seen.statusCode, seen.payload).toBe(202);
    // Only the server says these.
    expect((await events(token, ["device_cloned"])).json().error).toBe("server_only");
    expect((await page(token, "POST", "/attempts/me/submit")).statusCode).toBe(200);
    await settle();
    const { reasons, coverage } = await signs(who.id);
    // The page's own exits from full screen are none of the candidate's.
    expect(reasons.map((r) => r.code).sort()).toEqual(["frozen_camera", "many_faces", "paste_refused"]);
    expect(reasons.every((r) => r.severity === "warn")).toBe(true);
    expect(coverage).toMatchObject({ camera: "flagged", browser: "flagged" });
    expect(coverage).not.toHaveProperty("phone");
    // On one line of time: the photos of each, and only what made a sign.
    const { timeline } = (await call(owner, "GET", `/hire/applications/${who.id}/integrity/timeline`)).json();
    expect(timeline).toMatchObject({ attemptId, startedAt: new Date(T0).toISOString(), more: 0 });
    expect([timeline.photos.camera.length, timeline.photos.screen.length, timeline.photos.phone.length]).toEqual([3, 1, 0]);
    const seenBy = Object.fromEntries(timeline.moments.map((m: { code: string; seenBy: string }) => [m.code, m.seenBy]));
    expect(seenBy).toEqual({ frozen_camera: "camera", many_faces: "camera", paste_refused: "page" });
    const photo = await call(owner, "GET", `/attempts/${attemptId}/proctoring/photos/${timeline.photos.screen[0].id}`);
    expect(photo.rawPayload.toString("base64")).toBe(jpeg(3));
    expect((await asOwner(`SELECT kind, trigger FROM proctor_media WHERE attempt_id = $1 AND kind = 'screen'`, [attemptId]))).toEqual([{ kind: "screen", trigger: "event:blur" }]);
  });

  it("is watched by the server for what a page does not say, and not after its time is up", async () => {
    const who = await invited({ proctoring: "strict" });
    const { token, attemptId } = await open(who);
    await beat(token);
    const kinds = async () => (await asOwner(`SELECT kind FROM proctor_events WHERE attempt_id = $1 AND source = 'server' ORDER BY kind`, [attemptId])).map((r) => r["kind"]);
    clock += 30_000;
    await wiring.contests.sweep!.tick();
    expect(await kinds()).toEqual([]);
    clock += 10 * MINUTE;
    await wiring.contests.sweep!.tick();
    await wiring.contests.sweep!.tick();
    expect(await kinds()).toEqual(["camera_off", "face_check_unavailable", "offline", "screen_missing"]);
    expect((await beat(token)).statusCode).toBe(200);
    expect(await kinds()).toContain("online");
    clock += 2 * HOUR;
    const before = (await kinds()).length;
    await wiring.contests.sweep!.tick();
    expect((await kinds()).length).toBe(before);
    expect((await asOwner(`SELECT event ->> 'type' AS type FROM exam_ledger WHERE attempt_id = $1 ORDER BY seq DESC LIMIT 1`, [attemptId]))[0]!["type"]).toBe("attempt_submitted");
  });

  it("links a phone as a contest does, and says when it is missing", async () => {
    const who = await invited({ proctoring: "maximum" });
    const { token } = await open(who);
    const link = (await page(token, "POST", "/attempts/me/eye-link")).json();
    expect(link.url).toContain("/eye/");
    const claimed = await call(null, "POST", `/eye/${link.code}/claim`, { deviceId: "phone-device-1" }, { "user-agent": "Mozilla/5.0 (Linux; Android 14) Chrome/129 Mobile" });
    expect(claimed.json()).toMatchObject({ everySeconds: 30, title: "Java test", test: true });
    const eye = claimed.json().eyeToken as string;
    expect((await call(eye, "POST", "/eye/me/photos", { image: jpeg(7), kind: "room" })).json().error).toBe("eye_pending");
    expect((await page(token, "POST", "/attempts/me/eye/confirm", { yes: true })).json()).toMatchObject({ state: "paired", required: true });
    expect((await call(eye, "POST", "/eye/me/photos", { image: jpeg(7), kind: "room" })).statusCode).toBeLessThan(300);
    expect((await beat(token, { eye: "paired" })).json().eye).toMatchObject({ state: "paired", phoneLabel: "Chrome on Android" });
    for (let n = 0; n < 2; n++) {
      clock += 5 * MINUTE;
      await wiring.contests.sweep!.tick();
      expect((await page(token, "GET", "/attempts/me/eye")).json().state).toBe("lost");
      expect((await call(eye, "POST", "/eye/me/photos", { image: jpeg(8 + n), kind: "phone" })).statusCode).toBeLessThan(300);
      expect((await page(token, "GET", "/attempts/me/eye")).json().state).toBe("paired");
    }
    await call(eye, "POST", "/eye/me/events", { kinds: ["phone_backgrounded", "phone_backgrounded"] });
    const { reasons, coverage } = await signs(who.id);
    expect(reasons.map((r) => r.code)).toEqual(expect.arrayContaining(["phone_lost", "phone_used"]));
    // The phone showing something else is not the laptop's tab being left.
    expect(reasons.map((r) => r.code)).not.toContain("left_tab");
    expect(coverage["phone"]).toBe("flagged");
  });

  it("says so when the phone was never linked", async () => {
    const who = await invited({ proctoring: "maximum" });
    await open(who);
    const { reasons, coverage } = await signs(who.id);
    expect(reasons.map((r) => [r.code, r.severity])).toContainEqual(["no_phone_camera", "warn"]);
    expect(coverage["phone"]).toBe("not_run");
  });

  it("is handed in at the fifth exit from full screen, and the round hears of it", async () => {
    const who = await invited({ proctoring: "maximum" });
    const { token } = await open(who);
    await page(token, "POST", "/attempts/me/answers", { questionId: "q1", answer: "1" });
    for (let n = 1; n <= 4; n++) await events(token, [{ kind: "fullscreen_exit", detail: { n } }]);
    expect((await page(token, "GET", "/attempts/me")).json().state).toBe("in_progress");
    await events(token, [{ kind: "fullscreen_exit", detail: { n: 5 } }]);
    expect((await page(token, "GET", "/attempts/me")).json().state).toBe("submitted");
    await settle();
    expect((await call(owner, "GET", `/hire/applications/${who.id}`)).json().results[0]).toMatchObject({ status: "done" });
    expect((await signs(who.id)).reasons.map((r) => r.code)).toEqual(expect.arrayContaining(["left_full_screen", "handed_in_by_rule"]));
  });

  it("shows on the exam's live view as it is watched, beside someone the exam alone watches", async () => {
    const strict = await invited({ proctoring: "strict" });
    const watched = await open(strict);
    const plain = await invited({}, "ravi@example.com");
    const unwatched = await open(plain);
    await page(watched.token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
    clock += 5 * 60_000;
    const live = (await call(owner, "GET", `/exams/java/live`)).json();
    const row = (attemptId: string) => live.rows.find((r: { attemptId: string }) => r.attemptId === attemptId);
    expect(row(watched.attemptId)).toMatchObject({ proctoring: { identity: "pending" }, flags: { cameraOff: true } });
    expect(row(unwatched.attemptId)).toMatchObject({ proctoring: null, flags: { cameraOff: false } });
    expect(live.counts).toMatchObject({ cameraOff: 1 });
  });

  it("goes with the application: its devices, its phone, its photos", async () => {
    const who = await invited({ proctoring: "maximum" });
    const { token, attemptId } = await open(who);
    await page(token, "POST", "/attempts/me/eye-link");
    await page(token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
    await page(token, "POST", "/attempts/me/submit");
    await settle();
    expect(await wiring.privacy.eraseForHire("acme" as never, attemptId as never)).toBe("erased");
    for (const table of ["contest_devices", "contest_eye_links", "proctor_media", "proctor_events"]) {
      expect(await asOwner(`SELECT 1 FROM ${table} WHERE attempt_id = $1`, [attemptId]), table).toEqual([]);
    }
  });
});

describe("a strict test's photos and the AI", () => {
  const sit = async (who: { token: string; door: string }) => {
    const attempt = await open(who);
    await page(attempt.token, "POST", "/attempts/me/identity", { selfie: jpeg(1), id: jpeg(2) });
    await page(attempt.token, "POST", "/attempts/me/snapshots", { image: jpeg(3) });
    await page(attempt.token, "POST", "/attempts/me/screen-snapshots", { image: jpeg(66), trigger: "interval" });
    await page(attempt.token, "POST", "/attempts/me/submit");
    await settle();
    return attempt;
  };
  /** Everything the model has been shown. */
  const images = () => JSON.stringify(shown);

  it("go to it only under a notice that said so, and never the screen's", async () => {
    const who = await invited({ proctoring: "strict" });
    expect((await briefing(who.token, who.door)).notice.test.lines.join("\n")).toContain("An AI model (Claude");
    const { attemptId } = await sit(who);
    await wiring.hireChecks.tick();
    expect(await asOwner(`SELECT attempt_id FROM identity_checks`)).toEqual([{ attempt_id: attemptId }]);
    expect(images()).toContain(jpeg(3));
    expect(images()).not.toContain(jpeg(66));
  });

  it("do not for someone who asked for people instead: not by itself, and not when staff press the button", async () => {
    const who = await invited({ proctoring: "strict" }, "ravi@example.com", { aiOptOut: true });
    const lines = (await briefing(who.token, who.door)).notice.test.lines.join("\n");
    expect(lines).toContain("None is sent to an AI");
    const { attemptId } = await sit(who);
    await wiring.hireChecks.tick();
    const pressed = await call(owner, "POST", `/attempts/${attemptId}/identity/compare`);
    expect(pressed.statusCode, pressed.payload).toBe(409);
    expect(pressed.json().error).toBe("photos_not_agreed");
    expect(images()).not.toContain(jpeg(3));
    expect(await asOwner(`SELECT attempt_id FROM identity_checks`)).toEqual([]);
  });
});

describe("whether AI may be used (M3)", () => {
  it("is shown at each question: its own word first, then the round's", async () => {
    const who = await invited({ aiRule: "limited" });
    const { token } = (await call(who.token, "POST", who.door, {})).json();
    const rules = (await call(token, "GET", "/attempts/me")).json().exam.questions.map((q: { id: string; aiRule?: string }) => [q.id, q.aiRule]);
    expect(rules).toEqual([["q1", "limited"], ["q2", "off"], ["q3", "allowed"], ["q4", "limited"]]);
  });

  it("is absent where nobody has said, and cannot contradict the assistant on the page", async () => {
    const who = await invited({});
    const { token } = (await call(who.token, "POST", who.door, {})).json();
    const questions = (await call(token, "GET", "/attempts/me")).json().exam.questions;
    expect(questions[0]).not.toHaveProperty("aiRule");
    expect(questions[1].aiRule).toBe("off");
    const bad = await call(owner, "POST", "/exams", {
      id: "bad",
      title: "Bad",
      questions: [{ id: "a", kind: "code", stem: "Say hello", maxScore: 5, rubric: [{ id: "r", description: "Works", weight: 1 }], language: "python", aiAssist: true, aiRule: "off" }],
      policy: { durationMs: HOUR, allowRevision: true, vivaTriggerRatio: 0.99 },
    });
    expect(bad.statusCode).toBe(422);
    expect(bad.payload).toContain("aiRule");
  });

  it("makes no sign of a long paste where AI is allowed", async () => {
    const who = await invited({});
    const { token } = (await call(who.token, "POST", who.door, {})).json();
    const paste = (q: string) => call(token, "POST", `/attempts/me/code/${q}/timeline`, { ops: [{ t: clock, at: 0, del: 0, ins: "x".repeat(400), paste: true }] });
    expect((await paste("q3")).statusCode).toBe(202);
    await settle();
    expect((await signs(who.id)).reasons.map((r) => r.code)).not.toContain("code_large_paste");
    await paste("q4");
    expect((await signs(who.id)).reasons.map((r) => r.code)).toContain("code_large_paste");
  });
});
