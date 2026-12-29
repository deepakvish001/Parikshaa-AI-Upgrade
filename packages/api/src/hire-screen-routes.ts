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
import { HireRefused } from "./hire.js";
import { MAX_BULK } from "./hire-pipeline.js";
import { hireRefusals, hireStatus } from "./hire-routes.js";
import type { HireScreening } from "./hire-screen.js";
import type { Actor, Permission } from "./staff-auth.js";

/** Asking for the AI's reading of applications (docs/HIRE-V2.md §4, §10 S15, S17; H3). The reading itself is in the application's view. */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;

export function registerHireScreenRoutes(
  routes: Routes,
  deps: {
    readonly screening: HireScreening;
    readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null>;
  },
): void {
  /** Runs `fn`, answering a refusal in the company's terms. */
  async function answer<T>(reply: FastifyReply, fn: () => Promise<T>): Promise<T | undefined> {
    try {
      return await fn();
    } catch (error) {
      if (!(error instanceof HireRefused)) throw error;
      await reply.code(hireStatus[error.code]).send({ error: error.code, message: error.message, ...(error.problems.length > 0 ? { problems: error.problems } : {}) });
      return undefined;
    }
  }

  routes.post(
    "/hire/jobs/:jobId/applications/screen",
    {
      schema: {
        tags: ["Hiring"],
        summary: "Have the AI read applications against the job",
        description:
          "Up to 200 at a time, and at most the job's daily number. Each reading appears on its application within a few minutes, with the resume's own words for every skill; it moves nobody. Left out: those who asked for a person to read theirs without AI. Until Parikshaa verifies the company there are none.",
        security: [{ staffAuth: [] }],
        params: z.object({ jobId: z.string().min(1).max(80) }),
        body: z.object({ ids: z.array(z.string().min(1).max(80)).min(1).max(MAX_BULK) }).strict(),
        response: {
          202: z.object({
            done: z.array(z.string()).readonly().describe("The applications queued."),
            refused: z.array(z.object({ id: z.string(), reason: z.string().describe("not_found, not_active, ai_opt_out or waiting (a reading is on its way).") })).readonly(),
          }),
          ...hireRefusals,
        },
      },
    },
    async (request, reply) => {
      const actor = await deps.staff(request, reply, "hire:decide");
      if (actor === null) return;
      const out = await answer(reply, () => deps.screening.request(actor, request.params.jobId, request.body.ids));
      if (out !== undefined) return reply.code(202).send(out);
    },
  );
}
