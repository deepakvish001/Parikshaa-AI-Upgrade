import { createHash, createHmac, randomBytes } from "node:crypto";
import { orgId } from "@parikshaa/core";
import { connect, IdentityStore, PracticeStore } from "@parikshaa/store";
import { OWNER_PASSWORD, ownerUrl } from "./database.js";

/**
 * A proctored contest (docs/learn/CONTEST.md, lane C6), seeded as its organisers would set it up in the console: an
 * organisation of its own with a privacy notice and one reviewer (§12.1), two-step sign-in on for its owner, a practice
 * site, private problems copied in, each checked with a reference, and the contest scheduled. Shared by the browser
 * specs and the load run.
 *
 * Scheduling holds the start at least 30 minutes away (contest.ts SCHEDULE_LEAD_MS), rightly; a test cannot wait half
 * an hour, so {@link moveStart} then moves the scheduled contest's clock in the database, as an operator's tool would:
 * its start and end, its registration's times and its exam's window, together. The server keeps a contest's clock 5 s.
 */

/** RFC 6238, as an authenticator app does it (the API's totp.ts): SHA-1, 30 s steps, 6 digits. */
export function totpNow(secret: string, at = Date.now()): string {
  const alphabet = "ABCDEFGHIJKLMNOPQRSTUVWXYZ234567";
  let bits = 0;
  let value = 0;
  const key: number[] = [];
  for (const char of secret.replace(/[\s=]/g, "").toUpperCase()) {
    value = (value << 5) | alphabet.indexOf(char);
    bits += 5;
    if (bits >= 8) {
      key.push((value >>> (bits - 8)) & 255);
      bits -= 8;
    }
  }
  const counter = Buffer.alloc(8);
  counter.writeBigUInt64BE(BigInt(Math.floor(at / 30_000)));
  const mac = createHmac("sha1", Buffer.from(key)).update(counter).digest();
  const offset = mac[mac.length - 1]! & 15;
  return String((mac.readUInt32BE(offset) & 0x7fffffff) % 1_000_000).padStart(6, "0");
}

/** A JSON client for the API, with a bearer token or not. Fails loudly, with the server's own words. */
export class ContestApi {
  constructor(
    readonly base: string,
    readonly token: string | null = null,
    readonly headers: Readonly<Record<string, string>> = {},
  ) {}

  as(token: string, headers: Readonly<Record<string, string>> = {}): ContestApi {
    return new ContestApi(this.base, token, headers);
  }

  async call(method: string, path: string, body?: unknown): Promise<Response> {
    return fetch(`${this.base}${path}`, {
      method,
      headers: {
        ...this.headers,
        ...(this.token === null ? {} : { authorization: `Bearer ${this.token}` }),
        ...(body === undefined ? {} : { "content-type": "application/json" }),
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) }),
    });
  }

  async json<T>(method: string, path: string, body?: unknown, status?: number): Promise<T> {
    const res = await this.call(method, path, body);
    const text = await res.text();
    if (status === undefined ? !res.ok : res.status !== status) throw new Error(`${method} ${path}: ${res.status} ${text}`);
    return (text === "" ? null : JSON.parse(text)) as T;
  }
}

/** Read two integers and print their sum: a problem whose every test a short program passes. */
export const SUM_SOLUTION = "a, b = map(int, input().split())\nprint(a + b)\n";
/** Passes the example, fails the first hidden test: a wrong answer on test 2. */
export const SUM_WRONG = "a, b = map(int, input().split())\nprint(5 if (a, b) == (2, 3) else 0)\n";

function sumProblem(title: string) {
  return {
    question: {
      kind: "code",
      stem: `${title}\n\nRead two integers on one line and print their sum.`,
      maxScore: 10,
      rubric: [],
      language: "python",
      languages: ["python", "cpp"],
      tests: [
        { id: "sample", input: "2 3\n", expected: "5\n", hidden: false, weight: 1 },
        { id: "hidden-1", input: "4 5\n", expected: "9\n", hidden: true, weight: 1 },
        { id: "hidden-2", input: "10 20\n", expected: "30\n", hidden: true, weight: 1 },
      ],
    },
    difficulty: "easy",
  };
}

