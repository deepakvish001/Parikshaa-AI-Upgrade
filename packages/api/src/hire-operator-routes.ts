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
import type { Candidates } from "./candidates.js";
import type { HireOperator } from "./hire-operator.js";
import { OperatorRefused, type OperatorService } from "./operator.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * Hire for Parikshaa's operators (docs/HIRE-V2.md §8, §10 F1, S11, S18; H7),
 * 404 to anyone else as G1's pages are; and "Report this job", which is
 * anyone's.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const TAGS = ["Operator"];
const SECURED = [{ staffAuth: [] }];
/** Reports from one network: ten at once, then one every ten minutes. */
const FROM_ONE_NETWORK = { burst: 10, perSecond: 1 / 600 } as const;
const refusals = { 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 422: S.errorResponse } as const;
const why = z.string().max(500);
const link = z.string().max(300);
const reason = z.enum(["asks_for_money", "not_real", "not_as_said", "offensive", "other"]);

const verification = z.object({
  website: link,
  workEmailMatches: z.boolean().describe("The owner's address is on the website's own domain."),
  registration: z.string().max(40).describe("GSTIN or CIN, found under the company's name."),
  linkedin: link.nullable().default(null),
  spokeToOwner: z.boolean(),
  note: z.string().max(1000).default(""),
});
const company = z.object({
  publicId: z.string(),
  name: z.string(),
  verified: z.object({ at: z.string(), by: z.string() }).nullable(),
  suspended: z.object({ at: z.string(), reason: z.string() }).nullable(),
  jobs: z.number().int(),
  openJobs: z.number().int(),
  heldJobs: z.number().int(),
  applications30d: z.number().int(),
  tests30d: z.number().int().describe("Tests handed in."),
  inTests: z.number().int().describe("Applicants in a test right now."),
  inAiInterviews: z.number().int().describe("Applicants in an AI interview right now."),
  plan: z.object({ mode: z.enum(["prepaid", "invoiced"]), pricePaise: z.number().int(), testsLeft: z.number().int().nullable().describe("Of a prepaid plan.") }).nullable().describe("Null: not billed."),
  aiCapMicroUsd: z.number().nullable().describe("The most the company lets the AI cost it in a month, in millionths of a dollar. Its owner's own setting: shown, not changed, here."),
  hired: z.number().int(),
  modelCostMicroUsd: z.number().describe("What the AI cost for them this month, in millionths of a dollar."),
  verification: verification.nullable(),
  place: z
    .object({ city: z.string(), people: z.number().int().nullable(), address: z.string().nullable(), older: z.array(z.string()).readonly() })
    .describe("What the company says of itself: its city, or empty, and about how many it is; and its careers page's own address, null until it has one, with those it had before, which open the same page."),
});
const job = z.object({
  id: z.string(),
  title: z.string(),
  status: z.string(),
  publicCode: z.string().nullable(),
  description: z.string(),
  heldReason: z.string().nullable(),
  applicants: z.number().int().describe("How many are still in it."),
  company: z.object({ publicId: z.string(), name: z.string(), verified: z.boolean() }),
});
const companyParams = z.object({ publicId: z.string().min(1).max(20) });
const jobParams = companyParams.extend({ jobId: z.string().min(1).max(80) });
const lookup = z.object({ email: z.string().email().max(320), reason: why.describe("Why you need to look: kept in the audit log, without the address.") }).strict();

