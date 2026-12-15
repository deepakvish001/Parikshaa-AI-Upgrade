import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { attemptId, candidateId, examId, orgId } from "@parikshaa/core";
import { pgliteExecutor, type IdentityStore } from "@parikshaa/store";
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
const GUARDIAN_LINK = "gc_01JF3.k9Qe2Lr7Xw-Tz4Vb8Np6Ys1";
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
  // The guardian's own page, from the link sent to them: the link is the proof, no session (§12.2).
  { method: "GET", url: `${SITE}/guardian-consent/${GUARDIAN_LINK}`, signedIn: false },
  { method: "POST", url: `${SITE}/guardian-consent/${GUARDIAN_LINK}/agree`, body: { noticeVersion: 1, noticeHash: "c".repeat(64), guardian: true }, signedIn: false },
  { method: "POST", url: `${SITE}/guardian-consent/${GUARDIAN_LINK}/refuse`, signedIn: false },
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
  // The laptop's side of the phone camera (#75, #76, #86, #87) is built: contest-eye-routes.test.ts (lane C7).
];

const PHONE_ROUTES = [
  { method: "POST", url: "/eye/me/photos", body: { image: "x".repeat(200), kind: "phone" } },
  { method: "POST", url: "/eye/me/events", body: { kinds: ["phone_backgrounded"] } },
] as const;

/** Built by lane C1a (contest-routes.ts, contest-learner-routes.ts; tested in contest.test.ts): "METHOD url-prefix". */
const BUILT_C1A: readonly string[] = [
  "GET /contests",
  "POST /contests",
  `GET ${CONTEST}`,
  `PUT ${CONTEST}`,
  `POST ${CONTEST}/problems`,
  `PUT ${CONTEST}/problems/A`,
  `DELETE ${CONTEST}/problems/A`,
  `POST ${CONTEST}/problems/A/check`,
  `POST ${CONTEST}/problems/A/rejudge`,
  `POST ${CONTEST}/schedule`,
  `POST ${CONTEST}/unschedule`,
  `POST ${CONTEST}/cancel`,
  `POST ${CONTEST}/postpone`,
  `GET ${CONTEST}/registrations`,
  `POST ${CONTEST}/registrations/r1/disqualify`,
  `GET ${CONTEST}/board`,
  `GET ${CONTEST}/submissions`,
  `GET ${CONTEST}/submissions/s1`,
  `POST ${CONTEST}/submissions/s1/void`,
  `GET ${CONTEST}/judge`,
  `POST ${CONTEST}/results/publish`,
  `GET ${SITE}/proctored-contests`,
  `GET ${BRIEF}`,
  `POST ${BRIEF}/registration`,
  `DELETE ${BRIEF}/registration`,
  `POST ${BRIEF}/check`,
  `POST ${BRIEF}/enter`,
  `GET ${BRIEF}/board`,
  `GET ${BRIEF}/result`,
  `GET ${BRIEF}/guardian`,
  `POST ${BRIEF}/guardian`,
  `POST ${BRIEF}/guardian/resend`,
  `GET ${SITE}/guardian-consent/${GUARDIAN_LINK}`,
  `POST ${SITE}/guardian-consent/${GUARDIAN_LINK}/agree`,
  `POST ${SITE}/guardian-consent/${GUARDIAN_LINK}/refuse`,
  "GET /attempts/me/contest",
  "POST /attempts/me/contest/run",
  "POST /attempts/me/contest/submit",
  "GET /attempts/me/contest/submissions?letter=A",
  "GET /attempts/me/contest/board",
];
/**
 * Lane C1b's routes, built (contest-live-routes.test.ts tests what they do). Pausing, resuming, extending and ending
 * the whole contest answer with the contest's own view, C1a's, joined in contest-wiring.ts (contestView).
 */
