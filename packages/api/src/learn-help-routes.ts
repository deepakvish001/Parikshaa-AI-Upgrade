import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { HELP_ICONS, HELP_KINDS, HELP_LIMITS, OUTAGE_LEVELS, OUTAGE_LIMITS, REPORT_KINDS, REPORT_LIMITS, REPORT_STATUSES, REPORT_TOPICS } from "@parikshaa/core";
import { HelpChanged, HelpSlugTaken } from "@parikshaa/store";
import { textLang } from "./content-view.js";
import { OUTAGE_CACHE_MS, type LearnHelp } from "./learn-help.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

/**
 * Reports, help and the status notice (TP5): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane E's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. A report is sent while the `reportProblem` feature
 * is on and read under the `reports` screen; help under the `help` screen; the notice while `outageCard` is on. Staff's
 * are the service desk's (`support:manage`).
 */
/** Words to store or look for: no NUL, which Postgres text cannot hold. */
const text = () => z.string().regex(/^[^\u0000]*$/, "A character here cannot be kept");
const id = text().min(1).max(100);
const idParams = z.object({ id });
const slug = text().min(1).max(200);
const words = (max: number) => z.object({ en: text().trim().min(1).max(max), hg: text().max(max) });

const reportView = z.object({
  id: z.string(),
  kind: z.enum(REPORT_KINDS),
  ref: z.object({ id: z.string(), slug: z.string(), title: z.string() }).nullable(),
  topic: z.enum(REPORT_TOPICS),
  body: z.string(),
  status: z.enum(REPORT_STATUSES),
  createdAt: z.string(),
  updatedAt: z.string(),
  unread: z.boolean().describe("A reply or a new status not opened yet."),
});
const messageView = z.object({ id: z.string(), author: z.enum(["learner", "staff"]), body: z.string(), at: z.string() });
const thread = z.object({ report: reportView, messages: z.array(messageView).readonly() });
const messageBody = text().min(1).max(REPORT_LIMITS.body);

const staffReport = reportView.omit({ unread: true }).extend({
  learner: z.object({ id: z.string(), name: z.string(), email: z.string() }),
  device: z.string().nullable(),
  assigned: z.object({ id: z.string(), name: z.string() }).nullable(),
  version: z.number(),
  waiting: z.boolean().describe("The learner wrote last."),
  same: z.number().describe("Other reports still open on the same problem or lesson."),
});
const staffThread = z.object({ report: staffReport, messages: z.array(messageView.extend({ internal: z.boolean(), staffName: z.string().nullable() })).readonly() });

const helpEntry = z.object({ slug: z.string(), title: z.string(), kind: z.enum(HELP_KINDS), category: z.string() });
const helpIndex = z.object({ categories: z.array(z.object({ slug: z.string(), title: z.string(), icon: z.enum(HELP_ICONS), count: z.number() })).readonly(), articles: z.array(helpEntry).readonly() });
const helpPage = z.object({
  slug: z.string(),
  kind: z.enum(HELP_KINDS),
  title: z.string(),
  body: z.string().describe("Markdown."),
  textLanguage: z.enum(["en", "hi-Latn"]),
  textLanguages: z.array(z.enum(["en", "hi-Latn"])).readonly(),
  category: z.object({ slug: z.string(), title: z.string() }),
  updatedAt: z.string(),
  more: z.array(z.object({ slug: z.string(), title: z.string() })).readonly(),
});

const bothWords = z.object({ en: z.string(), hg: z.string() });
const category = z.object({ id: z.string(), slug: z.string(), title: bothWords, icon: z.enum(HELP_ICONS), position: z.number(), version: z.number() });
const brief = z.object({ id: z.string(), slug: z.string(), categoryId: z.string(), kind: z.enum(HELP_KINDS), title: bothWords, keywords: z.string(), position: z.number(), published: z.boolean(), version: z.number(), updatedBy: z.string(), updatedAt: z.string() });
const article = brief.extend({ body: bothWords });
const position = z.number().int().min(0).max(10_000);
const version = z.number().int().min(0).describe("The version it was read at; 0 for a new one.");
const categoryBody = z.strictObject({ slug: text().max(80), title: words(HELP_LIMITS.title), icon: z.enum(HELP_ICONS), position, version });
const articleBody = z.strictObject({
  slug: text().max(80),
  categoryId: id,
  kind: z.enum(HELP_KINDS),
  title: words(HELP_LIMITS.title),
  body: words(HELP_LIMITS.body),
  keywords: text().max(HELP_LIMITS.keywords),
  position,
  published: z.boolean(),
  version,
});