export interface SeededContest {
  readonly org: string;
  readonly site: string;
  readonly slug: string;
  readonly title: string;
  readonly contestId: string;
  readonly examId: string;
  /** The owner: signed in with two-step, so it may schedule, publish and download evidence. */
  readonly owner: ContestApi;
  readonly email: string;
  readonly password: string;
  /** The authenticator key and its recovery codes, for the console's own sign-in. */
  readonly totpSecret: string;
  readonly recoveryCodes: readonly string[];
  readonly problems: readonly { readonly letter: string; readonly title: string }[];
  /** The authenticator's 30-second step its code was last used in: a code is never taken twice (totp.ts). */
  readonly totpStepUsed: number;
}

export interface ContestOptions {
  readonly title?: string;
  readonly preset?: "standard" | "strict" | "maximum";
  /** Changes to the preset's proctoring (the wizard's toggles). */
  readonly proctoring?: Record<string, unknown>;
  readonly minutes?: number;
  readonly problems?: number;
  /** Anything else the wizard sets (results, feedback, scoring, identityReviewTop…). */
  readonly settings?: Record<string, unknown>;
  /** The contest's own checks to turn on (docs/learn/PROOF-BUILD.md, P3), Learn's switch for them with it. */
  readonly checks?: readonly ("order" | "watermark" | "hiddenNumbers" | "codeQuestions")[];
  /** Where the first {@link moveStart} puts the start, from now: within the lobby, which opens 30 minutes before it. */
  readonly startsInMs?: number;
  /** False: left a draft with its checklist done, for the console to schedule (its start 40 minutes away). */
  readonly schedule?: boolean;
}

/** An organisation of its own, and its owner (database.ts seedOrganisation, with the password hashed there). */
async function organisation(hash: (password: string) => Promise<string>, id: string, name: string): Promise<{ email: string; password: string }> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const identity = new IdentityStore(sql);
    await identity.createOrganisation(orgId(id), name);
    const email = `owner@${id}.test`;
    await identity.createUser({ orgId: orgId(id), email, name: "Ravi Kumar", role: "owner", passwordHash: await hash(OWNER_PASSWORD) });
    return { email, password: OWNER_PASSWORD };
  } finally {
    await sql.end();
  }
}

