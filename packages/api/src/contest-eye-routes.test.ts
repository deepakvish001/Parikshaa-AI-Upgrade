import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { DEVICE_HEADER, evaluateRules, examId, questionId, type EventCounts, type OrgId } from "@parikshaa/core";
import { ContestEyeStore, DataKeys, MemoryBlobs, pgliteExecutor, staffScope, type LedgerStore } from "@parikshaa/store";
import { EyeCodes, EyeService, EyeTokens, phoneLabel, qrModules } from "./contest-eye.js";
import { EYE_CLAIM_LIMITS, EYE_PHONE_LIMITS } from "./contest-eye-routes.js";
import { fakeModel } from "./fake-model.js";
import { InviteCodes } from "./invite-codes.js";
import { addOrganisation, addStaff, bearer, DATA_KEY, freshDatabase, PUBLIC_URL, signIn, TOKEN_SECRET, wire, type Wiring } from "./testing/harness.js";

/**
 * The phone "third eye" (docs/learn/CONTEST.md §5.2 #75-#79, #86, #87, §6.6, §9.5 #13; lane C7), through the API: the
 * laptop's code once and for five minutes, a phone claiming it, the candidate's yes before its photos count and their
 * no taking them away, the photos timed by the server and sealed as any proctoring photo, the phone's three events,
 * changing phone, and the sweep's lost and back. Runs as `parikshaa_app`.
 */

const MINUTE = 60_000;
const OPENS = Date.parse("2027-01-10T04:00:00Z");
const ANDROID = "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Mobile Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.5 Mobile/15E148 Safari/604.1";
const jpeg = (fill: number, size = 400) => Buffer.concat([Buffer.from([0xff, 0xd8, 0xff, 0xe0]), Buffer.alloc(size, fill)]);
const b64 = (b: Buffer) => b.toString("base64");

let db: PGlite;
let app: FastifyInstance;
let store: LedgerStore;
let wiring: Wiring;
let clock: number;
let owner: string;
let invigilator: string;
let org: OrgId;

/** The laptop's tab sends its device id, which a contest's attempt requests need once the session lock is wired (§5.9). */
const call = (method: "GET" | "POST" | "PUT" | "DELETE", token: string | null, url: string, payload?: object, headers: Record<string, string> = {}) =>
  app.inject({ method, url, headers: { ...(token === null ? {} : bearer(token)), [DEVICE_HEADER]: "laptop-tab-1", ...headers }, ...(payload === undefined ? {} : { payload }) });

/** An exam whose policy has a phone camera (as a Maximum contest's has), or none; its window open, one candidate invited. */
async function exam(id: string, thirdEye: { everySeconds: number } | null) {
  await store.createExam(staffScope(org), {
    id: examId(id),
    title: id === "cup" ? "December Cup" : id,
    questions: [{ id: questionId("q1"), kind: "mcq", stem: "Pick", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 0 }],
    policy: { durationMs: 120 * MINUTE, allowRevision: true, vivaTriggerRatio: 0.99, proctoring: { identity: false, snapshotEverySeconds: null, browserEvents: true, thirdEye } },
  });
  expect((await call("PUT", owner, `/exams/${id}/window`, { opensAt: new Date(OPENS).toISOString(), closesAt: new Date(OPENS + 3 * 60 * MINUTE).toISOString() })).statusCode).toBe(200);
  const imported = await call("POST", owner, `/exams/${id}/invitations/import`, { csv: "ref,name,email\nR1,Ananya,a@c.test\nR2,Bala,b@c.test", dryRun: false, channels: [] });
  expect(imported.statusCode, imported.payload).toBe(201);
}

/** The invited candidate's attempt, begun. */
async function start(id = "cup", which = 0): Promise<{ token: string; attemptId: string }> {
  const list = (await call("GET", owner, `/exams/${id}/invitations`)).json().invitations as { id: string }[];
  const opened = await call("POST", null, "/invitations/redeem", { code: new InviteCodes(TOKEN_SECRET).issue("org-a", list[which]!.id) });
  expect(opened.statusCode, opened.payload).toBe(200);
  return opened.json();
}

