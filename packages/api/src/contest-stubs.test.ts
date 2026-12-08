import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it } from "vitest";
import { attemptId, candidateId, examId, orgId } from "@parikshaa/core";
import { pgliteExecutor } from "@parikshaa/store";
import { AttemptTokens } from "./auth.js";
import { ContestError } from "./contest-errors.js";
import { AttemptError } from "./service.js";
import type { AttemptSessionLock } from "./server.js";
import type { Permission } from "./staff-auth.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, TOKEN_SECRET, wire } from "./testing/harness.js";

/**
 * The proctored contest's routes as lane C0b leaves them (docs/learn/CONTEST.md §5.2, §8.2 C0b): each one in place,
 * with its schema, its permission and its limit, answering 501 not_built until its lane builds it. What stays true
 * after that is tested here too: who is refused, and the session lock's hook on every attempt request.
 *
 * A lane that builds a route takes it off NOT_BUILT (and tests what it does in its own file).
 */

const CONTEST = "/contests/c1";
const ATT = `${CONTEST}/attempts/a1`;
const SITE = "/practice/nit-practice";
const BRIEF = `${SITE}/proctored-contests/weekly-1`;
const reason = { reason: "Asked by the owner" };
const longReason = { reason: "Seen in the webcam photos at 10:42 and 10:51" };

interface StaffRoute {
  readonly method: "GET" | "POST" | "PUT" | "DELETE";
  readonly url: string;
  readonly permission: Permission;
  readonly body?: object;
}

