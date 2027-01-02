import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import { orgId, type OrgId } from "@parikshaa/core";
import { pgliteExecutor, type ApiKeyRole, type IdentityStore, type StaffRole } from "@parikshaa/store";
import {
  can,
  digest,
  hashPassword,
  NEEDS_TWO_FACTOR,
  permissionsOf,
  refusalOf,
  SIGN_IN_AGAIN_MESSAGE,
  SIGN_IN_AGAIN_DESK_MESSAGE,
  TWO_FACTOR_DESK_MESSAGE,
  TWO_FACTOR_MESSAGE,
  waitingOnEmail,
  waitingOnTwoFactor,
  type Actor,
  type Permission,
} from "./staff-auth.js";
import { bundleJson, mcqItem } from "./testing/content-fixtures.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, PASSWORD, signIn, wire } from "./testing/harness.js";
import { stepAt, totpCode } from "./totp.js";

/**
 * Learn content's own roles and two-step sign-in (docs/learn/launch/PLAN.md
 * P06; F4 §3.8 with F4-A1, A2, A3): who may read, edit, review, publish,
 * delete and export; and every older Learn-content write off the exam write
 * permission (VS6).
 */

const ORG: OrgId = orgId("acme");
const LEARNER_SECRET = "a learner's long enough secret";
const CONTENT: readonly Permission[] = ["content:read", "content:edit", "content:review", "content:publish", "content:delete", "content:export"];
const user = (role: StaffRole, extra: Partial<Extract<Actor, { kind: "user" }>> = {}): Actor => ({
  kind: "user",
  id: `u-${role}`,
  orgId: ORG,
  role,
  name: role,
  email: `${role}@acme.test`,
  totpEnabled: true,
  twoStep: true,
  ...extra,
});
const key = (role: ApiKeyRole): Actor => ({ kind: "api_key", id: `k-${role}`, orgId: ORG, role, name: "Pipeline" });
const DESK: readonly Permission[] = ["community:moderate", "rewards:fulfil", "support:manage", "engage:manage"];
const contentOf = (actor: Actor) => CONTENT.filter((p) => can(actor, p));

