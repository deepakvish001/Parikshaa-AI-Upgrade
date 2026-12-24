import { refusalOf, type Actor, type Permission } from "./staff-auth.js";

/**
 * What a step on something learners share asks of whoever takes it: the permission it always asked, or a Moderator's
 * (`community:moderate`, a person signed in with two steps). For server.ts `staff`, which takes a function of the actor.
 * Someone who has neither is refused for the first, as before; one who waits only on their second step is told that.
 */
export const moderatorOr =
  (permission: Permission) =>
  (actor: Actor): Permission =>
    refusalOf(actor, permission)?.error === "forbidden" && refusalOf(actor, "community:moderate")?.error !== "forbidden" ? "community:moderate" : permission;
