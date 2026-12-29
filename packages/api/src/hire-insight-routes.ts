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
import type { HireInsight } from "./hire-insight.js";
import { hireRefusals, hireStatus, roundKind } from "./hire-routes.js";
import { attemptPlayback, attemptWatched } from "./proctoring-routes.js";
import { reportResponse } from "./results-routes.js";
import type { Actor, Permission } from "./staff-auth.js";

/** Applicants side by side, a job's report, and what the final check needs (docs/HIRE-V2.md §3, §10 M2; H5b). */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const TAGS = ["Hiring"];
const SECURED = [{ staffAuth: [] }];
const jobParams = z.object({ jobId: z.string().min(1).max(80) });
const roundStatus = z.enum(["pending", "invited", "in_progress", "done", "passed", "failed", "skipped", "expired", "abandoned"]);
const counts = z.record(z.string(), z.number().int());

const compared = z.object({
  id: z.string(),
  name: z.string(),
  ref: z.string(),
  status: z.string(),
  roundId: z.string().nullable(),
  experienceYears: z.number().nullable().describe("As the applicant wrote it in their profile; null if they did not."),
  overall: z.number().nullable().describe("The mean of the rounds that have a score, by weight. Integrity is beside it, never in it."),
  rounds: z.array(z.object({ id: z.string(), title: z.string(), kind: roundKind, status: roundStatus.nullable(), score: z.number().nullable(), rating: z.number().nullable(), ratedBy: z.enum(["person", "ai"]).nullable().describe("Whose marks the rating is; only a person's count."), recommendation: z.string().nullable() })).readonly(),
  sections: z.array(z.object({ title: z.string(), percent: z.number().nullable() })).readonly(),
  skills: z.array(z.object({ skill: z.string(), level: z.enum(["none", "some", "strong"]), quotes: z.array(z.string()).readonly(), unverified: z.boolean() })).readonly().describe("The AI's reading of the skills the job must have (AI: may be wrong)."),
  integrity: z.object({ level: z.enum(["not_checked", "clear", "review", "high"]), verdict: z.enum(["genuine", "not_genuine"]).nullable(), signs: z.array(z.string()).readonly(), passed: z.array(z.string()).readonly().describe("The checks that ran and found nothing.") }),
});

const report = z.object({
  applied: z.number().int(),
  byStatus: counts,
  rounds: z
    .array(
      z.object({
        id: z.string(),
        title: z.string(),
        kind: z.string(),
        reached: z.number().int(),
        passed: z.number().int(),
        waiting: z.number().int(),
        rejected: z.number().int(),
        medianDays: z.number().nullable(),
      }),
    )
    .readonly(),
  sources: z.array(z.object({ source: z.string(), tag: z.string().nullable(), applied: z.number().int(), offered: z.number().int(), hired: z.number().int(), far: z.number().int().describe("Of them, how many came to `farRound` or beyond it.") })).readonly(),
  farRound: z.string().nullable().describe("The title of the round `far` is counted from: the first interview, by the AI or a person, else the last step."),
  offers: z.object({ made: z.number().int(), waiting: z.number().int(), accepted: z.number().int(), declined: z.number().int(), expired: z.number().int(), declineReasons: counts }),
  hired: z.number().int(),
  joined: z.number().int(),
  didNotJoin: z.number().int(),
  medianDaysToHire: z.number().nullable(),
  medianDaysToLive: z.number().nullable().describe("From applying to first coming to a round with a person."),
  signs: z.object({ cases: z.number().int(), decided: z.number().int() }).describe("Applications with something to look at, and of them those a person has decided about. A sign is no finding."),
  skills: z
    .array(z.object({ roundId: z.string(), title: z.string(), people: z.number().int(), percent: z.number(), need: z.number().nullable() }))
    .readonly()
    .describe("The parts of the job's tests: the average of those marked, and the marks asked for in that part (the exam's cut-off for it), if any."),
  rejectReasons: counts,
});

const finalCheck = z.object({
  name: z.string(),
  ref: z.string(),
  test: z
    .object({
      attemptId: z.string(),
      photos: z.object({ selfie: z.string().nullable(), id: z.string().nullable(), during: z.array(z.string()).readonly() }).describe("By id: read each at /hire/applications/{applicationId}/final-check/photos/{id}."),
      code: z.array(z.object({ question: z.string(), language: z.string(), source: z.string(), score: z.number().nullable(), max: z.number() })).readonly(),
      followUps: z.array(z.object({ question: z.string(), reply: z.string().nullable() })).readonly(),
    })
    .nullable(),
});