const link = async (token: string) => {
  const res = await call("POST", token, "/attempts/me/eye-link");
  expect(res.statusCode, res.payload).toBe(201);
  return res.json() as { code: string; url: string; expiresAt: string; qr: { size: number; modules: string[] } };
};
const claim = (code: string, ua = ANDROID, deviceId = "phone-device-1") => call("POST", null, `/eye/${encodeURIComponent(code)}/claim`, { deviceId }, { "user-agent": ua });
const photo = (eyeToken: string, kind: "phone" | "room" = "phone", image = jpeg(1), clientAt?: number) =>
  call("POST", eyeToken, "/eye/me/photos", { image: b64(image), kind, ...(clientAt === undefined ? {} : { clientAt }) });

/** Laptop and phone, paired: the candidate's token, the phone's, and the attempt. */
async function paired(): Promise<{ token: string; attemptId: string; eyeToken: string }> {
  const { token, attemptId } = await start();
  const { code } = await link(token);
  const claimed = await claim(code);
  expect(claimed.statusCode, claimed.payload).toBe(200);
  const confirmed = await call("POST", token, "/attempts/me/eye/confirm", { yes: true });
  expect(confirmed.statusCode, confirmed.payload).toBe(200);
  return { token, attemptId, eyeToken: claimed.json().eyeToken };
}

/** What only the database shows: as its owner, apart from row-level security. */
async function asOwner<T>(fn: () => Promise<T>): Promise<T> {
  await db.exec(`RESET ROLE`);
  try {
    return await fn();
  } finally {
    await db.exec(`SET ROLE parikshaa_app`);
  }
}
const events = (attemptId: string) =>
  asOwner(async () => (await db.query<{ kind: string; source: string; detail: Record<string, unknown> | null }>(`SELECT kind, source, detail FROM proctor_events WHERE attempt_id = $1 ORDER BY at, seq`, [attemptId])).rows);
const media = (attemptId: string) =>
  asOwner(async () => (await db.query<{ id: string; kind: string; trigger: string; taken_at: Date }>(`SELECT id, kind, trigger, taken_at FROM proctor_media WHERE attempt_id = $1 ORDER BY taken_at, id`, [attemptId])).rows);

beforeEach(async () => {
  clock = OPENS + 5 * MINUTE;
  db = await freshDatabase();
  wiring = await wire(pgliteExecutor(db), { client: fakeModel().client, now: () => clock, blobs: new MemoryBlobs() });
  ({ app, store } = wiring);
  const identity = wiring.identity;
  org = await addOrganisation(identity, "org-a", "NIT Trichy");
  await addStaff(identity, org, "owner@nit.test", "owner");
  await addStaff(identity, org, "inv@nit.test", "invigilator");
  await db.exec(`SET ROLE parikshaa_app`);
  owner = await signIn(app, "owner@nit.test");
  invigilator = await signIn(app, "inv@nit.test");
  await exam("cup", { everySeconds: 30 });
});

afterEach(async () => {
  vi.useRealTimers();
  await app.close();
  await db.close();
});