const BUILT_C1B = new Set([
  `GET ${CONTEST}/live`,
  `POST ${CONTEST}/pause`,
  `POST ${CONTEST}/resume`,
  `POST ${CONTEST}/extend`,
  `POST ${CONTEST}/end`,
  `POST ${CONTEST}/announcements`,
  `POST ${ATT}/warnings`,
  `POST ${ATT}/pause`,
  `POST ${ATT}/resume`,
  `POST ${ATT}/extend`,
  `POST ${ATT}/reopen`,
  `POST ${ATT}/void`,
  `GET ${CONTEST}/candidates/a1`,
  `GET ${CONTEST}/clarifications`,
  `POST ${CONTEST}/clarifications/q1/answer`,
  "POST /attempts/me/contest/beat",
  "POST /attempts/me/contest/warnings/w1/ack",
  "POST /attempts/me/screen-snapshots",
  "POST /attempts/me/contest/clarifications",
  "GET /attempts/me/contest/clarifications",
]);
/** Lane C1c's routes (contest-review-routes.ts, integrity-learner-routes.ts), tested in integrity-routes.test.ts; the CSVs are C5a's. */
const builtByC1c = (url: string) => !url.endsWith(".csv") && (/\/(similarity|integrity)(\/|\?|$)/.test(url) || url === "/integrity/reviewers");

/** Built by lane C5a: the downloads made at once (contest-export-routes.test.ts tests what they do). */
const C5A_BUILT = /\/(board\.csv|board\.xlsx|registrations\.csv|submissions\.csv|similarity\.csv|integrity\.csv|clarifications\.csv|announcements\.csv|events\.csv|audit\.csv|code\.zip|data\.zip|report\.pdf)$/;

/** Staff routes a lane has built, by their path: each lane adds its own line (and tests the routes in its own file). */
const BUILT_STAFF: readonly RegExp[] = [
  // C5b: the export jobs (contest-export-job-routes.test.ts).
  /^\/contests\/[^/]+\/exports(\/|$)/,
];

/** Every lane's built routes: "METHOD url" (the url with or without its query), or a lane's own test of the route. */
const BUILT = new Set<string>([...BUILT_C1A, ...BUILT_C1B]);
const BUILT_BY: readonly ((route: { readonly method: string; readonly url: string }) => boolean)[] = [
  (route) => BUILT.has(`${route.method} ${route.url}`) || BUILT.has(`${route.method} ${route.url.replace(/\?.*$/, "")}`),
  (route) => builtByC1c(route.url),
  (route) => route.method === "GET" && C5A_BUILT.test(route.url),
  (route) => BUILT_STAFF.some((b) => b.test(route.url)),
];
const built = (route: { readonly method: string; readonly url: string }) => BUILT_BY.some((test) => test(route));

