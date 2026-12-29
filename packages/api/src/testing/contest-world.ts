import type Anthropic from "@anthropic-ai/sdk";
import type { PGlite } from "@electric-sql/pglite";
import type { FastifyInstance } from "fastify";
import { DEVICE_HEADER, type CodeQuestion, type OrgId } from "@parikshaa/core";
import type { CodeRunner } from "@parikshaa/runner";
import { PracticeStore, pgliteExecutor, type SqlExecutor } from "@parikshaa/store";
import type { ContestServices } from "../contest-wiring.js";
import { addOrganisation, addStaff, bearer, enrolTotp, freshDatabase, signIn, wire } from "./harness.js";

/**
 * A college with a practice site, an owner with two-step sign-in and some learners, ready to hold a proctored contest:
 * what a test of the contest's own checks starts from. Runs as `parikshaa_app`, so row-level security is live.
 */
export interface ContestWorld {
  readonly db: PGlite;
  readonly sql: SqlExecutor;
  readonly app: FastifyInstance;
  readonly org: OrgId;
  readonly owner: string;
  /** Session tokens by name. */
  readonly learners: Readonly<Record<string, string>>;
  readonly contests: ContestServices;
  readonly clock: { now: number };
  /** A request as whoever holds `token`; an attempt's carries the device it entered with. */
  readonly call: (method: string, url: string, token: string | null, body?: object) => Promise<{ readonly statusCode: number; readonly payload: string; json(): unknown }>;
  /** The answer of a request that must do (`status` 200 unless said). */
  readonly ok: <T = Record<string, unknown>>(method: string, url: string, token: string | null, body?: object, status?: number) => Promise<T>;
  /** Run as the database's owner, then back to the application's role. */
  readonly asOwner: <T>(text: string, params?: unknown[]) => Promise<T[]>;
  readonly addProblem: (slug: string, question: CodeQuestion) => Promise<string>;
  /** Learn's switch for the checks. */
  readonly allowChecks: (on: boolean) => Promise<void>;
  /** Register a learner and enter the lobby: the attempt's token. */
  readonly enter: (name: string, contestSlug: string) => Promise<{ readonly token: string; readonly attemptId: string }>;
  readonly close: () => Promise<void>;
}

export const WORLD_SITE = "/practice/world-practice";
const PASSWORD = "a long enough password";

export async function contestWorld(options: { readonly runner: CodeRunner; readonly at: number; readonly learners: readonly string[] }): Promise<ContestWorld> {
  const clock = { now: options.at };
  const db = await freshDatabase();
  const sql = pgliteExecutor(db);
  const { app, identity, contests } = await wire(sql, { client: {} as unknown as Anthropic, runner: options.runner, now: () => clock.now });
  const org = await addOrganisation(identity, "org-w", "World College");
  await addStaff(identity, org, "owner@world.test", "owner");
  await db.exec(`UPDATE organisations SET integrity_min_reviewers = 1 WHERE id = 'org-w'`);
  await db.exec(`SET ROLE parikshaa_app`);
  const devices = new Map<string, string>();
  const call: ContestWorld["call"] = (method, url, token, body) => {
    const device = token === null ? undefined : devices.get(token);
    return app.inject({
      method: method as "GET",
      url,
      headers: { ...(token === null ? {} : bearer(token)), ...(device === undefined ? {} : { [DEVICE_HEADER]: device }) },
      ...(body === undefined ? {} : { payload: body }),
    });
  };
  const ok: ContestWorld["ok"] = async <T>(method: string, url: string, token: string | null, body?: object, status = 200) => {
    const res = await call(method, url, token, body);
    if (res.statusCode !== status) throw new Error(`${method} ${url} answered ${res.statusCode}, not ${status}: ${res.payload.slice(0, 600)}`);
    return (res.payload === "" ? null : res.json()) as T;
  };
  const asOwner: ContestWorld["asOwner"] = async <T>(text: string, params: unknown[] = []) => {
    await db.exec(`RESET ROLE`);
    try {
      return (await db.query<T>(text, params)).rows;
    } finally {
      await db.exec(`SET ROLE parikshaa_app`);
    }
  };
  const owner = await signIn(app, "owner@world.test");
  await enrolTotp(app, owner, clock.now);
  await ok("PUT", "/practice-admin/site", owner, { slug: "world-practice", title: "World Practice", welcome: "", open: true });
  await ok("PUT", "/privacy", owner, { controllerName: "World College", grievanceName: "Grievance Officer", grievanceEmail: "grievance@world.test", purpose: "To run contests fairly.", retentionDays: 365 });
  const learners: Record<string, string> = {};
  for (const name of options.learners) learners[name] = (await ok<{ token: string }>("POST", `${WORLD_SITE}/signup`, null, { name, email: `${name.toLowerCase()}@example.com`, password: PASSWORD }, 201)).token;
  await asOwner(`UPDATE learners SET email_verified_at = now()`);
  const practice = new PracticeStore(sql);
  return {
    db,
    sql,
    app,
    org,
    owner,
    learners,
    contests,
    clock,
    call,
    ok,
    asOwner,
    addProblem: async (slug, question) => (await practice.addProblem(org, { slug, title: slug, question, difficulty: "easy", tags: [], editorial: "", fromBank: null, position: 0, published: false })).id,
    allowChecks: async (on) => {
      const { config, version } = await ok<{ config: { features: object }; version: number }>("GET", "/practice-admin/learn-config", owner);
      await ok("PUT", "/practice-admin/learn-config", owner, { config: { ...config, features: { ...config.features, contestChecks: on } }, version });
    },
    enter: async (name, contestSlug) => {
      const learner = learners[name]!;
      const base = `${WORLD_SITE}/proctored-contests/${contestSlug}`;
      const brief = await ok<{ rulesVersion: string; notice: { version: number; hash: string }; registration: unknown }>("GET", base, learner);
      if (brief.registration === null) await ok("POST", `${base}/registration`, learner, { displayName: name, adult: true, rulesVersion: brief.rulesVersion }, 201);
      const deviceId = `device-${name}`;
      const entered = await ok<{ attemptToken: string; attemptId: string }>("POST", `${base}/enter`, learner, { deviceId, consent: { noticeVersion: brief.notice.version, noticeHash: brief.notice.hash }, camera: true });
      devices.set(entered.attemptToken, deviceId);
      return { token: entered.attemptToken, attemptId: entered.attemptId };
    },
    close: async () => {
      await app.close();
      await db.close();
    },
  };
}
