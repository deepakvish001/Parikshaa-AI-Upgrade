import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { LearnConfig, LearnFeatureId, LearnScreenId, OrgId } from "@parikshaa/core";
import type { IdentityStore, Learner, PracticeSite, SqlExecutor } from "@parikshaa/store";
import type { ContestServices } from "./contest-wiring.js";
import type { PracticeService } from "./practice.js";
import type { ProjectAgentModel } from "./project-agent.js";
import type { PrepCommunity } from "./prep-community.js";
import type { PrepPlus } from "./prep-plus.js";
import type { PrepService } from "./prep.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import type { Actor, LoginThrottle, Permission } from "./staff-auth.js";

/**
 * What TP2 to TP8's lanes share (docs/learn/launch/tp-all/SEAM.md): what each service is built from, what each route
 * module is given, and the checks every route of theirs starts with. Not a lane's to change: ask the coordinator.
 */

export type LaneRoutes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

/** What a lane's service may use. The same in the server, the tests' harness and the OpenAPI build (learn-lanes.ts). */
export interface LaneBase {
  readonly sql: SqlExecutor;
  readonly practice: PracticeService;
  readonly prep: PrepService;
  readonly plus: PrepPlus;
  readonly community: PrepCommunity;
  /** Exams, and the audit log: `service.recordAudit(actor, action, target, detail)`. */
  readonly service: ExamService;
  readonly identity: IdentityStore;
  /** Null where there are none (the OpenAPI build). */
  readonly contests: ContestServices | null;
  /** The site's Learn settings (cached 30 s). */
  readonly settings: (orgId: OrgId) => Promise<LearnConfig>;
  /** The server's secret, for a salt or a signature made with a purpose of its own. */
  readonly secret: string;
  readonly publicUrl: string;
  readonly now: () => number;
  /** What Sahayak answers with in a project's workspace (project-agent.ts); absent where the server is not opened for it. */
  readonly projectAgent?: ProjectAgentModel | null;
  /** A line in the server's log. Never a learner's text, name, address or code. */
  readonly warn: (line: string) => void;
}

/** Something a learner did that keeps a streak, may earn a badge, or finishes a plan's task. */
export interface LearnerStep {
  readonly kind: "solve" | "lesson";
  readonly site: PracticeSite;
  readonly learner: Learner;
  /** The problem's or the lesson's id. */
  readonly refId: string;
  /** False for a problem passed again. */
  readonly first: boolean;
  /** For a solve: what was answered. Only `code` counts as a problem; the rest are quiz questions. */
  readonly question?: string;
  readonly difficulty?: "easy" | "medium" | "hard";
  /** For a solve: it was the day's problem, on its day. */
  readonly potd?: boolean;
  readonly at: Date;
}

export interface LaneService {
  readonly name: string;
  /**
   * Told after a step is stored and paid. It must be cheap and safe to run twice; if it throws, the learner's step
   * stands and the log gets the error's type (learn-lanes.ts), so what it missed is for `sweep` to repair.
   */
  readonly onStep?: (step: LearnerStep) => Promise<unknown>;
  /** Run about once an hour by one server process (main.ts): retention, repair. Safe to run twice. */
  readonly sweep?: () => Promise<unknown>;
}

export interface LaneRouteDeps {
  readonly base: LaneBase;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
  readonly throttle: LoginThrottle;
}

export const LANE_PRACTICE = ["Practice"];
export const LANE_ADMIN = ["Practice (staff)"];
export const LANE_OPEN: { learnerAuth: never[] }[] = [];
export const LANE_LEARNER = [{ learnerAuth: [] }];
export const LANE_STAFF = [{ staffAuth: [] }];
export const laneRefusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;
export const laneSite = z.object({ site: z.string().min(1).max(40) });

/** The checks a lane's route starts with. Each sends the refusal itself and answers null or false: then return. */
export function laneGuards(deps: LaneRouteDeps) {
  const { base, bearer } = deps;
  const refuse = async (reply: FastifyReply): Promise<false> => {
    await reply.code(403).send({ error: "off", message: "This is not open on this site" });
    return false;
  };
  const site = async (request: FastifyRequest): Promise<PracticeSite> => {
    const found = await base.practice.site((request.params as { site: string }).site);
    request.orgId = found.orgId;
    return found;
  };
  return {
    /** The site the address names (404 `not_found` when there is none). */
    site,
    /** Who is signed in, or null: for an open route that shows a learner's own standing. */
    visitor: (found: PracticeSite, request: FastifyRequest): Promise<Learner | null> => base.practice.learner(found, bearer(request) ?? undefined),
    /** The site and the learner; a 401 when nobody is signed in. */
    signedIn: async (request: FastifyRequest, reply: FastifyReply): Promise<{ readonly site: PracticeSite; readonly learner: Learner } | null> => {
      const found = await site(request);
      const learner = await base.practice.learner(found, bearer(request) ?? undefined);
      if (learner === null) {
        await reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
        return null;
      }
      return { site: found, learner };
    },
    /** A feature of the site's settings: 403 `off` unless staff turned it on. */
    feature: async (orgId: OrgId, id: LearnFeatureId, reply: FastifyReply): Promise<boolean> => ((await base.settings(orgId)).features[id] ? true : refuse(reply)),
    /** A screen of the site's settings: 403 `off` unless it is on ("Soon" is not on). */
    screen: async (orgId: OrgId, id: LearnScreenId, reply: FastifyReply): Promise<boolean> =>
      (await base.settings(orgId)).screens.some((s) => s.id === id && s.state === "on") ? true : refuse(reply),
  };
}
