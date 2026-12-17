import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { MCQ_MAX_IMAGES, MCQ_MAX_OPTIONS, MCQ_MAX_PER_CONTEST, MCQ_MAX_POINTS, MCQ_OPTION_MAX, MCQ_STEM_MAX } from "@parikshaa/core";
import type { AttemptClaims } from "./auth.js";
import type { ContestMcqService } from "./contest-mcq.js";
import type { ContestServices } from "./contest-wiring.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestMcqRouteDeps {
  readonly contests: ContestServices;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  readonly candidate: (request: FastifyRequest, reply: FastifyReply) => Promise<AttemptClaims | null>;
}

const CONTESTS = ["Contests"];
const CANDIDATE = ["Candidate"];
const SECURED = [{ staffAuth: [] }];
const ATTEMPT = [{ attemptToken: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse } as const;

const id = z.string().min(1).max(80);
const contestParams = z.object({ contestId: id });
const image = z.object({ media: z.string().regex(/^[0-9a-f]{64}$/).describe("An uploaded picture's SHA-256 (POST /media)."), alt: z.string().trim().min(1).max(300) });

export const mcqDraft = z.object({
  stem: z.string().min(1).max(MCQ_STEM_MAX).describe("Markdown: fenced code blocks, and [[img:1]] for the first picture."),
  options: z.array(z.string().min(1).max(MCQ_OPTION_MAX)).min(2).max(MCQ_MAX_OPTIONS).readonly().describe("Markdown, like the question."),
  correct: z.array(z.number().int().min(0).max(MCQ_MAX_OPTIONS - 1)).min(1).max(MCQ_MAX_OPTIONS).readonly().describe("The right options' positions."),
  points: z.number().int().min(1).max(MCQ_MAX_POINTS),
  negativeMarks: z.number().min(0).max(MCQ_MAX_POINTS).optional(),
  partialCredit: z.boolean().optional(),
  multiple: z.boolean().optional(),
  shuffleOptions: z.boolean().optional().describe("Each attempt's own order of options (default true)."),
  images: z.array(image).max(MCQ_MAX_IMAGES).readonly().optional(),
});

const staffMcq = mcqDraft.extend({ id: z.string(), multiple: z.boolean() });
export const contestMcqsResponse = z.object({ mcqs: z.array(staffMcq).readonly(), locked: z.boolean().describe("The lobby has opened: they no longer change.") });

export const contestMcqsBody = z.object({
  mcqs: z
    .array(
      z.object({
        id: z.string().max(40).optional().describe("Keep this mcq (its draft, if given, replaces its text)."),
        problemId: id.optional().describe("Copy a practice MCQ under a fresh id; a rated contest refuses a published one (409 problem_public)."),
        draft: mcqDraft.optional().describe("Written here."),
        points: z.number().int().min(1).max(MCQ_MAX_POINTS).optional().describe("A copied MCQ's marks, if not its own."),
        negativeMarks: z.number().min(0).max(MCQ_MAX_POINTS).optional(),
      }),
    )
    .max(MCQ_MAX_PER_CONTEST)
    .readonly(),
});

const mcqBankResponse = z.object({
  questions: z.array(z.object({ id: z.string(), slug: z.string(), title: z.string(), published: z.boolean(), stem: z.string(), options: z.number().int(), points: z.number() })).readonly(),
});

const mcqResultsResponse = z.object({
  maxScore: z.number(),
  questions: z.number().int(),
  rows: z
    .array(
      z.object({
        attemptId: z.string(),
        displayName: z.string(),
        name: z.string(),
        email: z.string(),
        setAside: z.enum(["disqualified", "void"]).nullable(),
        score: z.number(),
        answered: z.number().int(),
        right: z.number().int(),
        answers: z.array(z.string()).readonly(),
      }),
    )
    .readonly(),
});

const candidateMcq = z.object({
  id: z.string(),
  number: z.number().int(),
  stem: z.string(),
  images: z.array(image).readonly(),
  options: z.array(z.object({ index: z.number().int().describe("Its position as written: what an answer names."), text: z.string() })).readonly(),
  multiple: z.boolean(),
  points: z.number(),
  negativeMarks: z.number(),
  answer: z.string(),
  review: z.object({ correct: z.array(z.number().int()).readonly(), score: z.number() }).nullable(),
});
export const mcqSheetResponse = z.object({ started: z.boolean(), mcqs: z.array(candidateMcq).readonly(), maxScore: z.number(), score: z.number().nullable() });
const mcqAnswerParams = z.object({ questionId: z.string().min(1).max(40) });
export const mcqAnswerBody = z.object({ answer: z.string().max(64).describe('The chosen options\' positions as written: "2", or "0,3" for several; "" clears it.') });

const notBuilt = (reply: FastifyReply) => reply.code(501).send({ error: "not_built", message: "Contest MCQs are not wired on this server." });

/**
 * MCQs in a proctored contest (lane CB; contest-mcq.ts): the wizard's list and the practice MCQs to copy in, the MCQ
 * marks for staff, and the candidate's sheet and answers.
 */
export function registerContestMcqRoutes(routes: Routes, deps: ContestMcqRouteDeps): void {
  const { staff, candidate } = deps;
  const service = (reply: FastifyReply): ContestMcqService | null => {
    const mcq = deps.contests.mcq;
    if (mcq === undefined) void notBuilt(reply);
    return mcq ?? null;
  };

  routes.get(
    "/contests/:contestId/mcqs",
    { schema: { tags: CONTESTS, summary: "A contest's MCQs, key and all", security: SECURED, params: contestParams, response: { 200: contestMcqsResponse, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      return reply.send(await mcq.list(actor, request.params.contestId));
    },
  );

  routes.put(
    "/contests/:contestId/mcqs",
    {
      bodyLimit: 2_000_000,
      schema: {
        tags: CONTESTS,
        summary: "Set a contest's MCQs, in order",
        description: "Replaces the list: keep (id), copy a practice MCQ (problemId) or write (draft). 409 problems_locked once the lobby opens. Audited as contest.mcqs_changed.",
        security: SECURED,
        params: contestParams,
        body: contestMcqsBody,
        response: { 200: contestMcqsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      // The saved list echoes what was sent: always as JSON, never as a page a browser would render.
      return reply.header("content-type", "application/json; charset=utf-8").send(await mcq.replace(actor, request.params.contestId, request.body.mcqs));
    },
  );

  routes.get(
    "/contests/mcq-bank",
    { schema: { tags: CONTESTS, summary: "Practice MCQs a contest can copy in", security: SECURED, response: { 200: mcqBankResponse, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      return reply.send({ questions: await mcq.bank(actor) });
    },
  );

  routes.get(
    "/contests/:contestId/mcq-results",
    { schema: { tags: CONTESTS, summary: "Each entrant's MCQ marks, best first", security: SECURED, params: contestParams, response: { 200: mcqResultsResponse, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      const { mcqs: _questions, ...results } = await mcq.results(actor, request.params.contestId);
      return reply.send(results);
    },
  );

  routes.get(
    "/contests/:contestId/mcq-results.csv",
    { schema: { tags: CONTESTS, summary: "MCQ marks, as CSV", description: "text/csv, UTF-8 with a byte-order mark; every cell safe from spreadsheet formulas.", security: SECURED, params: contestParams, response: { 200: z.any().describe("text/csv"), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:export");
      if (actor === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      const csv = await mcq.resultsCsv(actor, request.params.contestId);
      return reply.header("content-type", "text/csv; charset=utf-8").header("content-disposition", 'attachment; filename="mcq-results.csv"').send(`﻿${csv}`);
    },
  );

  routes.get(
    "/attempts/me/contest/mcqs",
    { schema: { tags: CANDIDATE, summary: "This attempt's MCQs, in its own order", description: "None before the start. The right options and marks only once the results are published.", security: ATTEMPT, response: { 200: mcqSheetResponse, ...refusals } } },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      return reply.send(await mcq.sheet(claims));
    },
  );

  routes.put(
    "/attempts/me/contest/mcqs/:questionId",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Answer an MCQ",
        description: "Recorded on the attempt's ledger; its marks are not told until the results are published. 422 invalid_answer.",
        security: ATTEMPT,
        params: mcqAnswerParams,
        body: mcqAnswerBody,
        response: { 200: z.object({ answer: z.string() }), ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const mcq = service(reply);
      if (mcq === null) return;
      return reply.send(await mcq.answer(claims, request.params.questionId, request.body.answer));
    },
  );
}
