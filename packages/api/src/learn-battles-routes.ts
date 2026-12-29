import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { BATTLE_MINUTES, BATTLE_WORDS } from "@parikshaa/core";
import { embedsQuery, sendVisual, textLang, VISUAL_DOC_LIMIT, visualDocSchema, wantsEmbeds } from "./content-view.js";
import { LANE_LEARNER, LANE_OPEN, LANE_PRACTICE, laneGuards, laneRefusals, laneSite, type LaneRouteDeps, type LaneRoutes } from "./learn-lane-base.js";
import type { LearnBattles } from "./learn-battles.js";
import type { LearnFriends } from "./learn-friends.js";
import { problemView, runBody, submission, submitBody, verdict } from "./practice-routes.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";
import { LoginThrottle } from "./staff-auth.js";

/** The answers' shapes: core learn-battles.ts, which the web takes them from. */
const kind = z.enum(["quick", "friend", "computer"]).describe("Against a learner found for you, a friend with your link, or the computer.");
const level = z.enum(["easy", "medium", "hard"]);
const pace = z.enum(["relaxed", "steady", "fast"]);
const by = z.enum(["solved", "time", "quit", "away"]);
const outcome = z.enum(["won", "lost", "draw"]);
const side = z.object({
  name: z.string(),
  computer: z.boolean(),
  rating: z.number().int().nullable(),
  change: z.number().int().nullable().describe("What this battle did to the rating; null for one that is not rated, or not over."),
  tries: z.array(z.object({ at: z.number().int().describe("Seconds from the problem opening."), passed: z.number().int() })).readonly(),
  best: z.number().int(),
  checking: z.boolean().describe("A try of theirs is with the judge."),
  awayFor: z.number().int().nullable().describe("Seconds until they count as gone; null while they are there."),
  said: z.object({ words: z.number().int(), at: z.string() }).nullable(),
});
const view = z.object({
  id: z.string(),
  kind,
  state: z.enum(["waiting", "ready", "running", "over", "cancelled"]).describe("`ready`: both are there and the problem opens at `startsAt`."),
  movedTo: z.string().nullable().describe("The battle to go on to: another learner who waited was found."),
  topic: z.string().nullable(),
  level,
  minutes: z.number().int(),
  pace: pace.nullable(),
  code: z.string().nullable().describe("The friend's link's code, for the learner who made it, while it waits."),
  createdAt: z.string(),
  startsAt: z.string().nullable(),
  endsAt: z.string().nullable(),
  now: z.string().describe("The server's clock when it answered: count by it."),
  problem: z.object({ slug: z.string(), title: z.string() }).nullable().describe("From the moment it opens."),
  total: z.number().int().describe("How many tests the problem has."),
  me: side,
  them: side.nullable(),
  submitOpensAt: z.string().nullable(),
  result: z.object({ outcome, by, seconds: z.number().int() }).nullable(),
  swap: z.object({ mine: z.boolean(), theirs: z.boolean(), code: z.object({ language: z.string().nullable(), answer: z.string() }).nullable() }).nullable(),
  rematch: z.object({ code: z.string(), id: z.string(), mine: z.boolean() }).nullable(),
});
const lobby = z.object({
  me: z
    .object({
      name: z.string().describe("What others read."),
      named: z.boolean().describe("It is my public username; else a name of numbers."),
      rating: z.number().int(),
      rated: z.number().int(),
      won: z.number().int(),
      lost: z.number().int(),
      drawn: z.number().int(),
      history: z.array(z.number().int()).readonly(),
    })
    .nullable(),
  topics: z.array(z.object({ name: z.string().nullable(), easy: z.number().int(), medium: z.number().int(), hard: z.number().int() })).readonly().describe("With how many problems each level has. The first is any topic."),
  mine: z.object({ id: z.string(), state: z.enum(["waiting", "ready", "running"]), them: z.string().nullable() }).nullable(),
  waiting: z.array(z.object({ id: z.string(), name: z.string(), rating: z.number().int(), topic: z.string().nullable(), level, minutes: z.number().int() })).readonly(),
  recent: z
    .array(z.object({ id: z.string(), kind, them: z.string(), problem: z.string(), level, outcome, change: z.number().int().nullable(), mine: z.number().int(), theirs: z.number().int(), total: z.number().int(), at: z.string() }))
    .readonly(),
  closed: z.boolean().describe("A proctored contest runs: nobody starts a battle until it is over."),
});
const invite = z.object({
  from: z.string(),
  topic: z.string().nullable(),
  level,
  minutes: z.number().int(),
  state: z.enum(["open", "mine", "gone"]),
  id: z.string().nullable(),
  here: z.boolean().describe("The one who sent it is on the page: it can start."),
});
const startBody = z.object({
  kind,
  topic: z.string().min(1).max(80).nullable().default(null),
  level,
  minutes: z.number().int().refine((n) => BATTLE_MINUTES.includes(n), `one of ${BATTLE_MINUTES.join(", ")}`),
  pace: pace.nullable().default(null).describe("How fast the computer goes; only for `computer`."),
  to: z.string().regex(/^[a-z0-9]{10}$/).nullable().default(null).describe("Only for `friend`: the friend it is offered to, by their code (GET /battles/friends). They are told at once."),
});
const battleSubmission = submission.omit({ inContest: true });