/** A contest scheduled in an organisation of its own, its start moved to `startsInMs` from now (10 minutes). */
export async function seedContest(base: string, hash: (password: string) => Promise<string>, options: ContestOptions = {}): Promise<SeededContest> {
  const tag = `${Date.now().toString(36)}${randomBytes(3).toString("hex")}`;
  const org = `e2e-contest-${tag}`;
  const site = `cup-${tag}`;
  const slug = `cup-${tag}`;
  const title = options.title ?? `Code Cup ${tag.slice(-5)}`;
  const account = await organisation(hash, org, "E2E Contest College");
  const anonymous = new ContestApi(base);
  const { token } = await anonymous.json<{ token: string }>("POST", "/auth/login", account);
  const owner = anonymous.as(token);
  // Scheduling, publishing and the evidence need a person signed in with two steps (§5.1): turned on with the password,
  // this session counts as one.
  const { secret } = await owner.json<{ secret: string }>("POST", "/auth/2fa/setup");
  const enabledAt = Date.now();
  const { recoveryCodes } = await owner.json<{ recoveryCodes: string[] }>("POST", "/auth/2fa/enable", { code: totpNow(secret, enabledAt), password: account.password });
  await owner.json("PUT", "/practice-admin/site", { slug: site, title: "E2E Contest College", welcome: "", open: true });
  await owner.json("PUT", "/privacy", {
    controllerName: "E2E Contest College",
    grievanceName: "Grievance Officer",
    grievanceEmail: `grievance@${org}.test`,
    purpose: "To run proctored contests fairly.",
    retentionDays: 365,
  });
  // The owner alone decides, countersigns and hears appeals, as the owner said for now (§12.1).
  await owner.json("PUT", "/integrity/reviewers", { minReviewers: 1 });

  if (options.checks !== undefined) {
    const { config, version } = await owner.json<{ config: { features: object }; version: number }>("GET", "/practice-admin/learn-config");
    await owner.json("PUT", "/practice-admin/learn-config", { config: { ...config, features: { ...config.features, contestChecks: true } }, version });
  }

  const titles = ["Pair sum", "Range total", "Two counters"].slice(0, options.problems ?? 2);
  const problemIds: string[] = [];
  for (const t of titles) {
    const q = await owner.json<{ id: string }>("POST", "/bank", sumProblem(t));
    const p = await owner.json<{ id: string }>("POST", "/practice-admin/problems", { bankQuestionId: q.id, published: false });
    problemIds.push(p.id);
  }

  const minutes = options.minutes ?? 60;
  // Scheduling refuses a start under 30 minutes away; a draft left for the console has time for its sign-in.
  const startsAt = Date.now() + (options.schedule === false ? 40 : 31) * 60_000;
  const preset = options.preset ?? "strict";
  const draft = await owner.json<{ id: string; examId: string; proctoring: Record<string, unknown> }>(
    "POST",
    "/contests",
    {
      slug,
      title,
      description: "Two short problems, to try the contest's workspace.",
      startsAt: new Date(startsAt).toISOString(),
      endsAt: new Date(startsAt + minutes * 60_000).toISOString(),
      preset,
      languages: ["python", "cpp"],
      ...options.settings,
      ...(options.checks === undefined ? {} : { checks: Object.fromEntries((["order", "watermark", "hiddenNumbers", "codeQuestions"] as const).map((id) => [id, options.checks!.includes(id)])) }),
    },
    201,
  );
  if (options.proctoring !== undefined) {
    const current = await owner.json<{ updatedAt: string; proctoring: Record<string, unknown> }>("GET", `/contests/${draft.id}`);
    await owner.json("PUT", `/contests/${draft.id}`, { seen: current.updatedAt, preset: "custom", proctoring: { ...current.proctoring, ...options.proctoring } });
  }
  const letters = titles.map((_, i) => String.fromCharCode(65 + i));
  await owner.json("POST", `/contests/${draft.id}/problems`, { problems: problemIds.map((problemId, i) => ({ problemId, letter: letters[i]!, points: 100 * (i + 1) })) });
  for (const letter of letters) {
    const checked = await owner.json<{ checkedAt: string | null; verdict: string }>("POST", `/contests/${draft.id}/problems/${letter}/check`, { language: "python", source: SUM_SOLUTION });
    if (checked.checkedAt === null) throw new Error(`Problem ${letter}'s reference did not pass: ${checked.verdict}`);
  }
  if (options.schedule !== false) await owner.json("POST", `/contests/${draft.id}/schedule`);
  const seeded: SeededContest = {
    org,
    site,
    slug,
    title,
    contestId: draft.id,
    examId: draft.examId,
    owner,
    email: account.email,
    password: account.password,
    totpSecret: secret,
    recoveryCodes,
    problems: titles.map((t, i) => ({ letter: letters[i]!, title: t })),
    totpStepUsed: Math.floor(enabledAt / 30_000),
  };
  if (options.schedule !== false) await moveStart(seeded, options.startsInMs ?? 10 * 60_000);
  return seeded;
}

/** The authenticator's code for a sign-in, from a step after the one two-step was turned on with (at most 30 s away). */
export async function freshTotp(contest: Pick<SeededContest, "totpSecret" | "totpStepUsed">): Promise<string> {
  while (Math.floor(Date.now() / 30_000) <= contest.totpStepUsed) await new Promise((r) => setTimeout(r, 500));
  return totpNow(contest.totpSecret);
}

