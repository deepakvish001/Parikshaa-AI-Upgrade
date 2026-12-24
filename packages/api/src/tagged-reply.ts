import { createHash } from "node:crypto";
import type { FastifyReply, FastifyRequest } from "fastify";
import { z } from "zod";
import { etagMatches, etagOf } from "./content-view.js";

/** A route's 304, beside its 200. */
export const notModified = z.null().describe("Not modified: the copy whose ETag was sent is this one.");

/**
 * A large list (the problem set, a track, the catalog) answered with its hash as an ETag, so a page opened again gets
 * a 304 with no body when nothing in it changed: some 50 to 120 KB less on a phone.
 *
 * The answer is worked out every time and the browser asks every time (`no-cache`: it may keep the answer, never use
 * it unasked), so what a learner sees is as fresh as without it: their standing, a publish. Not stale-while-revalidate,
 * which would show the old list once after each. `private`: no shared cache may keep it, a signed-in learner's or a
 * visitor's; and it varies by the session, so a browser never takes a visitor's answer for a learner's, nor one
 * learner's for another's.
 */
export function sendTagged(request: FastifyRequest, reply: FastifyReply, payload: unknown): FastifyReply {
  const body = reply.code(200).serialize(payload) as string;
  const hash = createHash("sha256").update(body).digest("base64url");
  // Weak: the same content, whichever way it is compressed on its way.
  reply.header("etag", `W/${etagOf(hash)}`).header("cache-control", "private, no-cache").header("vary", "authorization");
  if (etagMatches(request.headers["if-none-match"], hash)) return reply.code(304).send();
  return reply.type("application/json; charset=utf-8").send(body);
}