/** Every staff route of a contest, with the permission its route asks first (§5.1, §5.2). */
const STAFF_ROUTES: readonly StaffRoute[] = [
  { method: "GET", url: "/contests", permission: "contest:read" },
  { method: "POST", url: "/contests", permission: "content:edit", body: { slug: "weekly-1", title: "Weekly 1", startsAt: "2027-01-10T10:00:00+05:30", endsAt: "2027-01-10T12:00:00+05:30", preset: "strict" } },
  { method: "GET", url: CONTEST, permission: "contest:read" },
  { method: "PUT", url: CONTEST, permission: "content:edit", body: { seen: "2026-12-08T10:00:00.000Z", title: "Weekly 1 (Div 2)" } },
  { method: "POST", url: `${CONTEST}/problems`, permission: "content:edit", body: { problems: [{ problemId: "p1", letter: "A", points: 100 }] } },
  { method: "PUT", url: `${CONTEST}/problems/A`, permission: "content:edit", body: { points: 200 } },
  { method: "DELETE", url: `${CONTEST}/problems/A`, permission: "content:edit" },
  { method: "POST", url: `${CONTEST}/problems/A/check`, permission: "content:read", body: { language: "cpp", source: "int main() {}" } },
  { method: "POST", url: `${CONTEST}/problems/A/rejudge`, permission: "content:publish", body: reason },
  { method: "POST", url: `${CONTEST}/schedule`, permission: "content:publish" },
  { method: "POST", url: `${CONTEST}/unschedule`, permission: "content:publish" },
  { method: "POST", url: `${CONTEST}/cancel`, permission: "content:publish", body: reason },
  { method: "POST", url: `${CONTEST}/postpone`, permission: "content:publish", body: { minutes: 30, ...reason } },
  { method: "GET", url: `${CONTEST}/registrations`, permission: "contest:read" },
  { method: "POST", url: `${CONTEST}/registrations/r1/disqualify`, permission: "attempt:void", body: reason },
  { method: "GET", url: `${CONTEST}/board`, permission: "contest:read" },
  { method: "GET", url: `${CONTEST}/submissions`, permission: "attempt:review" },
  { method: "GET", url: `${CONTEST}/submissions/s1`, permission: "attempt:review" },
  { method: "POST", url: `${CONTEST}/submissions/s1/void`, permission: "attempt:void", body: reason },
  { method: "GET", url: `${CONTEST}/judge`, permission: "contest:read" },
  { method: "POST", url: `${CONTEST}/results/publish`, permission: "content:publish" },
  { method: "GET", url: `${CONTEST}/live`, permission: "attempt:read" },
  { method: "POST", url: `${CONTEST}/announcements`, permission: "attempt:extend", body: { message: "Problem C's sample 2 is fixed." } },
  { method: "POST", url: `${ATT}/warnings`, permission: "attempt:extend", body: { preset: "eyes", message: "Keep your eyes on your screen." } },
  { method: "POST", url: `${CONTEST}/pause`, permission: "attempt:extend", body: reason },
  { method: "POST", url: `${CONTEST}/resume`, permission: "attempt:extend", body: reason },
  { method: "POST", url: `${ATT}/pause`, permission: "attempt:extend", body: reason },
  { method: "POST", url: `${ATT}/resume`, permission: "attempt:extend", body: reason },
  { method: "POST", url: `${CONTEST}/extend`, permission: "attempt:extend", body: { minutes: 10, ...reason } },
  { method: "POST", url: `${ATT}/extend`, permission: "attempt:extend", body: { minutes: 10, ...reason } },
  { method: "POST", url: `${ATT}/reopen`, permission: "attempt:extend", body: { minutes: 10, ...reason } },
  { method: "POST", url: `${CONTEST}/end`, permission: "content:publish", body: reason },
  { method: "POST", url: `${ATT}/void`, permission: "attempt:void", body: reason },
  { method: "GET", url: `${CONTEST}/candidates/a1`, permission: "attempt:read" },
  { method: "GET", url: `${CONTEST}/clarifications?open=true`, permission: "attempt:read" },
  { method: "POST", url: `${CONTEST}/clarifications/q1/answer`, permission: "attempt:extend", body: { answer: "Yes, n can be 1.", toAll: true } },
  { method: "GET", url: `${CONTEST}/similarity`, permission: "attempt:review" },
  { method: "POST", url: `${CONTEST}/similarity/run`, permission: "attempt:review" },
  { method: "PUT", url: `${CONTEST}/similarity/A/s1/s2`, permission: "integrity:decide", body: { decision: "cleared", reason: "The same fast-IO template, nothing more." } },
  { method: "GET", url: `${CONTEST}/integrity`, permission: "attempt:review" },
  { method: "POST", url: `${CONTEST}/integrity`, permission: "attempt:extend", body: { attemptId: "a1", summary: "Looked down at a phone twice.", evidence: [] } },
  { method: "GET", url: `${CONTEST}/integrity/k1`, permission: "attempt:review" },
  { method: "POST", url: `${CONTEST}/integrity/k1/decision`, permission: "integrity:decide", body: { outcome: "confirm", ...longReason } },
  { method: "POST", url: `${CONTEST}/integrity/k1/countersign`, permission: "integrity:decide", body: { agree: true, reason: "The photos show it." } },
  { method: "POST", url: `${CONTEST}/integrity/k1/appeal-decision`, permission: "integrity:decide", body: { outcome: "upheld", ...longReason } },
  { method: "GET", url: "/integrity/reviewers", permission: "contest:read" },
  { method: "PUT", url: "/integrity/reviewers", permission: "org:manage", body: { minReviewers: 1 } },
  ...["board.csv", "board.xlsx", "registrations.csv", "submissions.csv", "similarity.csv", "integrity.csv", "clarifications.csv", "announcements.csv"].map(
    (file): StaffRoute => ({ method: "GET", url: `${CONTEST}/${file}`, permission: "contest:export" }),
  ),
  ...["events.csv", "audit.csv", "code.zip", "data.zip", "candidates/a1/report.pdf"].map((file): StaffRoute => ({ method: "GET", url: `${CONTEST}/${file}`, permission: "contest:export_evidence" })),
  { method: "POST", url: `${CONTEST}/exports`, permission: "contest:export_evidence", body: { kind: "data" } },
  { method: "GET", url: `${CONTEST}/exports`, permission: "contest:export_evidence" },
  { method: "GET", url: `${CONTEST}/exports/j1`, permission: "contest:export_evidence" },
  { method: "POST", url: `${CONTEST}/exports/j1/link`, permission: "contest:export_evidence" },
  { method: "DELETE", url: `${CONTEST}/exports/j1`, permission: "contest:export_evidence" },
];

