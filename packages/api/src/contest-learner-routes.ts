import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { Learner, PracticeSite } from "@parikshaa/store";
import type { AttemptClaims } from "./auth.js";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import type { PracticeService } from "./practice.js";
import { addressKey } from "./contest-access.js";
import { RateLimiter, type RateLimit } from "./rate-limit.js";
import type { ContestService } from "./contest.js";
import * as S from "./schemas.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestLearnerRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** The practice sites whose learners take contests. Absent: no learner routes (the attempt's still are). */
  readonly practice?: PracticeService;
  readonly bearer: (request: FastifyRequest) => string | null;
  readonly candidate: (request: FastifyRequest, reply: FastifyReply) => Promise<AttemptClaims | null>;
}

const PRACTICE = ["Practice"];
const CANDIDATE = ["Candidate"];
const LEARNER = [{ learnerAuth: [] }];
/** Session optional: signed in, the page also says where the learner stands. */
const LEARNER_OPTIONAL = [{ learnerAuth: [] }, {}];
const ATTEMPT = [{ attemptToken: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/**
 * Requests a learner or an attempt may make (docs/learn/CONTEST.md §5.2 "Limit", §5.3). Each counts per learner,
 * attempt or guardian's link; a page anyone may open counts per address only when signed out, with a larger allowance,
 * since a college lab or a mobile network puts hundreds behind one address (an IPv6 /64 counts as one, contest-access.ts).
 */
export const CONTEST_LIMITS = {
  /** The list and the brief, per signed-in learner: 2 a second. */
  browse: { perSecond: 2, burst: 4 },
  /** The list and the brief signed out, per address. */
  browseAddress: { perSecond: 20, burst: 60 },
  /** Registering, withdrawing and entering, per learner: one in 5 s, 5 at once. */
  register: { perSecond: 0.2, burst: 5 },
  enter: { perSecond: 0.2, burst: 5 },
  /** The system check's result, per learner. */
  check: { perSecond: 0.2, burst: 3 },
  /** The system check's upload test, per learner: one a minute. */
  upload: { perSecond: 1 / 60, burst: 1 },
  /** The board, per signed-in learner or per attempt: once a second. */
  board: { perSecond: 1, burst: 2 },
  /** The board signed out, per address. */
  boardAddress: { perSecond: 10, burst: 30 },
  /** Their result, per learner: once a second. */
  result: { perSecond: 1, burst: 2 },
  /** The questions on their own code, per learner: the page asks while they are made. */
  codeRound: { perSecond: 1, burst: 8 },
  /** Where a guardian's consent stands, per learner: the lobby asks while it waits. */
  guardianView: { perSecond: 0.5, burst: 5 },
  /** Asking a guardian and sending the link again: one a minute, 3 at once (at most 5 sends a request). */
  guardianAsk: { perSecond: 1 / 60, burst: 3 },
  /** A guardian's link, opened, agreed to or refused: per link, and per address (5 wrong links lock a request). */
  guardianLink: { perSecond: 0.5, burst: 10 },
  guardianLinkAddress: { perSecond: 1, burst: 20 },
  /** Run: one in 2 s, 10 at once, per attempt (and at most 100 a problem, kept in the database). */
  run: { perSecond: 0.5, burst: 10 },
  /** Submit: one in 5 s, 5 at once, per attempt (and the contest's most a problem, kept in the database). */
  submit: { perSecond: 0.2, burst: 5 },
} as const satisfies Record<string, RateLimit>;

/** The system check's upload: bytes, read and thrown away. */
export const CHECK_UPLOAD_BYTES = 512 * 1024;

/** The contest's service is not wired on this server: the route answers as C0b left it. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this answers once lane C1a is done (docs/learn/CONTEST.md §8.2)." });

const tooMany = (reply: FastifyReply, retryAfterSeconds: number) =>
  reply.code(429).header("retry-after", String(retryAfterSeconds)).send({ error: "rate_limited", message: `Too many requests; try again in ${retryAfterSeconds}s` });

/**
 * A Learn learner's proctored contests (docs/learn/CONTEST.md §2.1, §5.2 #54-#62, §12.2), under
 * `/practice/{site}/proctored-contests` (a practice site's own contests keep `/practice/{site}/contests`): the list,
 * a contest's brief, registering, the system check, a guardian's consent for a learner under 18, entering the lobby
 * (which makes their attempt), the board and their result; and the attempt's contest routes (§5.2 #67, #69-#72): the
 * problems once it starts, Run, Submit, their submissions and the board.
 *
 * Nothing here names a hidden test or an answer key; what a Submit says of the hidden tests is a verdict's letter.
 */
export function registerContestLearnerRoutes(routes: Routes, deps: ContestLearnerRouteDeps): void {
  const { practice, bearer, candidate } = deps;
  /** The contest's service (lane C1a); absent, the route answers 501 not_built. */
  const service = (reply: FastifyReply): ContestService | null => {
    const contest = deps.contests.contest;
    if (contest === undefined) void notBuilt(reply);
    return contest ?? null;
  };
  const limiters = Object.fromEntries(Object.entries(CONTEST_LIMITS).map(([name, limit]) => [name, new RateLimiter(limit)])) as Record<keyof typeof CONTEST_LIMITS, RateLimiter>;
  /** Spend one of `kind` for `key`; false (and a 429 sent) when there is none. */
  const allow = (reply: FastifyReply, kind: keyof typeof CONTEST_LIMITS, key: string): boolean => {
    const taken = limiters[kind].take(key);
    if (taken.ok) return true;
    void tooMany(reply, taken.retryAfterSeconds);
    return false;
  };

  // --- the attempt (tag Candidate) ---------------------------------------------------------------------------------

  routes.get(
    "/attempts/me/contest",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The contest as this attempt sees it",
        description:
          "Before the start, letters and points only; from it, each problem's statement (and its Hinglish), samples, and groups by name and points, under a random question id. With the deadline, whether it is paused or the board frozen, their standing, warnings, the phone, and the proctoring asked for.",
        security: ATTEMPT,
        response: { 200: C.contestAttemptResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.attemptView(claims));
    },
  );

  routes.post(
    "/attempts/me/contest/run",
    {
      bodyLimit: 1_400_000,
      schema: {
        tags: CANDIDATE,
        summary: "Run code on a problem's samples, or on one's own input",
        description: "Never on a hidden test. 423 contest_paused while paused; 403 contest_not_started before the start.",
        security: ATTEMPT,
        body: C.contestRunBody,
        response: { 200: C.candidateRunResponse, ...refusals, 423: S.errorResponse, 503: S.errorResponse },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null || !allow(reply, "run", claims.attemptId)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.run(claims, request.body));
    },
  );

  routes.post(
    "/attempts/me/contest/submit",
    {
      bodyLimit: 400_000,
      schema: {
        tags: CANDIDATE,
        summary: "Submit code for a problem",
        description:
          "Judged on every test, stopping at the first failure in ICPC. What it tells of the hidden tests is the contest's feedback: the first failure's number, each test's letter, or nothing; never a hidden test's input, output, time or memory (once it is accepted, the largest time and memory come rounded). 409 judging while the previous one is in the judge; 429 judge_budget_spent when the attempt has used its judge time; queued when the judge is busy (timed as now).",
        security: ATTEMPT,
        body: C.contestSubmitBody,
        response: { 200: C.contestVerdictResponse, ...refusals, 423: S.errorResponse, 503: S.errorResponse },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null || !allow(reply, "submit", claims.attemptId)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.submit(claims, request.body));
    },
  );

  routes.get(
    "/attempts/me/contest/submissions",
    {
      schema: {
        tags: CANDIDATE,
        summary: "Their own submissions, newest first",
        description: "As each verdict was told: nothing more of a hidden test.",
        security: ATTEMPT,
        querystring: C.ownSubmissionsQuery,
        response: { 200: C.ownSubmissionsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.ownSubmissions(claims, request.query.letter));
    },
  );

  routes.get(
    "/attempts/me/contest/board",
    {
      schema: {
        tags: CANDIDATE,
        summary: "The board, frozen as the contest says, with their own row live",
        security: ATTEMPT,
        querystring: C.boardQuery,
        response: { 200: C.publicBoardResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null || !allow(reply, "board", `attempt:${claims.attemptId}`)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.attemptBoard(claims, request.query.page ?? 1));
    },
  );

  if (practice === undefined) return;

  // --- the learner (tag Practice) ------------------------------------------------------------------------------------

  const siteOf = async (request: FastifyRequest): Promise<PracticeSite> => {
    const site = await practice.site((request.params as { site: string }).site);
    request.orgId = site.orgId;
    return site;
  };
  /** The signed-in learner, or a 401 sent and null. */
  const learnerOf = async (request: FastifyRequest, reply: FastifyReply): Promise<Learner | null> => {
    const site = await siteOf(request);
    const learner = await practice.learner(site, bearer(request) ?? undefined);
    if (learner === null) await reply.code(401).send({ error: "sign_in_required", message: "Sign in to do that" });
    return learner;
  };
  /**
   * A page anyone may open: one of `kind` for the signed-in learner, or, signed out, one of its per-address allowance.
   * False (and a 429 sent) when there is none.
   */
  const allowOpen = async (request: FastifyRequest, reply: FastifyReply, kind: "browse" | "board"): Promise<{ readonly site: PracticeSite; readonly learner: Learner | null } | null> => {
    const site = await siteOf(request);
    const token = bearer(request);
    const learner = token === null ? null : await practice.learner(site, token);
    const allowed = learner === null ? allow(reply, `${kind}Address`, addressKey(request.ip)) : allow(reply, kind, `learner:${learner.id}`);
    return allowed ? { site, learner } : null;
  };

  routes.get(
    "/practice/:site/proctored-contests",
    {
      schema: {
        tags: PRACTICE,
        summary: "The site's proctored contests: live and upcoming, then past",
        description: "Listed ones only; signed in, each says whether they registered.",
        security: LEARNER_OPTIONAL,
        params: C.learnerSiteParams,
        response: { 200: C.learnerContestListResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const access = await allowOpen(request, reply, "browse");
      if (access === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.learnerList(access));
    },
  );

  routes.get(
    "/practice/:site/proctored-contests/:slug",
    {
      schema: {
        tags: PRACTICE,
        summary: "A contest's brief: when, its rules, what will be observed, and registering",
        description:
          "Problems by letter and points (titles once it starts); the rules and their SHA-256 to register with; each signal its proctoring records; the notice the lobby asks agreement to; whether this learner may take it (never the list or domains); their registration. A contest for a list, domains or a class shows only to a signed-in learner with a confirmed email it admits (or who registered): 403 invited_only signed out, 403 email_not_verified unconfirmed, 404 not_found to anyone else (every route of the contest alike).",
        security: LEARNER_OPTIONAL,
        params: C.learnerContestParams,
        response: { 200: C.learnerContestBriefResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const access = await allowOpen(request, reply, "browse");
      if (access === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.brief(access, request.params.slug));
    },
  );

  routes.post(
    "/practice/:site/proctored-contests/:slug/registration",
    {
      schema: {
        tags: PRACTICE,
        summary: "Register for a contest",
        description:
          "Signed in with a verified email, and eligible. The name is shown on the scoreboard (409 name_taken). Under 18: the year of birth, and a guardian's consent before the contest opens (403 adults_only when the contest is for adults only).",
        security: LEARNER,
        params: C.learnerContestParams,
        body: C.registrationBody,
        response: { 201: C.registrationResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "register", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.code(201).send(await contests.register({ site: await siteOf(request), learner }, request.params.slug, request.body));
    },
  );

  routes.delete(
    "/practice/:site/proctored-contests/:slug/registration",
    {
      schema: {
        tags: PRACTICE,
        summary: "Withdraw from a contest",
        description: "Before the lobby opens.",
        security: LEARNER,
        params: C.learnerContestParams,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "register", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.withdraw({ site: await siteOf(request), learner }, request.params.slug);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/practice/:site/proctored-contests/:slug/check",
    {
      schema: {
        tags: PRACTICE,
        summary: "Keep the system check's result",
        description: "The latest one, for staff to see before the contest; the lobby needs one that passed.",
        security: LEARNER,
        params: C.learnerContestParams,
        body: C.systemCheckBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "check", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.saveCheck({ site: await siteOf(request), learner }, request.params.slug, request.body);
      return reply.code(204).send(null);
    },
  );

  // The upload test sends bytes, not JSON: read as they are, in this route alone, up to 512 KB.
  void routes.register(async (raw) => {
    raw.addContentTypeParser("application/octet-stream", { parseAs: "buffer", bodyLimit: CHECK_UPLOAD_BYTES }, (_request, body, done) => done(null, body));
    raw.withTypeProvider<ZodTypeProvider>().post(
      "/practice/:site/proctored-contests/:slug/check/upload",
      {
        bodyLimit: CHECK_UPLOAD_BYTES,
        schema: {
          tags: PRACTICE,
          summary: "The system check's upload test",
          description: "Up to 512 KB of bytes (application/octet-stream), read and thrown away: how long they took to arrive. Once a minute.",
          security: LEARNER,
          consumes: ["application/octet-stream"],
          params: C.learnerContestParams,
          body: C.checkUploadBody,
          response: { 200: C.checkUploadResponse, ...refusals, 413: S.errorResponse },
        },
      },
      async (request, reply) => {
        const learner = await learnerOf(request, reply);
        if (learner === null || !allow(reply, "upload", learner.id)) return;
        const contests = service(reply);
        if (contests === null) return;
        // The bytes are read, and thrown away, before this runs: how long they took is the request's time so far.
        return reply.send({ ms: Math.max(0, Math.round(reply.elapsedTime)) });
      },
    );
  });

  routes.post(
    "/practice/:site/proctored-contests/:slug/enter",
    {
      schema: {
        tags: PRACTICE,
        summary: "Enter the lobby: the attempt is made, or resumed",
        description:
          "From the lobby's opening until the late-entry time; the problems still wait for the start. The first entry needs agreement to the contest's notice by version and hash (409 consent_required with the notice). Another device in use answers 409 device_in_use unless taking over. 403 not_registered, lobby_closed, late_entry_closed, disqualified, camera_required, guardian_consent_required or privacy_notice_missing.",
        security: LEARNER,
        params: C.learnerContestParams,
        body: C.enterBody,
        response: { 200: C.enterResponse, ...refusals, 409: C.enterConflict },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "enter", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      const userAgent = request.headers["user-agent"];
      return reply.send(
        await contests.enter({ site: await siteOf(request), learner }, request.params.slug, request.body, { ip: request.ip, userAgent: typeof userAgent === "string" ? userAgent : "" }),
      );
    },
  );

  routes.get(
    "/practice/:site/proctored-contests/:slug/board",
    {
      schema: {
        tags: PRACTICE,
        summary: "The contest's board",
        description: "By the names chosen at registration; frozen as the contest says, with the learner's own row live. Pages of 100.",
        security: LEARNER_OPTIONAL,
        params: C.learnerContestParams,
        querystring: C.boardQuery,
        response: { 200: C.publicBoardResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const access = await allowOpen(request, reply, "board");
      if (access === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.learnerBoard(access, request.params.slug, request.query.page ?? 1));
    },
  );

  routes.get(
    "/practice/:site/proctored-contests/:slug/result",
    {
      schema: {
        tags: PRACTICE,
        summary: "Their result",
        description: "Provisional until staff publish the results. Open cases are a count only; confirmed and countersigned ones are listed, to appeal.",
        security: LEARNER,
        params: C.learnerContestParams,
        response: { 200: C.learnerResultResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "result", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.result({ site: await siteOf(request), learner }, request.params.slug));
    },
  );

  // --- two questions on their own accepted code (docs/learn/PROOF-BUILD.md, P3) --------------------------------------------

  const rounds = (reply: FastifyReply) => {
    const code = deps.contests.codeRounds;
    if (code === undefined) void notBuilt(reply);
    return code ?? null;
  };
  const ROUND = "/practice/:site/proctored-contests/:slug/code-questions";
  const roundSchema = (summary: string, description: string) => ({ tags: PRACTICE, summary, description, security: LEARNER, params: C.learnerContestParams, response: { 200: C.codeRoundResponse, ...refusals } });

  routes.get(ROUND, { schema: roundSchema("Where the questions on their own code stand", "And the questions, while they are open.") }, async (request, reply) => {
    const learner = await learnerOf(request, reply);
    if (learner === null || !allow(reply, "codeRound", learner.id)) return;
    const code = rounds(reply);
    if (code === null) return;
    return reply.send(await code.view({ site: await siteOf(request), learner }, request.params.slug));
  });

  routes.post(
    `${ROUND}/prepare`,
    { schema: roundSchema("Have the questions made", "Behind the answer, once the learner has finished; ask again while it says `making`. Asked twice, they are made once.") },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "codeRound", learner.id)) return;
      const code = rounds(reply);
      if (code === null) return;
      return reply.send(await code.prepare({ site: await siteOf(request), learner }, request.params.slug));
    },
  );

  routes.post(
    `${ROUND}/open`,
    { schema: roundSchema("Open the questions", "Once: their time runs from the first opening, whatever page or device asks again. 409 not_ready.") },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "codeRound", learner.id)) return;
      const code = rounds(reply);
      if (code === null) return;
      return reply.send(await code.open({ site: await siteOf(request), learner }, request.params.slug));
    },
  );

  routes.post(
    `${ROUND}/answer`,
    { schema: { ...roundSchema("Answer them", "Once, all together. 409 time_over, answered_already."), body: C.codeRoundAnswerBody } },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "codeRound", learner.id)) return;
      const code = rounds(reply);
      if (code === null) return;
      return reply.send(await code.answer({ site: await siteOf(request), learner }, request.params.slug, request.body.answers));
    },
  );

  // --- a guardian's consent, for a learner under 18 (§12.2) ---------------------------------------------------------------
  //
  // The learner asks; the guardian answers on their own page, from a one-time link sent to the email address the
  // learner gave. Nothing in the learner's session can agree for the guardian. A learner could still give an address of
  // their own: the service refuses the learner's own email and any other learner's on the site (422
  // guardian_contact_is_learner), and the guardian's page asks them to say they are the learner's parent or guardian
  // and 18 or older. Whether more proof is due under DPDP s.9 is the lawyer's question (PREP-TRACKER "Ruka hua kaam").

  routes.get(
    "/practice/:site/proctored-contests/:slug/guardian",
    {
      schema: {
        tags: PRACTICE,
        summary: "Where a guardian's consent stands",
        description: "With the guardian's notice (English, Hindi and Hinglish), as their page shows it. The contact is masked.",
        security: LEARNER,
        params: C.learnerContestParams,
        response: { 200: C.guardianConsentResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "guardianView", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.guardianStatus({ site: await siteOf(request), learner }, request.params.slug));
    },
  );

  routes.post(
    "/practice/:site/proctored-contests/:slug/guardian",
    {
      schema: {
        tags: PRACTICE,
        summary: "Ask a guardian's consent",
        description:
          "A one-time link goes to the guardian's email; they read their notice and agree or refuse on its page. A request still pending is replaced. 409 not_needed for an adult's registration; 409 guardian_refused after a refusal, until the contest's staff let the learner ask once more; 422 guardian_contact_is_learner when the contact is the learner's own email, or another learner's on the site.",
        security: LEARNER,
        params: C.learnerContestParams,
        body: C.guardianAskBody,
        response: { 201: C.guardianConsentResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "guardianAsk", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.code(201).send(await contests.askGuardian({ site: await siteOf(request), learner }, request.params.slug, request.body));
    },
  );

  routes.post(
    "/practice/:site/proctored-contests/:slug/guardian/resend",
    {
      schema: {
        tags: PRACTICE,
        summary: "Send the guardian a new link",
        description: "At most five sends a request; the link sent before stops working. Wrong links count across them.",
        security: LEARNER,
        params: C.learnerContestParams,
        response: { 200: C.guardianConsentResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const learner = await learnerOf(request, reply);
      if (learner === null || !allow(reply, "guardianAsk", learner.id)) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.resendGuardian({ site: await siteOf(request), learner }, request.params.slug));
    },
  );

  /** A guardian's link: one of its allowance for the link, and one of the address's. False (and a 429 sent) when none. */
  const allowLink = async (request: FastifyRequest, reply: FastifyReply): Promise<boolean> => {
    await siteOf(request);
    const { token } = request.params as { token: string };
    return allow(reply, "guardianLinkAddress", addressKey(request.ip)) && allow(reply, "guardianLink", `link:${token}`);
  };

  routes.get(
    "/practice/:site/guardian-consent/:token",
    {
      schema: {
        tags: PRACTICE,
        summary: "A guardian's page: whose request, for what, and their notice",
        description:
          "Open: the link's token, sent to the guardian alone, is the proof. The learner's name, the contest, and the guardian's notice in English, Hindi and Hinglish. A wrong or replaced link answers 404 invalid_link (and counts as a wrong try); a late one 410 link_expired.",
        security: [],
        params: C.guardianLinkParams,
        response: { 200: C.guardianRequestResponse, ...refusals, 410: S.errorResponse },
      },
    },
    async (request, reply) => {
      if (!(await allowLink(request, reply))) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.guardianRequest(await siteOf(request), request.params.token));
    },
  );

  routes.post(
    "/practice/:site/guardian-consent/:token/agree",
    {
      schema: {
        tags: PRACTICE,
        summary: "The guardian agrees",
        description:
          "On their own page, to their notice by its version and hash, saying they are the learner's parent or guardian and 18 or older. Recorded with the consent, and in the attempt's ledger once the lobby makes it (guardian_consent_given). 404 invalid_link; 410 link_expired; 409 locked after five wrong links, or decided already.",
        security: [],
        params: C.guardianLinkParams,
        body: C.guardianAgreeBody,
        response: { 200: C.guardianRequestResponse, ...refusals, 410: S.errorResponse },
      },
    },
    async (request, reply) => {
      if (!(await allowLink(request, reply))) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.guardianAgree(await siteOf(request), request.params.token, request.body));
    },
  );

  routes.post(
    "/practice/:site/guardian-consent/:token/refuse",
    {
      schema: {
        tags: PRACTICE,
        summary: "The guardian does not agree",
        description: "The contest does not open for this learner; they may ask again. 404 invalid_link; 410 link_expired; 409 decided already.",
        security: [],
        params: C.guardianLinkParams,
        response: { 200: C.guardianRequestResponse, ...refusals, 410: S.errorResponse },
      },
    },
    async (request, reply) => {
      if (!(await allowLink(request, reply))) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.guardianRefuse(await siteOf(request), request.params.token));
    },
  );
}
