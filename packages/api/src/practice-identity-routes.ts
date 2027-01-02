import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { PracticeError, type PracticeService } from "./practice.js";
import type { PracticeIdentity } from "./practice-identity.js";
import type { LearnerReset } from "./learner-reset.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const LEARNER = [{ learnerAuth: [] }];
const OPEN: { learnerAuth: never[] }[] = [];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

const siteParams = z.object({ site: z.string().min(1).max(40) });
const settingsView = z.object({
  requireVerified: z.boolean(),
  adultsOnly: z.boolean(),
  google: z.object({ enabled: z.boolean(), clientId: z.string().nullable(), secretSet: z.boolean() }),
  redirectUri: z.string().nullable().describe("Register this with Google as an authorised redirect URI."),
  mail: z.boolean().describe("This server sends mail. False: no confirmation links, and learners cannot reset a password."),
});
const settingsBody = z.object({
  requireVerified: z.boolean().describe("Learners must verify their email before they submit or comment."),
  adultsOnly: z.boolean().optional().describe("Only for people who say they are 18 or older: asked as an account is made, and of those already here before they submit or comment. Leave out to keep it as it is."),
  google: z.object({
    enabled: z.boolean(),
    clientId: z.string().max(500).nullable(),
    clientSecret: z.string().max(2000).optional().describe("Leave out to keep the one already set."),
  }),
});
const side = z.object({
  learnerId: z.string(),
  name: z.string(),
  language: z.string(),
  source: z.string(),
  status: z.string(),
  submittedAt: z.string(),
});
const similarity = z.object({
  problem: z.object({ id: z.string(), title: z.string() }),
  compared: z.number().int(),
  pairs: z.array(z.object({ a: side, b: side, similarity: z.number(), shared: z.number().int() })).readonly(),
});

export interface PracticeIdentityRouteDeps {
  readonly practice: PracticeService;
  readonly identity: PracticeIdentity;
  /** Forgotten passwords (learner-reset.ts). Absent: none, and the options say so. */
  readonly reset?: LearnerReset;
  readonly service: ExamService;
  readonly bearer: (request: FastifyRequest) => string | null;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

/** Links confirmed from one address: a class behind one college address may do it together; a script may not go on. */
const VERIFIES = { perSecond: 1 / 5, burst: 60 };

/**
 * Practice sites' identity routes (ROADMAP §15): verifying a learner's email,
 * signing in with Google, and — for staff — how learners sign in, and whose
 * code looks alike.
 */
/** Kept by the browser while it is at Google: what the way back is taken by (PracticeIdentity.googleStart). */
const BROWSER = "pk_google";
const browserOf = (cookies: string | undefined): string | null => /(?:^|;\s*)pk_google=([\w-]{20,200})/.exec(cookies ?? "")?.[1] ?? null;

export function registerPracticeIdentityRoutes(routes: Routes, deps: PracticeIdentityRouteDeps): void {
  const { practice, identity, service, bearer, staff } = deps;
  const verifies = new RateLimiter(VERIFIES);

  const siteOf = async (request: FastifyRequest) => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };

