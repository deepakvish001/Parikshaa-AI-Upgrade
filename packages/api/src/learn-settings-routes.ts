import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { LEARN_SCREEN_IDS, SCREEN_STATES } from "@parikshaa/core";
import { LearnSettingsChanged } from "@parikshaa/store";
import { LEARN_CONFIG_CACHE_MS, type LearnSettings } from "./learn-settings.js";
import type { PracticeService } from "./practice.js";
import * as S from "./schemas.js";
import type { ExamService } from "./service.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface LearnSettingsRouteDeps {
  readonly practice: PracticeService;
  readonly settings: LearnSettings;
  readonly service: ExamService;
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
}

const PRACTICE = ["Practice"];
const ADMIN = ["Practice (staff)"];
const OPEN: { learnerAuth: never[] }[] = [];
const STAFF = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse } as const;
const siteParams = z.object({ site: z.string().min(1).max(40) });

const coins = z.object({
  checkin: z.number(),
  solveEasy: z.number(),
  solveMedium: z.number(),
  solveHard: z.number(),
  potd: z.number(),
  lesson: z.number(),
  quiz: z.number().describe("A sprint's quiz passed."),
  module: z.number(),
  track: z.number(),
  dailyCap: z.number().describe("The most a learner earns in a day; milestones are paid outside it."),
});

export const learnConfigSchema = z.object({
  launch: z.boolean().describe("The launch shell: Aaj is the course's day, no profile, a lesson's way on is Courses."),
  screens: z
    .array(
      z.object({
        id: z.enum(LEARN_SCREEN_IDS),
        state: z.enum(SCREEN_STATES).describe("on: shown and opens; soon: shown with a Soon mark, its page says it is coming; off: not shown, its address opens the home screen."),
        signIn: z.boolean().describe("Signed out, the screen asks the learner to sign in."),
      }),
    )
    .readonly()
    .describe("Every screen of Learn once, in the side bar's order (within its group)."),
  freezesPerMonth: z.number().describe("Days off a month that keep the streak."),
  coins,
  socialProofFloor: z.number().describe("A public count is hidden below this."),
});

const staffView = z.object({
  config: learnConfigSchema,
  version: z.number().describe("0: never saved (the default). A save names the version it read."),
  updatedAt: z.string().nullable(),
  updatedBy: z.string().nullable(),
});

/** Checked whole by the service (learnConfigProblems), so a bad setting is a 422 with every problem named. */
const saveBody = z.object({ config: z.unknown(), version: z.number().int().min(0) });

/** Learn's settings (migration 0097): the open read every Learn makes, and the console's page. */
export function registerLearnSettingsRoutes(routes: Routes, deps: LearnSettingsRouteDeps): void {
  const { practice, settings, service, staff } = deps;

  routes.get(
    "/practice/:site/learn-config",
    {
      schema: {
        tags: PRACTICE,
        summary: "What this site's Learn shows, and its streak and coin rules",
        description: `Open, signed in or not; the same for every learner, so browsers and CDNs may keep it for ${LEARN_CONFIG_CACHE_MS / 1000} s. A site that never set it gets the default (launch mode).`,
        security: OPEN,
        params: siteParams,
        response: { 200: learnConfigSchema, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await practice.site(request.params.site);
      request.orgId = site.orgId;
      reply.header("cache-control", `public, max-age=${LEARN_CONFIG_CACHE_MS / 1000}`);
      return reply.send(await settings.config(site.orgId));
    },
  );

  routes.get(
    "/practice-admin/learn-config",
    { schema: { tags: ADMIN, summary: "Learn's settings, with their version", security: STAFF, response: { 200: staffView, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:read");
      if (actor === null) return;
      return reply.send(await settings.view(actor.orgId));
    },
  );

  routes.put(
    "/practice-admin/learn-config",
    {
      schema: {
        tags: ADMIN,
        summary: "Set which screens Learn shows, and its streak and coin rules",
        description: "An owner's (`org:manage`). The whole setting, with the `version` it was read at: 409 `stale` when someone saved since. Recorded in the audit log with what changed.",
        security: STAFF,
        body: saveBody,
        response: { 200: staffView, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      try {
        const { view, changed } = await settings.save(actor.orgId, request.body.config, request.body.version, actor.name);
        await service.recordAudit(actor, "learn.settings_saved", "learn_settings", { version: view.version, changed });
        return reply.send(view);
      } catch (error) {
        if (error instanceof LearnSettingsChanged) return reply.code(409).send({ error: "stale", message: error.message });
        throw error;
      }
    },
  );
}
