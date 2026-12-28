/**
 * Study plans and company-style mocks (docs/content/STUDY-PLANS.md; tracker row 158).
 *
 * A study plan is a short list of problems the site has already, in an order: a track of its own that only reuses them
 * (the manifest of content/launch/PLANS), shown as a sheet of the catalog whose `group` is one of `PLAN_GROUPS`. The
 * company-style mocks are practice contests (learn-stage-tests.ts) of one track, `after_module` naming the company.
 * Neither is a course: no list of courses, plans to follow or sheets offers these tracks.
 */

/** The Study plans page's sections, in order: a catalog sheet stands in the one its `group` names. */
export const PLAN_GROUPS = [
  { id: "plan-interview", title: "For interviews", about: "What product and service rounds ask, in the order to learn it" },
  { id: "plan-30-days", title: "Thirty days", about: "One or two problems a day, for a month" },
  { id: "plan-intro", title: "To begin", about: "Small sets for a first week" },
  { id: "plan-topic", title: "One topic at a time", about: "Fix the one that keeps failing you" },
  { id: "plan-sql", title: "SQL", about: "Every interview asks a query" },
  { id: "plan-contest", title: "Rating ladders", about: "Problems picked for one rating band" },
] as const;

export type PlanGroup = (typeof PLAN_GROUPS)[number]["id"];

/** A study plan's track is its sheet's slug after this. */
export const PLAN_TRACK_PREFIX = "plan-";
/** The track the company-style mocks belong to. */
export const COMPANY_MOCKS_TRACK = "company-mocks";

/** A track that is a study plan's list or the mocks', never a course. */
export const isPlanTrack = (slug: string): boolean => slug.startsWith(PLAN_TRACK_PREFIX) || slug === COMPANY_MOCKS_TRACK;

/** Whether a catalog sheet is a study plan, from its card's `group`. */
export const isPlanGroup = (group: string): group is PlanGroup => PLAN_GROUPS.some((g) => g.id === group);
