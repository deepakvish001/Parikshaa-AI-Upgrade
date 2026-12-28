import { z } from "zod";
import { AI_LAB_STEPS } from "@parikshaa/core";
import { DrillAsk, LabAsk, ReadAsk, type LearnAiWork } from "./learn-ai-work.js";
import { LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import * as S from "./schemas.js";

/** Work with AI's routes under `/practice/:site` (learn-ai-work.ts). The shapes are core ai-work.ts, which the web takes them from. */

const item = z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/);
const step = z.enum(AI_LAB_STEPS as unknown as readonly ["tickets", "plan", "fix", "explain", "result"]);
const drillCard = z.object({ id: z.string(), ask: z.string(), code: z.string(), done: z.boolean() });
const drill = drillCard.extend({
  step: z.enum(["find", "prove", "fix", "done"]),
  args: z.array(z.object({ name: z.string(), value: z.string(), note: z.string() })).readonly(),
  misses: z.number(),
  fine: z.number().nullable().describe("The last line pressed that is not the wrong one."),
  hint: z.string().nullable().describe("After two tries that did not work."),
  line: z.number().nullable().describe("The wrong line, once found."),
  proof: z.object({ input: z.string(), got: z.string(), want: z.string() }).nullable(),
  testCount: z.number(),
  learnt: z.object({ kind: z.string(), keep: z.string() }).nullable(),
});
const said = z.discriminatedUnion("kind", [
  z.object({ kind: z.literal("input"), message: z.string() }),
  z.object({ kind: z.literal("same"), output: z.string() }),
  z.object({ kind: z.literal("wrong"), input: z.string(), got: z.string(), want: z.string() }),
  z.object({ kind: z.literal("error"), message: z.string() }),
  z.object({ kind: z.literal("line"), line: z.string() }),
]);
const lessonCard = z.object({ id: z.string(), title: z.string(), minutes: z.number(), done: z.boolean() });
const labCard = z.object({
  id: z.string(),
  title: z.string(),
  line: z.string(),
  stack: z.string(),
  tickets: z.array(z.object({ id: z.string(), title: z.string(), fixed: z.boolean() })).readonly(),
  state: z.enum(["new", "open", "done"]),
});
const home = z.object({
  drills: z.object({ today: z.array(drillCard).readonly(), done: z.number(), of: z.number() }),
  units: z.array(z.object({ title: z.string(), lessons: z.array(lessonCard).readonly() })).readonly(),
  labs: z.array(labCard).readonly(),
  read: z.object({ title: z.string(), lines: z.number(), questions: z.number(), done: z.boolean() }),
  mine: z
    .object({ alone: z.object({ problems: z.number(), stageTests: z.number(), quiz: z.number() }), withAi: z.object({ labs: z.number(), drills: z.number(), lessons: z.number() }) })
    .nullable()
    .describe("Null for a visitor."),
});
const lesson = lessonCard.extend({ unit: z.string(), body: z.string(), then: z.object({ to: z.string(), label: z.string() }) });
const reading = z.object({
  title: z.string(),
  line: z.string(),
  language: z.string(),
  code: z.string(),
  questions: z
    .array(z.object({ kind: z.enum(["pick", "line", "write"]), question: z.string(), options: z.array(z.string()).readonly(), done: z.boolean(), tried: z.array(z.number()).readonly(), answer: z.number().nullable(), why: z.string().nullable() }))
    .readonly(),
  done: z.boolean(),
});
const change = z.object({ file: z.string(), before: z.string(), after: z.string(), answer: z.object({ yes: z.boolean(), why: z.string() }).nullable() });
const lab = labCard.omit({ tickets: true }).extend({
  reach: step.describe("The furthest step open now."),
  tickets: z.array(z.object({ id: z.string(), title: z.string(), from: z.string(), now: z.string(), want: z.string(), cause: z.string(), file: z.string(), request: z.string() })).readonly(),
  plan: z.object({ checks: z.record(z.string(), z.string()), not: z.string(), risk: z.string() }),
  files: z.array(z.object({ name: z.string(), source: z.string(), changed: z.boolean() })).readonly(),
  messages: z
    .array(
      z.discriminatedUnion("who", [
        z.object({ who: z.literal("learner"), text: z.string(), marks: z.object({ file: z.boolean(), ticket: z.boolean(), result: z.boolean(), check: z.boolean() }) }),
        z.object({ who: z.literal("helper"), text: z.string(), change: change.nullable() }),
      ]),
    )
    .readonly(),
  results: z.array(z.object({ ticket: z.string(), title: z.string(), ok: z.boolean().nullable(), said: z.string().nullable() })).readonly(),
  stale: z.boolean(),
  questions: z.array(z.object({ ticket: z.string(), question: z.string(), answer: z.string(), good: z.string().nullable(), mark: z.enum(["yes", "partly", "no"]).nullable() })).readonly(),
  seconds: z.number(),
  startedAt: z.string(),
  result: z
    .object({
      finishedAt: z.string(),
      runs: z.number(),
      requests: z.number(),
      clear: z.number(),
      yes: z.number(),
      no: z.number(),
      hasty: z.number(),
      explained: z.object({ yes: z.number(), partly: z.number(), of: z.number() }),
      habit: z.object({ title: z.string(), text: z.string(), lesson: z.string() }),
    })
    .nullable(),
});
const report = z.object({
  days: z.number(),
  rows: z
    .array(
      z.object({
        id: z.enum(["named", "check", "caught", "ran", "drills"]),
        done: z.number(),
        of: z.number(),
        example: z.object({ text: z.string(), good: z.boolean(), where: z.string(), at: z.string() }).nullable(),
      }),
    )
    .readonly(),
});
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