const battleAt = laneSite.extend({ id: z.string().min(1).max(64) });
const codeAt = laneSite.extend({ code: z.string().regex(/^[a-z0-9]{10}$/) });
const reading = z.object({ textLang: textLang.optional() });
const refusals = { ...laneRefusals, 503: S.errorResponse } as const;

/**
 * Battles: the learner's routes under `/practice/:site/battles`. Every one answers 403 `off` while the site has the
 * screen off. A battle is read by its two sides alone; anyone else's is not found.
 */
export function registerLearnBattlesRoutes(routes: LaneRoutes, deps: LaneRouteDeps, lane: LearnBattles, friends: LearnFriends): void {
  const guards = laneGuards(deps);
  const { base } = deps;
  /** Starting, joining and asking again: 40 in ten minutes for one learner. */
  const starts = new LoginThrottle({ limit: 40, windowMs: 10 * 60_000, now: base.now });
  /** Reading my battle: every two seconds, from a few pages at once. */
  const reads = new RateLimiter({ perSecond: 3, burst: 30 }, base.now);
  const links = new RateLimiter({ perSecond: 2, burst: 40 }, base.now);
  const visualDocs = new RateLimiter(VISUAL_DOC_LIMIT);
  const mine = (reply: FastifyReply) => reply.header("cache-control", "private, no-store");
  const slow = (reply: FastifyReply, seconds: number) => reply.code(429).header("retry-after", String(seconds)).send({ error: "too_many_requests", message: "Too many tries. Wait a little and try again" });
  const limited = async (reply: FastifyReply, learnerId: string): Promise<boolean> => {
    if (starts.blocked("battle", learnerId)) return void (await slow(reply, 600)), false;
    starts.failed("battle", learnerId);
    return true;
  };
  /** The site and the learner, with battles on; else the refusal is sent. */
  const learnerOf = async (request: FastifyRequest, reply: FastifyReply) => {
    const who = await guards.signedIn(request, reply);
    return who !== null && (await guards.screen(who.site.orgId, "battles", reply)) ? who : null;
  };

  routes.get(
    "/practice/:site/battles",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Battles: what may be played, who waits, and how I stand",
        description: "Open to a visitor, without `me`, `waiting` and `recent`. 403 `off` while the site has battles off, as every route below.",
        security: LANE_OPEN,
        params: laneSite,
        response: { 200: lobby, ...refusals },
      },
    },
    async (request, reply) => {
      const site = await guards.site(request);
      if (!(await guards.screen(site.orgId, "battles", reply))) return;
      return mine(reply).send(await lane.lobby(site, await guards.visitor(site, request)));
    },
  );

  routes.post(
    "/practice/:site/battles",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Start a battle",
        description:
          "`quick` joins somebody who waits for the same, or waits; `friend` waits for whoever opens its link; `computer` starts at once. One at a time: while mine runs it answers that one (200), else 201; one of mine that waits is called off for the new one. 409 `no_battle_problem` where I have met every problem; 403 `battles_closed` while a proctored contest runs.",
        security: LANE_LEARNER,
        params: laneSite,
        body: startBody,
        response: { 200: view, 201: view, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null || !(await limited(reply, who.learner.id))) return;
      const { to, ...ask } = request.body;
      const started = ask.kind === "friend" && to !== null ? await friends.challenge(who.site, who.learner, to, ask) : await lane.start(who.site, who.learner, ask);
      return mine(reply).code(started.fresh ? 201 : 200).send(started.battle);
    },
  );

  routes.get(
    "/practice/:site/battles/invites/:code",
    { schema: { tags: LANE_PRACTICE, summary: "What a friend's link opens on", description: "Open to a visitor: who asks, and for what.", security: LANE_OPEN, params: codeAt, response: { 200: invite, ...refusals } } },
    async (request, reply) => {
      const allowed = links.take(request.ip);
      if (!allowed.ok) return slow(reply, allowed.retryAfterSeconds);
      const site = await guards.site(request);
      if (!(await guards.screen(site.orgId, "battles", reply))) return;
      return mine(reply).send(await lane.invite(site, await guards.visitor(site, request), request.params.code));
    },
  );

  routes.post(
    "/practice/:site/battles/invites/:code/accept",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Take a friend's challenge: it starts at once",
        description: "409 `friend_away` while the one who sent it is not on the page (ask again), `battle_gone` once it is taken, called off or a day old, `battle_running` while I am in another.",
        security: LANE_LEARNER,
        params: codeAt,
        response: { 200: view, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      // Asked again every few seconds while the friend is away: held to reading's rate.
      const allowed = reads.take(`${who.site.orgId}:${who.learner.id}`);
      if (!allowed.ok) return slow(reply, allowed.retryAfterSeconds);
      return mine(reply).send(await lane.accept(who.site, who.learner, request.params.code));
    },
  );

  routes.get(
    "/practice/:site/battles/:id",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "My battle as it stands",
        description: "Asked every two seconds while it waits or runs: that says I am here (not heard from for 90 seconds, I have lost), looks on for an opponent, and ends it once it has an end.",
        security: LANE_LEARNER,
        params: battleAt,
        response: { 200: view, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const allowed = reads.take(`${who.site.orgId}:${who.learner.id}`);
      if (!allowed.ok) return slow(reply, allowed.retryAfterSeconds);
      return mine(reply).send(await lane.battle(who.site, who.learner, request.params.id));
    },
  );

  const act = (path: string, summary: string, description: string, run: (who: NonNullable<Awaited<ReturnType<typeof learnerOf>>>, id: string) => ReturnType<LearnBattles["battle"]>, counted: boolean) =>
    routes.post(`/practice/:site/battles/:id/${path}`, { schema: { tags: LANE_PRACTICE, summary, description, security: LANE_LEARNER, params: battleAt, response: { 200: view, ...refusals } } }, async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null || (counted && !(await limited(reply, who.learner.id)))) return;
      return mine(reply).send(await run(who, request.params.id));
    });
  act("join", "Join a learner who waits, from the lobby's list", "Whatever the ratings. 409 `battle_gone` when they are not waiting any more.", (who, id) => lane.join(who.site, who.learner, id), true);
  act("quit", "Give up", "The other side wins.", (who, id) => lane.quit(who.site, who.learner, id), false);
  act("swap", "Say that I would swap codes", "After the end. `swap.code` is theirs once both would.", (who, id) => lane.swap(who.site, who.learner, id), false);
  act("rematch", "Play again", "Against the computer another starts. Against a learner a challenge waits for them, which their result page shows; theirs that waits already is taken.", (who, id) => lane.rematch(who.site, who.learner, id), true);

  routes.post(
    "/practice/:site/battles/:id/cancel",
    { schema: { tags: LANE_PRACTICE, summary: "Call off my battle that waits", description: "One that has started is not changed.", security: LANE_LEARNER, params: battleAt, response: { 204: z.null(), ...refusals } } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      await lane.cancel(who.site, who.learner, request.params.id);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/practice/:site/battles/:id/say",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Send one of the few words there are",
        description: `By their place: ${BATTLE_WORDS.join(", ")}.`,
        security: LANE_LEARNER,
        params: battleAt,
        body: z.object({ words: z.number().int().min(0).max(BATTLE_WORDS.length - 1) }),
        response: { 200: view, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.say(who.site, who.learner, request.params.id, request.body.words));
    },
  );

  routes.get(
    "/practice/:site/battles/:id/problem",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "The battle's problem",
        description: "The practice problem's view, from the moment it opens (409 `not_yet` before): with no help while the battle runs, with its editorial once it is over.",
        security: LANE_LEARNER,
        params: battleAt,
        querystring: reading.extend({ embeds: embedsQuery }),
        response: { 200: problemView, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send(await lane.problem(who.site, who.learner, request.params.id, { textLang: request.query.textLang, embeds: wantsEmbeds(request.query.embeds) }));
    },
  );

  routes.get(
    "/practice/:site/battles/:id/visuals/:visual",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Its scene, or a dry run of its editorial: the player's doc",
        description: "The editorial's once the battle is over (403 `editorial_locked` before). `ETag` is the doc's hash. 120 a minute from one address.",
        security: LANE_LEARNER,
        params: battleAt.extend({ visual: z.string().regex(/^[a-z0-9-]{1,40}$/) }),
        response: { 200: visualDocSchema, 304: z.null().describe("Not modified: the copy whose ETag was sent is this one."), ...refusals },
      },
    },
    async (request, reply) => {
      const allowed = visualDocs.take(request.ip);
      if (!allowed.ok) return slow(reply, allowed.retryAfterSeconds);
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return sendVisual(reply, await lane.visual(who.site, who.learner, request.params.id, request.params.visual, request.headers["if-none-match"]));
    },
  );

  routes.get(
    "/practice/:site/battles/:id/submissions",
    { schema: { tags: LANE_PRACTICE, summary: "My tries in this battle, newest first", security: LANE_LEARNER, params: battleAt, response: { 200: z.object({ submissions: z.array(battleSubmission).readonly() }), ...refusals } } },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      return mine(reply).send({ submissions: await lane.submissions(who.site, who.learner, request.params.id) });
    },
  );

  routes.post(
    "/practice/:site/battles/:id/run",
    {
      schema: { tags: LANE_PRACTICE, summary: "Run code on the examples, or on input of my own", description: "As a practice problem's Run, at its rate, while the battle runs: 409 `test_over` after. Nothing is recorded.", security: LANE_LEARNER, params: battleAt, body: runBody.omit({ contest: true }), response: { 200: S.runResponse, ...refusals } },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const { language, source, input } = request.body;
      return reply.send(await lane.run(who.site, who.learner, request.params.id, { language, source }, input));
    },
  );

  routes.post(
    "/practice/:site/battles/:id/submit",
    {
      schema: {
        tags: LANE_PRACTICE,
        summary: "Submit in my battle",
        description:
          "Judged as a practice submission, and counted from when it reached the server. After one that did not pass, the next waits 30 seconds (409 `submit_closed`). What passes is a solved problem like any other: among my submissions, with its coins and streak (`reward`).",
        security: LANE_LEARNER,
        params: battleAt,
        body: submitBody.omit({ contest: true }),
        response: { 200: verdict, ...refusals },
      },
    },
    async (request, reply) => {
      const who = await learnerOf(request, reply);
      if (who === null) return;
      const { answer, language } = request.body;
      return reply.send(await lane.submit(who.site, who.learner, request.params.id, answer, language ?? null));
    },
  );
}
