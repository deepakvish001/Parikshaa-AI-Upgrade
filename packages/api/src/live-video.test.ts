import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { strToU8, zipSync } from "fflate";
import { decodeJwt } from "jose";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { DataKeys, MemoryBlobs, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { EmailMessage } from "./delivery.js";
import { fakeModel } from "./fake-model.js";
import { PIECE_BYTES, recordingNotice } from "./live-video.js";
import { FakeLiveVideo } from "./live-video-provider.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, freshDatabase, signIn, wire } from "./testing/harness.js";

/** A live interview's video in our own room (row 106; docs/HIRE-V2.md §10 M5), over HTTP, with a provider in memory. */

const T0 = Date.parse("2026-12-01T06:00:00Z");
const MINUTE = 60_000;
const HOUR = 60 * MINUTE;
const DAY = 24 * HOUR;
/** When the interview is. */
const AT = T0 + DAY;

let db: PGlite;
let sql: SqlExecutor;
let app: FastifyInstance;
let wiring: Awaited<ReturnType<typeof wire>>;
let sent: EmailMessage[];
let clock: number;
let company: string;
let provider: FakeLiveVideo;
let blobs: MemoryBlobs;
const staff: Record<string, string> = {};
const ids: Record<string, string> = {};

type Method = "GET" | "POST" | "PUT" | "DELETE";
const call = (token: string | null, method: Method, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(payload === undefined ? {} : { payload }) });
const asOwner = async (statement: string, params: unknown[] = []) => {
  await db.exec("RESET ROLE");
  const rows = await sql.query<Record<string, unknown>>(statement, params);
  await db.exec("SET ROLE parikshaa_app");
  return rows;
};

async function candidate(email: string): Promise<string> {
  const phone = `98${[...email].reduce((n, c) => (n * 31 + c.charCodeAt(0)) % 100_000_000, 7).toString().padStart(8, "0")}`;
  await call(null, "POST", "/candidate/code", { email });
  const code = /^(\d{6}) is/.exec(sent.filter((m) => m.to === email && /^\d{6} is/.test(m.subject)).at(-1)!.subject)![1]!;
  const token = (await call(null, "POST", "/candidate/verify", { email, code, keep: true })).json().token as string;
  await call(token, "PUT", "/candidate/profile", { name: "Asha Rao", phone, details: {} });
  const docx = zipSync({
    "[Content_Types].xml": strToU8('<Types><Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/></Types>'),
    "word/document.xml": strToU8(`<w:document><w:body><w:p><w:r><w:t>Asha Rao. Built a ledger in Go. ${email.split("@")[0]}</w:t></w:r></w:p></w:body></w:document>`),
  });
  await call(token, "PUT", "/candidate/resume", { name: "cv.docx", file: Buffer.from(docx).toString("base64") });
  return token;
}

interface Booked {
  readonly jobId: string;
  readonly id: string;
  readonly interviewId: string;
  readonly token: string;
}

/** Someone with an interview booked for {@link AT}, Ravi alone on the panel. */
async function booked(email = "asha@example.com"): Promise<Booked> {
  const made = await call(staff["owner"]!, "POST", "/hire/jobs", {
    title: "Backend engineer",
    description: "Own the payments service.",
    skillsMust: ["Go"],
    managers: [ids["manager"]!],
    rounds: [{ kind: "interview", title: "Tech talk", config: { minutes: 60, criteria: ["Go"], panel: [ids["reviewer"]!] } }, { kind: "offer", title: "Offer", config: {} }],
  });
  expect(made.statusCode, made.payload).toBe(201);
  const jobId = made.json().id as string;
  const code = (await call(staff["owner"]!, "POST", `/hire/jobs/${jobId}/publish`)).json().publicCode as string;
  const token = await candidate(email);
  const page = (await call(null, "GET", `/hire/public/jobs/${company}/${code}`)).json();
  const applied = await call(token, "POST", "/candidate/applications", { company, code, noticeHash: page.notice.hash, adult: true });
  expect(applied.statusCode, applied.payload).toBe(201);
  const id = applied.json().id as string;
  const interview = await call(staff["owner"]!, "POST", `/hire/jobs/${jobId}/applications/${id}/interview`, { scheduledAt: new Date(AT).toISOString(), evenIfBusy: true });
  expect(interview.statusCode, interview.payload).toBe(200);
  return { jobId, id, interviewId: interview.json().interviewId as string, token };
}

