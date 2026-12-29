import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { AttemptClaims } from "./auth.js";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import { hireRefusal, hireStatus } from "./hire-routes.js";
import { briefingSchema, redeemRefusal } from "./invitation-routes.js";
import { noticeSchema } from "./privacy-routes.js";
import { InvalidInvitation } from "./invitation-service.js";
import { EntryGone, PAGE_HASH_HEADER, PAGE_URL_HEADER, SafeBrowserRequired, SEB_HEADER, type SafeBrowserService, type SebProof } from "./safe-browser.js";
import * as S from "./schemas.js";
import type { Actor, LoginThrottle, Permission } from "./staff-auth.js";

/**
 * Safe Exam Browser (row 108): the setting, a candidate's way in, and what
 * the page inside it asks. Every `/safe-browser/` call but the file's must
 * come from SEB itself, by its settings.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const TAGS = ["Safe Exam Browser"];
const SECURED = [{ staffAuth: [] }];
const THROTTLE = "safe-browser";
const one = (value: string | string[] | undefined): string | undefined => (typeof value === "string" ? value : value?.[0]);

/** What a request says of the browser it comes from. */
export const proofOf = (request: FastifyRequest): SebProof => ({
  path: request.url,
  header: one(request.headers[SEB_HEADER]),
  pageHash: one(request.headers[PAGE_HASH_HEADER]),
  pageUrl: one(request.headers[PAGE_URL_HEADER]),
});

const setting = z.object({
  required: z.boolean(),
  problem: z.string().nullable().describe("Why it cannot be turned on for this exam as it is; null: it can."),
});
const entry = z.object({
  open: z.string().describe("A `sebs:` address: opens Safe Exam Browser where it is installed."),
  file: z.string().describe("The same as a .seb file to download and open."),
  expiresAt: z.string(),
});
const ticket = z.string().min(10).max(600);
const refusals = { 401: S.errorResponse, 403: S.errorResponse, 404: S.errorResponse, 409: S.errorResponse, 429: S.errorResponse } as const;

