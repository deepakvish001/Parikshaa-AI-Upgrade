import type { FastifyReply } from "fastify";
import { z } from "zod";
import { PREFERENCE_EDITOR_COLOURS, PREFERENCE_EDITOR_FONTS, PREFERENCE_FONT_SIZES, PREFERENCE_TAB_SIZES, SIGN_IN_METHODS, SIGN_IN_RETENTION_DAYS } from "@parikshaa/core";
import type { LearnAccount } from "./learn-account.js";
import { LANE_LEARNER, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

/**
 * The account area (TP5): the learner's routes under `/practice/:site`. Lane E's own file; `laneGuards`
 * (learn-lane-base.ts) has the site, the learner and the switches. Each is behind the `account` screen, but for reading
 * the preferences' own route, which is too: a device follows them only while the area is open.
 */
const numberOf = <const T extends readonly number[]>(values: T) => z.union(values.map((v) => z.literal(v)) as unknown as readonly [z.ZodLiteral<number>, z.ZodLiteral<number>, ...z.ZodLiteral<number>[]]);

const preferences = z.strictObject({
  theme: z.enum(["dark", "light"]).nullable(),
  textLang: z.enum(["en", "hi-Latn"]).nullable(),
  codeLang: z.enum(["cpp", "java"]).nullable(),
  editor: z.strictObject({ fontSize: numberOf(PREFERENCE_FONT_SIZES), tabSize: numberOf(PREFERENCE_TAB_SIZES).nullable(), font: z.enum(PREFERENCE_EDITOR_FONTS), colours: z.enum(PREFERENCE_EDITOR_COLOURS) }),
  hideDifficulty: z.boolean(),
  hideCompanies: z.boolean(),
});
const overview = z.object({ name: z.string(), email: z.string(), emailVerified: z.boolean(), createdAt: z.string(), hasPassword: z.boolean().describe("False for an account made with Google, which has none.") });
const method = z.enum(SIGN_IN_METHODS);
const sessionView = z.object({
  id: z.string(),
  current: z.boolean().describe("The session asking."),
  startedAt: z.string(),
  expiresAt: z.string(),
  device: z.string().nullable().describe('A browser and system family, "Chrome on Windows"; null while the site keeps no sign-in history.'),
  method: method.nullable(),
});
const signInView = z.object({
  id: z.string(),
  current: z.boolean(),
  device: z.string(),
  method,
  at: z.string(),
  end: z.enum(["active", "signed_out", "removed", "password_changed", "new_sign_in", "expired"]),
  sameNetwork: z.boolean().nullable().describe("On the network this request came from; the address itself is never kept."),
});
const sessionId = z.object({ id: z.string().regex(/^[0-9a-f]{32}$/) });

/** Downloads one process puts together at once. */
const EXPORTS_AT_ONCE = 2;
/** A connection still taking its download after this is ended, and its place is free again: twenty megabytes on a slow phone fit. */
const SEND_WITHIN_MS = 15 * 60_000;
const tooMany = (reply: FastifyReply, seconds: number) => reply.header("retry-after", String(seconds)).code(429).send({ error: "too_many", message: "Try again a little later" });

export function registerLearnAccountRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnAccount): void {
  const guard = laneGuards(deps);
  const { bearer, throttle } = deps;
  // A download reads every table: three, then one in twenty minutes; one at a time for a learner and two for this
  // process, since each is held in memory until it is sent.
  const exports = new RateLimiter({ perSecond: 1 / 1200, burst: 3 }, lane.base.now);
  const sending = new Set<string>();
  const saves = new RateLimiter({ perSecond: 1 / 2, burst: 30 }, lane.base.now);
  /** Signed in, with the area on. */
  const open = async (request: Parameters<typeof guard.signedIn>[0], reply: FastifyReply) => {
    const who = await guard.signedIn(request, reply);
    return who !== null && (await guard.screen(who.site.orgId, "account", reply)) ? { ...who, token: bearer(request)! } : null;
  };

  routes.get(
    "/practice/:site/account",
    { schema: { tags: LANE_PRACTICE, summary: "My account", security: LANE_LEARNER, params: laneSite, response: { 200: overview, ...laneRefusals } } },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      return reply.send(await lane.overview(who.learner));
    },
  );

  routes.get(
    "/practice/:site/account/preferences",
    {
      schema: { tags: LANE_PRACTICE, summary: "My preferences, the same on every device", description: "`updatedAt` null: none saved yet.", security: LANE_LEARNER, params: laneSite, response: { 200: z.object({ preferences, updatedAt: z.string().nullable() }), ...laneRefusals } },
    },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      return reply.send(await lane.preferences(who.learner));
    },
  );

  routes.put(
    "/practice/:site/account/preferences",
    { schema: { tags: LANE_PRACTICE, summary: "Save my preferences, whole", security: LANE_LEARNER, params: laneSite, body: preferences, response: { 200: z.object({ preferences, updatedAt: z.string() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      const allowed = saves.take(who.learner.id);
      if (!allowed.ok) return tooMany(reply, allowed.retryAfterSeconds);
      return reply.send(await lane.savePreferences(who.learner, request.body));
    },
  );

  routes.get(
    "/practice/:site/account/sessions",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Where I am signed in",
        description: `The open sessions. With the site's \`loginHistory\` feature on, also each one's device family and \`history\`: the sign-ins of the last ${SIGN_IN_RETENTION_DAYS} days. Never an address or a place.`,
        security: LANE_LEARNER,
        params: laneSite,
        response: { 200: z.object({ sessions: z.array(sessionView).readonly(), history: z.array(signInView).readonly().nullable(), historyDays: z.number() }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      return reply.header("cache-control", "private, no-store").send({ ...(await lane.sessions(who.learner, who.token, request.ip)), historyDays: SIGN_IN_RETENTION_DAYS });
    },
  );

  routes.delete(
    "/practice/:site/account/sessions/:id",
    { schema: { tags: LANE_PRACTICE, summary: "Sign out one of my sessions", security: LANE_LEARNER, params: laneSite.merge(sessionId), response: { 200: S.okResponse, ...laneRefusals } } },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      if (!(await lane.endSession(who.learner, request.params.id))) return reply.code(404).send({ error: "not_found", message: "That session has already ended" });
      return reply.send({ ok: true });
    },
  );

  routes.post(
    "/practice/:site/account/sessions/end-others",
    { schema: { tags: LANE_PRACTICE, summary: "Sign out everywhere but here", security: LANE_LEARNER, params: laneSite, response: { 200: z.object({ ended: z.number() }), ...laneRefusals } } },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      return reply.send({ ended: await lane.endOtherSessions(who.learner, who.token) });
    },
  );

  routes.post(
    "/practice/:site/account/password",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Change my password",
        description: "With the current one. Every other session ends. 409 `no_password` for an account that signs in with Google; 403 `wrong_password`.",
        security: LANE_LEARNER,
        params: laneSite,
        body: z.object({ current: z.string().min(1).max(200), next: z.string().min(1).max(200) }),
        response: { 200: z.object({ ended: z.number().describe("Other sessions signed out.") }), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      const key = `practice-password:${who.learner.id}`;
      if (!throttle.take("any", key)) return tooMany(reply, 900);
      const done = await lane.changePassword(who.learner, who.token, request.body.current, request.body.next);
      switch (done.kind) {
        case "changed":
          throttle.succeeded("any", key);
          return reply.send({ ended: done.ended });
        case "wrong":
          // 403, not 401: the session is good, only the password is not.
          return reply.code(403).send({ error: "wrong_password", message: "That is not your current password" });
        case "weak":
          throttle.giveBack("any", key);
          return reply.code(422).send({ error: "weak_password", message: "A password is at least 12 characters" });
        case "none":
          throttle.giveBack("any", key);
          return reply.code(409).send({ error: "no_password", message: "This account signs in with Google and has no password" });
        case "again":
          throttle.giveBack("any", key);
          return reply.code(409).send({ error: "changed", message: "Your password was changed just now; sign in again" });
      }
    },
  );

  routes.get(
    "/practice/:site/account/export",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Download my data",
        description: "One JSON document; `leftOut` names what is not in it, `newestOnly` the lists cut to their newest rows (submissions: the newest 2,000, up to 20 MB). One at a time; three, then one in twenty minutes.",
        security: LANE_LEARNER,
        params: laneSite,
        response: { 200: z.record(z.string(), z.unknown()), ...laneRefusals },
      },
    },
    async (request, reply) => {
      const who = await open(request, reply);
      if (who === null) return;
      const learner = who.learner.id;
      // `destroyed`: they left while this was looked up, and the end of the connection will not be told again.
      if (reply.raw.destroyed || sending.has(learner) || sending.size >= EXPORTS_AT_ONCE) return tooMany(reply, 30);
      const allowed = exports.take(learner);
      if (!allowed.ok) return tooMany(reply, allowed.retryAfterSeconds);
      sending.add(learner);
      // The place is free once the document is put together and the connection is over, whichever is last: it is in
      // memory until both are.
      const late = setTimeout(() => reply.raw.destroy(), SEND_WITHIN_MS);
      late.unref();
      const closed = new Promise<void>((resolve) => reply.raw.once("close", resolve));
      const made = lane.export(who.site, who.learner);
      void Promise.allSettled([made, closed]).then(() => {
        clearTimeout(late);
        sending.delete(learner);
      });
      const data = await made;
      return reply.header("cache-control", "private, no-store").header("content-disposition", `attachment; filename="my-data-${who.site.slug}.json"`).send(data);
    },
  );
}
