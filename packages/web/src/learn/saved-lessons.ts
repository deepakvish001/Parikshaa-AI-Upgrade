/**
 * The lessons a learner saved, kept on this device: the API's lists hold problems only. The lesson reader and every sheet
 * read and write the same list.
 */
export const SAVED_LESSONS = "parikshaa.learn.lessons.saved";
const SAVED_MAX = 200;

export interface SavedLesson {
  readonly slug: string;
  readonly title: string;
}

/** Newest first; none where storage is blocked or holds something else. */
export function savedLessons(): readonly SavedLesson[] {
  try {
    const value: unknown = JSON.parse(localStorage.getItem(SAVED_LESSONS) ?? "[]");
    return Array.isArray(value) ? value.filter((x): x is SavedLesson => typeof x?.slug === "string" && typeof x?.title === "string") : [];
  } catch {
    return [];
  }
}

export const savedLessonSlugs = (): ReadonlySet<string> => new Set(savedLessons().map((x) => x.slug));

/** Save a lesson or take it off; false where storage would not take it. */
export function saveLessonHere(lesson: SavedLesson, on: boolean): boolean {
  const rest = savedLessons().filter((x) => x.slug !== lesson.slug);
  try {
    localStorage.setItem(SAVED_LESSONS, JSON.stringify((on ? [{ slug: lesson.slug, title: lesson.title }, ...rest] : rest).slice(0, SAVED_MAX)));
    return true;
  } catch {
    return false;
  }
}
