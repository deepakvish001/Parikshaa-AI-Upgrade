import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { ContestServices } from "./contest-wiring.js";
import * as C from "./contest-schemas.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export interface ContestLiveRouteDeps {
  /** The contest's services (contest-wiring.ts): absent until a lane builds its own, and its routes answer 501 not_built. */
  readonly contests: ContestServices;
  /** server.ts's staff check behind contestStaff (contest-access.ts): the route's own permission, then a person with contest:read. */
  readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
}

const CONTESTS = ["Contests"];
const SECURED = [{ staffAuth: [] }];
const refusals = { 400: S.errorResponse, 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 422: S.errorResponse, 429: S.errorResponse } as const;

/** The route, its permission and its contract are final; what it does is lane C1b's (docs/learn/CONTEST.md §8.2). */
const notBuilt = (reply: FastifyReply) =>
  reply.code(501).send({ error: "not_built", message: "Proctored contests are being built: this route answers once lane C1b is done (docs/learn/CONTEST.md §8.2)." });

/**
 * A contest while it runs, for invigilators (docs/learn/CONTEST.md §5.2 #15, #20-#27, #39, #81-#83): the live wall,
 * announcements, a warning to one candidate, pausing, extending, ending and reopening, voiding an attempt, one
 * candidate's whole record, and clarifications. What happens by itself is recorded; what a person does is theirs,
 * with a reason, in the audit log.
 */
export function registerContestLiveRoutes(routes: Routes, deps: ContestLiveRouteDeps): void {
  const { staff } = deps;

  routes.get(
    "/contests/:contestId/live",
    {
      schema: {
        tags: CONTESTS,
        summary: "The live wall: each candidate's tile, those needing a look first",
        description: "Pages of 24: the latest webcam, screen and phone photos (by id), the beat's report, events by kind, warnings and cases. Fetch each photo from GET /attempts/{attemptId}/proctoring/photos/{mediaId}.",
        security: SECURED,
        params: C.contestParams,
        querystring: C.liveQuery,
        response: { 200: C.contestLiveResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:read")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/announcements",
    {
      schema: {
        tags: CONTESTS,
        summary: "Tell everyone in the contest something",
        description: "Shown to every candidate at their next beat. Audited as contest.announced.",
        security: SECURED,
        params: C.contestParams,
        body: C.announcementBody,
        response: { 201: C.announcementResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/attempts/:attemptId/warnings",
    {
      schema: {
        tags: CONTESTS,
        summary: "Warn one candidate",
        description: "A ready message or the invigilator's own words; the candidate acknowledges it, and that is recorded. Audited as contest.warning_sent.",
        security: SECURED,
        params: C.contestAttemptParams,
        body: C.warningBody,
        response: { 201: C.warningResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );

  for (const action of ["pause", "resume"] as const) {
    routes.post(
      `/contests/:contestId/${action}`,
      {
        schema: {
          tags: CONTESTS,
          summary: action === "pause" ? "Pause the whole contest" : "Resume the whole contest",
          description:
            action === "pause"
              ? "Run and Submit answer 423 contest_paused and the clock stops; before the start the problems stay hidden. Audited as contest.paused."
              : "The minutes it was paused are given back: the end, the window and every open attempt move by them, and ICPC minutes do not count them. Audited as contest.resumed.",
          security: SECURED,
          params: C.contestParams,
          body: C.reasonBody,
          response: { 200: C.contestResponse, ...refusals },
        },
      },
      async (request, reply) => {
        if ((await staff(request, reply, "attempt:extend")) === null) return;
        return notBuilt(reply);
      },
    );

    routes.post(
      `/contests/:contestId/attempts/:attemptId/${action}`,
      {
        schema: {
          tags: CONTESTS,
          summary: action === "pause" ? "Pause one candidate" : "Resume one candidate",
          description:
            action === "pause"
              ? "Their Run and Submit wait and their clock stops. Audited as contest.paused."
              : "Their minutes are given back to their own deadline; their ICPC minutes are not changed. Past the contest's end only with content:publish. Audited as contest.resumed.",
          security: SECURED,
          params: C.contestAttemptParams,
          body: C.reasonBody,
          response: { 204: z.null(), ...refusals },
        },
      },
      async (request, reply) => {
        if ((await staff(request, reply, "attempt:extend")) === null) return;
        return notBuilt(reply);
      },
    );
  }

  routes.post(
    "/contests/:contestId/extend",
    {
      schema: {
        tags: CONTESTS,
        summary: "Give the whole contest more time",
        description: "Its end, the window and every open attempt move by the minutes. Audited as contest.extended.",
        security: SECURED,
        params: C.contestParams,
        body: C.extendBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/attempts/:attemptId/extend",
    {
      schema: {
        tags: CONTESTS,
        summary: "Give one candidate more time",
        description:
          "Up to the contest's end with attempt:extend; past it only with content:publish (a person with two-step sign-in), since others may be sharing code by then. In the attempt's ledger as time_extended.",
        security: SECURED,
        params: C.contestAttemptParams,
        body: C.extendBody,
        response: { 200: C.attemptDeadlineResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/attempts/:attemptId/reopen",
    {
      schema: {
        tags: CONTESTS,
        summary: "Reopen an attempt submitted by itself or by mistake",
        description: "Before results are worked out, with the minutes it gets. In the attempt's ledger; audited as contest.reopened.",
        security: SECURED,
        params: C.contestAttemptParams,
        body: C.extendBody,
        response: { 200: C.attemptDeadlineResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/end",
    {
      schema: {
        tags: CONTESTS,
        summary: "End the contest now",
        description: "Every open attempt closes. Audited as contest.ended_early.",
        security: SECURED,
        params: C.contestParams,
        body: C.reasonBody,
        response: { 200: C.contestResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "content:publish")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/attempts/:attemptId/void",
    {
      schema: {
        tags: CONTESTS,
        summary: "Void a candidate's attempt",
        description: "It leaves the board. In the attempt's ledger as attempt_voided, with who and why; audited.",
        security: SECURED,
        params: C.contestAttemptParams,
        body: C.reasonBody,
        response: { 204: z.null(), ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:void")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.get(
    "/contests/:contestId/candidates/:attemptId",
    {
      schema: {
        tags: CONTESTS,
        summary: "One candidate's whole record",
        description:
          "Identity, every photo (by id), events, verdicts (not the code), devices, the phone, warnings, pauses and clarifications. Their addresses and browsers as they were only for attempt:review; the code is the submission's own route, cases the integrity routes.",
        security: SECURED,
        params: C.contestAttemptParams,
        response: { 200: C.contestCandidateResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:read")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.get(
    "/contests/:contestId/clarifications",
    {
      schema: {
        tags: CONTESTS,
        summary: "Candidates' questions, unanswered first",
        security: SECURED,
        params: C.contestParams,
        querystring: C.clarificationsQuery,
        response: { 200: C.clarificationsResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:read")) === null) return;
      return notBuilt(reply);
    },
  );

  routes.post(
    "/contests/:contestId/clarifications/:clarificationId/answer",
    {
      schema: {
        tags: CONTESTS,
        summary: "Answer a candidate's question",
        description: "To the asker, or to everyone (then an announcement too). Audited as contest.clarified.",
        security: SECURED,
        params: C.clarificationParams,
        body: C.clarificationAnswerBody,
        response: { 200: C.clarificationResponse, ...refusals },
      },
    },
    async (request, reply) => {
      if ((await staff(request, reply, "attempt:extend")) === null) return;
      return notBuilt(reply);
    },
  );
}
