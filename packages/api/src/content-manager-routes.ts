import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { CONTENT_ITEM_STATES, CONTENT_ITEM_TYPES, type ContentManager } from "./content-manager.js";
import { NOT_BUILT } from "./learn-catalog-routes.js";
import * as S from "./schemas.js";
import { KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContentManagerRouteDeps {
  readonly manager: ContentManager;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

const ADMIN = ["Practice (staff)"];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 501: S.errorResponse, 503: S.errorResponse } as const;
const key = z.object({ ns: z.enum(["problem", "lesson"]), slug: z.string().min(1).max(200) });

const row = z.object({
  namespace: z.enum(["problem", "lesson"]),
  slug: z.string(),
  type: z.string().describe("dsa, sql, mcq or lesson."),
  title: z.string(),
  state: z.enum(CONTENT_ITEM_STATES).describe("draft: never published; published: live is the latest; changed: a draft newer than the live version."),
  languages: z.array(z.string()).readonly().describe("Its own language first, then its translations."),
  version: z.number(),
  hash: z.string(),
  publishedVersion: z.number().nullable(),
  updatedAt: z.string(),
});
const gateProblem = z.object({ gate: z.string(), path: z.string().nullable(), message: z.string() });
const draftView = z.object({ namespace: z.enum(["problem", "lesson"]), slug: z.string(), version: z.number(), hash: z.string() });

/** The console's content manager (P17, P26, P29a-lite): list, item page, check and save a draft. */
export function registerContentManagerRoutes(routes: Routes, deps: ContentManagerRouteDeps): void {
  const { staff } = deps;
  /** Permission first, people only where `person`; then the lane's 501. */
  const stub = (permission: Permission, person: boolean) => async (request: FastifyRequest, reply: FastifyReply) => {
    const actor = await staff(request, reply, permission);
    if (actor === null) return;
    if (person && actor.kind !== "user") return reply.code(403).send(KEYS_UPLOAD_INSTEAD);
    return reply.code(501).send(NOT_BUILT);
  };

  routes.get(
    "/practice-admin/content/items",
    {
      schema: {
        tags: ADMIN,
        summary: "Every content item, a page at a time",
        description: "`content:read`. Filters: type, state, `lang=missing-hi-Latn` (no Hinglish yet), `q` (title or slug). Newest change first; `after` from the last page's `next`.",
        security: STAFF,
        querystring: z.object({
          type: z.enum(CONTENT_ITEM_TYPES).optional(),
          state: z.enum(CONTENT_ITEM_STATES).optional(),
          lang: z.literal("missing-hi-Latn").optional(),
          q: z.string().max(80).optional(),
          after: z.string().max(200).optional(),
          limit: z.coerce.number().int().min(1).max(100).optional(),
        }),
        response: { 200: z.object({ items: z.array(row).readonly(), next: z.string().nullable() }), ...refusals },
      },
    },
    stub("content:read", false),
  );

  routes.get(
    "/practice-admin/content/items/summary",
    {
      schema: {
        tags: ADMIN,
        summary: "Content items counted by type and state",
        description: "`content:read`.",
        security: STAFF,
        response: { 200: z.object({ counts: z.array(z.object({ type: z.string(), state: z.enum(CONTENT_ITEM_STATES), n: z.number() })).readonly(), missingHinglish: z.number() }), ...refusals },
      },
    },
    stub("content:read", false),
  );

  routes.get(
    "/practice-admin/content/items/:ns/:slug",
    {
      schema: {
        tags: ADMIN,
        summary: "One content item: the latest version, what is live, its last report",
        description: "`content:read`, people only.",
        security: STAFF,
        params: key,
        response: {
          200: row.extend({
            item: z.unknown().describe("The latest version as the format has it."),
            problems: z.array(gateProblem).readonly().describe("Its last check's problems."),
            warnings: z.array(z.string()).readonly(),
            checkedAt: z.string().nullable(),
          }),
          ...refusals,
        },
      },
    },
    stub("content:read", true),
  );

  routes.post(
    "/practice-admin/content/check",
    {
      schema: {
        tags: ADMIN,
        summary: "Check an item against the format and the gates, saving nothing",
        description: "`content:edit`. The same gates as an upload; answers every problem.",
        security: STAFF,
        body: z.object({ item: z.unknown() }),
        response: { 200: z.object({ ok: z.boolean(), problems: z.array(gateProblem).readonly(), warnings: z.array(z.string()).readonly() }), ...refusals },
      },
    },
    stub("content:edit", false),
  );

  routes.post(
    "/practice-admin/content/items",
    {
      schema: {
        tags: ADMIN,
        summary: "Save a new item as a draft",
        description: "`content:edit`, people only. Through the gates; 422 names every problem; 409 `slug_taken`. Audit `content.item_drafted`.",
        security: STAFF,
        body: z.object({ item: z.unknown() }),
        response: { 201: draftView, ...refusals },
      },
    },
    stub("content:edit", true),
  );

  routes.put(
    "/practice-admin/content/items/:ns/:slug/draft",
    {
      schema: {
        tags: ADMIN,
        summary: "Save a new draft version of an item",
        description: "`content:edit`, people only. `expect`: the version and hash it was read at, else 409 `stale`. Through the gates. Publishing stays a reviewer's (POST /practice-admin/content/publish). Audit `content.item_drafted`.",
        security: STAFF,
        params: key,
        body: z.object({ item: z.unknown(), expect: z.object({ version: z.number().int().min(1), hash: z.string().min(1).max(128) }) }),
        response: { 200: draftView, ...refusals },
      },
    },
    stub("content:edit", true),
  );

  // ---- TP1 L6 ----
  // ---- end L6 ----
}