/** A role without the permission, for each the routes ask (staff-auth.ts GRANTS). */
const LACKS: Readonly<Record<string, string>> = {
  "contest:read": "recruiter",
  "content:edit": "invigilator",
  "content:read": "invigilator",
  "content:publish": "invigilator",
  "attempt:void": "invigilator",
  "attempt:read": "content_editor",
  "attempt:extend": "viewer",
  "attempt:review": "invigilator",
  "integrity:decide": "content_reviewer",
  "contest:export": "invigilator",
  "contest:export_evidence": "content_reviewer",
  "org:manage": "reviewer",
};

const deviceId = "tab-0b3c9d2e";
const LEARNER_ROUTES: readonly { readonly method: "GET" | "POST" | "DELETE"; readonly url: string; readonly body?: object; readonly signedIn: boolean }[] = [
  { method: "GET", url: `${SITE}/proctored-contests`, signedIn: false },
  { method: "GET", url: BRIEF, signedIn: false },
  { method: "POST", url: `${BRIEF}/registration`, body: { displayName: "Asha K", adult: true, rulesVersion: "a".repeat(64) }, signedIn: true },
  { method: "DELETE", url: `${BRIEF}/registration`, signedIn: true },
  {
    method: "POST",
    url: `${BRIEF}/check`,
    body: { ok: true, items: [{ key: "camera", status: "pass" }], browser: "Chrome 131", screenWidth: 1440, latencyMs: 40, uploadKbps: 5000 },
    signedIn: true,
  },
  { method: "POST", url: `${BRIEF}/enter`, body: { deviceId, camera: true, consent: { noticeVersion: 1, noticeHash: "b".repeat(64) } }, signedIn: true },
  { method: "GET", url: `${BRIEF}/board`, signedIn: false },
  { method: "GET", url: `${BRIEF}/result`, signedIn: true },
  { method: "GET", url: `${BRIEF}/guardian`, signedIn: true },
  { method: "POST", url: `${BRIEF}/guardian`, body: { channel: "email", contact: "parent@example.com", guardianName: "Meena K" }, signedIn: true },
  { method: "POST", url: `${BRIEF}/guardian/resend`, signedIn: true },
  { method: "POST", url: `${BRIEF}/guardian/consent`, body: { code: "123456", noticeVersion: 1, noticeHash: "c".repeat(64) }, signedIn: true },
  { method: "POST", url: `${BRIEF}/guardian/refuse`, signedIn: true },
  { method: "GET", url: `${SITE}/integrity`, signedIn: true },
  { method: "GET", url: `${SITE}/integrity/k1`, signedIn: true },
  { method: "GET", url: `${SITE}/integrity/k1/evidence/m1`, signedIn: true },
  { method: "POST", url: `${SITE}/integrity/k1/appeal`, body: { body: "I was reading the statement aloud to myself." }, signedIn: true },
];

