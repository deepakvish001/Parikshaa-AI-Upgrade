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
import type { OrgId } from "@parikshaa/core";
import type { CandidateAccount } from "@parikshaa/store";
import { AiInterviewGone } from "./ai-interview.js";
import { aiAnswerSignalsSchema, aiRoomSchema } from "./ai-interview-routes.js";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import { MAX_ASK, type HireInterviews } from "./hire-interviews.js";
import { MAX_BULK, MAX_TEXT } from "./hire-pipeline.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import { roomCodeSchema, roomSchema } from "./interview-routes.js";
import { InterviewGone, LANGUAGES } from "./interviews.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * A job's interview rounds (docs/HIRE-V2.md §10 P10, B25–B28; H4b): what the
 * company arranges, under `/hire/`, and what the applicant does, under
 * `/candidate/applications/`, signed in and never by a link.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const APPLICANT = ["Applicant"];
const SECURED = [{ staffAuth: [] }];
const SIGNED_IN = [{ candidateAuth: [] }];
const REFUSED = Symbol("refused");

const jobParams = z.object({ jobId: z.string().min(1).max(80) });
const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });
const both = jobParams.extend(applicationParams.shape);
const ids = z.array(z.string().min(1).max(80)).min(1).max(MAX_BULK);
const bulk = z.object({ done: z.array(z.string()).readonly(), refused: z.array(z.object({ id: z.string(), reason: z.string() })).readonly() });
const how = {
  minutes: z.number().int().min(10).max(240).optional().describe("As the round says, unless given."),
  panel: z.array(z.string().max(100)).max(8).optional().describe("Staff who hold it, by id. The round's panel unless given; with none named, whoever arranges it."),
  meetingUrl: z.string().max(500).nullable().optional().describe("The video call's link; without one, a room is made."),
  problem: z.string().max(20_000).optional(),
  language: z.enum(LANGUAGES).optional(),
};
const myInterview = z.object({
  state: z.enum(["choose", "asked", "scheduled"]),
  slots: z.array(z.string()).readonly().describe("The times still open, to choose one of."),
  scheduledAt: z.string().nullable(),
  minutes: z.number(),
  interviewer: z.string().nullable(),
  meetingUrl: z.string().nullable().describe("The video call, once a time is booked."),
});
const applicantRefusals = { 401: S.errorResponse, 402: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal, 429: S.errorResponse } as const;

