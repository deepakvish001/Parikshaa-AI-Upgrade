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
  { id: "plan-interview", title: "Interview lists", about: "The questions that come up most, one idea each." },
  { id: "plan-intro", title: "Introduction to", about: "The first step in a subject, from zero." },
  { id: "plan-30-days", title: "30 days", about: "A little every day for a month." },
  { id: "plan-topic", title: "One topic, in depth", about: "From its first problem to its hardest." },
  { id: "plan-sql", title: "SQL and data", about: "Queries and tables, as interviews ask them." },
  { id: "plan-contest", title: "Contest ladders", about: "Mixed topics, one rating step at a time." },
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