const ATTEMPT_ROUTES: readonly { readonly method: "GET" | "POST" | "DELETE"; readonly url: string; readonly body?: object }[] = [
  { method: "GET", url: "/attempts/me/contest" },
  {
    method: "POST",
    url: "/attempts/me/contest/beat",
    body: { deviceId, visible: true, focus: true, fullscreen: true, screenShare: true, cameraOn: true, face: "one", eye: "none", online: true, queued: 0, letter: "B" },
  },
  { method: "POST", url: "/attempts/me/contest/run", body: { letter: "A", language: "cpp", source: "int main() {}", input: "1 2\n" } },
  { method: "POST", url: "/attempts/me/contest/submit", body: { letter: "A", language: "cpp", source: "int main() {}" } },
  { method: "GET", url: "/attempts/me/contest/submissions?letter=A" },
  { method: "GET", url: "/attempts/me/contest/board" },
  { method: "POST", url: "/attempts/me/contest/warnings/w1/ack" },
  { method: "POST", url: "/attempts/me/screen-snapshots", body: { image: "x".repeat(200), trigger: "event:blur" } },
  { method: "POST", url: "/attempts/me/contest/clarifications", body: { letter: "A", question: "Can n be 1?" } },
  { method: "GET", url: "/attempts/me/contest/clarifications" },
  { method: "POST", url: "/attempts/me/eye-link" },
  { method: "GET", url: "/attempts/me/eye" },
  { method: "POST", url: "/attempts/me/eye/confirm", body: { yes: true } },
  { method: "DELETE", url: "/attempts/me/eye" },
];

const PHONE_ROUTES = [
  { method: "POST", url: "/eye/me/photos", body: { image: "x".repeat(200), kind: "phone" } },
  { method: "POST", url: "/eye/me/events", body: { kinds: ["phone_backgrounded"] } },
] as const;

/** A lane that builds a route takes it off this list. */
const NOT_BUILT = { staff: STAFF_ROUTES, learner: LEARNER_ROUTES, attempt: ATTEMPT_ROUTES, phone: PHONE_ROUTES };

const attemptToken = () =>
  new AttemptTokens(TOKEN_SECRET).issue({ orgId: orgId("org-a"), attemptId: attemptId("a1"), examId: examId("e1"), candidateId: candidateId("learner:l1") }, 3600);

