import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { TAKEDOWN_KINDS, TAKEDOWN_REASONS } from "@parikshaa/store";
import type { ContentTakedowns, TakedownAudit } from "./content-takedowns.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import { KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContentTakedownRouteDeps {
  readonly takedowns: ContentTakedowns;
  readonly service: Pick<ExamService, "recordAudit">;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

const ADMIN = ["Practice (staff)"];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse } as const;

const kind = z.enum(TAKEDOWN_KINDS);
const slug = z.string().trim().min(1).max(200);
const takedown = z.object({
  id: z.string(),
  kind,
  slug: z.string(),
  title: z.string(),
  reason: z.enum(TAKEDOWN_REASONS),
  note: z.string(),
  reference: z.string().describe("Which complaint it answers: never a person's name or address."),
  takenDownAt: z.string(),
  takenDownBy: z.string(),
  putBackAt: z.string().nullable(),
  putBackBy: z.string().nullable(),
  putBackNote: z.string(),
});
const target = z.object({
  kind,
  slug: z.string(),
  title: z.string(),
  published: z.boolean(),
  takenDownAt: z.string().nullable(),
  problems: z.number().int().describe("A lesson's quiz and hands-on problems, which go with it."),
  uses: z.object({
    contests: z.array(z.object({ title: z.string(), running: z.boolean() })).readonly().describe("Contests that name it and have not ended."),
    copies: z.array(z.object({ title: z.string(), state: z.string() })).readonly().describe("Proctored contests with a copy of their own: a takedown does not reach a copy."),
    sets: z.array(z.string()).readonly(),
    lessons: z.array(z.string()).readonly().describe("Other lessons whose quiz asks it."),
  }),
});

/** Taking content down and putting it back (docs/OPERATIONS.md "Taking content down"): `content:publish`, people only. */
export function registerContentTakedownRoutes(routes: Routes, deps: ContentTakedownRouteDeps): void {
  const { takedowns, service } = deps;
  const person = async (request: FastifyRequest, reply: FastifyReply, permission: Permission) => {
    const actor = await deps.staff(request, reply, permission);
    if (actor === null) return null;
    if (actor.kind !== "user") {
      await reply.code(403).send(KEYS_UPLOAD_INSTEAD);
      return null;
    }
    return actor;
  };
  const auditOf = (actor: Actor): TakedownAudit => (action, on, detail) => service.recordAudit(actor, action, on, detail);

  routes.get(
    "/practice-admin/content/takedowns",
    {
      schema: {
        tags: ADMIN,
        summary: "What is taken down, or was put back",
        description: "`content:read`, people only. The latest first, at most 200.",
        security: STAFF,
        querystring: z.object({ down: z.enum(["0", "1"]).default("1") }),
        response: { 200: z.object({ takedowns: z.array(takedown).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ takedowns: await takedowns.list(actor.orgId, request.query.down === "1") });
    },
  );

  routes.get(
    "/practice-admin/content/takedowns/look",
    {
      schema: {
        tags: ADMIN,
        summary: "What is at an address, and where else learners meet it",
        description: "`content:read`, people only. To read before taking it down. 404: nothing there.",
        security: STAFF,
        querystring: z.object({ kind, slug }),
        response: { 200: target, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await takedowns.look(actor.orgId, request.query.kind, request.query.slug));
    },
  );

  routes.post(
    "/practice-admin/content/takedowns",
    {
      schema: {
        tags: ADMIN,
        summary: "Take a problem, a lesson, a project or a lab down",
        description:
          "`content:publish`, people only. Gone at once from every learner's page, list, set, battle and test, a lesson with its quiz and hands-on problems; a new version published later stays down with it. Learners' work and coins stay. 409 `contest_running` while a contest with it runs, unless `evenRunning`; 409 `taken_down` when it is down. Audit `content.taken_down`.",
        security: STAFF,
        body: z.object({ kind, slug, reason: z.enum(TAKEDOWN_REASONS), note: z.string().trim().max(1000).optional(), reference: z.string().trim().max(200).optional(), evenRunning: z.boolean().optional() }),
        response: { 201: z.object({ takedown, picturesPurged: z.boolean().describe("False: the CDN could not be told to drop its copies of the pictures; it keeps one at most a day.") }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:publish");
      if (actor === null) return;
      return reply.code(201).send(await takedowns.takeDown(actor.orgId, actor.name, request.body, auditOf(actor)));
    },
  );

  routes.post(
    "/practice-admin/content/takedowns/:id/put-back",
    {
      schema: {
        tags: ADMIN,
        summary: "Put back what was taken down",
        description: "`content:publish`, people only. As it was: shown if it was shown, with the version published last. 404: not down. Audit `content.put_back`.",
        security: STAFF,
        params: z.object({ id: z.string().min(1).max(64) }),
        body: z.object({ note: z.string().trim().max(1000).default("") }),
        response: { 200: takedown, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:publish");
      if (actor === null) return;
      return reply.send(await takedowns.putBack(actor.orgId, actor.name, request.params.id, request.body.note, auditOf(actor)));
    },
  );
}
