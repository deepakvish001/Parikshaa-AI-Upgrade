import type { TrackItem } from "../practice/client.ts";
import { trackOf, useCourseDef } from "./catalog.ts";
import { courseTrack } from "./courses.ts";
import { useTrack } from "./data.tsx";

/**
 * The order a lesson or a problem sits in, for its "previous" and "next" (TP1 S0c): the course's order when it is
 * read in one (`?course=`), else its track's. Lane L2b refines it to a sheet's order (`?seq=<sheet>`); lanes L3
 * (lesson) and L4b (problem) read it. Keep the signature: those lanes build on it.
 */

/** Where the learner is: the item, and the course or track it was opened in (both from the address; null for none). */
export interface SequencePlace {
  readonly kind: TrackItem["kind"];
  readonly slug: string;
  readonly course?: string | null;
  readonly track?: string | null;
}

/** A neighbour: the item, and where it opens in the same course. */
export interface SequenceStep {
  readonly item: TrackItem;
  readonly path: string;
}

export interface Sequence {
  readonly prev: SequenceStep | null;
  readonly next: SequenceStep | null;
  /** The item's place, from 0; null while the order loads, or when the item is not in it. */
  readonly index: number | null;
  /** How many items the order has (0 while it loads). */
  readonly total: number;
}

/**
 * Where a neighbour opens: a lesson in Learn's reader with the track its order came from (and the course it is read in),
 * a problem in its workspace (with the course).
 */
export function stepPath(item: Pick<TrackItem, "kind" | "slug">, track: string, courseId: string | null): string {
  const inCourse = courseId === null ? "" : `course=${encodeURIComponent(courseId)}`;
  return item.kind === "lesson"
    ? `lessons/${encodeURIComponent(item.slug)}?track=${encodeURIComponent(track)}${inCourse === "" ? "" : `&${inCourse}`}`
    : `problems/${encodeURIComponent(item.slug)}${inCourse === "" ? "" : `?${inCourse}`}`;
}

/** The neighbours of `slug` in `items`, the order of track `track` (pure; the hook's core). */
export function sequenceIn(
  items: readonly TrackItem[],
  at: Pick<SequencePlace, "kind" | "slug">,
  track: string,
  courseId: string | null,
): Sequence {
  const index = items.findIndex((i) => i.kind === at.kind && i.slug === at.slug);
  const step = (item: TrackItem | undefined): SequenceStep | null =>
    item === undefined ? null : { item, path: stepPath(item, track, courseId) };
  if (index < 0) return { prev: null, next: null, index: null, total: items.length };
  return { prev: step(items[index - 1]), next: step(items[index + 1]), index, total: items.length };
}

const NONE: Sequence = { prev: null, next: null, index: null, total: 0 };

export function useSequence(at: SequencePlace): Sequence {
  const course = useCourseDef(at.course ?? null) ?? null;
  const track = useTrack(at.track ?? trackOf(course));
  if (track.data === undefined) return NONE;
  const view = course === null || course.track !== track.data.slug ? track.data : courseTrack(track.data, course);
  return sequenceIn(
    view.modules.flatMap((m) => m.items),
    at,
    track.data.slug,
    course?.id ?? null,
  );
}
