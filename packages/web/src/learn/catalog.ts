import { courseById, type CourseDef } from "./courses.ts";
import { LAUNCH_TRACK } from "./launch.ts";

/**
 * Learn's one way to the courses' catalog (TP1 S0c): what a page needs to know about a course by its id, so the
 * lesson, the workspace, the editorial and the shell stop reading courses.ts and launch.ts's constants themselves.
 * Backed by the built-in launch catalog (courses.ts, which core's LAUNCH_CATALOG mirrors: catalog-default.test.ts)
 * until lane L2a backs it with `GET /practice/<site>/catalog` (data.tsx `useCatalog`). The signatures stay; only
 * the backing changes. What needs no course data (`courseIdValid`, `codeLangOf`) is catalog-id.ts, so the shell and
 * the workspace do not load the courses for it.
 */

export type { CourseDef };
export { codeLangOf, courseIdValid } from "./catalog-id.ts";

/** A course by its slug (`?course=`, `course/<slug>`): undefined for none or one the catalog does not have. A hook, so L2a can read the API. */
export function useCourseDef(id: string | null): CourseDef | undefined {
  return courseById(id);
}

/** The track a course is a view of; the launch track without a course. */
export function trackOf(course: Pick<CourseDef, "track"> | null | undefined): string {
  return course?.track ?? LAUNCH_TRACK;
}