const mine = (b: Booked, method: Method, what = "", body?: object) => call(b.token, method, `/candidate/applications/${b.id}/interview/video${what}`, body);
const panel = (b: Booked, method: Method, what = "", body?: object, who = "reviewer") => call(staff[who]!, method, `/hire/interviews/${b.interviewId}/${what}`, body);
const allow = async (b: Booked, keepDays = 10) => {
  const r = await call(staff["owner"]!, "PUT", `/hire/jobs/${b.jobId}/interview-recording`, { record: true, keepDays });
  expect(r.statusCode, r.payload).toBe(200);
};
const say = async (b: Booked, agree: boolean) => mine(b, "POST", "/recording", { agree, noticeHash: (await mine(b, "GET")).json().recording.notice.hash });
/** A recording made, stopped and saved. Returns its id. */
async function recorded(b: Booked): Promise<string> {
  expect((await say(b, true)).statusCode).toBe(200);
  const on = await panel(b, "POST", "recording");
  expect(on.statusCode, on.payload).toBe(200);
  expect((await panel(b, "DELETE", "recording")).statusCode).toBe(200);
  const list = (await call(staff["owner"]!, "GET", `/hire/applications/${b.id}/recordings`)).json().recordings;
  expect(list).toEqual([expect.objectContaining({ status: "ready" })]);
  return list[0].id as string;
}
const play = (path: string, range?: string) => call(null, "GET", path, undefined, range === undefined ? {} : { range });

beforeEach(async () => {
  clock = T0;
  sent = [];
  provider = new FakeLiveVideo();
  blobs = new MemoryBlobs();
  db = await freshDatabase();
  sql = pgliteExecutor(db);
  wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock, liveVideo: provider, blobs });
  app = wiring.app;
  const acme = await addOrganisation(wiring.identity, "acme", "Acme Fintech");
  const beta = await addOrganisation(wiring.identity, "beta", "Beta");
  await addStaff(wiring.identity, acme, "owner@acme.test", "owner");
  ids["reviewer"] = await addStaff(wiring.identity, acme, "reviewer@acme.test", "reviewer", "Ravi Reviewer");
  ids["viewer"] = await addStaff(wiring.identity, acme, "viewer@acme.test", "viewer");
  ids["manager"] = await addStaff(wiring.identity, acme, "manager@acme.test", "hiring_manager");
  await addStaff(wiring.identity, acme, "other@acme.test", "hiring_manager");
  await addStaff(wiring.identity, beta, "owner@beta.test", "owner");
  await db.exec("SET ROLE parikshaa_app");
  for (const who of ["owner", "reviewer", "viewer", "manager", "other"]) staff[who] = await signIn(app, `${who}@acme.test`);
  staff["beta"] = await signIn(app, "owner@beta.test");
  company = (await wiring.identity.getOrganisation(acme))!.publicId;
  await asOwner(`UPDATE organisations SET verified_at = now(), verified_by = 'test' WHERE id = 'acme'`);
});

afterEach(async () => {
  await app.close();
  await db.close();
});

