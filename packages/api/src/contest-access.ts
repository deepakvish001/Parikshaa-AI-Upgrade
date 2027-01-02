import type { FastifyReply, FastifyRequest } from "fastify";
import type { Exam } from "@parikshaa/core";
import { ContestError } from "./contest-errors.js";
import { refusalOf, type Actor, type Permission, type Refusal } from "./staff-auth.js";

export { addressKey } from "./address-key.js";

/**
 * Who reaches a proctored contest's routes, and how a limit knows where a request comes from (docs/learn/CONTEST.md
 * §5.1, §5.3; lane C0b). Every lane's routes use these two; none changes them.
 */

/** server.ts's staff check: 401 or 403 sent and null, or the actor. */
export type StaffGate = (request: FastifyRequest, reply: FastifyReply, permission: Permission | ((actor: Actor) => Permission) | null) => Promise<Actor | null>;

/** For an API key on a contest's staff route: a contest is run, watched and decided by people, in the console. */
export const PEOPLE_RUN_CONTESTS: Refusal = { error: "forbidden", message: "A proctored contest is run by people in the console; an API key reaches none of its routes" };

/**
 * A contest's staff routes behind two rules above each route's own permission (§5.1):
 *
 * - **A person, never an API key.** A contest is set up, watched and decided in the console. Its code, photos, events,
 *   addresses and cases leave only with a person (`contest:export_evidence` is PERSON_ONLY); a key reading them one
 *   route at a time would carry them out all the same, and a `content_editor` key uploads bundles and nothing else
 *   (staff-auth.ts, D31).
 * - **`contest:read`.** Roles that run exams hold `attempt:read`, `attempt:review` and `attempt:extend` too, a
 *   recruiter among them; a contest is for the roles §5.1 gives `contest:read`, the ones the console shows it to.
 *
 * The route's own permission is asked first, so a role that could never do the thing is told that.
 */
export function contestStaff(staff: StaffGate): StaffGate {
  return async (request, reply, permission) => {
    const actor = await staff(request, reply, permission);
    if (actor === null) return null;
    if (actor.kind !== "user") {
      await reply.code(403).send(PEOPLE_RUN_CONTESTS);
      return null;
    }
    const refusal = refusalOf(actor, "contest:read");
    if (refusal !== null) {
      await reply.code(403).send(refusal);
      return null;
    }
    return actor;
  };
}

/**
 * The same two rules where an older staff route reaches a contest's exam or attempt (§5.1): its report, results,
 * attempts, similarity, review and the exam itself with its hidden tests. A contest's ids reach a key or a recruiter
 * through ordinary channels (an audit entry, a webhook, a registration list), so the rule goes with the contest's data,
 * not only with its own routes. ContestError 403 when the actor may not; nothing for any other exam.
 */
export function contestReadRule(actor: Actor, exam: Pick<Exam, "policy"> | null): void {
  if (exam === null || exam.policy.mode !== "contest") return;
  if (actor.kind !== "user") throw new ContestError(403, PEOPLE_RUN_CONTESTS.error, PEOPLE_RUN_CONTESTS.message);
  const refusal = refusalOf(actor, "contest:read");
  if (refusal !== null) throw new ContestError(403, refusal.error, refusal.message);
}
