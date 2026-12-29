import type { FastifyBaseLogger, FastifyInstance, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { normalizeSearchQuery, SEARCH_LIMITS, TEXT_LANGUAGES } from "@parikshaa/core";
import { textLang } from "./content-view.js";
import type { LearnSearch } from "./learn-search.js";
import type { PracticeService } from "./practice.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnSearchRouteDeps {
  readonly practice: PracticeService;
  readonly search: LearnSearch;
  readonly bearer: (request: FastifyRequest) => string | null;
}

/** 60 searches a minute per address. */
export const SEARCH_LIMIT = { perSecond: 1, burst: 60 } as const;
/** The browser may keep an answer this long (it is the learner's: private). */
export const SEARCH_CACHE_S = 30;

const refusals = { 400: S.errorResponse, 404: S.errorResponse, 429: S.errorResponse } as const;
const status = z.enum(["solved", "attempted"]).nullable();
/** The language a content title came in (the one asked for where the row has it, else its own). */
const textLanguage = z.enum(TEXT_LANGUAGES);
const group = z.union([
  z.object({ type: z.literal("course"), items: z.array(z.object({ slug: z.string(), title: z.string(), textLanguage, kind: z.enum(["course", "sheet", "roadmap"]), path: z.string() })).readonly() }),
  z.object({ type: z.literal("lesson"), items: z.array(z.object({ slug: z.string(), title: z.string(), textLanguage, minutes: z.number(), path: z.string() })).readonly() }),
  z.object({
    type: z.literal("problem"),
    items: z.array(z.object({ slug: z.string(), title: z.string(), textLanguage, difficulty: z.enum(["easy", "medium", "hard"]), kind: z.enum(["code", "sql", "mcq", "numeric"]), status, path: z.string() })).readonly(),
  }),
  z.object({ type: z.literal("topic"), items: z.array(z.object({ name: z.string(), problems: z.number(), path: z.string() })).readonly() }),
  z.object({ type: z.literal("company"), items: z.array(z.object({ slug: z.string(), name: z.string(), problems: z.number(), path: z.string() })).readonly() }),
]);

/** Learn's global search (Ctrl/⌘+K). */
export function registerLearnSearchRoutes(routes: Routes, deps: LearnSearchRouteDeps): void {
  const { practice, search, bearer } = deps;
  const limiter = new RateLimiter(SEARCH_LIMIT);

  routes.get(
    "/practice/:site/search",
    {
      schema: {
        tags: ["Practice"],
        summary: "Search Learn: courses, lessons, problems, topics, companies",
        description: `Open, ${SEARCH_LIMIT.burst} a minute per address. \`q\`: 1-${SEARCH_LIMITS.query} characters. \`types\`: comma-separated, default all; a type whose screen is off on the site is not searched. \`limit\`: per type, 1-${SEARCH_LIMITS.perType.max}. Only published content; signed in, with the learner's standing. The browser may keep it ${SEARCH_CACHE_S} s.`,
        security: [],
        params: z.object({ site: z.string().min(1).max(40) }),
        querystring: z.object({ q: z.string().max(400), types: z.string().max(100).optional(), limit: z.string().max(3).optional(), textLang: textLang.optional() }),
        response: { 200: z.object({ q: z.string(), groups: z.array(group).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = limiter.take(request.ip);
      if (!allowed.ok) return reply.code(429).header("retry-after", String(allowed.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many searches; try again in ${allowed.retryAfterSeconds}s` });
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      const query = normalizeSearchQuery(request.query.q, request.query.types, request.query.limit);
      if (query === null) return reply.code(400).send({ error: "invalid_query", message: `Search for 1 to ${SEARCH_LIMITS.query} characters` });
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      reply.header("vary", "authorization");
      reply.header("cache-control", `private, max-age=${SEARCH_CACHE_S}`);
      return reply.send(await search.search(site, learner, query, { textLang: request.query.textLang }));
    },
  );
}
