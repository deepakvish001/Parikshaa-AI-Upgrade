import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { IDE_LANGUAGES, SET_KINDS, TEXT_LANGUAGES, TOOLS_LIMITS, type OrgId } from "@parikshaa/core";
import { ToolsChanged, ToolsInUse, ToolsTaken } from "@parikshaa/store";
import { mediaListSchema, textLang } from "./content-view.js";
import { ToolsRefused, type LearnAptitude } from "./learn-aptitude.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { cheatSection, importKit, topicText } from "./learn-tools-kit.js";
import { storable } from "./learn-tools-text.js";
import * as S from "./schemas.js";
import { KEYS_UPLOAD_INSTEAD, type Actor, type Permission } from "./staff-auth.js";

/**
 * Aptitude sets and mocks, module and topic quizzes (TP7): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane G's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches.
 *
 * Learners: the aptitude screen's switch opens topics, sets and mocks; the `moduleQuizzes` feature opens quizzes.
 * Staff: Learn content's permissions, as the catalog's (`content:read`, `edit` for what learners do not see,
 * `publish` for what they do, `delete`).
 */

const L = TOOLS_LIMITS;
const lang = z.enum(TEXT_LANGUAGES);
const kind = z.enum(SET_KINDS).describe("set, mock: a topic's; module_quiz, topic_quiz: after a lesson.");
const reading = z.object({ textLang: textLang.optional() });
const id = z.string().min(1).max(64);
const refusals = { ...laneRefusals, 402: S.errorResponse, 413: S.errorResponse } as const;

/* ---- learner shapes (@parikshaa/core learn-practice-tools.ts) ---- */

const setCard = z.object({
  id: z.string(),
  kind,
  number: z.number().nullable(),
  title: z.string(),
  questions: z.number(),
  minutes: z.number().nullable().describe("Null: no time limit."),
  standing: z.object({ open: z.boolean().describe("One is under way."), taken: z.number(), best: z.number().nullable().describe("Percent. Null: none yet, or it waits for a contest running now that asks one of the questions.") }).nullable().describe("Signed out: null."),
});
const topicCard = z.object({
  slug: z.string(), section: z.string(), title: z.string(), summary: z.string(), textLanguage: lang, theory: z.boolean(), cheat: z.boolean(),
  sets: z.array(setCard).readonly(), done: z.boolean().describe("Every practice set handed in at least once."),
});
const hubView = z.object({ title: z.string(), subtitle: z.string(), sections: z.array(z.object({ id: z.string(), title: z.string() })).readonly(), topics: z.array(topicCard).readonly() });
const topicView = topicCard.extend({ text: z.object({ theory: z.string(), cheat: z.array(cheatSection).readonly() }), videoUrl: z.string().nullable(), textLanguages: z.array(lang).readonly() });
const introView = setCard.extend({
  summary: z.string(), instructions: z.array(z.string()).readonly(), maxScore: z.number(), negative: z.boolean().describe("A wrong answer takes marks away."), passPercent: z.number().nullable(), textLanguage: lang,
  topic: z.object({ slug: z.string(), title: z.string() }).nullable(),
  attempts: z.array(z.object({ id: z.string(), score: z.number().nullable().describe("Null while a contest with one of its questions runs."), maxScore: z.number(), submittedAt: z.string() })).readonly().describe("The learner's last ten."),
});
const attemptView = z.object({
  id: z.string(),
  set: setCard.extend({ passPercent: z.number().nullable() }),
  state: z.enum(["open", "done"]),
  startedAt: z.string(),
  endsAt: z.string().nullable(),
  now: z.string().describe("The server's clock, to count down from."),
  submittedAt: z.string().nullable(),
  answers: z.record(z.string(), z.string()).describe("By the question's place in the paper, from 0."),
  flags: z.array(z.number()).readonly(),
  questions: z.array(z.object({ title: z.string(), question: S.candidateQuestion, media: mediaListSchema, marks: z.number(), negative: z.number(), textLanguage: lang, textLanguages: z.array(lang).readonly() }).nullable()).readonly().describe("Null: taken off the site since; it counts for nobody."),
  result: z
    .object({
      held: z.boolean().describe("A contest with one of the questions runs now: the score, percent, passed, right and wrong are null until it ends."),
      score: z.number().nullable(), maxScore: z.number(), percent: z.number().nullable(), passed: z.boolean().nullable(), right: z.number().nullable(), wrong: z.number().nullable(), skipped: z.number(), seconds: z.number(),
      items: z.array(z.object({ outcome: z.enum(["right", "partly", "wrong", "skipped", "void", "held"]).describe("held: answered; how it went waits for that contest."), awarded: z.number().nullable(), key: z.string().nullable(), solution: z.string().nullable(), closed: z.boolean().describe("Its key and solution wait for a contest running now.") })).readonly(),
    })
    .nullable()
    .describe("Once handed in."),
});
const answers = z.record(z.string().regex(/^\d{1,2}$/), storable(z.string().max(120))).describe("By the question's place in the paper, from 0; an empty one clears it.");

