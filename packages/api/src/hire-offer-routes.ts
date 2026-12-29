import type {
  FastifyBaseLogger,
  FastifyInstance,
  FastifyReply,
  FastifyRequest,
  RawReplyDefaultExpression,
  RawRequestDefaultExpression,
  RawServerDefault,
} from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { OrgId } from "@parikshaa/core";
import type { CandidateAccount } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireApplications } from "./hire-apply.js";
import type { HireOffers } from "./hire-offers.js";
import { MAX_TEXT } from "./hire-pipeline.js";
import { hireRefusal, hireRefusals, hireStatus } from "./hire-routes.js";
import type { HireStaffMail } from "./hire-staff-mail.js";
import * as S from "./schemas.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * Offers and joining (docs/HIRE-V2.md §10 S13, P13, P17, B30–B33; H4c): the
 * company's side under `/hire/`, the candidate's under
 * `/candidate/applications/`, signed in. Reading changes nothing.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const APPLICANT = ["Applicant"];
const SECURED = [{ staffAuth: [] }];
const SIGNED_IN = [{ candidateAuth: [] }];
const REFUSED = Symbol("refused");

const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });
const day = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "A date as YYYY-MM-DD");
const offerStatus = z.enum(["sent", "accepted", "declined", "withdrawn", "expired"]);
const declineReason = z.enum(["ctc", "another_offer", "location", "joining_date", "personal", "other"]);
const terms = {
  id: z.string(),
  title: z.string(),
  ctcLpa: z.number().describe("The pay a year, in lakh, all included."),
  fixedLpa: z.number().nullable(),
  variableLpa: z.number().nullable(),
  joiningDate: z.string().nullable(),
  location: z.string(),
  expiresOn: z.string().describe("The last day to answer, to its end in India."),
  note: z.string(),
  status: offerStatus,
  respondedAt: z.string().nullable(),
};
const offerView = z.object({
  ...terms,
  declineReason: declineReason.nullable(),
  createdBy: z.string(),
  createdAt: z.string(),
  openings: z.number(),
  filled: z.number().describe("How many of the job's openings are taken by people hired. When all are, the job can be closed and the rest told."),
});
const myOffer = z.object({ ...terms, company: z.string() });
const applicantRefusals = { 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal } as const;

