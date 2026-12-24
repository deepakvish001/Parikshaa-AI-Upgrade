import type { FastifyReply } from "fastify";
import { z } from "zod";
import { CODE_LANGS, type OrgId } from "@parikshaa/core";
import { textLang } from "./content-view.js";
import { LearnSettingsChanged } from "@parikshaa/store";
import type { LearnPlanner } from "./learn-planner.js";
import { registerPlanAskRoutes } from "./plan-ask-routes.js";
import { isoDay, planAskWords, planDraftSchema, plannerConfigSchema, planStep } from "./learn-planner-config.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import * as S from "./schemas.js";
import { LoginThrottle } from "./staff-auth.js";

/**
 * The planner (TP3): the learner's routes under `/practice/:site/planner`, staff's under `/practice-admin/planner`.
 * Lane C's own file; `laneGuards` (learn-lane-base.ts) has the site, the learner and the switches: the wizard and the
 * dashboard are the feature `planWizard` on the screen `plan`, the task bar and its clock the feature `taskBar`.
 */

const refusals = { ...laneRefusals, 402: S.errorResponse } as const;
const difficulty = z.enum(["easy", "medium", "hard"]);
/** Content's titles in the learner's reading language. */
const reading = z.object({ textLang: textLang.optional() });

const setupView = z.object({
  landing: z.object({ headline: z.string(), line: z.string(), cta: z.string(), demo: z.boolean(), steps: z.array(z.object({ title: z.string(), line: z.string() })).readonly() }),
  ask: planAskWords.describe("The plan page's words and examples."),
  questions: z.array(z.object({ id: z.string(), text: z.string(), options: z.array(z.object({ id: z.string(), label: z.string() })).readonly() })).readonly(),
  codeLangs: z.array(z.enum(CODE_LANGS)).readonly().describe("The languages a plan's code may be in, the default first."),
  templates: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        blurb: z.string(),
        days: z.number(),
        dailyMinutes: z.number(),
        weekendMinutes: z.number().nullable(),
        offDays: z.array(z.number()).readonly(),
        subjects: z.array(z.object({ subject: z.string(), level: z.string() })).readonly(),
      }),
    )
    .readonly()
    .describe("Goals to start from; one whose subjects have no content on this site is left out."),
  subjects: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        blurb: z.string(),
        recommended: z.boolean(),
        levels: z.array(z.object({ id: z.string(), label: z.string(), hint: z.string(), minutes: z.number(), tasks: z.number() })).readonly(),
      }),
    )
    .readonly()
    .describe("Only those with published content, each level with its minutes and tasks for someone new."),
  note: z.string(),
  breaks: z.object({ on: z.boolean(), maxDays: z.number(), perPlan: z.number() }),
  companies: z.boolean().describe("Whether a plan takes in problems of the learner's target companies."),
});

const draftView = z.object({
  draft: z.object({ id: z.string(), step: planStep, draft: planDraftSchema, savedAt: z.string() }).nullable(),
  best: z.string().nullable().describe("The goal that suits the answers best."),
  allowed: z.boolean().describe("False when a plan needs a paid plan this learner does not have."),
});

export const estimateView = z.object({
  tasks: z.number(),
  minutes: z.number(),
  startOn: z.string(),
  finishOn: z.string(),
  deadline: z.string(),
  fits: z.boolean(),
  sprints: z.number(),
  minutesToFit: z.number().nullable().describe("When late: minutes a day that would finish in time."),
  tasksThatFit: z.number().nullable().describe("When late: tasks that fit before the finish date."),
  companies: z.array(z.string()).readonly().describe("The `key` of each company problem that found room in the last part of the plan; counted in `tasks`."),
});