/* ---- staff shapes ---- */

const settingsShape = z.object({
  aptitude: z.object({
    title: z.string().trim().min(1).max(L.title),
    subtitle: z.string().trim().max(L.summary),
    sections: z.array(z.object({ id: z.string().min(1).max(41), title: z.string().trim().min(1).max(L.title), on: z.boolean() })).min(1).max(L.sections).readonly(),
    instructions: z.array(z.string().trim().min(1).max(L.instruction)).min(1).max(L.instructions).readonly(),
  }),
  ide: z.object({ languages: z.array(z.enum(IDE_LANGUAGES)).min(1).readonly(), starters: z.partialRecord(z.enum(IDE_LANGUAGES), z.string().max(L.starter)) }),
  coreCs: z.object({ hub: z.string().regex(/^[a-z0-9][a-z0-9-]{0,40}$/).describe("The catalog hub the Core CS screen shows."), practiceTitle: z.string().trim().min(1).max(L.title) }),
});
const staffTopic = z.object({
  id: z.string(), slug: z.string(), section: z.string(), position: z.number(), textLanguage: lang, videoUrl: z.string(), published: z.boolean(), version: z.number(), updatedBy: z.string(), updatedAt: z.string(),
  texts: z.array(z.object({ lang, title: z.string(), summary: z.string(), theory: z.boolean(), cheat: z.number() })).readonly(),
});
const words = z.partialRecord(lang, topicText);
const staffTopicFull = staffTopic.extend({ words });
const staffSet = z.object({
  id: z.string(), kind, topicId: z.string().nullable(), number: z.number().nullable(), afterLesson: z.string().nullable(), textLanguage: lang, title: z.string(), summary: z.string(),
  translations: z.partialRecord(lang, z.object({ title: z.string().optional(), summary: z.string().optional() })), minutes: z.number().nullable(), passPercent: z.number().nullable(), shuffle: z.boolean(),
  instructions: z.array(z.string()).readonly().nullable(), published: z.boolean(), version: z.number(), updatedBy: z.string(), updatedAt: z.string(), questions: z.number(), maxScore: z.number(), negative: z.boolean(),
});
const pick = z.object({ id: z.string(), slug: z.string(), title: z.string(), difficulty: z.enum(["easy", "medium", "hard"]), tags: z.array(z.string()).readonly(), published: z.boolean(), kind: z.string() });
const staffSetFull = z.object({ set: staffSet, items: z.array(z.object({ problemId: z.string(), marks: z.number(), negative: z.number(), question: pick.nullable() })).readonly() });

