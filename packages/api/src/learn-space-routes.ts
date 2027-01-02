import type { FastifyReply } from "fastify";
import { z } from "zod";
import { BADGE_ARTS, BADGE_TONES, COMPANY_WINDOWS, PROFILE_COVERS, PROFILE_LIMITS, PROFILE_SECTION_IDS, SMART_LIMIT, SMART_ORDERS, SMART_STATUS } from "@parikshaa/core";
import { RecipesChanged, SpaceSettingsChanged } from "@parikshaa/store";
import { addressKey } from "./address-key.js";
import type { LearnSpace } from "./learn-space.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

/**
 * My Space, profile, companies and experiences (TP4): the learner's routes under `/practice/:site`, staff's under `/practice-admin`. Lane D's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. Writing, voting for and flagging a write-up, and
 * staff's reading of them, stay prep-community-routes.ts's.
 */

/** A learner's saves here: lists, profile, draft (saved as they type, every few seconds). */
export const SPACE_WRITES = { perSecond: 0.5, burst: 40 } as const;
/** Open profiles read from one address. */
export const PROFILE_READS = { perSecond: 0.5, burst: 40 } as const;

const difficulty = z.enum(["easy", "medium", "hard"]);
const window = z.enum(COMPANY_WINDOWS);
const byWindow = z.partialRecord(window, z.number());
const verdict = z.enum(["offer", "reject", "waiting"]);
const idParam = z.string().min(1).max(80);
const month = z.string().regex(/^\d{4}-(0[1-9]|1[0-2])$/);

const rule = z.object({
  status: z.enum(SMART_STATUS).describe("tried: submitted to and not solved. saved: in one of the learner's own lists."),
  levels: z.array(difficulty).max(3).readonly().describe("Empty: every level."),
  topics: z.array(z.string().min(1).max(60)).max(10).readonly().describe("Problem tags; empty: every topic."),
  company: z.string().max(80).nullable().describe("A company's slug: only what it was reported asking within `window`."),
  window,
  daysAgo: z.number().int().min(0).max(365).describe("Solved, or last tried, at least this many days ago; 0: whenever."),
  order: z.enum(SMART_ORDERS),
  limit: z.number().int().min(SMART_LIMIT.min).max(SMART_LIMIT.max),
});
const listCard = z.object({ id: z.string(), name: z.string(), note: z.string(), smart: z.boolean().describe("It fills itself, by a rule."), problems: z.number(), quizzes: z.number().describe("Quiz questions saved in it; not among `problems`."), solved: z.number(), at: z.string().nullable().describe("Last changed; null for an empty Bookmarks.") });
const problemRow = z.object({ slug: z.string(), title: z.string(), difficulty, tags: z.array(z.string()).readonly(), status: z.enum(["new", "tried", "solved"]), lastAt: z.string().nullable() });
const locked = z.number().describe("How many more a rule naming a company would hold with company access.");
const listName = z.string().trim().min(1).max(60);
const listNote = z.string().max(200).default("");
const listRef = z.object({ id: z.string(), name: z.string() });

const experienceCard = z.object({
  id: z.string(),
  company: z.object({ slug: z.string(), name: z.string() }),
  role: z.string(),
  interviewed: z.string().describe("YYYY-MM."),
  verdict,
  rounds: z.array(z.string()).readonly().describe("Each round's kind, in order."),
  excerpt: z.string(),
  author: z.string().describe('The learner\'s name, or "Anonymous", as they chose.'),
  votes: z.number(),
  mine: z.boolean(),
  at: z.string(),
});
const counts = z.object({ experiences: z.number().nullable(), companies: z.number().nullable() }).describe("Null below the site's floor (learn-config socialProofFloor).");

