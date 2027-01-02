import { readFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { gunzipSync } from "node:zlib";
import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { pgliteExecutor } from "@parikshaa/store";
import { specDocument } from "./openapi.js";
import { freshDatabase, wire } from "./testing/harness.js";

const COMMITTED = fileURLToPath(new URL("../../../docs/openapi.json", import.meta.url));

interface Operation {
  readonly tags?: readonly string[];
  readonly summary?: string;
  readonly security?: readonly Record<string, unknown>[];
  readonly responses?: Record<string, unknown>;
}

type Spec = {
  readonly openapi: string;
  readonly paths: Record<string, Record<string, Operation>>;
};

let spec: Spec;

beforeEach(async () => {
  spec = (await specDocument()) as unknown as Spec;
});

/** Every property name declared anywhere in a subtree's schemas. */
function propertyNames(value: unknown, found = new Set<string>()): Set<string> {
  if (Array.isArray(value)) {
    for (const item of value) propertyNames(item, found);
    return found;
  }
  if (typeof value !== "object" || value === null) return found;

  for (const [key, child] of Object.entries(value)) {
    if (key === "properties" && typeof child === "object" && child !== null) {
      for (const name of Object.keys(child)) found.add(name);
    }
    propertyNames(child, found);
  }
  return found;
}

/** A subtree with every property named `key` left out, wherever it is. */
function withoutKey(value: unknown, key: string): unknown {
  if (Array.isArray(value)) return value.map((item) => withoutKey(item, key));
  if (typeof value !== "object" || value === null) return value;
  return Object.fromEntries(
    Object.entries(value).map(([name, child]) => [
      name,
      name === "properties" && typeof child === "object" && child !== null
        ? Object.fromEntries(Object.entries(child).filter(([property]) => property !== key).map(([property, schema]) => [property, withoutKey(schema, key)]))
        : withoutKey(child, key),
    ]),
  );
}

/** Every route of a proctored contest, as docs/learn/CONTEST.md §5.2 numbers them, and a guardian's consent (§12.3). */
const CONTEST_OPERATIONS = [
  // Staff (#1-#39, #80-#83).
  "get /contests",
  "post /contests",
  "get /contests/{contestId}",
  "put /contests/{contestId}",
  "post /contests/{contestId}/problems",
  "put /contests/{contestId}/problems/{letter}",
  "delete /contests/{contestId}/problems/{letter}",
  "post /contests/{contestId}/problems/{letter}/check",
  "post /contests/{contestId}/problems/{letter}/rejudge",
  "post /contests/{contestId}/schedule",
  "post /contests/{contestId}/unschedule",
  "post /contests/{contestId}/cancel",
  "get /contests/{contestId}/registrations",
  "post /contests/{contestId}/registrations/{registrationId}/disqualify",
  "get /contests/{contestId}/live",
  "get /contests/{contestId}/board",
  "get /contests/{contestId}/submissions",
  "get /contests/{contestId}/submissions/{submissionId}",
  "get /contests/{contestId}/judge",
  "post /contests/{contestId}/announcements",
  "post /contests/{contestId}/attempts/{attemptId}/warnings",
  "post /contests/{contestId}/pause",
  "post /contests/{contestId}/resume",
  "post /contests/{contestId}/attempts/{attemptId}/pause",
  "post /contests/{contestId}/attempts/{attemptId}/resume",
  "post /contests/{contestId}/extend",
  "post /contests/{contestId}/attempts/{attemptId}/extend",
  "post /contests/{contestId}/end",
  "post /contests/{contestId}/attempts/{attemptId}/void",
  "post /contests/{contestId}/submissions/{submissionId}/void",
  "get /contests/{contestId}/similarity",
  "post /contests/{contestId}/similarity/run",
  "put /contests/{contestId}/similarity/{letter}/{a}/{b}",
  "get /contests/{contestId}/integrity",
  "post /contests/{contestId}/integrity",
  "get /contests/{contestId}/integrity/{caseId}",
  "post /contests/{contestId}/integrity/{caseId}/decision",
  "post /contests/{contestId}/integrity/{caseId}/countersign",
  "post /contests/{contestId}/integrity/{caseId}/appeal-decision",
  "post /contests/{contestId}/results/publish",
  "get /contests/{contestId}/candidates/{attemptId}",
  "post /contests/{contestId}/postpone",
  "post /contests/{contestId}/attempts/{attemptId}/reopen",
  "get /contests/{contestId}/clarifications",
  "post /contests/{contestId}/clarifications/{clarificationId}/answer",
  // Exports (#40-#53, #88).
  "get /contests/{contestId}/board.csv",
  "get /contests/{contestId}/board.xlsx",
  "get /contests/{contestId}/registrations.csv",
  "get /contests/{contestId}/submissions.csv",
  "get /contests/{contestId}/similarity.csv",
  "get /contests/{contestId}/events.csv",
  "get /contests/{contestId}/audit.csv",
  "get /contests/{contestId}/integrity.csv",
  "get /contests/{contestId}/candidates/{attemptId}/report.pdf",
  "post /contests/{contestId}/exports",
  "get /contests/{contestId}/exports",
  "get /contests/{contestId}/exports/{jobId}",
  "post /contests/{contestId}/exports/{jobId}/link",
  "get /exports/{token}",
  "delete /contests/{contestId}/exports/{jobId}",
  "get /contests/{contestId}/clarifications.csv",
  "get /contests/{contestId}/announcements.csv",
  // A learner (#54-#66) and a guardian's consent (§12.2).
  "get /practice/{site}/proctored-contests",
  "get /practice/{site}/proctored-contests/{slug}",
  "post /practice/{site}/proctored-contests/{slug}/registration",
  "delete /practice/{site}/proctored-contests/{slug}/registration",
  "post /practice/{site}/proctored-contests/{slug}/check",
  "post /practice/{site}/proctored-contests/{slug}/check/upload",
  "post /practice/{site}/proctored-contests/{slug}/enter",
  "get /practice/{site}/proctored-contests/{slug}/board",
  "get /practice/{site}/proctored-contests/{slug}/result",
  "get /practice/{site}/proctored-contests/{slug}/guardian",
  "post /practice/{site}/proctored-contests/{slug}/guardian",
  "post /practice/{site}/proctored-contests/{slug}/guardian/resend",
  "get /practice/{site}/guardian-consent/{token}",
  "post /practice/{site}/guardian-consent/{token}/agree",
  "post /practice/{site}/guardian-consent/{token}/refuse",
  "get /practice/{site}/integrity",
  "get /practice/{site}/integrity/{caseId}",
  "get /practice/{site}/integrity/{caseId}/evidence/{mediaId}",
  "post /practice/{site}/integrity/{caseId}/appeal",
  // The attempt (#67-#76, #84-#87).
  "get /attempts/me/contest",
  "post /attempts/me/contest/beat",
  "post /attempts/me/contest/run",
  "post /attempts/me/contest/submit",
  "get /attempts/me/contest/submissions",
  "get /attempts/me/contest/board",
  "post /attempts/me/contest/warnings/{warningId}/ack",
  "post /attempts/me/screen-snapshots",
  "post /attempts/me/eye-link",
  "get /attempts/me/eye",
  "post /attempts/me/contest/clarifications",
  "get /attempts/me/contest/clarifications",
  "post /attempts/me/eye/confirm",
  "delete /attempts/me/eye",
  // The phone (#77-#79).
  "post /eye/{code}/claim",
  "post /eye/me/photos",
  "post /eye/me/events",
] as const;

const operations = () =>
  Object.entries(spec.paths).flatMap(([path, methods]) =>
    Object.entries(methods).map(([method, operation]) => ({ path, method, operation })),
  );

describe("the OpenAPI document", () => {
  it("matches the artifact committed at docs/openapi.json", async () => {
    const committed = JSON.parse(await readFile(COMMITTED, "utf8")) as unknown;

    // If this fails, a route changed without the contract being regenerated.
    // Run `npm run openapi`. The published contract is what institutions
    // integrate against; letting it drift from the code is how they end up
    // building against an endpoint that no longer behaves that way.
    expect(committed).toEqual(spec);
  });

  it("describes every route, each with a summary and a security scheme", () => {
    const all = operations();

    // The only routes open to anyone: liveness, the contract itself, and the
    // two that turn something a person holds into a credential — a staff
    // sign-in, and a candidate opening their invitation link (whose code is
    // itself the proof) — and a question's picture by its SHA-256, which an
    // <img> fetches with no session and only a holder of the picture can name.
    // And the ways back in for someone who cannot sign in: a password reset
    // (whose link is the proof) and their organisation's own sign-in provider.
    // And a scorecard's check, whose code — printed on the scorecard — is the proof;
    // likewise a candidate's admit card, by the code in their invitation link, and a
    // hiring manager's shortlist, by the code in theirs. And a Hire candidate asking
    // for a sign-in code, and entering it: the code from their email is the proof.
    // And a company's public job and careers pages, which anyone may read (F7).
    // And a contest's phone claiming the code its laptop shows, a contest export's
    // download link, and a guardian's page for a learner under 18: the code and the
    // links are the proof (CONTEST.md §5.2 #77, #52, §12.2).
    const open = new Set([
      "get /health",
      // For an uptime monitor, which has no sign-in: names of parts, never of people (ops-watch.ts).
      "get /health/ready",
      "get /telemetry",
      // A page may break before anyone signs in; what it may say has no room for a person (client-errors.ts).
      "post /client-errors",
      "post /telemetry",
      "get /openapi.json",
      "post /auth/login",
      "get /auth/signup",
      "post /auth/signup",
      "post /auth/verify-email",
      "post /invitations/redeem",
      "post /invitations/briefing",
      "get /invitations/admit-card.pdf",
      "get /shortlists/view/{code}",
      "post /shortlists/view/{code}/decisions",
      "get /reports/{code}",
      "get /reports/{code}/report.pdf",
      "get /apply/{code}",
      "post /apply/{code}",
      "get /offers/{code}",
      "post /offers/{code}/response",
      "get /status/{code}",
      "get /interviews/room/{code}",
      "put /interviews/room/{code}/code",
      "get /ai-interviews/room/{code}",
      "post /ai-interviews/room/{code}/start",
      "post /ai-interviews/room/{code}/answer",
      "get /media/{sha256}",
      "post /auth/password-reset",
      "post /auth/password-reset/confirm",
      "get /auth/sso/{orgId}/start",
      "get /auth/sso/callback",
      "get /scorecards/{code}",
      "post /candidate/code",
      "post /candidate/verify",
      "get /hire/public/jobs/{company}/{code}",
      "get /hire/public/careers/{company}",
      "get /hire/public/jobs",
      "get /hire/public/learn",
      "post /eye/{code}/claim",
      "get /exports/{token}",
      "get /hire/recordings/play",
      "post /interview-phone/claim",
      "post /interview-phone/pass",
      "post /invitations/safe-browser",
      "get /safe-browser/config",
      "post /safe-browser/briefing",
      "post /safe-browser/open",
      "get /practice/{site}/guardian-consent/{token}",
      "post /practice/{site}/guardian-consent/{token}/agree",
      "post /practice/{site}/guardian-consent/{token}/refuse",
    ]);

    expect(all.length).toBeGreaterThanOrEqual(30);
    for (const { path, method, operation } of all) {
      expect(operation.summary, `${method} ${path} has no summary`).toBeTruthy();
      expect(operation.tags, `${method} ${path} has no tag`).toBeTruthy();
      if (!open.has(`${method} ${path}`)) {
        expect(operation.security, `${method} ${path} declares no security scheme`).toBeTruthy();
      }
    }
  });

  it("separates the two audiences", () => {
    const tagged = (tag: string) =>
      operations()
        .filter(({ operation }) => operation.tags?.includes(tag) === true)
        .map(({ path }) => path);

    // Everything a candidate does is to their own attempt, addressed as `me` —
    // except reading and opening the invitation that gives them one.
    expect(tagged("Candidate").every((p) => p.startsWith("/attempts/me") || p === "/invitations/redeem" || p === "/invitations/briefing" || p === "/invitations/admit-card.pdf")).toBe(true);
    expect(tagged("Institution").some((p) => p === "/exams")).toBe(true);
    // A practice learner reaches only their site's pages; staff run it from /practice-admin.
    expect(tagged("Practice").length).toBeGreaterThan(10);
    expect(tagged("Practice").every((p) => p.startsWith("/practice/{site}"))).toBe(true);
    expect(tagged("Practice (staff)").every((p) => p.startsWith("/practice-admin/"))).toBe(true);
    // Prep sits beside it, under the same two roots.
    expect(tagged("Prep").length).toBeGreaterThan(10);
    expect(tagged("Prep").every((p) => p.startsWith("/practice/{site}/"))).toBe(true);
    expect(tagged("Prep (staff)").every((p) => p.startsWith("/practice-admin/"))).toBe(true);
    // A Hire candidate's own account, under one root, never a page's path (F7).
    expect(tagged("Applicant").length).toBeGreaterThan(5);
    expect(tagged("Applicant").every((p) => p.startsWith("/candidate/"))).toBe(true);
    // A company's jobs for its staff, never under a page's path (F7).
    expect(tagged("Hiring").length).toBeGreaterThan(5);
    expect(tagged("Hiring").every((p) => p.startsWith("/hire/") && !p.startsWith("/hire/public/"))).toBe(true);
    // The public pages' data with a company's logo, the Learn site joined to them, and "Report this job", under their own root (F7, F25, H7).
    expect(tagged("Jobs").length).toBe(6);
    expect(tagged("Jobs").every((p) => p.startsWith("/hire/public/"))).toBe(true);
    // Proctored contests for staff, under their own roots; an export's link is opened by its token (CONTEST.md §5.2).
    expect(tagged("Contests").length).toBeGreaterThan(60);
    expect(tagged("Contests").every((p) => p.startsWith("/contests") || p.startsWith("/integrity/") || p === "/exports/{token}")).toBe(true);
    // A contest's phone reaches only its own routes, by its own token, never a page's path or an attempt's.
    const phone = operations().filter(({ path }) => path.startsWith("/eye/"));
    expect(phone.length).toBe(3);
    expect(phone.every(({ operation }) => operation.tags?.includes("Proctoring") === true)).toBe(true);
    const eyeTokened = operations().filter(({ operation }) => operation.security?.some((s) => "eyeToken" in s) === true);
    expect(eyeTokened.map(({ method, path }) => `${method} ${path}`).sort()).toEqual(["post /eye/me/events", "post /eye/me/photos"]);
  });

  it("puts no answer key anywhere in a candidate-facing or learner-facing response", () => {
    // A practice learner is served the same projection of a question a candidate is, and a contest's phone is a
    // candidate's too.
    const candidate = operations().filter(({ path, operation }) => path.startsWith("/eye/") || operation.tags?.some((t) => t === "Candidate" || t === "Practice" || t === "Prep") === true);
    expect(candidate.length).toBeGreaterThan(0);

    const names = propertyNames(candidate);
    expect(names.size).toBeGreaterThan(0);

    // Property names, not a substring scan: a description that *mentions* a
    // field is harmless, a schema that *declares* one is the leak. The boundary
    // `candidateView` closes in the type system, restated in the published
    // contract — and enforced at runtime, because serialization drops keys the
    // response schema does not name.
    for (const leak of ["correctIndex", "expectedPoints", "tolerance", "expected", "rubric", "vivaTriggerRatio", "rationale", "tests", "hidden", "weight"]) {
      expect([...names], `candidate contract declares ${leak}`).not.toContain(leak);
    }
  });

  it("tells a contest candidate nothing of a hidden test but its verdict's letter (CONTEST.md §5.5)", () => {
    // A program can be made to spend time or memory by the input it reads, so a hidden test's own time and memory
    // would tell its input bit by bit; its input, output and printing never leave the server. The samples (visible
    // tests) are the one place those names may appear.
    const told = ["/attempts/me/contest/submit", "/attempts/me/contest/submissions", "/attempts/me/contest/board", "/practice/{site}/proctored-contests/{slug}/board", "/practice/{site}/proctored-contests/{slug}/result"];
    for (const path of told) {
      const methods = spec.paths[path];
      expect(methods, path).toBeDefined();
      const names = propertyNames(withoutKey(methods, "samples"));
      for (const leak of ["timeMs", "memoryKb", "timesMs", "maxTimeMs", "maxMemoryKb", "input", "output", "expectedOutput", "stdout", "stderr", "cases", "verdicts"]) {
        expect([...names], `${path} declares ${leak}`).not.toContain(leak);
      }
    }
    // What is said is a letter per test (an unrated contest's all_verdicts only: a program picks its own letter by the
    // input it reads, so a rated contest refuses it), and the slowest time and most memory in buckets.
    const submit = JSON.stringify(spec.paths["/attempts/me/contest/submit"]);
    for (const told of ["statuses", "firstFailed", "maxTimeBucket", "maxMemoryBucket"]) expect(submit).toContain(`"${told}"`);
  });

  it("describes every proctored-contest route the design names (CONTEST.md §5.2)", () => {
    const all = new Set(operations().map(({ method, path }) => `${method} ${path}`));
    const missing = CONTEST_OPERATIONS.filter((operation) => !all.has(operation));
    expect(missing).toEqual([]);
  });

  it("does describe the answer key on the staff-only exam route", () => {
    // The same fields must be present there, or the check above would pass
    // simply because nothing describes an exam at all.
    const staffExam = spec.paths["/exams/{examId}"]?.["get"];

    expect(JSON.stringify(staffExam)).toContain("correctIndex");
  });
});

describe("GET /openapi.json", () => {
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

  it("serves the same document the artifact holds", async () => {
    const res = await app.inject({ method: "GET", url: "/openapi.json" });

    expect(res.statusCode).toBe(200);
    expect(res.json()).toEqual(JSON.parse(await readFile(COMMITTED, "utf8")));
  });

  it("puts it together once, packed for who takes it so, and sends nothing to who has it", async () => {
    const write = vi.spyOn(JSON, "stringify");
    const big = () => write.mock.results.filter((r) => typeof r.value === "string" && r.value.length > 1_000_000).length;
    const packed = await app.inject({ method: "GET", url: "/openapi.json", headers: { "accept-encoding": "br, gzip" } });
    expect(packed.headers["content-encoding"]).toBe("gzip");
    const plain = await app.inject({ method: "GET", url: "/openapi.json" });
    expect(gunzipSync(packed.rawPayload).toString()).toBe(plain.payload);
    const again = await app.inject({ method: "GET", url: "/openapi.json", headers: { "if-none-match": String(plain.headers["etag"]) } });
    expect([again.statusCode, again.payload]).toEqual([304, ""]);
    expect(big()).toBe(1);
    write.mockRestore();
    let last = 200;
    for (let i = 0; i < 40 && last !== 429; i++) last = (await app.inject({ method: "GET", url: "/openapi.json", headers: { "if-none-match": String(plain.headers["etag"]) } })).statusCode;
    expect(last).toBe(429);
  });
});
