import type { FastifyBaseLogger, FastifyInstance, FastifyReply, FastifyRequest, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import type { HirePlace } from "./hire-place.js";
import { HireRefused } from "./hire.js";
import { hireRefusals, hireStatus } from "./hire-routes.js";
import type { Actor, Permission } from "./staff-auth.js";

/** The company's city, size and careers address, in Hiring's settings. */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression, RawReplyDefaultExpression, FastifyBaseLogger, ZodTypeProvider>;
const TAGS = ["Hiring"];
const SECURED = [{ staffAuth: [] }];

const place = z.object({
  city: z.string().describe("Empty until it is written."),
  people: z.number().int().nullable().describe("About how many work there."),
  address: z.string().nullable().describe("Of the careers page, /careers/{address}; null until one is picked."),
  mayChoose: z.boolean().describe("Whether an address can be picked now: there is none, and Parikshaa has verified the company."),
});

export function registerHirePlaceRoutes(
  routes: Routes,
  deps: { readonly place: HirePlace; readonly staff: (request: FastifyRequest, reply: FastifyReply, permission: Permission | null) => Promise<Actor | null> },
): void {
  async function as<T>(request: FastifyRequest, reply: FastifyReply, permission: Permission, fn: (actor: Actor) => Promise<T>): Promise<T | undefined> {
    const actor = await deps.staff(request, reply, permission);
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
    "/hire/settings/place",
    { schema: { tags: TAGS, summary: "Where the company is, its size, and its careers address", security: SECURED, response: { 200: place, ...hireRefusals } } },
    async (request, reply) => {
      const out = await as(request, reply, "hire:review", (actor) => deps.place.mine(actor));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.put(
    "/hire/settings/place",
    {
      schema: {
        tags: TAGS,
        summary: "Say where the company is and its size",
        description: "On its careers page and its jobs, once Parikshaa has verified the company. Plain words: no links.",
        security: SECURED,
        body: z.object({ city: z.string().max(200), people: z.number().int().min(1).max(5_000_000).nullable() }).strict(),
        response: { 200: place, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, "hire:manage", (actor) => deps.place.save(actor, request.body));
      if (out !== undefined) return reply.send(out);
    },
  );

  routes.post(
    "/hire/settings/address",
    {
      schema: {
        tags: TAGS,
        summary: "Pick the careers page's short address",
        description: "Once, and only by a verified company; Parikshaa can change it on request. An address is never given to another company.",
        security: SECURED,
        body: z.object({ address: z.string().max(100) }).strict(),
        response: { 200: place, ...hireRefusals },
      },
    },
    async (request, reply) => {
      const out = await as(request, reply, "hire:manage", (actor) => deps.place.choose(actor, request.body.address));
      if (out !== undefined) return reply.send(out);
    },
  );
}
