import type { OrgId } from "@parikshaa/core";
import { Forbidden } from "./service.js";
import { can, type Actor, type Permission } from "./staff-auth.js";

/**
 * Who reaches a live interview (docs/HIRE-V2.md §10 F6, B47).
 *
 * `attempt:review` reaches every interview of the organisation. `hire:interview`, a hiring manager's, reaches those of
 * applicants to the jobs they manage, asked anew each time: never an interview that is no job's, and nothing at all
 * once they are taken off the job.
 */

/** Of these applications, or of all (null), the ones to jobs this person manages. */
export type Managed = (orgId: OrgId, userId: string, applicationIds: readonly string[] | null) => Promise<ReadonlySet<string>>;
export const managesNone: Managed = async () => new Set();

/** The right a route asks for: whichever of the two they have. */
export const interviewRight = (actor: Actor): Permission => (can(actor, "attempt:review") || !can(actor, "hire:interview") ? "attempt:review" : "hire:interview");

/** Whether they take interviews of a job these people manage: to arrange one, or to sit on its panel. */
export const takesInterviewsOf = (actor: Actor, managers: readonly string[]): boolean => can(actor, "attempt:review") || (can(actor, "hire:interview") && managers.includes(actor.id));

/** Those of the interviews that they reach. Throws where they take no interviews at all. */
export async function reached<T extends { readonly hireApplication: string | null }>(actor: Actor, interviews: readonly T[], managed: Managed): Promise<readonly T[]> {
  if (can(actor, "attempt:review")) return interviews;
  if (!can(actor, "hire:interview")) throw new Forbidden("attempt:review");
  const applications = [...new Set(interviews.map((i) => i.hireApplication).filter((id) => id !== null))];
  const mine = applications.length === 0 ? new Set<string>() : await managed(actor.orgId, actor.id, applications);
  return interviews.filter((i) => i.hireApplication !== null && mine.has(i.hireApplication));
}
