import { timingSafeEqual } from "node:crypto";
import Fastify, { type FastifyInstance } from "fastify";
import { z } from "zod";
import { execute, MAX_LIMITS, MAX_TESTS, MAX_TESTS_WITH_WALL, MAX_WALL_MS, SlotUnclean, type RunRequest, type SandboxOptions, type Slot } from "./execute.js";
import { LANGUAGES } from "./languages.js";

/**
 * The runner's HTTP face. One route, behind a shared token, reachable only on
 * the internal network the API shares with it.
 *
 * Runs are bounded two ways. Each slot is one uid and runs one program at a
 * time, so a run never shares a uid with another; and the queue in front of
 * the slots has a ceiling, past which the runner answers 503 rather than
 * accumulating work it will not finish in time.
 *
 * Slots are handed out in turn, and a slot whose uid still owns processes
 * after a run (`SlotUnclean`) is taken out of service: that request answers
 * 500, the next ones go to the other slots, and once none is left the runner
 * answers 503 and /health says so. On staging (1 Dec 2026) the last slot freed
 * was always the next one taken, so one unclean slot failed nearly every
 * request that came one at a time, as an import's do.
 */

// The request's limits (execute.ts, where the API reads them too): 100 tests, or 4,000 with a stop rule's wallMs.
export { MAX_TESTS, MAX_TESTS_WITH_WALL, MAX_WALL_MS };

const runBody = (languages: readonly [string, ...string[]]) => z.object({
  language: z.enum(languages),
  source: z.string().max(256 * 1024),
  tests: z
    .array(
      z.object({
        id: z.string().min(1).max(100),
        input: z.string().max(1024 * 1024),
        expected: z.string().max(1024 * 1024),
      }),
    )
    .max(MAX_TESTS_WITH_WALL),
  stop: z
    .object({
      afterFailures: z.number().int().min(1).max(MAX_TESTS_WITH_WALL).optional(),
      groups: z.array(z.object({ from: z.number().int().min(1), to: z.number().int().min(1) })).max(50).optional(),
      wallMs: z.number().int().min(100).max(MAX_WALL_MS).optional(),
      timeLimits: z.number().int().min(1).max(MAX_TESTS_WITH_WALL).optional(),
    })
    .optional(),
  limits: z
    .object({
      timeMs: z.number().int().positive().max(MAX_LIMITS.timeMs).optional(),
      memoryMb: z.number().int().positive().max(MAX_LIMITS.memoryMb).optional(),
    })
    .optional(),
  checker: z
    .discriminatedUnion("kind", [
      z.object({ kind: z.literal("exact") }),
      z.object({ kind: z.literal("tokens") }),
      z.object({ kind: z.literal("numbers"), tolerance: z.number().min(0).max(1) }),
      z.object({ kind: z.literal("unordered") }),
      z.object({ kind: z.literal("json"), tolerance: z.number().min(0).max(1), unordered: z.enum(["none", "top", "deep"]) }),
      z.object({ kind: z.literal("custom"), source: z.string().min(1).max(64 * 1024) }),
    ])
    .optional(),
  resultMarker: z.string().min(4).max(64).optional(),
  fullOutput: z.boolean().optional(),
}).refine((body) => body.tests.length <= MAX_TESTS || body.stop?.wallMs !== undefined, {
  path: ["tests"],
  message: `At most ${MAX_TESTS} tests, or ${MAX_TESTS_WITH_WALL} with a stop rule's wallMs`,
});

export interface RunnerServerOptions {
  readonly token: string;
  readonly workRoot: string;
  /** One per concurrent run. Empty when not root: then runs share the runner's own uid, one at a time. */
  readonly slots: readonly Slot[];
  /** A sandbox for each test (`SandboxOptions.apart`), rather than one for all of a submission's. */
  readonly apart?: boolean;
  /** Most requests allowed to wait for a slot. */
  readonly maxQueue?: number;
  /** The languages it takes: the code runner's, unless given (the web judge takes `web` alone). */
  readonly languages?: readonly [string, ...string[]];
  /** What more /health says of it, for whoever turns it on (the web judge: whether it runs servers). */
  readonly about?: Readonly<Record<string, boolean>>;
  readonly run?: (request: RunRequest, options: SandboxOptions) => ReturnType<typeof execute>;
}

export function buildRunnerServer(options: RunnerServerOptions): FastifyInstance {
  const app = Fastify({ logger: false, bodyLimit: 110 * 1024 * 1024 });
  const run = options.run ?? execute;
  const body = runBody(options.languages ?? LANGUAGES);
  const maxQueue = options.maxQueue ?? 200;

  const free: (Slot | null)[] = options.slots.length > 0 ? [...options.slots] : [null];
  const total = free.length;
  /** Slots taken out of service: their uid still owned processes after a run. */
  let unclean = 0;
  const waiting: { readonly take: (slot: Slot | null) => void; readonly refuse: () => void }[] = [];
  /** A slot, the one free longest first (null: the runner's own uid, without root); "none" when every slot is out of service. */
  const acquire = (): Promise<Slot | null | "none"> => {
    if (unclean >= total) return Promise.resolve("none");
    const slot = free.shift();
    if (slot !== undefined) return Promise.resolve(slot);
    return new Promise((resolve) => waiting.push({ take: resolve, refuse: () => resolve("none") }));
  };
  const release = (slot: Slot | null) => {
    const next = waiting.shift();
    if (next !== undefined) next.take(slot);
    else free.push(slot);
  };
  const retire = () => {
    unclean += 1;
    if (unclean >= total) for (const w of waiting.splice(0)) w.refuse();
  };
  const noSlot = { error: "no_clean_slot", message: "Every slot of this runner still has processes from an earlier run: restart the runner" };

  const expected = Buffer.from(`Bearer ${options.token}`);
  const authorised = (header: string | undefined): boolean => {
    if (header === undefined) return false;
    const given = Buffer.from(header);
    return given.length === expected.length && timingSafeEqual(given, expected);
  };

  app.get("/health", async (_request, reply) => {
    const ok = unclean < total;
    return reply.code(ok ? 200 : 503).send({ ok, free: free.length, waiting: waiting.length, unclean, ...options.about });
  });

  app.post("/run", async (request, reply) => {
    if (!authorised(request.headers.authorization)) return reply.code(401).send({ error: "unauthorised" });
    const parsed = body.safeParse(request.body);
    if (!parsed.success) return reply.code(400).send({ error: "invalid_request", message: parsed.error.message });
    if (waiting.length >= maxQueue) return reply.code(503).send({ error: "busy" });

    const slot = await acquire();
    if (slot === "none") return reply.code(503).send(noSlot);
    let clean = true;
    try {
      return reply.send(await run(parsed.data as RunRequest, { workRoot: options.workRoot, slot, ...(options.apart === true ? { apart: true } : {}) }));
    } catch (error) {
      if (error instanceof SlotUnclean) clean = false;
      throw error;
    } finally {
      if (clean) release(slot);
      else retire();
    }
  });

  return app;
}