export function registerHireOfferRoutes(
  routes: Routes,
  deps: {
    readonly offers: HireOffers;
    readonly mornings: HireStaffMail;
    readonly applications: HireApplications;
    readonly candidates: Candidates;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { offers, mornings, applications, candidates, bearer, staff } = deps;

  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }
  const letter = (reply: FastifyReply, file: Uint8Array) =>
    reply.header("content-type", "application/pdf").header("cache-control", "private, no-store").header("content-disposition", 'attachment; filename="offer.pdf"').send(Buffer.from(file) as never);

  // --- the company -----------------------------------------------------------------------------

  routes.post(
    "/hire/applications/:applicationId/offer",
    {
      schema: {
        tags: HIRING,
        summary: "Make an offer",
        description:
          "To someone in the offer round. They are told by mail, read it signed in, and answer once. It cannot be changed: withdraw it and make another. Where the job has a final check, it must have been held. Needs hire:offer and a verified company.",
        security: SECURED,
        params: applicationParams,
        body: z
          .object({
            title: z.string().max(200).optional().describe("What the job is called on the letter; the job's title unless given."),
            ctcLpa: z.number().positive(),
            fixedLpa: z.number().min(0).nullable().optional(),
            variableLpa: z.number().min(0).nullable().optional(),
            joiningDate: day.nullable().optional(),
            location: z.string().max(200).optional(),
            expiresOn: day,
            note: z.string().max(MAX_TEXT).optional(),
          })
          .strict(),
        response: { 201: offerView, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:offer");
      if (actor === null) return;
      const out = await answer(reply, () => offers.send(actor, request.params.applicationId, request.body));
      if (out !== REFUSED) return reply.code(201).send(out);
    },
  );

  routes.get(
    "/hire/applications/:applicationId/offer",
    { schema: { tags: HIRING, summary: "An application's latest offer", description: "For those who decide on it.", security: SECURED, params: applicationParams, response: { 200: offerView, ...hireRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => offers.offer(actor, request.params.applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/hire/applications/:applicationId/offer/letter",
    { schema: { tags: HIRING, summary: "The offer as a letter (PDF)", security: SECURED, params: applicationParams, response: { 200: z.any(), ...hireRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => offers.letter(actor, request.params.applicationId));
      if (out !== REFUSED) return letter(reply, out);
    },
  );

  routes.post(
    "/hire/applications/:applicationId/offer/withdraw",
    { schema: { tags: HIRING, summary: "Withdraw an offer nobody has answered", description: "The candidate is told.", security: SECURED, params: applicationParams, response: { 200: offerView, ...hireRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:offer");
      if (actor === null) return;
      const out = await answer(reply, () => offers.withdraw(actor, request.params.applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/applications/:applicationId/outcome",
    {
      schema: {
        tags: HIRING,
        summary: "Mark someone hired, joined, or that they did not join",
        description: "Hired once they have accepted; joined from their joining date on. `did_not_join` frees the opening. The reason is for those who decide on the application.",
        security: SECURED,
        params: applicationParams,
        body: z.object({ outcome: z.enum(["hired", "joined", "did_not_join"]), reason: z.string().max(MAX_TEXT).default("") }).strict(),
        response: { 200: offerView, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:offer");
      if (actor === null) return;
      const out = await answer(reply, () => offers.mark(actor, request.params.applicationId, request.body.outcome, request.body.reason));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/close-and-tell",
    {
      schema: {
        tags: HIRING,
        summary: "Close the job and turn down everyone still going",
        description: "With the polite mail a day later, unless `tell` is false. Those with an offer out or accepted are left, and counted in `offered`. Needs hire:manage and hire:decide.",
        security: SECURED,
        params: z.object({ jobId: z.string().min(1).max(80) }),
        body: z.object({ tell: z.boolean().default(true) }).strict(),
        response: { 200: z.object({ rejected: z.number(), offered: z.number() }), ...hireRefusals },
      },
    },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => offers.closeAndTell(actor, request.params.jobId, request.body.tell));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/hire/morning-mail",
    { schema: { tags: HIRING, summary: "Whether I get the morning mail about my jobs", security: SECURED, response: { 200: z.object({ on: z.boolean() }), ...hireRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:review");
      if (actor === null) return;
      return reply.send({ on: await mornings.morningOf(actor) });
    },
  );

  routes.put(
    "/hire/morning-mail",
    { schema: { tags: HIRING, summary: "Turn my morning mail on or off", security: SECURED, body: z.object({ on: z.boolean() }).strict(), response: { 200: z.object({ on: z.boolean() }), ...hireRefusals } } },
    async (request, reply) => {
      const actor = await staff(request, reply, "hire:review");
      if (actor === null) return;
      return reply.send({ on: await mornings.setMorning(actor, request.body.on) });
    },
  );

  // --- the candidate ------------------------------------------------------------------------------

  async function own<T>(request: FastifyRequest, reply: FastifyReply, applicationId: string, fn: (account: CandidateAccount, orgId: OrgId) => Promise<T>): Promise<T | typeof REFUSED> {
    const account = await candidates.account(bearer(request));
    if (account === null) {
      await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return REFUSED;
    }
    return answer(reply, async () => fn(account, await applications.orgOf(account, applicationId)));
  }

  routes.get(
    "/candidate/applications/:applicationId/offer",
    { schema: { tags: APPLICANT, summary: "My offer", security: SIGNED_IN, params: applicationParams, response: { 200: myOffer, ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => offers.myOffer(account, orgId, applicationId));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId/offer/letter",
    { schema: { tags: APPLICANT, summary: "My offer as a letter (PDF)", security: SIGNED_IN, params: applicationParams, response: { 200: z.any(), ...applicantRefusals } } },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => offers.myLetter(account, orgId, applicationId));
      if (out !== REFUSED) return letter(reply, out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/offer/answer",
    {
      schema: {
        tags: APPLICANT,
        summary: "Accept or decline my offer",
        description: "Once: it cannot be taken back here. Needs the code from POST /candidate/step-up. 409 `code` when it is not right, `expired` after the last day, `answered` when it has been.",
        security: SIGNED_IN,
        params: applicationParams,
        body: z.object({ offerId: z.string().max(80), accept: z.boolean(), reason: declineReason.optional(), code: z.string().max(12) }).strict(),
        response: { 200: myOffer, ...applicantRefusals },
      },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => offers.answer(account, orgId, applicationId, request.body));
      if (out !== REFUSED) return reply.send(out);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/joining",
    {
      schema: {
        tags: APPLICANT,
        summary: "Say that I am coming, or that I want to talk before I join",
        description: "After I have accepted. The company is told at once when I want to talk.",
        security: SIGNED_IN,
        params: applicationParams,
        body: z.object({ coming: z.boolean(), note: z.string().max(MAX_TEXT).default("") }).strict(),
        response: { 200: S.okResponse, ...applicantRefusals },
      },
    },
    async (request, reply) => {
      const { applicationId } = request.params;
      const out = await own(request, reply, applicationId, (account, orgId) => offers.joining(account, orgId, applicationId, request.body.coming, request.body.note));
      if (out !== REFUSED) return reply.send({ ok: true });
    },
  );
}
