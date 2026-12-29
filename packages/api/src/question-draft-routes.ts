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
import { DraftRefused, type DraftEdit, type QuestionDrafts } from "./question-drafts.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/** Questions drafted by the AI for the bank (docs/HIRE-V2.md §7, §10 F16; H6): ask for them, read them, change, approve or discard. */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const BANK = ["Question bank"];
const SECURED = [{ staffAuth: [] }];
const refused = z.object({ error: z.string(), message: z.string().optional(), problems: z.array(z.object({ path: z.string(), message: z.string() })).readonly().optional() });
const refusals = { 401: S.errorResponse, 402: S.errorResponse, 403: refused, 404: refused, 409: refused, 422: refused, 503: S.errorResponse } as const;
const STATUS = { not_found: 404, invalid: 422, stale: 409, limit: 409, needs_person: 403 } as const;

const kind = z.enum(["mcq", "numeric", "code"]);
const difficulty = z.enum(["easy", "medium", "hard"]);
const reference = z.object({ language: z.string().min(1).max(40), source: z.string().min(1).max(64 * 1024) });

const draft = z.object({
  id: z.string(),
  askId: z.string(),
  question: S.questionSchema,
  topic: z.string(),
  difficulty,
  tags: z.array(z.string()).readonly(),
  explanation: z.string().describe("Why the answer is right, in the model's words or its editor's: for the person who approves it. Markdown."),
  reference: reference.nullable().describe("The program a code question's expected outputs come from."),
  status: z.enum(["waiting", "approved", "discarded"]),
  revision: z.number().int().describe("Goes up with each edit. An edit or an approval names the one it is about."),
  at: z.string(),
  editedAt: z.string().nullable(),
});

const ask = z.object({
  id: z.string(),
  asked: z.object({ topic: z.string(), skills: z.array(z.string()).readonly(), about: z.string(), kind, difficulty, count: z.number().int(), marks: z.number() }),
  askedBy: z.string(),
  at: z.string(),
  status: z.enum(["waiting", "writing", "done", "failed"]),
  reason: z.string().nullable().describe("Why it failed: spend_cap, not_allowed, runner_unavailable, model_error, refused or unreadable."),
  written: z.number().int(),
  dropped: z.object({ invalid: z.number().int(), alike: z.number().int(), reference: z.number().int() }).describe("How many were dropped before anyone read them: not a sound question; too close to the bank, the Library or another draft; a reference program that failed."),
});

const params = z.object({ draftId: z.string().min(1) });

export function registerQuestionDraftRoutes(
  routes: Routes,
  deps: {
    readonly drafts: QuestionDrafts;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { drafts, staff } = deps;

  async function as<T>(request: FastifyRequest, reply: FastifyReply, permission: Permission, fn: (actor: Actor) => Promise<T>): Promise<T | undefined> {
    const actor = await staff(request, reply, permission);
    if (actor === null) return undefined;
    try {
      return await fn(actor);
    } catch (error) {
      if (!(error instanceof DraftRefused)) throw error;
      await reply.code(STATUS[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return undefined;
    }
  }

  routes.get(
    "/bank/drafts",
    {
      schema: {
        tags: BANK,
        summary: "Questions drafted by the AI, waiting for a person",
        description: "With answers, so for staff who may see answer keys. No draft is in the bank or in any test. `asks` are the latest requests, and what came of each.",
        security: SECURED,
        response: { 200: z.object({ drafts: z.array(draft).readonly(), asks: z.array(ask).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const found = await as(request, reply, "exam:read_key", (actor) => drafts.list(actor));
      if (found !== undefined) return reply.send(found);
    },
  );

  routes.post(
    "/bank/drafts",
    {
      schema: {
        tags: BANK,
        summary: "Ask the AI to draft questions",
        description:
          "Written in the background: read `asks` for how it went. At most 10 at a time, or 5 of code. What is too close to the bank, to the Parikshaa Library or to an earlier draft is dropped, as is a code question whose reference program fails. The cost counts toward the monthly spend cap.",
        security: SECURED,
        body: z.object({
          topic: z.string().min(1).max(80),
          skills: z.array(z.string().max(60)).max(8).default([]),
          about: z.string().max(2000).default("").describe("What the work is like, for questions close to it. Nothing about a candidate."),
          kind,
          difficulty: difficulty.default("medium"),
          count: z.number().int().min(1).max(10).default(5),
          marks: z.number().positive().max(100).optional().describe("Marks for each. Default: 1, or 10 for code."),
        }),
        response: { 202: ask, ...refusals },
      },
    },
    async (request, reply) => {
      const made = await as(request, reply, "exam:write", (actor) => drafts.ask(actor, request.body));
      if (made !== undefined) return reply.code(202).send(made);
    },
  );

  routes.put(
    "/bank/drafts/:draftId",
    {
      schema: {
        tags: BANK,
        summary: "Change a draft",
        description: "It stays a draft until someone approves it.",
        security: SECURED,
        params,
        body: S.bankDraftBody.extend({ revision: z.number().int().min(1), explanation: z.string().max(20_000).default(""), reference: reference.nullable().default(null) }),
        response: { 200: draft, ...refusals },
      },
    },
    async (request, reply) => {
      const edited = await as(request, reply, "exam:write", (actor) => drafts.edit(actor, request.params.draftId, request.body as unknown as DraftEdit));
      if (edited !== undefined) return reply.send(edited);
    },
  );

  routes.post(
    "/bank/drafts/:draftId/approve",
    {
      schema: {
        tags: BANK,
        summary: "Approve a draft into the bank",
        description: "By a person, for the revision they read. A code question's reference program is run on its tests first, and must pass them all.",
        security: SECURED,
        params,
        body: z.object({ revision: z.number().int().min(1) }),
        response: { 201: S.bankEntry, ...refusals },
      },
    },
    async (request, reply) => {
      const entry = await as(request, reply, "exam:write", (actor) => drafts.approve(actor, request.params.draftId, request.body.revision));
      if (entry !== undefined) return reply.code(201).send(entry);
    },
  );

  routes.post(
    "/bank/drafts/:draftId/discard",
    { schema: { tags: BANK, summary: "Discard a draft", description: "Kept out of sight, so that the same question is not drafted again.", security: SECURED, params, response: { 200: S.okResponse, ...refusals } } },
    async (request, reply) => {
      const done = await as(request, reply, "exam:write", async (actor) => {
        await drafts.discard(actor, request.params.draftId);
        return true;
      });
      if (done !== undefined) return reply.send({ ok: true });
    },
  );
}