const topicBody = z.object({
  slug: z.string().regex(/^[a-z0-9][a-z0-9-]{0,60}$/, "lower case letters, digits and dashes"),
  section: z.string().min(1).max(41),
  textLanguage: lang,
  videoUrl: z.union([z.literal(""), z.url({ protocol: /^https$/ }).max(500)]),
  published: z.boolean(),
  words,
});
const setBody = z.object({
  kind,
  topicId: id.nullable(),
  number: z.number().int().min(1).max(12).nullable(),
  afterLesson: z.string().min(1).max(120).nullable(),
  textLanguage: lang,
  title: z.string().trim().min(1).max(L.title),
  summary: z.string().trim().max(L.summary),
  translations: z.partialRecord(lang, z.object({ title: z.string().trim().min(1).max(L.title).optional(), summary: z.string().trim().max(L.summary).optional() })),
  minutes: z.number().int().min(1).max(L.minutes).nullable(),
  passPercent: z.number().int().min(1).max(100).nullable(),
  shuffle: z.boolean(),
  instructions: z.array(z.string().trim().min(1).max(L.instruction)).min(1).max(L.instructions).nullable(),
  published: z.boolean(),
  items: z.array(z.object({ problemId: id, marks: z.number().int().min(1).max(L.marks), negative: z.number().min(0).max(L.marks).multipleOf(0.01) })).max(L.questions),
});
const version = z.number().int().min(1).describe("The version it was read at: 409 `stale` when someone saved since.");

