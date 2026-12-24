import type { FastifyReply } from "fastify";
import { z } from "zod";
import { NOTICE_KINDS } from "@parikshaa/core";
import { LANE_LEARNER, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnNotices } from "./learn-notices.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

const id = z.string().regex(/^[\w-]{1,64}$/);
const choice = z.object({ kind: z.enum(NOTICE_KINDS), on: z.boolean() });

/** What a learner is told of, and a discussion read (migration 0112). The choices are read with the reminder (`GET /reminders`). */
export function registerLearnNoticeRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnNotices): void {
  const guard = laneGuards(deps);
  const taps = new RateLimiter({ perSecond: 1, burst: 60 }, lane.base.now);
  const allowed = async (learnerId: string, reply: FastifyReply): Promise<boolean> => {
    const took = taps.take(learnerId);
    if (!took.ok) await reply.header("retry-after", String(took.retryAfterSeconds)).code(429).send({ error: "too_many", message: "That is a lot at once. Try again in a moment" });
    return took.ok;
  };

  routes.put(
    "/practice/:site/notices",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Choose one kind of news I am told of",
        description: "By e-mail, and as a notification in the browsers that take the reminder. Answers with every kind this site tells of; 404 for one it does not.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject(choice.shape),
        response: { 200: z.object({ notices: z.array(choice).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await allowed(who.learner.id, reply))) return;
      return reply.send({ notices: await lane.choose(who.learner, request.body) });
    },
  );

  routes.post(
    "/practice/:site/discussion-posts/:id/seen",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "I have read this thread",
        description: "`id`: the thread; `upTo`: the last of its posts that was on the page, so a reply that came after it stays new. 404 for a thread with nothing told to me.",
        security: LANE_LEARNER,
        params: laneSite.extend({ id }),
        body: z.strictObject({ upTo: id }),
        response: { 200: S.okResponse, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.feature(who.site.orgId, "discussion", reply)) || !(await allowed(who.learner.id, reply))) return;
      await lane.threadSeen(who.learner, request.params.id, request.body.upTo);
      return reply.send({ ok: true });
    },
  );
}