describe("the code the laptop shows", () => {
  it("names the organisation, is shown with its link and QR, and waits five minutes", async () => {
    const { token } = await start();
    const made = await link(token);
    const prefix = (await asOwner(async () => (await db.query<{ public_id: string }>(`SELECT public_id FROM organisations WHERE id = 'org-a'`)).rows[0]!.public_id)).slice(4, 8);
    expect(made.code).toMatch(new RegExp(`^${prefix}-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$`));
    expect(made.url).toBe(`https://exam.test/eye/${made.code}`);
    expect(made.expiresAt).toBe(new Date(clock + 5 * MINUTE).toISOString());
    expect(made.qr).toEqual(qrModules(made.url));
    expect(made.qr.modules).toHaveLength(made.qr.size);
    // Only its keyed hash is kept.
    const kept = await asOwner(async () => (await db.query<{ code_hash: string }>(`SELECT code_hash FROM contest_eye_links`)).rows);
    expect(kept).toEqual([{ code_hash: new EyeCodes(TOKEN_SECRET).hash(EyeCodes.normalize(made.code)!) }]);
    expect((await call("GET", token, "/attempts/me/eye")).json()).toEqual({
      state: "waiting",
      phoneLabel: null,
      lastPhotoAt: null,
      required: true,
      claimedAt: null,
      confirmedAt: null,
      expiresAt: made.expiresAt,
    });
    clock += 5 * MINUTE;
    expect((await call("GET", token, "/attempts/me/eye")).json()).toMatchObject({ state: "expired" });
    expect((await claim(made.code)).json()).toMatchObject({ error: "invalid_code" });
  });

  it("is claimed once, however it is typed; a used, wrong or replaced code is the same 404", async () => {
    const { token } = await start();
    const first = await link(token);
    const second = await link(token);
    // The first expired with the second.
    expect((await claim(first.code)).statusCode).toBe(404);
    const typed = second.code.toLowerCase().replace(/-/g, " ").replace(/0/g, "o").replace(/1/g, "l");
    const won = await claim(typed);
    expect(won.statusCode, won.payload).toBe(200);
    // The attempt's own end: two hours from when it began.
    expect(won.json()).toMatchObject({ everySeconds: 30, title: "December Cup", endsAt: new Date(clock + 120 * MINUTE).toISOString() });
    expect((await claim(second.code, IPHONE, "another-phone")).json()).toMatchObject({ error: "invalid_code" });
    expect((await claim("ABCD-EFGHJ-KMNPQ")).statusCode).toBe(404);
    expect((await claim("not a code at all")).statusCode).toBe(404);
  });

  it("gives a phone that never heard the answer to its claim its pairing back, and no other phone", async () => {
    const { token, attemptId } = await start();
    const { code } = await link(token);
    expect((await claim(code)).statusCode).toBe(200);
    // The answer was lost on the way (lab Wi-Fi): the laptop will not make another code while a phone is linked.
    expect((await call("POST", token, "/attempts/me/eye-link")).json()).toMatchObject({ error: "eye_in_use" });
    clock += 20_000;
    const again = await claim(code);
    expect(again.statusCode, again.payload).toBe(200);
    expect((await claim(code, IPHONE, "someone-else")).statusCode).toBe(404);
    // The token it is given now works, once the candidate says yes.
    expect((await call("POST", token, "/attempts/me/eye/confirm", { yes: true })).json()).toMatchObject({ state: "paired" });
    expect((await photo(again.json().eyeToken)).statusCode).toBe(204);
    expect(await media(attemptId)).toHaveLength(1);
    // Only within the code's five minutes.
    clock += 5 * MINUTE;
    expect((await claim(code)).statusCode).toBe(404);
  });

  it("is never held up by a flood of made-up codes with the organisation's prefix", async () => {
    const { token } = await start();
    const { code } = await link(token);
    const prefix = code.slice(0, 4);
    const made: number[] = [];
    // The limiters' clock stands still, so none of their allowance comes back during the flood.
    vi.useFakeTimers({ toFake: ["Date"] });
    // Thirty addresses, each inside its own allowance, five made-up codes each: past the organisation's allowance of misses.
    for (let a = 0; a < 30; a += 1) {
      for (let i = 0; i < 5; i += 1) {
        const res = await app.inject({ method: "POST", url: `/eye/${prefix}-FL00D-${String(a * 5 + i).padStart(5, "0")}/claim`, payload: { deviceId: "flood-device" }, remoteAddress: `198.18.0.${a + 1}` });
        made.push(res.statusCode);
      }
    }
    const real = await app.inject({ method: "POST", url: `/eye/${code}/claim`, payload: { deviceId: "phone-device-1" }, remoteAddress: "198.51.100.7", headers: { "user-agent": ANDROID } });
    vi.useRealTimers();
    expect(made.filter((c) => c === 429).length).toBe(30 * 5 - EYE_CLAIM_LIMITS.perOrganisation.burst);
    expect(real.statusCode, real.payload).toBe(200);
  });

  it("is not made while a phone is linked, nor for a contest without a phone camera", async () => {
    const { token } = await start();
    await claim((await link(token)).code);
    const again = await call("POST", token, "/attempts/me/eye-link");
    expect(again.statusCode).toBe(409);
    expect(again.json()).toMatchObject({ error: "eye_in_use" });
    await exam("plain", null);
    const other = await start("plain");
    expect((await call("POST", other.token, "/attempts/me/eye-link")).json()).toMatchObject({ error: "no_phone_camera" });
    expect((await call("GET", other.token, "/attempts/me/eye")).json()).toMatchObject({ state: "none", required: false });
  });

  it("pairs a phone for this attempt alone", async () => {
    const one = await start("cup", 0);
    const two = await start("cup", 1);
    const claimed = await claim((await link(one.token)).code);
    expect(claimed.statusCode).toBe(200);
    // The other candidate has nothing to confirm; the phone is the first's.
    expect((await call("POST", two.token, "/attempts/me/eye/confirm", { yes: true })).json()).toMatchObject({ error: "no_phone_waiting" });
    expect((await call("GET", two.token, "/attempts/me/eye")).json()).toMatchObject({ state: "none" });
    expect((await call("GET", one.token, "/attempts/me/eye")).json()).toMatchObject({ state: "claimed", phoneLabel: "Chrome on Android" });
  });
});