export function registerHireInsightRoutes(
  routes: Routes,
  deps: { readonly insight: HireInsight; readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null> },
): void {
  const refused = (reply: FastifyReply, error: unknown) => {
    if (!(error instanceof HireRefused)) throw error;
    return reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
  };

  routes.get(
    "/hire/jobs/:jobId/compare",
    {
      schema: {
        tags: TAGS,
        summary: "Two to four applicants side by side",
        description: "Their marks round by round, what the resume shows of the skills the job must have, and the signs about each. For those who decide.",
        security: SECURED,
        params: jobParams,
        querystring: z.object({ ids: z.string().max(400).describe("Application ids, with commas between them.") }),
        response: { 200: z.object({ applicants: z.array(compared).readonly() }), ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        return reply.send({ applicants: await deps.insight.compare(actor, request.params.jobId, request.query.ids.split(",").map((id) => id.trim()).filter((id) => id !== "")) });
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.get(
    "/hire/jobs/:jobId/report",
    {
      schema: { tags: TAGS, summary: "How a job's hiring goes", description: "Counts and medians: each round, where applicants came from, offers, time to hire. Nobody by name.", security: SECURED, params: jobParams, response: { 200: report, ...hireRefusals } },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:review");
      if (actor === null) return;
      try {
        return reply.send(await deps.insight.report(actor, request.params.jobId));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.get(
    "/hire/applications/:applicationId/final-check",
    {
      schema: {
        tags: TAGS,
        summary: "What to have in front of one in the final check",
        description: "The photos of who sat the test, to hold beside who has come, and the code to ask them about. Needs hire:decide, and attempt:review or, for a job one manages, hire:interview once the applicant has reached the final check (409 `not_in_final_check`).",
        security: SECURED,
        params: z.object({ applicationId: z.string().min(1).max(80) }),
        response: { 200: finalCheck, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        return reply.send(await deps.insight.finalCheck(actor, request.params.applicationId));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.get(
    "/hire/applications/:applicationId/final-check/photos/:photoId",
    {
      schema: {
        tags: TAGS,
        summary: "A photo the final check shows, as an image",
        description: "One of those `final-check` names, for whoever may read it; no other photo of the test opens here.",
        security: SECURED,
        params: z.object({ applicationId: z.string().min(1).max(80), photoId: z.string().min(1).max(80) }),
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        const { image, type } = await deps.insight.finalCheckPhoto(actor, request.params.applicationId, request.params.photoId);
        return reply.header("cache-control", "private, max-age=300").type(type).send(image);
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  const testParams = z.object({ applicationId: z.string().min(1).max(80), attemptId: z.string().min(1).max(200) });
  routes.get(
    "/hire/applications/:applicationId/tests/:attemptId",
    {
      schema: {
        tags: TAGS,
        summary: "An applicant's test, for who decides on them",
        description:
          "The marks and answers, what the camera and the browser saw, how the code was written, and what was asked of the AI assistant. `attemptId` is one of the application's own results'. Needs hire:decide, and attempt:review or, for a job one manages, hire:interview.",
        security: SECURED,
        params: testParams,
        response: {
          200: z.object({
            report: reportResponse,
            watched: attemptWatched.nullable(),
            playback: attemptPlayback,
            assists: z.array(z.object({ questionId: z.string(), prompt: z.string(), reply: z.string(), code: z.string().nullable(), at: z.number() })).readonly(),
          }),
          ...hireRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        return reply.send(await deps.insight.test(actor, request.params.applicationId, request.params.attemptId));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.get(
    "/hire/applications/:applicationId/tests/:attemptId/photos/:photoId",
    {
      schema: { tags: TAGS, summary: "A photo of an applicant's test, as an image", description: "For whoever may read the test.", security: SECURED, params: testParams.extend({ photoId: z.string().min(1).max(80) }) },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        const { image, type } = await deps.insight.testPhoto(actor, request.params.applicationId, request.params.attemptId, request.params.photoId);
        return reply.header("cache-control", "private, max-age=300").type(type).send(image);
      } catch (error) {
        return refused(reply, error);
      }
    },
  );
}