/**
 * Move a scheduled contest's start to `startsInMs` from now, its length kept: its end, its registration's times and
 * its exam's window with it, and every invitation still on the old window (the lobby's attempts are capped by the
 * window's hard close). What an operator's tool would do; the API refuses a start under 30 minutes away (rightly).
 */
export async function moveStart(contest: Pick<SeededContest, "org" | "contestId" | "examId">, startsInMs: number): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    await sql.transaction(async (tx) => {
      const [row] = await tx.query<{ shift: string }>(
        `SELECT extract(epoch FROM (now() + make_interval(secs => $3::double precision / 1000) - starts_at)) * 1000 AS shift
           FROM exam_contests WHERE org_id = $1 AND id = $2`,
        [contest.org, contest.contestId, startsInMs],
      );
      if (row === undefined) throw new Error(`No contest ${contest.contestId}`);
      const shift = `make_interval(secs => ${Number(row.shift) / 1000})`;
      await tx.query(
        `UPDATE exam_contests SET starts_at = starts_at + ${shift}, ends_at = ends_at + ${shift},
                registration_opens_at = CASE WHEN registration_opens_at IS NULL THEN NULL ELSE least(registration_opens_at + ${shift}, now()) END,
                registration_closes_at = registration_closes_at + ${shift}
          WHERE org_id = $1 AND id = $2`,
        [contest.org, contest.contestId],
      );
      await tx.query(`UPDATE exam_windows SET opens_at = opens_at + ${shift}, closes_at = closes_at + ${shift} WHERE org_id = $1 AND exam_id = $2`, [contest.org, contest.examId]);
      await tx.query(`UPDATE invitations SET opens_at = opens_at + ${shift}, closes_at = closes_at + ${shift} WHERE org_id = $1 AND exam_id = $2`, [contest.org, contest.examId]);
    });
  } finally {
    await sql.end();
  }
}

/** Mark a learner's email confirmed, as the emailed link would (database.ts verifyLearner, for a contest's org). */
export async function confirmEmail(org: string, email: string): Promise<void> {
  const sql = connect(ownerUrl, { max: 1 });
  try {
    const rows = await sql.query(`UPDATE learners SET email_verified_at = now() WHERE org_id = $1 AND email = $2 RETURNING id`, [org, email]);
    if (rows.length === 0) throw new Error(`No learner ${email} in ${org}`);
  } finally {
    await sql.end();
  }
}

/** Learners straight into the database, confirmed, each with a session: the sign-up page holds one address to a few a minute. */
export async function seedLearners(org: string, count: number, prefix: string, hash: (password: string) => Promise<string>): Promise<{ email: string; name: string; token: string }[]> {
  const sql = connect(ownerUrl, { max: 8 });
  const store = new PracticeStore(sql);
  const passwordHash = await hash("a long enough password");
  const out: { email: string; name: string; token: string }[] = [];
  try {
    for (let i = 0; i < count; i += 50) {
      const batch = await Promise.all(
        Array.from({ length: Math.min(50, count - i) }, async (_, j) => {
          const n = i + j + 1;
          const email = `${prefix.toLowerCase()}${n}@college.test`;
          const name = `${prefix} ${n}`;
          const learner = await store.createLearner({ orgId: orgId(org), email, name, passwordHash, verified: true });
          const token = `pl_${randomBytes(32).toString("base64url")}`;
          await store.createSession(learner.id, sessionDigest(token), new Date(Date.now() + 86_400_000));
          return { email, name, token };
        }),
      );
      out.push(...batch);
    }
  } finally {
    await sql.end();
  }
  return out;
}

/** How a session token is kept (the API's `digest`: SHA-256, hex). */
const sessionDigest = (token: string): string => createHash("sha256").update(token, "utf8").digest("hex");

/** The header that carries a tab's device id on the attempt's routes (§5.9; web/src/contest/client.ts DEVICE_HEADER). */
export const DEVICE_HEADER = "x-parikshaa-device";

