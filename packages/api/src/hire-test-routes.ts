import type {
  FastifyBaseLogger,
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
} from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { CandidateAccount } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import { MAX_BULK, MAX_TEXT } from "./hire-pipeline.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import type { HireTests } from "./hire-tests.js";
import { briefingSchema, redeemRefusal } from "./invitation-routes.js";
import { noticeSchema } from "./privacy-routes.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * A job's online test (docs/HIRE-V2.md §10 P4–P6, B23, B24; H4a): the
 * company's sending of it, under `/hire/`, and the applicant's opening of it,
 * under `/candidate/applications/`, signed in and never by a link.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const SECURED = [{ staffAuth: [] }];
const SIGNED_IN = [{ candidateAuth: [] }];
const REFUSED = Symbol("refused");

const jobParams = z.object({ jobId: z.string().min(1).max(80) });
const ids = z.array(z.string().min(1).max(80)).min(1).max(MAX_BULK);
const refused = z.array(z.object({ id: z.string(), reason: z.string() })).readonly();
const bulk = z.object({ done: z.array(z.string()).readonly(), refused });
const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });

export function registerHireTestRoutes(
  routes: Routes,
  deps: {
    readonly tests: HireTests;
    readonly applications: HireApplications;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { tests, applications, candidates, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }

  // --- the company ----------------------------------------------------------------------------

  routes.post(
    "/hire/jobs/:jobId/applications/send-test",
    {
      schema: {
        tags: HIRING,
        summary: "Send the round's test",
        description:
          "To applicants standing in a test round. Each is told by mail and opens it signed in, within the round's days (three unless set). 409 `out_of_credits` when the tests bought do not cover these and the ones already out. Needs hire:decide and attempt:start.",
        security: SECURED,
        params: jobParams,
        body: z.object({ ids }).strict(),
        response: {
          200: bulk.extend({
            before: z
              .array(z.object({ id: z.string(), reason: z.enum(["has_this_test", "took_this_test"]), jobTitle: z.string().nullable() }))
              .readonly()
              .describe("Who has this very test already, from another job: take that result, or have them sit it again."),
          }),
          ...hireRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => tests.send(actor, request.params.jobId, request.body.ids));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/extend-test",
    {
      schema: {
        tags: HIRING,
        summary: "Give more days for the test",
        description: "To those who have not opened theirs, and those whose time ran out. Counted from now.",
        security: SECURED,
        params: jobParams,
        body: z.object({ ids, days: z.number().int().min(1).max(14) }).strict(),
        response: { 200: bulk, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => tests.extend(actor, request.params.jobId, request.body.ids, request.body.days));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/nudge-test",
    {
      schema: {
        tags: HIRING,
        summary: "Remind those who have not opened the test",
        description: "At most once an hour each.",
        security: SECURED,
        params: jobParams,
        body: z.object({ ids }).strict(),
        response: { 200: bulk, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => tests.nudge(actor, request.params.jobId, request.body.ids));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/:applicationId/test-again",
    {
      schema: {
        tags: HIRING,
        summary: "Take an earlier result of this test, or have them sit it again",
        description: "`reuse`: the result they have from another job counts here. `retake`: a new sitting, for a reason of ten characters or more, which the audit log keeps.",
        security: SECURED,
        params: jobParams.extend(applicationParams.shape),
        body: z.object({ how: z.enum(["reuse", "retake"]), reason: z.string().max(MAX_TEXT).nullable().default(null) }).strict(),
        response: { 200: S.okResponse, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => tests.again(actor, request.params.jobId, request.params.applicationId, request.body.how, request.body.reason));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  // --- the applicant (B23) ----------------------------------------------------------------------

  /** The signed-in candidate and the organisation of an application of theirs, or an answer already sent. */
  async function own(request: FastifyRequest, reply: FastifyReply, applicationId: string) {
    const account: CandidateAccount | null = await candidates.account(bearer(request));
    if (account === null) {
      await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return null;
    }
    const orgId = await answer(reply, () => applications.orgOf(account, applicationId));
    return orgId === REFUSED ? null : { account, orgId };
  }

  routes.get(
    "/candidate/applications/:applicationId/test",
    {
      schema: {
        tags: ["Applicant"],
        summary: "What my test is, before I begin",
        description: "Its shape, its marking, and what opening it asks for: the notice, the camera. Starts nothing.",
        security: SIGNED_IN,
        params: applicationParams,
        response: { 200: briefingSchema, 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal },
      },
    },
    async (request, reply) => {
      const mine = await own(request, reply, request.params.applicationId);
      if (mine === null) return;
      const briefing = await answer(reply, () => tests.briefing(mine.account, mine.orgId, request.params.applicationId));
      if (briefing !== REFUSED) return reply.send(briefing as z.infer<typeof briefingSchema>);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/test",
    {
      schema: {
        tags: ["Applicant"],
        summary: "Open my test",
        description:
          "Begins it the first time, and goes on with it after that, until it closes. Answers as opening an invitation does: 403 not_open_yet, 410 window_closed, 428 consent_required or camera_required. 402 when the company has run out of tests: not the candidate's doing, and the company is told.",
        security: SIGNED_IN,
        params: applicationParams,
        body: z
          .object({
            consent: z
              .object({ noticeVersion: z.number().int().min(1), noticeHash: z.string().regex(/^[0-9a-f]{64}$/).optional().describe("The notice as it was shown; needed where the round names how the test is watched.") })
              .optional(),
            camera: z.boolean().optional(),
            deviceId: z.string().regex(/^[A-Za-z0-9_-]{8,64}$/).optional().describe("This tab's own random id, needed for a test that runs on one device at a time; sent with every request of it as x-parikshaa-device."),
            takeover: z.boolean().optional().describe("Bring a test that is open on another device here; both are recorded."),
          })
          .strict(),
        response: {
          200: z.object({ token: z.string(), attemptId: z.string(), resumed: z.boolean() }),
          401: S.errorResponse,
          402: S.errorResponse,
          403: z.union([z.object({ error: z.literal("not_open_yet"), opensAt: z.string(), closesAt: z.string() }), z.object({ error: z.enum(["outside_network", "waiting_for_start", "safe_browser_required"]), message: z.string() })]),
          404: S.errorResponse,
          409: z.union([
            z.object({ error: z.literal("device_in_use"), message: z.string(), since: z.string(), lastSeenAt: z.string(), sameNetwork: z.boolean() }).describe("Open on another device: ask, then send takeover."),
            hireRefusal,
          ]),
          422: hireRefusal,
          503: hireRefusal,
          410: z.object({ error: z.literal("window_closed"), opensAt: z.string(), closesAt: z.string() }),
          428: z.union([z.object({ error: z.literal("consent_required"), notice: noticeSchema }), z.object({ error: z.literal("camera_required"), proctoring: S.watchedPolicy })]),
        },
      },
    },
    async (request, reply) => {
      const mine = await own(request, reply, request.params.applicationId);
      if (mine === null) return;
      try {
        const opened = await answer(reply, () =>
          tests.start(mine.account, mine.orgId, request.params.applicationId, { ...request.body, ip: request.ip, userAgent: request.headers["user-agent"] ?? "" }),
        );
        if (opened !== REFUSED) return reply.send(opened);
      } catch (error) {
        const refusal = redeemRefusal(error);
        if (refusal === null) throw error;
        return reply.code(refusal.status).send(refusal.body as never);
      }
    },
  );
}