const liveOutage = z.object({ id: z.string(), level: z.enum(OUTAGE_LEVELS), title: z.string(), body: z.string(), startedAt: z.string(), updatedAt: z.string(), fixedAt: z.string().nullable() });
const outage = liveOutage.extend({ version: z.number(), updatedBy: z.string() });
const outageBody = z.strictObject({ level: z.enum(OUTAGE_LEVELS), title: text().trim().min(1).max(OUTAGE_LIMITS.title), body: text().max(OUTAGE_LIMITS.body), fixed: z.boolean(), version });

const PAGE = 30;

export function registerLearnHelpRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnHelp): void {
  const guard = laneGuards(deps);
  const { staff } = deps;
  const reports = new RateLimiter({ perSecond: 1 / 300, burst: 5 }, lane.base.now);
  const replies = new RateLimiter({ perSecond: 1 / 30, burst: 10 }, lane.base.now);
  // By address, which a whole college may share.
  const searches = new RateLimiter({ perSecond: 10, burst: 100 }, lane.base.now);
  const allowed = async (limiter: RateLimiter, key: string, reply: FastifyReply): Promise<boolean> => {
    const took = limiter.take(key);
    if (!took.ok) await reply.header("retry-after", String(took.retryAfterSeconds)).code(429).send({ error: "too_many", message: "That is a lot at once. Try again in a few minutes" });
    return took.ok;
  };
  /** Someone else's save in between, or an address taken: 409. */
  const saving = async <T>(reply: FastifyReply, save: () => Promise<T>): Promise<T | null> => {
    try {
      return await save();
    } catch (error) {
      if (error instanceof HelpChanged) await reply.code(409).send({ error: "stale", message: error.message });
      else if (error instanceof HelpSlugTaken) await reply.code(409).send({ error: "slug_taken", message: error.message });
      else throw error;
      return null;
    }
  };
  const mine = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await guard.signedIn(request, reply);
    return who !== null && (await guard.screen(who.site.orgId, "reports", reply)) ? who : null;
  };

  /* ---------------- a learner's reports ---------------- */

  routes.post(
    "/practice/:site/reports",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Report a problem",
        description: "`key` is made once per form: the same key again is the same report. `device`: send the browser and system family too. Five at once, then one in five minutes; at most 20 waiting.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.strictObject({ key: z.string().regex(/^[\w-]{8,80}$/), kind: z.enum(REPORT_KINDS), slug: slug.optional(), topic: z.enum(REPORT_TOPICS), body: messageBody, device: z.boolean() }),
        response: { 201: z.object({ id: z.string() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.feature(who.site.orgId, "reportProblem", reply)) || !(await allowed(reports, who.learner.id, reply))) return;
      const kept = await lane.report(who.learner, request.body, request.headers["user-agent"]);
      // A retry of the same form costs nothing.
      if (!kept.fresh) reports.refund(who.learner.id);
      return reply.code(201).send({ id: kept.id });
    },
  );

  routes.get(
    "/practice/:site/reports",
    { schema: { tags: LANE_PRACTICE, summary: "My reports, the last changed first", security: LANE_LEARNER, params: laneSite, response: { 200: z.object({ reports: z.array(reportView).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null) return;
      return reply.send({ reports: await lane.myReports(who.learner) });
    },
  );

  routes.get(
    "/practice/:site/reports/:id",
    { schema: { tags: LANE_PRACTICE, summary: "One of my reports, with its messages", security: LANE_LEARNER, params: laneSite.merge(idParams), response: { 200: thread, ...laneRefusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null) return;
      return reply.send(await lane.myReport(who.learner, request.params.id));
    },
  );

  routes.post(
    "/practice/:site/reports/:id/seen",
    { schema: { tags: LANE_PRACTICE, summary: "I have read this report's news", description: "`upTo`: the `updatedAt` it had on the page I read, so an answer that came after it stays new; without it, everything there is now.", security: LANE_LEARNER, params: laneSite.merge(idParams), body: z.strictObject({ upTo: z.iso.datetime().optional() }).nullish(), response: { 200: S.okResponse, ...laneRefusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null) return;
      await lane.seen(who.learner, request.params.id, request.body?.upTo);
      return reply.send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/reports/:id/messages",
    { schema: { tags: LANE_PRACTICE, summary: "Write on my report", description: "One marked fixed or closed opens again.", security: LANE_LEARNER, params: laneSite.merge(idParams), body: z.strictObject({ body: messageBody }), response: { 200: thread, ...laneRefusals } } },
    async (request, reply) => {
      const who = await mine(request, reply);
      if (who === null || !(await allowed(replies, who.learner.id, reply))) return;
      return reply.send(await lane.reply(who.learner, request.params.id, request.body.body));
    },
  );

  /* ---------------- help and the notice: for any visitor ---------------- */

  routes.get(
    "/practice/:site/help",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The help centre: its topics and pages, or what a search finds",
        security: LANE_OPEN,
        params: laneSite,
        querystring: z.object({ q: z.string().max(HELP_LIMITS.search).default(""), textLang: textLang.optional() }),
        response: { 200: helpIndex, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "help", reply))) return;
      if (request.query.q.trim() !== "" && !(await allowed(searches, request.ip, reply))) return;
      return reply.send(await lane.help(site.orgId, request.query.textLang ?? "en", request.query.q));
    },
  );

  routes.get(
    "/practice/:site/help/:slug",
    { schema: { tags: LANE_PRACTICE, summary: "A help page", security: LANE_OPEN, params: laneSite.extend({ slug }), querystring: z.object({ textLang: textLang.optional() }), response: { 200: helpPage, ...laneRefusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "help", reply))) return;
      return reply.send(await lane.helpPage(site.orgId, request.params.slug, request.query.textLang ?? "en"));
    },
  );

  routes.get(
    "/practice/:site/outages",
    {
      schema: { tags: LANE_PRACTICE, summary: "What is not working now", description: "Empty when all is well. One fixed in the last hour is still here, with `fixedAt`.", security: LANE_OPEN, params: laneSite, response: { 200: z.object({ outages: z.array(liveOutage).readonly() }), ...laneRefusals } },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.feature(site.orgId, "outageCard", reply))) return;
      return reply.header("cache-control", `public, max-age=${OUTAGE_CACHE_MS / 1000}`).send({ outages: await lane.outages(site.orgId) });
    },
  );

  /* ---------------- the desk ---------------- */

  routes.get(
    "/practice-admin/reports",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "The queue of learners' reports",
        description: "`support:manage`. What waits comes oldest first, what is done newest first; `next` is the `after` of the next page.",
        security: LANE_STAFF,
        querystring: z.object({
          status: z.enum([...REPORT_STATUSES, "waiting", "done"]).default("waiting"),
          kind: z.enum(REPORT_KINDS).optional(),
          mine: z.enum(["true", "false"]).default("false"),
          ref: text().max(200).optional().describe("Only reports on this problem or lesson (its id)."),
          q: text().max(100).default(""),
          after: text().max(160).optional(),
        }),
        response: { 200: z.object({ counts: z.object({ open: z.number(), in_progress: z.number(), fixed: z.number(), closed: z.number() }), reports: z.array(staffReport).readonly(), next: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { mine: own, ...filter } = request.query;
      return reply.send(await lane.queue(actor, { ...filter, mine: own === "true" }, PAGE));
    },
  );

  routes.get(
    "/practice-admin/reports/:id",
    { schema: { tags: LANE_ADMIN, summary: "A report, with its messages and the desk's notes", security: LANE_STAFF, params: idParams, response: { 200: staffThread, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send(await lane.staffReport(actor.orgId, request.params.id));
    },
  );

  routes.patch(
    "/practice-admin/reports/:id",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Move a report on, or take it",
        description: "`support:manage`. With the `version` it was read at: 409 `stale`. The learner sees a new status. Audit logged.",
        security: LANE_STAFF,
        params: idParams,
        body: z.strictObject({ version: z.number().int().min(1), status: z.enum(REPORT_STATUSES).optional(), assigned: z.literal("me").nullable().optional() }),
        response: { 200: staffThread, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const saved = await saving(reply, () => lane.updateReport(actor, request.params.id, request.body));
      return saved === null ? undefined : reply.send(saved);
    },
  );

  routes.post(
    "/practice-admin/reports/:id/messages",
    {
      schema: { tags: LANE_ADMIN, summary: "Answer a report, or note something on it", description: "`support:manage`. `internal`: a note for the desk, which the learner never sees. Audit logged, without the words.", security: LANE_STAFF, params: idParams, body: z.strictObject({ body: messageBody, internal: z.boolean() }), response: { 200: staffThread, ...laneRefusals } },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send(await lane.staffReply(actor, request.params.id, request.body.body, request.body.internal));
    },
  );

  routes.get(
    "/practice-admin/help",
    { schema: { tags: LANE_ADMIN, summary: "The help centre's topics and pages, drafts too", security: LANE_STAFF, response: { 200: z.object({ categories: z.array(category).readonly(), articles: z.array(brief).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send(await lane.staffHelp(actor.orgId));
    },
  );

  routes.post(
    "/practice-admin/help/starter",
    { schema: { tags: LANE_ADMIN, summary: "Add the starter help pages, as drafts", description: "`support:manage`. An address already used is left as it is. Audit logged.", security: LANE_STAFF, response: { 200: z.object({ added: z.number() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send({ added: await lane.addStarter(actor) });
    },
  );

  routes.post(
    "/practice-admin/help/categories",
    { schema: { tags: LANE_ADMIN, summary: "Add a help topic", security: LANE_STAFF, body: categoryBody, response: { 201: category, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveCategory(actor, null, at, draft));
      return saved === null ? undefined : reply.code(201).send(saved);
    },
  );
  routes.put(
    "/practice-admin/help/categories/:id",
    { schema: { tags: LANE_ADMIN, summary: "Change a help topic", security: LANE_STAFF, params: idParams, body: categoryBody, response: { 200: category, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveCategory(actor, request.params.id, at, draft));
      return saved === null ? undefined : reply.send(saved);
    },
  );
  routes.delete(
    "/practice-admin/help/categories/:id",
    { schema: { tags: LANE_ADMIN, summary: "Delete a help topic with no pages in it", security: LANE_STAFF, params: idParams, response: { 200: S.okResponse, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      await lane.deleteCategory(actor, request.params.id);
      return reply.send({ ok: true });
    },
  );

  routes.get(
    "/practice-admin/help/articles/:id",
    { schema: { tags: LANE_ADMIN, summary: "A help page to change", security: LANE_STAFF, params: idParams, response: { 200: article, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send(await lane.staffArticle(actor.orgId, request.params.id));
    },
  );
  routes.post(
    "/practice-admin/help/articles",
    { schema: { tags: LANE_ADMIN, summary: "Write a help page", description: "`support:manage`. English, and Hinglish beside it when there is some. Audit logged.", security: LANE_STAFF, body: articleBody, response: { 201: article, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveArticle(actor, null, at, draft));
      return saved === null ? undefined : reply.code(201).send(saved);
    },
  );
  routes.put(
    "/practice-admin/help/articles/:id",
    { schema: { tags: LANE_ADMIN, summary: "Change a help page", security: LANE_STAFF, params: idParams, body: articleBody, response: { 200: article, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveArticle(actor, request.params.id, at, draft));
      return saved === null ? undefined : reply.send(saved);
    },
  );
  routes.delete(
    "/practice-admin/help/articles/:id",
    { schema: { tags: LANE_ADMIN, summary: "Delete a help page", security: LANE_STAFF, params: idParams, response: { 200: S.okResponse, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      await lane.deleteArticle(actor, request.params.id);
      return reply.send({ ok: true });
    },
  );

  routes.get(
    "/practice-admin/outages",
    { schema: { tags: LANE_ADMIN, summary: "The status notices, those still on first", security: LANE_STAFF, response: { 200: z.object({ outages: z.array(outage).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      return reply.send({ outages: await lane.staffOutages(actor.orgId) });
    },
  );
  routes.post(
    "/practice-admin/outages",
    { schema: { tags: LANE_ADMIN, summary: "Say that something is not working", description: "`support:manage`. Learners see it within a minute. Audit logged.", security: LANE_STAFF, body: outageBody, response: { 201: outage, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveOutage(actor, null, at, draft));
      return saved === null ? undefined : reply.code(201).send(saved);
    },
  );
  routes.put(
    "/practice-admin/outages/:id",
    { schema: { tags: LANE_ADMIN, summary: "Change a status notice, or mark it fixed", security: LANE_STAFF, params: idParams, body: outageBody, response: { 200: outage, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      const { version: at, ...draft } = request.body;
      const saved = await saving(reply, () => lane.saveOutage(actor, request.params.id, at, draft));
      return saved === null ? undefined : reply.send(saved);
    },
  );
  routes.delete(
    "/practice-admin/outages/:id",
    { schema: { tags: LANE_ADMIN, summary: "Delete a status notice", security: LANE_STAFF, params: idParams, response: { 200: S.okResponse, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "support:manage");
      if (actor === null) return;
      await lane.deleteOutage(actor, request.params.id);
      return reply.send({ ok: true });
    },
  );
}
