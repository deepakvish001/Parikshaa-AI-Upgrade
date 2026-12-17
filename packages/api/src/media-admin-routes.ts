import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import * as S from "./schemas.js";
import { KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface MediaAdminRouteDeps {
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

const ADMIN = ["Practice (staff)"];
const STAFF = [{ staffAuth: [] }];
const refusals = { 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 422: S.errorResponse, 503: S.errorResponse } as const;

/** Until the pictures bucket is live (plan P28, owner item O28), the library answers this. */
export const MEDIA_NOT_CONFIGURED = { error: "not_configured", message: "The picture library is not set up on this server yet" } as const;

const picture = z.object({ id: z.string(), alt: z.object({ en: z.string(), "hi-Latn": z.string().nullable() }), width: z.number(), height: z.number(), bytes: z.number(), url: z.string(), createdAt: z.string() });

/**
 * The console's picture library (plan P28; TUF-PARITY-PLAN §4 TP1 lane L7, only if the pictures bucket is live): list,
 * upload with alt text in English and Hinglish, delete an unused one. `content:edit`, people only.
 *
 * Seam (S0b): 503 `not_configured` on every route until lane L7 wires it to the bucket.
 */
export function registerMediaAdminRoutes(routes: Routes, deps: MediaAdminRouteDeps): void {
  const { staff } = deps;
  const notConfigured = async (request: FastifyRequest, reply: FastifyReply) => {
    const actor = await staff(request, reply, "content:edit");
    if (actor === null) return;
    if (actor.kind !== "user") return reply.code(403).send(KEYS_UPLOAD_INSTEAD);
    return reply.code(503).send(MEDIA_NOT_CONFIGURED);
  };

  routes.get(
    "/practice-admin/content/media",
    { schema: { tags: ADMIN, summary: "The picture library", description: "`content:edit`, people only. 503 `not_configured` until pictures are set up.", security: STAFF, response: { 200: z.object({ pictures: z.array(picture).readonly() }), ...refusals } } },
    notConfigured,
  );

  routes.post(
    "/practice-admin/content/media",
    {
      schema: {
        tags: ADMIN,
        summary: "Add a picture to the library",
        description: "`content:edit`, people only. A PNG, JPEG or WebP image, base64; alt text in English required, Hinglish optional. 503 `not_configured` until pictures are set up.",
        security: STAFF,
        body: z.object({ data: z.string().max(14_000_000), alt: z.object({ en: z.string().min(1).max(300), "hi-Latn": z.string().max(300).nullable().optional() }) }),
        response: { 201: picture, ...refusals },
      },
    },
    notConfigured,
  );

  routes.delete(
    "/practice-admin/content/media/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "Delete a picture no item uses",
        description: "`content:edit`, people only. 503 `not_configured` until pictures are set up.",
        security: STAFF,
        params: z.object({ id: z.string().min(1).max(64) }),
        response: { 204: z.null(), ...refusals },
      },
    },
    notConfigured,
  );
}
