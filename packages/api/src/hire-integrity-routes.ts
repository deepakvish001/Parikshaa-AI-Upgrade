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
import { HireRefused } from "./hire.js";
import type { HireIntegrity } from "./hire-integrity.js";
import { MAX_TEXT } from "./hire-pipeline.js";
import { hireRefusals, hireStatus } from "./hire-routes.js";
import type { Actor, Permission } from "./staff-auth.js";

/** Whether an applicant is who they say (docs/HIRE-V2.md §6, §10 S14, P2, F18; H5a): for those who decide on them. */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const TAGS = ["Hiring"];
const SECURED = [{ staffAuth: [] }];
const params = z.object({ applicationId: z.string().min(1).max(80) });
const integrity = z.object({
  computedAt: z.string(),
  level: z.enum(["not_checked", "clear", "review", "high"]).describe("`clear` only when the checks that matter have run. `high` only from what is certain, or what a person said: moving them on then needs a reason."),
  score: z.number().nullable().describe("100 less 10 for each sign to look at and 30 for each high one; null until checked."),
  reasons: z
    .array(
      z.object({
        code: z.string(),
        severity: z.enum(["info", "warn", "high"]),
        source: z.enum(["record", "person", "pattern", "ai"]).describe("Where it comes from. A pattern or the AI's word is only a reason to look."),
        detail: z.string(),
        counts: z.boolean(),
        confirmedBy: z.string().optional(),
        confirmedAt: z.string().optional(),
        note: z.string().optional(),
      }),
    )
    .readonly(),
  coverage: z.record(z.string(), z.enum(["passed", "flagged", "not_run"])).describe("Each check, and whether it ran for them."),
  verdict: z.enum(["genuine", "not_genuine"]).nullable(),
  reviewedBy: z.string().nullable(),
  reviewedAt: z.string().nullable(),
  note: z.string().nullable(),
});

const photos = z.array(z.object({ id: z.string(), at: z.string() })).readonly();
const timeline = z.object({
  attemptId: z.string(),
  startedAt: z.string(),
  endedAt: z.string(),
  photos: z.object({ camera: photos, screen: photos, phone: photos }),
  moments: z.array(z.object({ at: z.string(), code: z.string(), seenBy: z.enum(["camera", "screen", "phone", "page"]), seconds: z.number().int().nullable() })).readonly().describe("What lies behind the signs, by the sign's code."),
  more: z.number().int().describe("Moments left out."),
});

export function registerHireIntegrityRoutes(
  routes: Routes,
  deps: { readonly integrity: HireIntegrity; readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null> },
): void {
  const answer = async <T extends object>(request: FastifyRequest, reply: FastifyReply, fn: (actor: Actor) => Promise<T>) => {
    const actor = await deps.staff(request, reply, "hire:decide");
    if (actor === null) return;
    try {
      return reply.send(await fn(actor));
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      return reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
    }
  };
  const response = { 200: integrity, ...hireRefusals };

  routes.get(
    "/hire/applications/:applicationId/integrity",
    { schema: { tags: TAGS, summary: "Whether an applicant is who they say: the signs and the checks", description: "Signs for a person to look at, never a finding. The candidate is not shown them.", security: SECURED, params, response } },
    (request, reply) => answer(request, reply, (actor) => deps.integrity.read(actor, request.params.applicationId, false)),
  );
  routes.get(
    "/hire/applications/:applicationId/integrity/timeline",
    {
      schema: {
        tags: TAGS,
        summary: "The test on one line of time: camera, screen and phone, and when each sign was seen",
        description: "Of the latest test they handed in; `timeline` is null if there is none. Read each photo at /attempts/{attemptId}/proctoring/photos/{id}. A moment is a reason to look, never a finding. Needs hire:decide and attempt:review.",
        security: SECURED,
        params,
        response: { 200: z.object({ timeline: timeline.nullable() }), ...hireRefusals },
      },
    },
    (request, reply) => answer(request, reply, async (actor) => ({ timeline: await deps.integrity.timeline(actor, request.params.applicationId) })),
  );
  routes.post(
    "/hire/applications/:applicationId/integrity/refresh",
    { schema: { tags: TAGS, summary: "Read the records again", description: "After an identity review or a viva reading, which it does not hear of by itself.", security: SECURED, params, response } },
    (request, reply) => answer(request, reply, (actor) => deps.integrity.read(actor, request.params.applicationId, true)),
  );
  routes.post(
    "/hire/applications/:applicationId/integrity/review",
    {
      schema: {
        tags: TAGS,
        summary: "Say whether the applicant is genuine",
        description: "With what was seen, in ten characters or more. `genuine` lifts a high level for moving them on. It turns nobody down. Audited.",
        security: SECURED,
        params,
        body: z.object({ verdict: z.enum(["genuine", "not_genuine"]), note: z.string().max(MAX_TEXT) }).strict(),
        response,
      },
    },
    (request, reply) => answer(request, reply, (actor) => deps.integrity.review(actor, request.params.applicationId, request.body.verdict, request.body.note)),
  );
  routes.post(
    "/hire/applications/:applicationId/integrity/confirm",
    {
      schema: {
        tags: TAGS,
        summary: "Confirm a sign",
        description: "Someone looked, and it is so: from then on it counts as high. Audited.",
        security: SECURED,
        params,
        body: z.object({ code: z.string().min(1).max(60), note: z.string().max(MAX_TEXT) }).strict(),
        response,
      },
    },
    (request, reply) => answer(request, reply, (actor) => deps.integrity.confirm(actor, request.params.applicationId, request.body.code, request.body.note)),
  );
}
