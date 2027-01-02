import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { InvalidCursor } from "@parikshaa/store";
import { CONTENT_ITEM_STATES, CONTENT_ITEM_TYPES, locate, type ContentManager } from "./content-manager.js";
import { ContentEditRefused, INTAKE_LIMITS, type ContentUploads, type EditSaved } from "./content-uploads.js";
import * as S from "./schemas.js";
import { RateLimiter } from "./rate-limit.js";
import type { ExamService } from "./service.js";
import { KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContentManagerRouteDeps {
  readonly manager: ContentManager;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

/** The item page and the editor's routes: they write through the upload intake and audit (server.ts, TP1 L6's block). */
export interface ContentEditRouteDeps extends ContentManagerRouteDeps {
  readonly uploads: ContentUploads;
  readonly service: Pick<ExamService, "recordAudit">;
  /** Whether this read of an item's page goes in the audit log: one in `AUDIT_READS_ONE_IN` by default. */
  readonly sampleRead?: () => boolean;
}

/** An item's page shows its answer keys and solutions: one read in this many is audited (`content.item_viewed`). */
export const AUDIT_READS_ONE_IN = 20;

/** Checks of an item for one organisation: no upload, but each compares the item with every text the site has. */
const CHECKS = { perSecond: 1 / 5, burst: 60 } as const;

const ADMIN = ["Practice (staff)"];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse, 503: S.errorResponse } as const;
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
const gateProblem = z.object({
  gate: z.string().describe("The gate that found it: schema, rules, duplicate, version, manifest, media, runner…"),
  path: z.string().nullable().describe("The field it is about (`tags.topics`, `translations.hi-Latn.title`), when its message names one."),
  message: z.string(),
});
const draftView = z.object({
  namespace: z.enum(["problem", "lesson"]),
  slug: z.string(),
  version: z.number().describe("The version saved: past the live one by itself, so a published version is never changed."),
  hash: z.string(),
  uploadId: z.string().describe("Its one-item upload: read GET /practice-admin/content/uploads/:id until its state is done, then publish from it."),
  status: z
    .enum(["pending", "checking", "passed", "failed", "skipped", "unchanged"])
    .describe("pending: waits for the code runner's gates. failed: not kept (problems). unchanged: the same content is kept already; nothing was uploaded."),
  problems: z.array(gateProblem).readonly(),
  warnings: z.array(z.string()).readonly(),
});
const saved = (s: EditSaved) => ({ ...s, problems: s.problems.map(locate) });

/** The console's content manager (P17, P26): the list and its counts. The item page and the editor: `registerContentEditRoutes`. */
export function registerContentManagerRoutes(routes: Routes, deps: ContentManagerRouteDeps): void {
  const { manager, staff } = deps;

  routes.get(
    "/practice-admin/content/items",
    {
      schema: {
        tags: ADMIN,
        summary: "Every content item, a page at a time",
        description: "`content:read`. Filters: type, state, `lang=missing-hi-Latn` (no Hinglish yet), `q` (title or slug). Newest change first; `after` from the last page's `next` (400 when it is not one).",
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
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      try {
        return reply.send(await manager.list(actor.orgId, request.query));
      } catch (error) {
        if (error instanceof InvalidCursor) return reply.code(400).send({ error: "invalid_request", message: error.message });
        throw error;
      }
    },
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
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await manager.summary(actor.orgId));
    },
  );
}

/**
 * An item's page and the editor (P17, P29a-lite): read an item, check one, save a new one or a new draft. A save is a
 * one-item console upload (ContentUploads.editItem): every gate, the upload report, the intake caps. People only, for
 * the page (it shows answer keys) and the saves (an API key uploads bundles instead).
 */