const link = z.object({ label: z.string().max(PROFILE_LIMITS.label), url: z.string().max(PROFILE_LIMITS.url) });
const sectionId = z.enum(PROFILE_SECTION_IDS);
const L = PROFILE_LIMITS;
const profileBody = z.object({
  headline: z.string().max(L.headline),
  about: z.string().max(L.about),
  cover: z.enum(PROFILE_COVERS),
  skills: z.array(z.string().max(L.skill)).max(L.skills).readonly(),
  projects: z.array(z.object({ title: z.string().max(L.name), what: z.string().max(L.what), link: z.string().max(L.url).describe("https, or empty."), tech: z.array(z.string().max(L.skill)).max(L.tech).readonly() })).max(L.projects).readonly(),
  work: z.array(z.object({ place: z.string().max(L.name), role: z.string().max(L.name), from: month, to: month.nullable().describe("Null: still there."), what: z.string().max(L.what) })).max(L.work).readonly(),
  education: z.array(z.object({ place: z.string().max(L.name), course: z.string().max(L.name), from: month, to: month.nullable() })).max(L.education).readonly(),
  coding: z.array(link).max(L.links).readonly(),
  social: z.array(link).max(L.links).readonly(),
  other: z.array(link).max(L.links).readonly(),
  listed: z.boolean().default(false).describe("A search engine may list the open page."),
  keptBack: z.array(sectionId).max(PROFILE_SECTION_IDS.length).readonly().describe("Sections kept from others when the profile is open."),
});
const day = z.object({ day: z.string(), problems: z.number(), quizzes: z.number(), lessons: z.number(), contests: z.number() });
const totals = z.object({ contributions: z.number(), activeDays: z.number(), bestRun: z.number().describe("The longest streak, as the flame counts it: a day off does not break it."), currentRun: z.number().describe("The streak now."), contests: z.number() });
const share = z.object({ solved: z.number(), of: z.number() });
const levels = z.object({ easy: share, medium: share, hard: share });
const topics = z.array(z.object({ tag: z.string(), solved: z.number(), of: z.number() })).readonly();
const badges = z.array(z.object({ id: z.string(), title: z.string(), line: z.string(), art: z.enum(BADGE_ARTS), tone: z.enum(BADGE_TONES) })).readonly().describe("Badges earned (Achievements), newest first. To others, none that only an anonymous write-up earned.");
const openState = z.object({ allowed: z.boolean(), on: z.boolean().describe("Others can open it, unless staff hid it."), under18: z.boolean().describe("They told a contest they are under 18: it stays closed."), username: z.string().nullable(), views: z.number(), closedByStaff: z.string().nullable().describe("Staff's reason, when they hid it."), noticeOld: z.boolean(), page: z.string().nullable().describe("The profile's own page, `/u/<username>`, where the site has them (feature `profilePage`); it opens while `on`."), changesFrom: z.string().nullable().describe("The username was changed: it may change again from then. Null: now."), was: z.string().nullable().describe("The username they had before someone else's became the only one (0125), until they choose another.") });

const settings = z.object({
  profile: z.object({ intro: z.string().max(200), sections: z.array(z.object({ id: sectionId, on: z.boolean() })).max(PROFILE_SECTION_IDS.length).readonly() }),
  lists: z.object({ intro: z.string().max(200) }),
  posts: z.object({ intro: z.string().max(200) }),
  companies: z.object({ title: z.string().max(80), intro: z.string().max(200), windows: z.array(window).min(1).max(4).readonly(), first: window }),
  experiences: z.object({
    title: z.string().max(80),
    intro: z.string().max(300),
    card: z.boolean(),
    cardCount: z.number().int().min(0).max(6),
    rounds: z.array(z.string().min(1).max(40)).min(1).max(12).readonly(),
    guide: z.array(z.string().min(1).max(200)).max(8).readonly(),
  }),
});
const recipe = z.object({ id: z.string(), title: z.string(), what: z.string(), rule, shown: z.boolean() });
const staffView = z.object({ config: settings, version: z.number(), updatedBy: z.string().nullable(), updatedAt: z.string().nullable(), recipes: z.array(recipe).readonly(), recipesMark: z.string().describe("Send it back with a save of the smart lists.") });