const reviewView = z.object({
  subjects: z
    .array(
      z.object({
        id: z.string(),
        name: z.string(),
        level: z.string(),
        minutes: z.number(),
        done: z.number().describe("Finished already, so not planned."),
        locked: z.number().describe("Left out: they need a paid plan."),
        sections: z
          .array(
            z.object({
              title: z.string(),
              minutes: z.number(),
              modules: z
                .array(
                  z.object({
                    key: z.string(),
                    title: z.string(),
                    minutes: z.number(),
                    done: z.number(),
                    items: z.array(z.object({ key: z.string(), title: z.string(), kind: z.enum(["lesson", "problem", "quiz"]), minutes: z.number(), difficulty: difficulty.nullable() })).readonly(),
                  }),
                )
                .readonly(),
            }),
          )
          .readonly(),
      }),
    )
    .readonly()
    .nullable()
    .describe("What the learner took out is still in it: the wizard shows it struck through, to put back. Null when `tree` is false."),
  companies: z
    .array(z.object({ key: z.string(), title: z.string(), kind: z.enum(["lesson", "problem", "quiz"]), minutes: z.number(), difficulty: difficulty.nullable(), askedBy: z.array(z.string()).readonly().describe("The learner's target companies it was asked at.") }))
    .readonly()
    .nullable()
    .describe("Code problems the learner's target companies ask and they have not solved: `estimate.companies` says which the plan has room for. Null when `tree` is false."),
  estimate: estimateView,
});

const taskView = z.object({
  id: z.string(),
  day: z.string(),
  sprint: z.number(),
  kind: z.enum(["learn", "practice", "revise", "custom"]),
  quiz: z.boolean().describe("A question with one answer: never a problem."),
  title: z.string(),
  topic: z.string(),
  askedBy: z.array(z.string()).readonly().describe("The learner's target companies it was asked at, when that is why it is in the plan."),
  estMinutes: z.number(),
  spentSeconds: z.number(),
  done: z.boolean(),
  movedFrom: z.string().nullable(),
  link: z.object({ kind: z.enum(["problem", "lesson"]), slug: z.string() }).nullable(),
  difficulty: difficulty.nullable(),
});

const dayView = z.object({
  day: z.string(),
  no: z.number(),
  state: z.enum(["done", "today", "missed", "next", "off", "break"]),
  minutes: z.number(),
  done: z.number(),
  total: z.number(),
});

const sprintView = z.object({
  n: z.number(),
  from: z.string(),
  to: z.string(),
  topics: z.array(z.string()).readonly(),
  minutes: z.number(),
  done: z.number(),
  total: z.number(),
  state: z.enum(["done", "now", "next"]),
  wrapped: z.boolean(),
});

const dashboardView = z.object({
  name: z.string(),
  startedOn: z.string(),
  deadline: z.string(),
  finishOn: z.string().describe("The day of the last task."),
  onTrack: z.boolean(),
  dailyMinutes: z.number(),
  weekendMinutes: z.number().nullable(),
  offDays: z.array(z.number()).readonly(),
  finished: z.boolean(),
  overall: z.object({ percent: z.number(), sprintsDone: z.number(), sprints: z.number(), done: z.number(), total: z.number(), spentMinutes: z.number(), plannedMinutes: z.number() }),
  sprint: z.number(),
  sprints: z.array(sprintView).readonly(),
  days: z.array(dayView).readonly().describe("The current sprint's."),
  today: z.object({ day: z.string(), tasks: z.array(taskView).readonly(), spentMinutes: z.number(), scheduledMinutes: z.number() }),
  missed: z.array(taskView).readonly().describe("Open tasks of days gone by, at most 50."),
  missedTotal: z.number(),
  onBreak: z.object({ from: z.string(), to: z.string() }).nullable(),
  breaks: z.object({ on: z.boolean(), left: z.number(), maxDays: z.number() }),
  next: taskView.nullable().describe("Where to go on: the task whose clock runs, else today's next, else a missed one."),
});

const sprintDetail = z.object({
  sprint: sprintView,
  days: z.array(dayView.extend({ tasks: z.array(taskView).readonly() })).readonly(),
  wrap: z.object({ on: z.string(), tasks: z.number(), spentMinutes: z.number(), plannedMinutes: z.number() }).nullable(),
  quiz: z
    .object({ questions: z.number(), best: z.object({ score: z.number(), total: z.number(), passed: z.boolean() }).nullable().describe("The best sitting so far.") })
    .nullable()
    .describe("The sprint's quiz, once it is wrapped up; null before, with the quiz off, or with nothing to ask."),
});