describe("the proctored contest's routes, before their lanes build them", () => {
  let db: PGlite;
  let app: FastifyInstance;
  const tokens: Record<string, string> = {};
  let learner = "";

  const call = (method: string, url: string, token: string | null, body?: object, headers: Record<string, string> = {}) =>
    app.inject({ method: method as "GET", url, headers: { ...(token === null ? {} : bearer(token)), ...headers }, ...(body === undefined ? {} : { payload: body }) });

  beforeAll(async () => {
    db = await freshDatabase();
    let identity;
    ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic }));
    const org = await addOrganisation(identity, "org-a", "NIT Trichy");
    const roles = ["owner", "recruiter", "invigilator", "content_editor", "viewer", "reviewer", "content_reviewer"] as const;
    for (const role of roles) await addStaff(identity, org, `${role}@nit.test`, role);
    // A second owner, who has not turned two-step sign-in on.
    await addStaff(identity, org, "owner2@nit.test", "owner");
    await db.exec(`SET ROLE parikshaa_app`);
    for (const role of roles) tokens[role] = await signIn(app, `${role}@nit.test`);
    tokens["owner:one-step"] = await signIn(app, "owner2@nit.test");
    // The downloads and decisions are a person's with two-step sign-in (§5.1): those who have them, signed in so.
    for (const role of ["owner", "reviewer", "content_reviewer"] as const) await enrolTotp(app, tokens[role]!);
    const site = await call("PUT", "/practice-admin/site", tokens["owner"]!, { slug: "nit-practice", title: "NIT Practice", welcome: "", open: true });
    expect(site.statusCode, site.payload).toBe(200);
    const signup = await call("POST", `${SITE}/signup`, null, { name: "Asha", email: "asha@example.com", password: "a long enough password" });
    expect(signup.statusCode, signup.payload).toBe(201);
    learner = (signup.json() as { token: string }).token;
    const key = await call("POST", "/api-keys", tokens["owner"]!, { name: "Uploads", role: "content_editor" });
    expect(key.statusCode, key.payload).toBe(201);
    tokens["key:content_editor"] = (key.json() as { secret: string }).secret;
  });

  afterAll(async () => {
    await app.close();
    await db.close();
  });

  it("refuses every staff route to someone not signed in, and to a role without its permission", async () => {
    for (const route of STAFF_ROUTES) {
      const anonymous = await call(route.method, route.url, null, route.body);
      expect(anonymous.statusCode, `${route.method} ${route.url} ${anonymous.payload}`).toBe(401);
      const role = LACKS[route.permission]!;
      const refused = await call(route.method, route.url, tokens[role]!, route.body);
      expect(refused.statusCode, `${role} ${route.method} ${route.url} ${refused.payload}`).toBe(403);
    }
  });

  it("answers 501 not_built to someone who may, on every staff route", async () => {
    for (const route of NOT_BUILT.staff) {
      const res = await call(route.method, route.url, tokens["owner"]!, route.body);
      expect(res.statusCode, `${route.method} ${route.url} ${res.payload}`).toBe(501);
      expect(res.json()).toMatchObject({ error: "not_built" });
    }
  });

  it("asks a second factor of an owner where downloads and decisions need one", async () => {
    const plain = tokens["owner:one-step"]!;
    for (const url of [`${CONTEST}/board.csv`, `${CONTEST}/events.csv`]) {
      const res = await call("GET", url, plain);
      expect(res.statusCode, url).toBe(403);
      expect(res.json()).toMatchObject({ error: "two_factor_required" });
    }
    const decide = await call("POST", `${CONTEST}/integrity/k1/decision`, plain, { outcome: "clear", ...longReason });
    expect(decide.json()).toMatchObject({ error: "two_factor_required" });
  });

  it("asks content:read too to copy problems in, which a content_editor key lacks: the tests come with them", async () => {
    const res = await call("POST", `${CONTEST}/problems`, tokens["key:content_editor"]!, { problems: [{ problemId: "p1", letter: "A", points: 100 }] });
    expect(res.statusCode, res.payload).toBe(403);
  });

  it("asks an owner who may decide cases to set the number of reviewers", async () => {
    const res = await call("PUT", "/integrity/reviewers", tokens["owner:one-step"]!, { minReviewers: 1 });
    expect(res.json()).toMatchObject({ error: "two_factor_required" });
  });

  it("validates bodies by the contract before anything else", async () => {
    const owner = tokens["owner"]!;
    const cases: readonly [string, string, object][] = [
      ["POST", "/contests", { slug: "Weekly 1", title: "x", startsAt: "2027-01-10T10:00:00+05:30", endsAt: "2027-01-10T12:00:00+05:30", preset: "strict" }],
      ["POST", "/contests", { slug: "weekly-1", title: "x", startsAt: "tomorrow", endsAt: "2027-01-10T12:00:00+05:30", preset: "strict" }],
      ["POST", `${CONTEST}/postpone`, { minutes: 2, ...reason }],
      ["POST", `${CONTEST}/integrity/k1/decision`, { outcome: "confirm", reason: "too short" }],
      ["PUT", "/integrity/reviewers", { minReviewers: 4 }],
      ["POST", `${CONTEST}/exports`, { kind: "photos" }],
    ];
    for (const [method, url, body] of cases) expect((await call(method, url, owner, body)).statusCode, `${method} ${url}`).toBe(400);
    const registration = await call("POST", `${BRIEF}/registration`, learner, { displayName: "Asha K", adult: true, rulesVersion: "not a hash" });
    expect(registration.statusCode).toBe(400);
    const submit = await call("POST", "/attempts/me/contest/submit", await attemptToken(), { letter: "AB", language: "cpp", source: "" });
    expect(submit.statusCode).toBe(400);
  });

  it("asks a learner to sign in where it is theirs, and answers 501 not_built when they have", async () => {
    for (const route of NOT_BUILT.learner) {
      const anonymous = await call(route.method, route.url, null, route.body);
      expect(anonymous.statusCode, `${route.method} ${route.url} ${anonymous.payload}`).toBe(route.signedIn ? 401 : 501);
      const res = await call(route.method, route.url, learner, route.body);
      expect(res.statusCode, `${route.method} ${route.url} ${res.payload}`).toBe(501);
    }
    const upload = await app.inject({ method: "POST", url: `${BRIEF}/check/upload`, headers: { ...bearer(learner), "content-type": "application/octet-stream" }, payload: Buffer.alloc(64 * 1024, 7) });
    expect(upload.statusCode, upload.payload).toBe(501);
    const tooBig = await app.inject({ method: "POST", url: `${BRIEF}/check/upload`, headers: { ...bearer(learner), "content-type": "application/octet-stream" }, payload: Buffer.alloc(600 * 1024, 7) });
    expect(tooBig.statusCode).toBe(413);
    expect((await call("GET", "/practice/nowhere/proctored-contests", null)).statusCode).toBe(404);
  });

  it("asks a candidate's token on the attempt's routes, and answers 501 not_built with one", async () => {
    const token = await attemptToken();
    for (const route of NOT_BUILT.attempt) {
      const anonymous = await call(route.method, route.url, null, route.body);
      expect(anonymous.statusCode, `${route.method} ${route.url}`).toBe(401);
      const res = await call(route.method, route.url, token, route.body, { "x-parikshaa-device": deviceId });
      expect(res.statusCode, `${route.method} ${route.url} ${res.payload}`).toBe(501);
    }
  });

  it("asks the phone's token on its routes; the claim is open, its code the proof", async () => {
    for (const route of NOT_BUILT.phone) {
      expect((await call(route.method, route.url, null, route.body)).statusCode, route.url).toBe(401);
      expect((await call(route.method, route.url, "an-eye-token", route.body)).statusCode, route.url).toBe(501);
    }
    expect((await call("POST", "/eye/PRKS-ABCDEFGHJK/claim", null, { deviceId: "phone-12345" })).statusCode).toBe(501);
    // Only the phone's three kinds of event.
    expect((await call("POST", "/eye/me/events", "an-eye-token", { kinds: ["tab_hidden"] })).statusCode).toBe(400);
  });
});