export function registerContentEditRoutes(routes: Routes, deps: ContentEditRouteDeps): void {
  const { manager, uploads, service, staff } = deps;
  const sampleRead = deps.sampleRead ?? (() => Math.random() < 1 / AUDIT_READS_ONE_IN);
  /** The permission, then people only; null when the reply is sent already. */
  const person = async (request: FastifyRequest, reply: FastifyReply, permission: Permission) => {
    const actor = await staff(request, reply, permission);
    if (actor === null) return null;
    if (actor.kind !== "user") {
      await reply.code(403).send(KEYS_UPLOAD_INSTEAD);
      return null;
    }
    return actor;
  };
  const refused = (reply: FastifyReply, error: unknown) => {
    if (!(error instanceof ContentEditRefused)) throw error;
    return reply.code(error.code === "stale" || error.code === "slug_taken" ? 409 : 422).send({ error: error.code, message: error.message });
  };
  const asActor = (actor: Actor) => ({ orgId: actor.orgId, id: actor.id, name: actor.name });
  const checks = new RateLimiter(CHECKS);
  const caps = `Counts as a console upload: ${INTAKE_LIMITS.uploadsPerHour} an hour for the organisation, else 429.`;

  routes.get(
    "/practice-admin/content/items/:ns/:slug",
    {
      schema: {
        tags: ADMIN,
        summary: "One content item: the latest version, what is live, its last report",
        description: `\`content:read\`, people only (it shows answer keys). One read in ${AUDIT_READS_ONE_IN} is audited (\`content.item_viewed\`).`,
        security: STAFF,
        params: key,
        response: {
          200: row.extend({
            item: z.unknown().describe("The latest version as the format has it."),
            problems: z.array(gateProblem).readonly().describe("Its last check's problems."),
            warnings: z.array(z.string()).readonly(),
            checkedAt: z.string().nullable(),
            uploadId: z.string().describe("The upload the latest version came from: publish it from there."),
            publishedHash: z.string().nullable(),
            publishedAt: z.string().nullable(),
            publishedBy: z.string().nullable(),
            report: z
              .object({ uploadId: z.string(), version: z.number(), hash: z.string(), status: z.string() })
              .nullable()
              .describe("The slug's last report: an upload or save after the kept version (one that failed, or still waits) shows here."),
            places: z.array(z.object({ track: z.string(), module: z.string(), position: z.number().nullable() })).readonly(),
            notEditable: z
              .string()
              .nullable()
              .describe("Why the JSON editor cannot save it as it is kept (a picture named by its upload's file, or hands-on tests kept in storage); a save of such an item is 422 `not_editable`. Null: it can."),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:read");
      if (actor === null) return;
      const { ns, slug } = request.params;
      const detail = await manager.detail(actor.orgId, ns, slug);
      if (detail === null) return reply.code(404).send({ error: "not_found", message: "No content item at this address" });
      if (sampleRead()) await service.recordAudit(actor, "content.item_viewed", `${ns}:${slug}`, { version: detail.version });
      return reply.send(detail);
    },
  );

  routes.post(
    "/practice-admin/content/check",
    {
      schema: {
        tags: ADMIN,
        summary: "Check an item against the format and the gates, saving nothing",
        description: "`content:edit`. What a save would find before the code runner: the format, the rules, the duplicate check, the version rule, its pictures. Not counted as an upload; 429 when an organisation asks for very many in a row. 422 `not_editable` for a picture named by a file or hands-on tests kept in storage.",
        security: STAFF,
        body: z.object({ item: z.unknown() }),
        response: { 200: z.object({ ok: z.boolean(), problems: z.array(gateProblem).readonly(), warnings: z.array(z.string()).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const turn = checks.take(actor.orgId);
      if (!turn.ok) return reply.code(429).header("retry-after", String(turn.retryAfterSeconds)).send({ error: "rate_limited", message: `Too many checks at once; try again in ${turn.retryAfterSeconds}s` });
      try {
        const check = await uploads.checkItem(asActor(actor), request.body.item);
        return reply.send({ ...check, problems: check.problems.map(locate) });
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.post(
    "/practice-admin/content/items",
    {
      schema: {
        tags: ADMIN,
        summary: "Save a new item as a draft",
        description: `\`content:edit\`, people only. Through the gates, as a one-item upload; 409 \`slug_taken\` when its address is kept already; 422 \`not_editable\` for a picture named by a file. ${caps} Audit \`content.item_drafted\`.`,
        security: STAFF,
        body: z.object({ item: z.unknown() }),
        response: { 201: draftView, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      try {
        const result = await uploads.editItem(asActor(actor), { item: request.body.item, expect: null });
        await service.recordAudit(actor, "content.item_drafted", `${result.namespace}:${result.slug}`, { version: result.version, upload: result.uploadId, status: result.status, new: true });
        return reply.code(201).send(saved(result));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  routes.put(
    "/practice-admin/content/items/:ns/:slug/draft",
    {
      schema: {
        tags: ADMIN,
        summary: "Save a new draft version of an item",
        description: `\`content:edit\`, people only. \`expect\`: the version and hash it was read at, else 409 \`stale\` (also while another save of it is being checked). Its address and type stay (422 \`slug_fixed\`, \`type_fixed\`); a picture named by a file or hands-on tests kept in storage cannot come through the editor (422 \`not_editable\`). Through the gates, as a one-item upload; its version goes past a live one by itself. ${caps} Publishing stays a reviewer's (POST /practice-admin/content/publish with \`uploadId\`). Audit \`content.item_drafted\`.`,
        security: STAFF,
        params: key,
        body: z.object({ item: z.unknown(), expect: z.object({ version: z.number().int().min(1), hash: z.string().min(1).max(128) }) }),
        response: { 200: draftView, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      const { ns, slug } = request.params;
      try {
        const result = await uploads.editItem(asActor(actor), { item: request.body.item, expect: { namespace: ns, slug, ...request.body.expect } });
        if (result.status !== "unchanged") {
          await service.recordAudit(actor, "content.item_drafted", `${ns}:${slug}`, { version: result.version, upload: result.uploadId, status: result.status });
        }
        return reply.send(saved(result));
      } catch (error) {
        return refused(reply, error);
      }
    },
  );

  // ---- TP1 L6 ----
  // ---- end L6 ----
}
