import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { CHAT_NOTICE_VERSION, FRIEND_LIMITS, FRIEND_REPORT_REASONS } from "@parikshaa/core";
import type { LearnFriends } from "./learn-friends.js";
import { LANE_ADMIN, LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, LANE_STAFF, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { RateLimiter } from "./rate-limit.js";
import { LoginThrottle } from "./staff-auth.js";

/** The answers' shapes: core learn-friends.ts, which the web takes them from. */
const code = z.string().regex(/^[a-z0-9]{10}$/);
const state = z.enum(["me", "none", "asked", "asks", "friends", "blocked"]).describe("`asked`: I asked them; `asks`: they asked me.");
const person = z.object({ person: code.describe("The code others ask them by; never an account's id."), name: z.string(), rating: z.number().int() });
const friend = person.extend({
  online: z.boolean(),
  unread: z.number().int(),
  last: z.object({ text: z.string(), mine: z.boolean(), at: z.string() }).nullable(),
  chat: z.boolean().describe("We may write to each other: both agreed, and no moderator stopped either."),
});
const people = z.array(person).readonly();
const page = z.object({ me: person, friends: z.array(friend).readonly(), asks: people, asked: people, blocked: people, chat: z.enum(["off", "agree", "on", "stopped"]) });
const message = z.object({ id: z.string(), mine: z.boolean(), text: z.string(), at: z.string(), read: z.boolean() });
const talk = z.object({ with: friend, messages: z.array(message).readonly(), more: z.boolean() });
const bell = z.object({
  asks: z.number().int(),
  unread: z.number().int(),
  invite: z.object({ id: z.string(), code, from: z.string(), topic: z.string().nullable(), level: z.enum(["easy", "medium", "hard"]), minutes: z.number().int() }).nullable(),
});
const row = person.extend({ rank: z.number().int(), won: z.number().int(), lost: z.number().int(), drawn: z.number().int(), state });
const board = z.object({ rows: z.array(row).readonly(), total: z.number().int(), page: z.number().int(), pages: z.number().int(), me: row.nullable() });
const reason = z.enum(FRIEND_REPORT_REASONS);
const report = z.object({
  id: z.string(),
  reason,
  text: z.string(),
  sentAt: z.string(),
  reportedAt: z.string(),
  against: z.object({ id: z.string(), name: z.string(), stopped: z.boolean() }).nullable(),
  reporter: z.object({ id: z.string(), name: z.string() }).nullable(),
  decision: z.enum(["fine", "stopped"]).nullable(),
  decidedBy: z.string().nullable(),
});

const personAt = laneSite.extend({ person: code });
const battleAt = laneSite.extend({ id: z.string().min(1).max(64) });
const messageAt = laneSite.extend({ id: z.string().min(1).max(64) });

/**
 * Friends in Battles: the learner's routes under `/practice/:site/battles`, and a moderator's under `/practice-admin`.
 * 403 `off` while the site has the screen `battles` off; messages answer 403 `chat_closed` without the feature `battleChat`.
 */
export function registerLearnFriendsRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnFriends): void {
  const guards = laneGuards(deps);
  const { base } = deps;
  /** Asking to be friends: 30 in ten minutes. */
  const asks = new LoginThrottle({ limit: 30, windowMs: 10 * 60_000, now: base.now });
  /** Writing: a quick exchange, and then a message every three seconds. */
  const writes = new RateLimiter({ perSecond: 1 / 3, burst: 20 }, base.now);
  /** Every page of Learn asks the bell, and an open talk asks every two seconds, from a few tabs at once. */
  const reads = new RateLimiter({ perSecond: 3, burst: 40 }, base.now);
  const links = new RateLimiter({ perSecond: 2, burst: 40 }, base.now);
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const slow = (reply: FastifyReply, seconds: number) => reply.code(429).header("retry-after", String(seconds)).send({ error: "too_many_requests", message: "Too many at once. Wait a little and try again" });

  const learnerOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await guards.signedIn(request, reply);
    return who !== null && (await guards.screen(who.site.orgId, "battles", reply)) ? who : null;
  };
  /** The same, held to reading's rate. */
  const reader = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await learnerOf(request, reply);
    if (who === null) return null;
    const allowed = reads.take(`${who.site.orgId}:${who.learner.id}`);
    if (allowed.ok) return who;
    await slow(reply, allowed.retryAfterSeconds);
    return null;
  };
  const visitorOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const allowed = links.take(request.ip);
    if (!allowed.ok) return void (await slow(reply, allowed.retryAfterSeconds)), null;
    const site = await guards.site(request);
    return (await guards.screen(site.orgId, "battles", reply)) ? { site, learner: await guards.visitor(site, request) } : null;
  };

  routes.get(
    "/practice/:site/battles/board",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The battles' leaderboard",
        description: "Everyone who finished a battle against another learner, by battle rating, then battles won. Names are what an opponent reads: a public username, or a name of numbers. `of=friends`: my friends and I. Open to a visitor.",
        security: LANE_OPEN,
        params: laneSite,
        querystring: z.object({ of: z.enum(["all", "friends"]).default("all"), page: z.coerce.number().int().min(1).max(400).default(1) }),
        response: { 200: board, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await visitorOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.board(who.site, who.learner, request.query.of, request.query.page));
    },
  );

  routes.get(
    "/practice/:site/battles/bell",
    { schema: { tags: LANE_PRACTICE, summary: "What is new for me from friends", description: "Requests, unread messages, and a friend who waits for me in a battle. Asking says that I am online.", security: LANE_LEARNER, params: laneSite, response: { 200: bell, ...laneRefusals } } },
    async (request, reply) => {
      const who = await reader(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.bell(who.site, who.learner));
    },
  );

  routes.get(
    "/practice/:site/battles/friends",
    { schema: { tags: LANE_PRACTICE, summary: "My friends, the requests that wait, and whom I blocked", security: LANE_LEARNER, params: laneSite, response: { 200: page, ...laneRefusals } } },
    async (request, reply) => {
      const who = await reader(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.page(who.site, who.learner));
    },
  );

  routes.put(
    "/practice/:site/battles/chat",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Say that I am 18 or older, before the first message",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.object({ adult: z.literal(true), noticeVersion: z.number().int().describe(`Now ${CHAT_NOTICE_VERSION}.`) }),
        response: { 204: z.null(), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      await lane.agree(who.site, who.learner, request.body.noticeVersion);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/battles/friends/:person",
    { schema: { tags: LANE_PRACTICE, summary: "Whom a friend's code names", description: "What a friend's link opens on. Open to a visitor.", security: LANE_OPEN, params: personAt, response: { 200: person.extend({ state }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await visitorOf(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.person(who.site, who.learner, request.params.person));
    },
  );

  routes.post(
    "/practice/:site/battles/friends/:person",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Ask somebody to be friends, or say yes to them",
        description: `They are told. Where they had asked me already, we are friends. At most ${FRIEND_LIMITS.friends} friends, and ${FRIEND_LIMITS.asksOut} requests of mine that wait: 409 \`too_many_friends\`.`,
        security: LANE_LEARNER,
        params: personAt,
        response: { 200: z.object({ state }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      if (asks.blocked("friends", who.learner.id)) return slow(reply, 600);
      asks.failed("friends", who.learner.id);
      return mine(reply).send(await lane.ask(who.site, who.learner, request.params.person));
    },
  );

  const act = (method: "DELETE" | "PUT", path: string, summary: string, description: string, run: (who: NonNullable<Awaited<ReturnType<typeof learnerOf>>>, person: string) => Promise<void>) =>
    routes.route({
      method,
      url: `/practice/:site/battles/friends/:person${path}`,
      schema: { tags: LANE_PRACTICE, summary, description, security: LANE_LEARNER, params: personAt, response: { 204: z.null(), ...laneRefusals } },
      handler: async (request, reply) => {
        const who = await learnerOf(request, reply);
        if (who === null) return;
        await run(who, (request.params as { person: string }).person);
        return reply.code(204).send(null);
      },
    });
  act("DELETE", "", "Take a request back, turn one down, or end a friendship", "They are not told.", (who, id) => lane.remove(who.site, who.learner, id));
  act("PUT", "/block", "Block somebody", "Ends the friendship. They can no longer ask, write to or challenge me; they are not told.", (who, id) => lane.block(who.site, who.learner, id, true));
  act("DELETE", "/block", "Unblock somebody", "It does not make us friends again.", (who, id) => lane.block(who.site, who.learner, id, false));

  routes.get(
    "/practice/:site/battles/friends/:person/messages",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "What a friend and I wrote",
        description: `The last ${FRIEND_LIMITS.page}, the newest last; \`before\` a message's id for older ones. Reading the newest marks theirs as read. Kept ${FRIEND_LIMITS.keepDays} days. 409 \`in_battle\` while my battle runs, unless it is against them.`,
        security: LANE_LEARNER,
        params: personAt,
        querystring: z.object({ before: z.string().min(1).max(64).optional() }),
        response: { 200: talk, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await reader(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.talk(who.site, who.learner, request.params.person, request.query.before ?? null));
    },
  );

  routes.post(
    "/practice/:site/battles/friends/:person/messages",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Write to a friend",
        description: `Plain text, at most ${FRIEND_LIMITS.message} characters. The same \`clientKey\` sent twice is one message. 403 \`chat_agree\` until I said I am 18 or older, \`chat_closed\` where they have not or a moderator stopped one of us; 409 \`not_friends\`, \`in_battle\`.`,
        security: LANE_LEARNER,
        params: personAt,
        body: z.object({ text: z.string().min(1).max(4 * FRIEND_LIMITS.message), clientKey: z.string().min(8).max(64) }),
        response: { 201: message, ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const allowed = writes.take(`${who.site.orgId}:${who.learner.id}`);
      if (!allowed.ok) return slow(reply, allowed.retryAfterSeconds);
      return mine(reply).code(201).send(await lane.send(who.site, who.learner, request.params.person, request.body.text, request.body.clientKey));
    },
  );

  routes.post(
    "/practice/:site/battles/messages/:id/report",
    { schema: { tags: LANE_PRACTICE, summary: "Report a message sent to me", description: "Our team reads this message alone. Its writer is not told who reported it.", security: LANE_LEARNER, params: messageAt, body: z.object({ reason }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      await lane.report(who.site, who.learner, request.params.id, request.body.reason);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/practice/:site/battles/:id/opponent",
    { schema: { tags: LANE_PRACTICE, summary: "Who I play, as a person I may ask to be friends", description: "Null against the computer and until somebody is there.", security: LANE_LEARNER, params: battleAt, response: { 200: z.object({ them: person.extend({ state, chat: z.boolean() }).nullable() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await reader(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.opponent(who.site, who.learner, request.params.id));
    },
  );

  routes.get(
    "/practice/:site/battles/:id/offered",
    { schema: { tags: LANE_PRACTICE, summary: "Whom my battle that waits was offered to", security: LANE_LEARNER, params: battleAt, response: { 200: z.object({ to: z.object({ name: z.string(), online: z.boolean(), declined: z.boolean() }).nullable() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await reader(request, reply);
      return who === null ? undefined : mine(reply).send(await lane.offered(who.site, who.learner, request.params.id));
    },
  );

  routes.post(
    "/practice/:site/battles/:id/decline",
    { schema: { tags: LANE_PRACTICE, summary: "Not now, to a friend's challenge", description: "They see it.", security: LANE_LEARNER, params: battleAt, response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      await lane.decline(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  // --- moderators ------------------------------------------------------------------------------------------------------------

  const moderator = (request: FastifyRequest, reply: FastifyReply) => deps.staff(request, reply, "community:moderate");
  routes.get(
    "/practice-admin/friend-reports",
    { schema: { tags: LANE_ADMIN, summary: "Messages learners reported", description: "The reported message alone, with who wrote it and who reported it.", security: LANE_STAFF, querystring: z.object({ open: z.enum(["1", "0"]).default("1") }), response: { 200: z.object({ reports: z.array(report).readonly() }), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      return mine(reply).send({ reports: await lane.reports(actor.orgId, request.query.open === "1") });
    },
  );
  routes.post(
    "/practice-admin/friend-reports/:id/decide",
    { schema: { tags: LANE_ADMIN, summary: "Decide a report", description: "`stopped`: whoever wrote it may not write to friends any more, until allowed again.", security: LANE_STAFF, params: z.object({ id: z.string().min(1).max(64) }), body: z.object({ decision: z.enum(["fine", "stopped"]) }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      const { againstId } = await lane.decide(actor.orgId, request.params.id, request.body.decision, actor.name);
      await base.service.recordAudit(actor, "learn.friend_report_decided", request.params.id, { decision: request.body.decision, learner: againstId });
      return reply.code(204).send(null);
    },
  );
  routes.post(
    "/practice-admin/friend-reports/allow/:learner",
    { schema: { tags: LANE_ADMIN, summary: "Let a learner write to friends again", security: LANE_STAFF, params: z.object({ learner: z.string().min(1).max(64) }), response: { 204: z.null(), ...laneRefusals } } },
    async (request, reply) => {
      const actor = await moderator(request, reply);
      if (actor === null) return;
      await lane.allow(actor.orgId, request.params.learner);
      await base.service.recordAudit(actor, "learn.friend_messages_allowed", request.params.learner, {});
      return reply.code(204).send(null);
    },
  );
}
