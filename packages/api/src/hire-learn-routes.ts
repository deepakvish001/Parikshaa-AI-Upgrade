import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { CandidateAccount } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import { LearnRefused, type HireLearn } from "./hire-learn.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * One sign-in for Learn and Jobs, and what of the Learn record a company sees (docs/HIRE-V2.md §10 M1; tracker row 192):
 * the candidate's side under `/candidate/`, the learner's under their site, the company's under `/hire/`.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;
const APPLICANT = ["Applicant"];
const SIGNED_IN = [{ candidateAuth: [] }];
const LEARNER = [{ learnerAuth: [] }];
const REFUSED = Symbol("refused");
const LEARN_STATUS = { not_offered: 404, unauthenticated: 401, email_not_verified: 403, code_needed: 403 } as const;

const said = z.object({ en: z.string(), hi: z.string() }).nullable();
const record = z
  .object({
    solved: z.object({ total: z.number().int(), easy: z.number().int(), medium: z.number().int(), hard: z.number().int() }),
    contests: z.object({ rating: z.number(), title: z.string(), taken: z.number().int() }).nullable(),
    proof: z.object({ score: z.number(), verified: z.number().int() }).nullable().describe("The Pramaan Score, only where they said in Learn that companies may see it."),
    projects: z.array(z.object({ title: z.string(), what: z.string(), url: z.string().nullable() })).readonly().describe("Two at most, in their own words."),
  })
  .describe("What a company sees of a Learn record: what its owner is shown before sharing, and nothing that names the account.");
const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });

