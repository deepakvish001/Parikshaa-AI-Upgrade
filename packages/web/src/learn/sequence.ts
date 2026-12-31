import type { SheetView } from "@parikshaa/core/browser";
import type { ProblemSummary, TrackItem } from "../practice/client.ts";
import { trackOf, useCourseDef } from "./catalog.ts";
import { courseTrack } from "./courses.ts";
import { courseFromAddress } from "./launch.ts";
import { courseProblems, coursePath, orderFamily, orderQuery } from "./course-order.ts";
import { useProblemSet, useSheet, useTrack } from "./data.tsx";

/**
 * The order a lesson or a problem sits in, for its "previous" and "next" (TP1 S0c): the course's order when it is
 * read in one (`?course=`), else its track's. A sheet's order when the item was opened from a sheet in Focus mode
 * (`?seq=<sheet>`, lane L2b): then previous and next go through the sheet, each keeping `?seq=`. Lanes L3 (lesson)
 * and L4b (problem) read it. Keep the signature: those lanes build on it.
 */

/** Where the learner is: the item, and the course or track it was opened in (both from the address; null for none). */
export interface SequencePlace {
  readonly kind: TrackItem["kind"];
  readonly slug: string;
  readonly course?: string | null;
  readonly track?: string | null;
  /**
   * The sheet whose order it is read in (Focus mode). Left out: the address's `?seq=`, so a page that says nothing
   * of sheets still follows one; null: no sheet, whatever the address says.
   */
  readonly seq?: string | null;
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
  /** The order is Practice's, from 1 to the last: the place is the problem's number. */
  readonly numbered?: true;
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

/** The address's parameter that names the sheet a Focus mode runs through. */
export const SEQ_PARAM = "seq";
const SHEET_SLUG = /^[a-z0-9][a-z0-9-]{0,40}$/;

/** The sheet the address says the item was opened from in Focus mode (`?seq=`), or null (none, or not a sheet's slug). */
export function sequenceFromAddress(search: string = typeof window === "undefined" ? "" : window.location.search): string | null {
  const raw = new URLSearchParams(search).get(SEQ_PARAM);
  return raw !== null && SHEET_SLUG.test(raw) ? raw : null;
}

/**
 * Where signing in (or a press that asks for it) comes back to on a problem: the problem, in the order it was opened
 * in, so its previous and next stay: the course (`?course=`), the track (`?track=`), the sheet (`?seq=`) or Practice's own (`?order=course`).
 */
export function problemReturnPath(slug: string, search: string = typeof window === "undefined" ? "" : window.location.search): string {
  const course = courseFromAddress(search);
  const raw = new URLSearchParams(search).get("track");
  const track = raw !== null && SHEET_SLUG.test(raw) ? raw : null;
  const seq = sequenceFromAddress(search);
  const kept = [course === null ? null : `course=${course}`, track === null ? null : `track=${track}`, seq === null ? null : `${SEQ_PARAM}=${seq}`, orderFamily(search) === null ? null : orderQuery(slug)].filter((x) => x !== null);
  return `problems/${slug}${kept.length === 0 ? "" : `?${kept.join("&")}`}`;
}

/**
 * Where an item opens in a sheet's Focus mode: a lesson in Learn's reader with the sheet's track (for its module; none
 * for a sheet filled by hand), a problem in its workspace; both keep the sheet (`?seq=`) for their previous and next.
 */
export function sheetStepPath(item: Pick<TrackItem, "kind" | "slug">, sheet: string, track: string | null): string {
  const seq = `${SEQ_PARAM}=${encodeURIComponent(sheet)}`;
  return item.kind === "lesson"
    ? `lessons/${encodeURIComponent(item.slug)}?${track === null ? "" : `track=${encodeURIComponent(track)}&`}${seq}`
    : `problems/${encodeURIComponent(item.slug)}?${seq}`;
}

/** A sheet's items in its order: section by section, sub-section by sub-section. */
export const sheetItems = <I>(view: { readonly sections: readonly { readonly subsections: readonly { readonly items: readonly I[] }[] }[] }): readonly I[] =>
  view.sections.flatMap((s) => s.subsections.flatMap((x) => x.items));

/** The neighbours of `at` in a sheet's order, each opening in the sheet's Focus mode (pure; the hook's core for `?seq=`). */
export function sheetSequenceIn(view: Pick<SheetView, "slug" | "track" | "sections">, at: Pick<SequencePlace, "kind" | "slug">): Sequence {
  const items = sheetItems(view);
  const index = items.findIndex((i) => i.kind === at.kind && i.slug === at.slug);
  const step = (item: (typeof items)[number] | undefined): SequenceStep | null =>
    item === undefined
      ? null
      : {
          item: { kind: item.kind, slug: item.slug, title: item.title, difficulty: item.difficulty, estMinutes: item.estMinutes, status: item.status, locked: item.locked, languages: item.languages, quiz: item.quiz },
          path: sheetStepPath(item, view.slug, view.track),
        };
  if (index < 0) return { prev: null, next: null, index: null, total: items.length };
  return { prev: step(items[index - 1]), next: step(items[index + 1]), index, total: items.length };
}

/**
 * A random item still to do (not done, not locked) from `items`, or null when none is left: the sheet's "Random
 * unsolved", and the problems page's (LearnProblems can take it in place of its own).
 */
export function pickUnsolved<I extends { readonly status: string | null; readonly locked?: boolean }>(items: readonly I[], random: () => number = Math.random): I | null {
  const left = items.filter((i) => i.status !== "done" && i.status !== "solved" && i.locked !== true);
  if (left.length === 0) return null;
  return left[Math.min(left.length - 1, Math.floor(random() * left.length))]!;
}

/** The neighbours of the problem `slug` in Practice's order, from 1 to the last (pure; the hook's core for `?order=course`). */
export function courseSequenceIn(all: readonly ProblemSummary[], slug: string): Sequence {
  const items = courseProblems(all);
  const index = items.findIndex((p) => p.slug === slug);
  if (index < 0) return NONE;
  const step = (p: (typeof items)[number] | undefined): SequenceStep | null =>
    p === undefined
      ? null
      : {
          item: { kind: "problem", slug: p.slug, title: p.title, difficulty: p.difficulty, estMinutes: 0, status: p.status === "solved" ? "done" : p.status, locked: false, languages: p.languages ?? [] },
          path: coursePath(p.slug),
        };
  return { prev: step(items[index - 1]), next: step(items[index + 1]), index, total: items.length, numbered: true };
}

export function useSequence(at: SequencePlace): Sequence {
  const seq = at.seq === undefined ? sequenceFromAddress() : at.seq;
  // Opened from Practice's list: that is here already (all but SQL Problems', which reads its own problems alone), so its order reads nothing more.
  const order = at.kind === "problem" && seq === null ? orderFamily() : null;
  const practice = order !== null;
  const problems = useProblemSet(order ?? "dsa", practice, order === "dsa" ? "code" : undefined);
  const course = useCourseDef(at.course ?? null) ?? null;
  const sheet = useSheet(seq);
  // Read in a sheet, the track is not needed: nothing is read for it.
  const track = useTrack(seq === null && !practice ? (at.track ?? trackOf(course)) : null);
  if (seq !== null) {
    if (sheet.data !== undefined) return sheetSequenceIn(sheet.data, at);
    // A sheet that cannot be read (gone, or the network): no previous or next rather than the wrong ones.
    return NONE;
  }
  if (practice) return problems.data === undefined ? NONE : courseSequenceIn(problems.data.problems, at.slug);
  if (track.data === undefined) return NONE;
  const view = course === null || course.track !== track.data.slug ? track.data : courseTrack(track.data, course);
  return sequenceIn(
    view.modules.flatMap((m) => m.items),
    at,
    track.data.slug,
    course?.id ?? null,
  );
}