const changeView = z.object({
  was: z.string().describe("The plan's last day before."),
  finishOn: z.string().describe("Its last day after."),
  moved: z.number().describe("Missed tasks that have a day again."),
  added: z.number().describe("Problems of the learner's target companies the plan takes in."),
});

const quizView = z.object({
  sprint: z.number(),
  open: z.boolean().describe("Once the sprint's tasks are done, or its days are over."),
  passPercent: z.number(),
  count: z.number().describe("Questions in it: the sprint's own that can be checked at once, then its lessons', ten at most."),
  questions: z.array(z.object({ slug: z.string(), title: z.string(), question: S.candidateQuestion, textLanguage: textLang })).readonly().describe("Empty until open. No answers."),
  sittings: z.array(z.object({ score: z.number(), total: z.number(), passed: z.boolean(), takenAt: z.string() })).readonly(),
});
const quizResult = z.object({
  score: z.number(),
  total: z.number(),
  passed: z.boolean(),
  revise: z.number().describe("Questions got wrong, due for revision today."),
  reward: z.object({ coins: z.number(), reasons: z.array(z.string()).readonly() }),
  results: z.array(z.object({ slug: z.string(), right: z.boolean(), answer: z.string(), explanation: z.string() })).readonly(),
});

const settingsView = z.object({ config: plannerConfigSchema, version: z.number(), updatedAt: z.string().nullable(), updatedBy: z.string().nullable() });