export function registerSafeBrowserRoutes(
  routes: Routes,
  deps: {
    readonly safeBrowser: SafeBrowserService;
    readonly throttle: LoginThrottle;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
    readonly candidate: (request: FastifyRequest, reply: FastifyReply) => Promise<AttemptClaims | null>;
    readonly bearer: (request: FastifyRequest) => string | null;
    /** Hire's, where this server has it. */
    readonly hire?: { readonly applications: HireApplications; readonly candidates: Candidates } | undefined;
  },
): void {
  const { safeBrowser, throttle, staff, candidate, bearer, hire } = deps;

  routes.get(
    "/exams/:examId/safe-browser",
    { schema: { tags: TAGS, summary: "Whether an exam opens only in Safe Exam Browser", security: SECURED, params: S.examParams, response: { 200: setting, ...refusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "attempt:read");
      if (actor === null) return;
      return reply.send(await safeBrowser.setting(actor, request.params.examId));
    },
  );

  routes.put(
    "/exams/:examId/safe-browser",
    {
      schema: {
        tags: TAGS,
        summary: "Let an exam open only in Safe Exam Browser, or in any browser",
        description:
          "For Windows, macOS and iPad; it does not run on Linux, Chromebooks, Android or iPhones. Its settings are checked with every request of an attempt until it is over. It locks the computer the test is on, and says nothing of another device or person in the room. 409 while someone is sitting the exam, for a proctored contest, and where the exam, or a job that sends it at Strict or Maximum, asks for the whole screen to be shared. Audited.",
        security: SECURED,
        params: S.examParams,
        body: z.object({ required: z.boolean() }).strict(),
        response: { 200: setting, ...refusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "exam:write");
      if (actor === null) return;
      return reply.send(await safeBrowser.set(actor, request.params.examId, request.body.required));
    },
  );

  // --- a way in ------------------------------------------------------------------------------

  const blocked = async (request: FastifyRequest, reply: FastifyReply): Promise<boolean> => {
    if (!throttle.blocked(request.ip, THROTTLE)) return false;
    await reply.code(429).send({ error: "too_many_attempts", message: "Try again in a few minutes" });
    return true;
  };

  routes.post(
    "/invitations/safe-browser",
    { schema: { tags: TAGS, summary: "A way into my test in Safe Exam Browser, by my invitation", description: "A configuration made for me alone, that opens the test once within fifteen minutes. Begins nothing.", body: z.object({ code: z.string().min(1).max(512) }).strict(), response: { 200: entry, ...refusals } } },
    async (request, reply) => {
      if (await blocked(request, reply)) return;
      try {
        return reply.header("cache-control", "no-store").send(await safeBrowser.forInvitation(request.body.code));
      } catch (error) {
        if (!(error instanceof InvalidInvitation)) throw error;
        throttle.failed(request.ip, THROTTLE);
        return reply.code(404).send({ error: "invalid_invitation", message: error.message });
      }
    },
  );

  routes.post(
    "/attempts/me/safe-browser",
    { schema: { tags: ["Candidate"], summary: "A way back into this attempt in Safe Exam Browser", description: "For an attempt begun without an invitation. The one route of an attempt that needs no Safe Exam Browser itself.", security: [{ attemptToken: [] }], response: { 200: entry, ...refusals } } },
    async (request, reply) => {
      const claims = await candidate(request, reply);
      if (claims === null) return;
      return reply.header("cache-control", "no-store").send(await safeBrowser.forAttempt(claims));
    },
  );

  if (hire !== undefined) {
    routes.post(
      "/candidate/applications/:applicationId/test/safe-browser",
      { schema: { tags: ["Applicant"], summary: "A way into my test in Safe Exam Browser", description: "A configuration made for me alone, that opens the test once within fifteen minutes, without signing in again there. Begins nothing.", security: [{ candidateAuth: [] }], params: z.object({ applicationId: z.string().min(1).max(80) }), response: { 200: entry, 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal, 503: hireRefusal } } },
      async (request, reply) => {
        const account = await hire.candidates.account(bearer(request));
        if (account === null) return reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
        const { applicationId } = request.params;
        try {
          return reply.header("cache-control", "no-store").send(await safeBrowser.forApplicant(await hire.applications.orgOf(account, applicationId), account, applicationId));
        } catch (error) {
          if (!(error instanceof HireRefused)) throw error;
          return reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
        }
      },
    );
  }

  // --- in Safe Exam Browser -------------------------------------------------------------------

  /** Answer for a way in: refused by the browser it comes from, or by its being used, late or made up. */
  async function inside<T>(request: FastifyRequest, reply: FastifyReply, run: () => Promise<T>): Promise<T | undefined> {
    if (await blocked(request, reply)) return undefined;
    try {
      return await run();
    } catch (error) {
      if (error instanceof SafeBrowserRequired) await reply.code(403).send({ error: "safe_browser_required", message: error.message });
      else if (error instanceof EntryGone) {
        throttle.failed(request.ip, THROTTLE);
        await reply.code(404).send({ error: "entry_gone", message: error.message });
      } else if (error instanceof HireRefused) {
        // As Hire's own routes answer it.
        await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      }
      else {
        const refusal = redeemRefusal(error);
        if (refusal === null) throw error;
        await reply.code(refusal.status).send(refusal.body as never);
      }
      return undefined;
    }
  }

  routes.get(
    "/safe-browser/config",
    { schema: { tags: TAGS, summary: "The configuration file Safe Exam Browser opens", description: "By the way in's own address; 404 once it was used or is fifteen minutes old.", querystring: z.object({ entry: ticket }), response: { 200: z.string(), 404: S.errorResponse, 429: S.errorResponse } } },
    async (request, reply) => {
      const file = await inside(request, reply, () => safeBrowser.file(request.query.entry));
      if (file === undefined) return;
      return reply.header("content-type", "application/seb").header("content-disposition", 'attachment; filename="parikshaa-test.seb"').header("cache-control", "no-store").send(file);
    },
  );

  routes.post(
    "/safe-browser/briefing",
    { schema: { tags: TAGS, summary: "What the test is, before it opens", description: "From Safe Exam Browser with this way in's settings; 403 `safe_browser_required` from anywhere else. `null`: it has begun, and there is nothing to read first.", body: z.object({ entry: ticket }).strict(), response: { 200: z.object({ briefing: briefingSchema.nullable() }), ...refusals, 409: hireRefusal, 422: hireRefusal, 503: hireRefusal } } },
    async (request, reply) => {
      const briefing = await inside(request, reply, () => safeBrowser.briefing(request.body.entry, proofOf(request)));
      if (briefing === undefined) return;
      return reply.send({ briefing } as never);
    },
  );

  routes.post(
    "/safe-browser/open",
    {
      schema: {
        tags: TAGS,
        summary: "Open the test",
        description: "From Safe Exam Browser with this way in's settings. Once: a way in that has opened a test opens nothing more. Otherwise as opening an invitation, with the same refusals, which leave the way in unused.",
        body: z.object({ entry: ticket, consent: z.object({ noticeVersion: z.number().int().min(1), noticeHash: z.string().regex(/^[0-9a-f]{64}$/).optional().describe("The notice as it was shown; needed where a job's round names how the test is watched.") }).optional(), camera: z.boolean().optional() }).strict(),
        response: {
          200: z.object({ token: z.string(), attemptId: z.string(), resumed: z.boolean() }),
          402: S.errorResponse,
          403: z.union([z.object({ error: z.literal("not_open_yet"), opensAt: z.string(), closesAt: z.string() }), S.errorResponse]),
          404: hireRefusal,
          409: hireRefusal,
          422: hireRefusal,
          503: hireRefusal,
          410: z.object({ error: z.literal("window_closed"), opensAt: z.string(), closesAt: z.string() }),
          428: z.union([z.object({ error: z.literal("consent_required"), notice: noticeSchema }), z.object({ error: z.literal("camera_required"), proctoring: S.proctoringPolicy })]),
          429: S.errorResponse,
        },
      },
    },
    async (request, reply) => {
      const { entry: way, consent, camera } = request.body;
      const opened = await inside(request, reply, () => safeBrowser.open(way, proofOf(request), { consent, camera, ip: request.ip, userAgent: request.headers["user-agent"] ?? "" }));
      if (opened === undefined) return;
      return reply.header("cache-control", "no-store").send(opened);
    },
  );
}