describe("content permissions (F4 §3.8)", () => {
  it("go to each person's role as the table gives them, with two-step sign-in on", () => {
    const expected: Record<StaffRole, readonly Permission[]> = {
      owner: CONTENT,
      author: ["content:read", "content:edit"],
      reviewer: ["content:read"],
      content_editor: ["content:read", "content:edit"],
      content_reviewer: ["content:read", "content:review", "content:publish", "content:delete", "content:export"],
      viewer: [],
      invigilator: [],
      recruiter: [],
      hiring_manager: [],
      finance: [],
      moderator: [],
      support: [],
    };
    for (const [role, permissions] of Object.entries(expected)) expect(contentOf(user(role as StaffRole)), role).toEqual(permissions);
  });

  it("give a key only uploads and drafts, and only a content_editor key (D31)", () => {
    const expected: Record<ApiKeyRole, readonly Permission[]> = {
      content_editor: ["content:edit"],
      author: [],
      reviewer: [],
      viewer: [],
      invigilator: [],
      recruiter: [],
    };
    for (const [role, permissions] of Object.entries(expected)) expect(contentOf(key(role as ApiKeyRole)), role).toEqual(permissions);
  });

  it("give the two new roles nothing of exams or hiring (contests are Learn content's: CONTEST.md §5.1)", () => {
    expect(permissionsOf(user("content_editor"))).toEqual(["content:read", "content:edit", "contest:read"]);
    expect(permissionsOf(user("content_reviewer"))).toEqual(["content:read", "content:review", "content:publish", "content:delete", "content:export", "contest:read", "contest:export"]);
  });

  it("take Learn content away from the exam write permission: a recruiter keeps exams, loses content (VS6)", () => {
    expect(can(user("recruiter"), "exam:read")).toBe(true);
    expect(contentOf(user("recruiter"))).toEqual([]);
  });

  it("refuse publishing, review, delete and export without two-step sign-in, saying so (D32)", () => {
    expect([...NEEDS_TWO_FACTOR]).toEqual(["content:review", "content:publish", "content:delete", "content:export", "contest:export", "contest:export_evidence", "integrity:decide", ...DESK]);
    for (const role of ["owner", "content_reviewer"] as const) {
      const without = user(role, { totpEnabled: false, twoStep: false });
      expect(contentOf(without), role).toEqual(role === "owner" ? ["content:read", "content:edit"] : ["content:read"]);
      expect(waitingOnTwoFactor(without), role).toEqual(
        role === "owner" ? [...CONTENT.slice(2), "contest:export", "contest:export_evidence", "integrity:decide", ...DESK] : [...CONTENT.slice(2), "contest:export"],
      );
      expect(refusalOf(without, "content:publish")).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    }
    // An absent flag reads as off: fail closed.
    const { twoStep: _, ...unknown } = user("owner") as Extract<Actor, { kind: "user" }>;
    expect(can(unknown, "content:publish")).toBe(false);
    expect(waitingOnTwoFactor(user("owner"))).toEqual([]);
  });

  it("ask for a second factor of this sign-in, not of the account: set up but not used, it is refused and told to sign in again", () => {
    const enrolled = user("content_reviewer", { totpEnabled: true, twoStep: false });
    expect(can(enrolled, "content:publish")).toBe(false);
    expect(refusalOf(enrolled, "content:publish")).toEqual({ error: "two_factor_required", message: SIGN_IN_AGAIN_MESSAGE });
    expect(waitingOnTwoFactor(enrolled)).toEqual([...CONTENT.slice(2), "contest:export"]);
  });

  it("name the role, not the second factor, to someone whose role could never publish", () => {
    expect(refusalOf(user("content_editor", { totpEnabled: false, twoStep: false }), "content:publish")?.error).toBe("forbidden");
    expect(waitingOnTwoFactor(user("content_editor", { totpEnabled: false, twoStep: false }))).toEqual([]);
  });

  it("give Learn's service desk one step each, with two-step sign-in, and nothing else (ADMIN-PANEL §1)", () => {
    const steps = { moderator: "community:moderate", finance: "rewards:fulfil", support: "support:manage" } as const;
    for (const [role, step] of Object.entries(steps) as [keyof typeof steps, Permission][]) {
      expect(permissionsOf(user(role)), role).toEqual([step]);
      expect(refusalOf(user(role, { totpEnabled: false, twoStep: false }), step)).toEqual({ error: "two_factor_required", message: TWO_FACTOR_DESK_MESSAGE });
      expect(refusalOf(user(role, { totpEnabled: true, twoStep: false }), step)).toEqual({ error: "two_factor_required", message: SIGN_IN_AGAIN_DESK_MESSAGE });
      // The owner has all three; a content reviewer, a recruiter and a key none.
      expect(can(user("owner"), step)).toBe(true);
      for (const other of ["content_reviewer", "author", "recruiter", "viewer"] as const) expect(can(user(other), step), other).toBe(false);
      expect(can(key("author"), step)).toBe(false);
    }
  });

  it("wait, for publishing, deleting and exporting, until an owner's address is confirmed", () => {
    const unconfirmed = user("owner", { emailUnverified: true });
    expect(contentOf(unconfirmed)).toEqual(["content:read", "content:edit", "content:review"]);
    // Said as what it waits on, so a client names the address, not a role the owner already has.
    expect(waitingOnEmail(unconfirmed).filter((p) => p.startsWith("content:"))).toEqual(["content:publish", "content:delete", "content:export"]);
    expect(waitingOnTwoFactor(unconfirmed)).toEqual([]);
    expect(waitingOnEmail(user("owner"))).toEqual([]);
    // A role that never could is not waiting on anything.
    expect(waitingOnEmail(user("content_editor", { emailUnverified: true }))).toEqual([]);
  });

  it("never let a key review, publish, delete or export, whatever its role", () => {
    for (const p of NEEDS_TWO_FACTOR) for (const role of ["content_editor", "author", "recruiter"] as const) expect(can(key(role), p), `${role} ${p}`).toBe(false);
  });
});