/** A lane that builds a route takes it off this list. The phone's are built (lane C7). */
const NOT_BUILT = {
  staff: STAFF_ROUTES.filter((r) => !built(r)),
  learner: LEARNER_ROUTES.filter((r) => !built(r)),
  attempt: ATTEMPT_ROUTES.filter((r) => !built(r)),
};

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
    for (const role of ["content_editor", "viewer", "reviewer", "recruiter", "invigilator", "author"] as const) {
      const key = await call("POST", "/api-keys", tokens["owner"]!, { name: `Key ${role}`, role });
      expect(key.statusCode, key.payload).toBe(201);
      tokens[`key:${role}`] = (key.json() as { secret: string }).secret;
    }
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

  it("asks content:read too to copy problems in: the tests come with them", async () => {
    // A content_editor key is refused before that (below); a person must hold both.
    const res = await call("POST", `${CONTEST}/problems`, tokens["key:content_editor"]!, { problems: [{ problemId: "p1", letter: "A", points: 100 }] });
    expect(res.statusCode, res.payload).toBe(403);
  });

  it("lets no API key reach a contest's staff routes, whatever its role: a contest is run by people (§5.1, D31)", async () => {
    // A content_editor key holds content:edit, which setting a contest up asks; it uploads bundles and nothing else.
    for (const route of STAFF_ROUTES) {
      const res = await call(route.method, route.url, tokens["key:content_editor"]!, route.body);
      expect(res.statusCode, `${route.method} ${route.url} ${res.payload}`).toBe(403);
    }
    for (const [method, url, body] of [
      ["POST", "/contests", STAFF_ROUTES[1]!.body],
      ["PUT", CONTEST, STAFF_ROUTES[3]!.body],
      ["PUT", `${CONTEST}/problems/A`, { points: 200 }],
      ["DELETE", `${CONTEST}/problems/A`, undefined],
    ] as const) {
      const res = await call(method, url, tokens["key:content_editor"]!, body);
      expect(res.json(), `${method} ${url}`).toEqual({ error: "forbidden", message: "A proctored contest is run by people in the console; an API key reaches none of its routes" });
    }
    // Keys whose roles hold attempt:read and attempt:review cannot read code, dossiers, cases or the wall one by one,
    // which a download would ask a person with two-step sign-in for.
    const evidence = [`${CONTEST}/live`, `${CONTEST}/submissions/s1`, `${CONTEST}/candidates/a1`, `${CONTEST}/integrity/k1`, `${CONTEST}/board`, "/contests"];
    for (const role of ["viewer", "reviewer", "recruiter", "invigilator", "author"]) {
      for (const url of evidence) expect((await call("GET", url, tokens[`key:${role}`]!)).statusCode, `${role} key ${url}`).toBe(403);
    }
  });

  it("asks contest:read of everyone, so a role that runs exams but not contests reaches none of a contest's", async () => {
    // A recruiter holds attempt:read, attempt:review and attempt:extend, which the wall, code, cases and warnings ask.
    const recruiter = tokens["recruiter"]!;
    const routes: readonly [string, string, object | undefined][] = [
      ["GET", `${CONTEST}/live`, undefined],
      ["GET", `${CONTEST}/submissions/s1`, undefined],
      ["GET", `${CONTEST}/candidates/a1`, undefined],
      ["GET", `${CONTEST}/integrity/k1`, undefined],
      ["POST", `${CONTEST}/pause`, reason],
      ["POST", `${CONTEST}/announcements`, { message: "Ten minutes left." }],
      ["POST", `${ATT}/warnings`, { message: "Keep your eyes on your screen." }],
    ];
    for (const [method, url, body] of routes) {
      const res = await call(method, url, recruiter, body);
      expect(res.statusCode, `${method} ${url}`).toBe(403);
      expect(res.json(), `${method} ${url}`).toMatchObject({ error: "forbidden", message: "This account does not have contest:read" });
    }
    // Those §5.1 gives contest:read keep what their roles allow.
    expect((await call("GET", `${CONTEST}/live`, tokens["invigilator"]!)).statusCode).toBe(404);
    expect((await call("POST", `${CONTEST}/pause`, tokens["invigilator"]!, reason)).statusCode).toBe(404);
    // Built by lane C1a: past the permission, there is no contest c1.
    expect((await call("GET", `${CONTEST}/submissions/s1`, tokens["viewer"]!)).statusCode).toBe(404);
    expect((await call("PUT", `${CONTEST}/problems/A`, tokens["content_editor"]!, { points: 200 })).statusCode).toBe(404);
  });

  it("refuses all_verdicts on a rated contest: each letter is a little of a hidden test's input (§5.5)", async () => {
    const draft = STAFF_ROUTES[1]!.body!;
    const rated = await call("POST", "/contests", tokens["owner"]!, { ...draft, feedback: "all_verdicts" });
    expect(rated.statusCode, rated.payload).toBe(400);
    expect(rated.payload).toContain("feedback_leaks_tests");
    expect((await call("POST", "/contests", tokens["owner"]!, { ...draft, feedback: "all_verdicts", rated: true })).statusCode).toBe(400);
    // Built by lane C1a: an unrated one, and a rated one telling the first failure, are made.
    expect((await call("POST", "/contests", tokens["owner"]!, { ...draft, slug: "weekly-unrated", feedback: "all_verdicts", rated: false })).statusCode).toBe(201);
    expect((await call("POST", "/contests", tokens["owner"]!, { ...draft, slug: "weekly-rated", feedback: "first_failure" })).statusCode).toBe(201);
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
    // Built by lane C1a: how long the bytes took.
    expect(upload.statusCode, upload.payload).toBe(200);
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
    for (const route of PHONE_ROUTES) {
      expect((await call(route.method, route.url, null, route.body)).statusCode, route.url).toBe(401);
      expect((await call(route.method, route.url, "an-eye-token", route.body)).json(), route.url).toMatchObject({ error: "invalid_eye_token" });
    }
    expect((await call("POST", "/eye/PRKS-ABCDEFGHJK/claim", null, { deviceId: "phone-12345" })).json()).toMatchObject({ error: "invalid_code" });
    // Only the phone's three kinds of event.
    expect((await call("POST", "/eye/me/events", "an-eye-token", { kinds: ["tab_hidden"] })).statusCode).toBe(400);
  });

  it("lets only the guardian's link agree or refuse: the learner's session has no way to", async () => {
    for (const url of [`${BRIEF}/guardian/consent`, `${BRIEF}/guardian/refuse`]) {
      expect((await call("POST", url, learner, { code: "123456", noticeVersion: 1, noticeHash: "c".repeat(64) })).statusCode, url).toBe(404);
    }
    // Agreeing says the notice as shown and that they are the learner's guardian, 18 or older.
    const agree = `${SITE}/guardian-consent/${GUARDIAN_LINK}/agree`;
    expect((await call("POST", agree, null, { noticeVersion: 1, noticeHash: "c".repeat(64) })).statusCode).toBe(400);
    expect((await call("POST", agree, null, { noticeVersion: 1, noticeHash: "c".repeat(64), guardian: false })).statusCode).toBe(400);
    expect((await call("GET", `${SITE}/guardian-consent/short`, null)).statusCode).toBe(400);
  });
});

