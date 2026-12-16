import { courseById, type CodeLang, type CourseDef } from "./courses.ts";
import { COURSE_IDS, LAUNCH_TRACK, langOfCourse } from "./launch.ts";

/**
 * Learn's one way to the courses' catalog (TP1 S0c): what a page needs to know about a course by its id, so the
 * lesson, the workspace, the editorial and the shell stop reading courses.ts and launch.ts's constants themselves.
 * Backed by the built-in launch catalog (courses.ts, which core's LAUNCH_CATALOG mirrors: catalog-default.test.ts)
 * until lane L2a backs it with `GET /practice/<site>/catalog` (data.tsx `useCatalog`). The signatures stay; only
 * the backing changes.
 */

export type { CourseDef };

/** A course by its slug (`?course=`, `course/<slug>`): undefined for none or one the catalog does not have. A hook, so L2a can read the API. */
export function useCourseDef(id: string | null): CourseDef | undefined {
  return courseById(id);
}

/** Whether `id` names a course of the catalog (the shell's way back from a problem opened in one). */
export function courseIdValid(id: string | null): id is string {
  return id !== null && COURSE_IDS.includes(id);
}

/** A course's one code language: the catalog's `codeLang`, else read from its slug (`cpp`, `java`, `…-cpp`, `…-java`); null for none. */
export function codeLangOf(id: string | null): CodeLang | null {
  return courseById(id)?.lang ?? langOfCourse(id);
}

/** The track a course is a view of; the launch track without a course. */
export function trackOf(course: Pick<CourseDef, "track"> | null | undefined): string {
  return course?.track ?? LAUNCH_TRACK;
}