describe("the candidate's yes", () => {
  it("comes before any photo is taken: a no leaves nothing of that phone, and a new code pairs another", async () => {
    const { token, attemptId } = await start();
    const claimed = await claim((await link(token)).code);
    const eyeToken = claimed.json().eyeToken as string;
    // Before the yes the server keeps no photo: the phone holds it, and asks the candidate to say yes first.
    for (let i = 0; i < 2; i += 1) {
      const sent = await photo(eyeToken, "room", jpeg(i));
      expect(sent.statusCode).toBe(409);
      expect(sent.json()).toMatchObject({ error: "eye_pending" });
    }
    expect(await media(attemptId)).toEqual([]);
    // Before the yes, the phone's events are not recorded either.
    expect((await call("POST", eyeToken, "/eye/me/events", { kinds: ["phone_backgrounded"] })).statusCode).toBe(204);
    const refused = await call("POST", token, "/attempts/me/eye/confirm", { yes: false });
    expect(refused.json()).toMatchObject({ state: "revoked", phoneLabel: "Chrome on Android" });
    expect(await media(attemptId)).toEqual([]);
    expect(await events(attemptId)).toEqual([]);
    expect((await photo(eyeToken)).json()).toMatchObject({ error: "eye_unlinked" });
    // Another phone, this time theirs.
    const mine = await claim((await link(token)).code, IPHONE, "my-phone");
    const yes = await call("POST", token, "/attempts/me/eye/confirm", { yes: true });
    expect(yes.json()).toMatchObject({ state: "paired", phoneLabel: "Safari on iPhone", confirmedAt: new Date(clock).toISOString() });
    expect(await events(attemptId)).toEqual([{ kind: "third_eye_paired", source: "server", detail: { phone: "Safari on iPhone", handheld: true } }]);
    expect((await photo(mine.json().eyeToken)).statusCode).toBe(204);
    const audit = await asOwner(async () => (await db.query<{ action: string }>(`SELECT action FROM audit_log WHERE action LIKE 'contest.eye%' ORDER BY at, action`)).rows.map((r) => r.action));
    expect(audit.sort()).toEqual(["contest.eye_paired", "contest.eye_refused"]);
  });
});

