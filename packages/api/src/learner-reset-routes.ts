import type { FastifyReply } from "fastify";
import { z } from "zod";
import { LANE_OPEN, LANE_PRACTICE, laneRefusals, laneSite, type LaneRoutes } from "./learn-lane-base.js";
import { LEARNER_RESET_MINUTES, type LearnerReset } from "./learner-reset.js";
import type { PracticeService } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import type { LoginThrottle } from "./staff-auth.js";

/** From one network: a lab of students behind one address may ask together; a script may not go on. */
const FROM_ONE_NETWORK = { perSecond: 1 / 30, burst: 20 };
/** For one address on one site: a mistyped folder, not a full mailbox. Said the same whether or not it has an account. */
const FOR_ONE_ADDRESS = { perSecond: 1 / 1200, burst: 3 };
/** Links tried from one network. */
const TRIES = { perSecond: 1 / 10, burst: 20 };

const session = z.object({ token: z.string(), expiresAt: z.string(), learner: z.object({ id: z.string(), name: z.string(), email: z.string(), emailVerified: z.boolean() }) });

/**
 * A learner's forgotten password (learner-reset.ts). Open, since someone who cannot sign in is who uses them, so the
 * first says as little as it can and both are limited.
 */
export function registerLearnerResetRoutes(routes: LaneRoutes, deps: { readonly practice: PracticeService; readonly reset: LearnerReset; readonly throttle: LoginThrottle; readonly now?: () => number }): void {
  const { practice, reset, throttle } = deps;
  const network = new RateLimiter(FROM_ONE_NETWORK, deps.now);
  const address = new RateLimiter(FOR_ONE_ADDRESS, deps.now);
  const tries = new RateLimiter(TRIES, deps.now);
  const tooMany = (reply: FastifyReply, seconds: number, message: string) => reply.code(429).header("retry-after", String(seconds)).send({ error: "too_many_attempts", message });

  routes.post(
    "/practice/:site/password-reset",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Email a learner a link to set a new password",
        description: `Answers 202 for every address, after the same time, whether or not it has an account here. The link works once, for ${LEARNER_RESET_MINUTES} minutes; a new one ends the older. 3 at once for one address, then one in 20 minutes; 20 at once from one network, then 2 a minute. An account is mailed 6 links in a day at most, then one in 3 hours, and the answer does not say so. 503 \`mail_off\` for everyone while this server sends no mail (\`passwordReset\` of the sign-in options says so).`,
        security: LANE_OPEN,
        params: laneSite,
        body: z.object({ email: z.string().min(3).max(200) }),
        response: { 202: S.okResponse, ...laneRefusals, 503: S.errorResponse },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      if (!reset.on) return reply.code(503).send({ error: "mail_off", message: "This site cannot send email yet, so a password cannot be reset here" });
      const here = network.take(request.ip);
      if (!here.ok) return tooMany(reply, here.retryAfterSeconds, "Too many links asked for from this network; try again in a few minutes");
      const forIt = address.take(`${site.orgId}:${request.body.email.trim().toLowerCase()}`);
      if (!forIt.ok) return tooMany(reply, forIt.retryAfterSeconds, "Too many links asked for this address; try again later");
      await reset.request(site, request.body.email);
      return reply.code(202).send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/password-reset/confirm",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Set a new password from an emailed link",
        description: "Signs the learner in and ends every other session. The address counts as confirmed: the link was sent to it. 410 `dead_link` for a link used, replaced or past its time; 422 `weak_password`.",
        security: LANE_OPEN,
        params: laneSite,
        body: z.object({ token: z.string().min(10).max(200), password: z.string().min(1).max(200) }),
        response: { 200: session, ...laneRefusals, 410: S.errorResponse },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      const allowed = tries.take(request.ip);
      if (!allowed.ok) return tooMany(reply, allowed.retryAfterSeconds, "Too many tries from this network; try again in a minute");
      const done = await reset.complete(site, request.body.token.trim(), request.body.password, { userAgent: request.headers["user-agent"], address: request.ip });
      if (done === "weak") return reply.code(422).send({ error: "weak_password", message: "A password is at least 12 characters" });
      if (done === "dead") return reply.code(410).send({ error: "dead_link", message: "This link was used already or has run out. Ask for a new one." });
      // Wrong tries before are over: the learner may sign in again at once.
      throttle.succeeded(request.ip, `practice:${request.params.site}:${done.learner.email}`);
      return reply.header("cache-control", "no-store").send(done);
    },
  );
}
