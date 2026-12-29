import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import { myApplication } from "./hire-apply-routes.js";
import { MAX_ANSWER, MAX_QUESTION, type HireQuestions } from "./hire-questions.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/** A question to an applicant, and their answer in words within a day (docs/hire/lanes/L2.md, section 6). */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });
const question = z.object({
  id: z.string(),
  code: z.string().nullable().describe("The sign it was asked about. The applicant is not told."),
  question: z.string(),
  askedBy: z.string(),
  askedAt: z.string(),
  answerBy: z.string(),
  answer: z.string().nullable(),
  answeredAt: z.string().nullable(),
  state: z.enum(["waiting", "answered", "not_answered"]).describe("not_answered is no sign by itself."),
});
const questions = z.object({ questions: z.array(question).readonly() });

export function registerHireQuestionRoutes(
  routes: Routes,
  deps: {
    readonly questions: HireQuestions;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const refused = (reply: FastifyReply, error: unknown) => {
    if (!(error instanceof HireRefused)) throw error;
    return reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
  };
  const company = { tags: ["Hiring"], security: [{ staffAuth: [] }], params: applicationParams, response: { 200: questions, ...hireRefusals } };

  routes.get("/hire/applications/:applicationId/questions", { schema: { ...company, summary: "What the applicant was asked, and answered" } }, async (request, reply) => {
    const actor = await deps.staff(request, reply, "hire:decide");
    if (actor === null) return;
    try {
      return reply.send({ questions: await deps.questions.list(actor, request.params.applicationId) });
    } catch (error) {
      return refused(reply, error);
    }
  });

  routes.post(
    "/hire/applications/:applicationId/questions",
    {
      schema: {
        ...company,
        summary: "Ask the applicant a question",
        description:
          "They are told by mail that there is one, and have 24 hours to answer it at /my, signed in. They read only the question: never the sign, how it was seen or its level, so it may not say them either. One at a time (409 `waiting`), five in all (409 `too_many`). Audited.",
        body: z.object({ question: z.string().max(MAX_QUESTION * 2), code: z.string().min(1).max(60).nullable().default(null).describe("The sign it is about, for the company's own record.") }).strict(),
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      try {
        return reply.send({ questions: await deps.questions.ask(actor, request.params.applicationId, request.body) });
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/questions/:questionId/answer",
    {
      schema: {
        tags: ["Applicant"],
        summary: "Answer the company's question",
        description: "Once, and within its 24 hours. 409: `answered`, or `over`.",
        security: [{ candidateAuth: [] }],
        params: applicationParams.extend({ questionId: z.string().min(1).max(80) }),
        body: z.object({ answer: z.string().max(MAX_ANSWER * 2) }).strict(),
        response: { 200: myApplication, 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal },
      },
    },
    async (request, reply) => {
      const account = await deps.candidates.account(deps.bearer(request));
      if (account === null) return reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      try {
        return reply.send(await deps.questions.answer(account, request.params.applicationId, request.params.questionId, request.body.answer));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );
}
