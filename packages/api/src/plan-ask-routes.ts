import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { CODE_LANGS, PLAN_ASK_LIMITS, PLAN_FIELDS, PLAN_NOTES, PLANNER_LIMITS, type OrgId } from "@parikshaa/core";
import type { Learner } from "@parikshaa/store";
import { textLang } from "./content-view.js";
import { LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { dayMinutes, isoDay, planDraftSchema, planName, planSpan, slugId } from "./learn-planner-config.js";
import { estimateView } from "./learn-planner-routes.js";
import type { PlanAsk } from "./plan-ask.js";
import { settleDate } from "./plan-rules.js";
import { PracticeError } from "./practice.js";
import { LoginThrottle } from "./staff-auth.js";

/**
 * The plan page's routes (plan-ask.ts), registered with the planner's: open to a visitor, who may write and see a
 * preview; the plan itself is made by the planner's own routes, for a learner who is signed in. Behind the feature
 * `planPage`, on top of the planner's own switches.
 */
export function registerPlanAskRoutes(routes: LaneRoutes, deps: LaneRouteDeps, ask: PlanAsk, plannerOpen: (orgId: OrgId, reply: FastifyReply) => Promise<boolean>): void {
  const guards = laneGuards(deps);
  const { now } = deps.base;
  const mine = new LoginThrottle({ limit: 120, windowMs: 10 * 60_000, now });
  // A college's visitors may share an address, so it is allowed more than one learner is.
  const visitors = new LoginThrottle({ limit: 600, windowMs: 10 * 60_000, now });
  const within = async (request: FastifyRequest, learner: Learner | null, reply: FastifyReply): Promise<boolean> => {
    const [throttle, who] = learner === null ? [visitors, request.ip] : [mine, learner.id];
    if (throttle.blocked(who, "plan-ask")) {
      await reply.code(429).send({ error: "too_many", message: "That is a lot of plans at once. Try again in a few minutes." });
      return false;
    }
    throttle.failed(who, "plan-ask");
    return true;
  };
  const open = async (request: FastifyRequest, reply: FastifyReply) => {
    const site = await guards.site(request);
    if (!(await plannerOpen(site.orgId, reply)) || !(await guards.feature(site.orgId, "planPage", reply))) return null;
    return { site, learner: await guards.visitor(site, request) };
  };

  routes.get(
    "/practice/:site/planner/ask",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Who will read what I write on the plan page",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: z.object({ ai: z.object({ credits: z.number() }).nullable().describe("The AI tutor's cost when it would read a signed-in learner's words now; null when the site's own rules will.") }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const at = await open(request, reply);
      if (at === null) return;
      return reply.send({ ai: await ask.ai(at.site, at.learner) });
    },
  );

  routes.post(
    "/practice/:site/planner/ask",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Understand what I am preparing for",
        description: "The words and the chips as a draft of the planner's, with every part nobody said named in `missing` and holding a suggestion. The text is not kept. `ai`: let the AI tutor read it where it can (signed in; it takes credits); when it cannot, the rules do and no credits are taken.",
        security: LANE_OPEN,
        params: laneSite,
        body: z.strictObject({
          text: z.string().max(PLAN_ASK_LIMITS.text),
          picks: z.strictObject({ template: slugId.optional(), deadline: isoDay.optional(), dailyMinutes: z.number().int().min(15).max(720).optional(), offDays: z.array(z.number().int().min(0).max(6)).max(6).optional(), name: planName.optional(), codeLang: z.enum(CODE_LANGS).optional(), subjects: z.array(z.strictObject({ subject: slugId, level: slugId })).max(PLANNER_LIMITS.subjects).optional(), dayMinutes: dayMinutes.optional(), spans: z.array(planSpan).max(PLANNER_LIMITS.spans).optional() }).default({}),
          ai: z.boolean().default(false),
        }),
        response: {
          200: z.object({
            readBy: z.enum(["rules", "ai"]),
            credits: z.number(),
            aiMissed: z.boolean().describe("The AI was asked and could not read it: the rules did."),
            draft: planDraftSchema,
            missing: z.array(z.enum(PLAN_FIELDS)).readonly().describe("What nobody said: the draft holds a suggestion there."),
            notes: z.array(z.enum(PLAN_NOTES)).readonly().describe("Something said that a plan cannot use."),
            companies: z.array(z.object({ slug: z.string(), name: z.string() })).readonly(),
            understood: z.boolean(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const at = await open(request, reply);
      if (at === null || !(await within(request, at.learner, reply))) return;
      const { text, picks, ai } = request.body;
      if (text.trim() === "" && Object.values(picks).every((p) => p === undefined)) throw new PracticeError("invalid", "Write what you are preparing for, or choose something below the box");
      if (picks.deadline !== undefined && settleDate(picks.deadline, ask.today()).note !== null) throw new PracticeError("invalid", "Pick a date at least a week from now, and within three years");
      return reply.send(await ask.understand(at.site, at.learner, { text, picks, ai }));
    },
  );

  routes.post(
    "/practice/:site/planner/ask/preview",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "What a plan would be: its end, its hours and what it covers",
        security: LANE_OPEN,
        params: laneSite,
        querystring: z.object({ textLang: textLang.optional() }),
        body: z.strictObject({ draft: planDraftSchema, companies: z.array(z.string().max(120)).max(10).default([]).describe("Companies, by address, that join the learner's targets when the plan is made: their problems are counted beside those of the targets there are.") }),
        response: {
          200: z.object({
            estimate: estimateView,
            subjects: z
              .array(z.object({ id: z.string(), name: z.string(), level: z.string(), minutes: z.number(), done: z.number().describe("Finished already, so not planned."), sections: z.array(z.object({ title: z.string(), minutes: z.number(), tasks: z.number() })).readonly() }))
              .readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const at = await open(request, reply);
      if (at === null || !(await within(request, at.learner, reply))) return;
      return reply.send(await ask.preview(at.site, at.learner, request.body.draft, request.body.companies, request.query.textLang));
    },
  );
}