describe("the phone's photos", () => {
  it("are timed by the server, sealed as any proctoring photo, and opened by staff on the usual route", async () => {
    const { attemptId, eyeToken } = await paired();
    clock += 30_000;
    const desk = jpeg(7, 5_000);
    expect((await photo(eyeToken, "phone", desk, clock - 10 * MINUTE)).statusCode).toBe(204);
    clock += 1_000;
    expect((await photo(eyeToken, "phone", jpeg(8), clock - 1_000)).statusCode).toBe(204);
    const kept = await media(attemptId);
    expect(kept.map((m) => [m.kind, m.trigger, new Date(m.taken_at).getTime()])).toEqual([
      // Held by the phone while it was offline: its time is when it came.
      ["phone", "queued", clock - 1_000],
      ["phone", "interval", clock],
    ]);
    const opened = await call("GET", invigilator, `/attempts/${attemptId}/proctoring/photos/${kept[0]!.id}`);
    expect(opened.statusCode).toBe(200);
    expect(opened.rawPayload.equals(desk)).toBe(true);
    expect((await call("GET", (await start("cup", 1)).token, "/attempts/me/eye")).json()).toMatchObject({ state: "none" });
  });

  it("must be JPEGs of their size, and stop at the contest's count", async () => {
    const { eyeToken } = await paired();
    expect((await photo(eyeToken, "phone", Buffer.from("just some words, not a picture at all, ".repeat(5)))).json()).toMatchObject({ error: "invalid_photo" });
    expect((await photo(eyeToken, "phone", jpeg(1, 260_000))).statusCode).toBe(413);
    expect((await photo(eyeToken, "room", jpeg(1, 260_000))).statusCode).toBe(204);
    for (let i = 0; i < 7; i += 1) {
      clock += 5_000;
      expect((await photo(eyeToken, "room", jpeg(i))).statusCode).toBe(204);
    }
    clock += 5_000;
    // Two phones' room scans are as many as a contest keeps: a third phone is told to skip the room, not to stop.
    expect((await photo(eyeToken, "room")).json()).toMatchObject({ error: "room_photos_full" });
    expect((await photo(eyeToken, "phone")).statusCode).toBe(204);
  });

  it("the same desk photo again and again is on the record as a frozen camera", async () => {
    const { attemptId, eyeToken } = await paired();
    const still = jpeg(3, 2_000);
    for (let i = 0; i < 4; i += 1) {
      clock += 30_000;
      expect((await photo(eyeToken, "phone", still)).statusCode).toBe(204);
    }
    clock += 30_000;
    expect((await photo(eyeToken, "phone", jpeg(4, 2_000))).statusCode).toBe(204);
    const frozen = (await events(attemptId)).filter((e) => e.kind === "frozen_camera");
    // The third and the fourth were the same as the two before each.
    expect(frozen.map((e) => [e.source, e.detail?.["camera"]])).toEqual([
      ["server", "phone"],
      ["server", "phone"],
    ]);
  });

  it("come a dozen at once at the most, then one every two seconds", async () => {
    const { eyeToken } = await paired();
    const codes: number[] = [];
    for (let i = 0; i < EYE_PHONE_LIMITS.photos.burst + 1; i += 1) codes.push((await photo(eyeToken)).statusCode);
    expect(codes.slice(0, -1).every((c) => c === 204)).toBe(true);
    expect(codes.at(-1)).toBe(429);
  });

  it("need the phone's own token: an attempt's, a forged or a late one is refused", async () => {
    const { token, eyeToken } = await paired();
    expect((await photo(token)).json()).toMatchObject({ error: "invalid_eye_token" });
    // The phone's token opens nothing of the attempt's.
    expect((await call("GET", eyeToken, "/attempts/me/eye")).statusCode).toBe(401);
    const forged = await new EyeTokens("b".repeat(40), () => clock).issue({ orgId: org, attemptId: "x" as never, linkId: "y" }, clock + MINUTE);
    expect((await photo(forged)).statusCode).toBe(401);
    // An hour after the attempt's end, the phone's link ends.
    clock = OPENS + 4 * 60 * MINUTE + 1;
    expect((await photo(eyeToken)).statusCode).toBe(401);
  });

  it("go on past the attempt's first end when it was extended meanwhile", async () => {
    const { attemptId, eyeToken } = await paired();
    const ends = clock + 120 * MINUTE;
    clock = ends - 30_000;
    expect((await photo(eyeToken)).statusCode).toBe(204);
    const extended = await call("POST", invigilator, `/attempts/${attemptId}/extend`, { minutes: 10, reason: "The laptop restarted" });
    expect(extended.statusCode, extended.payload).toBe(200);
    // What the service kept of the attempt says it ended; it asks again before telling the phone to stop.
    clock = ends + 10_000;
    expect((await photo(eyeToken)).statusCode).toBe(204);
    clock = ends + 10 * MINUTE + 1_000;
    expect((await photo(eyeToken)).json()).toMatchObject({ error: "attempt_closed" });
  });

  it("stop once the attempt has closed", async () => {
    const { token, eyeToken } = await paired();
    expect((await call("POST", token, "/attempts/me/submit")).statusCode).toBe(200);
    clock += 20_000;
    expect((await photo(eyeToken)).json()).toMatchObject({ error: "attempt_closed" });
  });
});

describe("the phone's events", () => {
  it("are its three, kept as the phone's own", async () => {
    const { attemptId, eyeToken } = await paired();
    expect((await call("POST", eyeToken, "/eye/me/events", { kinds: ["phone_camera_off", "phone_camera_on", "phone_backgrounded"] })).statusCode).toBe(204);
    expect((await call("POST", eyeToken, "/eye/me/events", { kinds: ["tab_hidden"] })).statusCode).toBe(400);
    expect((await events(attemptId)).slice(1)).toEqual([
      { kind: "camera_off", source: "phone", detail: null },
      { kind: "camera_on", source: "phone", detail: null },
      { kind: "tab_hidden", source: "phone", detail: null },
    ]);
    const counts = await asOwner(async () => (await db.query<{ kind: string }>(`SELECT kind FROM proctor_event_counts WHERE attempt_id = $1 ORDER BY kind`, [attemptId])).rows.map((r) => r.kind));
    expect(counts).toEqual(["camera_off.phone", "camera_on.phone", "tab_hidden.phone", "third_eye_paired"]);
  });
});