export function registerLearnPlannerRoutes(routes: LaneRoutes, deps: LaneRouteDeps, planner: LearnPlanner): void {
  const guards = laneGuards(deps);
  const { staff, base } = deps;
  /** The planner is part of the "My plan" screen: with the screen off, so is it. */
  const open = async (orgId: OrgId, reply: FastifyReply): Promise<boolean> => (await guards.feature(orgId, "planWizard", reply)) && (await guards.screen(orgId, "plan", reply));
  // Laying a plan out reads a whole sheet: so many a learner in ten minutes, far past anyone's wizard.
  const heavy = new LoginThrottle({ limit: 120, windowMs: 10 * 60_000, now: base.now });
  const starts = new LoginThrottle({ limit: 20, windowMs: 60 * 60_000, now: base.now });
  const quizzes = new LoginThrottle({ limit: 30, windowMs: 60 * 60_000, now: base.now });
  const within = async (throttle: LoginThrottle, learnerId: string, reply: FastifyReply, message = "That is a lot of plans at once. Try again in a few minutes."): Promise<boolean> => {
    if (throttle.blocked(learnerId, "planner")) {
      await reply.code(429).send({ error: "too_many", message });
      return false;
    }
    throttle.failed(learnerId, "planner");
    return true;
  };

  routes.get(
    "/practice/:site/planner/setup",
    { schema: { tags: LANE_PRACTICE, summary: "What the plan wizard asks and offers", security: LANE_OPEN, params: laneSite, response: { 200: setupView, ...refusals } } },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await open(site.orgId, reply))) return;
      return reply.send(await planner.setup(site));
    },
  );

  registerPlanAskRoutes(routes, deps, planner.ask, open);

  routes.get(
    "/practice/:site/planner/draft",
    { schema: { tags: LANE_PRACTICE, summary: "My unfinished plan", security: LANE_LEARNER, params: laneSite, response: { 200: draftView, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.draft(who.site, who.learner));
    },
  );

  routes.put(
    "/practice/:site/planner/draft",
    {
      // A draft may list thousands of removed items.
      bodyLimit: 600_000,
      schema: {
        tags: LANE_PRACTICE,
        summary: "Save my unfinished plan",
        description: "The whole draft and the step it is on; one a learner, the last save wins.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject({ step: planStep, draft: planDraftSchema }),
        response: { 200: z.object({ id: z.string(), savedAt: z.string(), best: z.string().nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.saveDraft(who.site, who.learner, request.body.step, request.body.draft));
    },
  );

  routes.delete(
    "/practice/:site/planner/draft",
    { schema: { tags: LANE_PRACTICE, summary: "Discard my unfinished plan", security: LANE_LEARNER, params: laneSite, response: { 200: S.okResponse, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      await planner.dropDraft(who.site, who.learner);
      return reply.send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/planner/review",
    {
      bodyLimit: 600_000,
      schema: {
        tags: LANE_PRACTICE,
        summary: "What a draft would plan: its topics with their hours, and when it ends",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: reading,
        body: z.strictObject({ draft: planDraftSchema, tree: z.boolean() }),
        response: { 200: reviewView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply)) || !(await within(heavy, who.learner.id, reply))) return;
      return reply.send(await planner.review(who.site, who.learner, request.body.draft, request.body.tree, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/planner",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "My plan's dashboard",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: reading,
        response: { 200: z.object({ mode: z.enum(["sprints", "track"]).nullable().describe("track: a plan made before the planner, read at GET /plan. null: no plan."), plan: dashboardView.nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      const mode = await planner.mode(who.site, who.learner);
      return reply.send({ mode, plan: mode === "sprints" ? await planner.dashboard(who.site, who.learner, request.query.textLang) : null });
    },
  );

  routes.post(
    "/practice/:site/planner",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Make the plan of my saved draft",
        description: "`draft` is the saved draft's id. A plan already running is set aside. Sent again, it answers with the plan it made (200).",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: reading,
        body: z.strictObject({ draft: z.string().min(1).max(80) }),
        response: { 200: z.object({ plan: dashboardView }), 201: z.object({ plan: dashboardView }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply)) || !(await within(starts, who.learner.id, reply))) return;
      const { plan, created } = await planner.create(who.site, who.learner, request.body.draft, request.query.textLang);
      return reply.code(created ? 201 : 200).send({ plan });
    },
  );

  const sprintParams = laneSite.extend({ sprint: z.coerce.number().int().min(1).max(1_000) });
  routes.get(
    "/practice/:site/planner/sprints/:sprint",
    { schema: { tags: LANE_PRACTICE, summary: "A sprint of my plan, day by day", security: LANE_LEARNER, params: sprintParams, querystring: reading, response: { 200: sprintDetail, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.sprint(who.site, who.learner, request.params.sprint, request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/planner/sprints/:sprint/wrap",
    { schema: { tags: LANE_PRACTICE, summary: "Wrap up a sprint whose tasks are all done", security: LANE_LEARNER, params: sprintParams, querystring: reading, response: { 200: sprintDetail, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.wrapSprint(who.site, who.learner, request.params.sprint, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/planner/sprints/:sprint/quiz",
    { schema: { tags: LANE_PRACTICE, summary: "The quiz of a sprint of my plan", security: LANE_LEARNER, params: sprintParams, querystring: reading, response: { 200: quizView, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.sprintQuiz(who.site, who.learner, request.params.sprint, request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/planner/sprints/:sprint/quiz",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Hand in a sprint's quiz",
        description:
          "Answers by the question's address: an option's index for a choice (several, joined by commas), a number for a number; one left out is wrong. Answers with each right one and why. Every question got wrong is due for revision today; the plan does not change. A pass of the first sitting pays coins, once for the same questions.",
        security: LANE_LEARNER,
        params: sprintParams,
        querystring: reading,
        body: z.strictObject({ answers: z.record(z.string().max(160), z.string().max(200)).refine((a) => Object.keys(a).length <= 20, "Too many answers") }),
        response: { 200: quizResult, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply)) || !(await within(quizzes, who.learner.id, reply, "That is a lot of tries at once. Try again in a while."))) return;
      return reply.send(await planner.takeSprintQuiz(who.site, who.learner, request.params.sprint, request.body.answers, request.query.textLang));
    },
  );

  routes.post(
    "/practice/:site/planner/adjust",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Lay my open tasks out again from today",
        description: "Missed ones first, in the order they had; with new hours, days off or a finish date when given. With `preview`, nothing changes.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject({
          preview: z.boolean(),
          dailyMinutes: z.number().int().min(15).max(720).optional(),
          weekendMinutes: z.number().int().min(15).max(720).nullable().optional(),
          offDays: z.array(z.number().int().min(0).max(6)).max(6).optional(),
          deadline: isoDay.optional(),
        }),
        response: { 200: changeView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply)) || !(await within(heavy, who.learner.id, reply))) return;
      const { preview, ...change } = request.body;
      return reply.send(await planner.adjust(who.site, who.learner, change, preview));
    },
  );

  routes.post(
    "/practice/:site/planner/break",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Take a break from my plan, from today",
        description: "Every open task waits until after it. Its length and number are the site's rules. With `preview`, nothing changes.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject({ days: z.number().int().min(1).max(60), preview: z.boolean() }),
        response: { 200: changeView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply)) || !(await within(heavy, who.learner.id, reply))) return;
      return reply.send(await planner.takeBreak(who.site, who.learner, request.body.days, request.body.preview));
    },
  );

  routes.delete(
    "/practice/:site/planner/break",
    { schema: { tags: LANE_PRACTICE, summary: "End my break and go on from today", security: LANE_LEARNER, params: laneSite, response: { 200: changeView, ...refusals } } },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await open(who.site.orgId, reply))) return;
      return reply.send(await planner.endBreak(who.site, who.learner));
    },
  );

  // --- the task bar -------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/planner/task",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The task of my plan a problem or a lesson is",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: reading.extend({ kind: z.enum(["problem", "lesson"]), slug: z.string().min(1).max(160) }),
        response: { 200: z.object({ bar: z.object({ current: taskView, tasks: z.array(taskView).readonly(), running: z.string().nullable(), dayMinutes: z.number() }).nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "taskBar", reply))) return;
      return reply.send({ bar: await planner.taskBar(who.site, who.learner, request.query.kind, request.query.slug, request.query.textLang) });
    },
  );

  routes.post(
    "/practice/:site/planner/timer",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The clock of a task: start, still going, pause",
        description: "One clock at a time: starting one ends any other; a pause ends its own task's only. A clock not heard from for three minutes ends where it was last heard.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject({ task: z.string().min(1).max(80), action: z.enum(["start", "beat", "pause"]) }),
        response: { 200: S.okResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guards.signedIn(request, reply);
      if (who === null || !(await guards.feature(who.site.orgId, "taskBar", reply))) return;
      await planner.timer(who.site, who.learner, request.body.task, request.body.action);
      return reply.send({ ok: true });
    },
  );

  // --- staff --------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/planner",
    { schema: { tags: LANE_ADMIN, summary: "The planner's questions, goals, subjects and rules, with their version", security: LANE_STAFF, response: { 200: settingsView, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await planner.settings(actor.orgId));
    },
  );

  routes.get(
    "/practice-admin/planner/sources",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Each saved subject's content as the site has it: its sections, and what each level comes to",
        security: LANE_STAFF,
        response: {
          200: z.object({
            subjects: z.array(z.object({ subject: z.string(), found: z.boolean(), sections: z.array(z.string()).readonly(), levels: z.array(z.object({ id: z.string(), tasks: z.number(), minutes: z.number() })).readonly() })).readonly(),
          }),
          ...refusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const site = await base.practice.siteFor(actor.orgId);
      return reply.send({ subjects: site === null ? [] : await planner.sources(site) });
    },
  );

  routes.put(
    "/practice-admin/planner",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Set the planner's questions, goals, subjects and rules",
        description: "Learners see it at once, so it takes `content:publish`. The whole setting, with the `version` it was read at: 409 `stale` when someone saved since. Plans already made do not change.",
        security: LANE_STAFF,
        body: z.object({ config: z.unknown(), version: z.number().int().min(0) }),
        response: { 200: settingsView, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      try {
        const { view, changed } = await planner.saveSettings(actor.orgId, request.body.config, request.body.version, actor.name);
        await base.service.recordAudit(actor, "learn.planner_saved", "learn_planner", { version: view.version, changed });
        return reply.send(view);
      } catch (error) {
        if (error instanceof LearnSettingsChanged) return reply.code(409).send({ error: "stale", message: error.message });
        throw error;
      }
    },
  );
}
