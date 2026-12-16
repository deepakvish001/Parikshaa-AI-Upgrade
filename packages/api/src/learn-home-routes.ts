import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { NOT_BUILT } from "./learn-catalog-routes.js";
import { COUNTS_CACHE_MS, type LearnHome } from "./learn-home.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnHomeRouteDeps {
  readonly practice: PracticeService;
  readonly home: LearnHome;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 422: S.errorResponse, 501: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });
const count = z.number().nullable();

/** The dashboard's public counts and popular topics, and the console's bulk problem-of-the-day fill. */
export function registerLearnHomeRoutes(routes: Routes, deps: LearnHomeRouteDeps): void {
  const { practice, home, staff } = deps;
  const siteOf = async (request: FastifyRequest) => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };

  routes.get(
    "/practice/:site/counts",
    {
      schema: {
        tags: ["Practice"],
        summary: "Learn's public counts",
        description: `Open; the same for everyone, so browsers and CDNs may keep it ${COUNTS_CACHE_MS / 1000} s. Each count is null below the site's floor (learn-config socialProofFloor): real numbers only.`,
        security: [],
        params: siteParams,
        response: { 200: z.object({ learners: count, plans: count, problemsSolved: count, problems: count, lessons: count }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      reply.header("cache-control", `public, max-age=${COUNTS_CACHE_MS / 1000}`);
      return reply.send(await home.counts(site));
    },
  );

  routes.get(
    "/practice/:site/topics",
    {
      schema: {
        tags: ["Practice"],
        summary: "Popular topics",
        description: "Open. In staff's order (learn-config popularTopics), else the most practised; each with its published problems and a link.",
        security: [],
        params: siteParams,
        response: {
          200: z.object({
            topics: z
              .array(z.object({ tag: z.string(), label: z.string(), problems: z.number(), lessons: count, minutes: count, solvedLast30d: count, path: z.string() }))
              .readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const site = await siteOf(request);
      reply.header("cache-control", `public, max-age=${COUNTS_CACHE_MS / 1000}`);
      return reply.send({ topics: [...(await home.topics(site))] });
    },
  );

  routes.post(
    "/practice-admin/potd/fill",
    {
      schema: {
        tags: ["Practice (staff)"],
        summary: "Fill the problem of the day for days ahead from a list",
        description: "`content:publish`. From `from` (an IST day), `days` days (1-60), in order from `problemIds`, skipping days already set. Answers the days set. Audit `prep.potd_filled`.",
        security: [{ staffAuth: [] }],
        body: z.object({ from: z.string().regex(/^\d{4}-\d{2}-\d{2}$/), days: z.number().int().min(1).max(60), problemIds: z.array(z.string().min(1).max(200)).min(1).max(60) }),
        response: { 200: z.object({ set: z.array(z.object({ day: z.string(), problemId: z.string() })).readonly(), skipped: z.array(z.string()).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      return reply.code(501).send(NOT_BUILT);
    },
  );
}
