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
import type { CandidateAccount } from "@parikshaa/store";
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import { LONGEST_MESSAGE, type ApplyInput, type HireApplications } from "./hire-apply.js";
import { hireRefusal, roundKind, screeningQuestion } from "./hire-routes.js";
import { RateLimiter } from "./rate-limit.js";
import * as S from "./schemas.js";

/**
 * Applying, for candidates (docs/HIRE-V2.md §2, §10 F7, F25; H2b): the public
 * job and careers pages' data under `/hire/public/` (never under `/jobs` or
 * `/careers`, which are the pages' own addresses), and a candidate's
 * applications under `/candidate/applications`.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const JOBS = ["Jobs"];
const APPLICANT = ["Applicant"];
const OPEN: { candidateAuth: never[] }[] = [];
const SIGNED_IN = [{ candidateAuth: [] }];
const refusals = { 401: S.errorResponse, 404: S.errorResponse, 409: hireRefusal, 422: hireRefusal, 429: hireRefusal, 503: S.errorResponse } as const;
const STATUS = { not_found: 404, invalid: 422, limit: 429, conflict: 409, unavailable: 503 } as const;

const workMode = z.enum(["onsite", "hybrid", "remote"]);
const employment = z.enum(["full_time", "internship", "contract"]);
const companyView = z.object({ name: z.string(), publicId: z.string(), verified: z.boolean().describe("Parikshaa has checked this employer."), line: z.string().describe("The company's own line for candidates; empty without one, or until it is verified."), logo: z.string().nullable().describe("The logo's address under the API; null without one, or until the company is verified."), city: z.string().describe("Empty until the company says, and until it is verified."), people: z.number().int().nullable().describe("About how many work there; null as `city` is empty.") });
const shownPay = z.object({ minLpa: z.number().nullable(), maxLpa: z.number().nullable() }).nullable().describe("Null when the company does not show it.");
const contact = z.object({ name: z.string(), email: z.string() });

const notice = z.object({
  version: z.string(),
  en: z.array(z.string()).readonly(),
  hi: z.array(z.string()).readonly(),
  hash: z.string().describe("Send it back when applying: it records which notice was agreed to."),
  keepDays: z.number().int(),
  contacts: z.object({ company: contact.nullable(), parikshaa: contact }),
});

const level = S.testLevel.nullable().describe("How strictly a test is watched: secure, strict (full screen, one device, pictures of the screen) or maximum (and a phone as a second camera). Null: as the test itself says, or not a test.");
const aiRule = z.enum(["off", "limited", "allowed"]).nullable().describe("Whether AI may be used in the round; null where the company has not said.");

const publicJob = z.object({
  company: companyView,
  code: z.string(),
  title: z.string(),
  department: z.string(),
  location: z.string(),
  workMode,
  employment,
  expMin: z.number().int(),
  expMax: z.number().int().nullable(),
  ctc: shownPay,
  openings: z.number().int(),
  applyBy: z.string().nullable().describe("The last day to apply (YYYY-MM-DD), until 23:59 India time."),
  skillsMust: z.array(z.string()).readonly(),
  skillsNice: z.array(z.string()).readonly(),
  description: z.string(),
  noteToCandidates: z.string(),
  questions: z.array(screeningQuestion).readonly().describe("Asked on applying. A question with `knockout` ends the application when the answer misses it."),
  steps: z.array(z.object({ kind: roundKind, title: z.string(), aiRule, level })).readonly(),
  accepting: z.boolean(),
  notAccepting: z.enum(["paused", "closed", "past_apply_by", "full"]).nullable(),
  noindex: z.boolean().describe("Ask search engines not to list the page: the employer is not verified yet."),
  notice,
});

const careers = z.object({
  company: companyView,
  noindex: z.boolean(),
  jobs: z
    .array(
      z.object({
        code: z.string(),
        title: z.string(),
        location: z.string(),
        workMode,
        employment,
        expMin: z.number().int(),
        expMax: z.number().int().nullable(),
        ctc: shownPay,
        publishedAt: z.string().nullable(),
      }),
    )
    .readonly(),
});

/** A whole college may search from one address: the first pages come at once, then a few a second. */
const FINDS_FROM_ONE_NETWORK = { burst: 120, perSecond: 4 } as const;
const words = (max: number) => z.string().trim().max(max);
const findQuery = z.object({
  q: words(100).default("").describe("Words, each somewhere in the job's title, its company, its place or its skills."),
  place: words(80).default(""),
  mode: workMode.optional(),
  years: z.coerce.number().int().min(0).max(60).optional().describe("The years of experience I have."),
  skill: z.union([words(40).min(1), z.array(words(40).min(1)).max(5)]).default([]).describe("A skill the job names, whole. More than one: all of them."),
  page: z.coerce.number().int().min(1).max(50).default(1),
});
const foundJob = z.object({
  company: z.object({ name: z.string(), publicId: z.string() }),
  code: z.string(),
  title: z.string(),
  location: z.string(),
  workMode,
  employment,
  expMin: z.number().int(),
  expMax: z.number().int().nullable(),
  ctc: shownPay,
  openings: z.number().int(),
  skills: z.array(z.string()).readonly(),
  applyBy: z.string().nullable(),
  publishedAt: z.string(),
});

