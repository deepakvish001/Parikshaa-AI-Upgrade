import { useEffect, useMemo, useState } from "react";
import type { UseQueryResult } from "@tanstack/react-query";
import type { CatalogIndex, CourseCard, CourseDetail } from "@parikshaa/core/browser";
import { catalogKey, keepCatalog, withoutLearner } from "./catalog-id.ts";
import { courseFromDetail, type CourseDef } from "./courses.ts";
import { useCatalog, useCourseDetail, useLearnData } from "./data.tsx";
import { LAUNCH_TRACK } from "./launch.ts";

/**
 * Learn's one way to the courses' catalog (TP1; lane L2a backs it with the API): `GET /practice/<site>/catalog` for
 * the hubs, courses and sheets (`useCatalogIndex`), `GET …/catalog/courses/<slug>` for one course's stages
 * (`useCourseDef`). The lesson, the workspace, the editorial and the shell read courses only through here, so a
 * course the staff add or change in the console shows everywhere at once. What needs no course data
 * (`courseIdValid`, `codeLangOf`) is catalog-id.ts, which the shell loads without the courses: it reads the copy of
 * the catalog this file keeps on the device.
 */

export type { CourseDef };
export { catalogKey, codeLangOf, courseIdValid, useCourseIdValid } from "./catalog-id.ts";

function keptCatalog(site: string): CatalogIndex | undefined {
  try {
    const kept = localStorage.getItem(catalogKey(site));
    if (kept === null) return undefined;
    const index = JSON.parse(kept) as CatalogIndex;
    // A copy kept before copies left the learner's data out loses it here too.
    return Array.isArray(index.courses) && Array.isArray(index.hubs) && Array.isArray(index.sheets) ? withoutLearner(index) : undefined;
  } catch {
    return undefined;
  }
}

export interface CatalogRead {
  /** The site's catalog: the answer, else (while it comes, or offline) the last one this device read. */
  readonly index: CatalogIndex | undefined;
  /** Whether `index` is this device's kept copy rather than the site's answer. */
  readonly kept: boolean;
  readonly query: UseQueryResult<CatalogIndex>;
}

/**
 * The site's catalog (hubs, every course and sheet with its counts and the learner's progress, the default course).
 * Until it comes, the last copy this device read, so the Courses page does not flash empty; each answer is kept for
 * the next visit, where the shell reads the catalog's slugs too (catalog-id.ts). The copy has no learner's progress
 * (the device may be shared): until the answer comes, cards show none.
 */
export function useCatalogIndex(): CatalogRead {
  const { site } = useLearnData();
  const query = useCatalog();
  const [kept] = useState(() => keptCatalog(site));
  const real = query.isPlaceholderData ? undefined : query.data;
  useEffect(() => {
    if (real !== undefined) keepCatalog(site, real);
  }, [real, site]);
  const index = query.data ?? kept;
  return { index, kept: query.data === undefined && kept !== undefined, query };
}

/**
 * Whether a course spans every stage of its track: every other course of the track starts and ends on one of its
 * stages. Then the track's modules that are no curriculum chapter show in it too, after its stages (as the API's
 * `placeModules` does). A course filled by hand (no range) is its own whole; with the catalog not read (offline before
 * it ever came), a course with a range is taken as not spanning, so nothing outside its stages shows in it.
 */
export function spansTrack(detail: Pick<CourseDetail, "track" | "from" | "to" | "sections">, courses: readonly Pick<CourseCard, "track" | "from" | "to">[] | undefined): boolean {
  if (detail.from === null || detail.to === null) return true;
  if (courses === undefined) return false;
  const stages = new Set(detail.sections.flatMap((s) => (s.stage === null ? [] : [s.stage])));
  return courses.filter((c) => c.track === detail.track && c.from !== null && c.to !== null).every((c) => stages.has(c.from!) && stages.has(c.to!));
}

export interface CourseRead {
  /** The course with its stages; undefined while it loads, or for a slug the catalog does not have. */
  readonly course: CourseDef | undefined;
  readonly detail: UseQueryResult<CourseDetail>;
  readonly catalog: CatalogRead;
}

/** A course by its slug, with its stages (its page, and the catalog for its place among the track's courses). */
export function useCourseRead(id: string | null): CourseRead {
  const detail = useCourseDetail(id);
  const catalog = useCatalogIndex();
  const settled = catalog.index !== undefined || !catalog.query.isPending || catalog.query.fetchStatus === "paused";
  const data = detail.data;
  const courses = catalog.index?.courses;
  const course = useMemo(() => (data === undefined || !settled ? undefined : courseFromDetail(data, spansTrack(data, courses))), [data, settled, courses]);
  return { course, detail, catalog };
}

/** A course by its slug (`?course=`, `course/<slug>`), with its stages: undefined for none, while it loads, or one the catalog does not have. */
export function useCourseDef(id: string | null): CourseDef | undefined {
  return useCourseRead(id).course;
}

/** The track a course is a view of; the launch track without a course. */
export function trackOf(course: Pick<CourseDef, "track"> | null | undefined): string {
  return course?.track ?? LAUNCH_TRACK;
}
