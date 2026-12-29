import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { OrgId } from "@parikshaa/core";
import type { CandidateAccount } from "@parikshaa/store";
import { CandidateRefused, type Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import { MAX_INPUT, MAX_MESSAGE, MAX_PROBLEMS, MAX_TEST_TEXT, MAX_TESTS_GIVEN, type HireRooms } from "./hire-rooms.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import { roomCodeSchema } from "./interview-routes.js";
import { InterviewGone } from "./interviews.js";
import * as S from "./schemas.js";
import { interviewRight } from "./interview-reach.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * Running the code and writing to each other in an applicant's live interview (docs/HIRE-V2.md §10 B25): the applicant's
 * side under `/candidate/applications/`, signed in, and the panel's under `/hire/interviews/`.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const APPLICANT = ["Applicant"];
const SECURED = [{ staffAuth: [] }];
const SIGNED_IN = [{ candidateAuth: [] }];
const REFUSED = Symbol("refused");

const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });
const interviewParams = z.object({ interviewId: z.string().min(1).max(80) });
const since = z.object({ after: z.coerce.number().int().min(0).default(0).describe("The `seq` of the last entry you have.") });
const outcome = z.enum(["ran", "failed", "did_not_compile", "too_slow", "too_big"]);
const n = z.coerce.number().int().min(1).max(MAX_PROBLEMS);
const which = z.number().int().min(1).max(MAX_PROBLEMS).default(1).describe("Which of the interview's problems.");
const test = z.object({ input: z.string().max(MAX_TEST_TEXT), expected: z.string().max(MAX_TEST_TEXT) });
const myProblems = z.object({ problems: z.array(z.object({ n: z.number(), problem: z.string(), language: z.string(), code: z.string(), tests: z.number().describe("How many tests the company gave with it.") })).readonly() });
const allProblems = z.object({ problems: z.array(z.object({ n: z.number(), problem: z.string(), language: z.string(), code: z.string(), codeUpdatedAt: z.string().nullable(), tests: z.array(test).readonly() })).readonly() });
const entry = z.object({
  seq: z.number(),
  at: z.string(),
  mine: z.boolean(),
  name: z.string(),
  run: z
    .object({
      language: z.string(),
      input: z.string(),
      outcome,
      output: z.string(),
      errors: z.string(),
      timeMs: z.number().nullable(),
      problem: z.number().optional().describe("Which of the interview's problems; the first when absent."),
      tests: z
        .array(z.object({ input: z.string(), expected: z.string(), output: z.string(), passed: z.boolean(), outcome }))
        .readonly()
        .optional()
        .describe("The company's tests, when it was these that ran."),
    })
    .nullable()
    .describe("A run of the candidate's code, and what it printed."),
  text: z.string().nullable().describe("A message."),
});
const log = z.object({ runs: z.boolean().describe("Whether this server can run code."), entries: z.array(entry).readonly() });
const input = z.string().max(MAX_INPUT).default("").describe("What the program reads: its standard input, or for SQL the statements that make the tables.");
const message = z.object({ text: z.string().max(MAX_MESSAGE * 2) }).strict();

const applicantRefusals = { 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal, 503: hireRefusal } as const;
const staffRefusals = { ...hireRefusals, 503: hireRefusal } as const;