const company = z.string().min(3).max(40).describe("The company's Parikshaa ID, such as PKC-7K2M9Q.");
const code = z.string().min(4).max(12).describe("The job's code within the company.");

const applyBody = z
  .object({
    company,
    code,
    answers: z.record(z.string().max(40), z.union([z.string().max(1000), z.number().finite()])).default({}),
    noticeHash: z.string().max(100),
    adult: z.boolean().describe("I am 18 or older."),
    aiOptOut: z.boolean().default(false).describe("Have a person read my application without AI."),
    shareLearn: z.boolean().default(false).describe("Show the company my Learn record (GET /candidate/learn says what is in it) until I stop. Does nothing where I have none."),
    deviceReady: z.boolean().nullable().default(null).describe("A laptop with a webcam is available for the test. Never a reason to turn anyone down."),
    source: z.enum(["link", "careers", "referral"]).default("link"),
    sourceTag: z
      .string()
      .trim()
      .max(40)
      .regex(/^[A-Za-z0-9_-]*$/, "Letters, digits, - and _")
      .nullable()
      .default(null)
      .describe("Where the link was shared (`?src=`): linkedin, naukri, whatsapp…"),
    referrer: z.string().trim().max(200).nullable().default(null).describe("Who referred them, for a referral."),
  })
  .strict();

const stepState = z.enum(["waiting", "your_turn", "done", "not_moving_forward"]);
export const myApplication = z.object({
  id: z.string(),
  company: z.object({ name: z.string(), publicId: z.string(), paused: z.boolean().describe("Parikshaa has paused this company's account: nothing moves until it is resumed.") }),
  job: z.object({ title: z.string(), code: z.string().nullable(), location: z.string(), closed: z.boolean() }),
  appliedAt: z.string(),
  status: z.enum(["in_progress", "not_moving_forward", "withdrawn", "hired", "joined", "did_not_join"]),
  decidedAt: z.string().nullable(),
  steps: z.array(z.object({ kind: roundKind, title: z.string(), state: stepState, current: z.boolean(), aiRule, level })).readonly(),
  test: z
    .object({ opensAt: z.string(), closesAt: z.string(), minutes: z.number(), started: z.boolean(), level: S.testLevel.optional().describe("How strictly it is watched, where the round says: strict and maximum need a laptop or computer, maximum a phone too.") })
    .nullable()
    .describe("The test waiting for me now. Opened with POST /candidate/applications/{id}/test, signed in: it has no link."),
  aiInterview: z
    .object({ closesAt: z.string(), minutes: z.number(), questions: z.number(), started: z.boolean() })
    .nullable()
    .describe("The AI interview waiting for me now. Begun with POST /candidate/applications/{id}/ai-interview/start."),
  interview: z
    .object({ state: z.enum(["choose", "asked", "scheduled"]), scheduledAt: z.string().nullable(), minutes: z.number() })
    .nullable()
    .describe("The interview I am to choose a time for, or come to. More at GET /candidate/applications/{id}/interview."),
  offer: z
    .object({ state: z.enum(["open", "accepted"]), expiresOn: z.string(), joiningDate: z.string().nullable() })
    .nullable()
    .describe("The offer I am to answer, or have accepted. What it says is at GET /candidate/applications/{id}/offer."),
  timeline: z.array(z.object({ at: z.string(), kind: z.string() })).readonly(),
  noteToCandidates: z.string().describe("What the company wrote to every applicant of the job."),
  messages: z
    .array(z.object({ at: z.string(), by: z.enum(["me", "company"]), text: z.string() }))
    .readonly()
    .describe("What the company and I wrote to each other about this application, oldest first."),
  canWrite: z.boolean().describe("Whether I can write to the company now: POST /candidate/applications/{id}/messages."),
  questions: z
    .array(z.object({ id: z.string(), question: z.string(), askedAt: z.string(), answerBy: z.string(), answer: z.string().nullable(), answeredAt: z.string().nullable(), open: z.boolean() }))
    .readonly()
    .describe("What the company asked me, oldest first. Answer an open one with POST /candidate/applications/{id}/questions/{questionId}/answer."),
  canWithdraw: z.boolean(),
});
const applicationParams = z.object({ applicationId: z.string().min(1).max(80) });