  routes.get(
    "/practice/:site/sign-in-options",
    {
      schema: {
        tags: PRACTICE,
        summary: "How learners may sign in here",
        security: OPEN,
        params: siteParams,
        response: {
          200: z.object({
            google: z.boolean(),
            requireVerified: z.boolean(),
            adultsOnly: z.boolean().describe("An account is made only with `adult: true` (POST /practice/:site/signup)."),
            passwordReset: z.boolean().describe("A forgotten password can be reset by email: only while this server sends mail."),
            helpEmail: z.string().nullable().describe("The site's help address (Learn settings), for when it cannot."),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const [options, reset] = await Promise.all([identity.options(site), deps.reset?.options(site) ?? { passwordReset: false, helpEmail: null }]);
      return reply.send({ ...options, ...reset });
    },
  );

  routes.post(
    "/practice/:site/verify",
    {
      schema: {
        tags: PRACTICE,
        summary: "Confirm an email address from the emailed link",
        description: "With a session of the account the link was sent for. Without one, 403 `sign_in_to_confirm`; with another account's, 403 `other_account`; nothing is confirmed then, and the link stays good. 422: not a valid link. 60 at once from one address, then 12 a minute: 429 with `Retry-After` past that.",
        security: LEARNER,
        params: siteParams,
        body: z.object({ token: z.string().min(10).max(300) }),
        response: { 200: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = verifies.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${allowed.retryAfterSeconds}s` });
      const site = await siteOf(request);
      await identity.verify(site, request.body.token, await practice.learner(site, bearer(request) ?? undefined));
      return reply.send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/verify/resend",
    {
      schema: {
        tags: PRACTICE,
        summary: "Send the verification email again",
        description: "At most three an hour. Answers 202 whether or not one was sent.",
        security: LEARNER,
        params: siteParams,
        response: { 202: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      if (learner === null) return reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
      await identity.sendVerification(learner);
      return reply.code(202).send({ ok: true });
    },
  );

  routes.get(
    "/practice/:site/auth/google",
    {
      schema: {
        tags: PRACTICE,
        summary: "Sign in with Google",
        description: "Redirects the browser to Google. Call it as /api/practice/<site>/auth/google, since /practice/… in a browser is the site's page.",
        security: OPEN,
        params: siteParams,
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      try {
        const { url, browser } = await identity.googleStart(site);
        return reply.header("set-cookie", `${BROWSER}=${browser}; Path=/; Max-Age=600; HttpOnly; SameSite=Lax${identity.secure ? "; Secure" : ""}`).redirect(url, 302);
      } catch (error) {
        if (error instanceof PracticeError) return reply.redirect(`/practice/${site.slug}?signin_error=${error.code}`, 302);
        throw error;
      }
    },
  );

  routes.get(
    "/practice/:site/auth/google/callback",
    {
      schema: {
        tags: PRACTICE,
        summary: "Where Google sends the browser back",
        description: "Signs the learner in — making their account the first time — and returns to the site with the session in the URL fragment, which no server logs.",
        security: OPEN,
        params: siteParams,
        querystring: z.object({ code: z.string().max(4000).optional(), state: z.string().max(4000).optional(), error: z.string().max(200).optional() }),
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      const { code, state } = request.query;
      if (code === undefined || state === undefined) return reply.redirect(`/practice/${site.slug}?signin_error=sign_in_failed`, 302);
      try {
        const session = await identity.googleCallback(site, code, state, browserOf(request.headers.cookie), { userAgent: request.headers["user-agent"], address: request.ip });
        void reply.header("set-cookie", `${BROWSER}=; Path=/; Max-Age=0; HttpOnly; SameSite=Lax`);
        return reply.redirect(`/practice/${site.slug}#session=${encodeURIComponent(session.token)}`, 302);
      } catch (error) {
        if (error instanceof PracticeError) return reply.redirect(`/practice/${site.slug}?signin_error=sign_in_failed`, 302);
        throw error;
      }
    },
  );

  // --- staff ------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/sign-in",
    { schema: { tags: ADMIN, summary: "How learners sign in to the practice site", description: "Never the Google client secret.", security: STAFF, response: { 200: settingsView, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      return reply.send(await identity.settings(actor.orgId));
    },
  );

  routes.put(
    "/practice-admin/sign-in",
    {
      schema: {
        tags: ADMIN,
        summary: "Require verified email, and set up Google sign-in",
        security: STAFF,
        body: settingsBody,
        response: { 200: settingsView, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      const saved = await identity.saveSettings(actor.orgId, request.body);
      await service.recordAudit(actor, "practice.sign_in_saved", actor.orgId, { requireVerified: saved.requireVerified, adultsOnly: saved.adultsOnly, google: saved.google.enabled });
      return reply.send(saved);
    },
  );

  routes.get(
    "/practice-admin/problems/:id/similarity",
    {
      schema: {
        tags: ADMIN,
        summary: "Learners whose code for a problem looks alike",
        description:
          "Each learner's latest accepted answer (or latest, if none was), compared by winnowing once names, comments, layout and literals are set aside and the starter code taken out. The most alike first, as many as one answer holds. For a person to read; it changes nothing a learner sees.",
        security: STAFF,
        params: z.object({ id: z.string().min(1) }),
        response: { 200: similarity, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const report = await practice.similarity(actor.orgId, request.params.id);
      await service.recordAudit(actor, "practice.similarity_viewed", request.params.id);
      return reply.send(report);
    },
  );
}