describe("the content routes and the older Learn writes", () => {
  let db: PGlite;
  let app: FastifyInstance;
  let identity: IdentityStore;
  const tokens: Record<string, string> = {};
  const call = (method: "GET" | "POST" | "PUT" | "PATCH", token: string, url: string, payload?: object) =>
    app.inject({ method, url, headers: bearer(token), ...(payload === undefined ? {} : { payload }) });

  const TRACK = { title: "Arrays", description: "", published: false, modules: [] };
  const LESSON = { title: "Two pointers", body: "Walk from both ends.", estMinutes: 10, published: false };
  const CONTEST = { title: "Weekly 1", description: "", startsAt: "2026-12-01T10:00:00Z", endsAt: "2026-12-01T12:00:00Z", problemIds: ["p-1"] };
  type Write = readonly ["POST" | "PUT" | "PATCH", string, object | undefined];
  /** The older Learn-content writes (VS6, F4-A1), each with a body its schema accepts: people only. */
  const LEGACY: readonly Write[] = [
    ["POST", "/practice-admin/problems", { bankQuestionId: "q-1", published: false }],
    ["PATCH", "/practice-admin/problems/p-1", { title: "Renamed" }],
    ["POST", "/practice-admin/tracks", TRACK],
    ["PUT", "/practice-admin/tracks/t-1", TRACK],
    ["POST", "/practice-admin/lessons", LESSON],
    ["PUT", "/practice-admin/lessons/l-1", LESSON],
    ["PUT", "/practice-admin/lessons/l-1/quiz", { problemIds: [] }],
    ["PUT", "/practice-admin/potd/2026-12-01", { problemId: null }],
    // A starter pack's lessons, problems and track are shown at once.
    ["POST", "/practice-admin/starter-packs/sql-starter", undefined],
    // A contest puts its problems in front of learners when it starts, a hidden one included.
    ["POST", "/practice-admin/contests", CONTEST],
    ["PUT", "/practice-admin/contests/c-1", CONTEST],
  ];
  /** Every Learn-content write route: the older ones and the bulk upload's. */
  const WRITES: readonly Write[] = [
    ...LEGACY,
    ["POST", "/practice-admin/content/uploads", { name: "bundle.json", file: Buffer.from("{}").toString("base64") }],
    ["POST", "/practice-admin/content/publish", { upload: "no-such-upload" }],
  ];
  /** The older pages' reads: answer keys and solutions, for people (F4-A3). */
  const LEGACY_READS = [
    "/practice-admin/problems",
    "/practice-admin/tracks",
    "/practice-admin/lessons",
    "/practice-admin/lessons/l-1/quiz",
    "/practice-admin/potd",
    "/practice-admin/starter-packs",
    "/practice-admin/contests",
  ];
  const READS = [...LEGACY_READS, "/practice-admin/content/uploads"];

  beforeEach(async () => {
    db = await freshDatabase();
    ({ app, identity } = await wire(pgliteExecutor(db), { client: {} as unknown as Anthropic }));
    const org = await addOrganisation(identity, "acme", "Acme");
    for (const role of ["owner", "recruiter", "content_editor", "content_reviewer", "author", "viewer"] as const) {
      await addStaff(identity, org, `${role}@acme.test`, role);
      tokens[role] = await signIn(app, `${role}@acme.test`);
    }
    await db.exec(`SET ROLE parikshaa_app`);
    await enrolTotp(app, tokens["owner"]!);
    for (const role of ["author", "recruiter", "content_editor"] as const) {
      const made = await call("POST", tokens["owner"]!, "/api-keys", { name: `${role} key`, role });
      expect(made.statusCode, role).toBe(201);
      tokens[`key:${role}`] = (made.json() as { secret: string }).secret;
    }
  });

  afterEach(async () => {
    await app.close();
    await db.close();
  });

  it("refuse a recruiter and an author key on every Learn-content route (VS6, F4-A1)", async () => {
    for (const who of ["recruiter", "key:author", "key:recruiter", "viewer"]) {
      for (const [method, url, body] of WRITES) {
        const res = await call(method, tokens[who]!, url, body);
        expect(res.statusCode, `${who} ${method} ${url}`).toBe(403);
        expect(res.json().error, `${who} ${method} ${url}`).toBe("forbidden");
      }
      for (const url of READS) expect((await call("GET", tokens[who]!, url)).statusCode, `${who} GET ${url}`).toBe(403);
    }
  });

  it("let the owner with two-step sign-in past every route's permission", async () => {
    for (const [method, url, body] of WRITES) expect((await call(method, tokens["owner"]!, url, body)).statusCode, `${method} ${url}`).not.toBe(403);
    for (const url of READS) expect((await call("GET", tokens["owner"]!, url)).statusCode, url).not.toBe(403);
  });

  it("refuse a content reviewer without two-step sign-in, and allow them once it is on (D32)", async () => {
    const publish = () => call("POST", tokens["content_reviewer"]!, "/practice-admin/content/publish", { upload: "no-such-upload" });
    const refused = await publish();
    expect(refused.statusCode).toBe(403);
    expect(refused.json()).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    const potd = await call("PUT", tokens["content_reviewer"]!, "/practice-admin/potd/2026-12-01", { problemId: null });
    expect(potd.json().error).toBe("two_factor_required");
    const me = await call("GET", tokens["content_reviewer"]!, "/auth/me");
    expect(me.json().waitingOnTwoFactor).toEqual(["content:review", "content:publish", "content:delete", "content:export", "contest:export"]);

    await enrolTotp(app, tokens["content_reviewer"]!);
    expect((await publish()).statusCode).toBe(404);
    expect((await call("GET", tokens["content_reviewer"]!, "/auth/me")).json().waitingOnTwoFactor).toEqual([]);
    // A reviewer publishes; writing drafts is an editor's.
    expect((await call("POST", tokens["content_reviewer"]!, "/practice-admin/lessons", LESSON)).statusCode).toBe(403);
  });

  it("let a content editor write drafts but not show them to learners", async () => {
    const editor = tokens["content_editor"]!;
    const draft = await call("POST", editor, "/practice-admin/lessons", LESSON);
    expect(draft.statusCode).toBe(201);
    const id = (draft.json() as { id: string }).id;
    expect((await call("PUT", editor, `/practice-admin/lessons/${id}`, { ...LESSON, body: "Walk inwards." })).statusCode).toBe(200);
    const shown = await call("PUT", editor, `/practice-admin/lessons/${id}`, { ...LESSON, published: true });
    expect(shown.statusCode).toBe(403);
    expect(shown.json().error).toBe("forbidden");
    expect((await call("POST", editor, "/practice-admin/lessons", { ...LESSON, title: "Shown at once", published: true })).statusCode).toBe(403);
    expect((await call("POST", editor, "/practice-admin/tracks", TRACK)).statusCode).toBe(403);
    expect((await call("PUT", editor, "/practice-admin/potd/2026-12-01", { problemId: null })).statusCode).toBe(403);
    // Showing a problem: POST shows it unless it says hidden.
    expect((await call("POST", editor, "/practice-admin/problems", { bankQuestionId: "q-1" })).statusCode).toBe(403);
    expect((await call("PATCH", editor, "/practice-admin/problems/p-1", { published: true })).statusCode).toBe(403);
    expect((await call("PATCH", editor, "/practice-admin/problems/p-1", { title: "Renamed" })).statusCode).toBe(404);
    // A problem is a copy of a bank question, and the bank is the exams': an editor has none of it.
    const fromBank = await call("POST", editor, "/practice-admin/problems", { bankQuestionId: "q-1", published: false });
    expect(fromBank.statusCode).toBe(403);
    expect(fromBank.json()).toEqual({ error: "forbidden", message: "This account does not have exam:read_key" });
    expect((await call("POST", tokens["author"]!, "/practice-admin/problems", { bankQuestionId: "q-1", published: false })).statusCode).toBe(404);
  });

  it("hold the owner, too, to two-step sign-in for every step that reaches learners (O33)", async () => {
    const made = await call("POST", tokens["owner"]!, "/staff", { email: "second@acme.test", name: "Second", role: "owner", password: "a long enough password" });
    expect(made.statusCode).toBe(201);
    const owner = await signIn(app, "second@acme.test", "a long enough password");
    const refusals: readonly Write[] = [
      ["POST", "/practice-admin/content/publish", { upload: "no-such-upload" }],
      ["POST", "/practice-admin/tracks", TRACK],
      ["PUT", "/practice-admin/tracks/t-1", TRACK],
      ["PUT", "/practice-admin/potd/2026-12-01", { problemId: null }],
      ["POST", "/practice-admin/starter-packs/sql-starter", undefined],
      ["POST", "/practice-admin/lessons", { ...LESSON, published: true }],
      ["POST", "/practice-admin/problems", { bankQuestionId: "q-1" }],
      ["PATCH", "/practice-admin/problems/p-1", { published: true }],
      ["POST", "/practice-admin/contests", CONTEST],
      ["PUT", "/practice-admin/contests/c-1", CONTEST],
    ];
    for (const [method, url, body] of refusals) {
      const res = await call(method, owner, url, body);
      expect(res.statusCode, `${method} ${url}`).toBe(403);
      expect(res.json(), `${method} ${url}`).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    }
    // Drafts and reads need no second factor.
    expect((await call("POST", owner, "/practice-admin/lessons", LESSON)).statusCode).toBe(201);
    for (const url of READS) expect((await call("GET", owner, url)).statusCode, url).toBe(200);
    const me = (await call("GET", owner, "/auth/me")).json() as { permissions: string[]; waitingOnTwoFactor: string[] };
    expect(me.permissions).toEqual(expect.arrayContaining(["content:read", "content:edit"]));
    expect(me.permissions).not.toContain("content:publish");
    expect(me.waitingOnTwoFactor).toEqual(["content:review", "content:publish", "content:delete", "content:export", "contest:export", "contest:export_evidence", "integrity:decide", ...DESK]);
  });

  it("let the owner show a lesson an editor wrote", async () => {
    const id = ((await call("POST", tokens["content_editor"]!, "/practice-admin/lessons", LESSON)).json() as { id: string }).id;
    expect((await call("PUT", tokens["owner"]!, `/practice-admin/lessons/${id}`, { ...LESSON, published: true })).statusCode).toBe(200);
    // Learners see it now: its text, its quiz and hiding it are a publisher's.
    const editor = tokens["content_editor"]!;
    for (const [url, body] of [
      [`/practice-admin/lessons/${id}`, { ...LESSON, body: "Again.", published: true }],
      [`/practice-admin/lessons/${id}`, { ...LESSON, published: false }],
      [`/practice-admin/lessons/${id}/quiz`, { problemIds: [] }],
    ] as const) {
      const refused = await call("PUT", editor, url, body);
      expect(refused.statusCode, JSON.stringify(body)).toBe(403);
      expect(refused.json()).toEqual({ error: "forbidden", message: "This account does not have content:publish" });
    }
    const kept = ((await call("GET", editor, "/practice-admin/lessons")).json() as { lessons: { id: string; body: string; published: boolean }[] }).lessons.find((l) => l.id === id);
    expect(kept).toMatchObject({ body: LESSON.body, published: true });
    expect((await call("PUT", tokens["owner"]!, `/practice-admin/lessons/${id}`, { ...LESSON, body: "Again.", published: true })).statusCode).toBe(200);
    expect((await call("PUT", tokens["owner"]!, `/practice-admin/lessons/${id}/quiz`, { problemIds: [] })).statusCode).toBe(200);
    // Hidden again, it is the editor's to change.
    expect((await call("PUT", tokens["owner"]!, `/practice-admin/lessons/${id}`, { ...LESSON, published: false })).statusCode).toBe(200);
    expect((await call("PUT", editor, `/practice-admin/lessons/${id}`, { ...LESSON, body: "Once more." })).statusCode).toBe(200);
    expect((await call("PUT", editor, `/practice-admin/lessons/${id}/quiz`, { problemIds: [] })).statusCode).toBe(200);
  });

  it("ask the owner for two-step sign-in to change a lesson learners see, or its quiz", async () => {
    const shown = ((await call("POST", tokens["owner"]!, "/practice-admin/lessons", { ...LESSON, title: "Shown", published: true })).json() as { id: string }).id;
    expect((await call("POST", tokens["owner"]!, "/staff", { email: "second@acme.test", name: "Second", role: "owner", password: "a long enough password" })).statusCode).toBe(201);
    const second = await signIn(app, "second@acme.test", "a long enough password");
    for (const [url, body] of [
      [`/practice-admin/lessons/${shown}`, { ...LESSON, title: "Shown", body: "Again.", published: true }],
      [`/practice-admin/lessons/${shown}/quiz`, { problemIds: [] }],
    ] as const) {
      const refused = await call("PUT", second, url, body);
      expect(refused.statusCode, url).toBe(403);
      expect(refused.json(), url).toEqual({ error: "two_factor_required", message: TWO_FACTOR_MESSAGE });
    }
  });

  it("refuse every key on publishing, and on the older pages (D31)", async () => {
    const k = tokens["key:content_editor"]!;
    const publish = await call("POST", k, "/practice-admin/content/publish", { upload: "no-such-upload" });
    expect(publish.statusCode).toBe(403);
    expect(publish.json().error).toBe("forbidden");
    for (const [method, url, body] of LEGACY) expect((await call(method, k, url, body)).statusCode, `${method} ${url}`).toBe(403);
    for (const url of LEGACY_READS) expect((await call("GET", k, url)).statusCode, url).toBe(403);
  });

  it("let a content_editor key upload and read only its own uploads' reports", async () => {
    const k = tokens["key:content_editor"]!;
    const bundle = (slug: string) => ({ name: "bundle.json", file: Buffer.from(bundleJson([mcqItem({ slug })])).toString("base64") });
    const mine = await call("POST", k, "/practice-admin/content/uploads", bundle("apt-mine"));
    expect(mine.statusCode).toBe(201);
    const theirs = await call("POST", tokens["owner"]!, "/practice-admin/content/uploads", bundle("apt-theirs"));
    expect(theirs.statusCode).toBe(201);
    const listed = (await call("GET", k, "/practice-admin/content/uploads")).json() as { uploads: { id: string }[] };
    expect(listed.uploads.map((u) => u.id)).toEqual([mine.json().id]);
    expect((await call("GET", k, `/practice-admin/content/uploads/${mine.json().id}`)).statusCode).toBe(200);
    expect((await call("GET", k, `/practice-admin/content/uploads/${theirs.json().id}`)).statusCode).toBe(404);
    // A person with content:read sees both.
    const all = (await call("GET", tokens["content_reviewer"]!, "/practice-admin/content/uploads")).json() as { uploads: unknown[] };
    expect(all.uploads).toHaveLength(2);
  });

  it("never let a key be made a content reviewer", async () => {
    expect((await call("POST", tokens["owner"]!, "/api-keys", { name: "Reviewer", role: "content_reviewer" })).statusCode).toBe(400);
  });

  it("record who added a member of staff (VS29)", async () => {
    const made = await call("POST", tokens["owner"]!, "/staff", { email: "new@acme.test", name: "New", role: "content_reviewer", password: "a long enough password" });
    expect(made.statusCode).toBe(201);
    const rows = await db.query<{ created_by_id: string | null }>(`SELECT created_by_id FROM staff_users WHERE email = 'new@acme.test'`);
    const owner = await identity.findUserByEmail("owner@acme.test");
    expect(rows.rows[0]?.created_by_id).toBe(owner?.id);
  });

  it("leave a problem learners see to a publisher, and a hidden one to an editor", async () => {
    const owner = tokens["owner"]!;
    const editor = tokens["content_editor"]!;
    const q = await call("POST", owner, "/bank", { question: { kind: "mcq", stem: "Which is first?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }, difficulty: "easy" });
    const { id } = (await call("POST", owner, "/practice-admin/problems", { bankQuestionId: (q.json() as { id: string }).id, published: false })).json() as { id: string };
    const change = (who: string, body: object) => call("PATCH", who, `/practice-admin/problems/${id}`, body);
    expect((await change(editor, { title: "First of all" })).statusCode).toBe(200);
    expect((await change(editor, { title: "First of all", published: false })).statusCode).toBe(200);
    expect((await change(owner, { published: true })).statusCode).toBe(200);
    for (const body of [{ title: "Renamed" }, { editorial: "It is b." }, { title: "Renamed", published: true }, { published: false }]) {
      const refused = await change(editor, body);
      expect(refused.statusCode, JSON.stringify(body)).toBe(403);
      expect(refused.json()).toEqual({ error: "forbidden", message: "This account does not have content:publish" });
    }
    expect((await change(owner, { title: "Renamed" })).json()).toMatchObject({ title: "Renamed", published: true });
    expect((await change(owner, { published: false })).statusCode).toBe(200);
    expect((await change(editor, { title: "Once more" })).statusCode).toBe(200);
  });

  it("let only someone who may publish put a hidden problem in front of learners through a contest", async () => {
    const owner = tokens["owner"]!;
    expect((await call("PUT", owner, "/practice-admin/site", { slug: "acme-practice", title: "Acme Practice", welcome: "", open: true })).statusCode).toBe(200);
    const q = await call("POST", owner, "/bank", { question: { kind: "mcq", stem: "Secret draft question?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }, difficulty: "easy" });
    expect(q.statusCode).toBe(201);
    const made = await call("POST", owner, "/practice-admin/problems", { bankQuestionId: (q.json() as { id: string }).id, published: false, editorial: "The answer is b." });
    expect(made.statusCode).toBe(201);
    const hidden = made.json() as { id: string; slug: string };
    const running = (slug: string) => ({
      title: `Running ${slug}`,
      slug,
      description: "",
      startsAt: new Date(Date.now() - 60_000).toISOString(),
      endsAt: new Date(Date.now() + 3_600_000).toISOString(),
      problemIds: [hidden.id],
    });
    for (const [i, who] of ["recruiter", "author", "content_editor", "viewer", "key:author", "key:recruiter", "key:content_editor"].entries()) {
      const res = await call("POST", tokens[who]!, "/practice-admin/contests", running(`c-${i}`));
      expect(res.statusCode, who).toBe(403);
      expect(res.json().error, who).toBe("forbidden");
      const shown = await app.inject({ method: "GET", url: `/practice/acme-practice/problems/${hidden.slug}?contest=c-${i}` });
      expect(shown.statusCode, who).toBe(404);
      expect(shown.payload, who).not.toContain("Secret draft question");
    }
    // A contest of problems nobody has seen yet is what a contest is for: someone who may publish sets one.
    expect((await call("POST", owner, "/practice-admin/contests", running("weekly-1"))).statusCode).toBe(201);
    expect((await app.inject({ method: "GET", url: `/practice/acme-practice/problems/${hidden.slug}?contest=weekly-1` })).statusCode).toBe(200);
    // Changing it is the same step.
    const id = ((await call("GET", owner, "/practice-admin/contests")).json() as { contests: { id: string }[] }).contests[0]!.id;
    expect((await call("PUT", tokens["content_editor"]!, `/practice-admin/contests/${id}`, { ...running("weekly-1"), title: "Renamed" })).statusCode).toBe(403);
  });

  it("ask in a lesson's quiz only problems shown to learners, whoever set the quiz", async () => {
    const owner = tokens["owner"]!;
    const editor = tokens["content_editor"]!;
    expect((await call("PUT", owner, "/practice-admin/site", { slug: "acme-practice", title: "Acme Practice", welcome: "", open: true })).statusCode).toBe(200);
    const q = await call("POST", owner, "/bank", { question: { kind: "mcq", stem: "Secret draft question?", maxScore: 1, rubric: [], options: ["a", "b"], correctIndex: 1 }, difficulty: "easy" });
    const made = await call("POST", owner, "/practice-admin/problems", { bankQuestionId: (q.json() as { id: string }).id, published: false, editorial: "The answer is b." });
    const hidden = made.json() as { id: string; slug: string };
    const lesson = (await call("POST", owner, "/practice-admin/lessons", { ...LESSON, title: "Arrays" })).json() as { id: string; slug: string };
    // An editor may draft a quiz with a problem not shown yet: drafting is theirs.
    expect((await call("PUT", editor, `/practice-admin/lessons/${lesson.id}/quiz`, { problemIds: [hidden.id] })).statusCode).toBe(200);
    expect((await call("PUT", owner, `/practice-admin/lessons/${lesson.id}`, { ...LESSON, title: "Arrays", published: true })).statusCode).toBe(200);
    const signedUp = await app.inject({ method: "POST", url: "/practice/acme-practice/signup", payload: { name: "Asha", email: "asha@example.com", password: LEARNER_SECRET } });
    expect(signedUp.statusCode).toBe(201);
    const learner = (signedUp.json() as { token: string }).token;
    const view = () => app.inject({ method: "GET", url: `/practice/acme-practice/lessons/${lesson.slug}` });
    const handIn = () => call("POST", learner, `/practice/acme-practice/lessons/${lesson.slug}/quiz`, { answers: { [hidden.slug]: "0" } });

    // Not asked while it is hidden: neither its question nor, on handing in, its answer and editorial.
    expect((await view()).payload).not.toContain("Secret draft question");
    const refused = await handIn();
    expect(refused.statusCode).toBe(422);
    expect(refused.payload).not.toContain("The answer is b.");

    // Shown by someone who may publish: asked.
    expect((await call("PATCH", owner, `/practice-admin/problems/${hidden.id}`, { published: true })).statusCode).toBe(200);
    expect((await view()).payload).toContain("Secret draft question");
    expect((await handIn()).statusCode).toBe(200);

    // Taken down again: out of the quiz at once, though the quiz still names it.
    expect((await call("PATCH", owner, `/practice-admin/problems/${hidden.id}`, { published: false })).statusCode).toBe(200);
    expect((await view()).payload).not.toContain("Secret draft question");
    expect((await handIn()).payload).not.toContain("The answer is b.");
    expect((await call("GET", editor, `/practice-admin/lessons/${lesson.id}/quiz`)).json()).toEqual({ problemIds: [hidden.id] });
  });

  it("count a second factor for the sign-in that used it, not for every session of the account (D32)", async () => {
    const before = tokens["content_reviewer"]!;
    const publish = (token: string) => call("POST", token, "/practice-admin/content/publish", { upload: "no-such-upload" });
    // Turned on from another session, without the password: neither session has shown both factors.
    const other = await signIn(app, "content_reviewer@acme.test");
    const { secret } = (await call("POST", other, "/auth/2fa/setup")).json() as { secret: string };
    const enabled = await call("POST", other, "/auth/2fa/enable", { code: totpCode(secret, stepAt(Date.now())) });
    expect(enabled.statusCode).toBe(200);
    const recovery = (enabled.json() as { recoveryCodes: string[] }).recoveryCodes;
    for (const token of [before, other]) {
      const res = await publish(token);
      expect(res.statusCode).toBe(403);
      expect(res.json()).toEqual({ error: "two_factor_required", message: SIGN_IN_AGAIN_MESSAGE });
      expect((await call("GET", token, "/auth/me")).json().waitingOnTwoFactor).toContain("content:publish");
    }
    // A sign-in that gives a code counts; the sessions from before still do not.
    const login = await app.inject({ method: "POST", url: "/auth/login", payload: { email: "content_reviewer@acme.test", password: PASSWORD, code: recovery[0] } });
    expect(login.statusCode).toBe(200);
    expect((await publish((login.json() as { token: string }).token)).statusCode).toBe(404);
    expect((await publish(before)).statusCode).toBe(403);
  });

  it("count the session that turns two-step sign-in on only when it gives the password too", async () => {
    const token = tokens["content_reviewer"]!;
    const { secret } = (await call("POST", token, "/auth/2fa/setup")).json() as { secret: string };
    const wrong = await call("POST", token, "/auth/2fa/enable", { code: totpCode(secret, stepAt(Date.now())), password: "not the right one at all" });
    expect(wrong.statusCode).toBe(401);
    expect((await call("GET", token, "/auth/2fa")).json()).toMatchObject({ enabled: false });
    const right = await call("POST", token, "/auth/2fa/enable", { code: totpCode(secret, stepAt(Date.now())), password: PASSWORD });
    expect(right.statusCode).toBe(200);
    expect((await call("POST", token, "/practice-admin/content/publish", { upload: "no-such-upload" })).statusCode).toBe(404);
  });

  it("count a session opened without the second factor as one step, as a provider's sign-in opens one", async () => {
    await enrolTotp(app, tokens["content_reviewer"]!);
    const reviewer = await identity.findUserByEmail("content_reviewer@acme.test");
    // What StaffAuth.startSession writes for single sign-on: no code was asked.
    const token = "pks_a-session-from-the-organisations-provider";
    await identity.createSession(reviewer!.id, digest(token), new Date(Date.now() + 3_600_000));
    const res = await call("POST", token, "/practice-admin/content/publish", { upload: "no-such-upload" });
    expect(res.statusCode).toBe(403);
    expect(res.json()).toEqual({ error: "two_factor_required", message: SIGN_IN_AGAIN_MESSAGE });
  });

  it("tell an owner whose address is not confirmed what publishing waits on", async () => {
    await identity.createUser({ orgId: ORG, email: "new-owner@acme.test", name: "New", role: "owner", passwordHash: await hashPassword(PASSWORD), emailVerified: false });
    const token = await signIn(app, "new-owner@acme.test");
    const me = (await call("GET", token, "/auth/me")).json() as { permissions: string[]; waitingOnEmail: string[]; waitingOnTwoFactor: string[] };
    expect(me.permissions).not.toContain("content:publish");
    expect(me.waitingOnEmail).toEqual(expect.arrayContaining(["content:publish", "content:delete", "content:export"]));
    expect(me.waitingOnTwoFactor).not.toContain("content:publish");
    expect((await call("POST", token, "/practice-admin/content/publish", { upload: "no-such-upload" })).json().error).toBe("email_unverified");
  });
});