export function registerHireOperatorRoutes(
  routes: Routes,
  deps: {
    readonly hire: HireOperator;
    readonly operator: OperatorService;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
    readonly now?: (() => number) | undefined;
  },
): void {
  const { hire, operator, candidates, bearer, staff } = deps;
  const network = new RateLimiter(FROM_ONE_NETWORK, deps.now);

  async function as<T>(request: FastifyRequest, reply: FastifyReply, fn: (actor: Actor) => Promise<T>): Promise<T | undefined> {
    const actor = await staff(request, reply, null);
    if (actor === null) return undefined;
    reply.header("cache-control", "no-store");
    try {
      operator.admit(request.ip);
      return await fn(actor);
    } catch (error) {
      if (!(error instanceof OperatorRefused)) throw error;
      const status = { not_found: 404, nobody: 404, operator_needs_2fa: 403, email_taken: 409, invalid: 422 }[error.code];
      await reply.code(status as 404).send(error.code === "not_found" ? { error: "not_found" } : { error: error.code, message: error.message });
      return undefined;
    }
  }

  // --- anyone ------------------------------------------------------------------------------------

  routes.post(
    "/hire/public/jobs/:company/:code/report",
    {
      schema: {
        tags: ["Jobs"],
        summary: "Report a job",
        description: "Read by Parikshaa alone: the company is not told that anyone wrote. The answer is the same whether or not there is such a job.",
        security: [],
        params: z.object({ company: z.string().min(3).max(40), code: z.string().min(1).max(12) }),
        body: z.object({ reason, note: z.string().max(1000).default("") }).strict(),
        response: { 202: S.okResponse, 429: S.errorResponse },
      },
    },
    async (request, reply) => {
      const turn = network.take(request.ip);
      if (!turn.ok) return reply.code(429).header("retry-after", String(turn.retryAfterSeconds)).send({ error: "too_many_attempts", message: "Try again in a few minutes" });
      const token = bearer(request);
      const account = token === null ? null : await candidates.account(token);
      await hire.file(request.params.company, request.params.code, request.body.reason, request.body.note, { candidateId: account?.id ?? null, ip: request.ip });
      return reply.code(202).send({ ok: true });
    },
  );

  // --- companies ------------------------------------------------------------------------------------

  routes.get(
    "/operator/hire/companies",
    { schema: { tags: TAGS, summary: "Companies that hire, those to be looked at first", security: SECURED, response: { 200: z.object({ companies: z.array(company).readonly() }), ...refusals } } },
    async (request, reply) => {
      const companies = await as(request, reply, (actor) => hire.companies(actor));
      if (companies !== undefined) return reply.send({ companies });
    },
  );

  routes.post(
    "/operator/hire/companies/:publicId/verify",
    {
      schema: {
        tags: TAGS,
        summary: "Say that a company is real",
        description: "With what was looked at: a GSTIN or CIN, and either the owner's address on the company's own domain or a talk with them. Lifts the limits on companies nobody knows. Audited on both sides.",
        security: SECURED,
        params: companyParams,
        body: verification.strict(),
        response: { 200: company, ...refusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.verify(actor, request.params.publicId, request.body));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/operator/hire/companies/:publicId/unverify",
    { schema: { tags: TAGS, summary: "Take back that a company is real", description: "The limits apply again; what is open stays open.", security: SECURED, params: companyParams, body: z.object({ reason: why }).strict(), response: { 200: company, ...refusals } } },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.unverify(actor, request.params.publicId, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/operator/hire/companies/:publicId/address",
    {
      schema: {
        tags: TAGS,
        summary: "Change a company's careers address",
        description: "When it asks: it picks one itself only once. The address before still opens its page, and is given to no other company unless it is freed.",
        security: SECURED,
        params: companyParams,
        body: z.object({ address: z.string().max(100), reason: why }).strict(),
        response: { 200: z.object({ address: z.string() }), ...refusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.readdress(actor, request.params.publicId, request.body.address, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/operator/hire/companies/:publicId/address/free",
    {
      schema: {
        tags: TAGS,
        summary: "Free a careers address",
        description: "For the company whose name it is: it opens nothing from now on, and may be picked again. 422 for the present address of a verified company that is not paused: change that one first. Audited on both sides.",
        security: SECURED,
        params: companyParams,
        body: z.object({ address: z.string().max(100), reason: why }).strict(),
        response: { 200: z.object({ address: z.string() }), ...refusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.freeAddress(actor, request.params.publicId, request.body.address, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  // --- jobs ------------------------------------------------------------------------------------------

  routes.get(
    "/operator/hire/held",
    { schema: { tags: TAGS, summary: "Jobs held for their wording", security: SECURED, response: { 200: z.object({ jobs: z.array(job).readonly() }), ...refusals } } },
    async (request, reply) => {
      const jobs = await as(request, reply, (actor) => hire.held(actor));
      if (jobs !== undefined) return reply.send({ jobs });
    },
  );

  routes.post(
    "/operator/hire/held/:publicId/:jobId",
    {
      schema: { tags: TAGS, summary: "Let a held job open, or send it back", description: "Sent back, it is a draft again, with your reason for the company to read.", security: SECURED, params: jobParams, body: z.object({ open: z.boolean(), reason: why.default("") }).strict(), response: { 200: job, ...refusals } },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.decideHeld(actor, request.params.publicId, request.params.jobId, request.body.open, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.get(
    "/operator/hire/reports",
    {
      schema: {
        tags: TAGS,
        summary: "Jobs people have reported",
        description: "The longest waiting first, with how many people wrote and what they said. Never who.",
        security: SECURED,
        response: {
          200: z.object({
            jobs: z.array(z.object({ job, people: z.number().int(), firstAt: z.string(), reports: z.array(z.object({ id: z.string(), reason, note: z.string(), at: z.string() })).readonly() })).readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const jobs = await as(request, reply, (actor) => hire.reports(actor));
      if (jobs !== undefined) return reply.send({ jobs });
    },
  );

  routes.post(
    "/operator/hire/reports/:publicId/:jobId",
    {
      schema: {
        tags: TAGS,
        summary: "Keep a reported job, or take it down",
        description: "Taken down, it closes for good, its page is gone, its company reads your reason, and those still in it are told by mail. Kept, the company hears nothing.",
        security: SECURED,
        params: jobParams,
        body: z.object({ outcome: z.enum(["kept", "taken_down"]), reason: why.default("") }).strict(),
        response: { 200: z.object({ reports: z.number().int() }), ...refusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.decideReports(actor, request.params.publicId, request.params.jobId, request.body.outcome, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  // --- one candidate ----------------------------------------------------------------------------------

  routes.post(
    "/operator/hire/candidates/look-up",
    {
      schema: {
        tags: TAGS,
        summary: "Find a candidate who asked for help",
        description: "By their whole address, for a reason. Every search is written down. Counts alone: not where they applied, nor what they gave.",
        security: SECURED,
        body: lookup,
        response: { 200: z.object({ id: z.string(), since: z.string(), lastSeenAt: z.string(), sessions: z.number().int(), applications: z.number().int(), companies: z.number().int() }), ...refusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.lookUp(actor, request.body.email, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/operator/hire/candidates/sign-out",
    { schema: { tags: TAGS, summary: "Sign a candidate out everywhere", security: SECURED, body: lookup, response: { 200: z.object({ sessions: z.number().int() }), ...refusals } } },
    async (request, reply) => {
      const out = await as(request, reply, (actor) => hire.signOut(actor, request.body.email, request.body.reason));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/operator/hire/candidates/erase",
    { schema: { tags: TAGS, summary: "Erase a candidate who asked for it", description: "Their profile, resume and applications at every company, as their own button does. It cannot be undone. They are told by mail.", security: SECURED, body: lookup, response: { 200: S.okResponse, ...refusals } } },
    async (request, reply) => {
      const out = await as(request, reply, async (actor) => {
        await hire.erase(actor, request.body.email, request.body.reason);
        return { ok: true } as const;
      });
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.get(
    "/operator/hire/weeks",
    {
      schema: {
        tags: TAGS,
        summary: "Hiring over every company, week by week",
        security: SECURED,
        response: {
          200: z.object({
            weeks: z
              .array(z.object({ week: z.string(), companies: z.number().int(), candidates: z.number().int(), jobs: z.number().int(), applications: z.number().int(), tests: z.number().int(), offers: z.number().int(), hires: z.number().int() }))
              .readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const weeks = await as(request, reply, (actor) => hire.weeks(actor));
      if (weeks !== undefined) return reply.send({ weeks });
    },
  );
}