const REFUSED = Symbol("refused");

export function registerHireApplyRoutes(
  routes: Routes,
  deps: { readonly applications: HireApplications; readonly candidates: Candidates; readonly bearer: (request: FastifyRequest) => string | null },
): void {
  const { applications, candidates, bearer } = deps;
  const finding = new RateLimiter(FINDS_FROM_ONE_NETWORK);

  /** Runs `fn`, answering a refusal in Hire's terms (and then returning REFUSED). */
  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | typeof REFUSED> {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(STATUS[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return REFUSED;
    }
  }

  const signedIn = async (request: FastifyRequest, reply: FastifyReply): Promise<CandidateAccount | null> => {
    const found = await candidates.account(bearer(request));
    if (found === null) await reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
    return found;
  };

  routes.get(
    "/hire/public/jobs/:company/:code",
    {
      schema: {
        tags: JOBS,
        summary: "A job's page",
        description: "Anyone may read a published job. A draft, a held job, or any job of a suspended company is not found.",
        security: OPEN,
        params: z.object({ company, code }),
        response: { 200: publicJob, ...refusals },
      },
    },
    async (request, reply) => {
      const job = await answer(reply, () => applications.publicJob(request.params.company, request.params.code));
      // The store's readonly arrays are the schema's arrays; the cast says only that.
      if (job !== REFUSED) return reply.send(job as z.infer<typeof publicJob>);
    },
  );

  routes.get(
    "/hire/public/jobs",
    {
      schema: {
        tags: JOBS,
        summary: "Find a job",
        description:
          "Every company's open jobs, newest first, twenty a page: only companies Parikshaa has checked, only jobs that take applications now, and never one its company keeps off the list. Says nothing the job's own page does not.",
        security: OPEN,
        querystring: findQuery,
        response: { 200: z.object({ jobs: z.array(foundJob).readonly(), more: z.boolean().describe("There is another page.") }), ...refusals },
      },
    },
    async (request, reply) => {
      const turn = finding.take(request.ip);
      if (!turn.ok) return reply.code(429).header("retry-after", String(turn.retryAfterSeconds)).send({ error: "too_many", message: "Too many searches at once. Try again in a minute" });
      const { q, place, mode, years, skill, page } = request.query;
      const found = await answer(reply, () => applications.find({ words: q, place: place === "" ? null : place, workMode: mode ?? null, years: years ?? null, skills: typeof skill === "string" ? [skill] : skill, page }));
      if (found !== REFUSED) return reply.send(found);
    },
  );

  routes.get(
    "/hire/public/careers/:company",
    {
      schema: { tags: JOBS, summary: "A company's open jobs", security: OPEN, params: z.object({ company }), response: { 200: careers, ...refusals } },
    },
    async (request, reply) => {
      const page = await answer(reply, () => applications.careers(request.params.company));
      if (page !== REFUSED) return reply.send(page);
    },
  );

  routes.get(
    "/hire/public/careers/:company/logo",
    { schema: { tags: JOBS, summary: "A company's logo, as an image", security: OPEN, params: z.object({ company }), querystring: z.object({ v: z.string().max(20).optional() }) } },
    async (request, reply) => {
      const found = await answer(reply, () => applications.logo(request.params.company));
      if (found === REFUSED) return;
      return reply
        .type(found.mime)
        .header("content-security-policy", "default-src 'none'")
        .header("x-content-type-options", "nosniff")
        // The address carries the version: a new logo has a new address.
        .header("cache-control", request.query.v === undefined ? "public, max-age=300" : "public, max-age=31536000, immutable")
        .send(Buffer.from(found.bytes));
    },
  );

  routes.get(
    "/candidate/applications",
    {
      schema: {
        tags: APPLICANT,
        summary: "My applications, at every company",
        description: "Where each stands, step by step. Never a score, a note or anything about other applicants.",
        security: SIGNED_IN,
        response: { 200: z.object({ applications: z.array(myApplication).readonly() }), ...refusals },
      },
    },
    async (request, reply) => {
      const account = await signedIn(request, reply);
      if (account === null) return;
      return reply.send({ applications: await applications.mine(account) });
    },
  );

  routes.post(
    "/candidate/applications",
    {
      schema: {
        tags: APPLICANT,
        summary: "Apply to a job",
        description:
          "Sends the profile and resume on file as they are now, with the answers. 409 with `problems`: `notice_changed` (read the notice again), `already_applied`, `reapply_later`, `full`, `closed`, `past_apply_by`, `paused`. 422: an answer, the name or the resume is missing. 429: twenty applications today already.",
        security: SIGNED_IN,
        body: applyBody,
        response: { 201: z.object({ id: z.string(), status: z.enum(["active", "rejected"]).describe("rejected: an answer missed a knockout question.") }), ...refusals },
      },
    },
    async (request, reply) => {
      const account = await signedIn(request, reply);
      if (account === null) return;
      const made = await answer(reply, () => applications.apply(account, request.body as ApplyInput));
      if (made !== REFUSED) return reply.code(201).send(made);
    },
  );

  routes.get(
    "/candidate/applications/:applicationId",
    { schema: { tags: APPLICANT, summary: "One of my applications", security: SIGNED_IN, params: applicationParams, response: { 200: myApplication, ...refusals } } },
    async (request, reply) => {
      const account = await signedIn(request, reply);
      if (account === null) return;
      const one = await answer(reply, () => applications.one(account, request.params.applicationId));
      if (one !== REFUSED) return reply.send(one);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/messages",
    {
      schema: {
        tags: APPLICANT,
        summary: "Write to the company about my application",
        description: "The company reads it with the application, and a mail tells the job's managers. Up to ten a day; not once the application is over.",
        security: SIGNED_IN,
        params: applicationParams,
        body: z.object({ text: z.string().min(1).max(LONGEST_MESSAGE) }),
        response: { 200: myApplication, ...refusals },
      },
    },
    async (request, reply) => {
      const account = await signedIn(request, reply);
      if (account === null) return;
      const done = await answer(reply, () => applications.write(account, request.params.applicationId, request.body.text));
      if (done !== REFUSED) return reply.send(done);
    },
  );

  routes.post(
    "/candidate/applications/:applicationId/withdraw",
    {
      schema: {
        tags: APPLICANT,
        summary: "Withdraw an application",
        description: "The company takes it no further, and it is erased within 30 days. Cannot be undone; applying again later is a new application.",
        security: SIGNED_IN,
        params: applicationParams,
        response: { 200: myApplication, ...refusals },
      },
    },
    async (request, reply) => {
      const account = await signedIn(request, reply);
      if (account === null) return;
      const done = await answer(reply, () => applications.withdraw(account, request.params.applicationId));
      if (done !== REFUSED) return reply.send(done);
    },
  );
}
