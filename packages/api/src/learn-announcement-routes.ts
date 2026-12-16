import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { ANNOUNCEMENT_AUDIENCES } from "@parikshaa/core";
import { AnnouncementChanged } from "@parikshaa/store";
import { ANNOUNCEMENT_CACHE_MS, type LearnAnnouncements } from "./learn-announcements.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnAnnouncementRouteDeps {
  readonly practice: PracticeService;
  readonly announcements: LearnAnnouncements;
  readonly service: ExamService;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  readonly bearer: (request: FastifyRequest) => string | null;
}

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const OPEN: { learnerAuth: never[] }[] = [];
const LEARNER = [{ learnerAuth: [] }];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });
const idParams = z.object({ id: z.string().min(1).max(64) });

// Announcements are English only (owner, 16 Dec 2026). `hg` and `hi` stay in the shape migration 0098 stores, always "".
const unused = "Always empty: announcements are English only. Kept for the stored shape; a value sent here is not kept.";
const words = z.object({ en: z.string().describe("The words, in English."), hg: z.string().describe(unused), hi: z.string().describe(unused) });
const link = z.object({ href: z.string().describe("`/…` on this site, or https."), label: words }).nullable();

const live = z.object({
  id: z.string(),
  text: words,
  link,
  dismissible: z.boolean().describe("The learner may close it."),
  endsAt: z.string().nullable(),
});

export const announcementSchema = z.object({
  id: z.string(),
  text: words,
  link,
  startsAt: z.string().nullable().describe("Shown from; null: from when it is turned on."),
  endsAt: z.string().nullable().describe("Shown until; null: until it is turned off."),
  audience: z.enum(ANNOUNCEMENT_AUDIENCES).describe("all: anyone; signed_in: only a signed-in learner."),
  dismissible: z.boolean(),
  enabled: z.boolean(),
  version: z.number().describe("A save names the version it read."),
  updatedBy: z.string(),
  updatedAt: z.string(),
  createdAt: z.string().describe("When it was written; one with no start counts from here."),
});

/** Checked whole by the service (announcementProblems), so a bad one is a 422 with every problem named. */
const createBody = z.object({ announcement: z.unknown() });
const updateBody = z.object({ announcement: z.unknown(), version: z.number().int().min(1) });

/** Learn's announcements (migration 0098): the banner Learn reads, a learner closing it, and the console's list. */
export function registerLearnAnnouncementRoutes(routes: Routes, deps: LearnAnnouncementRouteDeps): void {
  const { practice, announcements, service, staff, bearer } = deps;

  routes.get(
    "/practice/:site/announcement",
    {
      schema: {
        tags: PRACTICE,
        summary: "The announcement Learn shows now, if any",
        description: `Open. Signed out: those for everyone, kept by the visitor's own browser up to ${ANNOUNCEMENT_CACHE_MS / 1000} s (never by a shared cache or CDN, which may ignore Vary: authorization). Signed in: also those for signed-in learners, without the ones this learner closed; not kept.`,
        security: OPEN,
        params: siteParams,
        response: { 200: z.object({ announcement: live.nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      const token = bearer(request);
      const learner = token === null ? null : await practice.learner(site, token);
      // private, never public: a CDN that ignores Vary would hand a signed-in learner the signed-out copy. The server's
      // own short copy (ANNOUNCEMENT_CACHE_MS) carries the load; Vary keeps the browser's copy apart once they sign in.
      reply.header("vary", "authorization");
      reply.header("cache-control", learner === null && token === null ? `private, max-age=${ANNOUNCEMENT_CACHE_MS / 1000}` : "private, no-store");
      return reply.send({ announcement: await announcements.live(site.orgId, learner?.id ?? null) });
    },
  );

  routes.post(
    "/practice/:site/announcements/:id/dismiss",
    {
      schema: {
        tags: PRACTICE,
        summary: "Close an announcement, for this learner only",
        description: "Kept for the learner on every device; closing it again changes nothing. Signed out, Learn keeps it on the device instead.",
        security: LEARNER,
        params: siteParams.merge(idParams),
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      const learner = await practice.learner(site, bearer(request) ?? undefined);
      if (learner === null) return reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
      await announcements.dismiss(site.orgId, learner.id, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice-admin/announcements",
    { schema: { tags: ADMIN, summary: "Learn's announcements, newest saved first", security: STAFF, response: { 200: z.object({ announcements: z.array(announcementSchema) }), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:read");
      if (actor === null) return;
      return reply.send({ announcements: [...(await announcements.list(actor.orgId))] });
    },
  );

  routes.post(
    "/practice-admin/announcements",
    {
      schema: {
        tags: ADMIN,
        summary: "Write an announcement for Learn",
        description: "`exam:write`. English only: `en` is required, and `hg` and `hi` may be left out (any words sent there are not kept). Audit logged.",
        security: STAFF,
        body: createBody,
        response: { 201: announcementSchema, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      const made = await announcements.create(actor.orgId, request.body.announcement, actor.name);
      await service.recordAudit(actor, "learn.announcement_created", made.id, { audience: made.audience, enabled: made.enabled, startsAt: made.startsAt, endsAt: made.endsAt });
      return reply.code(201).send(made);
    },
  );

  routes.put(
    "/practice-admin/announcements/:id",
    {
      schema: {
        tags: ADMIN,
        summary: "Change an announcement",
        description: "`exam:write`. The whole announcement, with the `version` it was read at: 409 `stale` when someone saved since. Audit logged with what changed.",
        security: STAFF,
        params: idParams,
        body: updateBody,
        response: { 200: announcementSchema, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      try {
        const { announcement, changed } = await announcements.update(actor.orgId, request.params.id, request.body.announcement, request.body.version, actor.name);
        await service.recordAudit(actor, "learn.announcement_saved", announcement.id, { version: announcement.version, changed });
        return reply.send(announcement);
      } catch (error) {
        if (error instanceof AnnouncementChanged) return reply.code(409).send({ error: "stale", message: error.message });
        throw error;
      }
    },
  );

  routes.delete(
    "/practice-admin/announcements/:id",
    { schema: { tags: ADMIN, summary: "Delete an announcement, and every learner's closed mark for it", description: "`exam:write`. Audit logged.", security: STAFF, params: idParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      await announcements.remove(actor.orgId, request.params.id);
      await service.recordAudit(actor, "learn.announcement_deleted", request.params.id);
      return reply.code(204).send(null);
    },
  );
}