/** A real JPEG, 8×8 pixels (made once with sharp), for the pictures a page would send. */
const JPEG_8PX =
  "/9j/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAgDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAf/xAAUEAEAAAAAAAAAAAAAAAAAAAAA/8QAFQEBAQAAAAAAAAAAAAAAAAAABAX/xAAUEQEAAAAAAAAAAAAAAAAAAAAA/9oADAMBAAIRAxEAPwCQAKoL/9k=";

/**
 * A JPEG of about `bytes`, base64: the small picture above, grown with comment segments (FF FE, at most 64 KB each)
 * right after its start marker, so it is still a picture any decoder opens; the size a webcam or screen photo has.
 */
export function jpegOf(bytes: number): string {
  const picture = Buffer.from(JPEG_8PX, "base64");
  const parts: Buffer[] = [picture.subarray(0, 2)];
  let left = bytes - picture.length;
  while (left > 4) {
    const length = Math.min(65_533, left - 4);
    const comment = Buffer.alloc(4 + length, 0x20);
    comment[0] = 0xff;
    comment[1] = 0xfe;
    comment.writeUInt16BE(length + 2, 2);
    parts.push(comment);
    left -= comment.length;
  }
  parts.push(picture.subarray(2));
  return Buffer.concat(parts).toString("base64");
}

/** What a passing system check sends (§2.1 step 4): a desktop Chromium, every device working. */
export const PASSED_CHECK = {
  ok: true,
  items: (["browser", "desktop", "fullscreen", "camera", "microphone", "screen_share", "webgl", "face_model", "face_seen", "network"] as const).map((key) => ({ key, status: "pass" })),
  browser: "Chrome 140",
  screenWidth: 1920,
  latencyMs: 40,
  uploadKbps: 8_000,
};

/** A candidate in the lobby or the contest: their account, and the attempt's own token with this tab's device id. */
export interface Candidate {
  readonly name: string;
  readonly learner: ContestApi;
  readonly attempt: ContestApi;
  readonly attemptId: string;
  readonly deviceId: string;
}

/** Register as `name` (an adult, the rules as shown) and save a passing system check; the brief, for its notice. */
export async function registerCandidate(
  contest: Pick<SeededContest, "site" | "slug">,
  learner: ContestApi,
  name: string,
): Promise<{ rulesVersion: string; notice: { version: number; hash: string } | null }> {
  const path = `/practice/${contest.site}/proctored-contests/${contest.slug}`;
  const brief = await learner.json<{ rulesVersion: string; notice: { version: number; hash: string } | null }>("GET", path);
  await learner.json("POST", `${path}/registration`, { displayName: name, adult: true, rulesVersion: brief.rulesVersion }, 201);
  await learner.json("POST", `${path}/check`, PASSED_CHECK);
  return brief;
}

/**
 * Register, pass the system check, agree to the contest's notice and enter the lobby, as a learner's page does through
 * the API (§2.1 steps 3-7); then the identity photos, unless `identity` is false. The lobby must be open (30 minutes
 * before the start).
 */
export async function enterCandidate(contest: Pick<SeededContest, "site" | "slug">, learner: ContestApi, name: string, options: { readonly identity?: boolean } = {}): Promise<Candidate> {
  const path = `/practice/${contest.site}/proctored-contests/${contest.slug}`;
  const brief = await registerCandidate(contest, learner, name);
  const deviceId = `tab-${randomBytes(12).toString("hex")}`;
  const entered = await learner.json<{ attemptToken: string; attemptId: string }>("POST", `${path}/enter`, {
    deviceId,
    camera: true,
    ...(brief.notice === null ? {} : { consent: { noticeVersion: brief.notice.version, noticeHash: brief.notice.hash } }),
  });
  const attempt = learner.as(entered.attemptToken, { [DEVICE_HEADER]: deviceId });
  if (options.identity !== false) await attempt.json("POST", "/attempts/me/identity", { selfie: jpegOf(20_000), id: jpegOf(30_000) });
  return { name, learner, attempt, attemptId: entered.attemptId, deviceId };
}