export function registerLearnAptitudeRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnAptitude): void {
  const guard = laneGuards(deps);
  const { service } = deps.base;

  /** The lane's refusals as answers; anything else is the server's own handler's. */
  const answering = async (reply: FastifyReply, fn: () => Promise<unknown>): Promise<void> => {
    try {
      await fn();
    } catch (error) {
      if (error instanceof ToolsChanged) await reply.code(409).send({ error: "stale", message: "Someone else saved this since you opened it" });
      else if (error instanceof ToolsTaken) await reply.code(409).send({ error: "taken", message: error.message });
      else if (error instanceof ToolsInUse) await reply.code(409).send({ error: "in_use", message: error.message });
      else if (error instanceof ToolsRefused) await reply.code(403).send(error.refusal);
      else throw error;
    }
  };
  /** An attempt's routes are open while either of its kinds' switches is: which one it is, the lane checks at the start. */
  const anyOpen = async (orgId: OrgId, reply: FastifyReply) => ((await lane.kindOn(orgId, "module_quiz")) ? true : guard.screen(orgId, "aptitude", reply));

  routes.get(
    "/practice/:site/aptitude",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Aptitude's sections and topics, with each topic's sets and mocks", description: "Open. Signed in, with where the learner stands. 403 `off` while the aptitude screen is off.",
        security: LANE_OPEN, params: laneSite, querystring: reading, response: { 200: hubView, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "aptitude", reply))) return;
      return reply.send(await lane.hub(site, await guard.visitor(site, request), request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/aptitude/topics/:topic",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "A topic: its theory, cheat sheet and sets", description: "Open. In the reading language where the topic has it.",
        security: LANE_OPEN, params: laneSite.extend({ topic: z.string().min(1).max(61) }), querystring: reading, response: { 200: topicView, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "aptitude", reply))) return;
      return reply.send(await lane.topic(site, await guard.visitor(site, request), request.params.topic, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/core-cs",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "What the Core CS screen shows", description: "Open: the catalog hub it reads (GET catalog/hubs/:hub), and the core CS topics with published questions. 403 `off` while the screen is off.",
        security: LANE_OPEN, params: laneSite,
        response: { 200: z.object({ hub: z.string(), practiceTitle: z.string(), topics: z.array(z.object({ section: z.string(), topic: z.string(), questions: z.number() })).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "core-cs", reply))) return;
      return reply.send(await lane.coreCs(site.orgId));
    },
  );

  routes.get(
    "/practice/:site/sets/:set",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "A set, a mock or a quiz before it is started", description: "Open: how many questions, how long, what to know first; signed in, the learner's last results. Never its questions.",
        security: LANE_OPEN, params: laneSite.extend({ set: id }), querystring: reading, response: { 200: introView, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await anyOpen(site.orgId, reply))) return;
      return reply.send(await lane.set(site, await guard.visitor(site, request), request.params.set, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/lessons/:lesson/quizzes",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "The quizzes that follow a lesson", description: "Open; none for most lessons. 403 `off` while module quizzes are off.",
        security: LANE_OPEN, params: laneSite.extend({ lesson: z.string().min(1).max(120) }), querystring: reading, response: { 200: z.object({ quizzes: z.array(setCard).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.feature(site.orgId, "moduleQuizzes", reply))) return;
      return reply.send({ quizzes: await lane.lessonQuizzes(site, await guard.visitor(site, request), request.params.lesson, request.query.textLang) });
    },
  );

  routes.post(
    "/practice/:site/sets/:set/attempts",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Start a set, or go on with the one under way",
        description: "The clock starts here, on the server, and does not stop. One attempt at a time: asked again, or from two tabs at once, it answers the same one. 403 `in_live_contest` while a contest has one of its questions; 402 for a quiz whose lesson needs Plus.",
        security: LANE_LEARNER, params: laneSite.extend({ set: id }), querystring: reading, response: { 200: attemptView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await anyOpen(who.site.orgId, reply))) return;
      return reply.send(await lane.start(who.site, who.learner, request.params.set, request.query.textLang));
    },
  );

  routes.get(
    "/practice/:site/set-attempts/:attempt",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "The learner's own attempt: its questions and answers, or its result with solutions", description: "Past its end it is handed in as it stood, and this is the result. No key and no solution before that.",
        security: LANE_LEARNER, params: laneSite.extend({ attempt: id }), querystring: reading, response: { 200: attemptView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await anyOpen(who.site.orgId, reply))) return;
      return reply.send(await lane.attempt(who.site, who.learner, request.params.attempt, request.query.textLang));
    },
  );

  routes.put(
    "/practice/:site/set-attempts/:attempt/answers",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Keep answers of an attempt under way", description: "Only what changed; the rest stays. 409 `over` once it is handed in or its time is up.",
        security: LANE_LEARNER, params: laneSite.extend({ attempt: id }), body: z.object({ answers, flags: z.array(z.number().int().min(0).max(59)).max(60).optional().describe("The questions marked to look at again, all of them.") }),
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await anyOpen(who.site.orgId, reply))) return;
      const kept = await lane.save(who.site, who.learner, request.params.attempt, request.body.answers, request.body.flags === undefined ? null : [...new Set(request.body.flags)]);
      return kept ? reply.code(204).send(null) : reply.code(409).send({ error: "over", message: "This attempt is over: its time is up, or it was handed in" });
    },
  );

  routes.post(
    "/practice/:site/set-attempts/:attempt/submit",
    {
      schema: {
        tags: LANE_PRACTICE, summary: "Hand in an attempt", description: "With the last answers, if any (kept only in time). Handed in already: the same result again.",
        security: LANE_LEARNER, params: laneSite.extend({ attempt: id }), querystring: reading, body: z.object({ answers }), response: { 200: attemptView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await anyOpen(who.site.orgId, reply))) return;
      return reply.send(await lane.submit(who.site, who.learner, request.params.attempt, request.body.answers, request.query.textLang));
    },
  );

  /* ---------------- the console ---------------- */

  /** A person with this permission; keys upload content instead. */
  const person = async (request: FastifyRequest, reply: FastifyReply, permission: Permission): Promise<Actor | null> => {
    const actor = await deps.staff(request, reply, permission);
    if (actor === null) return null;
    if (actor.kind === "user") return actor;
    await reply.code(403).send(KEYS_UPLOAD_INSTEAD);
    return null;
  };

  routes.get(
    "/practice-admin/practice-tools",
    {
      schema: {
        tags: LANE_ADMIN, summary: "Aptitude's topics, every set and quiz, and the screens' settings", description: "`content:read`. Without theory, cheat sheets and questions: one topic or set at a time has those.", security: LANE_STAFF,
        response: { 200: z.object({ settings: settingsShape, settingsVersion: z.number().describe("0: never saved, the defaults."), topics: z.array(staffTopic).readonly(), sets: z.array(staffSet).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await lane.overview(actor.orgId));
    },
  );

  routes.put(
    "/practice-admin/practice-tools/settings",
    {
      schema: {
        tags: LANE_ADMIN, summary: "Change what aptitude, the IDE and core CS say and offer", description: "`content:publish`: learners see it at once. With the `version` read (0 for none yet): 409 `stale`. Audit logged.", security: LANE_STAFF,
        body: z.object({ settings: settingsShape, version: z.number().int().min(0) }), response: { 200: z.object({ settings: settingsShape, settingsVersion: z.number() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:publish");
      if (actor === null) return;
      return answering(reply, async () => {
        const saved = await lane.saveSettings(actor, request.body.settings, request.body.version);
        await service.recordAudit(actor, "learn.tools_settings_saved", actor.orgId, { version: saved.settingsVersion });
        return reply.send(saved);
      });
    },
  );

  const topicParams = z.object({ topic: id });
  routes.get(
    "/practice-admin/aptitude-topics/:topic",
    { schema: { tags: LANE_ADMIN, summary: "An aptitude topic with its words", security: LANE_STAFF, params: topicParams, response: { 200: staffTopicFull, ...refusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await lane.staffTopic(actor.orgId, request.params.topic));
    },
  );
  routes.post(
    "/practice-admin/aptitude-topics",
    {
      schema: { tags: LANE_ADMIN, summary: "Write an aptitude topic", description: "`content:edit`; `content:publish` to show it to learners at once. 422 names what is wrong (maths left open, a table row of the wrong length); 409 `taken`. Audit logged.", security: LANE_STAFF, body: topicBody, response: { 201: staffTopicFull, ...refusals } },
      bodyLimit: 1024 * 1024,
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      return answering(reply, async () => {
        const made = await lane.saveTopic(actor, null, request.body, 0);
        await service.recordAudit(actor, "learn.aptitude_topic_created", made.id, { slug: made.slug, published: made.published });
        return reply.code(201).send(made);
      });
    },
  );
  routes.put(
    "/practice-admin/aptitude-topics/:topic",
    {
      schema: { tags: LANE_ADMIN, summary: "Change an aptitude topic", description: "`content:edit` while learners do not see it, `content:publish` otherwise. The whole topic, with the `version` it was read at. Audit logged.", security: LANE_STAFF, params: topicParams, body: topicBody.extend({ version }), response: { 200: staffTopicFull, ...refusals } },
      bodyLimit: 1024 * 1024,
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      return answering(reply, async () => {
        const saved = await lane.saveTopic(actor, request.params.topic, draft, at);
        await service.recordAudit(actor, "learn.aptitude_topic_saved", saved.id, { slug: saved.slug, published: saved.published, version: saved.version });
        return reply.send(saved);
      });
    },
  );
  routes.put(
    "/practice-admin/aptitude-topics-order",
    {
      schema: { tags: LANE_ADMIN, summary: "Put the aptitude topics in order", description: "Every topic's id, in the new order: 409 `stale` when they are not the topics there are now. `content:publish` once one is shown. Audit logged.", security: LANE_STAFF, body: z.object({ ids: z.array(id).max(L.topics) }), response: { 204: z.null(), ...refusals } },
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      return answering(reply, async () => {
        await lane.orderTopics(actor, request.body.ids);
        await service.recordAudit(actor, "learn.aptitude_topics_ordered", actor.orgId, { topics: request.body.ids.length });
        return reply.code(204).send(null);
      });
    },
  );
  routes.delete(
    "/practice-admin/aptitude-topics/:topic",
    { schema: { tags: LANE_ADMIN, summary: "Delete an aptitude topic", description: "`content:delete`. 409 `in_use` while it has sets. Audit logged.", security: LANE_STAFF, params: topicParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await person(request, reply, "content:delete");
      if (actor === null) return;
      return answering(reply, async () => {
        await lane.removeTopic(actor.orgId, request.params.topic);
        await service.recordAudit(actor, "learn.aptitude_topic_deleted", request.params.topic);
        return reply.code(204).send(null);
      });
    },
  );

  const setParams = z.object({ set: id });
  routes.get(
    "/practice-admin/sets/:set",
    { schema: { tags: LANE_ADMIN, summary: "A set, a mock or a quiz with its questions", security: LANE_STAFF, params: setParams, response: { 200: staffSetFull, ...refusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send(await lane.staffSet(actor.orgId, request.params.set));
    },
  );
  routes.post(
    "/practice-admin/sets",
    { schema: { tags: LANE_ADMIN, summary: "Make a set, a mock or a quiz", description: "`content:edit`; `content:publish` to show it at once. Its questions are the site's own choice and number problems, shown to learners elsewhere or not. 409 `taken`: that topic has one with this number, or that lesson has a quiz of this kind. Audit logged.", security: LANE_STAFF, body: setBody, response: { 201: staffSetFull, ...refusals } } },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      return answering(reply, async () => {
        const made = await lane.saveSet(actor, null, request.body, 0);
        await service.recordAudit(actor, "learn.set_created", made.set.id, { kind: made.set.kind, questions: made.set.questions, published: made.set.published });
        return reply.code(201).send(made);
      });
    },
  );
  routes.put(
    "/practice-admin/sets/:set",
    { schema: { tags: LANE_ADMIN, summary: "Change a set, a mock or a quiz", description: "`content:edit` while learners do not see it, `content:publish` otherwise. An attempt under way keeps the paper it was dealt. Audit logged.", security: LANE_STAFF, params: setParams, body: setBody.extend({ version }), response: { 200: staffSetFull, ...refusals } } },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      return answering(reply, async () => {
        const saved = await lane.saveSet(actor, request.params.set, draft, at);
        await service.recordAudit(actor, "learn.set_saved", saved.set.id, { kind: saved.set.kind, questions: saved.set.questions, published: saved.set.published, version: saved.set.version });
        return reply.send(saved);
      });
    },
  );
  routes.delete(
    "/practice-admin/sets/:set",
    { schema: { tags: LANE_ADMIN, summary: "Delete a set, a mock or a quiz", description: "`content:delete`. 409 `in_use` once a learner has taken it: hide it instead. Audit logged.", security: LANE_STAFF, params: setParams, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const actor = await person(request, reply, "content:delete");
      if (actor === null) return;
      return answering(reply, async () => {
        await lane.removeSet(actor.orgId, request.params.set);
        await service.recordAudit(actor, "learn.set_deleted", request.params.set);
        return reply.code(204).send(null);
      });
    },
  );

  const search = z.object({ q: z.string().trim().min(2).max(80) });
  routes.get(
    "/practice-admin/set-questions",
    { schema: { tags: LANE_ADMIN, summary: "Choice and number questions to put in a set", description: "`content:read`. By title, address or tag; the first 50.", security: LANE_STAFF, querystring: search, response: { 200: z.object({ questions: z.array(pick).readonly() }), ...refusals } } },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ questions: await lane.store.questions(actor.orgId, { q: request.query.q }) });
    },
  );
  routes.get(
    "/practice-admin/quiz-lessons",
    {
      schema: {
        tags: LANE_ADMIN, summary: "Lessons a quiz can follow", description: "`content:read`. By title, address, or the module a lesson ends; the first 50.", security: LANE_STAFF, querystring: search,
        response: { 200: z.object({ lessons: z.array(z.object({ slug: z.string(), title: z.string(), modules: z.array(z.string()).readonly().describe("The modules it is the last lesson of.") })).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "content:read");
      if (actor === null) return;
      return reply.send({ lessons: await lane.store.lessons(actor.orgId, request.query.q) });
    },
  );

  routes.post(
    "/practice-admin/practice-tools/import",
    {
      schema: {
        tags: LANE_ADMIN, summary: "Bring in a file of topics, cheat sheets, sets, mocks and quizzes",
        description: "`content:edit` (docs/content/practice-tools/practice-tools.schema.json). With `dryRun`, only says what is wrong and what it would do. What is new comes in hidden; changing what learners see needs `content:publish`. Its questions must be on the site already. Audit logged.",
        security: LANE_STAFF, body: z.object({ kit: z.unknown(), dryRun: z.boolean() }),
        response: { 200: z.object({ problems: z.array(z.string()).readonly(), makes: z.array(z.string()).readonly(), changes: z.array(z.string()).readonly(), written: z.boolean() }), ...refusals },
      },
      bodyLimit: 4 * 1024 * 1024,
    },
    async (request, reply) => {
      const actor = await person(request, reply, "content:edit");
      if (actor === null) return;
      return answering(reply, async () => {
        const report = await importKit(lane, actor, request.body.kit, request.body.dryRun);
        if (report.written) await service.recordAudit(actor, "learn.tools_imported", actor.orgId, { made: report.makes.length, changed: report.changes.length });
        return reply.send(report);
      });
    },
  );
}
