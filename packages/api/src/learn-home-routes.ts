import type { FastifyBaseLogger, FastifyInstance, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { COUNTS_CACHE_MS, type LearnHome } from "./learn-home.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnHomeRouteDeps {
  readonly practice: PracticeService;
  readonly home: LearnHome;
}

const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 422: S.errorResponse, 501: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });
const count = z.number().nullable();

/** The dashboard's public counts and popular topics. (The console's bulk problem-of-the-day fill is Prep's: prep-routes.ts registerPotdFillRoute.) */
export function registerLearnHomeRoutes(routes: Routes, deps: LearnHomeRouteDeps): void {
  const { practice, home } = deps;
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
}