describe("the limits on what a page, a phone and a link may ask (§5.3)", () => {
  let db: PGlite;
  let app: FastifyInstance;

  beforeEach(async () => {
    db = await freshDatabase();
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic }));
  });

  afterEach(async () => {
    await app.close();
    await db.close();
  });

  it("lets one address claim five phone codes a minute", async () => {
    const codes: number[] = [];
    for (let i = 0; i < 7; i += 1) codes.push((await app.inject({ method: "POST", url: `/eye/PRKS-ABCDEFGH${i}K/claim`, payload: { deviceId: "phone-12345" } })).statusCode);
    expect(codes).toEqual([501, 501, 501, 501, 501, 429, 429]);
  });

  it("opens an export's link once a second from one address", async () => {
    const token = "t".repeat(40);
    const first = await app.inject({ method: "GET", url: `/exports/${token}` });
    const second = await app.inject({ method: "GET", url: `/exports/${token}` });
    expect([first.statusCode, second.statusCode]).toEqual([501, 429]);
    expect(second.headers["retry-after"]).toBe("1");
  });

  it("takes a beat every five seconds, three at once", async () => {
    const token = await attemptToken();
    const beat = { deviceId, visible: true, focus: true, fullscreen: true, screenShare: false, cameraOn: false, face: null, eye: "none", online: true, queued: 0 };
    const codes: number[] = [];
    for (let i = 0; i < 4; i += 1) codes.push((await app.inject({ method: "POST", url: "/attempts/me/contest/beat", headers: bearer(token), payload: beat })).statusCode);
    expect(codes).toEqual([501, 501, 501, 429]);
  });
});