export function registerHireLearnRoutes(
  routes: Routes,
  deps: {
    readonly learn: HireLearn;
    readonly candidates: Candidates;
    readonly practice: PracticeService;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { learn, candidates, practice, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (error instanceof LearnRefused) await reply.code(LEARN_STATUS[error.code]).send({ error: error.code, message: error.message });
      else if (error instanceof HireRefused) await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      else throw error;
      return REFUSED;
    }
  }
  const signedIn = async (request: FastifyRequest, reply: FastifyReply): Promise<CandidateAccount | null> => {
    const found = await candidates.account(bearer(request));
    if (found === null) await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
    return found;
  };

  routes.get(
    "/hire/public/learn",
    {
      schema: {
        tags: ["Jobs"],
        summary: "The Learn site joined to Jobs here",
        description: "Whoever is signed in there may open Jobs from it (POST /candidate/from-learn). `site: null` where nothing is joined: say nothing of Learn.",
        security: [],
        response: { 200: z.object({ site: z.object({ slug: z.string(), title: z.string() }).nullable() }) },
      },
    },
    async (_request, reply) => reply.send({ site: await learn.joined() }),
  );

  routes.post(
    "/candidate/from-learn",
    {
      schema: {
        tags: APPLICANT,
        summary: "Open Jobs from my Learn account",
        description:
          "With a session of Learn: signs in the candidate account of the same address, made now if there is none. 403 `email_not_verified`: confirm the address in Learn first. 403 `code_needed`: this Learn session began with a password alone, so sign in with a mailed code (POST /candidate/code). The session ends when the Learn one does.",
        security: LEARNER,
        body: z.object({ keep: z.boolean().default(false) }).strict(),
        response: {
          200: z.object({ token: z.string(), expiresAt: z.string(), kept: z.boolean(), account: z.object({ id: z.string(), email: z.string(), name: z.string().nullable(), createdAt: z.string() }) }),
          401: S.errorResponse,
          403: S.errorResponse,
          404: S.errorResponse,
        },
      },
    },
    async (request, reply) => {
      const opened = await answer(reply, () => learn.openJobs(bearer(request), request.body.keep));
      if (opened !== REFUSED) return reply.send(opened);
    },
  );

  routes.post(
    "/candidate/learn/session",
    {
      schema: {
        tags: APPLICANT,
        summary: "Open Learn from my Jobs account",
        description: "Signs in the Learn account of the same address, made now if there is none (`created`). An account in that address nobody had confirmed is taken from whoever opened it. The session ends when the Jobs one does.",
        security: SIGNED_IN,
        body: z.object({ name: z.string().trim().min(1).max(80).optional().describe("For a new account; else the name on the profile.") }).strict(),
        response: {
          200: z.object({
            token: z.string(),
            expiresAt: z.string(),
            site: z.string().describe("The Learn site's address, for its pages and API."),
            created: z.boolean(),
            learner: z.object({ id: z.string(), name: z.string(), email: z.string(), emailVerified: z.boolean() }),
          }),
          401: S.errorResponse,
          404: S.errorResponse,
        },
      },
    },
    async (request, reply) => {
      const ua = request.headers["user-agent"];
      const opened = await answer(reply, () => learn.openLearn(bearer(request), request.body.name ?? null, { userAgent: ua, address: request.ip }));
      if (opened !== REFUSED) return reply.send(opened);
    },
  );

  routes.get(
    "/candidate/learn",
    {
      schema: {
        tags: APPLICANT,
        summary: "My Learn record, and who sees it",
        description: "`record` is exactly what a company sees while it is shared. `ifDeleted`: what deleting the Jobs account does to Learn, to show before it is deleted.",
        security: SIGNED_IN,
        response: {
          200: z.object({
            site: z.object({ slug: z.string(), title: z.string() }).nullable(),
            state: z.enum(["same", "unconfirmed", "none"]).describe("same: a Learn account of this address, confirmed. unconfirmed: one nobody has confirmed: open Learn from here to make it theirs."),
            record: record.nullable(),
            sharedWith: z.array(z.string()).readonly().describe("Application ids."),
            ifDeleted: said,
          }),
          401: S.errorResponse,
        },
      },
    },
    async (request, reply) => {
      const me = await signedIn(request, reply);
      if (me === null) return;
      return reply.send(await learn.mine(me));
    },
  );

  routes.put(
    "/candidate/applications/:applicationId/learn-share",
    {
      schema: {
        tags: APPLICANT,
        summary: "Share my Learn record with this application, or stop",
        description: "The company stops seeing it at once when it is turned off. 409 `no_learn_record` where there is none to share.",
        security: SIGNED_IN,
        params: applicationParams,
        body: z.object({ share: z.boolean() }).strict(),
        response: { 200: S.okResponse, 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal },
      },
    },
    async (request, reply) => {
      const me = await signedIn(request, reply);
      if (me === null) return;
      const done = await answer(reply, () => learn.share(me, request.params.applicationId, request.body.share));
      if (done !== REFUSED) return reply.send({ ok: true });
    },
  );

  routes.post(
    "/candidate/learn/stop-sharing",
    { schema: { tags: APPLICANT, summary: "Stop sharing my Learn record with everyone", security: SIGNED_IN, response: { 200: z.object({ stopped: z.number().int() }), 401: S.errorResponse } } },
    async (request, reply) => {
      const me = await signedIn(request, reply);
      if (me === null) return;
      return reply.send({ stopped: await learn.stopAll(me) });
    },
  );

  routes.get(
    "/practice/:site/me/jobs",
    {
      schema: {
        tags: ["Practice"],
        summary: "Whether I have a Jobs account too, and what deleting this one does to it",
        security: LEARNER,
        params: z.object({ site: z.string().min(1).max(80) }),
        response: { 200: z.object({ jobs: z.boolean(), ifDeleted: said }), 401: S.errorResponse, 404: S.errorResponse },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      if (learner === null) return reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
      return reply.send(await learn.ofLearner(site, learner));
    },
  );

  routes.get(
    "/hire/applications/:applicationId/learn-record",
    {
      schema: {
        tags: ["Hiring"],
        summary: "The applicant's Learn record, while they share it",
        description: "Read as it stands, never kept. `shared: false` whatever the reason: not shared, stopped, or no longer there. Needs hire:decide.",
        security: [{ staffAuth: [] }],
        params: applicationParams,
        response: { 200: z.discriminatedUnion("shared", [z.object({ shared: z.literal(false) }), z.object({ shared: z.literal(true), record })]), ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const found = await answer(reply, () => learn.read(actor, request.params.applicationId));
      if (found !== REFUSED) return reply.send(found);
    },
  );
}