describe("who enters a live interview's room", () => {
  it("lets in the applicant, signed in, and the panel, each with a pass of minutes for that room and themselves", async () => {
    const b = await booked();
    clock = AT - 10 * MINUTE;
    const view = (await mine(b, "GET")).json();
    expect(view).toMatchObject({ provider: "fake", open: true, outside: { since: null }, recording: { on: false, notice: null, answer: null }, phone: { linked: false } });
    expect(view.outside.url).toMatch(/^https:/);
    expect(view.people.map((p: { name: string }) => p.name)).toEqual(["Asha Rao", "Asha Rao's phone", "Ravi Reviewer"]);

    const theirs = (await mine(b, "POST", "/pass")).json();
    const hers = decodeJwt(theirs.pass) as Record<string, any>;
    expect(hers).toMatchObject({ sub: "applicant", video: { roomJoin: true, canPublish: true, canSubscribe: true, canPublishSources: ["camera", "microphone", "screen_share"] } });
    expect(hers["exp"]! * 1000 - clock).toBeLessThanOrEqual(5 * MINUTE);
    // Nobody runs the room, records it or makes rooms from a browser.
    for (const grant of ["roomAdmin", "roomRecord", "roomCreate", "roomList"]) expect(hers["video"][grant]).toBeUndefined();
    // Nothing in it says who they are, or where.
    expect(JSON.stringify(hers)).not.toMatch(/Asha|acme|example\.com/i);

    const his = decodeJwt((await panel(b, "POST", "video/pass")).json().pass) as Record<string, any>;
    expect(his["sub"]).toBe(`panel-${ids["reviewer"]}`);
    expect(his["video"].room).toBe(hers["video"].room);
    expect(provider.rooms).toEqual(new Set([hers["video"].room]));
  });

  it("refuses everyone else: other staff of the company, another company, another applicant, and no one signed in", async () => {
    const b = await booked();
    const other = await booked("bala@example.com");
    clock = AT;
    for (const who of ["owner", "viewer", "manager", "beta"]) {
      for (const [method, what] of [["GET", "video"], ["POST", "video/pass"], ["POST", "recording"], ["DELETE", "recording"]] as const) {
        const r = await panel(b, method, what, undefined, who);
        expect([403, 404, 409], `${who} ${what} ${r.payload}`).toContain(r.statusCode);
      }
    }
    expect((await panel(b, "POST", "video/pass", undefined, "owner")).json().problems).toEqual(["not_on_panel"]);
    expect((await call(other.token, "POST", `/candidate/applications/${b.id}/interview/video/pass`)).statusCode).toBe(404);
    expect((await call(other.token, "GET", `/candidate/applications/${b.id}/recordings`)).statusCode).toBe(404);
    expect((await call(null, "POST", `/candidate/applications/${b.id}/interview/video/pass`)).statusCode).toBe(401);
    expect((await call(staff["reviewer"]!, "POST", `/candidate/applications/${b.id}/interview/video/pass`)).statusCode).toBe(401);
    expect((await call(b.token, "POST", `/hire/interviews/${b.interviewId}/video/pass`)).statusCode).toBe(401);
    expect(provider.rooms.size).toBe(0);
  });

  it("is open around the interview's time only, and over once it is scored", async () => {
    const b = await booked();
    clock = AT - 16 * MINUTE;
    expect((await mine(b, "POST", "/pass")).json().problems).toEqual(["too_early"]);
    // The panel a little before the applicant.
    expect((await panel(b, "POST", "video/pass")).statusCode).toBe(200);
    clock = AT - 31 * MINUTE;
    expect((await panel(b, "POST", "video/pass")).json().problems).toEqual(["too_early"]);
    clock = AT + 3 * HOUR;
    expect((await mine(b, "POST", "/pass")).json().problems).toEqual(["over"]);
    // A pass near the end is no longer than the room's hours.
    clock = AT + 3 * HOUR - MINUTE;
    expect(Date.parse((await panel(b, "POST", "video/pass")).json().expiresAt)).toBe(AT + 3 * HOUR);

    clock = AT + HOUR;
    await mine(b, "POST", "/pass");
    expect(provider.rooms.size).toBe(1);
    expect((await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes" })).statusCode).toBe(200);
    // The call ends for whoever is still in it.
    expect(provider.rooms.size).toBe(0);
    expect((await panel(b, "POST", "video/pass")).json().problems).toEqual(["over"]);
    expect((await mine(b, "POST", "/pass")).statusCode).toBe(409);
  });

  it("goes on at the outside link when the room does not hold, with the code and the notes as they were", async () => {
    const b = await booked();
    clock = AT;
    await call(b.token, "PUT", `/candidate/applications/${b.id}/interview/room/code`, { code: "def f(): pass", language: "python" });
    await call(staff["reviewer"]!, "PUT", `/interviews/${b.interviewId}`, { notes: "Reads first" });
    expect((await mine(b, "POST", "/outside", { outside: true })).json().outside.since).not.toBeNull();
    // The other side is told, and either may bring it back.
    expect((await panel(b, "GET", "video")).json().outside.since).toBe(new Date(AT).toISOString());
    const room = (await call(staff["reviewer"]!, "GET", `/interviews/${b.interviewId}`)).json();
    expect(room).toMatchObject({ code: "def f(): pass", notes: "Reads first", meetingUrl: (await mine(b, "GET")).json().outside.url });
    expect((await panel(b, "POST", "video/outside", { outside: false })).json().outside.since).toBeNull();
    expect((await mine(b, "GET")).json().outside.since).toBeNull();

    provider.down = true;
    const refused = await mine(b, "POST", "/pass");
    expect([refused.statusCode, refused.json().problems]).toEqual([503, ["provider_down"]]);
    expect((await call(b.token, "GET", `/candidate/applications/${b.id}/interview/room`)).json().code).toBe("def f(): pass");
  });

  it("without a provider keeps today's link, and says so", async () => {
    await app.close();
    wiring = await wire(sql, { client: fakeModel().client, mailer: { send: async (m) => void sent.push(m) }, now: () => clock });
    app = wiring.app;
    const b = await booked();
    clock = AT;
    expect((await mine(b, "GET")).json()).toMatchObject({ provider: null, outside: { url: expect.stringMatching(/^https:/) }, recording: { notice: null } });
    expect((await mine(b, "POST", "/pass")).json().problems).toEqual(["no_room"]);
    expect((await call(staff["owner"]!, "GET", `/hire/jobs/${b.jobId}/interview-recording`)).json()).toEqual({ record: false, keepDays: 30, available: false });
    expect((await call(staff["owner"]!, "PUT", `/hire/jobs/${b.jobId}/interview-recording`, { record: true, keepDays: 30 })).statusCode).toBe(503);
    // Scoring it asks nothing of a provider.
    expect((await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes" })).json().status).toBe("done");
  });
});

describe("the applicant's phone as a second camera", () => {
  const claim = (link: string, deviceId = "phone-1234") =>
    call(null, "POST", "/interview-phone/claim", { link, deviceId }, { "user-agent": "Mozilla/5.0 (Linux; Android 15) AppleWebKit/537.36 Chrome/143.0 Mobile Safari/537.36" });
  const link = async (b: Booked) => ((await mine(b, "POST", "/phone")).json().url as string).split("#")[1]!;

  it("joins by a link used once within five minutes, only shows its camera, and is put out when they say", async () => {
    const b = await booked();
    clock = AT;
    const made = (await mine(b, "POST", "/phone")).json();
    // After the #, so that it is in no log and no Referer.
    expect(made.url).toMatch(/^https:\/\/exam\.test\/interview-phone#/);
    expect(made.qr.modules).toHaveLength(made.qr.size);
    const code = made.url.split("#")[1]!;
    const got = await claim(code);
    expect(got.statusCode, got.payload).toBe(200);
    expect((await claim(code, "someone-else")).statusCode).toBe(404);
    // The same phone, its first answer lost.
    expect((await claim(code)).statusCode).toBe(200);
    expect((await mine(b, "GET")).json().phone).toEqual({ linked: true, label: "Chrome on Android" });

    const pass = await call(null, "POST", "/interview-phone/pass", { phone: got.json().phone });
    expect(decodeJwt(pass.json().pass)).toMatchObject({ sub: "applicant-phone", video: { canSubscribe: false, canPublishSources: ["camera"], canPublishData: false } });

    expect((await mine(b, "DELETE", "/phone")).json().phone.linked).toBe(false);
    expect(provider.removed.map((r) => r.identity)).toEqual(["applicant-phone"]);
    expect((await call(null, "POST", "/interview-phone/pass", { phone: got.json().phone })).json().problems).toEqual(["phone_gone"]);
  });

  it("refuses a link that is late, replaced, changed, or of another kind", async () => {
    const b = await booked();
    clock = AT;
    const first = await link(b);
    const second = await link(b);
    expect((await claim(first)).statusCode).toBe(404);
    expect((await claim(`${second.slice(0, -1)}${second.endsWith("A") ? "B" : "A"}`)).statusCode).toBe(404);
    // The link itself is not a way back in.
    expect((await call(null, "POST", "/interview-phone/pass", { phone: second })).statusCode).toBe(404);
    clock += 5 * MINUTE + 1;
    expect((await claim(second)).statusCode).toBe(404);
  });

  it("ends with the interview", async () => {
    const b = await booked();
    clock = AT;
    const { phone } = (await claim(await link(b))).json();
    await call(staff["owner"]!, "DELETE", `/hire/jobs/${b.jobId}/applications/${b.id}/interview`);
    expect((await call(null, "POST", "/interview-phone/pass", { phone })).statusCode).toBe(409);
    clock = AT + 3 * HOUR;
    expect((await call(null, "POST", "/interview-phone/pass", { phone })).statusCode).toBe(404);
  });
});

describe("recording an interview", () => {
  it("is off until the company turns it on for the job, and only those who may change the job do", async () => {
    const b = await booked();
    clock = AT;
    expect((await mine(b, "GET")).json().recording.notice).toBeNull();
    expect((await panel(b, "POST", "recording")).json().problems).toEqual(["recording_off"]);
    for (const who of ["reviewer", "viewer", "manager"]) expect((await call(staff[who]!, "PUT", `/hire/jobs/${b.jobId}/interview-recording`, { record: true, keepDays: 5 })).statusCode, who).toBe(403);
    expect((await call(staff["beta"]!, "PUT", `/hire/jobs/${b.jobId}/interview-recording`, { record: true, keepDays: 5 })).statusCode).toBe(404);
    expect((await call(staff["owner"]!, "PUT", `/hire/jobs/${b.jobId}/interview-recording`, { record: true, keepDays: 181 })).statusCode).toBe(422);
    await allow(b);
    expect((await call(staff["reviewer"]!, "GET", `/hire/jobs/${b.jobId}/interview-recording`)).json()).toEqual({ record: true, keepDays: 10, available: true });
  });

  it("needs the candidate's yes to the notice that says what, who and how long; no opens the room as well", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    const { notice } = (await mine(b, "GET")).json().recording;
    expect(notice).toEqual(recordingNotice("Acme Fintech", 10));
    expect(notice.en.join(" ")).toMatch(/video and sound.*10 days.*say no/s);
    expect((await mine(b, "POST", "/pass")).json().problems).toEqual(["recording_answer_needed"]);
    expect((await panel(b, "POST", "recording")).json().problems).toEqual(["not_agreed"]);
    expect((await mine(b, "POST", "/recording", { agree: true, noticeHash: "another" })).json().problems).toEqual(["notice_changed"]);

    expect((await say(b, false)).json().recording.answer).toBe("declined");
    expect((await mine(b, "POST", "/pass")).statusCode).toBe(200);
    expect((await panel(b, "POST", "recording")).json().problems).toEqual(["not_agreed"]);
    expect(provider.jobs.size).toBe(0);

    await say(b, true);
    expect((await panel(b, "POST", "recording")).json().recording.on).toBe(true);
    // Both sides see that it is on, and it is made once.
    expect((await mine(b, "GET")).json().recording.on).toBe(true);
    expect((await panel(b, "POST", "recording")).json().problems).toEqual(["recording_on"]);
  });

  it("is kept sealed, in pieces, with nothing left at the provider, and played by a range at a time to who may see it", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    provider.film = Buffer.alloc(PIECE_BYTES + 5000, "a scene of the interview ");
    const id = await recorded(b);
    expect(provider.files.size).toBe(0);
    const pieces = [...blobs.objects].filter(([key]) => key.startsWith("interview-recordings/"));
    expect(pieces).toHaveLength(2);
    for (const [, bytes] of pieces) expect(bytes.includes("a scene of")).toBe(false);

    const watch = await call(staff["owner"]!, "POST", `/hire/recordings/${id}/watch`);
    const { path } = watch.json();
    const first = await play(path);
    expect([first.statusCode, first.headers["content-type"], first.headers["content-range"]]).toEqual([206, "video/mp4", `bytes 0-${PIECE_BYTES - 1}/${provider.film.length}`]);
    const rest = await play(path, `bytes=${PIECE_BYTES}-`);
    expect(Buffer.concat([first.rawPayload, rest.rawPayload]).equals(provider.film)).toBe(true);
    // Across the seam a player gets as far as the piece goes, and asks on.
    const bit = await play(path, `bytes=${PIECE_BYTES - 10}-${PIECE_BYTES + 10}`);
    expect(bit.rawPayload.equals(provider.film.subarray(PIECE_BYTES - 10, PIECE_BYTES))).toBe(true);
    expect((await play(path, "bytes=99999999-")).statusCode).toBe(416);

    // Who decides, and who was on the panel. A manager of another job, a viewer, another company: no.
    for (const who of ["owner", "reviewer", "manager"]) expect((await call(staff[who]!, "POST", `/hire/recordings/${id}/watch`)).statusCode, who).toBe(200);
    expect((await call(staff["other"]!, "POST", `/hire/recordings/${id}/watch`)).statusCode).toBe(404);
    expect((await call(staff["other"]!, "GET", `/hire/applications/${b.id}/recordings`)).json().recordings).toEqual([]);
    expect((await call(staff["viewer"]!, "POST", `/hire/recordings/${id}/watch`)).statusCode).toBe(404);
    expect((await call(staff["beta"]!, "POST", `/hire/recordings/${id}/watch`)).statusCode).toBe(404);

    // Its address is its person's, for ten minutes.
    await asOwner(`UPDATE staff_users SET role = 'viewer' WHERE email = 'owner@acme.test'`);
    expect((await play(path)).statusCode).toBe(404);
    await asOwner(`UPDATE staff_users SET role = 'owner' WHERE email = 'owner@acme.test'`);
    expect((await play(path)).statusCode).toBe(206);
    expect((await play(`${path.slice(0, -1)}${path.endsWith("A") ? "B" : "A"}`)).statusCode).toBe(404);
    clock += 10 * MINUTE + 1000;
    expect((await play(path)).statusCode).toBe(404);

    const audit = (await asOwner(`SELECT action, detail::text AS detail FROM audit_log WHERE action LIKE 'hire.recording%' ORDER BY at, id`)) as { action: string; detail: string }[];
    expect(audit.map((a) => a.action)).toEqual(expect.arrayContaining(["hire.recording_set", "hire.recording_started", "hire.recording_stopped", "hire.recording_watched"]));
    expect(audit.map((a) => a.detail).join()).not.toContain("Asha");
  });

  it("is saved later when the provider takes its time, fails, or our storage does", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    await say(b, true);
    provider.endsAtOnce = false;
    await panel(b, "POST", "recording");
    await panel(b, "DELETE", "recording");
    const status = async () => (await call(staff["owner"]!, "GET", `/hire/applications/${b.id}/recordings`)).json().recordings.map((r: { status: string }) => r.status);
    expect(await status()).toEqual(["saving"]);
    await wiring.liveVideo.tick();
    expect(await status()).toEqual(["saving"]);
    provider.end("fake-1");
    provider.down = true;
    await wiring.liveVideo.tick();
    provider.down = false;
    const put = blobs.put.bind(blobs);
    blobs.put = async () => Promise.reject(new Error("storage is away"));
    await wiring.liveVideo.tick();
    expect(await status()).toEqual(["saving"]);
    blobs.put = put;
    await wiring.liveVideo.tick();
    expect(await status()).toEqual(["ready"]);
    expect(provider.files.size).toBe(0);

    clock += MINUTE;
    await panel(b, "POST", "recording");
    provider.end("fake-2", "failed");
    await wiring.liveVideo.tick();
    expect(await status()).toEqual(["ready", "failed"]);
  });

  it("does not go on past the room's hours, and ends with the interview", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    await say(b, true);
    await panel(b, "POST", "recording");
    clock = AT + 3 * HOUR;
    await wiring.liveVideo.tick();
    await wiring.liveVideo.tick();
    expect(provider.jobs.get("fake-1")!.state).toBe("ended");
    expect((await call(staff["owner"]!, "GET", `/hire/applications/${b.id}/recordings`)).json().recordings[0].status).toBe("ready");
  });

  it("ends after the interview even when the provider was away as it ended, and says so to who tries to stop it", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    await say(b, true);
    await panel(b, "POST", "recording");
    provider.down = true;
    const stop = await panel(b, "DELETE", "recording");
    expect([stop.statusCode, stop.json().problems]).toEqual([503, ["provider_down"]]);
    expect((await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes" })).json().status).toBe("done");
    expect(provider.jobs.get("fake-1")!.state).toBe("going");
    provider.down = false;
    await wiring.liveVideo.tick();
    expect(provider.jobs.get("fake-1")!.state).toBe("ended");
    expect(provider.rooms.size).toBe(0);
    await wiring.liveVideo.tick();
    expect((await call(staff["owner"]!, "GET", `/hire/applications/${b.id}/recordings`)).json().recordings[0].status).toBe("ready");
  });

  it("is stopped and deleted when the candidate takes their yes back, during the interview or after", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    await recorded(b);
    await panel(b, "POST", "recording");
    provider.endsAtOnce = false;
    expect((await say(b, false)).json().recording).toMatchObject({ on: false, answer: "withdrawn" });
    expect((await panel(b, "POST", "recording")).json().problems).toEqual(["not_agreed"]);
    // The one the provider is still writing goes once it is done.
    provider.end("fake-2");
    await wiring.liveVideo.tick();
    expect([provider.files.size, [...blobs.objects.keys()].filter((k) => k.startsWith("interview-recordings/")).length]).toEqual([0, 0]);
    expect(await asOwner(`SELECT id FROM interview_recordings`)).toEqual([]);

    // After the interview, from the application.
    provider.endsAtOnce = true;
    await recorded(b);
    await call(staff["reviewer"]!, "POST", `/interviews/${b.interviewId}/scorecard`, { criteria: [{ name: "Go", score: 4 }], recommendation: "yes" });
    expect((await call(b.token, "GET", `/candidate/applications/${b.id}/recordings`)).json().recordings).toEqual([{ startedAt: new Date(AT).toISOString(), keptUntil: new Date(AT + 10 * DAY).toISOString() }]);
    expect((await call(b.token, "DELETE", `/candidate/applications/${b.id}/recordings`)).statusCode).toBe(200);
    expect((await call(b.token, "GET", `/candidate/applications/${b.id}/recordings`)).json().recordings).toEqual([]);
    expect((await call(b.token, "DELETE", `/candidate/applications/${b.id}/recordings`)).statusCode).toBe(409);
    expect([...blobs.objects.keys()].filter((k) => k.startsWith("interview-recordings/"))).toEqual([]);
  });

  it("goes on its day, or sooner when the company keeps them for less; never later than the candidate was told", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    const id = await recorded(b);
    const { path } = (await call(staff["owner"]!, "POST", `/hire/recordings/${id}/watch`)).json();
    const until = async () => (await call(b.token, "GET", `/candidate/applications/${b.id}/recordings`)).json().recordings[0]?.keptUntil ?? null;
    await allow(b, 100);
    expect(await until()).toBe(new Date(AT + 10 * DAY).toISOString());
    await allow(b, 3);
    expect(await until()).toBe(new Date(AT + 3 * DAY).toISOString());
    clock = AT + 3 * DAY - MINUTE;
    await wiring.hirePrivacy.sweep();
    expect(await until()).not.toBeNull();
    clock = AT + 3 * DAY;
    expect((await call(staff["owner"]!, "POST", `/hire/recordings/${id}/watch`)).statusCode).toBe(404);
    await wiring.hirePrivacy.sweep();
    expect(await until()).toBeNull();
    expect([...blobs.objects.keys()].filter((k) => k.startsWith("interview-recordings/"))).toEqual([]);
    expect((await play(path)).statusCode).toBe(404);
  });

  it("goes with the application, its key before its pieces, and with the phone and the answer (S3)", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    const url = (await mine(b, "POST", "/phone")).json().url as string;
    await call(null, "POST", "/interview-phone/claim", { link: url.split("#")[1]!, deviceId: "phone-1234" });
    await mine(b, "POST", "/outside", { outside: true });
    await recorded(b);
    const remove = blobs.remove.bind(blobs);
    blobs.remove = async (keys) => (keys.some((k) => k.startsWith("interview-recordings/")) ? Promise.reject(new Error("storage is away")) : remove(keys));
    expect(await wiring.hirePrivacy.eraseApplication("acme" as never, b.id, "operator")).toBe(true);
    // Storage did not answer: what is left there opens for nobody any more.
    expect(await asOwner(`SELECT status, wrapped_key FROM interview_recordings`)).toEqual([{ status: "gone", wrapped_key: null }]);
    blobs.remove = remove;
    await wiring.liveVideo.tick();
    expect([...blobs.objects.keys()].filter((k) => k.startsWith("interview-recordings/"))).toEqual([]);
    for (const table of ["interview_recordings", "interview_recording_answers", "interview_phones"]) expect(await asOwner(`SELECT org_id FROM ${table}`), table).toEqual([]);
  });

  it("is deleted early by who decides on the application, not by the rest of the panel", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    const id = await recorded(b);
    expect((await call(staff["viewer"]!, "DELETE", `/hire/recordings/${id}`)).statusCode).toBe(403);
    expect((await call(staff["other"]!, "DELETE", `/hire/recordings/${id}`)).statusCode).toBe(404);
    expect((await call(staff["owner"]!, "DELETE", `/hire/recordings/${id}`)).statusCode).toBe(200);
    expect(await asOwner(`SELECT id FROM interview_recordings`)).toEqual([]);
  });

  it("wraps each recording's key for it alone", () => {
    const keys = new DataKeys(DATA_KEY);
    const wrapped = keys.newWrapped("acme", "interview-recording:one");
    expect(() => keys.unwrap("acme", "interview-recording:two", wrapped)).toThrow();
  });

  it("keeps the five tables to their organisation, and from a candidate's own scope", async () => {
    const b = await booked();
    clock = AT;
    await allow(b);
    await recorded(b);
    for (const table of ["hire_job_video", "interview_recording_answers", "interview_recordings"]) {
      const seen = async (settings: Record<string, string>) => sql.transaction((tx) => tx.query(`SELECT org_id FROM ${table}`), settings);
      expect(await seen({ "parikshaa.org_id": "acme", "parikshaa.actor": "staff" }), table).toHaveLength(1);
      expect(await seen({ "parikshaa.org_id": "beta", "parikshaa.actor": "staff" }), table).toEqual([]);
      expect(await seen({ "parikshaa.org_id": "acme", "parikshaa.actor": "applicant", "parikshaa.candidate_id": "x" }), table).toEqual([]);
    }
  });
});