describe("changing phone", () => {
  it("lets the phone go, on the record, and pairs another; the gone phone's photos stay", async () => {
    const { token, attemptId, eyeToken } = await paired();
    expect((await photo(eyeToken)).statusCode).toBe(204);
    clock += MINUTE;
    expect((await call("DELETE", token, "/attempts/me/eye")).statusCode).toBe(204);
    expect((await call("GET", token, "/attempts/me/eye")).json()).toMatchObject({ state: "revoked" });
    expect((await photo(eyeToken)).json()).toMatchObject({ error: "eye_unlinked" });
    clock += MINUTE;
    const next = await claim((await link(token)).code, IPHONE, "new-phone");
    await call("POST", token, "/attempts/me/eye/confirm", { yes: true });
    expect((await events(attemptId)).map((e) => [e.kind, e.detail])).toEqual([
      ["third_eye_paired", { phone: "Chrome on Android", handheld: true }],
      ["third_eye_lost", { reason: "changed" }],
      ["third_eye_paired", { phone: "Safari on iPhone", handheld: true }],
      // The gap between the two phones is timed, and ends with the new one.
      ["third_eye_back", { how: "paired" }],
    ]);
    const lost = await asOwner(async () => (await db.query<{ away_ms: string; open_since: Date | null }>(`SELECT away_ms, open_since FROM proctor_event_counts WHERE attempt_id = $1 AND kind = 'third_eye_lost'`, [attemptId])).rows[0]);
    expect({ away: Number(lost!.away_ms), open: lost!.open_since }).toEqual({ away: MINUTE, open: null });
    expect((await photo(next.json().eyeToken)).statusCode).toBe(204);
    expect(await media(attemptId)).toHaveLength(2);
    // Nothing to let go is nothing to do.
    await call("DELETE", token, "/attempts/me/eye");
    expect((await call("DELETE", token, "/attempts/me/eye")).statusCode).toBe(204);
  });
});