export function registerLearnAiWorkRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnAiWork): void {
  const guard = laneGuards(deps);
  const OPEN = "Open: a visitor reads it as new. 403 `off` while the screen `ai-track` is off.";
  const STEP = "One press at a time: 409 `not_yet` when a step before it is still to be done.";

  routes.get(
    "/practice/:site/ai-work",
    { schema: { tags: LANE_PRACTICE, summary: "Work with AI: today's drills, the lessons, the labs and the learner's own counts", description: OPEN, security: LANE_OPEN, params: laneSite, response: { 200: home, ...refusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.home(site.orgId, await guard.visitor(site, request)));
    },
  );

  const one = laneSite.extend({ id: item });
  routes.get(
    "/practice/:site/ai-work/lessons/:id",
    { schema: { tags: LANE_PRACTICE, summary: "A lesson on working with AI", description: OPEN, security: LANE_OPEN, params: one, response: { 200: lesson, ...refusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.lesson(site.orgId, await guard.visitor(site, request), request.params.id));
    },
  );
  routes.post(
    "/practice/:site/ai-work/lessons/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Mark such a lesson read", security: LANE_LEARNER, params: one, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ai-track", reply))) return;
      await lane.finishLesson(who.site.orgId, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/ai-work/drills/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Code an AI got almost right, and how far the learner is with it", description: OPEN, security: LANE_OPEN, params: one, response: { 200: drill, ...refusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.drill(site.orgId, await guard.visitor(site, request), request.params.id));
    },
  );
  routes.post(
    "/practice/:site/ai-work/drills/:id",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Do the next thing in a drill", description: `${STEP} \`prove\` and \`fix\` run on the judge, at the rate of a lesson's Run (429). \`said\` is what the press came to when the drill did not move on.`,
        security: LANE_LEARNER, params: one, body: DrillAsk, response: { 200: z.object({ drill, said: said.nullable() }), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.drillStep(who.site.orgId, who.learner, request.params.id, request.body));
    },
  );

  routes.get(
    "/practice/:site/ai-work/reading",
    { schema: { tags: LANE_PRACTICE, summary: "Somebody else's code to read, and questions on it", description: OPEN, security: LANE_OPEN, params: laneSite, response: { 200: reading, ...refusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.reading(site.orgId, await guard.visitor(site, request)));
    },
  );
  routes.post(
    "/practice/:site/ai-work/reading",
    { schema: { tags: LANE_PRACTICE, summary: "Answer one of those questions", description: STEP, security: LANE_LEARNER, params: laneSite, body: ReadAsk, response: { 200: reading, ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.readStep(who.site.orgId, who.learner, request.body));
    },
  );

  routes.get(
    "/practice/:site/ai-work/labs/:id",
    { schema: { tags: LANE_PRACTICE, summary: "A ticket lab, and where the learner is in it", description: OPEN, security: LANE_OPEN, params: one, response: { 200: lab, ...refusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.lab(site.orgId, await guard.visitor(site, request), request.params.id));
    },
  );
  routes.post(
    "/practice/:site/ai-work/labs/:id",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Do the next thing in a ticket lab", description: `${STEP} The helper's changes are written in advance: no model is asked. \`run\` runs the lab's tests on the judge, at the rate of a lesson's Run (429).`,
        security: LANE_LEARNER, params: one, body: LabAsk, response: { 200: lab, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.labStep(who.site.orgId, who.learner, request.params.id, request.body));
    },
  );

  routes.get(
    "/practice/:site/ai-work/report",
    { schema: { tags: LANE_PRACTICE, summary: "How the learner worked with AI in the last 30 days", description: "Counts, not a score, and for the learner alone: no staff route reads it.", security: LANE_LEARNER, params: laneSite, response: { 200: report, ...refusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "ai-track", reply))) return;
      return reply.send(await lane.report(who.site.orgId, who.learner));
    },
  );
}
