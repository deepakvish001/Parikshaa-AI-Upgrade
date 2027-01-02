import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import * as S from "./schemas.js";
import { refusalOf, type Actor, type Permission } from "./staff-auth.js";
import type { ContestService } from "./contest.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** server.ts's staff check behind contestStaff (contest-access.ts): the route's own permission, then a person with contest:read. */
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/** The contest's service is not wired on this server: the route answers as C0b left it. */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this route answers once lane C1a is done (docs/learn/CONTEST.md §8.2)." });

/**
 * A proctored contest's setup and its records, for staff (docs/learn/CONTEST.md §5.2 #1-#14, #16-#19, #28, #38, #80):
 * the wizard's draft and problems, scheduling, postponing and cancelling it, its registrations, the board, its
 * submissions and judge, and publishing the results. A contest is an exam in contest mode; the exam's own routes
 * refuse it (409 managed_by_contest), so it is run from here alone.
 */
export function registerContestRoutes(routes: Routes, deps: ContestRouteDeps): void {
  const { staff } = deps;
  /** The contest's service (lane C1a); absent, the route answers 501 not_built. */
  const service = (reply: FastifyReply): ContestService | null => {
    const contest = deps.contests.contest;
    if (contest === undefined) void notBuilt(reply);
    return contest ?? null;
  };

  routes.get(
    "/contests",
    {
      schema: {
        tags: CONTESTS,
        summary: "The organisation's proctored contests",
        description: "Newest start first. Contests are not in the exam list (GET /exams).",
        security: SECURED,
        querystring: C.contestListQuery,
        response: { 200: C.contestListResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.list(actor, request.query));
    },
  );

  routes.post(
    "/contests",
    {
      bodyLimit: 600_000,
      schema: {
        tags: CONTESTS,
        summary: "Start a contest, as a draft",
        description: "Makes its exam (in contest mode) too, with no window yet. 409 slug_taken. Audited as contest.created.",
        security: SECURED,
        body: C.contestDraftBody,
        response: { 201: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.code(201).send(await contests.create(actor, request.body as never));
    },
  );

  routes.get(
    "/contests/:contestId",
    {
      schema: {
        tags: CONTESTS,
        summary: "A contest: its settings, problems and where it stands",
        description: "Its problems' letters, titles, points, groups and when each was checked, and how many tests each has; never the tests themselves.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.get(actor, request.params.contestId));
    },
  );

  routes.get(
    "/contests/:contestId/start-pin",
    {
      schema: {
        tags: CONTESTS,
        summary: "A contest's start PIN, for the invigilator's screen",
        description: "Candidates in the room type it to enter, when the contest's proctoring asks for it (a classroom). Six digits, the same for the whole contest.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.startPinResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.startPin(actor, request.params.contestId));
    },
  );

  routes.put(
    "/contests/:contestId",
    {
      bodyLimit: 600_000,
      schema: {
        tags: CONTESTS,
        summary: "Change a contest's settings",
        description:
          "With `seen`, the updatedAt last read: 409 stale when someone else changed it since. Once scheduled, its times, scoring and lab networks need content:publish (a person with two-step sign-in). Lab networks go through the lab's own checks (your own address included). Audited as contest.changed, before and after.",
        security: SECURED,
        params: C.contestParams,
        body: C.contestPatchBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.update(actor, request.params.contestId, request.body as never, request.ip));
    },
  );

  routes.post(
    "/contests/:contestId/problems",
    {
      schema: {
        tags: CONTESTS,
        summary: "Put problems in a contest, from the practice bank",
        description:
          "Each copied into the contest's exam with its tests and Hinglish statement, under a fresh random id, never its slug. A rated contest refuses a published problem or one in a practice contest (409 problem_public): learners could have solved it already. Needs content:read too (the tests come with it). Not once the lobby has opened. Audited as contest.problems_changed.",
        security: SECURED,
        params: C.contestParams,
        body: C.contestProblemsBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const refusal = refusalOf(actor, "content:read");
      if (refusal !== null) return reply.code(403).send(refusal);
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.addProblems(actor, request.params.contestId, request.body.problems));
    },
  );

  routes.put(
    "/contests/:contestId/problems/:letter",
    {
      schema: {
        tags: CONTESTS,
        summary: "Change a problem's points, groups or place",
        description: "IOI groups are ranges of the problem's tests whose points add up to the problem's. Audited as contest.problems_changed.",
        security: SECURED,
        params: C.contestLetterParams,
        body: C.contestProblemPatchBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.setProblem(actor, request.params.contestId, request.params.letter, request.body));
    },
  );

  routes.delete(
    "/contests/:contestId/problems/:letter",
    {
      schema: {
        tags: CONTESTS,
        summary: "Take a problem out of a contest",
        description: "Not once the lobby has opened. Audited as contest.problems_changed.",
        security: SECURED,
        params: C.contestLetterParams,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:edit");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.removeProblem(actor, request.params.contestId, request.params.letter);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/contests/:contestId/problems/:letter/check",
    {
      schema: {
        tags: CONTESTS,
        summary: "Run a reference solution on every test of a problem",
        description: "In the judge, with the problem's stored tests. Every test passing marks the problem checked, which scheduling needs.",
        security: SECURED,
        params: C.contestLetterParams,
        body: C.problemCheckBody,
        response: { 200: C.problemCheckResponse, ...refusals, 503: S.errorResponse },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.checkProblem(actor, request.params.contestId, request.params.letter, request.body));
    },
  );

  routes.post(
    "/contests/:contestId/problems/:letter/rejudge",
    {
      schema: {
        tags: CONTESTS,
        summary: "Judge a problem's submissions again",
        description: "One submission, or all of the problem's. `full` runs every test without stopping at the first failure, in the practice lane's turn. Audited as contest.rejudged.",
        security: SECURED,
        params: C.contestLetterParams,
        body: C.rejudgeBody,
        response: { 202: C.rejudgeResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.code(202).send(await contests.rejudge(actor, request.params.contestId, request.params.letter, request.body));
    },
  );

  routes.post(
    "/contests/:contestId/schedule",
    {
      schema: {
        tags: CONTESTS,
        summary: "Schedule a contest",
        description:
          "Opens registration and sets the exam's window (from the lobby's opening to the end, closing hard). 409 not_ready with what is missing (problems checked, the start at least 30 minutes ahead, the judge), privacy_notice_missing when the organisation has no privacy settings, reviewers_missing when fewer people may decide cases than the organisation's number of reviewers. Audited as contest.scheduled.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.contestResponse, ...refusals, 409: C.notReadyResponse },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.schedule(actor, request.params.contestId));
    },
  );

  routes.post(
    "/contests/:contestId/invites",
    {
      schema: {
        tags: CONTESTS,
        summary: "Send a list-contest's invitations again",
        description:
          "Emails every address on a scheduled contest's list its invitation (the contest, its time in IST, its link), best effort. Scheduling sends them once, and an address added later is sent its own. A list of more than 50 is mailed after the answer (queued). At most once every 10 minutes per contest: 429 invites_too_soon. The contest shows in Learn to each address once signed in with that address confirmed, mailed or not. 409 invalid_state unless scheduled, not_a_list for another rule. Audited as contest.invited.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.invitesResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.sendInvites(actor, request.params.contestId));
    },
  );

  routes.post(
    "/contests/:contestId/unschedule",
    {
      schema: {
        tags: CONTESTS,
        summary: "Take a scheduled contest back to a draft",
        description: "Only while nobody has registered. Audited as contest.unscheduled.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.unschedule(actor, request.params.contestId));
    },
  );

  routes.post(
    "/contests/:contestId/cancel",
    {
      schema: {
        tags: CONTESTS,
        summary: "Cancel a contest before it starts",
        description: "Those registered are told. Audited as contest.cancelled.",
        security: SECURED,
        params: C.contestParams,
        body: C.reasonBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.cancel(actor, request.params.contestId, request.body.reason));
    },
  );

  routes.post(
    "/contests/:contestId/postpone",
    {
      schema: {
        tags: CONTESTS,
        summary: "Move a scheduled contest's start later",
        description:
          "Its start, end, registration's close and window move by the minutes; attempts already made in the lobby get the time too. Only before it is live. Those registered are emailed. Audited as contest.postponed.",
        security: SECURED,
        params: C.contestParams,
        body: C.postponeBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.postpone(actor, request.params.contestId, request.body.minutes, request.body.reason));
    },
  );

  routes.get(
    "/contests/:contestId/registrations",
    {
      schema: {
        tags: CONTESTS,
        summary: "Who registered, and where each stands",
        description: "With the system check, the device and the address: the address as it was for attempt:review, the first six characters of its HMAC for anyone else.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.registrationsQuery,
        response: { 200: C.registrationsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.registrations(actor, request.params.contestId, request.query));
    },
  );

  routes.post(
    "/contests/:contestId/registrations/:registrationId/disqualify",
    {
      schema: {
        tags: CONTESTS,
        summary: "Disqualify a registration",
        description: "In one transaction: the registration disqualified, its attempt voided, its invitation revoked, its device released; every request of theirs is refused from then (403 disqualified). Audited as contest.disqualified.",
        security: SECURED,
        params: C.contestRegistrationParams,
        body: C.reasonBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:void");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.disqualify(actor, request.params.contestId, request.params.registrationId, request.body.reason);
      return reply.code(204).send(null);
    },
  );

  routes.post(
    "/contests/:contestId/registrations/:registrationId/guardian-again",
    {
      schema: {
        tags: CONTESTS,
        summary: "Let a learner ask a guardian once more, after a refusal",
        description: "`attempt:void`, people only. The learner then gives an address in the lobby, as at first; another refusal stands again. 409 nothing_refused when no refusal stands. Audited as contest.guardian_ask_again.",
        security: SECURED,
        params: C.contestRegistrationParams,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:void");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.letGuardianBeAsked(actor, request.params.contestId, request.params.registrationId);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/contests/:contestId/board",
    {
      schema: {
        tags: CONTESTS,
        summary: "The board as it is, never frozen",
        description: "Staff's board: the real names too, and those set aside (disqualified, void) in grey with the reason. Pages of 100.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.boardQuery,
        response: { 200: C.contestBoardResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.staffBoard(actor, request.params.contestId, request.query.page ?? 1));
    },
  );

  routes.get(
    "/contests/:contestId/submissions",
    {
      schema: {
        tags: CONTESTS,
        summary: "A contest's submissions, newest first, or after a seq for the live feed",
        description: "Verdicts and each test's letter and time; the code is the one submission's own route.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.submissionsQuery,
        response: { 200: C.contestSubmissionsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.submissions(actor, request.params.contestId, request.query));
    },
  );

  routes.get(
    "/contests/:contestId/submissions/:submissionId",
    {
      schema: {
        tags: CONTESTS,
        summary: "One submission: its code, and every test that ran",
        security: SECURED,
        params: C.contestSubmissionParams,
        response: { 200: C.contestSubmissionResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:review");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.submission(actor, request.params.contestId, request.params.submissionId));
    },
  );

  routes.post(
    "/contests/:contestId/submissions/:submissionId/void",
    {
      schema: {
        tags: CONTESTS,
        summary: "Void a submission",
        description: "It stops counting on the board; it stays on the record with who voided it and why. Audited as contest.submission_voided.",
        security: SECURED,
        params: C.contestSubmissionParams,
        body: C.reasonBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:void");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      await contests.voidSubmission(actor, request.params.contestId, request.params.submissionId, request.body.reason);
      return reply.code(204).send(null);
    },
  );

  routes.get(
    "/contests/:contestId/judge",
    {
      schema: {
        tags: CONTESTS,
        summary: "The judge while the contest runs",
        description: "Its lanes, what waits, this contest's pending submissions, submissions a second and the time to a verdict.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.judgeStatsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "contest:read");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.judgeStats(actor, request.params.contestId));
    },
  );

  routes.post(
    "/contests/:contestId/results/publish",
    {
      schema: {
        tags: CONTESTS,
        summary: "Publish the results",
        description:
          "The board unfreezes and learners see the final standing. 409 pairs_pending while a similarity pair waits for a decision; in a rated contest 409 identities_pending while the identity of anyone in the top identityReviewTop, or with a high case, is not reviewed. Audited as contest.results_published.",
        security: SECURED,
        params: C.contestParams,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "content:publish");
      if (actor === null) return;
      const contests = service(reply);
      if (contests === null) return;
      return reply.send(await contests.publishResults(actor, request.params.contestId));
    },
  );
}