describe("the sweep (C1b's, every 15 s, calls it for each live contest)", () => {
  /** The exam as a live contest's, with these attempts registered. */
  const contest = (attempts: readonly string[]) =>
    asOwner(() =>
      db.exec(`
        INSERT INTO learners (id, org_id, email, name, password_hash) VALUES ('l-0', 'org-a', 'a@c.test', 'A', 'x'), ('l-1', 'org-a', 'b@c.test', 'B', 'x');
        INSERT INTO exam_contests (org_id, id, exam_id, slug, title, state, starts_at, ends_at, preset, created_by)
          VALUES ('org-a', 'ct-1', 'cup', 'december-cup', 'December Cup', 'live', '2027-01-10T04:00:00Z', '2027-01-10T07:00:00Z', 'maximum', 'u');
        ${attempts
          .map(
            (a, i) => `INSERT INTO contest_registrations (org_id, id, contest_id, learner_id, display_name, adult_declared, rules_version, eligibility_basis, invitation_id, attempt_id)
          VALUES ('org-a', 'r-${i}', 'ct-1', 'l-${i}', 'Coder ${i}', true, '${"b".repeat(64)}', 'open', 'inv-${i}', '${a}');`,
          )
          .join("\n")}
      `),
    );
  /** The phone's service as contest-wiring.ts builds it, over the same database (the routes' is the server's own). */
  const service = () =>
    new EyeService({
      store: new ContestEyeStore(pgliteExecutor(db)).sealingWith(new DataKeys(DATA_KEY), null),
      exams: wiring.service,
      ledger: store,
      secret: TOKEN_SECRET,
      publicUrl: PUBLIC_URL,
      now: () => clock,
    });

  it("is the server's own sweep's: a tick of the wired ContestSweep marks a quiet phone lost (contest-wiring.ts)", async () => {
    const { token, attemptId, eyeToken } = await paired();
    await contest([attemptId]);
    expect((await photo(eyeToken)).statusCode).toBe(204);
    const sent = clock;
    clock += 61_000;
    await wiring.contests.sweep!.tick();
    expect((await call("GET", token, "/attempts/me/eye")).json()).toMatchObject({ state: "lost" });
    expect((await events(attemptId)).filter((e) => e.kind === "third_eye_lost")).toEqual([{ kind: "third_eye_lost", source: "server", detail: { gapMs: clock - sent, reason: "silent" } }]);
  });

  it("marks a phone quiet for a minute lost, timed from its last photo, and its next photo brings it back", async () => {
    const { token, attemptId, eyeToken } = await paired();
    const other = await start("cup", 1);
    await contest([attemptId, other.attemptId]);
    const eye = service();
    expect((await photo(eyeToken)).statusCode).toBe(204);
    const sent = clock;
    clock += 59_000;
    // The other candidate has no phone at all: that is timed from now.
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 1 });
    clock += 2_000;
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 1, unpaired: 0 });
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    expect((await call("GET", token, "/attempts/me/eye")).json()).toMatchObject({ state: "lost" });
    expect((await events(attemptId)).at(-1)).toEqual({ kind: "third_eye_lost", source: "server", detail: { gapMs: clock - sent, reason: "silent" } });
    expect(await events(other.attemptId)).toEqual([{ kind: "third_eye_lost", source: "server", detail: { reason: "none" } }]);
    clock += 30_000;
    expect((await photo(eyeToken)).statusCode).toBe(204);
    expect((await call("GET", token, "/attempts/me/eye")).json()).toMatchObject({ state: "paired", lastPhotoAt: new Date(clock).toISOString() });
    expect((await events(attemptId)).at(-1)).toEqual({ kind: "third_eye_back", source: "server", detail: { how: "photo" } });
    const lost = await asOwner(
      async () => (await db.query<{ away_ms: string }>(`SELECT away_ms FROM proctor_event_counts WHERE attempt_id = $1 AND kind = 'third_eye_lost'`, [attemptId])).rows[0],
    );
    // From the last photo to the one that came back: what the rule (third_eye_lost > 3 min) reads.
    expect(Number(lost!.away_ms)).toBe(clock - sent);
  });

  it("waits two of the phone's intervals when they are longer than a minute, and looks only at a live contest", async () => {
    await exam("slow", { everySeconds: 90 });
    const { token, attemptId } = await start("slow");
    await claim((await link(token)).code);
    await call("POST", token, "/attempts/me/eye/confirm", { yes: true });
    await contest([attemptId]);
    await asOwner(() => db.exec(`UPDATE exam_contests SET exam_id = 'slow' WHERE id = 'ct-1'`));
    const eye = service();
    clock += 179_000;
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    clock += 2_000;
    await asOwner(() => db.exec(`UPDATE exam_contests SET state = 'ended' WHERE id = 'ct-1'`));
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    await asOwner(() => db.exec(`UPDATE exam_contests SET state = 'live' WHERE id = 'ct-1'`));
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 1, unpaired: 0 });
    expect(await eye.sweep(org, "nowhere")).toEqual({ lost: 0, unpaired: 0 });
  });

  it("is the phone's part of the sweep's tick, as a hook it runs for each live contest at the tick's time", async () => {
    const { attemptId } = await start();
    await contest([attemptId]);
    const hook = service().sweepHook();
    expect(hook.name).toBe("third_eye");
    // As C1b's ContestSweep calls SweepHook.live: the contest, its open attempts, the tick's time.
    await hook.live(org, { id: "ct-1" }, [attemptId], clock + 1_000);
    expect(await events(attemptId)).toEqual([{ kind: "third_eye_lost", source: "server", detail: { reason: "none" } }]);
    const at = await asOwner(async () => (await db.query<{ at: Date }>(`SELECT at FROM proctor_events WHERE attempt_id = $1`, [attemptId])).rows[0]!.at);
    expect(new Date(at).getTime()).toBe(clock + 1_000);
  });

  it("gives a late entrant the lobby's time to pair before timing them as without a phone", async () => {
    const late = await start("cup", 0);
    const never = await start("cup", 1);
    await contest([late.attemptId, never.attemptId]);
    // Both came in five minutes after the start (late entry allows fifteen).
    await asOwner(() => db.query(`UPDATE attempts SET created_at = $1 WHERE id IN ($2, $3)`, [new Date(clock).toISOString(), late.attemptId, never.attemptId]));
    const eye = service();
    clock += 5_000;
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    // One pairs three and a half minutes in, inside the lobby's time.
    clock += 205_000;
    const phone = (await claim((await link(late.token)).code)).json().eyeToken as string;
    expect((await call("POST", late.token, "/attempts/me/eye/confirm", { yes: true })).statusCode).toBe(200);
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    // The other never does: timed from the end of the lobby's time.
    clock += 2 * MINUTE;
    expect((await photo(phone)).statusCode).toBe(204);
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 1 });
    expect((await events(late.attemptId)).map((e) => e.kind)).toEqual(["third_eye_paired"]);
    expect((await events(never.attemptId)).map((e) => e.kind)).toEqual(["third_eye_lost"]);
  });

  it("does not take a phone just confirmed for lost, nor count a gap twice", async () => {
    const { token, attemptId, eyeToken } = await paired();
    await contest([attemptId]);
    const eye = service();
    expect((await photo(eyeToken)).statusCode).toBe(204);
    // Change phone; the new one is claimed a minute later and confirmed after the candidate looks at it.
    clock += 10_000;
    const dropped = clock;
    expect((await call("DELETE", token, "/attempts/me/eye")).statusCode).toBe(204);
    clock += 60_000;
    const next = (await claim((await link(token)).code, IPHONE, "new-phone")).json().eyeToken as string;
    clock += 10_000;
    // Room photos taken before the yes are not kept: the phone takes them again after it.
    expect((await photo(next, "room")).json()).toMatchObject({ error: "eye_pending" });
    clock += 90_000;
    expect((await call("POST", token, "/attempts/me/eye/confirm", { yes: true })).statusCode).toBe(200);
    const yes = clock;
    clock += 10_000;
    expect(await eye.sweep(org, "ct-1")).toEqual({ lost: 0, unpaired: 0 });
    clock += 10_000;
    expect((await photo(next, "room")).statusCode).toBe(204);
    const counts = await asOwner(
      async () => (await db.query<{ kind: string; n: number; away_ms: string; open_since: Date | null }>(`SELECT kind, n, away_ms, open_since FROM proctor_event_counts WHERE attempt_id = $1`, [attemptId])).rows,
    );
    const lost = counts.find((c) => c.kind === "third_eye_lost")!;
    // From the drop to the yes, once.
    expect({ n: lost.n, away: Number(lost.away_ms), open: lost.open_since }).toEqual({ n: 1, away: yes - dropped, open: null });
    const asRules: EventCounts = Object.fromEntries(counts.map((c) => [c.kind, { n: c.n, awayMs: Number(c.away_ms), openSince: c.open_since === null ? null : new Date(c.open_since).getTime() }]));
    expect(evaluateRules(asRules, { policy: null }, clock).filter((h) => h.kind === "third_eye")).toEqual([]);
  });
});