export function registerHireInterviewRoutes(
  routes: Routes,
  deps: {
    readonly interviews: HireInterviews;
    readonly applications: HireApplications;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { interviews, applications, candidates, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof AiInterviewGone || error instanceof InterviewGone) {
        await reply.code(404).send({ error: "interview_not_found", message: "This interview was called off" });
        return REFUSED;
      }
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }

  // --- the company: AI interviews ---------------------------------------------------------------

  routes.post(
    "/hire/jobs/:jobId/applications/send-ai-interview",
    {
      schema: {
        tags: HIRING,
        summary: "Send the round's AI interview",
        description:
          "To applicants standing in an AI interview round. Each is told by mail and begins it signed in, within the round's days (three unless set). One who asked that no AI read their application is not sent it. `again`: a reason of ten characters or more, to have it once more. Needs hire:decide and exam:write, and a verified company.",
        security: SECURED,
        params: jobParams,
        body: z.object({ ids, again: z.string().max(MAX_TEXT).nullable().default(null) }).strict(),
        response: { 200: bulk, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.sendAi(actor, request.params.jobId, request.body.ids, request.body.again));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/extend-ai-interview",
    {
      schema: {
        tags: HIRING,
        summary: "Give more days to begin the AI interview",
        description: "To those who have not begun theirs and still could. Counted from now. One whose time ran out is sent it afresh.",
        security: SECURED,
        params: jobParams,
        body: z.object({ ids, days: z.number().int().min(1).max(14) }).strict(),
        response: { 200: bulk, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.extendAi(actor, request.params.jobId, request.body.ids, request.body.days));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  // --- the company: interviews with people --------------------------------------------------------

  routes.post(
    "/hire/jobs/:jobId/applications/:applicationId/interview",
    {
      schema: {
        tags: HIRING,
        summary: "Book the round's interview, or move it",
        description:
          "For an applicant in an interview or final check round. The panel and the applicant are told, with a calendar file; the applicant opens it signed in. 409 `panel_busy` when someone on the panel has another interview then, unless `evenIfBusy`. Needs hire:decide and attempt:review.",
        security: SECURED,
        params: both,
        body: z.object({ scheduledAt: z.string(), evenIfBusy: z.boolean().optional(), ...how }).strict(),
        response: { 200: z.object({ interviewId: z.string(), scheduledAt: z.string(), minutes: z.number() }), ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.schedule(actor, request.params.jobId, request.params.applicationId, request.body));
      if (out !== REFUSED) return reply.send({ interviewId: out.id, scheduledAt: out.scheduledAt, minutes: out.minutes });
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/:applicationId/interview/offer",
    {
      schema: {
        tags: HIRING,
        summary: "Offer times for the interview",
        description: "Two to five, of which the applicant chooses one; reminded after 48 hours. A time goes to whoever takes it first. An interview booked already stays until they choose.",
        security: SECURED,
        params: both,
        body: z.object({ slots: z.array(z.string()).min(2).max(5), ...how }).strict(),
        response: { 200: S.okResponse, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.offer(actor, request.params.jobId, request.params.applicationId, request.body));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  routes.post(
    "/hire/jobs/:jobId/applications/:applicationId/interview/no-show",
    {
      schema: { tags: HIRING, summary: "The applicant did not come", description: "Once the interview's time has begun. It can be booked again.", security: SECURED, params: both, response: { 200: S.okResponse, ...hireRefusals } },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.noShow(actor, request.params.jobId, request.params.applicationId));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  routes.delete(
    "/hire/jobs/:jobId/applications/:applicationId/interview",
    {
      schema: { tags: HIRING, summary: "Call the interview off", description: "Or take back the times offered. The panel and the applicant are told; the application stays where it is.", security: SECURED, params: both, response: { 200: S.okResponse, ...hireRefusals } },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => interviews.cancel(actor, request.params.jobId, request.params.applicationId));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  routes.delete(
    "/hire/jobs/:jobId/applications/:applicationId/interview/panel/:userId",
    {
      schema: {
        tags: HIRING,
        summary: "Take someone off the interview's panel",
        description: "The interview goes on with the others, and closes if they have all scored. They alone are told. 409 `last_on_panel`, `scored` (whoever has scored stays), `not_on_panel`, `not_scheduled`. For who may arrange it. Audited.",
        security: SECURED,
        params: both.extend({ userId: z.string().min(1).max(80) }),
        response: { 200: S.okResponse, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const { jobId, applicationId, userId } = request.params;
      const out = await answer(reply, () => interviews.takeOffPanel(actor, jobId, applicationId, userId));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  // --- the applicant (B25) --------------------------------------------------------------------------

  /** Run it for the signed-in candidate on an application of theirs, or answer why not. */
  async function own<T>(request: FastifyRequest, reply: FastifyReply, applicationId: string, fn: (account: CandidateAccount, orgId: OrgId) => Promise<T>): Promise<T | typeof REFUSED> {
    const account = await candidates.account(bearer(request));
    if (account === null) {
      await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return REFUSED;
    }
    return answer(reply, async () => fn(account, await applications.orgOf(account, applicationId)));
  }

  routes.get(
    "/candidate/applications/:applicationId/ai-interview",
    { schema: { tags: APPLICANT, summary: "My AI interview, as it stands", description: "The conversation so far. Begins nothing.", security: SIGNED_IN, params: applicationParams, response: { 200: aiRoomSchema, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.aiRoom(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/ai-interview/start",
    { schema: { tags: APPLICANT, summary: "Begin my AI interview", description: "The clock starts and the first question is asked. Called again, it goes on with it.", security: SIGNED_IN, params: applicationParams, response: { 200: aiRoomSchema, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.startAi(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/ai-interview/answer",
    { schema: { tags: APPLICANT, summary: "Answer the question on screen", security: SIGNED_IN, params: applicationParams, body: aiAnswerSignalsSchema, response: { 200: aiRoomSchema, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.answerAi(account, orgId, applicationId, request.body));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/ai-interview/finish",
    { schema: { tags: APPLICANT, summary: "Finish my AI interview now", description: "Before its questions or its time are done. It cannot be opened again. The questions not reached are told to the company as not reached, never as wrong.", security: SIGNED_IN, params: applicationParams, response: { 200: aiRoomSchema, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.finishAi(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId/interview",
    { schema: { tags: APPLICANT, summary: "My interview: the times to choose from, or when it is", security: SIGNED_IN, params: applicationParams, response: { 200: myInterview, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.mine(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/choose",
    {
      schema: { tags: APPLICANT, summary: "Take one of the times offered", description: "409 `slot_gone` when it is not open any more: read the times again.", security: SIGNED_IN, params: applicationParams, body: z.object({ slot: z.string().max(40) }).strict(), response: { 200: myInterview, ...applicantRefusals } },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.choose(account, orgId, applicationId, request.body.slot));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/ask",
    {
      schema: { tags: APPLICANT, summary: "Ask for another time", description: "Once, until the company answers. What I write goes to those who decide on my application.", security: SIGNED_IN, params: applicationParams, body: z.object({ note: z.string().max(MAX_ASK).default("") }).strict(), response: { 200: myInterview, ...applicantRefusals } },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.askAnotherTime(account, orgId, applicationId, request.body.note));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId/interview/room",
    { schema: { tags: APPLICANT, summary: "My interview's room", description: "The video call, the problem and my code; never the notes or the scorecard.", security: SIGNED_IN, params: applicationParams, response: { 200: roomSchema, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.room(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.put(
    "/candidate/applications/:applicationId/interview/room/code",
    { schema: { tags: APPLICANT, summary: "My code, as I type it", security: SIGNED_IN, params: applicationParams, body: roomCodeSchema, response: { 200: z.object({ savedAt: z.string() }), ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => interviews.writeCode(account, orgId, applicationId, request.body.code, request.body.language));
      if (out !== REFUSED) return reply.send(out);
    },
  );
}