export function registerHireRoomRoutes(
  routes: Routes,
  deps: {
    readonly rooms: HireRooms;
    readonly applications: HireApplications;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  },
): void {
  const { rooms, applications, candidates, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof InterviewGone) {
        await reply.code(404).send({ error: "interview_not_found", message: "This interview was called off" });
        return REFUSED;
      }
      if (error instanceof CandidateRefused) {
        await reply.code(error.code === "too_many" ? 429 : 503).send({ error: error.code, message: error.message });
        return REFUSED;
      }
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }
  async function own<T>(request: FastifyRequest, reply: FastifyReply, applicationId: string, fn: (account: CandidateAccount, orgId: OrgId) => Promise<T>): Promise<T | typeof REFUSED> {
    const account = await candidates.account(bearer(request));
    if (account === null) {
      await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return REFUSED;
    }
    return answer(reply, async () => fn(account, await applications.orgOf(account, applicationId)));
  }

  // --- the applicant -------------------------------------------------------------------------------

  routes.get(
    "/candidate/applications/:applicationId/interview/room/log",
    { schema: { tags: APPLICANT, summary: "What was run and said in my interview", description: "Oldest first, after the last one you have.", security: SIGNED_IN, params: applicationParams, querystring: since, response: { 200: log, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.log(account, orgId, applicationId, request.query.after));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId/interview/room/problems",
    { schema: { tags: APPLICANT, summary: "My interview's problems", description: "While the room is open, each with my code. The panel may add one as it goes on.", security: SIGNED_IN, params: applicationParams, response: { 200: myProblems, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.problems(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send({ problems: out });
    },
  );

  routes.put(
    "/candidate/applications/:applicationId/interview/room/problems/:n/code",
    { schema: { tags: APPLICANT, summary: "My code of one of the problems, as I type it", security: SIGNED_IN, params: applicationParams.extend({ n }), body: roomCodeSchema, response: { 200: z.object({ savedAt: z.string() }), ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.write(account, orgId, applicationId, request.params.n, request.body.code, request.body.language));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/room/run",
    {
      schema: {
        tags: APPLICANT,
        summary: "Run my code",
        description: "Keeps the code and runs it with the input given, or with none on the company's tests where the problem has some; the panel sees what it printed. One at a time in an interview, and so many in all: 409 `running`, `too_fast`, `no_runs_left`. 503 `no_runner` where the server runs no code.",
        security: SIGNED_IN,
        params: applicationParams,
        body: roomCodeSchema.extend({ input, problem: which }).strict(),
        response: { 200: entry, ...applicantRefusals },
      },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.run(account, orgId, applicationId, request.body));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/room/messages",
    { schema: { tags: APPLICANT, summary: "Write to the panel in my interview", description: "Kept with the interview.", security: SIGNED_IN, params: applicationParams, body: message, response: { 200: entry, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.say(account, orgId, applicationId, request.body.text));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/mail-link",
    {
      schema: {
        tags: APPLICANT,
        summary: "Email me the link to my application",
        description: "To the account's own address and no other, to go on with on a computer; a few a day. The link opens only signed in.",
        security: SIGNED_IN,
        params: applicationParams,
        response: { 200: z.object({ sentTo: z.string() }), ...applicantRefusals, 429: S.errorResponse, 503: S.errorResponse },
      },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => rooms.mailLink(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  // --- the panel -------------------------------------------------------------------------------------

  routes.get(
    "/hire/interviews/:interviewId/log",
    { schema: { tags: HIRING, summary: "What was run and said in an applicant's interview", description: "For its panel, also once it is over. Oldest first, after the last one you have.", security: SECURED, params: interviewParams, querystring: since, response: { 200: log, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, interviewRight);
      if (actor === null) return;
      const out = await answer(reply, () => rooms.panelLog(actor, request.params.interviewId, request.query.after));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/hire/interviews/:interviewId/problems",
    { schema: { tags: HIRING, summary: "An applicant's interview: its problems, tests and code", description: "For its panel, also once it is over.", security: SECURED, params: interviewParams, response: { 200: allProblems, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, interviewRight);
      if (actor === null) return;
      const out = await answer(reply, () => rooms.panelProblems(actor, request.params.interviewId));
      if (out !== REFUSED) return reply.send({ problems: out });
    },
  );

  routes.put(
    "/hire/interviews/:interviewId/problems/:n",
    {
      schema: {
        tags: HIRING,
        summary: "Add the next problem to an applicant's interview, or change one",
        description: "For its panel, until it is over; the candidate sees it at once if the room is open. `tests`: an input and what the program should print, compared without trailing space; the candidate sees them when their code runs. For the first problem only the tests are taken: its words are the interview's own.",
        security: SECURED,
        params: interviewParams.extend({ n }),
        body: z.object({ problem: z.string().max(20_000).default(""), tests: z.array(test.strict()).max(MAX_TESTS_GIVEN).default([]) }).strict(),
        response: { 200: allProblems, ...staffRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const out = await answer(reply, () => rooms.putProblem(actor, request.params.interviewId, request.params.n, request.body));
      if (out !== REFUSED) return reply.send({ problems: out });
    },
  );

  routes.delete(
    "/hire/interviews/:interviewId/problems/:n",
    { schema: { tags: HIRING, summary: "Take back the last problem", description: "Only while the candidate has written nothing to it.", security: SECURED, params: interviewParams.extend({ n }), response: { 200: allProblems, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const out = await answer(reply, () => rooms.dropProblem(actor, request.params.interviewId, request.params.n));
      if (out !== REFUSED) return reply.send({ problems: out });
    },
  );

  routes.post(
    "/hire/interviews/:interviewId/run",
    { schema: { tags: HIRING, summary: "Run the candidate's code as it stands", description: "For the interview's panel, while its room is open; the candidate sees what it printed. The same limits as theirs.", security: SECURED, params: interviewParams, body: z.object({ input, problem: which }).strict(), response: { 200: entry, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const out = await answer(reply, () => rooms.panelRun(actor, request.params.interviewId, request.body.input, request.body.problem));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/interviews/:interviewId/messages",
    { schema: { tags: HIRING, summary: "Write to the candidate in their interview", description: "For its panel, while its room is open. Kept with the interview.", security: SECURED, params: interviewParams, body: message, response: { 200: entry, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, interviewRight);
      if (actor === null) return;
      const out = await answer(reply, () => rooms.panelSay(actor, request.params.interviewId, request.body.text));
      if (out !== REFUSED) return reply.send(out);
    },
  );
}