export function registerLearnSpaceRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnSpace): void {
  const { staff, base } = deps;
  const guard = laneGuards(deps);
  const writes = new RateLimiter(SPACE_WRITES, base.now);
  const reads = new RateLimiter(PROFILE_READS, base.now);
  const slow = async (limiter: RateLimiter, key: string, reply: FastifyReply): Promise<boolean> => {
    const taken = limiter.take(key);
    if (taken.ok) return false;
    await reply.code(429).header("retry-after", taken.retryAfterSeconds).send({ error: "too_many_requests", message: "Slow down a little and try again in a moment" });
    return true;
  };
  const listParams = laneSite.extend({ list: idParam });

  // --- lists ---------------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/space/lists",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "My lists, ordinary and smart, with how much of each is solved",
        security: LANE_LEARNER,
        params: laneSite,
        response: { 200: z.object({ intro: z.string(), lists: z.array(listCard).readonly(), recipes: z.array(recipe.omit({ shown: true })).readonly().nullable().describe("What a smart list may start from; null while smart lists are off.") }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply))) return;
      return reply.send(await lane.lists(who.site, who.learner));
    },
  );

  routes.post(
    "/practice/:site/space/lists",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Make a list, empty or smart",
        description: "Problems go in through `PUT /practice/{site}/lists/{list}/{problem}`. With a rule it is a smart list, while the site has them on.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.object({ name: listName, note: listNote, rule: rule.nullable().default(null) }),
        response: { 201: listRef, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply))) return;
      if (request.body.rule !== null && !(await guard.feature(who.site.orgId, "smartLists", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.code(201).send(await lane.createList(who.site, who.learner, request.body));
    },
  );

  routes.post(
    "/practice/:site/space/lists/preview",
    { schema: { tags: LANE_PRACTICE, summary: "What a smart list would hold now", security: LANE_LEARNER, params: laneSite, body: z.object({ rule }), response: { 200: z.object({ total: z.number(), problems: z.array(problemRow).readonly().describe("The first five."), locked }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply)) || !(await guard.feature(who.site.orgId, "smartLists", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.send(await lane.preview(who.site, who.learner, request.body.rule));
    },
  );

  routes.get(
    "/practice/:site/space/lists/:list",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "One list's problems; a smart one's as they are now",
        security: LANE_LEARNER,
        params: listParams,
        response: { 200: z.object({ id: z.string(), name: z.string(), note: z.string(), fixed: z.boolean().describe("Bookmarks: it keeps its name and stays."), rule: rule.nullable(), problems: z.array(problemRow).readonly(), quizzes: z.array(problemRow).readonly().describe("Quiz questions saved in it."), locked }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply))) return;
      const found = await lane.list(who.site, who.learner, request.params.list);
      if (found.rule !== null && !(await guard.feature(who.site.orgId, "smartLists", reply))) return;
      return reply.send(found);
    },
  );

  routes.put(
    "/practice/:site/space/lists/:list",
    { schema: { tags: LANE_PRACTICE, summary: "Rename a list, change its line or a smart one's rule", security: LANE_LEARNER, params: listParams, body: z.object({ name: listName, note: listNote, rule: rule.optional() }), response: { 200: listRef, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.send(await lane.changeList(who.site, who.learner, request.params.list, request.body));
    },
  );

  routes.delete(
    "/practice/:site/space/lists/:list",
    { schema: { tags: LANE_PRACTICE, summary: "Delete a list, and what was saved in it", security: LANE_LEARNER, params: listParams, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "lists", reply))) return;
      await lane.deleteList(who.site, who.learner, request.params.list);
      return reply.code(204).send(null);
    },
  );

  // --- companies -----------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/space/companies",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Companies, with how many problems each was reported asking in 30, 60 and 90 days",
        security: LANE_OPEN,
        params: laneSite,
        response: {
          200: z.object({
            title: z.string(),
            intro: z.string(),
            windows: z.array(window).readonly(),
            first: window,
            companies: z.array(z.object({ slug: z.string(), name: z.string(), region: z.enum(["global", "india"]), logo: z.string().nullable(), target: z.boolean(), experiences: z.number(), problems: byWindow })).readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "companies", reply))) return;
      return reply.send(await lane.companies(site, await guard.visitor(site, request)));
    },
  );

  routes.get(
    "/practice/:site/space/companies/:company",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "What a company was reported asking, in a window of days",
        description: "Counted from reports: staff's, and each published write-up's. Where the site sells company access, a learner without it sees the five most asked and how many more there are.",
        security: LANE_OPEN,
        params: laneSite.extend({ company: idParam }),
        querystring: z.object({ window: window.optional().describe("Left out, or not offered: the one the site opens on.") }),
        response: {
          200: z.object({
            slug: z.string(),
            name: z.string(),
            about: z.string(),
            region: z.enum(["global", "india"]),
            logo: z.string().nullable(),
            target: z.boolean(),
            window,
            windows: z.array(window).readonly(),
            counts: byWindow,
            solved: z.number(),
            problems: z.array(problemRow.extend({ times: z.number(), lastAsked: z.string() })).readonly(),
            locked: z.number(),
            levels: z.object({ easy: z.number(), medium: z.number(), hard: z.number() }),
            topics: z.array(z.object({ tag: z.string(), problems: z.number() })).readonly(),
            experiences: z.object({ total: z.number(), items: z.array(experienceCard).readonly() }),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "companies", reply))) return;
      return reply.send(await lane.company(site, await guard.visitor(site, request), request.params.company, request.query.window));
    },
  );

  routes.post(
    "/practice/:site/space/companies/:company/list",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Save what a company's page shows in a window as a list of its name",
        description: "The most asked hundred at most, and only what this learner may see there. Problems already in the list stay; asking again adds what is new.",
        security: LANE_LEARNER,
        params: laneSite.extend({ company: idParam }),
        body: z.object({ window: window.optional() }),
        response: { 200: listRef.extend({ added: z.number(), problems: z.number().describe("How many of the page's problems the list holds.") }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "companies", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.send(await lane.saveCompany(who.site, who.learner, request.params.company, request.body.window));
    },
  );

  // --- experiences ---------------------------------------------------------------------------------------

  routes.get(
    "/practice/:site/space/experiences",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Published interview write-ups, a page at a time",
        security: LANE_OPEN,
        params: laneSite,
        querystring: z.object({
          company: z.string().max(80).optional(),
          verdict: verdict.optional(),
          round: z.string().max(40).optional(),
          q: z.string().trim().max(80).optional().describe("In the role or the company's name."),
          sort: z.enum(["recent", "helpful"]).default("recent"),
          page: z.coerce.number().int().min(0).max(1000).default(0),
          size: z.coerce.number().int().min(1).max(30).default(12),
        }),
        response: {
          200: z.object({
            title: z.string(),
            intro: z.string(),
            rounds: z.array(z.string()).readonly().describe("The kinds of round the form offers."),
            guide: z.array(z.string()).readonly(),
            companies: z.array(z.object({ slug: z.string(), name: z.string(), n: z.number() })).readonly(),
            counts,
            total: z.number(),
            items: z.array(experienceCard).readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "experiences", reply))) return;
      const { page, size, ...filter } = request.query;
      return reply.send(await lane.experiences(site, await guard.visitor(site, request), { ...filter, limit: size, offset: page * size }));
    },
  );

  routes.get(
    "/practice/:site/space/experiences/card",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The home page's card of interview write-ups",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: z.object({ card: z.boolean(), title: z.string(), counts, latest: z.array(z.object({ id: z.string(), company: z.object({ slug: z.string(), name: z.string() }), role: z.string(), verdict, rounds: z.number() })).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "experiences", reply))) return;
      return reply.send(await lane.experiencesCard(site));
    },
  );

  const draftView = z.object({ body: z.record(z.string(), z.unknown()).nullable(), updatedAt: z.string().nullable() });
  routes.get(
    "/practice/:site/space/experiences/draft",
    { schema: { tags: LANE_PRACTICE, summary: "The write-up I have begun", security: LANE_LEARNER, params: laneSite, response: { 200: draftView, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "experiences", reply))) return;
      const draft = await lane.store.draft(who.site.orgId, who.learner.id);
      return reply.send({ body: (draft?.body ?? null) as Record<string, unknown> | null, updatedAt: draft?.updatedAt ?? null });
    },
  );
  routes.put(
    "/practice/:site/space/experiences/draft",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Keep my begun write-up, or throw it away",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.object({
          body: z
            .object({
              company: z.string().max(80),
              role: z.string().max(120),
              interviewed: z.string().max(7),
              verdict,
              rounds: z.array(z.object({ kind: z.string().max(40), asked: z.string().max(4000), problemSlugs: z.array(z.string().max(80)).max(10) })).max(10),
              tips: z.string().max(10_000),
              anonymous: z.boolean(),
            })
            .nullable()
            .describe("Null throws it away."),
        }),
        response: { 200: z.object({ updatedAt: z.string().nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "experiences", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.send({ updatedAt: await lane.store.saveDraft(who.site.orgId, who.learner.id, request.body.body) });
    },
  );

  routes.get(
    "/practice/:site/space/experiences/:id",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "One interview write-up, round by round",
        description: "A published one, or my own in any state.",
        security: LANE_OPEN,
        params: laneSite.extend({ id: idParam }),
        response: {
          200: experienceCard.omit({ excerpt: true }).extend({
            status: z.enum(["pending", "published", "rejected", "held"]),
            tips: z.string(),
            voted: z.boolean(),
            flagged: z.boolean(),
            parts: z.array(z.object({ kind: z.string(), asked: z.string(), problems: z.array(z.object({ slug: z.string(), title: z.string(), difficulty })).readonly() })).readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "experiences", reply))) return;
      return reply.send(await lane.experience(site, await guard.visitor(site, request), request.params.id));
    },
  );

  // --- my posts ------------------------------------------------------------------------------------------

  const kind = z.enum(["experience", "solution", "comment", "story"]);
  routes.get(
    "/practice/:site/space/posts",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "What I wrote for others, and where each stands",
        security: LANE_LEARNER,
        params: laneSite,
        querystring: z.object({ kind: kind.optional(), page: z.coerce.number().int().min(0).max(1000).default(0), size: z.coerce.number().int().min(1).max(50).default(20) }),
        response: {
          200: z.object({
            intro: z.string(),
            counts: z.object({ experience: z.number(), solution: z.number(), comment: z.number(), story: z.number() }),
            posts: z
              .array(z.object({ kind, id: z.string(), title: z.string(), text: z.string(), status: z.string().describe("published, pending, rejected, held or hidden."), at: z.string(), problem: z.string().nullable(), lesson: z.string().nullable(), anonymous: z.boolean(), news: z.boolean().describe("A comment whose thread has replies by others I have not read.") }))
              .readonly(),
          }),
          ...laneRefusals,
        },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "posts", reply))) return;
      return reply.send(await lane.posts(who.site, who.learner, request.query.kind ?? null, request.query.page, request.query.size));
    },
  );
  const ownPost = laneSite.extend({ id: idParam });
  routes.delete(
    "/practice/:site/space/posts/experience/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Delete a write-up of mine that is not published", security: LANE_LEARNER, params: ownPost, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "posts", reply))) return;
      await lane.deleteExperience(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );
  routes.post(
    "/practice/:site/space/posts/experience/:id/unname",
    { schema: { tags: LANE_PRACTICE, summary: "Take my name off a write-up of mine", security: LANE_LEARNER, params: ownPost, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "posts", reply))) return;
      await lane.unnameExperience(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  // --- the profile ---------------------------------------------------------------------------------------

  const record = z.object({ today: z.string().describe("India's date, the last day of the year shown."), days: z.array(day).readonly(), years: z.array(z.number()).readonly().describe("The years with anything in them, newest first."), topics, badges });
  const oneYear = z.object({ year: z.coerce.number().int().min(2020).max(2100) });
  const yearDays = z.object({ year: z.number(), days: z.array(day).readonly() });
  routes.get(
    "/practice/:site/space/profile",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "My profile, as only I see it",
        security: LANE_LEARNER,
        params: laneSite,
        response: { 200: record.extend({ name: z.string(), joinedAt: z.string(), intro: z.string(), sections: z.array(sectionId).readonly(), body: profileBody, totals, levels, open: openState }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "profile", reply))) return;
      return reply.send(await lane.profile(who.site, who.learner));
    },
  );
  routes.get(
    "/practice/:site/space/profile/activity",
    { schema: { tags: LANE_PRACTICE, summary: "What I did on each day of a year", security: LANE_LEARNER, params: laneSite, querystring: oneYear, response: { 200: yearDays, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "profile", reply))) return;
      return reply.send(await lane.activityOf(who.site, who.learner.id, request.query.year));
    },
  );
  routes.put(
    "/practice/:site/space/profile",
    { schema: { tags: LANE_PRACTICE, summary: "Save what I say about myself", description: "A link that is not https is left out.", security: LANE_LEARNER, params: laneSite, body: profileBody, response: { 200: profileBody, ...laneRefusals } } },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null || !(await guard.screen(who.site.orgId, "profile", reply))) return;
      if (await slow(writes, who.learner.id, reply)) return;
      return reply.send(await lane.saveProfile(who.site, who.learner, request.body));
    },
  );
  routes.put(
    "/practice/:site/space/profile/open",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Open my profile to anyone with its address, or close it",
        description: "Opening needs the learner's word that they are 18 or older, and the site's switch. Closing always works.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.discriminatedUnion("on", [z.object({ on: z.literal(true), username: z.string().min(1).max(40), adult: z.literal(true), notice: z.number().int().min(1).max(100).optional().describe("The version of the words the learner read; left out, the first.") }), z.object({ on: z.literal(false) })]),
        response: { 200: openState, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await guard.signedIn(request, reply);
      if (who === null) return;
      // Closing is never refused: not by a switch, not by a limit.
      if (request.body.on && (!(await guard.screen(who.site.orgId, "profile", reply)) || !(await guard.feature(who.site.orgId, "publicProfile", reply)) || (await slow(writes, who.learner.id, reply)))) return;
      return reply.send(await lane.setOpen(who.site, who.learner, request.body));
    },
  );
  routes.get(
    "/practice/:site/space/profiles/:username",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "A profile its owner opened",
        description: "Never the email. Not found unless its owner opened it; only the sections they show are in the answer. Search engines are asked not to list it.",
        security: LANE_OPEN,
        params: laneSite.extend({ username: z.string().min(1).max(40) }),
        response: { 200: record.extend({ username: z.string(), name: z.string(), joinedAt: z.string(), sections: z.array(sectionId).readonly(), body: profileBody, totals: totals.nullable(), levels: levels.nullable() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "profile", reply)) || !(await guard.feature(site.orgId, "publicProfile", reply))) return;
      if (await slow(reads, `${site.orgId}:${addressKey(request.ip)}`, reply)) return;
      const learner = await guard.visitor(site, request);
      return reply.header("x-robots-tag", "noindex").header("cache-control", "no-store").send(await lane.publicProfile(site, request.params.username, { learner, ip: request.ip }));
    },
  );

  routes.get(
    "/practice/:site/space/profiles/:username/activity",
    { schema: { tags: LANE_PRACTICE, summary: "A year of an open profile, day by day", description: "Not found unless its owner opened it and shows the year.", security: LANE_OPEN, params: laneSite.extend({ username: z.string().min(1).max(40) }), querystring: oneYear, response: { 200: yearDays, ...laneRefusals } } },
    async (request, reply) => {
      const site = await guard.site(request);
      if (!(await guard.screen(site.orgId, "profile", reply)) || !(await guard.feature(site.orgId, "publicProfile", reply))) return;
      if (await slow(reads, `${site.orgId}:${addressKey(request.ip)}`, reply)) return;
      return reply.header("x-robots-tag", "noindex").header("cache-control", "no-store").send(await lane.publicActivity(site, request.params.username, request.query.year));
    },
  );

  // --- staff ---------------------------------------------------------------------------------------------

  routes.get(
    "/practice-admin/space",
    { schema: { tags: LANE_ADMIN, summary: "What the profile, lists, companies and experiences screens show and say", security: LANE_STAFF, response: { 200: staffView, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      return reply.send(await lane.staffSettings(actor.orgId));
    },
  );
  routes.put(
    "/practice-admin/space",
    { schema: { tags: LANE_ADMIN, summary: "Change what those screens show and say", security: LANE_STAFF, body: z.object({ config: settings, version: z.number().int().min(0).describe("The version read; 0 for none saved yet.") }), response: { 200: staffView, ...laneRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      try {
        const view = await lane.saveSettings(actor.orgId, request.body.config, request.body.version, actor.id);
        await base.service.recordAudit(actor, "learn.space_settings_saved", actor.orgId, { version: view.version });
        return reply.send(view);
      } catch (error) {
        if (error instanceof SpaceSettingsChanged) return reply.code(409).send({ error: "stale", message: "Someone else saved these settings since you read them; read them again" });
        throw error;
      }
    },
  );
  routes.put(
    "/practice-admin/space/recipes",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Save the smart lists learners may start from, all of them in order",
        description: "What is left out is deleted. Lists learners already made keep their own rule.",
        security: LANE_STAFF,
        body: z.object({ recipesMark: z.string().max(64).describe("As read with the lists being changed: 409 `stale` when someone saved since."), recipes: z.array(z.object({ id: z.string().min(1).max(64).optional(), title: z.string().trim().min(1).max(60), what: z.string().max(200), rule, shown: z.boolean() })).max(20) }),
        response: { 200: z.object({ recipes: z.array(recipe).readonly(), recipesMark: z.string() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "org:manage");
      if (actor === null) return;
      try {
        const saved = await lane.saveRecipes(actor.orgId, request.body.recipes, request.body.recipesMark);
        await base.service.recordAudit(actor, "learn.space_recipes_saved", actor.orgId, { recipes: saved.recipes.length });
        return reply.send(saved);
      } catch (error) {
        if (error instanceof RecipesChanged) return reply.code(409).send({ error: "stale", message: "Someone else saved the smart lists since you read them; read them again" });
        throw error;
      }
    },
  );
  routes.get(
    "/practice-admin/space/profiles",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Profiles learners opened, and those staff hid",
        security: LANE_STAFF,
        response: { 200: z.object({ profiles: z.array(z.object({ learnerId: z.string(), username: z.string(), name: z.string(), openedAt: z.string().nullable(), views: z.number(), hiddenAt: z.string().nullable(), hiddenReason: z.string() })).readonly() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "community:moderate");
      if (actor === null) return;
      return reply.send({ profiles: await lane.store.openProfiles(actor.orgId, 200) });
    },
  );
  routes.post(
    "/practice-admin/space/profiles/:id/hide",
    {
      schema: {
        tags: LANE_ADMIN,
        summary: "Hide a profile from others, or show it again",
        security: LANE_STAFF,
        params: z.object({ id: idParam }),
        body: z.object({ hidden: z.boolean(), reason: z.string().trim().max(300).default("").describe("Shown to the learner.") }),
        response: { 200: S.okResponse, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "community:moderate");
      if (actor === null) return;
      const { hidden, reason } = request.body;
      if (!(await lane.store.hideProfile(actor.orgId, request.params.id, hidden ? { by: actor.id, reason } : null, new Date(base.now())))) return reply.code(404).send({ error: "not_found", message: "No such profile" });
      await base.service.recordAudit(actor, hidden ? "learn.profile_hidden" : "learn.profile_shown", request.params.id, {});
      return reply.send({ ok: true });
    },
  );
}
