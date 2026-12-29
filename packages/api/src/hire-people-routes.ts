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
import type { Candidates } from "./candidates.js";
import { HireRefused } from "./hire.js";
import type { HireInvitations } from "./hire-invites.js";
import { KEEP_DAYS, type HirePrivacy } from "./hire-privacy.js";
import { hireRefusals, hireStatus } from "./hire-routes.js";
import type { Actor, Permission } from "./staff-auth.js";

/**
 * Inviting people to a job, and how long applications are kept
 * (docs/HIRE-V2.md §10 S9, P11, B18–B20; H2d).
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

const HIRING = ["Hiring"];
const SECURED = [{ staffAuth: [] }];

const settings = z.object({
  keepDays: z.number().int().describe("How long an application is kept after a decision, as a new candidate's notice says."),
  ownKeepDays: z.number().int().nullable().describe("The company's own choice; null while it follows its privacy setting, else 180 days."),
  company: z
    .object({
      line: z.string().describe("One line for candidates, on the company's public pages once Parikshaa has verified it."),
      replyTo: z.string().nullable().describe("Where replies go for a job that names no address."),
      rejectionLine: z.string().describe("In the rejection mail of a job with no line of its own; sent once the company is verified."),
      videoDays: z.number().int().nullable().describe("How long a recorded interview is kept where the job does not say; null: thirty days."),
      logoAt: z.string().nullable().describe("When the logo was last changed; null without one."),
    })
    .describe("What the company says once for all its jobs."),
});
const jobParams = z.object({ jobId: z.string().min(1).max(80) });
const invited = z.object({ outcome: z.enum(["invited", "already_invited", "already_applied"]) });
const report = z.object({
  dryRun: z.boolean(),
  ready: z.number().int().describe("People in the sheet who can be invited."),
  invited: z.number().int(),
  alreadyInvited: z.number().int(),
  alreadyApplied: z.number().int(),
  problems: z.array(z.object({ row: z.number().int(), message: z.string() })).readonly().describe("Rows to mend. While there are any, nobody is invited."),
});

export function registerHirePeopleRoutes(
  routes: Routes,
  deps: {
    readonly invitations: HireInvitations;
    readonly privacy: HirePrivacy;
    readonly candidates: Candidates | undefined;
    readonly bearer: (request: FastifyRequest) => string | null;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  const { invitations, privacy, candidates, staff, bearer } = deps;

  /** Runs `fn` for staff who may do `permission`, answering a refusal in the company's terms. */
  async function as<T>(request: FastifyRequest, reply: FastifyReply, permission: Permission, fn: (actor: Actor) => Promise<T>): Promise<T | undefined> {
    const actor = await staff(request, reply, permission);
    if (actor === null) return undefined;
    try {
      return await fn(actor);
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return undefined;
    }
  }

  routes.get(
    "/hire/settings",
    { schema: { tags: HIRING, summary: "The company's settings for hiring", security: SECURED, response: { 200: settings, ...hireRefusals } } },
    async (request, reply) => {
      const s = await as(request, reply, "hire:review", (actor) => privacy.settings(actor));
      if (s !== undefined) return reply.send(s);
    },
  );

  routes.put(
    "/hire/settings",
    {
      schema: {
        tags: HIRING,
        summary: "Change the company's settings for hiring",
        description: "A shorter period holds for every application; a longer one only for those made from now on, as earlier candidates were told less.",
        security: SECURED,
        body: z.object({ keepDays: z.number().int().min(KEEP_DAYS.min).max(KEEP_DAYS.max).nullable() }).strict(),
        response: { 200: settings, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const s = await as(request, reply, "hire:manage", (actor) => privacy.saveSettings(actor, request.body));
      if (s !== undefined) return reply.send(s);
    },
  );

  routes.put(
    "/hire/settings/company",
    {
      schema: {
        tags: HIRING,
        summary: "What the company says to candidates, once for all its jobs",
        description: "A job's own address, line and days come before these. Needs hire:manage. Audited.",
        security: SECURED,
        body: z.object({ line: z.string().max(1000), replyTo: z.string().trim().email().max(200).nullable(), rejectionLine: z.string().max(2000), videoDays: z.number().int().nullable() }).strict(),
        response: { 200: settings, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const s = await as(request, reply, "hire:manage", (actor) => privacy.saveCompany(actor, request.body));
      if (s !== undefined) return reply.send(s);
    },
  );

  routes.put(
    "/hire/settings/logo",
    {
      bodyLimit: 200_000,
      schema: {
        tags: HIRING,
        summary: "Give the company its logo, or take it away",
        description: "A square PNG, JPEG or WebP picture of 256 to 2048 px a side and at most 100 KB, in base64; read from its bytes, and kept without anything hidden in it. Null takes it away. Needs hire:manage. Audited.",
        security: SECURED,
        body: z.object({ logo: z.string().max(140_000).nullable() }).strict(),
        response: { 200: settings, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const { logo } = request.body;
      const s = await as(request, reply, "hire:manage", (actor) => privacy.setLogo(actor, logo === null ? null : new Uint8Array(Buffer.from(logo, "base64"))));
      if (s !== undefined) return reply.send(s);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/invitations",
    {
      schema: {
        tags: HIRING,
        summary: "Invite one person to apply",
        description: "They get a mail with the job's link, open for 14 days, and apply like anyone else. Whether the address has an account is never said.",
        security: SECURED,
        params: jobParams,
        body: z.object({ name: z.string().max(200), email: z.string().max(200), phone: z.string().max(30).nullable().optional() }).strict(),
        response: { 201: invited, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const done = await as(request, reply, "hire:decide", (actor) => invitations.add(actor, request.params.jobId, request.body));
      if (done !== undefined) return reply.code(201).send(done);
    },
  );

  routes.post(
    "/hire/jobs/:jobId/invitations/import",
    {
      schema: {
        tags: HIRING,
        summary: "Invite the people in a sheet",
        description: "CSV with the columns name, email and, if known, phone; a thousand rows at most. A dry run checks the sheet and invites nobody. A sheet with a problem in any row invites nobody.",
        security: SECURED,
        params: jobParams,
        body: z.object({ csv: z.string().min(1).max(500_000), dryRun: z.boolean().default(true) }).strict(),
        response: { 200: report, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const done = await as(request, reply, "hire:decide", (actor) => invitations.import(actor, request.params.jobId, request.body.csv, request.body.dryRun));
      if (done !== undefined) return reply.send(done);
    },
  );

  if (candidates === undefined) return;
  routes.get(
    "/candidate/invitations",
    {
      schema: {
        tags: ["Applicant"],
        summary: "Companies that invited me to apply",
        description: "By the address I signed in with. To take one up, apply to its job: the invitation becomes the application.",
        security: [{ candidateAuth: [] }],
        response: {
          200: z.object({
            invitations: z
              .array(
                z.object({
                  id: z.string(),
                  company: z.object({ name: z.string(), publicId: z.string(), verified: z.boolean() }),
                  job: z.object({ title: z.string(), code: z.string() }),
                  invitedAt: z.string(),
                }),
              )
              .readonly(),
          }),
          ...hireRefusals,
        },
      },
    },
    async (request, reply) => {
      const account = await candidates.account(bearer(request));
      if (account === null) return reply.code(401).send({ error: "unauthenticated", message: "Sign in again" });
      return reply.send({ invitations: await invitations.mine(account) });
    },
  );
}
