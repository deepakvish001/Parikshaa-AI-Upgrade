import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { OrgId } from "@parikshaa/core";
import type { CandidateAccount } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import type { LiveVideoService } from "./live-video.js";
import * as S from "./schemas.js";
import { interviewRight } from "./interview-reach.js";
import { can, type Actor, type LoginThrottle, type Permission } from "./staff-auth.js";

/**
 * A live interview's video in our own room (row 106; docs/HIRE-V2.md §10 M5):
 * the panel's side under `/hire/`, the applicant's under `/candidate/`, signed
 * in, and their phone's under `/interview-phone/`, by the link their computer
 * shows it once.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const APPLICANT = ["Applicant"];
const PHONE = ["Interview room"];
const SECURED = [{ staffAuth: [] }];
const SIGNED_IN = [{ candidateAuth: [] }];
const REFUSED = Symbol("refused");
/** Who decides on applications, or who holds interviews; which recordings, the service says. */
const seesRecordings = (actor: Actor): Permission => (can(actor, "hire:decide") ? "hire:decide" : "attempt:review");
const THROTTLE = "interview-phone";

const id = z.string().min(1).max(80);
const jobParams = z.object({ jobId: id });
const interviewParams = z.object({ interviewId: id });
const applicationParams = z.object({ applicationId: id });
const recordingParams = z.object({ recordingId: id });

const notice = z.object({ version: z.string(), hash: z.string(), keepDays: z.number(), en: z.array(z.string()).readonly(), hi: z.array(z.string()).readonly() });
const view = z.object({
  provider: z.enum(["livekit", "fake"]).nullable().describe("Null: this server has no room of its own; the call is at `outside.url`."),
  opensAt: z.string(),
  closesAt: z.string(),
  open: z.boolean().describe("Whether one may join now."),
  people: z.array(z.object({ identity: z.string(), name: z.string(), role: z.enum(["applicant", "phone", "panel"]) })).readonly().describe("Who may be in the room. The provider knows them by `identity` alone."),
  phone: z.object({ linked: z.boolean(), label: z.string().nullable() }),
  outside: z.object({ url: z.string(), since: z.string().nullable().describe("Since when the call goes on at the link and not here; null: it is here.") }),
  recording: z.object({
    on: z.boolean(),
    notice: notice.nullable().describe("What the candidate is asked, where the job's interviews may be recorded; null: they are not."),
    answer: z.enum(["agreed", "declined", "withdrawn"]).nullable(),
  }),
});
const pass = z.object({ provider: z.enum(["livekit", "fake"]), url: z.string(), pass: z.string(), identity: z.string(), expiresAt: z.string() });
const setting = z.object({ record: z.boolean(), keepDays: z.number(), available: z.boolean().describe("Whether this server can record at all.") });
const recording = z.object({ id: z.string(), interviewId: z.string(), status: z.enum(["going", "saving", "ready", "failed"]), startedAt: z.string(), keptUntil: z.string(), bytes: z.number() });
const outsideBody = z.object({ outside: z.boolean() }).strict();

const staffRefusals = { ...hireRefusals, 503: hireRefusal } as const;
const mineRefusals = { 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal, 503: hireRefusal } as const;
const phoneRefusals = { 404: hireRefusal, 409: hireRefusal, 429: S.errorResponse, 503: hireRefusal } as const;

