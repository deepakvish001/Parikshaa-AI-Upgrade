import type { FastifyInstance, FastifyBaseLogger, RawReplyDefaultExpression, RawRequestDefaultExpression, RawServerDefault } from "fastify";
import type { ZodTypeProvider } from "fastify-type-provider-zod";
import { z } from "zod";
import { RateLimiter } from "./rate-limit.js";

/**
 * Faults of a page in a learner's or a staff member's browser (packages/brand/src/fault-report.ts), into the server's
 * log, and with it to Sentry (sentry.ts). Open to anyone, as a page may break before anyone signs in; so what it
 * takes has no room for prose: names of ours, numbers, and an engine's own sentence only when it is one of a few known
 * by heart. Whoever sends anything else is told 400, and nothing is written.
 */

type Routes = FastifyInstance<RawServerDefault, RawRequestDefaultExpression<RawServerDefault>, RawReplyDefaultExpression<RawServerDefault>, FastifyBaseLogger, ZodTypeProvider>;

const NAME = "[A-Za-z_$][\\w$]{0,60}";
/** What engines say of a mistake in our code: names in it, never a value. Any other message is dropped by the page and refused here. */
export const KNOWN = new RegExp(
  `^(?:Cannot (?:read|set) properties of (?:undefined|null) \\((?:reading|setting) '${NAME}'\\)` +
    `|(?:${NAME}\\.){0,6}${NAME} is not (?:a function|defined|a constructor|iterable)` +
    `|(?:undefined|null) is not an object \\(evaluating '(?:${NAME}\\.){0,6}${NAME}'\\)` +
    `|(?:${NAME}\\.){0,6}${NAME} is (?:undefined|null)` +
    `|Maximum call stack size exceeded|too much recursion)$`,
);

export const clientError = z
  .object({
    app: z.enum(["web", "console"]),
    type: z.string().regex(/^[A-Za-z]{1,40}$/),
    said: z.string().max(200).regex(KNOWN).optional(),
    /** The screen: words of the address, never a name or a code in it. */
    area: z.string().regex(/^[a-z-]{0,30}(?:\/[a-z-]{1,30})?$/),
    browser: z.string().regex(/^(?:Chrome|Edge|Firefox|Safari|Other)(?: \d{1,4})?$/),
    build: z.string().regex(/^[0-9a-f]{7,40}$/).optional(),
    frames: z
      .array(
        z.object({
          fn: z.string().regex(/^[\w$.<> ]{1,80}$/).optional(),
          file: z.string().regex(/^\/(?:console\/)?assets\/[\w.-]{1,100}\.js$/),
          line: z.number().int().min(1).max(10_000_000),
          col: z.number().int().min(0).max(100_000_000),
        }).strict(),
      )
      .min(1)
      .max(12),
  })
  .strict();

/** One address: ten at once, then one in ten seconds. A page sends five at most. */
const LIMIT = { perSecond: 0.1, burst: 10 };

export function registerClientErrorRoutes(routes: Routes): void {
  const limiter = new RateLimiter(LIMIT);
  routes.post(
    "/client-errors",
    {
      bodyLimit: 8 * 1024,
      schema: {
        tags: ["Institution"],
        summary: "A page's own fault, for whoever looks after the site",
        description: "Open. Sent by our pages when their code fails: the kind of error, where in our files, which screen and browser. Never a message with a value in it, an address or a name. 204 always, also when it was one too many and was not kept.",
        security: [],
        body: clientError,
        response: { 204: z.null() },
      },
    },
    async (request, reply) => {
      if (limiter.take(request.ip).ok) {
        const { app, type, said, area, browser, build, frames } = request.body;
        request.log.error({ err: { type, frames, ...(said === undefined ? {} : { said }) }, app, area, browser, ...(build === undefined ? {} : { build }) }, "a page failed");
      }
      return reply.code(204).send(null);
    },
  );
}