describe("the phone's name and code, as a person reads them", () => {
  it("names the browser and the device", () => {
    expect(phoneLabel(ANDROID)).toBe("Chrome on Android");
    expect(phoneLabel(IPHONE)).toBe("Safari on iPhone");
    expect(phoneLabel("Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36 Edg/131.0.0.0")).toBe("Edge on Windows");
    expect(phoneLabel("Mozilla/5.0 (Linux; Android 14; SM-S918B) AppleWebKit/537.36 (KHTML, like Gecko) SamsungBrowser/25.0 Chrome/121.0.0.0 Mobile Safari/537.36")).toBe(
      "Samsung Internet on Android",
    );
    expect(phoneLabel(undefined)).toBe("A browser on an unknown device");
  });

  it("reads a code typed loosely, and nothing else", () => {
    expect(EyeCodes.normalize("abcd-efghj-kmnpq")).toBe("ABCDEFGHJKMNPQ");
    expect(EyeCodes.normalize(" ABCD EFGHJ KMNPO ")).toBe("ABCDEFGHJKMNP0");
    expect(EyeCodes.normalize("ABCD-EFGHJ-KMNPU")).toBeNull();
    expect(EyeCodes.normalize("ABCD-EFGHJ-KMNP")).toBeNull();
    expect(EyeCodes.display("ABCDEFGHJKMNPQ")).toBe("ABCD-EFGHJ-KMNPQ");
    const codes = new EyeCodes(TOKEN_SECRET);
    expect(codes.make("WXYZ")).toMatch(/^WXYZ-[0-9A-HJKMNP-TV-Z]{5}-[0-9A-HJKMNP-TV-Z]{5}$/);
    expect(codes.hash("ABCDEFGHJKMNPQ")).not.toBe(new EyeCodes("c".repeat(40)).hash("ABCDEFGHJKMNPQ"));
  });
});