export function registerLiveVideoRoutes(
  routes: Routes,
  deps: {
    readonly video: LiveVideoService;
    readonly applications: HireApplications;
    readonly candidates: Candidates;
    readonly throttle: LoginThrottle;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;
  },
): void {
  const { video, applications, candidates, throttle, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }

  // --- the job's setting -----------------------------------------------------------------------

  routes.get(
    "/hire/jobs/:jobId/interview-recording",
    { schema: { tags: HIRING, summary: "Whether the job's interviews may be recorded", description: "Off until the company turns it on. Even then only with the candidate's yes, and when someone on the panel begins it.", security: SECURED, params: jobParams, response: { 200: setting, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:review");
      if (actor === null) return;
      const out = await answer(reply, () => video.jobSetting(actor, request.params.jobId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.put(
    "/hire/jobs/:jobId/interview-recording",
    {
      schema: {
        tags: HIRING,
        summary: "Let the job's interviews be recorded, or not",
        description: "`keepDays`: 1 to 180. Fewer days than before count for recordings there are already; more count only for candidates asked from now on. 503 `recording_unavailable` where the server is not set up for it. Needs hire:manage. Audited.",
        security: SECURED,
        params: jobParams,
        body: z.object({ record: z.boolean(), keepDays: z.number().int() }).strict(),
        response: { 200: setting, ...staffRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:manage");
      if (actor === null) return;
      const out = await answer(reply, () => video.setJob(actor, request.params.jobId, request.body));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  // --- the panel ---------------------------------------------------------------------------------

  const panel = async <T>(request: FastifyRequest, reply: FastifyReply, fn: (actor: Actor) => Promise<T>): Promise<T | typeof REFUSED> => {
    const actor = await staff(request, reply, interviewRight);
    return actor === null ? REFUSED : answer(reply, () => fn(actor));
  };

  routes.get(
    "/hire/interviews/:interviewId/video",
    { schema: { tags: HIRING, summary: "An interview's call, for its panel", description: "Who may be in it, whether it is open and recorded, and whether it moved to its outside link. 409 `not_on_panel` for other staff.", security: SECURED, params: interviewParams, response: { 200: view, ...staffRefusals } } },
    async (request, reply) => {
      const out = await panel(request, reply, (actor) => video.panelView(actor, request.params.interviewId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/interviews/:interviewId/video/pass",
    { schema: { tags: HIRING, summary: "Join the call, on the panel", description: "A pass for this room and this person, good for joining for five minutes. From half an hour before the interview to two hours after its end: 409 `too_early`, `over`. 503 `no_room` or `provider_down`: use the outside link.", security: SECURED, params: interviewParams, response: { 200: pass, ...staffRefusals } } },
    async (request, reply) => {
      const out = await panel(request, reply, (actor) => video.panelPass(actor, request.params.interviewId));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );

  routes.post(
    "/hire/interviews/:interviewId/video/outside",
    { schema: { tags: HIRING, summary: "Go on at the interview's outside link, or come back", description: "Everyone in the room is told. The code, the problem and the notes stay as they are.", security: SECURED, params: interviewParams, body: outsideBody, response: { 200: view, ...staffRefusals } } },
    async (request, reply) => {
      const out = await panel(request, reply, (actor) => video.panelOutside(actor, request.params.interviewId, request.body.outside));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/interviews/:interviewId/recording",
    { schema: { tags: HIRING, summary: "Begin to record the interview", description: "409 `recording_off` unless the job says so, `not_agreed` unless the candidate said yes, `recording_on` when it is being recorded. Everyone in the room sees that it is. Audited.", security: SECURED, params: interviewParams, response: { 200: view, ...staffRefusals } } },
    async (request, reply) => {
      const out = await panel(request, reply, (actor) => video.record(actor, request.params.interviewId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.delete(
    "/hire/interviews/:interviewId/recording",
    { schema: { tags: HIRING, summary: "Stop recording the interview", description: "What was recorded is kept, sealed, until its day. Audited.", security: SECURED, params: interviewParams, response: { 200: view, ...staffRefusals } } },
    async (request, reply) => {
      const out = await panel(request, reply, (actor) => video.stopRecording(actor, request.params.interviewId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  // --- recordings, for staff -----------------------------------------------------------------------

  routes.get(
    "/hire/applications/:applicationId/recordings",
    { schema: { tags: HIRING, summary: "An application's interview recordings", description: "Those one may see: all of them for who decides on the application, their own interview's for someone on its panel.", security: SECURED, params: applicationParams, response: { 200: z.object({ recordings: z.array(recording).readonly() }), ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, seesRecordings);
      if (actor === null) return;
      const out = await answer(reply, () => video.recordings(actor, request.params.applicationId));
      if (out !== REFUSED) return reply.send({ recordings: out });
    },
  );

  routes.post(
    "/hire/recordings/:recordingId/watch",
    { schema: { tags: HIRING, summary: "Watch a recording", description: "An address under the API for a video player, for this person, for ten minutes. Each one is written in the audit log.", security: SECURED, params: recordingParams, response: { 200: z.object({ path: z.string(), expiresAt: z.string() }), ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, seesRecordings);
      if (actor === null) return;
      const out = await answer(reply, () => video.watch(actor, request.params.recordingId));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );

  routes.delete(
    "/hire/recordings/:recordingId",
    { schema: { tags: HIRING, summary: "Delete a recording before its day", description: "Needs hire:decide. It cannot be undone. Audited.", security: SECURED, params: recordingParams, response: { 200: S.okResponse, ...staffRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => video.erase(actor, request.params.recordingId));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  routes.get(
    "/hire/recordings/play",
    {
      schema: {
        tags: HIRING,
        summary: "A piece of a recording, for a video player",
        description: "The address `watch` gives is the proof: a player sends no sign-in. Answers a byte range (206), at most 8 MB at a time; 404 once its ten minutes are over, the recording is gone, or its person may not see it any more.",
        querystring: z.object({ ticket: z.string().min(10).max(600) }),
        response: { 206: z.unknown(), 404: S.errorResponse, 416: S.errorResponse },
      },
    },
    async (request, reply) => {
      // No range at all is asked for as the whole, which a player takes piece by piece.
      const range = /^bytes=(\d{1,15})-(\d{1,15})?$/.exec(request.headers.range ?? "bytes=0-");
      const from = range === null ? 0 : Number(range[1]);
      const piece = await video.play(request.query.ticket, from, range?.[2] === undefined ? null : Number(range[2]));
      if (piece === null) return reply.code(404).send({ error: "not_found", message: "Open the recording again" });
      reply.header("cache-control", "no-store").header("accept-ranges", "bytes");
      if (piece.from < 0) return reply.code(416).header("content-range", `bytes */${piece.total}`).send({ error: "range" });
      return reply
        .code(206)
        .header("content-type", "video/mp4")
        .header("content-disposition", "inline")
        .header("content-range", `bytes ${piece.from}-${piece.from + piece.bytes.length - 1}/${piece.total}`)
        .send(piece.bytes as never);
    },
  );

  // --- the applicant (B25) ----------------------------------------------------------------------------

  async function own<T>(request: FastifyRequest, reply: FastifyReply, applicationId: string, fn: (account: CandidateAccount, orgId: OrgId) => Promise<T>): Promise<T | typeof REFUSED> {
    const account = await candidates.account(bearer(request));
    if (account === null) {
      await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return REFUSED;
    }
    return answer(reply, async () => fn(account, await applications.orgOf(account, applicationId)));
  }

  routes.get(
    "/candidate/applications/:applicationId/interview/video",
    { schema: { tags: APPLICANT, summary: "My interview's call", description: "Whether the room is open, who may be in it, my phone, whether it is recorded and what I said to that, and whether the call moved to its outside link.", security: SIGNED_IN, params: applicationParams, response: { 200: view, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.myView(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/video/pass",
    { schema: { tags: APPLICANT, summary: "Join my interview's call", description: "A pass for this room and me, good for joining for five minutes; from a quarter of an hour before. A second device puts out the first. 409 `recording_answer_needed`: say first whether I may be recorded.", security: SIGNED_IN, params: applicationParams, response: { 200: pass, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.myPass(account, orgId, applicationId));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/video/recording",
    { schema: { tags: APPLICANT, summary: "Say whether my interview may be recorded", description: "To the notice I read (`noticeHash`; 409 `notice_changed` when it is another by now). Either answer opens the room. No, after yes, stops the recording and deletes it.", security: SIGNED_IN, params: applicationParams, body: z.object({ agree: z.boolean(), noticeHash: z.string().max(100) }).strict(), response: { 200: view, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.answerRecording(account, orgId, applicationId, request.body));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/video/outside",
    { schema: { tags: APPLICANT, summary: "Go on at the interview's outside link, or come back", description: "For a connection the room does not hold. The panel is told; my code stays as it is.", security: SIGNED_IN, params: applicationParams, body: outsideBody, response: { 200: view, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.myOutside(account, orgId, applicationId, request.body.outside));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/interview/video/phone",
    { schema: { tags: APPLICANT, summary: "Use my phone as a second camera", description: "A link and its QR for my phone: once, for five minutes. The phone only shows its camera. One linked before is put out.", security: SIGNED_IN, params: applicationParams, response: { 200: z.object({ url: z.string(), expiresAt: z.string(), qr: z.object({ size: z.number(), modules: z.array(z.string()).readonly() }) }), ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.linkPhone(account, orgId, applicationId));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );

  routes.delete(
    "/candidate/applications/:applicationId/interview/video/phone",
    { schema: { tags: APPLICANT, summary: "Put my phone out of the call", security: SIGNED_IN, params: applicationParams, response: { 200: view, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => video.dropPhone(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId/recordings",
    { schema: { tags: APPLICANT, summary: "Recordings of my interviews", description: "That there are, and until when they are kept; after the interview too.", security: SIGNED_IN, params: applicationParams, response: { 200: z.object({ recordings: z.array(z.object({ startedAt: z.string(), keptUntil: z.string() })).readonly() }), ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (_account, orgId) => video.myRecordings(orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.delete(
    "/candidate/applications/:applicationId/recordings",
    { schema: { tags: APPLICANT, summary: "Take my yes to recording back", description: "A recording being made stops, and all there are of this application are deleted. Never paused, whatever the company's account is.", security: SIGNED_IN, params: applicationParams, response: { 200: S.okResponse, ...mineRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (_account, orgId) => video.forgetMine(orgId, applicationId));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );

  // --- their phone ---------------------------------------------------------------------------------------

  /** By a link of ours: wrong ones from one address are held back, as with an interview's code. */
  async function byLink<T>(request: FastifyRequest, reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    if (throttle.blocked(request.ip, THROTTLE)) {
      await reply.code(429).send({ error: "too_many_attempts", message: "Try again in a few minutes" });
      return REFUSED;
    }
    return answer(reply, async () => {
      try {
        return await fn();
      } catch (error) {
        if (error instanceof HireRefused && error.code === "not_found") throttle.failed(request.ip, THROTTLE);
        throw error;
      }
    });
  }

  routes.post(
    "/interview-phone/claim",
    { schema: { tags: PHONE, summary: "A phone opens the link its computer shows", description: "The link is the proof, once, for five minutes; the same phone may ask again within them. Gives the phone its own way back in, for this interview alone.", body: z.object({ link: z.string().min(10).max(600), deviceId: z.string().min(8).max(100) }).strict(), response: { 200: z.object({ phone: z.string(), title: z.string(), endsAt: z.string() }), ...phoneRefusals } } },
    async (request, reply) => {
      const out = await byLink(request, reply, () => video.claimPhone(request.body.link, request.body.deviceId, request.headers["user-agent"]));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );

  routes.post(
    "/interview-phone/pass",
    { schema: { tags: PHONE, summary: "The phone joins the call", description: "It only shows its camera: it hears and sees nothing of the call. 404 `phone_gone` once the candidate put it out.", body: z.object({ phone: z.string().min(10).max(600) }).strict(), response: { 200: pass, ...phoneRefusals } } },
    async (request, reply) => {
      const out = await byLink(request, reply, () => video.phonePass(request.body.phone));
      if (out !== REFUSED) return reply.header("cache-control", "no-store").send(out);
    },
  );
}