describe("the session lock's hook on every attempt request (§5.9)", () => {
  let db: PGlite;
  let app: FastifyInstance;
  const seen: { attemptId: string; device: string | undefined; userAgent: string | undefined }[] = [];
  const sessionLock: AttemptSessionLock = {
    check: async (claims, device, _ip, userAgent) => {
      seen.push({ attemptId: claims.attemptId, device, userAgent });
      if (device === "copied-device") return { status: 409, error: "session_superseded", message: "This contest is open on another device" };
      if (claims.attemptId === attemptId("a-disqualified")) return { status: 403, error: "disqualified", message: "Disqualified" };
      // What a contest's services throw reaches the page as they say it (contest-errors.ts).
      if (device === "throws-contest") throw new ContestError(409, "device_in_use", "Open on another device", { since: "2027-01-10T04:20:00.000Z", sameNetwork: true });
      if (device === "throws-paused") throw new AttemptError("contest_paused" as AttemptError["code"], "The contest is paused");
      if (device === "throws-other") throw new AttemptError("invalid_state", "Not now");
      return null;
    },
  };

  beforeEach(async () => {
    seen.length = 0;
    db = await freshDatabase();
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, server: { sessionLock } }));
  });

  afterEach(async () => {
    await app.close();
    await db.close();
  });

  it("hands each request's device and browser to the lock, and sends its refusal", async () => {
    const token = await attemptToken();
    const ok = await app.inject({ method: "GET", url: "/attempts/me/contest", headers: { ...bearer(token), "x-parikshaa-device": deviceId, "user-agent": "Chrome/131" } });
    expect(ok.statusCode).toBe(501);
    expect(seen).toEqual([{ attemptId: "a1", device: deviceId, userAgent: "Chrome/131" }]);

    // The exam's own attempt routes too: a copied token on another device is refused there as well.
    for (const url of ["/attempts/me/contest", "/attempts/me/announcements"]) {
      const copied = await app.inject({ method: "GET", url, headers: { ...bearer(token), "x-parikshaa-device": "copied-device" } });
      expect(copied.statusCode, url).toBe(409);
      expect(copied.json()).toEqual({ error: "session_superseded", message: "This contest is open on another device" });
    }

    const disqualified = await new AttemptTokens(TOKEN_SECRET).issue({ orgId: orgId("org-a"), attemptId: attemptId("a-disqualified"), examId: examId("e1"), candidateId: candidateId("learner:l2") }, 3600);
    const refused = await app.inject({ method: "POST", url: "/attempts/me/contest/submit", headers: bearer(disqualified), payload: { letter: "A", language: "cpp", source: "int main() {}" } });
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toMatchObject({ error: "disqualified" });
  });

  it("answers a contest's refusal with its own status and detail, and an attempt's contest codes with theirs", async () => {
    const token = await attemptToken();
    const ask = (device: string) => app.inject({ method: "GET", url: "/attempts/me/contest", headers: { ...bearer(token), "x-parikshaa-device": device } });

    // Its detail goes only where the route's schema for that status names it (enter's 409 does); here it is dropped.
    const inUse = await ask("throws-contest");
    expect(inUse.statusCode).toBe(409);
    expect(inUse.json()).toEqual({ error: "device_in_use", message: "Open on another device" });

    const paused = await ask("throws-paused");
    expect(paused.statusCode).toBe(423);
    expect(paused.json()).toEqual({ error: "contest_paused", message: "The contest is paused" });

    // An exam's own codes keep their statuses.
    expect((await ask("throws-other")).statusCode).toBe(409);
  });

  it("is not asked before the token is checked", async () => {
    const res = await app.inject({ method: "GET", url: "/attempts/me/contest", headers: { ...bearer("not-a-token"), "x-parikshaa-device": deviceId } });
    expect(res.statusCode).toBe(401);
    expect(seen).toEqual([]);
  });
});
