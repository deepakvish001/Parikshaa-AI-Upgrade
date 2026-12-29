import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { ProfilePages } from "./learn-profile-page.js";
import { cardMark, profileCardPng } from "./profile-card.js";
import { RateLimiter } from "./rate-limit.js";

/**
 * `/u/<username>` and its pictures (learn-profile-page.ts), which Vercel hands to the API (vercel-output.ts), and the one
 * question Learn asks before it draws an open profile itself: whether it has a page there. Nothing between the reader and
 * this server keeps an answer: a page its owner closes is gone at once.
 */

/** Pages read from one address; a card is dearer to draw. */
export const PROFILE_PAGE_LIMIT = { perSecond: 5, burst: 60 } as const;
export const PROFILE_CARD_LIMIT = { perSecond: 1, burst: 20 } as const;
const HIDDEN = { hide: true };

export function registerProfilePageRoutes(routes: LaneRoutes, deps: LaneRouteDeps, pages: ProfilePages): void {
  const guard = laneGuards(deps);
  const limited = (limiter: RateLimiter) => async (request: FastifyRequest, reply: FastifyReply): Promise<boolean> => {
    const got = limiter.take(request.ip);
    if (!got.ok) await reply.code(429).header("retry-after", String(got.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${got.retryAfterSeconds}s` });
    return got.ok;
  };
  const read = limited(new RateLimiter(PROFILE_PAGE_LIMIT));
  const drawn = limited(new RateLimiter(PROFILE_CARD_LIMIT));
  const name = (request: FastifyRequest) => (request.params as { username: string }).username.slice(0, 60);
  const private_ = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");

  routes.get("/u/:username", { schema: HIDDEN }, async (request, reply) => {
    if (!(await read(request, reply))) return;
    const got = await pages.html(name(request), request.ip);
    private_(reply);
    if (got.kind === "moved") return reply.redirect(got.to, 302);
    if (got.kind === "none") return reply.code(404).header("x-robots-tag", "noindex").type("text/html; charset=utf-8").send(await pages.missing());
    if (!got.page.listed) void reply.header("x-robots-tag", "noindex");
    return reply.type("text/html; charset=utf-8").send(got.page.html);
  });

  for (const [file, shape] of [["card.png", "wide"], ["story.png", "story"]] as const)
    routes.get(`/u/:username/${file}`, { schema: HIDDEN }, async (request, reply) => {
      if (!(await drawn(request, reply))) return;
      const got = await pages.card(name(request), shape);
      private_(reply).header("x-robots-tag", "noindex");
      if (got.kind === "moved") return reply.redirect(got.to, 302);
      if (got.kind === "none") return reply.code(404).send({ error: "not_found", message: "No such page" });
      const tag = `"${cardMark(got.page)}"`;
      void reply.header("etag", tag);
      if (request.headers["if-none-match"] === tag) return reply.code(304).send();
      return reply.type("image/png").send(await profileCardPng(got.page));
    });

  routes.get(
    "/practice/:site/space/profile-page/:username",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Where a profile's own page is",
        description: "`to` is `/u/<username>`, by the name its owner goes by now, also for one they had before. Null while they have no open page there, which says nothing of why. Limited per address.",
        security: LANE_OPEN,
        params: laneSite.extend({ username: z.string().min(1).max(40) }),
        response: { 200: z.object({ to: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      if (!(await read(request, reply))) return;
      return private_(reply).send({ to: await pages.pathFor(await guard.site(request), request.params.username) });
    },
  );
}
