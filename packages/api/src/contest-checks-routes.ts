import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { contestAttemptParams, contestChecks, contestParams } from "./contest-schemas.js";
import type { ContestServices } from "./contest-wiring.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestChecksRouteDeps {
  readonly contests: ContestServices;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;
const iso = z.string().describe("ISO 8601, UTC.").nullable();
const letter = z.string().describe("The problem's letter.");
const code = z.string().nullable().describe("The code on the candidate's page (K7M-QX4); null: the contest has none.");

const round = z
  .object({
    state: z.enum(["not_asked", "making", "ready", "open", "answered", "expired", "none"]).describe("not_asked, making, ready: they never opened them; expired: they did and sent nothing in time; none: no question could be made of their code. None of these says anything by itself."),
    asked: z.number().int(),
    correct: z.number().int().nullable().describe("How many were right; null until answered. For a reviewer to weigh: it changes no score."),
    startedAt: iso,
    finishedAt: iso,
  })
  .describe("The questions about their own accepted code.");

const overview = z.object({
  checks: contestChecks,
  problems: z
    .array(
      z.object({
        letter,
        state: z.enum(["waiting", "making", "ready", "none"]).describe("How far its other sets of hidden tests have come; none: every candidate is judged on the problem's own."),
        sets: z
          .array(
            z.object({
              set: z.number().int(),
              bytes: z.number().int(),
              ownBytes: z.number().int().describe("The problem's own tests' size."),
              times: z.array(z.object({ language: z.string(), ownMs: z.number(), ms: z.number() })).readonly().describe("Each reference solution's slowest test on the problem's own tests and on this set, in ms."),
            }),
          )
          .readonly(),
        reason: z.string().nullable().describe("Why there are none, or fewer than asked for."),
      }),
    )
    .readonly(),
  candidates: z.array(z.object({ attemptId: z.string(), displayName: z.string(), learnerName: z.string(), mark: code, questions: round })).readonly(),
});

const found = z.object({
  code: z.string(),
  matches: z
    .array(z.object({ attemptId: z.string(), displayName: z.string(), learnerName: z.string(), learnerEmail: z.string(), mark: z.string(), off: z.number().int().describe("0: this very code. 1 or 2: that many characters differ, to compare with the photo again.") }))
    .readonly(),
});

const candidate = z.object({
  attemptId: z.string(),
  checks: contestChecks,
  mark: code,
  letters: z.array(letter).readonly().nullable().describe("The problems in the order their page listed them; null: the contest's own order."),
  examples: z.array(z.object({ letter, order: z.array(z.number().int()).readonly() })).readonly().describe("For each problem whose examples were moved: which of its examples stood first, second, ... on their page."),
  sets: z.array(z.object({ letter, set: z.number().int() })).readonly().describe("The set of hidden tests that judged them; a problem left out: its own tests."),
  questions: round.extend({
    items: z
      .array(z.object({ letter, prompt: z.string(), code: z.string().nullable(), inputs: z.array(z.string()).readonly(), expected: z.string(), answer: z.string().nullable(), right: z.boolean() }))
      .readonly()
      .nullable()
      .describe("Null until they are over, or once the candidate's data is erased."),
  }),
});

/** A contest's own checks as staff read them (contest-checks.ts), and whether the wizard may offer them. */
export function registerContestChecksRoutes(routes: Routes, deps: ContestChecksRouteDeps): void {
  const { staff } = deps;
  const service = (reply: FastifyReply) => {
    const checks = deps.contests.checks;
    if (checks === undefined) void reply.code(501).send({ error: "not_built", message: "Contests are not set up on this server" });
    return checks ?? null;
  };

  routes.get(
    "/contests/checks-allowed",
    {
      schema: {
        tags: CONTESTS,
        summary: "Which of a contest's own checks the wizard may offer",
        description: "Learn settings, Features, turns them on for the site. Questions about code need a server that can ask them.",
        security: SECURED,
        response: { 200: z.object({ on: z.boolean(), codeQuestions: z.boolean() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = deps.contests.contest;
      return reply.send(contests === undefined ? { on: false, codeQuestions: false } : await contests.checksAllowed(actor.orgId));
    },
  );

  routes.get(
    "/contests/:contestId/checks",
    {
      schema: {
        tags: CONTESTS,
        summary: "A contest's own checks: its hidden sets, and each candidate's page code and answers",
        description: "For a reviewer (attempt:review). Something to read beside the rest of the evidence: it scores nothing and opens no case.",
        security: SECURED,
        params: contestParams,
        response: { 200: overview, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const checks = service(reply);
      if (checks === null) return;
      return reply.send(await checks.overview(actor, request.params.contestId));
    },
  );

  routes.get(
    "/contests/:contestId/checks/find",
    {
      schema: {
        tags: CONTESTS,
        summary: "Whose page a photo shows, by the code on it",
        description: "The candidate with that code, and any whose code is off by one or two characters, marked so. 422 not_a_code. Audited as contest.page_code_looked_up.",
        security: SECURED,
        params: contestParams,
        querystring: z.object({ code: z.string().min(1).max(40) }),
        response: { 200: found, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const checks = service(reply);
      if (checks === null) return;
      return reply.send(await checks.find(actor, request.params.contestId, request.query.code));
    },
  );

  routes.get(
    "/contests/:contestId/checks/candidates/:attemptId",
    {
      schema: {
        tags: CONTESTS,
        summary: "What one candidate was given, and what they answered about their own code",
        security: SECURED,
        params: contestAttemptParams,
        response: { 200: candidate, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const checks = service(reply);
      if (checks === null) return;
      return reply.send(await checks.candidate(actor, request.params.contestId, request.params.attemptId));
    },
  );
}