describe("the limits on what a page, a phone and a link may ask (§5.3)", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let identity: IdentityStore;

  beforeEach(async () => {
    db = await freshDatabase();
    ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic }));
  });

  afterEach(async () => {
    vi.useRealTimers();
    await app.close();
    await db.close();
  });

  const claim = (code: string, remoteAddress: string) => app.inject({ method: "POST", url: `/eye/${code}/claim`, payload: { deviceId: "phone-12345" }, remoteAddress });

  it("lets a lab's phones, on one address, pair at once: sixty, then two a second", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    const codes: number[] = [];
    for (let i = 0; i < 62; i += 1) codes.push((await claim(`PRKS-ABCDEFG${String(i).padStart(3, "0")}`, "198.51.100.7")).statusCode);
    // A made-up code is refused as one (404 invalid_code), until the address has had its allowance.
    expect(codes.filter((c) => c === 404).length).toBe(60);
    expect(codes.slice(60)).toEqual([429, 429]);
    // Another address is not held up by it.
    expect((await claim("PRKS-ABCDEFGHJK", "203.0.113.200")).statusCode).toBe(404);
  });

  it("counts a phone's claims from one IPv6 /64 as one address, and one organisation's codes apart from another's", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    // One host rotating through its /64 is one address.
    const rotating: number[] = [];
    for (let i = 1; i <= 61; i += 1) rotating.push((await claim(`ABCD-ABCDEFG${String(i).padStart(3, "0")}`, `2001:db8:1:2::${i.toString(16)}`)).statusCode);
    expect(rotating.filter((c) => c === 404).length).toBe(60);
    expect(rotating[60]).toBe(429);
    // A flood of made-up codes with one organisation's prefix from many addresses meets 429 itself, for that
    // organisation's prefix only; a real code is looked up first and never held up (contest-eye-routes.test.ts).
    for (let n = 0; n < 2; n += 1) {
      for (let i = 0; i < 50; i += 1) await claim(`ABCD-FLOOD${n}${String(i).padStart(3, "0")}`, `2001:db8:9:${n + 10}::1`);
    }
    expect((await claim("ABCD-ABCDEFGHJK", "203.0.113.201")).statusCode).toBe(429);
    expect((await claim("PRKS-ABCDEFGHJK", "203.0.113.202")).statusCode).toBe(404);
  });

  it("opens an export's link once a second from one address, an IPv6 /64 as one", async () => {
    const token = "t".repeat(40);
    const first = await app.inject({ method: "GET", url: `/exports/${token}`, remoteAddress: "2001:db8:5:6::1" });
    const second = await app.inject({ method: "GET", url: `/exports/${token}`, remoteAddress: "2001:db8:5:6::2" });
    // Built (lane C5b): a link that is not one is refused, 401, once the limit lets it through.
    expect([first.statusCode, second.statusCode]).toEqual([401, 429]);
    expect(second.headers["retry-after"]).toBe("1");
    expect((await app.inject({ method: "GET", url: `/exports/${token}`, remoteAddress: "2001:db8:5:7::1" })).statusCode).toBe(401);
  });

  it("counts the brief and the board per learner when signed in, so a lab behind one address is not refused", async () => {
    const org = await addOrganisation(identity, "org-lab", "Lab College");
    await addStaff(identity, org, "owner@lab.test", "owner");
    await db.exec(`SET ROLE parikshaa_app`);
    const owner = await signIn(app, "owner@lab.test");
    expect((await app.inject({ method: "PUT", url: "/practice-admin/site", headers: bearer(owner), payload: { slug: "nit-practice", title: "Lab", welcome: "", open: true } })).statusCode).toBe(200);
    const learners: string[] = [];
    for (let i = 0; i < 10; i += 1) {
      const signup = await app.inject({ method: "POST", url: `${SITE}/signup`, payload: { name: `Learner ${i}`, email: `l${i}@lab.test`, password: "a long enough password" }, remoteAddress: `192.0.2.${i + 1}` });
      expect(signup.statusCode, signup.payload).toBe(201);
      learners.push((signup.json() as { token: string }).token);
    }
    // From here no bucket refills: what is counted is what the limits allow at once.
    vi.useFakeTimers({ toFake: ["Date"] });
    const lab = "198.51.100.7";
    const get = (url: string, token: string | null, remoteAddress = lab) => app.inject({ method: "GET", url, headers: token === null ? {} : bearer(token), remoteAddress });
    const codes: number[] = [];
    for (const token of learners) for (const url of [BRIEF, BRIEF, `${SITE}/proctored-contests`, `${BRIEF}/board`, `${BRIEF}/board`]) codes.push((await get(url, token)).statusCode);
    // Past the limits (built by lane C1a: no such contest here, 404; the list, 200).
    expect(codes.every((c) => c !== 429)).toBe(true);
    // Their result and where a guardian stands are counted apart.
    const mine: number[] = [];
    for (const url of [`${BRIEF}/result`, `${BRIEF}/guardian`, `${BRIEF}/result`, `${BRIEF}/guardian`]) mine.push((await get(url, learners[0]!)).statusCode);
    expect(mine.every((c) => c !== 429)).toBe(true);
    // Signed out, the address has an allowance of its own, an IPv6 /64 as one address.
    const signedOut: number[] = [];
    for (let i = 1; i <= 61; i += 1) signedOut.push((await get(BRIEF, null, `2001:db8:7:8::${i.toString(16)}`)).statusCode);
    expect(signedOut.filter((c) => c !== 429).length).toBe(60);
    expect(signedOut[60]).toBe(429);
    expect((await get(BRIEF, learners[1]!, "2001:db8:7:8::99")).statusCode).not.toBe(429);
  });

  it("takes a beat every five seconds, three at once", async () => {
    const token = await attemptToken();
    const beat = { deviceId, visible: true, focus: true, fullscreen: true, screenShare: false, cameraOn: false, face: null, eye: "none", online: true, queued: 0 };
    const codes: number[] = [];
    for (let i = 0; i < 4; i += 1) codes.push((await app.inject({ method: "POST", url: "/attempts/me/contest/beat", headers: bearer(token), payload: beat })).statusCode);
    // Built (C1b): an attempt that is not a contest's has no beat.
    expect(codes).toEqual([404, 404, 404, 429]);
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
    ({ app } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic, server: { contests: { sessionLock } } }));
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
